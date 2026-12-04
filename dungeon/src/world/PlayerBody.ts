import * as THREE from 'three'
import type { MaterialSource } from '../assets/furniture'
import { Humanoid, PX } from '../assets/characters/humanoid'
import { frameBox, type ShadowBox } from '../engine/shadowBoxes'

/** O que o corpo precisa saber do jogador (PlayerController serve). */
export interface BodyOwner {
  readonly position: THREE.Vector3
  readonly eyeHeight: number
  yaw: number
  pitch: number
  onGround: boolean
  readonly seated: boolean
}

/**
 * Braço levantado segurando algo, descrito no espaço da CÂMERA (x direita,
 * y cima, -z frente): o braço aponta do ombro para `hand` e o objeto na mão
 * fica com a orientação `item`. Assim a arma aparece no mesmo canto da tela
 * olhando para cima ou para baixo.
 */
export interface ArmPose {
  hand: THREE.Vector3
  item: THREE.Quaternion
  /** 0 = braço da animação normal, 1 = braço todo na pose. */
  weight: number
}

const _a = new THREE.Vector3()
const _b = new THREE.Vector3()
const _q = new THREE.Quaternion()
const _q2 = new THREE.Quaternion()
const DOWN = new THREE.Vector3(0, -1, 0)

/** Altura do olho no boneco, em pixels da pele (cabeça 24..32, olhos na linha 3). */
const EYE_PX = 28.5
/**
 * No boneco de blocos os pés ficam bem embaixo do peito, que taparia a vista.
 * Olhando para baixo, o corpo recua (BACK_MIN → BACK_MAX) e o tronco inclina
 * para trás (até LEAN rad): aparecem o peito, o cinto e, por trás dele, os pés.
 * Olhando para a frente nada do corpo entra na tela.
 */
const BACK_MIN = 0.04
const BACK_MAX = 0.1
const LEAN = 0.6
/** Metros por passo: a cadência acompanha a velocidade e o pé não "patina". */
const STRIDE = 1.4

/**
 * Corpo do jogador em primeira pessoa: o boneco de blocos nos pés do jogador,
 * virado para onde ele olha, andando conforme a velocidade. A cabeça não é
 * desenhada (a câmera está dentro dela), mas continua fazendo sombra. A
 * inclinação ao olhar para baixo entra também na sombra (sutil, como na vida).
 */
export class PlayerBody {
  readonly rig: Humanoid
  readonly root: THREE.Group
  /** false = esconde o corpo inteiro (ex.: terceira pessoa futura, cutscene). */
  enabled = true

  private last = new THREE.Vector3()
  private hasLast = false
  private walk = 0
  private boxes: ShadowBox[] = []
  /** Pose de cada braço (null = só a animação de andar). */
  readonly poses: { right: ArmPose | null; left: ArmPose | null } = { right: null, left: null }
  /** Braço esquerdo faz sombra? (segurando a tocha não: a luz sai de dentro dele) */
  leftArmShadow = true
  /** Pegadores: o que estiver dentro deles é o que a mão segura. `back` = costas. */
  readonly grips: { right: THREE.Group; left: THREE.Group; back: THREE.Group }

  constructor(material: MaterialSource, skin: string, owner: BodyOwner) {
    this.rig = new Humanoid(material, skin)
    this.root = this.rig.root
    const grip = (parent: THREE.Group) => {
      const g = new THREE.Group()
      // Sem pose: o objeto aponta para a frente com o braço caído
      g.rotation.x = Math.PI / 2
      parent.add(g)
      return g
    }
    this.grips = { right: grip(this.rig.mounts.handR), left: grip(this.rig.mounts.handL), back: grip(this.rig.mounts.back) }
    // Nas costas: de pé, face para trás, levemente torto
    this.grips.back.rotation.set(0, Math.PI, 0.35)
    // Escala para o olho do boneco ficar na altura do olho do jogador
    this.root.scale.setScalar(owner.eyeHeight / (EYE_PX * PX))
    this.root.traverse((o) => {
      // A cabeça não é desenhada (a câmera está dentro dela), mas faz sombra
      if (o instanceof THREE.Mesh && o.userData.bodyPart === 'head') o.visible = false
      // O próprio corpo não é alvo da mira
      o.raycast = () => {}
    })
  }

  update(dt: number, owner: BodyOwner, camera?: THREE.Camera) {
    // Sentado: por enquanto o corpo some (pose sentada fica para depois)
    this.root.visible = this.enabled && !owner.seated
    if (!this.root.visible || dt <= 0) {
      this.hasLast = false
      this.boxes = []
      return
    }
    const p = owner.position
    let speed = 0
    if (this.hasLast) speed = Math.hypot(p.x - this.last.x, p.z - this.last.z) / dt
    // Teleporte (respawn) não vira passo
    if (speed > 20) speed = 0
    this.last.copy(p)
    this.hasLast = true

    // Só anda com o pé no chão; no ar as pernas voltam ao neutro
    const target = owner.onGround ? Math.min(1, speed / 3) : 0
    this.walk += (target - this.walk) * (1 - Math.exp(-dt * 10))
    this.rig.walk = this.walk
    this.rig.stepRate = Math.max(1.2, speed / STRIDE)
    this.rig.update(dt)

    // Pés no chão, virado para onde a câmera olha (o boneco olha para +Z; a câmera, para -Z)
    const yaw = owner.yaw + Math.PI
    this.root.rotation.y = yaw
    // 0 olhando para a frente (ou para cima), 1 olhando reto para baixo
    const down = Math.max(0, -owner.pitch) / (Math.PI / 2)
    const back = BACK_MIN + (BACK_MAX - BACK_MIN) * down
    this.root.position.set(p.x + Math.sin(owner.yaw) * back, p.y, p.z + Math.cos(owner.yaw) * back)
    this.rig.joints.torso.rotation.x -= LEAN * down
    // O jogador já gira a cabeça com a câmera: a do boneco fica reta
    this.rig.joints.neck.rotation.set(0, 0, 0)
    this.root.updateMatrixWorld(true)
    if (camera) {
      camera.updateMatrixWorld()
      this.poseArm(this.rig.joints.shoulderR, this.grips.right, this.poses.right, camera)
      this.poseArm(this.rig.joints.shoulderL, this.grips.left, this.poses.left, camera)
    }

    // Sombra: uma caixa por parte (cabeça invisível e o que estiver nas mãos inclusive)
    this.boxes.length = 0
    const skip = this.leftArmShadow ? null : this.rig.joints.shoulderL
    this.root.traverse((o) => {
      if (!(o instanceof THREE.Mesh) || o.userData.noShadow || !o.visible) return
      if (skip && isUnder(o, skip)) return
      this.boxes.push(frameBox([o], yaw))
    })
  }

  /** Aponta o braço do ombro para a mão desejada e orienta o pegador. */
  private poseArm(shoulder: THREE.Group, grip: THREE.Group, pose: ArmPose | null, camera: THREE.Camera) {
    if (!pose || pose.weight <= 0) {
      grip.rotation.set(Math.PI / 2, 0, 0)
      return
    }
    const target = _a.copy(pose.hand).applyMatrix4(camera.matrixWorld)
    const dir = target.sub(shoulder.getWorldPosition(_b)).normalize()
    // Direção no referencial do tronco (pai do ombro)
    shoulder.parent!.getWorldQuaternion(_q).invert()
    dir.applyQuaternion(_q)
    _q2.setFromUnitVectors(DOWN, dir)
    shoulder.quaternion.slerp(_q2, Math.min(1, pose.weight))
    shoulder.updateMatrixWorld(true)
    // Objeto: orientação da câmera × a da pose, desfeita a da mão
    camera.getWorldQuaternion(_q).multiply(pose.item)
    grip.parent!.getWorldQuaternion(_q2).invert()
    grip.quaternion.copy(_q2.multiply(_q))
    grip.updateMatrixWorld(true)
  }

  shadowBoxes(): ShadowBox[] {
    return this.boxes
  }

  dispose() {
    this.rig.dispose()
  }
}

function isUnder(o: THREE.Object3D, ancestor: THREE.Object3D) {
  for (let p = o.parent; p; p = p.parent) if (p === ancestor) return true
  return false
}
