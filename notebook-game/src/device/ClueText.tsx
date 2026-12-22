import { Fragment } from 'react';
import { splitFacts } from '../game/facts';
import { useClueScope, useShownFacts } from './ClueContext';
import { FactLink } from './FactLink';
import { useClueFacts } from './useClueFacts';
import './clue.css';

interface ClueTextProps {
  text: string;
  /** Outside of a ClueGate (case board): which clue this is. */
  clueId?: string;
}

/** Text of an app. Inside an open clue, the facts it mentions become links to the case board. */
export function ClueText({ text, clueId }: ClueTextProps) {
  const scope = useClueScope();
  const id = clueId ?? scope?.clueId ?? null;
  const facts = useClueFacts(id);
  const pieces = splitFacts(text, facts);
  useShownFacts(scope, pieces.flatMap((p) => p.fact?.id ?? []));
  if (!id || !facts.length) return <>{text}</>;
  return (
    <>
      {pieces.map((p, i) =>
        p.fact ? (
          <FactLink key={i} clueId={id} fact={p.fact}>
            {p.text}
          </FactLink>
        ) : (
          <Fragment key={i}>{p.text}</Fragment>
        ),
      )}
    </>
  );
}
