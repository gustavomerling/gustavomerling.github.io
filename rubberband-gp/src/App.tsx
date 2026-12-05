import { useGame } from './game/store'
import { MenuScreen } from './menu/MenuScreen'
import { RaceScreen } from './race/view/RaceScreen'
import { WorkshopScreen } from './workshop/WorkshopScreen'

export default function App() {
  const screen = useGame((s) => s.screen)
  const track = useGame((s) => s.track)
  const raceKey = useGame((s) => s.raceKey)
  if (screen === 'race' && track) return <RaceScreen key={raceKey} track={track} />
  if (screen === 'workshop') return <WorkshopScreen />
  return <MenuScreen />
}
