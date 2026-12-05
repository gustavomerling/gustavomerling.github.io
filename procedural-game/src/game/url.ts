/**
 * Parâmetros de URL. As rotas usam hash (`#/jogo?seed=abc`) para funcionar no GitHub Pages
 * sem servidor; os parâmetros ficam depois do `?` dentro do hash. Links antigos com
 * `?seed=` antes do hash ainda valem como reserva.
 */

function hashQuery(): URLSearchParams {
  const hash = window.location.hash
  const at = hash.indexOf('?')
  return new URLSearchParams(at === -1 ? '' : hash.slice(at + 1))
}

export function urlParam(name: string): string | null {
  return hashQuery().get(name) ?? new URLSearchParams(window.location.search).get(name)
}

export function hasUrlParam(name: string): boolean {
  return urlParam(name) !== null
}

/** Troca um parâmetro sem criar entrada no histórico (o voltar do navegador continua indo para a home). */
export function replaceUrlParam(name: string, value: string): void {
  const hash = window.location.hash
  const at = hash.indexOf('?')
  const path = at === -1 ? hash : hash.slice(0, at)
  const params = hashQuery()
  params.set(name, value)
  window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${path}?${params}`)
}
