import { BASE_PAY, formatMoney, taskPay } from '../economy';
import { CLOCK } from '../routine';
import { shuffleTasks, TASK_GAP, type WorkTaskId } from '../workTasks';
import type { Slice } from './types';

export interface WorkSlice {
  // Order of today's tasks: each one shows up once per shift.
  workTasks: WorkTaskId[];
  // Task on screen now, or the next one to pop up.
  workIndex: number;
  workOpen: boolean;
  // A round is being played: only then the clock runs during a task.
  workPlaying: boolean;
  // Pay already earned per delivered task.
  workPay: number[];
  // Clock minute at which the next task pops up.
  workNextAt: number;
  startShift: () => void;
  openDueTask: (minutes: number) => void;
  setWorkPlaying: (playing: boolean) => void;
  // `score` from 0 to 1.
  deliverTask: (score: number) => void;
  endShift: () => void;
}

export const createWorkSlice: Slice<WorkSlice> = (set, get) => ({
  workTasks: shuffleTasks(),
  workIndex: 0,
  workOpen: false,
  workPlaying: false,
  workPay: [],
  workNextAt: CLOCK.wake + TASK_GAP,

  startShift: () =>
    set({ workTasks: shuffleTasks(), workIndex: 0, workOpen: false, workPlaying: false, workPay: [], workNextAt: CLOCK.wake + TASK_GAP }),

  openDueTask: (minutes) => {
    const { workOpen, workIndex, workTasks, workNextAt } = get();
    if (!workOpen && workIndex < workTasks.length && minutes >= workNextAt) set({ workOpen: true });
  },

  setWorkPlaying: (workPlaying) => set({ workPlaying }),

  deliverTask: (score) => {
    if (!get().workOpen) return;
    const pay = taskPay(score);
    set((s) => ({
      workOpen: false,
      workPlaying: false,
      workIndex: s.workIndex + 1,
      workPay: [...s.workPay, pay],
      workNextAt: s.minutes + TASK_GAP,
    }));
    get().showToast(`Task delivered: +${formatMoney(pay)}`, 'pay');
  },

  endShift: () => {
    const { workPay, workTasks, earn, showToast } = get();
    const total = BASE_PAY + workPay.reduce((a, b) => a + b, 0);
    set({ phase: 'order', seat: null, minutes: CLOCK.workEnd, workOpen: false, workPlaying: false });
    earn(`Shift pay (${workPay.length} of ${workTasks.length} tasks)`, 'Legacy payroll', total);
    showToast(`End of shift. You earned ${formatMoney(total)}.`, 'pay');
  },
});
