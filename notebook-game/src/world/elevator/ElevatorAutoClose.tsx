import { useFrame } from '@react-three/fiber';
import { FLOOR_Y } from '../../game/constants';
import { useGame } from '../../game/store';
import { playerBridge } from '../../player/playerBridge';

/** Segunda porta do corredor saindo do elevador: unit-2, entre x 8 e 9 (a primeira é a unit-3, entre 10 e 11). */
const SECOND_DOOR_X = 9;

/** Fecha as portas do elevador quando o jogador chega à segunda porta do corredor (no 3º andar). */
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
