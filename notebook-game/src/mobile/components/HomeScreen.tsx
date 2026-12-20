import { MOBILE_APPS, MOBILE_APP_ORDER, MOBILE_DOCK, type MobileAppId } from '../data/apps';

interface HomeScreenProps {
  onOpen: (id: MobileAppId) => void;
}

/** Tela inicial com grade de apps, dock e indicador de página. */
export function HomeScreen({ onOpen }: HomeScreenProps) {
  return (
    <div className="m-home">
      <div className="m-grid">
        {MOBILE_APP_ORDER.map((id) => {
          const meta = MOBILE_APPS[id];
          const Icon = meta.icon;
          return (
            <button key={id} type="button" className="m-app" onClick={() => onOpen(id)}>
              <span className="m-app-tile" style={{ background: meta.color }}>
                <Icon size={22} color="#fff" />
              </span>
              <span className="m-app-label">{meta.title}</span>
            </button>
          );
        })}
      </div>
      <div className="m-dock">
        {MOBILE_DOCK.map((id) => {
          const meta = MOBILE_APPS[id];
          const Icon = meta.icon;
          return (
            <button key={id} type="button" className="m-dock-app" onClick={() => onOpen(id)} aria-label={meta.title}>
              <span className="m-app-tile" style={{ background: meta.color }}>
                <Icon size={20} color="#fff" />
              </span>
            </button>
          );
        })}
      </div>
      <div className="m-page-dots" aria-hidden>
        <span className="active" />
        <span />
        <span />
      </div>
    </div>
  );
}