// Clues of the current story as the game uses them: where they are and what opens them.
import type { DiscoveryNode } from './discovery';
import type { StoryData } from './story';

/** App of the received notebook where each clue lives ('box' = printed, came in the box). */
const CLUE_APP: Record<string, string> = {
  letter: 'box',
  'email-initial': 'mailo',
  'note-initial': 'notes',
  'notes-reasons': 'notes',
  'message-suspect': 'chatto',
  'message-accomplice': 'chatto',
  'message-proof': 'chatto',
  'file-reasons': 'files',
  'sheet-method': 'files',
  'file-method': 'files',
  'file-backup': 'files',
  'maps-when-where': 'wayfinder',
  'maps-location': 'wayfinder',
  'browser-accomplice': 'history',
  'calendar-when-where': 'sched',
  'calendar-meeting': 'sched',
  'photo-when-where': 'lastpic',
  'terminal-method': 'terminal',
  'terminal-proof': 'terminal',
  'social-accomplice': 'chirp',
  'social-false-clue': 'chirp',
  'uber-location': 'lastride',
  'bank-transfers': 'banco',
  'forum-false-clue': 'plaza',
  'cloud-location': 'skybox',
  'site-context': 'beacon',
};

const LOCKED_APP: Record<string, string> = {
  'Private messages': 'picta',
  'Private profile': 'ghostface',
  'Restricted area': 'matcha',
};

export function clueApp(node: DiscoveryNode): string {
  if (node.id === 'relationship') return node.source === 'message' ? 'chatto' : 'box';
  if (node.id === 'locked-app') return LOCKED_APP[node.title] ?? 'picta';
  return CLUE_APP[node.id] ?? 'files';
}

/** Every clue of the story; the police report is not one. */
export function storyClues(story: StoryData | null): DiscoveryNode[] {
  return story?.discoveryChain?.nodes.filter((n) => n.access !== 'final') ?? [];
}

export function findNode(story: StoryData | null, id: string) {
  return storyClues(story).find((n) => n.id === id);
}

/** Text the player must type to open the clue. null = open (the notebook password was enough). */
export function clueKey(node: DiscoveryNode): string | null {
  if (!node.lockedBy || node.lockedBy === 'letter') return null;
  return node.lockLabel?.split(': ').slice(1).join(': ') || null;
}

/** Content lines without the `__marks__`. */
export function clueLines(node: DiscoveryNode): string[] {
  return node.content.replaceAll('__', '').split('\n');
}

const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

// "March 14", "14 march", "03/14" and "3/14" are the same key.
function normalizeKey(raw: string) {
  const text = raw.trim().toLowerCase().replace(/[.,]/g, '').replace(/\s+/g, ' ');
  const numeric = text.match(/^(\d{1,2})\/(\d{1,2})$/);
  if (numeric) return `${Number(numeric[1])}/${Number(numeric[2])}`;
  const month = MONTHS.findIndex((m) => text.includes(m) || text.split(' ').includes(m.slice(0, 3)));
  const day = text.match(/\d{1,2}/);
  return month >= 0 && day ? `${month + 1}/${Number(day[0])}` : text;
}

export function keyMatches(node: DiscoveryNode, typed: string) {
  const key = clueKey(node);
  return key === null || normalizeKey(key) === normalizeKey(typed);
}
