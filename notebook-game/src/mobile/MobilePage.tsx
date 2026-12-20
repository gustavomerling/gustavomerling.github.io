import { useEffect, useState } from 'react';
import { MobileScreen } from './MobileScreen';

/** Rota /mobile: visualizador de apps do celular (mock). */
export function MobilePage() {
  const [scale, setScale] = useState(() => Math.min(window.innerWidth / 360, window.innerHeight / 640));
  useEffect(() => {
    const onResize = () => setScale(Math.min(window.innerWidth / 360, window.innerHeight / 640));
    window.addEventListener('resize', onResize);
    document.title = 'CaixaMobile — celular';
    return () => {
      window.removeEventListener('resize', onResize);
      document.title = 'Caixa sem remetente';
    };
  }, []);
  return (
    <div className="mobile-page">
      <div className="mobile-shell" style={{ transform: `scale(${scale})` }}>
        <MobileScreen mobileView={true} />
      </div>
    </div>
  );
}
