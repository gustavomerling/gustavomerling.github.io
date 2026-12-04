import * as THREE from 'three'
import { generateMonster, MonsterRig, randomMonsterSeed, type MonsterSpec } from '../assets/monsters'
import { createRng, type Rng } from '../assets/textures/rng'
import { hideDistance } from '../engine/lod'
import { frameBox, type ShadowBox } from '../engine/shadowBoxes'

/** Altura da superfície abaixo de (x, y, z), ou null (vazio, fora do mapa). */
export type GroundHeight = (x: number, y: number, z: number) => number | null

export interface MonsterLayerOptions {
  /** Chamado em todo material dos monstros (sombras de voxel). */
  patchMaterial: (m: THREE.MeshLambertMaterial) => void
}

export interface MonsterInfo {
  id: number
  spec: MonsterSpec
  position: THREE.Vector3
}

export interface MonsterHit {
  id: number
  spec: MonsterSpec
  distance: number
  point: THREE.Vector3
}

type Mode = 'idle' | 'wander' | 'watch' | 'chase' | 'flee' | 'return'

interface Monster {
  id: number
  spec: MonsterSpec
  rig: MonsterRig
  home: THREE.Vector3
  yaw: number
  mode: Mode
  target: THREE.Vector3
  /** Segundos parado antes de vagar de novo. */
  wait: number
  /** Velocidade atual (m/s). */
  speed: number
  cooldown: number
  rng: Rng
  /** Altura do chão sob o monstro (null = ainda não sondado). */
  ground: number | null
  boxes: ShadowBox[]
  /** Vida atual (começa em stats.health). */
  hp: number
  /** Empurrão recebido (m/s, decai). */
  knock: THREE.Vector3
  /** Tempo do tremor de dor. */
  hurt: number
}

/** Degrau máximo que um monstro sobe (m); voadores passam por cima do dobro. */
const STEP_UP = 0.6
/** Queda máxima que um andador aceita (não se joga de penhasco). */
const DROP_MAX = 1.6
/** Além disso (m) o monstro não anima nem refaz a sombra. */
const ANIM_FAR = 30

const v = new THREE.Vector3()

/** Diferença de ângulo em (-π, π]. */
function angleDiff(a: number, b: number) {
  let d = (a - b) % (Math.PI * 2)
  if (d > Math.PI) d -= Math.PI * 2
  if (d <= -Math.PI) d += Math.PI * 2
  return d
}

/**
 * Monstros vivos no mundo. IA simples (sem dano ainda — combate vem depois):
 * - vaga perto de onde nasceu, com pausas;
 * - vê o jogador dentro do alcance de visão: olha para ele;
 * - agressivo persegue até o alcance do ataque (e toca a animação de ataque);
 *   territorial só persegue de perto; arisco foge;
 * - longe demais de casa (coleira), desiste e volta;
 * - não sobe degrau > 0,6 m nem pula de mais de 1,6 m; voadores sobem o dobro,
 *   descem qualquer altura e pairam sobre o chão (a altura de voo é do rig).
 */
export class MonsterLayer {
  readonly group = new THREE.Group()
  /** Gancho para o combate futuro: chamado quando um monstro desfere um ataque. */
  onAttack?: (id: number, spec: MonsterSpec) => void

  private monsters = new Map<number, Monster>()
  private nextId = 1
  private patchMaterial: (m: THREE.MeshLambertMaterial) => void

  constructor({ patchMaterial }: MonsterLayerOptions) {
    this.patchMaterial = patchMaterial
  }

  get count() {
    return this.monsters.size
  }

  /** Cria um monstro em `position` (pés no chão). Seed aleatória se omitida. Retorna o id. */
  spawn(position: THREE.Vector3, seed: number = randomMonsterSeed()): number {
    const id = this.nextId++
    const spec = generateMonster(seed)
    const rig = new MonsterRig(spec, { patchMaterial: this.patchMaterial })
    const rng = createRng(spec.seed ^ 0xa1)
    const yaw = rng() * Math.PI * 2
    rig.root.position.copy(position)
    rig.root.rotation.y = yaw
    rig.root.traverse((o) => (o.userData.monsterId = id))
    this.group.add(rig.root)
    this.monsters.set(id, {
      id,
      spec,
      rig,
      home: position.clone(),
      yaw,
      mode: 'idle',
      target: position.clone(),
      wait: 0.5 + rng() * 2,
      speed: 0,
      cooldown: 0,
      rng,
      ground: null,
      boxes: [],
      hp: spec.stats.health,
      knock: new THREE.Vector3(),
      hurt: 0,
    })
    return id
  }

  remove(id: number): boolean {
    const m = this.monsters.get(id)
    if (!m) return false
    this.group.remove(m.rig.root)
    m.rig.dispose()
    this.monsters.delete(id)
    return true
  }

  clear() {
    for (const id of [...this.monsters.keys()]) this.remove(id)
  }

  list(): MonsterInfo[] {
    return [...this.monsters.values()].map((m) => ({ id: m.id, spec: m.spec, position: m.rig.root.position.clone() }))
  }

  /** Ficha e rig de um monstro (para HUD/combate). */
  get(id: number): { spec: MonsterSpec; rig: MonsterRig } | null {
    const m = this.monsters.get(id)
    return m ? { spec: m.spec, rig: m.rig } : null
  }

  update(dt: number, _time: number, playerPosition: THREE.Vector3, groundHeight: GroundHeight) {
    const step = Math.min(dt, 0.1)
    if (step <= 0) return
    for (const m of this.monsters.values()) {
      this.think(m, step, playerPosition, groundHeight)
      // Empurrão de golpe: desliza e para (sem atravessar parede: só se o chão continuar)
      if (m.knock.lengthSq() > 1e-4) {
        const p = m.rig.root.position
        const nx = p.x + m.knock.x * step
        const nz = p.z + m.knock.z * step
        const g = groundHeight(nx, p.y + 0.3, nz)
        if (g !== null && g - p.y < STEP_UP) {
          p.x = nx
          p.z = nz
        }
        m.knock.multiplyScalar(Math.exp(-step * 7))
      }
      if (m.hurt > 0) {
        m.hurt -= step
        // Tremor de dor: achata e estica rápido
        const k = Math.max(0, m.hurt) * 4
        m.rig.root.scale.set(1 + 0.12 * k, 1 - 0.15 * k, 1 + 0.12 * k)
      } else m.rig.root.scale.set(1, 1, 1)
    }
    this.separate(playerPosition)
    for (const m of this.monsters.values()) {
      const root = m.rig.root
      root.rotation.y = m.yaw
      const d = root.position.distanceTo(playerPosition)
      root.visible = d < hideDistance(m.rig.height)
      if (!root.visible || d > ANIM_FAR) continue
      m.rig.update(step)
      root.updateMatrixWorld(true)
      const boxes: ShadowBox[] = []
      root.traverse((o) => o instanceof THREE.Mesh && !o.userData.noShadow && boxes.push(frameBox([o], m.yaw)))
      m.boxes = boxes
    }
  }

  /** Caixas de sombra (uma por peça) dos monstros visíveis. */
  shadowBoxes(): ShadowBox[] {
    const out: ShadowBox[] = []
    for (const m of this.monsters.values()) if (m.rig.root.visible) out.push(...m.boxes)
    return out
  }

  raycast(raycaster: THREE.Raycaster): MonsterHit | null {
    for (const hit of raycaster.intersectObjects(this.group.children, true)) {
      const m = this.monsters.get(hit.object.userData.monsterId as number)
      if (m) return { id: m.id, spec: m.spec, distance: hit.distance, point: hit.point }
    }
    return null
  }

  /**
   * Golpe: a defesa absorve parte do dano, o empurrão diminui com o tamanho.
   * Quem apanha fica bravo (persegue), a não ser que seja arisco.
   * Retorna o dano aplicado e se morreu (já removido) — ou null se não existe.
   */
  damage(id: number, amount: number, push: THREE.Vector3): { dealt: number; killed: boolean; position: THREE.Vector3; spec: MonsterSpec } | null {
    const m = this.monsters.get(id)
    if (!m) return null
    const dealt = Math.max(1, Math.round(amount - m.spec.stats.defense * 0.5))
    m.hp -= dealt
    m.knock.addScaledVector(push, 1 / Math.max(0.6, m.rig.height))
    m.hurt = 0.25
    if (m.mode !== 'flee') m.mode = m.spec.stats.temperament === 'skittish' ? 'flee' : 'chase'
    const position = m.rig.root.position.clone().setY(m.rig.root.position.y + m.rig.height * 0.5)
    const killed = m.hp <= 0
    if (killed) this.remove(id)
    return { dealt, killed, position, spec: m.spec }
  }

  /** Vida atual / máxima (barra no HUD). */
  health(id: number): [number, number] | null {
    const m = this.monsters.get(id)
    return m ? [Math.max(0, m.hp), m.spec.stats.health] : null
  }

  dispose() {
    this.clear()
  }

  // --- IA ---

  private think(m: Monster, dt: number, player: THREE.Vector3, ground: GroundHeight) {
    const { stats } = m.spec
    const rig = m.rig
    const pos = rig.root.position
    if (m.ground === null) m.ground = ground(pos.x, pos.y + 0.5, pos.z) ?? pos.y

    const toPlayerX = player.x - pos.x
    const toPlayerZ = player.z - pos.z
    const dist = Math.hypot(toPlayerX, toPlayerZ)
    const yawToPlayer = Math.atan2(toPlayerX, toPlayerZ)
    const sees = dist < stats.sight && Math.abs(player.y - pos.y) < 4
    const fromHome = Math.hypot(pos.x - m.home.x, pos.z - m.home.z)
    const leash = stats.sight * 2 + 6
    m.cooldown -= dt

    // Decide o modo
    if (m.mode === 'return' && fromHome < 1.5) {
      m.mode = 'idle'
      m.wait = 1 + m.rng() * 2
    }
    if (m.mode !== 'return' && fromHome > leash) m.mode = 'return'
    if (m.mode !== 'return') {
      if (sees) {
        const t = stats.temperament
        if (t === 'aggressive' || (t === 'territorial' && dist < stats.sight * 0.4)) m.mode = 'chase'
        else if (t === 'skittish' && dist < stats.sight * 0.6) m.mode = 'flee'
        else m.mode = 'watch'
      } else if (m.mode === 'chase' || m.mode === 'watch' || m.mode === 'flee') {
        m.mode = 'idle'
        m.wait = 1 + m.rng() * 2
      }
    }

    let moveTo: THREE.Vector3 | null = null
    let pace = 0
    // Distância que o monstro mantém: atirador fica longe, corpo a corpo encosta
    const keep = stats.projectile ? Math.min(stats.attackRange, stats.sight) * 0.6 : rig.radius + 0.4 + stats.attackRange * 0.5
    switch (m.mode) {
      case 'chase':
        if (dist > keep) {
          moveTo = v.set(player.x, pos.y, player.z)
          pace = 1
        }
        if (m.cooldown <= 0 && dist <= (stats.projectile ? stats.attackRange : keep + 0.3)) {
          rig.attack()
          m.cooldown = 1.2 + m.rng() * 0.8
          this.onAttack?.(m.id, m.spec)
        }
        break
      case 'flee':
        moveTo = v.set(pos.x - (toPlayerX / (dist || 1)) * 3, pos.y, pos.z - (toPlayerZ / (dist || 1)) * 3)
        pace = 1
        break
      case 'return':
        moveTo = m.home
        pace = 0.6
        break
      case 'wander':
        if (Math.hypot(m.target.x - pos.x, m.target.z - pos.z) < 0.3) {
          m.mode = 'idle'
          m.wait = 1.5 + m.rng() * 3
        } else {
          moveTo = m.target
          pace = 0.4
        }
        break
      case 'idle':
        m.wait -= dt
        if (m.wait <= 0) {
          const r = (2 + m.spec.size * 1.5) * Math.sqrt(m.rng())
          const a = m.rng() * Math.PI * 2
          m.target.set(m.home.x + Math.sin(a) * r, m.home.y, m.home.z + Math.cos(a) * r)
          m.mode = 'wander'
        }
        break
      case 'watch':
        break
    }

    // Vira o corpo: para onde anda, ou devagar para o jogador quando só vigia
    let speed = 0
    if (moveTo) {
      const want = Math.atan2(moveTo.x - pos.x, moveTo.z - pos.z)
      const diff = angleDiff(want, m.yaw)
      m.yaw += Math.sign(diff) * Math.min(Math.abs(diff), dt * 4)
      // Só anda quando já está mais ou menos de frente
      speed = stats.speed * pace * Math.max(0, Math.cos(diff))
      const stepLen = speed * dt
      if (stepLen > 0) {
        const sx = Math.sin(m.yaw)
        const sz = Math.cos(m.yaw)
        const ahead = this.standAt(m, pos.x + sx * (stepLen + rig.radius), pos.z + sz * (stepLen + rig.radius), ground)
        const next = ahead === null ? null : this.standAt(m, pos.x + sx * stepLen, pos.z + sz * stepLen, ground)
        if (next === null) {
          // Parede, degrau alto ou buraco: desiste deste rumo
          speed = 0
          if (m.mode === 'wander' || m.mode === 'flee') {
            m.mode = 'idle'
            m.wait = 0.5 + m.rng()
          } else if (m.mode === 'return') m.home.copy(pos)
        } else {
          pos.x += sx * stepLen
          pos.z += sz * stepLen
          m.ground = next
        }
      }
    } else if (sees && (m.mode === 'watch' || m.mode === 'chase')) {
      const diff = angleDiff(yawToPlayer, m.yaw)
      if (Math.abs(diff) > 0.6) m.yaw += Math.sign(diff) * Math.min(Math.abs(diff), dt * 2)
    }
    m.speed = speed
    m.yaw = angleDiff(m.yaw, 0)

    // Assenta no chão (cai/sobe suave)
    pos.y += (m.ground - pos.y) * Math.min(1, dt * 12)

    rig.walk += ((speed > 0.05 ? 1 : 0) - rig.walk) * (1 - Math.exp(-dt * 8))
    rig.moveSpeed = speed
    rig.lookYaw = sees && m.mode !== 'flee' ? angleDiff(yawToPlayer, m.yaw) : null
  }

  /** Altura do chão onde o monstro pode pisar em (x, z), ou null se não pode. */
  private standAt(m: Monster, x: number, z: number, ground: GroundHeight): number | null {
    const base = m.ground ?? m.rig.root.position.y
    const flies = m.spec.stats.flies
    // Sonda à altura do corpo: pega parede (o "chão" sob a sonda fica alto demais)
    const bodyH = Math.min(1.5, Math.max(0.7, (m.rig.height - m.rig.hover) * 0.8))
    const top = ground(x, base + bodyH, z)
    const climb = flies ? STEP_UP * 2 : STEP_UP
    if (top === null || top > base + climb) return null
    if (!flies && top < base - DROP_MAX) return null
    return top
  }

  /** Monstros não se atravessam nem entram no jogador. */
  private separate(player: THREE.Vector3) {
    const list = [...this.monsters.values()]
    for (let i = 0; i < list.length; i++) {
      const a = list[i].rig
      const pa = a.root.position
      for (let j = i + 1; j < list.length; j++) {
        const b = list[j].rig
        const pb = b.root.position
        const dx = pb.x - pa.x
        const dz = pb.z - pa.z
        const d = Math.hypot(dx, dz)
        const min = (a.radius + b.radius) * 0.8
        if (d >= min || d < 1e-4) continue
        const push = (min - d) / 2 / d
        pa.x -= dx * push
        pa.z -= dz * push
        pb.x += dx * push
        pb.z += dz * push
      }
      const dx = pa.x - player.x
      const dz = pa.z - player.z
      const d = Math.hypot(dx, dz)
      const min = a.radius * 0.8 + 0.3
      if (d < min && d > 1e-4 && Math.abs(player.y - pa.y) < 2) {
        pa.x += (dx / d) * (min - d)
        pa.z += (dz / d) * (min - d)
      }
    }
  }
}
