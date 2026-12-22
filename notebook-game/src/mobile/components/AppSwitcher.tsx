import type { MobileAppId } from '../data/apps';
import { SwitcherCard } from './SwitcherCard';

interface AppSwitcherProps {
  recent: MobileAppId[];
  current: MobileAppId | null;
  onOpen: (id: MobileAppId) => void;
  onCloseApp: (id: MobileAppId) => void;
  onCloseAll: () => void;
  onDone: () => void;
}

// Recent apps: click a card to resume it, X closes it, a click outside goes back.
export function AppSwitcher({ recent, current, onOpen, onCloseApp, onCloseAll, onDone }: AppSwitcherProps) {
  return (
    <div className="m-switcher" onClick={onDone}>
      <div className="m-switcher-title">Recent apps</div>
      <div className="m-switcher-cards" onClick={(e) => e.stopPropagation()}>
        {recent.length === 0 && <div className="m-switcher-empty">No recent apps</div>}
        {recent.map((id) => (
          <SwitcherCard key={id} id={id} active={current === id} onOpen={() => onOpen(id)} onClose={() => onCloseApp(id)} />
        ))}
      </div>
      {recent.length > 0 && (
        <button
          type="button"
          className="m-pill-btn"
          onClick={(e) => {
            e.stopPropagation();
            onCloseAll();
          }}
        >
          Close all
        </button>
      )}
    </div>
  );
}
