import { create } from 'zustand';
import type { GameState } from './slices/types';
import { createDoorsSlice } from './slices/doors';
import { createElevatorSlice } from './slices/elevator';
import { createBoxSlice } from './slices/box';
import { createUiSlice } from './slices/ui';

export const useGame = create<GameState>()((...a) => ({
  ...createDoorsSlice(...a),
  ...createElevatorSlice(...a),
  ...createBoxSlice(...a),
  ...createUiSlice(...a),
}));
