import type { OsProfile } from '../../game/slices/os';

export interface FsFile {
  id: string;
  name: string;
  kind: 'file';
  content: string;
}

export interface FsFolder {
  id: string;
  name: string;
  kind: 'folder';
  children: FsNode[];
}

export type FsNode = FsFile | FsFolder;

const file = (id: string, name: string, content: string): FsFile => ({ id, name, kind: 'file', content });
const folder = (id: string, name: string, children: FsNode[]): FsFolder => ({ id, name, kind: 'folder', children });

// Sample content by profile. Later it will be generated along with the mystery.
export const FILE_SYSTEMS: Record<OsProfile, FsFolder> = {
  work: folder('root', 'Home', [
    folder('trabalho', 'Work', [
      file(
        'relatorio',
        'Weekly report.txt',
        'Weekly report\n\n- Cost closing completed.\n- Review supplier contract by Friday.\n- Team meeting on Thursday, 2pm.\n',
      ),
      file(
        'custos',
        'Cost spreadsheet.csv',
        'category,planned,actual\nServers,4200,4310\nLicenses,1800,1800\nTravel,900,640\n',
      ),
      file('ata', 'Meeting minutes.txt', 'Minutes of Monday meeting\n\n1. Schedule approved.\n2. New supplier in testing.\n3. Nothing pending for the team.\n'),
    ]),
    folder('contratos', 'Contracts', [
      file('contrato', 'Supplier contract.txt', 'Service agreement\n\nClause 4 — Delivery deadline is 30 calendar days.\nClause 9 — Termination with 15 days prior notice.\n'),
    ]),
    folder('modelos', 'Templates', [
      file('proposta', 'Proposal template.txt', 'Commercial proposal\n\nIntroduction\nScope\nDeadlines\nValues\n'),
    ]),
  ]),

  case: folder('root', 'Home', [
    folder('marina', 'Marina', [
      file(
        'diario',
        'Diary.txt',
        'I no longer trust what they say about me.\nIf something happens, the answers are in the folders. They always were.\n',
      ),
      file('viagem', 'Trip - Lisbon.txt', 'Outbound ticket: 03/14\nHotel: Baixa\nKeep the receipt in the Downloads folder.\n'),
      file(
        'lembrancas',
        'Memories.txt',
        'Old farm, summer 2009.\nWe were happy in that place.\nNo one knew where the key was.\n',
      ),
    ]),
    folder('bagunca', 'Loose stuff', [
      file('lista', 'Shopping list.txt', 'Coffee\nBread\nBatteries\nNew notebook\n'),
      file('rascunho', 'Untitled draft.txt', 'I need to call Henrique.\nAsk about the contract and the box.\n'),
      file('contatos', 'Old contacts.txt', 'Odete - 3321\nRogerio - work\nHelena - do not call\n'),
    ]),
    folder('downloads', 'Downloads', [
      file('comprovante', 'Receipt.txt', 'Payment confirmed.\nAmount: R$ 2,400.00\nBeneficiary: ---\n'),
      file('backup', 'old backup.txt', 'If you are reading this, also open the hidden folders in the terminal.\n'),
    ]),
  ]),
};

export function findNode(root: FsFolder, id: string): FsNode | null {
  if (root.id === id) return root;
  for (const child of root.children) {
    if (child.id === id) return child;
    if (child.kind === 'folder') {
      const found = findNode(child, id);
      if (found) return found;
    }
  }
  return null;
}

// Folder path from root to the requested folder (for "pwd" and the breadcrumb).
export function folderPath(root: FsFolder, id: string): FsFolder[] | null {
  if (root.id === id) return [root];
  for (const child of root.children) {
    if (child.kind !== 'folder') continue;
    const sub = folderPath(child, id);
    if (sub) return [root, ...sub];
  }
  return null;
}

// Resolves a name or id inside a folder (for the terminal).
export function childByName(folderNode: FsFolder, name: string): FsNode | null {
  const q = name.toLowerCase();
  return folderNode.children.find((c) => c.name.toLowerCase() === q || c.id.toLowerCase() === q) ?? null;
}
