import { useMemo } from 'react';
import { WALL_H } from '../game/constants';
import { buildWalls } from './plan/buildWalls';
import { rectToBox, toWorld } from './plan/transform';
import type { PlanDef } from './plan/types';
import { Solid } from './parts/Solid';
import { Slab } from './parts/Slab';
import { WindowGlass } from './parts/WindowGlass';
import { Door } from './parts/Door';
import { CeilingLight } from './parts/CeilingLight';
import { Furniture } from './furniture/Furniture';

/** Desenha um espaço a partir da planta: piso, teto, paredes, portas, móveis e luzes. */
export function SpaceView({ plan }: { plan: PlanDef }) {
  const { place, size } = plan;
  const walls = useMemo(() => buildWalls(plan), [plan]);
  const floor = useMemo(() => rectToBox(place, 0, 0, size[0], size[1], -0.2, 0), [place, size]);
  const ceiling = useMemo(() => rectToBox(place, 0, 0, size[0], size[1], WALL_H, WALL_H + 0.1), [place, size]);

  return (
    <group name={plan.id}>
      <Slab box={floor} color={plan.floorColor} />
      <Slab box={ceiling} color="#d8dadb" collide={false} />
      <Solid boxes={walls.solid} color={plan.wallColor} />
      <WindowGlass boxes={walls.glass} />
      {plan.doors.map((d) => (
        <Door key={d.id} def={d} place={place} />
      ))}
      {plan.furniture.map((f, i) => (
        <Furniture key={i} def={f} place={place} />
      ))}
      {plan.lights.map((l, i) => {
        const [x, z] = toWorld(place, l);
        return <CeilingLight key={i} position={[x, place.y + WALL_H, z]} />;
      })}
    </group>
  );
}
