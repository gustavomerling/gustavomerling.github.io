import { RubberBandSim } from '../src/simulation/rubberBand'
import { buildTrack, CLEARANCE } from '../src/track/buildTrack'
import { loopGap } from '../src/track/loopTools'

let failures = 0
for (const seed of [1, 7, 42, 99, 123, 555, 2024, 31337]) {
  for (const length of [35, 60, 90]) {
    const sim = new RubberBandSim({ seed, length, height: 9 + (seed % 6) })
    let steps = 0
    while (!sim.isSettled() && steps < 3600) { sim.step(); steps++ }
    const t0 = performance.now()
    const track = buildTrack(sim.getPoints(), { maxCurves: 100, surfaceMode: 'mixed', seed })
    const ms = performance.now() - t0
    const n = track.points.length
    // folga nos cruzamentos
    const clear = Math.min(...track.crossings.map((c) => track.points[c.upper].y - track.points[c.lower].y), 99)
    // sobreposição: pares não vizinhos perto em XZ e na mesma altura
    let overlap = 0
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      if (loopGap(i, j, n) * 2.5 < 40) continue
      const a = track.points[i], b = track.points[j]
      if (Math.abs(a.y - b.y) > 3) continue
      if (Math.hypot(a.x - b.x, a.z - b.z) < 2 * track.halfWidth + 1) overlap++
    }
    const minR = Math.min(...track.radius)
    const maxSlope = Math.max(...track.tangents.map((t) => Math.abs(t.y)))
    const minY = Math.min(...track.points.map((p) => p.y)); const maxY = Math.max(...track.points.map((p) => p.y))
    const bad = clear < CLEARANCE - 0.05 || overlap > 0 || minR < 9 || maxSlope > 0.18
    if (bad) failures++
    console.log(`${bad ? 'XX' : 'ok'} seed=${seed} len=${length} n=${n} L=${track.length.toFixed(0)}m cross=${track.crossings.length} clear=${clear.toFixed(1)} overlap=${overlap} minR=${minR.toFixed(1)} slope=${(Math.asin(maxSlope)*180/Math.PI).toFixed(1)}deg y=${minY.toFixed(1)}..${maxY.toFixed(1)} dirt=${track.surfaces.filter(s=>s==='dirt').length} ${ms.toFixed(0)}ms`)
  }
}
console.log(failures ? `${failures} pistas com problema` : 'todas ok')
