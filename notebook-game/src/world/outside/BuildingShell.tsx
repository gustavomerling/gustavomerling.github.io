import { Model } from '../models/Model';
import { Slab } from '../parts/Slab';
import { Solid } from '../parts/Solid';
import { BUILDING_MASS, COLUMNS, ROOF } from './layout';

// The rest of the building (floors not visited): walls, windows and moldings, the ground floor pillars and the roof.
export function BuildingShell() {
  return (
    <>
      <Solid boxes={BUILDING_MASS} color="#cfc4b0" texture="plaster" collide={false} />
      <Model name="home" ray={false} />
      {COLUMNS.map(([x, z], i) => (
        <Model key={i} name="column" at={[x, 0, z]} ray={false} />
      ))}
      <Slab box={ROOF} color="#6d6a65" roughness={0.95} collide={false} />
    </>
  );
}
