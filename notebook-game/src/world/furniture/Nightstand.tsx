import { Model } from '../models/Model';
import type { FootProps } from './types';

// Bedside table with a lit lamp.
export function Nightstand({ w, d }: FootProps) {
  return (
    <>
      <Model name="nightstand" scale={[w / 0.4, 1, d / 0.4]} />
      <pointLight position={[0.07, 0.95, -0.02]} color="#ffbe7d" intensity={0.7} distance={2.4} decay={2} />
    </>
  );
}
