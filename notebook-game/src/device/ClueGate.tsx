import { useEffect, useState, type ReactNode } from 'react';
import { KeyRound, Lock } from 'lucide-react';
import { useGame } from '../game/store';
import { findNode } from '../game/clues';
import { clueOfItem } from './deviceItems';
import { useClueLocked } from './useClue';
import './clue.css';

interface ClueGateProps {
  /** Id of the item on screen; items that are not clues pass straight through. */
  itemId: string;
  children: ReactNode;
}

/** Holds a clue behind its password or date, and marks it as found once it is on screen. */
export function ClueGate({ itemId, children }: ClueGateProps) {
  const id = clueOfItem(itemId);
  const locked = useClueLocked()(itemId);
  const kind = useGame((s) => (id ? findNode(s.currentStory, id)?.lockKind : undefined));
  const [draft, setDraft] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    if (id && !locked) useGame.getState().findClue(id);
  }, [id, locked]);

  if (!id || !locked) return <>{children}</>;

  const wanted = kind === 'date' ? 'date' : 'password';
  return (
    <form
      className="clue-gate"
      onSubmit={(e) => {
        e.preventDefault();
        if (!useGame.getState().openClue(id, draft)) {
          setError(true);
          setDraft('');
        }
      }}
    >
      <p>
        <Lock size={14} aria-hidden /> {kind === 'date' ? 'Enter the date to see this record.' : 'Protected. Enter the password.'}
      </p>
      <div className="clue-gate-row">
        <input
          type="text"
          value={draft}
          onChange={(e) => {
            setDraft(e.target.value);
            setError(false);
          }}
          placeholder={kind === 'date' ? 'Month and day, e.g. May 9' : 'Password'}
          aria-label={wanted}
          autoComplete="off"
          spellCheck={false}
        />
        <button type="submit" disabled={!draft.trim()}>
          <KeyRound size={13} aria-hidden /> Open
        </button>
      </div>
      {error && <p className="clue-gate-error" role="alert">Wrong {wanted}. It must be written somewhere else.</p>}
    </form>
  );
}
