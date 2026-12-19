import { useRef } from 'react';
import { RigidBody } from '@react-three/rapier';
import type { Group } from 'three';
import { useGame } from '../../game/store';
import { inApartment, type Placed } from '../../game/places';
import { useInteractable } from '../../interaction/useInteractable';
import { BoxModel } from './BoxModel';

/** Depois do bilhete, dentro do apartamento, a caixa se abre; antes disso ela é carregada. */
function boxLabel(at: Placed) {
  const s = useGame.getState();
  if (s.held) return null;
  if (s.noteRead && s.placed.note && inApartment(at.pos)) return 'Abrir a caixa';
  return 'Pegar a caixa';
}

function PlacedBox({ at }: { at: Placed }) {
  const ref = useRef<Group>(null);
  useInteractable(ref, {
    label: () => boxLabel(at),
    use: () => {
      const s = useGame.getState();
      if (boxLabel(at) === 'Abrir a caixa') s.openBox();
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

/** A caixa sem remetente quando está no chão (ou em cima de um móvel). Na mão ela é desenhada pelo Player. */
export function DeliveryBox() {
  const at = useGame((s) => s.placed.box);
  if (!at) return null;
  return <PlacedBox key={at.pos.join(',')} at={at} />;
}
