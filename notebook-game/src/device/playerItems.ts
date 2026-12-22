// The player's own phone and work notebook: an ordinary life, plus what the game puts there.
import type { GameState } from '../game/slices/types';
import type { DeviceItems } from './deviceItems';

const LIFE: Partial<DeviceItems> = {
  mail: [
    { id: 'p-it', folder: 'inbox', from: 'Legacy IT', subject: 'How the shift works', time: '08:00', body: ['Three tasks show up on your notebook during the shift, one at a time: the inbox, the sprint and the books, in any order.', 'Inbox: type the word on each email before it lands. Sprint: bounce the ball until every card is done. Books: eat the values, avoid the errors.', 'Each delivered task is paid by how well it was done. What is still open at 18:00 is not paid.'] },
    { id: 'p-cond', folder: 'inbox', from: 'Building office', subject: 'Deliveries stay at the reception', time: 'yesterday', body: ['Couriers no longer go up. Pick up your order on the lobby table.'] },
  ],
  chats: [
    { id: 'p-dad', name: 'Dad', note: 'last seen today', online: false, unread: 1, messages: [{ from: 'them', text: 'Are you eating properly?', time: '07:40' }] },
    { id: 'p-sonia', name: 'Sonia Matos', note: 'Work', online: true, unread: 0, messages: [{ from: 'them', text: 'The sheet has to close today. The boss is counting the minutes.', time: '08:05' }, { from: 'me', text: 'On it.', time: '08:06' }] },
  ],
  cloud: [
    { id: 'p-doc', name: 'Documents', kind: 'folder', path: '', size: '—', modified: 'last month' },
    { id: 'p-cv', name: 'resume.pdf', kind: 'pdf', path: 'Documents', size: '120 KB', modified: 'last month', body: ['Six years closing other people\'s spreadsheets.'] },
  ],
  events: [{ id: 'p-shift', date: '2026-03-14', title: 'Shift', time: '08:00 – 18:00', note: 'Three tasks. Coffee first.' }],
  posts: [
    { id: 'p-p1', author: 'Bus Line 42', handle: '@line42', time: '20:15', text: 'Night runs end this month. Walk with someone.', replies: 31, rechirps: 88, likes: 120 },
    { id: 'p-p2', author: 'Pizza Corner', handle: '@pizzacorner', time: '18:02', text: 'Yes, we deliver. No, not upstairs.', replies: 4, rechirps: 2, likes: 40 },
  ],
  trips: [{ id: 'p-t1', from: 'Bus station', to: 'Home', date: 'last month', time: '22:10', fare: 'R$ 18.40', rating: 5, driver: 'Mauro' }],
  photos: [
    { id: 'p-ph1', name: 'IMG_0031.jpg', folder: 'Recent', kind: 'place', hue: 150, taken: 'last week', location: 'No GPS', device: 'Legacy Mobile camera', size: '4.2 MB', detail: 'The view from the window.' },
    { id: 'p-ph2', name: 'IMG_0028.jpg', folder: 'Recent', kind: 'photo', hue: 30, taken: 'last week', location: 'No GPS', device: 'Legacy Mobile camera', size: '3.7 MB', detail: 'Coffee, first of the day.' },
  ],
  history: [{ time: '08:01', title: 'LeMail — How the shift works', siteId: 'gmail' }],
};

/** Everyday items plus the answers of the precinct and the statement of the account. */
export function playerItems(s: Pick<GameState, 'reportResults' | 'ledger'>): Partial<DeviceItems> {
  return {
    ...LIFE,
    mail: [
      ...s.reportResults.map((r) => ({
        id: `report-${r.day}`,
        folder: 'inbox' as const,
        from: 'Precinct 4',
        subject: `Your report: ${r.correct} of ${r.total} facts confirmed`,
        time: `Day ${r.day}`,
        unread: true,
        body: [
          `We checked the report. ${r.correct} of ${r.total} facts match what we could confirm.`,
          'We cannot say which ones. Review the case and file it again: one report per day.',
        ],
      })),
      ...LIFE.mail!,
    ],
    movements: s.ledger.map((e) => ({
      id: e.id,
      title: e.title,
      party: e.party,
      date: `Day ${e.day}`,
      channel: e.channel,
      amount: e.amount,
      account: 'checking' as const,
    })),
    topics: [],
    articles: [],
    timeline: [],
  };
}
