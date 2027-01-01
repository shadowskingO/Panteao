/* ================= ONLINE 1vs1 COM AMIGOS =================
   Sala com código = nome de deus sorteado (ZEUS, HADES...).
   O servidor (api/room.js) é a autoridade das regras e guarda a
   partida; aqui a gente só mostra o estado e manda as intenções.
   Polling curto: se o celular bloquear a tela, ao voltar a partida
   continua de onde parou. */
var ONLINE = {
  active: false, code: null, token: null, version: 0, status: null, mode: "duel",
  playersJoined: 1, playersTotal: 2,
  pollTimer: null, sending: false, lastLogSeq: 0, overShown: false,
  lastData: null, names: null, yourName: null, winnerName: null
};
/* Perfil: nome salvo no aparelho, usado em qualquer sala/modo. */
function profileName(){
  var input = document.getElementById("player-name");
  var raw = input ? input.value : storedPlayerName();
  return savePlayerName(raw);
}
function profileRefresh(msg){
  var name = storedPlayerName();
  ["player-name", "player-name-lobby"].forEach(function(id){
    var el = document.getElementById(id);
    if(el && document.activeElement !== el) el.value = name;
  });
  var box = document.getElementById("profile-msg");
  if(box) box.innerHTML = msg || (name
    ? "Você joga como <b>" + esc(name) + "</b> em qualquer sala. Dá pra mudar quando quiser."
    : "Sem nome salvo: nas salas você aparece como Jogador 1, 2 ou 3.");
}
async function onlineRename(){
  var input = document.getElementById("player-name-lobby");
  var name = savePlayerName(input ? input.value : "");
  profileRefresh();
  if(!ONLINE.active || !ONLINE.code || !ONLINE.token){
    onlineMsg(name ? "Nome salvo: <b>" + esc(name) + "</b>. Ele vale para as próximas salas."
                   : "Nome apagado: você volta a ser Jogador 1, 2 ou 3 nas salas.");
    return;
  }
  try {
    var r = await onlineApi({op: "rename", code: ONLINE.code, token: ONLINE.token, name: name});
    if(r.data.ok){
      ONLINE.version = -1; /* reaplica mesmo se a versão coincidir */
      onlineApply(r.data);
      onlineMsg(name ? "Pronto: agora você é <b>" + esc(name) + "</b> nesta sala também."
                     : "Nome apagado nesta sala: você voltou ao padrão.");
    } else onlineMsg(esc(r.data.error || "Não deu para mudar o nome."), true);
  } catch(e){ onlineMsg("Sem conexão por um instante. Tenta mudar o nome de novo.", true); }
}
function onlineGalleryOpen(){
  var el = document.getElementById("screen-collection");
  return !!(el && el.classList.contains("active"));
}

function onlineSaveSession(){
  try { localStorage.setItem("panteao-online", JSON.stringify({code: ONLINE.code, token: ONLINE.token, mode: ONLINE.mode})); } catch(e){}
}
function onlineSavedSession(){
  try { return JSON.parse(localStorage.getItem("panteao-online") || "null"); } catch(e){ return null; }
}
function onlineMsg(text, isError){
  ["online-msg", "online-menu-msg"].forEach(function(id){
    var el = document.getElementById(id);
    if(el){ el.innerHTML = text; el.className = "online-msg" + (isError ? " error" : ""); }
  });
}
function onlineNormalizeCode(raw){
  return String(raw || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toUpperCase().replace(/[^A-Z0-9]/g, "");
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
function onlineClearInviteParam(){
  try {
    if(new URLSearchParams(location.search).has("sala"))
      history.replaceState(null, "", location.pathname);
  } catch(e){}
}
function onlineInviteLink(){
  return location.origin + location.pathname + "?sala=" + ONLINE.code;
}
function onlineShowLobby(){
  /* tela de quem criou a sala: código em destaque, convite e espera */
  showScreen("screen-online");
  document.getElementById("online-code-label").textContent = "O código da sala é o nome do deus:";
  document.getElementById("online-code").textContent = ONLINE.code || "—";
  document.getElementById("online-join-box").hidden = true;
  var invite = document.getElementById("online-invite");
  invite.hidden = false;
  invite.value = ONLINE.code ? onlineInviteLink() : "";
  document.getElementById("online-share-btn").hidden = false;
  var naSala = ONLINE.names
    ? ["player", "enemy", "third"].filter(function(sd){ return ONLINE.names[sd]; })
        .map(function(sd){ return esc(ONLINE.names[sd]); }).join(", ")
    : "";
  onlineMsg(ONLINE.status === "waiting"
    ? (ONLINE.mode === "ffa"
      ? "Sala de <b>3 jogadores</b>! Manda o código <b>" + ONLINE.code + "</b> ou o link de convite pros dois amigos. Já entraram <b>" + ONLINE.playersJoined + " de " + ONLINE.playersTotal + "</b>" + (naSala ? " (" + naSala + ")" : "") + " — quando o terceiro entrar, a partida começa sozinha."
      : "Sala criada! Manda o código <b>" + ONLINE.code + "</b> ou o link de convite pro seu amigo. Aguardando ele entrar — quando entrar, a partida começa sozinha." + (naSala ? " Na sala: " + naSala + "." : ""))
    : "Conectando à sala <b>" + ONLINE.code + "</b>…");
  profileRefresh();
}
function onlineShowInvite(code){
  /* tela de quem recebeu o convite: código preenchido, campo
     digitável e botão Entrar na sala bem visível */
  showScreen("screen-online");
  document.getElementById("online-code-label").textContent = "Você foi convidado para a sala:";
  document.getElementById("online-code").textContent = code;
  document.getElementById("online-join-box").hidden = false;
  document.getElementById("online-join-code-lobby").value = code;
  document.getElementById("online-invite").hidden = true;
  document.getElementById("online-share-btn").hidden = true;
  onlineMsg("Toca em <b>Entrar na sala</b> para jogar. Se o código estiver errado, apaga e digita o nome do deus da sala do seu amigo.");
}
async function onlineCreate(mode){
  ONLINE.mode = mode === "ffa" ? "ffa" : "duel";
  onlineMsg(ONLINE.mode === "ffa" ? "Criando sala de 3 jogadores…" : "Criando sala…");
  try {
    var r = await onlineApi({op: "create", mode: ONLINE.mode, name: profileName()});
    if(!r.data.ok) throw new Error(r.data.error || "Não deu para criar a sala.");
    ONLINE.code = r.data.code; ONLINE.token = r.data.token;
    ONLINE.active = true; ONLINE.overShown = false;
    onlineSaveSession();
    onlineClearInviteParam();
    onlineApply(r.data);
    onlineStartPolling();
  } catch(e){ onlineMsg(esc(e.message), true); }
}
async function onlineJoin(codeRaw){
  var code = onlineNormalizeCode(codeRaw);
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
        if(profileName() !== (back.data.yourName || ""))
          await onlineApi({op: "rename", code: code, token: saved.token, name: profileName()})
            .then(function(rr){ if(rr.data.ok){ ONLINE.version = -1; onlineApply(rr.data); } })
            .catch(function(){});
        onlineStartPolling();
        return;
      }
    }
    /* 404 pode ser instância da função sem a sala na memória: repete
       algumas vezes antes de desistir (código errado também demora
       um pouquinho mais para dar erro, tudo bem). */
    var r = null;
    for(var attempt = 0; attempt < 5; attempt++){
      r = await onlineApi({op: "join", code: code, name: profileName()});
      if(r.data.ok || r.status !== 404) break;
      await new Promise(function(resolve){ setTimeout(resolve, 900); });
    }
    if(!r.data.ok) throw new Error(r.data.error || "Não deu para entrar na sala.");
    ONLINE.code = r.data.code; ONLINE.token = r.data.token;
    ONLINE.mode = r.data.mode || ONLINE.mode;
    ONLINE.active = true; ONLINE.overShown = false;
    onlineSaveSession();
    onlineClearInviteParam();
    onlineApply(r.data);
    onlineStartPolling();
  } catch(e){ onlineMsg(esc(e.message), true); }
}
async function onlineReconnect(){
  var saved = onlineSavedSession();
  if(!saved || !saved.code || !saved.token) return;
  ONLINE.code = saved.code; ONLINE.token = saved.token; ONLINE.mode = saved.mode || "duel";
  try {
    var r = await onlineApi({op: "state", code: saved.code, token: saved.token});
    if(!r.data.ok) throw new Error(r.data.error || "Sala não encontrada.");
    ONLINE.active = true; ONLINE.overShown = false;
    onlineApply(r.data);
    if(profileName() !== (r.data.yourName || ""))
      await onlineApi({op: "rename", code: saved.code, token: saved.token, name: profileName()})
        .then(function(rr){ if(rr.data.ok){ ONLINE.version = -1; onlineApply(rr.data); } })
        .catch(function(){});
    onlineStartPolling();
  } catch(e){ onlineMsg(esc(e.message), true); }
}
/* Long-polling: esperando o amigo (entrar, jogar ou aceitar
   revanche), fica UMA requisição aberta e o servidor só responde
   quando algo muda — parado, quase zero requisição. No seu turno,
   só um heartbeat lento (detecta desistência). Aba oculta: nada,
   busca ao voltar. O desenho antigo — poll fixo de 1,5s dos dois
   lados, inclusive no próprio turno, na tela de fim e com a aba
   esquecida aberta — estourou o limite gratuito do Blob num dia. */
function onlineWaitingFriend(){
  if(ONLINE.status === "waiting" || ONLINE.status === "over") return true;
  return !!(G && G.turn !== "player" && !G.over);
}
function onlinePollDelay(){
  if(document.hidden) return 15000;
  if(onlineWaitingFriend()) return 300; /* long-poll já esperou no servidor */
  return 12000; /* seu turno: heartbeat lento */
}
function onlineStartPolling(){
  if(ONLINE.pollTimer) clearTimeout(ONLINE.pollTimer);
  ONLINE.pollTimer = setTimeout(onlinePollLoop, 300);
}
function onlineStop(){
  ONLINE.active = false;
  if(ONLINE.pollTimer) clearTimeout(ONLINE.pollTimer);
  ONLINE.pollTimer = null;
}
async function onlinePollLoop(){
  if(!ONLINE.active) return;
  await onlinePoll();
  if(ONLINE.active) ONLINE.pollTimer = setTimeout(onlinePollLoop, onlinePollDelay());
}
async function onlinePoll(){
  if(!ONLINE.active || ONLINE.sending) return;
  if(document.hidden) return; /* volta a buscar no visibilitychange */
  try {
    var wait = onlineWaitingFriend() ? 25000 : 0;
    var r = await onlineApi({op: "state", code: ONLINE.code, token: ONLINE.token,
      sinceVersion: ONLINE.version, wait: wait});
    if(r.data.ok) onlineApply(r.data);
    /* 404 aqui pode ser só outra instância da função sem a sala na
       memória: ignora e o próximo poll tenta de novo. */
  } catch(e){ /* sem internet por um instante: o próximo poll tenta de novo */ }
}
/* Sons/animações das jogadas online: o servidor resolve a regra e
   devolve o estado pronto, então o cliente reproduz o impacto aqui —
   avanço da carta, tremida + número flutuando + "aute" grave no dano
   em carta, tremida do tabuleiro + crítico no dano direto na Glória,
   coro "ooooh" + brilho dourado ao usar habilidade — igual ao duelo
   local. Pontos e vidas são capturados ANTES de mandar a jogada,
   porque depois do render o alvo pode já ter caído. */
function onlineGloriaFx(amount){
  if(amount > 0) sfxGloria();
  var wrap = document.getElementById("board-wrap");
  if(wrap){
    wrap.classList.remove("board-shake");
    void wrap.offsetWidth;
    wrap.classList.add("board-shake");
    setTimeout(function(){ wrap.classList.remove("board-shake"); }, 550);
  }
  var point = boardPoint(document.getElementById("gloria-enemy"));
  if(point && amount > 0) spawnActionFloat(point, "-" + amount);
}
function onlineFxSnapshot(action){
  if(!G) return null;
  var handInst = action.handUid !== undefined
    ? G.player.hand.filter(function(c){ return c.uid === action.handUid; })[0] : null;
  var caster = action.casterUid !== undefined
    ? G.player.field.filter(function(c){ return c && c.uid === action.casterUid; })[0]
    : (action.type === "flockHit" && flockPending(G.pending) ? G.pending.caster : null);
  var target = (action.targetUid !== undefined && action.targetUid !== "gloria")
    ? G.enemy.field.filter(function(c){ return c && c.uid === action.targetUid; })[0] : null;
  return {
    cmdKind: handInst ? defOf(handInst).kind : null,
    abilityKind: caster && defOf(caster).ability ? defOf(caster).ability.kind : null,
    casterUid: caster ? caster.uid : action.casterUid,
    targetUid: action.targetUid,
    fromPoint: caster ? boardPoint(cardEl(caster.uid)) : null,
    toPoint: action.targetUid === "gloria"
      ? boardPoint(document.getElementById("gloria-enemy"))
      : target ? boardPoint(cardEl(target.uid)) : null,
    targetHp: target ? target.hp : null,
    enemyGloria: G.enemy.gloria,
    playerGloria: G.player.gloria
  };
}
function onlineFxPlay(fx, action){
  if(!fx || !G) return;
  var gloriaDmg = fx.enemyGloria - G.enemy.gloria;
  var isAbility = fx.cmdKind === "ability";
  var isHit = action.type === "flockHit" ||
    (action.type === "command" && (fx.cmdKind === "attack" ||
      fx.abilityKind === "flockAttack" || fx.abilityKind === "tripleAttack")) ||
    action.type === "freeAttack";
  if(isAbility){ sfxAbility(); abilityGlow(fx.casterUid); }
  if(isHit && fx.casterUid !== undefined)
    lungeCard(fx.casterUid, fx.fromPoint, fx.toPoint);
  if(gloriaDmg > 0){
    onlineGloriaFx(gloriaDmg);
  } else if(isHit && fx.targetUid !== undefined && fx.targetUid !== "gloria"){
    var targetNow = G.enemy.field.filter(function(c){ return c && c.uid === fx.targetUid; })[0];
    var dealt = fx.targetHp !== null
      ? fx.targetHp - (targetNow ? targetNow.hp : 0) : 0;
    if(targetNow) hitCard(fx.targetUid);
    if(dealt > 0 && fx.toPoint) spawnActionFloat(fx.toPoint, "-" + dealt);
    if(dealt > 0) setTimeout(function(){ if(SOUND.on) sfxAttack(); }, 170);
    else if(!isAbility) sfxAttack();
  } else if(action.type === "scenario"){
    sfxScenario(G.scenario ? G.scenario.defId : null);
  } else if(action.type === "clearScenario"){
    sfxScenario(null);
  } else if(!isAbility){
    sfxCard(action.type === "summon" || action.type === "sacrificeSummon" ||
            action.type === "sacrificeFree" || action.type === "revive");
  }
}
function onlineApply(data){
  ONLINE.lastData = data;
  var changed = data.version !== ONLINE.version || data.status !== ONLINE.status;
  /* Poll sem novidade: não re-renderiza nem troca de tela. Re-desenhar o
     tabuleiro a cada 1,5s fazia a página pular/rolar sozinha e ainda
     apagava a carta selecionada na mão. Com a galeria aberta, poll sem
     novidade também não faz nada — era ele que jogava a tela de volta
     pro tabuleiro e a galeria "fechava sozinha" ao rolar. */
  if(!changed && data.status !== "waiting" && G &&
     (document.getElementById("screen-board").classList.contains("active") ||
      onlineGalleryOpen())) return;
  ONLINE.version = data.version;
  ONLINE.status = data.status;
  if(data.mode) ONLINE.mode = data.mode;
  if(data.names) ONLINE.names = data.names;
  if(data.yourName !== undefined) ONLINE.yourName = data.yourName;
  if(data.winnerName !== undefined) ONLINE.winnerName = data.winnerName;
  if(data.playersJoined) ONLINE.playersJoined = data.playersJoined;
  if(data.playersTotal) ONLINE.playersTotal = data.playersTotal;
  if(data.status === "waiting"){
    onlineShowLobby();
    return;
  }
  if(!data.game) return;
  var wasOver = G && G.over;
  var prevGloria = G ? G.player.gloria : null;
  var prevLogSeq = G ? (G.logSeq || 0) : 0;
  G = data.game;
  G.selectedHand = null;
  G.pending = null;
  if(data.freeAttack){
    var attacker = G.player.field.filter(function(c){ return c && c.uid === data.freeAttack.attackerUid; })[0];
    if(attacker) G.pending = {type: "attack", attacker: attacker, bonus: data.freeAttack.bonus || 0, hitsLeft: 1, free: true};
  }
  /* Revoada em Bando esperando o próximo alvo: reconstrói o pendente
     igual ao duelo local (handIdx null = já começou, não cancela) */
  if(data.flock){
    var harpia = G.player.field.filter(function(c){ return c && c.uid === data.flock.casterUid; })[0];
    if(harpia) G.pending = {type: "ability-target", caster: harpia, handIdx: null,
      handUid: null, cmdId: "habilidade", targetSide: "enemy",
      flockHitsLeft: data.flock.hitsLeft};
  }
  if(G.over){
    G.hint = data.winner === "you" ? "Você venceu o duelo online!"
      : G.mode === "ffa" ? "O duelo de 3 acabou — <b>" + esc(data.winnerName || "outro jogador") + "</b> sobrou."
      : "<b>" + esc((G.sideNames && G.sideNames.enemy) || "Seu amigo") + "</b> venceu desta vez.";
  } else if(G.player.eliminated){
    G.hint = "Você foi <b>eliminado</b> — agora é só assistir quem sobra. Dá pra sair pelo menu quando quiser.";
  } else if(G.turn !== "player"){
    G.hint = G.mode === "ffa"
      ? "Turno de <b>" + esc((G.sideNames && G.sideNames[G.turn]) || "outro jogador") + "</b>… a tela atualiza sozinha."
      : "Turno de <b>" + esc((G.sideNames && G.sideNames.enemy) || "seu amigo") + "</b>… a tela atualiza sozinha quando ele jogar.";
  } else if(G.pending && flockPending(G.pending)){
    G.hint = flockHint(G.pending);
  } else if(G.pending){
    G.hint = "<b>Fúria:</b> ataque de novo! Clique num inimigo ou na Glória.";
  } else {
    G.hint = defaultHint();
  }
  document.getElementById("board-title").textContent =
    (G.mode === "ffa" ? "Online · 3 jogadores · sala " : "Online com amigo · sala ") + data.code;
  var bar = document.getElementById("online-bar");
  if(bar){
    bar.hidden = false;
    bar.innerHTML = "<span>Sala <b>" + esc(data.code) + "</b> · " +
      (G.over ? "partida encerrada"
        : G.player.eliminated ? "você foi eliminado (espectador)"
        : G.turn === "player" ? "seu turno"
        : "turno de " + esc((G.sideNames && G.sideNames[G.turn]) ||
            (G.mode === "ffa" ? "outro jogador" : "seu amigo"))) +
      "</span>" +
      (G.over || G.player.eliminated ? "" : '<button class="btn secondary" data-action="online-resign">Desistir</button>');
  }
  /* Galeria aberta durante a partida: atualiza o estado e o tabuleiro
     escondido, mas NÃO troca de tela. Ao voltar, a partida está no
     ponto atual. O fim de partida também espera o retorno. */
  var inGallery = onlineGalleryOpen();
  if(!inGallery) showScreen("screen-board");
  render();
  if(changed && G.logSeq !== ONLINE.lastLogSeq){
    /* jogada do amigo (poll, não a minha confirmação): reproduz o
       impacto — crítico + tremida se a minha Glória caiu, coro +
       brilho se ele usou habilidade/Revoada, "aute" se atacou carta */
    if(!ONLINE.sending && prevGloria !== null && prevLogSeq &&
       G.logSeq > prevLogSeq && !wasOver){
      var newLogs = (G.log || []).slice(0, G.logSeq - prevLogSeq)
        .map(function(l){ return l.html; }).join(" ");
      if(G.player.gloria < prevGloria){
        var wrap2 = document.getElementById("board-wrap");
        if(wrap2){
          wrap2.classList.remove("board-shake");
          void wrap2.offsetWidth;
          wrap2.classList.add("board-shake");
          setTimeout(function(){ wrap2.classList.remove("board-shake"); }, 550);
        }
        sfxGloria();
        var myPoint = boardPoint(document.getElementById("gloria-player"));
        if(myPoint) spawnActionFloat(myPoint, "-" + (prevGloria - G.player.gloria));
      } else if(/usou <b>|Revoada em Bando/.test(newLogs)){
        sfxAbility(); abilityGlow(null);
      } else if(/atacou <b>|mordeu|golpeou/.test(newLogs)){
        sfxAttack();
      } else if(!G.over){
        sfxCard(false);
      }
    }
    ONLINE.lastLogSeq = G.logSeq;
  }
  /* som da partida online: começa aqui (e o primeiro toque libera o
     áudio), sem precisar ligar/desligar o botão */
  if(SOUND.on && !SOUND.playing) audioStartGame(G.scenario ? G.scenario.defId : null);
  else audioSetScenario(G.scenario ? G.scenario.defId : null);
  if(G.over && !ONLINE.overShown && !inGallery){
    ONLINE.overShown = true;
    if(data.winner === "you") sfxVictory(); else sfxDefeat();
    document.getElementById("end-title").textContent =
      data.winner === "you" ? "Vitória no Olimpo!"
      : G.mode === "ffa" ? (data.winnerName || "Outro jogador") + " sobrou…"
      : ((G.sideNames && G.sideNames.enemy) || "Seu amigo") + " venceu…";
    document.getElementById("end-text").textContent =
      (G.mode === "ffa"
        ? (data.winner === "you"
          ? "Você foi quem sobrou dos três na rodada " + G.round + "."
          : "O duelo de 3 acabou na rodada " + G.round + " e " + (data.winnerName || "outro jogador") + " sobrou.")
        : (data.winner === "you"
          ? "Você zerou a Glória de " + ((G.sideNames && G.sideNames.enemy) || "seu amigo") + " na rodada " + G.round + "."
          : "Sua Glória chegou a zero na rodada " + G.round + ".")) +
      (data.rematch && data.rematch.friend && !data.rematch.you
        ? (G.mode === "ffa" ? " Já pediram revanche (" + (data.rematch.count || 1) + " de 3)!"
                            : " Seu amigo já pediu revanche!")
        : G.mode === "ffa" ? " Querem revanche? Os três precisam aceitar e quem começa rotaciona."
        : " Querem revanche? Quem jogou em segundo começa a próxima.");
    document.getElementById("end-actions").innerHTML =
      '<button class="btn" data-action="online-rematch">' +
      (data.rematch && data.rematch.you
        ? (G.mode === "ffa" ? "Revanche pedida — aguardando os outros" : "Revanche pedida — aguardando amigo")
        : "Pedir revanche") +
      '</button><button class="btn secondary" data-action="online-leave">Voltar ao menu</button>';
    document.getElementById("overlay-end").classList.add("open");
  }
  if(!G.over) ONLINE.overShown = false;
}
async function onlineSend(action){
  if(ONLINE.sending) return;
  var fx = onlineFxSnapshot(action);
  ONLINE.sending = true;
  try {
    /* 404 = instância sem a sala na memória: repete a mesma jogada.
       A checagem de versão no servidor impede aplicar duas vezes. */
    var r = null;
    for(var attempt = 0; attempt < 5; attempt++){
      r = await onlineApi({op: "action", code: ONLINE.code, token: ONLINE.token,
        version: ONLINE.version, action: action});
      if(r.status !== 404) break;
      await new Promise(function(resolve){ setTimeout(resolve, 700); });
    }
    if(r.data.game || r.data.status) onlineApply(r.data);
    if(!r.data.ok && r.data.error) hint("<b>" + esc(r.data.error) + "</b>");
    if(r.data.ok) onlineFxPlay(fx, action);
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
   normal do jogo, que resolveria tudo localmente contra a máquina;
   por isso captura, no fim deste handler). Toda ação de tabuleiro
   nova PRECISA entrar na lista boardActions abaixo: fora dela, o
   clique cai no handler local, muda só a tela e a sincronização
   seguinte apaga — foi o bug da Bênção/Proteção em 26/12/2026. */
document.addEventListener("click", function(ev){
  var el = ev.target.closest ? ev.target.closest("[data-action]") : null;
  if(!el) return;
  var action = el.getAttribute("data-action");

  if(action === "save-profile-name"){
    ev.stopPropagation();
    var savedName = profileName();
    profileRefresh(savedName
      ? "Nome salvo! Você joga como <b>" + esc(savedName) + "</b> em qualquer sala."
      : "Nome apagado: nas salas você aparece como Jogador 1, 2 ou 3.");
    return;
  }
  if(action === "online-rename"){ ev.stopPropagation(); onlineRename(); return; }
  if(action === "online-create"){ ev.stopPropagation(); onlineCreate("duel"); return; }
  if(action === "online-create-ffa"){ ev.stopPropagation(); onlineCreate("ffa"); return; }
  if(action === "online-join-ffa"){
    ev.stopPropagation();
    onlineJoin(document.getElementById("online-join-code-ffa").value);
    return;
  }
  if(action === "online-join"){
    ev.stopPropagation();
    onlineJoin(document.getElementById("online-join-code").value);
    return;
  }
  if(action === "online-join-lobby"){
    ev.stopPropagation();
    onlineJoin(document.getElementById("online-join-code-lobby").value);
    return;
  }
  if(action === "online-reconnect"){ ev.stopPropagation(); onlineReconnect(); return; }
  if(action === "online-copy"){
    ev.stopPropagation();
    var link = onlineInviteLink();
    var done = function(){ onlineMsg("Convite copiado! Cola no WhatsApp do seu amigo: <b>" + esc(link) + "</b>"); };
    var manual = function(){
      var invite = document.getElementById("online-invite");
      invite.value = link; invite.focus(); invite.select();
      onlineMsg("Copia o link de convite aqui de cima e manda pro seu amigo. O código da sala é <b>" + esc(ONLINE.code) + "</b>.");
    };
    var copy = function(){
      if(navigator.clipboard && navigator.clipboard.writeText)
        navigator.clipboard.writeText(link).then(done).catch(manual);
      else manual();
    };
    if(navigator.share){
      navigator.share({title: "Panteão — duelo online", text: "Joga comigo no Panteão! Sala " + ONLINE.code, url: link})
        .then(function(){ onlineMsg("Convite compartilhado! Aguardando seu amigo entrar na sala <b>" + esc(ONLINE.code) + "</b>…"); })
        .catch(function(e){ if(!e || e.name !== "AbortError") copy(); });
    } else copy();
    return;
  }
  if(action === "online-cancel" || action === "online-leave"){
    ev.stopPropagation();
    onlineStop();
    onlineClearInviteParam();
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

  if(action === "back-collection"){
    /* deixa o handler normal voltar pra partida e depois reaplica o
       estado (fim de partida esperando, turno atualizado) */
    setTimeout(onlineAfterReturnToBoard, 0);
    return;
  }
  var boardActions = ["hand-card","field-card","summon-slot","summon-auto",
    "play-scenario","play-inspire","play-ressurreicao","play-dissipar",
    "play-bencao","bencao-confirm","bencao-pick-card","bencao-unpick","play-protecao","sacrifice-confirm",
    "sacrifice-free-start","sacrifice-free-confirm",
    "ressurreicao-direct","ressurreicao-confirm","ressurreicao-back","ressurreicao-repick",
    "swap-card","cancel","attack-gloria",
    "end-turn","submundo-pick","quit-board","start-duel","back-menu",
    "online-resign","online-rematch"];
  if(boardActions.indexOf(action) < 0) return; /* ajuda, galeria, som etc. seguem normais */
  ev.stopPropagation();
  ev.preventDefault();
  if(SOUND.on && SOUND.playing && SOUND.ctx && SOUND.ctx.state === "suspended") SOUND.ctx.resume();

  if(action === "online-resign"){
    if(confirm(G && G.mode === "ffa"
      ? "Desistir do duelo de 3? Você é eliminado e os outros dois continuam."
      : "Desistir do duelo online? Seu amigo vence a partida.")) onlineSend({type: "resign"});
    return;
  }
  if(action === "online-rematch"){
    document.getElementById("overlay-end").classList.remove("open");
    ONLINE.overShown = false;
    onlineApi({op: "rematch", code: ONLINE.code, token: ONLINE.token}).then(function(r){
      if(r.data.ok){
        onlineApply(r.data);
        if(r.data.status === "over") hint(G && G.mode === "ffa"
          ? "<b>Revanche pedida.</b> Quando os três aceitarem, a nova partida começa."
          : "<b>Revanche pedida.</b> Quando seu amigo aceitar, a nova partida começa.");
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
    /* Revoada começada não cancela: termina os ataques primeiro */
    if(flockInProgress()){ hint(flockHint(G.pending)); render(); return; }
    clearSelection();
    hint(myTurn ? defaultHint() : "Turno do seu amigo…");
    render();
    return;
  }
  if(!myTurn){
    if(action === "field-card") onFieldCard(el.getAttribute("data-side"), parseInt(el.getAttribute("data-slot"), 10));
    return;
  }
  if(action === "sacrifice-confirm"){
    if(G.pending && G.pending.type === "sacrifice"){
      var sacUid = onlineHandUid(G.pending.handIdx);
      var sacSlot = G.pending.slot;
      clearSelection();
      if(sacUid !== null) onlineSend({type: "sacrificeSummon", handUid: sacUid, slot: sacSlot});
    }
    return;
  }
  if(action === "play-ressurreicao"){
    var ressInst = G.player.hand[G.selectedHand];
    if(!ressInst) return;
    var ressD = defOf(ressInst);
    if(ressD.cost > G.player.fe){ hint("Fé insuficiente para <b>Ressurreição</b>."); render(); return; }
    if(!ownSubmundoChars("player").length){
      hint("<b>Ressurreição</b> não pode ser usada agora: nenhuma carta sua no Submundo. A carta não foi gasta.");
      render(); return;
    }
    G.pending = {type: "command-submundo", handIdx: G.selectedHand, handUid: ressInst.uid, cmdId: ressD.id};
    G.selectedHand = null;
    hint(fieldChars("player").length >= 3
      ? "<b>Ressurreição</b> (" + ressD.cost + " Fé): campo cheio não bloqueia. Escolha a carta do <b>seu Submundo</b> e depois qual carta sua em campo sai para o Submundo no lugar dela. Cancelar não gasta nada."
      : "<b>Ressurreição</b> (" + ressD.cost + " Fé): escolha qualquer carta do <b>seu Submundo</b> para voltar ao campo, com a vida cheia — só custa os 5 de Fé da Ressurreição, não o custo dela. Cancelar não gasta nada.");
    render();
    document.getElementById("overlay-submundo").classList.add("open");
    return;
  }
  if(action === "ressurreicao-direct" || action === "ressurreicao-confirm"){
    if(G.pending && (G.pending.type === "ressurreicao-place" || G.pending.type === "ressurreicao-confirm")){
      var revAction = {type: "revive", handUid: G.pending.handUid, targetUid: G.pending.pickedUid};
      if(action === "ressurreicao-confirm") revAction.slot = G.pending.slot;
      clearSelection();
      onlineSend(revAction);
    }
    return;
  }
  if(action === "ressurreicao-back"){
    if(G.pending && G.pending.type === "ressurreicao-confirm"){
      G.pending = {type: "ressurreicao-place", handIdx: G.pending.handIdx,
        handUid: G.pending.handUid, pickedUid: G.pending.pickedUid, cmdId: G.pending.cmdId};
      hint(fieldChars("player").length >= 3
        ? "Toque na carta sua em campo que sai para o Submundo, ou cancele sem gastar nada."
        : "Traga direto ou toque numa carta sua em campo para trocar. Cancelar não gasta nada.");
      render();
      if(typeof scrollToRessBar === "function") scrollToRessBar();
    }
    return;
  }
  if(action === "ressurreicao-repick"){
    if(G.pending && G.pending.type === "ressurreicao-place"){
      G.pending = {type: "command-submundo", handIdx: G.pending.handIdx,
        handUid: G.pending.handUid, cmdId: G.pending.cmdId};
      hint("<b>Ressurreição</b>: escolha outra carta do <b>seu Submundo</b>. Cancelar não gasta nada.");
      render();
      document.getElementById("overlay-submundo").classList.add("open");
    }
    return;
  }
  if(action === "end-turn"){
    if(flockInProgress()){ hint(flockHint(G.pending)); render(); return; }
    clearSelection(); onlineSend({type: "endTurn"}); return;
  }
  /* sacrifício grátis sem substituir: o botão na carta aberta só arma
     a confirmação na barra sob o campo (mesma função do duelo local);
     confirmar manda a intenção e o servidor confere */
  if(action === "sacrifice-free-start"){
    doSacrificeFreeStart(parseInt(el.getAttribute("data-slot"), 10),
      parseInt(el.getAttribute("data-uid"), 10));
    return;
  }
  if(action === "sacrifice-free-confirm"){
    if(G.pending && G.pending.type === "sacrifice-free"){
      var sacFreeSlot = G.pending.slot, sacFreeUid = G.pending.uid;
      clearSelection();
      onlineSend({type: "sacrificeFree", slot: sacFreeSlot, uid: sacFreeUid});
    }
    return;
  }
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
  if(action === "play-dissipar"){
    var dissInst = G.player.hand[G.selectedHand];
    if(!dissInst) return;
    if(!G.scenario){
      hint("<b>Dissipar o Campo</b>: não há cenário ativo para retirar. A carta não foi gasta.");
      render(); return;
    }
    onlineSend({type: "clearScenario", handUid: dissInst.uid});
    clearSelection();
    return;
  }
  if(action === "play-bencao"){
    var benInst = G.player.hand[G.selectedHand];
    if(!benInst) return;
    if(defOf(benInst).cost > G.player.fe){ hint("Fé insuficiente para a <b>Bênção do Olimpo</b>."); render(); return; }
    G.pending = {type: "bencao-pick", handIdx: G.selectedHand, handUid: benInst.uid, picks: []};
    G.selectedHand = null;
    hint("<b>Bênção do Olimpo</b> (5 Fé): escolha 2 cartas de ação do deck de ação inteiro. Cancelar não gasta nada.");
    render();
    document.getElementById("overlay-submundo").classList.add("open");
    return;
  }
  if(action === "bencao-pick-card"){
    if(G.pending && G.pending.type === "bencao-pick"){
      var pickId = el.getAttribute("data-def");
      var picks = G.pending.picks || (G.pending.picks = []);
      if(picks.length < 2 && COMMANDS.some(function(c){ return c.id === pickId; }))
        picks.push(pickId);
      render();
    }
    return;
  }
  if(action === "bencao-unpick"){
    if(G.pending && G.pending.type === "bencao-pick" && G.pending.picks){
      var unIdx = parseInt(el.getAttribute("data-idx"), 10);
      if(G.pending.picks[unIdx] !== undefined) G.pending.picks.splice(unIdx, 1);
      render();
    }
    return;
  }
  if(action === "bencao-confirm"){
    if(G.pending && G.pending.type === "bencao-pick" && (G.pending.picks || []).length === 2){
      document.getElementById("overlay-submundo").classList.remove("open");
      onlineSend({type: "bencao", handUid: G.pending.handUid, pickIds: G.pending.picks.slice()});
      clearSelection();
    }
    return;
  }
  if(action === "play-protecao"){
    var protInst = G.player.hand[G.selectedHand];
    if(!protInst) return;
    if(G.player.gloriaShield){
      hint("<b>Proteção do Olimpo</b>: já há um escudo armado na sua Glória — ele não acumula. A carta não foi gasta.");
      render(); return;
    }
    onlineSend({type: "protecao", handUid: protInst.uid});
    clearSelection();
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
    var gloriaSide = el.getAttribute("data-side") || "enemy";
    /* Revoada em Bando: a Glória escolhida é alvo de qualquer um dos 3 ataques */
    if(flockPending(G.pending)){
      if(G.pending.handUid) onlineSend({type: "command", handUid: G.pending.handUid,
        casterUid: G.pending.caster.uid, targetUid: "gloria", targetSide: gloriaSide});
      else onlineSend({type: "flockHit", targetUid: "gloria", targetSide: gloriaSide});
      clearSelection();
      return;
    }
    if(G.pending && G.pending.type === "mount-gloria"){
      onlineSend({type: "command", handUid: G.pending.handUid,
        casterUid: G.pending.caster.uid, targetUid: G.pending.allyUid, targetSide: gloriaSide});
      clearSelection();
      return;
    }
    if(G.pending && G.pending.type === "ability-target"){
      onlineSend({type: "command", handUid: G.pending.handUid,
        casterUid: G.pending.caster.uid, targetUid: "gloria", targetSide: gloriaSide});
      clearSelection();
      return;
    }
    if(G.pending && G.pending.type === "attack"){
      if(G.pending.free) onlineSend({type: "freeAttack", targetUid: "gloria", targetSide: gloriaSide});
      else onlineSend({type: "command", handUid: G.pending.handUid,
        casterUid: G.pending.attacker.uid, targetUid: "gloria", targetSide: gloriaSide});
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
    } else if(G.pending && G.pending.type === "command-submundo"){
      /* Ressurreição: qualquer carta do próprio Submundo (o servidor confere).
         Depois do pick, a barra sob o campo confirma direto ou a troca;
         nada é gasto até confirmar. */
      if(el.getAttribute("data-side") !== "player") return;
      var pickedUid = parseInt(el.getAttribute("data-uid"), 10);
      var picked = (G.player.submundo || []).filter(function(c){ return c.uid === pickedUid; })[0];
      if(!picked) return;
      document.getElementById("overlay-submundo").classList.remove("open");
      G.pending = {type: "ressurreicao-place", handIdx: G.pending.handIdx,
        handUid: G.pending.handUid, pickedUid: pickedUid, cmdId: G.pending.cmdId};
      G.selectedHand = null;
      hint(fieldChars("player").length >= 3
        ? "<b>" + esc(defOf(picked).name) + "</b> volta por cima de uma carta sua: toque em quem sai para o Submundo."
        : "<b>" + esc(defOf(picked).name) + "</b> volta com a vida cheia: traga direto ou toque numa carta sua para trocar.");
      render();
      if(typeof scrollToRessBar === "function") scrollToRessBar();
    }
    return;
  }
  if(action === "field-card"){
    var side = el.getAttribute("data-side");
    var slot = parseInt(el.getAttribute("data-slot"), 10);
    var inst = G[side].field[slot];
    if(!inst) return;
    /* alvo de ataque/habilidade já escolhido */
    if(G.pending && G.pending.type === "attack" && side !== "player"){
      if(G.pending.free) onlineSend({type: "freeAttack", targetUid: inst.uid});
      else onlineSend({type: "command", handUid: G.pending.handUid,
        casterUid: G.pending.attacker.uid, targetUid: inst.uid});
      clearSelection();
      return;
    }
    /* Revoada em Bando: cada toque num inimigo é o alvo deste ataque;
       o primeiro gasta a carta de Habilidade, os outros vão um a um */
    if(flockPending(G.pending) && side !== "player"){
      if(G.pending.handUid) onlineSend({type: "command", handUid: G.pending.handUid,
        casterUid: G.pending.caster.uid, targetUid: inst.uid});
      else onlineSend({type: "flockHit", targetUid: inst.uid});
      clearSelection();
      return;
    }
    if(G.pending && G.pending.type === "ability-target" &&
       (G.pending.targetSide === "any" ||
        (G.pending.targetSide === "enemy" && side !== "player") ||
        (G.pending.targetSide === "ally" && side === "player"))){
      /* Montaria Alada: o Pégaso não monta em si mesmo e aliado
         atordoado não age — toque inválido não gasta nada */
      if(defOf(G.pending.caster).ability.kind === "mountAlly" &&
         (inst === G.pending.caster || inst.stunned > 0)){
        hint(inst === G.pending.caster
          ? "<b>Montaria Alada</b>: escolha <b>outro aliado</b> em campo para o Pégaso levar. Cancelar não gasta nada."
          : "<b>" + esc(defOf(inst).name) + "</b> está atordoado e não age neste turno. Escolha outro aliado ou cancele sem gastar nada.");
        render(); return;
      }
      if(defOf(G.pending.caster).ability.kind === "mountAlly" && G.mode === "ffa"){
        G.pending = {type: "mount-gloria", caster: G.pending.caster,
          handUid: G.pending.handUid, allyUid: inst.uid};
        hint("<b>Montaria Alada</b>: <b>" + esc(defOf(inst).name) + "</b> vai voar — toque na barra de <b>Glória</b> do oponente que ele vai atacar. Cancelar não gasta nada.");
        render();
        return;
      }
      onlineSend({type: "command", handUid: G.pending.handUid,
        casterUid: G.pending.caster.uid, targetUid: inst.uid});
      clearSelection();
      return;
    }
    /* Ressurreição: tocar numa carta sua em campo arma a troca;
       a confirmação fica na barra sob o campo */
    if(side === "player" && G.pending &&
       (G.pending.type === "ressurreicao-place" || G.pending.type === "ressurreicao-confirm")){
      var pickedRess = (G.player.submundo || []).filter(function(c){
        return c.uid === G.pending.pickedUid;
      })[0];
      if(!pickedRess){ clearSelection(); hint(defaultHint()); render(); return; }
      G.pending = {type: "ressurreicao-confirm", handIdx: G.pending.handIdx,
        handUid: G.pending.handUid, pickedUid: G.pending.pickedUid,
        cmdId: G.pending.cmdId, slot: slot};
      hint("Trocar <b>" + esc(defOf(inst).name) + "</b> por <b>" + esc(defOf(pickedRess).name) +
        "</b> por 5 de Fé? Confirme na barra abaixo do campo ou cancele.");
      render();
      if(typeof scrollToRessBar === "function") scrollToRessBar();
      return;
    }
    /* sacrifício grátis já armado: tocar em outra carta sua só troca
       quem sai para o Submundo; a confirmação fica na barra sob o campo */
    if(side === "player" && G.pending && G.pending.type === "sacrifice-free"){
      G.pending = {type: "sacrifice-free", slot: slot, uid: inst.uid};
      hint("Sacrificar <b>" + esc(defOf(inst).name) + "</b> de graça para o seu Submundo? " +
        "Confirme na barra abaixo do campo ou cancele — cancelar não gasta nada.");
      render();
      if(typeof scrollToRessBar === "function") scrollToRessBar();
      return;
    }
    /* sacrificando: personagem escolhido na mão + toque numa carta
       sua em campo arma a troca; confirma no botão da barra de ação.
       O sacrifício é grátis, mas a carta nova exige a Fé suficiente. */
    if(side === "player" && G.selectedHand !== null && !G.pending &&
       defOf(G.player.hand[G.selectedHand]).type === "personagem"){
      var newD = defOf(G.player.hand[G.selectedHand]);
      if(newD.cost > G.player.fe){
        hint("Fé insuficiente para invocar <b>" + esc(newD.name) + "</b> (" + newD.cost +
          " Fé, você tem " + G.player.fe + ") — nem sacrificando. O sacrifício só libera o espaço.");
        render();
        return;
      }
      G.pending = {type: "sacrifice", handIdx: G.selectedHand, slot: slot};
      G.selectedHand = null;
      hint("Sacrificar <b>" + esc(defOf(inst).name) + "</b> (vai para o seu Submundo) para invocar <b>" +
        esc(newD.name) + "</b> no lugar dela, pagando " + newD.cost + " de Fé da carta nova" +
        "? Confirme no botão abaixo ou cancele.");
      render();
      return;
    }
    /* escolhendo quem recebe o comando */
    if(side === "player" && G.selectedHand !== null && !G.pending){
      var handInst = G.player.hand[G.selectedHand];
      var cmd = defOf(handInst);
      if(cmd.type === "comando" && cmd.kind !== "inspire" && cmd.kind !== "reviveMonster" && cmd.kind !== "clearScenario"){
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
          var anyFoeChars = foesOf("player").some(function(fs){ return fieldChars(fs).length; });
          var freeGloria = foesOf("player").some(function(fs){ return canAttackGloria(inst, fs); });
          hint(G.mode === "ffa"
            ? "<b>" + esc(defOf(inst).name) + "</b> vai atacar: escolha o alvo entre os dois oponentes" +
              (freeGloria ? " — carta inimiga ou direto na barra de <b>Glória</b> de quem estiver sem defensor" : "") + "."
            : canAttackGloria(inst) && fieldChars("enemy").length
            ? "<b>" + esc(defOf(inst).name) + "</b> voa: clique num inimigo ou direto na barra de Glória do oponente."
            : fieldChars("enemy").length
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
          var handIdxOnline = G.selectedHand;
          G.selectedHand = null;
          var abKind = defOf(inst).ability.kind;
          /* dano mirado sem defensor: não há alvo para clicar, resolve
             direto na Glória (Cérbero, Minotauro, Ciclope) */
          var gloriaShot = G.mode !== "ffa" &&
            (abKind === "damageOne" || abKind === "tripleAttack") &&
            !fieldChars("enemy").length;
          if(ABILITY_TARGET[abKind] && !gloriaShot){
            G.pending = {type: "ability-target", caster: inst, handUid: handUid,
              handIdx: handIdxOnline,
              cmdId: cmd.id, targetSide: ABILITY_TARGET[abKind]};
            if(abKind === "flockAttack") G.pending.flockHitsLeft = 3;
            hint(abKind === "flockAttack" ? flockHint(G.pending)
              : "<b>" + esc(defOf(inst).ability.name) + "</b>: " + esc(defOf(inst).ability.desc) +
              (ABILITY_TARGET[abKind] === "any"
                ? " Clique em qualquer carta em campo, sua ou do oponente."
                : ABILITY_TARGET[abKind] === "ally"
                  ? " Toque no aliado que vai montar. Cancelar não gasta a carta de Habilidade nem a Fé."
                  : G.mode === "ffa"
                    ? " Escolha o alvo entre os dois oponentes" +
                      ((abKind === "damageOne" || abKind === "tripleAttack")
                        ? " — ou toque na barra de <b>Glória</b> de quem estiver sem defensor." : ".")
                    : " Clique no personagem inimigo alvo."));
            render();
          } else if(abKind === "reviveSubmundo"){
            G.pending = {type: "ability-submundo", caster: inst, handUid: handUid, cmdId: cmd.id};
            hint("<b>Portões do Tártaro</b>: escolha uma carta de <b>qualquer Submundo</b> de jogador vivo para trazer ela de volta ao seu campo.");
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

function onlineAfterReturnToBoard(){
  if(ONLINE.active && ONLINE.lastData){
    /* força reaplicar o último estado: mostra o fim de partida que
       ficou esperando enquanto a galeria estava aberta */
    ONLINE.version = -1;
    onlineApply(ONLINE.lastData);
  }
}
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
["online-join-code", "online-join-code-lobby", "online-join-code-ffa"].forEach(function(id){
  var input = document.getElementById(id);
  if(input) input.addEventListener("keydown", function(ev){
    if(ev.key === "Enter"){ ev.preventDefault(); onlineJoin(input.value); }
  });
});
(function onlineInit(){
  onlineRefreshMenu();
  profileRefresh();
  ["player-name", "player-name-lobby"].forEach(function(id){
    var input = document.getElementById(id);
    if(!input) return;
    input.addEventListener("change", function(){
      savePlayerName(input.value);
      profileRefresh();
    });
    input.addEventListener("keydown", function(ev){
      if(ev.key === "Enter"){ ev.preventDefault(); input.blur(); }
    });
  });
  var params = new URLSearchParams(location.search);
  var sala = onlineNormalizeCode(params.get("sala"));
  if(sala){
    var menuInput = document.getElementById("online-join-code");
    if(menuInput) menuInput.value = sala;
    onlineShowInvite(sala);
  }
})();
