// The minigames of the shift: what each one is, how it is played and which engine runs it.
import type { WorkTaskId } from '../game/workTasks';
import { createInbox } from './inbox/inboxEngine';
import { createSheet } from './sheet/sheetEngine';
import { createSprint } from './sprint/sprintEngine';
import type { CreateEngine } from './types';

export interface ArcadeGame {
  /** Brand of /brands whose icon the window wears. */
  brandId: string;
  title: string;
  how: string;
  tips: string[];
  keys: [keys: string[], action: string][];
  /** What is counted, next to "12 of 15". */
  unit: string;
  /** Text before the numbers (money). */
  prefix?: string;
  lives: string;
  accent: string;
  /** Typing game: the keyboard is all its own, E included. */
  typing?: boolean;
  create: CreateEngine;
}

export const ARCADE: Record<WorkTaskId, ArcadeGame> = {
  inbox: {
    brandId: 'email',
    title: 'Clear the inbox',
    how: 'Type the word on each email to answer it before it lands.',
    tips: ['“coffee” slows everything down.', '“delete all” clears the screen.', 'The boss always writes last.'],
    keys: [
      [['A', '–', 'Z'], 'type the word'],
      [['Backspace'], 'switch emails'],
    ],
    unit: 'answered',
    lives: 'Room in the inbox',
    accent: '#ff5b26',
    typing: true,
    create: createInbox,
  },
  sprint: {
    brandId: 'calendar',
    title: 'Finish the sprint',
    how: 'Bounce the ball on the cards to move them all to Done.',
    tips: ['Urgent cards take their neighbors along.', 'Squares on a card are the hits it still needs.', 'Catch what falls: interns, coffee, more time.'],
    keys: [
      [['Mouse'], 'move'],
      [['Click'], 'launch the ball'],
    ],
    unit: 'done',
    lives: 'Balls left',
    accent: '#2f6be0',
    create: createSprint,
  },
  sheet: {
    brandId: 'spreadsheet',
    title: 'Close the books',
    how: 'Run through the sheet and eat the values until the total closes.',
    tips: ['=SUM takes every value at once.', '#REF! and your own tail hurt.', 'The edges wrap around.'],
    keys: [
      [['W', 'A', 'S', 'D'], 'turn'],
      [['Arrows'], 'also turn'],
    ],
    unit: 'added up',
    prefix: 'R$ ',
    lives: 'Crashes left',
    accent: '#1c9a5b',
    create: createSheet,
  },
};
