import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { CapsuleCollider, RigidBody, useRapier, type RapierCollider, type RapierRigidBody } from '@react-three/rapier';
import { Vector3, type PerspectiveCamera } from 'three';
import { PLAYER } from '../game/constants';
import { debugParams } from '../game/debugParams';
import { useGame } from '../game/store';
import { playerInCar } from '../game/slices/elevator';
import { playerBridge } from './playerBridge';
import { useKeyboard } from './useKeyboard';
import { flyVelocity, walkVelocity } from './movement';
import { createSteps } from './steps';
import { CENTER, createBodyMotion } from './bodyMotion';
import { elevatorSway } from './elevatorSway';
import { HeldItem } from './HeldItem';
import { PlayerBody } from './PlayerBody';
import { seatPose } from '../game/places';
import { applyMenuShot } from './menuShots';

const dir = new Vector3();
const vel = new Vector3();
const NO_KEYS = new Set<string>();

// First person: kinematic capsule moved by `bodyMotion` (slides along walls and doors).
export function Player() {
  const body = useRef<RapierRigidBody>(null);
  const collider = useRef<RapierCollider>(null);
  const { world, rapier } = useRapier();
  const motion = useMemo(() => createBodyMotion({ world, rapier }), [world, rapier]);
  const camera = useThree((s) => s.camera);
  const keys = useKeyboard();
  const bodyOn = useGame((s) => s.graphics.body);
  const steps = useMemo(createSteps, []);
  const trip = useRef(0); // seconds since the elevator was sent

  // Initial look (may come from the URL, for screenshots)
  useEffect(() => {
    camera.rotation.set((debugParams.pitchDeg * Math.PI) / 180, (debugParams.yawDeg * Math.PI) / 180, 0, 'YXZ');
  }, [camera]);

  // Developer mode: already enables noroutine and sits at the work notebook.
  useEffect(() => {
    if (!debugParams.devmode) return;
    const unsub = useGame.subscribe((s) => {
      if (s.menuScreen !== null) return; // ainda no menu
      const g = useGame.getState();
      if (g.noroutine && g.seat === 'work') return;
      if (!g.noroutine) useGame.getState().runCommand('noroutine');
      useGame.getState().sit('work');
      unsub();
    });
    return unsub;
  }, [debugParams.devmode]);

  useFrame(({ clock }, rawDt) => {
    const rb = body.current;
    const col = collider.current;
    if (!rb || !col) return;
    const dt = Math.min(rawDt, 0.05);
    const pos = rb.translation();

    if (playerBridge.pendingDy !== 0) {
      rb.setTranslation({ x: pos.x, y: pos.y + playerBridge.pendingDy, z: pos.z }, true);
      playerBridge.pendingDy = 0;
      motion.reset();
      return;
    }
    const to = playerBridge.pendingTo;
    if (to) {
      rb.setTranslation({ x: to.pos[0], y: to.pos[1] + CENTER + 0.05, z: to.pos[2] }, true);
      camera.rotation.set(0, (to.yawDeg * Math.PI) / 180, 0, 'YXZ');
      playerBridge.pendingTo = null;
      motion.reset();
      return;
    }

    // With a menu open the camera shows the place; seated at the notebook it is locked in front of the screen (mouse moves its cursor) and body stopped.
    const g = useGame.getState();
    if (g.menuScreen && !debugParams.shot) {
      applyMenuShot(camera, g.menuScreen, g.introPage, clock.elapsedTime);
      return;
    }
    if (g.seat) {
      const cam = camera as PerspectiveCamera;
      const pose = seatPose(g.seat, cam.fov, cam.aspect);
      camera.position.set(...pose.eye);
      camera.lookAt(...pose.target);
      return;
    }

    const active = (g.locked || debugParams.shot) && !g.modal && !g.consoleOpen;
    camera.getWorldDirection(dir);
    const pressed = active ? keys.current : NO_KEYS;
    let next: { x: number; y: number; z: number };
    let speed = 0;
    if (g.noclip) {
      flyVelocity(pressed, dir, vel);
      next = { x: pos.x + vel.x * dt, y: pos.y + vel.y * dt, z: pos.z + vel.z * dt };
      motion.reset();
    } else {
      walkVelocity(pressed, dir, vel);
      const { push } = playerBridge;
      next = motion.step(col, pos, vel.x * dt + push.x, vel.z * dt + push.z, dt);
      // the bob follows the steps, not the pushes
      if (vel.lengthSq() > 0) speed = Math.min(Math.hypot(next.x - pos.x, next.z - pos.z) / dt, vel.length());
    }
    playerBridge.push.x = playerBridge.push.z = 0;
    rb.setNextKinematicTranslation(next);

    const bobY = steps(speed, dt);
    const feet = next.y - CENTER;
    // only who rides feels the trip
    trip.current = g.elevator.moving ? trip.current + rawDt : 0;
    const sway = g.elevator.moving && playerInCar(g.elevator.floor) ? elevatorSway(trip.current) : 0;
    camera.position.set(next.x, feet + PLAYER.eye + bobY + sway, next.z);
    playerBridge.pos.set(next.x, feet, next.z);
    playerBridge.yaw = Math.atan2(-dir.x, -dir.z);
    playerBridge.speed = speed;
  });

  const [sx, sy, sz] = debugParams.spawn;
  return (
    <>
      <RigidBody ref={body} type="kinematicPosition" colliders={false} position={[sx, sy + CENTER + 0.05, sz]} enabledRotations={[false, false, false]}>
        <CapsuleCollider ref={collider} args={[PLAYER.halfHeight, PLAYER.radius]} />
      </RigidBody>
      <HeldItem />
      {bodyOn && <PlayerBody />}
    </>
  );
}
