// Água (placa transparente + plano com reflexo de câmera espelho) e peixes nadando.
import * as THREE from 'three';
import { COLORS, FISH } from '../config';
import type { Ctx } from '../ctx';
import { WATER_H } from '../world';
import { WATER_LAYER } from './layers';

const REFLECT_SIZE = 512;
const FISH_Y = 0.5;

export function createWater(ctx: Ctx, fishGone: Map<number, number>) {
  const { cols, n, N, half, scene } = ctx;
  const waterMat = new THREE.MeshLambertMaterial({ color: COLORS.water, transparent: true, opacity: 0.4, depthWrite: false });
  const waterGeo = new THREE.BoxGeometry(n - 0.4, WATER_H, n - 0.4);
  waterGeo.translate(0, WATER_H / 2, 0);
  const waterBox = new THREE.Mesh(waterGeo, waterMat);
  waterBox.layers.set(WATER_LAYER);
  waterBox.receiveShadow = true;
  scene.add(waterBox);

  // Máscara (uma texel por célula): o plano de reflexo só aparece sobre a água.
  const maskData = new Uint8Array(N * 4);
  for (let i = 0; i < N; i++) maskData.fill(cols[i].ground === 'water' ? 255 : 0, i * 4, i * 4 + 4);
  const mask = new THREE.DataTexture(maskData, n, n);
  mask.magFilter = THREE.NearestFilter;
  mask.minFilter = THREE.NearestFilter;
  mask.needsUpdate = true;

  const reflectRT = new THREE.WebGLRenderTarget(REFLECT_SIZE, REFLECT_SIZE);
  const mirror = new THREE.OrthographicCamera();
  const texMatrix = new THREE.Matrix4();
  const bias = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
  const clipAbove = new THREE.Plane(new THREE.Vector3(0, 1, 0), -WATER_H);
  const planeGeo = new THREE.PlaneGeometry(n, n);
  planeGeo.rotateX(-Math.PI / 2);
  planeGeo.translate(0, WATER_H, 0);
  const material = new THREE.ShaderMaterial({
    uniforms: {
      tReflect: { value: reflectRT.texture },
      texMatrix: { value: texMatrix },
      mask: { value: mask },
      tint: { value: new THREE.Color(COLORS.water) },
      time: { value: 0 },
      uLight: { value: 1 },
      uHalf: { value: half },
      uN: { value: n },
    },
    vertexShader: `
      uniform mat4 texMatrix;
      uniform float uHalf;
      uniform float uN;
      varying vec4 vRefl;
      varying vec2 vCell;
      varying vec3 vWorld;
      void main() {
        vWorld = position;
        vRefl = texMatrix * vec4(position, 1.0);
        vCell = (position.xz + uHalf) / uN;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D tReflect;
      uniform sampler2D mask;
      uniform vec3 tint;
      uniform float time;
      uniform float uLight;
      varying vec4 vRefl;
      varying vec2 vCell;
      varying vec3 vWorld;
      void main() {
        if (texture2D(mask, vCell).r < 0.5) discard;
        vec2 uv = vRefl.xy / vRefl.w;
        uv += 0.004 * vec2(sin(vWorld.z * 4.0 + time * 1.5), cos(vWorld.x * 3.5 - time * 1.2));
        vec3 refl = texture2D(tReflect, uv).rgb;
        gl_FragColor = vec4(mix(tint * uLight, refl, 0.5), 0.45);
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    depthWrite: false,
  });
  const waterPlane = new THREE.Mesh(planeGeo, material);
  waterPlane.layers.set(WATER_LAYER);
  scene.add(waterPlane);

  // Peixes: vai e volta dentro da célula, cabeça ondulando. Velocidade e fase derivadas do índice.
  const fish: { cell: number; x: number; z: number; yaw: number; phase: number; speed: number }[] = [];
  for (let i = 0; i < N; i++) {
    if (cols[i].fish === undefined) continue;
    fish.push({ cell: i, x: ctx.cellX(i), z: ctx.cellZ(i), yaw: cols[i].fish!, phase: ((i * 0.618) % 1) * Math.PI * 2, speed: 0.7 + ((i * 0.377) % 1) * 0.6 });
  }
  const bodyGeo = new THREE.SphereGeometry(1, 8, 6);
  const tailGeo = new THREE.ConeGeometry(1, 1, 4);
  tailGeo.rotateZ(Math.PI / 2);
  tailGeo.translate(-0.5, 0, 0);
  const fishMat = new THREE.MeshLambertMaterial({ color: FISH });
  const body = new THREE.InstancedMesh(bodyGeo, fishMat, Math.max(1, fish.length));
  const tail = new THREE.InstancedMesh(tailGeo, fishMat, Math.max(1, fish.length));
  body.count = tail.count = fish.length;
  for (const mesh of [body, tail]) {
    mesh.layers.set(WATER_LAYER);
    mesh.frustumCulled = false;
    scene.add(mesh);
  }
  const m = new THREE.Matrix4();
  const pos = new THREE.Vector3();
  const quat = new THREE.Quaternion();
  const scale = new THREE.Vector3();
  const yAxis = new THREE.Vector3(0, 1, 0);

  return {
    update(t: number, light: number) {
      material.uniforms.time.value = t;
      material.uniforms.uLight.value = light;
      fish.forEach((f, k) => {
        if (fishGone.has(f.cell)) {
          m.makeScale(0, 0, 0);
          body.setMatrixAt(k, m);
          tail.setMatrixAt(k, m);
          return;
        }
        const a = t * f.speed + f.phase;
        const off = Math.sin(a) * 0.25;
        const heading = f.yaw + (Math.cos(a) >= 0 ? 0 : Math.PI) + 0.25 * Math.sin(a * 2);
        const x = f.x + Math.cos(f.yaw) * off;
        const z = f.z + Math.sin(f.yaw) * off;
        const y = FISH_Y + 0.03 * Math.sin(a * 2);
        quat.setFromAxisAngle(yAxis, -heading);
        m.compose(pos.set(x, y, z), quat, scale.set(0.16, 0.05, 0.06));
        body.setMatrixAt(k, m);
        m.compose(pos.set(x - Math.cos(heading) * 0.16, y, z - Math.sin(heading) * 0.16), quat, scale.set(0.1, 0.07, 0.07));
        tail.setMatrixAt(k, m);
      });
      body.instanceMatrix.needsUpdate = true;
      tail.instanceMatrix.needsUpdate = true;
    },
    /** Renderiza o reflexo (câmera espelhada em y = WATER_H) para a textura do plano de água. */
    renderReflection(renderer: THREE.WebGLRenderer, camera: THREE.OrthographicCamera, target: THREE.Vector3) {
      const surfaceY = 2 * WATER_H;
      mirror.left = camera.left / camera.zoom;
      mirror.right = camera.right / camera.zoom;
      mirror.top = camera.top / camera.zoom;
      mirror.bottom = camera.bottom / camera.zoom;
      mirror.near = camera.near;
      mirror.far = camera.far;
      mirror.updateProjectionMatrix();
      mirror.position.set(camera.position.x, surfaceY - camera.position.y, camera.position.z);
      mirror.up.set(0, 1, 0);
      mirror.lookAt(target.x, surfaceY - target.y, target.z);
      mirror.updateMatrixWorld();
      texMatrix.multiplyMatrices(bias, mirror.projectionMatrix).multiply(mirror.matrixWorldInverse);
      renderer.clippingPlanes = [clipAbove];
      renderer.setRenderTarget(reflectRT);
      renderer.render(scene, mirror);
      renderer.setRenderTarget(null);
      renderer.clippingPlanes = [];
    },
    dispose() {
      mask.dispose();
      reflectRT.dispose();
    },
  };
}
