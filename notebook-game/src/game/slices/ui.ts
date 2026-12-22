import type { MobileAppId } from '../../mobile/data/apps';
import { lockPointer } from '../pointerLock';
import type { Slice } from './types';

/** Note, phone or the "case opened" card in front of the player: walking stops and the keys go to it. */
export type Modal = 'note' | 'phone' | 'case';
export type ToastKind = 'info' | 'pay' | 'clue' | 'pin' | 'mail';

export interface Toast {
  id: number;
  text: string;
  kind: ToastKind;
}

export interface UiSlice {
  locked: boolean;
  prompt: string | null;
  // Newest last. Each one leaves by itself (ui/hud/Toasts).
  toasts: Toast[];
  modal: Modal | null;
  // Black screen with a text (day change).
  fade: string | null;
  // App the phone should open as soon as it is in the hand.
  phoneRequest: { app: MobileAppId; nonce: number } | null;
  setLocked: (v: boolean) => void;
  setPrompt: (v: string | null) => void;
  showToast: (text: string, kind?: ToastKind) => void;
  dropToast: (id: number) => void;
  setModal: (m: Modal | null) => void;
  // Takes the phone out already on an app, from anywhere (pause screen, notebook).
  openPhoneOn: (app: MobileAppId) => void;
}

const MAX_TOASTS = 3;
let toastId = 0;

export const createUiSlice: Slice<UiSlice> = (set, get) => ({
  locked: false,
  prompt: null,
  toasts: [],
  modal: null,
  fade: null,
  phoneRequest: null,
  setLocked: (locked) => set({ locked }),
  setPrompt: (prompt) => {
    if (get().prompt !== prompt) set({ prompt });
  },
  showToast: (text, kind = 'info') => set((s) => ({ toasts: [...s.toasts.slice(1 - MAX_TOASTS), { id: ++toastId, text, kind }] })),
  dropToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
  setModal: (modal) => set({ modal }),
  openPhoneOn: (app) => {
    set({ seat: null, modal: 'phone', phoneRequest: { app, nonce: Date.now() } });
    lockPointer();
  },
});
