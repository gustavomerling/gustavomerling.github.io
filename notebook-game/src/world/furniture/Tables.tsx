import { Part } from './Part';
import { TableBase } from './TableBase';
import type { FootProps } from './types';

export function CoffeeTable(p: FootProps) {
  return <TableBase {...p} h={0.75} top="#8b6f52" legs="#2c2c2c" />;
}

/** Escrivaninha com gaveteiro do lado de maior z. */
export function Desk(p: FootProps) {
  const { w, d } = p;
  const dz = d / 2 - 0.22;
  return (
    <>
      <TableBase {...p} h={0.74} top="#d8d4cc" legs="#3a3a3a" />
      <Part at={[0, 0.36, dz]} size={[w - 0.12, 0.6, 0.4]} color="#cfcac0" radius={0.01} roughness={0.6} />
      {[0.52, 0.32, 0.12].map((y) => (
        <group key={y}>
          <Part at={[-(w - 0.12) / 2 - 0.004, y, dz]} size={[0.01, 0.17, 0.36]} color="#ddd9d0" roughness={0.6} />
          <Part at={[-(w - 0.12) / 2 - 0.018, y + 0.04, dz]} size={[0.02, 0.016, 0.12]} color="#8a8d90" metalness={0.8} roughness={0.3} radius={0.006} />
        </group>
      ))}
    </>
  );
}

export function Table(p: FootProps) {
  return <TableBase {...p} h={0.75} top="#9a9a92" legs="#444" />;
}
