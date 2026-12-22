import { useEffect, useRef } from 'react';

// Keys still being hit when the card shows up must not press its button.
const DELAY_MS = 500;

/** Enter presses the main button of the card on screen. */
export function useEnterKey(action: () => void) {
  const latest = useRef(action);
  latest.current = action;
  useEffect(() => {
    const since = performance.now();
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== 'Enter' || e.repeat || performance.now() - since < DELAY_MS) return;
      e.preventDefault();
      latest.current();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
}
