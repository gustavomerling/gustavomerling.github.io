---
name: feature
description: Inicia o próximo passo pequeno de desenvolvimento do novo-jogo (pasta novo-jogo/). Use sempre que o usuário digitar /feature ou pedir para avançar uma etapa do roadmap — escolhe o próximo item não marcado de novo-jogo/docs/ROADMAP.md (ou o indicado), planeja em poucas linhas, implementa só esse passo, valida build/lint e, quando muda algo visível, confere no servidor Vite do Gustavo (localhost:5173); sem commitar. O Gustavo valida; quando ele disser que validou (/fechar), o fechamento é feito pelo /fechar.
---

# /feature — um passo do novo-jogo

Objetivo: entregar **exatamente um passo pequeno e verificável** do MVP. O Gustavo valida o resultado antes de fechar (commit), então você implementa e para, sem commitar nem marcar o roadmap.

## Fluxo

1. **Ler o contexto** (sempre, antes de codar):
   - `novo-jogo/CLAUDE.md`
   - `novo-jogo/docs/GDD.md` (escopo e design)
   - `novo-jogo/docs/ROADMAP.md` (o primeiro item pendente é o próximo passo)
   - `novo-jogo/docs/DECISOES.md`
   - a estrutura real de `novo-jogo/` (o que já existe)
2. **Escolher o passo**:
   - Sem argumento: o primeiro item pendente do ROADMAP.
   - Com argumento (ex.: `/feature 2`): o item indicado.
   - Se o item for grande demais (vários sistemas, muitos arquivos), dividir em sub-passos no ROADMAP (ex.: `2a`, `2b`) e executar só o primeiro.
3. **Planejar em 4–6 linhas** antes de editar: objetivo, critérios de aceite verificáveis, arquivos a tocar, riscos. Se houver ambiguidade que mude o escopo ou o design, fazer **uma** pergunta objetiva antes de implementar.
4. **Implementar só esse passo**:
   - Não antecipar passos futuros.
   - Não refatorar áreas não relacionadas.
   - Dependências: só o necessário; avisar no resumo se adicionar.
   - Não commitar, não marcar `[x]` no ROADMAP, não mexer em `CHANGELOG.md` nem `GDD.md`. Isso é do `/fechar`.
5. **Validar o mínimo**:
   - Após a etapa 1 existirá `npm run build` e `npm run lint` dentro de `novo-jogo/`; rodar os dois e corrigir o que o próprio passo introduziu.
   - **Verificação visual** quando o passo muda algo visível: usar o servidor Vite do Gustavo em `http://localhost:5173` (ele fica aberto após a etapa 1). Se não estiver respondendo, avisar o Gustavo em vez de subir outro servidor por conta própria.
   - Para verificar, tirar screenshot headless (Playwright) de `http://localhost:5173`, salvar em `novo-jogo/screenshots/<etapa>-<nome>.png` (pasta ignorada pelo git), abrir o PNG e comparar com os critérios de aceite.
   - Para estados que dependem de interação (movimento, pointer lock, água, ferramenta), dirigir a página antes do print.
6. **Parar e reportar** em PT-BR, de forma curta:
   - o que mudou (arquivos principais),
   - critérios de aceite e como testar manualmente (URL, teclas),
   - resultado de build/lint,
   - para passos visuais: caminho do screenshot e o que foi observado,
   - lembrete: "quando validar, digite `/fechar`".

## Regras

- Um `/feature` = um passo. Se o trabalho crescer, parar no ponto consistente e propor dividir o restante no roadmap.
- Nunca commitar, dar push, reset ou descartar mudanças do Gustavo.
- Texto do jogo no idioma definido no GDD; identificadores e comentários em inglês.

## Ambiente (Windows)

- Em PowerShell, chamar `npm.cmd` (o `npm.ps1` pode ser bloqueado pela ExecutionPolicy).
- Scripts npm rodam dentro de `novo-jogo/`.
- Skill complementar: `/fechar`.
