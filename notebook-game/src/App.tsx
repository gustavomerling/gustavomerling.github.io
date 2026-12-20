import { GameCanvas } from './game/GameCanvas';
import { Hud } from './ui/Hud';
import { OsPage } from './os/OsPage';
import { MobilePage } from './mobile/MobilePage';
import { isOsRoute } from './os/route';
import { is3dRoute } from './os/route';
import { isMobileRoute } from './mobile/route';
import { isNotesRoute } from './notes/route';
import { NotesPage } from './notes/NotesPage';
import { ThreeDPage } from './world/ThreeDPage';

export function App() {
  if (isOsRoute(window.location.pathname)) return <OsPage />;
  if (isMobileRoute(window.location.pathname)) return <MobilePage />;
  if (isNotesRoute(window.location.pathname)) return <NotesPage />;
  if (is3dRoute(window.location.pathname)) return <ThreeDPage />;
  return (
    <div className="app">
      <GameCanvas />
      <Hud />
    </div>
  );
}
