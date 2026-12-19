import { Axe, Crosshair, Droplet, Fish, Pickaxe, Shovel, Sprout, X } from 'lucide-react';
import type { ReactNode } from 'react';
import { BAG_MAX, type HumanInfo, type Res, type ToolName } from '../game/config';
import { tr } from '../i18n';

const ITEMS: { k: Res; label(): string; color: string }[] = [
  { k: 'branch', label: () => tr('Galhos', 'Branches'), color: '#7a4f2a' },
  { k: 'stone', label: () => tr('Pedras', 'Stones'), color: '#7d8189' },
  { k: 'wood', label: () => tr('Madeira', 'Wood'), color: '#e0a85c' },
  { k: 'fish', label: () => tr('Peixe cru', 'Raw fish'), color: '#f2862e' },
  { k: 'cooked', label: () => tr('Peixe assado', 'Cooked fish'), color: '#9a5a2a' },
  { k: 'veg', label: () => tr('Legumes', 'Vegetables'), color: '#e8862a' },
  { k: 'egg', label: () => tr('Ovos', 'Eggs'), color: '#f4eedc' },
];

const TOOL_ICONS: { k: ToolName; label(): string; icon: ReactNode }[] = [
  { k: 'rod', label: () => tr('Vara', 'Rod'), icon: <Fish size={16} /> },
  { k: 'axe', label: () => tr('Machado', 'Axe'), icon: <Axe size={16} /> },
  { k: 'pickaxe', label: () => tr('Picareta', 'Pickaxe'), icon: <Pickaxe size={16} /> },
  { k: 'hoe', label: () => tr('Enxada', 'Hoe'), icon: <Sprout size={16} /> },
  { k: 'shovel', label: () => tr('Pá', 'Shovel'), icon: <Shovel size={16} /> },
  { k: 'bucket', label: () => tr('Balde', 'Bucket'), icon: <Droplet size={16} /> },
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

/** Painel do humano selecionado: ofício, o que está fazendo, necessidades, ferramentas, inventário e casa. */
export function HumanPanel(p: { human: HumanInfo; following: boolean; onFollow(on: boolean): void; onClose(): void }) {
  const h = p.human;
  return (
    <div className="human-panel panel">
      <div className="hp-head">
        <span className="swatch" style={{ background: h.shirt }} />
        <h3>{h.name}</h3>
        {h.role && <span className={`hp-role ${h.visitor ? 'visitor' : ''}`}>{h.role}</span>}
        <button className={`btn ghost icon ${p.following ? 'on' : ''}`} title={tr('Seguir com a câmera', 'Follow with camera')} aria-label={tr('Seguir', 'Follow')} onClick={() => p.onFollow(!p.following)}>
          <Crosshair size={16} />
        </button>
        <button className="btn ghost icon" title={tr('Fechar', 'Close')} aria-label={tr('Fechar', 'Close')} onClick={p.onClose}>
          <X size={16} />
        </button>
      </div>
      <div className={`status ${h.alive ? '' : 'dead'}`}>{h.status}</div>
      <Bar label={tr('Fome', 'Hunger')} value={h.hunger} color="#e0a85c" />
      <Bar label={tr('Energia', 'Energy')} value={h.energy} color="#6fb3e0" />
      <Bar label={tr('Saúde', 'Health')} value={h.health} color="#5fb47a" />
      {!h.child && !h.visitor && (
        <>
          <div className="hp-section">{tr('Ferramentas', 'Tools')}</div>
          <div className="tools-row">
            {TOOL_ICONS.map((t) => (
              <span key={t.k} className={h.tools[t.k] ? 'have' : ''} title={t.label()}>
                {t.icon} {t.label()}
              </span>
            ))}
          </div>
        </>
      )}
      <div className="hp-section">{tr('Inventário', 'Inventory')}</div>
      <div className="inv">
        {ITEMS.map((it) => (
          <div key={it.k} className="slot">
            <span className="chip" style={{ background: it.color }} />
            <span className="slot-label">{it.label()}</span>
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
