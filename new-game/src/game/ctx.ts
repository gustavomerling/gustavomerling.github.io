// Contexto compartilhado por todos os módulos: cena, mapa, conversão célula → mundo, relógio e avisos.
import * as THREE from 'three';
import { DAY_LEN, NIGHT_START, type Tone } from './config';
import { WORLD_SIZE, type Column, type World } from './world';

export interface Ctx {
  scene: THREE.Scene;
  world: World;
  cols: Column[];
  n: number;
  N: number;
  half: number;
  cellX(c: number): number;
  cellZ(c: number): number;
  /** Tempo de simulação em segundos (começa de manhã). */
  time: { sim: number };
  /** Fração do dia (0 = 6h). */
  tod(): number;
  isNight(): boolean;
  /** 1 de dia, 0 de noite, com transição no amanhecer e no anoitecer. */
  dayFactor(): number;
  event(text: string, tone: Tone): void;
}

export function createCtx(scene: THREE.Scene, world: World, event: Ctx['event']): Ctx {
  const n = WORLD_SIZE;
  const half = n / 2;
  const time = { sim: 0.05 * DAY_LEN };
  const tod = () => (time.sim / DAY_LEN) % 1;
  return {
    scene,
    world,
    cols: world.columns,
    n,
    N: n * n,
    half,
    cellX: (c) => (c % n) - half + 0.5,
    cellZ: (c) => Math.floor(c / n) - half + 0.5,
    time,
    tod,
    isNight: () => tod() >= NIGHT_START,
    dayFactor() {
      const t = tod();
      if (t < 0.04) return t / 0.04;
      if (t < NIGHT_START - 0.05) return 1;
      if (t < NIGHT_START + 0.01) return 1 - (t - (NIGHT_START - 0.05)) / 0.06;
      return 0;
    },
    event,
  };
}
