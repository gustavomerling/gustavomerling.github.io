import { FastForward, CircleQuestionMark, Menu, Moon, Pause, Play, Sun, Users } from 'lucide-react';
import type { Snapshot } from '../game/config';

const SPEEDS = [
  { v: 0, label: 'Pausar', icon: <Pause size={16} /> },
  { v: 1, label: 'Velocidade 1x', icon: <Play size={16} /> },
  { v: 2, label: 'Velocidade 2x', icon: <FastForward size={16} /> },
  { v: 4, label: 'Velocidade 4x', icon: <><FastForward size={16} /><FastForward size={16} className="overlap" /></> },
];

/** Dia e hora, velocidade, população e menu. */
export function TopBar(p: { snap: Snapshot; speed: number; onSpeed(s: number): void; onMenu(): void; onHelp(): void }) {
  const { snap } = p;
  return (
    <div className="topbar panel">
      <div className={`clock ${snap.night ? 'night' : 'day'}`} title={snap.night ? 'Noite' : 'Dia'}>
        {snap.night ? <Moon size={18} /> : <Sun size={18} />}
        <span>Dia {snap.day}</span>
        <b>{snap.clock}</b>
      </div>
      <div className="seg" role="group" aria-label="Velocidade">
        {SPEEDS.map((s) => (
          <button key={s.v} className={p.speed === s.v ? 'on' : ''} title={s.label} aria-label={s.label} onClick={() => p.onSpeed(s.v)}>
            {s.icon}
          </button>
        ))}
      </div>
      <div className="pop" title="Humanos vivos / limite (cada casa pronta libera mais 2)">
        <Users size={16} />
        {snap.alive}/{snap.popCap}
      </div>
      <button className="btn ghost icon" title="Como jogar" aria-label="Como jogar" onClick={p.onHelp}>
        <CircleQuestionMark size={18} />
      </button>
      <button className="btn ghost icon" title="Menu (Esc)" aria-label="Menu" onClick={p.onMenu}>
        <Menu size={18} />
      </button>
    </div>
  );
}
