import { debugParams } from '../../game/debugParams';
import { useGame } from '../../game/store';
import { generateStory, type Difficulty } from '../../game/story';

const DIFFICULTIES: { id: Difficulty; label: string; desc: string }[] = [
  { id: 'easy', label: 'Easy', desc: '2 blanks: culprit and what happened' },
  { id: 'normal', label: 'Normal', desc: '5 blanks: reasons and culprit profession' },
  { id: 'hard', label: 'Hard', desc: '9 blanks: date, place, method and accomplice' },
  { id: 'master', label: 'Master', desc: '14 blanks: false clue, location and proof' },
];

export function DifficultyScreen() {
  const showStory = useGame((s) => s.showStory);
  const startGame = useGame((s) => s.startGame);
  const showMainMenu = useGame((s) => s.showMainMenu);

  const handleSelect = (difficulty: Difficulty) => {
    showStory(generateStory(difficulty, useGame.getState().playerName));
    // The preview tells the whole solution: only developers see it.
    if (!debugParams.devmode) startGame();
  };

  return (
    <div className="menu-screen">
      <h2 className="menu-subtitle">Choose the difficulty</h2>
      <div className="difficulty-options">
        {DIFFICULTIES.map(({ id, label, desc }) => (
          <button key={id} className="difficulty-btn" onClick={() => handleSelect(id)}>
            <div className="difficulty-label">{label}</div>
            <div className="difficulty-desc">{desc}</div>
          </button>
        ))}
      </div>
      <button className="menu-btn-back" onClick={showMainMenu}>
        Back
      </button>
    </div>
  );
}
