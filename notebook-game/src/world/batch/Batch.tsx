import { useEffect, useRef, type ReactNode } from 'react';
import type { Group } from 'three';
import { mergeStatic } from './mergeStatic';

interface Props {
  children: ReactNode;
  /** The whole group moves (door leaf): only the drawing is joined. */
  moving?: boolean;
}

/** Draws its still children with as few draw calls as possible. Parts that change go in a group with `userData={{ live: true }}`. */
export function Batch({ children, moving = false }: Props) {
  const root = useRef<Group>(null);
  // After the children's own effects: the physics reads its shapes from the visible meshes.
  useEffect(() => (root.current ? mergeStatic(root.current, !moving).undo : undefined), [children, moving]);
  return <group ref={root}>{children}</group>;
}
