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
import { isIconsRoute } from './icons/route';
import { IconsPage } from './icons/IconsPage';
import { ThreeDPage } from './world/ThreeDPage';
import { isPhotosRoute } from './photos/route';
import { PhotosPage } from './photos/PhotosPage';
import { isGamesRoute } from './arcade/route';
import { ArcadePage } from './arcade/ArcadePage';
import { routePath } from './routePath';

export function App() {
  const path = routePath();
  if (isOsRoute(path)) return <OsPage />;
  if (isMobileRoute(path)) return <MobilePage />;
  if (isNotesRoute(path)) return <NotesPage />;
  if (isBrandsRoute(path)) return <BrandsPage />;
  if (isIconsRoute(path)) return <IconsPage />;
  if (is3dRoute(path)) return <ThreeDPage />;
  if (isPhotosRoute(path)) return <PhotosPage />;
  if (isGamesRoute(path)) return <ArcadePage />;
  return (
    <div className="app">
      <GameCanvas />
      <LaptopScreen />
      <Hud />
    </div>
  );
}
