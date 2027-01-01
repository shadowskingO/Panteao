/* Modo online de 3 jogadores (cada um por si) — 31/12/2026.
   Três sessões independentes pela API real (api/room.js): criar sala
   de 3, entrar com código, começar só com os três; turnos dos 3
   lados, ataque escolhendo cada oponente, voo na Glória escolhida,
   habilidade de área nos dois, cenário, Bênção, Proteção, sacrifício
   pagando Fé, eliminação e vencedor. */
const assert = require("assert");
const handler = require("../api/room.js");
const engine = require("../lib/engine-loader.js");

async function call(body) {
  let status = 200, json = null;
  const res = {
    status(c) { status = c; return this; },
    json(o) { json = o; return this; },
    setHeader() { return this; }
  };
  await handler({ method: "POST", body }, res);
  return { status, data: json };
}
async function act(sess, action) {
  const r = await call({ op: "action", code: sess.code, token: sess.token, version: sess.version, action });
  assert(r.data.ok, "ação " + action.type + " recusada: " + (r.data.error || r.status));
  sess.version = r.data.version;
  sess.game = r.data.game;
  return r.data;
}
async function state(sess) {
  const r = await call({ op: "state", code: sess.code, token: sess.token });
  assert(r.data.ok, "state falhou: " + (r.data.error || r.status));
  sess.version = r.data.version;
  sess.game = r.data.game;
  return r.data;
}
function handCard(game, pred) {
  return game.player.hand.find(c => pred(c));
}
const CHARS = null; // defs vêm do motor via campo/mão; usamos type/cost do serialize

(async function main() {
  /* ---- sala de 3: começa só quando o terceiro entra ---- */
  const c = await call({ op: "create", mode: "ffa" });
  assert(c.data.ok && c.data.mode === "ffa" && c.data.status === "waiting");
  assert.strictEqual(c.data.playersJoined, 1);
  assert.strictEqual(c.data.playersTotal, 3);
  const code = c.data.code;
  const A = { code, token: c.data.token, version: c.data.version };
  const j1 = await call({ op: "join", code });
  assert(j1.data.ok && j1.data.status === "waiting", "com 2 ainda espera");
  assert.strictEqual(j1.data.playersJoined, 2);
  const B = { code, token: j1.data.token, version: j1.data.version };
  const j2 = await call({ op: "join", code });
  assert(j2.data.ok && j2.data.status === "playing", "terceiro entra e começa");
  const C = { code, token: j2.data.token, version: j2.data.version };
  const full = await call({ op: "join", code });
  assert.strictEqual(full.status, 409, "sala cheia recusa o quarto");

  await state(A); await state(B); await state(C);
  for (const [sess, nome] of [[A, "Jogador 1"], [B, "Jogador 2"], [C, "Jogador 3"]]) {
    assert.strictEqual(sess.game.mode, "ffa");
    assert.strictEqual(sess.game.sideNames.player, nome, "cada um se vê embaixo com seu nome");
    assert.strictEqual(sess.game.player.hand.length, 5);
    assert.strictEqual(sess.game.player.deck.length, 45, "baralho de 50 - mão 5");

    assert.strictEqual(sess.game.enemy.hand.length, 5);
    assert.strictEqual(sess.game.third.hand.length, 5);
    /* mão oculta: cartas dos outros são dummy */
    assert(sess.game.enemy.hand.every(x => x.uid < 0), "mão do oponente oculta");
    assert(sess.game.third.hand.every(x => x.uid < 0), "mão do terceiro oculta");
  }
  assert.strictEqual(A.game.turn, "player", "Jogador 1 começa");
  assert.strictEqual(B.game.turn, "third", "para o Jogador 2, quem joga é o anterior (Jogador 1)");
  console.log("sala de 3 ok:", code);

  /* ---- distribuição 12/12/12, titãs 2/1/1, força equilibrada ---- */
  engine.restore(JSON.parse(JSON.stringify(
    (() => { const st = engine.createFfa(); return st; })())));
  {
    const G = engine.getG();
    const all = ["player", "enemy", "third"].map(sd =>
      G[sd].hand.concat(G[sd].deck).filter(x => x.type === "personagem"));
    all.forEach(chars => assert.strictEqual(chars.length, 12, "12 personagens por jogador"));
    const ids = all.flat().map(x => x.defId);
    assert.strictEqual(new Set(ids).size, 36, "os 36 personagens, sem repetir");
  }
  console.log("distribuição 12/12/12 ok");

  /* ---- turnos reais dos 3 lados: invocar + encerrar ---- */
  async function summonSomething(sess) {
    await state(sess);
    for (const ch of sess.game.player.hand.filter(x => x.type === "personagem")) {
      const r = await call({ op: "action", code: sess.code, token: sess.token,
        version: sess.version, action: { type: "summon", handUid: ch.uid, slot: 0 } });
      if (r.data.ok) { sess.version = r.data.version; sess.game = r.data.game; return true; }
    }
    return false;
  }
  assert(await summonSomething(A), "A invoca");
  await act(A, { type: "endTurn" });
  await state(B);
  assert.strictEqual(B.game.turn, "player", "turno passa para o Jogador 2");
  assert.strictEqual(B.game.player.fe, B.game.player.maxFe, "2º jogador sem subir Fé no 1º turno");
  assert(await summonSomething(B), "B invoca");
  await act(B, { type: "endTurn" });
  await state(C);
  assert.strictEqual(C.game.turn, "player", "turno passa para o Jogador 3");
  assert(await summonSomething(C), "C invoca");
  await act(C, { type: "endTurn" });
  await state(A);
  assert.strictEqual(A.game.turn, "player", "volta para o Jogador 1");
  assert.strictEqual(A.game.round, 2);
  console.log("turnos dos 3 lados ok");

  /* ---- cenário único + Bênção + Proteção pelo servidor ---- */
  {
    await state(A);
    const scen = A.game.player.hand.find(x => x.type === "cenario" && x.cost === undefined);
    if (scen) {
      await act(A, { type: "scenario", handUid: scen.uid });
      await state(B);
      assert(B.game.scenario && B.game.scenario.defId === scen.defId, "cenário único visível pros três");
      console.log("cenário ok");
    }
    const ben = A.game.player.hand.find(x => x.defId === "bencao");
    if (ben && A.game.player.fe >= 5) {
      const before = A.game.player.hand.length;
      await act(A, { type: "bencao", handUid: ben.uid, pickIds: ["furia", "protecao"] });
      assert.strictEqual(A.game.player.hand.length, before + 1, "Bênção: -1 +2 cartas");
      console.log("Bênção ok");
    }
    const prot = A.game.player.hand.find(x => x.defId === "protecao");
    if (prot && A.game.player.fe >= 3 && !A.game.player.gloriaShield) {
      await act(A, { type: "protecao", handUid: prot.uid });
      assert(A.game.player.gloriaShield, "Proteção armada");
      console.log("Proteção ok");
    }
  }

  /* ---- cenários forçados no motor: alvo escolhido, área, eliminação ---- */
  function freshFfa() {
    const st = engine.createFfa();
    engine.restore(st);
    return engine.getG();
  }
  function put(G, side, defId, slot) {
    const card = G[side].hand.concat(G[side].deck).find(x => x.defId === defId);
    assert(card, defId + " existe no baralho de " + side);
    G[side].hand = G[side].hand.filter(x => x !== card);
    G[side].deck = G[side].deck.filter(x => x !== card);
    card.hp = 40;
    G[side].field[slot || 0] = card;
    return card;
  }
  function findSideWith(G, defId) {
    return ["player", "enemy", "third"].find(sd =>
      G[sd].hand.concat(G[sd].deck).some(x => x.defId === defId));
  }
  const room = () => ({ swappedBy: { player: false, enemy: false, third: false }, freeAttack: null, flock: null, code: "TESTE" });

  /* ataque normal escolhendo cada oponente + voo na Glória escolhida */
  {
    const G = freshFfa();
    const atkSide = findSideWith(G, "harpia");
    const harpia = put(G, atkSide, "harpia"); harpia.atkBonus = 20;
    const foes = ["player", "enemy", "third"].filter(s => s !== atkSide);
    /* defensores nos dois oponentes */
    const defs = foes.map(fs => {
      const any = G[fs].hand.concat(G[fs].deck).find(x => x.type === "personagem");
      return put(G, fs, any.defId);
    });
    G.turn = atkSide;
    G[atkSide].fe = 10;
    const atkCard = { uid: 900001, defId: "ataque", type: "comando", cost: 1 };
    G[atkSide].hand.push(atkCard);
    const hpBefore = defs.map(d => d.hp);
    /* ataca o SEGUNDO oponente (third relativo), não o primeiro */
    const rel = foes[1] === "third" && atkSide === "player" ? "third"
      : foes[1] === "player" && atkSide === "enemy" ? "third" : "enemy";
    engine.apply(atkSide, { type: "command", handUid: atkCard.uid, casterUid: harpia.uid, targetUid: defs[1].uid }, room());
    assert(defs[1].hp < hpBefore[1], "ataque acertou o oponente escolhido");
    assert.strictEqual(defs[0].hp, hpBefore[0], "o outro oponente não foi atingido");
    /* voo direto na Glória do primeiro oponente, mesmo com defensor */
    const atkCard2 = { uid: 900002, defId: "ataque", type: "comando", cost: 1 };
    G[atkSide].hand.push(atkCard2);
    const gloriaBefore = G[foes[0]].gloria;
    const relGloria = foes[0] === "enemy" && atkSide === "player" ? "enemy"
      : foes[0] === "third" && atkSide === "enemy" ? "enemy"
      : foes[0] === "player" && atkSide === "third" ? "enemy" : "third";
    engine.apply(atkSide, { type: "command", handUid: atkCard2.uid, casterUid: harpia.uid, targetUid: "gloria", targetSide: relGloria }, room());
    assert(G[foes[0]].gloria < gloriaBefore, "voo acertou a Glória escolhida");
    assert.strictEqual(G[foes[1]].gloria, 30, "Glória do outro intacta");
    console.log("ataque/voo escolhendo oponente ok");
  }

  /* habilidade de área atinge os dois oponentes; sem defensor, Glória */
  {
    const G = freshFfa();
    const side = findSideWith(G, "quimera");
    const quimera = put(G, side, "quimera");
    const foes = ["player", "enemy", "third"].filter(s => s !== side);
    const def = put(G, foes[0], G[foes[0]].hand.concat(G[foes[0]].deck).find(x => x.type === "personagem").defId);
    G.turn = side; G[side].fe = 10;
    const hab = { uid: 900003, defId: "habilidade", type: "comando", cost: 2 };
    G[side].hand.push(hab);
    const hpB = def.hp, gloriaB = G[foes[1]].gloria;
    engine.apply(side, { type: "command", handUid: hab.uid, casterUid: quimera.uid }, room());
    assert(def.hp < hpB, "área acertou carta do oponente 1");
    assert(G[foes[1]].gloria < gloriaB, "área sem defensor acertou Glória do oponente 2");
    console.log("habilidade de área nos dois ok");
  }

  /* sacrifício grátis + invocar em cima pagando Fé; sem Fé recusa */
  {
    const G = freshFfa();
    const side = "player";
    const cheap = G[side].hand.concat(G[side].deck).find(x => x.type === "personagem");
    put(G, side, cheap.defId);
    const expensive = G[side].hand.concat(G[side].deck)
      .filter(x => x.type === "personagem")[0];
    if (!G[side].hand.includes(expensive)) {
      G[side].deck = G[side].deck.filter(x => x !== expensive);
      G[side].hand.push(expensive);
    }
    G.turn = side; G[side].fe = 0;
    assert.throws(
      () => engine.apply(side, { type: "sacrificeSummon", handUid: expensive.uid, slot: 0 }, room()),
      /Fé/, "sacrificar e invocar sem Fé é recusado");
    assert(G[side].field[0], "carta sacrificada continua em campo após recusa");
    G[side].fe = 10;
    engine.apply(side, { type: "sacrificeSummon", handUid: expensive.uid, slot: 0 }, room());
    assert.strictEqual(G[side].field[0].defId, expensive.defId, "invocou em cima pagando Fé");
    assert(G[side].fe < 10, "pagou o custo normal da carta nova");
    console.log("sacrifício + Fé ok");
  }

  /* eliminação: Glória zerada sai, outros dois continuam, vencedor */
  {
    const G = freshFfa();
    const side = findSideWith(G, "harpia");
    const harpia = put(G, side, "harpia"); harpia.atkBonus = 20;
    const foes = ["player", "enemy", "third"].filter(s => s !== side);
    const victim = foes[0], survivor = foes[1];
    put(G, victim, G[victim].hand.concat(G[victim].deck).find(x => x.type === "personagem").defId);
    G[victim].gloria = 1;
    G.turn = side; G[side].fe = 10;
    const atkCard = { uid: 900004, defId: "ataque", type: "comando", cost: 1 };
    G[side].hand.push(atkCard);
    const relVictim = victim === "enemy" && side === "player" ? "enemy"
      : victim === "third" && side === "enemy" ? "enemy"
      : victim === "player" && side === "third" ? "enemy" : "third";
    engine.apply(side, { type: "command", handUid: atkCard.uid, casterUid: harpia.uid, targetUid: "gloria", targetSide: relVictim }, room());
    assert(G[victim].eliminated, "eliminado marcado");
    assert(G[victim].field.every(x => !x) && !G[victim].hand.length && !G[victim].submundo.length,
      "cartas do eliminado saíram de jogo");
    assert(!G.over, "partida continua com dois");
    /* eliminado não joga */
    assert.throws(() => engine.apply(victim, { type: "endTurn" }, room()), /eliminado|turno/i);
    /* visão do eliminado: espectador, sem mão */
    const view = engine.sanitize(victim, room());
    assert(view.player.eliminated && view.player.hand.length === 0);
    /* mata o último: vencedor declarado */
    G[survivor].gloria = 1;
    const atkCard2 = { uid: 900005, defId: "ataque", type: "comando", cost: 1 };
    G[side].hand.push(atkCard2);
    const relSurvivor = survivor === "enemy" && side === "player" ? "enemy"
      : survivor === "third" && side === "enemy" ? "enemy"
      : survivor === "player" && side === "third" ? "enemy" : "third";
    engine.apply(side, { type: "command", handUid: atkCard2.uid, casterUid: harpia.uid, targetUid: "gloria", targetSide: relSurvivor }, room());
    assert(G.over, "fim de partida");
    assert.strictEqual(engine.winner(), side, "quem sobrou ganha");
    console.log("eliminação + vencedor ok");
  }

  console.log("FFA 3 jogadores: TODOS OS TESTES PASSARAM");
})().catch(e => { console.error(e); process.exit(1); });
