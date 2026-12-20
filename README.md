# Panteão — Jogo de cartas de mitologia grega

Jogo de cartas no navegador: duelo contra a máquina, modo campanha
(masmorra mitológica) e **duelo online 1vs1 com amigo**, com deuses,
titãs, heróis e monstros da mitologia grega, cartas de comando,
cenários que mudam o campo, Submundo e trilha sonora que muda
conforme o cenário.

## Como jogar

Abra https://jogo-panteao.vercel.app no celular ou no computador.
Não precisa instalar nada nem fazer cadastro.

**Online com amigo:** um cria a sala e recebe um código com nome de
deus (tipo `ZEUS` ou `HADES`) e um link de convite; o outro entra
com o código ou pelo link. Cada um joga no seu celular. A partida
fica guardada no servidor: se a tela bloquear ou trocar de app, ao
voltar continua de onde parou.

## Estrutura

- `index.html` + `game1.js`, `game2.js`, `game3.js` — o jogo.
- `online.js` — cliente do duelo online (sala, convite, polling).
- `api/room.js` — função serverless das salas; o servidor é a
  autoridade das regras e guarda o estado no Vercel Blob privado
  (`BLOB_READ_WRITE_TOKEN`, criado ao conectar o Blob ao projeto).
- `lib/engine-loader.js` + `lib/server-part.js` — o mesmo motor do
  jogo rodando no servidor, sem duplicar as regras.
- `assets/` — artes das cartas e cenários, versionadas como
  `.webp.b64` (texto) e restauradas para `.webp` no build da Vercel
  por `build-assets.js`.
- Publicado na Vercel como projeto `panteao-jogo`.
