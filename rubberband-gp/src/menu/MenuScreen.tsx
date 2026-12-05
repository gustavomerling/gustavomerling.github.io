import { Keyboard, Play, Settings } from 'lucide-react'
import { useState } from 'react'
import { useGame } from '../game/store'
import { Button } from '../ui/controls'
import { HelpDialog, SettingsDialog } from '../ui/SettingsDialog'
import { MenuArt } from './MenuArt'


export function MenuScreen() {
  const setScreen = useGame((s) => s.setScreen)
  const [dialog, setDialog] = useState<'settings' | 'help' | null>(null)
  return (
    <div className="screen menu">
      <MenuArt />
      <div className="menu__content">
        <p className="menu__kicker">Solte um elástico. Corra no que cair.</p>
        <h1 className="menu__title">
          Rubber<span>Band</span> GP
        </h1>
        <nav className="menu__nav">
          <Button variant="big" sound="confirm" icon={<Play size={22} />} onClick={() => setScreen('workshop')}>
            Nova corrida
          </Button>
          <Button icon={<Settings size={18} />} onClick={() => setDialog('settings')}>
            Configurações
          </Button>
          <Button icon={<Keyboard size={18} />} onClick={() => setDialog('help')}>
            Como jogar
          </Button>
        </nav>
      </div>
      <footer className="menu__footer">Pistas geradas por física de elástico · low-poly · Web Audio</footer>
      {dialog === 'settings' && <SettingsDialog onClose={() => setDialog(null)} />}
      {dialog === 'help' && <HelpDialog onClose={() => setDialog(null)} />}
    </div>
  )
}
