import { useState } from 'react';
import { Camera, Zap, ZapOff } from 'lucide-react';

// Camera app: viewfinder with subtle grid, flash toggle, and shutter feedback.
export function CameraApp() {
  const [flash, setFlash] = useState(false);
  const [captured, setCaptured] = useState(0);
  const [pop, setPop] = useState(false);

  const shoot = () => {
    setCaptured((c) => c + 1);
    setPop(true);
    window.setTimeout(() => setPop(false), 160);
  };

  return (
    <div className="m-camera">
      <div className="m-camera-viewfinder">
        <div className="m-camera-grid" aria-hidden />
        <span className="m-camera-badge">{flash ? 'Flash ON' : '1× · Photo'}</span>
        {pop && <div className="m-camera-flash" aria-hidden />}
      </div>
      <div className="m-camera-controls">
        <button
          type="button"
          className={`m-camera-util ${flash ? 'on' : ''}`}
          onClick={() => setFlash((f) => !f)}
          aria-label="Flash"
        >
          {flash ? <Zap size={17} /> : <ZapOff size={17} />}
        </button>
        <button type="button" className="m-camera-shutter" onClick={shoot} aria-label="Capture">
          <Camera size={22} />
        </button>
        <div className="m-camera-count">{captured}</div>
      </div>
    </div>
  );
}
