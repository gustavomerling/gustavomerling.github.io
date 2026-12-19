import { Part } from './Part';
import type { FootProps } from './types';

const WOOD = '#5a4636';

/** Cama de solteiro larga, cabeceira no lado de menor z: estrado com pés, colchão, edredom dobrado e travesseiros. */
export function Bed({ w, d }: FootProps) {
  const lx = w / 2 - 0.06;
  const lz = d / 2 - 0.06;
  return (
    <>
      {[[-lx, -lz], [lx, -lz], [-lx, lz], [lx, lz]].map(([x, z], i) => (
        <Part key={i} at={[x, 0.07, z]} size={[0.07, 0.14, 0.07]} color={WOOD} />
      ))}
      <Part at={[0, 0.2, 0]} size={[w, 0.12, d]} color={WOOD} radius={0.02} roughness={0.6} />
      <Part at={[0, 0.37, 0.01]} size={[w - 0.08, 0.22, d - 0.1]} color="#e4e6e8" radius={0.06} roughness={1} />
      {/* edredom cobrindo dois terços, com a dobra virada */}
      <Part at={[0, 0.49, d * 0.13]} size={[w - 0.02, 0.07, d * 0.66]} color="#4f6176" radius={0.03} roughness={1} />
      <Part at={[0, 0.505, -d * 0.19]} size={[w - 0.04, 0.05, 0.22]} color="#5d7088" radius={0.024} roughness={1} />
      {[-0.27, 0.27].map((x) => (
        <Part key={x} at={[x * (w / 1.4), 0.53, -d / 2 + 0.25]} size={[w * 0.4, 0.12, 0.34]} color="#f1f2f3" radius={0.055} roughness={1} />
      ))}
      {/* cabeceira estofada */}
      <Part at={[0, 0.62, -d / 2 + 0.03]} size={[w + 0.04, 0.95, 0.06]} color={WOOD} radius={0.02} roughness={0.6} />
      <Part at={[0, 0.78, -d / 2 + 0.07]} size={[w - 0.1, 0.5, 0.04]} color="#8c8378" radius={0.018} roughness={1} />
    </>
  );
}
