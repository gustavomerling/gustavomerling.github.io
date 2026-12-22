import { useGame } from '../game/store';
import { clueApp, clueLines, storyClues } from '../game/clues';
import { NOTE } from '../game/routine';

// The card that came in the box, open in front of the player, with whatever else was printed there.
export function NoteModal() {
  const open = useGame((s) => s.modal === 'note');
  const keep = useGame((s) => !s.placed.note);
  const story = useGame((s) => s.currentStory);
  if (!open) return null;
  const extra = storyClues(story).find((n) => n.id === 'relationship' && clueApp(n) === 'box');
  return (
    <div className="note-modal">
      <div className="note-paper">
        {NOTE.lines.map((l) => (
          <p key={l}>{l}</p>
        ))}
        <p className="note-sign">{NOTE.sign}</p>
      </div>
      {extra && (
        <div className="note-box">
          {clueLines(extra).map((line, i) => (
            <p key={i}>{line || '\u00a0'}</p>
          ))}
        </div>
      )}
      <div className="modal-hint">
        <kbd>E</kbd>
        <span>{keep ? 'Keep the note' : 'Close'}</span>
      </div>
    </div>
  );
}
