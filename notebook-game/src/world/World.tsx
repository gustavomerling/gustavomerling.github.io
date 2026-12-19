import { apartment } from './plans/apartment';
import { corridor } from './plans/corridor';
import { reception } from './plans/reception';
import { SpaceView } from './SpaceView';
import { Elevator } from './elevator/Elevator';
import { PlacedItems } from './items/PlacedItems';
import { Routine } from './routine/Routine';

const PLANS = [apartment, corridor, reception];

/** Os três espaços 3D, o elevador, os itens soltos e os pontos da rotina. */
export function World() {
  return (
    <>
      <color attach="background" args={['#05070a']} />
      <hemisphereLight args={['#b9c7da', '#2a2622', 0.55]} />
      {PLANS.map((p) => (
        <SpaceView key={p.id} plan={p} />
      ))}
      <Elevator />
      <PlacedItems />
      <Routine />
    </>
  );
}
