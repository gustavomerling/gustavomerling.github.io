import type { DirectionalLight, SpotLight, Vector3Like } from 'three';
import type { ShadowLevel } from '../../game/graphics';
import type { Area } from '../visibility/areas';
import { sight } from '../visibility/sight';

// Shadow maps are what weighs the most in a frame: each one draws everything around its light again.
// So a map is only redrawn when something that casts a shadow moved near it, and a few per frame, in turns.

export interface ShadowLight {
  light: SpotLight | DirectionalLight;
  /** Where the lamp is; the sun ('outside') reaches everything. */
  area: Area;
  at: Vector3Like | null;
  /** Intensity while its area is open; closed, the lamp goes to 0. The sun sets its own. */
  power?: number;
  /** The map is out of date. */
  stale: boolean;
  /** Frames since it went stale. */
  waited: number;
}

/** How far from a lamp something still casts a shadow worth redrawing. */
const REACH = 8;

const lights = new Set<ShadowLight>();

export function addShadowLight(l: ShadowLight) {
  lights.add(l);
  return () => {
    lights.delete(l);
  };
}

const distance = (a: Vector3Like, b: Vector3Like) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);

/** Turns off the lamps nobody can see the light of. They stay in the scene: a new number of lights would rebuild every shader. */
export function powerLamps() {
  for (const { light, area, power } of lights) if (power !== undefined) light.intensity = sight[area] ? power : 0;
}

/** The sun moved: only its own shadow changes. */
export function sunMoved() {
  for (const l of lights) if (!l.at) l.stale = true;
}

/** Something that casts a shadow moved, appeared or left: at `where`, or anywhere. */
export function castersMoved(where?: Vector3Like) {
  for (const l of lights) if (!where || !l.at || distance(l.at, where) < REACH) l.stale = true;
}

// Maps redrawn per frame, and every how many frames. With two per frame, walking with the body on cost half of the FPS.
const PACE: Record<ShadowLevel, { maps: number; every: number }> = { off: { maps: 0, every: 1 }, low: { maps: 1, every: 2 }, high: { maps: 1, every: 1 } };
let frame = 0;

/** Chooses the maps of this frame: the nearest lights first, but none waits forever. `all` redraws every stale one now. */
export function redrawShadows(level: ShadowLevel, viewer: Vector3Like, all: boolean) {
  const { maps, every } = PACE[level];
  const due: { l: ShadowLight; rank: number }[] = [];
  for (const l of lights) {
    if (!l.stale || !sight[l.area] || l.light.intensity === 0) continue;
    l.waited++;
    due.push({ l, rank: l.waited / (1 + (l.at ? distance(l.at, viewer) : 2)) });
  }
  if (!all && ++frame % every) return;
  due.sort((a, b) => b.rank - a.rank);
  for (const { l } of all ? due : due.slice(0, maps)) {
    l.light.shadow!.needsUpdate = true;
    l.stale = false;
    l.waited = 0;
  }
}
