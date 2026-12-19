import { Part } from './Part';
import type { FootProps } from './types';

interface Props extends FootProps {
  h: number;
  top: string;
  legs: string;
}

/** Tampo + 4 pernas. Base de mesa do café, escrivaninha e mesa do iFood. */
export function TableBase({ w, d, h, top, legs }: Props) {
  const lx = w / 2 - 0.05;
  const lz = d / 2 - 0.05;
  return (
    <>
      <Part at={[0, h - 0.02, 0]} size={[w, 0.04, d]} color={top} />
      {[[-lx, -lz], [lx, -lz], [-lx, lz], [lx, lz]].map(([x, z], i) => (
        <Part key={i} at={[x, (h - 0.04) / 2, z]} size={[0.05, h - 0.04, 0.05]} color={legs} />
      ))}
    </>
  );
}
