import { useMemo, useRef } from 'react';
import type { Group } from 'three';
import { useGame } from '../../game/store';
import { useInteractable } from '../../interaction/useInteractable';
import type { Placed } from '../../game/places';
import { NoteModel } from './NoteModel';
import { wallQuat } from './wallQuat';

/** O bilhete grudado na parede ou deixado numa superfície. E relê. */
export function PlacedNote({ at }: { at: Placed }) {
  const ref = useRef<Group>(null);
  useInteractable(ref, { label: () => 'Ler o bilhete', use: () => useGame.getState().setModal('note') });
  const quat = useMemo(() => (at.wall ? wallQuat(at.wall[0], at.wall[1]) : undefined), [at.wall]);
  return (
    <group ref={ref} position={at.pos} quaternion={quat} rotation={quat ? undefined : [0, at.rotY, 0]}>
      <NoteModel />
    </group>
  );
}
