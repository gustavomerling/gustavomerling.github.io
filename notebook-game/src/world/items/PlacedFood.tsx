import { useRef } from 'react';
import type { Group } from 'three';
import { useGame } from '../../game/store';
import { useInteractable } from '../../interaction/useInteractable';
import type { Placed } from '../../game/places';
import { inApartment } from '../../game/places';
import { FoodModel } from './FoodModel';

/** O pedido: na mesa da recepção ele é pego; dentro do apartamento, comido. */
export function PlacedFood({ at }: { at: Placed }) {
  const ref = useRef<Group>(null);
  useInteractable(ref, {
    label: () => {
      if (useGame.getState().held) return null;
      return inApartment(at.pos) ? 'Comer' : 'Pegar o iFood';
    },
    use: () => {
      const s = useGame.getState();
      if (inApartment(at.pos)) s.eat();
      else s.pick('food');
    },
  });
  return (
    <group ref={ref} position={at.pos} rotation={[0, at.rotY, 0]}>
      <FoodModel />
    </group>
  );
}
