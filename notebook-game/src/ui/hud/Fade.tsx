import { countAnswered } from '../../game/questions';
import { useGame } from '../../game/store';

/** Black screen between two days, with where the case stands. */
export function Fade() {
  const fade = useGame((s) => s.fade);
  const pending = useGame((s) => !!s.reportPending);
  const answered = useGame((s) => countAnswered(s.currentStory, s.reportDraft).answered);
  const total = useGame((s) => countAnswered(s.currentStory, s.reportDraft).total);
  return (
    <div className={`fade${fade ? ' is-on' : ''}`} aria-hidden={!fade}>
      <strong>{fade}</strong>
      {fade && <p>{pending ? 'The police are reading your report.' : `${answered} of ${total} questions have an answer.`}</p>}
    </div>
  );
}
