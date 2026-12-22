import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { playerBridge } from '../player/playerBridge';
import { getEngine } from './context';
import { listenToGame } from './gameSounds';
import { stepAt } from './places';
import { bakeSounds, playSound } from './playSound';
import { updateSoundscape } from './soundscape';

// Seconds between two updates of the ambience: the audio smooths the rest.
const STEP = 0.06;
const RUNNING = 2.4; // m/s

/** The sound of the game: steps, ambience, street and events. Must come after the SceneDirector, to know which doors are open. */
export function SoundDirector() {
  const camera = useThree((s) => s.camera);
  const last = useRef({ steps: playerBridge.steps, wait: 0 });

  useEffect(() => {
    void bakeSounds();
    return listenToGame();
  }, []);

  useFrame((_, dt) => {
    const l = last.current;
    const stepped = l.steps !== playerBridge.steps;
    l.steps = playerBridge.steps;
    const engine = getEngine();
    if (engine?.ctx.state !== 'running') return;

    if (stepped) {
      const fast = playerBridge.speed > RUNNING;
      playSound(stepAt(playerBridge.pos), { gain: fast ? 1.35 : 0.9, rate: fast ? 1.06 : 1, pan: l.steps % 2 ? 0.12 : -0.12 });
    }
    l.wait += dt;
    if (l.wait < STEP) return;
    updateSoundscape(engine, camera, l.wait);
    l.wait = 0;
  });

  return null;
}
