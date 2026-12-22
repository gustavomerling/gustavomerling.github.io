import { CAR, FLOOR_Y, WALL_T, type Floor } from '../../game/constants';
import { useGame } from '../../game/store';
import { CallButton } from './CallButton';
import { ElevatorAutoClose } from './ElevatorAutoClose';
import { ElevatorCar } from './ElevatorCar';
import { LandingDoors } from './LandingDoors';
import { Portal } from './Portal';

const FLOORS: Floor[] = ['apt', 'lobby'];

// Complete elevator: cabin, doors and steel frame on each floor and call buttons (on the wall x = 12, to the right of the door).
export function Elevator() {
  const target = useGame((s) => s.elevator.target);
  const send = useGame((s) => s.sendElevator);
  return (
    <>
      <ElevatorAutoClose />
      <ElevatorCar />
      {FLOORS.map((f) => (
        <group key={f}>
          <LandingDoors floor={f} />
          <Portal floor={f} />
          <CallButton
            position={[CAR.x0 - WALL_T / 2 - 0.01, FLOOR_Y[f] + 1.2, CAR.doorZ1 + 0.1]}
            rotationY={-Math.PI / 2}
            label="Call elevator"
            lit={target === f}
            onPress={() => send(f)}
          />
        </group>
      ))}
    </>
  );
}
