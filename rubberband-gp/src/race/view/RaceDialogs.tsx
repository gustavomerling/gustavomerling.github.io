import { Flag, House, Medal, Play, RotateCcw, Settings, Trophy } from 'lucide-react'
import { useGame } from '../../game/store'
import { Button } from '../../ui/controls'
import type { RaceSession } from '../session'
import { formatTime } from './Hud'

interface PauseProps {
  onResume: () => void
  onSettings: () => void
}

export function PauseDialog({ onResume, onSettings }: PauseProps) {
  const { restartRace, setScreen } = useGame()
  return (
    <div className="dialog-backdrop">
      <div className="dialog">
        <header className="dialog__head">
          <h2>Pausado</h2>
        </header>
        <section className="dialog__body pause__actions">
          <Button variant="big" icon={<Play size={20} />} sound="confirm" onClick={onResume}>
            Continuar
          </Button>
          <Button icon={<RotateCcw size={18} />} onClick={restartRace}>
            Reiniciar corrida
          </Button>
          <Button icon={<Settings size={18} />} onClick={onSettings}>
            Configurações
          </Button>
          <Button icon={<Flag size={18} />} sound="back" onClick={() => setScreen('workshop')}>
            Nova pista
          </Button>
          <Button icon={<House size={18} />} sound="back" onClick={() => setScreen('menu')}>
            Menu principal
          </Button>
        </section>
      </div>
    </div>
  )
}

const ORDINAL = ['1º', '2º', '3º', '4º', '5º', '6º']
const MEDAL = ['#f2c94c', '#c9ced6', '#d08a4e']

export function ResultsDialog({ session }: { session: RaceSession }) {
  const { restartRace, setScreen } = useGame()
  const rows = session.cars
    .map((car) => ({ car, time: session.estimatedFinish(car), done: car.finishTime !== null }))
    .sort((a, b) => a.time - b.time)
  const place = rows.findIndex((r) => r.car.isPlayer)
  const title = place === 0 ? 'Vitória!' : `Você terminou em ${ORDINAL[place]}`
  return (
    <div className="dialog-backdrop">
      <div className="dialog results">
        <header className="dialog__head">
          <h2 className="results__podium">
            {place < 3 ? <Trophy size={28} color={MEDAL[place]} /> : <Flag size={26} />} {title}
          </h2>
        </header>
        <section className="dialog__body">
          <table>
            <thead>
              <tr><th>Pos</th><th>Piloto</th><th>Melhor volta</th><th>Tempo</th></tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.car.id} className={r.car.isPlayer ? 'is-player' : ''}>
                  <td>{i < 3 ? <Medal size={16} color={MEDAL[i]} /> : ORDINAL[i]}</td>
                  <td>
                    <span className="dot" style={{ background: r.car.color, display: 'inline-block', marginRight: 8 }} />
                    {r.car.name}
                  </td>
                  <td>{formatTime(Math.min(...r.car.lapTimes))}</td>
                  <td>{r.done ? formatTime(r.time) : `~${formatTime(r.time)}`}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="results__actions">
            <Button variant="primary" icon={<RotateCcw size={18} />} sound="confirm" onClick={restartRace}>
              Correr de novo
            </Button>
            <Button icon={<Flag size={18} />} onClick={() => setScreen('workshop')}>
              Nova pista
            </Button>
            <Button icon={<House size={18} />} sound="back" onClick={() => setScreen('menu')}>
              Menu
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}
