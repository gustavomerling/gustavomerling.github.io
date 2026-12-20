import { useFrame } from '@react-three/fiber';
import { useGame } from '../../game/store';

// Makes the game clock tick (only when the phase allows).
export function ClockTicker() {
  useFrame((_, dt) => useGame.getState().tick(Math.min(dt, 0.1)));
  return null;
}
