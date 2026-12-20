/**
 * What kind of product each brand actually is, shown as a chip on the
 * /brands cards: operating system, browser, web app (account service in
 * the browser), native/system app, mobile-first app, network
 * infrastructure, or an editorial news site.
 */

export type BrandKind =
  | 'OS'
  | 'Browser'
  | 'Web app'
  | 'Native app'
  | 'Mobile app'
  | 'Network'
  | 'News site';

export const BRAND_KIND: Record<string, BrandKind> = {
  // Oblivion
  'computer-os': 'OS',
  'mobile-os': 'OS',
  browser: 'Browser',
  email: 'Web app',
  maps: 'Web app',
  calendar: 'Web app',
  cloud: 'Web app',
  search: 'Web app',
  spreadsheet: 'Native app',
  calculator: 'Native app',
  files: 'Native app',
  notes: 'Native app',
  terminal: 'Native app',
  photos: 'Native app',
  // Glasshouse
  messaging: 'Web app',
  'photo-social': 'Web app',
  'general-social': 'Web app',
  microblog: 'Web app',
  professional: 'Web app',
  dating: 'Web app',
  // Graveyard Shift (mobile-first; the web page is account/history only)
  'ride-hailing': 'Mobile app',
  'ride-hailing-alt': 'Mobile app',
  'food-delivery': 'Mobile app',
  // Iron Vault
  bank: 'Web app',
  'card-network': 'Network',
  // Daily Leak
  'news-portal': 'News site',
  forum: 'Web app',
  'police-report': 'Web app',
};

export function brandKind(brandId: string): BrandKind {
  return BRAND_KIND[brandId] ?? 'Native app';
}
