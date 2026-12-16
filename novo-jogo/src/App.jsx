import Game from './Game.jsx'
import WeaponViewer from './WeaponViewer.jsx'

// Roteamento mínimo, sem biblioteca: "/" é o jogo, "/weapon" é o visualizador da arma.
export default function App() {
  if (window.location.pathname.replace(/\/+$/, '') === '/weapon') {
    return <WeaponViewer />
  }
  return <Game />
}
