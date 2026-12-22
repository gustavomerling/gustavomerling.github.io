import { useEffect, useMemo } from 'react';
import { EffectComposer } from '@react-three/postprocessing';
import { useGame } from '../game/store';
import { PlainOutput } from './PlainOutput';
import { TapeEffect } from './TapeEffect';

// VHS tape finishing. Turned off in the graphics options, the scene goes straight to the screen with the same colors.
export function VhsEffects() {
  const on = useGame((s) => s.graphics.vhs);
  const tape = useMemo(() => new TapeEffect(), []);
  useEffect(() => () => tape.dispose(), [tape]);
  if (!on) return <PlainOutput />;
  return (
    <EffectComposer multisampling={0}>
      <primitive object={tape} />
    </EffectComposer>
  );
}
