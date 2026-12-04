// GitHub Pages não tem fallback de SPA: cada rota precisa do próprio index.html.
// Copia dist/index.html para as rotas do app (os assets usam caminho absoluto).
import { copyFileSync, mkdirSync } from 'node:fs'

const ROUTES = ['dev', 'dev/sandbox']
for (const r of ROUTES) {
  mkdirSync(`dist/${r}`, { recursive: true })
  copyFileSync('dist/index.html', `dist/${r}/index.html`)
}
console.log(`rotas do Pages: ${ROUTES.join(', ')}`)
