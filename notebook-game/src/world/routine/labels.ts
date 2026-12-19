import { useGame } from '../../game/store';
import { SCREEN, type SeatId } from '../../game/places';

// O que o E mostra em cada ponto da rotina. null = não responde agora (e a superfície aceita itens).

export function laptopLabel(id: SeatId): string | null {
  const s = useGame.getState();
  if (s.held) return null;
  // noroutine: sempre permite usar
  if (s.noroutine) return id === 'work' ? 'Trabalhar' : 'Investigar';
  if (id === 'work') return s.phase === 'work' ? 'Trabalhar' : null;
  return s.phase === 'investigate' || s.phase === 'sleep' ? 'Investigar' : null;
}

export function coffeeLabel(): string | null {
  const s = useGame.getState();
  return s.phase === 'coffee' && !s.held ? 'Pegar um café' : null;
}

export function bedLabel(): string | null {
  const s = useGame.getState();
  return s.phase === 'sleep' && !s.held ? 'Dormir' : null;
}

/** Escala do <Html transform> da drei: 1 px CSS = distanceFactor / 400 m. */
export const SCREEN_DISTANCE_FACTOR = (400 * SCREEN.w) / SCREEN.px;
