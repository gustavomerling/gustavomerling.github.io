import type { BuildOptions } from './buildTrack'
import { fromData, type TrackData } from './serialize'
import type { Track } from './types'

let worker: Worker | null = null
let nextId = 0
const pending = new Map<number, (track: Track) => void>()

function getWorker(): Worker {
  if (worker) return worker
  worker = new Worker(new URL('./trackWorker.ts', import.meta.url), { type: 'module' })
  worker.onmessage = (event: MessageEvent<{ id: number; track: TrackData }>) => {
    const resolve = pending.get(event.data.id)
    pending.delete(event.data.id)
    resolve?.(fromData(event.data.track))
  }
  return worker
}

/** Gera a pista no worker. Pedidos antigos continuam válidos; quem chama descarta se quiser. */
export function requestTrack(band: { x: number; z: number }[], options: BuildOptions): Promise<Track> {
  const id = ++nextId
  return new Promise((resolve) => {
    pending.set(id, resolve)
    getWorker().postMessage({ id, band: band.map((p) => ({ x: p.x, z: p.z })), options })
  })
}
