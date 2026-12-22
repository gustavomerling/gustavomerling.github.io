import { useEffect } from 'react';
import { INTRO, INTRO_PAGES } from '../../game/intro';
import { useGame } from '../../game/store';
import { Key } from '../kit/Key';
import { HowItWorks } from './HowItWorks';

/** Before the first day: who you are, what arrived, and how the days work. Space goes on, Esc skips the story. */
export function Intro() {
  const page = useGame((s) => s.introPage);
  const setPage = useGame((s) => s.setIntroPage);
  const startGame = useGame((s) => s.startGame);
  const last = page === INTRO_PAGES - 1;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // A focused button answers for itself.
      if (e.repeat || (e.target instanceof HTMLButtonElement && e.code !== 'Escape')) return;
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        if (last) startGame();
        else setPage(page + 1);
      } else if (e.code === 'Escape' && !last) setPage(INTRO_PAGES - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [page, last, setPage, startGame]);

  if (last) return <HowItWorks onStart={startGame} />;
  return (
    <div className="intro">
      <p key={page} className="intro-line" aria-live="polite">
        {INTRO[page]}
      </p>
      <div className="intro-actions">
        <button type="button" className="ui-btn is-quiet" onClick={() => setPage(INTRO_PAGES - 1)}>
          Skip <Key>Esc</Key>
        </button>
        <button type="button" className="ui-btn" onClick={() => setPage(page + 1)}>
          Next <Key>Space</Key>
        </button>
      </div>
    </div>
  );
}
