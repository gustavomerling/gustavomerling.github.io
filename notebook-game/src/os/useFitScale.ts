import { useEffect, useState } from 'react';
import { OS } from './layout';

function fit(fill: number) {
  return Math.min((window.innerWidth * fill) / OS.w, (window.innerHeight * fill) / OS.h);
}

// Scales the 1024 x 576 screen to fit the browser window without distortion.
export function useFitScale(fill = 1) {
  const [scale, setScale] = useState(() => fit(fill));
  useEffect(() => {
    const onResize = () => setScale(fit(fill));
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [fill]);
  return scale;
}
