import { MathUtils } from 'three';
import type { StreetModel } from '../models/registry';
import { LANES } from './layout';

// The cars that drive by. Pure simulation, read every frame by the drawing (Traffic) and by the sound (audio/trafficVoices).
export interface Car {
  model: StreetModel;
  paint: string;
  lane: 0 | 1;
  /** On the street now. The others wait for their turn. */
  on: boolean;
  z: number;
  speed: number; // m/s
  cruise: number;
}

/** Cars come and go this far away, where the towers close the street. */
const END = 108;
const SPEED: [number, number] = [8.5, 13]; // 30 to 47 km/h
const BRAKE = 5;
const ROOM = 8; // meters left to the car in front, plus one second of driving

const make = (model: StreetModel, paint: string, lane: 0 | 1): Car => ({ model, paint, lane, on: false, z: 0, speed: 0, cruise: 0 });

export const CARS: Car[] = [
  make('sedan', '#2f3a36', 0), make('hatch', '#c1953f', 0), make('van', '#5c7480', 0), make('sedan', '#8c8f90', 0),
  make('hatch', '#8a3b30', 1), make('sedan', '#26303d', 1), make('van', '#d9d6cc', 1), make('hatch', '#6f7a63', 1),
];

const rand = (a: number, b: number) => a + Math.random() * (b - a);

/** Seconds until the next car of a lane: rush hour, day and late night. */
function pause(minutes: number) {
  const h = (minutes / 60) % 24;
  if ((h >= 7 && h < 9) || (h >= 17 && h < 19.5)) return rand(3, 9);
  if (h >= 6 && h < 22) return rand(5, 14);
  return rand(12, 36);
}

const wait = [rand(0, 4), rand(0, 4)];

// Distance already driven in its lane.
const driven = (c: Car) => c.z * LANES[c.lane].dir + END;

export function stepTraffic(dt: number, minutes: number) {
  for (const lane of [0, 1] as const) {
    const line = CARS.filter((c) => c.on && c.lane === lane).sort((a, b) => driven(b) - driven(a));
    line.forEach((c, i) => {
      const front = line[i - 1];
      const gap = front ? driven(front) - driven(c) : Infinity;
      const target = gap < ROOM + c.speed ? Math.min(front.speed, c.cruise) * MathUtils.clamp((gap - 5) / ROOM, 0, 1) : c.cruise;
      c.speed += MathUtils.clamp(target - c.speed, -BRAKE * dt, 2 * dt);
      c.z += c.speed * LANES[lane].dir * dt;
      if (driven(c) > END * 2) c.on = false;
    });

    wait[lane] -= dt;
    const last = line[line.length - 1];
    if (wait[lane] > 0 || (last && driven(last) < 24)) continue;
    const free = CARS.filter((c) => !c.on && c.lane === lane);
    if (!free.length) continue;
    const next = free[Math.floor(Math.random() * free.length)];
    next.on = true;
    next.z = -END * LANES[lane].dir;
    next.cruise = next.speed = rand(...SPEED);
    wait[lane] = pause(minutes);
  }
}

// The street is already moving when the game opens.
for (let i = 0; i < 200; i++) stepTraffic(0.1, 9 * 60);
