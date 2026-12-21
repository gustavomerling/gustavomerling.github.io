import type { MonopolyId } from '../../languages';

/**
 * Every app a monopoly exposes in the modal — web apps and native apps
 * alike (native ones are brought here so they can be tested without the
 * 640x360 OS). The shared monopoly nav switches between them; the OS
 * itself (Legacy OS/Legacy Mobile) and the browser (Legacy Browser) are the containers, not
 * entries. Web app CTA labels live in webApps.ts; native entries carry
 * their own hero button label here.
 */

export interface MonopolyAppEntry {
  brandId: string;
  appId: string;
  label: string;
  kind: 'web' | 'native';
  /** Hero button label for native apps (web apps use webApps.ts). */
  ctaLabel?: string;
}

export const MONOPOLY_APPS: Partial<Record<MonopolyId, MonopolyAppEntry[]>> = {
  tech: [
    { brandId: 'search', appId: 'seek', label: 'Search Party', kind: 'web' },
    { brandId: 'email', appId: 'mailo', label: 'LeMail', kind: 'web' },
    { brandId: 'maps', appId: 'wayfinder', label: 'Legacy Maps', kind: 'web' },
    { brandId: 'calendar', appId: 'sched', label: 'Deadlines', kind: 'web' },
    { brandId: 'cloud', appId: 'skybox', label: 'Legacy Cloud', kind: 'web' },
    { brandId: 'spreadsheet', appId: 'grid', label: 'Sheets', kind: 'native', ctaLabel: 'Open Sheets' },
    { brandId: 'calculator', appId: 'num', label: 'Calculator', kind: 'native', ctaLabel: 'Open Calculator' },
    { brandId: 'files', appId: 'filer', label: 'Files', kind: 'native', ctaLabel: 'Browse files' },
    { brandId: 'notes', appId: 'scribble', label: 'Notes', kind: 'native', ctaLabel: 'Take notes' },
    { brandId: 'terminal', appId: 'console', label: 'Terminal', kind: 'native', ctaLabel: 'Open terminal' },
    { brandId: 'photos', appId: 'lastpic', label: 'Gallery', kind: 'native', ctaLabel: 'View photos' },
  ],
  social: [
    { brandId: 'messaging', appId: 'chatto', label: 'Chat', kind: 'web' },
    { brandId: 'photo-social', appId: 'picta', label: 'Exposure', kind: 'web' },
    { brandId: 'general-social', appId: 'ghostface', label: 'Friends', kind: 'web' },
    { brandId: 'microblog', appId: 'chirp', label: 'Posts', kind: 'web' },
    { brandId: 'professional', appId: 'worknet', label: 'Careers', kind: 'web' },
    { brandId: 'dating', appId: 'matcha', label: 'Singles', kind: 'web' },
  ],
  transport: [
    { brandId: 'ride-hailing', appId: 'lastride', label: 'Last Ride', kind: 'web' },
    { brandId: 'ride-hailing-alt', appId: 'finalfare', label: 'Last Cab', kind: 'web' },
    { brandId: 'food-delivery', appId: 'deadfood', label: 'Takeout', kind: 'web' },
  ],
  finance: [
    { brandId: 'bank', appId: 'banco', label: 'Estate Bank', kind: 'web' },
    { brandId: 'card-network', appId: 'swipex', label: 'Debit', kind: 'web' },
  ],
  media: [
    { brandId: 'news-portal', appId: 'beacon', label: 'Headlines', kind: 'web' },
    { brandId: 'forum', appId: 'plaza', label: 'Forum', kind: 'web' },
    { brandId: 'police-report', appId: 'reporta', label: 'Report', kind: 'web' },
  ],
};

export function appsForMonopoly(monopolyId: MonopolyId): MonopolyAppEntry[] {
  return MONOPOLY_APPS[monopolyId] ?? [];
}

export function entryForApp(appId: string): MonopolyAppEntry | undefined {
  for (const entries of Object.values(MONOPOLY_APPS)) {
    const hit = entries?.find((e) => e.appId === appId);
    if (hit) return hit;
  }
  return undefined;
}

export function entryForBrand(brandId: string): MonopolyAppEntry | undefined {
  for (const entries of Object.values(MONOPOLY_APPS)) {
    const hit = entries?.find((e) => e.brandId === brandId);
    if (hit) return hit;
  }
  return undefined;
}
