import { useRef } from 'react';
import type { Group } from 'three';
import { useGame } from '../../game/store';
import { COFFEE_MACHINE } from '../../game/places';
import { useInteractable } from '../../interaction/useInteractable';
import { CoffeeMachine } from '../furniture/Gadgets';
import { coffeeLabel } from './labels';

/** Cafeteira da mesa do café: E pega uma xícara. */
export function CoffeeStation() {
  const ref = useRef<Group>(null);
  useInteractable(ref, { label: coffeeLabel, use: () => useGame.getState().takeCoffee() });
  const [w, d] = COFFEE_MACHINE.size;
  return (
    <group ref={ref} position={COFFEE_MACHINE.pos}>
      <CoffeeMachine w={w} d={d} />
    </group>
  );
}
