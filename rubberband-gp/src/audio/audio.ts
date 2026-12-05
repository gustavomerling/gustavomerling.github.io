// Módulo de som: tudo sintetizado com Web Audio API (sem arquivos)

export type SurfaceKind = 'asphalt' | 'dirt'
export type UiSound = 'click' | 'hover' | 'back' | 'confirm' | 'toggle'
export interface EngineFrame {
  rpm: number
  throttle: number
  speed: number
  slip: number
  surface: SurfaceKind
  rivalProximity: number
  rivalRpm: number
}

// Laços contínuos (motor, pneus, rival)
interface Loops {
  out: GainNode
  engSaw: OscillatorNode
  engSq: OscillatorNode
  engFilter: BiquadFilterNode
  engGain: GainNode
  noise: AudioBufferSourceNode
  tireFilter: BiquadFilterNode
  tireGain: GainNode
  rumbleGain: GainNode
  rivSaw: OscillatorNode
  rivSq: OscillatorNode
  rivGain: GainNode
}

// Rangido do elástico (persistente após o primeiro uso)
interface Stretch {
  osc: OscillatorNode
  lfo: OscillatorNode
  filter: BiquadFilterNode
  gain: GainNode
}

const MIN = 0.0001

let ctx: AudioContext | null = null
let master: GainNode | null = null
let loopBus: GainNode | null = null
let noiseBuf: AudioBuffer | null = null
let loops: Loops | null = null
let stretch: Stretch | null = null
let unavailable = false
let volume = 0.7
let muted = false
let paused = false
let lastImpact = -1
let lastBounce = -1

const clamp01 = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : Number.isFinite(v) ? v : 0)

function masterLevel(): number {
  return muted ? 0 : volume
}

function createContext(): void {
  if (ctx || unavailable) return
  const w = window as unknown as { AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext }
  const Ctor = w.AudioContext ?? w.webkitAudioContext
  if (!Ctor) {
    unavailable = true
    return
  }
  const c = new Ctor()
  const comp = c.createDynamicsCompressor()
  comp.threshold.value = -14
  comp.knee.value = 12
  comp.ratio.value = 6
  comp.attack.value = 0.004
  comp.release.value = 0.2
  comp.connect(c.destination)

  const m = c.createGain()
  m.gain.value = masterLevel()
  m.connect(comp)

  // Barramento dos laços (para pausa/ducking)
  const lb = c.createGain()
  lb.gain.value = paused ? 0 : 1
  lb.connect(m)

  // Buffer de ruído branco (2s) compartilhado
  const len = Math.floor(c.sampleRate * 2)
  const buf = c.createBuffer(1, len, c.sampleRate)
  const data = buf.getChannelData(0)
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1

  ctx = c
  master = m
  loopBus = lb
  noiseBuf = buf

  document.addEventListener('visibilitychange', () => {
    if (!ctx) return
    if (document.hidden) ctx.suspend().catch(() => {})
    else ctx.resume().catch(() => {})
  })
}

// Executa só se o contexto estiver pronto; nunca lança
function withCtx(fn: (c: AudioContext, out: GainNode) => void): void {
  if (!ctx || !master || ctx.state === 'closed') return
  try {
    fn(ctx, master)
  } catch {
    // silencioso
  }
}

// Nota simples com envelope
function tone(
  c: AudioContext,
  dest: AudioNode,
  type: OscillatorType,
  freq: number,
  start: number,
  dur: number,
  peak: number,
  freqEnd?: number,
  attack = 0.005,
): void {
  const o = c.createOscillator()
  const g = c.createGain()
  o.type = type
  o.frequency.setValueAtTime(freq, start)
  if (freqEnd !== undefined) o.frequency.exponentialRampToValueAtTime(Math.max(1, freqEnd), start + dur)
  g.gain.setValueAtTime(MIN, start)
  g.gain.exponentialRampToValueAtTime(Math.max(MIN, peak), start + attack)
  g.gain.exponentialRampToValueAtTime(MIN, start + dur)
  o.connect(g)
  g.connect(dest)
  o.start(start)
  o.stop(start + dur + 0.02)
}

// Rajada de ruído filtrado
function noiseBurst(
  c: AudioContext,
  dest: AudioNode,
  start: number,
  dur: number,
  peak: number,
  filterType: BiquadFilterType,
  freq: number,
  q = 1,
): void {
  if (!noiseBuf) return
  const src = c.createBufferSource()
  src.buffer = noiseBuf
  const f = c.createBiquadFilter()
  f.type = filterType
  f.frequency.value = freq
  f.Q.value = q
  const g = c.createGain()
  g.gain.setValueAtTime(Math.max(MIN, peak), start)
  g.gain.exponentialRampToValueAtTime(MIN, start + dur)
  src.connect(f)
  f.connect(g)
  g.connect(dest)
  src.start(start, Math.random() * 1.5)
  src.stop(start + dur + 0.02)
}

const midi = (n: number): number => 440 * Math.pow(2, (n - 69) / 12)

// Nota "chiptune": quadrada + triangular
function chip(c: AudioContext, dest: AudioNode, note: number, start: number, dur: number, peak: number): void {
  const f = midi(note)
  tone(c, dest, 'square', f, start, dur, peak * 0.45)
  tone(c, dest, 'triangle', f, start, dur, peak)
}

function unlock(): void {
  try {
    createContext()
    if (ctx && ctx.state !== 'running' && !document.hidden) ctx.resume().catch(() => {})
  } catch {
    unavailable = true
  }
}

function applyMaster(): void {
  withCtx((c, m) => {
    m.gain.setTargetAtTime(masterLevel(), c.currentTime, 0.03)
  })
}

function setVolume(v: number): void {
  volume = clamp01(v)
  applyMaster()
}

function setMuted(m: boolean): void {
  muted = m
  applyMaster()
}

function ui(kind: UiSound): void {
  withCtx((c, out) => {
    const t = c.currentTime + 0.005
    switch (kind) {
      case 'click':
        tone(c, out, 'square', 880, t, 0.05, 0.07, 620)
        break
      case 'hover':
        tone(c, out, 'sine', 1320, t, 0.03, 0.035)
        break
      case 'back':
        tone(c, out, 'triangle', 560, t, 0.1, 0.12, 330)
        break
      case 'confirm':
        chip(c, out, 76, t, 0.08, 0.1)
        chip(c, out, 83, t + 0.07, 0.14, 0.1)
        break
      case 'toggle':
        tone(c, out, 'sine', 700, t, 0.05, 0.1)
        tone(c, out, 'sine', 940, t + 0.045, 0.06, 0.1)
        break
    }
  })
}

function countdown(step: number): void {
  withCtx((c, out) => {
    const t = c.currentTime + 0.005
    if (step > 0) {
      chip(c, out, 69, t, 0.18, 0.16)
    } else {
      chip(c, out, 81, t, 0.6, 0.18)
      tone(c, out, 'sawtooth', midi(69), t, 0.5, 0.04)
    }
  })
}

function lap(): void {
  withCtx((c, out) => {
    const t = c.currentTime + 0.01
    const notes = [72, 76, 79]
    for (let i = 0; i < notes.length; i++) chip(c, out, notes[i], t + i * 0.08, 0.18, 0.12)
  })
}

function finalLap(): void {
  withCtx((c, out) => {
    const t = c.currentTime + 0.01
    const notes = [67, 72, 76, 79, 76, 79, 84]
    const durs = [0.09, 0.09, 0.09, 0.14, 0.09, 0.09, 0.4]
    let at = t
    for (let i = 0; i < notes.length; i++) {
      chip(c, out, notes[i], at, durs[i] + 0.05, 0.12)
      at += durs[i]
    }
    tone(c, out, 'triangle', midi(48), at - 0.4, 0.45, 0.12)
  })
}

function bestLap(): void {
  withCtx((c, out) => {
    const t = c.currentTime + 0.01
    const notes = [91, 96, 100, 103, 108]
    for (let i = 0; i < notes.length; i++) tone(c, out, 'sine', midi(notes[i]), t + i * 0.045, 0.22, 0.05)
  })
}

function finish(position: number): void {
  withCtx((c, out) => {
    const t = c.currentTime + 0.02
    if (position === 1) {
      // Fanfarra vitoriosa
      const seq: Array<[number, number]> = [
        [67, 0.12], [67, 0.12], [67, 0.12], [72, 0.36], [76, 0.18], [79, 0.18],
      ]
      let at = t
      for (const [n, d] of seq) {
        chip(c, out, n, at, d + 0.06, 0.13)
        at += d
      }
      // Acorde final
      for (const n of [72, 76, 79, 84]) chip(c, out, n, at, 1.1, 0.07)
      tone(c, out, 'triangle', midi(48), at, 1.1, 0.14)
      bestLap()
    } else if (position <= 3) {
      const notes = [67, 72, 76]
      for (let i = 0; i < notes.length; i++) chip(c, out, notes[i], t + i * 0.13, 0.2, 0.11)
      for (const n of [72, 76]) chip(c, out, n, t + 0.4, 0.6, 0.07)
    } else {
      const notes = [67, 64, 65, 67]
      for (let i = 0; i < notes.length; i++) chip(c, out, notes[i], t + i * 0.14, 0.2, 0.09)
      chip(c, out, 60, t + 0.56, 0.5, 0.08)
    }
  })
}

function impact(strength: number): void {
  withCtx((c, out) => {
    const now = c.currentTime
    if (now - lastImpact < 0.08) return
    lastImpact = now
    const s = clamp01(strength)
    if (s <= 0.01) return
    const t = now + 0.003
    // Baque grave + estalo de ruído
    tone(c, out, 'sine', 110 + s * 40, t, 0.18 + s * 0.12, 0.25 + s * 0.35, 38, 0.003)
    noiseBurst(c, out, t, 0.08 + s * 0.1, 0.1 + s * 0.25, 'lowpass', 900 + s * 2200, 0.8)
  })
}

function bandBounce(strength: number): void {
  withCtx((c, out) => {
    const now = c.currentTime
    if (now - lastBounce < 0.06) return
    lastBounce = now
    const s = clamp01(strength)
    if (s <= 0.01) return
    const t = now + 0.003
    const base = 140 + s * 160
    const dur = 0.35 + s * 0.25
    const o = c.createOscillator()
    o.type = 'triangle'
    o.frequency.setValueAtTime(base, t)
    o.frequency.exponentialRampToValueAtTime(base * 1.7, t + 0.03)
    o.frequency.exponentialRampToValueAtTime(base * 0.75, t + dur)
    // Vibrato tipo "boing"
    const lfo = c.createOscillator()
    lfo.frequency.value = 14
    const lfoGain = c.createGain()
    lfoGain.gain.setValueAtTime(base * 0.12, t)
    lfoGain.gain.exponentialRampToValueAtTime(1, t + dur)
    lfo.connect(lfoGain)
    lfoGain.connect(o.frequency)
    const g = c.createGain()
    g.gain.setValueAtTime(MIN, t)
    g.gain.exponentialRampToValueAtTime(0.12 + s * 0.18, t + 0.005)
    g.gain.exponentialRampToValueAtTime(MIN, t + dur)
    o.connect(g)
    g.connect(out)
    o.start(t)
    lfo.start(t)
    o.stop(t + dur + 0.02)
    lfo.stop(t + dur + 0.02)
    // Estalo de contato
    noiseBurst(c, out, t, 0.03, 0.06 + s * 0.08, 'bandpass', 2500, 1.5)
  })
}

function ensureStretch(c: AudioContext, out: AudioNode): Stretch {
  if (stretch) return stretch
  // Trem de pulsos grave filtrado = rangido de borracha
  const osc = c.createOscillator()
  osc.type = 'sawtooth'
  osc.frequency.value = 30
  const lfo = c.createOscillator()
  lfo.frequency.value = 7
  const lfoGain = c.createGain()
  lfoGain.gain.value = 6
  lfo.connect(lfoGain)
  lfoGain.connect(osc.frequency)
  const filter = c.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.value = 700
  filter.Q.value = 4
  const gain = c.createGain()
  gain.gain.value = 0
  osc.connect(filter)
  filter.connect(gain)
  gain.connect(out)
  osc.start()
  lfo.start()
  stretch = { osc, lfo, filter, gain }
  return stretch
}

function bandStretch(amount: number): void {
  withCtx((c, out) => {
    const a = clamp01(amount)
    if (a <= 0 && !stretch) return
    const s = ensureStretch(c, out)
    const t = c.currentTime
    s.gain.gain.setTargetAtTime(a > 0 ? 0.03 + a * 0.09 : 0, t, a > 0 ? 0.04 : 0.06)
    s.osc.frequency.setTargetAtTime(24 + a * 46, t, 0.05)
    s.filter.frequency.setTargetAtTime(500 + a * 1100, t, 0.05)
  })
}

function bandSettled(): void {
  withCtx((c, out) => {
    const t = c.currentTime + 0.005
    tone(c, out, 'sine', 260, t, 0.1, 0.18, 620, 0.004)
    tone(c, out, 'sine', 520, t + 0.05, 0.08, 0.05, 900)
  })
}

function makeOsc(c: AudioContext, type: OscillatorType, freq: number, detune: number, dest: AudioNode, level: number): OscillatorNode {
  const o = c.createOscillator()
  o.type = type
  o.frequency.value = freq
  o.detune.value = detune
  const g = c.createGain()
  g.gain.value = level
  o.connect(g)
  g.connect(dest)
  return o
}

function engineStart(): void {
  withCtx((c) => {
    if (!loopBus || !noiseBuf) return
    const t = c.currentTime
    if (loops) {
      loops.out.gain.setTargetAtTime(1, t, 0.1)
      return
    }
    const out = c.createGain()
    out.gain.setValueAtTime(0, t)
    out.gain.setTargetAtTime(1, t, 0.15)
    out.connect(loopBus)

    // Motor: serra + quadrada uma oitava abaixo -> passa-baixa
    const engFilter = c.createBiquadFilter()
    engFilter.type = 'lowpass'
    engFilter.frequency.value = 400
    engFilter.Q.value = 2
    const engGain = c.createGain()
    engGain.gain.value = 0.1
    engFilter.connect(engGain)
    engGain.connect(out)
    const engSaw = makeOsc(c, 'sawtooth', 45, 0, engFilter, 0.6)
    const engSq = makeOsc(c, 'square', 22.5, -7, engFilter, 0.35)

    // Pneus: ruído -> passa-banda; ronco de terra: ruído -> passa-baixa
    const noise = c.createBufferSource()
    noise.buffer = noiseBuf
    noise.loop = true
    const tireFilter = c.createBiquadFilter()
    tireFilter.type = 'bandpass'
    tireFilter.frequency.value = 1400
    tireFilter.Q.value = 6
    const tireGain = c.createGain()
    tireGain.gain.value = 0
    noise.connect(tireFilter)
    tireFilter.connect(tireGain)
    tireGain.connect(out)
    const rumbleFilter = c.createBiquadFilter()
    rumbleFilter.type = 'lowpass'
    rumbleFilter.frequency.value = 140
    rumbleFilter.Q.value = 0.7
    const rumbleGain = c.createGain()
    rumbleGain.gain.value = 0
    noise.connect(rumbleFilter)
    rumbleFilter.connect(rumbleGain)
    rumbleGain.connect(out)

    // Motor do rival
    const rivFilter = c.createBiquadFilter()
    rivFilter.type = 'lowpass'
    rivFilter.frequency.value = 700
    rivFilter.Q.value = 1
    const rivGain = c.createGain()
    rivGain.gain.value = 0
    rivFilter.connect(rivGain)
    rivGain.connect(out)
    const rivSaw = makeOsc(c, 'sawtooth', 55, 9, rivFilter, 0.6)
    const rivSq = makeOsc(c, 'square', 27.5, -5, rivFilter, 0.3)

    engSaw.start(t)
    engSq.start(t)
    rivSaw.start(t)
    rivSq.start(t)
    noise.start(t, Math.random() * 1.5)

    loops = { out, engSaw, engSq, engFilter, engGain, noise, tireFilter, tireGain, rumbleGain, rivSaw, rivSq, rivGain }
  })
}

function engineStop(): void {
  withCtx((c) => {
    const l = loops
    if (!l) return
    loops = null
    const t = c.currentTime
    l.out.gain.cancelScheduledValues(t)
    l.out.gain.setTargetAtTime(0, t, 0.12)
    const end = t + 0.7
    l.engSaw.stop(end)
    l.engSq.stop(end)
    l.rivSaw.stop(end)
    l.rivSq.stop(end)
    l.noise.stop(end)
    l.noise.onended = () => {
      try {
        l.out.disconnect()
      } catch {
        // ignora
      }
    }
  })
}

function updateEngine(frame: EngineFrame): void {
  const l = loops
  if (!ctx || !l) return
  try {
    const t = ctx.currentTime
    const rpm = clamp01(frame.rpm)
    const thr = clamp01(frame.throttle)
    const spd = clamp01(frame.speed)
    const slip = clamp01(frame.slip)
    const dirt = frame.surface === 'dirt'

    // Motor
    const f = 45 + rpm * 120 + spd * 40
    l.engSaw.frequency.setTargetAtTime(f, t, 0.03)
    l.engSq.frequency.setTargetAtTime(f * 0.5, t, 0.03)
    l.engFilter.frequency.setTargetAtTime(280 + thr * 900 + rpm * 700 + spd * 300, t, 0.05)
    l.engGain.gain.setTargetAtTime(0.09 + thr * 0.07 + spd * 0.03, t, 0.06)

    // Pneus
    const sl = slip * Math.sqrt(slip)
    if (dirt) {
      l.tireFilter.frequency.setTargetAtTime(500 + spd * 150, t, 0.08)
      l.tireFilter.Q.setTargetAtTime(1.1, t, 0.08)
      l.tireGain.gain.setTargetAtTime(sl * 0.22 * (0.4 + spd * 0.6), t, 0.05)
      l.rumbleGain.gain.setTargetAtTime(spd * 0.35, t, 0.1)
    } else {
      l.tireFilter.frequency.setTargetAtTime(1400 + slip * 250, t, 0.08)
      l.tireFilter.Q.setTargetAtTime(6, t, 0.08)
      l.tireGain.gain.setTargetAtTime(sl * 0.2 * (0.3 + spd * 0.7), t, 0.04)
      l.rumbleGain.gain.setTargetAtTime(spd * 0.06, t, 0.1)
    }

    // Rival
    const rf = 50 + clamp01(frame.rivalRpm) * 130
    l.rivSaw.frequency.setTargetAtTime(rf, t, 0.05)
    l.rivSq.frequency.setTargetAtTime(rf * 0.5, t, 0.05)
    l.rivGain.gain.setTargetAtTime(clamp01(frame.rivalProximity) * 0.07, t, 0.08)
  } catch {
    // silencioso
  }
}

function setPaused(p: boolean): void {
  paused = p
  withCtx((c) => {
    const t = c.currentTime
    if (loopBus) loopBus.gain.setTargetAtTime(p ? 0 : 1, t, p ? 0.05 : 0.12)
    if (p && stretch) stretch.gain.gain.setTargetAtTime(0, t, 0.05)
  })
}

export const audio = {
  unlock,
  setVolume,
  setMuted,
  ui,
  countdown,
  lap,
  finalLap,
  bestLap,
  finish,
  impact,
  bandBounce,
  bandStretch,
  bandSettled,
  engineStart,
  engineStop,
  updateEngine,
  setPaused,
}
