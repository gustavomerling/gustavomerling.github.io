import { useMemo } from 'react';
import { WALL_H, WALL_T } from '../game/constants';
import { buildWalls } from './plan/buildWalls';
import { rectToBox, toWorld } from './plan/transform';
import { bandBoxes, baseboards, crowns, doorSpans } from './plan/trim';
import type { PlanDef } from './plan/types';
import { Solid } from './parts/Solid';
import { Slab } from './parts/Slab';
import { WindowGlass } from './parts/WindowGlass';
import { Door } from './parts/Door';
import { DoorFrame } from './parts/DoorFrame';
import { CeilingLight } from './parts/CeilingLight';
import { Furniture } from './furniture/Furniture';

// Ceiling slab: thick so the sun does not pass through.
const CEILING_T = 0.4;

// Draws a space from the plan: floor, ceiling, walls, moldings, wall bands, doors, furniture and lights.
export function SpaceView({ plan }: { plan: PlanDef }) {
  const { place, size } = plan;
  const walls = useMemo(() => buildWalls(plan), [plan]);
  const trims = useMemo(() => [...baseboards(walls.solid, place.y), ...crowns(walls.solid, place.y)], [walls, place.y]);
  const bands = useMemo(() => (plan.bands ?? []).map((b) => ({ ...b, boxes: bandBoxes(place, b) })), [plan, place]);
  const spans = useMemo(() => doorSpans(plan.doors), [plan]);
  const floor = useMemo(() => rectToBox(place, 0, 0, size[0], size[1], -0.2, 0), [place, size]);
  const ceiling = useMemo(() => rectToBox(place, -WALL_T / 2, -WALL_T / 2, size[0] + WALL_T, size[1] + WALL_T, WALL_H - 0.02, WALL_H + CEILING_T), [place, size]);
  const patches = useMemo(
    () => (plan.floorPatches ?? []).map((p) => ({ box: rectToBox(place, ...p.rect, 0, 0.004), texture: p.texture })),
    [plan, place],
  );

  return (
    <group name={plan.id}>
      <Slab box={floor} color={plan.floorColor} texture={plan.floorTexture} roughness={0.7} />
      {patches.map((p, i) => (
        <Slab key={i} box={p.box} color="#ffffff" texture={p.texture} collide={false} roughness={0.4} />
      ))}
      <Slab box={ceiling} color="#e6e5e0" collide={false} />
      <Solid boxes={walls.solid} color={plan.wallColor} texture="plaster" />
      {bands.map((b, i) => (
        <Solid key={i} boxes={b.boxes} color={b.color} texture={b.texture} roughness={b.roughness} collide={false} />
      ))}
      <Solid boxes={trims} color="#ecebe6" roughness={0.6} collide={false} />
      <WindowGlass boxes={walls.glass} />
      {spans.map((s, i) => (
        <DoorFrame key={i} a={s.a} b={s.b} place={place} />
      ))}
      {plan.doors.map((d) => (
        <Door key={d.id} def={d} place={place} color={d.color} />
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
