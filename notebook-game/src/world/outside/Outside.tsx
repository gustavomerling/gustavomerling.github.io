import { Batch } from '../batch/Batch';
import { Slab } from '../parts/Slab';
import { Solid } from '../parts/Solid';
import { Zone } from '../visibility/Zone';
import { CURBS, GROUND, LANE_DASHES } from './layout';
import { BuildingShell } from './BuildingShell';
import { StreetLamps } from './StreetLamps';
import { Skyline } from './Skyline';
import { NightLights } from './NightLights';
import { Surroundings } from './Surroundings';
import { Traffic } from './Traffic';

const GROUNDS = (
  <>
    {GROUND.map((g, i) => (
      <Slab key={i} box={g.box} color="#ffffff" texture={g.texture} collide={false} roughness={0.95} />
    ))}
    <Solid boxes={CURBS} color="#a9a69e" collide={false} />
    <Solid boxes={LANE_DASHES} color="#e8e2c8" collide={false} />
  </>
);
const SHELL = <BuildingShell />;
const SKYLINE = <Skyline />;
const LAMPS = <StreetLamps />;

// Everything outside: ground (grass, sidewalks, street), the rest of the building, the furnished street, the city and its lights.
// Only the building itself is always there: it holds the sun out of the rooms.
export function Outside() {
  return (
    <group name="outside">
      <Batch>{SHELL}</Batch>
      <Zone area="outside">{GROUNDS}</Zone>
      <Zone area="outside">{SKYLINE}</Zone>
      <Zone area="outside">{LAMPS}</Zone>
      <Surroundings />
      <Traffic />
      <NightLights />
    </group>
  );
}
