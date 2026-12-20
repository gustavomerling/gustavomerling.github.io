/**
 * Chatto demo conversations for the Glasshouse web app. Names echo the
 * inherited-profile cast (Marina, Henrique Salles, Odete) so the modal
 * layer stays in the same fiction as the OS, without importing from os/.
 */

export interface ChatMessage {
  from: 'me' | 'them';
  text: string;
  time: string;
}

export interface Conversation {
  id: string;
  name: string;
  /** One-line context under the name (presence, group, last seen). */
  note: string;
  online: boolean;
  unread: number;
  messages: ChatMessage[];
}

export const CHATTO_CONVERSATIONS: Conversation[] = [
  {
    id: 'marina',
    name: 'Marina',
    note: 'online now',
    online: true,
    unread: 2,
    messages: [
      { from: 'them', text: 'If something happens to me, start with the contracts.', time: '23:41' },
      { from: 'them', text: 'The signed one. Not the draft.', time: '23:41' },
      { from: 'me', text: 'Marina? Are you okay?', time: '23:58' },
    ],
  },
  {
    id: 'henrique',
    name: 'Henrique Salles',
    note: 'Consulting · last seen 18:07',
    online: false,
    unread: 1,
    messages: [
      { from: 'them', text: 'We need to talk about what was agreed.', time: '18:07' },
      { from: 'them', text: 'Come to the office tomorrow morning. Bring the signed contract — the paper one.', time: '18:08' },
    ],
  },
  {
    id: 'odete',
    name: 'Odete',
    note: 'Family',
    online: false,
    unread: 0,
    messages: [
      { from: 'them', text: 'The key is in the drawer, under the good scissors.', time: '03/12' },
      { from: 'me', text: 'Found it. Thank you.', time: '03/12' },
      { from: 'them', text: 'Your mother’s recipe box is on top if you want it.', time: '03/12' },
    ],
  },
  {
    id: 'building',
    name: 'Palm Street — building group',
    note: '12 neighbours · very public',
    online: false,
    unread: 3,
    messages: [
      { from: 'them', text: 'Who left the corridor light on again?', time: '21:14' },
      { from: 'them', text: 'Reminder: the glass doors stay visible. That is the point of glass doors.', time: '21:15' },
      { from: 'them', text: 'Elevator inspection on Thursday.', time: '21:20' },
    ],
  },
];
