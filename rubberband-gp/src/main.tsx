import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { audio } from './audio/audio'
import { useGame } from './game/store'
import './index.css'

const { settings } = useGame.getState()
audio.setVolume(settings.volume)
audio.setMuted(settings.muted)
// O navegador só libera áudio depois de um gesto do usuário.
window.addEventListener('pointerdown', () => audio.unlock())
window.addEventListener('keydown', () => audio.unlock())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
