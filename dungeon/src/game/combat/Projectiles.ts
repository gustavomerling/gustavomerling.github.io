import * as THREE from 'three'
import type { MaterialSource } from '../../assets/furniture'
import { buildArrow } from '../../assets/equipment'
import type { LightSource } from '../../engine/LightPool'
import type { Effects, Surface } from './Effects'

/** Resultado de um raio contra o mundo (blocos, móveis, objetos, monstros). */
export interface WorldHit {
  distance: number
  point: THREE.Vector3
  normal: THREE.Vector3
  surface: Surface
  /** Algo que se mexe (porta, personagem): marca ou flecha presa vai junto. */
  attach?: THREE.Object3D
  /** Objeto de superfície atingido (arbusto). */
  itemKey?: number
  /** Monstro atingido. */
  monsterId?: number
}

export interface CastOptions {
  /** Considera arbustos/capim? (flecha passa por eles; bola de fogo não) */
  plants?: boolean
}

export type CastFn = (origin: THREE.Vector3, dir: THREE.Vector3, far: number, opts?: CastOptions) => WorldHit | null

/** Quem leva o golpe (monstros): recebe dano e empurrão. */
export type DamageFn = (monsterId: number, damage: number, push: THREE.Vector3) => void
/** O que causou um acerto no mundo (decide se quebra, se pega fogo...). */
export type HitCause = 'sword' | 'bash' | 'arrow' | 'fireball'
/** Acerto em qualquer coisa do mundo (caixote, pote, parede), para quem quiser reagir. */
export type WorldHitFn = (hit: WorldHit, cause: HitCause, damage: number) => void

/** Eventos sonoros dos projéteis. */
export type ProjectileSound =
  | { kind: 'arrow-hit'; hit: WorldHit }
  | { kind: 'explode'; at: THREE.Vector3 }
  | { kind: 'splash'; at: THREE.Vector3; strength: number }
  | { kind: 'fizzle'; at: THREE.Vector3 }

/** Dano em área (explosão). */
export type AreaDamageFn = (center: THREE.Vector3, radius: number, damage: number) => void

/**
 * Água que os projéteis atravessam (opcional): nível, onde existe, e o que
 * fazer quando algo bate nela. Superfície com ondas e correnteza são opcionais.
 */
export interface ProjectileWater {
  level: number
  contains(x: number, z: number): boolean
  /** Onda circular a partir de (x, z), começando agora. */
  splash(x: number, z: number, strength: number): void
  surfaceAt?(x: number, z: number): number
  currentAt?(x: number, z: number, out?: { x: number; z: number }): { x: number; z: number }
}

const GRAVITY = 9.8
/** Comprimento da flecha do encaixe à ponta (ver buildArrow). */
const ARROW_LEN = 0.67
const MAX_ARROWS = 40
const FIREBALL_SPEED = 15
const FIREBALL_LIFE = 3

type ArrowState = 'fly' | 'stuck' | 'loose' | 'rest' | 'float'

interface Arrow {
  group: THREE.Group
  vel: THREE.Vector3
  spin: THREE.Vector3
  state: ArrowState
  age: number
  damage: number
  /** Fase do balanço boiando. */
  phase: number
}

interface Fireball {
  group: THREE.Group
  vel: THREE.Vector3
  life: number
  source: LightSource
}

const _a = new THREE.Vector3()
const _b = new THREE.Vector3()
const _dir = new THREE.Vector3()
const _c = new THREE.Vector3()
const _up = new THREE.Vector3(0, 1, 0)
const SPLASH_COLORS = [0xa8c4d4, 0xd8ecf4, 0x7a98a8]

/**
 * Flechas (gravidade; prendem em madeira, quicam e caem na pedra) e bolas de
 * fogo (voam reto com luz própria e explodem no que tocarem).
 */
export class Projectiles {
  readonly group = new THREE.Group()
  onDamage?: DamageFn
  onAreaDamage?: AreaDamageFn
  /** Acerto de flecha/bola de fogo no mundo (caixotes quebráveis etc.). */
  onWorldHit?: WorldHitFn
  /** Explosão de bola de fogo (centro), além do dano em monstros. */
  onExplode?: (at: THREE.Vector3) => void
  onSound?: (e: ProjectileSound) => void
  /** Água do mapa: flechas boiam, bolas de fogo apagam. null = sem água. */
  water: ProjectileWater | null = null
  private arrows: Arrow[] = []
  private fireballs: Fireball[] = []
  private sources: LightSource[] = []
  private fireGeo = [new THREE.BoxGeometry(0.11, 0.11, 0.11), new THREE.BoxGeometry(0.2, 0.2, 0.2)]
  private fireMat = [
    new THREE.MeshBasicMaterial({ color: 0xffe9a0 }),
    new THREE.MeshBasicMaterial({ color: 0xff6a18, transparent: true, opacity: 0.55, depthWrite: false }),
  ]

  private readonly material: MaterialSource
  private readonly cast: CastFn
  private readonly effects: Effects
  private readonly lightsChanged: () => void
  private readonly flow = { x: 0, z: 0 }

  constructor(material: MaterialSource, cast: CastFn, effects: Effects, lightsChanged: () => void) {
    this.material = material
    this.cast = cast
    this.effects = effects
    this.lightsChanged = lightsChanged
  }

  get lightSources(): LightSource[] {
    return this.sources
  }

  get arrowCount() {
    return this.arrows.length
  }

  /** Atira uma flecha do ponto ``from`` na direção ``dir`` (m/s em ``speed``). */
  shootArrow(from: THREE.Vector3, dir: THREE.Vector3, speed: number, damage: number) {
    const group = buildArrow(this.material)
    group.traverse((o) => {
      o.raycast = () => {}
      o.userData.noShadow = true
    })
    group.position.copy(from)
    group.lookAt(_a.copy(from).add(dir))
    this.group.add(group)
    this.arrows.push({ group, vel: dir.clone().normalize().multiplyScalar(speed), spin: new THREE.Vector3(), state: 'fly', age: 0, damage, phase: Math.random() * Math.PI * 2 })
    if (this.arrows.length > MAX_ARROWS) this.removeArrow(0)
  }

  shootFireball(from: THREE.Vector3, dir: THREE.Vector3) {
    const group = new THREE.Group()
    group.add(new THREE.Mesh(this.fireGeo[0], this.fireMat[0]), new THREE.Mesh(this.fireGeo[1], this.fireMat[1]))
    group.traverse((o) => (o.raycast = () => {}))
    group.position.copy(from)
    this.group.add(group)
    const source: LightSource = { position: group.position, light: { color: 0xff8a30, intensity: 7, distance: 7, flicker: 0.35, offsetY: 0 }, phase: Math.random() }
    this.fireballs.push({ group, vel: dir.clone().normalize().multiplyScalar(FIREBALL_SPEED), life: FIREBALL_LIFE, source })
    this.refresh()
  }

  /** Flecha parada (presa ou no chão) mais perto do raio, ao alcance. Retorna o índice. */
  pickable(ray: THREE.Ray, reach: number): number | null {
    let best: number | null = null
    let bestD = 0.22
    this.arrows.forEach((a, i) => {
      if (a.state !== 'stuck' && a.state !== 'rest' && a.state !== 'float') return
      // Meio da haste
      const mid = a.group.localToWorld(_a.set(0, 0, ARROW_LEN / 2))
      const along = _b.copy(mid).sub(ray.origin).dot(ray.direction)
      if (along < 0 || along > reach) return
      const d = ray.distanceToPoint(mid)
      if (d < bestD) {
        bestD = d
        best = i
      }
    })
    return best
  }

  removeArrow(i: number) {
    const [a] = this.arrows.splice(i, 1)
    if (!a) return
    a.group.removeFromParent()
    a.group.traverse((o) => o instanceof THREE.Mesh && o.geometry.dispose())
  }

  update(dt: number) {
    const step = Math.min(dt, 0.05)
    for (let i = this.arrows.length - 1; i >= 0; i--) this.updateArrow(i, step)
    this.updateFireballs(step)
  }

  private updateArrow(i: number, dt: number) {
    const a = this.arrows[i]
    a.age += dt
    // Presa num móvel que sumiu: a flecha vai junto
    if (!a.group.parent || (a.group.parent !== this.group && !isInScene(a.group))) {
      this.arrows.splice(i, 1)
      return
    }
    if (a.state === 'fly') {
      if (a.age > 8) return this.removeArrow(i)
      a.vel.y -= GRAVITY * dt
      const speed = a.vel.length()
      _dir.copy(a.vel).divideScalar(speed)
      // Raio a partir da ponta, no deslocamento deste passo
      const tip = _a.copy(a.group.position).addScaledVector(_dir, ARROW_LEN)
      // Embaixo d'água a flecha perde força rápido e acaba subindo para boiar
      if (this.underwater(tip)) {
        a.vel.multiplyScalar(Math.exp(-dt * 4))
        a.vel.y += GRAVITY * dt * 0.8
        if (speed < 1.5) return this.startFloating(a, tip, false)
      }
      const hit = this.cast(tip, _dir, speed * dt + 0.02)
      const wt = this.waterCrossing(tip, _dir, speed * dt + 0.02)
      if (wt !== null && (!hit || wt < hit.distance)) {
        const at = tip.addScaledVector(_dir, wt)
        this.splashAt(at, Math.min(2, 0.6 + speed / 25), 14)
        return this.startFloating(a, at, true)
      }
      if (!hit) {
        a.group.position.addScaledVector(a.vel, dt)
        a.group.lookAt(_b.copy(a.group.position).add(_dir))
        return
      }
      this.onSound?.({ kind: 'arrow-hit', hit })
      this.onWorldHit?.(hit, 'arrow', a.damage * Math.min(1.5, speed / 25))
      if (hit.monsterId !== undefined) this.onDamage?.(hit.monsterId, a.damage * Math.min(1.5, speed / 25), _dir.clone().multiplyScalar(2))
      if (hit.surface === 'wood' || hit.surface === 'flesh' || hit.surface === 'plant' || hit.monsterId !== undefined) {
        // Entra: a ponta afunda uns centímetros e a flecha fica presa (e vai junto se o alvo se mexer)
        const depth = hit.surface === 'wood' ? 0.09 : 0.14
        a.group.position.copy(hit.point).addScaledVector(_dir, depth - ARROW_LEN)
        a.group.lookAt(_b.copy(a.group.position).add(_dir))
        a.state = 'stuck'
        if (hit.attach) hit.attach.attach(a.group)
        if (hit.surface === 'wood')
          this.effects.burst(hit.point, hit.normal, { count: 5, color: [0x8a6236, 0x5e4022], speed: [0.8, 2], life: [0.3, 0.6], size: [0.015, 0.03], gravity: 9, spread: 0.8, shrink: false })
        return
      }
      // Pedra (ou outra coisa dura): quica, perde força e cai
      a.group.position.copy(hit.point).addScaledVector(_dir, -ARROW_LEN - 0.01)
      const vn = hit.normal.dot(a.vel)
      a.vel.addScaledVector(hit.normal, -2 * vn).multiplyScalar(0.22)
      a.vel.x += (Math.random() - 0.5) * 1.5
      a.vel.z += (Math.random() - 0.5) * 1.5
      a.spin.set((Math.random() - 0.5) * 30, (Math.random() - 0.5) * 20, 0)
      a.state = 'loose'
      if (hit.surface === 'stone') {
        this.effects.burst(hit.point, hit.normal, { count: 6, color: [0xfff0b0, 0xffc050], speed: [1.5, 4], life: [0.1, 0.3], size: [0.012, 0.02], gravity: 6, spread: 0.9 })
        this.effects.decal('chip', hit.point, hit.normal, 0.06)
      }
      return
    }
    if (a.state === 'loose') {
      // Caiu para fora do mapa
      if (a.group.position.y < -40) return this.removeArrow(i)
      a.vel.y -= GRAVITY * dt
      const speed = a.vel.length()
      if (speed > 1e-4) {
        _dir.copy(a.vel).divideScalar(speed)
        // Centro da flecha caindo
        const mid = a.group.localToWorld(_a.set(0, 0, ARROW_LEN / 2))
        const hit = this.cast(mid, _dir, speed * dt + 0.03)
        const wt = this.waterCrossing(mid, _dir, speed * dt + 0.03)
        if (wt !== null && (!hit || wt < hit.distance)) {
          const at = mid.addScaledVector(_dir, wt)
          this.splashAt(at, 0.6, 6)
          return this.startFloating(a, at, true)
        }
        if (hit) {
          const vn = hit.normal.dot(a.vel)
          a.vel.addScaledVector(hit.normal, -1.4 * vn).multiplyScalar(0.35)
          a.spin.multiplyScalar(0.4)
          if (hit.normal.y > 0.6 && a.vel.length() < 1.2) {
            // Deita no chão, mantendo a direção horizontal
            const fwd = a.group.getWorldDirection(_b).setY(0)
            if (fwd.lengthSq() < 1e-4) fwd.set(1, 0, 0)
            fwd.normalize()
            const center = hit.point.clone().addScaledVector(hit.normal, 0.012)
            a.group.position.copy(center).addScaledVector(fwd, -ARROW_LEN / 2)
            a.group.lookAt(_a.copy(a.group.position).add(fwd))
            a.group.rotateZ(Math.random() * Math.PI)
            a.state = 'rest'
            return
          }
        } else a.group.position.addScaledVector(a.vel, dt)
      }
      a.group.rotateX(a.spin.x * dt)
      a.group.rotateY(a.spin.y * dt)
      if (a.age > 15) a.state = 'rest'
      return
    }
    if (a.state === 'float') this.updateFloating(a, i, dt)
  }

  /** Ponto (do mundo) embaixo da superfície d'água? */
  private underwater(p: THREE.Vector3) {
    const w = this.water
    if (!w || !w.contains(p.x, p.z)) return false
    return p.y < (w.surfaceAt?.(p.x, p.z) ?? w.level)
  }

  /**
   * Distância, ao longo de `dir` a partir de `from`, em que o segmento fura a
   * superfície d'água de cima para baixo (null = não fura até `far`).
   */
  private waterCrossing(from: THREE.Vector3, dir: THREE.Vector3, far: number): number | null {
    const w = this.water
    if (!w || dir.y >= -1e-4) return null
    const surface = w.contains(from.x, from.z) ? (w.surfaceAt?.(from.x, from.z) ?? w.level) : w.level
    if (from.y < surface) return null
    const t = (from.y - surface) / -dir.y
    if (t > far) return null
    const x = from.x + dir.x * t
    const z = from.z + dir.z * t
    return w.contains(x, z) ? t : null
  }

  /** Respingo (gotas subindo) + anel na água em `at`. */
  private splashAt(at: THREE.Vector3, strength: number, count: number) {
    this.water?.splash(at.x, at.z, strength)
    this.onSound?.({ kind: 'splash', at, strength })
    this.effects.burst(_c.copy(at).setY(at.y + 0.02), _up, { count, color: SPLASH_COLORS, speed: [0.8, 2.6], life: [0.3, 0.7], size: [0.015, 0.04], gravity: 8, spread: 0.6 })
  }

  /** A flecha deita na água e passa a boiar (centro em `at`). */
  private startFloating(a: Arrow, at: THREE.Vector3, keepDrift: boolean) {
    const center = _c.copy(at)
    const fwd = _b.copy(a.vel).setY(0)
    if (fwd.lengthSq() < 1e-6) a.group.getWorldDirection(fwd).setY(0)
    if (fwd.lengthSq() < 1e-6) fwd.set(1, 0, 0)
    fwd.normalize()
    // Sobra um pouquinho do embalo, que a água freia
    a.vel.setY(0).multiplyScalar(keepDrift ? 0.08 : 0)
    a.spin.set(0, 0, 0)
    a.group.position.copy(center).addScaledVector(fwd, -ARROW_LEN / 2)
    a.group.lookAt(_a.copy(a.group.position).add(fwd))
    a.group.rotateZ(Math.random() * Math.PI)
    a.state = 'float'
    a.age = 0
  }

  /** Boiando: sobe e desce com as ondas, deriva com a correnteza e para na margem. */
  private updateFloating(a: Arrow, i: number, dt: number) {
    const w = this.water
    if (!w) {
      a.state = 'rest'
      return
    }
    // Some depois de um tempo (ou se a correnteza levou para fora da água)
    a.group.updateMatrixWorld()
    const mid = a.group.localToWorld(_a.set(0, 0, ARROW_LEN / 2))
    if (a.age > 120 || !w.contains(mid.x, mid.z)) return this.removeArrow(i)
    const c = w.currentAt ? w.currentAt(mid.x, mid.z, this.flow) : { x: 0, z: 0 }
    a.vel.multiplyScalar(Math.exp(-dt * 0.8))
    const vx = a.vel.x + c.x
    const vz = a.vel.z + c.z
    const sp = Math.hypot(vx, vz)
    if (sp > 1e-3) {
      _dir.set(vx / sp, 0, vz / sp)
      // Encalha: algo sólido logo à frente (margem, pilar da ponte)
      if (!this.cast(mid, _dir, sp * dt + 0.3)) {
        a.group.position.x += vx * dt
        a.group.position.z += vz * dt
      } else a.vel.set(0, 0, 0)
      // Gira devagar até alinhar com a correnteza (em volta do meio da haste)
      const cs = Math.hypot(c.x, c.z)
      if (cs > 0.05) {
        const f = a.group.getWorldDirection(_b).setY(0)
        if (f.lengthSq() > 1e-6) {
          f.normalize()
          let ang = Math.atan2(f.z * c.x - f.x * c.z, f.x * c.x + f.z * c.z)
          // A flecha é simétrica para o giro: alinha pelo lado mais perto
          if (ang > Math.PI / 2) ang -= Math.PI
          else if (ang < -Math.PI / 2) ang += Math.PI
          a.group.updateMatrixWorld()
          const before = _c.copy(a.group.localToWorld(_a.set(0, 0, ARROW_LEN / 2)))
          a.group.rotateOnWorldAxis(_up, ang * Math.min(1, dt * 0.6))
          a.group.updateMatrixWorld()
          const after = a.group.localToWorld(_a.set(0, 0, ARROW_LEN / 2))
          a.group.position.x += before.x - after.x
          a.group.position.z += before.z - after.z
        }
      }
    }
    // Altura: superfície com ondas + um balanço próprio (embaixo d'água, sobe devagar)
    a.group.updateMatrixWorld()
    const m = a.group.localToWorld(_a.set(0, 0, ARROW_LEN / 2))
    const surface = w.surfaceAt?.(m.x, m.z) ?? w.level
    const target = surface + 0.012 + Math.sin(a.age * 2.3 + a.phase) * 0.008
    a.group.position.y += (target - m.y) * Math.min(1, dt * (m.y < target - 0.1 ? 2.5 : 12))
  }

  private updateFireballs(dt: number) {
    let changed = false
    for (let i = this.fireballs.length - 1; i >= 0; i--) {
      const f = this.fireballs[i]
      f.life -= dt
      const speed = f.vel.length()
      _dir.copy(f.vel).divideScalar(speed)
      const hit = this.cast(f.group.position, _dir, speed * dt + 0.08, { plants: true })
      // Água: bola de fogo que encosta nela (ou nasce embaixo dela) apaga num chiado de vapor
      const wt = this.waterCrossing(f.group.position, _dir, speed * dt + 0.08)
      if (this.underwater(f.group.position) || (wt !== null && (!hit || wt < hit.distance))) {
        const at = f.group.position.clone()
        if (wt !== null) at.addScaledVector(_dir, wt)
        this.extinguish(at)
        f.group.removeFromParent()
        this.fireballs.splice(i, 1)
        changed = true
        continue
      }
      f.group.rotation.x += dt * 9
      f.group.rotation.y += dt * 7
      if (!hit && f.life > 0) {
        f.group.position.addScaledVector(f.vel, dt)
        // Rastro de brasas
        this.effects.burst(f.group.position, _a.copy(_dir).negate(), { count: 2, color: [0xffc050, 0xff7020, 0xff4010], speed: [0.3, 1.2], life: [0.15, 0.35], size: [0.03, 0.06], gravity: -1, drag: 3, spread: 1 })
        continue
      }
      const at = hit ? hit.point : f.group.position.clone()
      const normal = hit ? hit.normal : _a.copy(_dir).negate()
      // Planta não leva chamuscado: pega fogo
      this.effects.explode(at, normal, hit?.attach, !!hit && hit.surface !== 'plant')
      if (hit?.itemKey !== undefined && hit.surface === 'plant') this.effects.ignite(hit.itemKey, hit.point.clone().setY(hit.point.y - 0.35))
      if (hit?.monsterId !== undefined) this.onDamage?.(hit.monsterId, 18, _dir.clone().multiplyScalar(4))
      this.onAreaDamage?.(at, 2.2, 10)
      if (hit) this.onWorldHit?.(hit, 'fireball', 18)
      this.onExplode?.(at)
      this.onSound?.({ kind: 'explode', at })
      f.group.removeFromParent()
      this.fireballs.splice(i, 1)
      changed = true
    }
    if (changed) this.refresh()
  }

  /** Bola de fogo apagada na água: respingo, vapor cinza subindo e umas brasas. */
  private extinguish(at: THREE.Vector3) {
    const w = this.water
    const surface = w ? (w.surfaceAt?.(at.x, at.z) ?? w.level) : at.y
    const top = _c.set(at.x, Math.max(at.y, surface) + 0.03, at.z)
    w?.splash(at.x, at.z, 1.8)
    this.onSound?.({ kind: 'fizzle', at })
    this.effects.burst(top, _up, { count: 12, color: SPLASH_COLORS, speed: [0.8, 2.2], life: [0.3, 0.6], size: [0.015, 0.035], gravity: 8, spread: 0.7 })
    this.effects.burst(top, _up, { count: 18, color: [0xc8c8c8, 0x9a9a9a, 0xe4e4e4], speed: [0.4, 1.4], life: [0.9, 1.8], size: [0.08, 0.18], gravity: -1.5, drag: 1.6, spread: 0.9, shrink: false })
    this.effects.burst(top, _up, { count: 5, color: [0xffc050, 0xff7020], speed: [0.6, 1.6], life: [0.1, 0.25], size: [0.015, 0.03], gravity: 4, spread: 1 })
  }

  private refresh() {
    this.sources = this.fireballs.map((f) => f.source)
    this.lightsChanged()
  }

  clear() {
    while (this.arrows.length) this.removeArrow(0)
    for (const f of this.fireballs) f.group.removeFromParent()
    this.fireballs = []
    this.refresh()
  }

  dispose() {
    this.clear()
    this.fireGeo.forEach((g) => g.dispose())
    this.fireMat.forEach((m) => m.dispose())
  }
}

function isInScene(o: THREE.Object3D) {
  let p: THREE.Object3D | null = o
  while (p.parent) p = p.parent
  return p instanceof THREE.Scene
}
