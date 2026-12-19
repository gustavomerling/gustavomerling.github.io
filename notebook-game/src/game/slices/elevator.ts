import { CAR, ELEVATOR_TIMING, FLOOR_Y, type Floor } from '../constants';
import { playerBridge } from '../../player/playerBridge';
import type { Slice } from './types';

export interface ElevatorSlice {
  elevator: { floor: Floor; doorsOpen: boolean; moving: boolean; target: Floor | null };
  /** Botão de chamada no andar ou botão da cabine: leva a cabine até `floor` e abre as portas. */
  sendElevator: (floor: Floor) => void;
  /** Fecha as portas sem viajar (ex.: o jogador já saiu e foi para o corredor). */
  closeElevator: () => void;
}

const wait = (s: number) => new Promise((r) => setTimeout(r, s * 1000));

function playerInCar(floor: Floor) {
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
