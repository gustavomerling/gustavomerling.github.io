/**
 * Person identity: one name always gives the same look (skin, hair, face, beard,
 * glasses, clothes). Avatars, busts and full figures all draw from it, so the same
 * character is recognizable across apps and photos.
 */

import { BACKS, EYES, FRAMES, HAIRS, HAIRS_DYED, HAIRS_OLD, PANTS, SHIRTS, SHOES, SKINS } from './palette';
import { chance, createRng, pick, weighted } from './rng';

export type HairStyle =
  | 'short'
  | 'buzz'
  | 'sidepart'
  | 'spiky'
  | 'long'
  | 'bob'
  | 'bun'
  | 'ponytail'
  | 'curly'
  | 'afro'
  | 'bald'
  | 'cap'
  | 'beanie';
export type FaceShape = 'oval' | 'round' | 'long' | 'square';
export type Age = 'young' | 'adult' | 'old';
export type Beard = 'none' | 'stubble' | 'mustache' | 'goatee' | 'full';
export type Expression = 'smile' | 'grin' | 'neutral' | 'serious' | 'smirk' | 'open' | 'sad';
export type TopStyle = 'tee' | 'collar' | 'hoodie' | 'jacket' | 'turtleneck' | 'vneck';
export type BottomStyle = 'pants' | 'skirt' | 'shorts';

export interface Glasses {
  frame: string;
  shape: 'round' | 'square' | 'thin';
  sun: boolean;
}

export interface Person {
  name: string;
  skin: string;
  hair: string;
  brow: string;
  eye: string;
  hairStyle: HairStyle;
  face: FaceShape;
  age: Age;
  beard: Beard;
  glasses: Glasses | null;
  expression: Expression;
  top: TopStyle;
  topColor: string;
  topAccent: string;
  bottom: BottomStyle;
  bottomColor: string;
  shoes: string;
  hatColor: string;
  freckles: boolean;
  mole: boolean;
  blush: boolean;
  earrings: string | null;
  backdrop: string;
}

const cache = new Map<string, Person>();

/** Same name → same person (cached). */
export function personFromName(name: string): Person {
  const key = name.trim().toLowerCase();
  const hit = cache.get(key);
  if (hit) return hit;
  const p = buildPerson(name, key);
  cache.set(key, p);
  return p;
}

function buildPerson(name: string, key: string): Person {
  const rng = createRng(`person:${key}`);
  const age = weighted<Age>(rng, [
    ['young', 3],
    ['adult', 5],
    ['old', 2],
  ]);
  const skin = pick(rng, SKINS);

  let hair = pick(rng, HAIRS);
  if (age === 'old' && chance(rng, 0.75)) hair = pick(rng, HAIRS_OLD);
  else if (age === 'adult' && chance(rng, 0.12)) hair = pick(rng, HAIRS_OLD.slice(0, 2));
  else if (age === 'young' && chance(rng, 0.1)) hair = pick(rng, HAIRS_DYED);

  const hairStyle = weighted<HairStyle>(rng, [
    ['short', 4],
    ['buzz', 2],
    ['sidepart', 3],
    ['spiky', age === 'old' ? 0 : 1.5],
    ['long', 4],
    ['bob', 2.5],
    ['bun', 2],
    ['ponytail', 2],
    ['curly', 2.5],
    ['afro', 1.5],
    ['bald', age === 'old' ? 3 : age === 'adult' ? 1.2 : 0.2],
    ['cap', 1.2],
    ['beanie', 1],
  ]);

  const beard = weighted<Beard>(rng, [
    ['none', 6],
    ['stubble', age === 'young' ? 0.8 : 1.5],
    ['mustache', age === 'old' ? 1.5 : 0.6],
    ['goatee', 0.8],
    ['full', age === 'young' ? 0.5 : 1.4],
  ]);

  const glassesChance = age === 'old' ? 0.55 : age === 'adult' ? 0.28 : 0.15;
  const glasses: Glasses | null = chance(rng, glassesChance)
    ? {
        frame: pick(rng, FRAMES),
        shape: pick(rng, ['round', 'square', 'thin'] as const),
        sun: chance(rng, 0.08),
      }
    : null;

  const topColor = pick(rng, SHIRTS);
  let topAccent = pick(rng, SHIRTS);
  if (topAccent === topColor) topAccent = '#e8e4da';

  // Brows follow the hair, but light or grey hair keeps slightly darker brows.
  const brow = age === 'old' && HAIRS_OLD.includes(hair) ? '#7a746c' : hair;

  return {
    name,
    skin,
    hair,
    brow,
    eye: pick(rng, EYES),
    hairStyle,
    face: pick(rng, ['oval', 'oval', 'round', 'long', 'square'] as const),
    age,
    beard,
    glasses,
    expression: weighted<Expression>(rng, [
      ['smile', 4],
      ['grin', 1.5],
      ['neutral', 3],
      ['serious', 1.5],
      ['smirk', 1.5],
      ['open', 0.6],
      ['sad', 0.5],
    ]),
    top: weighted<TopStyle>(rng, [
      ['tee', 4],
      ['collar', 2.5],
      ['hoodie', 2],
      ['jacket', 2],
      ['turtleneck', 1],
      ['vneck', 1.5],
    ]),
    topColor,
    topAccent,
    bottom: weighted<BottomStyle>(rng, [
      ['pants', 6],
      ['skirt', 2],
      ['shorts', 1],
    ]),
    bottomColor: pick(rng, PANTS),
    shoes: pick(rng, SHOES),
    hatColor: pick(rng, SHIRTS),
    freckles: chance(rng, skin === SKINS[0] || skin === SKINS[1] ? 0.3 : 0.06),
    mole: chance(rng, 0.12),
    blush: chance(rng, 0.25),
    earrings: chance(rng, 0.25) ? pick(rng, ['#e8c95a', '#d8dce0']) : null,
    backdrop: pick(rng, BACKS),
  };
}

/** Names for the people in a photo when the caller gives none. */
export function extrasForSeed(seed: string, count: number): string[] {
  return Array.from({ length: count }, (_, i) => `${seed}~${i}`);
}
