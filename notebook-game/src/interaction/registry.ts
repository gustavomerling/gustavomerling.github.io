import type { Object3D } from 'three';

export interface Interactable {
  label: () => string | null; // null = not interactive now
  use: () => void;
}

// Objects that respond to E, by the Object3D uuid.
export const interactables = new Map<string, Interactable>();

// Walks up the parents of the hit object until an interactable is found.
export function findInteractable(obj: Object3D | null): Interactable | null {
  for (let o = obj; o; o = o.parent) {
    const it = interactables.get(o.uuid);
    if (it) return it;
  }
  return null;
}
