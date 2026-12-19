# Feature: Cadeia de Descobertas

**Status:** ✅ Implementado  
**Data:** 19/12/2026  
**Arquivos principais:**
- `src/game/discovery.ts` (tipos e geração)
- `src/game/story.ts` (integração)
- `src/ui/menu/StoryPreview.tsx` (visualização)
- `src/styles/menu.css` (estilos dos accordions)

---

## Objetivo

Transformar a história gerada (antes um bloco de texto único) em uma **cadeia estruturada de descobertas**, onde cada informação tem:
- **Origem clara:** onde é encontrada (app, site, arquivo)
- **Nível de acesso:** se é público, precisa desbloquear, investigar ou é oculto
- **Conteúdo completo:** o que o jogador verá ao encontrar aquela pista

---

## Estrutura

Cada descoberta (`DiscoveryNode`) tem:

```typescript
{
  id: string;              // Identificador único
  title: string;           // Título curto (ex: "Carta da caixa")
  source: SourceType;      // Tipo (email, maps, uber, bank, etc.)
  access: AccessLevel;     // Nível de acesso (public, unlocked, search, hidden, final)
  location: string;        // Onde é encontrado (ex: "Gmail", "Google Maps")
  reveals: string[];       // Lista de informações reveladas
  content: string;         // Conteúdo completo (texto formatado)
  unlocks?: string[];      // IDs das descobertas que esta desbloqueia (futuro)
}
```

---

## Tipos de Fonte

17 tipos diferentes de fonte (definidos em `SourceType`):

| Tipo | Ícone | Exemplo | Uso |
|------|-------|---------|-----|
| `letter` | ✉ | Carta da caixa | Sempre público, primeira pista |
| `email` | 📧 | Gmail | E-mails do remetente |
| `message` | 💬 | WhatsApp | Mensagens de texto |
| `maps` | 🗺 | Google Maps | Histórico de localização |
| `calendar` | 📅 | Google Calendar | Eventos e reuniões |
| `browser` | 🔍 | Chrome | Histórico de navegação |
| `social` | 📱 | Twitter/X | Posts e rumores |
| `bank` | 💳 | Banco | Extrato e transferências |
| `uber` | 🚗 | Uber/99 | Histórico de corridas |
| `file` | 📄 | Arquivos | Documentos locais |
| `note` | 📝 | Bloco de Notas | Notas pessoais |
| `terminal` | ⌨ | Terminal | Histórico de comandos |
| `photo` | 📷 | Galeria | Fotos (definido, não usado ainda) |
| `cloud` | ☁ | Drive/Dropbox | Arquivos na nuvem (definido, não usado ainda) |
| `forum` | 🌐 | ForumBR | Discussões online (definido, não usado ainda) |
| `site` | 🔗 | Sites genéricos | Notícias e páginas (definido, não usado ainda) |
| `boApp` | 🚔 | B.O. App | Resolução final |

---

## Níveis de Acesso

| Nível | Badge | Descrição |
|-------|-------|-----------|
| `public` | Público | Visível imediatamente (carta) |
| `unlocked` | Desbloqueado | Requer senha do notebook |
| `search` | Investigar | Requer busca ativa no sistema |
| `hidden` | Oculto | Requer descobrir senha/arquivo oculto |
| `final` | Resolução | B.O. App (preenchimento final) |

---

## Por Dificuldade

### Fácil (2 descobertas)
1. **Carta da caixa** (public) → Senha do notebook
2. **E-mail inicial** (unlocked) → Culpado + O que aconteceu

### Normal (4 descobertas)
1. **Carta da caixa** (public) → Senha do notebook
2. **E-mail inicial** (unlocked) → Suspeito + Profissão + O que aconteceu
3. **Notas pessoais** (search) → Motivos (2-3)
4. **B.O. App** (final) → Resolução completa

### Difícil (7 descobertas)
1. **Carta da caixa** (public) → Senha
2. **E-mail inicial** (unlocked) → Suspeito + Profissão + O que aconteceu
3. **Notas pessoais** (search) → Motivos
4. **Google Maps** (search) → Data + Local (Timeline com histórico de localização)
5. **Planilha oculta** (hidden) → Método (transferências suspeitas)
6. **Histórico do navegador** (search) → Cúmplice + Profissão (LinkedIn)
7. **B.O. App** (final) → Resolução completa

### Mestre (12 descobertas)
1. **Carta da caixa** (public) → Senha
2. **E-mail inicial** (unlocked) → Suspeito + Profissão + O que aconteceu
3. **Notas pessoais** (search) → Motivos
4. **Google Maps** (search) → Data + Local
5. **Planilha oculta** (hidden) → Método
6. **Histórico do navegador** (search) → Cúmplice
7. **Twitter/X** (search) → Pista falsa + Verdade
8. **Uber** (search) → Localização atual (última viagem ao aeroporto)
9. **Google Calendar** (search) → Encontro suspeito (confirma cúmplice)
10. **Extrato bancário** (hidden) → Transferências para o vilão (valores e datas)
11. **Terminal** (hidden) → Prova decisiva (histórico de comandos)
12. **B.O. App** (final) → Resolução completa

---

## Visualização (UI)

A `StoryPreview` agora mostra **accordions expansíveis**:

```
┌─────────────────────────────────────────────────┐
│  Cadeia de Descobertas                          │
│  Dificuldade: Mestre · 12 descobertas           │
├─────────────────────────────────────────────────┤
│  ▼ ✉  Carta da caixa            [Público]      │ <- Sempre aberto
│     Localização: Caixa física                   │
│     Informações: Senha, remetente...            │
│     Conteúdo: [texto completo]                  │
├─────────────────────────────────────────────────┤
│  ▶ 📧 E-mail inicial         [Desbloqueado]    │
├─────────────────────────────────────────────────┤
│  ▶ 🗺  Histórico de localização [Investigar]   │
├─────────────────────────────────────────────────┤
│  ...                                            │
├─────────────────────────────────────────────────┤
│  ▼ 🚔 Boletim de Ocorrência     [Resolução]    │ <- Sempre aberto
│     Localização: B.O. App                       │
│     Informações: Resolução completa             │
│     Conteúdo: [resumo do caso]                  │
└─────────────────────────────────────────────────┘
```

**Destaque visual:**
- Primeira descoberta (carta): borda amarela
- Última descoberta (B.O.): borda azul
- Acordeões abrem/fecham com animação suave
- Badges coloridos por nível de acesso

---

## Exemplo Real (Mestre)

```typescript
{
  id: 'maps-when-where',
  title: 'Histórico de localização',
  source: 'maps',
  access: 'search',
  location: 'Google Maps (Timeline)',
  reveals: [
    'Data: 14 de março',
    'Local: no estacionamento do prédio'
  ],
  content: `
Google Maps — Sua Linha do Tempo

14 de março
23:14 — 23:47

no estacionamento do prédio
Permaneceu 33 minutos

[Última localização registrada neste dispositivo]
  `
}
```

---

## Futuro

### Próximas etapas:
1. **Implementar apps no OS:** criar interfaces funcionais (Maps com timeline, Uber com histórico, etc.)
2. **Sistema de coleta:** jogador marca descobertas conforme encontra
3. **Preenchimento do B.O.:** interface para preencher o boletim com as informações coletadas
4. **Variação procedural:** sortear apps diferentes para a mesma informação (ex: Uber OU e-mail de confirmação de voo)
5. **Universo fictício:** substituir nomes reais por versões fictícias (ver `docs/APPS_SITES.md`)

### Ideias adicionais:
- **Galeria de fotos:** foto com metadados (localização, data) revelando pistas
- **Drive/Dropbox:** arquivo sincronizado que a pessoa esqueceu de deletar
- **Fórum:** thread de investigação paralela com teorias
- **Site de notícias:** reportagem sobre caso relacionado
- **Dependências entre descobertas:** uma pista revela senha de outra (campo `unlocks`)

---

## Arquivos Criados/Modificados

### Criados:
- ✅ `src/game/discovery.ts` — Tipos e função de geração
- ✅ `docs/APPS_SITES.md` — Mapeamento apps reais → fictícios
- ✅ `docs/features/cadeia-descobertas.md` — Esta documentação

### Modificados:
- ✅ `src/game/story.ts` — Integração da cadeia na geração
- ✅ `src/ui/menu/StoryPreview.tsx` — Accordions em vez de texto único
- ✅ `src/styles/menu.css` — Estilos dos accordions

---

## Screenshots

_(Aguardando teste visual do usuário)_
