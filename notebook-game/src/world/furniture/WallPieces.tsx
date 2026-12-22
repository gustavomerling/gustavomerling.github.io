import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group } from 'three';
import { useGame } from '../../game/store';
import { artTexture, signTexture } from '../materials/signs';
import { Part } from './Part';
import { Cyl } from './Cyl';
import type { FootProps } from './types';

// Pieces hung on a wall: back at -z, front at +z, resting on y = 0 (the plan lifts them with `lift`).

// Framed print, by `seed`.
export function Picture({ w, d, seed = 0 }: FootProps) {
  const h = w * 1.33;
  return (
    <>
      <Part at={[0, h / 2, 0]} size={[w, h, d]} color={seed % 3 ? '#2a2522' : '#8a684c'} radius={0.006} roughness={0.5} />
      <mesh position={[0, h / 2, d / 2 + 0.001]} receiveShadow>
        <planeGeometry args={[w - 0.04, h - 0.04]} />
        <meshStandardMaterial map={artTexture(seed)} roughness={0.6} />
      </mesh>
    </>
  );
}

const LIVE = { live: true };

// Clock that follows the game time.
export function WallClock({ w, d }: FootProps) {
  const hour = useRef<Group>(null);
  const minute = useRef<Group>(null);
  const r = w / 2;
  useFrame(() => {
    const m = useGame.getState().minutes;
    if (hour.current) hour.current.rotation.z = -(m / 720) * Math.PI * 2;
    if (minute.current) minute.current.rotation.z = -(m / 60) * Math.PI * 2;
  });
  return (
    <group position={[0, r, 0]}>
      <Cyl at={[0, 0, 0]} r={[r, r, d]} rot={[Math.PI / 2, 0, 0]} color="#26282a" roughness={0.4} segments={40} />
      <Cyl at={[0, 0, d / 2]} r={[r * 0.9, r * 0.9, 0.004]} rot={[Math.PI / 2, 0, 0]} color="#f1ede2" roughness={0.6} segments={40} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <Part key={i} at={[Math.sin(a) * r * 0.76, Math.cos(a) * r * 0.76, d / 2 + 0.003]} size={[0.006, i % 3 ? 0.014 : 0.03, 0.002]} rot={[0, 0, -a]} color="#26282a" />;
      })}
      <group ref={hour} userData={LIVE}>
        <Part at={[0, r * 0.2, d / 2 + 0.006]} size={[0.011, r * 0.5, 0.003]} color="#1b1c1e" />
      </group>
      <group ref={minute} userData={LIVE}>
        <Part at={[0, r * 0.31, d / 2 + 0.01]} size={[0.007, r * 0.72, 0.003]} color="#1b1c1e" />
      </group>
      <Cyl at={[0, 0, d / 2 + 0.01]} r={[0.01, 0.01, 0.01]} rot={[Math.PI / 2, 0, 0]} color="#a8302c" />
    </group>
  );
}

const NOTES: [number, number, number, number, string, number][] = [
  [-0.32, 0.36, 0.21, 0.28, '#f3efe4', 0.03],
  [-0.08, 0.4, 0.16, 0.2, '#e8d58d', -0.05],
  [0.14, 0.33, 0.21, 0.29, '#f3efe4', -0.02],
  [0.36, 0.42, 0.14, 0.14, '#c9dbe0', 0.06],
  [-0.09, 0.15, 0.18, 0.12, '#e7b9a4', 0.04],
  [0.36, 0.2, 0.15, 0.2, '#f3efe4', -0.04],
];

// Cork board with the building notices.
export function NoticeBoard({ w, d }: FootProps) {
  const h = 0.62;
  const k = w / 1;
  return (
    <>
      <Part at={[0, h / 2, 0]} size={[w, h, d]} color="#6b5540" radius={0.006} roughness={0.6} texture="grain" />
      <Part at={[0, h / 2, d / 2 - 0.002]} size={[w - 0.06, h - 0.06, 0.008]} color="#b98f5f" roughness={1} texture="carpet" />
      {NOTES.map(([x, y, pw, ph, color, r], i) => (
        <group key={i} position={[x * k, y, d / 2 + 0.004]} rotation={[0, 0, r]}>
          <Part at={[0, 0, 0]} size={[pw, ph, 0.002]} color={color} roughness={1} />
          {[0.3, 0.14, 0, -0.14].map((f) => (
            <Part key={f} at={[-pw * 0.06, ph * f, 0.0015]} size={[pw * (f === 0.3 ? 0.5 : 0.7), 0.006, 0.001]} color="#5a5f66" roughness={1} />
          ))}
          <Cyl at={[0, ph / 2 - 0.012, 0.006]} r={[0.006, 0.006, 0.01]} rot={[Math.PI / 2, 0, 0]} color={i % 2 ? '#a8302c' : '#2f5d7a'} segments={10} />
        </group>
      ))}
    </>
  );
}

// Unit number beside a door (`seed` is the number).
export function DoorPlate({ w, d, seed = 1 }: FootProps) {
  return (
    <>
      <Part at={[0, w * 0.3, 0]} size={[w, w * 0.6, d]} color="#a58a5a" metalness={0.7} roughness={0.35} radius={0.003} />
      <mesh position={[0, w * 0.3, d / 2 + 0.001]}>
        <planeGeometry args={[w * 0.9, w * 0.5]} />
        <meshStandardMaterial map={signTexture(String(seed), { ink: '#efe3c4', back: '#3a3129', ratio: 0.55 })} roughness={0.5} />
      </mesh>
    </>
  );
}

// Name of the building over the reception.
export function BuildingSign({ w, d }: FootProps) {
  const ratio = 0.12;
  return (
    <>
      <Part at={[0, (w * ratio) / 2, 0]} size={[w, w * ratio, d]} color="#1f1b18" radius={0.004} roughness={0.5} />
      <mesh position={[0, (w * ratio) / 2, d / 2 + 0.001]}>
        <planeGeometry args={[w - 0.02, w * ratio - 0.02]} />
        <meshStandardMaterial map={signTexture('PALM STREET RESIDENCES', { ink: '#e2c58b', back: '#1f1b18', ratio, spacing: 10 })} metalness={0.3} roughness={0.4} />
      </mesh>
    </>
  );
}

// Light switch with two keys.
export function SwitchPlate({ w, d }: FootProps) {
  return (
    <>
      <Part at={[0, 0.06, 0]} size={[w, 0.12, d]} color="#eceae3" radius={0.004} roughness={0.4} />
      {[-1, 1].map((s) => (
        <Part key={s} at={[s * w * 0.19, 0.06, d / 2 + 0.002]} size={[w * 0.32, 0.07, 0.006]} color="#f7f6f1" radius={0.002} roughness={0.35} rot={[0.05, 0, 0]} />
      ))}
    </>
  );
}
