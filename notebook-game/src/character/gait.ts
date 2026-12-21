import type { ClipId } from './types';

/** Base clip and cadence for a ground speed (m/s): idle, walk or run. */
export function pickGait(speed: number, walk: number, run: number): { clip: ClipId; timeScale: number } {
  if (speed < 0.15) return { clip: 'idle', timeScale: 1 };
  if (speed < (walk + run) / 2) return { clip: 'walk', timeScale: Math.max(0.4, speed / walk) };
  return { clip: 'run', timeScale: speed / run };
}
