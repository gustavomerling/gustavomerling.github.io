import { useEffect, useState } from 'react';
import { useGame } from '../../game/store';
import { AppIcon } from '../AppIcon';
import { APP_META, type AppId } from '../appMeta';
import { useAppOrder } from '../useAppOrder';

// Shortcuts down the left of the desktop: click selects, double click opens.
export function DesktopIcons() {
  const order = useAppOrder();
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
      {order.map((id) => (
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
            <AppIcon app={id} size={40} />
          </span>
          <span className="os-desktop-label">{APP_META[id].title}</span>
        </button>
      ))}
    </div>
  );
}
