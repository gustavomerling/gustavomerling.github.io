import { useEffect } from 'react';
import { OS } from './layout';
import { OsScreen } from './OsScreen';
import { useFitScale } from './useFitScale';

// Route /os: preview of the notebooks' operating system, scaled to fit the window.
export function OsPage() {
  const scale = useFitScale();
  useEffect(() => {
    const prev = document.title;
    document.title = 'Legacy OS — 1024 × 576';
    return () => {
      document.title = prev;
    };
  }, []);
  return (
    <div className="os-page">
      <div className="os-shell" style={{ width: OS.w * scale, height: OS.h * scale }}>
        <div className="os-scale" style={{ transform: `scale(${scale})` }}>
          <OsScreen realClock />
        </div>
      </div>
    </div>
  );
}
