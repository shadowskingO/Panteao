# Panteão — Jogo de cartas de mitologia grega

Jogo de cartas single-player no navegador: duelo contra a máquina e modo campanha (masmorra mitológica), com deuses, titãs, heróis e monstros da mitologia grega, cartas de comando, cenários que mudam o campo, Submundo e trilha sonora que muda conforme o cenário.

## Como jogar

Abra o link publicado na Vercel no celular ou no computador. Não precisa instalar nada.

## Estrutura

- `index.html` + `game1.js`, `game2.js`, `game3.js` — o jogo, site estático.
- `assets/` — artes das cartas e cenários, versionadas como `.webp.b64` (texto) e restauradas para `.webp` no build da Vercel por `build-assets.js`.
- Publicado na Vercel como projeto `panteao-jogo`.
