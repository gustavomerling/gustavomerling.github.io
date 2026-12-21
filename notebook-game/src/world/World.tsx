import { apartment } from './plans/apartment';
import { corridor } from './plans/corridor';
import { reception } from './plans/reception';
import { SpaceView } from './SpaceView';
import { Elevator } from './elevator/Elevator';
import { PlacedItems } from './items/PlacedItems';
import { Routine } from './routine/Routine';
import { DayNight } from './sky/DayNight';
import { Outside } from './outside/Outside';
import { SeatedHidden } from './SeatedHidden';

const PLANS = [apartment, corridor, reception];

// Sky, outdoor area, the three 3D spaces, the elevator, loose items and routine points.
export function World() {
  return (
    <>
      <DayNight />
      <SeatedHidden>
        <Outside />
      </SeatedHidden>
      {PLANS.map((p) =>
        p.id === 'apartment' ? (
          <SpaceView key={p.id} plan={p} />
        ) : (
          <SeatedHidden key={p.id}>
            <SpaceView plan={p} />
          </SeatedHidden>
        ),
      )}
      <SeatedHidden>
        <Elevator />
      </SeatedHidden>
      <PlacedItems />
      <Routine />
    </>
  );
}
