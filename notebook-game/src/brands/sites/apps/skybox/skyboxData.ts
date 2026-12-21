/**
 * Legacy Cloud cloud contents for the web app demo, mirroring the Legacy Browser browser
 * site (src/os/data/sites.ts): a backup folder, signed contract, a backup
 * shared by Marina, and files that require a password to open.
 */

export type SkyKind = 'folder' | 'text' | 'pdf' | 'archive' | 'image';

export interface SkyItem {
  id: string;
  name: string;
  kind: SkyKind;
  /** Parent folder path ('' = My Legacy Cloud root). */
  path: string;
  size: string;
  modified: string;
  sharedBy?: string;
  locked?: boolean;
  body?: string[];
  contents?: string[];
}

export const SKY_ITEMS: SkyItem[] = [
  { id: 'f-private', name: 'Private', kind: 'folder', path: '', size: '—', modified: '03/14' },
  { id: 'f-restricted', name: 'Restricted', kind: 'folder', path: '', size: '—', modified: '03/10' },
  {
    id: 'zip-backup',
    name: 'full_backup.zip',
    kind: 'archive',
    path: '',
    size: '412 MB',
    modified: '03/13',
    sharedBy: 'Marina',
    contents: ['Private/.backup (14 files)', 'Private/contracts (3 files)', 'photos/ (206 files)', 'mailo-export.mbox'],
  },
  { id: 'f-photos', name: 'photos', kind: 'folder', path: '', size: '—', modified: '03/12' },

  { id: 'f-backup', name: '.backup', kind: 'folder', path: 'Private', size: '—', modified: '03/14' },
  { id: 'f-contracts', name: 'contracts', kind: 'folder', path: 'Private', size: '—', modified: '03/12' },

  {
    id: 't-new-address',
    name: 'new_address.txt',
    kind: 'text',
    path: 'Private/.backup',
    size: '2 KB',
    modified: '03/14',
    body: ['Temporary address:', 'Vale Farm road — the house past the eucalyptus line.', 'Do not use Palm Street. Anything sent there is read by someone else first.'],
  },
  {
    id: 'p-signed',
    name: 'signed_contract.pdf',
    kind: 'pdf',
    path: 'Private/contracts',
    size: '1.2 MB',
    modified: '03/12',
    body: ['Consulting agreement — signed copy.', 'Parties: Henrique Salles / Operations Directorate.', 'Status: signed. The draft with the different numbers stays in Drafts, not here.'],
  },
  {
    id: 'i-palm',
    name: 'IMG_4821.jpg',
    kind: 'image',
    path: 'photos',
    size: '4.8 MB',
    modified: '03/14',
    body: ['Metadata: 23:14 · GPS 40.7128, -74.0060', 'Last photo taken on this device.'],
  },

  // Restricted: four files that require a password to open.
  {
    id: 'r-diary',
    name: 'diary_2026.txt',
    kind: 'text',
    path: 'Restricted',
    size: '18 KB',
    modified: '03/14',
    locked: true,
    body: ['March. The meetings moved downstairs. Paper only from now on.', 'If anything happens to me, the contracts folder knows more than I ever said out loud.'],
  },
  {
    id: 'r-ledger',
    name: 'ledger_march.pdf',
    kind: 'pdf',
    path: 'Restricted',
    size: '860 KB',
    modified: '03/11',
    locked: true,
    body: ['March ledger — consulting payments.', 'Two transfers out do not match any invoice in Drive. They match a person.'],
  },
  {
    id: 'r-codes',
    name: 'backup_codes.txt',
    kind: 'text',
    path: 'Restricted',
    size: '1 KB',
    modified: '03/09',
    locked: true,
    body: ['Backup codes are not in this file. That would defeat the purpose.', 'The paper copy is in the drawer, under the good scissors.'],
  },
  {
    id: 'r-letter',
    name: 'marina_letter.txt',
    kind: 'text',
    path: 'Restricted',
    size: '3 KB',
    modified: '03/08',
    locked: true,
    body: ['You kept my outbox for me, so I will keep this short:', 'the notebook is the whole story. Start at the note, end at the prints. — M.'],
  },
];

export function itemsIn(path: string): SkyItem[] {
  return SKY_ITEMS.filter((item) => item.path === path);
}

export function folderPaths(): string[] {
  const paths = new Set<string>(['']);
  for (const item of SKY_ITEMS) {
    if (item.kind === 'folder') paths.add(item.path === '' ? item.name : `${item.path}/${item.name}`);
  }
  return [...paths];
}
