import { GameCanvas } from './game/GameCanvas';
import { Hud } from './ui/Hud';
import { OsPage } from './os/OsPage';
import { isOsRoute } from './os/route';

export function App() {
  if (isOsRoute(window.location.pathname)) return <OsPage />;
  return (
    <div className="app">
      <GameCanvas />
      <Hud />
    </div>
  );
}
