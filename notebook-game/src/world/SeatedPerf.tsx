import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { useGame } from '../game/store';

// Turns the shadow maps off while seated (the notebook view does not need them) and back on when standing up.
export function SeatedPerf() {
  const gl = useThree((s) => s.gl);
  const seated = useGame((s) => s.seat !== null);
  useEffect(() => {
    gl.shadowMap.enabled = !seated;
    gl.shadowMap.needsUpdate = true;
  }, [gl, seated]);
  return null;
}
