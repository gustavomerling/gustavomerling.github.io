/** Car body models (side and front proportions) and paint colors. */

import { pick, type Rng } from './rng';

export type CarModelName = 'sedan' | 'hatch' | 'suv' | 'wagon' | 'pickup' | 'van' | 'kei';

export interface CarModel {
  name: CarModelName;
  /** Half body length (side view). */
  half: number;
  /** Waist to body bottom. */
  bodyH: number;
  /** Cabin x offsets from the car center: base back, base front, roof back, roof front. */
  cabin: [number, number, number, number];
  roofH: number;
  wheelR: number;
  wheelX: number;
  /** Extra ride height. */
  clearance: number;
  /** Half width in the front view. */
  frontHalf: number;
}

export const CAR_MODELS: Record<CarModelName, CarModel> = {
  sedan: { name: 'sedan', half: 48, bodyH: 20, cabin: [-35, 21, -22, 10], roofH: 15, wheelR: 8, wheelX: 29, clearance: 0, frontHalf: 36 },
  hatch: { name: 'hatch', half: 41, bodyH: 20, cabin: [-39, 17, -34, 6], roofH: 16, wheelR: 8, wheelX: 26, clearance: 0, frontHalf: 33 },
  suv: { name: 'suv', half: 49, bodyH: 22, cabin: [-47, 20, -44, 9], roofH: 17, wheelR: 10, wheelX: 31, clearance: 3, frontHalf: 39 },
  wagon: { name: 'wagon', half: 50, bodyH: 20, cabin: [-49, 20, -46, 8], roofH: 15, wheelR: 8, wheelX: 31, clearance: 0, frontHalf: 36 },
  pickup: { name: 'pickup', half: 52, bodyH: 21, cabin: [-12, 18, -9, 8], roofH: 16, wheelR: 9, wheelX: 33, clearance: 2, frontHalf: 38 },
  van: { name: 'van', half: 49, bodyH: 21, cabin: [-49, 34, -49, 22], roofH: 23, wheelR: 9, wheelX: 33, clearance: 1, frontHalf: 38 },
  kei: { name: 'kei', half: 36, bodyH: 19, cabin: [-35, 14, -34, 4], roofH: 18, wheelR: 7, wheelX: 23, clearance: 0, frontHalf: 30 },
};

const KEYWORDS: [string, CarModelName][] = [
  ['wagon', 'wagon'],
  ['kei', 'kei'],
  ['van', 'van'],
  ['pickup', 'pickup'],
  ['truck', 'pickup'],
  ['suv', 'suv'],
  ['urban', 'hatch'],
  ['hatch', 'hatch'],
  ['sedan', 'sedan'],
  ['sedna', 'sedan'],
];

/** A car name inside the seed ("Oblivion Wagon") picks the model; otherwise random. */
export function modelForSeed(seed: string, rng: Rng): CarModel {
  const s = seed.toLowerCase();
  for (const [word, model] of KEYWORDS) if (s.includes(word)) return CAR_MODELS[model];
  return CAR_MODELS[pick(rng, ['sedan', 'sedan', 'hatch', 'suv', 'wagon', 'pickup', 'van', 'kei'] as const)];
}

export const BODY_COLORS = [
  '#c0392b',
  '#2f6fb5',
  '#d9a520',
  '#e8e6e0',
  '#9aa0a8',
  '#2a2a2e',
  '#3f8a5b',
  '#e07a3a',
  '#7a5aa6',
  '#1f3a5a',
  '#6b2a2a',
  '#c9c2a8',
];

export const TAXI_YELLOW = '#f2c230';

const NAMED_PAINT: [string, string][] = [
  ['dark gray', '#4a4e56'],
  ['silver', '#b8bcc4'],
  ['gray', '#9aa0a8'],
  ['black', '#222226'],
  ['white', '#ecebe6'],
  ['red', '#c0392b'],
  ['blue', '#2f6fb5'],
  ['green', '#3f8a5b'],
  ['yellow', '#d9a520'],
  ['orange', '#e07a3a'],
  ['purple', '#7a5aa6'],
  ['brown', '#6b4a32'],
  ['beige', '#c9c2a8'],
];

/** Paint for a color name ("Dark gray"), or null when unknown. */
export function paintForName(name: string | undefined): string | null {
  if (!name) return null;
  const n = name.toLowerCase();
  for (const [word, hex] of NAMED_PAINT) if (n.includes(word)) return hex;
  return null;
}
