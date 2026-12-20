import { useGame } from '../../game/store';
import { clearGameData } from '../../game/slices/menu';

export function MainMenu() {
  const showDifficulty = useGame((s) => s.showDifficulty);

  const handleNewGame = () => {
    showDifficulty();
  };

  return (
    <div className="menu-screen">
      <h1 className="menu-title">Box with no sender</h1>
      <div className="menu-options">
        <button className="menu-btn" onClick={handleNewGame}>
          New game
        </button>
        <button className="menu-btn" disabled>
          Continue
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
