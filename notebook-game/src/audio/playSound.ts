import type { Vec3 } from '../game/places';
import { bake } from './bake';
import { getEngine } from './context';
import { hear } from './ear';
import { RECIPES, type Recipe, type SoundName } from './recipes';

const takes = new Map<SoundName, AudioBuffer[]>();
let baking: Promise<void> | null = null;

/** Prepares every sound, one after the other, away from the main thread. */
export function bakeSounds() {
  return (baking ??= (async () => {
    for (const name of Object.keys(RECIPES) as SoundName[]) {
      const { layers, loud, takes: count = 1 }: Recipe = RECIPES[name];
      const list: AudioBuffer[] = [];
      for (let i = 0; i < count; i++) list.push(await bake(layers, loud, count > 1));
      takes.set(name, list);
    }
  })().catch(() => undefined)); // without audio support, silence
}

interface PlayOptions {
  /** Where it happens. Without it, it is on the player. */
  at?: Vec3;
  gain?: number;
  pan?: number;
  rate?: number;
  /** Seconds from now. */
  delay?: number;
}

/** Plays a sound once. Before the first click of the player there is no audio, and nothing happens. */
export function playSound(name: SoundName, { at, gain = 1, pan = 0, rate = 1, delay = 0 }: PlayOptions = {}) {
  const engine = getEngine();
  const list = takes.get(name);
  if (!engine || !list || engine.ctx.state !== 'running') return;
  const { ctx } = engine;
  const bus = (RECIPES[name] as Recipe).bus ?? 'world';
  const heard = at ? hear(at) : { gain: 1, pan, cutoff: 20000 };
  if (heard.gain * gain < 0.004) return;

  const source = new AudioBufferSourceNode(ctx, { buffer: list[Math.floor(Math.random() * list.length)], playbackRate: rate });
  const amp = new GainNode(ctx, { gain: heard.gain * gain });
  const side = new StereoPannerNode(ctx, { pan: heard.pan });
  if (heard.cutoff < 20000) source.connect(new BiquadFilterNode(ctx, { type: 'lowpass', frequency: heard.cutoff, Q: 0.3 })).connect(amp);
  else source.connect(amp);
  amp.connect(side).connect(engine[bus]);
  if (bus === 'world') side.connect(engine.echo);
  source.start(ctx.currentTime + delay);
}
