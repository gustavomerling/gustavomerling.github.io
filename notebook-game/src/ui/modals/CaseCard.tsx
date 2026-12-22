import { questionsFor } from '../../game/questions';
import { useGame } from '../../game/store';
import { Key } from '../kit/Key';
import { Label } from '../kit/Label';

/** Right after the note: the box became a case. Who is missing, what to answer and where to look. */
export function CaseCard() {
  const open = useGame((s) => s.modal === 'case');
  const story = useGame((s) => s.currentStory);
  if (!open || !story) return null;
  const questions = questionsFor(story.difficulty);
  return (
    <div className="modal">
      <Label
        wide
        foot={
          <span className="case-close">
            <Key>E</Key> Take the case
          </span>
        }
      >
        <h2 className="label-title is-small">{story.sender} is missing. You have the only lead.</h2>
        <ul className={`case-questions${questions.length > 4 ? ' is-long' : ''}`}>
          {questions.map((q) => (
            <li key={q.blank}>{q.ask}</li>
          ))}
        </ul>
        <dl className="case-how">
          <div>
            <dt>Look</dt>
            <dd>In the notebook inside the box, at night. Its password is hidden in the note.</dd>
          </div>
          <div>
            <dt>Collect</dt>
            <dd>
              Click highlighted words to pin them. Press <Key>Tab</Key> for the case board.
            </dd>
          </div>
          <div>
            <dt>Report</dt>
            <dd>
              File your answers in the Report app, on your phone <Key>C</Key>.
            </dd>
          </div>
        </dl>
      </Label>
    </div>
  );
}
