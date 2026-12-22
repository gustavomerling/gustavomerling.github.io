import { Part } from '../furniture/Part';
import { GlassMaterial } from './GlassMaterial';

interface Props {
  width: number;
  height: number;
  thick: number;
  color: string;
  glass?: boolean;
}

const ALU = '#2f3336';
const METAL = '#c9c9c4';

// Door leaf, from the hinge (x = 0) to the tip (x = width). Wood with panels or glass with frame.
export function DoorLeaf({ width: w, height: h, thick, color, glass }: Props) {
  const cx = w / 2 + 0.01;
  if (glass) {
    const f = 0.06;
    return (
      <>
        <mesh position={[cx, h / 2, 0]}>
          <boxGeometry args={[w - f, h - f, 0.012]} />
          <GlassMaterial opacity={0.12} />
        </mesh>
        <Part at={[cx, h - f / 2, 0]} size={[w, f, thick]} color={ALU} metalness={0.6} roughness={0.35} />
        <Part at={[cx, f, 0]} size={[w, f * 2, thick]} color={ALU} metalness={0.6} roughness={0.35} />
        <Part at={[0.01 + f / 2, h / 2, 0]} size={[f, h, thick]} color={ALU} metalness={0.6} roughness={0.35} />
        <Part at={[w + 0.01 - f / 2, h / 2, 0]} size={[f, h, thick]} color={ALU} metalness={0.6} roughness={0.35} />
        {[1, -1].map((s) => (
          <Part key={s} at={[w - 0.1, 1.05, s * (thick / 2 + 0.03)]} size={[0.025, 0.6, 0.025]} color={METAL} metalness={0.85} roughness={0.25} radius={0.01} />
        ))}
      </>
    );
  }
  // flat leaf with two raised panels on both sides
  const panels: [number, number][] = [
    [h * 0.7, h * 0.42],
    [h * 0.27, h * 0.34],
  ];
  return (
    <>
      <Part at={[cx, h / 2, 0]} size={[w, h, thick]} color={color} roughness={0.55} radius={0.006} texture="grain" />
      {[1, -1].map((s) =>
        panels.map(([y, ph], i) => (
          <Part key={`${s}${i}`} at={[cx, y, s * (thick / 2)]} size={[w - 0.24, ph, 0.012]} color={color} roughness={0.5} radius={0.005} texture="grain" />
        )),
      )}
      {[1, -1].map((s) => (
        <group key={s} position={[w - 0.08, 1.0, s * (thick / 2 + 0.006)]}>
          <Part at={[0, -0.02, 0]} size={[0.045, 0.16, 0.012]} color={METAL} metalness={0.85} roughness={0.25} radius={0.004} />
          <Part at={[-0.045, 0, s * 0.03]} size={[0.11, 0.02, 0.02]} color={METAL} metalness={0.85} roughness={0.25} radius={0.008} />
          <Part at={[0, 0, s * 0.015]} size={[0.022, 0.022, 0.03]} color={METAL} metalness={0.85} roughness={0.25} radius={0.008} />
        </group>
      ))}
    </>
  );
}
