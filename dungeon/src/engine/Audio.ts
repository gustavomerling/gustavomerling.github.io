/**
 * Áudio procedural (WebAudio): nenhum arquivo, tudo sintetizado na hora a
 * partir de ruído (branco/marrom) e osciladores, com filtro e envelope.
 *
 * - Sons pontuais ("one-shot"): fonte → filtro → envelope → pan → barramento.
 *   Fontes do WebAudio são descartáveis por definição; o que é reaproveitado são
 *   os buffers de ruído (gerados uma vez) e os barramentos. Há um teto de vozes
 *   simultâneas: acima dele o som novo é ignorado.
 * - Ambiente (chuva, vento, crepitar de chamas): laços contínuos criados uma vez,
 *   só o ganho/filtro mudam por quadro.
 * - O AudioContext só nasce no primeiro gesto do usuário (regra dos navegadores).
 */
import * as THREE from 'three'

/** Chão sob os pés (decide o timbre do passo). */
export type StepSurface = 'grass' | 'dirt' | 'stone' | 'wood' | 'water' | 'sand'
/** Do que é feito o que foi atingido. */
export type HitMaterial = 'wood' | 'stone' | 'plant' | 'flesh' | 'other' | 'metal'

type NoiseKind = 'white' | 'brown'

interface NoiseOpts {
  buf?: NoiseKind
  type: BiquadFilterType
  /** Frequência do filtro no início e (opcional) no fim. */
  f: number
  f1?: number
  q?: number
  /** Ataque e queda (s). */
  a: number
  d: number
  g: number
  rate?: number
  delay?: number
}

interface ToneOpts {
  type: OscillatorType
  f: number
  f1?: number
  a: number
  d: number
  g: number
  delay?: number
  /** Filtro passa-baixa opcional (Hz). */
  lp?: number
  /** Tremolo (Hz) e profundidade 0..1 (rosnado). */
  trem?: number
  tremDepth?: number
}

/** Onde e quão longe se ouve um som. */
interface Spot {
  at?: THREE.Vector3
  /** Alcance (m): além disso não toca. */
  range?: number
}

/** Estado do ambiente lido do jogo a cada quadro. */
export interface AmbienceState {
  /** Chuva 0..1. */
  rain: number
  /** Vento (m/s, ~0..3). */
  wind: number
  /** 0 = céu aberto .. 1 = sob telhado (abafa chuva e vento). */
  indoor: number
  /** Distância até a chama mais perto (m). */
  flameDistance: number
  /** Câmera embaixo d'água (abafa tudo). */
  underwater: boolean
}

const MAX_VOICES = 28
const rnd = (a: number, b: number) => a + Math.random() * (b - a)

export class GameAudio {
  /** Volume geral 0..1. */
  volume = 0.7
  muted = false

  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private sfx: GainNode | null = null
  private amb: GainNode | null = null
  private muffle: BiquadFilterNode | null = null
  private buffers: Record<NoiseKind | 'crackle', AudioBuffer> | null = null
  private loops: {
    rainGain: GainNode
    rainFilter: BiquadFilterNode
    windGain: GainNode
    windFilter: BiquadFilterNode
    crackleGain: GainNode
  } | null = null
  private voices = 0
  private readonly listener = new THREE.Vector3()
  private yaw = 0
  private windPhase = 0
  private readonly onGesture = () => this.unlock()

  constructor() {
    // Primeiro gesto do usuário libera o áudio
    window.addEventListener('pointerdown', this.onGesture, true)
    window.addEventListener('keydown', this.onGesture, true)
  }

  /** Já está tocando? (o contexto existe e está rodando) */
  get ready() {
    return this.ctx?.state === 'running'
  }

  /** Cria/retoma o AudioContext (chamar num gesto do usuário). */
  unlock() {
    if (!this.ctx) {
      const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!Ctor) return
      const ctx = new Ctor()
      this.ctx = ctx
      this.muffle = ctx.createBiquadFilter()
      this.muffle.type = 'lowpass'
      this.muffle.frequency.value = 20000
      this.muffle.connect(ctx.destination)
      this.master = ctx.createGain()
      this.master.gain.value = this.muted ? 0 : this.volume
      this.master.connect(this.muffle)
      this.sfx = ctx.createGain()
      this.sfx.connect(this.master)
      this.amb = ctx.createGain()
      this.amb.connect(this.master)
      this.buffers = { white: makeWhite(ctx), brown: makeBrown(ctx), crackle: makeCrackle(ctx) }
      this.startLoops()
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume()
  }

  setVolume(v: number) {
    this.volume = Math.max(0, Math.min(1, v))
    this.applyVolume()
  }

  toggleMute() {
    this.muted = !this.muted
    this.applyVolume()
    return this.muted
  }

  private applyVolume() {
    if (!this.ctx || !this.master) return
    this.master.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.05)
  }

  /** Posição e direção de quem ouve (câmera): pan e distância dos sons. */
  setListener(pos: THREE.Vector3, yaw: number) {
    this.listener.copy(pos)
    this.yaw = yaw
  }

  // ------------------------------------------------------------ ambiente

  private startLoops() {
    const ctx = this.ctx!
    const b = this.buffers!
    const loop = (buf: AudioBuffer) => {
      const s = ctx.createBufferSource()
      s.buffer = buf
      s.loop = true
      s.start(0, Math.random() * buf.duration)
      return s
    }
    // Chuva: ruído branco sem graves nem agudos extremos
    const rain = loop(b.white)
    const rainHp = ctx.createBiquadFilter()
    rainHp.type = 'highpass'
    rainHp.frequency.value = 500
    const rainFilter = ctx.createBiquadFilter()
    rainFilter.type = 'lowpass'
    rainFilter.frequency.value = 7000
    const rainGain = ctx.createGain()
    rainGain.gain.value = 0
    rain.connect(rainHp).connect(rainFilter).connect(rainGain).connect(this.amb!)
    // Vento: ruído marrom numa banda que sobe e desce com as rajadas
    const wind = loop(b.brown)
    const windFilter = ctx.createBiquadFilter()
    windFilter.type = 'bandpass'
    windFilter.frequency.value = 400
    windFilter.Q.value = 0.8
    const windGain = ctx.createGain()
    windGain.gain.value = 0
    wind.connect(windFilter).connect(windGain).connect(this.amb!)
    // Crepitar: buffer de estalos em laço, ganho pela distância da chama
    const crackle = loop(b.crackle)
    const crackleGain = ctx.createGain()
    crackleGain.gain.value = 0
    crackle.connect(crackleGain).connect(this.amb!)
    this.loops = { rainGain, rainFilter, windGain, windFilter, crackleGain }
  }

  /** Atualiza o ambiente (uma vez por quadro). */
  updateAmbience(dt: number, s: AmbienceState) {
    const ctx = this.ctx
    const l = this.loops
    if (!ctx || !l) return
    const t = ctx.currentTime
    const open = 1 - s.indoor * 0.75
    l.rainGain.gain.setTargetAtTime(s.rain * 0.22 * open, t, 0.3)
    l.rainFilter.frequency.setTargetAtTime(s.indoor > 0.5 ? 1600 : 7000, t, 0.4)
    this.windPhase += dt * (0.3 + s.wind * 0.25)
    const gust = 0.5 + 0.5 * Math.sin(this.windPhase) * Math.sin(this.windPhase * 0.37 + 1)
    l.windGain.gain.setTargetAtTime(Math.min(0.3, s.wind * 0.07 * (0.6 + gust * 0.6)) * open, t, 0.4)
    l.windFilter.frequency.setTargetAtTime(250 + s.wind * 140 + gust * 300, t, 0.5)
    const fk = Math.max(0, 1 - s.flameDistance / 7)
    l.crackleGain.gain.setTargetAtTime(fk * fk * 0.5, t, 0.2)
    this.muffle!.frequency.setTargetAtTime(s.underwater ? 500 : 20000, t, 0.08)
  }

  // ------------------------------------------------------------ blocos básicos

  /** Ganho e pan de um som na posição dada; null = longe demais / sem voz livre. */
  private route(spot: Spot | undefined, gain: number): AudioNode | null {
    const ctx = this.ctx
    if (!ctx || ctx.state !== 'running' || this.muted || this.voices >= MAX_VOICES) return null
    let g = gain
    let pan = 0
    if (spot?.at) {
      const range = spot.range ?? 25
      const dx = spot.at.x - this.listener.x
      const dy = spot.at.y - this.listener.y
      const dz = spot.at.z - this.listener.z
      const d = Math.sqrt(dx * dx + dy * dy + dz * dz)
      if (d > range) return null
      const k = 1 - d / range
      g *= k * k
      if (d > 0.3) pan = ((dx * Math.cos(this.yaw) - dz * Math.sin(this.yaw)) / d) * 0.85
    }
    if (g < 0.003) return null
    const out = ctx.createGain()
    out.gain.value = g
    if (pan !== 0) {
      const p = ctx.createStereoPanner()
      p.pan.value = pan
      out.connect(p).connect(this.sfx!)
    } else out.connect(this.sfx!)
    return out
  }

  private track(node: AudioScheduledSourceNode) {
    this.voices++
    node.onended = () => {
      this.voices--
    }
  }

  private noise(o: NoiseOpts, out: AudioNode) {
    const ctx = this.ctx!
    const t = ctx.currentTime + (o.delay ?? 0)
    const src = ctx.createBufferSource()
    src.buffer = this.buffers![o.buf ?? 'white']
    src.playbackRate.value = o.rate ?? 1
    const filter = ctx.createBiquadFilter()
    filter.type = o.type
    filter.frequency.setValueAtTime(o.f, t)
    if (o.f1) filter.frequency.exponentialRampToValueAtTime(o.f1, t + o.a + o.d)
    filter.Q.value = o.q ?? 1
    const env = ctx.createGain()
    env.gain.setValueAtTime(0.0001, t)
    env.gain.linearRampToValueAtTime(o.g, t + o.a)
    env.gain.exponentialRampToValueAtTime(0.0001, t + o.a + o.d)
    src.connect(filter).connect(env).connect(out)
    src.start(t, Math.random() * 1.5)
    src.stop(t + o.a + o.d + 0.05)
    this.track(src)
  }

  private tone(o: ToneOpts, out: AudioNode) {
    const ctx = this.ctx!
    const t = ctx.currentTime + (o.delay ?? 0)
    const end = t + o.a + o.d
    const osc = ctx.createOscillator()
    osc.type = o.type
    osc.frequency.setValueAtTime(o.f, t)
    if (o.f1) osc.frequency.exponentialRampToValueAtTime(o.f1, end)
    const env = ctx.createGain()
    env.gain.setValueAtTime(0.0001, t)
    env.gain.linearRampToValueAtTime(o.g, t + o.a)
    env.gain.exponentialRampToValueAtTime(0.0001, end)
    let node: AudioNode = osc
    if (o.lp) {
      const f = ctx.createBiquadFilter()
      f.type = 'lowpass'
      f.frequency.value = o.lp
      node = node.connect(f)
    }
    if (o.trem) {
      // Tremolo: um LFO mexe no ganho (rosnado "gargarejado")
      const trem = ctx.createGain()
      trem.gain.value = 1 - (o.tremDepth ?? 0.5)
      const lfo = ctx.createOscillator()
      lfo.frequency.value = o.trem
      const depth = ctx.createGain()
      depth.gain.value = o.tremDepth ?? 0.5
      lfo.connect(depth).connect(trem.gain)
      lfo.start(t)
      lfo.stop(end + 0.05)
      node = node.connect(trem)
    }
    node.connect(env).connect(out)
    osc.start(t)
    osc.stop(end + 0.05)
    this.track(osc)
  }

  // ------------------------------------------------------------ sons do jogo

  /** Passo conforme o chão; correndo é mais forte. */
  footstep(surface: StepSurface, run = false, spot?: Spot) {
    const out = this.route(spot, run ? 1.25 : 0.9)
    if (!out) return
    const v = rnd(0.88, 1.12)
    switch (surface) {
      case 'grass':
        this.noise({ type: 'bandpass', f: 2600 * v, q: 0.7, a: 0.006, d: 0.11, g: 0.22 }, out)
        this.noise({ buf: 'brown', type: 'lowpass', f: 300, a: 0.004, d: 0.06, g: 0.25 }, out)
        break
      case 'dirt':
        this.noise({ type: 'lowpass', f: 900 * v, a: 0.004, d: 0.09, g: 0.35 }, out)
        this.noise({ buf: 'brown', type: 'lowpass', f: 250, a: 0.003, d: 0.07, g: 0.3 }, out)
        break
      case 'sand':
        this.noise({ type: 'highpass', f: 2500 * v, a: 0.015, d: 0.12, g: 0.14 }, out)
        this.noise({ buf: 'brown', type: 'lowpass', f: 300, a: 0.004, d: 0.06, g: 0.2 }, out)
        break
      case 'stone':
        this.noise({ type: 'bandpass', f: 1900 * v, q: 1.6, a: 0.002, d: 0.05, g: 0.3 }, out)
        this.tone({ type: 'sine', f: 130 * v, f1: 70, a: 0.002, d: 0.06, g: 0.22 }, out)
        break
      case 'wood':
        this.tone({ type: 'triangle', f: 190 * v, f1: 110, a: 0.002, d: 0.1, g: 0.3 }, out)
        this.noise({ type: 'bandpass', f: 900 * v, q: 1.2, a: 0.002, d: 0.05, g: 0.16 }, out)
        break
      case 'water':
        this.noise({ type: 'bandpass', f: 1400 * v, f1: 450, q: 0.9, a: 0.01, d: 0.25, g: 0.3 }, out)
        this.tone({ type: 'sine', f: 420 * v, f1: 900, a: 0.005, d: 0.07, g: 0.07 }, out)
        break
    }
  }

  /** Braçada nadando. */
  swimStroke() {
    const out = this.route(undefined, 0.8)
    if (!out) return
    this.noise({ type: 'bandpass', f: 1000, f1: 450, q: 0.8, a: 0.08, d: 0.32, g: 0.22 }, out)
    this.tone({ type: 'sine', f: 300, f1: 650, a: 0.01, d: 0.09, g: 0.05, delay: 0.1 }, out)
  }

  /** Respingo (entrar na água, objeto caindo nela). */
  splash(strength = 1, spot?: Spot) {
    const out = this.route(spot, Math.min(1.4, 0.5 + strength * 0.5))
    if (!out) return
    this.noise({ type: 'bandpass', f: 1800, f1: 350, q: 0.7, a: 0.008, d: 0.25 + strength * 0.25, g: 0.5 }, out)
    this.noise({ buf: 'brown', type: 'lowpass', f: 400, a: 0.005, d: 0.25, g: 0.45 }, out)
    for (let i = 0; i < 3; i++) this.tone({ type: 'sine', f: rnd(500, 900), f1: rnd(1000, 1600), a: 0.003, d: 0.05, g: 0.05, delay: rnd(0.05, 0.3) }, out)
  }

  /** Espada cortando o ar. */
  swing(heavy = false) {
    const out = this.route(undefined, heavy ? 1 : 0.8)
    if (!out) return
    this.noise({ type: 'bandpass', f: heavy ? 300 : 450, f1: heavy ? 1800 : 2600, q: 1.4, a: heavy ? 0.08 : 0.05, d: 0.12, g: 0.35 }, out)
  }

  /** Golpe acertando algo. */
  hit(material: HitMaterial, spot?: Spot, strength = 1) {
    const out = this.route(spot, 0.6 + strength * 0.4)
    if (!out) return
    switch (material) {
      case 'wood':
        this.tone({ type: 'triangle', f: rnd(200, 250), f1: 120, a: 0.002, d: 0.14, g: 0.4 }, out)
        this.noise({ type: 'bandpass', f: 700, q: 1.3, a: 0.002, d: 0.09, g: 0.3 }, out)
        break
      case 'stone':
      case 'metal':
        // Tinido: parciais não harmônicos + estalo
        for (const [f, g] of [[1350, 0.12], [2210, 0.08], [3170, 0.05]] as const)
          this.tone({ type: 'sine', f: f * rnd(0.95, 1.05), a: 0.001, d: material === 'metal' ? 0.5 : 0.22, g }, out)
        this.noise({ type: 'highpass', f: 2500, a: 0.001, d: 0.05, g: 0.25 }, out)
        break
      case 'flesh':
        this.noise({ buf: 'brown', type: 'lowpass', f: 500, a: 0.004, d: 0.13, g: 0.6 }, out)
        this.tone({ type: 'sine', f: 95, f1: 60, a: 0.003, d: 0.1, g: 0.3 }, out)
        break
      case 'plant':
        this.noise({ type: 'highpass', f: 1800, a: 0.01, d: 0.18, g: 0.25 }, out)
        break
      default:
        this.noise({ type: 'bandpass', f: 500, q: 1, a: 0.003, d: 0.08, g: 0.35 }, out)
    }
  }

  /** Escudo aparando um golpe. */
  block(spot?: Spot) {
    this.hit('metal', spot, 1)
    const out = this.route(spot, 0.8)
    if (out) this.noise({ buf: 'brown', type: 'lowpass', f: 300, a: 0.002, d: 0.12, g: 0.5 }, out)
  }

  /** Corda do arco soltando. */
  bowTwang(power = 1) {
    const out = this.route(undefined, 0.6 + power * 0.4)
    if (!out) return
    this.tone({ type: 'triangle', f: 120, f1: 92, a: 0.002, d: 0.32, g: 0.3 }, out)
    this.tone({ type: 'sine', f: 240, f1: 190, a: 0.002, d: 0.18, g: 0.12 }, out)
    this.noise({ type: 'bandpass', f: 3200, q: 2, a: 0.001, d: 0.04, g: 0.2 }, out)
    this.noise({ type: 'bandpass', f: 1200, f1: 3000, q: 1.5, a: 0.02, d: 0.15, g: 0.08 * power, delay: 0.02 }, out)
  }

  /** Bola de fogo saindo do cajado. */
  fireCast(triple = false) {
    const out = this.route(undefined, triple ? 1 : 0.8)
    if (!out) return
    this.noise({ type: 'bandpass', f: 250, f1: 1400, q: 0.9, a: 0.12, d: 0.4, g: 0.35 }, out)
    this.noise({ buf: 'brown', type: 'lowpass', f: 250, a: 0.05, d: 0.45, g: 0.4 }, out)
  }

  /** Explosão (bola de fogo). */
  explosion(spot?: Spot) {
    const out = this.route({ range: 60, ...spot }, 1.3)
    if (!out) return
    this.noise({ buf: 'brown', type: 'lowpass', f: 700, f1: 70, a: 0.004, d: 1.3, g: 1 }, out)
    this.noise({ type: 'bandpass', f: 1000, f1: 300, q: 0.6, a: 0.002, d: 0.35, g: 0.45 }, out)
    this.tone({ type: 'sine', f: 70, f1: 28, a: 0.003, d: 0.6, g: 0.6 }, out)
  }

  /** Chiado de fogo apagando na água. */
  hiss(spot?: Spot) {
    const out = this.route(spot, 0.8)
    if (out) this.noise({ type: 'highpass', f: 3000, f1: 5000, a: 0.02, d: 0.9, g: 0.25 }, out)
  }

  /** Fogo pegando (fogueira acesa, caixote em chamas). */
  ignite(spot?: Spot) {
    const out = this.route(spot, 0.9)
    if (!out) return
    this.noise({ type: 'bandpass', f: 600, f1: 2800, q: 0.8, a: 0.1, d: 0.5, g: 0.3 }, out)
    this.noise({ buf: 'brown', type: 'lowpass', f: 300, a: 0.1, d: 0.6, g: 0.3 }, out)
  }

  /** Rangido de dobradiça (porta, baú, portão). */
  creak(spot?: Spot, open = true) {
    const out = this.route(spot, 0.8)
    if (!out) return
    const f0 = open ? rnd(120, 150) : rnd(170, 200)
    const f1 = open ? rnd(180, 230) : rnd(110, 130)
    // Serrilhado num passa-banda estreito = madeira rangendo; tremolo = trepidação
    this.tone({ type: 'sawtooth', f: f0, f1, a: 0.04, d: 0.45, g: 0.12, lp: 1400, trem: rnd(22, 30), tremDepth: 0.6 }, out)
    this.tone({ type: 'sawtooth', f: f0 * 2.01, f1: f1 * 2, a: 0.04, d: 0.35, g: 0.04, lp: 2200, trem: 26, tremDepth: 0.7 }, out)
    if (!open) this.tone({ type: 'sine', f: 95, f1: 60, a: 0.002, d: 0.12, g: 0.35, delay: 0.42 }, out)
  }

  /** Trovão: atraso pela distância (s) e intensidade 0..1. */
  thunder(delay = 1, intensity = 1) {
    const out = this.route(undefined, 0.6 + intensity * 0.6)
    if (!out) return
    const close = delay < 0.8
    if (close) this.noise({ type: 'highpass', f: 1200, a: 0.002, d: 0.3, g: 0.5, delay }, out)
    this.noise({ buf: 'brown', type: 'lowpass', f: close ? 500 : 260, f1: 50, a: 0.08, d: 3.5 + Math.random(), g: 0.9, delay }, out)
    // Ribombos que rolam depois do estrondo
    for (let i = 0; i < 3; i++)
      this.noise({ buf: 'brown', type: 'lowpass', f: rnd(150, 300), f1: 50, a: rnd(0.1, 0.4), d: rnd(1, 2), g: rnd(0.3, 0.6), delay: delay + rnd(0.3, 2) }, out)
  }

  /** Rosnado de monstro; `size` ~ 0,4..2 deixa mais grave. */
  growl(spot?: Spot, size = 1, angry = false) {
    const out = this.route({ range: 30, ...spot }, angry ? 1 : 0.7)
    if (!out) return
    const f = Math.max(35, 110 / Math.max(0.4, size)) * rnd(0.9, 1.1)
    const d = angry ? 0.45 : rnd(0.6, 1)
    this.tone({ type: 'sawtooth', f, f1: f * 0.8, a: 0.08, d, g: 0.3, lp: 700, trem: rnd(14, 22), tremDepth: 0.7 }, out)
    this.noise({ buf: 'brown', type: 'bandpass', f: f * 4, q: 2, a: 0.08, d, g: 0.25 }, out)
  }

  /** Monstro levando golpe. */
  monsterHurt(spot?: Spot, size = 1) {
    const out = this.route(spot, 0.8)
    if (!out) return
    const f = 260 / Math.max(0.4, size)
    this.tone({ type: 'sawtooth', f, f1: f * 0.5, a: 0.01, d: 0.22, g: 0.22, lp: 1500 }, out)
  }

  /** Jogador ferido. */
  playerHurt() {
    const out = this.route(undefined, 1)
    if (!out) return
    this.noise({ buf: 'brown', type: 'lowpass', f: 600, a: 0.003, d: 0.15, g: 0.6 }, out)
    this.tone({ type: 'sawtooth', f: 170, f1: 95, a: 0.01, d: 0.22, g: 0.14, lp: 900 }, out)
  }

  /** Morte do jogador. */
  death() {
    const out = this.route(undefined, 1)
    if (!out) return
    this.tone({ type: 'sawtooth', f: 180, f1: 45, a: 0.02, d: 1.6, g: 0.2, lp: 700 }, out)
    this.noise({ buf: 'brown', type: 'lowpass', f: 300, f1: 60, a: 0.01, d: 1.2, g: 0.5 }, out)
  }

  /** Tomando fôlego ao sair da água depois de muito tempo submerso. */
  gasp() {
    const out = this.route(undefined, 0.6)
    if (out) this.noise({ type: 'bandpass', f: 1200, f1: 2200, q: 1, a: 0.05, d: 0.35, g: 0.3 }, out)
  }

  /** Pegou algo (flecha, objeto). */
  pickup() {
    const out = this.route(undefined, 0.6)
    if (!out) return
    this.tone({ type: 'square', f: 660, f1: 990, a: 0.002, d: 0.07, g: 0.07, lp: 3000 }, out)
    this.tone({ type: 'square', f: 1320, a: 0.002, d: 0.09, g: 0.05, lp: 3000, delay: 0.06 }, out)
  }

  /** Arremesso. */
  throwSound() {
    const out = this.route(undefined, 0.6)
    if (out) this.noise({ type: 'bandpass', f: 500, f1: 1500, q: 1, a: 0.04, d: 0.12, g: 0.3 }, out)
  }

  /** Objeto batendo no chão (quique). */
  thud(strength = 1, material: HitMaterial = 'other', spot?: Spot) {
    const out = this.route(spot, Math.min(1, 0.3 + strength * 0.3))
    if (!out) return
    if (material === 'stone' || material === 'metal') this.tone({ type: 'sine', f: rnd(900, 1500), a: 0.001, d: 0.12, g: 0.08 }, out)
    this.noise({ buf: 'brown', type: 'lowpass', f: 400, a: 0.002, d: 0.08, g: 0.4 }, out)
  }

  /** Quebrar: madeira (caixote, barril) estala e lasca; barro (pote) estilhaça. */
  shatter(material: 'wood' | 'clay', spot?: Spot) {
    const out = this.route(spot, 1)
    if (!out) return
    if (material === 'wood') {
      this.noise({ type: 'bandpass', f: 1100, q: 0.8, a: 0.002, d: 0.3, g: 0.5 }, out)
      this.noise({ buf: 'brown', type: 'lowpass', f: 350, a: 0.002, d: 0.2, g: 0.5 }, out)
      for (let i = 0; i < 5; i++) this.tone({ type: 'triangle', f: rnd(180, 400), f1: 100, a: 0.001, d: rnd(0.05, 0.12), g: 0.18, delay: rnd(0, 0.25) }, out)
    } else {
      this.noise({ type: 'highpass', f: 2200, a: 0.001, d: 0.25, g: 0.4 }, out)
      for (let i = 0; i < 7; i++) this.tone({ type: 'sine', f: rnd(1800, 4200), a: 0.001, d: rnd(0.04, 0.1), g: 0.08, delay: rnd(0, 0.2) }, out)
    }
  }

  dispose() {
    window.removeEventListener('pointerdown', this.onGesture, true)
    window.removeEventListener('keydown', this.onGesture, true)
    void this.ctx?.close()
    this.ctx = null
    this.loops = null
  }
}

// ------------------------------------------------------------ buffers de ruído (gerados uma vez)

function makeWhite(ctx: AudioContext) {
  const len = ctx.sampleRate * 2
  const buf = ctx.createBuffer(1, len, ctx.sampleRate)
  const d = buf.getChannelData(0)
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1
  return buf
}

/** Ruído marrom (integral do branco): grave, para trovão, vento, impacto. */
function makeBrown(ctx: AudioContext) {
  const len = ctx.sampleRate * 3
  const buf = ctx.createBuffer(1, len, ctx.sampleRate)
  const d = buf.getChannelData(0)
  let last = 0
  for (let i = 0; i < len; i++) {
    last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02
    d[i] = last * 3.5
  }
  return buf
}

/** Crepitar de chama: estalos esparsos de tamanhos variados sobre um chiado baixo. */
function makeCrackle(ctx: AudioContext) {
  const sr = ctx.sampleRate
  const len = sr * 4
  const buf = ctx.createBuffer(1, len, sr)
  const d = buf.getChannelData(0)
  let last = 0
  for (let i = 0; i < len; i++) {
    last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02
    d[i] = last * 0.6
  }
  // ~30 estalos por segundo, a maioria pequenos; uns poucos "pops" de lenha
  const n = 120
  for (let k = 0; k < n; k++) {
    const at = Math.floor(Math.random() * (len - sr * 0.03))
    const big = Math.random() < 0.08
    const amp = big ? 0.9 : 0.15 + Math.random() ** 3 * 0.5
    const dur = Math.floor(sr * (big ? 0.02 : 0.002 + Math.random() * 0.006))
    for (let i = 0; i < dur; i++) d[at + i] += (Math.random() * 2 - 1) * amp * Math.exp((-i / dur) * 5)
  }
  return buf
}
