import * as THREE from 'three'
import type { MaterialSource } from '../furniture'
import type { EquipmentId } from '../../game/inventory'

/**
 * Equipamentos de mão no estilo de blocos. Referencial do objeto "em pé na
 * mão": empunhadura na origem, comprimento para +Y (lâmina, cabo do cajado),
 * frente (face do escudo, barriga do arco) para +Z. A pose de quem segura gira
 * a empunhadura; o modelo não sabe nada de braço.
 */

export interface EquipmentModel {
  root: THREE.Group
  /** Ponta útil (local): fim da lâmina, orbe do cajado, chama da tocha. */
  tip: THREE.Vector3
  /** Arco: puxa a corda (0 solta .. 1 toda puxada) e mostra/esconde a flecha encaixada. */
  setDraw?: (t: number) => void
}

export interface EquipmentDef {
  id: EquipmentId
  name: string
  /** Mão em que vai: direita (hotbar) ou esquerda (escudo/tocha). */
  hand: 'right' | 'left'
  /** Precisa das duas mãos: o que estiver na esquerda vai para as costas enquanto usa. */
  twoHanded?: boolean
  description: string
  textures: string[]
  build(material: MaterialSource): EquipmentModel
}

/** Caixa de tamanho (w,h,d) centrada em (x,y,z). */
function block(parent: THREE.Object3D, mat: THREE.Material, w: number, h: number, d: number, x: number, y: number, z: number) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)
  m.position.set(x, y, z)
  parent.add(m)
  return m
}

const UP = new THREE.Vector3(0, 1, 0)
const _d = new THREE.Vector3()

/** Estica uma caixa de altura 1 (eixo Y) entre dois pontos, com ``overlap`` de folga nas pontas. */
function span(seg: THREE.Mesh, from: THREE.Vector3, to: THREE.Vector3, overlap: number) {
  _d.subVectors(to, from)
  const len = _d.length()
  seg.position.copy(from).add(to).multiplyScalar(0.5)
  seg.scale.y = len + overlap
  seg.quaternion.setFromUnitVectors(UP, _d.divideScalar(len || 1))
}

export const sword: EquipmentDef = {
  id: 'sword',
  name: 'Espada',
  hand: 'right',
  description: 'Golpeia (LMB). Marca madeira, solta faísca na pedra, corta arbustos.',
  textures: ['iron-plate', 'brass', 'leather'],
  build(material) {
    const root = new THREE.Group()
    const iron = material('iron-plate')
    const brass = material('brass')
    const grip = material('leather')
    block(root, brass, 0.05, 0.04, 0.05, 0, -0.1, 0) // pomo
    block(root, grip, 0.032, 0.16, 0.032, 0, -0.01, 0) // cabo
    block(root, brass, 0.2, 0.035, 0.045, 0, 0.085, 0) // guarda
    block(root, iron, 0.055, 0.56, 0.014, 0, 0.38, 0) // lâmina
    block(root, iron, 0.032, 0.06, 0.012, 0, 0.69, 0) // ponta afinando
    block(root, iron, 0.014, 0.5, 0.016, 0, 0.36, 0.002) // sulco (fuller) levemente saliente
    return { root, tip: new THREE.Vector3(0, 0.72, 0) }
  },
}

export const shield: EquipmentDef = {
  id: 'shield',
  name: 'Escudo',
  hand: 'left',
  description: 'Sempre na mão esquerda. RMB levanta; segurando RMB, LMB dá um empurrão (bash).',
  textures: ['oak-wood', 'iron-plate', 'brass'],
  build(material) {
    const root = new THREE.Group()
    const wood = material('oak-wood')
    const iron = material('iron-plate')
    const brass = material('brass')
    // Tábua com aro de ferro e umbo de latão; a mão fica atrás do centro
    block(root, wood, 0.46, 0.56, 0.035, 0, 0.06, 0.05)
    block(root, iron, 0.5, 0.03, 0.045, 0, 0.35, 0.05)
    block(root, iron, 0.5, 0.03, 0.045, 0, -0.23, 0.05)
    block(root, iron, 0.03, 0.6, 0.045, 0.235, 0.06, 0.05)
    block(root, iron, 0.03, 0.6, 0.045, -0.235, 0.06, 0.05)
    block(root, brass, 0.12, 0.12, 0.05, 0, 0.06, 0.085)
    return { root, tip: new THREE.Vector3(0, 0.06, 0.12) }
  },
}

export const bow: EquipmentDef = {
  id: 'bow',
  name: 'Arco',
  hand: 'right',
  twoHanded: true,
  description: 'Segure LMB para puxar e solte para atirar: quanto mais puxa, mais longe vai. Flechas infinitas.',
  textures: ['oak-wood', 'leather', 'linen'],
  build(material) {
    const root = new THREE.Group()
    const wood = material('oak-wood')
    const grip = material('leather')
    const cord = material('linen')
    block(root, grip, 0.042, 0.13, 0.046, 0, 0, 0)
    // Arco contínuo: segmentos seguindo uma curva, cada um emendando no próximo
    // (os braços vergam para trás, para o arqueiro, -Z, e as pontas viram de leve)
    const tipY = 0.5
    const curve = (t: number) => {
      const y = t * tipY
      const a = Math.abs(t)
      return new THREE.Vector3(0, y, -0.15 * a ** 1.7 + 0.03 * Math.max(0, a - 0.85) / 0.15)
    }
    const N = 8
    for (let i = 0; i < N; i++) {
      const t0 = -1 + (2 * i) / N
      const t1 = -1 + (2 * (i + 1)) / N
      // Mais grosso perto da empunhadura, afinando nas pontas
      const thick = 0.034 - 0.012 * Math.abs((t0 + t1) / 2)
      const seg = block(root, wood, thick, 1, thick * 1.15, 0, 0, 0)
      span(seg, curve(t0), curve(t1), 0.012)
    }
    const top = curve(1)
    const bottom = curve(-1)
    const tipZ = top.z
    // Corda em dois segmentos que se encontram no ponto de encaixe
    const segA = block(root, cord, 0.006, 1, 0.006, 0, 0, 0)
    const segB = block(root, cord, 0.006, 1, 0.006, 0, 0, 0)
    const arrow = buildArrow(material)
    root.add(arrow)
    const nock = new THREE.Vector3()
    const place = (seg: THREE.Mesh, from: THREE.Vector3, to: THREE.Vector3) => span(seg, from, to, 0)
    const setDraw = (t: number) => {
      nock.set(0, 0, tipZ - t * 0.42)
      place(segA, top, nock)
      place(segB, nock, bottom)
      // Flecha encaixada aparece ao puxar; a ponta passa do arco
      arrow.visible = t > 0.02
      arrow.position.set(0.025, 0, nock.z)
    }
    setDraw(0)
    // A ponta útil (de onde sai a flecha) é o centro do arco
    return { root, tip: new THREE.Vector3(0, 0, 0.05), setDraw }
  },
}

export const staff: EquipmentDef = {
  id: 'staff',
  name: 'Cajado',
  hand: 'right',
  description: 'LMB solta uma bola de fogo. Segure ~0,6 s e solte: três bolas em leque (±15°).',
  textures: ['oak-wood', 'brass'],
  build(material) {
    const root = new THREE.Group()
    const wood = material('oak-wood')
    const brass = material('brass')
    block(root, wood, 0.04, 1.25, 0.04, 0, 0.2, 0)
    block(root, brass, 0.06, 0.05, 0.06, 0, 0.84, 0)
    // Garras segurando o orbe
    for (const [x, z] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) block(root, brass, 0.02, 0.1, 0.02, x * 0.04, 0.9, z * 0.04)
    // Orbe incandescente: brilha sozinho (emissivo), não depende de luz
    const orb = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 0.07), new THREE.MeshBasicMaterial({ color: 0xff7a2a }))
    orb.position.set(0, 0.93, 0)
    orb.rotation.set(0.6, 0.6, 0)
    orb.userData.noShadow = true
    root.add(orb)
    return { root, tip: new THREE.Vector3(0, 0.93, 0) }
  },
}

export const torch: EquipmentDef = {
  id: 'torch',
  name: 'Tocha',
  hand: 'left',
  description: 'Na mão esquerda, no lugar do escudo. Ilumina em volta (a chama tremula).',
  textures: ['oak-wood', 'linen'],
  build(material) {
    const root = new THREE.Group()
    const wood = material('oak-wood')
    const rag = material('linen')
    block(root, wood, 0.035, 0.46, 0.035, 0, 0.08, 0)
    block(root, rag, 0.06, 0.1, 0.06, 0, 0.32, 0)
    return { root, tip: new THREE.Vector3(0, 0.42, 0) }
  },
}

export const equipment: EquipmentDef[] = [sword, shield, bow, staff, torch]

export function findEquipment(id: string): EquipmentDef | undefined {
  return equipment.find((e) => e.id === id)
}

/** Flecha: haste ao longo de +Z, ponta de ferro na frente, penas atrás. Origem no encaixe (traseira). */
export function buildArrow(material: MaterialSource): THREE.Group {
  const g = new THREE.Group()
  block(g, material('oak-wood'), 0.012, 0.012, 0.62, 0, 0, 0.31)
  block(g, material('iron-plate'), 0.03, 0.008, 0.06, 0, 0, 0.64)
  const fl = material('linen')
  block(g, fl, 0.004, 0.035, 0.1, 0, 0, 0.07)
  block(g, fl, 0.035, 0.004, 0.1, 0, 0, 0.07)
  return g
}
