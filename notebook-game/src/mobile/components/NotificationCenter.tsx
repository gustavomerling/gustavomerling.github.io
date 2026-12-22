import { BellOff } from 'lucide-react';
import type { MobileNotification } from '../notifications';
import { NotificationCard } from './NotificationCard';

interface NotificationCenterProps {
  time: string;
  date: string;
  list: MobileNotification[];
  onOpen: (n: MobileNotification) => void;
  onClear: () => void;
  onClose: () => void;
}

// Notification center: pulled over everything; a card opens its app, the handle or a click outside closes.
export function NotificationCenter({ time, date, list, onOpen, onClear, onClose }: NotificationCenterProps) {
  return (
    <div className="m-shade m-notif-center" onClick={onClose}>
      <div className="m-shade-head" onClick={(e) => e.stopPropagation()}>
        <div>
          <span className="m-widget-kicker">{date}</span>
          <strong className="m-shade-time">{time}</strong>
        </div>
        {list.length > 0 && (
          <button type="button" className="m-pill-btn" onClick={onClear}>
            Clear all
          </button>
        )}
      </div>
      <div className="m-notif-list">
        {list.length === 0 && (
          <div className="m-shade-empty">
            <BellOff size={22} />
            No notifications
          </div>
        )}
        {list.map((n) => (
          <NotificationCard key={n.id} n={n} onOpen={onOpen} />
        ))}
      </div>
      <button type="button" className="m-shade-handle" onClick={onClose} aria-label="Close" />
    </div>
  );
}
