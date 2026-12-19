import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import type { DirectionalLight, Group, HemisphereLight } from 'three';
import { PLAYER_LAYER } from '../../game/constants';
import { useGame } from '../../game/store';
import { SUN_DISTANCE, SUN_TARGET, skyAt, skyNow } from './skyState';
import { Moon } from './Moon';

const SKY_SCALE = 900;
const SHADOW_HALF = 17;
// Sombra ortográfica com profundidade de ~90 m: bias negativo vira centímetros de luz vazando nas quinas
// (parede/teto, parede/piso). O mapa já grava as faces de trás das caixas, então não precisa de bias.

/** Céu que acompanha o relógio do jogo: céu físico, sol com sombra, luz ambiente, estrelas e lua de noite. */
export function DayNight() {
  const sun = useRef<DirectionalLight>(null);
  const hemi = useRef<HemisphereLight>(null);
  const stars = useRef<Group>(null);
  const sky = useMemo(() => {
    const s = new Sky();
    s.scale.setScalar(SKY_SCALE);
    const u = s.material.uniforms;
    u.turbidity.value = 6;
    u.rayleigh.value = 1.6;
    u.mieCoefficient.value = 0.004;
    u.mieDirectionalG.value = 0.82;
    return s;
  }, []);
  const lastMinutes = useRef(-1);

  useLayoutEffect(() => {
    const l = sun.current;
    if (!l) return;
    l.target.position.copy(SUN_TARGET);
    l.target.updateMatrixWorld();
    const c = l.shadow.camera;
    c.left = c.bottom = -SHADOW_HALF;
    c.right = c.top = SHADOW_HALF;
    c.near = 1;
    c.far = SUN_DISTANCE * 2;
    c.updateProjectionMatrix();
    c.layers.enable(PLAYER_LAYER);
  }, []);

  useFrame(() => {
    const minutes = useGame.getState().minutes;
    if (minutes === lastMinutes.current) return;
    lastMinutes.current = minutes;
    const s = skyAt(minutes, skyNow);
    sky.material.uniforms.sunPosition.value.copy(s.sun);
    const l = sun.current;
    if (l) {
      l.position.copy(SUN_TARGET).addScaledVector(s.sun, SUN_DISTANCE);
      l.color.copy(s.sunColor);
      l.intensity = s.sunIntensity;
      l.visible = s.sunIntensity > 0.001;
    }
    const h = hemi.current;
    if (h) {
      h.color.copy(s.hemiSky);
      h.groundColor.copy(s.hemiGround);
      h.intensity = s.hemiIntensity;
    }
    if (stars.current) stars.current.visible = s.day < 0.35;
  });

  return (
    <>
      <primitive object={sky} />
      <group ref={stars}>
        <Stars radius={300} depth={60} count={2500} factor={6} saturation={0} fade />
      </group>
      <Moon />
      <hemisphereLight ref={hemi} />
      <directionalLight
        ref={sun}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={0}
        shadow-normalBias={0.008}
      />
    </>
  );
}
