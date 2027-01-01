/* Distribuição do duelo: todos os 36 personagens em TODA partida,
   divididos 18/18 em pares de força parecida (2 titãs por lado),
   comandos espelhados e mesmo conjunto de cenários. */
const fs = require("fs");
const path = require("path");
const Module = require("module");
const root = path.join(__dirname, "..");
const stubs = `
function __dummyEl(){
  var base = {
    classList: { add: function(){}, remove: function(){}, contains: function(){ return false; }, toggle: function(){} },
    style: new Proxy({}, { get: function(){ return function(){}; },
      set: function(){ return true; } }), dataset: {}, parentNode: null, textContent: "", innerHTML: "", hidden: false, value: "",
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
    ok(deck.length === 56, "baralho com 56 cartas");
    const scens = deck.filter(c => T.defOf(c).type === "cenario");
    ok(scens.length === 6 && new Set(scens.map(c => c.defId)).size === 6 &&
       scens.some(c => c.defId === "floresta"),
       "os 6 cenários 1x cada, Floresta sempre presente");
    const chars = deck.filter(c => T.defOf(c).type === "personagem");
    ok(chars.length === 18, "18 personagens por baralho");
    ok(new Set(chars.map(c => c.defId)).size === 18, "personagens sem repetição no baralho");
    const buckets = [
      chars.filter(c => T.defOf(c).tier === "Titã").length,
      chars.filter(c => T.defOf(c).tier !== "Titã" && T.defOf(c).cost <= 4).length,
      chars.filter(c => T.defOf(c).tier !== "Titã" && T.defOf(c).cost >= 5 && T.defOf(c).cost <= 6).length,
      chars.filter(c => T.defOf(c).tier !== "Titã" && T.defOf(c).cost >= 7).length
    ];
    ok(buckets[0] === 2 && (buckets[1] === 4 || buckets[1] === 5) &&
       buckets[3] >= 1 && buckets[3] <= 3,
      "curva 2 titãs/4-5 baratos/médios/1-3 caros: " + buckets);
    chars.forEach(c => {
      seen.add(c.defId);
      if(side === "player") inPlayer[c.defId] = (inPlayer[c.defId] || 0) + 1;
      else inEnemy[c.defId] = (inEnemy[c.defId] || 0) + 1;
    });
  }
  seen.forEach(id => { inMatch[id] = (inMatch[id] || 0) + 1; });
  ok(seen.size === 36, "os 36 personagens distintos na partida, ninguém descansa");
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
  ok((inMatch[id] || 0) === N, id + " entra em toda partida");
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
  /* Revoada em Bando: 3 ataques de 4, alvo um a um (Glória, carta, Glória).
     Atena DEF 7, mas a Revoada ignora a DEF: 4 cheios. */
  T.resolveAbility(harpia, ["gloria", atena, "gloria"]);
  ok(g.enemy.gloria === 22, "Revoada: 2 ataques na Glória tiram 8: " + g.enemy.gloria);
  ok(atena.hp === 14, "Revoada na Atena: 4 cheios ignorando DEF: " + atena.hp);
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
