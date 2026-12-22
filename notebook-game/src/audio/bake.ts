import { noise, RATE, type NoiseColor } from './noise';

/** One piece of a sound: a tone (`wave`) or filtered noise, with attack, hold and fall. */
export interface Layer {
  /** Seconds after the start. */
  at?: number;
  length: number;
  gain: number;
  attack?: number;
  hold?: number;
  wave?: OscillatorType;
  /** Hz of the tone, or of the noise filter. A pair slides from one to the other. */
  freq: number | [number, number];
  filter?: BiquadFilterType;
  q?: number;
  color?: NoiseColor;
}

const SILENCE = 0.0001;
const WINDOW = Math.round(0.04 * RATE);

// Each take comes out a bit different, so repeated sounds (steps, keys) do not feel like a machine.
const drift = (amount: number) => 1 + (Math.random() * 2 - 1) * amount;

function addLayer(ctx: OfflineAudioContext, l: Layer, vary: boolean) {
  const start = (l.at ?? 0) * (vary ? drift(0.12) : 1);
  const end = start + l.length;
  const shift = vary ? drift(0.12) : 1;
  const [from, to] = Array.isArray(l.freq) ? l.freq : [l.freq, l.freq];
  const level = l.gain * (vary ? drift(0.2) : 1);

  const amp = new GainNode(ctx, { gain: 0 });
  const top = start + (l.attack ?? 0.002);
  amp.gain.setValueAtTime(SILENCE, start);
  amp.gain.linearRampToValueAtTime(level, top);
  amp.gain.setValueAtTime(level, Math.min(top + (l.hold ?? 0), end - 0.004));
  amp.gain.exponentialRampToValueAtTime(SILENCE, end);
  amp.connect(ctx.destination);

  let source: AudioScheduledSourceNode;
  let pitch: AudioParam;
  if (l.wave) {
    const osc = new OscillatorNode(ctx, { type: l.wave });
    osc.connect(amp);
    source = osc;
    pitch = osc.frequency;
  } else {
    const filter = new BiquadFilterNode(ctx, { type: l.filter ?? 'bandpass', Q: l.q ?? 1 });
    const hiss = new AudioBufferSourceNode(ctx, { buffer: noise(l.color ?? 'white'), loop: true });
    hiss.connect(filter).connect(amp);
    hiss.start(start, Math.random() * 5);
    source = hiss;
    pitch = filter.frequency;
  }
  pitch.setValueAtTime(from * shift, start);
  pitch.exponentialRampToValueAtTime(to * shift, end);
  if (l.wave) source.start(start);
  source.stop(end + 0.01);
}

// Loudest moment as the ear feels it: average of 40 ms, giving little weight to what is too low to hear.
function loudness(data: Float32Array) {
  let low = 0;
  let sum = 0;
  let most = 0;
  let peak = 0;
  const squares = new Float32Array(data.length);
  for (let i = 0; i < data.length; i++) {
    low += (data[i] - low) * 0.028; // about 200 Hz
    squares[i] = (data[i] - low) ** 2;
    sum += squares[i] - (i >= WINDOW ? squares[i - WINDOW] : 0);
    most = Math.max(most, sum);
    peak = Math.max(peak, Math.abs(data[i]));
  }
  return { felt: Math.sqrt(most / WINDOW), peak };
}

/** Renders the layers to a ready sound with the asked loudness: playing it later costs almost nothing. */
export async function bake(layers: Layer[], loud: number, vary: boolean): Promise<AudioBuffer> {
  const seconds = Math.max(...layers.map((l) => (l.at ?? 0) * 1.12 + l.length)) + 0.03;
  const ctx = new OfflineAudioContext(1, Math.ceil(seconds * RATE), RATE);
  for (const l of layers) addLayer(ctx, l, vary);
  const buffer = await ctx.startRendering();
  const data = buffer.getChannelData(0);
  const { felt, peak } = loudness(data);
  const scale = Math.min(loud / Math.max(felt, 1e-6), 0.9 / Math.max(peak, 1e-6));
  for (let i = 0; i < data.length; i++) data[i] *= scale;
  return buffer;
}
