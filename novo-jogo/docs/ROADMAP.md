# Roadmap do MVP

Desenvolvimento em etapas pequenas. Cada etapa é validada pelo Gustavo antes da próxima.

| # | Etapa | Status |
| - | ----- | ------ |
| 1 | Base do projeto com hello world. Política de cache no Vite para não precisar desligar e reiniciar o servidor. | Feito |
| 1.5 | Verificação no servidor Vite já rodando na máquina do Gustavo (localhost dele). | Pendente |
| 2 | Cena vazia com chão em grid e movimento WASD + mouse, com pointer lock. | Pendente |
| 3 | Modelo 3D da arma do jogo (a ferramenta de fluido). | Pendente |
| 4 | Juntar arma e jogador (arma na mão, acompanhando a câmera). | Pendente |
| 5 | Piscina de água: o jogador pode andar dentro e o líquido se mexe. | Pendente |
| 6 | Sugar e jogar água com a ferramenta. | Pendente |

## Notas

- Este roadmap descreve o **MVP** (ver `GDD.md`, seção 9).
- Cada etapa é uma unidade de trabalho: implementar, testar, validar com o Gustavo, depois seguir.
- A etapa 1.5 existe porque o servidor Vite do Gustavo é o único em execução; os testes e as capturas são feitos sobre ele.
- Após a etapa 1, o servidor Vite do Gustavo fica sempre aberto. O cache do Vite deve permitir ver as mudanças sem reiniciá-lo.
- Porta do servidor: 5173 (padrão do Vite).
