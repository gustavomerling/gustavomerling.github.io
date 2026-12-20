import { useRef, useState } from 'react';
import { BrandLogo } from '../../brands/BrandLogo';
import { getBrandPalette } from '../../brands/brandLookup';
import type { MobileNotification } from '../MobileOs';

interface NotificationCenterProps {
  list: MobileNotification[];
  onClear: () => void;
  onClose: () => void;
}

// Notification center with swipe-up grab handle to dismiss.
export function NotificationCenter({ list, onClear, onClose }: NotificationCenterProps) {
  const startY = useRef<number | null>(null);
  const [dragY, setDragY] = useState(0);

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    startY.current = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startY.current === null) return;
    setDragY(Math.min(0, e.clientY - startY.current));
  };
  const onUp = () => {
    if (startY.current === null) return;
    const dismiss = dragY < -55;
    startY.current = null;
    setDragY(0);
    if (dismiss) onClose();
  };

  return (
    <div className="m-overlay m-notif" onClick={onClose}>
      <div
        className="m-overlay-panel"
        style={dragY < 0 ? { transform: `translateY(${dragY}px)` } : undefined}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="m-overlay-head">
          <strong>Notifications</strong>
          <div className="m-overlay-actions">
            {list.length > 0 && (
              <button type="button" onClick={onClear}>
                Clear
              </button>
            )}
            <button type="button" onClick={onClose}>
              Done
            </button>
          </div>
        </div>
        <div className="m-notif-list">
          {list.length === 0 && <div className="m-empty">No notifications</div>}
          {list.map((n) => (
            <div key={n.id} className="m-notif-item">
              <BrandLogo brandId={n.brandId} size={24} palette={getBrandPalette(n.brandId)} />
              <div className="m-notif-content">
                <div className="m-notif-head">
                  <span className="m-notif-app">{n.app}</span>
                  <span className="m-notif-time">{n.time}</span>
                </div>
                <div className="m-notif-title">{n.title}</div>
                <div className="m-notif-body">{n.body}</div>
              </div>
            </div>
          ))}
        </div>
        <div
          className="m-sheet-handle"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          aria-hidden
        />
      </div>
    </div>
  );
}
