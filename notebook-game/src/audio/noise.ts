export const RATE = 44100;
export type NoiseColor = 'white' | 'pink' | 'brown';

const SECONDS = 6;
const FADE = 0.4; // the end melts into the start: it loops without a seam

// Each color is the white noise leaning more to the low notes.
function fill(color: NoiseColor, n: number) {
  const out = new Float32Array(n);
  let a = 0;
  let b = 0;
  let c = 0;
  for (let i = 0; i < n; i++) {
    const w = Math.random() * 2 - 1;
    if (color === 'white') out[i] = w * 0.5;
    else if (color === 'brown') out[i] = (a = (a + 0.02 * w) / 1.02) * 3.5;
    else {
      a = 0.99765 * a + w * 0.099046;
      b = 0.963 * b + w * 0.2965164;
      c = 0.57 * c + w * 1.0526913;
      out[i] = (a + b + c + w * 0.1848) * 0.12;
    }
  }
  return out;
}

const made = new Map<NoiseColor, AudioBuffer>();

/** A few seconds of noise, the raw material of steps, doors, wind and tires. */
export function noise(color: NoiseColor): AudioBuffer {
  const ready = made.get(color);
  if (ready) return ready;
  const n = SECONDS * RATE;
  const fade = FADE * RATE;
  const raw = fill(color, n + fade);
  for (let i = 0; i < fade; i++) {
    const t = ((i / fade) * Math.PI) / 2;
    raw[i] = raw[i] * Math.sin(t) + raw[n + i] * Math.cos(t);
  }
  const buffer = new AudioBuffer({ length: n, sampleRate: RATE });
  buffer.copyToChannel(raw.subarray(0, n), 0);
  made.set(color, buffer);
  return buffer;
}
