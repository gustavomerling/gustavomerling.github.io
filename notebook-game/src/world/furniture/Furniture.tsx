import type { ComponentType } from 'react';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import { rectToBox } from '../plan/transform';
import type { FurnitureDef, FurnitureKind, Placement } from '../plan/types';
import type { FootProps } from './types';
import { Bed } from './Bed';
import { CoffeeTable, Desk, Table } from './Tables';
import { Bench, Chair, DeskChair } from './Seats';
import { CoffeeMachine, Laptop } from './Gadgets';
import { Shower, Sink, Toilet } from './Bathroom';
import { Counter, Lockers } from './Lobby';

// Visual piece + collision height (0 = no collision, e.g.: objects on top of the table).
const KINDS: Record<FurnitureKind, { view: ComponentType<FootProps>; collide: number }> = {
  bed: { view: Bed, collide: 0.55 },
  coffeeTable: { view: CoffeeTable, collide: 0.75 },
  coffeeMachine: { view: CoffeeMachine, collide: 0 },
  chair: { view: Chair, collide: 0.9 },
  desk: { view: Desk, collide: 0.74 },
  laptop: { view: Laptop, collide: 0 },
  deskChair: { view: DeskChair, collide: 1.0 },
  sink: { view: Sink, collide: 0.86 },
  toilet: { view: Toilet, collide: 0.75 },
  shower: { view: Shower, collide: 0 },
  counter: { view: Counter, collide: 1.14 },
  lockers: { view: Lockers, collide: 1.9 },
  table: { view: Table, collide: 0.75 },
  bench: { view: Bench, collide: 0.45 },
};

export function Furniture({ def, place }: { def: FurnitureDef; place: Placement }) {
  const [x, z, w, d] = def.rect;
  const box = rectToBox(place, x, z, w, d, 0, 1);
  const [sx, , sz] = box.size;
  const { view: View, collide } = KINDS[def.kind];
  const pos: [number, number, number] = [box.center[0], place.y, box.center[2]];
  if (!collide) {
    return (
      <group position={pos}>
        <View w={sx} d={sz} />
      </group>
    );
  }
  return (
    <RigidBody type="fixed" colliders={false} position={pos}>
      <CuboidCollider args={[sx / 2, collide / 2, sz / 2]} position={[0, collide / 2, 0]} />
      <View w={sx} d={sz} />
    </RigidBody>
  );
}
