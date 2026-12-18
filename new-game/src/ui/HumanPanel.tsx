import { Axe, Crosshair, Fish, Pickaxe, X } from 'lucide-react';
import { BAG_MAX, type HumanInfo, type Res } from '../game/config';

const ITEMS: { k: Res; label: string; color: string }[] = [
  { k: 'branch', label: 'Galhos', color: '#7a4f2a' },
  { k: 'stone', label: 'Pedras', color: '#7d8189' },
  { k: 'wood', label: 'Madeira', color: '#e0a85c' },
  { k: 'fish', label: 'Peixe cru', color: '#f2862e' },
  { k: 'cooked', label: 'Peixe assado', color: '#9a5a2a' },
];

function Bar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="bar">
      <span>{label}</span>
      <div className="track">
        <div className="fill" style={{ width: `${value}%`, background: value < 25 ? '#e0524a' : color }} />
      </div>
      <b>{value}</b>
    </div>
  );
}

/** Painel do humano selecionado: o que está fazendo, necessidades, ferramentas e inventário. */
export function HumanPanel(p: { human: HumanInfo; following: boolean; onFollow(on: boolean): void; onClose(): void }) {
  const h = p.human;
  return (
    <div className="human-panel panel">
      <div className="hp-head">
        <span className="swatch" style={{ background: h.shirt }} />
        <h3>{h.name}</h3>
        <button className={`btn ghost icon ${p.following ? 'on' : ''}`} title="Seguir com a câmera" aria-label="Seguir" onClick={() => p.onFollow(!p.following)}>
          <Crosshair size={16} />
        </button>
        <button className="btn ghost icon" title="Fechar" aria-label="Fechar" onClick={p.onClose}>
          <X size={16} />
        </button>
      </div>
      <div className={`status ${h.alive ? '' : 'dead'}`}>{h.status}</div>
      <Bar label="Fome" value={h.hunger} color="#e0a85c" />
      <Bar label="Energia" value={h.energy} color="#6fb3e0" />
      <Bar label="Saúde" value={h.health} color="#5fb47a" />
      <div className="hp-section">Ferramentas</div>
      <div className="tools-row">
        <span className={h.tools.rod ? 'have' : ''} title="Vara de pesca"><Fish size={16} /> Vara</span>
        <span className={h.tools.axe ? 'have' : ''} title="Machado"><Axe size={16} /> Machado</span>
        <span className={h.tools.pickaxe ? 'have' : ''} title="Picareta"><Pickaxe size={16} /> Picareta</span>
      </div>
      <div className="hp-section">Inventário</div>
      <div className="inv">
        {ITEMS.map((it) => (
          <div key={it.k} className="slot">
            <span className="chip" style={{ background: it.color }} />
            <span className="slot-label">{it.label}</span>
            <b>
              {h.inv[it.k]}
              <small>/{BAG_MAX[it.k]}</small>
            </b>
          </div>
        ))}
      </div>
      <div className="hp-house">{h.house}</div>
    </div>
  );
}
