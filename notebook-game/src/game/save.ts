// The save: one slot, written when a game starts and every morning.
import type { GameState } from './slices/types';

const KEY = 'notebook-game-save';
const VERSION = 1;

const SAVED = [
  'currentStory', 'day', 'phase', 'minutes', 'nightEnd', 'placed', 'noteRead', 'caseLaptop', 'caseUnlocked',
  'balance', 'ledger', 'cluesFound', 'cluesOpen', 'reportDraft', 'reportPending', 'reportResults',
  'pins', 'links', 'caseOpened',
] as const satisfies readonly (keyof GameState)[];

export type SaveData = Pick<GameState, (typeof SAVED)[number]>;

export function writeSave(state: GameState) {
  try {
    const data = Object.fromEntries(SAVED.map((k) => [k, state[k]]));
    localStorage.setItem(KEY, JSON.stringify({ version: VERSION, data }));
  } catch {
    // Without storage there is no Continue.
  }
}

export function readSave(): SaveData | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const { version, data } = JSON.parse(raw) as { version: number; data: SaveData };
    if (version !== VERSION || !data.currentStory) return null;
    // Saves from before the board: the case is already open, with only the note on it.
    if (data.noteRead && !data.pins) return { ...data, caseOpened: true, links: [], pins: [{ id: 'clue:letter', x: 44, y: 280 }] };
    return data;
  } catch {
    return null;
  }
}

export function clearSave() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // Nothing to clear.
  }
}
