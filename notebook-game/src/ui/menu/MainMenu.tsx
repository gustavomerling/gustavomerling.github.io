import { useState } from 'react';
import { readSave } from '../../game/save';
import { useGame } from '../../game/store';
import { clearGameData } from '../../game/slices/menu';

export function MainMenu() {
  const showDifficulty = useGame((s) => s.showDifficulty);
  const showGraphics = useGame((s) => s.showGraphics);
  const continueGame = useGame((s) => s.continueGame);
  const [save] = useState(readSave);

  return (
    <div className="menu-screen">
      <h1 className="menu-title">Box with no sender</h1>
      <div className="menu-options">
        {save && (
          <button className="menu-btn" onClick={continueGame}>
            Continue · Day {save.day}
          </button>
        )}
        <button className="menu-btn" onClick={showDifficulty}>
          New game
        </button>
        <button className="menu-btn" onClick={showGraphics}>
          Graphics
        </button>
        <button className="menu-btn" onClick={() => window.close()}>
          Quit
        </button>
      </div>
      <button className="menu-btn-clear" onClick={clearGameData} title="Clear all saved data">
        Clear data
      </button>
    </div>
  );
}
