import { create } from 'zustand';
import type { GameState } from './slices/types';
import { createDoorsSlice } from './slices/doors';
import { createElevatorSlice } from './slices/elevator';
import { createItemsSlice } from './slices/items';
import { createDaySlice } from './slices/day';
import { createUiSlice } from './slices/ui';
import { createConsoleSlice } from './slices/console';
import { createOsSlice } from './slices/os';
import { createMenuSlice } from './slices/menu';
import { createMoneySlice } from './slices/money';
import { createWorkSlice } from './slices/work';
import { createCaseSlice } from './slices/case';
import { createBoardSlice } from './slices/board';
import { createGraphicsSlice } from './slices/graphics';
import { createSoundSlice } from './slices/sound';

export const useGame = create<GameState>()((...a) => ({
  ...createDoorsSlice(...a),
  ...createElevatorSlice(...a),
  ...createItemsSlice(...a),
  ...createDaySlice(...a),
  ...createUiSlice(...a),
  ...createConsoleSlice(...a),
  ...createOsSlice(...a),
  ...createMenuSlice(...a),
  ...createMoneySlice(...a),
  ...createWorkSlice(...a),
  ...createCaseSlice(...a),
  ...createBoardSlice(...a),
  ...createGraphicsSlice(...a),
  ...createSoundSlice(...a),
}));
