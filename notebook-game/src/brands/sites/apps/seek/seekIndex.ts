/**
 * Seek's searchable index: the fictional sites/services a person can look
 * up, mirroring the Glide browser sites in src/os/data/sites.ts. Kept in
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
  { name: 'Seek', domain: 'seek.obv', brandId: 'search', summary: 'Search engine across the network.', keywords: ['search', 'web', 'lookup'] },
  { name: 'Mailo', domain: 'mailo.obv', brandId: 'email', summary: 'Email inbox of the inherited profile.', keywords: ['email', 'mail', 'inbox', 'gmail'] },
  { name: 'Chatto', domain: 'web.chatto.app', brandId: 'messaging', summary: 'Conversations and phone contacts.', keywords: ['message', 'messages', 'chat', 'conversation', 'whatsapp'] },
  { name: 'Picta', domain: 'picta.social', brandId: 'photo-social', summary: 'Photos, profiles and private messages.', keywords: ['social network', 'photo', 'stories', 'dm', 'instagram'] },
  { name: 'GhostFace', domain: 'ghostface.social', brandId: 'general-social', summary: 'Public and private profiles.', keywords: ['social network', 'profile', 'facebook'] },
  { name: 'Chirp', domain: 'chirp.social', brandId: 'microblog', summary: 'Public and anonymous posts.', keywords: ['post', 'feed', 'twitter', 'x'] },
  { name: 'Worknet', domain: 'worknet.social', brandId: 'professional', summary: 'Professional profiles and contacts.', keywords: ['professional', 'job', 'contact', 'linkedin'] },
  { name: 'Wayfinder', domain: 'wayfinder.obv', brandId: 'maps', summary: 'Timeline and saved places.', keywords: ['map', 'location', 'place', 'timeline', 'address'] },
  { name: 'Sched', domain: 'sched.obv', brandId: 'calendar', summary: 'Appointments and events.', keywords: ['calendar', 'agenda', 'event', 'appointment'] },
  { name: 'Skybox', domain: 'skybox.obv', brandId: 'cloud', summary: 'Files and backups in the cloud.', keywords: ['cloud', 'file', 'files', 'backup', 'drive', 'dropbox'] },
  { name: 'Plaza', domain: 'plaza.leak', brandId: 'forum', summary: 'Forum with topics and discussions.', keywords: ['forum', 'topic', 'discussion'] },
  { name: 'Beacon', domain: 'beacon.leak', brandId: 'news-portal', summary: 'Daily headlines and breaking news.', keywords: ['news', 'newspaper', 'portal', 'globo', 'g1'] },
  { name: 'LastRide', domain: 'lastride.shift', brandId: 'ride-hailing', summary: 'Trip history and receipts.', keywords: ['ride', 'trip', 'transport', 'taxi', 'uber'] },
  { name: 'Banco', domain: 'banco.vault', brandId: 'bank', summary: 'Statement and transfers.', keywords: ['bank', 'statement', 'instant', 'transfer', 'money'] },
  { name: 'Reporta', domain: 'reporta.gov', brandId: 'police-report', summary: 'Official police report portal.', keywords: ['report', 'occurrence', 'police', 'registry'] },
  { name: 'Matcha', domain: 'matcha.social', brandId: 'dating', summary: 'Dating profiles and messages.', keywords: ['relationship', 'profile', 'date', 'match'] },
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
