import { useState } from 'react';
import { MailCheck, RotateCcw } from 'lucide-react';
import { makeMailGame, MAIL_GAME_ROUND, type MailQuestion } from '../data/mailGame';
import { MailGameReply, type MailGameReplyState } from './MailGameReply';

/** Minigame de trabalho: ler 3 e-mails procedurais e escolher a resposta certa para cada um. */
export function MailGameApp() {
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
          <strong>E-mail game</strong>
          <span className="mailgame-progress">Resultado</span>
        </div>
        <div className="mailgame-result">
          <strong className={hits === MAIL_GAME_ROUND ? 'mailgame-ok' : 'mailgame-bad'}>
            {hits} de {MAIL_GAME_ROUND} respostas certas
          </strong>
          <p>
            {hits === MAIL_GAME_ROUND
              ? 'Caixa de entrada zerada. Bom trabalho!'
              : 'Algumas respostas não batem com o que o remetente pediu. Tente de novo.'}
          </p>
        </div>
        <div className="app-statusbar">
          <span>Fim da rodada.</span>
          <button type="button" className="text-btn" onClick={restart}>
            <RotateCcw size={10} /> Novos e-mails
          </button>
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
        <strong>E-mail game</strong>
        <span className="mailgame-progress">
          E-mail {step + 1} de {MAIL_GAME_ROUND}
        </span>
      </div>
      <div className="mailgame-view">
        <div className="mailgame-meta">
          <span>De: {current.from}</span>
          <span>{current.time}</span>
        </div>
        <strong className="mailgame-subject">{current.subject}</strong>
        <div className="mailgame-body">{current.body}</div>
        <div className="mailgame-divider">Sua resposta</div>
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
              ? 'Resposta certa.'
              : 'Resposta errada: leia o e-mail de novo.'
            : 'Escolha a resposta correta.'}
        </span>
        {answered && (
          <button type="button" className="text-btn" onClick={goNext}>
            {last ? 'Ver resultado' : 'Próximo e-mail'}
          </button>
        )}
      </div>
    </div>
  );
}
