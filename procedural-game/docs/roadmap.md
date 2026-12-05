# Roadmap

## A ordem e por quê

A regra da indústria é **jogabilidade antes de arte**: prova-se que o jogo é divertido com caixas cinzas (greybox) e só depois se investe em visual. Arte feita cedo é refeita quando a mecânica muda, e esconde se o jogo é bom ou não.

Fases clássicas:

1. **Pré-produção / protótipo**: valida mecânica, fluxo e premissas técnicas com placeholders. Pergunta: "é divertido?"
2. **Vertical slice**: um pedaço pequeno do jogo em qualidade quase final (uma fase, com arte, som e polimento). Pergunta: "fica bom assim? vale produzir o resto?"
3. **Produção**: escala o conteúdo seguindo o padrão do slice.
4. **Polimento e release**: performance, bugs, QA, publicação.

Num jogo **procedural**, o gerador faz parte da "engine": ele entra cedo, logo depois do controlador e do combate, ainda em greybox. Cada marco termina **jogável**.

## Marcos

| # | Marco | Pronto quando |
| --- | --- | --- |
| M0 | Fundação | stack, lint, testes, RNG com seed, build no Pages. ✅ |
| M1 | Controlador FPS e game feel | andar, pular, colidir é gostoso numa arena cinza; valores ajustáveis ✅ |
| M2 | Core loop mínimo | uma magia de ataque, uma de defesa, um inimigo, dano, morte e restart rápido; contrato do core loop provado ✅ |
| M3 | Geração de nível | salas + corredores por seed, tudo alcançável (testado), spawn e saída, colisores ✅ |
| M4 | Progressão | saída → próximo nível, dificuldade por profundidade, pickups, loja de upgrades, run completa ✅ |
| M5 | Vertical slice | um nível em qualidade final: texturas procedurais, luz, som sintetizado, VFX, HUD |
| M6 | Produção de conteúdo | mais inimigos, magias, upgrades e tipos de sala, seguindo o padrão do slice; meta-progressão com XP entre runs |
| M7 | Polimento e release | orçamento de performance, code split, QA, publicação |

Regras: não pular marco; não adicionar arte antes do M5 (exceto o mínimo para ler o jogo); voltar ao marco anterior se a diversão quebrar.
