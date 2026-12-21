/**
 * Forum (Daily Leak) forum content: topics, replies and the monthly press
 * code that opens the locked posts.
 */

export type PlazaCategory = 'News' | 'Crime' | 'City' | 'Tips' | 'Off-topic';

export const PLAZA_CATEGORIES: PlazaCategory[] = ['News', 'Crime', 'City', 'Tips', 'Off-topic'];

/** This month's press code — printed on today's Headlines front page as a date. */
export const PLAZA_PRESS_CODE = '0314';

export interface PlazaReply {
  id: string;
  author: string;
  time: string;
  body: string;
  likes?: number;
}

export interface PlazaTopic {
  id: string;
  category: PlazaCategory;
  title: string;
  author: string;
  time: string;
  views: number;
  pinned?: boolean;
  /** Locked posts open only with the monthly press code. */
  locked?: boolean;
  /** Short line shown in the topic list while the post is locked. */
  teaser: string;
  body: string[];
  thread: PlazaReply[];
}

export const PLAZA_TOPICS: PlazaTopic[] = [
  {
    id: 't-press',
    category: 'News',
    title: 'Press credentials — this month’s code',
    author: 'mod_forum',
    time: '03/01',
    views: 4201,
    pinned: true,
    teaser: 'Locked desks open with the monthly press code.',
    body: [
      'Forum opens its locked desks with a monthly press code. This month’s code is the edition date on today’s Headlines front page — digits only, no slashes: 0314.',
      'Do not paste the code into replies. The mods close those threads.',
    ],
    thread: [
      {
        id: 'r1',
        author: 'mod_forum',
        time: '03/01',
        body: 'Locked desks this month: Crime, Tips and the desk corrections. Everything else is open to the square.',
      },
      {
        id: 'r2',
        author: 'reader_42',
        time: '03/02',
        body: 'Thanks, mod. Handbook updated.',
      },
    ],
  },
  {
    id: 't-palm',
    category: 'Crime',
    title: 'What really happened on Palm Street?',
    author: 'night_watch',
    time: '03/14',
    views: 1840,
    locked: true,
    teaser: 'Two neighbours heard a car at 23:40. One of them wrote down the plate.',
    body: [
      'I live on the second floor, across from number 120. At 23:40 a car stopped with its lights off and left again after two minutes.',
      'One neighbour wrote down the plate and gave it to the police. Three days later, nobody has called back.',
      'The plate is in the replies below. Keep this thread for people who read the blotter.',
    ],
    thread: [
      {
        id: 'r3',
        author: 'night_watch',
        time: '03/14',
        body: 'The plate starts with GHS and ends in 4R20. Check Last Ride history before the app clears it.',
      },
      {
        id: 'r4',
        author: 'palm_reader',
        time: '03/14',
        body: 'The hotel receipt from 03/12 was paid on a Debit card ending 4821. Same night.',
      },
      {
        id: 'r5',
        author: 'night_watch',
        time: '03/15',
        body: 'Ask the desk why the report was filed as a noise complaint.',
      },
    ],
  },
  {
    id: 't-ledger',
    category: 'Tips',
    title: 'The names in the March ledger',
    author: 'copy_desk',
    time: '03/11',
    views: 967,
    locked: true,
    teaser: 'A clerk left a copy of the ledger under the counter at the print shop.',
    body: [
      'Two transfers left the account on 03/14. Neither matches an invoice.',
      'The ledger has a name for each one, and the name is not the person who signed the contract.',
    ],
    thread: [
      {
        id: 'r6',
        author: 'copy_desk',
        time: '03/11',
        body: 'The second transfer was marked “consulting”. Nobody in consulting was paid that week.',
      },
      {
        id: 'r7',
        author: 'old_ink',
        time: '03/12',
        body: 'Banks say statements testify. Bring the statement to Report and file it.',
      },
    ],
  },
  {
    id: 't-correction',
    category: 'News',
    title: 'Correction: what the 03/13 edition left out',
    author: 'headlines_desk',
    time: '03/13',
    views: 512,
    locked: true,
    teaser: 'The printed correction was shorter than the mistake.',
    body: [
      'The 03/13 edition said the case was closed. The blotter says “awaiting records”.',
      'Here is the full correction the desk wrote and did not print.',
    ],
    thread: [
      {
        id: 'r8',
        author: 'headlines_desk',
        time: '03/13',
        body: 'The record number is BO-2026-0412. Check Report before quoting us.',
      },
    ],
  },
  {
    id: 't-bus',
    category: 'City',
    title: 'Bus line 42 is dead after 23h',
    author: 'square_regular',
    time: '03/13',
    views: 304,
    teaser: 'Last bus leaves the terminal at 22:40 now.',
    body: [
      'The last bus now leaves the terminal at 22:40.',
      'If you work late near the central office, you are walking or paying for a ride.',
    ],
    thread: [
      {
        id: 'r9',
        author: 'late_shift',
        time: '03/13',
        body: 'Last Ride after 23h costs more than the bus ever did.',
      },
      {
        id: 'r10',
        author: 'square_regular',
        time: '03/13',
        body: 'But it arrives.',
      },
    ],
  },
  {
    id: 't-frontpage',
    category: 'News',
    title: 'Headlines front page, 03/14',
    author: 'paperboy',
    time: '03/14',
    views: 760,
    teaser: 'Obituaries first, then the blotter.',
    body: [
      'Obituaries first, then the blotter.',
      'Front page headline: “City opens inquiry into missing records”. The date on the masthead is 03/14.',
    ],
    thread: [
      {
        id: 'r11',
        author: 'ink_stain',
        time: '03/14',
        body: 'Front page date: 03/14. Remember to drop the slash.',
      },
    ],
  },
  {
    id: 't-coffee',
    category: 'Off-topic',
    title: 'Best coffee near the square?',
    author: 'moka_pot',
    time: '03/12',
    views: 221,
    teaser: 'New place opened next to the print shop.',
    body: ['New place opened next to the print shop. Opens early, closes when the presses do.'],
    thread: [
      {
        id: 'r12',
        author: 'night_watch',
        time: '03/12',
        body: 'Ask for it without sugar. Trust me.',
      },
    ],
  },
];
