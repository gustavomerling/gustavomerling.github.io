import { Slab } from '../parts/Slab';
import { Solid } from '../parts/Solid';
import { CURBS, GROUND, LANE_DASHES } from './layout';
import { BuildingShell } from './BuildingShell';
import { Trees } from './Trees';
import { StreetLamps } from './StreetLamps';
import { City } from './City';

// Everything outside: ground (grass, sidewalks, street), the rest of the building, trees, lamps and the distant city.
export function Outside() {
  return (
    <group name="outside">
      {GROUND.map((g, i) => (
        <Slab key={i} box={g.box} color="#ffffff" texture={g.texture} collide={false} roughness={0.95} />
      ))}
      <Solid boxes={CURBS} color="#a9a69e" collide={false} />
      <Solid boxes={LANE_DASHES} color="#e8e2c8" collide={false} />
      <BuildingShell />
      <Trees />
      <StreetLamps />
      <City />
    </group>
  );
}
