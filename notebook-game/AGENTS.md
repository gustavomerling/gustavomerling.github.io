# Caixa sem remetente (notebook-game)

Jogo de investigação em primeira pessoa. React + Vite + TypeScript + React Three Fiber + Rapier + Zustand.
Agora: apartamento, corredor e recepção em 3D (WASD + mouse + Shift, E para interagir, C celular) e o loop diário completo:
caixa e bilhete (dia 1) → café → trabalho no notebook → iFood → investigação → dormir → próximo dia.
Os notebooks rodam um sistema operacional em 640 × 360 (rota `/os` para prévia): Planilha (minigame de trabalho), Arquivos, Notas, Terminal, E-mail e Ajustes; perfil trabalho (limpo) e herdado (bagunçado, liberado pela senha do bilhete).
A rota `/3d` abre o visualizador de assets 3D (móveis e itens, um por vez, com órbita do mouse). A rota `/mobile` abre o sistema operacional mobile (preview 360 × 640).
Menu principal com captura de nome, seleção de dificuldade (Fácil, Normal, Difícil, Mestre) e geração procedural da história: vilão, profissão, motivos, método, cúmplice, pista falsa, localização e prova decisiva. O nome do jogador personaliza o bilhete e os e-mails de trabalho.

## Para onde ir (leia só o que a tarefa pedir)
| Assunto | Documento |
|---|---|
| Ideia do jogo, loop, mistério, visual VHS, stack completa | `docs/design.html` (documento de design original) |
| Pastas, módulos, como as peças conversam | `docs/ARCHITECTURE.md` |
| Plantas, coordenadas do mundo, andares, elevador | `docs/WORLD.md` |
| Controles, interação (E), jogador | `docs/CONTROLS.md` |
| Servidor dev, HMR, build, prints | `docs/WORKFLOW.md` |

## Regras
- Nada de arquivo monolítico: um componente por responsabilidade, peças reutilizáveis (`world/parts`, `world/furniture`).
- Arquivos `.tsx` exportam só componentes (HMR do React). Dados e lógica em `.ts`.
- Estado global no Zustand em fatias (`src/game/slices/`). Estado por quadro (posição do jogador) fica fora do React (`player/playerBridge.ts`).
- Texto visível em português. Sem emoji: ícones vêm do `lucide-react`.
- Nunca derrubar o `npm run dev` do usuário (porta 5220). Para testes próprios: `npx vite --port 5221 --strictPort --bypass-lock`, conferindo antes se já está no ar.
- O usuário testa o visual. Prints só com `/print` ou quando ele pedir.
- `AGENTS.md` é cópia idêntica deste arquivo: ao mudar um, copie para o outro.

## Skills
`/feature` (algo novo), `/fix` (ajuste), `/fechar` (usuário testou: documentar e commitar), `/print` (tirar prints do localhost).
