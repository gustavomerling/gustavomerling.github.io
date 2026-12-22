import { useKeyboardCaptured } from '../../interaction/useKeyboardCaptured';
import { useShallow } from 'zustand/react/shallow';
import { useGame } from '../../game/store';
import { Key } from '../kit/Key';
import { hintsFor } from './hintsFor';

/** The keys that work now, in the corner. */
export function KeyHints() {
  const captured = useKeyboardCaptured();
  const state = useGame(useShallow(({ phase, noteRead, modal, seat, caseOpened }) => ({ phase, noteRead, modal, seat, caseOpened })));
  return (
    <ul className="key-hints">
      {hintsFor(state, captured).map(([keys, action]) => (
        <li key={action}>
          <span>
            {keys.map((k) => (
              <Key key={k}>{k}</Key>
            ))}
          </span>
          {action}
        </li>
      ))}
    </ul>
  );
}
