import { useState } from 'react';
import { clearGameData } from '../../game/slices/menu';

/** Erases the name and the save, on the second click. */
export function ClearData() {
  const [asking, setAsking] = useState(false);
  if (!asking) {
    return (
      <button type="button" className="label-link" onClick={() => setAsking(true)}>
        Clear data
      </button>
    );
  }
  return (
    <button type="button" className="label-link is-danger" onClick={clearGameData} onBlur={() => setAsking(false)} autoFocus>
      Erase my name and save
    </button>
  );
}
