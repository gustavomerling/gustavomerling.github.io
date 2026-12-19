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

/** Tudo que é 2D por cima do 3D. Com ?shot=1 a tela de início some (prints). */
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
