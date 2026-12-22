import { useGame } from '../../game/store';
import { MainMenu } from './MainMenu';
import { DifficultyScreen } from './DifficultyScreen';
import { StoryPreview } from './StoryPreview';
import { NameEntry } from './NameEntry';
import { GraphicsScreen } from './GraphicsScreen';
import { EndingScreen } from './EndingScreen';
import { Intro } from './Intro';
import './menu.css';

/** Menus over the live apartment (player/menuShots moves the camera). */
export function Menu() {
  const screen = useGame((s) => s.menuScreen);
  const named = useGame((s) => !!s.playerName);

  if (!screen) return null;
  if (screen === 'intro') return <Intro />;
  if (screen === 'story') {
    return (
      <div className="menu-overlay is-dark">
        <StoryPreview />
      </div>
    );
  }
  return (
    <div className="menu-overlay" key={screen}>
      {!named || screen === 'name' ? <NameEntry /> : null}
      {named && screen === 'main' && <MainMenu />}
      {named && screen === 'difficulty' && <DifficultyScreen />}
      {named && screen === 'graphics' && <GraphicsScreen />}
      {screen === 'ending' && <EndingScreen />}
    </div>
  );
}
