import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { CapsuleCollider, RigidBody, useRapier, type RapierCollider, type RapierRigidBody } from '@react-three/rapier';
import { Vector3, type PerspectiveCamera } from 'three';
import { PLAYER } from '../game/constants';
import { debugParams } from '../game/debugParams';
import { useGame } from '../game/store';
import { playerBridge } from './playerBridge';
import { useKeyboard } from './useKeyboard';
import { flyVelocity, walkVelocity } from './movement';
import { HeldItem } from './HeldItem';
import { PlayerBody } from './PlayerBody';
import { seatPose } from '../game/places';

const CENTER = PLAYER.halfHeight + PLAYER.radius; // pés → centro da cápsula
const GRAVITY = 20;
const dir = new Vector3();
const vel = new Vector3();
const NO_KEYS = new Set<string>();

/** Primeira pessoa: cápsula cinemática com o controlador de personagem do Rapier. */
export function Player() {
  const body = useRef<RapierRigidBody>(null);
  const collider = useRef<RapierCollider>(null);
  const { world } = useRapier();
  const camera = useThree((s) => s.camera);
  const keys = useKeyboard();
  const fallSpeed = useRef(0);
  const bob = useRef(0);

  // Criado no efeito (e não em useMemo) para sobreviver ao duplo mount do StrictMode e ao HMR.
  const controllerRef = useRef<ReturnType<typeof world.createCharacterController> | null>(null);
  useEffect(() => {
    const c = world.createCharacterController(0.02);
    c.enableAutostep(0.25, 0.2, false);
    c.enableSnapToGround(0.3);
    c.setSlideEnabled(true);
    controllerRef.current = c;
    return () => {
      controllerRef.current = null;
      world.removeCharacterController(c);
    };
  }, [world]);

  // Olhar inicial (pode vir da URL, para prints)
  useEffect(() => {
    camera.rotation.set((debugParams.pitchDeg * Math.PI) / 180, (debugParams.yawDeg * Math.PI) / 180, 0, 'YXZ');
  }, [camera]);

  // Modo desenvolvedor: já ativa noroutine e senta no notebook de trabalho.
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

  useFrame((_, rawDt) => {
    const rb = body.current;
    const col = collider.current;
    const controller = controllerRef.current;
    if (!rb || !col || !controller) return;
    const dt = Math.min(rawDt, 0.05);
    const pos = rb.translation();

    if (playerBridge.pendingDy !== 0) {
      rb.setTranslation({ x: pos.x, y: pos.y + playerBridge.pendingDy, z: pos.z }, true);
      playerBridge.pendingDy = 0;
      fallSpeed.current = 0;
      return;
    }
    const to = playerBridge.pendingTo;
    if (to) {
      rb.setTranslation({ x: to.pos[0], y: to.pos[1] + CENTER + 0.05, z: to.pos[2] }, true);
      camera.rotation.set(0, (to.yawDeg * Math.PI) / 180, 0, 'YXZ');
      playerBridge.pendingTo = null;
      fallSpeed.current = 0;
      return;
    }

    // Sentado no notebook: câmera travada na frente da tela (o mouse move o cursor dela) e o corpo parado.
    const g = useGame.getState();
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
      fallSpeed.current = 0;
    } else {
      walkVelocity(pressed, dir, vel);
      fallSpeed.current = Math.min(fallSpeed.current + GRAVITY * dt, 30);
      controller.computeColliderMovement(col, { x: vel.x * dt, y: -fallSpeed.current * dt, z: vel.z * dt });
      const m = controller.computedMovement();
      if (controller.computedGrounded()) fallSpeed.current = 0;
      next = { x: pos.x + m.x, y: pos.y + m.y, z: pos.z + m.z };
      speed = Math.hypot(m.x, m.z) / dt;
    }
    rb.setNextKinematicTranslation(next);

    // balanço leve da câmera ao andar
    bob.current += dt * speed * 2.4;
    const bobY = speed > 0.1 ? Math.sin(bob.current * 2) * 0.025 : 0;
    const feet = next.y - CENTER;
    // tremor leve enquanto o elevador viaja
    const shake = g.elevator.moving ? (Math.random() - 0.5) * 0.006 : 0;
    camera.position.set(next.x + shake, feet + PLAYER.eye + bobY + shake, next.z);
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
      <PlayerBody />
    </>
  );
}
