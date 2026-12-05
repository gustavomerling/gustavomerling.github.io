import { ArrowLeft, Dices, Flag, Hand, LoaderCircle, Mountain, Route, Shuffle } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import type { Vector3 } from 'three'
import { useGame } from '../game/store'
import { requestTrack } from '../track/trackClient'
import type { SurfaceMode } from '../track/types'
import { Button, Segmented, Slider } from '../ui/controls'
import { TrackMap } from '../ui/TrackMap'
import { WorkshopScene } from './WorkshopScene'

const SURFACES: { value: SurfaceMode; label: string; icon: ReactNode }[] = [
  { value: 'asphalt', label: 'Asfalto', icon: <Route size={16} /> },
  { value: 'dirt', label: 'Terra', icon: <Mountain size={16} /> },
  { value: 'mixed', label: 'Misto', icon: <Shuffle size={16} /> },
]

/** Gera a pista no worker sempre que o elástico parar ou as opções mudarem. */
function useTrackBuilder(band: Vector3[] | null) {
  const { settings, drop, setTrack } = useGame()
  const [building, setBuilding] = useState(false)
  const request = useRef(0)
  useEffect(() => {
    if (!band) return
    const id = ++request.current
    setBuilding(true)
    const timer = setTimeout(() => {
      requestTrack(band, { maxCurves: settings.maxCurves, surfaceMode: settings.surface, seed: drop.seed }).then(
        (track) => {
          if (id !== request.current) return
          setTrack(track)
          setBuilding(false)
        },
      )
    }, 120)
    return () => clearTimeout(timer)
  }, [band, settings.maxCurves, settings.surface, drop.seed, setTrack])
  return building
}

export function WorkshopScreen() {
  const { settings, updateSettings, drop, newDrop, track, setTrack, setScreen, startRace } = useGame()
  const [band, setBand] = useState<Vector3[] | null>(null)
  const building = useTrackBuilder(band)

  const onSettled = useCallback((points: Vector3[]) => setBand(points), [])
  const onMoving = useCallback(() => {
    setBand(null)
    setTrack(null)
  }, [setTrack])

  const bridges = track?.crossings.length ?? 0
  const status = !band ? 'O elástico está se mexendo…' : building || !track ? 'Desenhando a pista…' : 'Pista pronta!'

  return (
    <div className="screen workshop">
      <WorkshopScene seed={drop.seed} dropKey={drop.key} length={settings.bandLength} onSettled={onSettled} onMoving={onMoving} />

      <header className="topbar">
        <Button icon={<ArrowLeft size={18} />} sound="back" onClick={() => setScreen('menu')}>
          Menu
        </Button>
        <h1 className="topbar__title">Oficina de pistas</h1>
        <span className="topbar__hint">
          <Hand size={16} /> Agarre o elástico com o mouse para balançar e arremessar
        </span>
      </header>

      <aside className="panel panel--left">
        <h2>Elástico</h2>
        <Button variant="primary" icon={<Dices size={18} />} onClick={newDrop}>
          Jogar outro elástico
        </Button>
        <Slider
          label="Tamanho"
          min={30}
          max={90}
          value={settings.bandLength}
          format={(v) => `${v} cm`}
          onChange={(v) => updateSettings({ bandLength: v })}
        />
        <Slider
          label="Fidelidade"
          min={10}
          max={160}
          value={settings.maxCurves}
          format={(v) => `${v} pts`}
          onChange={(v) => updateSettings({ maxCurves: v })}
        />
        <p className="panel__note">
          Mais pontos = traçado mais fiel ao elástico (a linha vermelha no mapa). Cruzamentos viram pontes e passagens por baixo.
        </p>
      </aside>

      <aside className="panel panel--right">
        <h2>Pista</h2>
        <div className="preview">
          {track && !building ? (
            <TrackMap track={track} className="preview__map" width={10} band={band ?? undefined} />
          ) : (
            <div className="preview__empty">
              <LoaderCircle className="spin" size={28} />
            </div>
          )}
        </div>
        <p className={`status ${track && !building ? 'status--ok' : ''}`}>{status}</p>
        {track && (
          <dl className="stats">
            <div><dt>Extensão</dt><dd>{Math.round(track.length)} m</dd></div>
            <div><dt>Pontes</dt><dd>{bridges}</dd></div>
            <div><dt>Voltas</dt><dd>{settings.laps}</dd></div>
          </dl>
        )}
        <Segmented options={SURFACES} value={settings.surface} onChange={(v) => updateSettings({ surface: v })} />
        <Slider label="Voltas" min={1} max={9} value={settings.laps} onChange={(v) => updateSettings({ laps: v })} />
        <Slider
          label="Rivais"
          min={0}
          max={5}
          value={settings.opponents}
          onChange={(v) => updateSettings({ opponents: v })}
        />
        <Button
          variant="big"
          sound="confirm"
          icon={<Flag size={20} />}
          disabled={!track || building}
          onClick={startRace}
        >
          Correr nesta pista
        </Button>
      </aside>
    </div>
  )
}
