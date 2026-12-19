import type { Slice } from './types';

export interface BoxSlice {
  box: { carried: boolean; pos: [number, number, number]; rotY: number };
  pickBox: () => void;
  placeBox: (pos: [number, number, number], rotY: number) => void;
}

// No primeiro dia a caixa espera no corredor, em frente à porta do apartamento.
export const createBoxSlice: Slice<BoxSlice> = (set) => ({
  box: { carried: false, pos: [2.5, 9, 0.55], rotY: 0.15 },
  pickBox: () => set((s) => ({ box: { ...s.box, carried: true } })),
  placeBox: (pos, rotY) => set({ box: { carried: false, pos, rotY } }),
});
