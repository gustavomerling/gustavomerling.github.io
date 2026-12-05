import { create } from 'zustand'
import { audio } from '../audio/audio'
import type { Difficulty } from '../race/ai'
import type { SurfaceMode, Track } from '../track/types'

export type Screen = 'menu' | 'workshop' | 'race'
export type CameraMode = 'autorama' | 'chase'

export interface Settings {
  volume: number
  muted: boolean
  camera: CameraMode
  difficulty: Difficulty
  opponents: number
  laps: number
  surface: SurfaceMode
  bandLength: number
  maxCurves: number
}

const DEFAULTS: Settings = {
  volume: 0.7,
  muted: false,
  camera: 'autorama',
  difficulty: 'normal',
  opponents: 3,
  laps: 3,
  surface: 'asphalt',
  bandLength: 60,
  maxCurves: 100,
}

const STORAGE_KEY = 'rubberband-gp:settings:v2'

function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? { ...DEFAULTS, ...JSON.parse(raw) } : DEFAULTS
  } catch {
    return DEFAULTS
  }
}

export interface DropConfig {
  seed: number
  /** Incrementa a cada soltura, mesmo com a mesma seed. */
  key: number
}

interface GameState {
  screen: Screen
  settings: Settings
  drop: DropConfig
  /** Pista pronta para correr (escala real). */
  track: Track | null
  /** Muda para reiniciar a corrida na mesma pista. */
  raceKey: number
  setScreen: (screen: Screen) => void
  updateSettings: (patch: Partial<Settings>) => void
  newDrop: () => void
  setTrack: (track: Track | null) => void
  startRace: () => void
  restartRace: () => void
}

const randomSeed = () => Math.floor(Math.random() * 2_147_483_647)

export const useGame = create<GameState>((set, get) => ({
  screen: 'menu',
  settings: loadSettings(),
  drop: { seed: randomSeed(), key: 0 },
  track: null,
  raceKey: 0,
  setScreen: (screen) => set({ screen }),
  updateSettings: (patch) => {
    const settings = { ...get().settings, ...patch }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    audio.setVolume(settings.volume)
    audio.setMuted(settings.muted)
    set({ settings })
  },
  newDrop: () => set((s) => ({ drop: { seed: randomSeed(), key: s.drop.key + 1 }, track: null })),
  setTrack: (track) => set({ track }),
  startRace: () => set((s) => ({ screen: 'race', raceKey: s.raceKey + 1 })),
  restartRace: () => set((s) => ({ raceKey: s.raceKey + 1 })),
}))
