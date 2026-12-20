import { GameCanvas } from './game/GameCanvas';
import { Hud } from './ui/Hud';
import { LaptopScreen } from './world/routine/LaptopScreen';
import { OsPage } from './os/OsPage';
import { MobilePage } from './mobile/MobilePage';
import { isOsRoute } from './os/route';
import { is3dRoute } from './os/route';
import { isMobileRoute } from './mobile/route';
import { isNotesRoute } from './notes/route';
import { NotesPage } from './notes/NotesPage';
import { isBrandsRoute } from './brands/route';
import { BrandsPage } from './brands/BrandsPage';
import { ThreeDPage } from './world/ThreeDPage';
import { isPhotosRoute } from './photos/route';
import { PhotosPage } from './photos/PhotosPage';

export function App() {
  if (isOsRoute(window.location.pathname)) return <OsPage />;
  if (isMobileRoute(window.location.pathname)) return <MobilePage />;
  if (isNotesRoute(window.location.pathname)) return <NotesPage />;
  if (isBrandsRoute(window.location.pathname)) return <BrandsPage />;
  if (is3dRoute(window.location.pathname)) return <ThreeDPage />;
  if (isPhotosRoute(window.location.pathname)) return <PhotosPage />;
  return (
    <div className="app">
      <GameCanvas />
      <LaptopScreen />
      <Hud />
    </div>
  );
}
