// Files of the received notebook: the victim's folders, with the clues of the story among them.
import { clueLines, findNode as findClueNode } from '../game/clues';
import type { StoryData } from '../game/story';
import type { FsFile, FsFolder, FsNode } from '../os/data/files';
import { clueItemId } from './deviceItems';

const file = (id: string, name: string, content: string): FsFile => ({ id, name, kind: 'file', content });
const folder = (id: string, name: string, children: FsNode[]): FsFolder => ({ id, name, kind: 'folder', children });

// Where each clue is saved and under which name. Notes also show up in the Notes app.
const SPOTS: Record<string, { folder: string; name: string }> = {
  'note-initial': { folder: 'notes', name: 'Personal note.txt' },
  'notes-reasons': { folder: 'notes', name: 'Old notes.txt' },
  'file-reasons': { folder: 'documents', name: 'reasons.txt' },
  'sheet-method': { folder: 'backup', name: 'Backup_2019.xlsx' },
  'file-method': { folder: 'config', name: 'method.txt' },
  'file-backup': { folder: 'final', name: 'full_backup.txt' },
  'terminal-method': { folder: 'system', name: 'records.log' },
  'terminal-proof': { folder: 'system', name: 'proof.txt' },
};

/** Folder whose files the Notes app lists. */
export const NOTES_FOLDER = 'notes';

export function victimFiles(story: StoryData): FsFolder {
  const cluesIn = (folderId: string): FsFile[] =>
    Object.entries(SPOTS).flatMap(([id, spot]) => {
      const node = spot.folder === folderId ? findClueNode(story, id) : undefined;
      return node ? [file(clueItemId(id), spot.name, clueLines(node).join('\n'))] : [];
    });
  // Hidden folders exist only when the story put something in them.
  const hidden = (id: string, name: string) => {
    const files = cluesIn(id);
    return files.length ? [folder(id, name, files)] : [];
  };

  return folder('root', 'Home', [
    folder(NOTES_FOLDER, 'Notes', [
      file('shopping', 'Shopping list.txt', 'Coffee\nBread\nBatteries\nLight bulb for the hallway\n'),
      ...cluesIn(NOTES_FOLDER),
      file('films', 'Films to watch.txt', 'The one with the lighthouse\nThe one Odete keeps talking about\n'),
    ]),
    folder('documents', 'Documents', [
      file('letter', 'Letter to the landlord.txt', 'The hallway light has been out since January.\nI am not asking for much.\n'),
      ...cluesIn('documents'),
      ...hidden('backup', '.backup'),
    ]),
    folder('desktop', 'Desktop', [
      file('todo', 'todo.txt', '[x] water the plants\n[ ] return the library books\n[ ] call home\n'),
      ...hidden('config', '.config'),
    ]),
    folder('downloads', 'Downloads', [
      file('receipt', 'Receipt.txt', 'Corner Market\nBeans, rice, soap\nThank you, come back soon.\n'),
    ]),
    ...hidden('system', 'System'),
    ...hidden('final', '.backup_final'),
  ]);
}
