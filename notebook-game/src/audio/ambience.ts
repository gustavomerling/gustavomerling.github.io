import { ELEVATOR_TIMING } from '../game/constants';
import { LAPTOPS, type Vec3 } from '../game/places';
import { useGame } from '../game/store';
import { nightNow } from '../world/models/slotMaterials';
import type { Area } from '../world/visibility/areas';
import type { Engine } from './context';
import { ear, hear } from './ear';
import { noise, type NoiseColor } from './noise';
import { FRIDGE, landing } from './places';

// What sounds all the time: each bed is always running, and only its volume follows the game.
interface Bed {
  bus: 'world' | 'street';
  /** Where it comes from. Without it, it is all around. */
  at?: () => Vec3;
  area?: Area;
  level: (s: Moment) => number;
  build: (kit: Kit) => void;
}

interface Moment {
  night: number;
  /** Seconds since the elevator was sent, 0 when stopped. */
  trip: number;
  now: number;
}

type Kit = ReturnType<typeof createKit>;

// Pieces to build a bed.
function createKit(ctx: AudioContext, out: AudioNode) {
  const gain = (value: number, to: AudioNode = out) => {
    const g = new GainNode(ctx, { gain: value });
    g.connect(to);
    return g;
  };
  /** Slow wave moving a parameter, so the noise breathes. */
  const sway = (param: AudioParam, hz: number, depth: number) => {
    const osc = new OscillatorNode(ctx, { frequency: hz });
    osc.connect(new GainNode(ctx, { gain: depth })).connect(param);
    osc.start();
  };
  const air = (color: NoiseColor, type: BiquadFilterType, freq: number, q: number, level: number) => {
    const source = new AudioBufferSourceNode(ctx, { buffer: noise(color), loop: true });
    const filter = new BiquadFilterNode(ctx, { type, frequency: freq, Q: q });
    const amp = gain(level);
    source.connect(filter).connect(amp);
    source.start(0, Math.random() * 5);
    return { filter, amp };
  };
  const hum = (wave: OscillatorType, freq: number, level: number) => {
    const osc = new OscillatorNode(ctx, { type: wave, frequency: freq });
    osc.connect(gain(level));
    osc.start();
    return osc;
  };
  return { air, hum, sway };
}

const { doors, travel } = ELEVATOR_TIMING;
const inside = (...areas: Area[]) => (areas.includes(ear.area) ? 1 : 0);

const BEDS: Bed[] = [
  {
    // the city, far away: never quite silent
    bus: 'street',
    level: ({ night }) => 1 - night * 0.55,
    build: ({ air, sway }) => {
      const far = air('pink', 'lowpass', 420, 0.4, 0.34);
      sway(far.amp.gain, 0.07, 0.08);
      air('pink', 'bandpass', 900, 0.5, 0.07);
    },
  },
  {
    bus: 'street',
    level: ({ night }) => 0.35 + night * 0.65,
    build: ({ air, sway }) => {
      const wind = air('pink', 'bandpass', 480, 1.6, 0.2);
      sway(wind.filter.frequency, 0.09, 190);
      sway(wind.amp.gain, 0.13, 0.12);
    },
  },
  {
    bus: 'world',
    at: () => FRIDGE,
    area: 'apartment',
    // the motor turns on and off
    level: ({ now }) => (now % 70 < 42 ? 1 : 0),
    build: ({ air, hum }) => {
      hum('sine', 120, 0.05);
      hum('triangle', 240, 0.014);
      hum('sine', 361, 0.004);
      air('pink', 'bandpass', 500, 0.8, 0.02);
    },
  },
  {
    // fluorescent lamps
    bus: 'world',
    level: () => inside('corridor'),
    build: ({ air, hum }) => {
      hum('triangle', 120, 0.012);
      hum('sine', 240, 0.008);
      hum('sine', 720, 0.0016);
      air('pink', 'lowpass', 380, 0.5, 0.025);
    },
  },
  {
    // air of a big hall
    bus: 'world',
    level: () => inside('reception'),
    build: ({ air }) => {
      air('pink', 'lowpass', 620, 0.4, 0.04);
      air('pink', 'bandpass', 1500, 0.6, 0.008);
    },
  },
  {
    // extractor fan
    bus: 'world',
    level: () => inside('bathroom'),
    build: ({ air, hum }) => {
      air('pink', 'bandpass', 700, 0.7, 0.05);
      hum('triangle', 150, 0.01);
    },
  },
  {
    bus: 'world',
    level: () => inside('cabin'),
    build: ({ air, hum }) => {
      air('pink', 'bandpass', 520, 0.6, 0.06);
      hum('sine', 100, 0.012);
    },
  },
  {
    // the motor of the elevator, once the doors are closed
    bus: 'world',
    at: () => {
      const [x, , z] = landing('apt');
      return ear.area === 'cabin' ? [ear.pos.x, ear.pos.y, ear.pos.z] : [x, ear.pos.y, z];
    },
    area: 'cabin',
    level: ({ trip }) => (trip > doors - 0.1 && trip < doors + travel - 0.35 ? 1 : 0),
    build: ({ air, hum, sway }) => {
      hum('triangle', 74, 0.09);
      hum('triangle', 148, 0.06);
      sway(hum('sine', 296, 0.02).frequency, 5, 3);
      air('pink', 'bandpass', 340, 1, 0.16);
    },
  },
  {
    // the fan of the notebook in use
    bus: 'world',
    at: () => LAPTOPS[useGame.getState().seat ?? 'work'],
    area: 'apartment',
    level: () => (useGame.getState().seat ? 1 : 0),
    build: ({ air, hum }) => {
      air('pink', 'bandpass', 1100, 0.6, 0.035);
      hum('sine', 208, 0.004);
      hum('sine', 416, 0.002);
    },
  },
];

/** Starts every bed, in silence. The returned function sets the volumes, some times per second. */
export function createAmbience({ ctx, world, street }: Engine) {
  const beds = BEDS.map((bed) => {
    const side = new StereoPannerNode(ctx);
    const filter = new BiquadFilterNode(ctx, { type: 'lowpass', frequency: 20000, Q: 0.3 });
    const amp = new GainNode(ctx, { gain: 0 });
    amp.connect(filter).connect(side).connect(bed.bus === 'street' ? street : world);
    bed.build(createKit(ctx, amp));
    return { bed, amp, filter, side };
  });

  let trip = 0;
  return (dt: number) => {
    trip = useGame.getState().elevator.moving ? trip + dt : 0;
    const now = ctx.currentTime;
    const moment: Moment = { night: nightNow(), trip, now };
    for (const { bed, amp, filter, side } of beds) {
      const heard = bed.at ? hear(bed.at(), bed.area) : { gain: 1, pan: 0, cutoff: 20000 };
      amp.gain.setTargetAtTime(bed.level(moment) * heard.gain, now, 0.18);
      filter.frequency.setTargetAtTime(heard.cutoff, now, 0.12);
      side.pan.setTargetAtTime(heard.pan, now, 0.12);
    }
  };
}
