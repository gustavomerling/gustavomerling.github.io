import { PLAYER } from '../../game/constants';
import { playerBridge } from '../../player/playerBridge';
import type { Vec2 } from '../plan/types';

/** The player body is clear of a leaf that goes from `a` to `b` (world x, z), on the floor at height `y`. */
export function bodyClear(a: Vec2, b: Vec2, y: number, margin = 0.03): boolean {
  const p = playerBridge.pos;
  if (Math.abs(p.y - y) > 1.5) return true;
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const t = Math.min(1, Math.max(0, ((p.x - a[0]) * dx + (p.z - a[1]) * dz) / (dx * dx + dz * dz)));
  return Math.hypot(p.x - a[0] - dx * t, p.z - a[1] - dz * t) > PLAYER.radius + margin;
}
