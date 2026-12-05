import { Mountain, Pause, Route, TriangleAlert, Volume2, VolumeX } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useGame } from '../../game/store'
import { Button } from '../../ui/controls'
import { TrackMap } from '../../ui/TrackMap'
import type { RaceSession } from '../session'

export const formatTime = (t: number) => {
  if (!Number.isFinite(t)) return '--:--.--'
  const m = Math.floor(t / 60)
  const s = t - m * 60
  return `${m}:${s.toFixed(2).padStart(5, '0')}`
}

interface Snapshot {
  position: number
  lap: number
  time: number
  lapTime: number
  last: number
  best: number
  speed: number
  dirt: boolean
  wrongWay: boolean
  count: number | null
  standings: { id: number; name: string; color: string; player: boolean }[]
}

function snapshot(s: RaceSession): Snapshot {
  const p = s.player
  const order = s.standings()
  const countdown = s.clock < 3.6 ? Math.ceil(3.6 - s.clock) : s.clock < 4.4 ? 0 : null
  return {
    position: order.indexOf(p) + 1,
    lap: Math.min(s.config.laps, p.lapsDone + 1),
    time: p.finishTime ?? s.raceTime,
    lapTime: s.raceTime - p.lapStart,
    last: p.lapTimes[p.lapTimes.length - 1] ?? Infinity,
    best: s.bestLap,
    speed: Math.round(Math.abs(p.forward) * 3.6),
    dirt: p.surface === 'dirt',
    wrongWay: p.wrongWay > 1.2 && p.finishTime === null,
    count: countdown !== null && countdown <= 3 ? countdown : null,
    standings: order.map((c) => ({ id: c.id, name: c.name, color: c.color, player: c.isPlayer })),
  }
}

function useSnapshot(session: RaceSession): Snapshot {
  const [snap, setSnap] = useState(() => snapshot(session))
  useEffect(() => {
    const id = setInterval(() => setSnap(snapshot(session)), 66)
    return () => clearInterval(id)
  }, [session])
  return snap
}

/** Minimapa: carros atualizados direto no SVG a cada frame (sem re-render). */
function Minimap({ session }: { session: RaceSession }) {
  const dots = useRef<(SVGCircleElement | null)[]>([])
  useEffect(() => {
    let raf = 0
    const loop = () => {
      session.cars.forEach((c, i) => {
        const el = dots.current[i]
        if (el) {
          el.setAttribute('cx', c.x.toFixed(1))
          el.setAttribute('cy', c.z.toFixed(1))
        }
      })
      raf = requestAnimationFrame(loop)
    }
    loop()
    return () => cancelAnimationFrame(raf)
  }, [session])
  return (
    <div className="hud__map hud-box">
      <TrackMap track={session.track} width={9}>
        {session.cars.map((c, i) => (
          <circle
            key={c.id}
            ref={(el) => void (dots.current[i] = el)}
            r={c.isPlayer ? 13 : 9}
            fill={c.color}
            stroke={c.isPlayer ? '#fff' : '#11151c'}
            strokeWidth={c.isPlayer ? 4 : 3}
          />
        ))}
      </TrackMap>
    </div>
  )
}

interface HudProps {
  session: RaceSession
  toast: { text: string; kind: string; icon?: ReactNode } | null
  onPause: () => void
}

export function Hud({ session, toast, onPause }: HudProps) {
  const s = useSnapshot(session)
  const { settings, updateSettings } = useGame()
  const total = session.cars.length
  return (
    <div className="hud">
      <div className="hud__left">
        <div className="hud__stat hud-box">
          <small>Posição</small>
          <strong>{s.position}<em>/{total}</em></strong>
        </div>
        <div className="hud__stat hud-box">
          <small>Volta</small>
          <strong>{s.lap}<em>/{session.config.laps}</em></strong>
        </div>
      </div>
      {total > 1 && (
        <div className="hud__standings hud-box">
          <ol>
            {s.standings.map((c, i) => (
              <li key={c.id} className={c.player ? 'is-player' : ''}>
                <b>{i + 1}</b>
                <span className="dot" style={{ background: c.color }} />
                {c.name}
              </li>
            ))}
          </ol>
        </div>
      )}
      <div className="hud__times hud-box">
        <div className="hud__clock">{formatTime(s.time)}</div>
        <div className="hud__sub">
          <span>Volta <b>{formatTime(s.lapTime)}</b></span>
          <span>Última <b>{formatTime(s.last)}</b></span>
          <span>Melhor <b>{formatTime(s.best)}</b></span>
        </div>
      </div>
      <div className="hud__actions">
        <Button
          icon={settings.muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          aria-label="Som"
          sound="toggle"
          onClick={() => updateSettings({ muted: !settings.muted })}
        />
        <Button icon={<Pause size={18} />} aria-label="Pausar" onClick={onPause} />
      </div>
      <div className="hud__speed hud-box">
        <strong>{s.speed}</strong>
        <small>KM/H</small>
        <span className="hud__surface">
          {s.dirt ? <Mountain size={14} /> : <Route size={14} />} {s.dirt ? 'Terra' : 'Asfalto'}
        </span>
      </div>
      <Minimap session={session} />
      <div className="hud__center">
        {s.count !== null && (
          <div key={s.count} className={`countdown ${s.count === 0 ? 'countdown--go' : ''}`}>
            {s.count === 0 ? 'JÁ!' : s.count}
          </div>
        )}
        {s.wrongWay && (
          <div className="toast toast--warn">
            <TriangleAlert size={18} /> Contramão! Aperte R
          </div>
        )}
        {toast && !s.wrongWay && s.count === null && (
          <div key={toast.text} className={`toast toast--${toast.kind}`}>
            {toast.icon} {toast.text}
          </div>
        )}
      </div>
      <div className="hud__hint">
        <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> dirigir · <kbd>Espaço</kbd> drift · <kbd>R</kbd> voltar à pista · <kbd>Esc</kbd> pausa
      </div>
    </div>
  )
}
