import { useFrame } from '@react-three/fiber';
import { setNight } from '../models/slotMaterials';
import { skyNow } from '../sky/skyState';

// Turns on the windows, shops and street lamps of the models when it gets dark.
export function NightLights() {
  useFrame(() => setNight(Math.max(0, 1 - skyNow.day * 1.6)));
  return null;
}
