/** Gallery content: photo folders and the metadata of each photo. */

export interface Photo {
  id: string;
  name: string;
  folder: string;
  /** Procedural photo kind; null keeps the gradient screenshot tile. */
  kind: 'photo' | 'place' | null;
  hue: number;
  taken: string;
  location: string;
  device: string;
  size: string;
  detail: string;
}

export const FOLDERS = ['All', 'Recent', 'Screenshots'] as const;

export const PHOTOS: Photo[] = [
  { id: 'p1', name: 'IMG_4821.jpg', folder: 'Recent', kind: 'photo', hue: 320, taken: '03/14 — 23:14', location: 'GPS 40.7128, -74.0060', device: 'Legacy Mobile camera', size: '4.8 MB', detail: 'Last photo taken on this device.' },
  { id: 'p2', name: 'IMG_4820.jpg', folder: 'Recent', kind: 'photo', hue: 210, taken: '03/14 — 21:00', location: 'No GPS', device: 'Legacy Mobile camera', size: '4.1 MB', detail: 'Metadata: 21:00 · no GPS.' },
  { id: 'p3', name: 'IMG_4819.jpg', folder: 'Recent', kind: 'place', hue: 150, taken: '03/12 — 18:30', location: 'GPS 38.7223, -9.1393', device: 'Legacy Mobile camera', size: '5.2 MB', detail: 'Metadata: 18:30 · GPS 38.7223, -9.1393.' },
  { id: 'p4', name: 'IMG_4817.jpg', folder: 'Recent', kind: 'photo', hue: 190, taken: '03/10 — 08:02', location: 'No GPS', device: 'Legacy Mobile camera', size: '3.9 MB', detail: 'Metadata: 08:02 · no GPS.' },
  { id: 's1', name: 'Screenshot_0314.png', folder: 'Screenshots', kind: 'photo', hue: 270, taken: '03/14 — 23:14', location: '—', device: 'Legacy OS screen', size: '1.9 MB', detail: 'Chat conversation open.' },
  { id: 's2', name: 'Screenshot_0313.png', folder: 'Screenshots', kind: 'photo', hue: 30, taken: '03/13 — 18:07', location: '—', device: 'Legacy OS screen', size: '1.6 MB', detail: 'Estate Bank email open.' },
];
