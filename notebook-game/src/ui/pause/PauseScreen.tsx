import { useState } from 'react';
import { lockPointer } from '../../game/pointerLock';
import { useGame } from '../../game/store';
import { GraphicsOptions } from '../kit/GraphicsOptions';
import { SoundOptions } from '../kit/SoundOptions';
import { Key } from '../kit/Key';
import { BoardView } from './board/BoardView';
import { Guide } from './Guide';
import { LeaveButton } from './LeaveButton';
import { usePauseKeys } from './usePauseKeys';
import { usePauseOpen } from './usePauseOpen';
import './pause.css';

const TABS = [
  { id: 'board', label: 'Case board' },
  { id: 'guide', label: 'How to play' },
  { id: 'options', label: 'Options' },
] as const;
type TabId = (typeof TABS)[number]['id'];

/** The game stopped (Esc or Tab): the case board first, then the guide and the options. */
export function PauseScreen() {
  usePauseKeys();
  const open = usePauseOpen();
  return open ? <PauseContent /> : null;
}

function PauseContent() {
  const [tab, setTab] = useState<TabId>(() => (useGame.getState().caseOpened ? 'board' : 'guide'));
  return (
    <div className="pause">
      <header className="pause-bar">
        <nav role="tablist" aria-label="Pause">
          {TABS.map((t) => (
            <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}>
              {t.label}
            </button>
          ))}
        </nav>
        <LeaveButton />
        <button type="button" className="ui-btn" onClick={() => lockPointer()}>
          Resume <Key>Tab</Key>
        </button>
      </header>
      <main className="pause-body">
        {tab === 'board' && <BoardView />}
        {tab === 'guide' && <Guide />}
        {tab === 'options' && (
          <section className="pause-options">
            <SoundOptions />
            <GraphicsOptions />
          </section>
        )}
      </main>
    </div>
  );
}
