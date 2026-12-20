import { useGame } from '../../game/store';
import { SCREEN, type SeatId } from '../../game/places';

// What E shows at each point of the routine. null = does not respond now (and the surface accepts items).

export function laptopLabel(id: SeatId): string | null {
  const s = useGame.getState();
  if (s.held) return null;
  // noroutine: always allows use
  if (s.noroutine) return id === 'work' ? 'Work' : 'Investigate';
  if (id === 'work') return s.phase === 'work' ? 'Work' : null;
  return s.phase === 'investigate' || s.phase === 'sleep' ? 'Investigate' : null;
}

export function coffeeLabel(): string | null {
  const s = useGame.getState();
  return s.phase === 'coffee' && !s.held ? 'Grab a coffee' : null;
}

export function bedLabel(): string | null {
  const s = useGame.getState();
  return s.phase === 'sleep' && !s.held ? 'Sleep' : null;
}

// Scale of drei's <Html transform>: 1 CSS px = distanceFactor / 400 m.
export const SCREEN_DISTANCE_FACTOR = (400 * SCREEN.w) / SCREEN.px;
