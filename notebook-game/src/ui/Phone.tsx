import { useEffect, useRef, useState } from 'react';
import { DeviceContext } from '../device/DeviceContext';
import { useGame } from '../game/store';
import { MobileOs } from '../mobile/MobileOs';
import { MOBILE } from '../mobile/layout';
import { ScreenCursor } from '../world/routine/ScreenCursor';
import { usePhoneKey } from './usePhoneKey';
import { usePhoneScale } from './usePhoneScale';

// The player's phone in front of the view (C), with the whole Legacy Mobile. It stays mounted
// after the first time, so apps keep their state; a new day starts it fresh.
export function Phone() {
  usePhoneKey();
  const open = useGame((s) => s.modal === 'phone');
  const day = useGame((s) => s.day);
  const scale = usePhoneScale();
  const [used, setUsed] = useState(false);
  const shell = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) setUsed(true);
    else if (shell.current?.contains(document.activeElement)) (document.activeElement as HTMLElement).blur();
  }, [open]);

  if (!open && !used) return null;
  return (
    <div className="phone-modal" hidden={!open}>
      <div className="mobile-frame-wrap" style={{ width: MOBILE.w * scale, height: MOBILE.h * scale }}>
        <div className="mobile-shell" ref={shell} style={{ transform: `scale(${scale})` }}>
          <DeviceContext value="player">
            <MobileOs key={day} />
          </DeviceContext>
          {open && <ScreenCursor width={MOBILE.w} height={MOBILE.h} />}
        </div>
      </div>
      <div className="modal-hint">
        <kbd>C</kbd>
        <span>Put the phone away</span>
      </div>
    </div>
  );
}
