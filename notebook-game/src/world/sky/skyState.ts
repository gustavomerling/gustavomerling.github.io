import { Color, MathUtils, Vector3 } from 'three';

// Sol e céu a partir do relógio do jogo. Mundo: +x = leste, −z = norte (hemisfério sul: o sol passa pelo norte).

/** Centro do prédio: o sol mira aqui e a sombra cobre tudo em volta. */
export const SUN_TARGET = new Vector3(6, 5, 0);
export const SUN_DISTANCE = 45;

const DAWN = 6;
const DUSK = 18;

export interface SkyState {
  /** Direção do sol (para onde a luz vem), normalizada. */
  sun: Vector3;
  /** 0 = noite, 1 = dia pleno. */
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

/** Calcula em `out` o estado do céu para `minutes` desde 00h. */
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

/** Estado atual, atualizado uma vez por quadro pelo DayNight (lido por postes e prédios ao longe). */
export const skyNow = newSkyState();
