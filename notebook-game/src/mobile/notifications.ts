import type { MobileAppId } from './data/apps';

export interface MobileNotification {
  id: string;
  brandId: string;
  /** Installed app opened when the notification is clicked. */
  open: MobileAppId;
  app: string;
  title: string;
  body: string;
  time: string;
}

export const INITIAL_NOTIFICATIONS: MobileNotification[] = [
  { id: 'n1', brandId: 'messaging', open: 'web:chatto', app: 'Chat', title: 'Marina', body: 'I cannot take it anymore. I found out who it is.', time: '23:14' },
  { id: 'n2', brandId: 'bank', open: 'web:banco', app: 'Estate Bank', title: 'Instant transfer sent', body: 'R$ 15,400.00 to Henrique Salles.', time: '18:07' },
  { id: 'n3', brandId: 'ride-hailing', open: 'web:lastride', app: 'Last Ride', title: 'Trip completed', body: 'Airport → Departure Terminal · R$ 47.20.', time: 'yesterday' },
  { id: 'n4', brandId: 'food-delivery', open: 'web:deadfood', app: 'Takeout', title: 'Order delivered', body: 'Left at reception. Probably still lukewarm.', time: 'yesterday' },
];
