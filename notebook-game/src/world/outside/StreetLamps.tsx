import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { PointLight } from 'three';
import { Model } from '../models/Model';
import { LAMPS } from './layout';
import { skyNow } from '../sky/skyState';

/** Street lamps: they turn on when it gets dark (the bulb follows NightLights). */
export function StreetLamps() {
  return (
    <>
      {LAMPS.map(([x, z, dir], i) => (
        <Lamp key={i} x={x} z={z} dir={dir} />
      ))}
    </>
  );
}

function Lamp({ x, z, dir }: { x: number; z: number; dir: number }) {
  const light = useRef<PointLight>(null);
  useFrame(() => {
    const on = Math.max(0, 1 - skyNow.day * 1.6);
    // off by day, but never hidden: a new number of lights rebuilds every shader
    if (light.current) light.current.intensity = on * 14;
  });
  return (
    <group position={[x, 0, z]} rotation={[0, dir < 0 ? Math.PI : 0, 0]}>
      <Model name="streetLamp" ray={false} />
      <pointLight ref={light} position={[1.08, 4.9, 0]} distance={16} decay={1.6} color="#ffc977" />
    </group>
  );
}
