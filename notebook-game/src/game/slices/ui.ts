import type { Slice } from './types';

export type Modal = 'note' | 'phone';

export interface UiSlice {
  locked: boolean;
  prompt: string | null;
  toast: { text: string; id: number } | null;
  // Note or phone open in front of the player: locks walking and E goes to it.
  modal: Modal | null;
  // Black screen with a text (day change).
  fade: string | null;
  setLocked: (v: boolean) => void;
  setPrompt: (v: string | null) => void;
  showToast: (text: string) => void;
  setModal: (m: Modal | null) => void;
}

export const createUiSlice: Slice<UiSlice> = (set, get) => ({
  locked: false,
  prompt: null,
  toast: null,
  modal: null,
  fade: null,
  setLocked: (locked) => set({ locked }),
  setPrompt: (prompt) => {
    if (get().prompt !== prompt) set({ prompt });
  },
  showToast: (text) => set({ toast: { text, id: Date.now() } }),
  setModal: (modal) => set({ modal }),
});
