// Turns the clues of the story into items of the victim's apps.
import { clueApp, clueLines, storyClues } from '../game/clues';
import type { DiscoveryNode } from '../game/discovery';
import type { StoryData } from '../game/story';
import { clueItemId, type DeviceItems } from './deviceItems';

const field = (lines: string[], name: string) =>
  lines.find((l) => l.startsWith(`${name}: `))?.slice(name.length + 2);

/** Paragraphs after the first `skip` lines, without the empty ones. */
const body = (lines: string[], skip: number) => lines.slice(skip).filter((l) => l.trim() !== '');

const CHAT_NAME: Record<string, string> = {
  'message-suspect': 'Not delivered',
  'message-accomplice': 'Saved messages',
  'message-proof': 'Archived',
};

export function victimClueItems(story: StoryData, playerName: string): Partial<DeviceItems> {
  const inApp = (app: string) => storyClues(story).filter((n) => clueApp(n) === app);
  const first = (n: DiscoveryNode) => clueLines(n).find((l) => l.trim() !== '') ?? n.title;

  return {
    mail: inApp('mailo').map((n) => {
      const lines = clueLines(n);
      return {
        id: clueItemId(n.id),
        folder: 'drafts' as const,
        unread: true,
        from: `Me, to ${playerName}`,
        subject: field(lines, 'Subject') ?? n.title,
        time: '23:41',
        body: body(lines, 4),
      };
    }),

    chats: inApp('chatto').map((n) => {
      const lines = clueLines(n);
      const contact = n.id === 'relationship';
      return {
        id: clueItemId(n.id),
        name: contact ? playerName : CHAT_NAME[n.id] ?? n.title,
        note: contact ? 'last message: 3 weeks ago' : 'only you can see this',
        online: false,
        unread: 0,
        messages: contact
          ? [
              { from: 'them' as const, text: `Is everything all right? You are still my ${story.relationship}, you know.`, time: '3 weeks ago' },
              { from: 'me' as const, text: "I'll reach out if needed.", time: '3 weeks ago' },
            ]
          : body(lines, 2).map((text) => ({ from: 'me' as const, text, time: lines[1] ?? '23:14' })),
      };
    }),

    cloud: inApp('skybox').map((n) => ({
      id: clueItemId(n.id),
      name: 'new_address.txt',
      kind: 'text' as const,
      path: 'Private',
      size: '1 KB',
      modified: story.when ?? '—',
      body: body(clueLines(n), 6),
    })),

    topics: inApp('plaza').map((n) => ({
      id: clueItemId(n.id),
      category: 'Crime' as const,
      title: 'Unsolved case: everyone had the wrong suspect',
      author: 'investigator_777',
      time: '4 days ago',
      views: 1200,
      teaser: 'I followed the obvious name for weeks. It led nowhere.',
      body: body(clueLines(n), 3).filter((l) => !l.startsWith('Replies:')),
      thread: [{ id: 'r1', author: 'night_reader', time: '3 days ago', body: 'So the real one is still out there.', likes: 12 }],
    })),

    articles: inApp('beacon').map((n) => {
      const lines = body(clueLines(n), 2);
      return {
        id: clueItemId(n.id),
        section: 'Business' as const,
        title: lines[0],
        dek: 'Authorities look into an alleged fraud. The name was already known in the office district.',
        byline: 'Economy desk',
        time: '07:10',
        body: lines.slice(1).filter((l) => !l.startsWith('Read more')),
      };
    }),

    photos: inApp('lastpic').map((n) => {
      const lines = clueLines(n);
      return {
        id: clueItemId(n.id),
        name: first(n),
        folder: 'Recent',
        kind: 'place' as const,
        hue: 220,
        taken: `${field(lines, 'Date') ?? story.when}, ${field(lines, 'Time') ?? '23:14'}`,
        location: `GPS ${field(lines, 'GPS coordinates') ?? '—'}`,
        device: 'Legacy Mobile camera',
        size: '4.8 MB',
        detail: 'Last photo taken with this device. Search its date in Legacy Maps to see the exact place.',
      };
    }),

    history: inApp('history').flatMap((n) => {
      const { name, profession } = story.accomplice!;
      const day = story.when ?? '';
      const clue = clueItemId(n.id);
      return [
        { clue, time: `${day}, 22:51`, title: `${name}, ${profession} — professional contact`, siteId: 'linkedin' },
        { clue, time: `${day}, 22:47`, title: `Search Party — "${profession} reliable"`, siteId: 'search' },
        { clue, time: `${day}, 22:45`, title: `Careers — ${name}`, siteId: 'linkedin' },
      ];
    }),
  };
}
