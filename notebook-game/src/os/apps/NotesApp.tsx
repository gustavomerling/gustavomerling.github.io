import { useState } from 'react';
import { useGame } from '../../game/store';
import { FILE_SYSTEMS, findNode } from '../data/files';

// Text editor. With no file open, becomes a blank draft.
export function NotesApp({ fileId }: { fileId?: string }) {
  const profile = useGame((s) => s.osProfile);
  const root = FILE_SYSTEMS[profile];
  const node = fileId ? findNode(root, fileId) : null;
  const file = node?.kind === 'file' ? node : null;
  return <NoteEditor key={`${profile}:${fileId ?? 'new'}`} name={file?.name ?? 'Untitled'} initial={file?.content ?? ''} />;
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
