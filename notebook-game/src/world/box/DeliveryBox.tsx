import { useRef } from 'react';
import { RigidBody } from '@react-three/rapier';
import type { Group } from 'three';
import { useGame } from '../../game/store';
import { useInteractable } from '../../interaction/useInteractable';
import { BoxModel } from './BoxModel';

function PlacedBox({ pos, rotY }: { pos: [number, number, number]; rotY: number }) {
  const pickBox = useGame((s) => s.pickBox);
  const ref = useRef<Group>(null);
  useInteractable(ref, { label: () => 'Pegar a caixa', use: pickBox });
  return (
    <RigidBody type="fixed" colliders="cuboid" position={pos} rotation={[0, rotY, 0]}>
      <group ref={ref}>
        <BoxModel />
      </group>
    </RigidBody>
  );
}

/** A caixa sem remetente quando está no chão (ou em cima de um móvel). Na mão ela é desenhada pelo Player. */
export function DeliveryBox() {
  const box = useGame((s) => s.box);
  if (box.carried) return null;
  return <PlacedBox key={box.pos.join(',')} pos={box.pos} rotY={box.rotY} />;
}
