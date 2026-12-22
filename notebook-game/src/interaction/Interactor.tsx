import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Raycaster, Vector2 } from 'three';
import { PLAYER } from '../game/constants';
import { useGame } from '../game/store';
import { isPaused } from '../game/usePaused';
import { decide, firstHit, type Action } from './decide';
import { isTyping } from './typing';
import { playerBridge } from '../player/playerBridge';

const CENTER = new Vector2(0, 0);

// Center-of-screen ray: shows what E does and runs it on E press. An open card receives E; the phone has its own cursor.
export function Interactor() {
  const { camera, scene } = useThree();
  const ray = useMemo(() => {
    const r = new Raycaster();
    r.far = PLAYER.reach;
    return r;
  }, []);
  const action = useRef<Action>(null);

  useFrame(() => {
    const s = useGame.getState();
    if (s.modal || s.fade) action.current = null;
    else if (s.seat) action.current = { label: 'Stand up', run: s.standUp };
    else {
      ray.setFromCamera(CENTER, camera);
      action.current = decide(firstHit(ray.intersectObjects(scene.children, true)), camera);
    }
    s.setPrompt(action.current?.label ?? null);
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== 'KeyE' || e.repeat || isTyping()) return;
      const s = useGame.getState();
      if (s.consoleOpen || s.menuScreen || isPaused(s)) return;
      if (s.modal === 'note') s.closeNote();
      else if (s.modal === 'case') s.setModal(null);
      else if (!s.modal && action.current) {
        action.current.run();
        playerBridge.interacts++;
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return null;
}
