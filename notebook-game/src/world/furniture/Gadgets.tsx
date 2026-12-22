import { Model } from '../models/Model';
import { Part } from './Part';
import type { FootProps } from './types';

const ON_TABLE = 0.75;

// Capsule coffee machine on the coffee table: front (spout and tray) to +z, reservoir behind.
export function CoffeeMachine({ w, d }: FootProps) {
  return <Model name="coffeeMachine" at={[0, ON_TABLE, 0]} scale={[w / 0.3, 1, d / 0.3]} />;
}

// Closed notebook on the desk.
export function Laptop({ w, d }: FootProps) {
  return <Part at={[0, ON_TABLE + 0.012, 0]} size={[w * 0.9, 0.024, d * 0.9]} color="#9ea3a8" metalness={0.5} roughness={0.35} radius={0.008} />;
}
