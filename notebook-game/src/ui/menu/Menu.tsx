import { useGame } from '../../game/store';
import { MainMenu } from './MainMenu';
import { DifficultyScreen } from './DifficultyScreen';
import { StoryPreview } from './StoryPreview';

export function Menu() {
  const menuScreen = useGame((s) => s.menuScreen);

  if (!menuScreen) return null;

  return (
    <div className="menu-overlay">
      {menuScreen === 'main' && <MainMenu />}
      {menuScreen === 'difficulty' && <DifficultyScreen />}
      {menuScreen === 'story' && <StoryPreview />}
    </div>
  );
}
