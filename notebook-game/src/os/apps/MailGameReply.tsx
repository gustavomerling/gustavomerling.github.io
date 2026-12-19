import { Check, X } from 'lucide-react';

export type MailGameReplyState = 'idle' | 'right' | 'wrong' | 'dim';

interface MailGameReplyProps {
  index: number;
  text: string;
  state: MailGameReplyState;
  disabled: boolean;
  onPick: () => void;
}

/** Botão de resposta do E-mail game, com marcação de certa/errada depois de escolher. */
export function MailGameReply({ index, text, state, disabled, onPick }: MailGameReplyProps) {
  return (
    <button type="button" className={`mailgame-reply ${state}`} disabled={disabled} onClick={onPick}>
      <span className="mailgame-letter">{index === 0 ? 'A' : 'B'}</span>
      <span className="mailgame-reply-text">{text}</span>
      {state === 'right' && <Check size={13} className="mailgame-mark" />}
      {state === 'wrong' && <X size={13} className="mailgame-mark" />}
    </button>
  );
}
