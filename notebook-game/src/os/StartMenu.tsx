import { useState } from 'react';
import { Search, Settings, SwatchBook } from 'lucide-react';
import { useGame } from '../game/store';
import { AppIcon } from './AppIcon';
import { APP_META, APP_ORDER } from './appMeta';

// Start menu: constrained inside the desktop height with search, scrollable app grid, and sticky footer.
export function StartMenu() {
  const open = useGame((s) => s.osStartOpen);
  const openApp = useGame((s) => s.openApp);
  const profile = useGame((s) => s.osProfile);
  const [filter, setFilter] = useState('');

  if (!open) return null;

  const q = filter.trim().toLowerCase();
  const apps = q ? APP_ORDER.filter((id) => APP_META[id].title.toLowerCase().includes(q)) : APP_ORDER;

  return (
    <div className="os-start-menu">
      <div className="os-start-head">
        <div className="os-start-search">
          <Search size={11} />
          <input
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Search apps..."
            aria-label="Search apps"
          />
        </div>
      </div>

      <div className="os-start-scroll">
        <div className="os-start-label">{q ? 'Results' : 'All apps'}</div>
        <div className="os-start-apps">
          {apps.map((id) => {
            const meta = APP_META[id];
            return (
              <button
                key={id}
                type="button"
                className="os-start-app"
                onClick={() => {
                  setFilter('');
                  openApp(id);
                }}
              >
                <span className="os-icon-tile is-brand">
                  <AppIcon app={id} size={28} />
                </span>
                <span>{meta.title}</span>
              </button>
            );
          })}
          {apps.length === 0 && <div className="os-start-empty">No apps match "{filter}".</div>}
        </div>
      </div>

      <div className="os-start-foot">
        <span className="os-avatar">{profile === 'work' ? 'W' : 'M'}</span>
        <div className="os-start-user">
          <strong>{profile === 'work' ? 'Work notebook' : "Marina's notebook"}</strong>
          <small>Legacy OS · Legacy</small>
        </div>
        <div className="os-start-quick">
          <button
            type="button"
            className="icon-btn"
            title="Design System"
            aria-label="Design System"
            onClick={() => openApp('designsystem')}
          >
            <SwatchBook size={13} />
          </button>
          <button
            type="button"
            className="icon-btn"
            title="Settings"
            aria-label="Settings"
            onClick={() => openApp('settings')}
          >
            <Settings size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}
