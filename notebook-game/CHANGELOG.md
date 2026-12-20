# Changelog — Cadeia de Descobertas

## [19/12/2026] - Feature: Conexões entre Descobertas e Mapa em Abas

### Implementado
- **Chaves ligando uma descoberta à outra** (`linkNodes` e `linkMasterLocks` em `src/game/discovery.ts`)
  - Carta → senha do notebook libera os nós "Desbloqueado"
  - E-mail/mensagem → senha escondida libera o arquivo escondido
  - Nota/arquivo → senha escondida libera um app trancado (Instagram, Facebook ou site de encontros)
  - Foto → data da foto libera a busca no Maps, que revela o local
  - Mestre → mais senhas (agenda, terminal, banco, mensagens arquivadas, backup, Drive) e a data do evento libera o histórico de viagens
  - B.O. depende de todas as descobertas
- **Mapa de conexões** (`src/game/connections.ts` + `src/ui/menu/DiscoveryGraph.tsx`)
  - Layout em colunas, setas coloridas por tipo de chave (senha, data, B.O.)
  - Clicar num nó mostra o que o libera, o que ele libera e as informações reveladas
- **Abas na Cadeia de Descobertas:** Conexões (mapa) e Detalhes (acordeões)
- **Ícones das fontes** trocados de emoji para `lucide-react` (`discoveryIcons.ts`)

### Arquivos Criados
- `src/game/connections.ts`
- `src/ui/menu/DiscoveryGraph.tsx`
- `src/ui/menu/DiscoveryDetails.tsx`
- `src/ui/menu/discoveryIcons.ts`

### Arquivos Modificados
- `src/game/discovery.ts` — campos de conexão e ligação das chaves
- `src/ui/menu/StoryPreview.tsx` — abas Conexões e Detalhes
- `src/styles/menu.css` — estilos das abas, do grafo e do painel de detalhe
- `docs/ARCHITECTURE.md` — cadeia de descobertas e mapa de conexões

---

## [19/12/2024] - Feature: Personalização com Nome do Jogador + Comando `noroutine`

### Implementado
- **Captura do nome do jogador com persistência**
  - Tela inicial pergunta o nome antes do menu principal
  - Nome salvo em `localStorage` (chave: `notebook-game-player-name`)
  - Bilhete personalizado: "{Nome},\nSe esta caixa chegou até você..."
  - E-mails de trabalho personalizados: "Bom dia, {Nome}."
  - Botão "Limpar dados" no menu (canto inferior direito) remove o nome e recarrega

- **Comando `noroutine` para uso livre dos notebooks**
  - Digite `'` para abrir console, depois `noroutine` para ativar
  - Permite usar notebooks fora da rotina (facilita testes e exploração)
  - Notebooks sempre disponíveis quando ativado

### Arquivos Criados
- `src/ui/menu/NameEntry.tsx` — Tela de entrada de nome

### Arquivos Modificados
- `src/game/slices/menu.ts` — Estado `playerName`, persistência em `localStorage`, função `clearGameData()`
- `src/game/slices/console.ts` — Comando `noroutine` e flag `noroutine`
- `src/ui/menu/MainMenu.tsx` — Botão "Limpar dados"
- `src/ui/menu/Menu.tsx` — Exibe `NameEntry` quando nome não está salvo
- `src/os/data/mail.ts` — Função `getMailbox(profile, playerName)` que substitui `{name}` nos e-mails
- `src/os/apps/MailApp.tsx` — Usa `getMailbox` para e-mails personalizados
- `src/world/routine/labels.ts` — Notebooks verificam `noroutine` antes da fase
- `src/styles/menu.css` — Estilos `.name-entry`, `.name-entry-form`, `.name-entry-input`, `.menu-btn-clear`
- `docs/ARCHITECTURE.md` — Documentado fluxo de captura de nome e comando `noroutine`
- `docs/CONTROLS.md` — Documentado comando `noroutine`
- `AGENTS.md` — Atualizada descrição do menu

---

## [19/12/2024] - Fix: Concordância de Gênero nos Relacionamentos

### Corrigido
- **Relacionamentos agora respeitam o gênero do remetente:**
  - Remetentes masculinos recebem: irmão, primo, melhor amigo, ex-namorado, vizinho
  - Remetentes femininas recebem: irmã, prima, melhor amiga, ex-namorada, vizinha
  - Elimina erros como "Ana (ex-namorado)" ou "Lucas (melhor amiga)"

### Arquivos Modificados
- `src/game/story.ts` — Array `RELATIONSHIPS` separado por gênero (male/female)

---

## [19/12/2026] - Feature: Sistema de Cadeia de Descobertas

### Implementado
- **Sistema completo de descobertas organizadas em accordions expansíveis**
  - 17 tipos de fonte (carta, e-mail, Maps, Uber, banco, calendário, foto, terminal, etc.)
  - Visualização com ícones, badges de acesso e conteúdo completo
  - Primeira descoberta (carta) e última (B.O.) abertas por padrão

### Variações Procedurais
- **Modo Fácil:** 2 variações (e-mail OU nota)
- **Modo Normal:** 2 variações (e-mail+notas OU mensagem+arquivo)
- **Modo Difícil:** 3 variações completas de apps/sites
- **Modo Mestre:** 2 variações completas com 5+ fontes diferentes
- 4 variações de texto para a carta
- 2-3 variações para cada tipo de e-mail/mensagem

### Correções de Português
- ✅ Concordância verbal corrigida ("Vou deixou" → "Vou fazer o que for preciso")
- ✅ Sistema de gêneros (meu/minha correto): "Henrique Salles, **meu** psicólogo"
- ✅ Profissões com gênero: contador/contadora, advogado/advogada, etc.

### Melhorias
- **Fotos com coordenadas GPS:** Metadados mostram coordenadas (-23.5505, -46.6333) ao invés do local legível
  - Jogador precisa usar Maps para descobrir o local real
- **Descoberta do parentesco:** 3 variações (foto impressa, bilhete ou contato do WhatsApp)
  - Revela relação: irmão, primo, vizinho, ex-namorada, etc.
- **Sublinhados em amarelo:** Informações importantes destacadas (`__texto__`)
- **Boletim com destaques:** Todas as respostas sublinhadas no B.O. final
- **Motivos em texto orgânico:** "dinheiro, chantagem e ciúme" (não mais lista numerada)

### Arquivos Criados
- `src/game/discovery.ts` — Sistema completo de descobertas
- `docs/APPS_SITES.md` — Mapeamento apps reais → fictícios (futuro)
- `docs/features/cadeia-descobertas.md` — Documentação inicial
- `docs/features/cadeia-descobertas-v2.md` — Variações implementadas
- `docs/features/cadeia-descobertas-v3.md` — Correções finais

### Arquivos Modificados
- `src/game/story.ts` — Gêneros, profissões, coordenadas
- `src/ui/menu/StoryPreview.tsx` — Accordions e sublinhados
- `src/styles/menu.css` — Estilos dos accordions

### Total de Descobertas por Dificuldade
- **Fácil:** 3 descobertas (carta + parentesco + culpado)
- **Normal:** 5 descobertas (+ motivos)
- **Difícil:** 9 descobertas (+ data, coordenadas, método, cúmplice)
- **Mestre:** 14 descobertas (+ pista falsa, localização atual, prova decisiva, extras)

### Próximos Passos
- [ ] Implementar apps funcionais no OS (Maps com coordenadas, Uber, banco, etc.)
- [ ] Sistema de coleta de pistas durante gameplay
- [ ] Interface de preenchimento do B.O. App
- [ ] Substituir nomes reais por fictícios do universo do jogo
