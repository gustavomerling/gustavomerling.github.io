import { useLayoutEffect, useRef, type RefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import type { DirectionalLight, SpotLight } from 'three';
import { shadowSize } from '../../game/graphics';
import { useGame } from '../../game/store';

// Shadows are what weighs the most: on Low each light redraws its own once every few frames, in turns.
const LOW_EVERY = 6;
let lights = 0;

const always = () => true;

/**
 * Shadow of a light by the graphics option: map size and how often it is redrawn. `near` tells whether
 * the player is close enough to matter. Returns whether the light casts shadows at all.
 */
export function useShadowQuality(light: RefObject<SpotLight | DirectionalLight | null>, high: number, near = always) {
  const level = useGame((s) => s.graphics.shadows);
  const turn = useRef(-1);

  useLayoutEffect(() => {
    const shadow = light.current?.shadow;
    if (!shadow || level === 'off') return;
    // Without a distance rule, High leaves the redraw to the renderer.
    shadow.autoUpdate = level === 'high' && near === always;
    shadow.needsUpdate = true;
    const size = shadowSize(level, high);
    if (shadow.mapSize.x === size) return;
    shadow.mapSize.set(size, size);
    // The map is created once with the old size: drop it so the renderer builds another.
    shadow.map?.dispose();
    shadow.map = null;
  }, [light, level, high, near]);

  useFrame(() => {
    const shadow = light.current?.shadow;
    if (!shadow || level === 'off' || shadow.autoUpdate) return;
    if (turn.current < 0) turn.current = lights++;
    turn.current++;
    if (near() && (level === 'high' || turn.current % LOW_EVERY === 0)) shadow.needsUpdate = true;
  });

  return level !== 'off';
}
