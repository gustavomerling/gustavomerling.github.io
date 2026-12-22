import { useMemo } from 'react';
import { WALL_H, WALL_T } from '../game/constants';
import { buildWalls } from './plan/buildWalls';
import { roomAt } from './plan/rooms';
import { rectToBox, toWorld } from './plan/transform';
import { crowns, doorSpans } from './plan/trim';
import type { PlanDef } from './plan/types';
import { Batch } from './batch/Batch';
import { Solid } from './parts/Solid';
import { Slab } from './parts/Slab';
import { WindowGlass } from './parts/WindowGlass';
import { Door } from './parts/Door';
import { DoorFrame } from './parts/DoorFrame';
import { CeilingLight } from './parts/CeilingLight';
import { RoomView } from './RoomView';

// Ceiling slab: thick so the sun does not pass through.
const CEILING_T = 0.4;

// The bare building of a plan: floor, ceiling, walls, moldings and glass. Always there: it is what holds the light in.
function Shell({ plan }: { plan: PlanDef }) {
  const { place, size } = plan;
  const walls = useMemo(() => buildWalls(plan), [plan]);
  const trims = useMemo(() => [...walls.bases, ...crowns(walls.solid, place.y)], [walls, place.y]);
  const spans = useMemo(() => doorSpans(plan.doors), [plan]);
  const floor = useMemo(() => rectToBox(place, 0, 0, size[0], size[1], -0.2, 0), [place, size]);
  const ceiling = useMemo(() => rectToBox(place, -WALL_T / 2, -WALL_T / 2, size[0] + WALL_T, size[1] + WALL_T, WALL_H - 0.02, WALL_H + CEILING_T), [place, size]);
  return (
    <>
      <Slab box={floor} color={plan.floorColor} texture={plan.floorTexture} roughness={0.7} />
      <Slab box={ceiling} color="#e6e5e0" collide={false} />
      <Solid boxes={walls.solid} color={plan.wallColor} texture="plaster" />
      <Solid boxes={trims} color="#ecebe6" roughness={0.6} collide={false} />
      <WindowGlass boxes={walls.glass} />
      {spans.map((s, i) => (
        <DoorFrame key={i} a={s.a} b={s.b} place={place} />
      ))}
    </>
  );
}

// Draws a space from the plan: the shell, the doors, what is inside each room and the lights.
export function SpaceView({ plan }: { plan: PlanDef }) {
  const { place } = plan;
  const shell = useMemo(() => <Shell plan={plan} />, [plan]);
  return (
    <group name={plan.id}>
      <Batch>{shell}</Batch>
      {plan.doors.map((d) => (
        <Door key={d.id} def={d} place={place} color={d.color} />
      ))}
      {[plan.id, ...(plan.rooms ?? []).map((r) => r.area)].map((area) => (
        <RoomView key={area} plan={plan} area={area} />
      ))}
      {plan.lights.map((l, i) => {
        const [x, z] = toWorld(place, l);
        return <CeilingLight key={i} position={[x, place.y + WALL_H, z]} area={roomAt(plan, l)} />;
      })}
    </group>
  );
}
