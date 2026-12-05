import { BufferAttribute, BufferGeometry, Color, Vector3 } from 'three'
import { CURB_WIDTH } from './buildTrack'
import type { Track } from './types'

const COLORS = {
  asphalt: new Color('#3f444c'),
  asphaltAlt: new Color('#454a53'),
  dirt: new Color('#a87442'),
  dirtAlt: new Color('#9c6b3c'),
  curbRed: new Color('#d63b2f'),
  curbWhite: new Color('#f2f0ea'),
  berm: new Color('#7d5531'),
  dash: new Color('#f4f1e6'),
  railRed: new Color('#d93a30'),
  railWhite: new Color('#eeeeee'),
  hayA: new Color('#e0b54a'),
  hayB: new Color('#c99a32'),
  concrete: new Color('#9aa0a8'),
  concreteDark: new Color('#7c828b'),
}

const ROAD_Y = 0.05
const RAIL_HEIGHT = 1.0
const RAIL_THICK = 0.5
const DECK = 1.3

/** Acumula triângulos com cor por face (low-poly). */
class MeshBuilder {
  positions: number[] = []
  colors: number[] = []

  quad(a: Vector3, b: Vector3, c: Vector3, d: Vector3, color: Color): void {
    // a-b na amostra i, c-d na amostra i+1 (a/c à esquerda).
    for (const v of [a, b, c, b, d, c]) {
      this.positions.push(v.x, v.y, v.z)
      this.colors.push(color.r, color.g, color.b)
    }
  }

  build(): BufferGeometry {
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(this.positions), 3))
    g.setAttribute('color', new BufferAttribute(new Float32Array(this.colors), 3))
    g.computeVertexNormals()
    return g
  }
}

/** Ponto na amostra i deslocado lateralmente e em altura. */
function at(track: Track, i: number, lateral: number, dy: number, out = new Vector3()): Vector3 {
  const n = track.points.length
  const k = ((i % n) + n) % n
  return out.copy(track.points[k]).addScaledVector(track.rights[k], lateral).setY(track.points[k].y + dy)
}

type ColorFn = (i: number) => Color | null

/** Faixa ao longo da pista entre dois deslocamentos laterais/verticais. */
function strip(
  mb: MeshBuilder,
  track: Track,
  from: [number, number],
  to: [number, number],
  color: ColorFn,
): void {
  const n = track.points.length
  for (let i = 0; i < n; i++) {
    const c = color(i)
    if (!c) continue
    mb.quad(
      at(track, i, from[0], from[1]),
      at(track, i, to[0], to[1]),
      at(track, i + 1, from[0], from[1]),
      at(track, i + 1, to[0], to[1]),
      c,
    )
  }
}

const isDirt = (track: Track, i: number) => track.surfaces[i % track.surfaces.length] === 'dirt'
const isBridge = (track: Track, i: number) =>
  track.points[i % track.points.length].y > 0.3 || track.points[(i + 1) % track.points.length].y > 0.3

/** Asfalto/terra, faixa central tracejada e zebras. */
export function buildRoadGeometry(track: Track): BufferGeometry {
  const mb = new MeshBuilder()
  const hw = track.halfWidth
  strip(mb, track, [-hw, ROAD_Y], [hw, ROAD_Y], (i) => {
    const alt = Math.floor(track.dist[i] / 9) % 2 === 0
    if (isDirt(track, i)) return alt ? COLORS.dirt : COLORS.dirtAlt
    return alt ? COLORS.asphalt : COLORS.asphaltAlt
  })
  strip(mb, track, [-0.18, ROAD_Y + 0.01], [0.18, ROAD_Y + 0.01], (i) =>
    !isDirt(track, i) && Math.floor(track.dist[i] / 5) % 2 === 0 ? COLORS.dash : null,
  )
  for (const side of [-1, 1]) {
    const a = side * hw
    const b = side * (hw + CURB_WIDTH)
    const from: [number, number] = side < 0 ? [b, ROAD_Y + 0.02] : [a, ROAD_Y + 0.02]
    const to: [number, number] = side < 0 ? [a, ROAD_Y + 0.02] : [b, ROAD_Y + 0.02]
    strip(mb, track, from, to, (i) => {
      if (isDirt(track, i)) return COLORS.berm
      return Math.floor(i / 1) % 2 === 0 ? COLORS.curbRed : COLORS.curbWhite
    })
  }
  return mb.build()
}

/** Guard-rails nas duas bordas e a laje das pontes. */
export function buildRailGeometry(track: Track): BufferGeometry {
  const mb = new MeshBuilder()
  const inner = track.halfWidth + CURB_WIDTH
  const outer = inner + RAIL_THICK
  const railColor: ColorFn = (i) => {
    const band = Math.floor(i / 2) % 2 === 0
    if (isDirt(track, i)) return band ? COLORS.hayA : COLORS.hayB
    return band ? COLORS.railRed : COLORS.railWhite
  }
  for (const side of [-1, 1]) {
    strip(mb, track, [side * inner, 0], [side * inner, RAIL_HEIGHT], railColor)
    strip(mb, track, [side * inner, RAIL_HEIGHT], [side * outer, RAIL_HEIGHT], railColor)
    strip(mb, track, [side * outer, RAIL_HEIGHT], [side * outer, 0], railColor)
    // Lateral de concreto das pontes.
    strip(mb, track, [side * outer, 0], [side * outer, -DECK], (i) =>
      isBridge(track, i) ? COLORS.concrete : null,
    )
  }
  strip(mb, track, [outer, -DECK], [-outer, -DECK], (i) =>
    isBridge(track, i) ? COLORS.concreteDark : null,
  )
  return mb.build()
}

export interface Pillar {
  x: number
  z: number
  height: number
  angle: number
}

/** Pilares sob as pontes, evitando a pista de baixo. */
export function buildPillars(track: Track): Pillar[] {
  const { points } = track
  const n = points.length
  const step = Math.max(1, Math.round(14 / (track.length / n)))
  const clearR = track.halfWidth + CURB_WIDTH + 2.5
  const pillars: Pillar[] = []
  for (let i = 0; i < n; i += step) {
    const p = points[i]
    if (p.y < 2) continue
    const blocked = points.some(
      (q) => q.y < p.y - 3 && Math.hypot(q.x - p.x, q.z - p.z) < clearR,
    )
    if (blocked) continue
    const t = track.tangents[i]
    pillars.push({ x: p.x, z: p.z, height: p.y - DECK, angle: Math.atan2(t.x, t.z) })
  }
  return pillars
}

/** Linha de chegada quadriculada na amostra 0. */
export function buildStartLine(track: Track): BufferGeometry {
  const mb = new MeshBuilder()
  const hw = track.halfWidth
  const cols = 10
  const rows = 2
  const depth = 1.4
  const p = track.points[0]
  const r = track.rights[0]
  const t = new Vector3(track.tangents[0].x, 0, track.tangents[0].z).normalize()
  const pt = (c: number, row: number) =>
    new Vector3()
      .copy(p)
      .addScaledVector(r, -hw + (2 * hw * c) / cols)
      .addScaledVector(t, -depth + (row * depth) / rows * 2 - depth * 0)
      .setY(p.y + ROAD_Y + 0.03)
  for (let row = 0; row < rows; row++) {
    for (let c = 0; c < cols; c++) {
      const color = (row + c) % 2 === 0 ? COLORS.curbWhite : new Color('#15171a')
      mb.quad(pt(c, row), pt(c + 1, row), pt(c, row + 1), pt(c + 1, row + 1), color)
    }
  }
  return mb.build()
}
