import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { AdditiveBlending, type Group, type Mesh, type MeshBasicMaterial, type Object3D } from 'three';
import { useModelParts } from '../models/registry';
import { nightNow, slotMaterial } from '../models/slotMaterials';
import { glowTexture } from '../materials/glow';
import { joinArea } from '../visibility/sight';
import { LANES, ROAD_Y } from './layout';
import type { Car } from './trafficSim';

const NO_RAY = () => null;
const FLAT: [number, number, number] = [-Math.PI / 2, 0, 0];
// The lights of a car that is driving turn on at night; the parked ones stay off.
const LIT: Record<string, string> = { headlight: 'headlightOn', taillight: 'taillightOn' };

/**
 * A car driving by, following the simulation. It casts no real shadow: a moving one would redraw the shadow map of the
 * sun every frame. The dark patch under it does the job, and at night the light of the headlights on the asphalt.
 */
export function TrafficCar({ car }: { car: Car }) {
  const root = useRef<Group>(null);
  const beam = useRef<Mesh>(null);
  const parts = useModelParts(car.model);

  useEffect(() => {
    const meshes: Object3D[] = [];
    root.current?.traverse((o) => {
      if ((o as Mesh).isMesh) meshes.push(o);
    });
    return joinArea('outside', meshes);
  }, [parts]);

  useFrame(() => {
    const g = root.current;
    if (!g) return;
    g.visible = car.on;
    if (!car.on) return;
    g.position.set(LANES[car.lane].x, ROAD_Y + Math.sin(car.z * 0.9) * 0.006, car.z);
    if (!beam.current) return;
    const night = nightNow();
    beam.current.visible = night > 0.02;
    (beam.current.material as MeshBasicMaterial).opacity = night * 0.34;
  });

  return (
    <group ref={root} rotation={[0, LANES[car.lane].dir < 0 ? Math.PI : 0, 0]}>
      {parts.map(({ slot, geometry }) => (
        <mesh key={slot} geometry={geometry} material={slotMaterial(LIT[slot] ?? slot, slot === 'carPaint' ? car.paint : undefined)} receiveShadow raycast={NO_RAY} />
      ))}
      <mesh position={[0, 0.016, 0]} rotation={FLAT} raycast={NO_RAY}>
        <planeGeometry args={[2.9, 5.6]} />
        <meshBasicMaterial color="#000000" alphaMap={glowTexture()} transparent opacity={0.75} depthWrite={false} />
      </mesh>
      <mesh ref={beam} position={[0, 0.02, 6.2]} rotation={FLAT} raycast={NO_RAY}>
        <planeGeometry args={[5.2, 9.5]} />
        <meshBasicMaterial color="#ffe2a8" alphaMap={glowTexture()} transparent depthWrite={false} blending={AdditiveBlending} />
      </mesh>
    </group>
  );
}
