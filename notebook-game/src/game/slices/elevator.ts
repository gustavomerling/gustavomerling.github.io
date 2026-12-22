import { CAR, ELEVATOR_TIMING, FLOOR_Y, type Floor } from '../constants';
import { playerBridge } from '../../player/playerBridge';
import type { Slice } from './types';

export interface ElevatorSlice {
  elevator: { floor: Floor; doorsOpen: boolean; moving: boolean; target: Floor | null };
  // Call button on the floor or cabin button: takes the cabin to `floor` and opens the doors.
  sendElevator: (floor: Floor) => void;
  // Closes the doors without traveling (e.g.: player already left for the hallway).
  closeElevator: () => void;
}

const wait = (s: number) => new Promise((r) => setTimeout(r, s * 1000));

export function playerInCar(floor: Floor) {
  const p = playerBridge.pos;
  const y = FLOOR_Y[floor];
  return p.x > CAR.x0 && p.x < CAR.x1 && p.z > CAR.z0 && p.z < CAR.z1 && Math.abs(p.y - y) < 1.5;
}

export const createElevatorSlice: Slice<ElevatorSlice> = (set, get) => ({
  elevator: { floor: 'apt', doorsOpen: false, moving: false, target: null },
  closeElevator: () => {
    const el = get().elevator;
    if (!el.doorsOpen || el.moving) return;
    set({ elevator: { ...el, doorsOpen: false } });
  },
  sendElevator: async (floor) => {
    const el = get().elevator;
    if (el.moving) return;
    if (el.floor === floor) {
      set({ elevator: { ...el, doorsOpen: true } });
      return;
    }
    set({ elevator: { ...el, doorsOpen: false, moving: true, target: floor } });
    await wait(ELEVATOR_TIMING.doors);
    await wait(ELEVATOR_TIMING.travel);
    const from = get().elevator.floor;
    if (playerInCar(from)) playerBridge.teleportBy(FLOOR_Y[floor] - FLOOR_Y[from]);
    set({ elevator: { floor, doorsOpen: false, moving: false, target: null } });
    await wait(0.3);
    set((s) => ({ elevator: { ...s.elevator, doorsOpen: true } }));
  },
});
