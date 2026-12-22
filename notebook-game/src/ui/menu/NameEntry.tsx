import { useState, type FormEvent } from 'react';
import { useGame } from '../../game/store';
import { Label } from '../kit/Label';
import { Masthead } from '../kit/Masthead';

/** The label is still blank: the player writes who receives the box. */
export function NameEntry() {
  const saved = useGame((s) => s.playerName);
  const setPlayerName = useGame((s) => s.setPlayerName);
  const [name, setName] = useState(saved ?? '');
  const ready = name.trim().length > 0;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (ready) setPlayerName(name.trim());
  };

  return (
    <Label>
      <form onSubmit={submit}>
        <Masthead>
          <div>
            <label htmlFor="player-name">To</label>
            <input
              id="player-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              autoComplete="off"
              spellCheck={false}
              autoFocus
              maxLength={24}
            />
          </div>
        </Masthead>
        <button type="submit" className="label-row is-primary" disabled={!ready}>
          <span>That is me</span>
        </button>
      </form>
    </Label>
  );
}
