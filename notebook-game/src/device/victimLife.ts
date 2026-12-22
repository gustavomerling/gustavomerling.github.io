// Everyday noise of the victim's notebook: nothing here is a clue.
import type { DeviceItems } from './deviceItems';

export const VICTIM_LIFE: Partial<DeviceItems> = {
  mail: [
    { id: 'v-lib', folder: 'inbox', from: 'City Library', subject: 'Two books are overdue', time: '08:12', unread: true, body: ['The return date passed eleven days ago.', 'The fine stops growing at the price of the books.'] },
    { id: 'v-gym', folder: 'inbox', from: 'Iron Yard Gym', subject: 'We miss you', time: 'yesterday', unread: true, body: ['You have not checked in for three weeks.', 'Your membership is still being charged.'] },
    { id: 'v-rent', folder: 'inbox', from: 'Building office', subject: 'Rent receipt', time: 'Monday', body: ['Payment received. Thank you.'] },
    { id: 'v-news', folder: 'archive', from: 'Slow Cooking Weekly', subject: 'Beans, again', time: 'last week', body: ['Soak them the night before. We will keep saying it.'] },
  ],
  chats: [
    { id: 'v-odete', name: 'Odete', note: 'Downstairs neighbor', online: false, unread: 0, messages: [{ from: 'them', text: 'I kept your mail. The box by the stairs is full.', time: 'Tuesday' }, { from: 'me', text: 'Thank you. I will come by when I can.', time: 'Tuesday' }] },
    { id: 'v-water', name: 'Building group', note: '14 people', online: true, unread: 3, messages: [{ from: 'them', text: 'No water tomorrow from 9 to 12.', time: '10:20' }, { from: 'them', text: 'Again?', time: '10:21' }] },
  ],
  cloud: [
    { id: 'v-priv', name: 'Private', kind: 'folder', path: '', size: '—', modified: 'last month' },
    { id: 'v-rec', name: 'Recipes', kind: 'folder', path: '', size: '—', modified: 'last year' },
    { id: 'v-bean', name: 'beans.txt', kind: 'text', path: 'Recipes', size: '1 KB', modified: 'last year', body: ['Soak overnight. Bay leaf. No hurry.'] },
    { id: 'v-lease', name: 'lease.pdf', kind: 'pdf', path: '', size: '310 KB', modified: 'two years ago', body: ['Residential lease, 30 months. Clause 12: no pets, no noise after 22:00.'] },
  ],
  events: [
    { id: 'v-dent', date: '2026-03-05', title: 'Dentist', time: '16:00', place: 'Office district' },
    { id: 'v-lib2', date: '2026-03-14', title: 'Return the library books', time: '18:00' },
  ],
  posts: [
    { id: 'v-p1', author: 'Bus Line 42', handle: '@line42', time: '20:15', text: 'Night runs end this month. Walk with someone.', replies: 31, rechirps: 88, likes: 120 },
    { id: 'v-p2', author: 'Odete', handle: '@odete.stairs', time: '09:02', text: 'Whoever keeps ringing the third floor at midnight: nobody is home.', replies: 6, rechirps: 1, likes: 19 },
  ],
  trips: [
    { id: 'v-t1', from: 'Palm Street, 120', to: 'City Library', date: 'last month', time: '17:20', fare: 'R$ 14.10', rating: 5, driver: 'Selma' },
  ],
  movements: [
    { id: 'v-m1', title: 'Rent', party: 'Building office', date: '03/05', channel: 'Bill', amount: -1450, account: 'checking' },
    { id: 'v-m2', title: 'Groceries', party: 'Corner Market', date: '03/04', channel: 'Card purchase', amount: -96.3, account: 'checking' },
    { id: 'v-m3', title: 'Salary deposit', party: 'Vale Logistics', date: '03/01', channel: 'Wire', amount: 4100, account: 'checking' },
  ],
  timeline: [{ placeId: 'central-office', when: 'Last month, 09:00', stayed: 'Stayed 8h' }],
  photos: [
    { id: 'v-ph1', name: 'IMG_2207.jpg', folder: 'Recent', kind: 'place', hue: 150, taken: 'last month', location: 'No GPS', device: 'Legacy Mobile camera', size: '5.2 MB', detail: 'A park in the morning.' },
    { id: 'v-ph2', name: 'IMG_2190.jpg', folder: 'Recent', kind: 'photo', hue: 30, taken: 'last month', location: 'No GPS', device: 'Legacy Mobile camera', size: '3.9 MB', detail: 'Lunch, slightly burned.' },
    { id: 'v-ph3', name: 'Screenshot_12.png', folder: 'Screenshots', kind: 'photo', hue: 270, taken: 'last month', location: '—', device: 'Legacy OS screen', size: '1.6 MB', detail: 'Bus timetable.' },
  ],
  history: [
    { time: '20:40', title: 'Headlines — Bus line 42 ends night runs', siteId: 'g1' },
    { time: '20:31', title: 'Legacy Maps — City Library', siteId: 'maps' },
  ],
};
