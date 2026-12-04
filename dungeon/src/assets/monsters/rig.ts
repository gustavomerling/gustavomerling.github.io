import * as THREE from 'three'
import { createRng, type Rng } from '../textures/rng'
import { paintBone, paintCrest, paintFace, paintSkin, paintWing, SKIN_TEX } from './texture'
import type { MonsterSpec } from './types'

export interface MonsterRigOptions {
  /** Chamado em todo material criado (no jogo: sombras de voxel). A prévia não precisa. */
  patchMaterial?: (m: THREE.MeshLambertMaterial) => void
}

/** 'swing' = perna pendurada que balança para a frente (bípede/quadrúpede); 'splay' = aberta para o lado (aranha). */
interface Leg {
  joint: THREE.Group
  mode: 'swing' | 'splay'
  phase: number
  fan: number
  splay: number
}

interface Limb {
  joint: THREE.Group
  phase: number
  restX: number
}

/** Índice do grupo +Z (frente) no BoxGeometry: +X, -X, +Y, -Y, +Z, -Z. */
const FRONT = 4
/** Duração da animação de ataque (s). */
export const ATTACK_TIME = 0.55

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)

/**
 * Esqueleto de blocos de um monstro gerado (mesmo padrão do Humanoid): cada
 * articulação é um Group no ponto de giro e a caixa fica pendurada nela.
 * Pares (pernas, braços, asas, chifres) são montados do lado +X e espelhados
 * por um Group com escala X = -1: a mesma rotação serve para os dois lados.
 *
 *   root (chão em y=0, olha para +Z)
 *   └ body (sobe/desce: passo, voo, flutuar)
 *      ├ pernas (juntas no quadril)
 *      └ torso ── neck ── cabeça (rosto pintado na face +Z)
 *          ├ braços / pinças, asas, cauda, crista
 *          └ abdômen (aracnídeo)
 *
 * Serpente: segmentos soltos no body, reposicionados a cada quadro (onda).
 */
export class MonsterRig {
  readonly root = new THREE.Group()
  readonly spec: MonsterSpec
  /** 0 = parado, 1 = andando. */
  walk = 0
  /** Velocidade real (m/s): ajusta a cadência dos passos. */
  moveSpeed: number
  /** Giro da cabeça (rad, relativo ao corpo) para olhar algo; null = olha à toa. */
  lookYaw: number | null = null
  /** Altura em que o corpo paira (voadores/flutuantes); 0 = no chão. */
  hover = 0
  /** Raio horizontal aproximado (colisão/afastamento). */
  radius = 0.3
  /** Altura total em repouso (m). */
  height = 1
  /** Tem asas: paira e bate as asas. */
  readonly flying: boolean

  private body = new THREE.Group()
  private torso = new THREE.Group()
  private neck: THREE.Group | null = null
  private head: THREE.Mesh | null = null
  private abdomen: THREE.Group | null = null
  private legs: Leg[] = []
  private arms: Limb[] = []
  private wings: { joint: THREE.Group; vertical: boolean; rest: number }[] = []
  private tail: { joint: THREE.Group; restX: number; stinger: boolean } | null = null
  private tentacles: Limb[] = []
  private segments: { mesh: THREE.Mesh; h: number }[] = []
  private segLen = 0
  private stride = 0.5
  private neckRest = new THREE.Vector3()
  private neckRestX = 0
  private torsoRestZ = 0

  private texel: number
  private uvRng: Rng
  private disposables: { dispose(): void }[] = []
  private skinMat!: THREE.MeshLambertMaterial
  private skinImage!: ImageData
  private boneMat!: THREE.MeshLambertMaterial
  private faceOpen: THREE.MeshLambertMaterial | null = null
  private faceBlink: THREE.MeshLambertMaterial | null = null
  private patch?: (m: THREE.MeshLambertMaterial) => void

  private time = 0
  private phase = 0
  private readonly offset: number
  private blinkRng: Rng
  private blinkIn = 2
  private eyesOpen = true
  private attackLeft = 0
  private lookCur = 0
  private idleLook = 0
  private nextLook = 1

  constructor(spec: MonsterSpec, opts: MonsterRigOptions = {}) {
    this.spec = spec
    this.patch = opts.patchMaterial
    this.moveSpeed = spec.stats.speed * 0.5
    this.flying = spec.wings > 0
    this.texel = 0.03 + spec.size * 0.025
    this.uvRng = createRng(spec.seed ^ 0x77)
    this.blinkRng = createRng(spec.seed ^ 0xb11)
    this.offset = (spec.seed % 1000) * 0.37
    this.root.add(this.body)

    const skin = paintSkin(spec)
    this.skinImage = skin.image
    this.skinMat = this.material(this.texture(skin.color, true), skin.glow ? this.texture(skin.glow, true) : null, 0.9)
    this.boneMat = this.material(this.texture(paintBone(spec), true))

    const H = spec.size
    if (this.flying) this.hover = Math.max(0.45, H * 0.45)
    else if (spec.plan === 'floater') this.hover = Math.max(0.3, H * 0.35)

    switch (spec.plan) {
      case 'biped':
        this.buildBiped()
        break
      case 'quadruped':
        this.buildQuadruped()
        break
      case 'arachnid':
        this.buildArachnid()
        break
      case 'serpent':
        this.buildSerpent()
        break
      case 'floater':
        this.buildFloater()
        break
    }
    this.neckRest.copy(this.neck?.position ?? new THREE.Vector3())
    this.neckRestX = this.neck?.rotation.x ?? 0
    this.torsoRestZ = this.torso.position.z
    this.root.traverse((o) => (o.userData.monsterPart = true))

    this.update(0)
    this.root.updateMatrixWorld(true)
    const box = new THREE.Box3().setFromObject(this.root)
    this.height = box.max.y
  }

  /** Dispara a animação de ataque (sem efeito se já está atacando). */
  attack() {
    if (this.attackLeft <= 0) this.attackLeft = ATTACK_TIME
  }

  get attacking() {
    return this.attackLeft > 0
  }

  /** Posição da cabeça no mundo (origem de projéteis, mira). */
  headPosition(out = new THREE.Vector3()) {
    return (this.head ?? this.body).getWorldPosition(out)
  }

  /** Avança a animação: parado (respira, olha, pisca), andando, voando, atacando. */
  update(dt: number) {
    const { spec } = this
    const H = spec.size
    this.time += dt
    const t = this.time + this.offset
    const w = clamp01(this.walk)
    const idle = 1 - w
    if (w > 0.01) this.phase += (dt * Math.PI * Math.max(0.3, this.moveSpeed)) / this.stride
    const ph = this.phase

    // Ataque: envelope 0 → 1 → 0
    let e = 0
    if (this.attackLeft > 0) {
      this.attackLeft = Math.max(0, this.attackLeft - dt)
      e = Math.sin(Math.PI * (1 - this.attackLeft / ATTACK_TIME))
    }

    // Corpo: quica no passo, paira no voo
    let y = this.hover
    if (this.flying) y += Math.sin(t * 2.2) * 0.06 * H
    else if (spec.plan === 'floater') y += Math.sin(t * 1.3) * 0.05 * H
    else y += Math.abs(Math.cos(ph)) * 0.035 * H * w
    this.body.position.y = y

    for (const leg of this.legs) {
      const s = Math.sin(ph + leg.phase)
      if (leg.mode === 'swing') {
        leg.joint.rotation.x = this.flying ? 0.35 + Math.sin(t * 2 + leg.phase) * 0.12 : s * 0.6 * w
      } else {
        // Aranha: abre/fecha em leque e levanta a ponta ao voltar o passo
        const c = Math.cos(ph + leg.phase)
        leg.joint.rotation.y = leg.fan + s * 0.32 * w + Math.sin(t * 0.8 + leg.phase) * 0.03 * idle
        leg.joint.rotation.z = leg.splay + Math.max(0, c) * 0.3 * w + (this.flying ? -0.4 : 0) + (leg.phase === 0 ? e * 0.25 : 0)
      }
    }

    const breath = Math.sin(t * 1.7)
    if (spec.plan === 'biped') this.torso.rotation.x = breath * 0.015 * idle + 0.06 * w + 0.25 * e
    else if (spec.plan === 'quadruped' || spec.plan === 'arachnid') {
      this.torso.rotation.x = breath * 0.01 * idle - 0.08 * e
      this.torso.position.z = this.torsoRestZ + 0.1 * H * e
    }

    for (const arm of this.arms) {
      const s = Math.sin(ph + arm.phase)
      const sway = Math.sin(t * 0.9 + arm.phase) * 0.04 * idle
      arm.joint.rotation.x = arm.restX - s * 0.5 * w + sway - (spec.plan === 'biped' ? 1.5 : 0.7) * e
    }

    if (this.abdomen) {
      this.abdomen.scale.setScalar(1 + breath * 0.025)
      this.abdomen.rotation.x = Math.sin(t * 0.7) * 0.04
    }

    if (this.tail) {
      const { joint, restX, stinger } = this.tail
      joint.rotation.y = Math.sin(t * 1.4) * 0.25 + Math.sin(ph) * 0.2 * w
      joint.rotation.x = restX + (stinger ? 1.1 * e : Math.sin(t * 1.1) * 0.05)
    }

    // Asas: batem rápido (pequenos batem mais rápido)
    const flapRate = 7 + 5 / Math.max(0.5, H)
    for (const wing of this.wings) {
      const flap = Math.sin(t * flapRate)
      if (wing.vertical) wing.joint.rotation.y = wing.rest + flap * 0.55
      else wing.joint.rotation.z = wing.rest + flap * 0.7
    }

    for (const tent of this.tentacles) {
      tent.joint.rotation.x = Math.sin(t * 1.6 + tent.phase) * 0.25 - 0.9 * e
      tent.joint.rotation.z = Math.cos(t * 1.3 + tent.phase) * 0.2
    }

    if (this.segments.length) this.updateSerpent(t, w, e)

    // Cabeça: olha o alvo (lookYaw) ou em volta de tempos em tempos
    if (this.neck) {
      this.nextLook -= dt
      if (this.nextLook <= 0) {
        this.idleLook = (this.blinkRng() - 0.5) * 1.2
        this.nextLook = 2 + this.blinkRng() * 3
      }
      const target = Math.max(-0.9, Math.min(0.9, this.lookYaw ?? this.idleLook * idle))
      this.lookCur += (target - this.lookCur) * (1 - Math.exp(-dt * 5))
      this.neck.rotation.y = this.lookCur
      const bite = spec.plan === 'floater' ? 0.3 : spec.stats.projectile ? -0.25 : 0.35
      this.neck.rotation.x = this.neckRestX + bite * e + (spec.plan === 'floater' ? Math.sin(t * 0.9) * 0.05 : 0)
    }

    // Piscar: troca o material do rosto por alguns centésimos de segundo
    if (this.head && this.faceBlink && dt > 0) {
      this.blinkIn -= dt
      if (this.blinkIn <= 0) {
        this.eyesOpen = !this.eyesOpen
        this.blinkIn = this.eyesOpen ? 1.5 + this.blinkRng() * 4 : 0.12
        ;(this.head.material as THREE.Material[])[FRONT] = this.eyesOpen ? this.faceOpen! : this.faceBlink
      }
    }
  }

  dispose() {
    this.root.traverse((o) => o instanceof THREE.Mesh && o.geometry.dispose())
    for (const d of this.disposables) d.dispose()
    this.disposables = []
  }

  // --- materiais e peças ---

  private texture(c: HTMLCanvasElement, repeat = false) {
    const t = new THREE.CanvasTexture(c)
    t.magFilter = THREE.NearestFilter
    t.minFilter = THREE.NearestFilter
    t.generateMipmaps = false
    t.colorSpace = THREE.SRGBColorSpace
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping
    this.disposables.push(t)
    return t
  }

  private material(map: THREE.Texture, glow: THREE.Texture | null = null, glowIntensity = 1, cutout = false) {
    const m = new THREE.MeshLambertMaterial({ map })
    if (glow) {
      m.emissive.set(0xffffff)
      m.emissiveMap = glow
      m.emissiveIntensity = glowIntensity
    }
    if (cutout) {
      m.alphaTest = 0.5
      m.side = THREE.DoubleSide
    }
    this.patch?.(m)
    this.disposables.push(m)
    return m
  }

  /**
   * Caixa com UV em "pixels do mundo": 1 texel da pele = `texel` metros em
   * qualquer face, a textura repete. `face` = a frente (+Z) fica com UV 0..1
   * (para o rosto pintado).
   */
  private box(w: number, h: number, d: number, face = false) {
    const g = new THREE.BoxGeometry(w, h, d)
    const uv = g.getAttribute('uv') as THREE.BufferAttribute
    const span = this.texel * SKIN_TEX
    const dims = [
      [d, h],
      [d, h],
      [w, d],
      [w, d],
      [w, h],
      [w, h],
    ]
    const ou = this.uvRng()
    const ov = this.uvRng()
    for (let f = 0; f < 6; f++) {
      if (face && f === FRONT) continue
      for (let k = 0; k < 4; k++) {
        const i = f * 4 + k
        uv.setXY(i, ou + (uv.getX(i) * dims[f][0]) / span, ov + (uv.getY(i) * dims[f][1]) / span)
      }
    }
    uv.needsUpdate = true
    return g
  }

  private part(parent: THREE.Object3D, w: number, h: number, d: number, x: number, y: number, z: number, mat?: THREE.Material, noShadow = false) {
    const m = new THREE.Mesh(mat === this.boneMat ? new THREE.BoxGeometry(w, h, d) : this.box(w, h, d), mat ?? this.skinMat)
    m.position.set(x, y, z)
    if (noShadow) m.userData.noShadow = true
    parent.add(m)
    return m
  }

  /** Cabeça: pele em volta, rosto pintado (olhos, boca) na frente. */
  private headPart(parent: THREE.Object3D, w: number, h: number, d: number, x: number, y: number, z: number) {
    const px = this.texel * 0.55
    const fw = Math.max(8, Math.min(24, Math.round(w / px)))
    const fh = Math.max(7, Math.min(24, Math.round(h / px)))
    const skin = this.skinImage
    const open = paintFace(this.spec, skin, fw, fh, false)
    const closed = paintFace(this.spec, skin, fw, fh, true)
    this.faceOpen = this.material(this.texture(open.color), open.glow ? this.texture(open.glow) : null, 1)
    this.faceBlink = this.material(this.texture(closed.color))
    const mats: THREE.Material[] = [this.skinMat, this.skinMat, this.skinMat, this.skinMat, this.faceOpen, this.skinMat]
    const m = new THREE.Mesh(this.box(w, h, d, true), mats)
    m.position.set(x, y, z)
    parent.add(m)
    this.head = m
    return m
  }

  private joint(parent: THREE.Object3D, x: number, y: number, z: number) {
    const j = new THREE.Group()
    j.position.set(x, y, z)
    parent.add(j)
    return j
  }

  /** Lado espelhado: side = 1 devolve o próprio pai; -1, um Group com escala X = -1. */
  private side(parent: THREE.Object3D, side: number) {
    if (side > 0) return parent
    const g = new THREE.Group()
    g.scale.x = -1
    parent.add(g)
    return g
  }

  private addWings(parent: THREE.Object3D, x: number, y: number, z: number, vertical: boolean) {
    const H = this.spec.size
    const span = 0.6 * H
    const depth = 0.4 * H
    const thin = Math.max(0.02, 0.025 * H)
    const insect = this.spec.skin === 'chitin'
    const mat = this.material(this.texture(paintWing(this.spec)))
    for (const s of [1, -1]) {
      const j = this.joint(this.side(parent, s), x, y, z)
      j.rotation.order = 'YXZ'
      const g = vertical ? new THREE.BoxGeometry(span, depth, thin) : new THREE.BoxGeometry(span, thin, insect ? depth * 0.55 : depth)
      const m = new THREE.Mesh(g, mat)
      m.position.set(span / 2, vertical ? -depth * 0.2 : 0, vertical ? 0 : -depth * 0.25)
      m.userData.wing = true
      // Asas finas de inseto: sem caixa de sombra (economiza o orçamento)
      if (insect) m.userData.noShadow = true
      j.add(m)
      // Vertical (bípede): asa de morcego nas costas, bate para a frente/trás; horizontal: bate para cima/baixo
      j.rotation.y = vertical ? 0.35 : insect ? 0.7 : 0.15
      this.wings.push({ joint: j, vertical, rest: vertical ? 0.35 : 0.15 })
      if (!vertical) j.rotation.z = 0.15
    }
  }

  private addHorns(parent: THREE.Object3D, top: number, headW: number, frontZ: number, backZ: number) {
    const H = this.spec.size
    const len = 0.15 * H
    const w = Math.max(0.03, 0.05 * H)
    if (this.spec.horns === 1) {
      const j = this.joint(parent, 0, top, frontZ)
      j.rotation.x = 0.5
      this.part(j, w * 1.2, len, w * 1.2, 0, len / 2, 0, this.boneMat, true)
      return
    }
    for (const s of [1, -1]) {
      const j = this.joint(this.side(parent, s), headW * 0.3, top, backZ)
      j.rotation.set(-0.3, 0, -0.4)
      this.part(j, w, len, w, 0, len / 2, 0, this.boneMat, true)
    }
  }

  /** Crista de espinhos (plano recortado). `alongZ`: corre ao longo do corpo, dentes para cima; senão desce as costas, dentes para trás. */
  private addCrest(parent: THREE.Object3D, length: number, x: number, y: number, z: number, alongZ: boolean) {
    const H = this.spec.size
    const tall = 0.12 * H
    const mat = this.material(this.texture(paintCrest(this.spec)), null, 1, true)
    const g = new THREE.PlaneGeometry(length, tall)
    g.translate(0, tall / 2, 0)
    const m = new THREE.Mesh(g, mat)
    if (alongZ) m.rotation.y = Math.PI / 2
    else
      m.rotation.setFromRotationMatrix(
        new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, -1), new THREE.Vector3(-1, 0, 0)),
      )
    m.position.set(x, y, z)
    parent.add(m)
  }

  // --- planos corporais ---

  private buildBiped() {
    const { spec } = this
    const H = spec.size
    const B = spec.bulk
    const legLen = 0.42 * H
    const legW = 0.13 * H * B
    const bodyW = 0.36 * H * B
    const bodyH = 0.34 * H
    const bodyD = 0.22 * H * B
    this.stride = legLen * 0.9

    for (const s of [1, -1]) {
      const hip = this.joint(this.side(this.body, s), bodyW / 2 - legW / 2, legLen, 0)
      this.part(hip, legW, legLen, legW * 1.05, 0, -legLen / 2, 0)
      this.legs.push({ joint: hip, mode: 'swing', phase: s > 0 ? 0 : Math.PI, fan: 0, splay: 0 })
    }
    this.torso = this.joint(this.body, 0, legLen, 0)
    this.part(this.torso, bodyW, bodyH, bodyD, 0, bodyH / 2, 0)

    const headW = 0.25 * H
    const headH = 0.22 * H
    const headD = 0.22 * H
    this.neck = this.joint(this.torso, 0, bodyH, 0)
    this.headPart(this.neck, headW, headH, headD, 0, headH / 2, 0.02 * H)
    if (spec.horns) this.addHorns(this.neck, headH, headW, 0.02 * H + headD * 0.3, 0)

    const armLen = 0.4 * H
    const armW = 0.1 * H * B
    for (let p = 0; p < spec.arms / 2; p++) {
      const k = p === 0 ? 1 : 0.85
      for (const s of [1, -1]) {
        const sh = this.joint(this.side(this.torso, s), bodyW / 2 + (armW * k) / 2, p === 0 ? bodyH - armW / 2 : bodyH * 0.5, 0)
        this.part(sh, armW * k, armLen * k, armW * k, 0, (-armLen * k) / 2 + (armW * k) / 2, 0)
        sh.rotation.z = 0.08
        this.arms.push({ joint: sh, phase: (s > 0 ? Math.PI : 0) + p, restX: 0 })
      }
    }
    if (spec.wings) this.addWings(this.torso, bodyW * 0.2, bodyH * 0.85, -bodyD / 2 - 0.01, true)
    if (spec.tail) {
      const j = this.joint(this.torso, 0, 0.05 * H, -bodyD / 2)
      const len = 0.45 * H
      this.part(j, 0.08 * H, 0.08 * H, len, 0, 0, -len / 2)
      this.tail = { joint: j, restX: -0.6, stinger: false }
    }
    if (spec.spikes) this.addCrest(this.torso, bodyH * 0.9, 0, bodyH / 2, -bodyD / 2, false)
    this.radius = Math.max(bodyW / 2 + armW, bodyD)
  }

  private buildQuadruped() {
    const { spec } = this
    const H = spec.size
    const B = spec.bulk
    const legLen = 0.36 * H
    const legW = 0.12 * H * B
    const bodyW = 0.32 * H * B
    const bodyH = 0.28 * H * B
    const bodyL = 0.75 * H
    this.stride = legLen * 0.9

    const n = spec.legs / 2
    const zEnd = bodyL / 2 - legW * 0.8
    for (let k = 0; k < n; k++) {
      const z = n === 1 ? 0 : zEnd - (2 * zEnd * k) / (n - 1)
      for (const s of [1, -1]) {
        const hip = this.joint(this.side(this.body, s), bodyW / 2 - legW / 2, legLen, z)
        this.part(hip, legW, legLen, legW, 0, -legLen / 2, 0)
        // Diagonais juntas (trote); com 6 pernas, tripé alternado
        this.legs.push({ joint: hip, mode: 'swing', phase: ((k + (s > 0 ? 0 : 1)) % 2) * Math.PI, fan: 0, splay: 0 })
      }
    }
    this.torso = this.joint(this.body, 0, legLen + bodyH / 2, 0)
    this.part(this.torso, bodyW, bodyH, bodyL, 0, 0, 0)

    const headW = 0.26 * H
    const headH = 0.24 * H
    const headD = 0.3 * H
    this.neck = this.joint(this.torso, 0, bodyH * 0.2, bodyL / 2)
    this.neck.rotation.x = -0.1
    const hz = headD / 2 - 0.02 * H
    this.headPart(this.neck, headW, headH, headD, 0, headH * 0.25, hz)
    if (spec.horns) this.addHorns(this.neck, headH * 0.75, headW, hz + headD * 0.35, hz)

    if (spec.tail) {
      const j = this.joint(this.torso, 0, bodyH * 0.25, -bodyL / 2)
      const len = 0.5 * H
      this.part(j, 0.08 * H, 0.08 * H, len, 0, 0, -len / 2)
      this.tail = { joint: j, restX: 0.3, stinger: false }
    }
    if (spec.wings) this.addWings(this.torso, bodyW * 0.3, bodyH / 2, bodyL * 0.15, false)
    if (spec.spikes) this.addCrest(this.torso, bodyL * 0.8, 0, bodyH / 2, 0, true)
    this.radius = Math.max(bodyW / 2, bodyL / 2 + headD * 0.5)
  }

  private buildArachnid() {
    const { spec } = this
    const H = spec.size
    const B = spec.bulk
    const hipY = 0.42 * H
    const cephW = 0.42 * H * B
    const cephH = 0.28 * H
    const cephD = 0.42 * H
    const abW = 0.55 * H * B
    const abH = 0.45 * H * B
    const abD = 0.6 * H

    this.torso = this.joint(this.body, 0, hipY, 0)
    // O cefalotórax é a "cabeça" (olhos na frente); gira um pouco para olhar
    this.neck = this.joint(this.torso, 0, 0, 0)
    this.headPart(this.neck, cephW, cephH, cephD, 0, cephH * 0.1, 0.05 * H)
    if (spec.horns) this.addHorns(this.neck, cephH * 0.6, cephW, 0.05 * H + cephD * 0.3, 0.05 * H)

    this.abdomen = this.joint(this.torso, 0, 0.05 * H, -cephD / 2 + 0.05 * H)
    this.part(this.abdomen, abW, abH, abD, 0, abH * 0.3, -abD / 2)

    const L = 0.95 * H
    const legW = 0.07 * H * B
    const splay = Math.acos(Math.min(0.95, hipY / L))
    this.stride = L * 0.5
    const n = spec.legs / 2
    for (let k = 0; k < n; k++) {
      const f = 0.9 - (1.8 * k) / (n - 1) // + = para a frente
      const z = cephD * 0.35 - (cephD * 0.7 * k) / (n - 1) + 0.05 * H
      for (const s of [1, -1]) {
        const j = this.joint(this.side(this.torso, s), cephW / 2, 0, z)
        j.rotation.order = 'YXZ'
        this.part(j, legW, L, legW, 0, -L / 2, 0)
        this.legs.push({ joint: j, mode: 'splay', phase: ((k + (s > 0 ? 0 : 1)) % 2) * Math.PI, fan: -f, splay })
      }
    }
    // Pinças na frente
    if (spec.arms) {
      const len = 0.38 * H
      const aw = 0.09 * H * B
      for (const s of [1, -1]) {
        const j = this.joint(this.side(this.neck, s), cephW * 0.3, 0, 0.05 * H + cephD / 2)
        j.rotation.y = -0.25
        this.part(j, aw, aw, len, 0, 0, len / 2)
        this.arms.push({ joint: j, phase: s > 0 ? 0 : Math.PI, restX: 0.35 })
      }
    }
    // Cauda de escorpião: sobe do abdômen e arqueia para a frente, com ferrão
    if (spec.tail) {
      const j = this.joint(this.abdomen, 0, abH * 0.6, -abD + 0.05 * H)
      const len = 0.5 * H
      this.part(j, 0.09 * H, len, 0.09 * H, 0, len / 2, 0)
      this.part(j, 0.05 * H, 0.12 * H, 0.05 * H, 0, len + 0.04 * H, 0.04 * H, this.boneMat, true)
      this.tail = { joint: j, restX: 0.6, stinger: true }
    }
    if (spec.wings) this.addWings(this.torso, cephW * 0.2, cephH * 0.6, -cephD * 0.2, false)
    if (spec.spikes) this.addCrest(this.abdomen, abD * 0.8, 0, abH * 0.3 + abH / 2, -abD / 2, true)
    this.radius = Math.max(cephD / 2 + abD, L * Math.sin(splay) * 0.8)
  }

  private buildSerpent() {
    const { spec } = this
    const H = spec.size
    const B = spec.bulk
    const t = 0.24 * H * B
    const n = 5
    this.segLen = 0.36 * H
    this.stride = this.segLen * 1.5
    for (let i = 0; i < n; i++) {
      const w = t * (1 - i * 0.13)
      const h = t * (1 - i * 0.1)
      const m = this.part(this.body, w, h, this.segLen * 1.05, 0, h / 2, 0)
      this.segments.push({ mesh: m, h })
    }
    const headW = t * 1.35
    const headH = t * 1.05
    const headD = 0.42 * H
    this.neck = this.joint(this.body, 0, t * 0.5 + 0.15 * H, 0)
    this.headPart(this.neck, headW, headH, headD, 0, 0, headD / 2)
    if (spec.horns) this.addHorns(this.neck, headH / 2, headW, headD * 0.7, headD * 0.3)

    const seg0 = this.segments[0].mesh
    if (spec.arms) {
      const len = 0.25 * H
      const aw = 0.07 * H
      for (const s of [1, -1]) {
        const j = this.joint(this.side(seg0, s), (t * 0.9) / 2 + aw / 2, 0, this.segLen * 0.2)
        this.part(j, aw, len, aw, 0, -len / 2 + aw / 2, 0)
        this.arms.push({ joint: j, phase: s > 0 ? 0 : Math.PI, restX: -0.5 })
      }
    }
    if (spec.wings) this.addWings(seg0, t * 0.3, t / 2, 0, false)
    this.radius = t * 1.5
  }

  private buildFloater() {
    const { spec } = this
    const H = spec.size
    const s = 0.55 * H * spec.bulk
    this.stride = 0.5 * H
    // O corpo é a cabeça: um cubo com o rosto (ou o olho gigante) na frente
    this.neck = this.joint(this.body, 0, s / 2, 0)
    this.headPart(this.neck, s, s, s, 0, 0, 0)
    if (spec.horns) this.addHorns(this.neck, s / 2, s, s * 0.3, 0)
    const len = 0.55 * H
    const tw = Math.max(0.03, 0.08 * H)
    for (let i = 0; i < spec.tentacles; i++) {
      const a = (i / spec.tentacles) * Math.PI * 2 + Math.PI / 4
      const j = this.joint(this.neck, Math.cos(a) * s * 0.3, -s / 2, Math.sin(a) * s * 0.3)
      this.part(j, tw, len, tw, 0, -len / 2, 0)
      this.tentacles.push({ joint: j, phase: i * 1.7, restX: 0 })
    }
    if (spec.wings) this.addWings(this.neck, s / 2, s * 0.1, 0, false)
    this.radius = s * 0.7
  }

  /** Serpente: a onda corre do pescoço para a ponta da cauda; cada segmento aponta ao longo da curva. */
  private updateSerpent(t: number, w: number, e: number) {
    const H = this.spec.size
    const segs = this.segments
    const n = segs.length
    const A = 0.16 * H * (0.35 + 0.65 * w)
    const arg = this.phase * 2 + t * 0.7
    const xs: number[] = []
    for (let i = -1; i <= n; i++) xs.push(A * (0.25 + (0.75 * Math.max(0, i)) / (n - 1)) * Math.sin(arg - i * 1.1))
    const x = (i: number) => xs[i + 1]
    for (let i = 0; i < n; i++) {
      const { mesh, h } = segs[i]
      mesh.position.set(x(i), h / 2, -(i + 0.5) * this.segLen * 0.95)
      mesh.rotation.y = Math.atan2(x(i - 1) - x(i + 1), 2 * this.segLen * 0.95)
    }
    if (this.neck) {
      this.neck.position.set(x(-1) * 0.5, this.neckRest.y + Math.sin(t * 1.1) * 0.03 * H, 0.35 * H * e)
    }
  }
}
