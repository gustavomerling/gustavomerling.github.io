/**
 * Search Party's searchable index: the fictional sites/services a person can look
 * up, mirroring the Legacy Browser browser sites in src/os/data/sites.ts. Kept in
 * the brands layer (no import from os/) so the modal stays self-contained.
 */

export interface SeekEntry {
  name: string;
  domain: string;
  brandId: string;
  summary: string;
  keywords: string[];
}

export const SEEK_INDEX: SeekEntry[] = [
  { name: 'Search Party', domain: 'searchparty.lgcy', brandId: 'search', summary: 'Search engine across the network.', keywords: ['search', 'web', 'lookup'] },
  { name: 'LeMail', domain: 'lemail.lgcy', brandId: 'email', summary: 'Email inbox of the inherited profile.', keywords: ['email', 'mail', 'inbox', 'gmail'] },
  { name: 'Chat', domain: 'web.chat.social', brandId: 'messaging', summary: 'Conversations and phone contacts.', keywords: ['message', 'messages', 'chat', 'conversation', 'whatsapp'] },
  { name: 'Exposure', domain: 'exposure.social', brandId: 'photo-social', summary: 'Photos, profiles and private messages.', keywords: ['social network', 'photo', 'stories', 'dm', 'instagram'] },
  { name: 'Friends', domain: 'friends.social', brandId: 'general-social', summary: 'Public and private profiles.', keywords: ['social network', 'profile', 'facebook'] },
  { name: 'Posts', domain: 'posts.social', brandId: 'microblog', summary: 'Public and anonymous posts.', keywords: ['post', 'feed', 'twitter', 'x'] },
  { name: 'Careers', domain: 'careers.social', brandId: 'professional', summary: 'Professional profiles and contacts.', keywords: ['professional', 'job', 'contact', 'linkedin'] },
  { name: 'Legacy Maps', domain: 'legacymaps.lgcy', brandId: 'maps', summary: 'Timeline and saved places.', keywords: ['map', 'location', 'place', 'timeline', 'address'] },
  { name: 'Deadlines', domain: 'deadlines.lgcy', brandId: 'calendar', summary: 'Appointments and events.', keywords: ['calendar', 'agenda', 'event', 'appointment'] },
  { name: 'Legacy Cloud', domain: 'legacycloud.lgcy', brandId: 'cloud', summary: 'Files and backups in the cloud.', keywords: ['cloud', 'file', 'files', 'backup', 'drive', 'dropbox'] },
  { name: 'Forum', domain: 'forum.leak', brandId: 'forum', summary: 'Forum with topics and discussions.', keywords: ['forum', 'topic', 'discussion'] },
  { name: 'Headlines', domain: 'headlines.leak', brandId: 'news-portal', summary: 'Daily headlines and breaking news.', keywords: ['news', 'newspaper', 'portal', 'globo', 'g1'] },
  { name: 'Last Ride', domain: 'lastride.mile', brandId: 'ride-hailing', summary: 'Trip history and receipts.', keywords: ['ride', 'trip', 'transport', 'taxi', 'uber'] },
  { name: 'Estate Bank', domain: 'estatebank.estate', brandId: 'bank', summary: 'Statement and transfers.', keywords: ['bank', 'statement', 'instant', 'transfer', 'money'] },
  { name: 'Report', domain: 'report.gov', brandId: 'police-report', summary: 'Official police report portal.', keywords: ['report', 'occurrence', 'police', 'registry'] },
  { name: 'Singles', domain: 'singles.social', brandId: 'dating', summary: 'Dating profiles and messages.', keywords: ['relationship', 'profile', 'date', 'match'] },
  { name: 'Legacy OS', domain: 'legacyos.lgcy', brandId: 'computer-os', summary: 'The notebook operating system.', keywords: ['operating system', 'desktop', 'windows', 'macos', 'laptop'] },
  { name: 'Legacy Mobile', domain: 'legacymobile.lgcy', brandId: 'mobile-os', summary: 'The phone in your pocket. Mostly.', keywords: ['phone', 'mobile', 'ios', 'android'] },
  { name: 'Legacy Browser', domain: 'legacybrowser.lgcy', brandId: 'browser', summary: 'The browser Search Party lives in.', keywords: ['browser', 'chrome', 'web'] },
  { name: 'Sheets', domain: 'sheets.lgcy', brandId: 'spreadsheet', summary: 'Spreadsheets, rows and regret.', keywords: ['spreadsheet', 'excel', 'sheet', 'cells'] },
  { name: 'Calculator', domain: 'calculator.lgcy', brandId: 'calculator', summary: 'Numbers. Mostly wrong.', keywords: ['calculator', 'math', 'numbers'] },
  { name: 'Files', domain: 'files.lgcy', brandId: 'files', summary: 'Local files and folders.', keywords: ['files', 'folders', 'documents'] },
  { name: 'Notes', domain: 'notes.lgcy', brandId: 'notes', summary: 'Loose notes, quick thoughts.', keywords: ['notes', 'notebook', 'writing'] },
  { name: 'Terminal', domain: 'terminal.lgcy', brandId: 'terminal', summary: 'A terminal that answers back.', keywords: ['terminal', 'commands', 'cli'] },
  { name: 'Gallery', domain: 'gallery.lgcy', brandId: 'photos', summary: 'Photos on this device.', keywords: ['photos', 'gallery', 'pictures', 'camera'] },
  { name: 'Last Cab', domain: 'lastcab.mile', brandId: 'ride-hailing-alt', summary: 'Upfront fares, locked before you ride.', keywords: ['ride', 'fare', 'taxi', '99'] },
  { name: 'Takeout', domain: 'takeout.mile', brandId: 'food-delivery', summary: 'Food delivery, delivered cold.', keywords: ['food', 'delivery', 'restaurant', 'ifood'] },
  { name: 'Debit', domain: 'debit.estate', brandId: 'card-network', summary: 'The card network behind every swipe.', keywords: ['card', 'credit', 'visa', 'mastercard', 'invoice'] },
];

export const SEEK_TRENDING = ['today’s news', 'Palm Street', 'consulting contracts', 'reliable consultant'];

/** All query terms must hit somewhere in the entry (name/domain/summary/keywords). */
export function searchSeek(query: string): SeekEntry[] {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];
  return SEEK_INDEX.filter((entry) => {
    const hay = [entry.name, entry.domain, entry.summary, ...entry.keywords].join(' ').toLowerCase();
    return terms.some((t) => hay.includes(t));
  });
}
