import type { ComponentType } from 'react';
import type { FootProps } from './furniture/types';
import { Bed } from './furniture/Bed';
import { Bench, Chair, DeskChair } from './furniture/Seats';
import { CoffeeTable, Desk, Table } from './furniture/Tables';
import { CoffeeMachine, Laptop } from './furniture/Gadgets';
import { Shower, Sink, Toilet } from './furniture/Bathroom';
import { Counter, Lockers } from './furniture/Lobby';
import { BoxModel } from './box/BoxModel';
import { NoteModel } from './items/NoteModel';
import { CupModel } from './items/CupModel';
import { FoodModel } from './items/FoodModel';

export type AssetGroup = 'furniture' | 'items';

export type AssetDef = {
  id: string;
  label: string;
  group: AssetGroup;
  // Asset component (furniture use w/d, items do not use props).
  Component: ComponentType<FootProps>;
  props: FootProps;
  // Y offset: pieces meant to sit on the table (y = 0.75).
  offsetY?: number;
  // Camera distance on select.
  dist: number;
};

// Catalog of the /3d viewer. Measurements equal to those used in the game plans.
export const ASSETS: AssetDef[] = [
  { id: 'bed', label: 'Bed', group: 'furniture', Component: Bed, props: { w: 1.4, d: 1.9 }, dist: 3.2 },
  { id: 'coffeeTable', label: 'Coffee table', group: 'furniture', Component: CoffeeTable, props: { w: 1.2, d: 0.7 }, dist: 2.4 },
  { id: 'chair', label: 'Chair', group: 'furniture', Component: Chair, props: { w: 0.4, d: 0.4 }, dist: 1.5 },
  { id: 'desk', label: 'Desk', group: 'furniture', Component: Desk, props: { w: 0.7, d: 1.8 }, dist: 2.8 },
  { id: 'deskChair', label: 'Office chair', group: 'furniture', Component: DeskChair, props: { w: 0.45, d: 0.45 }, dist: 1.6 },
  { id: 'table', label: 'Table', group: 'furniture', Component: Table, props: { w: 1.4, d: 0.6 }, dist: 2.4 },
  { id: 'coffeeMachine', label: 'Coffee machine', group: 'furniture', Component: CoffeeMachine, props: { w: 0.3, d: 0.35 }, offsetY: -0.75, dist: 1.1 },
  { id: 'laptop', label: 'Notebook (closed)', group: 'furniture', Component: Laptop, props: { w: 0.36, d: 0.26 }, offsetY: -0.75, dist: 1.0 },
  { id: 'sink', label: 'Sink with mirror', group: 'furniture', Component: Sink, props: { w: 0.4, d: 0.55 }, dist: 2.6 },
  { id: 'toilet', label: 'Toilet', group: 'furniture', Component: Toilet, props: { w: 0.5, d: 0.4 }, dist: 1.8 },
  { id: 'shower', label: 'Shower stall', group: 'furniture', Component: Shower, props: { w: 0.65, d: 0.9 }, dist: 2.8 },
  { id: 'counter', label: 'Reception counter', group: 'furniture', Component: Counter, props: { w: 2, d: 0.8 }, dist: 3.2 },
  { id: 'lockers', label: 'Lockers', group: 'furniture', Component: Lockers, props: { w: 0.5, d: 3 }, dist: 4.0 },
  { id: 'bench', label: 'Reception bench', group: 'furniture', Component: Bench, props: { w: 0.6, d: 1.8 }, dist: 2.6 },
  { id: 'box', label: 'Delivery box', group: 'items', Component: BoxModel, props: { w: 0.5, d: 0.42 }, dist: 1.4 },
  { id: 'note', label: 'Note', group: 'items', Component: NoteModel, props: { w: 0.15, d: 0.1 }, dist: 0.7 },
  { id: 'coffee', label: 'Coffee cup', group: 'items', Component: CupModel, props: { w: 0.09, d: 0.09 }, dist: 0.5 },
  { id: 'food', label: 'iFood bag', group: 'items', Component: FoodModel, props: { w: 0.26, d: 0.16 }, dist: 1.1 },
];

/** Height the /3d camera aims at for an asset. */
export const assetTargetY = (a: AssetDef) => (a.offsetY ? 0.45 : Math.min(0.7, (a.props.w + a.props.d) * 0.25));
