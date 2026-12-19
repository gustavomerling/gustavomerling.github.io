import { debugParams } from '../game/debugParams';
import { Crosshair } from './Crosshair';
import { Prompt } from './Prompt';
import { StartOverlay } from './StartOverlay';
import { Toast } from './Toast';
import { VhsStamp } from './VhsStamp';

/** Tudo que é 2D por cima do 3D. Com ?shot=1 a tela de início some (prints). */
export function Hud() {
  return (
    <div className="hud">
      <VhsStamp />
      <Crosshair />
      <Prompt />
      <Toast />
      {!debugParams.shot && <StartOverlay />}
    </div>
  );
}
