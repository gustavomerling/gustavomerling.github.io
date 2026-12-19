import { BOX_START, inApartment, type Placed, type Vec3 } from '../places';
import type { Slice } from './types';

/** O que pode ir na mão. */
export type ItemId = 'box' | 'note' | 'coffee' | 'food';

export interface ItemsSlice {
  held: ItemId | null;
  placed: Partial<Record<ItemId, Placed>>;
  /** O bilhete já saiu da caixa (lido ao pôr a caixa dentro do apartamento). */
  noteRead: boolean;
  /** O notebook que veio na caixa já está na escrivaninha. */
  caseLaptop: boolean;
  pick: (id: ItemId) => void;
  /** Põe o item da mão em `pos`. Com `wall`, fica grudado na parede. */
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
    // Primeira vez que a caixa entra no apartamento: o bilhete cai e é lido.
    if (held === 'box' && !noteRead && inApartment(pos)) set({ noteRead: true, modal: 'note' });
  },
  closeNote: () => {
    const { held, placed } = get();
    set({ modal: null });
    if (!held && !placed.note) set({ held: 'note' });
  },
});
