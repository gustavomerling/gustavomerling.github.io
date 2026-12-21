import { X } from 'lucide-react';
import { mobileAppMeta, type MobileAppId } from '../data/apps';
import { MobileAppIcon } from './MobileAppIcon';

interface AppSwitcherProps {
  recent: MobileAppId[];
  current: MobileAppId | null;
  onOpen: (id: MobileAppId) => void;
  onCloseApp: (id: MobileAppId) => void;
  onDone: () => void;
}

// Recent apps switcher: click a card to resume it, or its X to close it.
export function AppSwitcher({ recent, current, onOpen, onCloseApp, onDone }: AppSwitcherProps) {
  return (
    <div className="m-switcher" onClick={onDone}>
      <div className="m-switcher-cards" onClick={(e) => e.stopPropagation()}>
        {recent.length === 0 && <div className="m-switcher-empty">No recent apps</div>}
        {recent.map((id) => (
          <SwitcherCard
            key={id}
            id={id}
            active={current === id}
            onOpen={() => onOpen(id)}
            onClose={() => onCloseApp(id)}
          />
        ))}
      </div>
      <div className="m-switcher-hint">Open a card · X closes the app · click outside to go back</div>
    </div>
  );
}

function SwitcherCard({
  id,
  active,
  onOpen,
  onClose,
}: {
  id: MobileAppId;
  active: boolean;
  onOpen: () => void;
  onClose: () => void;
}) {
  const meta = mobileAppMeta(id);
  return (
    <div
      className={`m-card ${active ? 'active' : ''}`}
      onClick={onOpen}
    >
      <div className="m-card-preview" style={{ background: `linear-gradient(155deg, ${meta.color}, #0f172a)` }}>
        <MobileAppIcon app={id} size={54} />
      </div>
      <div className="m-card-foot">
        <span>{meta.title}</span>
        <button
          type="button"
          className="m-card-close"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          aria-label="Close app"
        >
          <X size={12} />
        </button>
      </div>
    </div>
  );
}
