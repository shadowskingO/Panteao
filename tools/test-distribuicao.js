/* Distribuição do duelo: todos os 36 personagens no sorteio, quem fica
   de fora de cada faixa é sorteado, pares equilibrados entre os lados,
   comandos espelhados e mesmo conjunto de cenários. */
const fs = require("fs");
const path = require("path");
const Module = require("module");
const root = path.join(__dirname, "..");
const stubs = `
function __dummyEl(){
  var base = {
    classList: { add: function(){}, remove: function(){}, contains: function(){ return false; }, toggle: function(){} },
    style: {}, dataset: {}, parentNode: null, textContent: "", innerHTML: "", hidden: false, value: "",
    addEventListener: function(){}, setAttribute: function(){}, removeAttribute: function(){},
    getAttribute: function(){ return null; }, appendChild: function(){}, removeChild: function(){},
    querySelector: function(){ return __dummyEl(); },
    querySelectorAll: function(){ return []; },
    closest: function(){ return null; }, focus: function(){}, click: function(){}
  };
  return new Proxy(base, {
    get: function(t, k){ if(k in t) return t[k]; return function(){ return __dummyEl(); }; },
    set: function(t, k, v){ t[k] = v; return true; }
  });
}
global.document = {
  querySelector: function(){ return __dummyEl(); },
  querySelectorAll: function(){ return []; },
  getElementById: function(){ return __dummyEl(); },
  createElement: function(){ return __dummyEl(); },
  addEventListener: function(){},
  hidden: false
};
global.window = { scrollTo: function(){}, addEventListener: function(){} };
`;
const parts = ["game1.js", "game2.js", "game3.js", path.join("lib", "server-part.js")]
  .map(f => fs.readFileSync(path.join(root, f), "utf8"));
const expose = `
module.exports.__test = {
  buildDuelDecks, makeCard, defOf, resolveAbility, resolveAttack, checkDeaths,
  newSide, ensurePlayableHand, drawCards, CHARACTERS, CAMPAIGN_CHARS,
  COMMANDS, SCENARIOS,
  setG: function(g){ G = g; }, getG: function(){ return G; }
};`;
const m = new Module(path.join(root, "tools", "engine-dist-runtime.js"), null);
m.filename = path.join(root, "tools", "engine-dist-runtime.js");
m.paths = Module._nodeModulePaths(root);
m._compile(stubs + "\n" + parts.join("\n") + "\n" + expose, m.filename);
const T = m.exports.__test;
let checks = 0;
function ok(cond, msg){ checks++; if(!cond) throw new Error("FALHOU: " + msg); }
function counts(cards){ const c = {}; cards.forEach(x => { c[x.defId] = (c[x.defId] || 0) + 1; }); return c; }
function sameCounts(a, b){
  const ka = Object.keys(a).sort(), kb = Object.keys(b).sort();
  return JSON.stringify(ka) === JSON.stringify(kb) && ka.every(k => a[k] === b[k]);
}
function power(d){ return d.cost * 10 + d.atk + d.def + Math.round(d.hp / 2); }

ok(T.CHARACTERS.length === 36, "36 personagens no duelo: " + T.CHARACTERS.length);
ok(T.CAMPAIGN_CHARS.length === 0, "nenhum personagem exclusivo da campanha");
["leao","satiro","harpia","cila","medusa","sereia","gaia"].forEach(id =>
  ok(T.CHARACTERS.some(c => c.id === id), id + " está no sorteio do duelo"));

const N = 10000;
const inMatch = {}, inPlayer = {}, inEnemy = {};
let powerDiffSum = 0, maxPowerDiff = 0;
for(let i = 0; i < N; i++){
  const decks = T.buildDuelDecks();
  const seen = new Set();
  for(const side of ["player", "enemy"]){
    const deck = decks[side];
    ok(deck.length === 46, "baralho com 46 cartas");
    const chars = deck.filter(c => T.defOf(c).type === "personagem");
    ok(chars.length === 14, "14 personagens por baralho");
    ok(new Set(chars.map(c => c.defId)).size === 14, "personagens sem repetição no baralho");
    const buckets = [
      chars.filter(c => T.defOf(c).tier === "Titã").length,
      chars.filter(c => T.defOf(c).tier !== "Titã" && T.defOf(c).cost <= 4).length,
      chars.filter(c => T.defOf(c).tier !== "Titã" && T.defOf(c).cost >= 5 && T.defOf(c).cost <= 6).length,
      chars.filter(c => T.defOf(c).tier !== "Titã" && T.defOf(c).cost >= 7).length
    ];
    ok(JSON.stringify(buckets) === "[1,3,8,2]", "curva 1/3/8/2: " + buckets);
    chars.forEach(c => {
      seen.add(c.defId);
      if(side === "player") inPlayer[c.defId] = (inPlayer[c.defId] || 0) + 1;
      else inEnemy[c.defId] = (inEnemy[c.defId] || 0) + 1;
    });
  }
  seen.forEach(id => { inMatch[id] = (inMatch[id] || 0) + 1; });
  ok(seen.size === 28, "28 personagens distintos na partida");
  ok(sameCounts(counts(decks.player.filter(c => T.defOf(c).type === "comando")),
                counts(decks.enemy.filter(c => T.defOf(c).type === "comando"))),
     "comandos espelhados");
  ok(sameCounts(counts(decks.player.filter(c => T.defOf(c).type === "cenario")),
                counts(decks.enemy.filter(c => T.defOf(c).type === "cenario"))),
     "mesmo conjunto de cenários");
  const pp = decks.player.filter(c => T.defOf(c).type === "personagem")
    .reduce((a, c) => a + power(T.defOf(c)), 0);
  const ep = decks.enemy.filter(c => T.defOf(c).type === "personagem")
    .reduce((a, c) => a + power(T.defOf(c)), 0);
  powerDiffSum += Math.abs(pp - ep);
  maxPowerDiff = Math.max(maxPowerDiff, Math.abs(pp - ep));
}
console.log("Frequências em " + N + " partidas (na partida / no seu baralho / no baralho rival):");
["medusa","sereia","leao","satiro","harpia","cila","gaia"].forEach(id => {
  const d = T.CHARACTERS.find(c => c.id === id);
  console.log("  " + d.name + " (custo " + d.cost + "): " +
    (100 * (inMatch[id] || 0) / N).toFixed(1) + "% / " +
    (100 * (inPlayer[id] || 0) / N).toFixed(1) + "% / " +
    (100 * (inEnemy[id] || 0) / N).toFixed(1) + "%");
  ok((inMatch[id] || 0) / N > (id === "gaia" ? 0.45 : 0.55), id + " aparece na partida com frequência razoável");
  ok(Math.abs((inPlayer[id] || 0) - (inEnemy[id] || 0)) / N < 0.03,
     id + " equilibrado entre os lados");
});
T.CHARACTERS.forEach(c => ok((inMatch[c.id] || 0) > 0, c.id + " aparece no duelo"));
console.log("Diferença média de força dos personagens entre os lados: " +
  (powerDiffSum / N).toFixed(1) + " (máxima " + maxPowerDiff + ")");

/* mão inicial jogável */
for(let i = 0; i < 500; i++){
  const decks = T.buildDuelDecks();
  const g = { mode: "duel", player: T.newSide(decks.player), enemy: T.newSide(decks.enemy),
    scenario: null, log: [], hint: "" };
  T.setG(g);
  T.drawCards("player", 5); T.drawCards("enemy", 5);
  T.ensurePlayableHand("player"); T.ensurePlayableHand("enemy");
  for(const side of ["player", "enemy"]){
    const hand = g[side].hand;
    ok(hand.filter(c => T.defOf(c).type === "personagem").length >= 2, "mão com 2+ personagens");
    ok(hand.some(c => T.defOf(c).type === "personagem" && T.defOf(c).cost <= 4), "mão com personagem barato");
    ok(hand.some(c => T.defOf(c).type === "comando"), "mão com comando");
  }
}

/* habilidades dos quatro que entraram no duelo */
function freshGame(){
  const g = { mode: "duel", turn: "player", round: 1, busy: false, over: false,
    player: T.newSide([]), enemy: T.newSide([]), scenario: null,
    selectedHand: null, pending: null, log: [], hint: "", logSeq: 0 };
  T.setG(g);
  return g;
}
{
  const g = freshGame();
  const harpia = T.makeCard("harpia");
  const satiro = T.makeCard("satiro");
  const atena = T.makeCard("atena");
  const ares = T.makeCard("ares");
  g.player.field[0] = harpia; g.player.field[1] = satiro;
  g.enemy.field[0] = atena; g.enemy.field[1] = ares;
  T.resolveAbility(harpia, null);
  ok(g.enemy.gloria === 26, "Harpia voa e tira 4 da Glória: " + g.enemy.gloria);
  T.resolveAbility(satiro, null);
  ok(atena.stunned > 0 && ares.stunned === 0, "Sátiro atordoa só as fêmeas");
}
{
  const g = freshGame();
  const leao = T.makeCard("leao");
  const ally = T.makeCard("teseu");
  const killer = T.makeCard("zeus");
  g.player.field[0] = leao; g.player.field[1] = ally;
  g.enemy.field[0] = killer;
  T.resolveAbility(leao, null);
  ok(leao.deathDefReady, "Leão de prontidão");
  leao.hp = 1;
  T.resolveAttack(killer, leao, 0);
  T.checkDeaths();
  ok(g.player.submundo.indexOf(leao) >= 0, "Leão foi para o Submundo");
  ok(ally.defBonus === 5, "aliado ganhou +5 DEF da pele do Leão");
}
{
  const g = freshGame();
  const cila = T.makeCard("cila");
  const killer = T.makeCard("zeus");
  g.player.field[0] = cila;
  g.enemy.field[0] = killer;
  T.resolveAbility(cila, null);
  ok(cila.deathDragReady, "Cila de prontidão");
  cila.hp = 1;
  T.resolveAttack(killer, cila, 0);
  T.checkDeaths();
  ok(g.player.submundo.indexOf(cila) >= 0, "Cila foi para o Submundo");
  ok(g.enemy.submundo.indexOf(killer) >= 0, "quem derrotou a Cila foi engolido junto");
}
console.log("test-distribuicao: " + checks + " verificações OK");
