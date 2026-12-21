/**
 * Web applications behind the institutional sites. One entry per built
 * web app: the hero's primary button takes its label from here and opens
 * the app inside the modal instead of scrolling. Built one by one —
 * brand sites not listed yet keep the generic "Get started" scroll CTA.
 *
 * Planned order (the 14 web apps): search (Search Party, built), email (LeMail,
 * built, behind a login page), maps (Legacy Maps, built, with a login-gated
 * history), calendar (Deadlines, built), cloud (Legacy Cloud, built), messaging (Chat,
 * built), photo-social (Exposure, built), general-social (Friends, built),
 * microblog (Posts, built), professional (Careers, built), dating (Singles,
 * built).
 * Last Mile's three (Last Ride, Last Cab, Takeout) are built too;
 * they open directly, without a login gate. Estate's Estate Bank and Debit
 * share one login (finance session); Daily Leak's Headlines (news portal),
 * Forum (forum, with locked posts) and Report are public (no login).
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
  cloud: { id: 'skybox', brandId: 'cloud', ctaLabel: 'Open Legacy Cloud' },
  messaging: { id: 'chatto', brandId: 'messaging', ctaLabel: 'Start chatting' },
  'photo-social': { id: 'picta', brandId: 'photo-social', ctaLabel: 'Open Exposure' },
  'general-social': { id: 'ghostface', brandId: 'general-social', ctaLabel: 'Open Friends' },
  microblog: { id: 'chirp', brandId: 'microblog', ctaLabel: 'Start posting' },
  professional: { id: 'worknet', brandId: 'professional', ctaLabel: 'Open Careers' },
  dating: { id: 'matcha', brandId: 'dating', ctaLabel: 'Find a match' },
  'ride-hailing': { id: 'lastride', brandId: 'ride-hailing', ctaLabel: 'Open Last Ride' },
  'ride-hailing-alt': { id: 'finalfare', brandId: 'ride-hailing-alt', ctaLabel: 'Open Last Cab' },
  'food-delivery': { id: 'deadfood', brandId: 'food-delivery', ctaLabel: 'Open Takeout' },
  bank: { id: 'banco', brandId: 'bank', ctaLabel: 'Open Estate Bank' },
  'card-network': { id: 'swipex', brandId: 'card-network', ctaLabel: 'Open Debit' },
  'news-portal': { id: 'beacon', brandId: 'news-portal', ctaLabel: 'Read Headlines' },
  forum: { id: 'plaza', brandId: 'forum', ctaLabel: 'Open Forum' },
  'police-report': { id: 'reporta', brandId: 'police-report', ctaLabel: 'Open Report' },
};

export function webAppForBrand(brandId: string): WebAppDef | undefined {
  return WEB_APPS[brandId];
}
