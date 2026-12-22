import type { GameState } from '../../game/slices/types';

type Hint = [keys: string[], action: string];
type State = Pick<GameState, 'phase' | 'noteRead' | 'modal' | 'seat' | 'caseOpened'>;

/** Keys that do something right now. */
export function hintsFor(s: State, captured: boolean): Hint[] {
  if (captured) return [[['Esc'], 'Pause']];
  if (s.modal === 'phone') return [[['C'], 'Put the phone away']];
  if (s.modal) return [];
  const board: Hint[] = s.caseOpened ? [[['Tab'], 'Case board']] : [];
  if (s.seat) return [[['E'], 'Stand up'], ...board];
  const walk: Hint[] = s.phase === 'box' && !s.noteRead ? [[['W', 'A', 'S', 'D'], 'Walk'], [['Shift'], 'Run']] : [];
  return [...walk, [['C'], 'Phone'], ...board];
}
