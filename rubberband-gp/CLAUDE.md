# RubberBand GP

Corrida arcade low-poly: um elástico cai numa mesa (miniatura) e vira a pista. Cruzamentos viram ponte + trincheira.
Vite + React 19 + TS + React Three Fiber + drei + zustand + lucide-react. Sem Rapier: física própria.
Dev em `http://localhost:5180/` (`npm run dev`). Build vai para `dist/` com base `/rubberband-gp/dist/` (GitHub Pages, `dist/` commitado).

## Onde fica cada coisa

| Pasta | O quê |
| --- | --- |
| `src/simulation/rubberBand.ts` | Verlet do elástico (forma inicial torcida: laço, oito, trevo) |
| `src/track/` | Elástico -> pista: `buildTrack` (escala, saneamento, pontes, largada), `validateTrack` (refaz se inválida), `geometry`, `terrain`, `scenery`, worker |
| `src/race/` | Física do carro (`car.ts`), IA, `session.ts` (voltas, posições, eventos). TS puro, sem React |
| `src/race/view/` | Cena 3D da corrida, HUD, diálogos |
| `src/workshop/` | Tela da oficina (mesa + elástico + preview) |
| `src/audio/audio.ts` | Todo o som, sintetizado em Web Audio |

## Regras

- Estado que muda por frame fica em `RaceSession`/refs, nunca em React/zustand. HUD lê a 15 Hz.
- Pista: índice 0 = largada; `rights` = direita do sentido de corrida; a busca do carro na pista é local (`locate` com dica), é isso que faz pontes funcionarem.
- Rampas ≤ ~10° e folga 6,5 m (ponte sobe 55%, trincheira desce 45%). Mudou algo em `src/track`? Rode `npm run check` (validade das pistas + corridas simuladas) e `npx tsx scripts/fidelity-check.ts` (fidelidade ao elástico).
- Ícones só com lucide-react, sem emojis. Texto de UI em português; nomes no código em inglês.
- Em dev, `window.__race` expõe a corrida atual para depuração.
