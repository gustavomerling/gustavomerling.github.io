import { useRef, useState } from 'react';
import { X } from 'lucide-react';
import { MOBILE_APPS, type MobileAppId } from '../data/apps';
import { MobileAppIcon } from './MobileAppIcon';

interface AppSwitcherProps {
  recent: MobileAppId[];
  current: MobileAppId | null;
  onOpen: (id: MobileAppId) => void;
  onCloseApp: (id: MobileAppId) => void;
  onDone: () => void;
}

// Recent apps switcher: swipe a card up to dismiss it, or tap to resume.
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
      <div className="m-switcher-hint">Swipe card up to close · Tap outside to exit</div>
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
  const meta = MOBILE_APPS[id];
  const startY = useRef<number | null>(null);
  const [dragY, setDragY] = useState(0);
  const dragged = useRef(false);

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    startY.current = e.clientY;
    dragged.current = false;
  };

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startY.current === null) return;
    const dy = Math.min(0, e.clientY - startY.current);
    if (dy < -8) dragged.current = true;
    setDragY(dy);
  };

  const onUp = () => {
    if (startY.current === null) return;
    const dismiss = dragY < -75;
    startY.current = null;
    setDragY(0);
    if (dismiss) onClose();
  };

  return (
    <div
      className={`m-card ${active ? 'active' : ''}`}
      style={{ transform: `translateY(${dragY}px)`, opacity: Math.max(0.2, 1 + dragY / 180) }}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onClick={() => !dragged.current && onOpen()}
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
