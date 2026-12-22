import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { ClueContext } from './ClueContext';
import { PinBar } from './PinBar';

/** An open clue on screen: its text links to the case board, with the pin bar below. */
export function OpenClue({ clueId, bar, children }: { clueId: string; bar: boolean; children: ReactNode }) {
  // How many places show each fact.
  const [counts, setCounts] = useState<Record<string, number>>({});
  const show = useCallback((factId: string) => {
    const add = (n: number) => setCounts((c) => ({ ...c, [factId]: (c[factId] ?? 0) + n }));
    add(1);
    return () => add(-1);
  }, []);
  const scope = useMemo(() => ({ clueId, show }), [clueId, show]);
  const shown = useMemo(() => new Set(Object.keys(counts).filter((id) => counts[id] > 0)), [counts]);
  return (
    <ClueContext value={scope}>
      {children}
      {bar && <PinBar clueId={clueId} shown={shown} />}
    </ClueContext>
  );
}
