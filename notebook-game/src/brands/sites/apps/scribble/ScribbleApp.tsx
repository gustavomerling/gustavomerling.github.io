import { useState } from 'react';
import { Plus } from 'lucide-react';
import { AppBrandRow } from '../AppBrandRow';

interface ScribbleAppProps {
  mobile: boolean;
  palette: string[];
}

interface Note {
  id: string;
  title: string;
  body: string;
}

const INITIAL_NOTES: Note[] = [
  { id: 'n1', title: 'Drawer', body: 'The key is in the drawer, under the good scissors.\nRecipe box is on top if you want it.' },
  { id: 'n2', title: 'Tomorrow', body: 'Bring the signed contract — the paper one.\nLeave the notebook at home.' },
  { id: 'n3', title: 'Groceries', body: 'Coffee (the good one).\nCarrot cake things for Sunday.' },
];

/** Notes notes preview: list + editable note body. */
export function ScribbleApp({ mobile, palette }: ScribbleAppProps) {
  const [notes, setNotes] = useState<Note[]>(INITIAL_NOTES);
  const [selectedId, setSelectedId] = useState<string>(INITIAL_NOTES[0].id);

  const selected = notes.find((n) => n.id === selectedId) ?? notes[0];

  const addNote = () => {
    const note: Note = { id: `n${Date.now()}`, title: 'Untitled', body: '' };
    setNotes((prev) => [note, ...prev]);
    setSelectedId(note.id);
  };

  const editBody = (body: string) =>
    setNotes((prev) => prev.map((n) => (n.id === selected.id ? { ...n, body } : n)));

  const editTitle = (title: string) =>
    setNotes((prev) => prev.map((n) => (n.id === selected.id ? { ...n, title } : n)));

  return (
    <div className={`bs-native${mobile ? ' bs-native--mobile' : ''}`}>
      <AppBrandRow brandId="notes" name="Notes" palette={palette}>
        <button type="button" className="bs-native-reset" onClick={addNote}>
          <Plus size={14} aria-hidden /> New note
        </button>
      </AppBrandRow>
      <div className="bs-scribble">
        <nav className="bs-mail-folders" aria-label="Notes">
          {notes.map((note) => (
            <button
              key={note.id}
              type="button"
              className={`bs-mail-folder${note.id === selected.id ? ' is-active' : ''}`}
              onClick={() => setSelectedId(note.id)}
              aria-current={note.id === selected.id ? 'true' : undefined}
            >
              {note.title.trim() || 'Untitled'}
            </button>
          ))}
        </nav>
        <span className="bs-scribble-pane">
          <input
            type="text"
            className="bs-scribble-title"
            value={selected.title}
            onChange={(e) => editTitle(e.target.value)}
            aria-label="Note title"
            placeholder="Untitled"
          />
          <textarea
            className="bs-scribble-editor"
            value={selected.body}
            onChange={(e) => editBody(e.target.value)}
            aria-label={`Note ${selected.title}`}
            rows={9}
          />
        </span>
      </div>
      <p className="bs-native-note">Someone always leaves one — synced everywhere, anyway.</p>
    </div>
  );
}
