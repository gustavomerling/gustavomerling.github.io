/** Files preview contents: a folder tree with text previews. */

export type FilerKind = 'folder' | 'text' | 'image' | 'archive';

export interface FilerItem {
  id: string;
  name: string;
  kind: FilerKind;
  /** Parent folder path ('' = root). */
  path: string;
  size: string;
  modified: string;
  body: string[];
}

export const FILER_ITEMS: FilerItem[] = [
  { id: 'd-documents', name: 'Documents', kind: 'folder', path: '', size: '—', modified: '03/14', body: [] },
  { id: 'd-pictures', name: 'Pictures', kind: 'folder', path: '', size: '—', modified: '03/14', body: [] },
  { id: 'd-downloads', name: 'Downloads', kind: 'folder', path: '', size: '—', modified: '03/12', body: [] },

  { id: 'd-work', name: 'Work', kind: 'folder', path: 'Documents', size: '—', modified: '03/13', body: [] },
  { id: 'd-personal', name: 'Personal', kind: 'folder', path: 'Documents', size: '—', modified: '03/14', body: [] },
  { id: 'd-screenshots', name: 'Screenshots', kind: 'folder', path: 'Pictures', size: '—', modified: '03/14', body: [] },

  { id: 'cv', name: 'resume.txt', kind: 'text', path: 'Documents/Personal', size: '3 KB', modified: '03/10', body: ['Marina Alves — analyst.', 'Consulting contracts, operations support, and spreadsheets somebody else gets credit for.'] },
  { id: 'addr', name: 'new_address.txt', kind: 'text', path: 'Documents/Personal', size: '2 KB', modified: '03/14', body: ['Temporary address:', 'Vale Farm road — the house past the eucalyptus line. Do not use Palm Street.'] },
  { id: 'contract', name: 'contract-notes.txt', kind: 'text', path: 'Documents/Work', size: '5 KB', modified: '03/12', body: ['The signed copy lives in Legacy Cloud. This is the version with the numbers edited.', 'Keep both. They will be asked about both.'] },
  { id: 'sheet', name: 'march-sheet.txt', kind: 'text', path: 'Documents/Work', size: '8 KB', modified: '03/13', body: ['Qty × unit values for March.', 'Pairs add to a multiple of 10 — that part is kind. The rest is not.'] },
  { id: 'img4821', name: 'IMG_4821.jpg', kind: 'image', path: 'Pictures', size: '4.8 MB', modified: '03/14', body: ['Metadata: 23:14 · GPS 40.7128, -74.0060', 'Last photo taken on this device.'] },
  { id: 'shot0314', name: 'Screenshot_0314.png', kind: 'image', path: 'Pictures/Screenshots', size: '1.9 MB', modified: '03/14', body: ['Chat conversation open.'] },
  { id: 'shot0313', name: 'Screenshot_0313.png', kind: 'image', path: 'Pictures/Screenshots', size: '1.6 MB', modified: '03/13', body: ['Estate Bank email open.'] },
  { id: 'bill', name: 'hotel-receipt.txt', kind: 'text', path: 'Downloads', size: '1 KB', modified: '03/12', body: ['Baixa Hotel — one night, R$ 420.00.', 'Paid by Debit card ending 4821.'] },
  { id: 'backup', name: 'full_backup.zip', kind: 'archive', path: 'Downloads', size: '412 MB', modified: '03/13', body: ['Shared by Marina — read only.', 'Private/.backup (14 files) · contracts (3) · photos (206)'] },
];

export function itemsInFolder(path: string): FilerItem[] {
  return FILER_ITEMS.filter((item) => item.path === path);
}

/** Numeric size for sorting: KB/MB aware, folders first-friendly (0). */
export function sizeValue(size: string): number {
  const n = Number.parseFloat(size);
  if (Number.isNaN(n)) return 0;
  return size.includes('MB') ? n * 1024 : n;
}

/** Sort key for the demo `MM/DD` dates within the current season. */
export function dateValue(modified: string): number {
  const [m, d] = modified.split('/').map(Number);
  return (m ?? 0) * 100 + (d ?? 0);
}
