# Changelog — Cadeia de Descobertas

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
