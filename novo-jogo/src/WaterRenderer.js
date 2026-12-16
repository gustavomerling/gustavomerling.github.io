import * as THREE from 'three'

// Desenho da água como superfície contínua (screen-space fluid rendering), tudo na GPU:
// 1. cena sem água numa textura (cor + profundidade);
// 2. profundidade das partículas, desenhadas como esferas (point sprites);
// 3. espessura e espuma das partículas (soma aditiva, meia resolução);
// 4. blur bilateral da profundidade: as esferas se fundem numa superfície lisa, sem borrar bordas;
// 5. composição: normal da superfície pela profundidade, reflexo (Fresnel), brilho do sol,
//    refração da cena atrás e absorção pela espessura (raso claro, fundo azul), espuma.
// Unidades em metros.

const SPRITE_RADIUS = 0.19 // m, raio da esfera de cada partícula (espaçamento 0,2: elas se sobrepõem)
// Relevo de cada esfera na profundidade (1 = esfera inteira). Achatado, as partículas não
// aparecem como "plástico-bolha" na superfície
const SPRITE_BULGE = 0.35
const BLUR_WORLD = 0.25 // m, raio do blur no mundo (vira pixels conforme a distância)
const BLUR_MAX_PX = 24 // raio máximo do blur em pixels (custo fixo)
// m: diferença de profundidade em que o blur para (preserva bordas). Cresce com a distância:
// olhando rasante, píxeis vizinhos da mesma superfície têm profundidades bem diferentes
const BLUR_DEPTH_FALLOFF = 0.12
const BLUR_FALLOFF_PER_M = 0.06
const BLUR_ITERATIONS = 3 // pares horizontal + vertical
const FOAM_SPEED = 4.5 // m/s em que a partícula vira espuma cheia

// Água: absorção por metro (vermelho some primeiro) e cor espalhada no volume
const ABSORB = new THREE.Vector3(1.6, 0.45, 0.18)
const SCATTER = new THREE.Color(0x0d5a88)
const SUN_DIR = new THREE.Vector3(5, 12, 8).normalize()

const spriteVertex = /* glsl */ `
  attribute float speed;
  uniform float radius;
  uniform float scale;
  varying vec3 vView;
  varying float vSpeed;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vView = mv.xyz;
    vSpeed = speed;
    gl_Position = projectionMatrix * mv;
    gl_PointSize = radius * scale / max(-mv.z, 0.05);
  }
`

const depthFragment = /* glsl */ `
  uniform float radius;
  uniform mat4 proj;
  varying vec3 vView;
  void main() {
    vec2 c = gl_PointCoord * 2.0 - 1.0;
    c.y = -c.y;
    float r2 = dot(c, c);
    if (r2 > 1.0) discard;
    vec3 p = vView + vec3(c * radius, sqrt(1.0 - r2) * radius * ${SPRITE_BULGE.toFixed(3)});
    vec4 clip = proj * vec4(p, 1.0);
    gl_FragDepth = clip.z / clip.w * 0.5 + 0.5;
    gl_FragColor = vec4(-p.z, 0.0, 0.0, 1.0);
  }
`

const thickFragment = /* glsl */ `
  #include <packing>
  uniform float radius;
  uniform float foamSpeed;
  uniform sampler2D tSceneDepth;
  uniform vec2 resolution;
  uniform float cameraNear;
  uniform float cameraFar;
  varying vec3 vView;
  varying float vSpeed;
  void main() {
    vec2 c = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(c, c);
    if (r2 > 1.0) discard;
    // Partícula atrás de algo da cena (arma, parede) não conta
    float sceneZ = -perspectiveDepthToViewZ(texture2D(tSceneDepth, gl_FragCoord.xy / resolution).r, cameraNear, cameraFar);
    if (-vView.z > sceneZ + radius) discard;
    float t = 2.0 * sqrt(1.0 - r2) * radius;
    float foam = smoothstep(0.35, 1.0, vSpeed / foamSpeed);
    gl_FragColor = vec4(t, t * foam, 0.0, 1.0);
  }
`

const fullscreenVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`

const blurFragment = /* glsl */ `
  uniform sampler2D tDepth;
  uniform vec2 texel;
  uniform vec2 dir;
  uniform float pxScale;
  uniform float blurWorld;
  uniform float falloff;
  uniform float falloffPerM;
  varying vec2 vUv;
  const int MAXR = ${BLUR_MAX_PX};
  void main() {
    float d0 = texture2D(tDepth, vUv).r;
    if (d0 <= 0.0) { gl_FragColor = vec4(0.0); return; }
    float r = clamp(blurWorld * pxScale / d0, 1.0, float(MAXR));
    float sigma = r * 0.5;
    float fall = falloff + falloffPerM * d0;
    float sum = 0.0;
    float wsum = 0.0;
    for (int i = -MAXR; i <= MAXR; i++) {
      float fi = float(i);
      if (abs(fi) > r) continue;
      float d = texture2D(tDepth, vUv + dir * texel * fi).r;
      if (d <= 0.0) continue;
      float dz = (d - d0) / fall;
      float w = exp(-fi * fi / (2.0 * sigma * sigma)) * exp(-dz * dz);
      sum += d * w;
      wsum += w;
    }
    gl_FragColor = vec4(sum / wsum, 0.0, 0.0, 1.0);
  }
`

const compositeFragment = /* glsl */ `
  #include <packing>
  uniform sampler2D tScene;
  uniform sampler2D tSceneDepth;
  uniform sampler2D tDepth;
  uniform sampler2D tThick;
  uniform vec2 texel;
  uniform mat4 projInv;
  uniform mat4 camWorld;
  uniform float cameraNear;
  uniform float cameraFar;
  uniform vec3 sunView;
  uniform vec3 absorb;
  uniform vec3 scatter;
  varying vec2 vUv;

  vec3 viewPos(vec2 uv, float d) {
    vec4 ray = projInv * vec4(uv * 2.0 - 1.0, 1.0, 1.0);
    ray.xyz /= ray.w;
    return ray.xyz * (d / -ray.z);
  }
  float sceneZ(vec2 uv) {
    return -perspectiveDepthToViewZ(texture2D(tSceneDepth, uv).r, cameraNear, cameraFar);
  }
  // Céu branco e chão cinza-claro, como a cena
  vec3 environment(vec3 dirWorld) {
    vec3 sky = vec3(1.0);
    vec3 ground = vec3(0.55, 0.59, 0.64);
    return mix(ground, sky, smoothstep(-0.15, 0.1, dirWorld.y));
  }

  void main() {
    vec4 sceneColor = texture2D(tScene, vUv);
    float d = texture2D(tDepth, vUv).r;
    float sz = sceneZ(vUv);
    if (d <= 0.0 || d > sz) {
      gl_FragColor = sceneColor;
      #include <colorspace_fragment>
      return;
    }

    // Normal pela profundidade: em cada eixo usa o lado com menor salto (bordas limpas)
    vec3 p = viewPos(vUv, d);
    float dr = texture2D(tDepth, vUv + vec2(texel.x, 0.0)).r;
    float dl = texture2D(tDepth, vUv - vec2(texel.x, 0.0)).r;
    float du = texture2D(tDepth, vUv + vec2(0.0, texel.y)).r;
    float dd = texture2D(tDepth, vUv - vec2(0.0, texel.y)).r;
    vec3 ddx = viewPos(vUv + vec2(texel.x, 0.0), dr > 0.0 ? dr : d) - p;
    vec3 ddx2 = p - viewPos(vUv - vec2(texel.x, 0.0), dl > 0.0 ? dl : d);
    if (dr <= 0.0 || (dl > 0.0 && abs(ddx2.z) < abs(ddx.z))) ddx = ddx2;
    vec3 ddy = viewPos(vUv + vec2(0.0, texel.y), du > 0.0 ? du : d) - p;
    vec3 ddy2 = p - viewPos(vUv - vec2(0.0, texel.y), dd > 0.0 ? dd : d);
    if (du <= 0.0 || (dd > 0.0 && abs(ddy2.z) < abs(ddy.z))) ddy = ddy2;
    vec3 n = normalize(cross(ddx, ddy));
    vec3 v = normalize(-p);
    if (dot(n, v) < 0.0) n = -n;

    vec4 tk = texture2D(tThick, vUv);
    float thick = tk.r;
    float foam = clamp(tk.g * 3.0, 0.0, 1.0);

    // Refração: a cena atrás, deslocada pela normal (mais deslocada quanto mais espessa)
    vec2 ruv = vUv + n.xy * 0.035 * clamp(thick * 1.5, 0.15, 1.0);
    if (sceneZ(ruv) < d) ruv = vUv; // não puxa a arma ou paredes da frente
    vec3 behind = texture2D(tScene, ruv).rgb;
    vec3 transmit = exp(-absorb * thick);
    vec3 refr = behind * transmit + scatter * (1.0 - transmit);

    // Reflexo do ambiente com Fresnel (água: F0 = 0,02) e brilho do sol
    vec3 r = reflect(-v, n);
    vec3 rWorld = normalize((camWorld * vec4(r, 0.0)).xyz);
    float fresnel = 0.02 + 0.98 * pow(1.0 - max(dot(n, v), 0.0), 5.0);
    vec3 refl = environment(rWorld);
    vec3 h = normalize(sunView + v);
    float spec = pow(max(dot(n, h), 0.0), 220.0) * 3.0 + pow(max(dot(n, h), 0.0), 30.0) * 0.12;

    vec3 col = mix(refr, refl, fresnel) + vec3(spec);
    // Espuma: branca e difusa nas partes rápidas
    float lambert = 0.6 + 0.4 * max(dot(n, sunView), 0.0);
    col = mix(col, vec3(0.95, 0.98, 1.0) * lambert, foam);
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`

export function createWaterRenderer(renderer) {
  const size = new THREE.Vector2()
  renderer.getDrawingBufferSize(size)

  const sceneRT = new THREE.WebGLRenderTarget(size.x, size.y, {
    type: THREE.HalfFloatType,
    samples: 4,
    depthTexture: new THREE.DepthTexture(size.x, size.y),
  })
  sceneRT.depthTexture.type = THREE.UnsignedIntType
  const floatRT = (w, h) => new THREE.WebGLRenderTarget(w, h, {
    type: THREE.FloatType,
    minFilter: THREE.NearestFilter,
    magFilter: THREE.NearestFilter,
    depthBuffer: false,
  })
  const depthRT = new THREE.WebGLRenderTarget(size.x, size.y, {
    type: THREE.FloatType,
    minFilter: THREE.NearestFilter,
    magFilter: THREE.NearestFilter,
  })
  const blurA = floatRT(size.x, size.y)
  const blurB = floatRT(size.x, size.y)
  const thickRT = new THREE.WebGLRenderTarget(Math.ceil(size.x / 2), Math.ceil(size.y / 2), {
    type: THREE.HalfFloatType,
    depthBuffer: false,
  })

  const depthMat = new THREE.ShaderMaterial({
    vertexShader: spriteVertex,
    fragmentShader: depthFragment,
    uniforms: { radius: { value: SPRITE_RADIUS }, scale: { value: 1 }, proj: { value: new THREE.Matrix4() } },
  })
  const thickMat = new THREE.ShaderMaterial({
    vertexShader: spriteVertex,
    fragmentShader: thickFragment,
    uniforms: {
      radius: { value: SPRITE_RADIUS },
      scale: { value: 1 },
      foamSpeed: { value: FOAM_SPEED },
      tSceneDepth: { value: sceneRT.depthTexture },
      resolution: { value: new THREE.Vector2() },
      cameraNear: { value: 0.1 },
      cameraFar: { value: 100 },
    },
    blending: THREE.CustomBlending,
    blendEquation: THREE.AddEquation,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneFactor,
    depthTest: false,
    depthWrite: false,
    transparent: true,
  })
  const blurMat = new THREE.ShaderMaterial({
    vertexShader: fullscreenVertex,
    fragmentShader: blurFragment,
    uniforms: {
      tDepth: { value: null },
      texel: { value: new THREE.Vector2() },
      dir: { value: new THREE.Vector2() },
      pxScale: { value: 1 },
      blurWorld: { value: BLUR_WORLD },
      falloff: { value: BLUR_DEPTH_FALLOFF },
      falloffPerM: { value: BLUR_FALLOFF_PER_M },
    },
    depthTest: false,
    depthWrite: false,
  })
  const compositeMat = new THREE.ShaderMaterial({
    vertexShader: fullscreenVertex,
    fragmentShader: compositeFragment,
    uniforms: {
      tScene: { value: sceneRT.texture },
      tSceneDepth: { value: sceneRT.depthTexture },
      tDepth: { value: null },
      tThick: { value: thickRT.texture },
      texel: { value: new THREE.Vector2() },
      projInv: { value: new THREE.Matrix4() },
      camWorld: { value: new THREE.Matrix4() },
      cameraNear: { value: 0.1 },
      cameraFar: { value: 100 },
      sunView: { value: new THREE.Vector3() },
      absorb: { value: ABSORB },
      scatter: { value: SCATTER },
    },
    depthTest: false,
    depthWrite: false,
  })

  // Quadro inteiro para os passes de tela
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), blurMat)
  quad.frustumCulled = false
  const quadScene = new THREE.Scene()
  quadScene.add(quad)
  const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)

  const waterScene = new THREE.Scene()
  const clearColor = new THREE.Color()

  const resize = () => {
    renderer.getDrawingBufferSize(size)
    sceneRT.setSize(size.x, size.y)
    depthRT.setSize(size.x, size.y)
    blurA.setSize(size.x, size.y)
    blurB.setSize(size.x, size.y)
    thickRT.setSize(Math.ceil(size.x / 2), Math.ceil(size.y / 2))
  }

  return {
    // points: THREE.Points com atributos position e speed (o material é trocado a cada passe)
    render(scene, camera, points) {
      renderer.getDrawingBufferSize(size)
      if (size.x !== sceneRT.width || size.y !== sceneRT.height) resize()
      camera.updateMatrixWorld()
      const proj11 = camera.projectionMatrix.elements[5]
      renderer.getClearColor(clearColor)
      const clearAlpha = renderer.getClearAlpha()

      // 1. Cena sem água
      renderer.setRenderTarget(sceneRT)
      renderer.render(scene, camera)

      waterScene.add(points)
      renderer.setClearColor(0x000000, 0)

      // 2. Profundidade das esferas
      points.material = depthMat
      depthMat.uniforms.scale.value = proj11 * size.y
      depthMat.uniforms.proj.value.copy(camera.projectionMatrix)
      renderer.setRenderTarget(depthRT)
      renderer.clear()
      renderer.render(waterScene, camera)

      // 3. Espessura e espuma (meia resolução)
      points.material = thickMat
      thickMat.uniforms.scale.value = proj11 * thickRT.height
      thickMat.uniforms.resolution.value.set(thickRT.width, thickRT.height)
      thickMat.uniforms.cameraNear.value = camera.near
      thickMat.uniforms.cameraFar.value = camera.far
      renderer.setRenderTarget(thickRT)
      renderer.clear()
      renderer.render(waterScene, camera)
      waterScene.remove(points)

      // 4. Blur bilateral, separável
      quad.material = blurMat
      blurMat.uniforms.texel.value.set(1 / size.x, 1 / size.y)
      blurMat.uniforms.pxScale.value = proj11 * size.y * 0.5
      let src = depthRT
      for (let k = 0; k < BLUR_ITERATIONS; k++) {
        for (const [dx, dy, dst] of [[1, 0, blurA], [0, 1, blurB]]) {
          blurMat.uniforms.tDepth.value = src.texture
          blurMat.uniforms.dir.value.set(dx, dy)
          renderer.setRenderTarget(dst)
          renderer.render(quadScene, quadCam)
          src = dst
        }
      }

      // 5. Composição na tela
      renderer.setClearColor(clearColor, clearAlpha)
      quad.material = compositeMat
      const u = compositeMat.uniforms
      u.tDepth.value = src.texture
      u.texel.value.set(1 / size.x, 1 / size.y)
      u.projInv.value.copy(camera.projectionMatrixInverse)
      u.camWorld.value.copy(camera.matrixWorld)
      u.cameraNear.value = camera.near
      u.cameraFar.value = camera.far
      u.sunView.value.copy(SUN_DIR).transformDirection(camera.matrixWorldInverse)
      renderer.setRenderTarget(null)
      renderer.render(quadScene, quadCam)
    },

    dispose() {
      for (const t of [sceneRT, depthRT, blurA, blurB, thickRT]) t.dispose()
      for (const m of [depthMat, thickMat, blurMat, compositeMat]) m.dispose()
      quad.geometry.dispose()
    },
  }
}
