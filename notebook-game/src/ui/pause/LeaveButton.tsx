import { useState } from 'react';

/** Back to the main menu, on the second click: the save is from this morning. */
export function LeaveButton() {
  const [asking, setAsking] = useState(false);
  if (!asking) {
    return (
      <button type="button" className="ui-btn is-quiet" onClick={() => setAsking(true)}>
        Main menu
      </button>
    );
  }
  return (
    <button type="button" className="ui-btn is-quiet" onClick={() => window.location.reload()} onBlur={() => setAsking(false)} autoFocus>
      Leave and lose today
    </button>
  );
}
