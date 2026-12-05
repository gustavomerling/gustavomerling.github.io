import type { Track } from '../track/types'

export interface TrackLocation {
  seg: number
  /** 0..1 dentro do segmento seg -> seg+1. */
  t: number
  /** Deslocamento lateral (positivo = direita do sentido de corrida). */
  lateral: number
  /** Altura da pista nesse ponto. */
  y: number
  /** Distância ao longo da volta (0..length). */
  along: number
}

const wrap = (i: number, n: number) => ((i % n) + n) % n

/**
 * Localiza um ponto na pista procurando só perto do segmento anterior.
 * A busca local é o que faz pontes funcionarem: o carro nunca "pula" para a
 * fita de baixo/cima, mesmo com as duas no mesmo XZ.
 */
export function locate(track: Track, x: number, z: number, hint: number, out: TrackLocation): TrackLocation {
  const n = track.points.length
  let best = Infinity
  for (let k = -4; k <= 6; k++) {
    const i = wrap(hint + k, n)
    const a = track.points[i]
    const b = track.points[wrap(i + 1, n)]
    const abx = b.x - a.x
    const abz = b.z - a.z
    const len = abx * abx + abz * abz
    let t = len > 0 ? ((x - a.x) * abx + (z - a.z) * abz) / len : 0
    t = Math.max(0, Math.min(1, t))
    const px = a.x + abx * t
    const pz = a.z + abz * t
    const d = (x - px) ** 2 + (z - pz) ** 2
    if (d < best) {
      best = d
      out.seg = i
      out.t = t
    }
  }
  const i = out.seg
  const j = wrap(i + 1, n)
  const a = track.points[i]
  const b = track.points[j]
  const r = track.rights[i]
  out.y = a.y + (b.y - a.y) * out.t
  out.lateral = (x - (a.x + (b.x - a.x) * out.t)) * r.x + (z - (a.z + (b.z - a.z) * out.t)) * r.z
  const segLen = j === 0 ? track.length - track.dist[i] : track.dist[j] - track.dist[i]
  out.along = track.dist[i] + segLen * out.t
  return out
}

/** Índice da amostra a `distance` metros do início (aceita negativo). */
export function indexAtDistance(track: Track, distance: number): number {
  const L = track.length
  const d = ((distance % L) + L) % L
  const { dist } = track
  let lo = 0
  let hi = dist.length - 1
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1
    if (dist[mid] <= d) lo = mid
    else hi = mid - 1
  }
  return lo
}

/** Índice `meters` à frente de `seg`. */
export function indexAhead(track: Track, seg: number, meters: number): number {
  return indexAtDistance(track, track.dist[seg] + meters)
}

export function newLocation(): TrackLocation {
  return { seg: 0, t: 0, lateral: 0, y: 0, along: 0 }
}
