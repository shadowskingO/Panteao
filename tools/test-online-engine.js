/* Teste local do motor online: dois jogadores alternando jogadas,
   serializando/restaurando o estado a cada ação (como o servidor faz). */
const engine = require("../lib/engine.js");
let room = { code: "ZEUS", swappedBy: { player: false, enemy: false }, freeAttack: null, flock: null };
let state = engine.createDuel();

function act(side, action) {
  engine.restore(state);
  engine.apply(side, action, room);
  state = engine.serialize();
}
function G() { engine.restore(state); return engine.getG(); }

let actions = 0, summons = 0, attacks = 0, abilities = 0, scenarios = 0;
for (let round = 0; round < 60; round++) {
  for (const side of ["player", "enemy"]) {
    let g = G();
    if (g.over) break;
    if (g.turn !== side) throw new Error("turno errado: " + g.turn + " != " + side);
    // invoca o personagem mais barato que couber
    for (let tries = 0; tries < 3; tries++) {
      g = G();
      const chars = g[side].hand.filter(c => c.type === "personagem");
      // custo vem da definição; usa a mão visível do próprio lado
      const view = engine.sanitize(side, room);
      const playable = view.player.hand
        .map((c, i) => ({ c, i }))
        .filter(x => x.c.type === "personagem");
      if (!playable.length || g[side].field.filter(Boolean).length >= 3) break;
      // tenta do primeiro ao último até um caber na Fé
      let done = false;
      for (const x of playable) {
        try { act(side, { type: "summon", handUid: x.c.uid }); summons++; actions++; done = true; break; }
        catch (e) { if (!e.onlineError) throw e; }
      }
      if (!done) break;
    }
    // cenário se tiver
    g = G();
    const scen = g[side].hand.find(c => c.type === "cenario");
    if (scen) {
      try { act(side, { type: "scenario", handUid: scen.uid }); scenarios++; actions++; }
      catch (e) { if (!e.onlineError) throw e; }
    }
    // comandos: ataque/habilidade/apoio sobre quem der
    for (let tries = 0; tries < 6; tries++) {
      g = G();
      if (g.over) break;
      const cmds = g[side].hand.filter(c => c.type === "comando");
      const mine = g[side].field.filter(Boolean);
      const foes = g[side === "player" ? "enemy" : "player"].field.filter(Boolean);
      if (!cmds.length || !mine.length) break;
      let progressed = false;
      for (const cmd of cmds) {
        for (const caster of mine) {
          const targets = foes.length ? foes.map(f => f.uid) : ["gloria"];
          for (const t of targets.concat([undefined])) {
            try {
              act(side, { type: "command", handUid: cmd.uid, casterUid: caster.uid, targetUid: t });
              actions++; progressed = true;
              if (cmd.defId.startsWith("ataque") || cmd.defId === "furia") attacks++;
              if (cmd.defId === "habilidade") abilities++;
              break;
            } catch (e) { if (!e.onlineError) throw e; }
          }
          if (progressed) break;
          // habilidade do Hades: alvo no Submundo
          g = G();
          const sub = (g[side].submundo || [])[0];
          if (sub) {
            try {
              act(side, { type: "command", handUid: cmd.uid, casterUid: caster.uid, targetUid: sub.uid });
              actions++; abilities++; progressed = true; break;
            } catch (e) { if (!e.onlineError) throw e; }
          }
        }
        if (progressed) break;
      }
      // Revoada em Bando: completa os ataques que faltam, alvo um a um
      while (room.flock && room.flock.side === side) {
        g = G();
        if (g.over) break;
        const foesF = g[side === "player" ? "enemy" : "player"].field.filter(Boolean);
        try {
          act(side, { type: "flockHit", targetUid: foesF.length ? foesF[0].uid : "gloria" });
          actions++; abilities++;
        } catch (e) { if (!e.onlineError) throw e; room.flock = null; }
      }
      // golpe extra da Fúria
      if (room.freeAttack && room.freeAttack.side === side) {
        g = G();
        const foes2 = g[side === "player" ? "enemy" : "player"].field.filter(Boolean);
        try {
          act(side, { type: "freeAttack", targetUid: foes2.length ? foes2[0].uid : "gloria" });
          actions++; attacks++;
        } catch (e) { if (!e.onlineError) throw e; room.freeAttack = null; }
      }
      if (!progressed) break;
    }
    g = G();
    if (!g.over) { act(side, { type: "endTurn" }); actions++; }
  }
  if (G().over) break;
}
const g = G();
// mão oculta: visão do player não pode conter defId real da mão do enemy
engine.restore(state);
const viewP = engine.sanitize("player", room);
const viewE = engine.sanitize("enemy", room);
console.log(JSON.stringify({
  actions, summons, attacks, abilities, scenarios,
  round: g.round, over: g.over, winner: engine.winner(),
  gloria: [g.player.gloria, g.enemy.gloria],
  submundo: [(g.player.submundo || []).length, (g.enemy.submundo || []).length],
  enemyHandInPlayerView: viewP.enemy.hand.map(c => c.defId),
  playerHandInEnemyView: viewE.enemy.hand.map(c => c.defId),
  logTop: viewP.log.slice(0, 3).map(l => l.html)
}, null, 1));
if (summons < 4) throw new Error("poucas invocações no teste");
if (attacks < 2) throw new Error("poucos ataques no teste");
console.log("TESTE DO MOTOR ONLINE: OK");
