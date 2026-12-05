import { RubberBandSim } from '../src/simulation/rubberBand'
import { buildTrack } from '../src/track/buildTrack'
import { RaceSession } from '../src/race/session'

let bad = 0
for (const seed of [1, 7, 42, 99, 2024, 31337]) {
  const sim = new RubberBandSim({ seed, length: 60, height: 9 + (seed % 6) })
  let steps = 0
  while (!sim.isSettled() && steps < 3600) { sim.step(); steps++ }
  const track = buildTrack(sim.getPoints(), { maxCurves: 100, surfaceMode: 'mixed', seed })
  let impacts = 0
  const s = new RaceSession(track, { laps: 2, opponents: 3, difficulty: 'hard' }, { impact: () => impacts++ })
  s.player.ai = { skill: 0.95, lane: 0, phase: 0, stuckTime: 0 }
  const dt = 1 / 60
  let t = 0
  while (t < 400 && s.cars.some((c) => c.finishTime === null)) { s.update(dt); t += dt }
  const times = s.cars.map((c) => (c.finishTime ?? NaN).toFixed(1))
  const done = s.cars.every((c) => c.finishTime !== null)
  const lap = Math.min(...s.cars.flatMap((c) => c.lapTimes))
  const avgKmh = (track.length / lap) * 3.6
  if (!done) bad++
  console.log(`${done ? 'ok' : 'XX'} seed=${seed} L=${track.length.toFixed(0)} finish=[${times}] bestLap=${lap.toFixed(1)}s avg=${avgKmh.toFixed(0)}km/h impacts=${impacts} travel=[${s.cars.map(c=>c.travel.toFixed(0))}]`)
}
console.log(bad ? `${bad} corridas incompletas` : 'todas completas')
