import { useEffect, useState } from 'react';
import { useGame } from '../game/store';
import { AppIcon } from './AppIcon';
import { APP_META, APP_ORDER, type AppId } from './appMeta';

// Shortcuts on the left columns of the desktop: click selects, double click opens.
export function DesktopIcons() {
  const openApp = useGame((s) => s.openApp);
  const [selected, setSelected] = useState<AppId | null>(null);

  // Clicking anywhere that is not a shortcut clears the selection.
  useEffect(() => {
    const clear = (e: PointerEvent) => {
      if (!(e.target as Element | null)?.closest('.os-desktop-icon')) setSelected(null);
    };
    document.addEventListener('pointerdown', clear);
    return () => document.removeEventListener('pointerdown', clear);
  }, []);

  return (
    <div className="os-desktop-icons">
      {APP_ORDER.map((id) => {
        const meta = APP_META[id];
        return (
          <button
            key={id}
            type="button"
            className={`os-desktop-icon${selected === id ? ' selected' : ''}`}
            onClick={() => setSelected(id)}
            onDoubleClick={() => {
              setSelected(null);
              openApp(id);
            }}
          >
            <span className="os-icon-tile">
              <AppIcon app={id} size={30} />
            </span>
            <span>{meta.title}</span>
          </button>
        );
      })}
    </div>
  );
}
