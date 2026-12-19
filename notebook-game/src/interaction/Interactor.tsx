import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Raycaster, Vector2 } from 'three';
import { PLAYER } from '../game/constants';
import { useGame } from '../game/store';
import { decide, firstHit, type Action } from './decide';
import { isTyping } from './typing';

const CENTER = new Vector2(0, 0);

/** Raio do centro da tela: mostra o que o E faz e executa ao apertar E. Bilhete/celular abertos recebem o E. */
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
    else if (s.seat) action.current = { label: 'Levantar', run: s.standUp };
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
      if (s.consoleOpen) return;
      if (s.modal === 'note') s.closeNote();
      else if (s.modal === 'phone') s.orderFood();
      else action.current?.run();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return null;
}
