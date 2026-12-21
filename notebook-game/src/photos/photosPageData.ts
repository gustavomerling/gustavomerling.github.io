/** Data for the /photos preview page: sections and the cast that shows identity across images. */

import type { PhotoKind } from './render';
import { createRng } from './rng';

export interface Section {
  kind: PhotoKind;
  title: string;
  count: number;
}

export const SECTIONS: Section[] = [
  { kind: 'avatar', title: 'Avatars — 64 x 64', count: 16 },
  { kind: 'photo', title: 'Photos — 160 x 90', count: 12 },
  { kind: 'car', title: 'Cars — 160 x 90', count: 10 },
  { kind: 'food', title: 'Food — 160 x 90', count: 12 },
  { kind: 'place', title: 'Places — 160 x 90', count: 12 },
];

const NAMES = ['Ana', 'Lucas', 'Marina', 'Theo', 'Joana', 'Rui', 'Lina', 'Caio', 'Bia', 'Otto', 'Vera', 'Igor', 'Selma', 'Mauro', 'Nina', 'Davi'];

export interface CastShot {
  seed: string;
  people: string[];
  label: string;
}

export interface CastRow {
  name: string;
  shots: CastShot[];
}

/** Four people from the seed; each row shows their avatar and three photos they appear in. */
export function castForSeed(seed: string): CastRow[] {
  const rng = createRng(`cast:${seed}`);
  const pool = [...NAMES];
  const cast: string[] = [];
  while (cast.length < 4) cast.push(pool.splice(Math.floor(rng() * pool.length), 1)[0]);
  return cast.map((name, i) => {
    const a = cast[(i + 1) % 4];
    const b = cast[(i + 2) % 4];
    return {
      name,
      shots: [
        { seed: `${seed}:solo:${name}`, people: [name], label: name },
        { seed: `${seed}:pair:${name}`, people: [name, a], label: `${name} + ${a}` },
        { seed: `${seed}:group:${name}`, people: [name, a, b], label: `${name} + ${a} + ${b}` },
      ],
    };
  });
}
