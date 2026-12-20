import { useState } from 'react';
import { Camera, Zap, ZapOff } from 'lucide-react';

// Camera app: mock viewfinder and capture button.
export function CameraApp() {
  const [flash, setFlash] = useState(false);
  const [captured, setCaptured] = useState(0);

  return (
    <div className="m-camera">
      <div className="m-camera-viewfinder">
        <span className="m-camera-hint">Viewfinder</span>
      </div>
      <div className="m-camera-controls">
        <button type="button" onClick={() => setFlash((f) => !f)} aria-label="Flash">
          {flash ? <Zap size={18} /> : <ZapOff size={18} />}
        </button>
        <button type="button" className="m-camera-shutter" onClick={() => setCaptured((c) => c + 1)} aria-label="Capturar">
          <Camera size={22} />
        </button>
        <div className="m-camera-count">{captured}</div>
      </div>
    </div>
  );
}