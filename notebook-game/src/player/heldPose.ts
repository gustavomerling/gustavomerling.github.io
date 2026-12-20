import { Vector3 } from 'three';
import type { ItemId } from '../game/slices/items';

// Where each item sits in front of the camera (right, down, front).
export const HELD_OFFSET: Record<ItemId, Vector3> = {
  box: new Vector3(0, -0.55, -0.62),
  note: new Vector3(0.14, -0.26, -0.42),
  coffee: new Vector3(0.2, -0.3, -0.45),
  food: new Vector3(0.12, -0.55, -0.5),
};
