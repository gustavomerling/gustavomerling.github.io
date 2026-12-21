/**
 * Deadlines events and month-grid logic. Events mirror the calendar already
 * used by the Legacy Browser browser site (src/os/data/sites.ts); the demo
 * "today" is 2026-03-14, the day of the important meeting.
 */

export interface SchedEvent {
  id: string;
  /** ISO date, yyyy-mm-dd. */
  date: string;
  title: string;
  time: string;
  place?: string;
  note?: string;
}

export const SCHED_TODAY = '2026-03-14';

export const SCHED_EVENTS: SchedEvent[] = [
  {
    id: 'e1',
    date: '2026-03-12',
    title: 'Meeting with Henrique Salles',
    time: '09:00',
    place: 'Central Office',
  },
  {
    id: 'e2',
    date: '2026-03-14',
    title: 'Important meeting',
    time: '21:00 – 22:00',
    note: 'Confidential matter. Do not comment.',
  },
  {
    id: 'e3',
    date: '2026-03-15',
    title: 'Flight to Lisbon',
    time: '06:40',
    place: 'International Airport',
    note: 'Ticket confirmed.',
  },
];

export function eventsOn(iso: string): SchedEvent[] {
  return SCHED_EVENTS.filter((e) => e.date === iso);
}

export function isoOf(year: number, month: number, day: number): string {
  const mm = String(month + 1).padStart(2, '0');
  const dd = String(day).padStart(2, '0');
  return `${year}-${mm}-${dd}`;
}

/** Monday-first month grid: weeks of day numbers, null for padding. */
export function monthGrid(year: number, month: number): (number | null)[][] {
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7; // Mon = 0
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);
  const weeks: (number | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

export const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
