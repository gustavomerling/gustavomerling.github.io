# Correções e Melhorias — Cadeia de Descobertas v2

**Data:** 19/12/2026  
**Arquivos modificados:**
- `src/game/discovery.ts` (reescrito completamente)
- `src/ui/menu/StoryPreview.tsx` (renderização de sublinhados)
- `src/styles/menu.css` (estilos para sublinhados)

---

## Correções Implementadas

### 1. ✅ Concordância verbal corrigida
**Problema:** "Eu mudou de nome"  
**Solução:** Todos os textos agora usam a forma verbal correta do verbo no infinitivo:
- "Eu **mudei** de nome" → "eu **${story.whatHappened}**" (já vem conjugado do gerador)

### 2. ✅ Variações de fontes em TODOS os modos

#### Modo Fácil (antes: sempre e-mail)
Agora alterna entre:
- **E-mail** (50%)
- **Nota no Bloco de Notas** (50%)

Cada um com 3 variações de texto.

#### Modo Normal (antes: sempre e-mail + notas)
Agora alterna entre:
- **E-mail + Notas** (50%)
- **Mensagem (WhatsApp) + Arquivo de texto** (50%)

Cada um com múltiplas variações de texto.

#### Modo Difícil (antes: fixo Maps + Planilha + Navegador)
Agora 3 variações completas:
- **Variação 1:** Maps Timeline + Planilha + Navegador
- **Variação 2:** Calendar + Arquivo + Mensagem
- **Variação 3:** Foto com metadados + Terminal + Post em rede social

#### Modo Mestre (antes: fixo Social + Uber + Calendar + Bank + Terminal)
Agora 2 variações completas:
- **Variação 1:** Twitter + Uber + Calendar + Banco + Terminal
- **Variação 2:** Fórum + Drive/Cloud + Site/notícia + Mensagem + Arquivo backup

### 3. ✅ Sublinhado em trechos de interesse

Função `underline(texto)` marca trechos importantes:
- `__texto__` → renderizado como `<u>texto</u>` (sublinhado amarelo)

**Exemplos sublinhados:**
- Carta: `__As iniciais de "Sítio Antigo"__`
- E-mail: `__Henrique Salles__, meu/minha __contador__`
- Maps: `__14 de março__`, `__no estacionamento do prédio__`
- Uber: `Destino final: __Portugal__`
- Banco: `__R$ 15.400,00__`
- Terminal: `cat __planilha_oculta.xlsx__`
- Boletim: **TODAS as respostas destacadas**

### 4. ✅ Boletim com destaques

O Boletim de Ocorrência agora destaca **todas as respostas**:

```
Declarante: __Você__
Assunto: Desaparecimento de __Marina__ (__irmã__)

RESUMO DO CASO:

__Marina__ __mudou de nome e foi viver em outro país__.

Motivos: __dinheiro, chantagem e ciúme__.

Responsável: __Henrique Salles__ (__contador__ de Marina).
Método: __apagando registros bancários__.
Cúmplice: __Otávio Braga__ (__advogado__).

Pista falsa: __um ex com histórico de ameaças__ (__estava fora do país e tem álibi__).

Localização atual: __Portugal__.
Prova decisiva: __a planilha oculta "Backup_2019"__.

__B.O. registrado com sucesso.__
```

### 5. ✅ Motivos em texto orgânico (não mais em lista)

**Antes:**
```
Motivos:
1. dinheiro
2. chantagem
3. ciúme
```

**Agora:**
```
Tudo girava em torno de __dinheiro, chantagem e ciúme__.
```

Variações:
- 2 motivos: "X e Y"
- 3 motivos: "X, Y e Z"
- 4+ motivos: "X, Y, Z e W"

### 6. ✅ Variações de texto na carta

4 variações diferentes:
1. "Se esta caixa chegou até você, é porque eu não pude voltar."
2. "Se você está lendo isso, algo deu errado."
3. "Preciso que você guarde isso. Se eu desaparecer, procure as respostas aqui."
4. "Se esta caixa chegou, é porque não consegui voltar a tempo."

### 7. ✅ Variações de texto em e-mails e mensagens

Cada fonte agora tem 2-3 variações de assunto e corpo:
- **E-mails:** "Se algo acontecer comigo" / "Preciso contar a verdade" / "A pessoa por trás disso"
- **Mensagens:** múltiplas variações de horário e texto
- **Notas:** títulos e formatos diferentes

---

## Resumo de Variações por Dificuldade

| Modo | Total de descobertas | Variações de apps/sites | Variações de texto |
|------|---------------------|------------------------|-------------------|
| **Fácil** | 2 | 2 (e-mail OU nota) | 3 cada |
| **Normal** | 4 | 2 (e-mail+nota OU msg+arquivo) | 3 cada |
| **Difícil** | 7 | 3 (maps+planilha+nav OU cal+arq+msg OU foto+term+social) | múltiplas |
| **Mestre** | 12 | 2 (social+uber+cal+bank+term OU forum+cloud+site+msg+arq) | múltiplas |

---

## Tipos de Fonte Agora Usados

✅ **Usados:**
- `letter` (carta)
- `email` (e-mail)
- `message` (WhatsApp)
- `note` (Bloco de Notas)
- `file` (arquivo .txt, planilha)
- `maps` (Google Maps Timeline)
- `calendar` (Google Calendar)
- `browser` (histórico navegador)
- `social` (Twitter/X)
- `bank` (extrato bancário)
- `uber` (histórico corridas)
- `terminal` (logs/comandos)
- `photo` (galeria com metadados)
- `cloud` (Google Drive)
- `site` (portal de notícias)
- `forum` (ForumBR)
- `boApp` (B.O. final)

❌ **Não usados ainda:** nenhum! Todos os 17 tipos estão em uso.

---

## Exemplo Completo (Mestre — Variação 2)

```
1. 📧 E-mail inicial (unlocked)
   "Foi __Henrique Salles__, que era meu/minha __contador__."

2. 📄 Arquivo de texto (search)
   "Foram __dinheiro, chantagem e ciúme__. Essas foram as razões."

3. 🗺 Maps Timeline (search)
   "__14 de março__, 23:14 — 23:47, __no estacionamento do prédio__"

4. 📄 Planilha oculta (hidden)
   "__apagando registros bancários__"

5. 🔍 Histórico navegador (search)
   "__linkedin.com/in/otavio-braga__"

6. 🌐 Fórum (search)
   "Pista falsa: __um ex com histórico de ameaças__"

7. ☁ Google Drive (hidden)
   "Estarei em __Portugal__"

8. 🔗 Portal notícia (search)
   "__Advogado Otávio Braga investigado__"

9. 💬 Mensagem arquivada (hidden)
   "Está em __planilha oculta 'Backup_2019'__"

10. 📄 Backup final (hidden)
    "Resumo completo sublinhado"

11. 🚔 B.O. App (final)
    "Todas as respostas __destacadas__"
```

---

## Estilo Visual

Sublinhados aparecem em:
- **Cor:** `#ffd966` (amarelo)
- **Espessura:** 1px
- **Offset:** 2px
- **Fonte:** `'Courier New', monospace` (nos conteúdos)

---

## Próximos Passos

1. 🔲 Testar visualmente no jogo (usuário)
2. 🔲 Implementar apps funcionais no OS
3. 🔲 Sistema de coleta de pistas durante gameplay
4. 🔲 Interface de preenchimento do B.O.
5. 🔲 Substituir nomes reais por fictícios
