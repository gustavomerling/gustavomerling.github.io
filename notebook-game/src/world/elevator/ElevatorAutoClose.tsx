import { useFrame } from '@react-three/fiber';
import { FLOOR_Y } from '../../game/constants';
import { useGame } from '../../game/store';
import { playerBridge } from '../../player/playerBridge';

// Second corridor door out of the elevator: unit-2, between x 8 and 9 (the first is unit-3, between 10 and 11).
const SECOND_DOOR_X = 9;

// Closes the elevator doors when the player reaches the second corridor door (on the 3rd floor).
export function ElevatorAutoClose() {
  useFrame(() => {
    const { elevator, closeElevator } = useGame.getState();
    if (!elevator.doorsOpen || elevator.moving || elevator.floor !== 'apt') return;
    const p = playerBridge.pos;
    if (Math.abs(p.y - FLOOR_Y.apt) > 1.5) return;
    if (p.z < 0 || p.z > 2) return;
    if (p.x <= SECOND_DOOR_X) closeElevator();
  });
  return null;
}
