import { Part } from './Part';
import type { FootProps } from './types';

/** Cama de solteiro larga, cabeceira no lado de menor z. */
export function Bed({ w, d }: FootProps) {
  return (
    <>
      <Part at={[0, 0.15, 0]} size={[w, 0.3, d]} color="#4a3d33" />
      <Part at={[0, 0.39, 0]} size={[w - 0.06, 0.18, d - 0.06]} color="#d9dcdf" roughness={1} />
      <Part at={[0, 0.5, d * 0.15]} size={[w - 0.04, 0.06, d * 0.62]} color="#56677a" roughness={1} />
      <Part at={[0, 0.53, -d / 2 + 0.25]} size={[w * 0.7, 0.1, 0.32]} color="#eef0f2" roughness={1} />
      <Part at={[0, 0.5, -d / 2 + 0.02]} size={[w, 1.0, 0.04]} color="#4a3d33" />
    </>
  );
}
