import { ChevronUp } from 'lucide-react';
import { BrandLogo } from '../../brands/BrandLogo';
import { getBrandPalette } from '../../brands/brandLookup';
import type { MobileNotification } from '../notifications';

interface LockScreenProps {
  time: string;
  date: string;
  notifications: MobileNotification[];
  onUnlock: () => void;
  onOpen: (n: MobileNotification) => void;
}

// Legacy Mobile lock screen: one click anywhere unlocks; a notification unlocks straight into its app.
export function LockScreen({ time, date, notifications, onUnlock, onOpen }: LockScreenProps) {
  return (
    <div className="m-lock" onClick={onUnlock} role="button" tabIndex={0} aria-label="Click to unlock"
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onUnlock()}>
      <div className="m-lock-time">{time}</div>
      <div className="m-lock-date">{date}</div>

      <div className="m-lock-notifs">
        {notifications.slice(0, 3).map((n) => (
          <button
            key={n.id}
            type="button"
            className="m-lock-notif"
            onClick={(e) => {
              e.stopPropagation();
              onOpen(n);
            }}
          >
            <BrandLogo brandId={n.brandId} size={26} palette={getBrandPalette(n.brandId)} />
            <div className="m-lock-notif-text">
              <div className="m-lock-notif-head">
                <strong>{n.app}</strong>
                <small>{n.time}</small>
              </div>
              <span className="m-lock-notif-title">{n.title}</span>
              <p>{n.body}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="m-lock-hint">
        <ChevronUp size={15} />
        <span>Click to unlock</span>
      </div>
    </div>
  );
}
