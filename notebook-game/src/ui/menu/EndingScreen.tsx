import { clearSave } from '../../game/save';
import { useGame } from '../../game/store';

// Case closed: every blank of the report was right.
export function EndingScreen() {
  const story = useGame((s) => s.currentStory);
  const day = useGame((s) => s.day);
  const playerName = useGame((s) => s.playerName);
  if (!story) return null;

  const leave = () => {
    clearSave();
    window.location.reload();
  };

  return (
    <div className="menu-screen ending">
      <h1 className="menu-title">Case closed</h1>
      <div className="ending-text">
        <p>The precinct called at dawn. Every fact in your report was confirmed.</p>
        <p>
          {story.sender} {story.whatHappened}. {story.villain} will have to answer for it
          {story.accomplice ? `, and so will ${story.accomplice.name}` : ''}.
        </p>
        {story.currentLocation && (
          <p>
            Someone knocked on a door in {story.currentLocation}. {story.sender} opened it.
          </p>
        )}
        <p>
          Good work, {playerName}. It took you {day - 1} {day === 2 ? 'day' : 'days'}.
        </p>
      </div>
      <button className="menu-btn" onClick={leave}>
        Main menu
      </button>
    </div>
  );
}
