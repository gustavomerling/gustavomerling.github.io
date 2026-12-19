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

export type AssetGroup = 'móveis' | 'itens';

export type AssetDef = {
  id: string;
  label: string;
  group: AssetGroup;
  /** Componente do asset (móveis usam w/d, itens não usam props). */
  Component: ComponentType<FootProps>;
  props: FootProps;
  /** Deslocamento em y: peças pensadas para ficar em cima da mesa (y = 0,75). */
  offsetY?: number;
  /** Distância da câmera ao selecionar. */
  dist: number;
};

/** Catálogo do visualizador /3d. Medidas iguais às usadas nas plantas do jogo. */
export const ASSETS: AssetDef[] = [
  { id: 'bed', label: 'Cama', group: 'móveis', Component: Bed, props: { w: 1.4, d: 1.9 }, dist: 3.2 },
  { id: 'coffeeTable', label: 'Mesa de centro', group: 'móveis', Component: CoffeeTable, props: { w: 1.2, d: 0.7 }, dist: 2.4 },
  { id: 'chair', label: 'Cadeira', group: 'móveis', Component: Chair, props: { w: 0.4, d: 0.4 }, dist: 1.5 },
  { id: 'desk', label: 'Escrivaninha', group: 'móveis', Component: Desk, props: { w: 0.7, d: 1.8 }, dist: 2.8 },
  { id: 'deskChair', label: 'Cadeira de escritório', group: 'móveis', Component: DeskChair, props: { w: 0.45, d: 0.45 }, dist: 1.6 },
  { id: 'table', label: 'Mesa', group: 'móveis', Component: Table, props: { w: 1.4, d: 0.6 }, dist: 2.4 },
  { id: 'coffeeMachine', label: 'Cafeteira', group: 'móveis', Component: CoffeeMachine, props: { w: 0.3, d: 0.35 }, offsetY: -0.75, dist: 1.1 },
  { id: 'laptop', label: 'Notebook (fechado)', group: 'móveis', Component: Laptop, props: { w: 0.36, d: 0.26 }, offsetY: -0.75, dist: 1.0 },
  { id: 'sink', label: 'Pia com espelho', group: 'móveis', Component: Sink, props: { w: 0.4, d: 0.55 }, dist: 2.6 },
  { id: 'toilet', label: 'Vaso sanitário', group: 'móveis', Component: Toilet, props: { w: 0.5, d: 0.4 }, dist: 1.8 },
  { id: 'shower', label: 'Box do chuveiro', group: 'móveis', Component: Shower, props: { w: 0.65, d: 0.9 }, dist: 2.8 },
  { id: 'counter', label: 'Balcão da portaria', group: 'móveis', Component: Counter, props: { w: 2, d: 0.8 }, dist: 3.2 },
  { id: 'lockers', label: 'Escaninhos', group: 'móveis', Component: Lockers, props: { w: 0.5, d: 3 }, dist: 4.0 },
  { id: 'bench', label: 'Banco da recepção', group: 'móveis', Component: Bench, props: { w: 0.6, d: 1.8 }, dist: 2.6 },
  { id: 'box', label: 'Caixa de entrega', group: 'itens', Component: BoxModel, props: { w: 0.5, d: 0.42 }, dist: 1.4 },
  { id: 'note', label: 'Bilhete', group: 'itens', Component: NoteModel, props: { w: 0.15, d: 0.1 }, dist: 0.7 },
  { id: 'coffee', label: 'Xícara de café', group: 'itens', Component: CupModel, props: { w: 0.09, d: 0.09 }, dist: 0.5 },
  { id: 'food', label: 'Sacola do iFood', group: 'itens', Component: FoodModel, props: { w: 0.26, d: 0.16 }, dist: 1.1 },
];
