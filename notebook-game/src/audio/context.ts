import { useGame } from '../game/store';
import { VOLUME } from './levels';

/**
 * Everything that sounds goes through here:
 * street (muffled by the windows) → world (lowered by the pause) → master (volume) → limiter. The interface skips the world.
 */
export interface Engine {
  ctx: AudioContext;
  master: GainNode;
  world: GainNode;
  ui: GainNode;
  street: GainNode;
  /** How much of the street gets through: glass, a closed door, the walls of the elevator. */
  streetFilter: BiquadFilterNode;
  /** Echo of the place: its gain follows the area of the player. */
  echo: GainNode;
}

let engine: Engine | null = null;
let failed = false;

export const getEngine = () => engine;

// A room answering: noise that dies out, darker as it goes. The convolver only takes the rate of its own context.
function echoBuffer(seconds: number, sampleRate: number) {
  const n = Math.round(seconds * sampleRate);
  const buffer = new AudioBuffer({ length: n, numberOfChannels: 2, sampleRate });
  for (const channel of [0, 1]) {
    const data = buffer.getChannelData(channel);
    let low = 0;
    for (let i = 0; i < n; i++) {
      const t = i / n;
      low += (Math.random() * 2 - 1 - low) * (0.6 - 0.5 * t);
      data[i] = low * (1 - t) ** 3.2;
    }
  }
  return buffer;
}

function build(): Engine {
  const ctx = new AudioContext({ latencyHint: 'interactive' });
  const gain = (value: number, to: AudioNode) => {
    const g = new GainNode(ctx, { gain: value });
    g.connect(to);
    return g;
  };
  // The browser's compressor also raises everything (3.4 dB with these values): the last gain takes it back.
  const out = gain(0.68, ctx.destination);
  const limiter = new DynamicsCompressorNode(ctx, { threshold: -6, knee: 0, ratio: 20, attack: 0.002, release: 0.15 });
  limiter.connect(out);
  const master = gain(VOLUME[useGame.getState().sound], limiter);
  const world = gain(1, master);
  const ui = gain(1, master);
  const streetFilter = new BiquadFilterNode(ctx, { type: 'lowpass', frequency: 1500, Q: 0.3 });
  streetFilter.connect(world);
  const street = gain(1, streetFilter);
  const room = new ConvolverNode(ctx, { buffer: echoBuffer(1.5, ctx.sampleRate) });
  room.connect(world);
  return { ctx, master, world, ui, street, streetFilter, echo: gain(0, room) };
}

const silent = () => document.hidden || useGame.getState().sound === 'off';

function follow({ ctx, master }: Engine) {
  if (silent()) return void ctx.suspend();
  void ctx.resume();
  master.gain.setTargetAtTime(VOLUME[useGame.getState().sound], ctx.currentTime, 0.05);
}

/** Turns the sound on. Browsers only allow it from a click or a key. Without an audio device the game goes on in silence. */
export function startAudio(): Engine | null {
  if (engine) {
    if (engine.ctx.state === 'suspended' && !silent()) void engine.ctx.resume();
    return engine;
  }
  if (failed) return null;
  try {
    const made = build();
    engine = made;
    document.addEventListener('visibilitychange', () => follow(made));
    useGame.subscribe((s, p) => {
      if (s.sound !== p.sound) follow(made);
    });
    follow(made);
  } catch (e) {
    failed = true;
    console.warn('No sound:', e);
  }
  return engine;
}
