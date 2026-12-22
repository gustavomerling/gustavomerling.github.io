import { CAR, FLOOR_Y, WALL_T, type Floor } from '../../game/constants';
import { useGame } from '../../game/store';
import { CallButton } from './CallButton';
import { Portal } from './Portal';

// The elevator seen from a floor: steel frame with the display, and the call button (on the wall x = 12, to the right of the door).
export function Landing({ floor }: { floor: Floor }) {
  const lit = useGame((s) => s.elevator.target === floor);
  const send = useGame((s) => s.sendElevator);
  return (
    <>
      <Portal floor={floor} />
      <CallButton
        position={[CAR.x0 - WALL_T / 2 - 0.01, FLOOR_Y[floor] + 1.2, CAR.doorZ1 + 0.1]}
        rotationY={-Math.PI / 2}
        label="Call elevator"
        lit={lit}
        onPress={() => send(floor)}
      />
    </>
  );
}
