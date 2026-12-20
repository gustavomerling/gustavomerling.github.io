import { useEffect, useState } from 'react';
import { OS } from './layout';

function fit() {
  return Math.min(window.innerWidth / OS.w, window.innerHeight / OS.h);
}

// Scales the 640 x 360 screen to fit the browser window without distortion.
export function useFitScale() {
  const [scale, setScale] = useState(fit);
  useEffect(() => {
    const onResize = () => setScale(fit());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return scale;
}
