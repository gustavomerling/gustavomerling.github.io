import { useMemo } from 'react';
import { roomOfBand, roomOfRect } from './plan/rooms';
import { rectToBox } from './plan/transform';
import { bandBoxes } from './plan/trim';
import type { PlanDef } from './plan/types';
import { Furniture } from './furniture/Furniture';
import { Slab } from './parts/Slab';
import { Solid } from './parts/Solid';
import type { Area } from './visibility/areas';
import { Zone } from './visibility/Zone';

// The finish and the furniture of one room of a plan, drawn only while the room can be seen.
export function RoomView({ plan, area }: { plan: PlanDef; area: Area }) {
  const inside = useMemo(() => {
    const { place } = plan;
    return (
      <>
        {(plan.floorPatches ?? [])
          .filter((p) => roomOfRect(plan, p.rect) === area)
          .map((p, i) => (
            <Slab key={i} box={rectToBox(place, ...p.rect, 0, 0.004)} color="#ffffff" texture={p.texture} collide={false} roughness={0.4} />
          ))}
        {(plan.bands ?? [])
          .filter((b) => roomOfBand(plan, b) === area)
          .map((b, i) => (
            <Solid key={i} boxes={bandBoxes(place, b)} color={b.color} texture={b.texture} roughness={b.roughness} collide={false} />
          ))}
        {plan.furniture
          .filter((f) => roomOfRect(plan, f.rect) === area)
          .map((f, i) => (
            <Furniture key={i} def={f} place={place} />
          ))}
      </>
    );
  }, [plan, area]);
  return <Zone area={area}>{inside}</Zone>;
}
