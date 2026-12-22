import { useSyncExternalStore } from 'react';
import { isCaptured, onCaptureChange } from './typing';

/** A minigame has the keyboard: hints of E, C and Tab must leave the screen. */
export const useKeyboardCaptured = () => useSyncExternalStore(onCaptureChange, isCaptured);
