import { useGame } from '../../game/store';
import { AppIcon } from '../AppIcon';
import { APP_META } from '../appMeta';
import { useAppOrder } from '../useAppOrder';

// Center island: every app, with a dot under the running ones. Click opens, focuses or minimizes.
export function Dock() {
  const order = useAppOrder();
  const windows = useGame((s) => s.osWindows);
  const active = useGame((s) => s.osActive);
  const openApp = useGame((s) => s.openApp);
  const focusWindow = useGame((s) => s.focusWindow);
  const minimizeWindow = useGame((s) => s.minimizeWindow);

  return (
    <nav className="os-island os-dock" aria-label="Apps">
      {order.map((id) => {
        const win = windows.find((w) => w.app === id);
        const isActive = Boolean(win && active === win.id && !win.minimized);
        const state = !win ? '' : isActive ? 'active' : win.minimized ? 'running minimized' : 'running';
        return (
          <button
            key={id}
            type="button"
            className={`os-dock-app ${state}`}
            data-label={APP_META[id].title}
            aria-label={APP_META[id].title}
            onClick={() => {
              if (!win) openApp(id);
              else if (isActive) minimizeWindow(win.id);
              else focusWindow(win.id);
            }}
          >
            <AppIcon app={id} size={28} />
          </button>
        );
      })}
    </nav>
  );
}
