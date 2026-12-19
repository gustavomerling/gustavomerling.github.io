import { Part } from './Part';
import type { FootProps } from './types';

const PORCELAIN = '#eef0ee';

export function Sink({ w, d }: FootProps) {
  return (
    <>
      <Part at={[0, 0.4, 0]} size={[w, 0.8, d]} color="#7b7f80" />
      <Part at={[0, 0.83, 0]} size={[w, 0.06, d]} color={PORCELAIN} roughness={0.3} />
      <Part at={[0, 1.5, -d / 2 + 0.01]} size={[w * 0.9, 0.6, 0.02]} color="#b8c6cc" metalness={0.9} roughness={0.1} />
    </>
  );
}

export function Toilet({ w, d }: FootProps) {
  return (
    <>
      <Part at={[0, 0.2, d * 0.1]} size={[w * 0.7, 0.4, d * 0.8]} color={PORCELAIN} roughness={0.3} />
      <Part at={[0, 0.55, -d / 2 + 0.08]} size={[w * 0.8, 0.4, 0.16]} color={PORCELAIN} roughness={0.3} />
    </>
  );
}

export function Shower({ w, d }: FootProps) {
  return (
    <>
      <Part at={[0, 0.03, 0]} size={[w, 0.06, d]} color="#d6dad9" />
      <Part at={[-w / 2, 1.0, 0]} size={[0.02, 1.9, d]} color="#c9dde0" roughness={0.1} />
      <Part at={[w / 2 - 0.1, 2.0, -d / 2 + 0.1]} size={[0.15, 0.03, 0.15]} color="#aaa" metalness={0.8} />
    </>
  );
}
