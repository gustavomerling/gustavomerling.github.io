import { useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import type { BufferGeometry, Mesh } from 'three';
import { tileMeters } from '../materials/textures';
import { slotOf } from './slotMaterials';

// Models made in Blender by scripts/blender (furniture.py, street.py, buildings.py). Each mesh is named after its material slot.
export type FurnitureModel =
  | 'airConditioner' | 'bedFrame' | 'bench' | 'bookcase' | 'chair' | 'coatHooks' | 'coffeeMachine' | 'coffeeTable' | 'coffeeTray'
  | 'counter' | 'desk' | 'deskChair' | 'deskLamp' | 'extinguisher' | 'fridge' | 'lockers' | 'nightstand' | 'penCup' | 'pendant' | 'pot'
  | 'sconce' | 'shoeBench' | 'shower' | 'sideTable' | 'sink' | 'table' | 'toilet' | 'towel' | 'wallShelf' | 'wardrobe';
export type BuildingModel = 'brickBlock' | 'balconyBlock' | 'decoTower' | 'glassOffice' | 'concreteBlock';
export type StreetModel =
  | 'treeRound' | 'treeTall' | 'treeWide' | 'bush' | 'planter' | 'sedan' | 'hatch' | 'van' | 'bike' | 'streetLamp' | 'streetBench' | 'bin'
  | 'hydrant' | 'busStop' | 'mailbox' | 'trafficSign' | 'railing' | 'condenser' | 'column';
export type ModelName = FurnitureModel | BuildingModel | StreetModel | 'home';

const FILES = import.meta.glob<string>('./*.glb', { query: '?url', import: 'default', eager: true });
const url = (name: string) => FILES[`./${name}.glb`];

// No Draco: nothing is fetched from outside.
Object.values(FILES).forEach((file) => useGLTF.preload(file, false));

// UVs leave Blender in meters: divided by the size of the slot's texture, once per geometry.
function tiled(geometry: BufferGeometry, slot: string) {
  const { texture } = slotOf(slot);
  const uv = geometry.attributes.uv;
  if (!texture || !uv || geometry.userData.tiled) return geometry;
  const k = 1 / tileMeters(texture);
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * k, uv.getY(i) * k);
  geometry.userData.tiled = true;
  return geometry;
}

/** The meshes of a model, one per material slot. */
export function useModelParts(name: ModelName): { slot: string; geometry: BufferGeometry }[] {
  const { nodes } = useGLTF(url(name), false);
  return useMemo(
    () => (Object.values(nodes) as Mesh[]).filter((n) => n.isMesh).map((n) => ({ slot: n.name, geometry: tiled(n.geometry, n.name) })),
    [nodes],
  );
}
