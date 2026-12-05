import * as THREE from 'three'
import { CLOUD_GLSL, CLOUD_HEIGHT, CLOUD_SCALE, CLOUD_STATE, MOON_DIR, SKY_STATE, SUN_DIR, type Sky } from './Sky'

/**
 * Clima nas superfícies, num patch só (onBeforeCompile ENCADEADO depois das
 * sombras de voxel e das cáusticas):
 *
 * - Sombra das nuvens: o mesmo campo de ruído do céu, projetado no chão ao
 *   longo da direção do sol, atenua a luz direcional (sol/lua). Anda com o
 *   vento junto com as nuvens do domo.
 * - Molhado: faces expostas ao céu escurecem e ganham brilho (reflexo do sol e
 *   do céu); em topos planos aparecem poças pixeladas que encolhem secando.
 * - Neve: topos expostos ficam brancos aos poucos (em manchas), derretem depois.
 *
 * "Exposto ao céu" vem da ocupação de voxel (a mesma textura 3D das sombras):
 * sobe a coluna a partir do pixel; bloco em cima = interior, nada de chuva.
 * Tudo por uniforms (nunca recompila); com tudo zerado o custo é um ramo.
 */

const GLSL = /* glsl */ `
uniform vec2 uSwCloudOffset;
uniform float uSwCloudCover;
uniform float uSwCloudShadow;
uniform vec3 uSwLightDir;
uniform float uSwWetness;
uniform float uSwSnow;
uniform vec3 uSwSky;
uniform vec3 uSwSun;
varying vec3 vSwWorld;
${CLOUD_GLSL}

// Sombra da nuvem no ponto (1 = sol livre)
float swCloudShade(vec3 p) {
  if (uSwCloudShadow < 0.001) return 1.0;
  float sy = max(uSwLightDir.y, 0.2);
  vec2 c = (p.xz + uSwLightDir.xz / sy * (${CLOUD_HEIGHT.toFixed(1)} - p.y)) * ${(CLOUD_SCALE / CLOUD_HEIGHT).toFixed(5)} - uSwCloudOffset;
  return 1.0 - uSwCloudShadow * clDensity(c, uSwCloudCover);
}

float swHash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float swNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = p - i;
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(swHash(i), swHash(i + vec2(1.0, 0.0)), u.x), mix(swHash(i + vec2(0.0, 1.0)), swHash(i + vec2(1.0, 1.0)), u.x), u.y);
}
`

/** Céu aberto acima do ponto? Sobe a coluna na ocupação de voxel (se o material tiver). */
const SKY_OPEN_VOXEL = /* glsl */ `
float swSkyOpen(vec3 p) {
  ivec3 c = ivec3(floor(p));
  for (int k = 1; k <= 10; k++) {
    vec4 h = voxelCell(c + ivec3(0, k, 0));
    if (max(max(h.r, h.g), max(h.b, h.a)) > 0.5) return 0.0;
  }
  return 1.0;
}
`
const SKY_OPEN_NONE = /* glsl */ `
float swSkyOpen(vec3 p) { return 1.0; }
`

const DIR_TARGET = 'getDirectionalLightInfo( directionalLight, directLight );'

export class SurfaceWeather {
  readonly uniforms: Record<string, THREE.IUniform>

  constructor() {
    this.uniforms = {
      uSwCloudOffset: { value: new THREE.Vector2() },
      uSwCloudCover: { value: 0.2 },
      uSwCloudShadow: { value: 0 },
      uSwLightDir: { value: new THREE.Vector3(0, 1, 0) },
      uSwWetness: { value: 0 },
      uSwSnow: { value: 0 },
      uSwSky: { value: new THREE.Color() },
      uSwSun: { value: new THREE.Color() },
    }
  }

  /** Encadeia o patch DEPOIS dos patches já aplicados ao material (sombras de voxel, cáusticas). */
  patch(material: THREE.Material) {
    const prev = material.onBeforeCompile
    const prevKey = material.customProgramCacheKey
    material.onBeforeCompile = (shader, renderer) => {
      prev?.call(material, shader, renderer)
      Object.assign(shader.uniforms, this.uniforms)
      shader.vertexShader = shader.vertexShader.replace('void main() {', 'varying vec3 vSwWorld;\nvoid main() {').replace(
        '#include <project_vertex>',
        `#include <project_vertex>
        {
          vec4 swW = vec4(transformed, 1.0);
          #ifdef USE_BATCHING
            swW = batchingMatrix * swW;
          #endif
          #ifdef USE_INSTANCING
            swW = instanceMatrix * swW;
          #endif
          vSwWorld = (modelMatrix * swW).xyz;
        }`,
      )
      let fs = shader.fragmentShader
      const hasVoxels = fs.includes('vec4 voxelCell(')
      // O loop de luzes pode já ter sido "aberto" pela sombra de voxel; senão abre aqui
      if (fs.includes('#include <lights_fragment_begin>')) fs = fs.replace('#include <lights_fragment_begin>', THREE.ShaderChunk.lights_fragment_begin)
      fs = fs
        .replace('void main() {', `${GLSL}\n${hasVoxels ? SKY_OPEN_VOXEL : SKY_OPEN_NONE}\nvoid main() {\n  float swShade = swCloudShade(vSwWorld);`)
        // Sombra da nuvem: só na luz direcional (sol/lua); tochas não
        .replace(DIR_TARGET, `${DIR_TARGET}\n        directLight.color *= swShade;`)
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
        // Molhado / neve (variáveis no escopo do main: o brilho é somado no fim)
        float swWet = 0.0;
        float swPud = 0.0;
        float swUp = 0.0;
        if (uSwWetness + uSwSnow > 0.001) {
          // Normal da face pelo relevo da posição (sem normalize de vetor nulo: NaN vira mancha no bloom)
          vec3 swN = cross(dFdx(vSwWorld), dFdy(vSwWorld));
          float swL = length(swN);
          swN = swL > 1e-10 ? swN / swL : vec3(0.0, 1.0, 0.0);
          swUp = max(swN.y, 0.0);
          float swOpen = swSkyOpen(vSwWorld + swN * 0.05);
          if (swOpen > 0.0) {
            // Neve: topos em manchas pixeladas que fecham conforme acumula
            float sn = uSwSnow * smoothstep(0.55, 0.85, swUp);
            float snN = swNoise(floor(vSwWorld.xz * 8.0) * 0.21);
            float snowAmt = smoothstep(snN * 0.6, snN * 0.6 + 0.25, sn);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.80, 0.83, 0.88), snowAmt);
            // Molhado: topo pega tudo, parede um pouco (chuva de lado)
            swWet = uSwWetness * (0.3 + 0.7 * swUp) * (1.0 - snowAmt);
            // Poças: só em topo plano, células de 1/16 m, encolhem secando
            // ("flat" é palavra reservada no GLSL 3)
            float swFlat = smoothstep(0.96, 0.995, swUp);
            float pn = swNoise(floor(vSwWorld.xz * 16.0) / 16.0 * 0.85 + 3.7);
            float thr = 1.0 - 0.42 * uSwWetness;
            swPud = swFlat * smoothstep(thr, thr + 0.05, pn) * (1.0 - snowAmt);
            diffuseColor.rgb *= (1.0 - 0.4 * swWet) * (1.0 - 0.45 * swPud);
          }
        }`,
        )
        .replace(
          '#include <opaque_fragment>',
          `if (swWet + swPud > 0.001) {
          // Brilho molhado: reflexo do sol (especular apertado) e do céu (fresnel rasante)
          vec3 swV = cameraPosition - vSwWorld;
          float swVl = length(swV);
          vec3 swView = swVl > 1e-5 ? swV / swVl : vec3(0.0, 1.0, 0.0);
          vec3 swR = vec3(-swView.x, swView.y, -swView.z);
          float swSpec = pow(max(dot(swR, uSwLightDir), 0.0), 48.0);
          float swFres = pow(1.0 - clamp(swView.y, 0.0, 1.0), 4.0);
          float swK = (swWet * 0.3 + swPud) * swUp;
          outgoingLight += (uSwSun * swSpec * swShade * 1.5 + uSwSky * (0.08 + 0.5 * swFres)) * swK;
        }
        #include <opaque_fragment>`,
        )
      shader.fragmentShader = fs
    }
    material.customProgramCacheKey = () => `${prevKey.call(material)}|surface-weather`
    material.needsUpdate = true
  }

  /**
   * Atualiza a partir do clima e do céu deste quadro.
   * `weather`: wetness/snowCover (0..1); `sky`: luz do sol/lua e cor do horizonte.
   */
  update(weather: { wetness: number; snowCover: number }, sky: Sky) {
    const u = this.uniforms
    ;(u.uSwCloudOffset.value as THREE.Vector2).set(CLOUD_STATE.x, CLOUD_STATE.z)
    u.uSwCloudCover.value = CLOUD_STATE.cover
    // Luz direcional ativa: sol de dia, lua de noite (sombra da nuvem mais fraca no luar)
    const day = SKY_STATE.day
    ;(u.uSwLightDir.value as THREE.Vector3).copy(day > 0.5 || SUN_DIR.y > 0 ? SUN_DIR : MOON_DIR)
    // Sombra mais marcada com o céu em parte coberto; fechado já não tem sol direto
    const cover = CLOUD_STATE.cover
    u.uSwCloudShadow.value = (0.25 + 0.5 * day) * (1 - 0.5 * SKY_STATE.cloud) * Math.min(1, cover * 2.5)
    u.uSwWetness.value = weather.wetness
    u.uSwSnow.value = weather.snowCover
    ;(u.uSwSky.value as THREE.Color).copy(sky.horizonColor)
    const light = day > 0.5 ? sky.sun : sky.moon
    ;(u.uSwSun.value as THREE.Color).copy(light.color).multiplyScalar(light.intensity)
  }
}
