import { FLOOR_Y } from './constants';
import { OS } from '../os/layout';

// Fixed routine points, in world coordinates (see docs/WORLD.md).
export type Vec3 = [number, number, number];
export type SeatId = 'work' | 'case';
export interface Placed {
  pos: Vec3;
  rotY: number;
  // Wall normal (x, z) when the item was stuck to it.
  wall?: [number, number];
}

const APT_Y = FLOOR_Y.apt;

// Apartment: x 1.5-7.5, z -5-0, 3rd floor.
export function inApartment([x, y, z]: Vec3) {
  return x > 1.5 && x < 7.5 && z > -5 && z < 0 && y > APT_Y - 0.5 && y < APT_Y + 2.7;
}

export const sameFloor = (a: Vec3, b: Vec3) => Math.abs(a[1] - b[1]) < 4;

// Stops on the way (compass): the front door of the apartment and the middle of the elevator cabin.
export const APT_DOOR: Vec3 = [2.5, APT_Y, 0];
export const ELEVATOR: Vec3 = [12.6, APT_Y, 1];
// Table where the box and the dinner go, next to the coffee machine.
export const COFFEE_TABLE: Vec3 = [4.4, APT_Y, -4.4];

// Notebooks on the desk (top at 0.74 m). The screen looks west (-x).
export const LAPTOPS: Record<SeatId, Vec3> = {
  work: [7.1, APT_Y + 0.74, -2.15],
  case: [7.1, APT_Y + 0.74, -1.25],
};
export const LAPTOP_YAW = -Math.PI / 2;

// Notebook screen: 16:9, in meters and in CSS pixels of the HTML (px = the OS canvas width).
export const SCREEN = { w: 0.29, h: 0.163, px: OS.w } as const;
// Part of the game view the screen occupies when seated.
export const SCREEN_FILL = 0.8;
// Center of the open screen and the direction it looks (the lid tilts 0.22 rad back).
const SCREEN_CENTER = { back: 0.133, up: 0.1236 };
const LID_TILT = 0.22;

// Seated: eyes in front of the screen, at the distance where it occupies SCREEN_FILL of the view.
export function seatPose(id: SeatId, fovDeg: number, aspect: number): { eye: Vec3; target: Vec3 } {
  const [x, y, z] = LAPTOPS[id];
  const target: Vec3 = [x + SCREEN_CENTER.back, y + SCREEN_CENTER.up, z];
  const span = 2 * Math.tan((fovDeg * Math.PI) / 360) * SCREEN_FILL;
  const dist = Math.max(SCREEN.h / span, SCREEN.w / (span * aspect));
  // the screen looks west (−x) and a bit upward
  const nx = -Math.cos(LID_TILT);
  const ny = Math.sin(LID_TILT);
  return { eye: [target[0] + nx * dist, target[1] + ny * dist, target[2]], target };
}

// Coffee machine on the coffee table (the model already rises to the top).
export const COFFEE_MACHINE = { pos: [4.05, APT_Y, -4.55] as Vec3, size: [0.3, 0.3] as [number, number] };

// Bed area that responds to E.
export const BED_SPOT = { center: [2.4, APT_Y + 0.28, -3.85] as Vec3, size: [1.4, 0.56, 1.9] as Vec3 };

// Takeout table, at the reception.
export const FOOD_SPOT: Placed = { pos: [9.5, FLOOR_Y.lobby + 0.751, 4.1], rotY: 0.3 };

// The first day's box, in the hallway in front of the door.
export const BOX_START: Placed = { pos: [2.5, APT_Y, 0.55], rotY: 0.15 };

// Where the first day starts: inside, facing the front door. The doorbell just rang.
export const DOORBELL = { pos: [3.7, APT_Y, -2.4] as Vec3, yawDeg: 153 };

// Where you wake up each day.
export const WAKE = { pos: [3.7, APT_Y, -2.4] as Vec3, yawDeg: 30 };
