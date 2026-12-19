import { BlendFunction } from 'postprocessing';
import { ChromaticAberration, EffectComposer, HueSaturation, Noise, Scanline, Vignette } from '@react-three/postprocessing';
import { Vector2 } from 'three';

const CA_OFFSET = new Vector2(0.0014, 0.0006);

/** Acabamento de fita VHS: grão, scanlines, aberração cromática, vinheta e cores frias. */
export function VhsEffects() {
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
