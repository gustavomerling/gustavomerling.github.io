import type { Slice } from './types';

export interface UiSlice {
  locked: boolean;
  prompt: string | null;
  toast: { text: string; id: number } | null;
  setLocked: (v: boolean) => void;
  setPrompt: (v: string | null) => void;
  showToast: (text: string) => void;
}

export const createUiSlice: Slice<UiSlice> = (set, get) => ({
  locked: false,
  prompt: null,
  toast: null,
  setLocked: (locked) => set({ locked }),
  setPrompt: (prompt) => {
    if (get().prompt !== prompt) set({ prompt });
  },
  showToast: (text) => set({ toast: { text, id: Date.now() } }),
});
