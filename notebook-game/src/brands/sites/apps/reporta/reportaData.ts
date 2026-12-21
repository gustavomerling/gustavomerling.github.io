/**
 * Reporta (Daily Leak) demo data: public police occurrence records.
 */

export type ReportStatus = 'Filed' | 'Under review' | 'Awaiting records' | 'Closed';

export interface ReportRecord {
  /** Public record number, e.g. BO-2026-0412. */
  id: string;
  type: string;
  status: ReportStatus;
  date: string;
  time: string;
  precinct: string;
  location: string;
  reporter: string;
  narrative: string[];
  /** How the record ended (closed cases only). */
  outcome?: string;
}

export const REPORTA_TYPES = [
  'Theft',
  'Missing person',
  'Fraud',
  'Traffic accident',
  'Vandalism',
  'Other',
];

/** Difficulty ladder mirrored from the game menu (2 / 5 / 9 / 14 blanks). */
export type ReportLevel = 'easy' | 'normal' | 'hard' | 'master';

export interface ReportLevelInfo {
  label: string;
  /** Blank count from DifficultyScreen, shown on the level chips. */
  blanks: number;
  /** Narrative textarea height in rows. */
  narrativeRows: number;
  narrativeMin: number;
  types: string[];
}

export const REPORT_LEVELS: Record<ReportLevel, ReportLevelInfo> = {
  easy: {
    label: 'Easy',
    blanks: 2,
    narrativeRows: 3,
    narrativeMin: 10,
    types: ['Theft', 'Traffic accident', 'Other'],
  },
  normal: {
    label: 'Normal',
    blanks: 5,
    narrativeRows: 5,
    narrativeMin: 30,
    types: ['Theft', 'Missing person', 'Fraud', 'Traffic accident', 'Vandalism', 'Other'],
  },
  hard: {
    label: 'Hard',
    blanks: 9,
    narrativeRows: 7,
    narrativeMin: 80,
    types: ['Theft', 'Missing person', 'Fraud', 'Traffic accident', 'Vandalism', 'Break-in', 'Noise complaint', 'Suspicious vehicle', 'Other'],
  },
  master: {
    label: 'Master',
    blanks: 14,
    narrativeRows: 10,
    narrativeMin: 150,
    types: ['Theft', 'Missing person', 'Fraud', 'Traffic accident', 'Vandalism', 'Break-in', 'Noise complaint', 'Suspicious vehicle', 'Missing document', 'Disputed transfer', 'Witness statement', 'Other'],
  },
};

export const REPORT_LEVEL_ORDER: ReportLevel[] = ['easy', 'normal', 'hard', 'master'];

/** Autocomplete vocabularies for the ELECTRONIC POLICE REPORT form (mirrors the game story lists). */
export const REPORT_AUTOCOMPLETE = {
  subjects: ['Disappearance', 'Theft', 'Fraud', 'Traffic accident', 'Vandalism', 'Break-in', 'Missing document', 'Disputed transfer', 'Witness statement'],
  people: ['Andre', 'Marina', 'Henrique Salles', 'Leticia Nunes', 'Carlos', 'Ana', 'Beatriz', 'Marina V.', 'Unknown'],
  whatHappened: [
    'discovered a fraud and had to disappear',
    'faked his own death and lives under another name',
    'faked her own death and lives under another name',
    'changed his name and moved to another country',
    'changed her name and moved to another country',
    'fled a debt to loan sharks',
    'was forced to disappear due to threats',
    'discovered a dangerous secret',
    'left everything behind by choice',
  ],
  reasons: ['blackmail', 'family secret', 'money', 'jealousy', 'an inheritance', 'fear of being exposed', 'revenge', 'protecting someone else', 'gambling debt', 'discovered fraud'],
  responsible: ['Leticia Nunes', 'Henrique Salles', 'Otavio Braga', 'Murilo Campos', 'Ricardo Fonseca', 'Alberto Neves', 'Vanda Moreira', 'Sandra Costa', 'Patricia Lima', 'Monica Vieira', 'Unknown'],
  roles: ['teacher', 'neighbor', 'coworker', 'brother', 'sister', 'cousin', 'best friend', 'accountant', 'lawyer', 'boss', 'bank manager', 'doctor'],
  dates: ['June 30', 'March 14', 'August 2', 'October 23', 'January 9', 'December 17', '03/14'],
  places: ['at the office', 'in the building parking lot', 'at the bus station', 'in the apartment itself', 'at the subway exit', 'at a downtown cafe', 'Palm Street, 120', 'Central Office, 5th floor'],
  methods: ['using a fake account', 'erasing bank records', 'forging a signature', 'altering contracts', 'cloning documents', 'intercepting emails', 'manipulating digital files'],
  falseClues: [
    'a neighbor with strange behavior (suffered the same scam)',
    'an ex with a history of threats (was out of the country and has an alibi)',
    'a coworker who lied about their whereabouts (lied for another personal reason)',
    'an anonymous threatening account (was just a common internet scam)',
  ],
  currentLocations: ['southern Brazil', 'Portugal', 'Argentina', 'inland Minas', 'Canada', 'Chile', 'Spain', 'Uruguay'],
  proofs: ['the deleted emails from the secondary account', 'the hidden spreadsheet "Backup_2019"', 'a two-minute voice message', 'the hidden folder "Old_photos"', 'the browser history from March 14', 'the international transfer record'],
} as const;

export const REPORTA_PRECINCTS = [
  'Precinct 1 — Central',
  'Precinct 2 — Office district',
  'Precinct 4 — Palm Street',
  'Precinct 7 — Harbor',
];

export const REPORTA_RECORDS: ReportRecord[] = [
  {
    id: 'BO-2026-0412',
    type: 'Missing person',
    status: 'Under review',
    date: '03/14',
    time: '23:55',
    precinct: 'Precinct 4 — Palm Street',
    location: 'Palm Street, 120',
    reporter: 'Marina V.',
    narrative: [
      'Resident did not return home after 22:00. A vehicle stopped in front of the building at 23:40 and left after two minutes with its lights off.',
      'A neighbour recorded the plate and handed the note to the responding officer. The note is listed in the file but no plate has been confirmed.',
      'Requested records: card statements for the night of 03/14 and the ride history linked to the phone number on file.',
    ],
  },
  {
    id: 'BO-2026-0407',
    type: 'Theft',
    status: 'Filed',
    date: '03/12',
    time: '08:30',
    precinct: 'Precinct 2 — Office district',
    location: 'Central Office, 5th floor',
    reporter: 'Confidential',
    narrative: [
      'Laptop and paper files reported missing from an office desk after hours. No sign of forced entry.',
      'Building access log requested. Awaiting the company’s own copy of the visitor list.',
    ],
  },
  {
    id: 'BO-2026-0398',
    type: 'Fraud',
    status: 'Awaiting records',
    date: '03/09',
    time: '14:20',
    precinct: 'Precinct 1 — Central',
    location: 'Iron Vault branch, main hall',
    reporter: 'Confidential',
    narrative: [
      'An instant transfer of R$ 15,400.00 is disputed by the account holder. The sender’s name appears on the statement but the recipient denies any agreement.',
      'The bank was asked for the full statement and the Swipex authorisation of the same date. The records desk has not received them yet.',
    ],
  },
  {
    id: 'BO-2026-0361',
    type: 'Traffic accident',
    status: 'Closed',
    date: '03/02',
    time: '23:40',
    precinct: 'Precinct 4 — Palm Street',
    location: 'Avenue das Palmeiras, km 3',
    reporter: 'Traffic desk',
    narrative: [
      'Single vehicle left the road at night. Driver treated at the scene, no passengers.',
      'The car was recovered the next morning on a side street two blocks from the scene.',
    ],
    outcome: 'Closed after the driver signed the statement. Fine paid.',
  },
  {
    id: 'BO-2026-0344',
    type: 'Vandalism',
    status: 'Closed',
    date: '02/27',
    time: '02:15',
    precinct: 'Precinct 7 — Harbor',
    location: 'Old print works, gate',
    reporter: 'Night watch',
    narrative: [
      'Gate glass broken; nothing reported missing from the warehouse floor.',
      'Camera footage from the harbour office shows one person leaving on foot toward the square.',
    ],
    outcome: 'Closed: no suspect identified. Glass replaced by the owner.',
  },
];

/** Next free record number in the BO-YYYY-NNNN pattern. */
export function nextReportNumber(records: ReportRecord[]): string {
  const highest = records.reduce((max, r) => {
    const n = Number(r.id.split('-').pop());
    return Number.isFinite(n) && n > max ? n : max;
  }, 0);
  return `BO-2026-${String(highest + 1).padStart(4, '0')}`;
}

export function reportStatusClass(status: ReportStatus): string {
  return status.toLowerCase().replace(/\s+/g, '-');
}
