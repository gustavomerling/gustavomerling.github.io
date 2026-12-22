import type { Floor } from '../../game/constants';
import type { Area } from '../visibility/areas';
import { Zone } from '../visibility/Zone';
import { ElevatorAutoClose } from './ElevatorAutoClose';
import { ElevatorCar } from './ElevatorCar';
import { Landing } from './Landing';
import { LandingDoors } from './LandingDoors';

const LANDINGS: { floor: Floor; area: Area; view: React.JSX.Element }[] = [
  { floor: 'apt', area: 'corridor', view: <Landing floor="apt" /> },
  { floor: 'lobby', area: 'reception', view: <Landing floor="lobby" /> },
];

// Complete elevator: cabin, and on each floor the doors, the steel frame and the call button.
export function Elevator() {
  return (
    <>
      <ElevatorAutoClose />
      <ElevatorCar />
      {LANDINGS.map(({ floor, area, view }) => (
        <group key={floor}>
          <LandingDoors floor={floor} />
          <Zone area={area}>{view}</Zone>
        </group>
      ))}
    </>
  );
}
