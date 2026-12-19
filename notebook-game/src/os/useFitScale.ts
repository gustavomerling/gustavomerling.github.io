import { useEffect, useState } from 'react';
import { OS } from './layout';

function fit() {
  return Math.min(window.innerWidth / OS.w, window.innerHeight / OS.h);
}

/** Escala a tela de 640 × 360 para caber na janela do navegador sem distorcer. */
export function useFitScale() {
  const [scale, setScale] = useState(fit);
  useEffect(() => {
    const onResize = () => setScale(fit());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return scale;
}
