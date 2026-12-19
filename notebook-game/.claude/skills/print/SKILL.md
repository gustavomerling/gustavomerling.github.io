---
name: print
description: Tira prints do notebook-game rodando no localhost do usuário (ou no servidor de teste do Claude). Use quando o usuário digitar /print ou pedir um print/screenshot de um lugar do jogo.
---

# /print — tirar prints

Pedido: $ARGUMENTS

1. **Servidor.** Veja se o do usuário está no ar: `netstat -ano | grep ":5220 " | grep LISTEN`. Se estiver, use `--url http://localhost:5220/`. Se não, use o seu em 5221 (veja se já está no ar; se não, suba com `npx vite --port 5221 --strictPort --bypass-lock` em segundo plano e deixe rodando). Nunca derrube nenhum dos dois.
2. **Tirar.** `npm run shot -- --spawn room|corridor|lobby|all` ou `--pos x,y,z --yaw g --pitch g`, com `--steps` para apertar E, andar, virar e tirar vários prints (detalhes em `docs/WORKFLOW.md`). Saída em `.shots/`.
3. **Olhar.** Abra os PNGs com a ferramenta de leitura de imagem e confira o que foi pedido. Reporte também os erros de console que o script imprimir.
4. **Responder** curto: o que se vê, problemas encontrados e o caminho dos arquivos. Não corrija nada sem o usuário pedir (`/fix`).
