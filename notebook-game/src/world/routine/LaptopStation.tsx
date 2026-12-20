import { useRef } from 'react';
import type { Group } from 'three';
import { useGame } from '../../game/store';
import { LAPTOPS, LAPTOP_YAW, type SeatId } from '../../game/places';
import { useInteractable } from '../../interaction/useInteractable';
import { LaptopModel } from './LaptopModel';
import { LaptopScreen } from './LaptopScreen';
import { laptopLabel } from './labels';

// Notebook on the desk: E sits in front of it, it opens and shows the screen.
export function LaptopStation({ id }: { id: SeatId }) {
  const ref = useRef<Group>(null);
  const seated = useGame((s) => s.seat === id);
  useInteractable(ref, { label: () => laptopLabel(id), use: () => useGame.getState().sit(id) });
  return (
    <group ref={ref} position={LAPTOPS[id]} rotation={[0, LAPTOP_YAW, 0]}>
      <LaptopModel open={seated}>{seated && <LaptopScreen id={id} />}</LaptopModel>
    </group>
  );
}
