import { Html } from '@react-three/drei';
import { Briefcase, Lock } from 'lucide-react';
import { useGame } from '../../game/store';
import { formatClock } from '../../game/routine';
import { SCREEN, type SeatId } from '../../game/places';
import { SCREEN_DISTANCE_FACTOR } from './labels';
import { ScreenCursor } from './ScreenCursor';
import { PasswordField } from './PasswordField';

const ROWS = ['Relatório semanal', 'Planilha de custos', 'Reunião 14h', 'Revisar contrato', 'Responder fornecedor'];

/** HTML 16:9 na tela do notebook. Por enquanto só confere o encaixe. */
export function LaptopScreen({ id }: { id: SeatId }) {
  const minutes = useGame((s) => s.minutes);
  const work = id === 'work';
  return (
    <Html transform distanceFactor={SCREEN_DISTANCE_FACTOR} position={[0, 0, 0.0005]} zIndexRange={[5, 0]} pointerEvents="none">
      <div className={`laptop-screen ${work ? 'work' : 'case'}`} style={{ width: SCREEN.px, height: (SCREEN.px * 9) / 16 }}>
        <header>
          {work ? <Briefcase size={16} /> : <Lock size={16} />}
          <span>{work ? 'Trabalho' : 'Notebook de Marina'}</span>
          <time>{formatClock(minutes)}</time>
        </header>
        {work ? (
          <ul>
            {ROWS.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        ) : (
          <div className="lock">
            <Lock size={40} />
            <PasswordField />
          </div>
        )}
        <ScreenCursor />
        <footer>16:9 · {SCREEN.px} × {(SCREEN.px * 9) / 16}</footer>
      </div>
    </Html>
  );
}
