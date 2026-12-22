import { Part } from './Part';
import { Cyl } from './Cyl';
import { SoftMesh } from './SoftMesh';
import type { FootProps } from './types';

// Border and field of each rug, by `seed`.
const RUGS = [
  ['#d3c6ab', '#8d5b48', '#b98a63'],
  ['#8fa3a3', '#dfe5e2', '#c4d0ce'],
  ['#8c7b58', '#4a5450', '#5b6661'],
  ['#c2ab7f', '#5b3a35', '#734a41'],
];

// Flat rug: field with a double border. No collision.
export function Rug({ w, d, seed = 0 }: FootProps) {
  const [line, field, inner] = RUGS[seed % RUGS.length];
  const m = Math.min(w, d);
  return (
    <>
      <Part at={[0, 0.004, 0]} size={[w, 0.008, d]} color={field} roughness={1} texture="carpet" />
      <Part at={[0, 0.0052, 0]} size={[w - m * 0.12, 0.008, d - m * 0.12]} color={line} roughness={1} texture="carpet" />
      <Part at={[0, 0.0064, 0]} size={[w - m * 0.17, 0.008, d - m * 0.17]} color={inner} roughness={1} texture="carpet" />
    </>
  );
}

export function Doormat({ w, d }: FootProps) {
  return (
    <>
      <Part at={[0, 0.006, 0]} size={[w, 0.012, d]} color="#2c2a28" roughness={1} />
      <Part at={[0, 0.0075, 0]} size={[w - 0.06, 0.012, d - 0.06]} color="#7a6448" roughness={1} texture="carpet" />
    </>
  );
}

const DROP = 2.16;

// Curtain rod with the two panels gathered at the sides. The group sits at the rod's height minus the drop (floor).
export function Curtain({ w }: FootProps) {
  const side = Math.min(0.42, w * 0.2);
  return (
    <>
      <Cyl at={[0, DROP + 0.07, 0]} r={[0.011, 0.011, w + 0.06]} rot={[0, 0, Math.PI / 2]} color="#3a3835" metalness={0.6} roughness={0.4} />
      {[-1, 1].map((s) => (
        <group key={s}>
          <mesh position={[s * (w / 2 + 0.03), DROP + 0.07, 0]} castShadow>
            <sphereGeometry args={[0.022, 14, 10]} />
            <meshStandardMaterial color="#3a3835" metalness={0.6} roughness={0.4} />
          </mesh>
          <SoftMesh model="curtain" mesh="Curtain" at={[s * (w / 2 - side / 2), DROP + 0.07, 0]} scale={[s * side, DROP, 0.9]} color="#c3b69f" texture="fabric" thin />
        </group>
      ))}
    </>
  );
}
