import { BlendFunction } from 'postprocessing';
import { ChromaticAberration, EffectComposer, HueSaturation, Noise, Scanline, Vignette } from '@react-three/postprocessing';
import { Vector2 } from 'three';
import { useGame } from '../game/store';
import { PlainOutput } from './PlainOutput';

const CA_OFFSET = new Vector2(0.0014, 0.0006);

// VHS tape finishing: grain, scanlines, chromatic aberration, vignette and cold colors.
// Turned off in the graphics options, the scene goes straight to the screen with the same colors.
export function VhsEffects() {
  const on = useGame((s) => s.graphics.vhs);
  if (!on) return <PlainOutput />;
  return (
    <EffectComposer multisampling={0}>
      <HueSaturation saturation={-0.28} hue={-0.03} />
      <ChromaticAberration offset={CA_OFFSET} radialModulation={false} modulationOffset={0} />
      <Scanline density={1.6} opacity={0.08} blendFunction={BlendFunction.OVERLAY} />
      <Noise opacity={0.16} premultiply blendFunction={BlendFunction.SCREEN} />
      <Vignette offset={0.25} darkness={0.75} />
    </EffectComposer>
  );
}
