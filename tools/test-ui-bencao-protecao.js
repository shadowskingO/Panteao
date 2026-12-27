/* Regressão (relato do Mateus jogando em 26/12/2026): Bênção e
   Proteção do Olimpo "não funcionavam" — no online, os cliques
   play-bencao/bencao-confirm/play-protecao não estavam na lista de
   ações interceptadas, caíam no handler local, mudavam só a tela e a
   sincronização seguinte apagava tudo (escudo "desativava sozinho",
   cartas da Bênção não voltavam).
   Este teste carrega os arquivos do cliente (game1+2+3+online) num
   DOM mínimo e simula os cliques reais da interface, online e local. */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const root = path.join(__dirname, "..");

const clickHandlers = [];
function makeEl(name) {
  const classes = new Set();
  const el = {
    _name: name, dataset: {}, hidden: false, textContent: "", innerHTML: "",
    value: "", checked: false, disabled: false,
    classList: {
      add: c => classes.add(c), remove: c => classes.delete(c),
      contains: c => classes.has(c),
      toggle: (c, force) => { if (force === undefined) force = !classes.has(c);
        force ? classes.add(c) : classes.delete(c); return force; }
    },
    style: new Proxy({}, { get: () => "", set: () => true }),
    addEventListener: () => {}, setAttribute: () => {}, removeAttribute: () => {},
    getAttribute: () => null, appendChild: () => {}, removeChild: () => {},
    querySelector: () => makeEl("q"), querySelectorAll: () => [],
    closest: () => null, focus: () => {}, select: () => {}, click: () => {},
    scrollIntoView: () => {}, getBoundingClientRect: () => ({ left: 0, top: 0, width: 10, height: 10 })
  };
  return el;
}
const els = {};
const documentStub = {
  querySelector: sel => els[sel] || (els[sel] = makeEl(sel)),
  querySelectorAll: () => [],
  getElementById: id => els["#" + id] || (els["#" + id] = makeEl("#" + id)),
  createElement: () => makeEl("created"),
  addEventListener: (type, fn, capture) => {
    if (type === "click") clickHandlers.push({ fn, capture: !!capture });
  },
  body: makeEl("body"), hidden: false
};
const sandbox = {
  console, setTimeout, clearTimeout, setInterval, clearInterval,
  document: documentStub,
  window: { scrollTo: () => {}, addEventListener: () => {} },
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  navigator: {},
  location: { search: "", origin: "http://localhost", pathname: "/" },
  history: { replaceState: () => {} },
  fetch: () => Promise.reject(new Error("sem rede no teste")),
  confirm: () => true,
  requestAnimationFrame: () => 0,
  URLSearchParams
};
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
for (const f of ["game1.js", "game2.js", "game3.js", "online.js"])
  vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), sandbox, { filename: f });

function run(code) { return vm.runInContext(code, sandbox); }
function click(action, attrs) {
  const el = makeEl("btn");
  el.getAttribute = k => k === "data-action" ? action : (attrs && attrs[k]) || null;
  el.closest = () => el;
  let stopped = false;
  const ev = { target: el, preventDefault: () => {},
    stopPropagation: () => { stopped = true; } };
  /* captura antes de bolha, igual ao navegador (o handler online é captura) */
  const ordered = clickHandlers.filter(h => h.capture)
    .concat(clickHandlers.filter(h => !h.capture));
  for (const h of ordered) { h.fn(ev); if (stopped) break; }
}
function assert(c, m) { if (!c) throw new Error("FALHOU: " + m); console.log("ok -", m); }
const sleep = ms => new Promise(r => setTimeout(r, ms));

(async function main() {
  /* ---------- ONLINE: clique tem que ir pro servidor ---------- */
  run(`
    ONLINE.active = true; ONLINE.code = "ZEUS";
    sentActions = [];
    onlineSend = function(a){ sentActions.push(JSON.parse(JSON.stringify(a))); };
    G = { mode:"duel", turn:"player", round:3, busy:false, over:false, swapped:false,
      enemyFirstTurn:false, scenario:null, selectedHand:null, pending:null,
      log:[], logSeq:0, hint:"", submundoPoints:0,
      enemyName:"Amigo", enemySub:"Online",
      player:newSide([]), enemy:newSide([]) };
    G.player.fe = 10; G.player.maxFe = 10;
    G.enemy.fe = 10; G.enemy.maxFe = 10;
    usada1 = makeCard("ataque"); usada2 = makeCard("furia");
    G.player.submundo = [usada1, usada2];
    ben = makeCard("bencao"); prot = makeCard("protecao");
    G.player.hand = [ben, prot];
  `);
  /* Proteção: seleciona a carta e clica em armar */
  run(`G.selectedHand = 1;`);
  click("play-protecao");
  let sent = run(`sentActions`);
  assert(sent.length === 1 && sent[0].type === "protecao",
    "online: clique em Armar Proteção manda a ação pro servidor (não resolve local)");
  assert(run(`G.player.gloriaShield`) === undefined && run(`G.player.hand.length`) === 2,
    "online: estado local não muda sozinho (quem muda é o servidor)");

  /* Bênção: abre a escolha, toca nas 2 usadas e confirma */
  run(`G.selectedHand = 0;`);
  click("play-bencao");
  assert(run(`G.pending && G.pending.type`) === "bencao-pick",
    "online: clique em Usar Bênção abre a escolha no Submundo");
  click("submundo-pick", { "data-side": "player", "data-uid": String(run(`usada1.uid`)) });
  click("submundo-pick", { "data-side": "player", "data-uid": String(run(`usada2.uid`)) });
  assert(run(`G.pending.picks.length`) === 2, "online: as 2 ações usadas foram escolhidas");
  click("bencao-confirm");
  sent = run(`sentActions`);
  assert(sent.length === 2 && sent[1].type === "bencao" &&
    sent[1].targetUids.length === 2,
    "online: confirmar a Bênção manda as 2 cartas escolhidas pro servidor");
  assert(run(`G.player.hand.length`) === 2 && run(`G.player.submundo.length`) === 2,
    "online: mão/Submundo locais intactos até o servidor responder");

  /* ---------- LOCAL (contra a máquina): fluxo inteiro pela tela ---------- */
  run(`
    ONLINE.active = false;
    G = { mode:"duel", turn:"player", round:3, busy:false, over:false, swapped:false,
      enemyFirstTurn:false, scenario:null, selectedHand:null, pending:null,
      log:[], logSeq:0, hint:"", submundoPoints:0,
      enemyName:"Panteão Rival", enemySub:"Controlado pela máquina",
      player:newSide([]), enemy:newSide([]) };
    G.player.fe = 10; G.player.maxFe = 10;
    G.enemy.fe = 4; G.enemy.maxFe = 4;
    usada1 = makeCard("ataque"); usada2 = makeCard("furia");
    G.player.submundo = [usada1, usada2];
    ben = makeCard("bencao"); prot = makeCard("protecao");
    G.player.hand = [ben, prot];
    G.player.field = [makeCard("pegaso"), null, null];
    G.enemy.field = [makeCard("harpia"), null, null];
  `);
  /* usa a Bênção pela tela: toca na carta, escolhe as 2, confirma */
  click("hand-card", { "data-hand": "0" });
  assert(run(`G.pending && G.pending.type`) === "bencao-pick",
    "local: tocar na Bênção abre a escolha no Submundo");
  click("submundo-pick", { "data-side": "player", "data-uid": String(run(`usada1.uid`)) });
  click("submundo-pick", { "data-side": "player", "data-uid": String(run(`usada2.uid`)) });
  click("bencao-confirm");
  assert(run(`G.player.fe`) === 5 &&
    run(`G.player.hand.some(c => c.uid === usada1.uid)`) &&
    run(`G.player.hand.some(c => c.uid === usada2.uid)`),
    "local: Bênção pagou 5 e trouxe as 2 ações usadas para a mão");

  /* arma a Proteção pela tela e passa o turno inteiro */
  run(`G.selectedHand = G.player.hand.findIndex(c => c.defId === "protecao");`);
  click("play-protecao");
  assert(run(`G.player.gloriaShield`) === true && run(`G.player.fe`) === 2,
    "local: Proteção armou o escudo pagando 3");
  click("end-turn");
  /* turno da máquina roda com esperas; aguarda voltar pro jogador */
  for (let i = 0; i < 40 && run(`G.turn`) !== "player"; i++) await sleep(500);
  assert(run(`G.turn`) === "player", "local: turno voltou para o jogador");
  assert(run(`G.player.gloriaShield`) === true,
    "local: escudo continua armado depois do fim da jogada, do turno e do turno do oponente");

  /* primeiro dano direto na Glória: bloqueia e só então some */
  run(`damageGloria("player", 7);`);
  assert(run(`G.player.gloria`) === 30 && run(`G.player.gloriaShield`) === false,
    "local: escudo bloqueou o dano direto e só então sumiu");
  run(`damageGloria("player", 7);`);
  assert(run(`G.player.gloria`) === 23,
    "local: sem escudo, o próximo dano direto entra");

  console.log("\nTUDO OK");
})().catch(e => { console.error(e); process.exit(1); });
