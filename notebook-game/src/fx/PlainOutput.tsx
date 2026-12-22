import { useLayoutEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { NoToneMapping } from 'three';

// Without post-processing: turns tone mapping off, as the effects do, so the colors do not jump.
export function PlainOutput() {
  const gl = useThree((s) => s.gl);
  useLayoutEffect(() => {
    const before = gl.toneMapping;
    gl.toneMapping = NoToneMapping;
    return () => {
      gl.toneMapping = before;
    };
  }, [gl]);
  return null;
}
