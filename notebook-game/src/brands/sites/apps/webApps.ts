/**
 * Web applications behind the institutional sites. One entry per built
 * web app: the hero's primary button takes its label from here and opens
 * the app inside the modal instead of scrolling. Built one by one —
 * brand sites not listed yet keep the generic "Get started" scroll CTA.
 *
 * Planned order (the 14 web apps): search (Seek, built), email (Mailo,
 * built, behind a login page), maps (Wayfinder, built, with a login-gated
 * history), calendar (Sched, built), cloud (Skybox, built), messaging (Chatto,
 * built), photo-social (Picta, built), general-social (GhostFace, built),
 * microblog (Chirp, built), professional (Worknet, built), dating (Matcha,
 * built).
 * Graveyard Shift's three (LastRide, FinalFare, DeadFood) are built too;
 * they open directly, without a login gate. Iron Vault's Banco and Swipex
 * share one login (finance session); Daily Leak's Beacon (news portal),
 * Plaza (forum, with locked posts) and Reporta are public (no login).
 */

export interface WebAppDef {
  /** App screen id used by WebAppView. */
  id: string;
  /** Brand this app belongs to. */
  brandId: string;
  /** Hero primary button label, e.g. "Search now", "Chat now". */
  ctaLabel: string;
}

export const WEB_APPS: Record<string, WebAppDef> = {
  search: { id: 'seek', brandId: 'search', ctaLabel: 'Search now' },
  email: { id: 'mailo', brandId: 'email', ctaLabel: 'Sign in' },
  maps: { id: 'wayfinder', brandId: 'maps', ctaLabel: 'Open maps' },
  calendar: { id: 'sched', brandId: 'calendar', ctaLabel: 'Open calendar' },
  cloud: { id: 'skybox', brandId: 'cloud', ctaLabel: 'Open Skybox' },
  messaging: { id: 'chatto', brandId: 'messaging', ctaLabel: 'Start chatting' },
  'photo-social': { id: 'picta', brandId: 'photo-social', ctaLabel: 'Open Picta' },
  'general-social': { id: 'ghostface', brandId: 'general-social', ctaLabel: 'Open GhostFace' },
  microblog: { id: 'chirp', brandId: 'microblog', ctaLabel: 'Start chirping' },
  professional: { id: 'worknet', brandId: 'professional', ctaLabel: 'Open Worknet' },
  dating: { id: 'matcha', brandId: 'dating', ctaLabel: 'Find a match' },
  'ride-hailing': { id: 'lastride', brandId: 'ride-hailing', ctaLabel: 'Open LastRide' },
  'ride-hailing-alt': { id: 'finalfare', brandId: 'ride-hailing-alt', ctaLabel: 'Open FinalFare' },
  'food-delivery': { id: 'deadfood', brandId: 'food-delivery', ctaLabel: 'Open DeadFood' },
  bank: { id: 'banco', brandId: 'bank', ctaLabel: 'Open Banco' },
  'card-network': { id: 'swipex', brandId: 'card-network', ctaLabel: 'Open Swipex' },
  'news-portal': { id: 'beacon', brandId: 'news-portal', ctaLabel: 'Read Beacon' },
  forum: { id: 'plaza', brandId: 'forum', ctaLabel: 'Open Plaza' },
  'police-report': { id: 'reporta', brandId: 'police-report', ctaLabel: 'Open Reporta' },
};

export function webAppForBrand(brandId: string): WebAppDef | undefined {
  return WEB_APPS[brandId];
}
