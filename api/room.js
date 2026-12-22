/* Salas online 1vs1 do Panteão.
   Estado guardado na memória da função (Map global): polling NÃO
   consome operação de armazenamento. O Vercel Blob privado virou só
   backup de escrita (1 put por jogada) para recuperar a sala se a
   função reiniciar — o polling de 1,5s lendo o Blob a cada vez
   estourou as 10.000 Simple Requests/mês do plano gratuito em um
   dia (20/12/2026) e a store foi pausada por 30 dias. Se o Blob
   falhar/pausar, um circuit-breaker desliga o backup por 15 min e o
   jogo segue só na memória, sem erro para o jogador.
   Código da sala: nome de deus/personagem sorteado (ZEUS, HADES...),
   sem acento; colisão com sala ativa ganha número curto (ZEUS7). */
const crypto = require("crypto");
const engine = require("../lib/engine-loader.js");

const GODS = ["ZEUS","HADES","ATENA","POSEIDON","ARES","APOLO","ARTEMIS","HERMES",
  "AFRODITE","HEFESTO","DEMETER","DIONISIO","CRONOS","ATLAS","PROMETEU","GAIA",
  "HERCULES","AQUILES","PERSEU","TESEU","ODISSEU","MEDUSA","CERBERO",
  "PEGASO","QUIMERA","HIDRA","ESFINGE","CICLOPE","MINOTAURO","TRITAO","SEREIA"];
const ROOM_TTL_MS = 1000 * 60 * 60 * 6; /* sala vale 6h */

function normalizeCode(raw){
  return String(raw || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 16);
}
function hashToken(token){
  return crypto.createHash("sha256").update(String(token)).digest("hex");
}
function newToken(){ return crypto.randomBytes(18).toString("hex"); }

/* Memória da instância: sobrevive entre requisições enquanto a função
   estiver quente. Com tráfego baixo (dois amigos), os dois caem na
   mesma instância; se uma requisição cair em outra, o cliente repete
   automaticamente e o backup no Blob (quando ativo) recupera a sala. */
const ROOMS = globalThis.__panteaoRooms || (globalThis.__panteaoRooms = new Map());
const WAITERS = globalThis.__panteaoWaiters || (globalThis.__panteaoWaiters = new Map());
const INSTANCE_ID = crypto.randomBytes(3).toString("hex");
let blobDownUntil = 0; /* circuit-breaker do backup no Blob */

/* Long-polling: quem espera a jogada do amigo fica com UMA requisição
   aberta; o servidor só responde quando a versão da sala muda (ou no
   timeout). Jogo de turnos parado = quase zero requisição, em vez de
   bater no servidor a cada 1,5s dos dois lados. */
function notifyWaiters(code){
  const set = WAITERS.get(code);
  if (!set) return;
  WAITERS.delete(code);
  for (const resolve of set) resolve();
}
function waitForChange(code, ms){
  return new Promise(resolve => {
    let set = WAITERS.get(code);
    if (!set) { set = new Set(); WAITERS.set(code, set); }
    const done = () => { clearTimeout(timer); set.delete(done); resolve(); };
    const timer = setTimeout(done, ms);
    set.add(done);
  });
}

async function blob(){
  return import("@vercel/blob");
}
async function loadRoom(code){
  const cached = ROOMS.get(code);
  if (cached) return cached;
  if (Date.now() < blobDownUntil) return null;
  try {
    const { get } = await blob();
    const result = await get("salas/" + code + ".json", { access: "private", useCache: false });
    if (!result || result.statusCode !== 200) return null;
    const text = await new Response(result.stream).text();
    const room = JSON.parse(text);
    ROOMS.set(code, room);
    return room;
  } catch (e) {
    blobDownUntil = Date.now() + 15 * 60 * 1000;
    return null;
  }
}
async function saveRoom(room){
  room.updatedAt = Date.now();
  ROOMS.set(room.code, room);
  notifyWaiters(room.code);
  /* faxina ocasional de salas expiradas */
  if (ROOMS.size > 50) {
    for (const [code, r] of ROOMS) if (!isActive(r)) ROOMS.delete(code);
  }
  if (Date.now() < blobDownUntil) return;
  try {
    const { put } = await blob();
    await put("salas/" + room.code + ".json", JSON.stringify(room), {
      access: "private",
      contentType: "application/json",
      addRandomSuffix: false,
      allowOverwrite: true,
      cacheControlMaxAge: 0
    });
  } catch (e) {
    /* store pausada/limite: segue só na memória, sem derrubar a partida */
    blobDownUntil = Date.now() + 15 * 60 * 1000;
  }
}
function isActive(room){
  return room && (Date.now() - room.updatedAt) < ROOM_TTL_MS;
}
function sideOfToken(room, token){
  if (!token) return null;
  const h = hashToken(token);
  if (room.tokenHashes.player === h) return "player";
  if (room.tokenHashes.enemy === h) return "enemy";
  return null;
}
function publicView(room, side){
  const view = room.state ? (engine.restore(room.state), engine.sanitize(side, room)) : null;
  const foe = side === "player" ? "enemy" : "player";
  return {
    ok: true,
    srv: INSTANCE_ID,
    code: room.code,
    version: room.version,
    status: room.status, /* waiting | playing | over */
    youAre: side === "player" ? "host" : "guest",
    yourTurn: room.status === "playing" && view.turn === "player",
    winner: room.winner ? (room.winner === side ? "you" : "friend") : null,
    rematch: {
      you: !!room.rematch[side],
      friend: !!room.rematch[foe]
    },
    friendSeenAgoMs: room.lastSeen[foe] ? Date.now() - room.lastSeen[foe] : null,
    freeAttack: room.freeAttack && room.freeAttack.side === side
      ? { attackerUid: room.freeAttack.attackerUid, bonus: room.freeAttack.bonus || 0 }
      : null,
    /* Revoada em Bando esperando o próximo alvo (só quem está atacando vê) */
    flock: room.flock && room.flock.side === side
      ? { casterUid: room.flock.casterUid, hitsLeft: room.flock.hitsLeft }
      : null,
    game: room.status === "waiting" ? null : view
  };
}

module.exports = async function handler(req, res){
  res.setHeader("Cache-Control", "no-store");
  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
    const op = body.op || (req.query && req.query.op);

    if (op === "create") {
      /* sorteia nome de deus; se a sala estiver ativa, tenta outro / número */
      /* Escolhe entre os deuses livres na memória, sem leitura de
         armazenamento por tentativa. O desenho antigo sorteava e lia
         o Blob a cada colisão — com muitas salas de teste ativas
         (só há 30 nomes), criar sala podia custar dezenas de leituras. */
      const free = GODS.filter(g => !isActive(ROOMS.get(g)));
      let room = null;
      for (let attempt = 0; attempt < 40 && !room; attempt++) {
        const base = free.length
          ? free[Math.floor(Math.random() * free.length)]
          : GODS[Math.floor(Math.random() * GODS.length)];
        const code = free.length ? base : base + (2 + Math.floor(Math.random() * 8));
        if (isActive(ROOMS.get(code))) continue;
        const token = newToken();
        room = {
          code,
          createdAt: Date.now(),
          updatedAt: Date.now(),
          version: 1,
          status: "waiting",
          tokenHashes: { player: hashToken(token), enemy: null },
          state: null,
          swappedBy: { player: false, enemy: false },
          freeAttack: null,
          flock: null,
          rematch: { player: false, enemy: false },
          lastSeen: { player: Date.now(), enemy: null },
          winner: null
        };
        await saveRoom(room);
        return res.status(200).json({ ...publicView(room, "player"), token });
      }
      return res.status(503).json({ ok: false, error: "Os deuses estão ocupados. Tenta criar a sala de novo." });
    }

    const code = normalizeCode(body.code || (req.query && req.query.code));
    if (!code) return res.status(400).json({ ok: false, error: "Falta o código da sala." });
    const room = await loadRoom(code);
    if (!isActive(room)) {
      return res.status(404).json({ ok: false, error: "Sala " + code + " não encontrada (ou já expirou). Confira o nome do deus." });
    }

    if (op === "join") {
      if (room.tokenHashes.enemy) {
        return res.status(409).json({ ok: false, error: "A sala " + code + " já tem dois jogadores." });
      }
      const token = newToken();
      room.tokenHashes.enemy = hashToken(token);
      room.state = engine.createDuel();
      room.status = "playing";
      room.version++;
      room.lastSeen.enemy = Date.now();
      await saveRoom(room);
      return res.status(200).json({ ...publicView(room, "enemy"), token });
    }

    const side = sideOfToken(room, body.token);
    if (!side) return res.status(403).json({ ok: false, error: "Você não está nesta sala. Entre com o código de novo." });
    room.lastSeen[side] = Date.now();

    if (op === "state") {
      /* Long-polling: se o cliente já tem esta versão, segura a
         resposta até a sala mudar ou estourar o tempo pedido.
         Só lê memória: zero operação de armazenamento. */
      const waitMs = Math.min(Math.max(Number(body.wait) || 0, 0), 25000);
      if (waitMs > 0 && body.sinceVersion === room.version) {
        await waitForChange(code, waitMs);
        room.lastSeen[side] = Date.now();
      }
      return res.status(200).json(publicView(room, side));
    }

    if (op === "action") {
      if (room.status === "waiting") return res.status(409).json({ ok: false, error: "Aguardando o amigo entrar na sala." });
      if (typeof body.version === "number" && body.version !== room.version) {
        return res.status(409).json({ ...publicView(room, side), ok: false, error: "A partida mudou. Atualizando…" });
      }
      engine.restore(room.state);
      try {
        engine.apply(side, body.action || {}, room);
      } catch (e) {
        if (e.onlineError) return res.status(422).json({ ...publicView(room, side), ok: false, error: e.message });
        throw e;
      }
      room.state = engine.serialize();
      room.winner = engine.winner();
      if (room.winner) room.status = "over";
      room.version++;
      await saveRoom(room);
      return res.status(200).json(publicView(room, side));
    }

    if (op === "rematch") {
      if (room.status !== "over") return res.status(409).json({ ok: false, error: "A partida ainda não acabou." });
      room.rematch[side] = true;
      if (room.rematch.player && room.rematch.enemy) {
        /* revanche: quem jogava em segundo começa desta vez */
        const swap = room.tokenHashes.player;
        room.tokenHashes.player = room.tokenHashes.enemy;
        room.tokenHashes.enemy = swap;
        const seenSwap = room.lastSeen.player;
        room.lastSeen.player = room.lastSeen.enemy;
        room.lastSeen.enemy = seenSwap;
        room.state = engine.createDuel();
        room.status = "playing";
        room.winner = null;
        room.rematch = { player: false, enemy: false };
        room.swappedBy = { player: false, enemy: false };
        room.freeAttack = null;
        room.flock = null;
        room.version++;
        await saveRoom(room);
        const newSide = side === "player" ? "enemy" : "player";
        return res.status(200).json(publicView(room, newSide));
      }
      room.version++;
      await saveRoom(room);
      return res.status(200).json(publicView(room, side));
    }

    return res.status(400).json({ ok: false, error: "Operação desconhecida." });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ ok: false, error: "Erro no servidor da sala. Tenta de novo em alguns segundos." });
  }
};
