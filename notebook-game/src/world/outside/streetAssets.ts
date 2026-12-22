import { createElement, type ComponentType } from 'react';
import { Model } from '../models/Model';
import type { FootProps } from '../furniture/types';
import type { ModelName } from '../models/registry';

export interface StreetAsset {
  id: ModelName;
  label: string;
  Component: ComponentType<FootProps>;
  // What the /3d camera aims at, and from how far.
  targetY: number;
  dist: number;
}

const asset = (id: ModelName, label: string, targetY: number, dist: number): StreetAsset => ({
  id, label, targetY, dist, Component: () => createElement(Model, { name: id }),
});

// Exterior models of the /3d viewer.
export const STREET_ASSETS: StreetAsset[] = [
  asset('brickBlock', 'Brick building', 9, 30),
  asset('balconyBlock', 'Building with balconies', 11, 36),
  asset('decoTower', 'Art deco tower', 21, 62),
  asset('glassOffice', 'Glass office', 13, 42),
  asset('concreteBlock', 'Concrete building', 9, 32),
  asset('treeRound', 'Round tree', 2.6, 7),
  asset('treeTall', 'Tall tree', 2.6, 7),
  asset('treeWide', 'Wide tree', 2.6, 8),
  asset('bush', 'Bush', 0.4, 2.8),
  asset('planter', 'Planter', 0.5, 2.8),
  asset('sedan', 'Sedan', 0.7, 5.5),
  asset('hatch', 'Hatchback', 0.7, 5.2),
  asset('van', 'Van', 1, 6.5),
  asset('bike', 'Bike', 0.5, 2.4),
  asset('busStop', 'Bus stop', 1.3, 5.5),
  asset('streetLamp', 'Street lamp', 2.7, 7.5),
  asset('streetBench', 'Street bench', 0.45, 2.6),
  asset('bin', 'Bin', 0.5, 2),
  asset('hydrant', 'Hydrant', 0.4, 1.6),
  asset('mailbox', 'Mailbox', 0.6, 2.2),
  asset('trafficSign', 'Traffic sign', 1.4, 4),
  asset('railing', 'Railing', 0.5, 2.8),
  asset('condenser', 'Air conditioner, outdoor unit', 0.3, 1.6),
  asset('column', 'Column', 1.4, 4),
];
