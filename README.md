# Panteão — Jogo de cartas de mitologia grega

Jogo de cartas no navegador: duelo contra a máquina, campanha (masmorra mitológica) e duelo online 1vs1 com amigo por sala com nome de deus. Deuses, titãs, heróis e monstros da mitologia grega, cartas de comando, cenários que mudam o campo, Submundo e trilha sonora que muda conforme o cenário.

## Como jogar

Abra https://jogo-panteao.vercel.app no celular ou no computador. Não precisa instalar nada nem criar conta. No online, um cria a sala e manda o código (nome de um deus) ou o link de convite para o amigo.

## Regras resumidas do duelo

- Baralho de 50 cartas por lado: 18 personagens, 28 comandos e 4 cenários. **Todos os 36 personagens entram em toda partida**, divididos 18 para cada lado em pares de força parecida (2 titãs para cada lado), distribuídos pelo baralho. Comandos espelhados nos dois lados (incluindo 2 Ressurreições e 2 Dissipar o Campo) e o mesmo conjunto de 4 cenários.
- Personagem só ataca ou usa habilidade com carta de Comando. Contra-ataque revida uma única vez e sai de guarda.
- Hades (Senhor do Submundo) traz uma carta de qualquer Submundo; Ressurreição (5 de Fé, só o custo dela, sem exigir o custo da carta trazida) traz qualquer personagem do próprio Submundo ao campo — inclusive por cima de uma carta sua já no tabuleiro, que vai para o Submundo no lugar (troca). Apolo e Ártemis juntos em campo ativam a passiva Filhos de Leto: +10 de Glória na hora (teto 30), a cada reencontro. Dano de habilidade é reduzido pela DEF (mínimo 1); só o Devorar o Tempo do Cronos ignora a DEF. **Sem nenhum defensor em campo, habilidade de dano (Cérbero, Minotauro, Ciclope, Quimera, Tritão, Ares e o Devorar o Tempo) acerta a Glória direto**; destruição direta sem alvo (Zeus, Atlas, Medusa) continua sem efeito e não vira dano. Gaia (titã, 10 de Fé, ATQ 9, DEF 11, vida 28 — a maior tanque, com o menor ATQ dos titãs) tem a Mãe Terra: ativada, enquanto em campo corta pela metade (para baixo, mínimo 1, depois da DEF) todo dano recebido pelo lado dela, incluindo ela. Com cenário ativo, a arte da carta de cenário vira o fundo do tabuleiro. Dissipar o Campo (1 de Fé) retira o cenário ativo e o bônus de todo mundo.
- **Voo (passiva da Harpia e do Pégaso):** o ataque normal dos dois voa direto na Glória, por cima dos defensores, sem serem destruídos. Já a **Montaria Alada** do Pégaso leva um aliado para atacar a Glória direto com o ATQ dele, sem carta de Ataque — e aí o Pégaso é destruído depois do voo. A habilidade da Harpia é a **Revoada em Bando**: 3 ataques de 4 de dano com o alvo escolhido um a um — mesma carta, cartas diferentes ou a Glória, misturando; se um alvo cair no meio, os ataques que sobram escolhem outro alvo ou a Glória.
- **Troca livre:** sacrificar uma carta sua em campo para colocar outra no lugar nunca bloqueia por Fé — paga só a Fé que tiver, até o custo da carta nova (`min(custo, Fé)`). E dá para **sacrificar sem substituir**: a carta sai de campo direto para o Submundo, grátis, sem disparar habilidade de queda, liberando o espaço (pede confirmação; vale no duelo, na campanha e no online).
- Na campanha, a Bênção de Deméter dá +4 de vida máxima e cura 10 em todos os heróis.
- Sem cenário ativo, toca em loop o tema do jogo (`assets/tema-sem-cenario.mp3`, áudio enviado pelo Mateus, otimizado para web); com cenário, entra o clima sonoro dele, com camada natural em fundo baixo (floresta, oceano, fogo do Etna, chuva e trovões naturais na Tempestade sem o "tu tu" agudo, tambores naturais na frente com a marcha discreta atrás no Campo de Batalha). Ataque em carta tem avanço, dano flutuando, tremida e o "aute" grave; dano direto na Glória tem som crítico e tremida do tabuleiro; habilidade tem coro grave curto e brilho dourado com brilhos mágicos na tela.

## Estrutura

- `index.html` + `game1.js`, `game2.js`, `game3.js` — o jogo no navegador.
- `online.js` + `api/room.js` + `lib/` — salas online com servidor autoritativo (estado na memória da função + long-polling; Blob só como backup por jogada, nunca no polling).
- `assets/` — artes das cartas e cenários, tema e camadas/efeitos sonoros.
- `tools/` — build do motor do servidor, deploy e testes locais (`node tools/test-sincronizacao.js`, `node tools/test-ajustes.js`, `node tools/test-distribuicao.js`, `node tools/test-online-engine.js`, `node tools/test-novidades-online.js`).
- Publicado na Vercel como projeto `panteao-jogo`.
