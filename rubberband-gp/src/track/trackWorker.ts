/// <reference lib="webworker" />
import { buildTrack, type BuildOptions } from './buildTrack'
import { toData } from './serialize'

interface Request {
  id: number
  band: { x: number; z: number }[]
  options: BuildOptions
}

// Gera a pista fora da thread principal (pode levar ~1 s em elásticos longos).
self.onmessage = (event: MessageEvent<Request>) => {
  const { id, band, options } = event.data
  const track = buildTrack(band, options)
  self.postMessage({ id, track: toData(track) })
}
