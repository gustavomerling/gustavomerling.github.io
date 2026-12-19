import { useGame } from '../../game/store';
import { Part } from './Part';
import { Cyl } from './Cyl';
import { Mirror } from '../parts/Mirror';
import { GlassMaterial } from '../parts/GlassMaterial';
import type { FootProps } from './types';

const PORCELAIN = '#eef0ee';
const CHROME = '#d5d9dc';

/** Gabinete com pia, torneira e o espelho na parede de trás (menor z). */
export function Sink({ w, d }: FootProps) {
  const front = d / 2;
  const bathroomOpen = useGame((s) => !!s.openDoors['apt-bathroom']);
  return (
    <>
      <Part at={[0, 0.06, 0.02]} size={[w - 0.04, 0.12, d - 0.06]} color="#3c3f41" />
      <Part at={[0, 0.46, 0]} size={[w, 0.68, d]} color="#7b6a58" radius={0.01} roughness={0.6} />
      {[-1, 1].map((s) => (
        <group key={s}>
          <Part at={[(s * w) / 4, 0.46, front + 0.005]} size={[w / 2 - 0.02, 0.62, 0.012]} color="#8a7764" roughness={0.55} radius={0.004} />
          <Part at={[s * 0.03, 0.66, front + 0.02]} size={[0.012, 0.1, 0.014]} color={CHROME} metalness={0.9} roughness={0.2} />
        </group>
      ))}
      <Part at={[0, 0.83, 0]} size={[w + 0.02, 0.06, d + 0.02]} color={PORCELAIN} roughness={0.25} radius={0.02} />
      {/* bacia: um rebaixo escuro no tampo */}
      <Part at={[0, 0.862, 0.04]} size={[w - 0.12, 0.003, d - 0.22]} color="#c9cfd0" roughness={0.15} radius={0.002} />
      <Cyl at={[0, 0.9, -d / 2 + 0.07]} r={[0.012, 0.016, 0.09]} color={CHROME} metalness={0.9} roughness={0.15} />
      <Part at={[0, 0.94, -d / 2 + 0.11]} size={[0.022, 0.02, 0.1]} color={CHROME} metalness={0.9} roughness={0.15} radius={0.009} />
      <Mirror size={[0.46, 0.62]} position={[0, 1.48, -d / 2 + 0.001]} enabled={bathroomOpen} />
    </>
  );
}

/** Vaso sanitário: caixa acoplada contra a parede (menor z), bacia e tampa. */
export function Toilet({ w, d }: FootProps) {
  return (
    <>
      <Cyl at={[0, 0.19, 0.02]} r={[0.12, 0.15, 0.38]} color={PORCELAIN} roughness={0.25} segments={20} />
      <mesh position={[0, 0.39, 0.06]} scale={[1, 1, 1.3]} castShadow receiveShadow>
        <cylinderGeometry args={[0.18, 0.16, 0.06, 24]} />
        <meshStandardMaterial color={PORCELAIN} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.425, 0.06]} scale={[1, 1, 1.3]} castShadow receiveShadow>
        <cylinderGeometry args={[0.18, 0.18, 0.02, 24]} />
        <meshStandardMaterial color="#f7f7f5" roughness={0.35} />
      </mesh>
      <Part at={[0, 0.6, -d / 2 + 0.08]} size={[w * 0.78, 0.38, 0.16]} color={PORCELAIN} roughness={0.25} radius={0.03} />
      <Cyl at={[0, 0.795, -d / 2 + 0.08]} r={[0.022, 0.022, 0.012]} color={CHROME} metalness={0.9} roughness={0.2} />
    </>
  );
}

/** Box do chuveiro: piso, vidro do lado aberto (menor x), cano e chuveiro na parede de trás. */
export function Shower({ w, d }: FootProps) {
  return (
    <>
      <Part at={[0, 0.03, 0]} size={[w, 0.06, d]} color="#d6dad9" roughness={0.35} radius={0.015} />
      <Cyl at={[0, 0.062, 0.1]} r={[0.04, 0.04, 0.004]} color="#8f9496" metalness={0.8} roughness={0.3} />
      <mesh position={[-w / 2 + 0.01, 1.05, 0]}>
        <boxGeometry args={[0.01, 1.9, d]} />
        <GlassMaterial tint="#cfe2e4" opacity={0.2} />
      </mesh>
      <Part at={[-w / 2 + 0.01, 2.0, 0]} size={[0.02, 0.02, d]} color={CHROME} metalness={0.9} roughness={0.2} />
      <Part at={[-w / 2 + 0.01, 1.05, d / 2 - 0.01]} size={[0.025, 1.9, 0.02]} color={CHROME} metalness={0.9} roughness={0.2} />
      <Cyl at={[0.05, 1.55, -d / 2 + 0.03]} r={[0.012, 0.012, 0.9]} color={CHROME} metalness={0.9} roughness={0.2} />
      <Cyl at={[0.05, 2.0, -d / 2 + 0.12]} r={[0.012, 0.012, 0.2]} rot={[Math.PI / 2, 0, 0]} color={CHROME} metalness={0.9} roughness={0.2} />
      <Cyl at={[0.05, 1.98, -d / 2 + 0.22]} r={[0.09, 0.07, 0.025]} color={CHROME} metalness={0.9} roughness={0.2} segments={24} />
      <Part at={[0.05, 1.15, -d / 2 + 0.04]} size={[0.12, 0.12, 0.03]} color={CHROME} metalness={0.9} roughness={0.2} radius={0.01} />
    </>
  );
}
