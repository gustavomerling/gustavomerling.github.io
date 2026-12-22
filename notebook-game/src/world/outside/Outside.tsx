import { Slab } from '../parts/Slab';
import { Solid } from '../parts/Solid';
import { CURBS, GROUND, LANE_DASHES } from './layout';
import { BuildingShell } from './BuildingShell';
import { Street } from './Street';
import { StreetLamps } from './StreetLamps';
import { City } from './City';
import { Skyline } from './Skyline';
import { NightLights } from './NightLights';

// Everything outside: ground (grass, sidewalks, street), the rest of the building, the furnished street, the city and its lights.
export function Outside() {
  return (
    <group name="outside">
      {GROUND.map((g, i) => (
        <Slab key={i} box={g.box} color="#ffffff" texture={g.texture} collide={false} roughness={0.95} />
      ))}
      <Solid boxes={CURBS} color="#a9a69e" collide={false} />
      <Solid boxes={LANE_DASHES} color="#e8e2c8" collide={false} />
      <BuildingShell />
      <Street />
      <StreetLamps />
      <City />
      <Skyline />
      <NightLights />
    </group>
  );
}
