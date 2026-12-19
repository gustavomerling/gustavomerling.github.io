import { Html } from '@react-three/drei';
import { Lock } from 'lucide-react';
import { useGame } from '../../game/store';
import { SCREEN, type SeatId } from '../../game/places';
import { OsScreen } from '../../os/OsScreen';
import { SCREEN_DISTANCE_FACTOR } from './labels';
import { ScreenCursor } from './ScreenCursor';
import { PasswordField } from './PasswordField';

/** Tela do notebook em HTML 16:9 (640 × 360): trava no herdado até a senha, depois mostra o sistema operacional. */
export function LaptopScreen({ id }: { id: SeatId }) {
  const unlocked = useGame((s) => s.caseUnlocked);
  const locked = id === 'case' && !unlocked;
  const height = (SCREEN.px * 9) / 16;
  return (
    <Html transform distanceFactor={SCREEN_DISTANCE_FACTOR} position={[0, 0, 0.0005]} zIndexRange={[5, 0]} pointerEvents="none">
      {locked ? (
        <div className="laptop-screen case" style={{ width: SCREEN.px, height }}>
          <header>
            <Lock size={16} />
            <span>Notebook de Marina</span>
          </header>
          <div className="lock">
            <Lock size={40} />
            <PasswordField />
          </div>
          <ScreenCursor />
        </div>
      ) : (
        <div className="laptop-os" style={{ width: SCREEN.px, height }}>
          <OsScreen />
          <ScreenCursor />
        </div>
      )}
    </Html>
  );
}
