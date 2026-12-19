import type { WorldBox } from '../plan/types';
import { GlassMaterial } from './GlassMaterial';

const FRAME = '#3b3f42';
const BAR = 0.045;

/** Janela: vidro transparente (não faz sombra: o sol entra) com caixilho de alumínio e um montante no meio. */
export function WindowGlass({ boxes }: { boxes: WorldBox[] }) {
  return (
    <>
      {boxes.map((b, i) => {
        const [sx, sy, sz] = b.size;
        const alongX = sx > sz;
        const len = alongX ? sx : sz;
        const t = 0.07;
        const bar = (along: number, y: number, l: number, h: number) => (
          <mesh
            position={[b.center[0] + (alongX ? along : 0), b.center[1] + y, b.center[2] + (alongX ? 0 : along)]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={alongX ? [l, h, t] : [t, h, l]} />
            <meshStandardMaterial color={FRAME} metalness={0.6} roughness={0.4} />
          </mesh>
        );
        return (
          <group key={i}>
            <mesh position={b.center}>
              <boxGeometry args={b.size} />
              <GlassMaterial />
            </mesh>
            {bar(0, sy / 2 - BAR / 2, len, BAR)}
            {bar(0, -sy / 2 + BAR / 2, len, BAR)}
            {bar(-len / 2 + BAR / 2, 0, BAR, sy)}
            {bar(len / 2 - BAR / 2, 0, BAR, sy)}
            {bar(0, 0, BAR, sy)}
          </group>
        );
      })}
    </>
  );
}
