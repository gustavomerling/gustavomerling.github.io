import { ShaderChunk } from 'three';

// By default every pixel does the full lighting math of every light in the building, even the ones off or in the shade.
// Here a light that does not reach the pixel is skipped. Must run before the first material is built.
const CALL = 'RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );';
const SKIP = `if ( directLight.color != vec3( 0.0 ) ) { ${CALL} }`;

if (!ShaderChunk.lights_fragment_begin.includes(SKIP)) {
  ShaderChunk.lights_fragment_begin = ShaderChunk.lights_fragment_begin.replaceAll(CALL, SKIP);
  ShaderChunk.lights_pars_begin = ShaderChunk.lights_pars_begin.replace(
    /(light\.direction = directionalLight\.direction;\s*light\.visible = )true;/,
    '$1( light.color != vec3( 0.0 ) );',
  );
}
