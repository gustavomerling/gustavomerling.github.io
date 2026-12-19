import type { Slice } from './types';

export type Modal = 'note' | 'phone';

export interface UiSlice {
  locked: boolean;
  prompt: string | null;
  toast: { text: string; id: number } | null;
  /** Bilhete ou celular aberto na frente do jogador: trava o andar e o E vai para ele. */
  modal: Modal | null;
  /** Tela preta com um texto (troca de dia). */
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
