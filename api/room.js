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

/* Nome de perfil do jogador (definido uma vez no aparelho, usado em
   qualquer sala). Sanitização autoritativa aqui: no máximo 16
   caracteres, sem HTML/controle; nome vazio = padrão Jogador N.
   "Você"/"o oponente" são reservados porque a crônica 1vs1 troca
   esses termos conforme quem está lendo. */
function sanitizeName(raw){
  let name = String(raw || "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/[<>&"'`]/g, "")
    .replace(/\s+/g, " ").trim();
  name = Array.from(name).slice(0, 16).join("").trim();
  const lower = name.toLowerCase();
  if (lower.includes("você") || lower.includes("voce") ||
      lower.includes("o oponente")) return null;
  return name || null;
}
const SEAT_DEFAULT = { player: "Jogador 1", enemy: "Jogador 2", third: "Jogador 3" };
/* Nomes de exibição por assento: perfil ou padrão; duplicados na
   mesma sala ganham sufixo (2), (3) sem passar de 16 caracteres. */
function displayNames(room){
  const seats = seatsOf(room);
  const seen = new Map();
  const out = {};
  for (const seat of seats) {
    if (!room.tokenHashes[seat]) { out[seat] = null; continue; }
    const base = (room.names && room.names[seat]) || null;
    if (!base) { out[seat] = null; continue; }
    const key = base.toLowerCase();
    const n = (seen.get(key) || 0) + 1;
    seen.set(key, n);
    if (n === 1) out[seat] = base;
    else {
      const suffix = " (" + n + ")";
      out[seat] = Array.from(base).slice(0, 16 - suffix.length).join("").trim() + suffix;
    }
  }
  return out;
}
function lobbyNames(room){
  const disp = displayNames(room);
  const out = {};
  for (const seat of seatsOf(room))
    out[seat] = room.tokenHashes[seat] ? (disp[seat] || SEAT_DEFAULT[seat]) : null;
  return out;
}
/* Reaplica os nomes de exibição no estado da partida (renomear). */
function applyNamesToState(room){
  if (!room.state) return;
  const disp = displayNames(room);
  engine.restore(room.state);
  const G = engine.getG();
  if (!G.sideNames) G.sideNames = {};
  for (const seat of seatsOf(room))
    G.sideNames[seat] = room.mode === "ffa"
      ? (disp[seat] || SEAT_DEFAULT[seat]) : disp[seat];
  room.state = engine.serialize();
}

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
const SEATS = ["player", "enemy", "third"];
function seatsOf(room){ return room.mode === "ffa" ? SEATS : SEATS.slice(0, 2); }
function sideOfToken(room, token){
  if (!token) return null;
  const h = hashToken(token);
  for (const seat of seatsOf(room))
    if (room.tokenHashes[seat] && room.tokenHashes[seat] === h) return seat;
  return null;
}
function publicView(room, side){
  const view = room.state ? (engine.restore(room.state), engine.sanitize(side, room)) : null;
  const seats = seatsOf(room);
  const foes = seats.filter(s => s !== side);
  const joined = seats.filter(s => room.tokenHashes[s]).length;
  return {
    ok: true,
    srv: INSTANCE_ID,
    code: room.code,
    mode: room.mode || "duel",
    playersJoined: joined,
    playersTotal: seats.length,
    names: lobbyNames(room),
    yourName: (room.names && room.names[side]) || null,
    winnerName: room.winner
      ? (displayNames(room)[room.winner] || SEAT_DEFAULT[room.winner]) : null,
    version: room.version,
    status: room.status, /* waiting | playing | over */
    youAre: side === "player" ? "host" : "guest",
    yourSeat: side,
    eliminated: !!(view && view.player && view.player.eliminated),
    yourTurn: room.status === "playing" && view.turn === "player",
    winner: room.winner ? (room.winner === side ? "you" : "friend") : null,
    winnerSeat: room.winner || null,
    rematch: {
      you: !!room.rematch[side],
      friend: foes.some(s => room.rematch[s]),
      count: seats.filter(s => room.rematch[s]).length
    },
    friendSeenAgoMs: foes.some(s => room.lastSeen[s])
      ? Date.now() - Math.max(...foes.map(s => room.lastSeen[s] || 0)) : null,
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
      const mode = body.mode === "ffa" ? "ffa" : "duel";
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
          mode,
          createdAt: Date.now(),
          updatedAt: Date.now(),
          version: 1,
          status: "waiting",
          tokenHashes: { player: hashToken(token), enemy: null, third: null },
          names: { player: sanitizeName(body.name), enemy: null, third: null },
          state: null,
          swappedBy: { player: false, enemy: false, third: false },
          freeAttack: null,
          flock: null,
          rematch: { player: false, enemy: false, third: false },
          lastSeen: { player: Date.now(), enemy: null, third: null },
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
      const seats = seatsOf(room);
      const seat = seats.find(s => !room.tokenHashes[s]);
      if (!seat) {
        return res.status(409).json({ ok: false, error: "A sala " + code + " já está cheia (" + seats.length + " jogadores)." });
      }
      const token = newToken();
      room.tokenHashes[seat] = hashToken(token);
      if (!room.names) room.names = { player: null, enemy: null, third: null };
      room.names[seat] = sanitizeName(body.name);
      room.lastSeen[seat] = Date.now();
      if (seats.every(s => room.tokenHashes[s])) {
        const disp = displayNames(room);
        room.state = room.mode === "ffa" ? engine.createFfa(disp) : engine.createDuel(disp);
        room.status = "playing";
      }
      room.version++;
      await saveRoom(room);
      return res.status(200).json({ ...publicView(room, seat), token });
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

    if (op === "rename") {
      if (!room.names) room.names = { player: null, enemy: null, third: null };
      room.names[side] = sanitizeName(body.name);
      applyNamesToState(room);
      room.version++;
      await saveRoom(room);
      return res.status(200).json(publicView(room, side));
    }

    if (op === "action") {
      if (room.status === "waiting") return res.status(409).json({ ok: false, error: "Aguardando os outros jogadores entrarem na sala." });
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
      const seats = seatsOf(room);
      if (seats.every(s => room.rematch[s])) {
        /* revanche: rotaciona os assentos, quem jogava em segundo
           (ou o próximo) começa desta vez */
        const oldTokens = { ...room.tokenHashes };
        const oldSeen = { ...room.lastSeen };
        const oldNames = { ...(room.names || {}) };
        seats.forEach((seat, i) => {
          const from = seats[(i + 1) % seats.length];
          room.tokenHashes[seat] = oldTokens[from];
          room.lastSeen[seat] = oldSeen[from];
          if (!room.names) room.names = {};
          room.names[seat] = oldNames[from] || null;
        });
        const disp = displayNames(room);
        room.state = room.mode === "ffa" ? engine.createFfa(disp) : engine.createDuel(disp);
        room.status = "playing";
        room.winner = null;
        room.rematch = { player: false, enemy: false, third: false };
        room.swappedBy = { player: false, enemy: false, third: false };
        room.freeAttack = null;
        room.flock = null;
        room.version++;
        await saveRoom(room);
        const newSide = seats[(seats.indexOf(side) + seats.length - 1) % seats.length];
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
