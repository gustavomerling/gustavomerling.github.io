import { useGame } from '../../game/store';
import type { SeatId } from '../../game/places';

// What E shows at each point of the routine. null = does not respond now (and the surface accepts items).

export function laptopLabel(id: SeatId): string | null {
  const s = useGame.getState();
  if (s.held) return null;
  // noroutine: always allows use
  if (s.noroutine) return id === 'work' ? 'Work' : 'Investigate';
  if (id === 'work') return s.phase === 'work' ? 'Work' : null;
  // Past bedtime only the bed answers.
  return s.phase === 'investigate' ? 'Investigate' : null;
}

export function coffeeLabel(): string | null {
  const s = useGame.getState();
  return s.phase === 'coffee' && !s.held ? 'Grab a coffee' : null;
}

export function bedLabel(): string | null {
  const s = useGame.getState();
  // The night can end early: the report, for one, is only answered in the morning.
  return (s.phase === 'sleep' || s.phase === 'investigate') && !s.held ? 'Sleep' : null;
}
