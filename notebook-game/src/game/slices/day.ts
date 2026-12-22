import { CLOCK, FOOD_DELAY, formatClock, type Phase } from '../routine';
import { FOOD_SPOT, WAKE, type SeatId } from '../places';
import { playerBridge } from '../../player/playerBridge';
import { nightBonus } from '../economy';
import { writeSave } from '../save';
import type { Slice } from './types';

export interface DaySlice {
  day: number;
  phase: Phase;
  // Game clock, in minutes since 00:00.
  minutes: number;
  // When the player drops with sleep: midnight, or later after a good dinner.
  nightEnd: number;
  // Seated in front of a notebook.
  seat: SeatId | null;
  sit: (id: SeatId) => void;
  standUp: () => void;
  // Called every frame: time only advances when seated at the right notebook.
  tick: (dt: number) => void;
  openBox: () => void;
  takeCoffee: () => void;
  drinkCoffee: () => void;
  // Pays for dinner and calls the courier. false = not now or not enough money.
  orderFood: (total: number, restaurant: string) => boolean;
  eat: () => void;
  sleep: () => void;
}

const later = (s: number, fn: () => void) => setTimeout(fn, s * 1000);

export const createDaySlice: Slice<DaySlice> = (set, get) => ({
  day: 1,
  phase: 'box',
  minutes: CLOCK.wake,
  nightEnd: CLOCK.midnight,
  seat: null,

  sit: (seat) => {
    const osProfile = seat === 'work' ? 'work' : 'case';
    if (get().osProfile !== osProfile) get().setOsProfile(osProfile);
    set({ seat });
  },
  // A round left in the middle starts over when the player sits down again.
  standUp: () => set({ seat: null, workPlaying: false }),

  tick: (dt) => {
    const { phase, seat, minutes, nightEnd, workIndex, workTasks, workOpen, workPlaying, showToast } = get();
    if (phase === 'work' && seat === 'work') {
      if (workOpen) return workPlaying ? set({ minutes: Math.min(minutes + dt * CLOCK.taskRate, CLOCK.workEnd - 1) }) : undefined;
      const rate = workIndex >= workTasks.length ? CLOCK.idleRate : CLOCK.workRate;
      const m = minutes + dt * rate;
      if (m >= CLOCK.workEnd) return get().endShift();
      set({ minutes: m });
      get().openDueTask(m);
    } else if (phase === 'investigate' && seat === 'case') {
      const m = Math.min(minutes + dt * CLOCK.nightRate, nightEnd);
      if (m < nightEnd) return set({ minutes: m });
      set({ minutes: m, phase: 'sleep', seat: null });
      showToast('You cannot keep your eyes open. Go to bed.');
    }
  },

  openBox: () => {
    set((s) => {
      const placed = { ...s.placed };
      delete placed.box;
      return { placed, caseLaptop: true, phase: 'coffee' };
    });
    get().showToast('A locked notebook. It is on your desk now.');
  },

  takeCoffee: () => set({ held: 'coffee' }),
  drinkCoffee: () => {
    set({ held: null, phase: 'work' });
    get().startShift();
  },

  orderFood: (total, restaurant) => {
    if (get().phase !== 'order' || !get().spend('Takeout', restaurant, total)) return false;
    set({ phase: 'food', nightEnd: CLOCK.midnight + nightBonus(total) });
    const day = get().day;
    later(FOOD_DELAY, () => {
      if (get().day !== day || get().phase !== 'food') return;
      set((s) => ({ placed: { ...s.placed, food: FOOD_SPOT } }));
      get().showToast('Dinner arrived at the reception, downstairs.', 'mail');
    });
    return true;
  },

  eat: () => {
    set((s) => {
      const placed = { ...s.placed };
      delete placed.food;
      return { placed, phase: 'investigate' };
    });
    get().showToast(`Good dinner. You can stay awake until ${formatClock(get().nightEnd)}.`);
  },

  sleep: () => {
    if (get().fade) return;
    const next = get().day + 1;
    set({ fade: `Day ${next}`, seat: null });
    later(1.4, () => {
      set((s) => {
        const placed = { ...s.placed };
        delete placed.food;
        return { day: next, phase: 'coffee', minutes: CLOCK.wake, nightEnd: CLOCK.midnight, held: null, placed };
      });
      playerBridge.teleportTo(WAKE.pos, WAKE.yawDeg);
    });
    later(2.8, () => {
      const answered = get().reportPending !== null;
      const closed = get().answerReport(next);
      set({ fade: null, ...(closed ? { menuScreen: 'ending' as const } : {}) });
      if (closed) return document.exitPointerLock?.();
      if (answered) {
        const { correct, total } = get().reportResults[0];
        get().showToast(`The precinct answered: ${correct} of ${total} facts confirmed.`, 'mail');
      }
      writeSave(get());
    });
  },
});
