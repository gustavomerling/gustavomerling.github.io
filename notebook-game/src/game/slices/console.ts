import type { Slice } from './types';

export interface ConsoleSlice {
  /** Console aberto (tecla '). */
  consoleOpen: boolean;
  /** Jogador sem gravidade e sem colisão (comando noclip). */
  noclip: boolean;
  /** Libera notebooks fora da rotina (comando noroutine). */
  noroutine: boolean;
  consoleLog: string[];
  setConsoleOpen: (open: boolean) => void;
  runCommand: (raw: string) => void;
}

export const createConsoleSlice: Slice<ConsoleSlice> = (set, get) => ({
  consoleOpen: false,
  noclip: false,
  noroutine: false,
  consoleLog: ['Digite "noclip" para voar ou "noroutine" para usar notebooks livremente.'],

  setConsoleOpen: (consoleOpen) => set({ consoleOpen }),

  runCommand: (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'noclip') {
      const noclip = !get().noclip;
      set((s) => ({
        noclip,
        consoleLog: [...s.consoleLog, `> ${cmd}`, noclip ? 'noclip ativado' : 'noclip desativado'],
      }));
      return;
    }
    if (cmd === 'noroutine') {
      const noroutine = !get().noroutine;
      set((s) => ({
        noroutine,
        consoleLog: [...s.consoleLog, `> ${cmd}`, noroutine ? 'noroutine ativado (notebooks livres)' : 'noroutine desativado'],
      }));
      return;
    }
    set((s) => ({ consoleLog: [...s.consoleLog, `> ${raw}`, `comando desconhecido: ${raw}`] }));
  },
});
