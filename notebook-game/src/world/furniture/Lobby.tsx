import { Part } from './Part';
import type { FootProps } from './types';

/** Balcão da portaria. */
export function Counter({ w, d }: FootProps) {
  return (
    <>
      <Part at={[0, 0.55, 0]} size={[w, 1.1, d]} color="#5a4b3e" />
      <Part at={[0, 1.12, 0]} size={[w + 0.04, 0.04, d + 0.04]} color="#2e2e2e" roughness={0.4} />
    </>
  );
}

/** Escaninhos das encomendas: armário de portinhas metálicas. */
export function Lockers({ w, d }: FootProps) {
  const long = Math.max(w, d);
  const alongX = w >= d;
  const cols = Math.round(long / 0.5);
  const rows = 4;
  return (
    <>
      <Part at={[0, 0.95, 0]} size={[w, 1.9, d]} color="#8d9496" metalness={0.4} roughness={0.5} />
      {Array.from({ length: cols * rows }, (_, i) => {
        const c = i % cols;
        const r = Math.floor(i / cols);
        const s = -long / 2 + (c + 0.5) * (long / cols);
        const y = 0.3 + r * 0.42;
        const faceOff = (alongX ? d : w) / 2 + 0.005;
        return (
          <Part
            key={i}
            at={alongX ? [s, y + 0.2, faceOff] : [faceOff, y + 0.2, s]}
            size={alongX ? [long / cols - 0.04, 0.38, 0.01] : [0.01, 0.38, long / cols - 0.04]}
            color="#a3aaac"
            metalness={0.5}
            roughness={0.4}
          />
        );
      })}
    </>
  );
}
