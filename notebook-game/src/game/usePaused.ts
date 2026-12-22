import { debugParams } from './debugParams';
import { useGame } from './store';
import type { GameState } from './slices/types';

/** A game is on but the mouse is free: Esc or Tab stopped it. The clock, the minigames and the player wait. */
export const isPaused = (s: Pick<GameState, 'playing' | 'locked' | 'menuScreen'>) => s.playing && !s.locked && !s.menuScreen && !debugParams.shot;

export const usePaused = () => useGame(isPaused);
