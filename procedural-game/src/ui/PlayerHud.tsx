import { useGame } from '../game/store'
import type { Level } from '../world/level'
import { RUN_FLOORS } from '../world/difficulty'
import { BossBar } from './BossBar'
import { CooldownMeter } from './CooldownMeter'
import { Minimap } from './Minimap'

/** HUD durante o jogo: mira com a recarga, vida, ouro, abates, minimapa e um flash a cada dano (vermelho) ou cura (verde). */
export function PlayerHud({ level }: { level: Level }) {
  const hp = useGame((s) => s.hp)
  const maxHp = useGame((s) => s.maxHp)
  const kills = useGame((s) => s.kills)
  const gold = useGame((s) => s.gold)
  const hits = useGame((s) => s.hits)
  const heals = useGame((s) => s.heals)
  const floor = useGame((s) => s.floor)
  const nearShop = useGame((s) => s.nearShop)
  return (
    <>
      {/* key = contador: cada dano (ou cura) remonta o flash e a animação CSS toca de novo. */}
      {hits > 0 && <div key={`h${hits}`} className="damage-flash" aria-hidden />}
      {heals > 0 && <div key={`c${heals}`} className="heal-flash" aria-hidden />}
      {/* key = andar: cada descida remonta o aviso e a animação toca de novo. */}
      <div key={`f${floor}`} className="floor-banner" aria-live="polite">
        Andar {floor} de {RUN_FLOORS}
        {level.final && <small>O Arquimago espera na sala de saída</small>}
      </div>
      <div className="crosshair" aria-hidden />
      {nearShop && (
        <div className="shop-prompt" aria-live="polite">
          <kbd>E</kbd> Loja
        </div>
      )}
      <CooldownMeter />
      <BossBar level={level} />
      <Minimap level={level} />
      <div className="player-stats">
        <div className="hp-bar" role="meter" aria-label="Vida" aria-valuenow={hp} aria-valuemin={0} aria-valuemax={maxHp}>
          <div className="hp-fill" style={{ width: `${(hp / maxHp) * 100}%` }} />
          <span>{hp}</span>
        </div>
        {/* key = ouro: cada coleta remonta o número e ele pulsa. */}
        <span key={`g${gold}`} className={gold > 0 ? 'gold bump' : 'gold'} aria-label="Ouro">
          <i aria-hidden />
          {gold}
        </span>
        <span className="kills">
          andar {floor}/{RUN_FLOORS} · abates {kills}
        </span>
      </div>
    </>
  )
}
