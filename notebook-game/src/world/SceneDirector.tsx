import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Vector3 } from 'three';
import { useGame } from '../game/store';
import { playerBridge } from '../player/playerBridge';
import { castersMoved, powerLamps, redrawShadows } from './light/shadows';
import { updateSight } from './visibility/sight';
import { useWarmUp } from './useWarmUp';

// After the player stops, the animation still settles for a moment (s).
const SETTLE = 0.45;
// Frames in which a change of the scene (item placed, notebook opened) is still arriving.
const ARRIVING = 4;

/**
 * Before each frame: which areas the camera can see, which lamps are on and which shadows are redrawn.
 * Must come after the player in the tree, to know where the camera already is.
 */
export function SceneDirector() {
  const camera = useThree((s) => s.camera);
  const warming = useWarmUp();
  const last = useRef({ pos: new Vector3(), yaw: 0, interacts: 0, settle: 0, arriving: 0 });

  useEffect(
    () =>
      useGame.subscribe((s, p) => {
        const same = s.placed === p.placed && s.caseLaptop === p.caseLaptop && s.seat === p.seat && s.held === p.held && s.elevator.floor === p.elevator.floor;
        if (!same || s.graphics !== p.graphics) last.current.arriving = ARRIVING;
      }),
    [],
  );

  useFrame((_, dt) => {
    const { graphics, seat } = useGame.getState();
    const l = last.current;

    if (l.arriving > 0) {
      l.arriving--;
      castersMoved();
    }
    if (graphics.body && !seat) {
      const { pos, yaw, interacts } = playerBridge;
      if (l.pos.distanceTo(pos) > 0.002 || Math.abs(l.yaw - yaw) > 0.003 || l.interacts !== interacts) l.settle = SETTLE;
      l.pos.copy(pos);
      l.yaw = yaw;
      l.interacts = interacts;
      if (l.settle > 0) {
        l.settle -= dt;
        castersMoved(pos);
      }
    }

    const relit = updateSight(camera, warming());
    if (relit) castersMoved();
    powerLamps();
    redrawShadows(graphics.shadows, camera.position, relit || warming());
  });

  return null;
}
