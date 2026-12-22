import { Model } from '../models/Model';
import { Zone } from '../visibility/Zone';
import { BLOCKS, PROPS, SECTORS, sectorOf } from './streetPlan';

const turned = (degrees = 0): [number, number, number] => [0, (degrees * Math.PI) / 180, 0];

// One element per sector, made once: each sector is joined in a few meshes and leaves the frame when the camera looks away.
const VIEWS = SECTORS.map((sector) => (
  <Zone key={sector} area="outside">
    {/* trees, parked cars and street furniture; all out of reach: the E ray goes through */}
    {PROPS.filter((p) => sectorOf(p.at[0], p.at[2]) === sector).map((p, i) => (
      <Model key={i} name={p.name} at={p.at} rot={turned(p.turn)} scale={p.scale} colors={p.colors} ray={false} />
    ))}
    {/* the buildings around, with shops on the ground floor and windows that light up at night */}
    {BLOCKS.filter((b) => sectorOf(b.x, b.z) === sector).map((b, i) => (
      <Model key={`b${i}`} name={b.name} at={[b.x, 0, b.z]} rot={turned(b.turn)} colors={b.colors} ray={false} />
    ))}
  </Zone>
));

/** Everything modeled around the building: the street, the park and the city blocks. */
export function Surroundings() {
  return <>{VIEWS}</>;
}
