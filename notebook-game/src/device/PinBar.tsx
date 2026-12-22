import { Check, Pin } from 'lucide-react';
import { useGame } from '../game/store';
import { FactLink } from './FactLink';
import { useClueFacts } from './useClueFacts';

/** Under every open clue: pins the document, and lists the facts that are not links in the text. */
export function PinBar({ clueId, shown }: { clueId: string; shown: ReadonlySet<string> | 'all' }) {
  const pinned = useGame((s) => s.pins.some((p) => p.id === `clue:${clueId}`));
  const pinClue = useGame((s) => s.pinClue);
  const facts = useClueFacts(clueId).filter((f) => shown !== 'all' && !shown.has(f.id));
  const Icon = pinned ? Check : Pin;
  return (
    <div className="pin-bar">
      <button type="button" className={`pin-doc${pinned ? ' is-pinned' : ''}`} onClick={() => pinClue(clueId)} aria-pressed={pinned}>
        <Icon size={14} strokeWidth={2.8} aria-hidden /> {pinned ? 'On the case board' : 'Pin to the case board'}
      </button>
      {facts.map((fact) => (
        <FactLink key={fact.id} clueId={clueId} fact={fact} />
      ))}
    </div>
  );
}
