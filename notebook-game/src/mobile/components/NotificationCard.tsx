import { BrandLogo } from '../../brands/BrandLogo';
import { getBrandPalette } from '../../brands/brandLookup';
import type { MobileNotification } from '../notifications';

interface NotificationCardProps {
  n: MobileNotification;
  onOpen: (n: MobileNotification) => void;
}

// Glass notification card, used on the lock screen and in the notification center.
export function NotificationCard({ n, onOpen }: NotificationCardProps) {
  return (
    <button
      type="button"
      className="m-notif-card"
      onClick={(e) => {
        e.stopPropagation();
        onOpen(n);
      }}
    >
      <BrandLogo brandId={n.brandId} size={30} palette={getBrandPalette(n.brandId)} />
      <span className="m-notif-text">
        <span className="m-notif-head">
          <strong>{n.title}</strong>
          <small>{n.time}</small>
        </span>
        <span className="m-notif-body">{n.body}</span>
        <span className="m-notif-app">{n.app}</span>
      </span>
    </button>
  );
}
