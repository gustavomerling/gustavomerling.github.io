import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import type { MaterialSource } from '../furniture/types'
import { createRng, type Rng } from '../textures/rng'

/**
 * Árvores procedurais. O tronco é um cilindro de verdade, levemente torto e
 * afinando para cima; o pé AFUNDA na terra e as raízes saem dele para baixo,
 * então a árvore assenta em qualquer inclinação sem mexer no chão. A copa é
 * feita de TUFOS — planos recortados cruzados, como os arbustos.
 *
 * Desempenho: cada árvore vira só 3 malhas (tronco, galhos+raízes, folhas),
 * com as peças fundidas numa geometria só.
 */

export const TREE_MIN_HEIGHT = 2
export const TREE_MAX_HEIGHT = 5
/** Quanto o tronco continua abaixo da superfície (cobre encostas de até 45°). */
const BURIED = 0.9

const BARK_VARIANTS = 6
const LEAF_VARIANTS = 8

export type CrownStyle = 'round' | 'tall' | 'wide'

export interface TreeSpec {
  seed: number
  /** Altura do tronco em metros acima do chão: 2..5. */
  height: number
  bark: string
  leaves: string
  style: CrownStyle
}

const rngOf = (seed: number) => createRng(Math.floor(seed * 4294967296))

export function treeSpec(seed: number): TreeSpec {
  const rng = rngOf(seed)
  const height = TREE_MIN_HEIGHT + Math.floor(rng() * (TREE_MAX_HEIGHT - TREE_MIN_HEIGHT + 1))
  const bark = Math.floor(rng() * BARK_VARIANTS)
  const leaf = Math.floor(rng() * LEAF_VARIANTS)
  const styles: CrownStyle[] = ['round', 'round', 'tall', 'wide']
  return { seed, height, bark: `tree-bark:${bark}`, leaves: `leaves:${leaf}`, style: styles[Math.floor(rng() * styles.length)] }
}

/** Eixo do tronco: centro (local, x/z) e raio numa altura y (0 = chão no centro). */
export interface TrunkShape {
  height: number
  at(y: number): { x: number; z: number; r: number }
}

export interface TreeModel {
  /** Origem: ponto do chão no centro da célula. */
  root: THREE.Group
  trunk: TrunkShape
  /** Tronco (para tochas e mira). */
  trunkMesh: THREE.Mesh
  /** Toda a folhagem numa malha só (balança inteira). */
  leaves: THREE.Mesh
  /** Centro e tamanho de cada tufo (local), para a sombra da copa. */
  tufts: { p: THREE.Vector3; size: number }[]
}

const UP = new THREE.Vector3(0, 1, 0)
const SIDES = 8

/** Tronco: anéis de 8 lados seguindo o eixo torto, de dentro da terra até a ponta. */
function trunkGeometry(shape: TrunkShape): THREE.BufferGeometry {
  const pos: number[] = []
  const uv: number[] = []
  const index: number[] = []
  const rings = Math.ceil((shape.height + BURIED) * 3) + 1
  for (let k = 0; k <= rings; k++) {
    const last = k === rings
    const y = last ? shape.height + 0.15 : -BURIED + (k / (rings - 1)) * (shape.height + BURIED)
    const c = shape.at(Math.min(y, shape.height))
    const r = last ? 0.01 : c.r
    for (let i = 0; i <= SIDES; i++) {
      const a = (i / SIDES) * Math.PI * 2
      pos.push(c.x + Math.cos(a) * r, y, c.z + Math.sin(a) * r)
      uv.push((i / SIDES) * 0.9, y)
    }
  }
  const row = SIDES + 1
  for (let k = 0; k < rings; k++)
    for (let i = 0; i < SIDES; i++) {
      const a = k * row + i
      const b = a + row
      index.push(a, b, a + 1, a + 1, b, b + 1)
    }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  g.setIndex(index)
  g.computeVertexNormals()
  return g
}

const _m = new THREE.Matrix4()
const _q = new THREE.Quaternion()
const _s = new THREE.Vector3(1, 1, 1)

/** Galho: prisma afinando de `from` na direção `dir` (geometria já no lugar). Retorna a ponta. */
function branch(out: THREE.BufferGeometry[], from: THREE.Vector3, dir: THREE.Vector3, len: number, r: number) {
  const g = new THREE.CylinderGeometry(r * 0.45, r, len, 5, 1)
  _q.setFromUnitVectors(UP, dir)
  g.applyMatrix4(_m.compose(from.clone().addScaledVector(dir, len / 2), _q, _s))
  out.push(g)
  return from.clone().addScaledVector(dir, len)
}

const _e = new THREE.Euler()

/**
 * Tufo: 3 planos em pé cruzados + 1 deitado (não fica vazado visto de baixo),
 * tudo levemente inclinado. Mesma ideia dos arbustos, mas fundido na copa.
 */
function tuft(out: THREE.BufferGeometry[], list: TreeModel['tufts'], at: THREE.Vector3, size: number, rng: Rng) {
  _q.setFromEuler(_e.set((rng() - 0.5) * 0.5, rng() * Math.PI, (rng() - 0.5) * 0.5))
  const place = new THREE.Matrix4().compose(at, _q, _s)
  const planes: THREE.Euler[] = [0, 1, 2].map((i) => new THREE.Euler(0, (i * Math.PI) / 3, 0))
  planes.push(new THREE.Euler(-Math.PI / 2, 0, rng() * Math.PI))
  for (const e of planes) {
    const g = new THREE.PlaneGeometry(size, size)
    g.applyMatrix4(_m.makeRotationFromEuler(e))
    g.applyMatrix4(place)
    out.push(g)
  }
  list.push({ p: at.clone(), size })
}

const dirOf = (yaw: number, rise: number) =>
  new THREE.Vector3(Math.cos(rise) * Math.cos(yaw), Math.sin(rise), Math.cos(rise) * Math.sin(yaw))

/**
 * `material`: casca (com sombras de voxel). `leafMaterial`: folhas — pode ser
 * um material mais leve (muitas camadas de recorte, olhando para cima pesa).
 */
export function buildTree(material: MaterialSource, spec: TreeSpec, leafMaterial: MaterialSource = material): TreeModel {
  const rng = rngOf(spec.seed)
  for (let i = 0; i < 4; i++) rng() // já gastos em treeSpec
  const root = new THREE.Group()
  const barkGeos: THREE.BufferGeometry[] = []
  const leafGeos: THREE.BufferGeometry[] = []
  const tufts: TreeModel['tufts'] = []
  const h = spec.height

  // --- Tronco: inclinação geral + uma ou duas curvas suaves; no chão ele passa pelo centro ---
  const r0 = 0.12 + rng() * 0.05
  const leanYaw = rng() * Math.PI * 2
  const lean = rng() * 0.07
  const bends = [0, 1].map(() => ({ amp: 0.04 + rng() * 0.09, freq: 0.8 + rng() * 1.2, phase: rng() * Math.PI * 2, yaw: rng() * Math.PI * 2 }))
  const trunk: TrunkShape = {
    height: h,
    at(y) {
      // Abaixo do chão desce reto (as curvas só começam na superfície)
      const yy = Math.max(0, y)
      let x = Math.cos(leanYaw) * lean * yy
      let z = Math.sin(leanYaw) * lean * yy
      for (const b of bends) {
        const o = b.amp * (Math.sin(yy * b.freq + b.phase) - Math.sin(b.phase))
        x += Math.cos(b.yaw) * o
        z += Math.sin(b.yaw) * o
      }
      // Afina para cima; alarga no pé (o "colo" da raiz)
      const r = r0 * (1 - 0.45 * (yy / h)) * (1 + 0.45 * Math.min(1, Math.max(0, 1 - (y + 0.2) / 0.6)))
      return { x, z, r }
    },
  }
  const bark = material(spec.bark)
  const trunkMesh = new THREE.Mesh(trunkGeometry(trunk), bark)
  trunkMesh.userData.trunk = true
  root.add(trunkMesh)
  const point = (y: number) => {
    const c = trunk.at(y)
    return new THREE.Vector3(c.x, y, c.z)
  }

  // --- Raízes: saem do colo, abrem e mergulham na terra (a ponta fica enterrada) ---
  const roots = 4 + Math.floor(rng() * 3)
  for (let i = 0; i < roots; i++) {
    const yaw = (i / roots) * Math.PI * 2 + (rng() - 0.5) * 0.8
    const from = new THREE.Vector3(Math.cos(yaw) * r0 * 0.5, 0.12 + rng() * 0.1, Math.sin(yaw) * r0 * 0.5)
    // Primeiro trecho quase rente, depois afunda de vez
    const mid = branch(barkGeos, from, dirOf(yaw, -0.35 - rng() * 0.2), 0.3 + rng() * 0.2, r0 * 0.5)
    branch(barkGeos, mid, dirOf(yaw + (rng() - 0.5) * 0.6, -0.9 - rng() * 0.3), 0.5, r0 * 0.28)
  }

  // --- Galhos, cada um com um tufo na ponta ---
  const count = 2 + Math.floor(rng() * 3) + (h >= 4 ? 1 : 0)
  const yaw0 = rng() * Math.PI * 2
  const spread = spec.style === 'wide' ? 1.3 : spec.style === 'tall' ? 0.7 : 1
  for (let i = 0; i < count; i++) {
    const yaw = yaw0 + (i / count) * Math.PI * 2 + (rng() - 0.5) * 0.9
    const y = Math.max(1.2, h * (0.5 + rng() * 0.45))
    const rise = 0.4 + rng() * 0.6
    const len = (0.6 + rng() * 0.8 + h * 0.06) * spread
    const r = r0 * (0.3 + rng() * 0.15)
    const from = point(Math.min(y, h - 0.1))
    const dir = dirOf(yaw, rise)
    const tip = branch(barkGeos, from, dir, len, r)
    if (rng() < 0.55) {
      const mid = from.clone().addScaledVector(dir, len * (0.45 + rng() * 0.25))
      const side = rng() < 0.5 ? -1 : 1
      const twig = branch(barkGeos, mid, dirOf(yaw + side * (0.6 + rng() * 0.6), rise + 0.2), len * 0.5, r * 0.6)
      tuft(leafGeos, tufts, twig, 0.7 + rng() * 0.35, rng)
    }
    tuft(leafGeos, tufts, tip, 0.85 + rng() * 0.4, rng)
  }

  // --- Copa: nuvem de tufos em volta do topo (tufos maiores e em menor número) ---
  const top = point(h)
  if (spec.style === 'tall') {
    const layers = 3 + Math.floor(rng() * 2)
    for (let l = 0; l < layers; l++) {
      const t = l / layers
      const y = h - 0.6 + l * 0.65
      const rad = 1.1 * (1 - t) + 0.15
      const n = Math.max(1, Math.round(4 * (1 - t)) + 1)
      const a0 = rng() * Math.PI * 2
      for (let i = 0; i < n; i++) {
        const a = a0 + (i / n) * Math.PI * 2
        tuft(leafGeos, tufts, new THREE.Vector3(top.x + Math.cos(a) * rad * 0.7, y, top.z + Math.sin(a) * rad * 0.7), 0.9 + (1 - t) * 0.5, rng)
      }
    }
    tuft(leafGeos, tufts, new THREE.Vector3(top.x, h + layers * 0.65 - 0.4, top.z), 0.75, rng)
  } else {
    const wide = spec.style === 'wide'
    const rx = wide ? 1.4 + rng() * 0.5 : 0.9 + rng() * 0.4
    const ry = wide ? 0.55 + rng() * 0.2 : 0.75 + rng() * 0.35
    const n = wide ? 9 + Math.floor(rng() * 4) : 6 + Math.floor(rng() * 4)
    const center = top.clone().setY(h + ry * 0.55)
    tuft(leafGeos, tufts, center, 1.4, rng)
    for (let i = 0; i < n; i++) {
      const v = 1 - ((i + 0.5) / n) * 1.7
      const ring = Math.sqrt(Math.max(0, 1 - v * v))
      const a = i * 2.39996 + rng() * 0.6
      const k = 0.65 + rng() * 0.35
      tuft(leafGeos, tufts, new THREE.Vector3(center.x + Math.cos(a) * ring * rx * k, center.y + v * ry * k, center.z + Math.sin(a) * ring * rx * k), 1 + rng() * 0.5, rng)
    }
  }

  const branches = new THREE.Mesh(mergeGeometries(barkGeos), bark)
  branches.userData.noShadow = true
  root.add(branches)
  const leaves = new THREE.Mesh(mergeGeometries(leafGeos), leafMaterial(spec.leaves, 'cutout'))
  leaves.userData.leaves = true
  root.add(leaves)
  for (const g of [...barkGeos, ...leafGeos]) g.dispose()
  return { root, trunk, trunkMesh, leaves, tufts }
}
