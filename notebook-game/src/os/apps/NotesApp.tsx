import { useState } from 'react';
import { useGame } from '../../game/store';
import { FILE_SYSTEMS, findNode } from '../data/files';

/** Editor de texto. Sem arquivo aberto, vira um rascunho em branco. */
export function NotesApp({ fileId }: { fileId?: string }) {
  const profile = useGame((s) => s.osProfile);
  const root = FILE_SYSTEMS[profile];
  const node = fileId ? findNode(root, fileId) : null;
  const file = node?.kind === 'file' ? node : null;
  return <NoteEditor key={`${profile}:${fileId ?? 'novo'}`} name={file?.name ?? 'Sem título'} initial={file?.content ?? ''} />;
}

function NoteEditor({ name, initial }: { name: string; initial: string }) {
  const [text, setText] = useState(initial);
  const changed = text !== initial;
  return (
    <div className="app-notes">
      <div className="app-toolbar">
        <strong className="notes-name">{name}</strong>
        <span className="notes-state">{changed ? 'Editado' : 'Salvo'}</span>
      </div>
      <textarea
        className="notes-area"
        value={text}
        onChange={(e) => setText(e.target.value)}
        spellCheck={false}
        placeholder="Escreva algo..."
      />
      <div className="app-statusbar">
        <span>{text.length} caracteres</span>
        <span>alterações só nesta sessão</span>
      </div>
    </div>
  );
}
