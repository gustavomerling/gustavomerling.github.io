import { useFrame } from '@react-three/fiber';
import { useGame } from '../../game/store';

/** Faz o relógio do jogo andar (só quando a fase deixa). */
export function ClockTicker() {
  useFrame((_, dt) => useGame.getState().tick(Math.min(dt, 0.1)));
  return null;
}
