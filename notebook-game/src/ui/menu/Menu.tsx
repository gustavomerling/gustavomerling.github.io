import { useGame } from '../../game/store';
import { MainMenu } from './MainMenu';
import { DifficultyScreen } from './DifficultyScreen';
import { StoryPreview } from './StoryPreview';
import { NameEntry } from './NameEntry';

export function Menu() {
  const menuScreen = useGame((s) => s.menuScreen);
  const playerName = useGame((s) => s.playerName);

  if (!menuScreen) return null;

  // Se o jogador ainda não informou o nome, mostra a tela de entrada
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
    </div>
  );
}
