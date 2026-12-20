/* Salas online 1vs1 do Panteão.
   Estado guardado no Vercel Blob privado (uma sala = um JSON).
   Código da sala: nome de deus/personagem sorteado (ZEUS, HADES...),
   sem acento; colisão com sala ativa ganha número curto (ZEUS7). */
const crypto = require("crypto");
const engine = require("../lib/engine-loader.js");

const GODS = ["ZEUS","HADES","ATENA","POSEIDON","ARES","APOLO","ARTEMIS","HERMES",
  "AFRODITE","HEFESTO","DEMETER","DIONISIO","CRONOS","ATLAS","PROMETEU",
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

async function blob(){
  return import("@vercel/blob");
}
async function loadRoom(code){
  const { get } = await blob();
  try {
    const result = await get("salas/" + code + ".json", { access: "private", useCache: false });
    if (!result || result.statusCode !== 200) return null;
    const text = await new Response(result.stream).text();
    return JSON.parse(text);
  } catch (e) {
    return null;
  }
}
async function saveRoom(room){
  const { put } = await blob();
  room.updatedAt = Date.now();
  await put("salas/" + room.code + ".json", JSON.stringify(room), {
    access: "private",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
    cacheControlMaxAge: 0
  });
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
      let room = null;
      for (let attempt = 0; attempt < 40 && !room; attempt++) {
        const base = GODS[Math.floor(Math.random() * GODS.length)];
        const code = attempt < GODS.length ? base : base + (2 + Math.floor(Math.random() * 8));
        const existing = await loadRoom(code);
        if (isActive(existing)) continue;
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
      /* polling só lê: gravar aqui poderia sobrescrever uma jogada simultânea */
      return res.status(200).json(publicView(room, side));
    }

    if (op === "action") {
      if (room.status === "waiting") return res.status(409).json({ ok: false, error: "Aguardando o amigo entrar na sala." });
      if (typeof body.version === "number" && body.version !== room.version) {
        return res.status(409).json({ ok: false, error: "A partida mudou. Atualizando…", ...publicView(room, side) });
      }
      engine.restore(room.state);
      try {
        engine.apply(side, body.action || {}, room);
      } catch (e) {
        if (e.onlineError) return res.status(422).json({ ok: false, error: e.message, ...publicView(room, side) });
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
