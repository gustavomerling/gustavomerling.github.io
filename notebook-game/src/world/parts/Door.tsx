import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody, type RapierRigidBody } from '@react-three/rapier';
import { Euler, Group, Quaternion } from 'three';
import { DOOR_H } from '../../game/constants';
import { useGame } from '../../game/store';
import { useInteractable } from '../../interaction/useInteractable';
import { toWorld, yawOf } from '../plan/transform';
import type { DoorDef, Placement } from '../plan/types';

interface Props {
  def: DoorDef;
  place: Placement;
  color?: string;
}

const THICK = 0.045;

/** Porta de dobradiça animada por estado (aberta/fechada). Corpo cinemático: bloqueia o jogador. */
export function Door({ def, place, color = '#8a7a66' }: Props) {
  const body = useRef<RapierRigidBody>(null);
  const leaf = useRef<Group>(null);
  const open = useGame((s) => !!s.openDoors[def.id]);
  const toggleDoor = useGame((s) => s.toggleDoor);
  const showToast = useGame((s) => s.showToast);

  const { hinge, width, closedYaw, openYaw } = useMemo(() => {
    const h = toWorld(place, def.hinge);
    const c = toWorld(place, def.closed);
    const o = toWorld(place, def.open);
    const cy = yawOf([c[0] - h[0], c[1] - h[1]]);
    let oy = yawOf([o[0] - h[0], o[1] - h[1]]);
    while (oy - cy > Math.PI) oy -= Math.PI * 2;
    while (oy - cy < -Math.PI) oy += Math.PI * 2;
    return { hinge: h, width: Math.hypot(c[0] - h[0], c[1] - h[1]), closedYaw: cy, openYaw: oy };
  }, [def, place]);

  const angle = useRef(closedYaw);
  const q = useMemo(() => new Quaternion(), []);
  const e = useMemo(() => new Euler(), []);

  useFrame((_, dt) => {
    const target = open ? openYaw : closedYaw;
    const next = angle.current + (target - angle.current) * Math.min(1, dt * 5);
    if (Math.abs(next - angle.current) < 1e-5) return;
    angle.current = next;
    body.current?.setNextKinematicRotation(q.setFromEuler(e.set(0, next, 0)));
  });

  useInteractable(leaf, {
    label: () => (def.locked ? 'Porta trancada' : open ? 'Fechar porta' : 'Abrir porta'),
    use: () => (def.locked ? showToast('Trancada.') : toggleDoor(def.id)),
  });

  const w = width - 0.02;
  return (
    <RigidBody
      ref={body}
      type="kinematicPosition"
      colliders="cuboid"
      position={[hinge[0], place.y, hinge[1]]}
      rotation={[0, closedYaw, 0]}
    >
      <group ref={leaf}>
        <mesh position={[w / 2 + 0.01, (DOOR_H - 0.02) / 2, 0]}>
          <boxGeometry args={[w, DOOR_H - 0.02, THICK]} />
          <meshStandardMaterial color={color} roughness={0.7} />
        </mesh>
        {[1, -1].map((side) => (
          <mesh key={side} position={[w - 0.08, 1.0, side * (THICK / 2 + 0.025)]}>
            <boxGeometry args={[0.1, 0.03, 0.04]} />
            <meshStandardMaterial color="#c9c9c4" metalness={0.8} roughness={0.3} />
          </mesh>
        ))}
      </group>
    </RigidBody>
  );
}
