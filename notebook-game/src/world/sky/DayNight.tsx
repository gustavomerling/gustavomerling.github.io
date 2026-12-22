import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { Vector3, type DirectionalLight, type Group, type HemisphereLight } from 'three';
import { useGame } from '../../game/store';
import { sunMoved } from '../light/shadows';
import { useShadowLight } from '../light/useShadowLight';
import { Zone } from '../visibility/Zone';
import { SUN_DISTANCE, SUN_TARGET, skyAt, skyNow } from './skyState';
import { Moon } from './Moon';

const SKY_SCALE = 900;
const SHADOW_HALF = 17;
// How far the sun turns (rad) before its shadow is redrawn: about 1 game minute, and 10 while seated (nobody is looking).
const SHADOW_TURN = 0.004;
const SHADOW_TURN_SEATED = 0.04;
// Orthographic shadow with ~90 m depth: negative bias becomes centimeters of light leaking on the corners
// (wall/ceiling, wall/floor). The map already records the back faces of the boxes, so no bias is needed.

// Sky that follows the game clock: physical sky, sun with shadow, ambient light, stars and moon at night.
export function DayNight() {
  const sun = useRef<DirectionalLight>(null);
  const hemi = useRef<HemisphereLight>(null);
  const stars = useRef<Group>(null);
  const sky = useMemo(() => {
    const s = new Sky();
    s.scale.setScalar(SKY_SCALE);
    // last of all: only the pixels where nothing else is
    s.renderOrder = 10;
    const u = s.material.uniforms;
    u.turbidity.value = 6;
    u.rayleigh.value = 1.6;
    u.mieCoefficient.value = 0.004;
    u.mieDirectionalG.value = 0.82;
    return s;
  }, []);
  const shadows = useShadowLight(sun, 'outside', 2048);
  const shadowSun = useRef(new Vector3());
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
  }, []);

  useFrame(() => {
    const { minutes, seat } = useGame.getState();
    if (minutes === lastMinutes.current) return;
    lastMinutes.current = minutes;
    const s = skyAt(minutes, skyNow);
    sky.material.uniforms.sunPosition.value.copy(s.sun);
    const l = sun.current;
    if (l) {
      l.position.copy(SUN_TARGET).addScaledVector(s.sun, SUN_DISTANCE);
      l.color.copy(s.sunColor);
      l.intensity = s.sunIntensity;
      if (shadowSun.current.angleTo(s.sun) > (seat ? SHADOW_TURN_SEATED : SHADOW_TURN)) {
        shadowSun.current.copy(s.sun);
        sunMoved();
      }
    }
    const h = hemi.current;
    if (h) {
      h.color.copy(s.hemiSky);
      h.groundColor.copy(s.hemiGround);
      h.intensity = s.hemiIntensity;
    }
    if (stars.current) stars.current.visible = s.day < 0.35;
  });

  const heaven = useMemo(
    () => (
      <>
        <primitive object={sky} />
        <group ref={stars}>
          <Stars radius={300} depth={60} count={2500} factor={6} saturation={0} fade />
        </group>
        <Moon />
      </>
    ),
    [sky],
  );

  return (
    <>
      <Zone area="outside">{heaven}</Zone>
      <hemisphereLight ref={hemi} />
      <directionalLight
        ref={sun}
        castShadow={shadows}
        shadow-bias={0}
        shadow-normalBias={0.008}
      />
    </>
  );
}
