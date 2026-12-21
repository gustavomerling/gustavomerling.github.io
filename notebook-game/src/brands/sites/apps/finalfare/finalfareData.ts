/**
 * FinalFare content: upfront-priced routes, driver offers and fare history.
 */

export interface FinalFareRoute {
  id: string;
  from: string;
  to: string;
  note: string;
  distance: string;
  etaMin: number;
  fare: number;
  point: { x: number; y: number; label: string };
  route: [number, number][];
}

export interface FinalFareDriver {
  name: string;
  rating: number;
  car: string;
  plate: string;
  etaMin: number;
}

export interface FinalFareEntry {
  id: string;
  route: string;
  date: string;
  time: string;
  fare: string;
  status: 'Completed' | 'Canceled';
  rating: number;
}

export const FARE_PICKUP = { x: 18, y: 70, label: 'You' };

export const FINAL_FARE_ROUTES: FinalFareRoute[] = [
  {
    id: 'terminal',
    from: 'Current location',
    to: 'Departure Terminal',
    note: 'Airport, terminal 2',
    distance: '18.4 km',
    etaMin: 22,
    fare: 47.2,
    point: { x: 82, y: 18, label: 'Terminal' },
    route: [[18, 70], [18, 50], [48, 50], [48, 24], [74, 24], [74, 18], [82, 18]],
  },
  {
    id: 'airport',
    from: 'Current location',
    to: 'Airport',
    note: 'Arrivals hall',
    distance: '21.1 km',
    etaMin: 26,
    fare: 61.0,
    point: { x: 78, y: 82, label: 'Airport' },
    route: [[18, 70], [18, 74], [48, 74], [48, 82], [78, 82]],
  },
  {
    id: 'palm',
    from: 'Current location',
    to: 'Palm Street, 120',
    note: 'Residential block',
    distance: '6.2 km',
    etaMin: 11,
    fare: 15.4,
    point: { x: 52, y: 30, label: 'Palm St' },
    route: [[18, 70], [18, 50], [48, 50], [48, 30], [52, 30]],
  },
];

export const FINAL_FARE_DRIVERS: FinalFareDriver[] = [
  { name: 'Joana', rating: 4.7, car: 'Oblivion Kei', plate: 'FF-0R99', etaMin: 3 },
  { name: 'Rui', rating: 4.9, car: 'Oblivion Sedna', plate: 'GYS-2K10', etaMin: 5 },
  { name: 'Theo', rating: 4.6, car: 'Oblivion Urban', plate: 'FF-7T21', etaMin: 2 },
  { name: 'Lina', rating: 4.8, car: 'Oblivion Wagon', plate: 'GYS-9L03', etaMin: 7 },
];

export const FINAL_FARE_HISTORY: FinalFareEntry[] = [
  { id: 'h1', route: 'Central Office → Palm Street, 120', date: '03/12', time: '22:10', fare: 'R$ 18,90', status: 'Completed', rating: 5 },
  { id: 'h2', route: 'Central Office → Central Station', date: '03/08', time: '20:41', fare: 'R$ 24,60', status: 'Completed', rating: 4 },
  { id: 'h3', route: 'Palm Street, 120 → Airport', date: '03/02', time: '05:15', fare: 'R$ 58,00', status: 'Canceled', rating: 0 },
];

export function formatFare(value: number): string {
  return `R$ ${value.toFixed(2).replace('.', ',')}`;
}
