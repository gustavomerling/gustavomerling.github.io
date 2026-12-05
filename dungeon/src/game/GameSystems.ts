import * as THREE from 'three'
import { GameAudio, type HitMaterial, type StepSurface } from '../engine/Audio'
import type { Input } from '../engine/input'
import type { LightSource } from '../engine/LightPool'
import type { PlayerController } from '../engine/PlayerController'
import type { Simulation } from '../engine/Simulation'
import type { BlockWorld } from '../world/BlockWorld'
import type { FurnitureLayer } from '../world/FurnitureLayer'
import type { ItemLayer } from '../world/ItemLayer'
import type { MonsterLayer } from '../world/MonsterLayer'
import { Breakables } from './Breakables'
import type { Effects, Surface } from './combat/Effects'
import type { PlayerCombat } from './combat/PlayerCombat'
import type { Projectiles } from './combat/Projectiles'

/** O que os sistemas de jogo precisam da cena (tudo criado pelo sandbox). */
export interface GameHost {
  camera: THREE.Camera
  player: PlayerController
  world: BlockWorld
  furniture: FurnitureLayer
  items: ItemLayer
  monsters: MonsterLayer
  combat: PlayerCombat
  projectiles: Projectiles
  effects: Effects
  /** Só leitura: chuva, vento, relâmpago, abrigo. */
  sim: Simulation
  water: { contains(x: number, z: number): boolean; surfaceAt(x: number, z: number): number }
  groundHeight: (x: number, y: number, z: number) => number | null
  /** Fontes de luz com chama (crepitar perto delas). */
  flames: () => readonly (readonly LightSource[])[]
  /** Volta o jogador ao ponto de partida. */
  respawn: () => void
}

/** Estado lido pelo HUD (GameHud). */
export interface GameHudState {
  health: number
  maxHealth: number
  stamina: number
  maxStamina: number
  /** Fôlego 0..1 (barra só aparece embaixo d'água). */
  breath: number
  dead: boolean
  /** Tela preta 0..1 (morte/renascer). */
  fade: number
  /** Vermelho do golpe 0..1. */
  hurt: number
  muted: boolean
  volume: number
}

const MAX_HEALTH = 100
const MAX_STAMINA = 100
/** Fôlego embaixo d'água (s). */
const BREATH = 12
/** Queda: abaixo desta velocidade (m/s) começa a doer (~4,5 m de altura). */
const FALL_SAFE = 13
const STRIDE = 1.7

const _v = new THREE.Vector3()

function stepSurface(tex: string | null): StepSurface {
  if (!tex) return 'wood'
  if (/meadow|grass|moss|leaves|root/.test(tex)) return 'grass'
  if (/dirt/.test(tex)) return 'dirt'
  if (/sand/.test(tex)) return 'sand'
  if (/wood|plank|oak|door|bark/.test(tex)) return 'wood'
  return 'stone'
}

const hitMaterial = (s: Surface): HitMaterial => s

/**
 * Sistemas de jogo por cima do sandbox: áudio procedural (passos, combate,
 * água, chuva/vento, trovão, chamas, monstros), vida e vigor do jogador
 * (dano de monstro, queda, afogamento, morte e renascer) e coisas quebráveis.
 */
export class GameSystems {
  readonly audio = new GameAudio()
  readonly breakables: Breakables
  readonly hud: GameHudState = {
    health: MAX_HEALTH, maxHealth: MAX_HEALTH, stamina: MAX_STAMINA, maxStamina: MAX_STAMINA,
    breath: 1, dead: false, fade: 0, hurt: 0, muted: false, volume: 0.7,
  }

  private readonly host: GameHost
  private listeners = new Set<() => void>()
  version = 0
  private hudTimer = 0

  private breath = BREATH
  private exhausted = false
  private sinceHurt = 99
  private sinceSpend = 99
  private deadTimer = 0
  private lastVy = 0
  private wasGround = true
  private walked = 0
  private strokeTimer = 0
  private wasWet = false
  private wasUnder = false
  private lastFlash = 0
  private exposureTimer = 0
  private indoor = 0
  private growlTimer = 2
  private readonly lastFeet = new THREE.Vector3()
  /** Ataques de monstro em andamento: o golpe "chega" um pouco depois da animação. */
  private pending: { id: number; t: number }[] = []

  constructor(host: GameHost) {
    this.host = host
    this.breakables = new Breakables({ furniture: host.furniture, items: host.items, effects: host.effects, audio: this.audio, groundHeight: host.groundHeight })
    const a = this.audio
    host.player.ladder = host.furniture.climbableAt
    host.combat.onWorldHit = (hit, cause, dmg) => this.breakables.hit(hit, cause, dmg)
    host.projectiles.onWorldHit = (hit, cause, dmg) => this.breakables.hit(hit, cause, dmg)
    host.projectiles.onExplode = (at) => this.breakables.explode(at)
    host.combat.onSound = (e) => {
      if (e.kind === 'swing') {
        a.swing(e.heavy)
        this.spend(e.heavy ? 12 : 8)
      } else if (e.kind === 'hit') a.hit(hitMaterial(e.hit.surface), { at: e.hit.point }, e.cause === 'bash' ? 0.6 : 1)
      else if (e.kind === 'bow') {
        a.bowTwang(e.power)
        this.spend(6)
      } else if (e.kind === 'cast') {
        a.fireCast(e.triple)
        this.spend(e.triple ? 18 : 8)
      }
    }
    host.projectiles.onSound = (e) => {
      if (e.kind === 'arrow-hit') a.hit(hitMaterial(e.hit.surface), { at: e.hit.point }, 0.6)
      else if (e.kind === 'explode') a.explosion({ at: e.at })
      else if (e.kind === 'splash') a.splash(e.strength * 0.6, { at: e.at })
      else a.hiss({ at: e.at })
    }
    host.furniture.onToggle = (def, pos, open) => {
      if (def.litWhenOpen) {
        if (open) a.ignite({ at: pos })
        else a.hiss({ at: pos })
      } else a.creak({ at: pos }, open)
    }
    host.monsters.onHurt = (_id, spec, pos, killed) => {
      a.monsterHurt({ at: pos }, spec.size)
      if (killed) a.growl({ at: pos }, spec.size * 1.3, true)
    }
    host.monsters.onAttack = (id, spec) => {
      this.pending.push({ id, t: spec.stats.projectile ? 0.5 : 0.3 })
      const m = host.monsters.get(id)
      if (m) a.growl({ at: m.rig.root.position }, spec.size, true)
    }
  }

  subscribe(fn: () => void) {
    this.listeners.add(fn)
    return () => {
      this.listeners.delete(fn)
    }
  }

  /** Corre? (vigor acabou: só volta depois de recuperar um pouco) */
  get canRun() {
    return !this.exhausted && !this.hud.dead
  }

  /** Pode começar um ataque (vigor mínimo). */
  get canAttack() {
    return this.hud.stamina >= 5 && !this.hud.dead
  }

  get dead() {
    return this.hud.dead
  }

  private spend(n: number) {
    this.hud.stamina = Math.max(0, this.hud.stamina - n)
    this.sinceSpend = 0
    if (this.hud.stamina <= 0) this.exhausted = true
  }

  /** Dano no jogador (monstro, queda, afogamento). */
  damage(n: number) {
    const h = this.hud
    if (h.dead || this.host.player.noclip || n <= 0) return
    h.health = Math.max(0, h.health - n)
    h.hurt = Math.min(1, h.hurt + 0.35 + n / 40)
    this.sinceHurt = 0
    if (h.health <= 0) {
      h.dead = true
      this.deadTimer = 0
      this.audio.death()
    } else this.audio.playerHurt()
  }

  /**
   * Um quadro, depois do PlayerController. `running`: Shift com movimento.
   * `active`: jogo com o mouse capturado (teclas de volume valem).
   */
  update(dt: number, input: Input, active: boolean, running: boolean) {
    const { player, camera, sim, water } = this.host
    const h = this.hud
    const a = this.audio

    // Volume: O muda o mudo, - e = baixam/sobem
    if (active) {
      if (input.wasPressed('KeyO')) h.muted = a.toggleMute()
      if (input.wasPressed('Minus')) a.setVolume(a.volume - 0.1)
      if (input.wasPressed('Equal')) a.setVolume(a.volume + 0.1)
      h.volume = a.volume
    }
    a.setListener(camera.position, player.yaw)

    // --- Movimento: passos, água, queda ---
    const f = player.position
    const dist = Math.hypot(f.x - this.lastFeet.x, f.z - this.lastFeet.z)
    const speed = dist < 2 && dt > 0 ? dist / dt : 0
    this.lastFeet.copy(f)
    const grounded = player.onGround && !player.noclip && !player.seated
    const wet = player.submersion > 0.02
    if (wet !== this.wasWet && !player.noclip) a.splash(wet ? 1.2 : 0.5)
    this.wasWet = wet
    if (player.swimming) {
      this.strokeTimer -= dt
      if (speed > 0.5 && this.strokeTimer <= 0) {
        a.swimStroke()
        this.strokeTimer = 0.85
      }
    } else if ((grounded || player.climbing) && speed > 0.6) {
      this.walked += speed * dt
      const stride = speed > 6 ? STRIDE * 1.3 : STRIDE
      if (this.walked >= stride) {
        this.walked = 0
        const tex = this.host.world.get(Math.floor(f.x), Math.floor(f.y - 0.05), Math.floor(f.z))
        a.footstep(player.climbing ? 'wood' : wet ? 'water' : stepSurface(tex), speed > 6)
      }
    } else if (player.climbing && Math.abs(player.vy) > 0.1) {
      this.walked += Math.abs(player.vy) * dt
      if (this.walked > 0.6) {
        this.walked = 0
        a.footstep('wood')
      }
    }
    // Pouso: estava no ar e vinha rápido (o controlador zera vy ao pousar, por isso o do quadro anterior)
    if (grounded && !this.wasGround && !wet) {
      if (this.lastVy < -6) a.thud(Math.min(2, -this.lastVy / 8))
      if (this.lastVy < -FALL_SAFE) this.damage((-this.lastVy - FALL_SAFE) * 7)
    }
    this.lastVy = player.vy
    this.wasGround = grounded

    // --- Fôlego: olho embaixo d'água ---
    const eye = camera.position
    const under = water.contains(eye.x, eye.z) && water.surfaceAt(eye.x, eye.z) > eye.y
    if (under && !player.noclip) {
      this.breath -= dt
      if (this.breath <= 0) {
        this.breath = 0
        this.damage(10 * dt)
        h.hurt = Math.min(1, h.hurt + dt)
      }
    } else {
      if (this.wasUnder && this.breath < BREATH * 0.4) a.gasp()
      this.breath = Math.min(BREATH, this.breath + dt * 4)
    }
    this.wasUnder = under
    h.breath = this.breath / BREATH

    // --- Vigor: correr e nadar gastam; parado/andando recupera ---
    this.sinceSpend += dt
    if (running && speed > 3 && !player.noclip) this.spend(16 * dt)
    else if (player.swimming && speed > 0.5) this.spend(5 * dt)
    else if (this.sinceSpend > 0.8) h.stamina = Math.min(MAX_STAMINA, h.stamina + 18 * dt)
    if (this.exhausted && h.stamina > 25) this.exhausted = false

    // --- Vida: recupera devagar depois de um tempo sem apanhar; perto do fogo, rápido ---
    this.sinceHurt += dt
    if (!h.dead && this.sinceHurt > 6) {
      const warm = this.host.furniture.warmthNear(f)
      h.health = Math.min(MAX_HEALTH, h.health + (warm ? (speed < 0.5 ? 5 : 2.5) : 0.6) * dt)
    }
    h.hurt = Math.max(0, h.hurt - dt * 1.5)

    // --- Golpes de monstro chegando ---
    for (let i = this.pending.length - 1; i >= 0; i--) {
      const p = this.pending[i]
      p.t -= dt
      if (p.t > 0) continue
      this.pending.splice(i, 1)
      const m = this.host.monsters.get(p.id)
      if (!m || h.dead) continue
      const pos = m.rig.root.position
      const st = m.spec.stats
      const d = Math.hypot(pos.x - f.x, pos.z - f.z)
      const reach = st.projectile ? st.attackRange : st.attackRange + m.rig.radius + 0.8
      if (d > reach || Math.abs(pos.y - f.y) > 2.5) continue
      // Escudo levantado e de frente para o monstro: segura a maior parte
      const fx = -Math.sin(player.yaw)
      const fz = -Math.cos(player.yaw)
      const facing = ((pos.x - f.x) * fx + (pos.z - f.z) * fz) / (d || 1) > 0.3
      if (this.host.combat.blocking && facing) {
        a.block({ at: pos })
        this.spend(10)
        this.damage(st.damage * 0.2)
      } else {
        if (st.projectile) this.host.effects.burst(_v.set(f.x, f.y + 1.2, f.z), _v.clone().set(0, 1, 0), { count: 10, color: [0xc0ff60, 0xffa030, 0xa0e0ff], speed: [0.5, 2], life: [0.2, 0.5], size: [0.02, 0.04], gravity: 4, spread: 1 })
        this.damage(st.damage)
      }
    }

    // --- Morte: tela escurece, renasce no começo ---
    if (h.dead) {
      this.deadTimer += dt
      h.fade = Math.min(1, this.deadTimer / 1.2)
      if (this.deadTimer > 3) {
        this.host.respawn()
        h.dead = false
        h.health = MAX_HEALTH
        h.stamina = MAX_STAMINA
        this.breath = BREATH
        this.pending.length = 0
        this.lastFeet.copy(player.position)
      }
    } else h.fade = Math.max(0, h.fade - dt * 0.8)

    // --- Ambiente: chuva, vento, trovão, chamas ---
    this.exposureTimer -= dt
    if (this.exposureTimer <= 0) {
      this.exposureTimer = 0.4
      this.indoor = 1 - sim.exposure(eye.x, eye.y, eye.z)
    }
    let flame = Infinity
    for (const list of this.host.flames())
      for (const s of list) {
        const d = s.position.distanceToSquared(eye)
        if (d < flame && s.light.flicker > 0.2) flame = d
      }
    a.updateAmbience(dt, { rain: sim.weather.rain, wind: sim.wind.strength, indoor: this.indoor, flameDistance: Math.sqrt(flame), underwater: under })
    const flash = sim.weather.flash
    if (flash > 0.35 && this.lastFlash < 0.15) a.thunder(0.3 + Math.random() * 2.2, Math.min(1, flash))
    this.lastFlash = flash
    // Rosnados de quem está caçando (um de vez em quando)
    this.growlTimer -= dt
    if (this.growlTimer <= 0) {
      this.growlTimer = 3 + Math.random() * 4
      this.host.monsters.forEach((_id, spec, pos, hunting) => {
        if ((hunting || Math.random() < 0.15) && Math.random() < 0.5) a.growl({ at: pos }, spec.size, false)
      })
    }

    this.breakables.update(dt)

    // HUD (10×/s, ou logo se houve golpe/morte)
    this.hudTimer -= dt
    if (this.hudTimer <= 0) {
      this.hudTimer = 0.1
      this.version++
      this.listeners.forEach((l) => l())
    }
  }

  /** Mapa trocado. */
  reset() {
    this.breakables.reset()
    this.pending.length = 0
  }

  dispose() {
    this.audio.dispose()
    this.listeners.clear()
  }
}
