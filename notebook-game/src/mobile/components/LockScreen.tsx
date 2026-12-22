import { useState } from 'react';
import { Camera, Flashlight, FlashlightOff, Lock } from 'lucide-react';
import type { MobileNotification } from '../notifications';
import { NotificationCard } from './NotificationCard';

interface LockScreenProps {
  time: string;
  date: string;
  notifications: MobileNotification[];
  onUnlock: () => void;
  onOpen: (n: MobileNotification) => void;
  onCamera: () => void;
}

// Lock screen: one click anywhere unlocks; a notification or the camera button unlocks straight into an app.
export function LockScreen({ time, date, notifications, onUnlock, onOpen, onCamera }: LockScreenProps) {
  const [torch, setTorch] = useState(false);
  return (
    <div
      className={`m-lock ${torch ? 'torch' : ''}`}
      onClick={onUnlock}
      role="button"
      tabIndex={0}
      aria-label="Click to unlock"
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onUnlock()}
    >
      <div className="m-lock-top">
        <Lock size={13} strokeWidth={2.4} />
        <span>{date}</span>
      </div>
      <div className="m-lock-time">{time}</div>

      <div className="m-lock-notifs">
        {notifications.slice(0, 3).map((n) => (
          <NotificationCard key={n.id} n={n} onOpen={onOpen} />
        ))}
        {notifications.length > 3 && <div className="m-lock-more">+{notifications.length - 3} more</div>}
      </div>

      <div className="m-lock-bottom">
        <button
          type="button"
          className={`m-lock-quick ${torch ? 'on' : ''}`}
          aria-label="Flashlight"
          onClick={(e) => {
            e.stopPropagation();
            setTorch((v) => !v);
          }}
        >
          {torch ? <Flashlight size={18} /> : <FlashlightOff size={18} />}
        </button>
        <span className="m-lock-hint">Tap to unlock</span>
        <button
          type="button"
          className="m-lock-quick"
          aria-label="Camera"
          onClick={(e) => {
            e.stopPropagation();
            onCamera();
          }}
        >
          <Camera size={18} />
        </button>
      </div>
    </div>
  );
}
