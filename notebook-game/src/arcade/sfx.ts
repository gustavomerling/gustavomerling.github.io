// Small synthesized sounds, at the volume of the notebook (Quick settings).
import { useGame } from '../game/store';

export type Sound = 'type' | 'hit' | 'boom' | 'miss' | 'lose' | 'bonus' | 'bounce' | 'eat' | 'win' | 'over';

// [wave, start Hz, end Hz, seconds, loudness]; the ones with notes play them in a row.
const TONES: Record<Sound, { wave: OscillatorType; notes: [number, number][]; length: number; gain: number }> = {
  type: { wave: 'square', notes: [[720, 520]], length: 0.04, gain: 0.05 },
  hit: { wave: 'square', notes: [[420, 180]], length: 0.08, gain: 0.08 },
  boom: { wave: 'sawtooth', notes: [[240, 40]], length: 0.28, gain: 0.12 },
  miss: { wave: 'triangle', notes: [[190, 130]], length: 0.09, gain: 0.12 },
  lose: { wave: 'sawtooth', notes: [[300, 90]], length: 0.4, gain: 0.11 },
  bonus: { wave: 'triangle', notes: [[523, 523], [659, 659], [784, 784]], length: 0.07, gain: 0.14 },
  bounce: { wave: 'triangle', notes: [[330, 300]], length: 0.05, gain: 0.12 },
  eat: { wave: 'triangle', notes: [[480, 760]], length: 0.07, gain: 0.13 },
  win: { wave: 'triangle', notes: [[523, 523], [659, 659], [784, 784], [1047, 1047]], length: 0.11, gain: 0.15 },
  over: { wave: 'triangle', notes: [[392, 392], [330, 330], [262, 262]], length: 0.16, gain: 0.14 },
};

let audio: AudioContext | null = null;

export function sfx(sound: Sound) {
  const volume = useGame.getState().osTray.volume / 100;
  if (volume <= 0) return;
  try {
    audio ??= new AudioContext();
    void audio.resume();
    const { wave, notes, length, gain } = TONES[sound];
    notes.forEach(([from, to], i) => {
      const at = audio!.currentTime + i * length;
      const osc = audio!.createOscillator();
      const amp = audio!.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(from, at);
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), at + length);
      amp.gain.setValueAtTime(gain * volume, at);
      amp.gain.exponentialRampToValueAtTime(0.0001, at + length);
      osc.connect(amp).connect(audio!.destination);
      osc.start(at);
      osc.stop(at + length + 0.02);
    });
  } catch {
    // No audio device: the game goes on in silence.
  }
}
