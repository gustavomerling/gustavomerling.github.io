import type { StateCreator } from 'zustand';
import type { DoorsSlice } from './doors';
import type { ElevatorSlice } from './elevator';
import type { ItemsSlice } from './items';
import type { DaySlice } from './day';
import type { UiSlice } from './ui';
import type { ConsoleSlice } from './console';
import type { OsSlice } from './os';
import type { MenuSlice } from './menu';
import type { MoneySlice } from './money';
import type { WorkSlice } from './work';
import type { CaseSlice } from './case';
import type { BoardSlice } from './board';
import type { GraphicsSlice } from './graphics';
import type { SoundSlice } from './sound';

export type GameState = DoorsSlice &
  ElevatorSlice &
  ItemsSlice &
  DaySlice &
  UiSlice &
  ConsoleSlice &
  OsSlice &
  MenuSlice &
  MoneySlice &
  WorkSlice &
  CaseSlice &
  BoardSlice &
  GraphicsSlice &
  SoundSlice;
export type Slice<T> = StateCreator<GameState, [], [], T>;
