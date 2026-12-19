import { Part } from './Part';
import type { FootProps } from './types';

/** Balcão da portaria: corpo de madeira com friso, tampo escuro saliente e rodapé recuado. */
export function Counter({ w, d }: FootProps) {
  const alongX = w >= d;
  return (
    <>
      <Part at={[0, 0.05, 0]} size={[w - 0.06, 0.1, d - 0.06]} color="#2a2420" />
      <Part at={[0, 0.6, 0]} size={[w, 1.0, d]} color="#5a4b3e" radius={0.015} roughness={0.6} />
      <Part at={[0, 0.82, 0]} size={alongX ? [w + 0.01, 0.03, d + 0.01] : [w + 0.01, 0.03, d + 0.01]} color="#c9b48d" metalness={0.3} roughness={0.4} />
      <Part at={[0, 1.12, 0]} size={[w + 0.06, 0.05, d + 0.06]} color="#262626" roughness={0.25} radius={0.015} />
      {/* monitor e sineta em cima */}
      <Part at={[alongX ? -w * 0.25 : 0, 1.3, alongX ? 0 : -d * 0.25]} size={alongX ? [0.42, 0.26, 0.03] : [0.03, 0.26, 0.42]} color="#1b1c1e" radius={0.008} roughness={0.4} />
      <Part at={[alongX ? -w * 0.25 : 0, 1.17, alongX ? 0 : -d * 0.25]} size={[0.06, 0.06, 0.06]} color="#2b2c2e" />
      <mesh position={[alongX ? w * 0.25 : 0, 1.17, alongX ? 0 : d * 0.25]} castShadow>
        <sphereGeometry args={[0.045, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#d8c27a" metalness={0.9} roughness={0.25} />
      </mesh>
    </>
  );
}

/** Escaninhos das encomendas: armário metálico de portinhas com puxador e plaquinha. */
export function Lockers({ w, d }: FootProps) {
  const long = Math.max(w, d);
  const alongX = w >= d;
  const cols = Math.round(long / 0.5);
  const rows = 4;
  const faceOff = (alongX ? d : w) / 2 + 0.006;
  const at = (s: number, y: number, out = 0): [number, number, number] =>
    alongX ? [s, y, faceOff + out] : [faceOff + out, y, s];
  return (
    <>
      <Part at={[0, 0.05, 0]} size={[w - 0.04, 0.1, d - 0.04]} color="#3b3f41" />
      <Part at={[0, 1.0, 0]} size={[w, 1.8, d]} color="#7f878a" metalness={0.4} roughness={0.5} radius={0.01} />
      {Array.from({ length: cols * rows }, (_, i) => {
        const c = i % cols;
        const r = Math.floor(i / cols);
        const s = -long / 2 + (c + 0.5) * (long / cols);
        const y = 0.33 + r * 0.42;
        const cw = long / cols - 0.04;
        return (
          <group key={i}>
            <Part
              at={at(s, y)}
              size={alongX ? [cw, 0.38, 0.012] : [0.012, 0.38, cw]}
              color="#a3aaac"
              metalness={0.5}
              roughness={0.4}
            />
            <Part at={at(s + cw * 0.32, y, 0.01)} size={alongX ? [0.02, 0.1, 0.015] : [0.015, 0.1, 0.02]} color="#2e3133" metalness={0.7} />
            <Part at={at(s - cw * 0.15, y + 0.13, 0.008)} size={alongX ? [0.08, 0.035, 0.004] : [0.004, 0.035, 0.08]} color="#e8e4d4" />
          </group>
        );
      })}
    </>
  );
}
