import { GameCanvas } from './game/GameCanvas';
import { Hud } from './ui/Hud';
import { OsPage } from './os/OsPage';
import { isOsRoute } from './os/route';
import { is3dRoute } from './os/route';
import { ThreeDPage } from './world/ThreeDPage';

export function App() {
  if (isOsRoute(window.location.pathname)) return <OsPage />;
  if (is3dRoute(window.location.pathname)) return <ThreeDPage />;
  return (
    <div className="app">
      <GameCanvas />
      <Hud />
    </div>
  );
}
