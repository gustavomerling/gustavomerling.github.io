import { useGame } from '../game/store';
import { nightNow } from '../world/models/slotMaterials';
import { playSound } from './playSound';
import type { SoundName } from './recipes';

// What sounds now and then on the street.
interface Chance {
  name: SoundName;
  /** Seconds between two. */
  every: [number, number];
  when: () => boolean;
  gain: [number, number];
  /** How many in a row, and the seconds between them. */
  burst?: [count: number, gap: number];
}

const hour = () => (useGame.getState().minutes / 60) % 24;
const night = () => nightNow() > 0.6;

const CHANCES: Chance[] = [
  // two crickets that do not agree
  { name: 'cricket', every: [0.55, 0.75], when: night, gain: [0.5, 0.8] },
  { name: 'cricket', every: [0.8, 1.9], when: night, gain: [0.2, 0.45] },
  { name: 'bird', every: [2.5, 9], when: () => hour() >= 5.5 && hour() < 11, gain: [0.3, 0.9], burst: [3, 0.42] },
  { name: 'bird', every: [9, 30], when: () => hour() >= 11 && hour() < 18, gain: [0.2, 0.6], burst: [2, 0.42] },
  { name: 'horn', every: [28, 90], when: () => !night(), gain: [0.25, 0.7] },
  { name: 'siren', every: [90, 240], when: () => true, gain: [0.4, 0.9] },
];

const rand = ([a, b]: [number, number]) => a + Math.random() * (b - a);

/** The returned function counts the time, some times per second. */
export function createChances() {
  const wait = CHANCES.map((c) => rand(c.every));
  const side = CHANCES.map(() => rand([-0.7, 0.7]));
  return (dt: number) => {
    CHANCES.forEach((c, i) => {
      if (!c.when()) return;
      wait[i] -= dt;
      if (wait[i] > 0) return;
      wait[i] = rand(c.every);
      const [count, gap] = c.burst ?? [1, 0];
      // crickets keep their place; the rest comes from anywhere
      const pan = c.name === 'cricket' ? side[i] : rand([-0.7, 0.7]);
      const gain = rand(c.gain);
      const times = 1 + Math.floor(Math.random() * count);
      for (let k = 0; k < times; k++) playSound(c.name, { pan, gain, rate: rand([0.96, 1.05]), delay: k * gap });
    });
  };
}
