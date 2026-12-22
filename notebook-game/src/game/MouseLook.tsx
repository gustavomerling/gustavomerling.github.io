import { useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Euler, MathUtils } from 'three';
import { mouseFilter, onMouseMotion } from './mouseMotion';
import { setLockElement } from './pointerLock';
import { useGame } from './store';

const SENSITIVITY = 0.002; // rad per pixel
// Short of straight up and down: exactly there the body, the item in hand and the compass lose their direction.
const MAX_PITCH = MathUtils.degToRad(88);

const euler = new Euler(0, 0, 0, 'YXZ');

/** Looks around with the mouse locked. Locking is asked by `lockPointer()`, never by a click anywhere. */
export function MouseLook() {
  const canvas = useThree((s) => s.gl.domElement);
  const camera = useThree((s) => s.camera);

  useEffect(() => {
    setLockElement(canvas);
    const onLock = () => useGame.getState().setLocked(document.pointerLockElement === canvas);
    document.addEventListener('pointerlockchange', onLock);
    return () => {
      document.removeEventListener('pointerlockchange', onLock);
      setLockElement(null);
    };
  }, [canvas]);

  useEffect(
    () =>
      onMouseMotion((dx, dy) => {
        // Seated or with something open in front, the mouse is theirs: the view stays still.
        const { locked, modal, seat } = useGame.getState();
        if (!locked || modal || seat) return;
        euler.setFromQuaternion(camera.quaternion);
        euler.y -= dx * SENSITIVITY;
        euler.x = MathUtils.clamp(euler.x - dy * SENSITIVITY, -MAX_PITCH, MAX_PITCH);
        euler.z = 0;
        camera.quaternion.setFromEuler(euler);
      }),
    [camera],
  );

  useFrame((_, dt) => mouseFilter.frame(dt));
  return null;
}
