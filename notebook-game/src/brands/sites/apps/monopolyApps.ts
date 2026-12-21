import type { MonopolyId } from '../../languages';

/**
 * Every app a monopoly exposes in the modal — web apps and native apps
 * alike (native ones are brought here so they can be tested without the
 * 640x360 OS). The shared monopoly nav switches between them; the OS
 * itself (Lumos/Pockit) and the browser (Glide) are the containers, not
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
    { brandId: 'search', appId: 'seek', label: 'Seek', kind: 'web' },
    { brandId: 'email', appId: 'mailo', label: 'Mailo', kind: 'web' },
    { brandId: 'maps', appId: 'wayfinder', label: 'Wayfinder', kind: 'web' },
    { brandId: 'calendar', appId: 'sched', label: 'Sched', kind: 'web' },
    { brandId: 'cloud', appId: 'skybox', label: 'Skybox', kind: 'web' },
    { brandId: 'spreadsheet', appId: 'grid', label: 'Grid', kind: 'native', ctaLabel: 'Open Grid' },
    { brandId: 'calculator', appId: 'num', label: 'Num', kind: 'native', ctaLabel: 'Open Num' },
    { brandId: 'files', appId: 'filer', label: 'Filer', kind: 'native', ctaLabel: 'Browse files' },
    { brandId: 'notes', appId: 'scribble', label: 'Scribble', kind: 'native', ctaLabel: 'Take notes' },
    { brandId: 'terminal', appId: 'console', label: 'Console', kind: 'native', ctaLabel: 'Open terminal' },
    { brandId: 'photos', appId: 'lastpic', label: 'LastPic', kind: 'native', ctaLabel: 'View photos' },
  ],
  social: [
    { brandId: 'messaging', appId: 'chatto', label: 'Chatto', kind: 'web' },
    { brandId: 'photo-social', appId: 'picta', label: 'Picta', kind: 'web' },
    { brandId: 'general-social', appId: 'ghostface', label: 'GhostFace', kind: 'web' },
    { brandId: 'microblog', appId: 'chirp', label: 'Chirp', kind: 'web' },
    { brandId: 'professional', appId: 'worknet', label: 'Worknet', kind: 'web' },
    { brandId: 'dating', appId: 'matcha', label: 'Matcha', kind: 'web' },
  ],
  transport: [
    { brandId: 'ride-hailing', appId: 'lastride', label: 'LastRide', kind: 'web' },
    { brandId: 'ride-hailing-alt', appId: 'finalfare', label: 'FinalFare', kind: 'web' },
    { brandId: 'food-delivery', appId: 'deadfood', label: 'DeadFood', kind: 'web' },
  ],
  finance: [
    { brandId: 'bank', appId: 'banco', label: 'Banco', kind: 'web' },
    { brandId: 'card-network', appId: 'swipex', label: 'Swipex', kind: 'web' },
  ],
  media: [
    { brandId: 'news-portal', appId: 'beacon', label: 'Beacon', kind: 'web' },
    { brandId: 'forum', appId: 'plaza', label: 'Plaza', kind: 'web' },
    { brandId: 'police-report', appId: 'reporta', label: 'Reporta', kind: 'web' },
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
