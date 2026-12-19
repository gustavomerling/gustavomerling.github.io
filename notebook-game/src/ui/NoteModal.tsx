import { useGame } from '../game/store';
import { NOTE } from '../game/routine';

/** O cartão que veio na caixa, aberto na frente do jogador. */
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
        <span>{keep ? 'Guardar o bilhete' : 'Fechar'}</span>
      </div>
    </div>
  );
}
