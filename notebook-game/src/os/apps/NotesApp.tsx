import { useState } from 'react';
import { FileLock, StickyNote } from 'lucide-react';
import { ClueGate } from '../../device/ClueGate';
import { useDevice } from '../../device/DeviceContext';
import { clueOfItem } from '../../device/deviceItems';
import { useClueLocked } from '../../device/useClue';
import { useFileSystem } from '../../device/useFileSystem';
import { NOTES_FOLDER } from '../../device/victimFiles';
import { findNode, type FsNode } from '../data/files';
import { NoteReader } from './NoteReader';

// Text editor. With no file open it is a blank draft or, on the received notebook, the list of saved notes.
export function NotesApp({ fileId }: { fileId?: string }) {
  const root = useFileSystem();
  const owner = useDevice();
  const [picked, setPicked] = useState<string | null>(null);
  const openId = picked ?? fileId;
  const node = openId ? findNode(root, openId) : null;
  const file = node?.kind === 'file' ? node : null;
  const notes = findNode(root, NOTES_FOLDER);

  if (!file && owner === 'victim' && notes?.kind === 'folder') return <NoteList notes={notes.children} onOpen={setPicked} />;

  const editor = <NoteEditor key={file?.id ?? 'new'} name={file?.name ?? 'Untitled'} initial={file?.content ?? ''} />;
  return file ? (
    clueOfItem(file.id) ? (
      <div key={file.id} className="app-notes is-clue">
        <ClueGate itemId={file.id}>
          <NoteReader name={file.name} content={file.content} />
        </ClueGate>
      </div>
    ) : (
      editor
    )
  ) : (
    editor
  );
}

function NoteList({ notes, onOpen }: { notes: FsNode[]; onOpen: (id: string) => void }) {
  const isLocked = useClueLocked();
  return (
    <div className="app-notes">
      <div className="app-toolbar">
        <strong className="notes-name">Saved notes</strong>
      </div>
      <ul className="file-list">
        {notes.map((note) => (
          <li key={note.id}>
            <button type="button" className="file-row" onClick={() => onOpen(note.id)}>
              {isLocked(note.id) ? <FileLock size={15} /> : <StickyNote size={15} />}
              <span>{note.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function NoteEditor({ name, initial }: { name: string; initial: string }) {
  const [text, setText] = useState(initial);
  const changed = text !== initial;
  return (
    <div className="app-notes">
      <div className="app-toolbar">
        <strong className="notes-name">{name}</strong>
        <span className="notes-state">{changed ? 'Edited' : 'Saved'}</span>
      </div>
      <textarea
        className="notes-area"
        value={text}
        onChange={(e) => setText(e.target.value)}
        spellCheck={false}
        placeholder="Write something..."
      />
      <div className="app-statusbar">
        <span>{text.length} characters</span>
        <span>changes only in this session</span>
      </div>
    </div>
  );
}
