import type { ComponentType } from 'react';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import { rectToBox } from '../plan/transform';
import type { FurnitureDef, FurnitureKind, Placement } from '../plan/types';
import type { FootProps } from './types';
import { Bed } from './Bed';
import { CoffeeMachine, Laptop } from './Gadgets';
import { Sink } from './Sink';
import { Nightstand } from './Nightstand';
import { Armchair } from './Armchair';
import { Extinguisher } from './Extinguisher';
import { Plant } from './Plant';
import { Papers } from './Papers';
import { Curtain, Doormat, Rug } from './Textiles';
import { BuildingSign, DoorPlate, NoticeBoard, Picture, SwitchPlate, WallClock } from './WallPieces';
import {
  AirConditioner, Bench, Bookcase, Chair, CoatHooks, CoffeeTable, CoffeeTray, Counter, Desk, DeskChair, DeskLamp, Fridge, Lockers, Pendant,
  PenCup, Sconce, ShoeBench, Shower, SideTable, Table, Toilet, Towel, WallShelf, Wardrobe,
} from './pieces';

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
  nightstand: { view: Nightstand, collide: 0.5 },
  wardrobe: { view: Wardrobe, collide: 2.1 },
  bookcase: { view: Bookcase, collide: 0.86 },
  shoeBench: { view: ShoeBench, collide: 0.46 },
  fridge: { view: Fridge, collide: 0.84 },
  plant: { view: Plant, collide: 0.8 },
  armchair: { view: Armchair, collide: 0.8 },
  sideTable: { view: SideTable, collide: 0.5 },
  // flat, on tables or on walls: thinner than the player's radius, nothing to bump into
  wallShelf: { view: WallShelf, collide: 0 },
  coatHooks: { view: CoatHooks, collide: 0 },
  rug: { view: Rug, collide: 0 },
  doormat: { view: Doormat, collide: 0 },
  curtain: { view: Curtain, collide: 0 },
  towel: { view: Towel, collide: 0 },
  airConditioner: { view: AirConditioner, collide: 0 },
  deskLamp: { view: DeskLamp, collide: 0 },
  penCup: { view: PenCup, collide: 0 },
  papers: { view: Papers, collide: 0 },
  coffeeTray: { view: CoffeeTray, collide: 0 },
  picture: { view: Picture, collide: 0 },
  clock: { view: WallClock, collide: 0 },
  noticeBoard: { view: NoticeBoard, collide: 0 },
  doorPlate: { view: DoorPlate, collide: 0 },
  buildingSign: { view: BuildingSign, collide: 0 },
  switchPlate: { view: SwitchPlate, collide: 0 },
  sconce: { view: Sconce, collide: 0 },
  extinguisher: { view: Extinguisher, collide: 0 },
  pendant: { view: Pendant, collide: 0 },
};

export function Furniture({ def, place }: { def: FurnitureDef; place: Placement }) {
  const [x, z, w, d] = def.rect;
  const box = rectToBox(place, x, z, w, d, 0, 1);
  const [sx, , sz] = box.size;
  const { view: View, collide } = KINDS[def.kind];
  const pos: [number, number, number] = [box.center[0], place.y + (def.lift ?? 0), box.center[2]];
  const turn = def.turn ?? 0;
  // turned sideways, the piece's own width runs along the world z
  const view = (
    <group rotation={[0, (turn * Math.PI) / 2, 0]}>
      <View w={turn % 2 ? sz : sx} d={turn % 2 ? sx : sz} seed={def.seed} />
    </group>
  );
  if (!collide) return <group position={pos}>{view}</group>;
  return (
    <RigidBody type="fixed" colliders={false} position={pos}>
      <CuboidCollider args={[sx / 2, collide / 2, sz / 2]} position={[0, collide / 2, 0]} />
      {view}
    </RigidBody>
  );
}
