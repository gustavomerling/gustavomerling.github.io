import { Pin, Wallet } from 'lucide-react';
import { formatMoney } from '../../game/economy';
import { countAnswered } from '../../game/questions';
import { useGame } from '../../game/store';

/** Money for dinner and how far the case is. */
export function Status() {
  const balance = useGame((s) => s.balance);
  const opened = useGame((s) => s.caseOpened);
  const fresh = useGame((s) => s.boardNew);
  const answered = useGame((s) => countAnswered(s.currentStory, s.reportDraft).answered);
  const total = useGame((s) => countAnswered(s.currentStory, s.reportDraft).total);
  return (
    <div className="status">
      <strong key={balance} className="status-money">
        <Wallet size={18} strokeWidth={2.4} aria-hidden /> {formatMoney(balance)}
      </strong>
      {opened && (
        <span>
          <Pin size={16} strokeWidth={2.4} aria-hidden /> {answered} of {total} answered
          {fresh > 0 && <em>{fresh} new</em>}
        </span>
      )}
    </div>
  );
}
