import { CAR, FLOOR_Y, WALL_T, type Floor } from '../../game/constants';
import { useGame } from '../../game/store';
import { CallButton } from './CallButton';
import { ElevatorAutoClose } from './ElevatorAutoClose';
import { ElevatorCar } from './ElevatorCar';
import { LandingDoors } from './LandingDoors';

const FLOORS: Floor[] = ['apt', 'lobby'];

/** Elevador completo: cabine, portas de cada andar e botões de chamada (na parede x = 12, à direita da porta). */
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
          <CallButton
            position={[CAR.x0 - WALL_T / 2 - 0.01, FLOOR_Y[f] + 1.2, CAR.doorZ1 + 0.1]}
            rotationY={-Math.PI / 2}
            label="Chamar elevador"
            lit={target === f}
            onPress={() => send(f)}
          />
        </group>
      ))}
    </>
  );
}
