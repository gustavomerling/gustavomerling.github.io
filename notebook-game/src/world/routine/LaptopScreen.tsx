import { Lock } from 'lucide-react';
import { useGame } from '../../game/store';
import { SCREEN_FILL } from '../../game/places';
import { OS } from '../../os/layout';
import { OsScreen } from '../../os/OsScreen';
import { useFitScale } from '../../os/useFitScale';
import { ScreenCursor } from './ScreenCursor';
import { PasswordField } from './PasswordField';

// Crisp 2D notebook screen overlay (1366 x 768 scaled like /os) aligned over the 3D laptop bezel while seated.
export function LaptopScreen() {
  const seat = useGame((s) => s.seat);
  const unlocked = useGame((s) => s.caseUnlocked);
  const scale = useFitScale(SCREEN_FILL);
  if (!seat) return null;
  const locked = seat === 'case' && !unlocked;
  return (
    <div className="laptop-overlay">
      <div className="laptop-shell" style={{ width: OS.w * scale, height: OS.h * scale }}>
        <div className="os-scale" style={{ transform: `scale(${scale})` }}>
          {locked ? (
            <div className="laptop-screen case" style={{ width: OS.w, height: OS.h }}>
              <header>
                <Lock size={16} />
                <span>Marina's notebook</span>
              </header>
              <div className="lock">
                <Lock size={40} />
                <PasswordField />
              </div>
              <ScreenCursor />
            </div>
          ) : (
            <div className="laptop-os" style={{ width: OS.w, height: OS.h }}>
              <OsScreen />
              <ScreenCursor />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
