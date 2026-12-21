import { useEffect, useState } from 'react';
import { Search, Settings, SwatchBook } from 'lucide-react';
import { useGame } from '../game/store';
import { ProcImage } from '../photos/ProcImage';
import { AppIcon } from './AppIcon';
import { APP_META, APP_ORDER } from './appMeta';

// Start menu: search (Enter opens the first match, Esc closes), app grid and the profile footer.
export function StartMenu() {
  const open = useGame((s) => s.osStartOpen);
  const openApp = useGame((s) => s.openApp);
  const toggleStart = useGame((s) => s.toggleStart);
  const profile = useGame((s) => s.osProfile);
  const playerName = useGame((s) => s.playerName);
  const [filter, setFilter] = useState('');

  // A click anywhere outside the menu (and outside the buttons that open it) closes it.
  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!(e.target as Element | null)?.closest('.os-start-menu, .os-start-btn, .os-search-pill')) toggleStart(false);
    };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, [open, toggleStart]);

  useEffect(() => {
    if (!open) setFilter('');
  }, [open]);

  if (!open) return null;

  const q = filter.trim().toLowerCase();
  const apps = q ? APP_ORDER.filter((id) => APP_META[id].title.toLowerCase().includes(q)) : APP_ORDER;
  const owner = profile === 'work' ? playerName || 'Employee' : 'Marina';

  return (
    <div className="os-start-menu">
      <div className="os-start-head">
        <form
          className="os-start-search"
          onSubmit={(e) => {
            e.preventDefault();
            if (apps[0]) openApp(apps[0]);
          }}
        >
          <Search size={11} />
          <input
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            onKeyDown={(e) => e.key === 'Escape' && toggleStart(false)}
            placeholder="Search apps..."
            aria-label="Search apps"
          />
        </form>
      </div>

      <div className="os-start-scroll">
        <div className="os-start-label">{q ? 'Results' : 'All apps'}</div>
        <div className="os-start-apps">
          {apps.map((id, i) => (
            <button
              key={id}
              type="button"
              className={`os-start-app${q && i === 0 ? ' is-first' : ''}`}
              onClick={() => openApp(id)}
            >
              <span className="os-icon-tile">
                <AppIcon app={id} size={30} />
              </span>
              <span>{APP_META[id].title}</span>
            </button>
          ))}
          {apps.length === 0 && <div className="os-start-empty">No apps match "{filter}".</div>}
        </div>
      </div>

      <div className="os-start-foot">
        <ProcImage kind="avatar" seed={owner} alt="" className="os-avatar" />
        <div className="os-start-user">
          <strong>{owner}</strong>
          <small>{profile === 'work' ? 'Work profile' : 'Inherited profile'}</small>
        </div>
        <div className="os-start-quick">
          <button type="button" className="icon-btn" title="Design System" aria-label="Design System" onClick={() => openApp('designsystem')}>
            <SwatchBook size={13} />
          </button>
          <button type="button" className="icon-btn" title="Settings" aria-label="Settings" onClick={() => openApp('settings')}>
            <Settings size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}
