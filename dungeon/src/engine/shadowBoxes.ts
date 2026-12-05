import * as THREE from 'three'

/**
 * Caixa de sombra GIRADA em Y: `min`/`max` estão no referencial do mundo
 * girado por -yaw (ver `toFrame`). Assim um livro torto ou um jarro virado
 * fazem sombra justa, não a de uma caixa alinhada ao mundo bem maior.
 */
export interface ShadowBox {
  min: THREE.Vector3
  max: THREE.Vector3
  yaw: number
}

/** Mundo → referencial da caixa (rotação de -yaw em Y). Igual ao shader. */
function toFrame(x: number, y: number, z: number, c: number, s: number, out: THREE.Vector3) {
  return out.set(c * x - s * z, y, s * x + c * z)
}

/** Yaw (giro em Y) do mesh no mundo, a partir do eixo X local. */
function meshYaw(m: THREE.Object3D) {
  const e = m.matrixWorld.elements
  return Math.atan2(-e[2], e[0])
}

/** Eixo Y local do mesh aponta para cima? (vaso em pé sim; pergaminho deitado não) */
function isUpright(m: THREE.Object3D) {
  const e = m.matrixWorld.elements
  return Math.abs(e[5]) / Math.hypot(e[4], e[5], e[6]) > 0.99
}

const v = new THREE.Vector3()
const f = new THREE.Vector3()

/** Vértices do mesh no mundo. */
function eachWorldVertex(mesh: THREE.Mesh, fn: (p: THREE.Vector3) => void) {
  const pos = mesh.geometry.getAttribute('position')
  for (let i = 0; i < pos.count; i++) fn(v.fromBufferAttribute(pos, i).applyMatrix4(mesh.matrixWorld))
}

/** Caixa justa de vários meshes num referencial de giro `yaw`. */
export function frameBox(meshes: THREE.Mesh[], yaw: number): ShadowBox {
  const c = Math.cos(yaw)
  const s = Math.sin(yaw)
  const min = new THREE.Vector3(Infinity, Infinity, Infinity)
  const max = new THREE.Vector3(-Infinity, -Infinity, -Infinity)
  for (const m of meshes)
    eachWorldVertex(m, (p) => {
      toFrame(p.x, p.y, p.z, c, s, f)
      min.min(f)
      max.max(f)
    })
  return { min, max, yaw }
}

/** Retângulo de meias-larguras (hx, hz) centrado em (wx, wz) do mundo, girado por `yaw`. */
function rectAt(wx: number, wz: number, hx: number, hz: number, y0: number, y1: number, yaw: number): ShadowBox {
  const c = Math.cos(yaw)
  const s = Math.sin(yaw)
  toFrame(wx, 0, wz, c, s, f)
  return { min: new THREE.Vector3(f.x - hx, y0, f.z - hz), max: new THREE.Vector3(f.x + hx, y1, f.z + hz), yaw }
}

/**
 * Círculo "rasterizado" com 3 retângulos: meias-larguras (cos θ, sin θ)·r
 * para θ = 22,5°, 45°, 67,5°. Todos os cantos ficam SOBRE o círculo: a
 * união é um disco em degraus, sem pontas para fora (dois quadrados girados
 * 45° fariam uma estrela que passa ~40% do raio).
 */
const DISC = [
  [Math.cos(Math.PI / 8), Math.sin(Math.PI / 8)],
  [Math.SQRT1_2, Math.SQRT1_2],
  [Math.sin(Math.PI / 8), Math.cos(Math.PI / 8)],
]

/** Disco em degraus (3 retângulos) de raio r entre as alturas y0..y1. */
export function octagonBoxes(cx: number, cz: number, r: number, y0: number, y1: number, yaw = 0): ShadowBox[] {
  return DISC.map(([a, b]) => rectAt(cx, cz, r * a, r * b, y0, y1, yaw))
}

/**
 * Peça redonda em pé (torno, cilindro): fatias na altura seguindo o perfil
 * (o pé fino da taça faz sombra fina), cada fatia um disco em degraus.
 */
function roundBoxes(mesh: THREE.Mesh): ShadowBox[] {
  // Centro pela caixa envolvente (a média dos vértices puxa para a costura do torno, que é repetida)
  let x0 = Infinity
  let x1 = -Infinity
  let z0 = Infinity
  let z1 = -Infinity
  eachWorldVertex(mesh, (p) => {
    x0 = Math.min(x0, p.x)
    x1 = Math.max(x1, p.x)
    z0 = Math.min(z0, p.z)
    z1 = Math.max(z1, p.z)
  })
  const cx = (x0 + x1) / 2
  const cz = (z0 + z1) / 2
  // Raio por "anel" de vértices (o torno gera um anel por ponto do perfil)
  const rings = new Map<number, number>()
  eachWorldVertex(mesh, (p) => {
    const k = Math.round(p.y * 2000) / 2000
    rings.set(k, Math.max(rings.get(k) ?? 0, Math.hypot(p.x - cx, p.z - cz)))
  })
  const ys = [...rings.keys()].sort((a, b) => a - b)
  // Trechos entre anéis vizinhos; junta trechos de raio parecido
  type Seg = { y0: number; y1: number; r: number }
  const segs: Seg[] = []
  for (let i = 0; i + 1 < ys.length; i++) {
    const r = Math.max(rings.get(ys[i])!, rings.get(ys[i + 1])!)
    const last = segs[segs.length - 1]
    if (last && Math.abs(last.r - r) < 0.3 * Math.max(last.r, r)) {
      last.y1 = ys[i + 1]
      last.r = Math.max(last.r, r)
    } else segs.push({ y0: ys[i], y1: ys[i + 1], r })
  }
  // No máximo 3 fatias: funde o par vizinho de raios mais parecidos
  while (segs.length > 3) {
    let best = 0
    for (let i = 1; i + 1 < segs.length; i++)
      if (Math.abs(segs[i].r - segs[i + 1].r) < Math.abs(segs[best].r - segs[best + 1].r)) best = i
    const [a, b] = [segs[best], segs[best + 1]]
    segs.splice(best, 2, { y0: a.y0, y1: b.y1, r: Math.max(a.r, b.r) })
  }
  // Fatias muito baixas (aba do pé, borda) quase não fazem sombra: ficam de fora
  const total = ys[ys.length - 1] - ys[0]
  let kept = segs.length > 1 ? segs.filter((g) => g.y1 - g.y0 >= total * 0.12) : segs
  if (!kept.length) kept = segs
  // Sem vãos na altura: cada fatia vai até o começo da próxima (e a 1ª desce até a base)
  kept = kept.map((g) => ({ ...g }))
  kept[0].y0 = ys[0]
  for (let i = 0; i + 1 < kept.length; i++) kept[i].y1 = kept[i + 1].y0
  const yaw = meshYaw(mesh)
  return kept.flatMap(({ y0, y1, r }) => octagonBoxes(cx, cz, r, y0, y1, yaw))
}

/** Grade de cobertura do alfa: rows[r][c] (r = 0 embaixo), fração de pixels opacos. */
const coverageCache = new WeakMap<object, number[][]>()
const ROWS = 5
const COLS = 5

function alphaCoverage(tex: THREE.Texture | null): number[][] | null {
  const img = tex?.image as HTMLCanvasElement | undefined
  if (!img || typeof img.getContext !== 'function') return null
  const hit = coverageCache.get(img)
  if (hit) return hit
  const { width: W, height: H } = img
  const data = img.getContext('2d')!.getImageData(0, 0, W, H).data
  const grid: number[][] = []
  for (let r = 0; r < ROWS; r++) {
    const row: number[] = []
    // Canvas tem y para baixo; a linha 0 da grade é a de baixo
    const y0 = Math.floor(H - ((r + 1) * H) / ROWS)
    const y1 = Math.floor(H - (r * H) / ROWS)
    for (let c = 0; c < COLS; c++) {
      const x0 = Math.floor((c * W) / COLS)
      const x1 = Math.floor(((c + 1) * W) / COLS)
      let opaque = 0
      for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (data[(y * W + x) * 4 + 3] > 127) opaque++
      row.push(opaque / ((y1 - y0) * (x1 - x0)))
    }
    grid.push(row)
  }
  coverageCache.set(img, grid)
  return grid
}

/**
 * Plano recortado pelo alfa (folhagem, arbusto): a silhueta vira uma grade
 * grossa e cada trecho preenchido de uma linha vira uma caixa fina, girada
 * com o plano. Sombra no formato da planta, em "pixels" grandes.
 *
 * Vários planos cruzados fundidos na mesma malha (arbusto inteiro): a
 * silhueta é a mesma, mas extrudada pela profundidade toda da malha — uma
 * caixa fina só sombrearia a fatia de um plano.
 */
function cutoutBoxes(mesh: THREE.Mesh, map: THREE.Texture): ShadowBox[] {
  const grid = alphaCoverage(map)
  if (!grid) return []
  const g = mesh.geometry
  if (!g.boundingBox) g.computeBoundingBox()
  const bb = g.boundingBox!
  const w = bb.max.x - bb.min.x
  const h = bb.max.y - bb.min.y
  const yaw = meshYaw(mesh)
  const p = new THREE.Vector3().setFromMatrixPosition(mesh.matrixWorld)
  const c0 = toFrame(p.x, p.y, p.z, Math.cos(yaw), Math.sin(yaw), new THREE.Vector3())
  const cw = w / COLS
  const ch = h / ROWS
  const flat = isFlat(g)
  const zc = (bb.min.z + bb.max.z) / 2
  const z0 = flat ? zc - cw * 0.25 : bb.min.z
  const z1 = flat ? zc + cw * 0.25 : bb.max.z
  const out: ShadowBox[] = []
  for (let r = 0; r < ROWS; r++) {
    let c = 0
    while (c < COLS) {
      if (grid[r][c] < 0.3) {
        c++
        continue
      }
      const start = c
      while (c < COLS && grid[r][c] >= 0.3) c++
      out.push({
        min: new THREE.Vector3(c0.x + bb.min.x + start * cw, c0.y + bb.min.y + r * ch, c0.z + z0),
        max: new THREE.Vector3(c0.x + bb.min.x + c * cw, c0.y + bb.min.y + (r + 1) * ch, c0.z + z1),
        yaw,
      })
    }
  }
  return out
}

const _a = new THREE.Vector3()
const _b = new THREE.Vector3()
const _c = new THREE.Vector3()
const _n = new THREE.Vector3()

/** A geometria inteira está num plano só? (folha recortada × folhagem cruzada) */
function isFlat(g: THREE.BufferGeometry): boolean {
  const pos = g.getAttribute('position')
  const idx = g.getIndex()
  const count = idx ? idx.count : pos.count
  let fx = 0
  let fy = 0
  let fz = 0
  for (let i = 0; i + 2 < count; i += 3) {
    _a.fromBufferAttribute(pos, idx ? idx.getX(i) : i)
    _b.fromBufferAttribute(pos, idx ? idx.getX(i + 1) : i + 1)
    _c.fromBufferAttribute(pos, idx ? idx.getX(i + 2) : i + 2)
    _n.subVectors(_c, _a).cross(_b.sub(_a)).normalize()
    if (fx === 0 && fy === 0 && fz === 0) {
      fx = Math.abs(_n.x)
      fy = Math.abs(_n.y)
      fz = Math.abs(_n.z)
      continue
    }
    if (Math.abs(_n.x) * fx + Math.abs(_n.y) * fy + Math.abs(_n.z) * fz < 0.999) return false
  }
  return true
}

/** Caixas de sombra de um mesh: redondas em fatias, recortadas pela silhueta, o resto numa caixa girada justa. */
export function meshShadowBoxes(mesh: THREE.Mesh): ShadowBox[] {
  const mat = mesh.material as THREE.MeshLambertMaterial
  if (!Array.isArray(mesh.material) && mat.alphaTest > 0 && mat.map && isUpright(mesh)) return cutoutBoxes(mesh, mat.map)
  const g = mesh.geometry
  if ((g instanceof THREE.LatheGeometry || g instanceof THREE.CylinderGeometry) && isUpright(mesh)) return roundBoxes(mesh)
  return [frameBox([mesh], meshYaw(mesh))]
}

/** Centro da caixa no mundo (para escolher as mais próximas). */
export function boxCenter(b: ShadowBox, out: THREE.Vector3) {
  const c = Math.cos(b.yaw)
  const s = Math.sin(b.yaw)
  const x = (b.min.x + b.max.x) / 2
  const z = (b.min.z + b.max.z) / 2
  // Inversa de toFrame
  return out.set(c * x + s * z, (b.min.y + b.max.y) / 2, -s * x + c * z)
}
