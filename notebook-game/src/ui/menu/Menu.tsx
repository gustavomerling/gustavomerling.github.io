import { useGame } from '../../game/store';
import { MainMenu } from './MainMenu';
import { DifficultyScreen } from './DifficultyScreen';
import { StoryPreview } from './StoryPreview';
import { NameEntry } from './NameEntry';
import { GraphicsScreen } from './GraphicsScreen';
import { EndingScreen } from './EndingScreen';

export function Menu() {
  const menuScreen = useGame((s) => s.menuScreen);
  const playerName = useGame((s) => s.playerName);

  if (!menuScreen) return null;

  // If the player has not entered a name yet, show the entry screen
  if (!playerName) {
    return (
      <div className="menu-overlay">
        <NameEntry />
      </div>
    );
  }

  return (
    <div className="menu-overlay">
      {menuScreen === 'main' && <MainMenu />}
      {menuScreen === 'difficulty' && <DifficultyScreen />}
      {menuScreen === 'story' && <StoryPreview />}
      {menuScreen === 'graphics' && <GraphicsScreen />}
      {menuScreen === 'ending' && <EndingScreen />}
    </div>
  );
}
