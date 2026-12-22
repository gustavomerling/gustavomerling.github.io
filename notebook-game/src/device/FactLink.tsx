import type { ReactNode } from 'react';
import { Check, Pin } from 'lucide-react';
import type { Fact } from '../game/facts';
import { useGame } from '../game/store';

/** Highlighted words of a clue: a click makes a note of them on the case board. */
export function FactLink({ clueId, fact, children }: { clueId: string; fact: Fact; children?: ReactNode }) {
  const pinned = useGame((s) => s.pins.some((p) => p.id === `fact:${fact.id}`));
  const pinFact = useGame((s) => s.pinFact);
  const Icon = pinned ? Check : Pin;
  return (
    <button
      type="button"
      className={`fact-link${pinned ? ' is-pinned' : ''}`}
      onClick={(e) => {
        e.stopPropagation();
        pinFact(clueId, fact.id);
      }}
      title={pinned ? 'On the case board' : 'Pin to the case board'}
      aria-pressed={pinned}
    >
      {children ?? fact.text}
      <Icon size="0.85em" strokeWidth={2.8} aria-hidden />
    </button>
  );
}
