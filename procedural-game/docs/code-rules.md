# Regras de código

## Limites (oxlint, `.oxlintrc.json`)

| Regra | Limite | Por quê |
| --- | --- | --- |
| `max-lines-per-function` | 50 (sem linhas vazias/comentários) | função que cabe na tela; mais fácil de ler e de o Claude editar sem reler o arquivo todo |
| `max-lines` | 250 por arquivo | arquivo pequeno = leitura barata de tokens e responsabilidade única |
| `max-params` | 4 | mais que isso, passe um objeto |
| `max-depth` | 3 | aninhamento fundo vira early return ou função |
| `complexity` | 12 | muitos ramos viram tabela/mapa ou funções |
| `max-nested-callbacks` | 3 | |

Testes (`*.test.ts`) não têm limite de tamanho de função.

Barrou? Divida em funções ou arquivos com nome claro. Não use `oxlint-disable` sem um comentário dizendo por quê, e só em último caso.

## Estilo

- Componentes e funções exportadas com nome (`export function X`), sem default export.
- Um componente React por arquivo em `render/` e `ui/`.
- Tipos de dados do mundo em `world/` como `type` simples, serializáveis.
- Constantes de ajuste (velocidade, gravidade) no topo do arquivo, em MAIÚSCULAS, para tunar fácil.
- Comentários explicam o porquê, não o quê.
