import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { CuboidCollider, RigidBody, type RapierCollider } from '@react-three/rapier';
import type { Group } from 'three';
import { CAR, DOOR_H, ELEVATOR_TIMING, FLOOR_Y, PLAYER, type Floor } from '../../game/constants';
import { useGame } from '../../game/store';
import { playerBridge } from '../../player/playerBridge';
import { bodyClear } from '../parts/bodyClear';
import { Part } from '../furniture/Part';
import { Batch } from '../batch/Batch';
import { castersMoved } from '../light/shadows';
import { setAjar } from '../visibility/ajar';
import { landingId } from '../visibility/areas';

const PANEL_W = (CAR.doorZ1 - CAR.doorZ0) / 2;
const SLIDE = PANEL_W + 0.02; // slides fully into the wall: clear opening of 1.4 m

const CLEAR = PLAYER.radius + 0.05;
const PUSH_SPEED = 2; // m/s

// While the leaves close, whoever stands between them is led out of the way (into the cabin when past the sill).
function clearDoorway(floor: Floor, dt: number) {
  const p = playerBridge.pos;
  if (Math.abs(p.y - FLOOR_Y[floor]) > 1.5 || p.z < CAR.doorZ0 || p.z > CAR.doorZ1) return;
  const off = p.x - CAR.x0;
  if (Math.abs(off) >= CLEAR) return;
  playerBridge.push.x = (off > -0.05 ? 1 : -1) * Math.min(CLEAR - Math.abs(off), PUSH_SPEED * dt);
}

// `edge`: side where the leaves meet, with the rubber strip
const panel = (edge: 1 | -1) => (
  <>
    <Part at={[0, 0, 0]} size={[0.04, DOOR_H, PANEL_W]} color="#b4babd" metalness={0.85} roughness={0.28} />
    <Part at={[0, 0, edge * (PANEL_W / 2 - 0.005)]} size={[0.043, DOOR_H, 0.01]} color="#1d1f21" roughness={0.8} />
    {[-0.55, 0.55].map((h) => (
      <Part key={h} at={[0, h, 0]} size={[0.042, 0.008, PANEL_W - 0.06]} color="#7d8386" metalness={0.7} roughness={0.4} />
    ))}
  </>
);

// Sliding elevator door on a floor: two leaves that open to the sides (z axis). One collider closes the whole
// opening, and only at rest: the moving leaves never squeeze the player.
export function LandingDoors({ floor }: { floor: Floor }) {
  const open = useGame((s) => s.elevator.floor === floor && s.elevator.doorsOpen);
  const left = useRef<Group>(null);
  const right = useRef<Group>(null);
  const barrier = useRef<RapierCollider>(null);
  const t = useRef(0);
  const y = FLOOR_Y[floor] + DOOR_H / 2;
  const x = CAR.x0;
  const zl = CAR.doorZ0 + PANEL_W / 2;
  const zr = CAR.doorZ1 - PANEL_W / 2;

  useFrame((_, dt) => {
    const target = open ? 1 : 0;
    setAjar(landingId(floor), open || t.current > 0);
    const b = barrier.current;
    const shut = !open && t.current === 0;
    if (b && b.isEnabled() !== shut && (!shut || bodyClear([x, CAR.doorZ0], [x, CAR.doorZ1], FLOOR_Y[floor]))) b.setEnabled(shut);
    const next = t.current + Math.sign(target - t.current) * Math.min(Math.abs(target - t.current), dt / ELEVATOR_TIMING.slide);
    if (next === t.current) return;
    t.current = next;
    castersMoved({ x, y, z: zl });
    if (!open) clearDoorway(floor, dt);
    const s = next * SLIDE;
    left.current?.position.setZ(zl - s);
    right.current?.position.setZ(zr + s);
  });

  const leaves = useMemo(() => ({ left: panel(1), right: panel(-1) }), []);
  return (
    <>
      <RigidBody type="fixed" colliders={false} position={[x, y, (CAR.doorZ0 + CAR.doorZ1) / 2]}>
        <CuboidCollider ref={barrier} args={[0.02, DOOR_H / 2, PANEL_W]} />
      </RigidBody>
      <group ref={left} position={[x, y, zl]}>
        <Batch moving>{leaves.left}</Batch>
      </group>
      <group ref={right} position={[x, y, zr]}>
        <Batch moving>{leaves.right}</Batch>
      </group>
    </>
  );
}
