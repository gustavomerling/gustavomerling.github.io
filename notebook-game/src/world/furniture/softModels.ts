import { useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import type { BufferGeometry, Mesh } from 'three';
import { boxUv } from '../materials/boxUv';
import { tileMeters, type TextureKind } from '../materials/textures';
import armchair from '../models/armchair.glb?url';
import bed from '../models/bed.glb?url';
import curtain from '../models/curtain.glb?url';
import plant from '../models/plant.glb?url';

// Models made in Blender by scripts/blender/soft_models.py. No Draco: nothing is fetched from outside.
const URLS = { armchair, bed, curtain, plant };
export type SoftModel = keyof typeof URLS;

Object.values(URLS).forEach((url) => useGLTF.preload(url, false));

/** Geometry of one mesh of a model, with real-scale UVs for `texture`. */
export function useSoftGeometry(model: SoftModel, mesh: string, texture?: TextureKind): BufferGeometry {
  const { nodes } = useGLTF(URLS[model], false);
  return useMemo(() => {
    const node = nodes[mesh] as Mesh | undefined;
    if (!node) throw new Error(`Mesh ${mesh} missing in ${model}.glb`);
    return texture ? boxUv(node.geometry.clone(), tileMeters(texture)) : node.geometry;
  }, [nodes, mesh, model, texture]);
}
