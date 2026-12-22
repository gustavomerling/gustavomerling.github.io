// The compass tape: headings are clockwise degrees from north (−z).
import type { Vec3 } from '../../game/places';

export const TAPE = { w: 420, h: 46, span: 150 } as const;
const PX_PER_DEG = TAPE.w / TAPE.span;
const TICK_STEP = 15;
const NAMES: Record<number, string> = { 0: 'N', 90: 'E', 180: 'S', 270: 'W' };

const wrap = (deg: number) => ((deg % 360) + 360) % 360;
/** Shortest turn from `a` to `b`, −180 to 180. */
const turn = (a: number, b: number) => wrap(b - a + 180) - 180;

/** `playerBridge.yaw` is counterclockwise radians. */
export const headingOf = (yaw: number) => wrap((-yaw * 180) / Math.PI);
export const bearingTo = (from: Vec3, to: Vec3) => wrap((Math.atan2(to[0] - from[0], from[2] - to[2]) * 180) / Math.PI);
export const flatDistance = (from: Vec3, to: Vec3) => Math.hypot(to[0] - from[0], to[2] - from[2]);

export interface Tick {
  x: number;
  name?: string;
}

export function ticksAt(heading: number): Tick[] {
  const ticks: Tick[] = [];
  for (let deg = 0; deg < 360; deg += TICK_STEP) {
    const off = turn(heading, deg);
    if (Math.abs(off) <= TAPE.span / 2) ticks.push({ x: TAPE.w / 2 + off * PX_PER_DEG, name: NAMES[deg] });
  }
  return ticks;
}

const EDGE = 14;
/** Marker on the tape. Outside of it, it waits at the edge to turn to (`side`). */
export function markerAt(heading: number, bearing: number): { x: number; side: -1 | 0 | 1 } {
  const off = turn(heading, bearing);
  const max = TAPE.w / 2 - EDGE;
  const px = off * PX_PER_DEG;
  if (Math.abs(px) <= max) return { x: TAPE.w / 2 + px, side: 0 };
  return { x: TAPE.w / 2 + Math.sign(px) * max, side: px < 0 ? -1 : 1 };
}
