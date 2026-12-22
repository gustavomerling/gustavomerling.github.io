import { useEffect, useState } from 'react';
import { MOBILE } from '../mobile/layout';

// Part of the window height the phone takes, leaving room for the hint below it.
const FILL = 0.84;
const fit = () => Math.min((window.innerHeight * FILL) / MOBILE.h, (window.innerWidth * FILL) / MOBILE.w);

export function usePhoneScale() {
  const [scale, setScale] = useState(fit);
  useEffect(() => {
    const onResize = () => setScale(fit());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return scale;
}
