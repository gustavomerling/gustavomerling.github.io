import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Raycaster, Vector2, Vector3, type Intersection, type Object3D } from 'three';
import { PLAYER } from '../game/constants';
import { useGame } from '../game/store';
import { findInteractable } from './registry';

const CENTER = new Vector2(0, 0);
const normal = new Vector3();
const dir = new Vector3();

function ignored(o: Object3D | null): boolean {
  for (; o; o = o.parent) if (o.userData.noRay) return true;
  return false;
}

type Action = { label: string; run: () => void } | null;

/** Raio do centro da tela: mostra o que o E faz e executa ao apertar E. */
export function Interactor() {
  const { camera, scene } = useThree();
  const ray = useMemo(() => {
    const r = new Raycaster();
    r.far = PLAYER.reach;
    return r;
  }, []);
  const action = useRef<Action>(null);

  useFrame(() => {
    ray.setFromCamera(CENTER, camera);
    const hits = ray.intersectObjects(scene.children, true);
    const hit: Intersection | undefined = hits.find((h) => !ignored(h.object));
    action.current = decide(hit, camera);
    useGame.getState().setPrompt(action.current?.label ?? null);
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'KeyE' && !e.repeat) action.current?.run();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return null;
}

function decide(hit: Intersection | undefined, camera: Object3D): Action {
  if (!hit) return null;
  const it = findInteractable(hit.object);
  const label = it?.label();
  if (it && label) return { label, run: it.use };
  const { box, placeBox } = useGame.getState();
  if (!box.carried || !hit.face) return null;
  normal.copy(hit.face.normal).transformDirection(hit.object.matrixWorld);
  if (normal.y < 0.7) return null;
  const p = hit.point;
  camera.getWorldDirection(dir);
  const yaw = Math.atan2(-dir.x, -dir.z);
  return {
    label: 'Colocar a caixa',
    run: () => placeBox([p.x, p.y + 0.001, p.z], yaw),
  };
}

