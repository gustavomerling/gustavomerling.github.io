import type { ReactNode } from 'react';
import { Part } from '../furniture/Part';
import { SCREEN } from '../../game/places';
import { Keyboard } from './Keyboard';

const LID_OPEN = -(Math.PI / 2 + 0.22);
const ALU = '#9ea3a8';

/** Notebook with the screen facing local +z. Open, `children` goes on the screen (XY plane, facing front). */
export function LaptopModel({ open, children }: { open: boolean; children?: ReactNode }) {
  return (
    <>
      <Part at={[0, 0.008, 0]} size={[0.32, 0.016, 0.22]} color={ALU} metalness={0.5} roughness={0.35} radius={0.006} />
      {open && <Keyboard />}
      <group position={[0, 0.016, -0.11]} rotation={[open ? LID_OPEN : 0, 0, 0]}>
        <Part at={[0, 0.004, 0.11]} size={[0.32, 0.008, 0.22]} color={ALU} metalness={0.5} roughness={0.35} radius={0.003} />
        {open && (
          <group position={[0, -0.001, 0.11]} rotation={[Math.PI / 2, 0, 0]}>
            <mesh>
              <planeGeometry args={[SCREEN.w + 0.01, SCREEN.h + 0.01]} />
              <meshBasicMaterial color="#07090c" />
            </mesh>
            {children}
          </group>
        )}
      </group>
    </>
  );
}
