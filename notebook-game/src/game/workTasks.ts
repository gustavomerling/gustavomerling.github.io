// The three work games that pop up during the shift, one at a time.
export type WorkTaskId = 'sheet' | 'mail' | 'files';

export const WORK_TASKS: Record<WorkTaskId, { title: string; brief: string }> = {
  sheet: { title: 'Close the spreadsheet', brief: 'Fill in the blanks and check the sheet.' },
  mail: { title: 'Answer the inbox', brief: 'Reply to the pending emails.' },
  files: { title: 'Sort the files', brief: 'Click a file, then the folder it belongs to.' },
};

// Game minutes between sitting down (or delivering) and the next popup.
export const TASK_GAP = 15;

export function shuffleTasks(): WorkTaskId[] {
  const ids = Object.keys(WORK_TASKS) as WorkTaskId[];
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  return ids;
}
