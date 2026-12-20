import type { Slice } from './types';

export interface ConsoleSlice {
  // Console open (key ').
  consoleOpen: boolean;
  // Player without gravity and collision (noclip command).
  noclip: boolean;
  // Unlocks notebooks outside the routine (noroutine command).
  noroutine: boolean;
  consoleLog: string[];
  setConsoleOpen: (open: boolean) => void;
  runCommand: (raw: string) => void;
}

export const createConsoleSlice: Slice<ConsoleSlice> = (set, get) => ({
  consoleOpen: false,
  noclip: false,
  noroutine: false,
  consoleLog: ['Type "noclip" to fly or "noroutine" to use notebooks freely.'],

  setConsoleOpen: (consoleOpen) => set({ consoleOpen }),

  runCommand: (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'noclip') {
      const noclip = !get().noclip;
      set((s) => ({
        noclip,
        consoleLog: [...s.consoleLog, `> ${cmd}`, noclip ? 'noclip enabled' : 'noclip disabled'],
      }));
      return;
    }
    if (cmd === 'noroutine') {
      const noroutine = !get().noroutine;
      set((s) => ({
        noroutine,
        consoleLog: [...s.consoleLog, `> ${cmd}`, noroutine ? 'noroutine enabled (notebooks free)' : 'noroutine disabled'],
      }));
      return;
    }
    set((s) => ({ consoleLog: [...s.consoleLog, `> ${raw}`, `unknown command: ${raw}`] }));
  },
});
