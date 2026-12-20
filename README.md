# Panteão — Jogo de cartas de mitologia grega

Jogo de cartas no navegador: duelo contra a máquina, campanha (masmorra mitológica) e duelo online 1vs1 com amigo por sala com nome de deus. Deuses, titãs, heróis e monstros da mitologia grega, cartas de comando, cenários que mudam o campo, Submundo e trilha sonora que muda conforme o cenário.

## Como jogar

Abra https://jogo-panteao.vercel.app no celular ou no computador. Não precisa instalar nada nem criar conta. No online, um cria a sala e manda o código (nome de um deus) ou o link de convite para o amigo.

## Regras resumidas do duelo

- Baralho de 44 cartas por lado: 14 personagens, 26 comandos e 4 cenários. Comandos espelhados nos dois lados (incluindo 2 Ressurreições) e personagens divididos em pares de força parecida, distribuídos pelo baralho.
- Personagem só ataca ou usa habilidade com carta de Comando. Contra-ataque revida uma única vez e sai de guarda.
- Hades (Senhor do Submundo) traz uma carta de qualquer Submundo; Ressurreição traz só um monstro do próprio Submundo, direto ao campo.
- Dá para sacrificar uma carta sua em campo para colocar outra no lugar: o sacrifício é grátis, paga só o custo da carta nova.

## Estrutura

- `index.html` + `game1.js`, `game2.js`, `game3.js` — o jogo no navegador.
- `online.js` + `api/room.js` + `lib/` — salas online com servidor autoritativo (estado no Vercel Blob).
- `assets/` — artes das cartas e cenários.
- `tools/` — build do motor do servidor, deploy e testes locais (`node tools/test-ajustes.js`, `node tools/test-online-engine.js`).
- Publicado na Vercel como projeto `panteao-jogo`.
