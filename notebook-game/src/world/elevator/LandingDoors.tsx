import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody, type RapierRigidBody } from '@react-three/rapier';
import { CAR, DOOR_H, ELEVATOR_TIMING, FLOOR_Y, type Floor } from '../../game/constants';
import { useGame } from '../../game/store';

const PANEL_W = (CAR.doorZ1 - CAR.doorZ0) / 2;
const SLIDE = PANEL_W + 0.02; // some inteira dentro da parede: vão livre de 1,4 m

/** Porta de correr do elevador num andar: duas folhas que se abrem para os lados (eixo z). */
export function LandingDoors({ floor }: { floor: Floor }) {
  const open = useGame((s) => s.elevator.floor === floor && s.elevator.doorsOpen);
  const left = useRef<RapierRigidBody>(null);
  const right = useRef<RapierRigidBody>(null);
  const t = useRef(0);
  const y = FLOOR_Y[floor] + DOOR_H / 2;
  const x = CAR.x0;
  const zl = CAR.doorZ0 + PANEL_W / 2;
  const zr = CAR.doorZ1 - PANEL_W / 2;

  useFrame((_, dt) => {
    const target = open ? 1 : 0;
    const next = t.current + Math.sign(target - t.current) * Math.min(Math.abs(target - t.current), dt / ELEVATOR_TIMING.slide);
    if (next === t.current) return;
    t.current = next;
    const s = next * SLIDE;
    left.current?.setNextKinematicTranslation({ x, y, z: zl - s });
    right.current?.setNextKinematicTranslation({ x, y, z: zr + s });
  });

  const panel = (
    <mesh castShadow receiveShadow>
      <boxGeometry args={[0.04, DOOR_H, PANEL_W]} />
      <meshStandardMaterial color="#b4babd" metalness={0.85} roughness={0.28} />
    </mesh>
  );
  return (
    <>
      <RigidBody ref={left} type="kinematicPosition" colliders="cuboid" position={[x, y, zl]}>
        {panel}
      </RigidBody>
      <RigidBody ref={right} type="kinematicPosition" colliders="cuboid" position={[x, y, zr]}>
        {panel}
      </RigidBody>
    </>
  );
}
