import { useGame } from '../game/store';
import { AppIcon } from './AppIcon';
import { APP_META, APP_ORDER } from './appMeta';

// Shortcuts on the left columns of the desktop.
export function DesktopIcons() {
  const openApp = useGame((s) => s.openApp);
  return (
    <div className="os-desktop-icons">
      {APP_ORDER.map((id) => {
        const meta = APP_META[id];
        return (
          <button key={id} type="button" className="os-desktop-icon" onClick={() => openApp(id)}>
            <span className={`os-icon-tile ${meta.brandId ? 'is-brand' : ''}`}>
              <AppIcon app={id} size={meta.brandId ? 30 : 24} />
            </span>
            <span>{meta.title}</span>
          </button>
        );
      })}
    </div>
  );
}
