import { Color, MathUtils, Vector3 } from 'three';

// Sun and sky from the game clock. World: +x = east, -z = north (southern hemisphere: the sun passes through the north).

// Center of the building: the sun aims here and the shadow covers everything around.
export const SUN_TARGET = new Vector3(6, 5, 0);
export const SUN_DISTANCE = 45;

const DAWN = 6;
const DUSK = 18;

export interface SkyState {
  // Direction of the sun (where the light comes from), normalized.
  sun: Vector3;
  /** 0 = night, 1 = full day. */
  day: number;
  sunColor: Color;
  sunIntensity: number;
  hemiSky: Color;
  hemiGround: Color;
  hemiIntensity: number;
}

const WARM = new Color('#ff9a5a');
const NOON = new Color('#fff3e2');
const DAY_SKY = new Color('#bcd2ec');
const DUSK_SKY = new Color('#d9a389');
const NIGHT_SKY = new Color('#1c2740');
const DAY_GROUND = new Color('#5a5346');
const NIGHT_GROUND = new Color('#0d0f14');

// Computes in `out` the sky state for `minutes` since 00:00.
export function skyAt(minutes: number, out: SkyState) {
  const h = (minutes / 60) % 24;
  const t = ((h - DAWN) / (DUSK - DAWN)) * Math.PI; // 0 nascente, π poente
  const up = Math.sin(t);
  out.sun.set(Math.cos(t), up * 0.85, -0.35 - Math.max(up, 0) * 0.45).normalize();
  const day = MathUtils.smoothstep(out.sun.y, -0.12, 0.2);
  const high = MathUtils.smoothstep(out.sun.y, 0.05, 0.5);
  out.day = day;
  out.sunColor.copy(WARM).lerp(NOON, high);
  out.sunIntensity = 3.2 * MathUtils.smoothstep(out.sun.y, -0.02, 0.18);
  out.hemiSky.copy(NIGHT_SKY).lerp(DUSK_SKY, day).lerp(DAY_SKY, high);
  out.hemiGround.copy(NIGHT_GROUND).lerp(DAY_GROUND, day);
  out.hemiIntensity = 0.12 + day * 0.45;
  return out;
}

export function newSkyState(): SkyState {
  return {
    sun: new Vector3(),
    day: 1,
    sunColor: new Color(),
    sunIntensity: 0,
    hemiSky: new Color(),
    hemiGround: new Color(),
    hemiIntensity: 0,
  };
}

// Current state, updated once per frame by DayNight (read by lamps and distant buildings).
export const skyNow = newSkyState();
