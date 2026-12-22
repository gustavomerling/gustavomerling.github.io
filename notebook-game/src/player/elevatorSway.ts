import { ELEVATOR_TIMING } from '../game/constants';

const START = ELEVATOR_TIMING.doors;
const END = START + ELEVATOR_TIMING.travel;
const BUMP = 0.35; // seconds of the soft dip when leaving and arriving

const bump = (t: number) => (t > 0 && t < BUMP * 2 ? Math.sin((t / (BUMP * 2)) * Math.PI) ** 2 : 0);

/**
 * Vertical camera offset (m), `t` seconds after the trip was requested. Still while the doors close,
 * a soft dip on departure and arrival, and an almost invisible slow float in between.
 */
export function elevatorSway(t: number): number {
  if (t < START || t > END) return 0;
  const edge = Math.min(1, (t - START) / 0.5, (END - t) / 0.5);
  const float = Math.sin(t * 5.2) * 0.0007 + Math.sin(t * 8.3) * 0.0004;
  return float * edge - 0.008 * bump(t - START) + 0.006 * bump(t - (END - BUMP * 2));
}
