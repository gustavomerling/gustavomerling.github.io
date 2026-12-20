import { Part } from './Part';
import type { FootProps } from './types';

interface Props extends FootProps {
  h: number;
  top: string;
  legs: string;
  // Skirt under the top (tables).
  apron?: boolean;
}

// Rounded top + 4 thin legs. Base for coffee table, desk, iFood table, chairs and bench.
export function TableBase({ w, d, h, top, legs, apron = true }: Props) {
  const lx = w / 2 - 0.05;
  const lz = d / 2 - 0.05;
  return (
    <>
      <Part at={[0, h - 0.02, 0]} size={[w, 0.04, d]} color={top} radius={0.012} roughness={0.55} />
      {apron && <Part at={[0, h - 0.08, 0]} size={[w - 0.1, 0.08, d - 0.1]} color={top} roughness={0.6} />}
      {[[-lx, -lz], [lx, -lz], [-lx, lz], [lx, lz]].map(([x, z], i) => (
        <Part key={i} at={[x, (h - 0.04) / 2, z]} size={[0.04, h - 0.04, 0.04]} color={legs} radius={0.012} metalness={0.3} roughness={0.5} />
      ))}
    </>
  );
}
