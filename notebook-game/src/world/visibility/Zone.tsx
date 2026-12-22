import { useEffect, useRef, type ReactNode } from 'react';
import type { Group } from 'three';
import { mergeStatic } from '../batch/mergeStatic';
import type { Area } from './areas';
import { joinArea } from './sight';

interface Props {
  area: Area;
  children: ReactNode;
  /** Changes when the group goes somewhere else (the cabin changing floor). */
  stamp?: string;
}

/**
 * What is inside an area: joined like in `Batch` and only drawn while the area can be seen.
 * Lights inside keep on, so the number of lights never changes (a new number rebuilds every shader, and the game stutters).
 */
export function Zone({ area, children, stamp }: Props) {
  const root = useRef<Group>(null);
  useEffect(() => {
    if (!root.current) return;
    const { drawn, undo } = mergeStatic(root.current, true);
    const leave = joinArea(area, drawn);
    return () => {
      leave();
      undo();
    };
  }, [area, children, stamp]);
  return <group ref={root}>{children}</group>;
}
