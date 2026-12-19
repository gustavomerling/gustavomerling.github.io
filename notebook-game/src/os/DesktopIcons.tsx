import { useGame } from '../game/store';
import { APP_META, APP_ORDER } from './appMeta';

/** Atalhos na coluna da esquerda. */
export function DesktopIcons() {
  const openApp = useGame((s) => s.openApp);
  return (
    <div className="os-desktop-icons">
      {APP_ORDER.map((id) => {
        const meta = APP_META[id];
        const Icon = meta.icon;
        return (
          <button key={id} type="button" className="os-desktop-icon" onClick={() => openApp(id)}>
            <span className="os-icon-tile">
              <Icon size={20} />
            </span>
            <span>{meta.title}</span>
          </button>
        );
      })}
    </div>
  );
}
