import { apartment } from './plans/apartment';
import { corridor } from './plans/corridor';
import { reception } from './plans/reception';
import { SpaceView } from './SpaceView';
import { Elevator } from './elevator/Elevator';
import { PlacedItems } from './items/PlacedItems';
import { Routine } from './routine/Routine';
import { DayNight } from './sky/DayNight';
import { Outside } from './outside/Outside';

const PLANS = [apartment, corridor, reception];

// Sky, outdoor area, the three 3D spaces, the elevator, loose items and routine points.
export function World() {
  return (
    <>
      <DayNight />
      <Outside />
      {PLANS.map((p) => (
        <SpaceView key={p.id} plan={p} />
      ))}
      <Elevator />
      <PlacedItems />
      <Routine />
    </>
  );
}
