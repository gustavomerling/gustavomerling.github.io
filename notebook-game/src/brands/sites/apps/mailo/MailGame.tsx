import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { AppBrandRow } from '../AppBrandRow';
import { drawMailGame, type MailGameRound } from './mailGameData';

interface MailGameProps {
  palette: string[];
  onExitGame: () => void;
}

/** Email reply game (work minigame): pick the reply that got the facts right. */
export function MailGame({ palette, onExitGame }: MailGameProps) {
  const [rounds, setRounds] = useState<MailGameRound[]>(() => drawMailGame());
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [results, setResults] = useState<boolean[]>([]);

  const round = rounds[index];
  const finished = index >= rounds.length;
  const score = results.filter(Boolean).length;

  const choose = (optionIndex: number) => {
    if (chosen !== null || !round) return;
    setChosen(optionIndex);
    setResults((prev) => [...prev, round.options[optionIndex].correct]);
  };

  const next = () => {
    setChosen(null);
    setIndex((i) => i + 1);
  };

  const restart = () => {
    setRounds(drawMailGame());
    setIndex(0);
    setChosen(null);
    setResults([]);
  };

  return (
    <div className="bs-mail bs-mailgame">
      <AppBrandRow brandId="email" name="LeMail" palette={palette}>
        <button type="button" className="bs-mail-backlink" onClick={onExitGame}>
          <ArrowLeft size={13} aria-hidden /> Back to inbox
        </button>
      </AppBrandRow>

      {finished ? (
        <div className="bs-mailgame-result">
          <h2>
            {score} of {rounds.length} correct
          </h2>
          <p>{score === rounds.length ? 'Every fact survived the reply. The sales lead would approve.' : 'Somewhere, a sender is shaking their head.'}</p>
          <button type="button" className="bs-mail-signin" onClick={restart}>
            New game
          </button>
        </div>
      ) : (
        round && (
          <>
            <p className="bs-mailgame-progress">
              Email {index + 1} of {rounds.length}
            </p>
            <article className="bs-mailgame-card">
              <p className="bs-mailgame-from">
                <strong>{round.from}</strong> — {round.subject}
              </p>
              <p>{round.body}</p>
            </article>
            <div className="bs-mailgame-options">
              {round.options.map((option, i) => {
                const state =
                  chosen === null
                    ? ''
                    : option.correct
                      ? ' is-correct'
                      : i === chosen
                        ? ' is-wrong'
                        : ' is-dim';
                return (
                  <button
                    key={i}
                    type="button"
                    className={`bs-mailgame-option${state}`}
                    onClick={() => choose(i)}
                    disabled={chosen !== null}
                  >
                    <span className="bs-mailgame-letter">{String.fromCharCode(65 + i)}</span>
                    <span>{option.text}</span>
                  </button>
                );
              })}
            </div>
            {chosen !== null && (
              <button type="button" className="bs-mail-signin bs-mailgame-next" onClick={next}>
                {index + 1 === rounds.length ? 'See result' : 'Next email'}
              </button>
            )}
          </>
        )
      )}
    </div>
  );
}
