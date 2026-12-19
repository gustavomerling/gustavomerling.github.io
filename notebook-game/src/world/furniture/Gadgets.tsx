import { Part } from './Part';
import { Cyl } from './Cyl';
import { GlassMaterial } from '../parts/GlassMaterial';
import type { FootProps } from './types';

const ON_TABLE = 0.75;

/** Cafeteira de cápsula sobre a mesa do café: frente (bico e bandeja) para +z, reservatório atrás. */
export function CoffeeMachine({ w, d }: FootProps) {
  const y = ON_TABLE;
  const bw = w * 0.55;
  return (
    <>
      {/* corpo e cabeça */}
      <Part at={[0, y + 0.15, -d * 0.12]} size={[bw, 0.3, d * 0.55]} color="#1d1d1f" roughness={0.35} radius={0.03} />
      <Part at={[0, y + 0.27, d * 0.12]} size={[bw, 0.07, d * 0.36]} color="#262628" roughness={0.3} radius={0.025} />
      <Part at={[0, y + 0.312, d * 0.05]} size={[bw * 0.6, 0.012, 0.05]} color="#9aa0a4" metalness={0.8} roughness={0.25} radius={0.005} />
      <Cyl at={[0, y + 0.225, d * 0.18]} r={[0.014, 0.01, 0.03]} color="#888" metalness={0.8} roughness={0.3} />
      {/* bandeja de gotejamento */}
      <Part at={[0, y + 0.012, d * 0.17]} size={[bw, 0.024, d * 0.3]} color="#3a3b3d" roughness={0.4} radius={0.008} />
      <Part at={[0, y + 0.026, d * 0.17]} size={[bw * 0.85, 0.004, d * 0.24]} color="#8e9396" metalness={0.8} roughness={0.3} />
      {/* luz vermelha de pronta */}
      <Part at={[bw / 2 - 0.02, y + 0.312, d * 0.18]} size={[0.012, 0.006, 0.012]} color="#a8302c" emissive="#ff3b30" emissiveIntensity={1.5} />
      {/* reservatório de água atrás */}
      <mesh position={[0, y + 0.15, -d * 0.43]}>
        <boxGeometry args={[bw * 0.9, 0.26, d * 0.12]} />
        <GlassMaterial tint="#9cc4d8" opacity={0.45} />
      </mesh>
    </>
  );
}

/** Notebook fechado sobre a escrivaninha. */
export function Laptop({ w, d }: FootProps) {
  return <Part at={[0, ON_TABLE + 0.012, 0]} size={[w * 0.9, 0.024, d * 0.9]} color="#9ea3a8" metalness={0.5} roughness={0.35} radius={0.008} />;
}
