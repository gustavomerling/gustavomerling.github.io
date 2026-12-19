# Correções Finais — Cadeia de Descobertas v3

**Data:** 19/12/2026  
**Arquivos modificados:**
- `src/game/story.ts` (gêneros, profissões, coordenadas)
- `src/game/discovery.ts` (concordância verbal, gêneros, coordenadas, parentesco)

---

## ✅ Correções de Português

### Problema: Concordância verbal incorreta
Frases estavam misturando "Vou" (futuro) com verbos conjugados no passado:
- ❌ "Vou deixou tudo para trás"
- ❌ "Vou ter que mudou de nome"
- ❌ "Eu deixou tudo para trás"

### Solução
Substituídas todas as frases problemáticas por versões corretas:
- ✅ "Vou ter que fazer algo drástico"
- ✅ "Tomei uma decisão difícil"
- ✅ "Precisei tomar uma decisão drástica"
- ✅ "Acabei tendo que tomar uma decisão difícil"

**Frases corrigidas:**
1. Email: "Precisei tomar uma decisão drástica" (em vez de "Eu ${whatHappened}")
2. Nota: "Vou fazer o que for preciso" (em vez de "Vou ${whatHappened}")
3. Mensagem: "Vou ter que fazer algo drástico" (em vez de "Vou ter que ${whatHappened}")
4. Nota: "Tomei uma decisão difícil" (em vez de "Agora eu ${whatHappened}")

---

## ✅ Gêneros e Concordância

### Problema
Textos usavam "meu/minha" como placeholder:
- ❌ "Henrique Salles, meu/minha psicóloga"
- ❌ "meu/minha chefe"

### Solução
Sistema de gêneros implementado:

```typescript
interface StoryData {
  senderGender: 'male' | 'female';
  villainGender: 'male' | 'female';
  accomplice?: { 
    name: string; 
    profession: string; 
    gender: 'male' | 'female' 
  };
}

const PROFESSIONS = [
  { male: 'contador', female: 'contadora' },
  { male: 'psicólogo', female: 'psicóloga' },
  { male: 'advogado', female: 'advogada' },
  // ... etc
];
```

**Função auxiliar:**
```typescript
function possessive(gender: 'male' | 'female'): string {
  return gender === 'male' ? 'meu' : 'minha';
}
```

**Resultado:**
- ✅ "Henrique Salles, **meu** psicólogo"
- ✅ "Vanda Moreira, **minha** psicóloga"
- ✅ "Letícia Nunes, **minha** chefe"
- ✅ "Ricardo Fonseca, **meu** advogado"

---

## ✅ Fotos com Coordenadas

### Melhoria
Metadados de fotos agora mostram **coordenadas GPS** ao invés do local legível.

**Antes:**
```
Metadados:
Data: 14 de março
Hora: 23:14
Localização: no estacionamento do prédio
```

**Agora:**
```
Metadados:
Data: __14 de março__
Hora: 23:14
Coordenadas GPS: __-23.5505, -46.6333__

[Use o Maps para ver o local exato]
[Última foto tirada com este dispositivo]
```

### Implementação
```typescript
const LOCATIONS = [
  { text: 'no estacionamento do prédio', coords: { lat: -23.5505, lng: -46.6333 } },
  { text: 'na rodoviária', coords: { lat: -23.5255, lng: -46.6392 } },
  { text: 'no próprio apartamento', coords: { lat: -23.5629, lng: -46.6544 } },
  // ... etc
];

interface StoryData {
  where?: string;              // texto legível
  whereCoords?: { lat: number; lng: number }; // coordenadas
}
```

**Fluxo do jogador:**
1. Encontra foto com coordenadas GPS
2. Abre o Google Maps (app no notebook)
3. Insere as coordenadas
4. Maps revela o local exato: "no estacionamento do prédio"

---

## ✅ Descoberta do Parentesco

### Problema
Como o jogador descobre que a pessoa é "irmão", "primo", "vizinho", etc.?

### Solução
Nova descoberta **sempre presente** após a carta, com 3 variações:

#### Variação 1: Foto impressa (física)
```
📷 Foto antiga
Localização: Dentro da caixa (foto impressa)

Foto impressa encontrada junto com a carta

Sítio Antigo, 15/3/2024

No verso, escrito à mão:
"__Marina__, __irmã__, sempre presente."

[Última memória em comum]
```

#### Variação 2: Bilhete adicional
```
📝 Bilhete adicional
Localização: Dentro da caixa (junto com a carta)

Bilhete manuscrito (encontrado junto com a carta):

"Lembra de Sítio Antigo? Você era __meu/minha primo__.
Sempre pude contar com você."

— Marina
```

#### Variação 3: Contato do celular
```
💬 Contato do celular
Localização: WhatsApp (lista de contatos)

Contato salvo no WhatsApp:

__Marina__ (__ex-namorada__)
Última mensagem: há 3 semanas

"Te procuro se precisar."
```

### Metadados
```typescript
const RELATIONSHIPS = [
  { text: 'irmão', reveals: 'parentesco' },
  { text: 'irmã', reveals: 'parentesco' },
  { text: 'primo', reveals: 'parentesco' },
  { text: 'melhor amigo', reveals: 'amizade' },
  { text: 'ex-namorado', reveals: 'relacionamento passado' },
  { text: 'colega de trabalho', reveals: 'trabalho' },
  { text: 'vizinho', reveals: 'vizinhança' },
];
```

---

## Resumo das Descobertas

### Sempre Presentes
1. **Carta da caixa** (public) → Senha
2. **Parentesco** (public ou unlocked) → Relação com a pessoa (foto, bilhete ou contato)

### Por Dificuldade
- **Fácil:** + E-mail OU Nota → Culpado
- **Normal:** + Mensagem/E-mail + Arquivo/Nota → Suspeito + Profissão + Motivos
- **Difícil:** + 3 variações de apps → Data + Local (coordenadas via foto) + Método + Cúmplice
- **Mestre:** + 2 variações completas → Pista falsa + Localização atual + Prova decisiva

---

## Exemplo Completo (Mestre)

```
1. ✉ Carta da caixa (public)
   "Se esta caixa chegou até você..."
   Revela: Senha do notebook

2. 📷 Foto antiga (public)
   "Marina, irmã, sempre presente."
   Revela: Parentesco (irmã)

3. 📧 E-mail inicial (unlocked)
   "Henrique Salles, meu contador, está envolvido..."
   Revela: Suspeito (gênero correto)

4. 📄 Arquivo de texto (search)
   "Foram dinheiro, chantagem e ciúme."
   Revela: Motivos (texto orgânico)

5. 📷 Foto com metadados (search)
   "Coordenadas GPS: -23.5505, -46.6333"
   Revela: Data + Coordenadas (precisa usar Maps)

6. 📄 Planilha oculta (hidden)
   "apagando registros bancários"
   Revela: Método

7. 🔍 Histórico navegador (search)
   "linkedin.com/in/otavio-braga"
   Revela: Cúmplice (Otávio Braga, advogado)

8. 📱 Twitter (search)
   "Pista falsa: um ex com histórico de ameaças"
   Revela: Suspeito falso + Verdade

9. 🚗 Uber (search)
   "Destino final: Portugal"
   Revela: Localização atual

10. 💳 Banco (hidden)
    "PIX enviado: Henrique Salles, R$ 15.400,00"
    Revela: Transferências suspeitas

11. ⌨ Terminal (hidden)
    "cat planilha_oculta.xlsx"
    Revela: Prova decisiva

12. 🚔 B.O. App (final)
    Todas as respostas sublinhadas
```

---

## Próximos Passos

1. 🔲 Testar visualmente (usuário)
2. 🔲 Implementar app do Maps com busca por coordenadas
3. 🔲 Implementar sistema de coleta de pistas durante gameplay
4. 🔲 Interface de preenchimento do B.O.
5. 🔲 Substituir nomes reais por fictícios do universo
