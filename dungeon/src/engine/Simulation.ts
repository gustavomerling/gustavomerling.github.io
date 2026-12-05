import * as THREE from 'three'
import type { BurstOptions } from '../game/combat/Effects'
import { DustMotes, Fireflies } from './Ambient'
import type { LightSource } from './LightPool'
import { SKY_STATE, type Sky } from './Sky'
import { Weather, type RainHost } from './Weather'
import { wind } from './Wind'

/**
 * Simulação do ambiente, num lugar só para a cena chamar pouco:
 * vento global, clima (chuva, relâmpago), vaga-lumes, poeira no ar,
 * fumaça e brasas das chamas, poeira dos passos e o impacto das quedas.
 */

/** Partículas que a simulação usa (as do Effects: cubinhos com colisão). */
export interface SimParticles {
  burst(at: THREE.Vector3, dir: THREE.Vector3, o: BurstOptions): void
  readonly particleCount: number
  windScale: number
}

/** O jogador, do ponto de vista da simulação (só leitura, menos a câmera). */
export interface SimPlayer {
  readonly position: THREE.Vector3
  readonly vy: number
  readonly onGround: boolean
  readonly noclip: boolean
  readonly seated: boolean
}

export interface SimulationHost {
  solid(x: number, y: number, z: number): boolean
  /** Topo (mundo) de um bloco com forma no centro da célula; null = cubo cheio. */
  top?(x: number, y: number, z: number): number | null
  /** Textura do bloco (para a poeira dos passos). */
  texture(x: number, y: number, z: number): string | null
  particles: SimParticles
  /** Listas de fontes de luz com chama (props, móveis, objetos). */
  flames(): readonly (readonly LightSource[])[]
  /** Nível da água (a chuva para nele; vaga-lumes gostam). */
  waterLevel?: number
  /** Pés dentro da água (a água cuida dos respingos)? */
  inWater?(p: THREE.Vector3): boolean
}

/** Orçamento: acima disso de partículas vivas, o ambiente para de emitir. */
const AMBIENT_BUDGET = 420
/** Até quantas chamas (as mais perto) soltam fumaça. */
const MAX_SMOKERS = 12
const SMOKE_RADIUS = 16
/** Velocidade de queda (m/s) a partir da qual o pouso levanta poeira e treme. */
const HARD_LANDING = 9
/** Passada (m) entre duas nuvens de poeira. */
const STRIDE = 0.7

const UP = new THREE.Vector3(0, 1, 0)
const _at = new THREE.Vector3()
const _dir = new THREE.Vector3()

const DIRT = [0x6a5034, 0x8a6a48, 0x5a4430]
const SAND = [0xc8b080, 0xa8905c, 0xd8c498]
const GRASS = [0x4a7a2a, 0x5f8f34, 0x3a5f22, 0x6a5034]
const STONE = [0x8a8680, 0x6a6660]
const SMOKE = [0x2e2a26, 0x3a3530, 0x4a443c]
const EMBER = [0xffb040, 0xff7020, 0xffd070]
const SPLASH = [0x8ea0b4, 0xb8c8d8]
const SPLASH_WATER = [0xa8c4d4, 0xd8ecf4]

/** Que poeira o chão levanta. */
function footDust(tex: string | null): { colors: number[]; grass: boolean } | null {
  if (!tex) return null
  if (/sand/.test(tex)) return { colors: SAND, grass: false }
  if (/dirt|clay|mud|soil|path/.test(tex)) return { colors: DIRT, grass: false }
  if (/meadow|grass|moss/.test(tex)) return { colors: GRASS, grass: true }
  return null
}

const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

export class Simulation {
  readonly group = new THREE.Group()
  readonly weather = new Weather()
  readonly wind = wind
  private readonly fireflies = new Fireflies()
  private readonly dust = new DustMotes()
  private readonly host: SimulationHost

  /** Câmera sob telhado (0 céu aberto .. 1 fechado), suavizado. */
  private indoor = 0
  /** Fração de água em volta da câmera (para a névoa da noite). */
  private nearWater = 0
  private waterTimer = 0
  private smokers: LightSource[] = []
  private smokeTimer = 0
  /** Distância da chama mais perto (para a poeira acender). */
  private nearestFlame = Infinity

  // Passos e pouso
  private readonly lastFeet = new THREE.Vector3()
  private hasLast = false
  private walked = 0
  private lastVy = 0
  private wasGround = true
  private shake = 0
  private shakeT = 0
  private readonly shakeOffset = new THREE.Vector3()
  /** Câmera deste quadro (vaga-lumes procuram lugar em volta dela). */
  private readonly lastCam = new THREE.Vector3()

  private readonly rainHost: RainHost

  constructor(host: SimulationHost) {
    this.host = host
    this.group.add(this.weather.group, this.fireflies.points, this.dust.points)
    // Respingos da chuva: partículas do Effects (quicam e somem rápido)
    const water = { count: 2, color: SPLASH_WATER, speed: [0.5, 1.2], life: [0.15, 0.3], size: [0.012, 0.02], gravity: 9, drag: 1, spread: 0.9, bounce: 0.1 } satisfies BurstOptions
    const ground: BurstOptions = { ...water, color: SPLASH }
    this.rainHost = {
      columnTop: this.columnTop,
      waterLevel: host.waterLevel,
      splash: (x, y, z, onWater) => {
        if (host.particles.particleCount > AMBIENT_BUDGET) return
        _at.set(x, y + 0.02, z)
        host.particles.burst(_at, UP, onWater ? water : ground)
      },
    }
  }

  /** Rótulo do clima (HUD). */
  get weatherLabel() {
    return this.weather.label
  }

  /**
   * Exposição ao céu em (x, y, z): 0 = há bloco em cima (telhado, caverna),
   * 1 = céu aberto. Barato (até 14 células na coluna).
   */
  readonly exposure = (x: number, y: number, z: number): number => {
    const cx = Math.floor(x)
    const cz = Math.floor(z)
    const y0 = Math.floor(y) + 1
    for (let cy = y0; cy < y0 + 14; cy++) if (this.host.solid(cx, cy, cz)) return 0
    return 1
  }

  /** Altura onde algo que cai para na coluna (procurando para baixo a partir de `fromY`). */
  readonly columnTop = (cx: number, cz: number, fromY: number): number => {
    const h = this.host
    const y0 = Math.floor(fromY)
    for (let cy = y0; cy > y0 - 30; cy--) if (h.solid(cx, cy, cz)) return h.top?.(cx, cy, cz) ?? cy + 1
    return -Infinity
  }

  /** Mapa trocado. */
  invalidate() {
    this.weather.invalidate()
    this.smokers = []
    this.smokeTimer = 0
  }

  /**
   * Depois de player.update: poeira dos passos, pouso forte e tremor da
   * câmera (aplicado como deslocamento na câmera, que o jogador reposiciona
   * a cada quadro).
   */
  afterPlayer(dt: number, player: SimPlayer, camera: THREE.Camera) {
    const f = player.position
    const p = this.host.particles
    const grounded = player.onGround && !player.noclip && !player.seated
    const wet = this.host.inWater?.(f) ?? false
    let speed = 0
    if (this.hasLast && dt > 0) {
      const d = Math.hypot(f.x - this.lastFeet.x, f.z - this.lastFeet.z)
      // Teleporte não conta como passo
      if (d < 2) speed = d / dt
    }
    this.lastFeet.copy(f)
    this.hasLast = true

    // Passos: uma nuvenzinha a cada passada, conforme o chão
    if (grounded && !wet && speed > 0.6) {
      this.walked += speed * dt
      const stride = speed > 6 ? STRIDE * 1.3 : STRIDE
      if (this.walked >= stride) {
        this.walked = 0
        const tex = this.host.texture(Math.floor(f.x), Math.floor(f.y - 0.05), Math.floor(f.z))
        const kind = footDust(tex)
        if (kind && p.particleCount < AMBIENT_BUDGET) {
          const run = speed > 6
          _at.set(f.x, f.y + 0.03, f.z)
          if (kind.grass)
            p.burst(_at, UP, { count: run ? 4 : 2, color: kind.colors, speed: [0.8, run ? 2 : 1.4], life: [0.3, 0.6], size: [0.012, 0.022], gravity: 6, drag: 1.5, spread: 0.9, wind: 0.3, bounce: 0.2 })
          else
            p.burst(_at, UP, { count: run ? 6 : 3, color: kind.colors, speed: [0.2, run ? 0.9 : 0.5], life: [0.4, 0.9], size: [0.03, 0.06], gravity: -0.1, drag: 3, spread: 1.1, wind: 0.7 })
        }
      }
    } else if (!grounded) this.walked = STRIDE * 0.5

    // Pouso: estava no ar, agora no chão, e vinha caindo rápido
    if (grounded && !this.wasGround && this.lastVy < -HARD_LANDING) {
      const impact = Math.min(1, (-this.lastVy - HARD_LANDING) / 8) * 0.75 + 0.25
      this.shake = Math.max(this.shake, impact)
      this.shakeT = 0
      if (!wet && p.particleCount < AMBIENT_BUDGET + 120) {
        const tex = this.host.texture(Math.floor(f.x), Math.floor(f.y - 0.05), Math.floor(f.z))
        const colors = footDust(tex)?.colors ?? STONE
        const n = 10
        // Anel de poeira rente ao chão
        for (let i = 0; i < n; i++) {
          const a = (i / n) * Math.PI * 2 + Math.random() * 0.3
          _dir.set(Math.cos(a), 0.15, Math.sin(a))
          _at.set(f.x + _dir.x * 0.2, f.y + 0.05, f.z + _dir.z * 0.2)
          p.burst(_at, _dir, { count: 2, color: colors, speed: [1 + impact, 2 + impact * 2], life: [0.4, 0.9], size: [0.035, 0.07], gravity: -0.05, drag: 3.2, spread: 0.15, wind: 0.6 })
        }
      }
    }
    this.lastVy = player.vy
    this.wasGround = grounded

    // Tremor: afunda e volta, com um chacoalhar que decai
    if (this.shake > 0.001) {
      this.shakeT += dt
      const k = this.shake * Math.exp(-this.shakeT * 7)
      if (k < 0.002) this.shake = 0
      this.shakeOffset.set(
        Math.sin(this.shakeT * 53) * 0.025 * k,
        -Math.sin(Math.min(Math.PI, this.shakeT * 14)) * 0.12 * k + Math.sin(this.shakeT * 61) * 0.02 * k,
        Math.sin(this.shakeT * 47 + 1.3) * 0.025 * k,
      )
      camera.position.add(this.shakeOffset)
    }
  }

  /**
   * Clima, vento, céu, ambiente e chamas. Chame antes de sky.update
   * (o céu lê nuvens, chuva e relâmpago deste quadro).
   */
  update(dt: number, time: number, camera: THREE.Camera, sky: Sky) {
    const cam = camera.position
    this.lastCam.copy(cam)
    const host = this.host
    const day = SKY_STATE.day
    const exposed = this.exposure(cam.x, cam.y, cam.z)
    this.indoor += (1 - exposed - this.indoor) * (1 - Math.exp(-dt * 3))

    wind.update(dt, time)
    this.weather.update(dt, time, camera, day, this.rainHost)

    // Céu: nuvens, chuva e relâmpago (dentro de casa/caverna o clarão chega fraco)
    sky.cloud = this.weather.cloud
    sky.rain = this.weather.rain + this.weather.snow * 0.7
    sky.flash = this.weather.flash * (1 - this.indoor * 0.8)

    // Névoa: um pouco mais densa perto da água de noite
    this.waterTimer -= dt
    if (this.waterTimer <= 0 && host.waterLevel !== undefined) {
      this.waterTimer = 0.5
      let wet = 0
      const cx = Math.floor(cam.x)
      const cz = Math.floor(cam.z)
      for (let dx = -6; dx <= 6; dx += 6)
        for (let dz = -6; dz <= 6; dz += 6) if (this.columnTop(cx + dx, cz + dz, cam.y + 2) < host.waterLevel) wet++
      this.nearWater = wet / 9
    }
    sky.fogBoost = this.nearWater * (1 - day) * 0.5 * (1 - this.indoor)

    // Partículas leves: o vento só carrega ao ar livre
    host.particles.windScale = 1 - this.indoor

    this.updateFlames(dt, cam)

    // Vaga-lumes: noite, sem chuva
    const night = 1 - smooth(0.08, 0.45, day)
    this.fireflies.update(dt, time, camera, night * (1 - this.weather.precipitation), this.findFireflySpot)

    // Poeira: luz do dia (atenuada dentro) ou de uma chama perto
    const flameLight = this.nearestFlame < 7 ? 1 - this.nearestFlame / 7 : 0
    const light = Math.max(day * (1 - this.indoor * 0.6) * (1 - this.weather.cloud * 0.5), flameLight)
    const ws = wind.at(cam.x, cam.z, time)
    const k = (1 - this.indoor) * (1 - this.weather.precipitation)
    this.dust.update(dt, time, camera, this.indoor, light * (1 - this.weather.rain * (1 - this.indoor)), ws.x * k, ws.z * k)
  }

  /** Fumaça e brasas das chamas mais perto (respeitando o orçamento). */
  private updateFlames(dt: number, cam: THREE.Vector3) {
    this.smokeTimer -= dt
    if (this.smokeTimer <= 0) {
      this.smokeTimer = 0.5
      const near: { s: LightSource; d: number }[] = []
      for (const list of this.host.flames())
        for (const s of list) {
          if (s.light.flicker <= 0) continue
          const d = s.position.distanceToSquared(cam)
          if (d < SMOKE_RADIUS * SMOKE_RADIUS) near.push({ s, d })
        }
      near.sort((a, b) => a.d - b.d)
      this.smokers = near.slice(0, MAX_SMOKERS).map((e) => e.s)
      this.nearestFlame = near.length ? Math.sqrt(near[0].d) : Infinity
    }
    const p = this.host.particles
    for (const s of this.smokers) {
      if (p.particleCount > AMBIENT_BUDGET) break
      // Fogo maior solta mais (vela quase nada)
      const k = Math.min(1.5, Math.max(0.12, s.light.intensity / 9))
      const at = s.position
      if (Math.random() < 1.4 * k * dt) {
        _at.set(at.x + (Math.random() - 0.5) * 0.1, at.y + 0.15, at.z + (Math.random() - 0.5) * 0.1)
        p.burst(_at, UP, { count: 1, color: SMOKE, speed: [0.25, 0.55], life: [1.2, 2.4], size: [0.04 + 0.04 * k, 0.07 + 0.06 * k], gravity: -0.5, drag: 1.1, spread: 0.35, shrink: false, wind: 1 })
      }
      if (Math.random() < 2.2 * k * dt) {
        _at.set(at.x + (Math.random() - 0.5) * 0.12, at.y + 0.05, at.z + (Math.random() - 0.5) * 0.12)
        p.burst(_at, UP, { count: 1, color: EMBER, speed: [0.5, 1.3], life: [0.5, 1.1], size: [0.012, 0.022], gravity: -0.9, drag: 0.8, spread: 0.55, wind: 0.8 })
      }
    }
  }

  /** Lugar para um vaga-lume: grama ou beira d'água ao ar livre, perto da câmera. */
  private readonly findFireflySpot = (out: THREE.Vector3): boolean => {
    const cam = this.lastCam
    const a = Math.random() * Math.PI * 2
    const r = 3 + Math.random() * 14
    const x = cam.x + Math.cos(a) * r
    const z = cam.z + Math.sin(a) * r
    const cx = Math.floor(x)
    const cz = Math.floor(z)
    const top = this.columnTop(cx, cz, cam.y + 6)
    if (top === -Infinity || top > cam.y + 5) return false
    const wl = this.host.waterLevel
    const water = wl !== undefined && top < wl
    if (!water) {
      const tex = this.host.texture(cx, Math.floor(top - 0.01), cz)
      if (!tex || !/meadow|grass|moss|leaves/.test(tex)) return false
    }
    // Ao ar livre (não dentro de casa)
    if (this.exposure(x, top + 0.5, z) === 0) return false
    out.set(x, water ? wl! : top, z)
    return true
  }

  dispose() {
    this.weather.dispose()
    this.fireflies.dispose()
    this.dust.dispose()
    this.group.removeFromParent()
  }
}
