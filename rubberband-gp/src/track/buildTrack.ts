import { CatmullRomCurve3, Vector3 } from 'three'
import { mulberry32 } from '../simulation/rubberBand'
import {
  centroid,
  findCrossings,
  loopGap,
  loopLength,
  relaxTightTurns,
  removeSmallLoops,
  resampleLoop,
  separateStrands,
  simplifyLoop,
  turnRadius,
  type P2,
} from './loopTools'
import { inspectTrack, isTrackValid } from './validateTrack'
import type { Surface, SurfaceMode, Track, TrackCrossing } from './types'

/** Miniatura (elástico) -> pista real. */
export const TRACK_SCALE = 13
/** Parâmetros de fidelidade (mutáveis só para os scripts de ajuste). */
export const TUNE = { scale: TRACK_SCALE, minRadius: 10, sepArcGap: 35, smooth: 1 }
export const HALF_WIDTH = 6
export const CURB_WIDTH = 1.1
export const CLEARANCE = 6.5
const SPACING = 2.5
const SIGMA = 17
const PLATEAU = 9
/** Fração da folga feita subindo a ponte; o resto afunda a pista de baixo (trincheira/túnel). */
const UP_SHARE = 0.55
const MIN_LOOP_ARC = 75
const MIN_SEP = 2 * (HALF_WIDTH + CURB_WIDTH + 1) + 3
const MIN_LENGTH = 340

export interface BuildOptions {
  maxCurves: number
  surfaceMode: SurfaceMode
  seed: number
}

/**
 * Converte os nós do elástico estabilizado em uma pista de corrida.
 * Se o traçado sair inválido (sobreposição, curva impossível), tenta de novo
 * com escala maior e menos curvas.
 */
export function buildTrack(band: { x: number; z: number }[], options: BuildOptions): Track {
  const attempts: Array<[number, number]> = [
    // Primeiro amplia (mantém o formato do elástico); só depois corta curvas.
    [0, 1], [0, 1.25], [0, 1.5], [0, 1.8], [-8, 1.8], [-16, 2], [-99, 2.2],
  ]
  let track: Track | null = null
  for (const [curveDelta, scaleMul] of attempts) {
    const curves = Math.max(5, options.maxCurves + curveDelta)
    track = buildOnce(band, { ...options, maxCurves: curves }, TUNE.scale * scaleMul)
    if (isTrackValid(inspectTrack(track))) return track
  }
  return track!
}

function buildOnce(band: P2[], options: BuildOptions, scale: number): Track {
  let line = makeLine(band, options.maxCurves, scale)
  // Elástico pequeno ou laços cortados: amplia até a pista ter um tamanho jogável.
  for (let k = 0; k < 3 && loopLength(line) < MIN_LENGTH; k++) {
    scale *= (MIN_LENGTH / loopLength(line)) * (1.1 + k * 0.2)
    line = makeLine(band, options.maxCurves, scale)
  }
  const n = line.length
  const crossings = findCrossings(line)
  const heights = elevate(n, crossings)
  const start = pickStart(line, heights, crossings)
  const rot = <T>(arr: T[]) => arr.slice(start).concat(arr.slice(0, start))
  const rotH = rot(heights)
  const points = rot(line).map((p, i) => new Vector3(p.x, rotH[i], p.z))
  const shifted: TrackCrossing[] = crossings.map((cr) => {
    const upperIsI = heights[cr.i] >= heights[cr.j]
    return {
      upper: (((upperIsI ? cr.i : cr.j) - start) % n + n) % n,
      lower: (((upperIsI ? cr.j : cr.i) - start) % n + n) % n,
      x: cr.point.x,
      z: cr.point.z,
    }
  })
  return { ...finishTrack(points, shifted, options), scale }
}

function makeLine(band: P2[], maxCurves: number, scale: number): P2[] {
  const c = centroid(band)
  const scaled = band.map((p) => ({ x: (p.x - c.x) * scale, z: (p.z - c.z) * scale }))
  let line = smoothCurve(simplifyLoop(scaled, Math.max(4, maxCurves)))
  for (let pass = 0; pass < 3; pass++) line = sanitize(line)
  relaxTightTurns(line, TUNE.minRadius, 400)
  laplacian(line, 2)
  return resampleLoop(line, Math.max(80, Math.round(loopLength(line) / SPACING)))
}

function smoothCurve(control: P2[]): P2[] {
  const curve = new CatmullRomCurve3(
    control.map((p) => new Vector3(p.x, 0, p.z)),
    true,
    'centripetal',
  )
  const samples = Math.max(80, Math.round(curve.getLength() / SPACING))
  return curve
    .getSpacedPoints(samples)
    .slice(0, -1)
    .map((p) => ({ x: p.x, z: p.z }))
}

/** Remove laços minúsculos, afasta fitas paralelas e arredonda curvas fechadas. */
function sanitize(line: P2[]): P2[] {
  let pts = removeSmallLoops(line, MIN_LOOP_ARC, SPACING)
  pts = resampleLoop(pts, Math.max(80, Math.round(loopLength(pts) / SPACING)))
  separateStrands(pts, MIN_SEP, TUNE.sepArcGap / SPACING)
  laplacian(pts, TUNE.smooth)
  relaxTightTurns(pts, TUNE.minRadius)
  return resampleLoop(pts, Math.max(80, Math.round(loopLength(pts) / SPACING)))
}

function laplacian(pts: P2[], iterations: number): void {
  const n = pts.length
  for (let it = 0; it < iterations; it++) {
    const copy = pts.map((p) => ({ ...p }))
    for (let i = 0; i < n; i++) {
      const a = copy[(i - 1 + n) % n]
      const b = copy[(i + 1) % n]
      pts[i].x += ((a.x + b.x) / 2 - pts[i].x) * 0.3
      pts[i].z += ((a.z + b.z) / 2 - pts[i].z) * 0.3
    }
  }
}

/** Perfil da rampa: platô no topo e descida gaussiana. */
function rampProfile(arc: number): number {
  if (arc <= PLATEAU) return 1
  const d = arc - PLATEAU
  return Math.exp(-(d * d) / (2 * SIGMA * SIGMA))
}

/** Sobe a fita de cima e afunda a de baixo até a folga mínima, com rampas suaves (~8°). */
function elevate(n: number, crossings: { i: number; j: number }[]): number[] {
  const heights = new Array<number>(n).fill(0)
  const range = Math.min(Math.ceil((PLATEAU + 3 * SIGMA) / SPACING), Math.floor(n / 2) - 1)
  const uppers: number[] = []
  // Quem passa por cima: prefere a fita que já é ponte por perto (viaduto contínuo).
  const order = crossings.map((cr, k) => {
    const nearI = uppers.filter((u) => loopGap(u, cr.i, n) < range).length
    const nearJ = uppers.filter((u) => loopGap(u, cr.j, n) < range).length
    const up = nearI === nearJ ? (k % 2 === 0 ? cr.i : cr.j) : nearI > nearJ ? cr.i : cr.j
    uppers.push(up)
    return { up, low: up === cr.i ? cr.j : cr.i }
  })
  for (let it = 0; it < 8; it++) {
    for (const { up, low } of order) {
      const deficit = CLEARANCE - (heights[up] - heights[low])
      if (deficit <= 1e-3) continue
      for (let k = -range; k <= range; k++) {
        const f = rampProfile(Math.abs(k) * SPACING)
        heights[(up + k + n) % n] += deficit * UP_SHARE * f
        heights[(low + k + n) % n] -= deficit * (1 - UP_SHARE) * f
      }
    }
  }
  return heights
}

/** Largada num trecho reto, plano e longe de cruzamentos. */
function pickStart(line: P2[], heights: number[], crossings: { i: number; j: number }[]): number {
  const n = line.length
  const w = Math.min(20, Math.floor(n / 6))
  let best = 0
  let bestScore = Infinity
  for (let i = 0; i < n; i++) {
    let score = 0
    for (let k = -w; k <= w; k++) {
      const idx = (i + k + n) % n
      const r = turnRadius(line[(idx - 1 + n) % n], line[idx], line[(idx + 1) % n])
      score += Number.isFinite(r) ? 100 / r : 0
      score += Math.abs(heights[idx]) * 5
    }
    if (crossings.some((c) => loopGap(i, c.i, n) < w * 1.5 || loopGap(i, c.j, n) < w * 1.5)) score += 500
    if (score < bestScore) {
      bestScore = score
      best = i
    }
  }
  return best
}

function finishTrack(points: Vector3[], crossings: TrackCrossing[], options: BuildOptions): Omit<Track, 'scale'> {
  const n = points.length
  const up = new Vector3(0, 1, 0)
  const tangents = points.map((_, i) =>
    new Vector3().subVectors(points[(i + 1) % n], points[(i - 1 + n) % n]).normalize(),
  )
  const rights = tangents.map((t) => new Vector3().crossVectors(t, up).setY(0).normalize())
  const dist = [0]
  for (let i = 1; i < n; i++) dist.push(dist[i - 1] + points[i].distanceTo(points[i - 1]))
  const length = dist[n - 1] + points[n - 1].distanceTo(points[0])
  const radius = points.map((_, i) => {
    const p = points[(i - 2 + n) % n]
    const q = points[(i + 2) % n]
    return turnRadius({ x: p.x, z: p.z }, { x: points[i].x, z: points[i].z }, { x: q.x, z: q.z })
  })
  return {
    points,
    tangents,
    rights,
    dist,
    radius,
    surfaces: assignSurfaces(points, dist, options),
    crossings,
    length,
    halfWidth: HALF_WIDTH,
    surfaceMode: options.surfaceMode,
    seed: options.seed,
  }
}

/** Misto: blocos alternados de asfalto e terra; pontes são sempre asfalto. */
function assignSurfaces(points: Vector3[], dist: number[], options: BuildOptions): Surface[] {
  if (options.surfaceMode !== 'mixed') return points.map(() => options.surfaceMode as Surface)
  const rng = mulberry32(options.seed ^ 0x5eed)
  const total = dist[dist.length - 1]
  const breaks: number[] = []
  let at = 50 + rng() * 40
  while (at < total - 40) {
    breaks.push(at)
    at += 60 + rng() * 90
  }
  return points.map((p, i) => {
    if (p.y > 0.4) return 'asphalt'
    const chunk = breaks.filter((b) => b <= dist[i]).length
    return chunk % 2 === 1 ? 'dirt' : 'asphalt'
  })
}
