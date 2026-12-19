import type { Object3D } from 'three';

export interface Interactable {
  label: () => string | null; // null = não interativo agora
  use: () => void;
}

// Objetos que respondem ao E, pela uuid do Object3D.
export const interactables = new Map<string, Interactable>();

/** Sobe pelos pais do objeto atingido até achar um interativo. */
export function findInteractable(obj: Object3D | null): Interactable | null {
  for (let o = obj; o; o = o.parent) {
    const it = interactables.get(o.uuid);
    if (it) return it;
  }
  return null;
}
