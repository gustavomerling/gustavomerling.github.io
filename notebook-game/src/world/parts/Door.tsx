import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { CuboidCollider, RigidBody, type RapierCollider } from '@react-three/rapier';
import { MathUtils, type Group } from 'three';
import { DOOR_H } from '../../game/constants';
import { Batch } from '../batch/Batch';
import { castersMoved } from '../light/shadows';
import { setAjar } from '../visibility/ajar';
import { playSound } from '../../audio/playSound';
import { useGame } from '../../game/store';
import { useInteractable } from '../../interaction/useInteractable';
import { toWorld, yawOf } from '../plan/transform';
import type { DoorDef, Placement } from '../plan/types';
import { bodyClear } from './bodyClear';
import { DoorLeaf } from './DoorLeaf';

interface Props {
  def: DoorDef;
  place: Placement;
  color?: string;
}

const THICK = 0.045;
const SWING = 0.65; // seconds from closed to open

/**
 * Hinged door animated by state (open/closed). It only blocks the player at rest, with one flat collider for the
 * closed leaf and one for the open leaf (handles would snag). While swinging it blocks nothing, and it waits for
 * a clear doorway before closing.
 */
export function Door({ def, place, color = '#8a7a66' }: Props) {
  const leaf = useRef<Group>(null);
  const closedBox = useRef<RapierCollider>(null);
  const openBox = useRef<RapierCollider>(null);
  const open = useGame((s) => !!s.openDoors[def.id]);
  const toggleDoor = useGame((s) => s.toggleDoor);
  const showToast = useGame((s) => s.showToast);

  const { hinge, tip, openTip, width, closedYaw, openYaw } = useMemo(() => {
    const h = toWorld(place, def.hinge);
    const c = toWorld(place, def.closed);
    const o = toWorld(place, def.open);
    const cy = yawOf([c[0] - h[0], c[1] - h[1]]);
    let oy = yawOf([o[0] - h[0], o[1] - h[1]]);
    while (oy - cy > Math.PI) oy -= Math.PI * 2;
    while (oy - cy < -Math.PI) oy += Math.PI * 2;
    return { hinge: h, tip: c, openTip: o, width: Math.hypot(c[0] - h[0], c[1] - h[1]), closedYaw: cy, openYaw: oy };
  }, [def, place]);

  const swing = useRef(0); // 0 closed, 1 open

  useFrame((_, dt) => {
    const target = open ? 1 : 0;
    setAjar(def.id, open || swing.current > 0);
    // each collider is on only at its own end, and turns on once the player is out of its way
    const ends = [
      { box: closedBox.current, on: !open && swing.current === 0, end: tip },
      { box: openBox.current, on: open && swing.current === 1, end: openTip },
    ];
    for (const { box, on, end } of ends) {
      if (box && box.isEnabled() !== on && (!on || bodyClear(hinge, end, place.y))) box.setEnabled(on);
    }
    if (swing.current === target || !leaf.current) return;
    if (!open && !bodyClear(hinge, tip, place.y)) return;
    swing.current = MathUtils.clamp(swing.current + (open ? dt : -dt) / SWING, 0, 1);
    leaf.current.rotation.y = MathUtils.lerp(closedYaw, openYaw, MathUtils.smoothstep(swing.current, 0, 1));
    castersMoved({ x: hinge[0], y: place.y + 1, z: hinge[1] });
  });

  useInteractable(leaf, {
    label: () => (def.locked ? 'Locked door' : open ? 'Close door' : 'Open door'),
    use: () => {
      if (!def.locked) return toggleDoor(def.id);
      playSound('locked');
      showToast('Locked.');
    },
  });

  const w = width - 0.02;
  // the same element every time: the leaf is only joined once
  const view = useMemo(() => <DoorLeaf width={w} height={DOOR_H - 0.02} thick={THICK} color={color} glass={def.glass} />, [w, color, def.glass]);
  const boxes = [
    { ref: closedBox, yaw: closedYaw },
    { ref: openBox, yaw: openYaw },
  ];
  return (
    <group position={[hinge[0], place.y, hinge[1]]}>
      <RigidBody type="fixed" colliders={false}>
        {boxes.map(({ ref, yaw }, i) => (
          <group key={i} rotation={[0, yaw, 0]}>
            <CuboidCollider ref={ref} args={[w / 2, DOOR_H / 2, THICK / 2]} position={[w / 2 + 0.01, DOOR_H / 2, 0]} />
          </group>
        ))}
      </RigidBody>
      <group ref={leaf} rotation={[0, closedYaw, 0]}>
        <Batch moving>{view}</Batch>
      </group>
    </group>
  );
}
