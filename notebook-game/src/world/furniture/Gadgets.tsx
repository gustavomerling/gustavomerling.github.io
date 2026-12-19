import { Part } from './Part';
import type { FootProps } from './types';

const ON_TABLE = 0.75;

/** Cafeteira de cápsula sobre a mesa do café. */
export function CoffeeMachine({ w, d }: FootProps) {
  return (
    <>
      <Part at={[0, ON_TABLE + 0.14, 0]} size={[w * 0.8, 0.28, d * 0.9]} color="#1d1d1f" roughness={0.4} />
      <Part at={[0, ON_TABLE + 0.29, 0]} size={[w * 0.5, 0.02, d * 0.5]} color="#a8302c" emissive="#a8302c" />
    </>
  );
}

/** Notebook fechado sobre a escrivaninha. */
export function Laptop({ w, d }: FootProps) {
  return <Part at={[0, ON_TABLE + 0.012, 0]} size={[w * 0.9, 0.024, d * 0.9]} color="#9ea3a8" metalness={0.5} roughness={0.35} />;
}
