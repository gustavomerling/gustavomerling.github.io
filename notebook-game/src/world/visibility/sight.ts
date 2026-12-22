import { Frustum, Matrix4, type Camera, type Object3D } from 'three';
import { PLAYER_LAYER } from '../../game/constants';
import { ajar } from './ajar';
import { AREAS, areaAt, DOORWAYS, WINDOWS, type Area } from './areas';

/**
 * What each area needs this frame:
 * 0 closed: nothing is drawn; 1 reachable: its light and its shadows get here, but the camera does not see it;
 * 2 seen: drawn.
 */
export type Sight = 0 | 1 | 2;

export const sight = Object.fromEntries(AREAS.map((a) => [a, 2])) as Record<Area, Sight>;

// Layers of the meshes in each state. Shadows and mirrors also look at PLAYER_LAYER; the camera does not.
const MASK: Record<Sight, number> = { 0: 0, 1: 1 << PLAYER_LAYER, 2: 1 };

const zones = new Map<Area, Set<Object3D[]>>();

const show = (objects: Object3D[], state: Sight) => {
  for (const o of objects) o.layers.mask = MASK[state];
};

/** These objects follow the sight of `area`. Returns the function that lets go of them. */
export function joinArea(area: Area, objects: Object3D[]) {
  const set = zones.get(area) ?? new Set<Object3D[]>();
  zones.set(area, set.add(objects));
  show(objects, sight[area]);
  return () => {
    set.delete(objects);
    show(objects, 2);
  };
}

const frustum = new Frustum();
const matrix = new Matrix4();
const next = { ...sight };

// Walks through the open doorways that `passes` and marks each area it reaches.
function spread(from: Area, state: Sight, passes: (box: (typeof DOORWAYS)[number]['box']) => boolean) {
  next[from] = state;
  for (const { id, between: [a, b], box } of DOORWAYS) {
    const to = a === from ? b : b === from ? a : null;
    if (to && next[to] < state && ajar.has(id) && passes(box)) spread(to, state, passes);
  }
}

/** Recalculates what is seen from the camera. Returns whether some area opened or closed (its light changed). */
export function updateSight(camera: Camera, everything = false): boolean {
  camera.updateMatrixWorld();
  frustum.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
  const inView = (box: (typeof DOORWAYS)[number]['box']) => frustum.intersectsBox(box);
  const here = areaAt(camera.position);

  for (const a of AREAS) next[a] = 0;
  if (everything || here === 'outside') for (const a of AREAS) next[a] = 2;
  else {
    spread(here, 1, () => true);
    if (WINDOWS.some((w) => next[w.area])) next.outside = 1;
    spread(here, 2, inView);
    if (WINDOWS.some((w) => next[w.area] === 2 && inView(w.box))) next.outside = 2;
  }

  let relit = false;
  for (const a of AREAS) {
    if (next[a] === sight[a]) continue;
    if (!next[a] !== !sight[a]) relit = true;
    sight[a] = next[a];
    zones.get(a)?.forEach((objects) => show(objects, next[a]));
  }
  return relit;
}
