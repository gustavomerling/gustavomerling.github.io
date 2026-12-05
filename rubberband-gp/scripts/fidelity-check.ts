import { RubberBandSim } from '../src/simulation/rubberBand'
import { buildTrack, TUNE } from '../src/track/buildTrack'
import { centroid } from '../src/track/loopTools'

/** Desvio entre elástico e pista, em unidades do elástico (média, pior caso). */
export function fidelity(band: { x: number; z: number }[], track: ReturnType<typeof buildTrack>) {
  const c = centroid(band)
  let sum = 0, worst = 0
  for (const b of band) {
    const x = (b.x - c.x) * track.scale, z = (b.z - c.z) * track.scale
    let d = Infinity
    for (const p of track.points) d = Math.min(d, Math.hypot(p.x - x, p.z - z))
    d /= track.scale
    sum += d; worst = Math.max(worst, d)
  }
  return { mean: sum / band.length, worst }
}

const bands = [1, 7, 42, 99, 2024, 31337, 5, 8].map((seed) => {
  const sim = new RubberBandSim({ seed, length: 60, height: 9 + (seed % 6) })
  let steps = 0
  while (!sim.isSettled() && steps < 3600) { sim.step(); steps++ }
  return { seed, pts: sim.getPoints() }
})
const variants: Record<string, Partial<typeof TUNE>> = JSON.parse(process.argv[2] ?? '{"atual":{}}')
const base = { ...TUNE }
for (const [name, v] of Object.entries(variants)) {
  Object.assign(TUNE, base, v)
  let mean = 0, worst = 0, len = 0
  for (const b of bands) {
    const t = buildTrack(b.pts, { maxCurves: Number(process.argv[3] ?? 40), surfaceMode: 'asphalt', seed: b.seed })
    const f = fidelity(b.pts, t)
    mean += f.mean / bands.length; worst = Math.max(worst, f.worst); len += t.length / bands.length
  }
  console.log(`${name.padEnd(14)} desvio médio=${mean.toFixed(2)} pior=${worst.toFixed(2)} (unid. elástico) extensão média=${len.toFixed(0)}m`)
}
