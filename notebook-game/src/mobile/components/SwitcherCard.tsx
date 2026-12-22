import { X } from 'lucide-react';
import { mobileAppMeta, type MobileAppId } from '../data/apps';
import { MobileAppIcon } from './MobileAppIcon';

interface SwitcherCardProps {
  id: MobileAppId;
  active: boolean;
  onOpen: () => void;
  onClose: () => void;
}

// One recent app: icon and name above a tinted preview; X closes the app.
export function SwitcherCard({ id, active, onOpen, onClose }: SwitcherCardProps) {
  const meta = mobileAppMeta(id);
  return (
    <div className={`m-card ${active ? 'active' : ''}`}>
      <div className="m-card-head">
        <MobileAppIcon app={id} size={22} />
        <span>{meta.title}</span>
        <button
          type="button"
          className="m-card-close"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          aria-label={`Close ${meta.title}`}
        >
          <X size={12} strokeWidth={2.6} />
        </button>
      </div>
      <button type="button" className="m-card-preview" onClick={onOpen} style={{ ['--app' as string]: meta.color }} aria-label={`Open ${meta.title}`}>
        <span className="m-card-skeleton" aria-hidden>
          <i />
          <i />
          <i />
          <i />
        </span>
        <MobileAppIcon app={id} size={64} />
      </button>
    </div>
  );
}
