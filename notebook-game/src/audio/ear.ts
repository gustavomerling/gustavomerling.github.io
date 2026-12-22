import { Vector3, type Camera } from 'three';
import type { Vec3 } from '../game/places';
import { areaAt, type Area } from '../world/visibility/areas';
import { sight } from '../world/visibility/sight';

/** Where the player listens from: the camera. */
export const ear = { pos: new Vector3(), right: new Vector3(1, 0, 0), area: 'apartment' as Area };

export function moveEar(camera: Camera) {
  ear.pos.setFromMatrixPosition(camera.matrixWorld);
  ear.right.setFromMatrixColumn(camera.matrixWorld, 0);
  ear.area = areaAt(ear.pos);
}

export interface Heard {
  gain: number;
  /** -1 left, 1 right. */
  pan: number;
  /** Everything above this (Hz) stays behind the door. */
  cutoff: number;
}

const OPEN = 20000;
const CLOSE = 2.2; // m: from here on, full volume
const to = new Vector3();

/** From which side a point sounds. Up close it is everywhere. */
export function panOf(x: number, y: number, z: number) {
  to.set(x, y, z).sub(ear.pos);
  const d = to.length();
  return d < 0.01 ? 0 : (to.dot(ear.right) / d) * Math.min(1, d / 1.5) * 0.75;
}

/** A sound at a point: weaker with distance, and muffled if its area is behind a closed door. */
export function hear([x, y, z]: Vec3, area: Area = areaAt({ x, y, z })): Heard {
  const d = Math.hypot(x - ear.pos.x, y - ear.pos.y, z - ear.pos.z);
  const near = CLOSE / Math.max(CLOSE, d);
  const pan = panOf(x, y, z);
  if (area === ear.area) return { gain: near ** 0.8, pan, cutoff: OPEN };
  if (sight[area] > 0) return { gain: near ** 0.8 * 0.75, pan, cutoff: 5000 };
  return { gain: near * 0.35, pan: pan * 0.6, cutoff: 480 };
}

// The street by where the player is: through the glass, or through the walls when the only way to a window is closed.
const GLASS: Partial<Record<Area, [gain: number, cutoff: number]>> = { apartment: [0.4, 1500], corridor: [0.28, 1000], reception: [0.55, 2100], outside: [1, OPEN] };

export function hearStreet(): { gain: number; cutoff: number } {
  const [gain, cutoff] = GLASS[ear.area] ?? (sight.outside > 0 ? [0.2, 800] : [0.08, 320]);
  return { gain, cutoff };
}
