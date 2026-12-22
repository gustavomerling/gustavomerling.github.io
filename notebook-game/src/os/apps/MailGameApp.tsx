import { useState } from 'react';
import { MailCheck, RotateCcw } from 'lucide-react';
import { makeMailGame, MAIL_GAME_ROUND, type MailQuestion } from '../data/mailGame';
import type { WorkGameProps } from '../work/workGame';
import { MailGameReply, type MailGameReplyState } from './MailGameReply';

// Work minigame: read 3 procedural emails and choose the correct reply for each.
export function MailGameApp({ onDeliver }: WorkGameProps) {
  const [mails, setMails] = useState<MailQuestion[]>(() => makeMailGame());
  const [step, setStep] = useState(0);
  const [picks, setPicks] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);

  const current = mails[step];
  const picked = picks[step];
  const answered = picked !== undefined;
  const last = step === MAIL_GAME_ROUND - 1;
  const hits = mails.filter((m, i) => picks[i] === m.answer).length;

  const restart = () => {
    setMails(makeMailGame());
    setStep(0);
    setPicks([]);
    setShowResult(false);
  };

  if (showResult) {
    return (
      <div className="app-mailgame">
        <div className="app-toolbar">
          <MailCheck size={14} />
          <strong>{onDeliver ? 'Inbox' : 'E-mail game'}</strong>
          <span className="mailgame-progress">Result</span>
        </div>
        <div className="mailgame-result">
          <strong className={hits === MAIL_GAME_ROUND ? 'mailgame-ok' : 'mailgame-bad'}>
            {hits} of {MAIL_GAME_ROUND} correct replies
          </strong>
          <p>
            {hits === MAIL_GAME_ROUND
              ? 'Inbox cleared. Good job!'
              : 'Some replies do not match what the sender asked.'}
          </p>
        </div>
        <div className="app-statusbar">
          <span>End of round.</span>
          {onDeliver ? (
            <button type="button" className="text-btn" onClick={() => onDeliver(hits / MAIL_GAME_ROUND)}>
              Deliver
            </button>
          ) : (
            <button type="button" className="text-btn" onClick={restart}>
              <RotateCcw size={10} /> New emails
            </button>
          )}
        </div>
      </div>
    );
  }

  const stateFor = (option: number): MailGameReplyState => {
    if (!answered) return 'idle';
    if (option === current.answer) return 'right';
    if (option === picked) return 'wrong';
    return 'dim';
  };

  const pickOption = (option: number) => {
    if (answered) return;
    setPicks((p) => {
      const next = [...p];
      next[step] = option;
      return next;
    });
  };

  const goNext = () => (last ? setShowResult(true) : setStep(step + 1));

  return (
    <div className="app-mailgame">
      <div className="app-toolbar">
        <MailCheck size={14} />
        <strong>{onDeliver ? 'Inbox' : 'E-mail game'}</strong>
        <span className="mailgame-progress">
          Email {step + 1} of {MAIL_GAME_ROUND}
        </span>
      </div>
      <div className="mailgame-view">
        <div className="mailgame-meta">
          <span>From: {current.from}</span>
          <span>{current.time}</span>
        </div>
        <strong className="mailgame-subject">{current.subject}</strong>
        <div className="mailgame-body">{current.body}</div>
        <div className="mailgame-divider">Your reply</div>
        <div className="mailgame-replies">
          {current.options.map((text, i) => (
            <MailGameReply
              key={i}
              index={i}
              text={text}
              state={stateFor(i)}
              disabled={answered}
              onPick={() => pickOption(i)}
            />
          ))}
        </div>
      </div>
      <div className="app-statusbar">
        <span className={answered ? (picked === current.answer ? 'mailgame-ok' : 'mailgame-bad') : undefined}>
          {answered
            ? picked === current.answer
              ? 'Correct reply.'
              : 'Wrong reply: read the email again.'
            : 'Choose the correct reply.'}
        </span>
        {answered && (
          <button type="button" className="text-btn" onClick={goNext}>
            {last ? 'See result' : 'Next email'}
          </button>
        )}
      </div>
    </div>
  );
}
