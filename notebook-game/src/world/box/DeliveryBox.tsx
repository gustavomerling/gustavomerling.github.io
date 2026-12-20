import { useRef } from 'react';
import { RigidBody } from '@react-three/rapier';
import type { Group } from 'three';
import { useGame } from '../../game/store';
import { inApartment, type Placed } from '../../game/places';
import { useInteractable } from '../../interaction/useInteractable';
import { BoxModel } from './BoxModel';

// After the note, inside the apartment, the box opens; before that it is carried.
function boxLabel(at: Placed) {
  const s = useGame.getState();
  if (s.held) return null;
  if (s.noteRead && s.placed.note && inApartment(at.pos)) return 'Open the box';
  return 'Pick up the box';
}

function PlacedBox({ at }: { at: Placed }) {
  const ref = useRef<Group>(null);
  useInteractable(ref, {
    label: () => boxLabel(at),
    use: () => {
      const s = useGame.getState();
      if (boxLabel(at) === 'Open the box') s.openBox();
      else s.pick('box');
    },
  });
  return (
    <RigidBody type="fixed" colliders="cuboid" position={at.pos} rotation={[0, at.rotY, 0]}>
      <group ref={ref}>
        <BoxModel />
      </group>
    </RigidBody>
  );
}

// The box with no sender when on the floor (or on top of furniture). In hand it is drawn by the Player.
export function DeliveryBox() {
  const at = useGame((s) => s.placed.box);
  if (!at) return null;
  return <PlacedBox key={at.pos.join(',')} at={at} />;
}
