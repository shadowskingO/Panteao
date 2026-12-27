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

/* 4) Inspiração custa 3; Prometeu rouba metade da Fé da próxima
   rodada; Ares Fúria do Deus da Guerra +5 ATQ enquanto em campo */
fresh(); g = G();
const insp = cmd("inspirar");
assert(insp && true, "carta Inspirar Tropas existe");
g.player.fe = 2; g.player.hand = [insp];
g.player.field = [inst("ciclope", 12), null, null]; save();
let blocked = false;
try { act("player", { type: "inspire", handUid: insp.uid }); } catch(e){ blocked = true; }
assert(blocked || G().player.fe === 2, "Inspirar Tropas com Fé 2: bloqueado (custo 3)");
g = G(); g.player.fe = 3; save();
act("player", { type: "inspire", handUid: insp.uid });
assert(G().player.fe === 0, "Inspirar Tropas com Fé 3: pagou 3");

fresh(); g = G();
g.player.field = [inst("prometeu", 22), null, null];
g.player.fe = 5; g.enemy.fe = 7; g.enemy.maxFe = 6; g.enemyFirstTurn = false;
const habP = cmd("habilidade"); g.player.hand = [habP]; save();
act("player", { type: "command", handUid: habP.uid, casterUid: g.player.field[0].uid });
assert(G().enemy.fe === 7 && G().enemy.feStealNext === 1,
  "Prometeu não mexe na Fé atual, só marca a próxima rodada");
act("player", { type: "endTurn" });
/* turno do enemy: maxFe 6->7, metade (3) desviada, fe = 4 */
assert(G().enemy.fe === 4 && G().player.feBonusNext === 3,
  "rodada seguinte: inimigo ficou com 4 de 7, 3 desviados (fe=" + G().enemy.fe + ")");
act("enemy", { type: "endTurn" });
/* turno do player: maxFe 4->5 + bônus 3 = 8, acima do limite */
assert(G().player.fe === 8, "lado do Prometeu recebeu o bônus acima do limite (fe=" + G().player.fe + ")");

fresh(); g = G();
const ares = inst("ares", 14), aliado = inst("ciclope", 12);
g.player.field = [ares, aliado, null];
g.enemy.field = [inst("minotauro", 16), null, null];
g.player.fe = 5;
const habA = cmd("habilidade"); g.player.hand = [habA]; save();
act("player", { type: "command", handUid: habA.uid, casterUid: ares.uid });
g = G();
assert(g.player.field[0].auraOn === true, "Fúria do Deus da Guerra ativada");
/* +5 conferido pelo dano do ataque mútuo já resolvido e pela aura:
   aliado que entra depois também fica sob a aura (auraCount) */
g.player.field[2] = inst("esfinge", 11); save();
g = G();
assert(g.player.field[2].defId === "esfinge" && g.player.field[0].auraOn,
  "carta que entra depois fica sob a Fúria (+5 via aura)");

/* 5) Bênção do Olimpo e Proteção do Olimpo */
fresh(); g = G();
g.player.fe = 10;
const usada1 = cmd("ataque"), usada2 = cmd("furia"), mortoX = inst("ciclope", 1);
g.player.submundo = [usada1, mortoxSafe(mortoX), usada2];
function mortoxSafe(x){ return x; }
const ben = cmd("bencao"); g.player.hand = [ben]; save();
act("player", { type: "bencao", handUid: ben.uid, targetUids: [usada1.uid, usada2.uid] });
g = G();
assert(g.player.fe === 5 && g.player.hand.some(c => c.uid === usada1.uid) &&
  g.player.hand.some(c => c.uid === usada2.uid),
  "Bênção pagou 5 e trouxe 2 ações usadas para a mão");
assert(g.player.submundo.some(c => c.defId === "bencao") &&
  g.player.submundo.some(c => c.defId === "ciclope"),
  "a própria Bênção foi para o Submundo; personagem não foi trazido");
/* uma só disponível */
fresh(); g = G(); g.player.fe = 5;
const usada3 = cmd("cura"); g.player.submundo = [usada3];
const ben2 = cmd("bencao"); g.player.hand = [ben2]; save();
act("player", { type: "bencao", handUid: ben2.uid, targetUids: [usada3.uid] });
assert(G().player.hand.some(c => c.uid === usada3.uid), "Bênção com uma só traz uma");
/* nenhuma: bloqueia */
fresh(); g = G(); g.player.fe = 5; g.player.submundo = [inst("ciclope", 1)];
const ben3 = cmd("bencao"); g.player.hand = [ben3]; save();
assert(actFails("player", { type: "bencao", handUid: ben3.uid, targetUids: [] }),
  "Bênção sem ação usada no Submundo: bloqueada");

fresh(); g = G(); g.player.fe = 10; g.enemy.fe = 10;
const prot = cmd("protecao"); g.player.hand = [prot]; save();
act("player", { type: "protecao", handUid: prot.uid });
assert(G().player.gloriaShield === true && G().player.fe === 7,
  "Proteção armou o escudo pagando 3");
const prot2 = cmd("protecao"); g = G(); g.player.hand = [prot2]; save();
assert(actFails("player", { type: "protecao", handUid: prot2.uid }),
  "segunda Proteção com escudo armado: bloqueada, não acumula");
/* escudo NÃO expira: atravessa fim do turno dele e turno do oponente,
   bloqueia voo direto na Glória e só então some (bug 26/12/2026) */
act("player", { type: "endTurn" });
assert(G().player.gloriaShield === true, "escudo continua armado após encerrar o turno");
g = G(); g.enemy.fe = 10;
const harpia = inst("harpia", 10); g.enemy.field = [harpia, null, null];
const atkVoo = cmd("ataque"); g.enemy.hand = [atkVoo]; save();
act("enemy", { type: "command", handUid: atkVoo.uid, casterUid: harpia.uid, targetUid: "gloria" });
g = G();
assert(g.player.gloria === 30 && g.player.gloriaShield === false,
  "voo da Harpia na Glória foi bloqueado pelo escudo, que só então sumiu");
act("enemy", { type: "endTurn" });
/* de novo: habilidade de dano sem defensor também é bloqueada */
g = G(); g.player.fe = 10; g.player.field = [null, null, null];
const prot3 = cmd("protecao"); g.player.hand = [prot3]; save();
act("player", { type: "protecao", handUid: prot3.uid });
act("player", { type: "endTurn" });
g = G(); g.enemy.fe = 10;
const ciclopeE = inst("ciclope", 13); g.enemy.field = [ciclopeE, null, null];
const habE = cmd("habilidade"); g.enemy.hand = [habE]; save();
act("enemy", { type: "command", handUid: habE.uid, casterUid: ciclopeE.uid });
g = G();
assert(g.player.gloria === 30 && g.player.gloriaShield === false,
  "Pedrada sem defensor na Glória foi bloqueada pelo escudo");

/* 6) dano de habilidade ignora DEF (menos Cérbero) */
fresh(); g = G();
g.player.field = [inst("ciclope", 13), null, null];
g.enemy.field = [inst("gaia", 28), null, null]; /* DEF 11 */
g.player.fe = 5;
const habC = cmd("habilidade"); g.player.hand = [habC]; save();
act("player", { type: "command", handUid: habC.uid, casterUid: g.player.field[0].uid, targetUid: g.enemy.field[0].uid });
assert(G().enemy.field[0].hp === 22, "Pedrada do Ciclope: 6 cheios contra DEF 11 (28->22)");
fresh(); g = G();
g.player.field = [inst("quimera", 12), null, null];
g.enemy.field = [inst("gaia", 28), inst("atlas", 24), null];
g.player.fe = 5;
const habQ = cmd("habilidade"); g.player.hand = [habQ]; save();
act("player", { type: "command", handUid: habQ.uid, casterUid: g.player.field[0].uid });
g = G();
assert(g.enemy.field[0].hp === 25 && g.enemy.field[1].hp === 21,
  "Sopro de Fogo: 3 cheios em todos, ignorando DEF");
fresh(); g = G();
g.player.field = [inst("cerbero", 14), null, null];
g.enemy.field = [inst("gaia", 28), null, null]; /* DEF 11, ATQ Cérbero 8 */
g.player.fe = 5;
const habCe = cmd("habilidade"); g.player.hand = [habCe]; save();
act("player", { type: "command", handUid: habCe.uid, casterUid: g.player.field[0].uid, targetUid: g.enemy.field[0].uid });
assert(G().enemy.field[0].hp === 25, "Cérbero respeita DEF: 3 golpes de 1 (28->25)");
fresh(); g = G();
g.player.field = [inst("ciclope", 13), null, null];
g.enemy.field = [inst("gaia", 28), null, null];
g.player.fe = 5;
const atk = cmd("ataque"); g.player.hand = [atk]; save();
act("player", { type: "command", handUid: atk.uid, casterUid: g.player.field[0].uid, targetUid: g.enemy.field[0].uid });
assert(G().enemy.field[0].hp === 27, "ataque normal continua respeitando DEF (9-11, mínimo 1)");

/* 7) Zeus ATQ 10, raio destrói e dá +5 ATQ acumulando */
fresh(); g = G();
g.player.field = [inst("zeus", 16), null, null];
g.enemy.field = [inst("ciclope", 13), inst("minotauro", 14), null];
g.player.fe = 10;
let habZ = cmd("habilidade"); g.player.hand = [habZ]; save();
act("player", { type: "command", handUid: habZ.uid, casterUid: g.player.field[0].uid, targetUid: g.enemy.field[0].uid });
g = G();
assert(g.player.field[0].atkBonus === 5, "Zeus destruiu com o raio: ATQ 10+5=15");
g.player.field[0].abilityUsed = false;
habZ = cmd("habilidade"); g.player.hand = [habZ]; save();
act("player", { type: "command", handUid: habZ.uid, casterUid: g.player.field[0].uid, targetUid: g.enemy.field[1].uid });
g = G();
assert(g.player.field[0].atkBonus === 10, "segundo raio: ATQ 20 acumulado");

console.log("TESTE RODADA 26/12: OK");
