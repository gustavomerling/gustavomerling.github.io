import { useFrame } from '@react-three/fiber';
import { useGame } from '../../game/store';
import { isPaused } from '../../game/usePaused';

// Makes the game clock tick: only when the phase allows, and never while paused.
export function ClockTicker() {
  useFrame((_, dt) => {
    const s = useGame.getState();
    if (!isPaused(s)) s.tick(Math.min(dt, 0.1));
  });
  return null;
}
