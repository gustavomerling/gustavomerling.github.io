import { Part } from './Part';
import { TableBase } from './TableBase';
import type { FootProps } from './types';

/** Cadeira simples, encosto no lado de maior z (de frente para a mesa do café). */
export function Chair({ w, d }: FootProps) {
  return (
    <>
      <TableBase w={w} d={d} h={0.45} top="#6d5844" legs="#2c2c2c" />
      <Part at={[0, 0.7, d / 2 - 0.02]} size={[w, 0.45, 0.04]} color="#6d5844" />
    </>
  );
}

/** Cadeira de escritório, encosto no lado de menor x (de frente para a escrivaninha). */
export function DeskChair({ w, d }: FootProps) {
  return (
    <>
      <Part at={[0, 0.03, 0]} size={[w, 0.06, d]} color="#222" />
      <Part at={[0, 0.25, 0]} size={[0.05, 0.4, 0.05]} color="#555" metalness={0.6} />
      <Part at={[0, 0.48, 0]} size={[w, 0.07, d]} color="#2b2f36" />
      <Part at={[-w / 2 + 0.03, 0.8, 0]} size={[0.06, 0.55, d]} color="#2b2f36" />
    </>
  );
}

export function Bench({ w, d }: FootProps) {
  return <TableBase w={w} d={d} h={0.45} top="#5d4a3a" legs="#2c2c2c" />;
}
