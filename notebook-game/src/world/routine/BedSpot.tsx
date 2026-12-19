import { useRef } from 'react';
import type { Mesh } from 'three';
import { useGame } from '../../game/store';
import { BED_SPOT } from '../../game/places';
import { useInteractable } from '../../interaction/useInteractable';
import { Hotspot } from '../parts/Hotspot';
import { bedLabel } from './labels';

/** A cama responde ao E na hora de dormir. */
export function BedSpot() {
  const ref = useRef<Mesh>(null);
  useInteractable(ref, { label: bedLabel, use: () => useGame.getState().sleep() });
  return <Hotspot ref={ref} center={BED_SPOT.center} size={BED_SPOT.size} />;
}
