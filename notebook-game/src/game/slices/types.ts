import type { StateCreator } from 'zustand';
import type { DoorsSlice } from './doors';
import type { ElevatorSlice } from './elevator';
import type { ItemsSlice } from './items';
import type { DaySlice } from './day';
import type { UiSlice } from './ui';
import type { ConsoleSlice } from './console';

export type GameState = DoorsSlice & ElevatorSlice & ItemsSlice & DaySlice & UiSlice & ConsoleSlice;
export type Slice<T> = StateCreator<GameState, [], [], T>;
