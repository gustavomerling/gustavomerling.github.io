import { useEffect, useLayoutEffect, type RefObject } from 'react';
import type { DirectionalLight, SpotLight, Vector3Like } from 'three';
import { PLAYER_LAYER } from '../../game/constants';
import { shadowSize } from '../../game/graphics';
import { useGame } from '../../game/store';
import type { Area } from '../visibility/areas';
import { addShadowLight } from './shadows';

/**
 * Gives the shadow of a light to the `ShadowDirector`, with the map size of the graphics option (`high` is its best).
 * Returns whether lights cast shadows at all.
 */
export function useShadowLight(ref: RefObject<SpotLight | DirectionalLight | null>, area: Area, high: number, at: Vector3Like | null = null, power?: number) {
  const level = useGame((s) => s.graphics.shadows);

  useLayoutEffect(() => {
    const shadow = ref.current?.shadow;
    if (!shadow || level === 'off') return;
    shadow.autoUpdate = false;
    shadow.needsUpdate = true;
    // also the player body, that the camera does not see
    shadow.camera.layers.enable(PLAYER_LAYER);
    const size = shadowSize(level, high);
    if (shadow.mapSize.x === size) return;
    shadow.mapSize.set(size, size);
    // The map is created once with the old size: drop it so the renderer builds another.
    shadow.map?.dispose();
    shadow.map = null;
  }, [ref, level, high]);

  useEffect(() => {
    const light = ref.current;
    return light ? addShadowLight({ light, area, at, power, stale: true, waited: 0 }) : undefined;
  }, [ref, area, at, power, level]);

  return level !== 'off';
}
