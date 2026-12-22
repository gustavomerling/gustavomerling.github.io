import { BOX_START, inApartment, type Placed, type Vec3 } from '../places';
import { clueApp, storyClues } from '../clues';
import type { Slice } from './types';

// What can go in the hand.
export type ItemId = 'box' | 'note' | 'coffee' | 'food';

export interface ItemsSlice {
  held: ItemId | null;
  placed: Partial<Record<ItemId, Placed>>;
  // The note already left the box (read when placing the box inside the apartment).
  noteRead: boolean;
  // The notebook that came in the box is already on the desk.
  caseLaptop: boolean;
  pick: (id: ItemId) => void;
  // Puts the held item at `pos`. With `wall`, sticks to the wall.
  place: (pos: Vec3, rotY: number, wall?: [number, number]) => void;
  closeNote: () => void;
}

function without<T extends object, K extends keyof T>(o: T, k: K): T {
  const c = { ...o };
  delete c[k];
  return c;
}

export const createItemsSlice: Slice<ItemsSlice> = (set, get) => ({
  held: null,
  placed: { box: BOX_START },
  noteRead: false,
  caseLaptop: false,
  pick: (id) => {
    if (get().held) return;
    set((s) => ({ held: id, placed: without(s.placed, id) }));
  },
  place: (pos, rotY, wall) => {
    const { held, noteRead } = get();
    if (!held) return;
    set((s) => ({ held: null, placed: { ...s.placed, [held]: { pos, rotY, wall } } }));
    // First time the box enters the apartment: the note falls and is read.
    if (held === 'box' && !noteRead && inApartment(pos)) set({ noteRead: true, modal: 'note' });
  },
  closeNote: () => {
    const { held, placed, caseOpened } = get();
    // The first time, the note turns the box into a case: who is missing and what to find out.
    set({ modal: caseOpened ? null : 'case' });
    get().openCase();
    // What came printed in the box counts as read.
    for (const clue of storyClues(get().currentStory)) if (clueApp(clue) === 'box') get().findClue(clue.id);
    if (!held && !placed.note) set({ held: 'note' });
  },
});
