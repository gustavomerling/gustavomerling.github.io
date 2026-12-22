import type { ComponentType } from 'react';
import type { FootProps } from './furniture/types';
import { Bed } from './furniture/Bed';
import { CoffeeMachine, Laptop } from './furniture/Gadgets';
import { Sink } from './furniture/Sink';
import { Nightstand } from './furniture/Nightstand';
import { Armchair } from './furniture/Armchair';
import { Extinguisher } from './furniture/Extinguisher';
import { Plant } from './furniture/Plant';
import { Papers } from './furniture/Papers';
import { Curtain, Doormat, Rug } from './furniture/Textiles';
import { BuildingSign, DoorPlate, NoticeBoard, Picture, SwitchPlate, WallClock } from './furniture/WallPieces';
import {
  AirConditioner, Bench, Bookcase, Chair, CoatHooks, CoffeeTable, CoffeeTray, Counter, Desk, DeskChair, DeskLamp, Fridge, Lockers, Pendant,
  PenCup, Sconce, ShoeBench, Shower, SideTable, Table, Toilet, Towel, WallShelf, Wardrobe,
} from './furniture/pieces';
import { BoxModel } from './box/BoxModel';
import { NoteModel } from './items/NoteModel';
import { CupModel } from './items/CupModel';
import { FoodModel } from './items/FoodModel';
import { STREET_ASSETS } from './outside/streetAssets';

export type AssetGroup = 'furniture' | 'street' | 'items';

export type AssetDef = {
  id: string;
  label: string;
  group: AssetGroup;
  // Asset component (furniture use w/d, items do not use props).
  Component: ComponentType<FootProps>;
  props: FootProps;
  // Y offset: pieces drawn at table height (y = 0.75) or hung on walls and ceilings.
  offsetY?: number;
  // Camera distance on select, and the height it aims at (default: from the size).
  dist: number;
  targetY?: number;
};

// Catalog of the /3d viewer. Measurements equal to those used in the game plans.
export const ASSETS: AssetDef[] = [
  { id: 'bed', label: 'Bed', group: 'furniture', Component: Bed, props: { w: 1.4, d: 1.9 }, dist: 3.2 },
  { id: 'coffeeTable', label: 'Coffee table', group: 'furniture', Component: CoffeeTable, props: { w: 1.2, d: 0.7 }, dist: 2.4 },
  { id: 'chair', label: 'Chair', group: 'furniture', Component: Chair, props: { w: 0.4, d: 0.4 }, dist: 1.5 },
  { id: 'desk', label: 'Desk', group: 'furniture', Component: Desk, props: { w: 0.7, d: 1.8 }, dist: 2.8 },
  { id: 'deskChair', label: 'Office chair', group: 'furniture', Component: DeskChair, props: { w: 0.45, d: 0.45 }, dist: 1.6 },
  { id: 'table', label: 'Table', group: 'furniture', Component: Table, props: { w: 1.4, d: 0.6 }, dist: 2.4 },
  { id: 'coffeeMachine', label: 'Coffee machine', group: 'furniture', Component: CoffeeMachine, props: { w: 0.3, d: 0.3 }, offsetY: -0.75, dist: 1.1 },
  { id: 'laptop', label: 'Notebook (closed)', group: 'furniture', Component: Laptop, props: { w: 0.36, d: 0.26 }, offsetY: -0.75, dist: 1.0 },
  { id: 'sink', label: 'Sink with mirror', group: 'furniture', Component: Sink, props: { w: 0.4, d: 0.55 }, dist: 2.6 },
  { id: 'toilet', label: 'Toilet', group: 'furniture', Component: Toilet, props: { w: 0.5, d: 0.4 }, dist: 1.8 },
  { id: 'shower', label: 'Shower stall', group: 'furniture', Component: Shower, props: { w: 0.65, d: 0.9 }, dist: 2.8 },
  { id: 'counter', label: 'Reception counter', group: 'furniture', Component: Counter, props: { w: 2, d: 0.8 }, dist: 3.2 },
  { id: 'lockers', label: 'Lockers', group: 'furniture', Component: Lockers, props: { w: 0.5, d: 3 }, dist: 4.0 },
  { id: 'bench', label: 'Reception bench', group: 'furniture', Component: Bench, props: { w: 0.42, d: 1.25 }, dist: 2.2 },
  { id: 'nightstand', label: 'Nightstand with lamp', group: 'furniture', Component: Nightstand, props: { w: 0.4, d: 0.4 }, dist: 1.8 },
  { id: 'wardrobe', label: 'Wardrobe', group: 'furniture', Component: Wardrobe, props: { w: 1.2, d: 0.52 }, dist: 4 },
  { id: 'bookcase', label: 'Bookcase', group: 'furniture', Component: Bookcase, props: { w: 0.95, d: 0.3 }, dist: 2.2 },
  { id: 'wallShelf', label: 'Wall shelf', group: 'furniture', Component: WallShelf, props: { w: 1.2, d: 0.19 }, offsetY: 0.4, dist: 2 },
  { id: 'shoeBench', label: 'Shoe bench', group: 'furniture', Component: ShoeBench, props: { w: 0.78, d: 0.3 }, dist: 1.8 },
  { id: 'coatHooks', label: 'Coat hooks', group: 'furniture', Component: CoatHooks, props: { w: 0.66, d: 0.1 }, offsetY: 0.7, dist: 1.8 },
  { id: 'fridge', label: 'Fridge', group: 'furniture', Component: Fridge, props: { w: 0.39, d: 0.47 }, dist: 2.2 },
  { id: 'airConditioner', label: 'Air conditioner', group: 'furniture', Component: AirConditioner, props: { w: 0.85, d: 0.2 }, offsetY: 0.3, dist: 1.8 },
  { id: 'plant', label: 'Plant', group: 'furniture', Component: Plant, props: { w: 0.4, d: 0.4 }, dist: 2.4 },
  { id: 'armchair', label: 'Armchair', group: 'furniture', Component: Armchair, props: { w: 0.8, d: 0.8 }, dist: 2.4 },
  { id: 'sideTable', label: 'Side table', group: 'furniture', Component: SideTable, props: { w: 0.42, d: 0.42 }, dist: 1.6 },
  { id: 'rug', label: 'Rug', group: 'furniture', Component: Rug, props: { w: 2.3, d: 1.5 }, dist: 3.4 },
  { id: 'doormat', label: 'Doormat', group: 'furniture', Component: Doormat, props: { w: 0.8, d: 0.42 }, dist: 1.6 },
  { id: 'curtain', label: 'Curtain', group: 'furniture', Component: Curtain, props: { w: 2.14, d: 0.1 }, dist: 4.4 },
  { id: 'towel', label: 'Towel', group: 'furniture', Component: Towel, props: { w: 0.5, d: 0.08 }, offsetY: 0.6, dist: 1.5 },
  { id: 'deskLamp', label: 'Desk lamp', group: 'furniture', Component: DeskLamp, props: { w: 0.16, d: 0.16 }, dist: 1.2 },
  { id: 'penCup', label: 'Pen holder and mug', group: 'furniture', Component: PenCup, props: { w: 0.24, d: 0.1 }, dist: 0.8 },
  { id: 'papers', label: 'Papers', group: 'furniture', Component: Papers, props: { w: 0.24, d: 0.3 }, dist: 0.9 },
  { id: 'coffeeTray', label: 'Coffee tray', group: 'furniture', Component: CoffeeTray, props: { w: 0.34, d: 0.24 }, dist: 1 },
  { id: 'picture', label: 'Picture', group: 'furniture', Component: Picture, props: { w: 0.4, d: 0.025, seed: 2 }, dist: 1.4 },
  { id: 'clock', label: 'Wall clock', group: 'furniture', Component: WallClock, props: { w: 0.34, d: 0.03 }, offsetY: 0.2, dist: 1.2 },
  { id: 'noticeBoard', label: 'Notice board', group: 'furniture', Component: NoticeBoard, props: { w: 1.1, d: 0.03 }, dist: 1.8 },
  { id: 'doorPlate', label: 'Unit number', group: 'furniture', Component: DoorPlate, props: { w: 0.13, d: 0.01, seed: 301 }, offsetY: 0.4, dist: 0.6 },
  { id: 'buildingSign', label: 'Building sign', group: 'furniture', Component: BuildingSign, props: { w: 1.8, d: 0.02 }, offsetY: 0.3, dist: 2.4 },
  { id: 'switchPlate', label: 'Light switch', group: 'furniture', Component: SwitchPlate, props: { w: 0.085, d: 0.01 }, offsetY: 0.4, dist: 0.6 },
  { id: 'sconce', label: 'Wall lamp', group: 'furniture', Component: Sconce, props: { w: 0.1, d: 0.12 }, offsetY: 0.4, dist: 0.9 },
  { id: 'extinguisher', label: 'Fire extinguisher', group: 'furniture', Component: Extinguisher, props: { w: 0.2, d: 0.14 }, dist: 1.8 },
  { id: 'pendant', label: 'Pendant lamp', group: 'furniture', Component: Pendant, props: { w: 0.3, d: 0.3 }, offsetY: 0.9, dist: 1.8 },
  ...STREET_ASSETS.map((a): AssetDef => ({ ...a, group: 'street', props: { w: 1, d: 1 } })),
  { id: 'box', label: 'Delivery box', group: 'items', Component: BoxModel, props: { w: 0.5, d: 0.42 }, dist: 1.4 },
  { id: 'note', label: 'Note', group: 'items', Component: NoteModel, props: { w: 0.15, d: 0.1 }, dist: 0.7 },
  { id: 'coffee', label: 'Coffee cup', group: 'items', Component: CupModel, props: { w: 0.09, d: 0.09 }, dist: 0.5 },
  { id: 'food', label: 'Takeout bag', group: 'items', Component: FoodModel, props: { w: 0.26, d: 0.16 }, dist: 1.1 },
];

/** Height the /3d camera aims at for an asset. */
export const assetTargetY = (a: AssetDef) => a.targetY ?? (a.offsetY ? 0.45 : Math.min(0.7, (a.props.w + a.props.d) * 0.25));
