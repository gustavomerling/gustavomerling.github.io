import { useCallback, useEffect, useState } from 'react'
import type { DamageSource } from '../game/combat'
import { useGame, type DeathSummary, type RunSummary } from '../game/store'
import { RUN_FLOORS } from '../world/difficulty'
import { resumeGame } from './browserGuard'

/** Espera antes de aceitar o restart: quem terminou segurando o clique não pula o resumo sem querer (ms). */
const ARM_DELAY = 600

const CAUSE_LABEL: Record<DamageSource, string> = {
  caster: 'Projétil de um conjurador',
  boss: 'Magia do Arquimago',
  pit: 'Queda na lava',
}

function formatTime(seconds: number): string {
  const s = Math.floor(seconds)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

/** Seed nova e mouse travado de novo no mesmo gesto: do resumo ao jogo sem passar pelo menu. */
function restart() {
  useGame.getState().newSeed()
  resumeGame()
}

function useRestartKey(armed: boolean, onRestart: () => void) {
  useEffect(() => {
    if (!armed) return
    const down = (e: KeyboardEvent) => {
      if (e.code !== 'KeyR' && e.code !== 'Enter' && e.code !== 'Space') return
      // Sem isso, Enter/Espaço com o botão focado clicariam nele também: duas seeds seguidas.
      e.preventDefault()
      onRestart()
    }
    window.addEventListener('keydown', down)
    return () => window.removeEventListener('keydown', down)
  }, [armed, onRestart])
}

type Props = { summary: RunSummary; death?: DeathSummary }

/**
 * Fim da run: morte (com `death`: causa) ou vitória (chefe derrotado). Resumo (andar, abates, ouro, tempo
 * da run inteira) e restart com seed nova em um clique ou tecla.
 */
export function RunEndScreen({ summary, death }: Props) {
  const [armed, setArmed] = useState(false)
  useEffect(() => {
    const id = window.setTimeout(() => setArmed(true), ARM_DELAY)
    return () => window.clearTimeout(id)
  }, [])
  const onRestart = useCallback(() => restart(), [])
  useRestartKey(armed, onRestart)
  return (
    <div className={death ? 'overlay death' : 'overlay victory'}>
      <h1>{death ? 'Você morreu' : 'Vitória!'}</h1>
      {!death && <p className="hint">O Arquimago caiu. A masmorra é sua.</p>}
      <dl className="death-summary">
        {death && <dt>Causa</dt>}
        {death && <dd>{death.cause ? CAUSE_LABEL[death.cause] : 'Desconhecida'}</dd>}
        <dt>Andar</dt>
        <dd>
          {summary.floor} de {RUN_FLOORS}
        </dd>
        <dt>Abates</dt>
        <dd>{summary.kills}</dd>
        <dt>Ouro</dt>
        <dd>{summary.gold}</dd>
        <dt>Tempo</dt>
        <dd>{formatTime(summary.time)}</dd>
      </dl>
      <button type="button" disabled={!armed} onClick={onRestart}>
        {death ? 'Jogar de novo' : 'Nova run'}
      </button>
      <p className="hint">R, Enter ou Espaço · seed nova a cada run · seed do andar {summary.seed}</p>
    </div>
  )
}
