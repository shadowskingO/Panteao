/* Perfil/nome do jogador — 31/12/2026.
   Nome definido uma vez (perfil salvo no aparelho) e usado em
   qualquer sala: 3 jogadores, 1vs1, padrão Jogador N sem nome,
   duplicados diferenciados, sanitização anti-HTML, renomear no
   lobby e no meio da partida, revanche mantendo o nome da pessoa. */
const assert = require("assert");
const handler = require("../api/room.js");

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
async function state(sess) {
  const r = await call({ op: "state", code: sess.code, token: sess.token });
  assert(r.data.ok, "state falhou: " + (r.data.error || r.status));
  sess.version = r.data.version; sess.game = r.data.game; sess.data = r.data;
  return r.data;
}
async function act(sess, action) {
  const r = await call({ op: "action", code: sess.code, token: sess.token,
    version: sess.version, action });
  assert(r.data.ok, "ação " + action.type + " recusada: " + (r.data.error || r.status));
  sess.version = r.data.version; sess.game = r.data.game; sess.data = r.data;
  return r.data;
}
function logText(game) { return (game.log || []).map(l => l.html).join(" | "); }

(async function main() {
  /* ---- sala de 3 com nomes de perfil ---- */
  const c = await call({ op: "create", mode: "ffa", name: "Shadow" });
  assert(c.data.ok && c.data.status === "waiting");
  assert.strictEqual(c.data.names.player, "Shadow", "lobby mostra o nome de quem criou");
  assert.strictEqual(c.data.yourName, "Shadow");
  const code = c.data.code;
  const A = { code, token: c.data.token, version: c.data.version };
  const j1 = await call({ op: "join", code, name: "Ginzu" });
  assert(j1.data.ok && j1.data.status === "waiting");
  assert.strictEqual(j1.data.names.player, "Shadow");
  assert.strictEqual(j1.data.names.enemy, "Ginzu");
  assert.strictEqual(j1.data.names.third, null, "terceiro assento ainda vazio");
  const B = { code, token: j1.data.token, version: j1.data.version };
  const j2 = await call({ op: "join", code, name: "Labubu" });
  assert(j2.data.ok && j2.data.status === "playing");
  const C = { code, token: j2.data.token, version: j2.data.version };

  await state(A); await state(B); await state(C);
  /* cada um se vê embaixo com o próprio nome e vê os outros dois */
  assert.deepStrictEqual(
    [A.game.sideNames.player, A.game.sideNames.enemy, A.game.sideNames.third],
    ["Shadow", "Ginzu", "Labubu"]);
  assert.deepStrictEqual(
    [B.game.sideNames.player, B.game.sideNames.enemy, B.game.sideNames.third],
    ["Ginzu", "Labubu", "Shadow"]);
  assert.deepStrictEqual(
    [C.game.sideNames.player, C.game.sideNames.enemy, C.game.sideNames.third],
    ["Labubu", "Shadow", "Ginzu"]);
  console.log("sala de 3 com nomes ok:", code);

  /* crônica nomeia quem jogou */
  {
    const ch = A.game.player.hand.find(x => x.type === "personagem");
    if (ch) {
      const r = await call({ op: "action", code, token: A.token,
        version: A.version, action: { type: "summon", handUid: ch.uid, slot: 0 } });
      if (r.data.ok) {
        A.version = r.data.version;
        assert(logText(r.data.game).includes("Shadow invocou"),
          "crônica com nome: " + logText(r.data.game));
        await state(B);
        assert(logText(B.game).includes("Shadow invocou"),
          "crônica do outro também nomeia Shadow");
      }
    }
  }

  /* renomear no meio da partida vale para todos */
  {
    const r = await call({ op: "rename", code, token: B.token, name: "Gin" });
    assert(r.data.ok && r.data.yourName === "Gin");
    await state(A); await state(C);
    assert.strictEqual(A.game.sideNames.enemy, "Gin", "A vê o nome novo de B");
    assert.strictEqual(C.game.sideNames.third, "Gin", "C vê o nome novo de B");
    console.log("renomear no meio da partida ok");
  }

  /* eliminação e vencedor nomeados */
  await state(C);
  await act(C, { type: "resign" });
  await state(A);
  assert(logText(A.game).includes("Labubu"), "eliminação nomeia Labubu: " + logText(A.game));
  assert.strictEqual(A.game.third.eliminated, true);
  await state(B);
  await act(B, { type: "resign" });
  await state(A);
  assert.strictEqual(A.data.status, "over");
  assert.strictEqual(A.data.winner, "you");
  assert.strictEqual(A.data.winnerName, "Shadow", "vencedor nomeado");
  assert(logText(A.game).includes("Shadow foi quem sobrou"),
    "crônica do fim nomeia o vencedor: " + logText(A.game));
  console.log("eliminação/vencedor com nomes ok");

  /* ---- sem nome: padrão Jogador 1/2/3 ---- */
  {
    const c2 = await call({ op: "create", mode: "ffa" });
    const code2 = c2.data.code;
    assert.strictEqual(c2.data.names.player, "Jogador 1");
    const a2 = { code: code2, token: c2.data.token, version: c2.data.version };
    await call({ op: "join", code: code2 });
    const j = await call({ op: "join", code: code2, name: "   " });
    assert(j.data.ok && j.data.status === "playing");
    await state(a2);
    assert.deepStrictEqual(
      [a2.game.sideNames.player, a2.game.sideNames.enemy, a2.game.sideNames.third],
      ["Jogador 1", "Jogador 2", "Jogador 3"], "sem nome mantém o padrão");
    console.log("padrão Jogador N ok");
  }

  /* ---- duplicados diferenciados + sanitização ---- */
  {
    const c3 = await call({ op: "create", mode: "ffa",
      name: "<script>alert(1)</script>NomeMuitoLongoDemais" });
    const code3 = c3.data.code;
    const evil = c3.data.yourName;
    assert(evil && !/[<>&"']/.test(evil), "nome sem HTML: " + evil);
    assert(Array.from(evil).length <= 16, "nome até 16 caracteres: " + evil);
    const a3 = { code: code3, token: c3.data.token, version: c3.data.version };
    await call({ op: "join", code: code3, name: "Shadow" });
    const j = await call({ op: "join", code: code3, name: "shadow" });
    assert(j.data.ok);
    await state(a3);
    assert.strictEqual(a3.game.sideNames.enemy, "Shadow");
    assert.strictEqual(a3.game.sideNames.third, "shadow (2)",
      "duplicado ganha sufixo: " + a3.game.sideNames.third);
    assert(!logText(a3.game).includes("<script>"), "crônica sem injeção");
    console.log("duplicados/sanitização ok:", evil);
  }

  /* ---- 1vs1 com nome + sem nome, e revanche ---- */
  {
    const c4 = await call({ op: "create", mode: "duel", name: "Shadow" });
    const code4 = c4.data.code;
    const a4 = { code: code4, token: c4.data.token, version: c4.data.version };
    const j = await call({ op: "join", code: code4 });
    assert(j.data.ok && j.data.status === "playing");
    const b4 = { code: code4, token: j.data.token, version: j.data.version };
    await state(a4); await state(b4);
    assert.strictEqual(a4.game.sideNames.player, "Shadow");
    assert.strictEqual(a4.game.sideNames.enemy, null, "sem nome no 1vs1 = padrão");
    assert.strictEqual(a4.game.enemyName, "Amigo");
    assert.strictEqual(b4.game.sideNames.enemy, "Shadow", "convidado vê o nome do anfitrião");
    assert.strictEqual(b4.game.enemyName, "Shadow");
    /* renomear no lobby/partida pelo convidado */
    const rn = await call({ op: "rename", code: code4, token: b4.token, name: "Ginzu" });
    assert(rn.data.ok);
    await state(a4);
    assert.strictEqual(a4.game.sideNames.enemy, "Ginzu");
    /* fim + revanche: nomes acompanham as pessoas na rotação */
    await state(a4);
    await act(a4, { type: "resign" });
    await state(b4);
    assert.strictEqual(b4.data.winnerName, "Ginzu");
    assert(logText(b4.game).includes("Shadow desistiu"), "crônica nomeia quem desistiu");
    await call({ op: "rematch", code: code4, token: a4.token });
    const rm = await call({ op: "rematch", code: code4, token: b4.token });
    assert(rm.data.ok && rm.data.status === "playing", "revanche começa");
    await state(a4); await state(b4);
    assert.strictEqual(a4.game.sideNames.player, "Shadow", "revanche: Shadow continua Shadow");
    assert.strictEqual(b4.game.sideNames.player, "Ginzu", "revanche: Ginzu continua Ginzu");
    assert.strictEqual(a4.game.sideNames.enemy, "Ginzu");
    console.log("1vs1 com nomes + revanche ok");
  }

  console.log("test-nome-jogador: tudo ok");
})().catch(e => { console.error(e); process.exit(1); });
