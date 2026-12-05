import { useGame } from '../game/store'
import { nextCost, UPGRADES, upgradeLevel, type Upgrade } from '../game/upgrades'
import { closeShop } from './shopKeys'
import { statLines, TARGET_TITLE } from './upgradeText'

function Pips({ level, max }: { level: number; max: number }) {
  return (
    <span className="pips" aria-label={`nível ${level} de ${max}`}>
      {Array.from({ length: max }, (_, i) => (
        <i key={i} className={i < level ? 'on' : undefined} />
      ))}
    </span>
  )
}

function UpgradeCard({ upgrade }: { upgrade: Upgrade }) {
  const levels = useGame((s) => s.upgrades)
  const gold = useGame((s) => s.gold)
  const buy = useGame((s) => s.buyUpgrade)
  const level = upgradeLevel(levels, upgrade.id)
  const cost = nextCost(upgrade, level)
  return (
    <li className="upgrade">
      <header>
        <strong>{upgrade.name}</strong>
        <Pips level={level} max={upgrade.costs.length} />
      </header>
      <p>{upgrade.description}</p>
      <ul className="stat-lines">
        {statLines(upgrade, levels).map((line) => (
          <li key={line.key}>
            {line.label} {line.from}
            {line.to && <b> → {line.to}</b>}
          </li>
        ))}
      </ul>
      <button type="button" disabled={cost === null || cost > gold} onClick={() => buy(upgrade.id)}>
        {cost === null ? 'Máximo' : `Comprar · ${cost}`}
      </button>
    </li>
  )
}

const TARGETS = ['fireball', 'shield'] as const

/** Tela da loja: upgrades da bola de fogo e do escudo (`UPGRADES`), comprados com o ouro da run. */
export function ShopScreen() {
  const gold = useGame((s) => s.gold)
  return (
    <div className="overlay shop">
      <h1>Loja</h1>
      <p className="shop-gold gold">
        <i aria-hidden />
        {gold}
      </p>
      <div className="shop-columns">
        {TARGETS.map((target) => (
          <section key={target}>
            <h2>{TARGET_TITLE[target]}</h2>
            <ul className="upgrades">
              {UPGRADES.filter((u) => u.target === target).map((u) => (
                <UpgradeCard key={u.id} upgrade={u} />
              ))}
            </ul>
          </section>
        ))}
      </div>
      <button type="button" onClick={() => closeShop(true)}>
        Voltar ao jogo
      </button>
      <p className="hint">E volta ao jogo · Esc fecha · upgrades valem até o fim da run</p>
    </div>
  )
}
