import { CircleQuestionMark, House, Menu, Moon, Pause, RotateCcw, RotateCw, SquareDashed, Sun, Users } from 'lucide-react';
import type { HouseViewMode, Snapshot } from '../game/config';
import { tr } from '../i18n';
import { VillageStats } from './VillageStats';

/** Pausa e as 4 velocidades (1 = tempo real; ver SPEED_MULT). */
const SPEEDS = [0, 1, 2, 3, 4];

/** Dia e hora, velocidade, câmera e modo da casa, população e menu. */
export function TopBar(p: {
  snap: Snapshot;
  speed: number;
  onSpeed(s: number): void;
  onRotate(dir: number): void;
  onHouseView(m: HouseViewMode): void;
  onMenu(): void;
  onHelp(): void;
}) {
  const { snap } = p;
  return (
    <div className="topbar panel">
      <div className={`clock ${snap.night ? 'night' : 'day'}`} title={snap.night ? tr('Noite', 'Night') : tr('Dia', 'Day')}>
        {snap.night ? <Moon size={18} /> : <Sun size={18} />}
        <span>{tr('Dia', 'Day')} {snap.day}</span>
        <b>{snap.clock}</b>
      </div>
      <div className="seg" role="group" aria-label={tr('Velocidade', 'Speed')}>
        {SPEEDS.map((v) => {
          const label = v ? tr(`Velocidade ${v}`, `Speed ${v}`) : tr('Pausar (espaço)', 'Pause (space)');
          return (
            <button key={v} className={p.speed === v ? 'on' : ''} title={label} aria-label={label} onClick={() => p.onSpeed(v)}>
              {v ? <span className="speed-num">{v}</span> : <Pause size={16} />}
            </button>
          );
        })}
      </div>
      <div className="seg" role="group" aria-label={tr('Câmera', 'Camera')}>
        <button title={tr('Girar à esquerda (Q)', 'Rotate left (Q)')} aria-label={tr('Girar à esquerda', 'Rotate left')} onClick={() => p.onRotate(-1)}>
          <RotateCcw size={16} />
        </button>
        <button title={tr('Girar à direita (E)', 'Rotate right (E)')} aria-label={tr('Girar à direita', 'Rotate right')} onClick={() => p.onRotate(1)}>
          <RotateCw size={16} />
        </button>
      </div>
      <div className="seg" role="group" aria-label={tr('Ver casas (V)', 'House view (V)')}>
        <button className={snap.houseView === 'full' ? 'on' : ''} title={tr('Casa completa (V)', 'Full house (V)')} aria-label={tr('Casa completa', 'Full house')} onClick={() => p.onHouseView('full')}>
          <House size={16} />
        </button>
        <button className={snap.houseView === 'doll' ? 'on' : ''} title={tr('Casa de boneca: sem telhado e sem as paredes da frente (V)', 'Dollhouse: no roof, no front walls (V)')} aria-label={tr('Casa de boneca', 'Dollhouse')} onClick={() => p.onHouseView('doll')}>
          <SquareDashed size={16} />
        </button>
      </div>
      <div className="pop" title={tr('Humanos vivos / limite (cada casa pronta e cada andar liberam mais 2)', 'Living humans / limit (each finished house and each floor add 2)')}>
        <Users size={16} />
        {snap.alive}/{snap.popCap}
      </div>
      <VillageStats v={snap.village} />
      <button className="btn ghost icon" title={tr('Como jogar', 'How to play')} aria-label={tr('Como jogar', 'How to play')} onClick={p.onHelp}>
        <CircleQuestionMark size={18} />
      </button>
      <button className="btn ghost icon" title={tr('Menu (Esc)', 'Menu (Esc)')} aria-label="Menu" onClick={p.onMenu}>
        <Menu size={18} />
      </button>
    </div>
  );
}
