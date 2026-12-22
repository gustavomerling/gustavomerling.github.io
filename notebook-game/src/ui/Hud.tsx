import { debugParams } from '../game/debugParams';
import { useGame } from '../game/store';
import { Console } from './console/Console';
import { Crosshair } from './hud/Crosshair';
import { DayClock } from './hud/DayClock';
import { Fade } from './hud/Fade';
import { KeyHints } from './hud/KeyHints';
import { Objective } from './hud/Objective';
import { Prompt } from './hud/Prompt';
import { Status } from './hud/Status';
import { Toasts } from './hud/Toasts';
import { Menu } from './menu/Menu';
import { CaseCard } from './modals/CaseCard';
import { NoteModal } from './modals/NoteModal';
import { Phone } from './modals/Phone';
import { PauseScreen } from './pause/PauseScreen';
import './kit/kit.css';
import './hud/hud.css';
import './modals/modals.css';

/** Everything 2D on top of the 3D. With ?shot=1 there are no menus and no pause (screenshots). */
export function Hud() {
  const playing = useGame((s) => !s.menuScreen) || debugParams.shot;
  const seated = useGame((s) => !!s.seat);
  const modal = useGame((s) => s.modal);
  const reading = modal === 'note' || modal === 'case';
  return (
    <div className="hud">
      {playing && !reading && (
        <div className={`hud-play${seated ? ' is-seated' : ''}${modal === 'phone' ? ' has-phone' : ''}`}>
          <Objective />
          <DayClock />
          <Status />
          <Crosshair />
          <Prompt />
          <KeyHints />
          <Toasts />
        </div>
      )}
      <NoteModal />
      <CaseCard />
      <Phone />
      <Fade />
      <PauseScreen />
      {!debugParams.shot && <Menu />}
      <Console />
    </div>
  );
}
