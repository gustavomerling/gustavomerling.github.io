// Day phases and the game clock (minutes since 00:00).
export type Phase = 'box' | 'coffee' | 'work' | 'order' | 'food' | 'investigate' | 'sleep';

export const CLOCK = {
  wake: 8 * 60,
  workEnd: 18 * 60,
  midnight: 24 * 60,
  // Game minutes per real second. A task round lasts at most 50 s, so the three always fit in the shift;
  // while the rules or the result of a task are on screen the clock waits.
  workRate: (10 * 60) / 120,
  taskRate: 3.4,
  nightRate: 1,
  // With every task delivered the rest of the shift flies by.
  idleRate: 200,
  // Reading a new clue eats this much of the night, always leaving `lastRead` to finish it.
  clueCost: 75,
  lastRead: 20,
} as const;

// Seconds until the courier leaves the order in the lobby.
export const FOOD_DELAY = 4;

function pad(n: number) {
  return String(n).padStart(2, '0');
}

export function formatClock(minutes: number, seconds = false) {
  const total = Math.floor(minutes * 60);
  const h = Math.floor(total / 3600) % 24;
  const m = Math.floor(total / 60) % 60;
  const s = total % 60;
  return seconds ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(h)}:${pad(m)}`;
}

// Card text, in the voice of the missing person. Updated by the generated story.
export const NOTE = {
  lines: [
    'If this box reached you, it is because I could not come back.',
    'Only you can open what is inside. Do not tell anyone.',
    'Remember that We Were Happy At That Old Site.',
  ],
  sign: 'Marina',
  // Uppercase initials of the phrase.
  password: 'LFFNSA',
};

// Updates the note with the generated story.
export function updateNote(lines: string[], sign: string, password: string) {
  NOTE.lines = lines;
  NOTE.sign = sign;
  NOTE.password = password;
}
