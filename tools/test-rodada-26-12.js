/* Rodada de 26/12/2026 (relato do Mateus jogando na Vercel):
   1) sacrificar e invocar em cima exige a Fé da carta nova;
   2) Poseidon, ao usar a habilidade, ativa o cenário Oceano além
      do buff do Mar;
   3) Hades (Portões do Tártaro): pontos por carta trazida do
      Submundo acumulam a partida toda, mas só viram buff
      (+1 ATQ / −1 vida por ponto) quando ele usa a habilidade
      trazendo um monstro. */
const engine = require("../lib/engine.js");
let uid = 70000;
function inst(defId, hp) {
  return { uid: uid++, defId, type: "personagem", hp: hp ?? 10,
    atkBonus: 0, defBonus: 0, hpBonus: 0, thorns: 0, stunned: 0,
    abilityUsed: false, fallen: false, cmdMarks: {}, dodgeReady: false,
    reflectReady: false, sacrificeReady: false, reviveReady: false,
    deathDefReady: false, deathDragReady: false, scalingReady: false,
    scalingCount: 0, auraOn: false, tickOn: false, hadesCount: 0, halvings: 0, destroyed: false, lastAttacker: null,
    monsterTurns: 1, abilityUsedBattle: false };
}
function cmd(defId) { return { uid: uid++, defId, type: "comando" }; }
function scen(defId) { return { uid: uid++, defId, type: "cenario" }; }
let room, state;
function fresh() {
  room = { code: "ZEUS", swappedBy: { player: false, enemy: false },
    freeAttack: null, flock: null };
  state = engine.createDuel();
}
function G() { engine.restore(state); return engine.getG(); }
function save() { state = engine.serialize(); }
function act(side, action) {
  engine.restore(state); engine.apply(side, action, room); save();
}
function actFails(side, action) {
  try { act(side, action); return false; }
  catch (e) { if (!e.onlineError) throw e; save(); return true; }
}
function assert(c, m) { if (!c) throw new Error("FALHOU: " + m); console.log("ok -", m); }
function find(side, defId) {
  const g = G();
  return g[side].field.find(c => c && c.defId === defId) ||
    g[side].hand.find(c => c.defId === defId) ||
    g[side].submundo.find(c => c.defId === defId);
}

/* 1) bug: sacrificar grátis libera o espaço, mas invocar exige Fé */
fresh(); let g = G();
g.player.fe = 0; g.player.field = [inst("ciclope"), null, null];
const zeus = inst("zeus"); g.player.hand = [zeus]; save();
assert(actFails("player", { type: "sacrificeSummon", handUid: zeus.uid, slot: 0 }),
  "sacrificar e invocar Zeus (8) com Fé 0: bloqueado");
g = G();
assert(g.player.field[0].defId === "ciclope" && g.player.hand.length === 1,
  "recusa não sacrificou nem gastou a carta");
act("player", { type: "sacrificeFree", slot: 0 });
g = G();
assert(g.player.field[0] === null && g.player.submundo.some(c => c.defId === "ciclope"),
  "sacrifício grátis sem substituir continua grátis e libera o espaço");
assert(actFails("player", { type: "summon", handUid: zeus.uid, slot: 0 }),
  "invocar no espaço liberado sem Fé: bloqueado");
g = G(); g.player.fe = 8; save();
act("player", { type: "summon", handUid: zeus.uid, slot: 0 });
g = G();
assert(g.player.field[0].defId === "zeus" && g.player.fe === 0,
  "com Fé suficiente invoca e paga o custo normal (8)");

/* 2) Poseidon ativa o Oceano ao usar a habilidade, além do buff */
fresh(); g = G();
g.player.fe = 10;
const poseidon = inst("poseidon", 19), tritao = inst("tritao", 12);
g.player.field = [poseidon, tritao, null];
g.scenario = scen("etna");
const hab = cmd("habilidade"); g.player.hand = [hab]; save();
act("player", { type: "command", handUid: hab.uid, casterUid: poseidon.uid });
g = G();
assert(g.scenario && g.scenario.defId === "oceano",
  "Maré Alta ativou o cenário Oceano substituindo o Etna");
assert(g.player.discard.some(c => c.defId === "etna"),
  "cenário antigo foi para o descarte");
const pos2 = find("player", "poseidon"), tri2 = find("player", "tritao");
assert(pos2.auraOn === true, "aura do Mar continua ativada");
assert(pos2.hp === 22 && tri2.hp === 15,
  "cartas do Mar ganharam os +3 de vida do Oceano (Poseidon " + pos2.hp + ", Tritão " + tri2.hp + ")");

/* 3) Hades: pontos acumulam a partida toda, buff só ao usar a
   habilidade trazendo monstro (Portões do Tártaro) */
fresh(); g = G();
g.player.fe = 10; g.player.maxFe = 10;
const hades = inst("hades", 21);
g.player.field = [hades, null, null];
const morto1 = inst("ciclope", 1); g.player.submundo = [morto1];
const ress = cmd("ressurreicao"); g.player.hand = [ress]; save();
/* Ressurreição antes de o Hades usar a habilidade: ponto acumula,
   nenhum buff aplicado */
act("player", { type: "revive", handUid: ress.uid, targetUid: morto1.uid });
let h = find("player", "hades");
assert(G().submundoPoints === 1 && (h.hadesCount || 0) === 0 && h.hp === 21,
  "ponto acumulado antes, sem buff no Hades");
/* Hades usa Portões do Tártaro trazendo do Submundo rival:
   buff = total de pontos (1 anterior + esta = 2) */
g = G();
const morto2 = inst("minotauro", 1); g.enemy.submundo = [morto2];
const hab2 = cmd("habilidade"); g.player.hand = [hab2]; save();
act("player", { type: "command", handUid: hab2.uid, casterUid: hades.uid, targetUid: morto2.uid });
h = find("player", "hades");
assert(h.hadesCount === 2 && h.hp === 19,
  "ao trazer monstro, buff vira o total acumulado (+2 ATQ / −2 vida, hp " + h.hp + ")");
/* outra carta trazida depois, sem uso da habilidade: ponto novo
   NÃO entra no buff ainda */
g = G(); g.player.fe = 10;
const morto3 = inst("quimera", 1); g.player.submundo = [morto3];
const ress2 = cmd("ressurreicao"); g.player.hand = [ress2]; save();
act("player", { type: "revive", handUid: ress2.uid, targetUid: morto3.uid, slot: 1 });
h = find("player", "hades");
assert(G().submundoPoints === 3 && h.hadesCount === 2 && h.hp === 19,
  "ponto novo depois não atualiza o buff sozinho");
/* próximo uso da habilidade (trazendo outro monstro): buff atualiza
   para o total (3 anteriores + esta = 4) */
g = G(); g.player.fe = 10;
g.player.field[1] = null; /* abre vaga */
const morto4 = inst("esfinge", 1); g.enemy.submundo = [morto4];
const hab3 = cmd("habilidade"); g.player.hand = [hab3];
g.player.field[0].abilityUsed = false; save();
act("player", { type: "command", handUid: hab3.uid, casterUid: hades.uid, targetUid: morto4.uid });
h = find("player", "hades");
assert(h.hadesCount === 4 && h.hp === 17,
  "próximo uso atualiza o buff para o total (+4 ATQ / −4 vida, hp " + h.hp + ")");

console.log("TESTE RODADA 26/12: OK");
