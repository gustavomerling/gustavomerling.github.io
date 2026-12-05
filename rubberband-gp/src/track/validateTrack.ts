import { CLEARANCE } from './buildTrack'
import { loopGap } from './loopTools'
import type { Track } from './types'

export interface TrackIssues {
  overlap: number
  minRadius: number
  minClearance: number
  maxSlope: number
}

/** Mede os problemas que tornariam a pista feia ou impossível de dirigir. */
export function inspectTrack(track: Track): TrackIssues {
  const { points } = track
  const n = points.length
  const minGap = 40 / (track.length / n)
  let overlap = 0
  for (let i = 0; i < n; i += 1) {
    for (let j = i + 1; j < n; j++) {
      if (loopGap(i, j, n) < minGap) continue
      const a = points[i]
      const b = points[j]
      if (Math.abs(a.y - b.y) > 3) continue
      if (Math.hypot(a.x - b.x, a.z - b.z) < 2 * track.halfWidth + 1) overlap++
    }
  }
  return {
    overlap,
    minRadius: Math.min(...track.radius),
    minClearance: Math.min(99, ...track.crossings.map((c) => points[c.upper].y - points[c.lower].y)),
    maxSlope: Math.max(...track.tangents.map((t) => Math.abs(t.y))),
  }
}

export function isTrackValid(issues: TrackIssues): boolean {
  return (
    issues.overlap === 0 &&
    issues.minRadius >= 9 &&
    issues.minClearance >= CLEARANCE - 0.1 &&
    issues.maxSlope <= 0.18 // ~10°
  )
}
