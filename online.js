/* ================= ONLINE 1vs1 COM AMIGOS =================
   Sala com código = nome de deus sorteado (ZEUS, HADES...).
   O servidor (api/room.js) é a autoridade das regras e guarda a
   partida; aqui a gente só mostra o estado e manda as intenções.
   Polling curto: se o celular bloquear a tela, ao voltar a partida
   continua de onde parou. */
var ONLINE = {
  active: false, code: null, token: null, version: 0, status: null,
  pollTimer: null, sending: false, lastLogSeq: 0, overShown: false
};

function onlineSaveSession(){
  try { localStorage.setItem("panteao-online", JSON.stringify({code: ONLINE.code, token: ONLINE.token})); } catch(e){}
}
function onlineSavedSession(){
  try { return JSON.parse(localStorage.getItem("panteao-online") || "null"); } catch(e){ return null; }
}
function onlineMsg(text, isError){
  var el = document.getElementById("online-msg");
  if(el){ el.innerHTML = text; el.className = "online-msg" + (isError ? " error" : ""); }
}
async function onlineApi(payload){
  var res = await fetch("/api/room", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(payload)
  });
  var data = null;
  try { data = await res.json(); } catch(e){}
  if(!data) throw new Error("Sem resposta do servidor. Confira a internet e tente de novo.");
  return {status: res.status, data: data};
}
function onlineInviteLink(){
  return location.origin + location.pathname + "?sala=" + ONLINE.code;
}
function onlineShowLobby(){
  showScreen("screen-online");
  document.getElementById("online-code").textContent = ONLINE.code || "—";
  document.getElementById("online-invite").value = ONLINE.code ? onlineInviteLink() : "";
  onlineMsg(ONLINE.status === "waiting"
    ? "Sala criada! Manda o código <b>" + ONLINE.code + "</b> ou o link de convite pro seu amigo. Quando ele entrar, a partida começa sozinha."
    : "Conectando à sala <b>" + ONLINE.code + "</b>…");
}
async function onlineCreate(){
  onlineMsg("Criando sala…");
  try {
    var r = await onlineApi({op: "create"});
    if(!r.data.ok) throw new Error(r.data.error || "Não deu para criar a sala.");
    ONLINE.code = r.data.code; ONLINE.token = r.data.token;
    ONLINE.active = true; ONLINE.overShown = false;
    onlineSaveSession();
    onlineApply(r.data);
    onlineStartPolling();
  } catch(e){ onlineMsg(esc(e.message), true); }
}
async function onlineJoin(codeRaw){
  var code = String(codeRaw || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toUpperCase().replace(/[^A-Z0-9]/g, "");
  if(!code){ onlineMsg("Digita o nome do deus da sala, tipo ZEUS ou HADES.", true); return; }
  onlineMsg("Entrando na sala <b>" + esc(code) + "</b>…");
  var saved = onlineSavedSession();
  try {
    if(saved && saved.code === code && saved.token){
      ONLINE.code = code; ONLINE.token = saved.token;
      var back = await onlineApi({op: "state", code: code, token: saved.token});
      if(back.data.ok){
        ONLINE.active = true; ONLINE.overShown = false;
        onlineApply(back.data);
        onlineStartPolling();
        return;
      }
    }
    var r = await onlineApi({op: "join", code: code});
    if(!r.data.ok) throw new Error(r.data.error || "Não deu para entrar na sala.");
    ONLINE.code = r.data.code; ONLINE.token = r.data.token;
    ONLINE.active = true; ONLINE.overShown = false;
    onlineSaveSession();
    onlineApply(r.data);
    onlineStartPolling();
  } catch(e){ onlineMsg(esc(e.message), true); }
}
async function onlineReconnect(){
  var saved = onlineSavedSession();
  if(!saved || !saved.code || !saved.token) return;
  ONLINE.code = saved.code; ONLINE.token = saved.token;
  try {
    var r = await onlineApi({op: "state", code: saved.code, token: saved.token});
    if(!r.data.ok) throw new Error(r.data.error || "Sala não encontrada.");
    ONLINE.active = true; ONLINE.overShown = false;
    onlineApply(r.data);
    onlineStartPolling();
  } catch(e){ onlineMsg(esc(e.message), true); }
}
function onlineStartPolling(){
  if(ONLINE.pollTimer) clearInterval(ONLINE.pollTimer);
  ONLINE.pollTimer = setInterval(onlinePoll, 1500);
}
function onlineStop(){
  ONLINE.active = false;
  if(ONLINE.pollTimer) clearInterval(ONLINE.pollTimer);
  ONLINE.pollTimer = null;
}
async function onlinePoll(){
  if(!ONLINE.active || ONLINE.sending) return;
  try {
    var r = await onlineApi({op: "state", code: ONLINE.code, token: ONLINE.token});
    if(r.data.ok) onlineApply(r.data);
  } catch(e){ /* sem internet por um instante: o próximo poll tenta de novo */ }
}
function onlineApply(data){
  var changed = data.version !== ONLINE.version || data.status !== ONLINE.status;
  ONLINE.version = data.version;
  ONLINE.status = data.status;
  if(data.status === "waiting"){
    onlineShowLobby();
    return;
  }
  if(!data.game) return;
  var wasOver = G && G.over;
  G = data.game;
  G.selectedHand = null;
  G.pending = null;
  if(data.freeAttack){
    var attacker = G.player.field.filter(function(c){ return c && c.uid === data.freeAttack.attackerUid; })[0];
    if(attacker) G.pending = {type: "attack", attacker: attacker, bonus: data.freeAttack.bonus || 0, hitsLeft: 1, free: true};
  }
  if(G.over){
    G.hint = data.winner === "you" ? "Você venceu o duelo online!" : "Seu amigo venceu desta vez.";
  } else if(G.turn !== "player"){
    G.hint = "Turno do seu amigo… a tela atualiza sozinha quando ele jogar.";
  } else if(G.pending){
    G.hint = "<b>Fúria:</b> ataque de novo! Clique num inimigo ou na Glória.";
  } else {
    G.hint = defaultHint();
  }
  document.getElementById("board-title").textContent = "Online com amigo · sala " + data.code;
  var bar = document.getElementById("online-bar");
  if(bar){
    bar.hidden = false;
    bar.innerHTML = "<span>Sala <b>" + esc(data.code) + "</b> · " +
      (G.over ? "partida encerrada" : G.turn === "player" ? "seu turno" : "turno do amigo") +
      "</span>" +
      (G.over ? "" : '<button class="btn secondary" data-action="online-resign">Desistir</button>');
  }
  showScreen("screen-board");
  render();
  if(changed && G.logSeq !== ONLINE.lastLogSeq){
    if(ONLINE.lastLogSeq && !G.over) sfxCard(false);
    ONLINE.lastLogSeq = G.logSeq;
  }
  audioSetScenario(G.scenario ? G.scenario.defId : null);
  if(G.over && !ONLINE.overShown){
    ONLINE.overShown = true;
    if(data.winner === "you") sfxVictory(); else sfxDefeat();
    document.getElementById("end-title").textContent =
      data.winner === "you" ? "Vitória no Olimpo!" : "Seu amigo venceu…";
    document.getElementById("end-text").textContent =
      (data.winner === "you"
        ? "Você zerou a Glória do seu amigo na rodada " + G.round + "."
        : "Sua Glória chegou a zero na rodada " + G.round + ".") +
      (data.rematch && data.rematch.friend && !data.rematch.you
        ? " Seu amigo já pediu revanche!"
        : " Querem revanche? Quem jogou em segundo começa a próxima.");
    document.getElementById("end-actions").innerHTML =
      '<button class="btn" data-action="online-rematch">' +
      (data.rematch && data.rematch.you ? "Revanche pedida — aguardando amigo" : "Pedir revanche") +
      '</button><button class="btn secondary" data-action="online-leave">Voltar ao menu</button>';
    document.getElementById("overlay-end").classList.add("open");
  }
  if(!G.over) ONLINE.overShown = false;
}
async function onlineSend(action){
  if(ONLINE.sending) return;
  ONLINE.sending = true;
  try {
    var r = await onlineApi({op: "action", code: ONLINE.code, token: ONLINE.token,
      version: ONLINE.version, action: action});
    if(r.data.game || r.data.status) onlineApply(r.data);
    if(!r.data.ok && r.data.error) hint("<b>" + esc(r.data.error) + "</b>");
    if(r.data.ok){
      if(action.type === "command" || action.type === "freeAttack") sfxAttack();
      else if(action.type === "scenario") sfxScenario(G.scenario ? G.scenario.defId : null);
      else sfxCard(action.type === "summon");
    }
    render();
  } catch(e){
    hint("<b>Sem conexão por um instante.</b> A partida está guardada no servidor; tenta de novo.");
    render();
  } finally {
    ONLINE.sending = false;
  }
}
function onlineHandUid(idx){
  return G && G.player.hand[idx] ? G.player.hand[idx].uid : null;
}

/* Intercepta as ações do tabuleiro no modo online (antes do handler
   normal do jogo, que resolveria tudo localmente contra a máquina). */
document.addEventListener("click", function(ev){
  var el = ev.target.closest ? ev.target.closest("[data-action]") : null;
  if(!el) return;
  var action = el.getAttribute("data-action");

  if(action === "online-create"){ ev.stopPropagation(); onlineCreate(); return; }
  if(action === "online-join"){
    ev.stopPropagation();
    onlineJoin(document.getElementById("online-join-code").value);
    return;
  }
  if(action === "online-reconnect"){ ev.stopPropagation(); onlineReconnect(); return; }
  if(action === "online-copy"){
    ev.stopPropagation();
    var link = onlineInviteLink();
    var done = function(){ onlineMsg("Convite copiado! Cola no WhatsApp do seu amigo: <b>" + esc(link) + "</b>"); };
    if(navigator.share){
      navigator.share({title: "Panteão — duelo online", text: "Joga comigo no Panteão! Sala " + ONLINE.code, url: link})
        .then(done).catch(function(){});
    } else if(navigator.clipboard){
      navigator.clipboard.writeText(link).then(done).catch(done);
    } else done();
    return;
  }
  if(action === "online-cancel" || action === "online-leave"){
    ev.stopPropagation();
    onlineStop();
    document.getElementById("overlay-end").classList.remove("open");
    var bar = document.getElementById("online-bar");
    if(bar) bar.hidden = true;
    G = null;
    audioStopGame();
    showScreen("screen-menu");
    onlineRefreshMenu();
    return;
  }
  if(!ONLINE.active) return;

  var boardActions = ["hand-card","field-card","summon-slot","summon-auto",
    "play-scenario","play-inspire","swap-card","cancel","attack-gloria",
    "end-turn","submundo-pick","quit-board","start-duel","back-menu",
    "online-resign","online-rematch"];
  if(boardActions.indexOf(action) < 0) return; /* ajuda, galeria, som etc. seguem normais */
  ev.stopPropagation();
  ev.preventDefault();
  if(SOUND.on && SOUND.playing && SOUND.ctx && SOUND.ctx.state === "suspended") SOUND.ctx.resume();

  if(action === "online-resign"){
    if(confirm("Desistir do duelo online? Seu amigo vence a partida.")) onlineSend({type: "resign"});
    return;
  }
  if(action === "online-rematch"){
    document.getElementById("overlay-end").classList.remove("open");
    ONLINE.overShown = false;
    onlineApi({op: "rematch", code: ONLINE.code, token: ONLINE.token}).then(function(r){
      if(r.data.ok){
        onlineApply(r.data);
        if(r.data.status === "over") hint("<b>Revanche pedida.</b> Quando seu amigo aceitar, a nova partida começa.");
      } else hint("<b>" + esc(r.data.error || "Não deu para pedir revanche.") + "</b>");
      render();
    }).catch(function(){});
    return;
  }
  if(action === "quit-board" || action === "back-menu"){
    /* sair não apaga a sala: dá para voltar pelo botão no menu */
    onlineStop();
    var bar2 = document.getElementById("online-bar");
    if(bar2) bar2.hidden = true;
    G = null;
    audioStopGame();
    showScreen("screen-menu");
    onlineRefreshMenu();
    return;
  }
  if(!G || G.over) return;
  var myTurn = G.turn === "player";

  if(action === "hand-card"){
    if(myTurn) onHandCard(parseInt(el.getAttribute("data-hand"), 10));
    return;
  }
  if(action === "cancel"){
    document.getElementById("overlay-submundo").classList.remove("open");
    clearSelection();
    hint(myTurn ? defaultHint() : "Turno do seu amigo…");
    render();
    return;
  }
  if(!myTurn){
    if(action === "field-card") onFieldCard(el.getAttribute("data-side"), parseInt(el.getAttribute("data-slot"), 10));
    return;
  }
  if(action === "end-turn"){ clearSelection(); onlineSend({type: "endTurn"}); return; }
  if(action === "summon-slot" || action === "summon-auto"){
    var uid1 = onlineHandUid(G.selectedHand);
    if(uid1 !== null) onlineSend({type: "summon", handUid: uid1,
      slot: action === "summon-slot" ? parseInt(el.getAttribute("data-slot"), 10) : undefined});
    return;
  }
  if(action === "play-scenario"){
    var uid2 = onlineHandUid(G.selectedHand);
    if(uid2 !== null) onlineSend({type: "scenario", handUid: uid2});
    return;
  }
  if(action === "play-inspire"){
    var uid3 = onlineHandUid(G.selectedHand);
    if(uid3 !== null) onlineSend({type: "inspire", handUid: uid3});
    return;
  }
  if(action === "swap-card"){
    var uid4 = onlineHandUid(G.selectedHand);
    if(uid4 !== null) onlineSend({type: "swap", handUid: uid4});
    return;
  }
  if(action === "attack-gloria"){
    if(G.pending && G.pending.type === "attack"){
      if(G.pending.free) onlineSend({type: "freeAttack", targetUid: "gloria"});
      else onlineSend({type: "command", handUid: G.pending.handUid,
        casterUid: G.pending.attacker.uid, targetUid: "gloria"});
      clearSelection();
    }
    return;
  }
  if(action === "submundo-pick"){
    if(G.pending && G.pending.type === "ability-submundo"){
      document.getElementById("overlay-submundo").classList.remove("open");
      onlineSend({type: "command", handUid: G.pending.handUid,
        casterUid: G.pending.caster.uid,
        targetUid: parseInt(el.getAttribute("data-uid"), 10)});
      clearSelection();
    }
    return;
  }
  if(action === "field-card"){
    var side = el.getAttribute("data-side");
    var slot = parseInt(el.getAttribute("data-slot"), 10);
    var inst = G[side].field[slot];
    if(!inst) return;
    /* alvo de ataque/habilidade já escolhido */
    if(G.pending && G.pending.type === "attack" && side === "enemy"){
      if(G.pending.free) onlineSend({type: "freeAttack", targetUid: inst.uid});
      else onlineSend({type: "command", handUid: G.pending.handUid,
        casterUid: G.pending.attacker.uid, targetUid: inst.uid});
      clearSelection();
      return;
    }
    if(G.pending && G.pending.type === "ability-target" &&
       (G.pending.targetSide === "any" || G.pending.targetSide === side)){
      onlineSend({type: "command", handUid: G.pending.handUid,
        casterUid: G.pending.caster.uid, targetUid: inst.uid});
      clearSelection();
      return;
    }
    /* escolhendo quem recebe o comando */
    if(side === "player" && G.selectedHand !== null && !G.pending){
      var handInst = G.player.hand[G.selectedHand];
      var cmd = defOf(handInst);
      if(cmd.type === "comando" && cmd.kind !== "inspire"){
        if(cmd.cost > G.player.fe){ hint("Fé insuficiente para <b>" + esc(cmd.name) + "</b>."); render(); return; }
        if(inst.stunned > 0 && (cmd.kind === "attack" || cmd.kind === "ability")){
          hint("<b>" + esc(defOf(inst).name) + "</b> está atordoado e não age neste turno. Escolha outro personagem.");
          render(); return;
        }
        var handUid = handInst.uid;
        if(cmd.kind === "attack"){
          G.selectedHand = null;
          G.pending = {type: "attack", attacker: inst, bonus: cmd.bonus || 0,
            hitsLeft: cmd.hits || 1, handUid: handUid, cmdId: cmd.id};
          hint(fieldChars("enemy").length
            ? "<b>" + esc(defOf(inst).name) + "</b> vai atacar. Clique no personagem inimigo alvo."
            : "Campo inimigo livre! Clique na barra de <b>Glória</b> do oponente para atacar direto.");
          render();
          return;
        }
        if(cmd.kind === "ability"){
          if(inst.abilityUsed){
            hint("<b>" + esc(defOf(inst).name) + "</b> já usou a habilidade neste turno.");
            render(); return;
          }
          var block = abilityBlockReason(inst);
          if(block){
            hint("A habilidade de <b>" + esc(defOf(inst).name) + "</b> não pode ser usada agora: " + esc(block) + ".");
            render(); return;
          }
          G.selectedHand = null;
          var abKind = defOf(inst).ability.kind;
          if(ABILITY_TARGET[abKind]){
            G.pending = {type: "ability-target", caster: inst, handUid: handUid,
              cmdId: cmd.id, targetSide: ABILITY_TARGET[abKind]};
            hint("<b>" + esc(defOf(inst).ability.name) + "</b>: " + esc(defOf(inst).ability.desc) +
              (ABILITY_TARGET[abKind] === "any"
                ? " Clique em qualquer carta em campo, sua ou do oponente."
                : " Clique no personagem inimigo alvo."));
            render();
          } else if(abKind === "reviveSubmundo"){
            G.pending = {type: "ability-submundo", caster: inst, handUid: handUid, cmdId: cmd.id};
            hint("<b>Senhor do Submundo</b>: escolha uma carta do <b>Seu Submundo</b> para trazer ela de volta ao campo.");
            render();
            document.getElementById("overlay-submundo").classList.add("open");
          } else {
            onlineSend({type: "command", handUid: handUid, casterUid: inst.uid});
          }
          return;
        }
        /* apoio: cura, escudo, contra-ataque */
        onlineSend({type: "command", handUid: handUid, casterUid: inst.uid});
        clearSelection();
        return;
      }
    }
    /* toque informativo */
    onFieldCard(side, slot);
    return;
  }
}, true);

function onlineRefreshMenu(){
  var saved = onlineSavedSession();
  var btn = document.getElementById("online-reconnect-btn");
  if(btn){
    btn.hidden = !(saved && saved.code && saved.token);
    if(saved && saved.code) btn.textContent = "Voltar para a sala " + saved.code;
  }
}
document.addEventListener("visibilitychange", function(){
  if(!document.hidden && ONLINE.active) onlinePoll();
});
(function onlineInit(){
  onlineRefreshMenu();
  var params = new URLSearchParams(location.search);
  var sala = params.get("sala");
  if(sala){
    var input = document.getElementById("online-join-code");
    if(input) input.value = sala.toUpperCase();
    showScreen("screen-online");
    onlineMsg("Você foi convidado para a sala <b>" + esc(sala.toUpperCase()) + "</b>. Toca em <b>Entrar na sala</b> para jogar.");
    var joinBtn = document.getElementById("online-join-btn");
    if(joinBtn) joinBtn.focus();
  }
})();
