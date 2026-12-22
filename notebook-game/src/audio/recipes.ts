import type { Layer } from './bake';

/** Where a sound comes out: in the world, on the street (heard through the windows) or in the interface. */
export type Bus = 'world' | 'street' | 'ui';

export interface Recipe {
  /** Loudness of its strongest moment, 0 to 1. */
  loud: number;
  bus?: Bus;
  /** Different takes, for what repeats a lot. */
  takes?: number;
  layers: Layer[];
}

const tone = (freq: Layer['freq'], length: number, gain: number, more: Partial<Layer> = {}): Layer => ({ wave: 'sine', freq, length, gain, ...more });
const hiss = (freq: Layer['freq'], length: number, gain: number, more: Partial<Layer> = {}): Layer => ({ freq, length, gain, ...more });
const thud = (freq: number, length: number, gain: number, more: Partial<Layer> = {}): Layer => ({ filter: 'lowpass', freq, length, gain, q: 0.7, ...more });
const rustle = (freq: number, length: number, gain: number, more: Partial<Layer> = {}): Layer => ({ filter: 'highpass', freq, length, gain, q: 0.7, attack: length / 4, ...more });
const at = (time: number, layers: Layer[]) => layers.map((l) => ({ ...l, at: (l.at ?? 0) + time }));

const RATTLE = [hiss(1700, 0.03, 0.6, { q: 4 }), tone([240, 180], 0.04, 0.4, { wave: 'triangle' })];
const CRUNCH = [hiss([1700, 1100], 0.09, 0.8, { q: 0.8 }), rustle(3000, 0.05, 0.2)];
const CHIRP = tone(4300, 0.028, 1, { attack: 0.008 });
const WAIL = [tone([620, 1240], 1.5, 0.5, { wave: 'triangle', attack: 0.2, hold: 1.2 }), tone([1240, 620], 1.5, 0.5, { wave: 'triangle', at: 1.45, attack: 0.05, hold: 1.2 })];

/** Every sound of the game, by the pieces that make it. The arcade games have their own (arcade/sfx.ts). */
export const RECIPES = {
  // steps, by floor: heel, then toe
  stepWood: { loud: 0.09, takes: 5, layers: [tone([170, 85], 0.09, 1), hiss([900, 420], 0.05, 0.9), hiss(1400, 0.03, 0.3, { at: 0.075 })] },
  stepTile: { loud: 0.085, takes: 5, layers: [tone([230, 120], 0.05, 0.6), hiss([2600, 1500], 0.03, 0.8, { q: 1.2 }), hiss(3000, 0.022, 0.35, { at: 0.08 })] },
  stepStone: { loud: 0.085, takes: 5, layers: [tone([150, 70], 0.07, 0.8), thud(1500, 0.05, 0.6), hiss(1900, 0.035, 0.28, { at: 0.075 })] },
  stepCarpet: { loud: 0.065, takes: 5, layers: [tone([130, 70], 0.08, 0.8), thud(520, 0.09, 1, { attack: 0.008 }), hiss(2300, 0.05, 0.07, { at: 0.06, attack: 0.01 })] },
  stepMetal: { loud: 0.085, takes: 5, layers: [tone([190, 120], 0.12, 0.8), hiss(1800, 0.04, 0.5), tone(430, 0.16, 0.1, { wave: 'triangle' })] },

  doorOpen: { loud: 0.12, layers: [hiss(2200, 0.03, 0.6, { q: 3 }), ...at(0.06, [hiss(1300, 0.04, 0.8, { q: 3 }), tone([190, 120], 0.07, 0.5, { wave: 'triangle' })]), hiss([420, 620], 0.45, 0.16, { at: 0.14, q: 0.7, attack: 0.15 })] },
  doorClose: { loud: 0.17, layers: [tone([130, 60], 0.16, 1), thud(800, 0.1, 0.9), hiss(1900, 0.03, 0.5, { at: 0.035, q: 3 }), hiss(2600, 0.02, 0.3, { at: 0.065, q: 4 })] },
  locked: { loud: 0.13, layers: [...RATTLE, ...at(0.09, RATTLE), ...at(0.21, RATTLE)] },

  button: { loud: 0.07, layers: [hiss(3000, 0.012, 0.6, { q: 2 }), tone([900, 700], 0.02, 0.3), hiss(2400, 0.012, 0.3, { at: 0.09, q: 2 })] },
  elevatorDoors: { loud: 0.1, layers: [hiss(440, 0.95, 0.6, { attack: 0.15, hold: 0.6 }), hiss(1700, 0.9, 0.12, { q: 2, attack: 0.2, hold: 0.5 }), tone(110, 0.9, 0.12, { wave: 'triangle', attack: 0.1, hold: 0.7 }), ...at(0.87, [tone([140, 70], 0.12, 0.8), thud(900, 0.06, 0.6)])] },
  elevatorDing: { loud: 0.09, layers: [tone(1046, 1.5, 0.6), tone(2093, 0.8, 0.14), tone(2887, 0.4, 0.07)] },

  doorbell: { loud: 0.15, layers: [tone(659, 1.2, 0.7), tone(1318, 0.5, 0.12), ...at(0.55, [tone(523, 1.7, 0.7), tone(1046, 0.6, 0.12)])] },
  pick: { loud: 0.06, takes: 3, layers: [hiss(1200, 0.13, 0.6, { q: 0.7, attack: 0.03 }), hiss(2600, 0.09, 0.3, { at: 0.05, attack: 0.02 })] },
  place: { loud: 0.09, takes: 3, layers: [tone([190, 95], 0.08, 0.9), thud(1000, 0.05, 0.6)] },
  boxDown: { loud: 0.14, layers: [tone([125, 60], 0.14, 1), thud(700, 0.1, 0.9), hiss(1500, 0.09, 0.2, { at: 0.05 })] },
  boxOpen: { loud: 0.12, layers: [hiss([2400, 5200], 0.5, 0.8, { q: 0.8, attack: 0.04, hold: 0.3 }), thud(700, 0.13, 0.8, { at: 0.56 }), rustle(2500, 0.16, 0.3, { at: 0.62 })] },
  paper: { loud: 0.06, takes: 3, layers: [rustle(2500, 0.09, 0.4), rustle(3500, 0.13, 0.5, { at: 0.08 }), rustle(3000, 0.08, 0.25, { at: 0.23 })] },
  bag: { loud: 0.07, takes: 2, layers: [0, 0.05, 0.11, 0.18, 0.25].map((t, i) => rustle(2200 + i * 350, 0.06, 0.5 - i * 0.06, { at: t })) },
  coffee: { loud: 0.07, layers: [tone(100, 1.7, 0.2, { wave: 'triangle', attack: 0.1, hold: 1.4 }), hiss(3600, 1.6, 0.3, { q: 0.6, attack: 0.2, hold: 1.1 }), hiss([600, 1150], 1.3, 0.6, { at: 0.35, q: 3, attack: 0.1, hold: 0.9 })] },
  sip: { loud: 0.05, layers: [hiss([1700, 3100], 0.36, 0.5, { q: 1.5, attack: 0.12, hold: 0.1 }), ...at(0.52, [tone([270, 140], 0.09, 0.6), thud(600, 0.06, 0.4)])] },
  eat: { loud: 0.07, layers: [...CRUNCH, ...at(0.34, CRUNCH), ...at(0.63, CRUNCH)] },
  bed: { loud: 0.07, layers: [thud(900, 0.5, 0.6, { attack: 0.12 }), thud(550, 0.6, 0.8, { at: 0.38, attack: 0.1 })] },

  sit: { loud: 0.06, layers: [thud(600, 0.25, 0.7, { attack: 0.08 }), hiss(900, 0.12, 0.3, { at: 0.12, q: 0.8, attack: 0.03 }), tone([215, 175], 0.08, 0.08, { at: 0.3, wave: 'triangle', attack: 0.02 })] },
  stand: { loud: 0.06, layers: [tone([170, 210], 0.08, 0.08, { wave: 'triangle', attack: 0.02 }), thud(700, 0.22, 0.7, { at: 0.05, attack: 0.06 })] },
  notebookOn: { loud: 0.05, layers: [hiss(1600, 0.03, 0.5, { q: 2 }), ...at(0.45, [tone(392, 0.8, 0.4, { attack: 0.02 }), tone(523, 0.8, 0.4, { at: 0.12, attack: 0.02 }), tone(659, 1.1, 0.4, { at: 0.24, attack: 0.02 })])] },
  key: { loud: 0.05, takes: 6, layers: [hiss(3300, 0.014, 0.7, { q: 1.4 }), tone([250, 165], 0.025, 0.4), hiss(4100, 0.01, 0.3, { at: 0.06, q: 1.5 })] },
  click: { loud: 0.04, takes: 3, layers: [hiss(3700, 0.009, 0.8, { q: 2 }), hiss(4500, 0.008, 0.5, { at: 0.075, q: 2 })] },

  phoneOpen: { loud: 0.045, bus: 'ui', layers: [tone(520, 0.1, 0.4), tone(780, 0.18, 0.4, { at: 0.07 })] },
  phoneClose: { loud: 0.045, bus: 'ui', layers: [tone(780, 0.1, 0.4), tone(520, 0.18, 0.4, { at: 0.07 })] },
  tap: { loud: 0.035, bus: 'ui', takes: 3, layers: [tone([520, 380], 0.03, 0.6), hiss(1800, 0.014, 0.3)] },
  pay: { loud: 0.06, bus: 'ui', layers: [tone(988, 0.09, 0.4, { wave: 'triangle' }), tone(1319, 0.36, 0.5, { at: 0.075, wave: 'triangle' })] },
  mail: { loud: 0.06, bus: 'ui', layers: [tone(784, 0.14, 0.4), tone(1047, 0.34, 0.4, { at: 0.12 })] },
  clue: { loud: 0.06, bus: 'ui', layers: [tone(440, 0.26, 0.35), tone(554, 0.32, 0.35, { at: 0.12 }), tone(659, 0.6, 0.4, { at: 0.24 })] },
  pin: { loud: 0.07, bus: 'ui', layers: [hiss(1600, 0.02, 0.7, { q: 1.5 }), tone([310, 190], 0.05, 0.6)] },

  clock: { loud: 0.03, takes: 2, layers: [hiss(2800, 0.012, 0.7, { q: 5 }), tone(1900, 0.015, 0.15)] },
  cricket: { loud: 0.045, bus: 'street', takes: 4, layers: [0, 0.036, 0.072, 0.108].map((t) => ({ ...CHIRP, at: t })) },
  bird: { loud: 0.06, bus: 'street', takes: 6, layers: [tone([3200, 4200], 0.07, 0.8, { attack: 0.01 }), tone([4100, 3000], 0.08, 0.7, { at: 0.1, attack: 0.01 }), tone([3600, 4600], 0.06, 0.6, { at: 0.24, attack: 0.01 })] },
  horn: { loud: 0.07, bus: 'street', takes: 2, layers: [tone(372, 0.4, 0.4, { wave: 'sawtooth', attack: 0.02, hold: 0.3 }), tone(468, 0.4, 0.4, { wave: 'sawtooth', attack: 0.02, hold: 0.3 })] },
  siren: { loud: 0.035, bus: 'street', layers: [...WAIL, ...at(2.9, WAIL), ...at(5.8, WAIL)] },
} satisfies Record<string, Recipe>;

export type SoundName = keyof typeof RECIPES;
