import { Part } from './Part';
import { Cyl } from './Cyl';
import { TableBase } from './TableBase';
import type { FootProps } from './types';

const WOOD = '#6d5844';

/** Cadeira de madeira, encosto no lado de maior z (de frente para a mesa do café). */
export function Chair({ w, d }: FootProps) {
  const bz = d / 2 - 0.03;
  return (
    <>
      <TableBase w={w} d={d} h={0.45} top={WOOD} legs="#2c2c2c" apron={false} />
      <Part at={[0, 0.455, 0]} size={[w - 0.06, 0.03, d - 0.06]} color="#a4896b" radius={0.012} roughness={0.9} />
      {[-1, 1].map((s) => (
        <Part key={s} at={[s * (w / 2 - 0.05), 0.68, bz]} size={[0.035, 0.46, 0.035]} color="#2c2c2c" radius={0.01} metalness={0.3} />
      ))}
      <Part at={[0, 0.84, bz]} size={[w - 0.04, 0.14, 0.025]} color={WOOD} radius={0.01} roughness={0.6} />
      <Part at={[0, 0.64, bz]} size={[w - 0.1, 0.05, 0.02]} color={WOOD} radius={0.008} roughness={0.6} />
    </>
  );
}

/** Cadeira de escritório, encosto no lado de menor x (de frente para a escrivaninha): base estrela com rodinhas. */
export function DeskChair({ w, d }: FootProps) {
  const r = Math.min(w, d) / 2;
  return (
    <>
      {Array.from({ length: 5 }, (_, i) => {
        const a = (i / 5) * Math.PI * 2;
        const cx = Math.cos(a) * r * 0.5;
        const cz = Math.sin(a) * r * 0.5;
        return (
          <group key={i}>
            <Part at={[cx, 0.075, cz]} size={[r, 0.035, 0.05]} rot={[0, -a, 0]} color="#1d1e20" radius={0.012} roughness={0.5} />
            <mesh position={[Math.cos(a) * r * 0.95, 0.03, Math.sin(a) * r * 0.95]} castShadow>
              <sphereGeometry args={[0.03, 10, 8]} />
              <meshStandardMaterial color="#111" roughness={0.6} />
            </mesh>
          </group>
        );
      })}
      <Cyl at={[0, 0.27, 0]} r={[0.025, 0.03, 0.38]} color="#7b7f84" metalness={0.8} roughness={0.3} />
      <Part at={[0, 0.48, 0]} size={[w, 0.08, d]} color="#2b2f36" radius={0.035} roughness={0.9} />
      <Part at={[-w / 2 + 0.04, 0.84, 0]} size={[0.06, 0.55, d - 0.04]} color="#2b2f36" radius={0.03} roughness={0.9} rot={[0, 0, 0.08]} />
      <Part at={[-w / 2 + 0.03, 0.56, 0]} size={[0.03, 0.12, 0.05]} color="#4a4d52" metalness={0.6} />
      {[-1, 1].map((s) => (
        <group key={s}>
          <Part at={[0, 0.64, s * (d / 2 - 0.02)]} size={[w * 0.6, 0.03, 0.05]} color="#1d1e20" radius={0.012} />
          <Part at={[0.02, 0.56, s * (d / 2 - 0.02)]} size={[0.03, 0.14, 0.03]} color="#4a4d52" metalness={0.6} />
        </group>
      ))}
    </>
  );
}

/** Banco de ripas da recepção. */
export function Bench({ w, d }: FootProps) {
  const long = Math.max(w, d);
  const alongX = w >= d;
  const short = Math.min(w, d);
  const slats = 4;
  return (
    <>
      {[-1, 1].map((s) => (
        <Part
          key={s}
          at={alongX ? [s * (long / 2 - 0.12), 0.21, 0] : [0, 0.21, s * (long / 2 - 0.12)]}
          size={alongX ? [0.05, 0.42, short - 0.04] : [short - 0.04, 0.42, 0.05]}
          color="#2c2c2c"
          metalness={0.5}
          roughness={0.4}
          radius={0.01}
        />
      ))}
      {Array.from({ length: slats }, (_, i) => {
        const o = -short / 2 + (i + 0.5) * (short / slats);
        return (
          <Part
            key={i}
            at={alongX ? [0, 0.44, o] : [o, 0.44, 0]}
            size={alongX ? [long, 0.035, short / slats - 0.02] : [short / slats - 0.02, 0.035, long]}
            color="#8a6a4c"
            radius={0.01}
            roughness={0.7}
          />
        );
      })}
    </>
  );
}
