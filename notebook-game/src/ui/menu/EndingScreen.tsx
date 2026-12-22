import { clearSave } from '../../game/save';
import { useGame } from '../../game/store';
import { Label } from '../kit/Label';
import { LabelRow } from '../kit/LabelRow';

/** Case closed: every answer of the report was right. */
export function EndingScreen() {
  const story = useGame((s) => s.currentStory);
  const day = useGame((s) => s.day);
  const playerName = useGame((s) => s.playerName);
  if (!story) return null;

  const leave = () => {
    clearSave();
    window.location.reload();
  };
  const { sender, whatHappened, villain, accomplice, currentLocation } = story;
  const days = day - 1;

  return (
    <Label wide>
      <h1 className="label-title">Case closed</h1>
      <div className="label-text ending-text">
        <p>The police called at dawn, {playerName}. They confirmed every fact in your report.</p>
        <p>
          {sender} {whatHappened}. {villain} will have to answer for it{accomplice ? `, and so will ${accomplice.name}` : ''}.
        </p>
        {currentLocation && (
          <p>
            Someone knocked on a door in {currentLocation}. {sender} opened it.
          </p>
        )}
      </div>
      <dl className="label-fields">
        <div>
          <dt>From</dt>
          <dd>{sender}</dd>
        </div>
        <div>
          <dt>Took</dt>
          <dd>
            {days} {days === 1 ? 'day' : 'days'}
          </dd>
        </div>
      </dl>
      <LabelRow primary onClick={leave}>
        Main menu
      </LabelRow>
    </Label>
  );
}
