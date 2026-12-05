# Dungeon

Jogo 3D de blocos em primeira pessoa, com cara de Daggerfall: render em 200 px de altura, texturas procedurais e sombras de voxel.

- Jogar (sandbox): https://gustavomerling.github.io/dungeon/dist/dev/sandbox/
- Biblioteca de assets: https://gustavomerling.github.io/dungeon/dist/dev/

## Rodar

```
npm install
npm run dev      # http://localhost:5173/dungeon/dist/dev/sandbox
npm run build    # gera dist/ (commitado: o GitHub Pages serve direto daqui)
```

O build copia o `index.html` para cada rota (`dev/`, `dev/sandbox/`), porque o GitHub Pages não tem fallback de SPA.

Em volta da casa: bosque (leste), colinas (sul), lago com píer (oeste) e rio com ponte (norte). A água reflete o mundo e faz ondas onde se pisa.

## Controles do sandbox

- WASD anda, Shift corre, Espaço pula, mouse olha. Esc solta o mouse.
- Q alterna entre jogo e ferramentas.
- **Jogo**
  - 1–5 ou a roda escolhem a hotbar; I abre o inventário.
  - LMB ataca: espada em combo de 3; arco segurando para puxar; cajado segurando para 3 bolas de fogo.
  - RMB levanta o escudo; com ele levantado, LMB empurra.
  - E usa ou pega (porta, assento, objeto, flecha). Sem nada na mira, troca escudo por tocha.
  - M cria um monstro aleatório.
- **Ferramentas**
  - 1–6 escolhem: construir, pintar, prop, móvel, objeto, árvore (aleatória).
  - Tab abre o catálogo; Z desfaz.
- F fullbright, V noclip, R respawn.
- O liga/desliga o som; - e = mudam o volume. Todo som é sintetizado (WebAudio), começa no primeiro clique.
- Vida e vigor (canto inferior esquerdo): correr, nadar e atacar gastam vigor; monstros, quedas altas e ficar sem ar embaixo d'água tiram vida. Morrendo, renasce no início. Perto de fogueira acesa a vida volta mais rápido.
- Caixotes, barris, pilhas de caixotes, feno, espantalho e potes quebram com espada, flecha ou bola de fogo (inflamáveis pegam fogo) e às vezes soltam objetos.
- Escada de mão (móvel): encoste e ande para a frente para subir, para trás para descer.
- N troca o clima (limpo → nublado → chuva → tempestade); ele também muda sozinho com o tempo. [ e ] pulam 2 horas.

## Estrutura

- `src/engine`: renderer retrô, sombras de voxel, luzes, materiais, entrada, espelho.
- `src/world`: blocos, móveis, objetos, props, monstros, corpo do jogador.
- `src/assets`: texturas, móveis, objetos, sprites, personagens, monstros e equipamentos procedurais.
- `src/game`: inventário, combate (efeitos, projéteis, armas) e ícones.
- `src/dev`: biblioteca de assets e sandbox.
