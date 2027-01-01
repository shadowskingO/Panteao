/* Teste local da lista de ajustes: layout é conferido no CSS/DOM,
   aqui vão as regras (contra-ataque único, baralho de 56 espelhado
   com os 36 personagens divididos 18/18, Ressurreição, Hades dos
   dois lados, sacrifício) no motor real. */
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
  buildDuelDecks, buildFfaDecks, commandDeckCards, makeCard, defOf, resolveAttack,
  resolveAbility, sacrificeSummon, reviveFromSubmundo, ownSubmundoChars,
  newSide, ensurePlayableHand, drawCards, COMMANDS, ALL_DEFS,
  clearScenario, applyScenario, audioStartGame, audioSetScenario, audioStopGame, SOUND,
  dealDamage, continuousTicks, fxBackdropHTML, aiUseOneCommand,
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

/* 5) baralho de 56, ações espelhadas, 36 personagens divididos 18/18 */
for(let i = 0; i < 200; i++){
  const decks = T.buildDuelDecks();
  for(const side of ["player", "enemy"]){
    const deck = decks[side];
    ok(deck.length === 56, "baralho com 56 cartas");
    const chars = deck.filter(c => T.defOf(c).type === "personagem");
    const cmds = deck.filter(c => T.defOf(c).type === "comando");
    const scens = deck.filter(c => T.defOf(c).type === "cenario");
    ok(chars.length === 18 && cmds.length === 32 && scens.length === 6,
      "18 personagens + 32 comandos + 6 cenários");
    ok(cmds.filter(c => c.defId === "ressurreicao").length === 2, "2 Ressurreições por baralho");
    ok(cmds.filter(c => c.defId === "dissipar").length === 2, "2 Dissipar o Campo por baralho");
    ok(cmds.filter(c => c.defId === "bencao").length === 2, "2 Bênção do Olimpo por baralho");
    ok(cmds.filter(c => c.defId === "protecao").length === 2, "2 Proteção do Olimpo por baralho");
    const buckets = [
      chars.filter(c => T.defOf(c).tier === "Titã").length,
      chars.filter(c => T.defOf(c).tier !== "Titã" && T.defOf(c).cost <= 4).length,
      chars.filter(c => T.defOf(c).tier !== "Titã" && T.defOf(c).cost >= 5 && T.defOf(c).cost <= 6).length,
      chars.filter(c => T.defOf(c).tier !== "Titã" && T.defOf(c).cost >= 7).length
    ];
    /* pareamento por força: titãs sempre 2/2 e baratos 4/5; os caros
       (custo 7+ sem titã, 4 no total) podem ficar 2/2 ou 3/1 conforme
       o par de força parecida de cada sorteio */
    ok(buckets[0] === 2, "2 titãs por lado: " + buckets);
    ok((buckets[1] === 4 || buckets[1] === 5) &&
       buckets[3] >= 1 && buckets[3] <= 3 &&
       buckets[0] + buckets[1] + buckets[2] + buckets[3] === 18,
      "curva 2 titãs/4-5 baratos/médios/1-3 caros: " + buckets);
    /* 5 pacotes (12/11/11/11/11): personagens 4/3/4/3/4, cenários 2/2/1/1/0 */
    let off = 0;
    [4, 3, 4, 3, 4].forEach((want, pi) => {
      const size = [12, 11, 11, 11, 11][pi];
      const packet = deck.slice(off, off + size); off += size;
      ok(packet.filter(c => T.defOf(c).type === "personagem").length === want,
        "pacote " + pi + " com " + want + " personagens");
      ok(packet.filter(c => T.defOf(c).type === "cenario").length === [2, 2, 1, 1, 0][pi],
        "cenários no pacote " + pi);
    });
    ok(new Set(scens.map(c => c.defId)).size === 6 &&
       scens.some(c => c.defId === "floresta"),
       "os 6 cenários 1x cada, Floresta Sagrada sempre presente");
  }
  const allChars = decks.player.concat(decks.enemy)
    .filter(c => T.defOf(c).type === "personagem").map(c => c.defId);
  ok(allChars.length === 36 && new Set(allChars).size === 36,
    "todos os 36 personagens em toda partida, um de cada lado do par");
  ok(sameCounts(counts(decks.player.filter(c => T.defOf(c).type === "comando")),
                counts(decks.enemy.filter(c => T.defOf(c).type === "comando"))),
     "comandos espelhados nos dois lados");
  ok(sameCounts(counts(decks.player.filter(c => T.defOf(c).type === "cenario")),
                counts(decks.enemy.filter(c => T.defOf(c).type === "cenario"))),
     "mesmo conjunto de cenários");
}
/* modo 3: baralhos de 50, os 6 cenários 1x cada, Floresta sempre */
for(let i = 0; i < 200; i++){
  const decks = T.buildFfaDecks();
  for(const side of ["player", "enemy", "third"]){
    const deck = decks[side];
    ok(deck.length === 50, "baralho do modo 3 com 50 cartas");
    const scens = deck.filter(c => T.defOf(c).type === "cenario");
    ok(deck.filter(c => T.defOf(c).type === "personagem").length === 12 &&
       deck.filter(c => T.defOf(c).type === "comando").length === 32 &&
       scens.length === 6, "12 personagens + 32 comandos + 6 cenários (modo 3)");
    ok(new Set(scens.map(c => c.defId)).size === 6 &&
       scens.some(c => c.defId === "floresta"),
       "os 6 cenários 1x cada no modo 3, Floresta sempre presente");
  }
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
ok(camp.length === 22 && !camp.some(c => c.defId === "ressurreicao"), "campanha: 22 comandos, sem Ressurreição");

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
  /* qualquer personagem do próprio Submundo, mesmo deus caro, só os 5 dela */
  g = act({ type: "revive", handUid: g.player.hand[0].uid, targetUid: ownGod.uid });
  ok(g.player.field.some(c => c && c.uid === ownGod.uid), "Ressurreição traz deus do próprio Submundo");
  ok(g.player.fe === 5, "deus de custo 7 trazido pagando só os 5 da Ressurreição");
  g = act({ type: "revive", handUid: g.player.hand[0].uid, targetUid: ownMonster.uid });
  ok(g.player.field.some(c => c && c.uid === ownMonster.uid), "monstro voltou direto ao campo");
  ok(g.player.field.filter(c => c && c.uid === ownMonster.uid)[0].hp === T.defOf(ownMonster).hp, "monstro voltou com vida cheia");
  ok(g.player.fe === 0, "segunda Ressurreição custou só os 5 dela, com Fé insuficiente pro custo da carta trazida");
  ok(g.player.hand.length === 0, "carta de Ressurreição foi consumida");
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


/* 8) Dissipar o Campo via servidor: retira cenário, custa 1, sem cenário recusa */
{
  const room = { code: "ZEUS", swappedBy: { player: false, enemy: false }, freeAttack: null };
  let state = E.createDuel();
  E.restore(state);
  let g = E.getG();
  g.turn = "player"; g.player.fe = 5; g.player.maxFe = 5;
  const diss = T.makeCard("dissipar");
  const diss2 = T.makeCard("dissipar");
  const poseidon = T.makeCard("poseidon"); poseidon.hp = T.defOf(poseidon).hp + 3;
  g.player.hand = [diss, diss2];
  g.player.field = [poseidon, null, null];
  g.scenario = T.makeCard("oceano");
  state = E.serialize();
  function act2(action){
    E.restore(state);
    E.apply("player", action, room);
    state = E.serialize();
    E.restore(state);
    return E.getG();
  }
  g = act2({ type: "clearScenario", handUid: diss.uid });
  ok(!g.scenario, "cenário retirado do campo");
  ok(g.player.fe === 4, "Dissipar custou 1 de Fé");
  ok(g.player.field[0].hp === T.defOf(poseidon).hp, "bônus de +3 de vida removido junto");
  ok(g.player.hand.length === 1, "carta Dissipar foi consumida");
  let threw2 = false;
  try { act2({ type: "clearScenario", handUid: diss2.uid }); }
  catch(e){ threw2 = !!e.onlineError; }
  ok(threw2, "sem cenário ativo, servidor recusa e não gasta a carta");
  E.restore(state);
  ok(E.getG().player.hand.length === 1, "carta continua na mão após recusa");
}

/* 9) tema sem cenário: toca sem cenário, pausa com cenário, volta ao retirar */
{
  const made = [];
  global.Audio = class {
    constructor(){ this.paused = true; this.volume = 0; this.currentTime = 0; this.duration = 176; made.push(this); }
    play(){ this.paused = false; return Promise.resolve(); }
    pause(){ this.paused = true; }
  };
  T.SOUND.on = true;
  T.audioStartGame(null);
  ok(made.length === 2 && made.some(a => !a.paused), "tema tocando sem cenário");
  ok(made[0].src === "assets/tema-sem-cenario.mp3", "tema é o arquivo enviado");
  T.audioSetScenario("oceano");
  ok(made.every(a => a.paused || a.volume < 0.16), "tema saindo ao entrar cenário");
  T.audioSetScenario(null);
  ok(made.some(a => !a.paused), "tema volta ao retirar o cenário");
  T.audioStopGame();
  T.SOUND.on = false;
  delete global.Audio;
}


/* 10) dano de habilidade ignora a DEF (menos Cérbero); fundo = arte do cenário */
{
  const g = freshGame();
  const ciclope = T.makeCard("ciclope"); ciclope.hp = 13;
  const atlas = T.makeCard("atlas"); atlas.hp = 24; /* DEF 9 */
  const teseu = T.makeCard("teseu"); teseu.hp = 13; /* DEF 4 */
  g.player.field[0] = ciclope; g.enemy.field[0] = atlas; g.enemy.field[1] = teseu;
  T.resolveAbility(ciclope, teseu); /* Pedrada 6 cheios, ignora DEF 4 */
  ok(teseu.hp === 7, "Pedrada 6 contra DEF 4 causou 6 cheios");
  ciclope.abilityUsed = false;
  T.resolveAbility(ciclope, atlas); /* 6 cheios contra DEF 9 */
  ok(atlas.hp === 18, "Pedrada contra DEF 9 causou 6 cheios");
  const cronos = T.makeCard("cronos"); cronos.hp = 26; cronos.tickOn = true;
  g.player.field[0] = cronos;
  T.continuousTicks("player"); /* 2 direto, ignorando DEF 9 e 4 */
  ok(atlas.hp === 16 && teseu.hp === 5, "Devorar o Tempo ignora a DEF (2 cheio em todos)");
  ok(T.fxBackdropHTML("oceano").includes('class="fx-scen-art" src="assets/cards/oceano.webp"'),
     "fundo do tabuleiro é a arte da carta de cenário");
  ok(T.fxBackdropHTML(null) === "", "sem cenário, fundo neutro");
}


/* 10b) Gaia: maior tanque, menor ATQ dos titãs, Mãe Terra */
{
  const g = freshGame();
  const gaia = T.makeCard("gaia"); const gd = T.defOf(gaia);
  ok(gd.tier === "Titã" && gd.aff === "natureza" && gd.role === "tanque" && gd.gender === "f", "Gaia titã natureza tanque fêmea");
  ok(gd.cost === 10 && gd.atk === 9 && gd.def === 11 && gd.hp === 28, "Gaia 10/9/11/28");
  const titans = ["cronos","atlas","prometeu"].map(id => T.defOf(T.makeCard(id)));
  ok(titans.every(t => gd.def > t.def && gd.hp > t.hp && gd.atk < t.atk), "Gaia maior DEF/vida e menor ATQ dos titãs");
  const ally = T.makeCard("teseu"); ally.hp = 13; /* DEF 4 */
  const zeus = T.makeCard("zeus"); /* ATQ 10 */
  const ciclope = T.makeCard("ciclope");
  g.player.field[0] = gaia; g.player.field[1] = ally;
  g.enemy.field[0] = zeus; g.enemy.field[1] = ciclope;
  /* antes de ativar: dano cheio (10-4=6) */
  T.resolveAttack(zeus, ally, 0);
  ok(ally.hp === 7, "sem Mãe Terra ativada, dano cheio: " + ally.hp);
  ally.hp = 13;
  T.resolveAbility(gaia, null);
  ok(gaia.auraOn, "Mãe Terra ativada");
  /* ataque: 10-4=6 -> 3 */
  T.resolveAttack(zeus, ally, 0);
  ok(ally.hp === 10, "ataque 6 virou 3 com Mãe Terra: " + ally.hp);
  /* habilidade ignora DEF, Mãe Terra corta depois: Pedrada 6 -> 3 */
  T.resolveAbility(ciclope, ally);
  ok(ally.hp === 7, "habilidade 6 virou 3: " + ally.hp);
  /* ímpar arredonda para baixo: dano 7 -> 3; mínimo 1: dano 1 continua 1 */
  ok(T.dealDamage(ally, 7, {source: zeus, kind: "counter"}) === 3, "7 vira 3 (para baixo)");
  ok(T.dealDamage(ally, 1, {source: zeus, kind: "counter"}) === 1, "1 continua 1 (mínimo)");
  /* a própria Gaia também é protegida: Zeus 10-11 = mínimo 1 */
  const gaiaHp = gaia.hp;
  T.resolveAttack(zeus, gaia, 0);
  ok(gaia.hp === gaiaHp - 1, "Gaia protegida pela própria Mãe Terra: " + gaia.hp);
  /* Cronos ignora DEF, mas Mãe Terra corta: 2 -> 1 */
  ally.hp = 13; ally.fallen = false; ally.destroyed = false;
  g.player.field[1] = ally;
  const cronos = T.makeCard("cronos"); cronos.tickOn = true;
  g.enemy.field[0] = cronos; g.enemy.field[1] = null;
  const allyHp = ally.hp;
  T.continuousTicks("enemy");
  ok(ally.hp === allyHp - 1, "Devorar o Tempo 2 virou 1 no aliado: " + ally.hp);
  /* Gaia sai de campo: proteção acaba */
  g.player.field[0] = null;
  ok(T.dealDamage(ally, 8, {source: cronos, kind: "counter"}) === 8, "sem Gaia em campo, dano volta cheio");
}

/* 11) IA dissipa cenário que favorece o jogador */
(async function(){
  const g = freshGame();
  g.turn = "enemy"; g.enemy.fe = 5;
  const poseidon = T.makeCard("poseidon"); poseidon.hp = 22;
  const teseu = T.makeCard("teseu"); teseu.hp = 13;
  g.player.field[0] = poseidon; g.enemy.field[0] = teseu;
  g.scenario = T.makeCard("oceano");
  g.enemy.hand = [T.makeCard("dissipar")];
  const acted = await T.aiUseOneCommand();
  ok(acted && !g.scenario, "IA retirou o Oceano que buffava só o jogador");
  ok(g.enemy.fe === 4, "IA pagou 1 de Fé no Dissipar");
  ok(poseidon.hp === 19, "Poseidon perdeu o +3 de vida do cenário");
  console.log("TESTE DE AJUSTES: OK (" + checks + " verificações)");
})().catch(e => { console.error(e); process.exit(1); });
