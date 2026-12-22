import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { PointerLockControls } from '@react-three/drei';
import { setLockElement } from './pointerLock';
import { useGame } from './store';

/** Looks around with the mouse locked. Locking is asked by `lockPointer()`, never by a click anywhere: the selector matches nothing. */
export function MouseLook() {
  const canvas = useThree((s) => s.gl.domElement);
  const setLocked = useGame((s) => s.setLocked);
  // Seated or with something open in front, the mouse is theirs: the view stays still.
  const looking = useGame((s) => !s.modal);

  useEffect(() => {
    setLockElement(canvas);
    return () => setLockElement(null);
  }, [canvas]);

  return (
    <PointerLockControls
      domElement={canvas}
      selector="#never"
      pointerSpeed={looking ? 1 : 0}
      onLock={() => setLocked(true)}
      onUnlock={() => setLocked(false)}
    />
  );
}
