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

/** Céu, área externa, os três espaços 3D, o elevador, os itens soltos e os pontos da rotina. */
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
