import { Canvas } from '@react-three/fiber'
import { Flag, Timer, Zap } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { audio } from '../../audio/audio'
import { useGame } from '../../game/store'
import { buildScenery } from '../../track/scenery'
import { Terrain } from '../../track/terrain'
import type { Track } from '../../track/types'
import { SettingsDialog } from '../../ui/SettingsDialog'
import { RaceSession } from '../session'
import { CameraRig } from './CameraRig'
import { CarModel } from './CarModel'
import { Hud } from './Hud'
import { Particles } from './Particles'
import { PauseDialog, ResultsDialog } from './RaceDialogs'
import { RaceLoop } from './RaceLoop'
import { SceneryView } from './SceneryView'
import { StartGantry, TrackView } from './TrackView'

type Toast = { text: string; kind: string; icon?: ReactNode } | null

/** Liga eventos da corrida a som e mensagens. */
function useRaceSession(track: Track, showToast: (t: Toast) => void) {
  const settings = useGame((s) => s.settings)
  const session = useMemo(
    () =>
      new RaceSession(track, {
        laps: settings.laps,
        opponents: settings.opponents,
        difficulty: settings.difficulty,
      }),
    // Configuração vale a partir da próxima corrida.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [track],
  )
  useEffect(() => {
    session.events = {
      countdown: (step) => audio.countdown(step),
      impact: (car, strength) => {
        const p = session.player
        const near = car.isPlayer ? 1 : Math.max(0, 1 - Math.hypot(car.x - p.x, car.z - p.z) / 40)
        if (near > 0) audio.impact(Math.min(1, (strength / 14) * near))
      },
      lap: (car, time, best, final) => {
        if (!car.isPlayer) return
        if (final) audio.finalLap()
        else if (best && car.lapsDone > 1) audio.bestLap()
        else audio.lap()
        showToast(
          final
            ? { text: 'Última volta!', kind: 'gold', icon: <Flag size={18} /> }
            : best && car.lapsDone > 1
              ? { text: `Volta mais rápida ${time.toFixed(2)}s`, kind: 'gold', icon: <Zap size={18} /> }
              : { text: `Volta ${car.lapsDone}: ${time.toFixed(2)}s`, kind: 'info', icon: <Timer size={18} /> },
        )
      },
      finish: (car, position) => {
        if (car.isPlayer) audio.finish(position)
      },
    }
    audio.unlock()
    audio.engineStart()
    return () => audio.engineStop()
  }, [session, showToast])
  return session
}

export function RaceScreen({ track }: { track: Track }) {
  const camera = useGame((s) => s.settings.camera)
  const [toast, setToast] = useState<Toast>(null)
  const toastTimer = useRef(0)
  const showToast = useMemo(
    () => (t: Toast) => {
      setToast(t)
      clearTimeout(toastTimer.current)
      toastTimer.current = window.setTimeout(() => setToast(null), 2400)
    },
    [],
  )
  const session = useRaceSession(track, showToast)
  const terrain = useMemo(() => new Terrain(track), [track])
  // Só em dev: permite inspecionar/teleportar pelo console (window.__race).
  if (import.meta.env.DEV) (window as unknown as { __race: RaceSession }).__race = session
  const scenery = useMemo(() => buildScenery(track, terrain), [track, terrain])
  const [paused, setPaused] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [finished, setFinished] = useState(false)
  useRaceKeys(session, paused, setPaused, finished)

  useEffect(() => {
    session.paused = paused
    audio.setPaused(paused)
  }, [paused, session])

  useEffect(() => {
    const id = setInterval(() => {
      if (session.phase === 'finished' && !finished) setTimeout(() => setFinished(true), 1800)
    }, 200)
    return () => clearInterval(id)
  }, [session, finished])

  return (
    <div className="screen">
      <Canvas shadows camera={{ fov: 50, near: 0.5, far: 1400 }} className="scene" dpr={[1, 2]}>
        <color attach="background" args={['#9cc9e6']} />
        <fog attach="fog" args={['#9cc9e6', 140, 520]} />
        <hemisphereLight args={['#dff1ff', '#5d7a3c', 0.95]} />
        <RaceLoop session={session} />
        <CameraRig session={session} mode={camera} />
        <TrackView track={track} terrain={terrain} />
        <StartGantry track={track} session={session} />
        <SceneryView scenery={scenery} />
        {session.cars.map((car) => (
          <CarModel key={car.id} car={car} />
        ))}
        <Particles session={session} />
      </Canvas>
      <Hud session={session} toast={toast} onPause={() => setPaused(true)} />
      {paused && !settingsOpen && (
        <PauseDialog onResume={() => setPaused(false)} onSettings={() => setSettingsOpen(true)} />
      )}
      {settingsOpen && <SettingsDialog onClose={() => setSettingsOpen(false)} />}
      {finished && <ResultsDialog session={session} />}
    </div>
  )
}

/** Esc/P pausa, R reposiciona, M muda o som. */
function useRaceKeys(session: RaceSession, paused: boolean, setPaused: (p: boolean) => void, finished: boolean) {
  const { settings, updateSettings } = useGame()
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat) return
      if ((e.code === 'Escape' || e.code === 'KeyP') && !finished) setPaused(!paused)
      else if (e.code === 'KeyR' && !paused && session.phase === 'racing') session.resetPlayer()
      else if (e.code === 'KeyM') updateSettings({ muted: !settings.muted })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [session, paused, setPaused, finished, settings.muted, updateSettings])
}
