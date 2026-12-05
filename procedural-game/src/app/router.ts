import { useEffect, useState } from 'react'

/**
 * Roteador mínimo por hash: `#/jogo?seed=abc` → 'jogo'. Hash funciona no GitHub Pages
 * sem configurar 404 nem servidor. Vazio = home.
 */
function currentPath(): string {
  const hash = window.location.hash.replace(/^#\/?/, '')
  const at = hash.indexOf('?')
  return at === -1 ? hash : hash.slice(0, at)
}

/** Link antigo `?debug=dungeon` vira a rota do visualizador, mantendo a seed. */
function migrateLegacyUrl(): void {
  const params = new URLSearchParams(window.location.search)
  if (params.get('debug') !== 'dungeon' || window.location.hash) return
  const seed = params.get('seed')
  window.history.replaceState(null, '', `${window.location.pathname}#/masmorra${seed ? `?seed=${seed}` : ''}`)
}

export function useRoutePath(): string {
  const [path, setPath] = useState(() => {
    migrateLegacyUrl()
    return currentPath()
  })
  useEffect(() => {
    const onChange = () => setPath(currentPath())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return path
}

export function routeHref(path: string): string {
  return path ? `#/${path}` : '#/'
}
