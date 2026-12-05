import { Vector3 } from 'three'
import type { Track } from './types'

type Vec = [number, number, number]
export type TrackData = Omit<Track, 'points' | 'tangents' | 'rights'> & {
  points: Vec[]
  tangents: Vec[]
  rights: Vec[]
}

const flat = (v: Vector3[]): Vec[] => v.map((p) => [p.x, p.y, p.z])
const vecs = (v: Vec[]) => v.map(([x, y, z]) => new Vector3(x, y, z))

/** Pista sem Vector3 (pode cruzar postMessage). */
export function toData(track: Track): TrackData {
  return { ...track, points: flat(track.points), tangents: flat(track.tangents), rights: flat(track.rights) }
}

export function fromData(data: TrackData): Track {
  return { ...data, points: vecs(data.points), tangents: vecs(data.tangents), rights: vecs(data.rights) }
}
