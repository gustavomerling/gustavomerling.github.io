import { useState } from 'react';
import { ChevronDown, ChevronRight, Lock } from 'lucide-react';
import { useGame } from '../game/store';
import { clueApp, clueLines, storyClues } from '../game/clues';
import { ClueGate } from './ClueGate';
import { ClueText } from './ClueText';
import { useDevice } from './DeviceContext';
import { clueItemId } from './deviceItems';
import { useClueLocked } from './useClue';
import './clue.css';

// What the app calls the record it keeps.
const HEADING: Record<string, string> = {
  wayfinder: 'Your timeline',
  sched: 'Pinned event',
  lastride: 'Last trip',
  banco: 'Account alerts',
  chirp: 'Posts you saved',
  picta: 'Direct messages',
  ghostface: 'Private profile',
  matcha: 'Restricted area',
};

/** Records of the victim's account that are clues: closed cards at the top of the app. */
export function ClueCards({ appId }: { appId: string }) {
  const owner = useDevice();
  const story = useGame((s) => s.currentStory);
  const isLocked = useClueLocked();
  const [openId, setOpenId] = useState<string | null>(null);
  if (owner !== 'victim' || !HEADING[appId]) return null;
  const nodes = storyClues(story).filter((n) => clueApp(n) === appId);
  if (!nodes.length) return null;

  return (
    <section className="clue-cards" aria-label={HEADING[appId]}>
      <h3>{HEADING[appId]}</h3>
      {nodes.map((node) => {
        const id = clueItemId(node.id);
        const open = openId === node.id;
        return (
          <article key={node.id} className="clue-card">
            <button type="button" className="clue-card-head" onClick={() => setOpenId(open ? null : node.id)} aria-expanded={open}>
              {open ? <ChevronDown size={14} aria-hidden /> : <ChevronRight size={14} aria-hidden />}
              <span>{node.title}</span>
              {isLocked(id) && <Lock size={12} aria-label="Protected" />}
            </button>
            {open && (
              <div className="clue-card-body">
                <ClueGate itemId={id}>
                  {clueLines(node).map((line, i) => (
                    <p key={i}>{line ? <ClueText text={line} /> : '\u00a0'}</p>
                  ))}
                </ClueGate>
              </div>
            )}
          </article>
        );
      })}
    </section>
  );
}
