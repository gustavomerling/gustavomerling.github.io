import { debugParams } from '../game/debugParams';
import { Crosshair } from './Crosshair';
import { Prompt } from './Prompt';
import { StartOverlay } from './StartOverlay';
import { Toast } from './Toast';
import { VhsStamp } from './VhsStamp';
import { Objective } from './Objective';
import { NoteModal } from './NoteModal';
import { Phone } from './Phone';
import { Fade } from './Fade';
import { Console } from './Console';
import { Menu } from './menu/Menu';

// Everything 2D on top of the 3D. With ?shot=1 the start screen disappears (screenshots).
export function Hud() {
  return (
    <div className="hud">
      <VhsStamp />
      <Objective />
      <Crosshair />
      <Prompt />
      <Toast />
      <NoteModal />
      <Phone />
      <Fade />
      <Menu />
      {!debugParams.shot && <StartOverlay />}
      <Console />
    </div>
  );
}
