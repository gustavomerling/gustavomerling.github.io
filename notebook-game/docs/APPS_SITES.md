# Apps e Sites do Universo do Jogo

Este documento mapeia os apps e sites reais usados no código e suas futuras versões fictícias do universo do jogo.

## Status Atual
Atualmente usamos nomes reais (Gmail, WhatsApp, Uber, etc.) como placeholder. Futuramente, substituiremos por versões fictícias com identidade própria do universo.

---

## Mapeamento de Apps/Sites

### E-mail
- **Real:** Gmail
- **Fictício:** _(a definir)_
- **Uso:** E-mails do remetente, mensagens antigas, pistas
- **Arquivos:** `src/game/discovery.ts`, `src/os/apps/MailApp.tsx`

### Mensagens
- **Real:** WhatsApp
- **Fictício:** _(a definir)_
- **Uso:** Mensagens de texto, conversas, últimos contatos
- **Arquivos:** `src/game/discovery.ts`

### Mapas e Localização
- **Real:** Google Maps (Timeline)
- **Fictício:** _(a definir)_
- **Uso:** Histórico de localização, última posição conhecida, rotas
- **Arquivos:** `src/game/discovery.ts`

### Calendário
- **Real:** Google Calendar
- **Fictício:** _(a definir)_
- **Uso:** Eventos, reuniões suspeitas, compromissos
- **Arquivos:** `src/game/discovery.ts`

### Navegador
- **Real:** Chrome
- **Fictício:** _(a definir)_
- **Uso:** Histórico de navegação, buscas, sites visitados
- **Arquivos:** `src/game/discovery.ts`

### Rede Social
- **Real:** Twitter / X
- **Fictício:** _(a definir)_
- **Uso:** Posts suspeitos, rumores, pistas falsas
- **Arquivos:** `src/game/discovery.ts`

### Transporte
- **Real:** Uber / 99
- **Fictício:** _(a definir)_
- **Uso:** Histórico de viagens, última corrida, rotas
- **Arquivos:** `src/game/discovery.ts`

### Banco
- **Real:** Banco do Brasil
- **Fictício:** _(a definir)_
- **Uso:** Extrato bancário, transferências suspeitas, PIX
- **Arquivos:** `src/game/discovery.ts`

### Armazenamento em Nuvem
- **Real:** Google Drive / Dropbox
- **Fictício:** _(a definir)_
- **Uso:** Arquivos sincronizados, backups, documentos ocultos
- **Arquivos:** `src/game/discovery.ts` (tipo definido, ainda não usado)

### Fórum/Comunidade
- **Real:** ForumBR (genérico)
- **Fictício:** _(a definir)_
- **Uso:** Discussões, investigações paralelas, rumores
- **Arquivos:** `src/game/discovery.ts`

### Boletim de Ocorrência
- **Real:** B.O. App (genérico)
- **Fictício:** _(a definir)_
- **Uso:** Registrar resolução do mistério, fechar o caso
- **Arquivos:** `src/game/discovery.ts`

### Rede Profissional
- **Real:** LinkedIn
- **Fictício:** _(a definir)_
- **Uso:** Perfis de suspeitos, cúmplices, histórico profissional
- **Arquivos:** `src/game/discovery.ts` (mencionado em URLs)

### iFood
- **Real:** iFood
- **Fictício:** _(a definir)_
- **Uso:** Pedido de comida na rotina diária
- **Arquivos:** `src/game/slices/day.ts`, UI de toast

---

## Como Substituir

Quando formos criar as versões fictícias:

1. **Escolher nomes** para cada app/site (ex: "NeoMail" em vez de Gmail)
2. **Buscar e substituir** nos arquivos listados
3. **Atualizar ícones** em `src/ui/menu/StoryPreview.tsx` (emojis ou ícones do lucide-react)
4. **Criar identidade visual** para cada app no OS (ícones, cores, layouts)
5. **Ajustar textos** para manter consistência com o universo fictício

---

## Tipos de Descoberta

Definidos em `src/game/discovery.ts`:

```typescript
export type SourceType =
  | 'letter'      // Carta física
  | 'email'       // E-mail
  | 'message'     // Mensagem de texto
  | 'forum'       // Fórum online
  | 'site'        // Site genérico
  | 'file'        // Arquivo local
  | 'note'        // Bloco de notas
  | 'terminal'    // Terminal/console
  | 'photo'       // Galeria de fotos
  | 'maps'        // Mapas/localização
  | 'calendar'    // Calendário
  | 'browser'     // Histórico do navegador
  | 'cloud'       // Nuvem (Drive/Dropbox)
  | 'social'      // Rede social
  | 'bank'        // Banco/extrato
  | 'uber'        // Transporte por app
  | 'boApp';      // B.O. App (resolução)
```

---

## Níveis de Acesso

Cada descoberta tem um nível de acesso:

- **public:** Visível imediatamente (carta da caixa)
- **unlocked:** Precisa desbloquear o notebook com a senha
- **search:** Precisa investigar/procurar ativamente
- **hidden:** Precisa descobrir senha ou encontrar arquivo oculto
- **final:** Resolução final (B.O. App)

---

## Próximos Passos

1. ✅ Criar estrutura de descobertas por dificuldade
2. ✅ Mapear apps/sites reais como placeholder
3. ✅ Implementar visualização com accordions
4. 🔲 Implementar os apps no OS (criar interfaces funcionais)
5. 🔲 Criar identidade visual do universo fictício
6. 🔲 Substituir nomes reais por fictícios
7. 🔲 Implementar sistema de coleta de pistas no jogo
8. 🔲 Implementar preenchimento do B.O. App

---

## Variação Procedural

Cada história gera diferentes apps/sites dependendo do contexto:

- **Fácil (2 descobertas):** Carta + E-mail
- **Normal (4 descobertas):** + Notas pessoais
- **Difícil (7 descobertas):** + Maps + Planilha + Navegador
- **Mestre (12 descobertas):** + Rede social + Uber + Calendário + Banco + Terminal

A ordem e os apps específicos podem variar proceduralmente no futuro (ex: às vezes usar Uber, às vezes usar histórico de e-mails de confirmação de voo).
