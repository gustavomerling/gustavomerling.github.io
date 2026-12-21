/**
 * LeMail inbox content for the web app demo. Mirrors the inherited-profile
 * mailbox already used by the Legacy Browser browser site (src/os/data/sites.ts),
 * kept here so the brands layer stays self-contained.
 */

export type MailFolderId = 'inbox' | 'sent' | 'drafts' | 'spam' | 'archive';

export interface MailFolder {
  id: MailFolderId;
  label: string;
}

export const MAIL_FOLDERS: MailFolder[] = [
  { id: 'inbox', label: 'Inbox' },
  { id: 'sent', label: 'Sent' },
  { id: 'drafts', label: 'Drafts' },
  { id: 'spam', label: 'Spam' },
  { id: 'archive', label: 'Archive' },
];

export interface MailMessage {
  id: string;
  folder: MailFolderId;
  from: string;
  subject: string;
  time: string;
  body: string[];
  unread?: boolean;
  /** Attachment file name, when the message carries one. */
  attachment?: string;
}

export const MAIL_MESSAGES: MailMessage[] = [
  {
    id: 'm1',
    folder: 'inbox',
    from: 'Marina',
    subject: 'If something happens to me',
    time: '23:41',
    unread: true,
    body: [
      'If you are reading this, do not trust anyone.',
      'Everything I could not say out loud is in the files. Start with the contracts — the signed one, not the draft. And the key is exactly where I told you it would be.',
    ],
  },
  {
    id: 'm2',
    folder: 'inbox',
    from: 'Henrique Salles',
    subject: 'Pending matter',
    time: '18:07',
    unread: true,
    attachment: 'contract_signed.pdf',
    body: [
      'We need to talk about what was agreed.',
      'Come to the office tomorrow morning. Bring the signed contract — the paper one. Leave the notebook at home.',
    ],
  },
  {
    id: 'm3',
    folder: 'inbox',
    from: 'Estate Bank',
    subject: 'Movement alert',
    time: 'Yesterday',
    unread: true,
    attachment: 'statement_0314.pdf',
    body: [
      'An instant transfer of R$ 15,400.00 was completed from your checking account.',
      'If you did not recognize this movement, sign in to Estate Bank and review the statement. Estate keeps every movement in writing.',
    ],
  },
  {
    id: 'm4',
    folder: 'inbox',
    from: 'Odete',
    subject: 'Key in the drawer',
    time: '03/12',
    body: [
      'Drop by when you can.',
      'The key is in the drawer, under the good scissors. Your mother’s recipe box is on top if you want it.',
    ],
  },
  {
    id: 'm5',
    folder: 'sent',
    from: 'You',
    subject: 'Re: Pending matter',
    time: '03/11',
    body: ['Received. I will bring the paper copy tomorrow and leave the notebook at home.'],
  },
  {
    id: 'm6',
    folder: 'sent',
    from: 'You',
    subject: 'Address confirmation',
    time: '03/09',
    body: ['Confirming the new address for delivery. Palm Street is no longer correct; use the address in Legacy Cloud.'],
  },
  {
    id: 'm7',
    folder: 'drafts',
    from: 'You',
    subject: '(no subject)',
    time: '03/14',
    body: ['Unsent. Started three times. Deleted three times. —'],
  },
  {
    id: 'm8',
    folder: 'spam',
    from: 'Prize Desk',
    subject: 'You have WON',
    time: '03/08',
    body: ['Congratulations! Reply within 24 hours to claim your prize. This mailbox finds these for you automatically.'],
  },
];
