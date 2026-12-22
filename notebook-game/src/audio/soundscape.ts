import type { Camera } from 'three';
import { useGame } from '../game/store';
import { isPaused } from '../game/usePaused';
import type { Area } from '../world/visibility/areas';
import { createAmbience } from './ambience';
import { createChances } from './chance';
import type { Engine } from './context';
import { ear, hearStreet, moveEar } from './ear';
import { LOBBY_CLOCK } from './places';
import { playSound } from './playSound';
import { createTrafficVoices } from './trafficVoices';

// How much each place answers.
const ECHO: Record<Area, number> = { apartment: 0.1, bathroom: 0.4, corridor: 0.42, reception: 0.55, cabin: 0.25, outside: 0.05 };
const SMOOTH = 0.12; // s

function start({ ctx, world, street, streetFilter, echo }: Engine, parts: { ambience: (dt: number) => void; traffic: () => void; chances: (dt: number) => void }) {
  let second = 0;
  return (camera: Camera, dt: number) => {
    const s = useGame.getState();
    const now = ctx.currentTime;
    const paused = isPaused(s);

    moveEar(camera);
    const outdoors = hearStreet();
    street.gain.setTargetAtTime(outdoors.gain, now, SMOOTH);
    streetFilter.frequency.setTargetAtTime(outdoors.cutoff, now, SMOOTH);
    echo.gain.setTargetAtTime(ECHO[ear.area], now, SMOOTH);
    world.gain.setTargetAtTime(paused ? 0.12 : s.fade ? 0.3 : 1, now, SMOOTH);

    parts.ambience(dt);
    parts.traffic();
    if (paused) return;
    parts.chances(dt);
    if (Math.floor(now) === second) return;
    second = Math.floor(now);
    if (ear.area === 'reception') playSound('clock', { at: LOBBY_CLOCK });
  };
}

let running: ReturnType<typeof start> | null = null;

/** Everything that sounds by itself (ambience, traffic, night). It starts once, and is updated some times per second. */
export function updateSoundscape(engine: Engine, camera: Camera, dt: number) {
  running ??= start(engine, { ambience: createAmbience(engine), traffic: createTrafficVoices(engine), chances: createChances() });
  running(camera, dt);
}
