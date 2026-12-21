import { getBrandInfo } from '../../brands/brandLookup';
import { SELECTED_BRANDS } from '../../brands/brandsSelection';
import { domainFor } from '../../brands/sites/genericSite';
import type { MonopolyId } from '../../brands/languages';

// Fictional sites used by the notebook (Legacy Browser) and phone browser.
// Identities come directly from src/brands (SELECTED_BRANDS).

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
  brandId: string;
  /** Set when the site is a monopoly's institutional page (brandId is then the monopoly id). */
  monopolyId?: MonopolyId;
  name: string;
  domain: string;
  category: SiteCategory;
  accent: string;
  summary: string;
  sections: SiteSection[];
  /** Extra words for the search. */
  keywords?: string[];
}

function accentOf(brandId: string, fallback: string) {
  return getBrandInfo(brandId)?.palette[2] ?? getBrandInfo(brandId)?.color ?? fallback;
}

export const SITES: Site[] = [
  {
    id: 'search',
    brandId: 'search',
    name: 'Search Party',
    domain: 'searchparty.lgcy',
    category: 'search',
    accent: accentOf('search', '#2563eb'),
    summary: 'Search engine across the network.',
    keywords: ['search', 'web', 'lookup'],
    sections: [
      {
        title: 'Most searched',
        lines: [
          "today's news",
          'address Palm Street',
          'Instant query',
          'consulting contracts',
        ],
      },
    ],
  },
  {
    id: 'gmail',
    brandId: 'email',
    name: 'LeMail',
    domain: 'lemail.lgcy',
    category: 'email',
    accent: accentOf('email', '#ef4444'),
    summary: 'Email inbox of the inherited profile.',
    keywords: ['email', 'mail', 'inbox', 'mailo'],
    sections: [
      {
        title: 'Inbox (3 unread)',
        lines: [
          'Marina — If something happens to me — 23:41 — "If you are reading this, do not trust anyone."',
          'Henrique Salles — Pending matter — 18:07 — "We need to talk about what was agreed."',
          'Estate Bank — Movement alert — yesterday — "Instant of R$ 15,400.00 completed."',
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
    brandId: 'messaging',
    name: 'Chat',
    domain: 'web.chat.social',
    category: 'message',
    accent: accentOf('messaging', '#22c55e'),
    summary: 'Conversations and phone contacts.',
    keywords: ['message', 'messages', 'chat', 'conversation', 'chatto'],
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
    brandId: 'photo-social',
    name: 'Exposure',
    domain: 'exposure.social',
    category: 'social',
    accent: accentOf('photo-social', '#d946ef'),
    summary: 'Photos, profiles and private messages.',
    keywords: ['social network', 'photo', 'stories', 'dm', 'picta'],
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
    brandId: 'general-social',
    name: 'Friends',
    domain: 'friends.social',
    category: 'social',
    accent: accentOf('general-social', '#4f46e5'),
    summary: 'Public and private profiles.',
    keywords: ['social network', 'profile', 'ghostface'],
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
    brandId: 'microblog',
    name: 'Posts',
    domain: 'posts.social',
    category: 'social',
    accent: accentOf('microblog', '#0ea5e9'),
    summary: 'Public and anonymous posts.',
    keywords: ['posts', 'post', 'social network', 'feed'],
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
    brandId: 'professional',
    name: 'Careers',
    domain: 'careers.social',
    category: 'social',
    accent: accentOf('professional', '#1d4ed8'),
    summary: 'Professional profiles and contacts.',
    keywords: ['professional', 'job', 'contact', 'worknet'],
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
    brandId: 'maps',
    name: 'Legacy Maps',
    domain: 'legacymaps.lgcy',
    category: 'maps',
    accent: accentOf('maps', '#0ea5e9'),
    summary: 'Timeline and saved places.',
    keywords: ['map', 'location', 'place', 'timeline', 'address', 'wayfinder'],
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
    brandId: 'calendar',
    name: 'Deadlines',
    domain: 'deadlines.lgcy',
    category: 'calendar',
    accent: accentOf('calendar', '#8b5cf6'),
    summary: 'Appointments and events.',
    keywords: ['calendar', 'agenda', 'event', 'appointment', 'sched'],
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
    brandId: 'cloud',
    name: 'Legacy Cloud',
    domain: 'legacycloud.lgcy',
    category: 'cloud',
    accent: accentOf('cloud', '#38BDF8'),
    summary: 'Files and backups in the cloud.',
    keywords: ['cloud', 'file', 'files', 'backup', 'skybox'],
    sections: [
      {
        title: 'My Legacy Cloud',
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
    brandId: 'forum',
    name: 'Forum',
    domain: 'forum.leak',
    category: 'forum',
    accent: accentOf('forum', '#6d28d9'),
    summary: 'Forum with topics and discussions.',
    keywords: ['forum', 'topic', 'discussion', 'plaza'],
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
    brandId: 'news-portal',
    name: 'Headlines',
    domain: 'headlines.leak',
    category: 'news',
    accent: accentOf('news-portal', '#8c1d18'),
    summary: 'Daily headlines and breaking news.',
    keywords: ['news', 'newspaper', 'portal', 'beacon'],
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
    brandId: 'ride-hailing',
    name: 'Last Ride',
    domain: 'lastride.mile',
    category: 'transport',
    accent: accentOf('ride-hailing', '#e36a2c'),
    summary: 'Trip history and receipts.',
    keywords: ['ride', 'trip', 'transport', 'taxi', 'lastride'],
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
        lines: ['Debit card ending 4821'],
      },
    ],
  },
  {
    id: 'bank',
    brandId: 'bank',
    name: 'Estate Bank',
    domain: 'estatebank.estate',
    category: 'bank',
    accent: accentOf('bank', '#1e3a8a'),
    summary: 'Statement and transfers.',
    keywords: ['bank', 'banco', 'statement', 'instant', 'transfer', 'money'],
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
    brandId: 'police-report',
    name: 'Report',
    domain: 'report.gov',
    category: 'government',
    accent: accentOf('police-report', '#1e40af'),
    summary: 'Official police report portal.',
    keywords: ['report', 'occurrence', 'police', 'registry', 'reporta'],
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
    brandId: 'dating',
    name: 'Singles',
    domain: 'singles.social',
    category: 'utility',
    accent: accentOf('dating', '#ec4899'),
    summary: 'Dating site with restricted area.',
    keywords: ['relationship', 'profile', 'date', 'matcha'],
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

// Every brand and monopoly of /brands that has no hand-written entry above gets a generated one,
// so the browsers reach 100% of the sites and apps.
const GENERATED_SITES: Site[] = [];
for (const m of SELECTED_BRANDS) {
  const monopolyId = m.monopolyId as MonopolyId;
  GENERATED_SITES.push({
    id: `monopoly-${monopolyId}`,
    brandId: monopolyId,
    monopolyId,
    name: m.monopolyName,
    domain: domainFor(m.monopolyName, monopolyId),
    category: 'utility',
    accent: accentOf(m.brands[0]?.brandId ?? '', '#64748b'),
    summary: m.monopolyRationale,
    keywords: ['group', 'company', m.monopolyId],
    sections: [{ lines: [m.monopolyRationale] }],
  });
  for (const b of m.brands) {
    if (SITES.some((s) => s.brandId === b.brandId)) continue;
    GENERATED_SITES.push({
      id: b.brandId,
      brandId: b.brandId,
      name: b.chosen.name,
      domain: domainFor(b.chosen.name, monopolyId),
      category: 'utility',
      accent: accentOf(b.brandId, '#64748b'),
      summary: b.chosen.rationale,
      keywords: [b.realName.toLowerCase(), m.monopolyName.toLowerCase()],
      sections: [{ lines: [b.chosen.rationale] }],
    });
  }
}
SITES.push(...GENERATED_SITES);

export const SITE_BY_ID: Record<string, Site> = Object.fromEntries(SITES.map((s) => [s.id, s]));

export interface SiteGroup {
  monopolyId: MonopolyId;
  name: string;
  sites: Site[];
}

/** All sites grouped by monopoly (the monopoly's own page first). */
export const SITE_GROUPS: SiteGroup[] = SELECTED_BRANDS.map((m) => {
  const monopolyId = m.monopolyId as MonopolyId;
  const own = SITES.filter((s) => s.monopolyId === monopolyId);
  const brands = SITES.filter((s) => !s.monopolyId && getBrandInfo(s.brandId)?.monopolyId === monopolyId);
  return { monopolyId, name: m.monopolyName, sites: [...own, ...brands] };
});

/** Sites that appear in the browser's favorites bar and home shortcuts. */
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
  { time: '22:45', title: 'Careers — Henrique Salles', siteId: 'linkedin' },
  { time: '22:47', title: 'Search Party — "reliable consultant"', siteId: 'search' },
  { time: '22:51', title: 'Forum — Unsolved case', siteId: 'forumbr' },
  { time: '23:02', title: 'Legacy Maps — Palm Street, 120', siteId: 'maps' },
  { time: '23:10', title: 'LeMail — If something happens to me', siteId: 'gmail' },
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
  const exact = SITES.find((s) => s.id === q || s.brandId === q || norm(s.domain) === q || norm(s.name) === q);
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

/** Site of a brand or monopoly (hand-written sites keep their own ids, e.g. LeMail = 'gmail'). */
export function siteIdFor(kind: 'brand' | 'monopoly', id: string): string | null {
  const hit = SITES.find((s) => (kind === 'monopoly' ? s.monopolyId === id : !s.monopolyId && s.brandId === id));
  return hit?.id ?? null;
}
