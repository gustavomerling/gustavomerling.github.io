import { useEffect } from 'react';
import { OS } from './layout';
import { OsScreen } from './OsScreen';
import { useFitScale } from './useFitScale';

/** Rota /os: prévia do sistema operacional dos notebooks, ampliada para caber na janela. */
export function OsPage() {
  const scale = useFitScale();
  useEffect(() => {
    const prev = document.title;
    document.title = 'CaixaOS — 640 × 360';
    return () => {
      document.title = prev;
    };
  }, []);
  return (
    <div className="os-page">
      <div className="os-shell" style={{ width: OS.w * scale, height: OS.h * scale }}>
        <div className="os-scale" style={{ transform: `scale(${scale})` }}>
          <OsScreen />
        </div>
      </div>
    </div>
  );
}
