import { create } from 'zustand';
import type { GameState } from './slices/types';
import { createDoorsSlice } from './slices/doors';
import { createElevatorSlice } from './slices/elevator';
import { createItemsSlice } from './slices/items';
import { createDaySlice } from './slices/day';
import { createUiSlice } from './slices/ui';

export const useGame = create<GameState>()((...a) => ({
  ...createDoorsSlice(...a),
  ...createElevatorSlice(...a),
  ...createItemsSlice(...a),
  ...createDaySlice(...a),
  ...createUiSlice(...a),
}));
