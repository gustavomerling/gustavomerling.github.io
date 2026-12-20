// Fictional sites used by the notebook and phone browser.
// All sample content (plain text) just to test layout and quantity.

export type SiteCategory =
  | 'search'
  | 'email'
  | 'message'
  | 'social'
  | 'maps'
  | 'calendar'
  | 'cloud'
  | 'forum'
  | 'news'
  | 'transport'
  | 'bank'
  | 'government'
  | 'utility';

export interface SiteLink {
  label: string;
  to: string;
}

export interface SiteSection {
  title?: string;
  lines: string[];
  links?: SiteLink[];
}

export interface Site {
  id: string;
  name: string;
  domain: string;
  category: SiteCategory;
  // Color of the site icon/letter.
  accent: string;
  letter: string;
  summary: string;
  sections: SiteSection[];
  /** Extra words for the search. */
  keywords?: string[];
}

export const SITES: Site[] = [
  {
    id: 'search',
    name: 'Box Search',
    domain: 'search.box',
    category: 'search',
    accent: '#2f6fd0',
    letter: 'Q',
    summary: 'Search engine for the fictional web.',
    sections: [
      {
        title: 'Most searched',
        lines: [
          'today\'s news',
          'address Palm Street',
          'Instant query',
          'consulting contracts',
        ],
      },
    ],
  },
  {
    id: 'gmail',
    name: 'Gmail',
    domain: 'mail.google.com',
    category: 'email',
    accent: '#d93025',
    letter: 'G',
    summary: 'Email of the inherited profile.',
    keywords: ['email', 'mail', 'inbox'],
    sections: [
      {
        title: 'Inbox (3 unread)',
        lines: [
          'Marina — If something happens to me — 23:41 — "If you are reading this, do not trust anyone."',
          'Henrique Salles — Pending matter — 18:07 — "We need to talk about what was agreed."',
          'Bank — Movement alert — yesterday — "Instant of R$ 15,400.00 completed."',
          'Odete — Key in the drawer — 03/12 — "Drop by when you can."',
        ],
      },
      {
        title: 'Folders',
        lines: ['Inbox (128)', 'Sent (46)', 'Drafts (2)', 'Spam (1)'],
      },
    ],
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp Web',
    domain: 'web.whatsapp.com',
    category: 'message',
    accent: '#1faa59',
    letter: 'W',
    summary: 'Conversations and phone contacts.',
    keywords: ['message', 'messages', 'chat', 'conversation', 'whatsapp'],
    sections: [
      {
        title: 'Recent conversations',
        lines: [
          'Marina — "I cannot take it anymore. I found out who it is." — 23:14',
          'Henrique Salles — "Please reply today." — 18:07',
          'Odete — "The key is in the drawer." — 03/12',
          'Family group — "Does anyone know where Marina is?" — 2 days',
        ],
      },
      {
        title: 'Contacts',
        lines: ['Marina (sister)', 'Odete (neighbor)', 'Henrique Salles (work)', '+55 11 9••••-4471 (no name)'],
      },
    ],
  },
  {
    id: 'instagram',
    name: 'Instagram',
    domain: 'instagram.com',
    category: 'social',
    accent: '#d6249f',
    letter: 'I',
    summary: 'Profiles and private messages.',
    keywords: ['social network', 'photo', 'stories', 'dm'],
    sections: [
      {
        title: 'Profiles',
        lines: [
          '@marina.s — private profile — 312 posts — 208 followers',
          '@h.salles — public profile — 1,204 followers',
          '@odete.casa — public profile — 96 posts',
        ],
      },
      {
        title: 'Recent posts',
        lines: [
          '@h.salles — "Productive meeting today. Big changes coming soon." — 23 likes',
          '@odete.casa — "Sunday carrot cake." — 41 likes',
        ],
      },
      {
        title: 'Private messages',
        lines: ['3 conversations — restricted area, requires access code'],
      },
    ],
  },
  {
    id: 'facebook',
    name: 'Facebook',
    domain: 'facebook.com',
    category: 'social',
    accent: '#1877f2',
    letter: 'F',
    summary: 'Public and private profiles.',
    keywords: ['social network', 'profile'],
    sections: [
      {
        title: 'Profiles',
        lines: [
          'Marina Alves — 148 friends — last active 3 weeks ago',
          'Locked private profile: 2 posts visible only to friends',
          'Henrique Salles — public — "New projects soon."',
        ],
      },
    ],
  },
  {
    id: 'x',
    name: 'X / Twitter',
    domain: 'x.com',
    category: 'social',
    accent: '#0f1419',
    letter: 'X',
    summary: 'Public and anonymous posts.',
    keywords: ['twitter', 'post', 'social network'],
    sections: [
      {
        title: 'Recent posts',
        lines: [
          '@investigador_777 — "Unsolved case? Anyone has information?" — 4 days',
          '@anonymous_user — "Everyone suspected the partner, but the truth is behind the scenes." — 3 days',
          '@h_salles — "Productive meeting today with the board." — 2 days',
        ],
      },
    ],
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    domain: 'linkedin.com',
    category: 'social',
    accent: '#0a66c2',
    letter: 'in',
    summary: 'Professional profiles and contacts.',
    keywords: ['professional', 'job', 'contact'],
    sections: [
      {
        title: 'Profiles',
        lines: [
          'Henrique Salles — Operations Director — 2 mutual connections',
          'Marina Alves — Analyst — "Looking for new opportunities."',
        ],
      },
      {
        title: 'Recent searches',
        lines: ['"reliable consultant"', '"audit firm"'],
      },
    ],
  },
  {
    id: 'maps',
    name: 'Google Maps',
    domain: 'maps.google.com',
    category: 'maps',
    accent: '#34a853',
    letter: 'M',
    summary: 'Timeline and saved places.',
    keywords: ['map', 'location', 'place', 'timeline', 'address'],
    sections: [
      {
        title: 'Your timeline',
        lines: [
          '03/14 — 23:14 to 23:47 — Palm Street, 120 — stayed 33 minutes',
          '03/13 — 21:00 — Central Office — stayed 1h',
          '03/12 — 22:10 — Palm Street, 120 — stayed 20 minutes',
        ],
      },
      {
        title: 'Saved places',
        lines: ['Vale Farm', 'International Airport', 'Baixa Hotel', 'Central Office'],
      },
      {
        title: 'Recent searches',
        lines: ['"parking near downtown"', '"how to get to the airport"', '"Palm Street"'],
      },
    ],
  },
  {
    id: 'calendar',
    name: 'Google Calendar',
    domain: 'calendar.google.com',
    category: 'calendar',
    accent: '#4285f4',
    letter: 'C',
    summary: 'Appointments and events.',
    keywords: ['calendar', 'agenda', 'event', 'appointment'],
    sections: [
      {
        title: 'Upcoming events',
        lines: [
          '03/14, 21:00–22:00 — Important meeting — "Confidential matter. Do not comment."',
          '03/15, 06:40 — Flight to Lisbon — ticket confirmed',
          '03/12, 09:00 — Meeting with Henrique Salles',
        ],
      },
      {
        title: 'Today',
        lines: ['No events.'],
      },
    ],
  },
  {
    id: 'drive',
    name: 'Google Drive',
    domain: 'drive.google.com',
    category: 'cloud',
    accent: '#e0a800',
    letter: 'D',
    summary: 'Files in the cloud.',
    keywords: ['cloud', 'file', 'files', 'backup', 'drive'],
    sections: [
      {
        title: 'My Drive',
        lines: [
          'Private/.backup/new_address.txt — modified 03/14',
          'Private/contracts/signed_contract.pdf — 03/12',
          'full_backup.zip — shared by Marina — read only',
        ],
      },
      {
        title: 'Restricted access',
        lines: ['4 files require a password to open.'],
      },
    ],
  },
  {
    id: 'forumbr',
    name: 'Forum BR',
    domain: 'forumbr.net',
    category: 'forum',
    accent: '#7c3aed',
    letter: 'F',
    summary: 'Forum with topics and discussions.',
    keywords: ['forum', 'topic', 'discussion'],
    sections: [
      {
        title: 'Topics',
        lines: [
          'Unsolved case — by investigator_777 — 23 replies — 1.2k views',
          'Does anyone know Palm Street? — 8 replies',
          'Question about consulting contracts — 4 replies',
        ],
      },
      {
        title: 'Last post',
        lines: ['"Initially everyone thought it was the partner. But the documents say otherwise."'],
      },
    ],
  },
  {
    id: 'g1',
    name: 'G1 Portal',
    domain: 'g1.globo.com',
    category: 'news',
    accent: '#c4170c',
    letter: 'G1',
    summary: 'News and headlines.',
    keywords: ['news', 'newspaper', 'portal'],
    sections: [
      {
        title: 'Headlines',
        lines: [
          'Investigation probes fraud in consulting contracts — 03/14',
          'Operations director suspended after anonymous tip — 03/13',
          'Airport records above-normal movement over the weekend — 03/15',
        ],
      },
      {
        title: 'Economy',
        lines: ['Dollar rises 0.4% this week.'],
      },
    ],
  },
  {
    id: 'uber',
    name: 'Uber',
    domain: 'uber.com',
    category: 'transport',
    accent: '#111111',
    letter: 'U',
    summary: 'Trip history.',
    keywords: ['ride', 'trip', 'transport', 'taxi'],
    sections: [
      {
        title: 'Your trips',
        lines: [
          '03/14, 23:52 — International Airport → Departure Terminal — R$ 47.20 — 22 min',
          '03/12, 22:10 — Central Office → Palm Street, 120 — R$ 18.90',
          'Final destination recorded: Departure Terminal',
        ],
      },
      {
        title: 'Payment',
        lines: ['Card ending 4821'],
      },
    ],
  },
  {
    id: 'bank',
    name: 'Bank of Brazil',
    domain: 'bb.com.br',
    category: 'bank',
    accent: '#003399',
    letter: 'B',
    summary: 'Statement and transfers.',
    keywords: ['bank', 'statement', 'pix', 'transfer', 'money'],
    sections: [
      {
        title: 'Checking account',
        lines: ['Balance: R$ 3,214.80'],
      },
      {
        title: 'Statement (last 30 days)',
        lines: [
          '03/14 — Instant sent — R$ 15,400.00 — Henrique Salles',
          '03/12 — Debit purchase — Baixa Hotel — R$ 420.00',
          '03/10 — Wire sent — R$ 8,750.00 — Henrique Salles',
          '03/09 — Salary — R$ 4,100.00',
        ],
      },
    ],
  },
  {
    id: 'bo',
    name: 'B.O. App',
    domain: 'servicos.gov.br/bo',
    category: 'government',
    accent: '#1f6feb',
    letter: 'BO',
    summary: 'Police report.',
    keywords: ['report', 'occurrence', 'police', 'registry'],
    sections: [
      {
        title: 'Police report — draft',
        lines: ['Provisional record'],
      },
      {
        title: 'Fields',
        lines: ['Involved', 'Place', 'Date', 'Reason', 'Proofs', 'Description'],
      },
      {
        title: 'Status',
        lines: ['The resolution closes the case when the report matches the proofs.'],
      },
    ],
  },
  {
    id: 'dating',
    name: 'Dates',
    domain: 'encontros.social',
    category: 'utility',
    accent: '#e11d74',
    letter: 'E',
    summary: 'Dating site with restricted area.',
    keywords: ['relationship', 'profile', 'date'],
    sections: [
      {
        title: 'Restricted area',
        lines: ['Enter the access code.'],
      },
      {
        title: 'Profiles',
        lines: ["Marina, 34 — 'I like travel and coffee.'", "Henrique, 41 — 'Director, I travel a lot.'"],
      },
      {
        title: 'Private messages',
        lines: ['3 unread messages — locked.'],
      },
    ],
  },
];

export const SITE_BY_ID: Record<string, Site> = Object.fromEntries(SITES.map((s) => [s.id, s]));

/** Sites that appear in the browser's favorites bar. */
export const BROWSER_FAVORITES = [
  'gmail',
  'whatsapp',
  'maps',
  'instagram',
  'x',
  'g1',
  'forumbr',
  'drive',
  'calendar',
  'uber',
  'bank',
  'bo',
];

// Sample browsing history (besides what the player visits).
export const BROWSER_HISTORY_SEED: { time: string; title: string; siteId: string }[] = [
  { time: '22:45', title: 'LinkedIn — Henrique Salles', siteId: 'linkedin' },
  { time: '22:47', title: 'Box Search — "reliable consultant"', siteId: 'search' },
  { time: '22:51', title: 'Forum BR — Unsolved case', siteId: 'forumbr' },
  { time: '23:02', title: 'Google Maps — Palm Street, 120', siteId: 'maps' },
  { time: '23:10', title: 'Gmail — If something happens to me', siteId: 'gmail' },
];

function norm(text: string) {
  return text
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/+$/, '')
    .trim();
}

// Finds the site typed in the address bar (name, id or domain).
export function siteByAddress(input: string): Site | null {
  const q = norm(input);
  if (!q) return null;
  const exact = SITES.find((s) => s.id === q || norm(s.domain) === q || norm(s.name) === q);
  if (exact) return exact;
  return (
    SITES.find((s) => q.length >= 3 && (norm(s.name).startsWith(q) || norm(s.domain).startsWith(q) || s.id.startsWith(q))) ??
    null
  );
}

// Simple search by name, summary, keywords and content.
export function searchSites(query: string): Site[] {
  const terms = norm(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return SITES.filter((s) => {
    if (s.id === 'search') return false;
    const hay = norm(
      [s.name, s.domain, s.summary, ...(s.keywords ?? []), ...s.sections.flatMap((sec) => [sec.title ?? '', ...sec.lines])].join(' '),
    );
    return terms.some((t) => hay.includes(t));
  });
}
