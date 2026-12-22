// How the game works, in the words of the introduction, the HUD and the pause screen.
import type { Phase } from './routine';

export type StepId = 'coffee' | 'work' | 'dinner' | 'investigate' | 'sleep';

export interface DayStep {
  id: StepId;
  label: string;
  what: string;
  phases: Phase[];
}

/** One day, in order. */
export const DAY_STEPS: DayStep[] = [
  { id: 'coffee', label: 'Coffee', what: 'It starts the day.', phases: ['coffee'] },
  { id: 'work', label: 'Work', what: 'Three tasks on your notebook. The better you do, the more you earn.', phases: ['work'] },
  { id: 'dinner', label: 'Dinner', what: 'Order it on your phone and get it downstairs. Without dinner you cannot stay awake.', phases: ['order', 'food'] },
  { id: 'investigate', label: 'Investigate', what: 'Search the notebook that came in the box until you fall asleep.', phases: ['investigate'] },
  { id: 'sleep', label: 'Sleep', what: 'The police answer your report in the morning. Then it starts again.', phases: ['sleep'] },
];

export const GOAL = 'You solve the case when the police confirm every answer in your report.';

/** From a clue to the report. */
export const CASE_STEPS: [string, string][] = [
  ['Read', 'Open the apps of the received notebook and look for what does not fit.'],
  ['Pin', 'Click a highlighted word, or the pin of a document, to put it on the case board.'],
  ['Connect', 'On the board, connect each note to the question it answers.'],
  ['Report', 'File the answers in the Report app, on your phone. Then sleep.'],
];

export const CONTROLS: [keys: string[], action: string][] = [
  [['W', 'A', 'S', 'D'], 'Walk'],
  [['Shift'], 'Run'],
  [['Mouse'], 'Look, and click on screens'],
  [['E'], 'Use, pick up, sit, stand up'],
  [['C'], 'Phone'],
  [['Tab'], 'Case board'],
  [['Esc'], 'Pause'],
];
