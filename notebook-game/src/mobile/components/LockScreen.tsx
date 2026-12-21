import { useRef, useState } from 'react';
import { ChevronUp, Lock } from 'lucide-react';
import { BrandLogo } from '../../brands/BrandLogo';
import { getBrandPalette } from '../../brands/brandLookup';
import type { MobileNotification } from '../MobileOs';

interface LockScreenProps {
  time: string;
  date: string;
  notifications: MobileNotification[];
  onUnlock: () => void;
}

// Legacy Mobile lock screen with live swipe-up drag to unlock (plus click fallback).
export function LockScreen({ time, date, notifications, onUnlock }: LockScreenProps) {
  const startY = useRef<number | null>(null);
  const moved = useRef(false);
  const [dragY, setDragY] = useState(0);
  const [dragging, setDragging] = useState(false);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    startY.current = e.clientY;
    moved.current = false;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startY.current === null) return;
    const dy = e.clientY - startY.current;
    if (Math.abs(dy) > 6) moved.current = true;
    setDragY(Math.min(0, dy));
  };

  const finish = () => {
    if (startY.current === null) return;
    const shouldUnlock = dragY < -55 || !moved.current;
    startY.current = null;
    setDragging(false);
    if (shouldUnlock) {
      setDragY(-160);
      onUnlock();
    } else {
      setDragY(0);
    }
  };

  const opacity = Math.max(0.2, 1 + dragY / 260);

  return (
    <div
      className={`m-lock ${dragging ? 'is-dragging' : ''}`}
      style={{ transform: `translateY(${dragY}px)`, opacity }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={finish}
      onPointerCancel={finish}
      role="button"
      tabIndex={0}
      aria-label="Swipe up to unlock"
    >
      <div className="m-lock-top">
        <Lock size={11} />
        <span>Legacy Mobile</span>
      </div>
      <div className="m-lock-time">{time}</div>
      <div className="m-lock-date">{date}</div>

      <div className="m-lock-notifs">
        {notifications.slice(0, 3).map((n) => (
          <div key={n.id} className="m-lock-notif">
            <BrandLogo brandId={n.brandId} size={26} palette={getBrandPalette(n.brandId)} />
            <div className="m-lock-notif-text">
              <div className="m-lock-notif-head">
                <strong>{n.app}</strong>
                <small>{n.time}</small>
              </div>
              <span className="m-lock-notif-title">{n.title}</span>
              <p>{n.body}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="m-lock-hint">
        <ChevronUp size={15} />
        <span>Swipe up to unlock</span>
      </div>
    </div>
  );
}
