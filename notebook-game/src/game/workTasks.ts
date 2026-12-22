// The work minigames that pop up during the shift, one at a time (screens in src/arcade).
export type WorkTaskId = 'inbox' | 'sprint' | 'sheet';

export const WORK_TASK_IDS: WorkTaskId[] = ['inbox', 'sprint', 'sheet'];

// Game minutes between sitting down (or delivering) and the next popup.
export const TASK_GAP = 15;

export function shuffleTasks(): WorkTaskId[] {
  const ids = [...WORK_TASK_IDS];
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  return ids;
}
