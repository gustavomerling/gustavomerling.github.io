/**
 * LastRide content: stops, ride options, drivers and past trips.
 */

export interface LastRideStop {
  id: string;
  label: string;
  note: string;
  /** Map destination point (0..100 space). */
  point: { x: number; y: number; label: string };
  /** Route polyline from pickup to this stop. */
  route: [number, number][];
  etaMin: number;
  distance: string;
}

export interface RideOption {
  id: string;
  name: string;
  desc: string;
  seats: number;
  multiplier: number;
  etaMin: number;
}

export interface LastRideDriver {
  name: string;
  rating: number;
  trips: number;
  car: string;
  plate: string;
  color: string;
}

export interface LastRideTrip {
  id: string;
  from: string;
  to: string;
  date: string;
  time: string;
  fare: string;
  rating: number;
  driver: string;
}

export const LAST_RIDE_PICKUP = { x: 20, y: 72, label: 'You' };

export const LAST_RIDE_STOPS: LastRideStop[] = [
  {
    id: 'terminal',
    label: 'Departure Terminal',
    note: 'Airport, terminal 2',
    point: { x: 82, y: 18, label: 'Terminal' },
    route: [[20, 72], [20, 50], [48, 50], [48, 24], [74, 24], [74, 18], [82, 18]],
    etaMin: 22,
    distance: '18.4 km',
  },
  {
    id: 'airport',
    label: 'Airport',
    note: 'Arrivals hall',
    point: { x: 78, y: 82, label: 'Airport' },
    route: [[20, 72], [20, 74], [48, 74], [48, 82], [78, 82]],
    etaMin: 26,
    distance: '21.1 km',
  },
  {
    id: 'palm',
    label: 'Palm Street, 120',
    note: 'Residential block',
    point: { x: 52, y: 30, label: 'Palm St' },
    route: [[20, 72], [20, 50], [48, 50], [48, 30], [52, 30]],
    etaMin: 11,
    distance: '6.2 km',
  },
  {
    id: 'office',
    label: 'Central Office',
    note: 'Office district',
    point: { x: 30, y: 20, label: 'Office' },
    route: [[20, 72], [20, 50], [24, 50], [24, 24], [30, 24], [30, 20]],
    etaMin: 9,
    distance: '4.8 km',
  },
];

export const RIDE_OPTIONS: RideOption[] = [
  { id: 'standard', name: 'LastRide', desc: 'Affordable, everyday rides', seats: 4, multiplier: 1, etaMin: 4 },
  { id: 'comfort', name: 'Comfort', desc: 'Newer cars, extra legroom', seats: 4, multiplier: 1.35, etaMin: 6 },
  { id: 'xl', name: 'LastRide XL', desc: 'Room for up to 6', seats: 6, multiplier: 1.7, etaMin: 8 },
];

export const LAST_RIDE_DRIVERS: LastRideDriver[] = [
  { name: 'Mauro', rating: 4.9, trips: 2841, car: 'Oblivion Sedna', plate: 'GHS-4R20', color: 'Dark gray' },
  { name: 'Selma', rating: 4.8, trips: 1203, car: 'Oblivion Urban', plate: 'LST-1D09', color: 'Black' },
];

export const LAST_RIDE_TRIPS: LastRideTrip[] = [
  { id: 't1', from: 'Current location', to: 'Departure Terminal', date: '03/14', time: '23:52', fare: 'R$ 47.20', rating: 5, driver: 'Mauro' },
  { id: 't2', from: 'Central Office', to: 'Palm Street, 120', date: '03/12', time: '22:10', fare: 'R$ 18.90', rating: 4, driver: 'Selma' },
  { id: 't3', from: 'Current location', to: 'Airport', date: '03/10', time: '01:05', fare: 'R$ 61.00', rating: 5, driver: 'Mauro' },
];

export function fareFor(stop: LastRideStop, option: RideOption): string {
  const base: Record<string, number> = { terminal: 47.2, airport: 61, palm: 15.4, office: 18.9 };
  const value = (base[stop.id] ?? 20) * option.multiplier;
  return `R$ ${value.toFixed(2).replace('.', ',')}`;
}
