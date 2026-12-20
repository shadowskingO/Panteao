/* Teste local da lista de ajustes: layout é conferido no CSS/DOM,
   aqui vão as regras (contra-ataque único, baralho de 44 espelhado,
   Ressurreição, Hades dos dois lados, sacrifício) no motor real. */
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
  buildDuelDecks, commandDeckCards, makeCard, defOf, resolveAttack,
  resolveAbility, sacrificeSummon, reviveFromSubmundo, ownSubmundoMonsters,
  newSide, ensurePlayableHand, drawCards, COMMANDS, ALL_DEFS,
  setG: function(g){ G = g; }, getG: function(){ return G; }
};`;
const m = new Module(path.join(root, "tools", "engine-test-runtime.js"), null);
m.filename = path.join(root, "tools", "engine-test-runtime.js");
m.paths = Module._nodeModulePaths(root);
m._compile(stubs + "\n" + parts.join("\n") + "\n" + expose, m.filename);
const E = m.exports;
const T = E.__test;
let checks = 0;
function ok(cond, msg){ checks++; if(!cond) throw new Error("FALHOU: " + msg); }
function counts(cards){
  const c = {};
  cards.forEach(x => { c[x.defId] = (c[x.defId] || 0) + 1; });
  return c;
}
function sameCounts(a, b){
  const ka = Object.keys(a).sort(), kb = Object.keys(b).sort();
  return JSON.stringify(ka) === JSON.stringify(kb) && ka.every(k => a[k] === b[k]);
}

/* 5) baralho de 44, ações espelhadas, personagens equilibrados */
for(let i = 0; i < 200; i++){
  const decks = T.buildDuelDecks();
  for(const side of ["player", "enemy"]){
    const deck = decks[side];
    ok(deck.length === 44, "baralho com 44 cartas");
    const chars = deck.filter(c => T.defOf(c).type === "personagem");
    const cmds = deck.filter(c => T.defOf(c).type === "comando");
    const scens = deck.filter(c => T.defOf(c).type === "cenario");
    ok(chars.length === 14 && cmds.length === 26 && scens.length === 4,
      "14 personagens + 26 comandos + 4 cenários");
    ok(cmds.filter(c => c.defId === "ressurreicao").length === 2, "2 Ressurreições por baralho");
    const buckets = [
      chars.filter(c => T.defOf(c).tier === "Titã").length,
      chars.filter(c => T.defOf(c).tier !== "Titã" && T.defOf(c).cost <= 4).length,
      chars.filter(c => T.defOf(c).tier !== "Titã" && T.defOf(c).cost >= 5 && T.defOf(c).cost <= 6).length,
      chars.filter(c => T.defOf(c).tier !== "Titã" && T.defOf(c).cost >= 7).length
    ];
    ok(JSON.stringify(buckets) === "[1,3,8,2]", "curva 1 titã/3 baratos/8 médios/2 caros: " + buckets);
    /* pacotes de 11 distribuídos: nenhum trecho sem personagem */
    for(let p = 0; p < 4; p++){
      const packet = deck.slice(p * 11, p * 11 + 11);
      const pc = packet.filter(c => T.defOf(c).type === "personagem").length;
      ok(pc >= 3 && pc <= 4, "pacote com 3–4 personagens");
      ok(packet.filter(c => T.defOf(c).type === "cenario").length === 1, "1 cenário por pacote");
    }
  }
  ok(sameCounts(counts(decks.player.filter(c => T.defOf(c).type === "comando")),
                counts(decks.enemy.filter(c => T.defOf(c).type === "comando"))),
     "comandos espelhados nos dois lados");
  ok(sameCounts(counts(decks.player.filter(c => T.defOf(c).type === "cenario")),
                counts(decks.enemy.filter(c => T.defOf(c).type === "cenario"))),
     "mesmo conjunto de cenários");
}
/* mão inicial jogável: 2+ personagens, 1 barato, 1 comando */
for(let i = 0; i < 200; i++){
  const decks = T.buildDuelDecks();
  const g = { mode: "duel", player: T.newSide(decks.player), enemy: T.newSide(decks.enemy),
    scenario: null, log: [], hint: "" };
  T.setG(g);
  T.drawCards("player", 5); T.drawCards("enemy", 5);
  T.ensurePlayableHand("player"); T.ensurePlayableHand("enemy");
  for(const side of ["player", "enemy"]){
    const hand = g[side].hand;
    ok(hand.filter(c => T.defOf(c).type === "personagem").length >= 2, "mão inicial com 2+ personagens");
    ok(hand.some(c => T.defOf(c).type === "personagem" && T.defOf(c).cost <= 4), "mão inicial com personagem barato");
    ok(hand.some(c => T.defOf(c).type === "comando"), "mão inicial com comando");
  }
}
/* campanha sem Ressurreição e tamanho anterior */
const camp = T.commandDeckCards(true);
ok(camp.length === 20 && !camp.some(c => c.defId === "ressurreicao"), "campanha: 20 comandos, sem Ressurreição");

function freshGame(){
  const g = { mode: "duel", turn: "player", round: 1, busy: false, over: false,
    player: T.newSide([]), enemy: T.newSide([]), scenario: null,
    selectedHand: null, pending: null, log: [], hint: "", logSeq: 0 };
  T.setG(g);
  return g;
}

/* 3) contra-ataque de uso único */
{
  const g = freshGame();
  const atk = T.makeCard("minotauro"); atk.hp = 14;
  const def = T.makeCard("teseu"); def.hp = 13; def.thorns = 4;
  g.player.field[0] = atk; g.enemy.field[0] = def;
  T.resolveAttack(atk, def, 0);
  ok(atk.hp === 10, "primeiro ataque: revide de 4 aplicado");
  ok(def.thorns === 0, "guarda consumida após revidar uma vez");
  const hpAfterFirst = atk.hp;
  T.resolveAttack(atk, def, 0);
  ok(atk.hp === hpAfterFirst, "segundo ataque: sem revide, guarda já saiu");
}

/* 6) Hades traz de qualquer Submundo */
{
  const g = freshGame();
  const hades = T.makeCard("hades");
  const rivalMonster = T.makeCard("minotauro");
  const ownGod = T.makeCard("ares");
  g.player.field[0] = hades;
  g.enemy.submundo.push(rivalMonster);
  g.player.submundo.push(ownGod);
  T.resolveAbility(hades, rivalMonster);
  ok(g.player.field.indexOf(rivalMonster) >= 0, "Hades trouxe carta do Submundo do oponente");
  ok(g.enemy.submundo.length === 0, "carta saiu do Submundo rival");
  ok(rivalMonster.hp === T.defOf(rivalMonster).hp, "voltou com vida cheia");
  hades.abilityUsed = false;
  T.resolveAbility(hades, ownGod);
  ok(g.player.field.indexOf(ownGod) >= 0, "Hades também traz do próprio Submundo");
}

/* 5) Ressurreição via servidor: só monstro do próprio lado */
{
  const room = { code: "ZEUS", swappedBy: { player: false, enemy: false }, freeAttack: null };
  let state = E.createDuel();
  E.restore(state);
  let g = E.getG();
  g.turn = "player"; g.player.fe = 10; g.player.maxFe = 10;
  const ress = T.makeCard("ressurreicao");
  const ownMonster = T.makeCard("ciclope");
  const rivalMonster = T.makeCard("minotauro");
  const ownGod = T.makeCard("ares");
  g.player.hand = [ress, T.makeCard("ressurreicao")];
  g.player.field = [null, null, null];
  g.player.submundo = [ownMonster, ownGod];
  g.enemy.submundo = [rivalMonster];
  state = E.serialize();
  function act(action){
    E.restore(state);
    E.apply("player", action, room);
    state = E.serialize();
    E.restore(state);
    return E.getG();
  }
  let threw = false;
  try { act({ type: "revive", handUid: ress.uid, targetUid: rivalMonster.uid }); }
  catch(e){ threw = !!e.onlineError; }
  ok(threw, "Ressurreição recusa monstro do Submundo rival");
  threw = false;
  try { act({ type: "revive", handUid: ress.uid, targetUid: ownGod.uid }); }
  catch(e){ threw = !!e.onlineError; }
  ok(threw, "Ressurreição recusa deus (só monstros)");
  g = act({ type: "revive", handUid: ress.uid, targetUid: ownMonster.uid });
  ok(g.player.field.some(c => c && c.uid === ownMonster.uid), "monstro voltou direto ao campo");
  ok(g.player.field.filter(Boolean)[0].hp === T.defOf(ownMonster).hp, "monstro voltou com vida cheia");
  ok(g.player.fe === 7, "custou 3 de Fé");
  ok(g.player.hand.length === 1, "carta de Ressurreição foi consumida");
}

/* 7) sacrifício grátis via servidor e local */
{
  const room = { code: "HADES", swappedBy: { player: false, enemy: false }, freeAttack: null };
  let state = E.createDuel();
  E.restore(state);
  let g = E.getG();
  g.turn = "player"; g.player.fe = 8; g.player.maxFe = 8;
  const victim = T.makeCard("sereia");
  const newcomer = T.makeCard("zeus"); /* custo 8 */
  g.player.field = [victim, T.makeCard("teseu"), T.makeCard("quiron")];
  g.player.hand = [newcomer];
  g.player.submundo = [];
  state = E.serialize();
  E.restore(state);
  E.apply("player", { type: "sacrificeSummon", handUid: newcomer.uid, slot: 0 }, room);
  state = E.serialize();
  E.restore(state);
  g = E.getG();
  ok(g.player.field[0] && g.player.field[0].defId === "zeus", "carta nova entrou no lugar da sacrificada");
  ok(g.player.submundo.some(c => c.defId === "sereia"), "sacrificada foi para o Submundo");
  ok(g.player.fe === 0, "pagou só o custo da carta nova (8), sacrifício grátis");
  ok(g.player.hand.length === 0, "carta nova saiu da mão");
}

console.log("TESTE DE AJUSTES: OK (" + checks + " verificações)");
