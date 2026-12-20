import { X } from 'lucide-react';
import { MOBILE_APPS, type MobileAppId } from '../data/apps';

interface AppSwitcherProps {
  recent: MobileAppId[];
  current: MobileAppId | null;
  onOpen: (id: MobileAppId) => void;
  onCloseApp: (id: MobileAppId) => void;
  onDone: () => void;
}

/** Alternador de apps recentes (cards). */
export function AppSwitcher({ recent, current, onOpen, onCloseApp, onDone }: AppSwitcherProps) {
  return (
    <div className="m-switcher" onClick={onDone}>
      <div className="m-switcher-cards" onClick={(e) => e.stopPropagation()}>
        {recent.length === 0 && <div className="m-switcher-empty">Nenhum app recente</div>}
        {recent.map((id) => {
          const meta = MOBILE_APPS[id];
          const Icon = meta.icon;
          return (
            <div key={id} className={`m-card ${current === id ? 'active' : ''}`} onClick={() => onOpen(id)}>
              <div className="m-card-preview" style={{ background: meta.color }}>
                <Icon size={32} color="#fff" />
              </div>
              <div className="m-card-foot">
                <span>{meta.title}</span>
                <button
                  type="button"
                  className="m-card-close"
                  onClick={(e) => {
                    e.stopPropagation();
                    onCloseApp(id);
                  }}
                  aria-label="Fechar app"
                >
                  <X size={12} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
      <div className="m-switcher-hint">Toque fora para fechar</div>
    </div>
  );
}