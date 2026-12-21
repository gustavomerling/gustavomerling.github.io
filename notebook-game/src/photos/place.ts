/**
 * Pixel places for map and delivery apps: storefronts and buildings at day, dusk or night.
 * Seed prefix hints: "restaurant:" gives only food places, "cover:" gives scenic places.
 */

import { PHOTO_H, PHOTO_W } from './frame';
import { drawApartment, drawBusStop, drawGasStation, drawHotel, drawMotel, drawOffice, drawPark } from './placeBuildings';
import type { PlaceCtx, TimeOfDay } from './placeParts';
import { drawBakery, drawBar, drawCafe, drawLaundromat, drawMarket, drawPharmacy, drawRestaurant } from './placeShops';
import { grain, tint, vignette, type Ctx } from './pixel';
import { pick, weighted, type Rng } from './rng';

type PlaceKind =
  | 'restaurant'
  | 'cafe'
  | 'market'
  | 'bakery'
  | 'bar'
  | 'pharmacy'
  | 'laundromat'
  | 'hotel'
  | 'apartment'
  | 'office'
  | 'gas'
  | 'motel'
  | 'busstop'
  | 'park';

const DRAW: Record<PlaceKind, (pc: PlaceCtx) => void> = {
  restaurant: drawRestaurant,
  cafe: drawCafe,
  market: drawMarket,
  bakery: drawBakery,
  bar: drawBar,
  pharmacy: drawPharmacy,
  laundromat: drawLaundromat,
  hotel: drawHotel,
  apartment: drawApartment,
  office: drawOffice,
  gas: drawGasStation,
  motel: drawMotel,
  busstop: drawBusStop,
  park: drawPark,
};

const FOOD: PlaceKind[] = ['restaurant', 'restaurant', 'cafe', 'bakery', 'bar'];
const SCENIC: PlaceKind[] = ['park', 'park', 'apartment', 'office', 'cafe', 'busstop'];
const ALL = Object.keys(DRAW) as PlaceKind[];

function kindForSeed(seed: string, rng: Rng): PlaceKind {
  const s = seed.toLowerCase();
  if (s.startsWith('restaurant:')) return pick(rng, FOOD);
  if (s.startsWith('cover:')) return pick(rng, SCENIC);
  return pick(rng, ALL);
}

export function drawPlace(ctx: Ctx, rng: Rng, seed: string): void {
  const kind = kindForSeed(seed, rng);
  const time: TimeOfDay =
    kind === 'motel' || kind === 'bar'
      ? weighted<TimeOfDay>(rng, [['night', 3], ['dusk', 1]])
      : weighted<TimeOfDay>(rng, [['day', 6], ['dusk', 1.5], ['night', 2]]);
  const pc: PlaceCtx = { ctx, rng, time, glows: [] };
  DRAW[kind](pc);

  if (time === 'night') tint(ctx, PHOTO_W, PHOTO_H, [0.38, 0.42, 0.62]);
  else if (time === 'dusk') tint(ctx, PHOTO_W, PHOTO_H, [1.0, 0.86, 0.78]);
  for (const draw of pc.glows) draw();

  grain(ctx, PHOTO_W, PHOTO_H, rng, 6);
  vignette(ctx, PHOTO_W, PHOTO_H, 0.25);
}
