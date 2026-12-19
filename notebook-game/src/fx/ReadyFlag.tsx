import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGame } from '../game/store';
import { playerBridge } from '../player/playerBridge';

declare global {
  interface Window {
    __gameReady?: boolean;
    __gameDebug?: () => object;
    __gameLook?: (yawDeg: number, pitchDeg: number) => void;
  }
}

/** Marca `window.__gameReady` depois de alguns quadros (o script de prints espera por isso) e expõe `__gameDebug()`. */
export function ReadyFlag() {
  const frames = useRef(0);
  const camera = useThree((s) => s.camera);
  useFrame(() => {
    if (++frames.current === 30) {
      window.__gameReady = true;
      window.__gameLook = (y, p) => camera.rotation.set((p * Math.PI) / 180, (y * Math.PI) / 180, 0, 'YXZ');
      window.__gameDebug = () => {
        const { elevator, held, placed, day, phase, minutes, prompt, openDoors } = useGame.getState();
        const p = playerBridge.pos;
        return { pos: [p.x, p.y, p.z].map((n) => +n.toFixed(2)), prompt, elevator, held, placed, day, phase, minutes, openDoors };
      };
    }
  });
  return null;
}
