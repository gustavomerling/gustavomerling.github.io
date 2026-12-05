import * as THREE from 'three'
import type { MaterialSource } from '../../assets/furniture'
import { findEquipment, type EquipmentModel } from '../../assets/equipment'
import { findItem } from '../../assets/items'
import { Billboard } from '../../engine/Billboard'
import type { PlayerBody, ArmPose } from '../../world/PlayerBody'
import type { Inventory, Stack } from '../inventory'
import type { Effects } from './Effects'
import type { CastFn, DamageFn, Projectiles, WorldHit, WorldHitFn } from './Projectiles'

/** Eventos sonoros das mãos do jogador (o áudio decide o timbre). */
export type CombatSound =
  | { kind: 'swing'; heavy: boolean }
  | { kind: 'hit'; hit: WorldHit; cause: 'sword' | 'bash' }
  | { kind: 'bow'; power: number }
  | { kind: 'cast'; triple: boolean }

/** Botões do mouse neste frame (o jogo decide se valem: menu aberto não). */
export interface CombatInput {
  /** LMB segurado / apertado / solto. */
  primary: boolean
  primaryPressed: boolean
  primaryReleased: boolean
  /** RMB segurado. */
  secondary: boolean
}

/** Pose fixa no espaço da câmera: mão e orientação do objeto (Euler YXZ). */
interface Key {
  hand: THREE.Vector3
  item: THREE.Quaternion
}
const key = (x: number, y: number, z: number, rx: number, ry: number, rz: number): Key => ({
  hand: new THREE.Vector3(x, y, z),
  item: new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')),
})
const PI = Math.PI

/** Espada em guarda: lâmina para cima, levemente à frente e para dentro. */
const SWORD_REST = key(0.34, -0.42, -0.45, -0.28, 0, 0.12)

/**
 * Golpe de espada: guarda → preparo → corte → guarda. `cut` = giro da
 * marca na madeira (o talho segue a direção do golpe).
 */
interface Swing {
  windup: Key
  strike: Key
  /** Duração do preparo, do corte e da volta (s). */
  times: [number, number, number]
  damage: number
  cut: number
}
/** Combo de 3: diagonal (direita→esquerda), revés horizontal (esquerda→direita), golpe de cima. */
const COMBO: Swing[] = [
  { windup: key(0.42, -0.12, -0.36, -0.1, 0, -0.7), strike: key(-0.14, -0.42, -0.5, -1.4, 0, 1.45), times: [0.09, 0.11, 0.24], damage: 22, cut: 0 },
  { windup: key(-0.2, -0.24, -0.42, -1.35, 0, 1.5), strike: key(0.46, -0.26, -0.44, -1.35, 0, -1.5), times: [0.08, 0.11, 0.24], damage: 22, cut: -PI / 4 },
  { windup: key(0.16, 0.06, -0.28, 0.55, 0, 0.1), strike: key(0.1, -0.46, -0.56, -1.65, 0, 0.05), times: [0.16, 0.12, 0.32], damage: 40, cut: PI / 4 },
]
/** Clicar até este tempo depois do fim do golpe emenda o próximo do combo. */
const COMBO_WINDOW = 0.35
const STAFF = {
  rest: key(0.3, -0.42, -0.48, -0.78, 0, 0.12),
  charge: key(0.26, -0.36, -0.52, -0.92, 0, 0.06),
  cast: key(0.24, -0.32, -0.66, -1.12, 0, 0),
}
const SHIELD = {
  rest: key(-0.5, -0.6, -0.32, 0.25, PI + 0.5, 0.2),
  raised: key(-0.22, -0.22, -0.45, 0, PI + 0.12, 0),
  bash: key(-0.14, -0.16, -0.68, -0.1, PI, 0),
}
const TORCH = key(-0.32, -0.36, -0.5, -0.35, 0, -0.15)
const HELD_ITEM = key(0.26, -0.28, -0.48, 0.3, 0, 0)
/** Arco na mão direita, à direita da tela; puxando ele sobe e vem para a mira. */
const BOW = {
  low: key(0.3, -0.34, -0.5, -0.1, PI, -0.45),
  aim: key(0.2, -0.17, -0.5, 0, PI, -0.18),
}

const SWORD_REACH = 2.3
const BASH_TIME = 0.35
const BASH_COOLDOWN = 0.8
const BASH_REACH = 1.6
const DRAW_TIME = 0.9
/** Segurar o cajado esse tanto e soltar = três bolas. */
const CHARGE_TIME = 0.6
const CAST_COOLDOWN = 0.45
const FAN = (15 * PI) / 180

const ease = (t: number) => t * t * (3 - 2 * t)
const _a = new THREE.Vector3()
const _q = new THREE.Quaternion()
const UP = new THREE.Vector3(0, 1, 0)

/** Mistura duas poses (t 0..1) num ArmPose existente. */
function mix(out: ArmPose, a: Key, b: Key, t: number) {
  out.hand.copy(a.hand).lerp(b.hand, t)
  out.item.copy(a.item).slerp(b.item, t)
}

interface Held {
  stack: Stack | null
  model: EquipmentModel | null
  root: THREE.Object3D | null
}

/**
 * O que o jogador segura e faz com isso: monta os modelos nas mãos (pegadores
 * do PlayerBody), anima os braços no espaço da câmera e dispara as ações —
 * golpe de espada, flecha, bola de fogo, escudo (defesa e empurrão).
 */
export class PlayerCombat {
  readonly group = new THREE.Group()
  /** Escudo levantado agora (monstros vão consultar). */
  blocking = false
  /** Ponta da tocha (mundo) quando acesa na mão; null sem tocha. */
  readonly torchTip = new THREE.Vector3()
  torchLit = false
  onDamage?: DamageFn
  /** Som de cada ação (golpe, acerto, arco, magia). */
  onSound?: (e: CombatSound) => void
  /** Golpe acertou algo do mundo (caixote quebrável, pote...). */
  onWorldHit?: WorldHitFn

  private right: Held = { stack: null, model: null, root: null }
  private left: Held = { stack: null, model: null, root: null }
  private version = -1
  private raiseR = 0
  private raiseL = 0
  private poseR: ArmPose = { hand: new THREE.Vector3(), item: new THREE.Quaternion(), weight: 0 }
  private poseL: ArmPose = { hand: new THREE.Vector3(), item: new THREE.Quaternion(), weight: 0 }
  private swing = -1
  private swingHit = false
  /** Golpe atual do combo (0..2), clique guardado e tempo desde o último golpe. */
  private combo = 0
  private queued = false
  private sinceSwing = 99
  private swingFrom: Key = SWORD_REST
  private lastStrike: Key | null = null
  private bash = -1
  private bashCooldown = 0
  private draw = 0
  private charge = -1
  private cast = 0
  private cooldown = 0
  private shield = 0
  private flame: Billboard
  private time = 0

  private readonly body: PlayerBody
  private readonly inventory: Inventory
  private readonly material: MaterialSource
  private readonly castRay: CastFn
  private readonly effects: Effects
  private readonly projectiles: Projectiles

  constructor(body: PlayerBody, inventory: Inventory, material: MaterialSource, castRay: CastFn, effects: Effects, projectiles: Projectiles) {
    this.body = body
    this.inventory = inventory
    this.material = material
    this.castRay = castRay
    this.effects = effects
    this.projectiles = projectiles
    this.flame = new Billboard('candle-flame', 0.12, 0.2)
    this.flame.mesh.raycast = () => {}
    this.flame.mesh.visible = false
    this.group.add(this.flame.mesh)
  }

  /** Arco na mão: o escudo/tocha vai para as costas. */
  private get bowMode() {
    return this.right.stack?.kind === 'equipment' && this.right.stack.id === 'bow'
  }

  private build(stack: Stack | null): Held {
    if (!stack) return { stack, model: null, root: null }
    if (stack.kind === 'equipment') {
      const def = findEquipment(stack.id)
      if (!def) return { stack, model: null, root: null }
      const model = def.build(this.material)
      return { stack, model, root: model.root }
    }
    const def = findItem(stack.id)
    if (!def) return { stack, model: null, root: null }
    const m = def.build(this.material, 0.5)
    // Objeto do mundo na mão: cabe na palma (~25 cm), centrado na empunhadura
    const s = Math.min(1, 0.25 / Math.max(def.height, def.radius * 2))
    const holder = new THREE.Group()
    m.root.scale.setScalar(s)
    m.root.position.y = (-def.height * s) / 2
    holder.add(m.root)
    return { stack, model: null, root: holder }
  }

  private dispose1(h: Held) {
    if (!h.root) return
    h.root.removeFromParent()
    h.root.traverse((o) => o instanceof THREE.Mesh && o.geometry.dispose())
  }

  /** Remonta as mãos se o inventário mudou (troca de espaço, arrastou algo). */
  private sync() {
    if (this.version === this.inventory.version) return
    this.version = this.inventory.version
    const r = this.inventory.right
    const l = this.inventory.left
    if (!same(r, this.right.stack)) {
      this.dispose1(this.right)
      this.right = this.build(r ? { ...r } : null)
      this.raiseR = 0
      this.swing = -1
      this.combo = 0
      this.queued = false
      this.draw = 0
      this.charge = -1
    }
    if (!same(l, this.left.stack)) {
      this.dispose1(this.left)
      this.left = this.build(l ? { ...l } : null)
      this.raiseL = 0
    }
    for (const h of [this.right, this.left])
      h.root?.traverse((o) => {
        o.raycast = () => {}
        // O orbe e a corda não fazem sombra (finos/luminosos)
        if (o instanceof THREE.Mesh && o.material instanceof THREE.MeshBasicMaterial) o.userData.noShadow = true
      })
    this.mount()
  }

  /** Coloca cada modelo no pegador certo (com o arco, escudo/tocha nas costas). */
  private mount() {
    const g = this.body.grips
    if (this.right.root) g.right.add(this.right.root)
    // Arco precisa das duas mãos: escudo/tocha vão para as costas
    if (this.left.root) (this.bowMode ? g.back : g.left).add(this.left.root)
  }

  /**
   * Um quadro: mira (câmera) e botões. ``enabled`` false (modo ferramentas,
   * inventário aberto) baixa a arma e não ataca.
   */
  update(dt: number, time: number, camera: THREE.Camera, input: CombatInput, enabled: boolean) {
    this.time = time
    this.sync()
    this.cooldown = Math.max(0, this.cooldown - dt)
    this.bashCooldown = Math.max(0, this.bashCooldown - dt)
    const r = this.right.stack
    const rightId = r?.kind === 'equipment' ? r.id : r ? 'item' : null
    const leftId = this.left.stack?.kind === 'equipment' ? this.left.stack.id : null
    const rate = 1 - Math.exp(-dt * 10)
    this.raiseR += ((enabled && rightId ? 1 : 0) - this.raiseR) * rate
    this.raiseL += ((leftId ? 1 : 0) - this.raiseL) * rate
    if (this.right.root) this.right.root.visible = enabled || this.raiseR > 0.05

    // --- Mão esquerda: escudo (RMB levanta, LMB com ele levantado empurra) ---
    const shieldReady = enabled && leftId === 'shield' && !this.bowMode
    const wantShield = shieldReady && input.secondary
    this.shield += ((wantShield ? 1 : 0) - this.shield) * (1 - Math.exp(-dt * 14))
    this.blocking = this.shield > 0.6
    if (this.bash >= 0) {
      this.bash += dt
      if (this.bash >= BASH_TIME) this.bash = -1
    }
    if (wantShield && input.primaryPressed && this.bashCooldown <= 0) {
      this.bash = 0
      this.bashCooldown = BASH_COOLDOWN
      this.doBash(camera)
    }

    // --- Mão direita ---
    const aimDir = camera.getWorldDirection(new THREE.Vector3())
    const canAct = enabled && !wantShield
    if (rightId === 'sword') this.updateSword(dt, camera, aimDir, input, canAct)
    else if (rightId === 'bow') this.updateBow(dt, camera, aimDir, input, enabled && !wantShield)
    else if (rightId === 'staff') this.updateStaff(dt, camera, aimDir, input, canAct)
    else if (rightId === 'item') mix(this.poseR, HELD_ITEM, HELD_ITEM, 0)

    // Balanço leve de respiração nas duas mãos
    const sway = Math.sin(time * 1.8) * 0.006
    this.poseR.hand.y += sway
    this.poseR.weight = ease(Math.min(1, this.raiseR))
    this.body.poses.right = rightId ? this.poseR : null

    if (this.bowMode) {
      // Arco na direita; a esquerda descansa (escudo/tocha nas costas)
      this.right.model?.setDraw?.(this.draw)
      this.body.poses.left = null
    } else if (leftId) {
      if (leftId === 'shield') {
        if (this.bash >= 0) {
          const t = this.bash / BASH_TIME
          mix(this.poseL, SHIELD.raised, SHIELD.bash, t < 0.3 ? ease(t / 0.3) : 1 - ease((t - 0.3) / 0.7))
        } else mix(this.poseL, SHIELD.rest, SHIELD.raised, ease(this.shield))
      } else mix(this.poseL, TORCH, TORCH, 0)
      this.poseL.hand.y -= sway
      this.poseL.weight = ease(Math.min(1, this.raiseL))
      this.body.poses.left = this.poseL
    } else this.body.poses.left = null

    // Velocidade: escudo levantado e arco puxado deixam o passo lento
    this.speedScale = 1 - 0.4 * this.shield - 0.45 * this.draw

    // Tocha: chama e luz na ponta (só na mão; nas costas apaga)
    this.torchLit = leftId === 'torch' && !this.bowMode
    this.body.leftArmShadow = !this.torchLit
    this.flame.mesh.visible = false
  }

  /** Depois do PlayerBody posicionar os braços: chama da tocha na ponta. */
  afterPose(camera: THREE.Camera) {
    if (!this.torchLit || !this.left.model || !this.left.root) return
    this.left.root.localToWorld(this.torchTip.copy(this.left.model.tip))
    this.flame.mesh.position.copy(this.torchTip).setY(this.torchTip.y + 0.06)
    this.flame.mesh.visible = true
    this.flame.update(this.time, camera)
  }

  /** Multiplicador de velocidade de andar (aplique no PlayerController). */
  speedScale = 1

  private updateSword(dt: number, camera: THREE.Camera, aim: THREE.Vector3, input: CombatInput, canAct: boolean) {
    // Clique durante o golpe (depois do corte) fica guardado para o próximo do combo
    if (canAct && input.primaryPressed) {
      if (this.swing < 0) this.startSwing(this.sinceSwing <= COMBO_WINDOW ? (this.combo + 1) % COMBO.length : 0)
      else if (this.swingHit) this.queued = true
    }
    if (this.swing < 0) {
      this.sinceSwing += dt
      // Fim de combo (ou janela perdida): volta da guarda
      mix(this.poseR, this.lastStrike ?? SWORD_REST, SWORD_REST, ease(Math.min(1, this.sinceSwing / 0.25)))
      return
    }
    const sw = COMBO[this.combo]
    const [tw, ts, tr] = sw.times
    this.swing += dt
    const t = this.swing
    if (t < tw) mix(this.poseR, this.swingFrom, sw.windup, ease(t / tw))
    else if (t < tw + ts) mix(this.poseR, sw.windup, sw.strike, ease((t - tw) / ts))
    else mix(this.poseR, sw.strike, SWORD_REST, ease(Math.min(1, (t - tw - ts) / tr)))
    if (!this.swingHit && t >= tw + ts * 0.7) {
      this.swingHit = true
      this.swordHit(camera, aim, sw)
    }
    // Emenda: com clique guardado, o próximo golpe sai logo depois do corte
    if (this.queued && t >= tw + ts + 0.06) {
      this.startSwing((this.combo + 1) % COMBO.length, this.poseR)
      return
    }
    if (t >= tw + ts + tr) {
      this.swing = -1
      this.sinceSwing = 0
      this.lastStrike = null
      // Depois do golpe final o combo recomeça
      if (this.combo === COMBO.length - 1) this.sinceSwing = COMBO_WINDOW + 1
    }
  }

  private startSwing(index: number, from?: ArmPose) {
    this.combo = index
    this.swing = 0
    this.swingHit = false
    this.queued = false
    this.swingFrom = from ? { hand: from.hand.clone(), item: from.item.clone() } : SWORD_REST
    this.onSound?.({ kind: 'swing', heavy: COMBO[index].damage > 30 })
  }
  private swordHit(camera: THREE.Camera, aim: THREE.Vector3, sw: Swing) {
    const from = camera.getWorldPosition(new THREE.Vector3())
    const hit = this.castRay(from, aim, SWORD_REACH, { plants: true })
    if (!hit) return
    const fx = this.effects
    this.onSound?.({ kind: 'hit', hit, cause: 'sword' })
    this.onWorldHit?.(hit, 'sword', sw.damage)
    if (hit.monsterId !== undefined) {
      this.onDamage?.(hit.monsterId, sw.damage, aim.clone().setY(0).normalize().multiplyScalar(sw.damage > 30 ? 6 : 3))
      fx.burst(hit.point, hit.normal, { count: 10, color: [0x8a1010, 0x5a0808], speed: [1, 3], life: [0.3, 0.6], size: [0.02, 0.04], gravity: 9, spread: 0.8, shrink: false })
      return
    }
    switch (hit.surface) {
      case 'plant':
        if (hit.itemKey !== undefined && !fx.isHidden(hit.itemKey)) {
          fx.removePlant(hit.itemKey, hit.point)
          fx.burst(hit.point, UP, { count: 26, color: [0x4f7a2a, 0x3a5e1e, 0x6b9038, 0x2e4a18], speed: [0.8, 2.6], life: [0.8, 1.6], size: [0.03, 0.06], gravity: 2.2, drag: 2.5, spread: 1.2, shrink: false })
        }
        break
      case 'wood':
        // Talho na madeira no sentido do golpe
        fx.decal('cut', hit.point, hit.normal, sw.damage > 30 ? 0.3 : 0.24, sw.cut + (Math.random() - 0.5) * 0.3, hit.attach)
        fx.burst(hit.point, hit.normal, { count: 8, color: [0x9a7040, 0x6a4a28, 0xc09060], speed: [1, 2.5], life: [0.4, 0.8], size: [0.015, 0.035], gravity: 9, spread: 0.9, shrink: false })
        break
      case 'stone':
        fx.burst(hit.point, hit.normal, { count: 16, color: [0xfff4c8, 0xffd060, 0xffa020], speed: [2, 5.5], life: [0.12, 0.4], size: [0.012, 0.022], gravity: 9, drag: 0.5, spread: 0.9 })
        fx.flash(hit.point.clone().addScaledVector(hit.normal, 0.15), 0xffd080, 6, 3, 0.12)
        fx.decal('chip', hit.point, hit.normal, 0.07)
        break
      default:
        fx.burst(hit.point, hit.normal, { count: 6, color: [0x8a8070, 0x6a6258], speed: [0.5, 1.5], life: [0.3, 0.6], size: [0.02, 0.04], gravity: 4, spread: 1, shrink: false })
    }
  }

  private updateBow(dt: number, camera: THREE.Camera, aim: THREE.Vector3, input: CombatInput, canAct: boolean) {
    if (canAct && input.primary && this.cooldown <= 0) this.draw = Math.min(1, this.draw + dt / DRAW_TIME)
    else if (this.draw > 0 && (input.primaryReleased || !canAct || !input.primary)) {
      if (canAct && this.draw > 0.12) {
        const eye = camera.getWorldPosition(new THREE.Vector3())
        const hit = this.castRay(eye, aim, 80)
        const target = hit && hit.distance > 1.5 ? hit.point : eye.clone().addScaledVector(aim, 80)
        // Sai do arco (à direita, um pouco abaixo do olho) rumo ao ponto mirado
        const from = _a.set(0.16, -0.1, -0.4).applyMatrix4(camera.matrixWorld).clone()
        const dir = target.sub(from).normalize()
        const d = this.draw
        this.projectiles.shootArrow(from, dir, 10 + 32 * d * d, 10 + 20 * d)
        this.onSound?.({ kind: 'bow', power: d })
        this.cooldown = 0.25
      }
      this.draw = 0
    }
    // Puxando: o arco sobe da cintura para a mira e endireita
    mix(this.poseR, BOW.low, BOW.aim, ease(Math.min(1, this.draw * 2.5)))
  }

  private updateStaff(dt: number, camera: THREE.Camera, aim: THREE.Vector3, input: CombatInput, canAct: boolean) {
    if (this.charge < 0 && canAct && input.primaryPressed && this.cooldown <= 0) this.charge = 0
    if (this.charge >= 0) {
      if (!canAct) this.charge = -1
      else if (input.primary && !input.primaryReleased) {
        this.charge += dt
        // Carregando: o orbe solta brasas
        const tip = this.staffTip()
        if (tip && this.charge > 0.15 && Math.random() < dt * (this.charge >= CHARGE_TIME ? 40 : 15))
          this.effects.burst(tip, UP, { count: 1, color: [0xffc050, 0xff7020], speed: [0.3, 0.9], life: [0.2, 0.4], size: [0.015, 0.03], gravity: -1, spread: 1 })
      } else {
        this.fire(camera, aim, this.charge >= CHARGE_TIME)
        this.charge = -1
        this.cast = 0.25
        this.cooldown = CAST_COOLDOWN
      }
    }
    this.cast = Math.max(0, this.cast - dt)
    const c = this.charge >= 0 ? ease(Math.min(1, this.charge / CHARGE_TIME)) : 0
    if (this.cast > 0) mix(this.poseR, STAFF.rest, STAFF.cast, ease(this.cast / 0.25))
    else mix(this.poseR, STAFF.rest, STAFF.charge, c)
    // Orbe cresce carregando
    this.right.root?.traverse((o) => {
      if (o instanceof THREE.Mesh && o.material instanceof THREE.MeshBasicMaterial) o.scale.setScalar(1 + c * 0.8)
    })
  }

  private staffTip(): THREE.Vector3 | null {
    if (!this.right.model || !this.right.root) return null
    return this.right.root.localToWorld(this.right.model.tip.clone())
  }

  private fire(camera: THREE.Camera, aim: THREE.Vector3, triple: boolean) {
    const eye = camera.getWorldPosition(new THREE.Vector3())
    const tip = this.staffTip() ?? eye.clone().addScaledVector(aim, 0.5)
    // Mira: o ponto onde o olhar bate (ou longe); a bola sai do orbe em direção a ele
    const hit = this.castRay(eye, aim, 60, { plants: true })
    const target = hit ? hit.point : eye.clone().addScaledVector(aim, 60)
    const dir = target.sub(tip).normalize()
    // Muito perto (mirando a parede colada): sai na direção do olhar
    if (hit && hit.distance < 1.2) dir.copy(aim)
    const from = tip.clone().addScaledVector(dir, 0.05)
    const angles = triple ? [-FAN, 0, FAN] : [0]
    for (const a of angles) this.projectiles.shootFireball(from, dir.clone().applyAxisAngle(UP, a))
    this.effects.flash(from, 0xff9040, triple ? 14 : 8, 5, 0.15)
    this.onSound?.({ kind: 'cast', triple })
  }

  private doBash(camera: THREE.Camera) {
    const eye = camera.getWorldPosition(new THREE.Vector3())
    const aim = camera.getWorldDirection(new THREE.Vector3())
    // Empurra a vegetação à frente, sempre
    const front = eye.clone().addScaledVector(aim.clone().setY(0).normalize(), 0.9)
    front.y = eye.y - 0.6
    this.effects.blast(front, 1.1, 0.2)
    const hit = this.castRay(eye, aim, BASH_REACH, { plants: false })
    if (!hit) return
    this.onSound?.({ kind: 'hit', hit, cause: 'bash' })
    this.onWorldHit?.(hit, 'bash', 8)
    if (hit.monsterId !== undefined) this.onDamage?.(hit.monsterId, 8, aim.clone().setY(0.25).normalize().multiplyScalar(7))
    else this.effects.burst(hit.point, hit.normal, { count: 8, color: [0x8a8070, 0x6a6258], speed: [0.6, 1.8], life: [0.3, 0.6], size: [0.02, 0.04], gravity: 5, spread: 1, shrink: false })
    _q.identity()
  }

  dispose() {
    this.dispose1(this.right)
    this.dispose1(this.left)
    this.flame.dispose()
  }
}

function same(a: Stack | null, b: Stack | null) {
  if (!a || !b) return a === b
  return a.kind === b.kind && a.id === b.id
}
