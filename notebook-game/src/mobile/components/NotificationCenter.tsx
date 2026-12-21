import { BrandLogo } from '../../brands/BrandLogo';
import { getBrandPalette } from '../../brands/brandLookup';
import type { MobileNotification } from '../notifications';

interface NotificationCenterProps {
  list: MobileNotification[];
  onOpen: (n: MobileNotification) => void;
  onClear: () => void;
  onClose: () => void;
}

// Notification center: a click on a notification opens its app; closed by the handle or a click outside.
export function NotificationCenter({ list, onOpen, onClear, onClose }: NotificationCenterProps) {
  return (
    <div className="m-overlay m-notif" onClick={onClose}>
      <div
        className="m-overlay-panel"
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
            <button key={n.id} type="button" className="m-notif-item" onClick={() => onOpen(n)}>
              <BrandLogo brandId={n.brandId} size={24} palette={getBrandPalette(n.brandId)} />
              <div className="m-notif-content">
                <div className="m-notif-head">
                  <span className="m-notif-app">{n.app}</span>
                  <span className="m-notif-time">{n.time}</span>
                </div>
                <div className="m-notif-title">{n.title}</div>
                <div className="m-notif-body">{n.body}</div>
              </div>
            </button>
          ))}
        </div>
        <button type="button" className="m-sheet-handle" onClick={onClose} aria-label="Close" />
      </div>
    </div>
  );
}
