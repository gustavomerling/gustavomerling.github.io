# Deploy (GitHub Pages)

O repositório `gustavomerling.github.io` é servido direto da branch `master`, sem GitHub Actions. Por isso o build é **commitado**:

- `vite.config.ts` tem `base: '/procedural-game/dist/'`.
- `npm run build` gera `dist/`; o `.gitignore` deste projeto não ignora `dist/`.
- URL pública: https://gustavomerling.github.io/procedural-game/dist/

## Publicar

1. `npm run check` (lint + testes + build) sem erros.
2. `npm run preview` e abrir http://localhost:4173/procedural-game/dist/ para conferir.
3. Commitar `src/` + `dist/` juntos e dar push no `master`.

Arquivos de `public/` precisam ser referenciados com caminho relativo (`./arquivo`) ou via `import.meta.env.BASE_URL`, nunca com `/arquivo`.
