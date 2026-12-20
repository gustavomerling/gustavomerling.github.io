/**
 * Web applications behind the institutional sites. One entry per built
 * web app: the hero's primary button takes its label from here and opens
 * the app inside the modal instead of scrolling. Built one by one —
 * brand sites not listed yet keep the generic "Get started" scroll CTA.
 *
 * Planned order (the 14 web apps): search (Seek, built), email (Mailo,
 * built, behind a login page), maps (Wayfinder, built, with a login-gated
 * history), calendar (Sched, built), cloud (Skybox, built), messaging (Chatto),
 * photo-social (Picta), general-social (GhostFace), microblog (Chirp),
 * professional (Worknet), dating (Matcha), bank (Banco), forum (Plaza),
 * police-report (Reporta).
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
};

export function webAppForBrand(brandId: string): WebAppDef | undefined {
  return WEB_APPS[brandId];
}
