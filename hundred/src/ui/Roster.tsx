import type { HumanInfo } from '../game/config';
import { tr } from '../i18n';

/** Lista dos humanos (clique para selecionar). */
export function Roster(p: { humans: HumanInfo[]; selected: number | null; onSelect(id: number): void }) {
  if (!p.humans.length) return null;
  return (
    <div className="roster panel">
      {p.humans.map((h) => (
        <button key={h.id} className={`who ${p.selected === h.id ? 'on' : ''} ${h.alive ? '' : 'dead'}`} onClick={() => p.onSelect(h.id)} title={h.status}>
          <span className="swatch" style={{ background: h.shirt }} />
          <span className="who-name">{h.name}</span>
          {h.role && <span className={`who-role ${h.visitor ? 'visitor' : ''}`}>{h.role}</span>}
          <span className="who-status">{h.status}</span>
          {h.alive && h.hunger < 25 && <span className="warn" title={tr('Com fome', 'Hungry')}>!</span>}
        </button>
      ))}
    </div>
  );
}
