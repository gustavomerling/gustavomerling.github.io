import { useLayoutEffect, useRef, useState } from 'react';
import { BOARD } from '../../../game/board';

const MARGIN = 24;

/** Largest scale at which the whole board fits in its container. */
export function useBoardScale() {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => setScale(Math.max(0.3, Math.min((el.clientWidth - MARGIN * 2) / BOARD.w, (el.clientHeight - MARGIN) / BOARD.h)));
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  return { box, scale };
}
