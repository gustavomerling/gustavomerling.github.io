import { CLOCK, FOOD_DELAY, type Phase } from '../routine';
import { FOOD_SPOT, WAKE, type SeatId } from '../places';
import { playerBridge } from '../../player/playerBridge';
import type { Slice } from './types';

export interface DaySlice {
  day: number;
  phase: Phase;
  /** Relógio do jogo, em minutos desde 00h. */
  minutes: number;
  /** Sentado na frente de um notebook. */
  seat: SeatId | null;
  sit: (id: SeatId) => void;
  standUp: () => void;
  /** Chamado a cada quadro: o tempo só anda sentado no notebook certo. */
  tick: (dt: number) => void;
  openBox: () => void;
  takeCoffee: () => void;
  drinkCoffee: () => void;
  orderFood: () => void;
  eat: () => void;
  sleep: () => void;
}

const later = (s: number, fn: () => void) => setTimeout(fn, s * 1000);

export const createDaySlice: Slice<DaySlice> = (set, get) => ({
  day: 1,
  phase: 'box',
  minutes: CLOCK.wake,
  seat: null,

  sit: (seat) => {
    const osProfile = seat === 'work' ? 'work' : 'case';
    if (get().osProfile !== osProfile) get().setOsProfile(osProfile);
    set({ seat });
  },
  standUp: () => set({ seat: null }),

  tick: (dt) => {
    const { phase, seat, minutes, showToast } = get();
    if (phase === 'work' && seat === 'work') {
      const m = Math.min(minutes + dt * CLOCK.workRate, CLOCK.workEnd);
      if (m < CLOCK.workEnd) return set({ minutes: m });
      set({ minutes: m, phase: 'order', seat: null });
      showToast('Fim do expediente. Hora de pedir um iFood.');
    } else if (phase === 'investigate' && seat === 'case') {
      const m = Math.min(minutes + dt * CLOCK.nightRate, CLOCK.midnight);
      if (m < CLOCK.midnight) return set({ minutes: m });
      set({ minutes: m, phase: 'sleep' });
      showToast('Meia-noite. Hora de dormir.');
    }
  },

  openBox: () => {
    set((s) => {
      const placed = { ...s.placed };
      delete placed.box;
      return { placed, caseLaptop: true, phase: 'coffee' };
    });
    get().showToast('Um notebook trancado. Foi para a escrivaninha.');
  },

  takeCoffee: () => set({ held: 'coffee' }),
  drinkCoffee: () => {
    set({ held: null, phase: 'work' });
    get().showToast('Agora, trabalhar.');
  },

  orderFood: () => {
    if (get().phase !== 'order') return;
    set({ phase: 'food' });
    const day = get().day;
    later(FOOD_DELAY, () => {
      if (get().day !== day || get().phase !== 'food') return;
      set((s) => ({ placed: { ...s.placed, food: FOOD_SPOT } }));
      get().showToast('O iFood chegou na recepção.');
    });
  },

  eat: () => {
    set((s) => {
      const placed = { ...s.placed };
      delete placed.food;
      return { placed, phase: 'investigate' };
    });
    get().showToast('Hora de investigar.');
  },

  sleep: () => {
    const next = get().day + 1;
    set({ fade: `Dia ${next}`, seat: null });
    later(1.4, () => {
      set((s) => {
        const placed = { ...s.placed };
        delete placed.food;
        return { day: next, phase: 'coffee', minutes: CLOCK.wake, held: null, placed };
      });
      playerBridge.teleportTo(WAKE.pos, WAKE.yawDeg);
    });
    later(2.8, () => set({ fade: null }));
  },
});
