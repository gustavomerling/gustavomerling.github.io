/**
 * Legacy Maps places and history, mirroring the Legacy Browser browser site and the
 * notebook source app (timeline / saved places / recent searches).
 * Coordinates are in the procedural map's world space (640 x 480).
 */

export interface WayPlace {
  id: string;
  name: string;
  detail: string;
  x: number;
  y: number;
}

// Public map details only — visit times stay in the login-gated timeline below.
export const WAY_PLACES: WayPlace[] = [
  { id: 'palm-street', name: 'Palm Street, 120', detail: 'Palm Street', x: 214, y: 178 },
  { id: 'central-office', name: 'Central Office', detail: 'Office district', x: 338, y: 262 },
  { id: 'baixa-hotel', name: 'Baixa Hotel', detail: 'Hotel', x: 438, y: 146 },
  { id: 'vale-farm', name: 'Vale Farm', detail: 'Farm', x: 118, y: 336 },
  { id: 'airport', name: 'International Airport', detail: 'Departure Terminal', x: 522, y: 364 },
];

export interface WayVisit {
  placeId: string;
  when: string;
  stayed: string;
}

export const WAY_TIMELINE: WayVisit[] = [
  { placeId: 'palm-street', when: '03/14 — 23:14 to 23:47', stayed: 'Stayed 33 minutes · last recorded location' },
  { placeId: 'central-office', when: '03/13 — 21:00', stayed: 'Stayed 1h' },
  { placeId: 'palm-street', when: '03/12 — 22:10', stayed: 'Stayed 20 minutes' },
];

export const WAY_RECENT_SEARCHES = ['parking near downtown', 'how to get to the airport', 'Palm Street'];
