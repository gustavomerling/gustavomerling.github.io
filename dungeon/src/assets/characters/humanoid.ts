import * as THREE from 'three'
import type { MaterialSource } from '../furniture'
import { faceRect, PARTS, SKIN_SIZE, type BodyPart, type Face } from './skinLayout'

/** Tamanho de 1 pixel da pele no mundo: 32 px de altura = 1,80 m. */
export const PX = 1.8 / 32

/** Ordem dos grupos do BoxGeometry: +X, -X, +Y, -Y, +Z, -Z. O boneco olha para +Z; a esquerda dele é +X. */
const BOX_FACES: Face[] = ['left', 'right', 'top', 'bottom', 'front', 'back']

/** Caixa de uma parte do corpo com cada face apontando para a sua região do atlas. */
function partGeometry(part: BodyPart) {
  const p = PARTS[part]
  const g = new THREE.BoxGeometry(p.w * PX, p.h * PX, p.d * PX)
  const uv = g.getAttribute('uv') as THREE.BufferAttribute
  BOX_FACES.forEach((face, f) => {
    const r = faceRect(p, face)
    // Cada face tem 4 vértices: (u,v) = (0,1) (1,1) (0,0) (1,0) — canto superior esquerdo primeiro
    for (let k = 0; k < 4; k++) {
      const ix = k % 2
      const iy = k >> 1
      uv.setXY(f * 4 + k, (r.x + ix * r.w) / SKIN_SIZE, 1 - (r.y + iy * r.h) / SKIN_SIZE)
    }
  })
  uv.needsUpdate = true
  return g
}

export interface HumanoidJoints {
  /** Quadril: sobe e desce no passo; pai das pernas e do tronco. */
  hips: THREE.Group
  /** Cintura: o tronco inteiro (inclina, respira). */
  torso: THREE.Group
  neck: THREE.Group
  shoulderR: THREE.Group
  shoulderL: THREE.Group
  hipR: THREE.Group
  hipL: THREE.Group
}

/**
 * Boneco de blocos com esqueleto simples: cada articulação é um Group no
 * ponto de giro e a caixa da parte fica pendurada nele. Animar = girar juntas.
 *
 *   root (pés em y=0, olha para +Z)
 *   └ hips (y = 12 px)
 *      ├ hipR / hipL ── perna (pendurada para baixo)
 *      └ torso ── tronco
 *          ├ neck ── cabeça
 *          └ shoulderR / shoulderL ── braço (pivô 2 px abaixo do topo do ombro)
 */
export class Humanoid {
  readonly root = new THREE.Group()
  readonly joints: HumanoidJoints
  /**
   * Encaixes para segurar coisas: mão direita/esquerda (no fim do braço) e
   * costas (escudo guardado). Quem segura gira o filho do encaixe.
   */
  readonly mounts: { handR: THREE.Group; handL: THREE.Group; back: THREE.Group }
  /** 0 = parado, 1 = andando (mistura suave entre as duas poses). */
  walk = 0
  /** Passos por segundo no ciclo de caminhada. */
  stepRate = 1.7

  private phase = 0
  private time = 0
  private lookYaw = 0
  private lookPitch = 0
  private lookTarget = new THREE.Vector2()
  private nextLook = 1.5
  private readonly hipsY = 12 * PX
  /** Variação por boneco: ninguém respira no mesmo compasso. */
  private readonly offset: number

  constructor(material: MaterialSource, skin: string, seed = 0) {
    this.offset = seed * 100
    const mat = material(skin)
    const mesh = (part: BodyPart, parent: THREE.Object3D, y: number, z = 0) => {
      const m = new THREE.Mesh(partGeometry(part), mat)
      m.position.set(0, y, z)
      m.userData.bodyPart = part
      parent.add(m)
      return m
    }
    const joint = (parent: THREE.Object3D, x: number, y: number, name: string) => {
      const j = new THREE.Group()
      j.name = name
      j.position.set(x, y, 0)
      parent.add(j)
      return j
    }

    const hips = joint(this.root, 0, this.hipsY, 'hips')
    const hipR = joint(hips, -2 * PX, 0, 'hipR')
    const hipL = joint(hips, 2 * PX, 0, 'hipL')
    mesh('legR', hipR, -6 * PX)
    mesh('legL', hipL, -6 * PX)
    // Bico da bota: 2 px de altura no chão, de z=1 a z=4 (a perna vai até z=2)
    mesh('footR', hipR, -11 * PX, 2.5 * PX)
    mesh('footL', hipL, -11 * PX, 2.5 * PX)

    const torso = joint(hips, 0, 0, 'torso')
    mesh('body', torso, 6 * PX)
    const neck = joint(torso, 0, 12 * PX, 'neck')
    mesh('head', neck, 4 * PX)
    // Ombro: braço vai de +2 px (topo) a -10 px (mão) a partir do pivô
    const shoulderR = joint(torso, -6 * PX, 10 * PX, 'shoulderR')
    const shoulderL = joint(torso, 6 * PX, 10 * PX, 'shoulderL')
    mesh('armR', shoulderR, -4 * PX)
    mesh('armL', shoulderL, -4 * PX)

    // Mão: 1 px acima da ponta do braço; costas: atrás do tronco, na altura do peito
    const handR = joint(shoulderR, 0, -9 * PX, 'handR')
    const handL = joint(shoulderL, 0, -9 * PX, 'handL')
    const back = joint(torso, 0, 7 * PX, 'back')
    back.position.z = -2.4 * PX
    this.mounts = { handR, handL, back }

    this.joints = { hips, torso, neck, shoulderR, shoulderL, hipR, hipL }
  }

  /** Avança a animação: respiração e olhar quando parado, ciclo de passos quando anda. */
  update(dt: number) {
    const { hips, torso, neck, shoulderR, shoulderL, hipR, hipL } = this.joints
    this.time += dt
    const t = this.time + this.offset
    const w = THREE.MathUtils.clamp(this.walk, 0, 1)
    const idle = 1 - w
    this.phase += dt * this.stepRate * Math.PI * w

    // --- Caminhada: pernas e braços em oposição, quadril quica a cada passo ---
    const swing = Math.sin(this.phase) * 0.75 * w
    hipR.rotation.x = swing
    hipL.rotation.x = -swing
    const bob = Math.abs(Math.cos(this.phase)) * 0.035 * w

    // --- Parado: respira (tronco), braços balançam de leve, olha em volta ---
    const breath = Math.sin(t * 1.7)
    hips.position.y = this.hipsY + bob
    torso.rotation.x = breath * 0.012 * idle + 0.05 * w
    shoulderR.rotation.x = -swing * 0.85 + Math.sin(t * 0.9) * 0.03 * idle
    shoulderL.rotation.x = swing * 0.85 + Math.sin(t * 0.9 + 1.3) * 0.03 * idle
    // Braços levemente abertos, "inflando" com a respiração
    shoulderR.rotation.z = -(0.05 + breath * 0.015) * idle - 0.03
    shoulderL.rotation.z = (0.05 + breath * 0.015) * idle + 0.03

    this.nextLook -= dt
    if (this.nextLook <= 0) {
      // Vira a cabeça para um ponto novo de tempos em tempos
      const r = Math.sin(t * 12.9898) * 43758.5453
      const rnd = r - Math.floor(r)
      this.lookTarget.set((rnd - 0.5) * 1.3, (Math.sin(t * 3.1) * 0.5) * 0.35)
      this.nextLook = 2 + rnd * 3
    }
    const k = 1 - Math.exp(-dt * 3)
    this.lookYaw += (this.lookTarget.x * idle - this.lookYaw) * k
    this.lookPitch += (this.lookTarget.y * idle - this.lookPitch) * k
    neck.rotation.set(this.lookPitch - 0.05 * w, this.lookYaw, 0)
  }

  dispose() {
    this.root.traverse((o) => o instanceof THREE.Mesh && o.geometry.dispose())
  }
}
