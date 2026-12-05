---
name: pages-release
description: Publica o Procedural FPS no GitHub Pages (build commitado em procedural-game/dist/). Use quando o usuário pedir para publicar, fazer deploy, subir no Pages ou gerar o build final.
---

# Publicar no Pages

1. `npm run check`. Erro → pare e conserte.
2. Confirme `base: '/procedural-game/dist/'` em `vite.config.ts` e que `dist/index.html` referencia `/procedural-game/dist/assets/...` (`grep -o 'src="[^"]*"' dist/index.html`).
3. Confirme que o `.gitignore` do projeto não ignora `dist/` (`git check-ignore dist` não imprime nada).
4. Rode `npm run preview` em segundo plano e verifique que http://localhost:4173/procedural-game/dist/ responde 200 e o JS carrega.
5. Mostre `git status` resumido (src + dist) e **pergunte** antes de commitar e de dar push no `master` — o push publica na hora.
6. Depois do push: a URL é https://gustavomerling.github.io/procedural-game/dist/ (o Pages leva ~1 min).
