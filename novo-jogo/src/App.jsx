import Game from './Game.jsx'
import WeaponViewer from './WeaponViewer.jsx'

// Roteamento mínimo, sem biblioteca: "/" é o jogo, "/weapon" é o visualizador da arma.
// No build de produção a base é "/novo-jogo/dist/", e o GitHub Pages não serve
// /novo-jogo/dist/weapon (cai no 404), então "#weapon" também abre o visualizador.
const base = import.meta.env.BASE_URL.replace(/\/+$/, '') // "" em dev, "/novo-jogo/dist" no build

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '')
  if (hash) return hash
  return window.location.pathname.replace(/\/+$/, '')
}

export default function App() {
  const route = currentRoute()
  if (route === `${base}/weapon` || route === '/weapon') {
    return <WeaponViewer />
  }
  return <Game />
}
