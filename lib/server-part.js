
/* ================= ONLINE 1vs1 (servidor autoritativo) =================
   Este trecho é anexado ao motor do jogo (game1+2+3) para rodar na
   função serverless da Vercel. As regras são exatamente as mesmas do
   duelo contra a máquina; só muda quem comanda cada lado. */
SOUND.on = false;

function onlineCreateDuel(){
  var decks = buildDuelDecks();
  G = {
    mode:"duel", turn:"player", round:1, busy:false, over:false, swapped:false,
    enemyFirstTurn:true,
    player:newSide(decks.player), enemy:newSide(decks.enemy),
    enemyName:"Amigo", enemySub:"Online",
    scenario:null, selectedHand:null, pending:null, log:[], bossTurns:0, submundoPoints:0,
    hint:"", logSeq:0
  };
  drawCards("player", 5); drawCards("enemy", 5);
  ensurePlayableHand("player"); ensurePlayableHand("enemy");
  logMsg("<b>O duelo online começou.</b> 30 de Glória para cada lado. Que os deuses estejam com você.", "good");
  return onlineSerialize();
}
function onlineSerialize(){
  var clone = JSON.parse(JSON.stringify(G, function(k, v){
    if(k === "lastAttacker") return v ? {__uid: v.uid} : null;
    if(k === "selectedHand" || k === "pending" || k === "processingDeaths") return undefined;
    return v;
  }));
  clone.uidSeq = uidSeq;
  return clone;
}
function onlineRestore(state){
  G = JSON.parse(JSON.stringify(state));
  uidSeq = G.uidSeq || 1000;
  delete G.uidSeq;
  G.selectedHand = null; G.pending = null; G.busy = false;
  var byUid = {};
  ["player","enemy"].forEach(function(s){
    ["hand","deck","discard","submundo"].forEach(function(pile){
      (G[s][pile] || []).forEach(function(c){ if(c) byUid[c.uid] = c; });
    });
    G[s].field.forEach(function(c){ if(c) byUid[c.uid] = c; });
  });
  if(G.scenario) byUid[G.scenario.uid] = G.scenario;
  Object.keys(byUid).forEach(function(uid){
    var c = byUid[uid];
    if(c.lastAttacker && c.lastAttacker.__uid) c.lastAttacker = byUid[c.lastAttacker.__uid] || null;
  });
}
function onlineWinner(){
  if(!G || !G.over) return null;
  if(G.winnerSide) return G.winnerSide;
  if(G.enemy.gloria <= 0) return "player";
  if(G.player.gloria <= 0) return "enemy";
  return null;
}
function onlineCheckEnd(){
  if(G.over) return true;
  if(G.enemy.gloria <= 0 || G.player.gloria <= 0){
    G.over = true;
    G.winnerSide = G.enemy.gloria <= 0 ? "player" : "enemy";
    logMsg("<b>Fim do duelo!</b> A Glória de um dos panteões chegou a zero na rodada " + G.round + ".", "good");
    return true;
  }
  return false;
}
function onlineStartTurn(side, room){
  G.turn = side;
  room.swappedBy[side] = false;
  var p = G[side];
  var firstTurn = (side === "enemy" && G.enemyFirstTurn);
  if(firstTurn){
    G.enemyFirstTurn = false; /* segundo jogador: sem subir Fé nem comprar no 1º turno */
  } else {
    if(side === "player") G.round++;
    p.maxFe = Math.min(10, p.maxFe + 1);
    drawCards(side, 2);
  }
  refillFe(side);
  fieldChars(side).forEach(function(c){ c.abilityUsed = false; });
}
function onlineEndTurn(side, room){
  continuousTicks(side);
  if(onlineCheckEnd()) return;
  fieldChars(side).forEach(function(c){ if(c.stunned > 0) c.stunned--; });
  room.freeAttack = null;
  room.flock = null;
  onlineStartTurn(other(side), room);
}
function findHand(side, uid){
  var idx = G[side].hand.findIndex(function(c){ return c.uid === uid; });
  return idx < 0 ? null : {idx: idx, inst: G[side].hand[idx], def: defOf(G[side].hand[idx])};
}
function findField(uid){
  var found = null;
  ["player","enemy"].forEach(function(s){
    G[s].field.forEach(function(c, i){ if(c && c.uid === uid) found = {inst: c, side: s, slot: i}; });
  });
  return found;
}
function err(msg){ var e = new Error(msg); e.onlineError = true; throw e; }

/* Revoada em Bando (Harpia) no online: 3 ataques de 4 de dano com o
   alvo escolhido UM A UM, igual ao duelo local — carta inimiga ou a
   Glória, misturando. O primeiro ataque vem com a carta de Habilidade
   (action "command"); os que faltam ficam em room.flock e cada alvo
   seguinte chega como action "flockHit", com o campo já atualizado
   (se um alvo caiu, escolhe outro ou a Glória). Enquanto a Revoada
   não termina, nenhuma outra jogada passa — nem encerrar o turno —
   igual ao local. Se a Harpia cair no meio (dano devolvido) ou a
   Glória zerar, os ataques que faltam param. */
function onlineFlockTarget(side, action){
  if(action.targetUid === "gloria") return "gloria";
  var tf = findField(action.targetUid);
  if(!tf || tf.side !== other(side))
    err("Escolha um inimigo ou a Glória para este ataque da Revoada em Bando.");
  return tf.inst;
}
function onlineAfterFlockHit(side, room, caster, hitNo, hitsLeft){
  checkDeaths();
  if(onlineCheckEnd()){ room.flock = null; return; }
  if(hitsLeft > 0 && caster.hp > 0 && !caster.destroyed && sideOf(caster) === side){
    room.flock = {side: side, casterUid: caster.uid, hitsLeft: hitsLeft};
  } else {
    room.flock = null;
    if(hitsLeft > 0)
      logMsg("A <b>Revoada em Bando</b> parou no ataque " + hitNo +
        ": a Harpia não está mais em campo para continuar.");
  }
}

/* Aplica uma intenção do jogador `side`. room guarda swappedBy/freeAttack.
   Retorna nada; lança erro com mensagem amigável se a jogada é inválida. */
function onlineApply(side, action, room){
  if(!G) err("Partida não encontrada.");
  if(action.type === "resign"){
    if(G.over) err("A partida já acabou.");
    G.over = true; G.winnerSide = other(side);
    room.freeAttack = null; room.flock = null;
    logMsg(side === "player" ? "Você desistiu do duelo." : "O oponente desistiu do duelo.", "bad");
    return;
  }
  if(G.over) err("A partida já acabou.");
  if(G.turn !== side) err("Não é o seu turno.");
  var foe = other(side);
  var p = G[side];

  /* Revoada começada não cancela nem deixa encerrar o turno no meio */
  if(room.flock && room.flock.side === side && action.type !== "flockHit")
    err("Termine os ataques da Revoada em Bando antes de continuar.");

  if(action.type === "endTurn"){ onlineEndTurn(side, room); return; }

  /* ataques 2 e 3 da Revoada: alvo escolhido um a um, sem gastar carta */
  if(action.type === "flockHit"){
    var flock = room.flock;
    if(!flock || flock.side !== side) err("Não há Revoada em Bando esperando alvo.");
    var flockCasterF = findField(flock.casterUid);
    if(!flockCasterF || flockCasterF.side !== side ||
       flockCasterF.inst.hp <= 0 || flockCasterF.inst.destroyed){
      room.flock = null;
      err("A Harpia não está mais em campo para continuar a Revoada.");
    }
    var flockHitNo = 4 - flock.hitsLeft;
    var flockTarget = onlineFlockTarget(side, action);
    room.flock = null;
    flockHit(flockCasterF.inst, flockTarget, flockHitNo);
    onlineAfterFlockHit(side, room, flockCasterF.inst, flockHitNo, flock.hitsLeft - 1);
    return;
  }

  /* sacrifício grátis sem substituir: a carta sai de campo direto
     para o Submundo do dono, sem custo de Fé e sem habilidade de
     queda, liberando o espaço (a confirmação é no cliente) */
  if(action.type === "sacrificeFree"){
    var sacFreeSlot = action.slot;
    if(typeof sacFreeSlot !== "number" || !p.field[sacFreeSlot])
      err("Escolha uma carta sua em campo para sacrificar.");
    if(action.uid !== undefined && p.field[sacFreeSlot].uid !== action.uid)
      err("Essa carta não está mais nesse espaço do campo.");
    if(!sacrificeToSubmundo(side, sacFreeSlot))
      err("Não deu para sacrificar agora.");
    onlineCheckEnd();
    return;
  }

  /* segundo golpe da Fúria: não consome carta */
  if(action.type === "freeAttack"){
    var free = room.freeAttack;
    if(!free || free.side !== side) err("Não há ataque extra esperando.");
    var atkF = findField(free.attackerUid);
    if(!atkF || atkF.side !== side || atkF.inst.hp <= 0) { room.freeAttack = null; err("O atacante caiu."); }
    var targetF = action.targetUid === "gloria" ? "gloria" : (findField(action.targetUid) || {}).inst;
    if(action.targetUid !== "gloria"){
      var tf = findField(action.targetUid);
      if(!tf || tf.side !== foe) err("Alvo inválido.");
      targetF = tf.inst;
    } else if(!(fieldChars(foe).length === 0 || defOf(atkF.inst).fly)) err("A Glória está protegida pelos defensores.");
    room.freeAttack = null;
    resolveAttack(atkF.inst, targetF, free.bonus || 0);
    onlineCheckEnd();
    return;
  }

  var hand = findHand(side, action.handUid);
  if(!hand) err("Essa carta não está na sua mão.");
  var d = hand.def;
  /* trocar a carta da mão por outra do baralho (swap) é grátis;
     sacrificar para substituir exige a Fé suficiente da carta nova,
     igual a invocar em espaço livre */
  if(action.type !== "swap" && d.cost > p.fe)
    err("Fé insuficiente para " + d.name + ".");

  if(action.type === "summon"){
    if(d.type !== "personagem") err("Essa carta não é um personagem.");
    if(fieldChars(side).length >= 3) err("Seu campo está cheio (3 personagens). Sacrifique uma carta sua para colocar outra no lugar.");
    var slot = (typeof action.slot === "number" && !p.field[action.slot]) ? action.slot : p.field.indexOf(null);
    summon(side, hand.idx, slot);
    return;
  }
  if(action.type === "sacrificeSummon"){
    /* o sacrifício é grátis e a carta nova paga o custo normal
       (Fé conferida acima) */
    if(d.type !== "personagem") err("Essa carta não é um personagem.");
    var sacSlot = action.slot;
    if(typeof sacSlot !== "number" || !p.field[sacSlot])
      err("Escolha uma carta sua em campo para sacrificar.");
    if(!sacrificeSummon(side, hand.idx, sacSlot))
      err("Não deu para sacrificar e invocar agora.");
    return;
  }
  if(action.type === "revive"){
    /* Ressurreição: qualquer personagem do próprio Submundo ao campo.
       Cobra só o custo dela (5, conferido acima) — nunca o da carta trazida.
       Campo cheio não bloqueia: com `slot` ocupado ela entra por cima da
       carta que estava no tabuleiro, que vai para o Submundo no lugar
       (troca, sem habilidade de queda — igual ao sacrifício). */
    if(d.kind !== "reviveMonster") err("Comando inválido.");
    var monster = ownSubmundoChars(side)
      .filter(function(c){ return c.uid === action.targetUid; })[0] || null;
    if(!monster) err("Escolha uma carta do seu Submundo para a Ressurreição.");
    var revSlot = (typeof action.slot === "number") ? action.slot : undefined;
    if(revSlot !== undefined && !p.field[revSlot])
      err("Escolha uma carta sua em campo para sair no lugar.");
    if(revSlot === undefined && fieldChars(side).length >= 3)
      err("Seu campo está cheio: escolha qual carta sua sai para o Submundo no lugar.");
    var revVictim = revSlot !== undefined ? p.field[revSlot] : null;
    consumeHandCard(side, hand.idx);
    if(reviveFromSubmundo(side, side, monster, revSlot))
      logMsg((side === "player" ? "Você usou" : "O oponente usou") + " <b>Ressurreição</b>: <b>" +
        esc(defOf(monster).name) + "</b> voltou do Submundo " +
        (revVictim
          ? "por cima de <b>" + esc(defOf(revVictim).name) + "</b>, que foi para o Submundo no lugar!"
          : "direto ao campo, com a vida cheia!"));
    return;
  }
  if(action.type === "scenario"){
    if(d.type !== "cenario") err("Essa carta não é um cenário.");
    p.fe -= d.cost;
    p.hand.splice(hand.idx, 1);
    if(G.scenario) p.discard.push(G.scenario);
    applyScenario(hand.inst, side);
    return;
  }
  if(action.type === "clearScenario"){
    if(d.kind !== "clearScenario") err("Comando inválido.");
    if(!G.scenario) err("Não há cenário ativo para retirar.");
    consumeHandCard(side, hand.idx);
    clearScenario(side);
    return;
  }
  if(action.type === "swap"){
    if(room.swappedBy[side]) err("Você já trocou uma carta neste turno.");
    var inst = p.hand.splice(hand.idx, 1)[0];
    p.discard.push(inst);
    room.swappedBy[side] = true;
    drawCards(side, 1);
    logMsg((side === "player" ? "Você trocou <b>" : "O oponente trocou <b>") + esc(defOf(inst).name) + "</b> por outra carta do baralho.");
    return;
  }
  if(action.type === "inspire"){
    if(d.kind !== "inspire") err("Comando inválido.");
    if(!fieldChars(side).length) err("Você não tem personagens em campo para inspirar.");
    consumeHandCard(side, hand.idx);
    fieldChars(side).forEach(function(t){
      t.atkBonus += d.amount;
      t.cmdMarks.inspirar = (t.cmdMarks.inspirar || 0) + 1;
    });
    drawCards(side, 1);
    logMsg(side === "player"
      ? "Você <b>inspirou as tropas</b>: +1 de ATQ para todos e comprou 1 carta."
      : "O oponente <b>inspirou as tropas</b>: +1 de ATQ para todos.");
    return;
  }
  if(action.type === "bencao"){
    if(d.kind !== "recoverActions") err("Comando inválido.");
    if(!ownSubmundoActions(side).length)
      err("Nenhuma carta de ação sua já usada no Submundo.");
    if(!playBencao(side, hand.idx, action.targetUids || []))
      err("Escolha até 2 cartas de ação já usadas do seu Submundo.");
    return;
  }
  if(action.type === "protecao"){
    if(d.kind !== "gloriaShield") err("Comando inválido.");
    if(p.gloriaShield) err("Já há um escudo armado na sua Glória — ele não acumula.");
    playProtecao(side, hand.idx);
    return;
  }
  if(action.type === "command"){
    if(d.type !== "comando") err("Essa carta não é um comando.");
    var casterF = findField(action.casterUid);
    if(!casterF || casterF.side !== side) err("Escolha um personagem seu em campo.");
    var caster = casterF.inst;
    if(caster.stunned > 0 && (d.kind === "attack" || d.kind === "ability"))
      err(defOf(caster).name + " está atordoado e não age neste turno.");

    if(d.kind === "attack"){
      var target;
      if(action.targetUid === "gloria"){
        if(!(fieldChars(foe).length === 0 || defOf(caster).fly))
          err("A Glória está protegida pelos defensores.");
        target = "gloria";
      } else {
        var tf2 = findField(action.targetUid);
        if(!tf2 || tf2.side !== foe) err("Escolha um personagem inimigo como alvo.");
        target = tf2.inst;
      }
      consumeHandCard(side, hand.idx);
      resolveAttack(caster, target, d.bonus || 0);
      if(!onlineCheckEnd() && (d.hits || 1) > 1 && caster.hp > 0 && sideOf(caster) === side){
        room.freeAttack = {side: side, attackerUid: caster.uid, bonus: d.bonus || 0};
        logMsg("<b>Fúria:</b> " + esc(defOf(caster).name) + " ataca de novo! Escolha o alvo.");
      }
      return;
    }
    if(d.kind === "ability"){
      if(caster.abilityUsed) err(defOf(caster).name + " já usou a habilidade neste turno.");
      var block = abilityBlockReason(caster);
      if(block) err("A habilidade de " + defOf(caster).name + " não pode ser usada agora: " + block + ".");
      var abKind = defOf(caster).ability.kind;
      var target2 = null;
      if(abKind === "flockAttack"){
        /* primeiro ataque da Revoada: gasta a carta de Habilidade e
           a Fé (conferida acima); os próximos alvos vêm um a um */
        target2 = onlineFlockTarget(side, action);
        consumeHandCard(side, hand.idx);
        beginAbility(caster);
        flockHit(caster, target2, 1);
        onlineAfterFlockHit(side, room, caster, 1, 2);
        return;
      }
      if(ABILITY_TARGET[abKind]){
        /* habilidade de dano mirado sem defensor acerta a Glória
           direto (Cérbero, Minotauro, Ciclope): sem alvo para clicar,
           o resolveAbility do motor cuida disso com target null.
           Destruição direta (Zeus/Atlas/Medusa) continua exigindo
           alvo e nunca vira dano na Glória. */
        var gloriaShot = (abKind === "damageOne" || abKind === "tripleAttack") &&
          !fieldChars(foe).length;
        if(!gloriaShot){
          var tf3 = findField(action.targetUid);
          if(!tf3) err("Escolha o alvo da habilidade.");
          if(ABILITY_TARGET[abKind] === "enemy" && tf3.side !== foe) err("O alvo precisa ser um inimigo.");
          if(ABILITY_TARGET[abKind] === "ally" && tf3.side !== side) err("O alvo precisa ser um aliado seu.");
          if(abKind === "mountAlly" && (tf3.inst === caster || tf3.inst.stunned > 0))
            err("A Montaria Alada leva outro aliado seu em campo, que não esteja atordoado.");
          target2 = tf3.inst;
        }
      } else if(abKind === "reviveSubmundo"){
        /* Hades traz de qualquer Submundo, o dele ou o do oponente */
        target2 = (p.submundo || []).concat(G[foe].submundo || [])
          .filter(function(c){ return c.uid === action.targetUid; })[0] || null;
        if(!target2) err("Escolha uma carta de um dos Submundos.");
      }
      consumeHandCard(side, hand.idx);
      resolveAbility(caster, target2);
      onlineCheckEnd();
      return;
    }
    /* comandos de apoio */
    consumeHandCard(side, hand.idx);
    if(d.kind === "heal"){
      logMsg((side === "player" ? "Você comandou" : "O oponente comandou") + " <b>Cura dos Deuses</b> em " + esc(defOf(caster).name) + ".");
      healChar(caster, d.amount);
    } else if(d.kind === "defense"){
      caster.defBonus += d.amount;
      caster.cmdMarks.escudo = (caster.cmdMarks.escudo || 0) + 1;
      logMsg("<b>" + esc(defOf(caster).name) + "</b> levantou o escudo: +2 de DEF.");
    } else if(d.kind === "counter"){
      caster.thorns = Math.max(caster.thorns, d.amount);
      logMsg("<b>" + esc(defOf(caster).name) + "</b> está de guarda para contra-atacar uma única vez.");
    } else err("Comando desconhecido.");
    return;
  }
  err("Ação desconhecida.");
}

/* Visão do jogador: mão do oponente e baralhos viram contagem, nunca conteúdo. */
function onlineSanitize(viewer, room){
  var foe = other(viewer);
  function dummy(n){ var a = []; for(var i = 0; i < n; i++) a.push({uid: -1 - i, defId: "ataque", type: "comando"}); return a; }
  function cleanSide(s, isViewer){
    var src = G[s];
    return {
      gloria: src.gloria, maxGloria: src.maxGloria, gloriaShield: !!src.gloriaShield,
      fe: src.fe, maxFe: src.maxFe,
      feStealNext: src.feStealNext || 0, feBonusNext: src.feBonusNext || 0,
      hand: isViewer ? JSON.parse(JSON.stringify(src.hand)) : dummy(src.hand.length),
      deck: dummy(src.deck.length),
      discard: dummy((src.discard || []).length),
      field: JSON.parse(JSON.stringify(src.field, function(k, v){ return k === "lastAttacker" ? null : v; })),
      submundo: JSON.parse(JSON.stringify(src.submundo || [], function(k, v){ return k === "lastAttacker" ? null : v; }))
    };
  }
  var log = (G.log || []).map(function(l){
    var html = l.html.replace("O baralho de você foi", "O seu baralho foi").replace("O baralho de o oponente foi", "O baralho do oponente foi"), cls = l.cls;
    if(viewer === "enemy"){
      html = html.replace(/você curou/g, "@@VCUROU@@").replace(/Você/g, "@@VOCE@@")
                 .replace(/do oponente/g, "@@DOOP@@").replace(/o oponente/g, "você")
                 .replace(/O oponente/g, "Você").replace(/@@VOCE@@/g, "o oponente")
                 .replace(/@@DOOP@@/g, "seu")
                 .replace(/com você/g, "com o oponente")
                 .replace(/@@VCUROU@@/g, "o oponente curou");
      if(cls === "good") cls = "bad"; else if(cls === "bad") cls = "good";
    }
    return {html: html, cls: cls};
  });
  return {
    mode: "duel",
    turn: G.turn === viewer ? "player" : "enemy",
    round: G.round, busy: false, over: !!G.over,
    swapped: !!room.swappedBy[viewer],
    player: cleanSide(viewer, true),
    enemy: cleanSide(foe, false),
    enemyName: "Amigo", enemySub: "Online · sala " + room.code,
    scenario: G.scenario ? JSON.parse(JSON.stringify(G.scenario)) : null,
    selectedHand: null, pending: null,
    log: log, logSeq: G.logSeq || 0, hint: "", submundoPoints: G.submundoPoints || 0
  };
}

module.exports = {
  createDuel: onlineCreateDuel,
  restore: onlineRestore,
  serialize: onlineSerialize,
  apply: onlineApply,
  sanitize: onlineSanitize,
  winner: onlineWinner,
  getG: function(){ return G; }
};
