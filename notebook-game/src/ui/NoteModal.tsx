import { useGame } from '../game/store';
import { NOTE } from '../game/routine';

// The card that came in the box, open in front of the player.
export function NoteModal() {
  const open = useGame((s) => s.modal === 'note');
  const keep = useGame((s) => !s.placed.note);
  if (!open) return null;
  return (
    <div className="note-modal">
      <div className="note-paper">
        {NOTE.lines.map((l) => (
          <p key={l}>{l}</p>
        ))}
        <p className="note-sign">{NOTE.sign}</p>
      </div>
      <div className="modal-hint">
        <kbd>E</kbd>
        <span>{keep ? 'Keep the note' : 'Close'}</span>
      </div>
    </div>
  );
}
