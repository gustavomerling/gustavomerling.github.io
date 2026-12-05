import { mulberry32 } from '../simulation/rubberBand'
import { CURB_WIDTH } from './buildTrack'
import type { Terrain } from './terrain'
import type { Track } from './types'

export interface Prop {
  x: number
  y: number
  z: number
  scale: number
  rot: number
}

export interface Scenery {
  trees: Prop[]
  rocks: Prop[]
  bushes: Prop[]
  /** Arquibancada ao lado da largada (ou null se não couber). */
  stand: Prop | null
}

/** Espalha árvores, pedras e arbustos longe do traçado. */
export function buildScenery(track: Track, terrain: Terrain): Scenery {
  const rng = mulberry32(track.seed ^ 0x51ce)
  const clear = track.halfWidth + CURB_WIDTH + 7
  const area = (terrain.maxX - terrain.minX) * (terrain.maxZ - terrain.minZ)
  const out: Scenery = { trees: [], rocks: [], bushes: [], stand: null }
  const attempts = Math.min(2600, Math.round(area / 220))
  for (let i = 0; i < attempts; i++) {
    const x = terrain.minX + rng() * (terrain.maxX - terrain.minX)
    const z = terrain.minZ + rng() * (terrain.maxZ - terrain.minZ)
    const d = terrain.distanceToTrack(x, z)
    if (d < clear) continue
    // Mais denso longe da pista (bosques), ralo perto dela.
    if (rng() > Math.min(1, (d - clear) / 40 + 0.25)) continue
    const prop = { x, y: terrain.heightAt(x, z), z, scale: 0.7 + rng() * 0.8, rot: rng() * Math.PI * 2 }
    const kind = rng()
    if (kind < 0.62) out.trees.push(prop)
    else if (kind < 0.8) out.rocks.push(prop)
    else out.bushes.push(prop)
  }
  out.stand = placeStand(track, terrain)
  return out
}

function placeStand(track: Track, terrain: Terrain): Prop | null {
  const offset = track.halfWidth + CURB_WIDTH + 13
  for (const side of [-1, 1]) {
    const p = track.points[0]
    const r = track.rights[0]
    const x = p.x + r.x * offset * side
    const z = p.z + r.z * offset * side
    if (terrain.distanceToTrack(x, z) < offset - 2) continue
    const t = track.tangents[0]
    // A arquibancada olha para a pista.
    return { x, y: terrain.heightAt(x, z), z, scale: side, rot: Math.atan2(t.z, t.x) }
  }
  return null
}
