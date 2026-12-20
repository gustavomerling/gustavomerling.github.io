import type { OsProfile } from '../../game/slices/os';

export interface MailMessage {
  id: string;
  from: string;
  subject: string;
  time: string;
  body: string;
}

// Sample inbox by profile.
const BASE_MAILBOXES: Record<OsProfile, MailMessage[]> = {
  work: [
    {
      id: 'w1',
      from: 'Finance team',
      subject: 'Month-end closing',
      time: '08:12',
      body: 'Good morning, {name}.\n\nThe cost spreadsheet is already updated in the Work folder. Only your review is missing before Thursday\'s meeting.\n\nRegards.',
    },
    {
      id: 'w2',
      from: 'Aurora Supplier',
      subject: 'Contract renewal',
      time: 'Yesterday',
      body: 'Dear {name},\n\nPlease find attached the renewal draft. We ask you to pay attention to clause 9, which deals with prior notice.\n\nSincerely,\nAurora team.',
    },
    {
      id: 'w3',
      from: 'Human Resources',
      subject: 'Vacation reminder',
      time: 'Mon',
      body: 'Hello, {name}.\n\nYour vacation balance is available for scheduling until the end of the quarter. Reply to this email with your preferred dates.',
    },
  ],
  case: [
    {
      id: 'c1',
      from: 'Odete',
      subject: 'You forgot your key here',
      time: '23:41',
      body: 'Hey,\n\nThe key you left with me is in the drawer. If you need it, just stop by. Do not disappear like that again.\n\nOdete.',
    },
    {
      id: 'c2',
      from: 'Henrique Salles',
      subject: 'Pending matter',
      time: '18:07',
      body: 'Marina,\n\nWe need to talk about what was agreed. Please reply today. I will not insist forever.\n\nHenrique.',
    },
    {
      id: 'c3',
      from: 'Notifications',
      subject: 'Reservation confirmed',
      time: '03/14',
      body: 'Your reservation at the Baixa hotel is confirmed for the 14th. Present this email at the reception.',
    },
  ],
};

/**
 * Returns the inbox personalized with the player's name.
 * If no name is given, uses a generic greeting.
 */
export function getMailbox(profile: OsProfile, playerName: string | null): MailMessage[] {
  const name = playerName || 'you';
  return BASE_MAILBOXES[profile].map((msg) => ({
    ...msg,
    body: msg.body.replace(/\{name\}/g, name),
  }));
}

// Legacy export to keep compatibility.
export const MAILBOXES = BASE_MAILBOXES;

