import type { Slice } from './types';

export interface DoorsSlice {
  openDoors: Record<string, boolean>;
  toggleDoor: (id: string) => void;
}

export const createDoorsSlice: Slice<DoorsSlice> = (set) => ({
  openDoors: {},
  toggleDoor: (id) => set((s) => ({ openDoors: { ...s.openDoors, [id]: !s.openDoors[id] } })),
});
