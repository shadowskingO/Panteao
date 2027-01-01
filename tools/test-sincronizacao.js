/* Teste da sincronização de 22/12/2026 (base -> Vercel/GitHub):
   36 personagens divididos 18/18 em toda partida (baralhos de 56,
   2 titãs por lado), sacrificar e invocar exigindo a Fé da carta nova, sacrifício
   grátis sem substituir, habilidade de dano sem defensor na Glória
   (destruição direta sem alvo não vira dano), voo do Pégaso/Harpia
   e Revoada em Bando com alvo escolhido um a um — tudo também no
   servidor autoritativo (lib/server-part.js). */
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
  buildDuelDecks, makeCard, defOf, CHARACTERS, continuousTicks,
  setG: function(g){ G = g; }, getG: function(){ return G; }
};`;
const m = new Module(path.join(root, "tools", "engine-sync-runtime.js"), null);
m.filename = path.join(root, "tools", "engine-sync-runtime.js");
m.paths = Module._nodeModulePaths(root);
m._compile(stubs + "\n" + parts.join("\n") + "\n" + expose, m.filename);
const E = m.exports;
const T = E.__test;
let checks = 0;
function ok(cond, msg){ checks++; if(!cond) throw new Error("FALHOU: " + msg); }
function counts(cards){ const c = {}; cards.forEach(x => { c[x.defId] = (c[x.defId] || 0) + 1; }); return c; }
function sameCounts(a, b){
  const ka = Object.keys(a).sort(), kb = Object.keys(b).sort();
  return JSON.stringify(ka) === JSON.stringify(kb) && ka.every(k => a[k] === b[k]);
}

/* 1) todos os 36 em toda partida, 18/18, 2 titãs por lado, 56 cartas */
for(let i = 0; i < 500; i++){
  const decks = T.buildDuelDecks();
  const allChars = [];
  for(const side of ["player", "enemy"]){
    const deck = decks[side];
    ok(deck.length === 56, "baralho com 56 cartas");
    const chars = deck.filter(c => T.defOf(c).type === "personagem");
    ok(chars.length === 18, "18 personagens por lado");
    ok(deck.filter(c => T.defOf(c).type === "comando").length === 32, "32 comandos");
    ok(deck.filter(c => T.defOf(c).type === "cenario").length === 6, "6 cenários");
    ok(chars.filter(c => T.defOf(c).tier === "Titã").length === 2, "2 titãs por lado");
    ok(new Set(chars.map(c => c.defId)).size === 18, "sem repetição no lado");
    allChars.push(...chars.map(c => c.defId));
    /* 5 pacotes (12/11/11/11/11): personagens 4/3/4/3/4 */
    let off = 0;
    [4, 3, 4, 3, 4].forEach((want, p) => {
      const size = [12, 11, 11, 11, 11][p];
      const packet = deck.slice(off, off + size); off += size;
      ok(packet.filter(c => T.defOf(c).type === "personagem").length === want,
        "pacote " + p + " com " + want + " personagens");
    });
  }
  ok(allChars.length === 36 && new Set(allChars).size === 36,
    "os 36 personagens entram, cada um uma vez, divididos 18/18");
  ok(sameCounts(counts(decks.player.filter(c => T.defOf(c).type === "comando")),
                counts(decks.enemy.filter(c => T.defOf(c).type === "comando"))),
     "comandos espelhados");
  ok(sameCounts(counts(decks.player.filter(c => T.defOf(c).type === "cenario")),
                counts(decks.enemy.filter(c => T.defOf(c).type === "cenario"))),
     "mesmo conjunto de cenários");
}

/* cenário de servidor: estado serializado/restaurado a cada ação */
function serverGame(setup){
  const room = { code: "ZEUS", swappedBy: { player: false, enemy: false },
    freeAttack: null, flock: null };
  let state = E.createDuel();
  E.restore(state);
  const g = E.getG();
  g.turn = "player"; g.player.fe = 10; g.player.maxFe = 10;
  g.player.hand = []; g.player.field = [null, null, null]; g.player.submundo = [];
  g.enemy.hand = []; g.enemy.field = [null, null, null]; g.enemy.submundo = [];
  g.enemy.gloria = 30; g.player.gloria = 30; g.scenario = null;
  setup(g);
  state = E.serialize();
  return {
    room,
    act(side, action){
      E.restore(state);
      E.apply(side, action, room);
      state = E.serialize();
      E.restore(state);
      return E.getG();
    },
    actFails(side, action){
      E.restore(state);
      let threw = false;
      try { E.apply(side, action, room); } catch(e){ threw = !!e.onlineError; }
      state = E.serialize();
      E.restore(state);
      return { threw, g: E.getG() };
    },
    g(){ E.restore(state); return E.getG(); }
  };
}
const inst = id => T.makeCard(id);
const cmd = id => T.makeCard(id);

/* 2) sacrificar e invocar em cima exige a Fé da carta nova (26/12) */
{
  const victim = inst("sereia"), newcomer = inst("zeus"); /* custo 8 */
  const S = serverGame(g => {
    g.player.fe = 2;
    g.player.field = [victim, null, null];
    g.player.hand = [newcomer];
  });
  const r = S.actFails("player", { type: "sacrificeSummon", handUid: newcomer.uid, slot: 0 });
  ok(r.threw, "Fé curta bloqueia sacrificar e invocar");
  ok(r.g.player.field[0] && r.g.player.field[0].defId === "sereia", "vítima continua em campo");
  ok(r.g.player.fe === 2 && r.g.player.hand.length === 1, "nada gasto na recusa");
}
{
  const victim = inst("sereia"), newcomer = inst("zeus");
  const S = serverGame(g => {
    g.player.fe = 10;
    g.player.field = [victim, null, null];
    g.player.hand = [newcomer];
  });
  const g = S.act("player", { type: "sacrificeSummon", handUid: newcomer.uid, slot: 0 });
  ok(g.player.fe === 2, "com Fé de sobra paga o custo inteiro (8)");
}

/* 3) sacrifício grátis sem substituir no servidor */
{
  const victim = inst("teseu");
  const S = serverGame(g => {
    g.player.fe = 3;
    g.player.field = [victim, inst("quiron"), null];
  });
  let r = S.actFails("player", { type: "sacrificeFree", slot: 0, uid: 999999 });
  ok(r.threw && r.g.player.field[0], "uid errado recusado sem tirar a carta");
  const g = S.act("player", { type: "sacrificeFree", slot: 0, uid: victim.uid });
  ok(g.player.field[0] === null, "espaço ficou livre");
  ok(g.player.submundo.some(c => c.defId === "teseu"), "carta foi para o Submundo");
  ok(g.player.fe === 3, "sacrifício grátis: Fé intacta");
  r = S.actFails("player", { type: "sacrificeFree", slot: 0 });
  ok(r.threw, "slot vazio recusado");
}

/* 4) habilidade de dano sem defensor acerta a Glória; destruição não */
{
  const ciclope = inst("ciclope"), hab = cmd("habilidade");
  const S = serverGame(g => {
    g.player.field = [ciclope, null, null];
    g.player.hand = [hab];
  });
  const g = S.act("player", { type: "command", handUid: hab.uid, casterUid: ciclope.uid });
  ok(g.enemy.gloria === 24, "Pedrada sem defensor: 6 direto na Glória (30->" + g.enemy.gloria + ")");
}
{
  const cerbero = inst("cerbero"), hab = cmd("habilidade");
  const S = serverGame(g => {
    g.player.field = [cerbero, null, null];
    g.player.hand = [hab];
  });
  const g = S.act("player", { type: "command", handUid: hab.uid, casterUid: cerbero.uid });
  ok(g.enemy.gloria === 30 - 3 * T.defOf(cerbero).atk,
    "Cérbero sem defensor: 3 mordidas na Glória (30->" + g.enemy.gloria + ")");
}
{
  const quimera = inst("quimera"), hab = cmd("habilidade");
  const S = serverGame(g => {
    g.player.field = [quimera, null, null];
    g.player.hand = [hab];
  });
  const g = S.act("player", { type: "command", handUid: hab.uid, casterUid: quimera.uid });
  ok(g.enemy.gloria === 27, "Sopro de Fogo sem defensor: 3 na Glória");
}
{
  const zeus = inst("zeus"), hab = cmd("habilidade");
  const S = serverGame(g => {
    g.player.field = [zeus, null, null];
    g.player.hand = [hab];
  });
  const r = S.actFails("player", { type: "command", handUid: hab.uid, casterUid: zeus.uid });
  ok(r.threw && r.g.enemy.gloria === 30 && r.g.player.hand.length === 1,
    "Raio Supremo sem alvo: recusado, não vira dano na Glória nem gasta a carta");
}
{
  /* Cronos: Devorar o Tempo sem defensor morde a Glória no fim do turno */
  const cronos = inst("cronos"); cronos.tickOn = true;
  const S = serverGame(g => { g.player.field = [cronos, null, null]; });
  const g = S.act("player", { type: "endTurn" });
  ok(g.enemy.gloria === 28, "Devorar o Tempo sem defensor: 2 na Glória");
}

/* 5) voo: ataque normal do Pégaso/Harpia direto na Glória, sem destruição */
for(const id of ["pegaso", "harpia"]){
  const flyer = inst(id), atk = cmd("ataque");
  const S = serverGame(g => {
    g.player.field = [flyer, null, null];
    g.enemy.field = [inst("minotauro"), null, null]; /* defensor em campo */
    g.player.hand = [atk];
  });
  const g = S.act("player", { type: "command", handUid: atk.uid,
    casterUid: flyer.uid, targetUid: "gloria" });
  ok(g.enemy.gloria === 30 - T.defOf(flyer).atk,
    id + " voou por cima do defensor e bateu na Glória");
  ok(g.player.field.some(c => c && c.defId === id), id + " não foi destruído pelo voo");
  ok(T.defOf(flyer).fly && T.defOf(flyer).passive &&
     T.defOf(flyer).passive.name === "Voo", id + " tem a passiva curta Voo");
}

/* 6) Revoada em Bando no servidor: alvo um a um, misturando carta/Glória */
{
  const harpia = inst("harpia"), hab = cmd("habilidade");
  const foe1 = inst("ares"); /* DEF 3, vida 14: Revoada ignora DEF, 4 cheios */
  const foe2 = inst("teseu"); foe2.hp = 1; /* cai com os 4 cheios */
  const S = serverGame(g => {
    g.player.field = [harpia, null, null];
    g.enemy.field = [foe1, foe2, null];
    g.player.hand = [hab];
  });
  /* ataque 1: na carta (gasta a carta de Habilidade) */
  let g = S.act("player", { type: "command", handUid: hab.uid,
    casterUid: harpia.uid, targetUid: foe1.uid });
  ok(g.enemy.field[0].hp === 10, "revoada 1: 4 cheios ignorando DEF no Ares");
  ok(g.player.hand.length === 0, "carta de Habilidade gasta no 1º ataque");
  ok(S.room.flock && S.room.flock.hitsLeft === 2, "faltam 2 ataques escolhidos um a um");
  /* no meio da Revoada nenhuma outra jogada passa, nem encerrar turno */
  let r = S.actFails("player", { type: "endTurn" });
  ok(r.threw && r.g.turn === "player", "não encerra o turno no meio da Revoada");
  /* ataque 2: derruba o Teseu */
  g = S.act("player", { type: "flockHit", targetUid: foe2.uid });
  ok(!g.enemy.field.some(c => c && c.defId === "teseu") &&
     g.enemy.submundo.some(c => c.defId === "teseu"), "revoada 2: Teseu caiu e foi ao Submundo");
  ok(S.room.flock && S.room.flock.hitsLeft === 1, "falta 1 ataque");
  /* ataque 3: direto na Glória, misturando */
  g = S.act("player", { type: "flockHit", targetUid: "gloria" });
  ok(g.enemy.gloria === 26, "revoada 3: 4 direto na Glória");
  ok(!S.room.flock, "Revoada terminou");
  r = S.actFails("player", { type: "flockHit", targetUid: "gloria" });
  ok(r.threw, "sem Revoada pendente, flockHit é recusado");
  g = S.act("player", { type: "endTurn" });
  ok(g.turn === "enemy", "depois da Revoada o turno encerra normal");
}
{
  /* Revoada zerando a Glória para no meio e encerra a partida */
  const harpia = inst("harpia"), hab = cmd("habilidade");
  const S = serverGame(g => {
    g.enemy.gloria = 5;
    g.player.field = [harpia, null, null];
    g.player.hand = [hab];
  });
  let g = S.act("player", { type: "command", handUid: hab.uid,
    casterUid: harpia.uid, targetUid: "gloria" });
  ok(g.enemy.gloria === 1 && S.room.flock, "revoada 1 na Glória: 5->1, continua");
  g = S.act("player", { type: "flockHit", targetUid: "gloria" });
  ok(g.enemy.gloria <= 0 && g.over && !S.room.flock,
    "revoada 2 zerou a Glória: partida acabou e a Revoada parou");
}

/* 7) Deméter da campanha: +4 vida máxima e cura 10 (desc e efeito) */
{
  const src = fs.readFileSync(path.join(root, "game3.js"), "utf8");
  ok(src.includes('desc:"Todos os heróis ganham +4 de vida máxima e curam 10."'),
    "Bênção de Deméter: +4 vida máxima e cura 10");
  ok(src.includes("c.hpBonus += 4") && src.includes("c.hp + 10"),
    "efeito da Deméter aplica +4 de teto e cura 10");
}

/* 8) áudios novos presentes e referenciados */
{
  const game1 = fs.readFileSync(path.join(root, "game1.js"), "utf8");
  for(const f of ["camada-floresta.mp3", "camada-oceano.mp3", "camada-etna.mp3",
                  "camada-tempestade.mp3", "camada-batalha.mp3",
                  "dano-carta.mp3", "dano-gloria.mp3", "habilidade-coro.mp3"]){
    ok(fs.existsSync(path.join(root, "assets", f)), "assets/" + f + " existe");
    ok(game1.includes("assets/" + f), "assets/" + f + " referenciado no cliente");
    /* viaja em pedaços .b64 (upload inteiro não cabe) e remonta igual */
    const chunkDir = path.join(root, "assets", "audio-chunks", f.replace(".mp3", ""));
    const parts = fs.readdirSync(chunkDir).filter(x => x.endsWith(".b64")).sort();
    ok(parts.length >= 1, f + " tem pedaços em audio-chunks");
    const rebuilt = Buffer.concat(parts.map(x =>
      Buffer.from(fs.readFileSync(path.join(chunkDir, x), "utf8").trim(), "base64")));
    ok(rebuilt.equals(fs.readFileSync(path.join(root, "assets", f))),
      f + " remontado dos pedaços é idêntico ao arquivo");
  }
  const online = fs.readFileSync(path.join(root, "online.js"), "utf8");
  ok(online.includes('"sacrifice-free-start"') && online.includes('"sacrificeFree"'),
    "cliente online intercepta o sacrifício grátis");
  ok(online.includes('"flockHit"') && online.includes("flockPending"),
    "cliente online escolhe os alvos da Revoada um a um");
  const room = fs.readFileSync(path.join(root, "api", "room.js"), "utf8");
  ok(!/op === "state"[\s\S]{0,400}blob\(\)/.test(room),
    "polling de estado não toca no Blob (só memória/long-polling)");
}

console.log("TESTE DE SINCRONIZAÇÃO: OK (" + checks + " verificações)");
