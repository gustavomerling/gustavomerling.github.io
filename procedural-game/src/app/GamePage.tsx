import { useEffect, useMemo } from 'react'
import { floorFromUrl, goldFromUrl, seedFromUrl, useGame } from '../game/store'
import { GameCanvas } from '../render/GameCanvas'
import { Hud } from '../ui/Hud'
import { generateLevel } from '../world/level'

/** Rota `#/jogo`: canvas + HUD. Cada entrada na rota começa uma run com a seed da URL (ou sorteada). */
export function GamePage() {
  const startRun = useGame((s) => s.startRun)
  const seed = useGame((s) => s.seed)
  const floor = useGame((s) => s.floor)
  useEffect(() => startRun(seedFromUrl(), floorFromUrl(), goldFromUrl()), [startRun])
  // Gerado uma vez por andar: o canvas desenha e colide, o HUD desenha o minimapa com os mesmos dados.
  const level = useMemo(() => generateLevel(seed, floor), [seed, floor])
  return (
    <main className="app">
      <GameCanvas level={level} />
      <Hud level={level} />
    </main>
  )
}
