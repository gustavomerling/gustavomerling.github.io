import { useEffect, useRef, type RefObject } from 'react';
import type { Object3D } from 'three';
import { interactables, type Interactable } from './registry';

/** Registra `ref` como alvo do E. A definição mais recente é sempre usada (sem re-registrar). */
export function useInteractable(ref: RefObject<Object3D | null>, def: Interactable) {
  const latest = useRef(def);
  latest.current = def;
  useEffect(() => {
    const obj = ref.current;
    if (!obj) return;
    interactables.set(obj.uuid, { label: () => latest.current.label(), use: () => latest.current.use() });
    return () => {
      interactables.delete(obj.uuid);
    };
  }, [ref]);
}
