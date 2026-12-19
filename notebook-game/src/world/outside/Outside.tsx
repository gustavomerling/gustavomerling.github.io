import { Slab } from '../parts/Slab';
import { Solid } from '../parts/Solid';
import { CURBS, GROUND, LANE_DASHES } from './layout';
import { BuildingShell } from './BuildingShell';
import { Trees } from './Trees';
import { StreetLamps } from './StreetLamps';
import { City } from './City';

/** Tudo do lado de fora: chão (grama, calçadas, rua), o resto do prédio, árvores, postes e a cidade ao longe. */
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
