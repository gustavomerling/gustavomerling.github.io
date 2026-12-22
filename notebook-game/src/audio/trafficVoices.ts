import { LANES, ROAD_Y } from '../world/outside/layout';
import { CARS, type Car } from '../world/outside/trafficSim';
import type { Engine } from './context';
import { ear, panOf } from './ear';
import { noise } from './noise';

// The nearest cars sound; the others are already in the noise of the city.
const VOICES = 3;
const SOUND_SPEED = 343;
// A bit more than real: at city speed the change of pitch would hardly be noticed.
const DOPPLER = 1.6;
const NEAR = 9; // m: from here on, full volume
const FAR = 100; // m: silence, before the car leaves the street

function createVoice({ ctx, street }: Engine) {
  const side = new StereoPannerNode(ctx);
  const amp = new GainNode(ctx, { gain: 0 });
  amp.connect(side).connect(street);

  // motor: two low tones, dark
  const motor = new BiquadFilterNode(ctx, { type: 'lowpass', frequency: 260, Q: 0.8 });
  motor.connect(new GainNode(ctx, { gain: 0.16 })).connect(amp);
  const tones = [1, 2.02].map((ratio) => {
    const osc = new OscillatorNode(ctx, { type: 'sawtooth', frequency: 50 * ratio });
    osc.connect(new GainNode(ctx, { gain: 1 / ratio })).connect(motor);
    osc.start();
    return { osc, ratio };
  });

  // tires on the asphalt
  const tires = new AudioBufferSourceNode(ctx, { buffer: noise('pink'), loop: true });
  const road = new BiquadFilterNode(ctx, { type: 'bandpass', frequency: 850, Q: 0.6 });
  tires.connect(road).connect(new GainNode(ctx, { gain: 0.95 })).connect(amp);
  tires.start(0, Math.random() * 5);

  let car: Car | null = null;
  return {
    get car() {
      return car;
    },
    take(next: Car | null) {
      car = next;
    },
    update() {
      const now = ctx.currentTime;
      if (!car) return void amp.gain.setTargetAtTime(0, now, 0.15);
      const { x, dir } = LANES[car.lane];
      const y = ROAD_Y + 0.5;
      const d = Math.hypot(x - ear.pos.x, y - ear.pos.y, car.z - ear.pos.z);
      const leaving = ((car.z - ear.pos.z) / d) * dir * car.speed; // m/s away from the player
      const pitch = SOUND_SPEED / (SOUND_SPEED + leaving * DOPPLER);
      const fade = Math.min(1, Math.max(0, (FAR - d) / 30));
      amp.gain.setTargetAtTime((NEAR / Math.max(NEAR, d)) ** 1.35 * fade * (0.45 + car.speed / 20), now, 0.08);
      side.pan.setTargetAtTime(panOf(x, y, car.z), now, 0.08);
      const rev = (34 + car.speed * 2.6) * (car.model === 'van' ? 0.8 : 1) * pitch;
      for (const { osc, ratio } of tones) osc.frequency.setTargetAtTime(rev * ratio, now, 0.08);
      road.frequency.setTargetAtTime((480 + car.speed * 40) * pitch, now, 0.08);
    },
  };
}

/** Gives a voice to the cars closest to the player. The returned function follows them, some times per second. */
export function createTrafficVoices(engine: Engine) {
  const voices = Array.from({ length: VOICES }, () => createVoice(engine));
  return () => {
    const nearest = CARS.filter((c) => c.on)
      .sort((a, b) => Math.abs(a.z - ear.pos.z) - Math.abs(b.z - ear.pos.z))
      .slice(0, VOICES);
    // a voice stays with its car, so nothing jumps
    for (const v of voices) if (v.car && !nearest.includes(v.car)) v.take(null);
    for (const car of nearest) if (!voices.some((v) => v.car === car)) voices.find((v) => !v.car)?.take(car);
    for (const v of voices) v.update();
  };
}
