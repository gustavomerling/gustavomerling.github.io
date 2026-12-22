import { createContext, useContext, useEffect } from 'react';

export interface ClueScope {
  clueId: string;
  /** A fact is already a link somewhere in the text: the bar below does not repeat it. */
  show: (factId: string) => () => void;
}

/** Set by ClueGate around an open clue. */
export const ClueContext = createContext<ClueScope | null>(null);
export const useClueScope = () => useContext(ClueContext);

/** Tells the bar which facts the text already shows. */
export function useShownFacts(scope: ClueScope | null, factIds: string[]) {
  const key = factIds.join('|');
  const show = scope?.show;
  useEffect(() => {
    if (!show || !key) return;
    const undo = key.split('|').map(show);
    return () => undo.forEach((fn) => fn());
  }, [show, key]);
}
