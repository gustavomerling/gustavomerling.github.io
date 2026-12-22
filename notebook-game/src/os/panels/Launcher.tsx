import { useCallback, useEffect, useState } from 'react';
import { Search, Settings, SwatchBook } from 'lucide-react';
import { useGame } from '../../game/store';
import { ProcImage } from '../../photos/ProcImage';
import { AppIcon } from '../AppIcon';
import { APP_META } from '../appMeta';
import { useAppOrder } from '../useAppOrder';
import { ownerName, PROFILE_LABEL } from '../profile';
import { useDismiss } from './useDismiss';

// Launcher: search (Enter opens the first match, Esc closes), app grid and the owner footer.
export function Launcher() {
  const open = useGame((s) => s.osStartOpen);
  const openApp = useGame((s) => s.openApp);
  const toggleStart = useGame((s) => s.toggleStart);
  const profile = useGame((s) => s.osProfile);
  const playerName = useGame((s) => s.playerName);
  const sender = useGame((s) => s.currentStory?.sender);
  const order = useAppOrder();
  const [filter, setFilter] = useState('');
  const close = useCallback(() => toggleStart(false), [toggleStart]);

  useDismiss(open, '.os-launcher, .os-start-btn, .os-search-pill', close);
  useEffect(() => {
    if (!open) setFilter('');
  }, [open]);

  if (!open) return null;

  const q = filter.trim().toLowerCase();
  const apps = q ? order.filter((id) => APP_META[id].title.toLowerCase().includes(q)) : order;
  const owner = ownerName(profile, playerName, sender);

  return (
    <div className="os-panel os-launcher">
      <form
        className="os-launcher-search"
        onSubmit={(e) => {
          e.preventDefault();
          if (apps[0]) openApp(apps[0]);
        }}
      >
        <Search size={14} strokeWidth={2.4} />
        <input
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          onKeyDown={(e) => e.key === 'Escape' && close()}
          placeholder="Search apps"
          aria-label="Search apps"
        />
        {q && <kbd>Enter</kbd>}
      </form>

      <div className="os-panel-label">{q ? `Results · ${apps.length}` : 'All apps'}</div>
      <div className="os-launcher-grid">
        {apps.map((id, i) => (
          <button key={id} type="button" className={`os-launcher-app${q && i === 0 ? ' is-first' : ''}`} onClick={() => openApp(id)}>
            <span className="os-icon-tile">
              <AppIcon app={id} size={38} />
            </span>
            <span>{APP_META[id].title}</span>
          </button>
        ))}
        {apps.length === 0 && <div className="os-launcher-empty">No apps match "{filter}".</div>}
      </div>

      <div className="os-launcher-foot">
        <ProcImage kind="avatar" seed={owner} alt="" className="os-avatar" />
        <div className="os-launcher-user">
          <strong>{owner}</strong>
          <small>{PROFILE_LABEL[profile]}</small>
        </div>
        {order.includes('designsystem') && (
          <button type="button" className="os-round-btn" title="Design System" aria-label="Design System" onClick={() => openApp('designsystem')}>
            <SwatchBook size={14} />
          </button>
        )}
        <button type="button" className="os-round-btn" title="Settings" aria-label="Settings" onClick={() => openApp('settings')}>
          <Settings size={14} />
        </button>
      </div>
    </div>
  );
}
