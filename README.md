# Panteão — Jogo de cartas de mitologia grega

Jogo de cartas no navegador: duelo contra a máquina, campanha (masmorra mitológica) e duelo online 1vs1 com amigo por sala com nome de deus. Deuses, titãs, heróis e monstros da mitologia grega, cartas de comando, cenários que mudam o campo, Submundo e trilha sonora que muda conforme o cenário.

## Como jogar

Abra https://jogo-panteao.vercel.app no celular ou no computador. Não precisa instalar nada nem criar conta. No online, um cria a sala e manda o código (nome de um deus) ou o link de convite para o amigo.

## Regras resumidas do duelo

- Baralho de 46 cartas por lado: 14 personagens, 28 comandos e 4 cenários. Comandos espelhados nos dois lados (incluindo 2 Ressurreições e 2 Dissipar o Campo) e todos os 36 personagens no sorteio do duelo (quem fica de fora de cada faixa de custo é sorteado a cada partida), divididos em pares de força parecida e distribuídos pelo baralho.
- Personagem só ataca ou usa habilidade com carta de Comando. Contra-ataque revida uma única vez e sai de guarda.
- Hades (Senhor do Submundo) traz uma carta de qualquer Submundo; Ressurreição (5 de Fé, só o custo dela, sem exigir o custo da carta trazida) traz qualquer personagem do próprio Submundo ao campo — inclusive por cima de uma carta sua já no tabuleiro, que vai para o Submundo no lugar (troca). Pégaso tem Montaria Alada: leva um aliado para atacar a Glória direto com o ATQ dele, sem carta de Ataque, e é destruído depois do voo. Apolo e Ártemis juntos em campo ativam a passiva Filhos de Leto: +10 de Glória na hora (teto 30), a cada reencontro. Dano de habilidade é reduzido pela DEF (mínimo 1); só o Devorar o Tempo do Cronos ignora a DEF. Gaia (titã, 10 de Fé, ATQ 9, DEF 11, vida 28 — a maior tanque, com o menor ATQ dos titãs) tem a Mãe Terra: ativada, enquanto em campo corta pela metade (para baixo, mínimo 1, depois da DEF) todo dano recebido pelo lado dela, incluindo ela. Com cenário ativo, a arte da carta de cenário vira o fundo do tabuleiro. Dissipar o Campo (1 de Fé) retira o cenário ativo e o bônus de todo mundo.
- Sem cenário ativo, toca em loop o tema do jogo (`assets/tema-sem-cenario.mp3`, áudio enviado pelo Mateus, otimizado para web); com cenário, entra o clima sonoro daquele cenário.
- Dá para sacrificar uma carta sua em campo para colocar outra no lugar: o sacrifício é grátis, paga só o custo da carta nova.

## Estrutura

- `index.html` + `game1.js`, `game2.js`, `game3.js` — o jogo no navegador.
- `online.js` + `api/room.js` + `lib/` — salas online com servidor autoritativo (estado na memória da função + long-polling; Blob só como backup por jogada).
- `assets/` — artes das cartas e cenários.
- `tools/` — build do motor do servidor, deploy e testes locais (`node tools/test-ajustes.js`, `node tools/test-online-engine.js`).
- Publicado na Vercel como projeto `panteao-jogo`.
