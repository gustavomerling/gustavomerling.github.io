import type { StateCreator } from 'zustand';
import type { DoorsSlice } from './doors';
import type { ElevatorSlice } from './elevator';
import type { BoxSlice } from './box';
import type { UiSlice } from './ui';

export type GameState = DoorsSlice & ElevatorSlice & BoxSlice & UiSlice;
export type Slice<T> = StateCreator<GameState, [], [], T>;
