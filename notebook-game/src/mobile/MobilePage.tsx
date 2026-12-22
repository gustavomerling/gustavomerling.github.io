import { useEffect, useState } from 'react';
import { MobileOs } from './MobileOs';

function fitMobile() {
  const pad = 56;
  return Math.min((window.innerWidth - pad) / 360, (window.innerHeight - pad) / 640);
}

/** Route /mobile: Legacy Mobile mobile operating system (360 x 640). */
export function MobilePage() {
  const [scale, setScale] = useState(fitMobile);
  useEffect(() => {
    const prev = document.title;
    const onResize = () => setScale(fitMobile());
    window.addEventListener('resize', onResize);
    document.title = 'Legacy Mobile — 360 × 640';
    return () => {
      window.removeEventListener('resize', onResize);
      document.title = prev;
    };
  }, []);
  return (
    <div className="mobile-page">
      <div className="mobile-frame-wrap" style={{ width: 360 * scale, height: 640 * scale }}>
        <div className="mobile-shell" style={{ transform: `scale(${scale})` }}>
          <MobileOs />
        </div>
      </div>
    </div>
  );
}
