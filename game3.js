function beginAbility(caster){
  var d = defOf(caster);
  caster.abilityUsed = true;
  caster.abilityUsedBattle = true;
  logMsg("<b>" + esc(d.name) + "</b> usou <b>" + esc(d.ability.name) + "</b>.");
  sfxAbility();
  abilityGlow(caster.uid);
  render();
  spawnFloat(caster.uid, d.ability.name, "info");
}
/* Um ataque da Revoada em Bando (Harpia): 4 de dano no alvo escolhido
   para ESTE ataque — carta inimiga (dano de habilidade: ignora a DEF,
   e a Mãe Terra entra depois, via dealDamage; avanço,
   tremida, número e "aute" igual a um ataque) ou a Glória direto
   (tremida do tabuleiro e som crítico, via hitGloriaWithAbility).
   Contra-ataque de guarda não revida habilidade, igual às outras. */
function flockHit(caster, target, hitNo, gloriaSide){
  var side = sideOf(caster);
  var foe = gloriaSide || other(side);
  var amount = defOf(caster).ability.amount;
  if(target === "gloria" && (G.mode === "duel" || G.mode === "ffa")){
    logMsg("Ataque " + hitNo + " da <b>Revoada em Bando</b>: a <b>Harpia</b> voou " +
      "direto na Glória, <b>" + amount + " de dano</b>.",
      side === "player" ? "good" : "bad");
    hitGloriaWithAbility(caster, amount, foe);
    return;
  }
  if(!target || foesOf(side).indexOf(sideOf(target)) < 0 || target.hp <= 0){
    if(G.mode === "duel" || G.mode === "ffa") flockHit(caster, "gloria", hitNo, foe);
    return;
  }
  var fromPoint = boardPoint(cardEl(caster.uid));
  var toPoint = boardPoint(cardEl(target.uid));
  logMsg("Ataque " + hitNo + " da <b>Revoada em Bando</b>: a <b>Harpia</b> atacou <b>" +
    esc(defOf(target).name) + "</b> (" + amount + " de dano, ignorando a DEF).");
  var dealt = dealDamage(target, amount, {source: caster, kind: "ability"});
  checkDeaths();
  render();
  lungeCard(caster.uid, fromPoint, toPoint);
  if(dealt > 0){
    hitCard(target.uid);
    spawnActionFloat(toPoint, "-" + dealt);
    setTimeout(function(){ if(SOUND.on) sfxAttack(); }, 170);
  }
}
/* Alvo de cada ataque da Revoada quando quem usa é a máquina (duelo ou
   monstro da campanha), escolhido um a um com o campo já atualizado:
   fecha na Glória se os ataques que faltam zeram ela; senão derruba
   quem dá para derrubar (o mais valioso), foca em quem cai com os
   ataques restantes, e não desperdiça ataque em desvio/devolução nem
   em alvo protegido quando a Glória leva os 4 cheios. */
function aiFlockTarget(caster, hitsLeft){
  var foe = other(sideOf(caster));
  var amount = defOf(caster).ability.amount;
  var foes = fieldChars(foe).filter(function(t){ return t.hp > 0 && !t.destroyed; });
  if(!foes.length) return G.mode === "duel" ? "gloria" : null;
  if(G.mode === "duel" && G[foe].gloria <= amount * hitsLeft) return "gloria";
  function eff(t){
    var dmg = amount; /* Revoada ignora a DEF */
    if(auraCount(t, "auraHalve") > 0 && dmg > 1) dmg = Math.max(1, Math.floor(dmg / 2));
    return dmg;
  }
  var hittable = foes.filter(function(t){ return !t.dodgeReady && !t.reflectReady; });
  var killable = hittable.filter(function(t){ return t.hp <= eff(t); })
    .sort(function(a,b){ return defOf(b).cost - defOf(a).cost || effAtk(b) - effAtk(a); });
  if(killable.length) return killable[0];
  var focus = hittable.filter(function(t){ return t.hp <= eff(t) * hitsLeft; })
    .sort(function(a,b){ return defOf(b).cost - defOf(a).cost || effAtk(b) - effAtk(a); });
  if(focus.length) return focus[0];
  if(G.mode === "duel" &&
     (!hittable.length || hittable.every(function(t){ return eff(t) <= 1; })))
    return "gloria";
  if(G.mode !== "duel")
    return (hittable.length ? hittable : foes)
      .slice().sort(function(a,b){ return a.hp - b.hp; })[0];
  return hittable.slice()
    .sort(function(a,b){ return (effAtk(b) + defOf(b).cost) - (effAtk(a) + defOf(a).cost); })[0];
}
function resolveAbility(caster, target, targetSide){
  var side = sideOf(caster);
  var foe = targetSide || other(side);
  var foes = foesOf(side);
  var d = defOf(caster);
  var ab = d.ability;
  beginAbility(caster);
  switch(ab.kind){
    case "damageOne":
      if(target) dealDamage(target, ab.amount, {source: caster, kind: "ability"});
      else if((G.mode === "duel" || G.mode === "ffa") && !fieldChars(foe).length){
        logMsg("Sem defensor em campo, <b>" + esc(ab.name) + "</b> de <b>" + esc(d.name) +
          "</b> acertou a Glória de " + whoLower(foe) + " direto: <b>" + ab.amount + " de dano</b>.");
        hitGloriaWithAbility(caster, ab.amount, foe);
      }
      break;
    case "damageAll":
      /* área: todos os inimigos dos dois oponentes; oponente sem
         defensor leva na Glória dele */
      foes.forEach(function(fs){
        if(fieldChars(fs).length)
          fieldChars(fs).slice().forEach(function(t){ dealDamage(t, ab.amount, {source: caster, kind: "ability"}); });
        else if(G.mode === "duel" || G.mode === "ffa"){
          logMsg("Sem defensor em campo, <b>" + esc(ab.name) + "</b> de <b>" + esc(d.name) +
            "</b> acertou a Glória de " + whoLower(fs) + " direto: <b>" + ab.amount + " de dano</b>.");
          hitGloriaWithAbility(caster, ab.amount, fs);
        }
      });
      break;
    case "stunAll":
      foes.forEach(function(fs){ fieldChars(fs).slice().forEach(function(t){ stunChar(t, caster); }); });
      logMsg("Todos os inimigos ficaram atordoados por uma rodada.");
      break;
    case "stunGender": {
      var targets = foes.reduce(function(acc, fs){
        return acc.concat(fieldChars(fs).filter(function(t){ return defOf(t).gender === ab.gender; }));
      }, []);
      targets.forEach(function(t){ stunChar(t, caster); });
      logMsg(targets.length
        ? "<b>" + esc(d.name) + "</b> atordoou " + targets.map(function(t){ return esc(defOf(t).name); }).join(", ") + " por uma rodada."
        : "Nenhum inimigo " + (ab.gender === "m" ? "macho" : "fêmea") + " em campo para atordoar.");
      break;
    }
    case "stunOne":
      stunChar(target, caster);
      break;
    case "petrify":
      if(target.hp <= ab.amount){
        if(destroyChar(target, caster)) logMsg("<b>" + esc(defOf(target).name) + "</b> virou pedra!");
      } else stunChar(target, caster);
      break;
    case "healAll":
      fieldChars(side).forEach(function(t){ healChar(t, ab.amount); });
      break;
    case "draw":
      drawCards(side, ab.amount);
      if(d.id === "teseu") healChar(caster, 3);
      break;
    case "reviveSubmundo": {
      /* Hades traz de QUALQUER Submundo, o dele ou o do oponente */
      var fromSide = null;
      aliveSides().forEach(function(sd){
        if((G[sd].submundo || []).indexOf(target) >= 0) fromSide = sd;
      });
      if(fromSide && reviveFromSubmundo(side, fromSide, target)){
        logMsg("<b>Hades</b> trouxe <b>" + esc(defOf(target).name) + "</b> de volta " +
          (fromSide === side ? "do próprio Submundo" : "do <b>Submundo rival</b>") +
          " para o campo, com a vida cheia!",
          side === "player" ? "good" : "bad");
        /* Portões do Tártaro: os pontos acumulados na partida (incl.
           a carta que ele acabou de trazer) viram buff agora:
           +1 ATQ e −1 vida por ponto. Pontos novos só entram no
           próximo uso da habilidade. */
        var pts = G.submundoPoints || 0;
        if(pts > (caster.hadesCount || 0)){
          var delta = pts - (caster.hadesCount || 0);
          caster.hadesCount = pts;
          caster.hp = Math.min(caster.hp - delta, effMaxHp(caster));
          logMsg("Os <b>Portões do Tártaro</b> se abriram: <b>Hades</b> ganhou +" + pts +
            " de ATQ e −" + pts + " de vida pelos retornos do Submundo nesta partida.");
          render(); spawnFloat(caster.uid, "+" + pts + " ATQ / −" + pts + " vida", "info");
          checkDeaths();
        }
        render();
      }
      break;
    }
    case "stealChar":
      stealChar(caster, target);
      break;
    case "buffOneAtk":
      if(!target) break;
      target.atkBonus += ab.amount;
      logMsg("<b>" + esc(defOf(target).name) + "</b> ganhou uma arma forjada: +" + ab.amount + " de ATQ permanente.");
      render(); spawnFloat(target.uid, "+" + ab.amount + " ATQ", "info");
      break;
    case "mutualAttack": {
      caster.auraOn = true; /* Fúria do Deus da Guerra: +5 ATQ aos aliados enquanto Ares estiver em campo */
      /* Duelo: os dois lados se golpeiam. 3 jogadores: anel na ordem
         dos turnos — cada lado golpeia o próximo jogador vivo; quem
         não tem defensor leva os golpes na Glória. */
      var hits = [];
      aliveSides().forEach(function(s){
        var victimSide = G.mode === "ffa" ? nextAliveSide(s) : other(s);
        if((G.mode === "duel" || G.mode === "ffa") && !fieldChars(victimSide).length){
          fieldChars(s).slice().forEach(function(c){
            if(c.hp > 0 && sideOf(c) === s)
              hits.push({from: c, to: "gloria", toSide: victimSide, dmg: effAtk(c)});
          });
          return;
        }
        G[s].field.forEach(function(c, i){
          if(!c || c.hp <= 0) return;
          var foesField = G[victimSide].field;
          var t = (foesField[i] && foesField[i].hp > 0) ? foesField[i] : fieldChars(victimSide)[0];
          if(t) hits.push({from: c, to: t, dmg: effAtk(c)}); /* Fúria ignora a DEF */
        });
      });
      logMsg("A fúria da guerra tomou o campo: todas as cartas se atacaram ao mesmo tempo!");
      hits.forEach(function(h){
        if(h.to === "gloria"){
          logMsg("<b>" + esc(defOf(h.from).name) + "</b> golpeou a Glória de " + whoLower(h.toSide) + ": " + h.dmg + " de dano.");
          damageGloria(h.toSide, h.dmg);
        } else {
          logMsg("<b>" + esc(defOf(h.from).name) + "</b> golpeou <b>" + esc(defOf(h.to).name) + "</b>: " + h.dmg + " de dano.");
          dealDamage(h.to, h.dmg, {source: h.from, kind: "ability"});
        }
      });
      break;
    }
    case "auraDef":
      caster.auraOn = true;
      logMsg("A estratégia de <b>Atena</b> protege o campo: todas as cartas aliadas ganham +3 de DEF enquanto ela estiver em campo.");
      render();
      fieldChars(side).forEach(function(t){ spawnFloat(t.uid, "+3 DEF", "info"); });
      break;
    case "auraHalve":
      caster.auraOn = true;
      logMsg("A <b>Mãe Terra</b> abraçou o campo: enquanto Gaia estiver em campo, todo dano que os personagens do lado dela (incluindo ela) receberem é reduzido pela metade, arredondando para baixo (mínimo 1), depois da DEF.");
      render();
      fieldChars(side).forEach(function(t){ spawnFloat(t.uid, "Mãe Terra ÷2", "info"); });
      break;
    case "auraSea": {
      caster.auraOn = true;
      /* Maré Alta também ativa o cenário do mar (Oceano), substituindo
         o ativo, sem custo extra — só ao usar a habilidade */
      if(!G.scenario || G.scenario.defId !== "oceano"){
        if(G.scenario) G[side].discard.push(G.scenario);
        applyScenario(makeCard("oceano"), side);
      }
      logMsg("A maré subiu: <b>Poseidon</b> ativou o cenário <b>Oceano</b> e todas as cartas do <b>Mar</b> aliadas ganham +3 de ATQ e +3 de DEF enquanto ele estiver em campo.");
      render();
      fieldChars(side).filter(function(t){ return defOf(t).aff === "mar"; })
        .forEach(function(t){ spawnFloat(t.uid, "+3/+3", "info"); });
      break;
    }
    case "tickHeal":
      caster.tickOn = true;
      logMsg("<b>" + esc(ab.name) + "</b> ativada: no fim de cada turno aliado, todas as cartas aliadas curam " + ab.amount + " de vida enquanto " + esc(d.name) + " estiver em campo.");
      render();
      break;
    case "tickDamageAll":
      caster.tickOn = true;
      logMsg("<b>Devorar o Tempo</b> ativada: no fim de cada turno aliado, todos os inimigos sofrem " + ab.amount + " de dano direto na vida enquanto Cronos estiver em campo.");
      render();
      break;
    case "destroyOne":
      if(destroyChar(target, caster)){
        caster.atkBonus += 5; /* raio que destrói fortalece o Zeus, acumulando em campo */
        logMsg("O raio supremo destruiu <b>" + esc(defOf(target).name) +
          "</b>! <b>Zeus</b> ganhou +5 de ATQ (agora " + effAtk(caster) + ").");
        render(); spawnFloat(caster.uid, "+5 ATQ", "info");
      }
      break;
    case "wipeAll": {
      var all = aliveSides().reduce(function(acc, sd){ return acc.concat(fieldChars(sd)); }, []);
      logMsg("<b>Atlas soltou o céu!</b> Todas as cartas em campo foram destruídas e vão para o Submundo.");
      all.forEach(function(c){
        c.destroyed = true; c.noSave = true; c.lastAttacker = caster;
      });
      render();
      break;
    }
    case "stealFe": {
      /* Fogo Roubado: não mexe na Fé atual; marca o inimigo para, na
         próxima rodada dele, metade da Fé que ele ganharia vir para
         o lado do Prometeu (aplicada no começo do turno dele) */
      var stealFrom = G.mode === "ffa" ? nextAliveSide(side) : foe;
      G[stealFrom].feStealNext = (G[stealFrom].feStealNext || 0) + 1;
      G[stealFrom].feStealTo = side;
      logMsg("<b>Prometeu</b> acendeu o Fogo Roubado: na próxima rodada, metade da Fé que " + whoLower(stealFrom) + " ganharia vai para o lado dele.");
      render();
      break;
    }
    case "dodgeArm":
      caster.dodgeReady = true;
      logMsg("<b>Aquiles</b> está de prontidão: ele desvia do próximo ataque ou habilidade.");
      render(); spawnFloat(caster.uid, "Desvio pronto", "info");
      break;
    case "reflectArm":
      caster.reflectReady = true;
      logMsg("<b>Odisseu</b> preparou a astúcia: o próximo ataque ou habilidade contra ele volta para o inimigo.");
      render(); spawnFloat(caster.uid, "Astúcia pronta", "info");
      break;
    case "sacrificeArm":
      caster.sacrificeReady = true;
      logMsg("<b>Quíron</b> está pronto para se sacrificar por qualquer aliado que seria destruído.");
      render(); spawnFloat(caster.uid, "De prontidão", "info");
      break;
    case "reviveArm":
      caster.reviveReady = true;
      logMsg("As cabeças da <b>Hidra</b> estão de prontidão: se ela cair, volta com metade dos atributos.");
      render(); spawnFloat(caster.uid, "Cabeças prontas", "info");
      break;
    case "deathDefArm":
      caster.deathDefReady = true;
      logMsg("A pele do <b>Leão de Nemeia</b> está de prontidão: ao cair, um aliado ganha +5 de DEF.");
      render();
      break;
    case "deathDragArm":
      caster.deathDragReady = true;
      logMsg("<b>Caríbdis</b> espera sob as ondas: quem derrotar a Cila será engolido junto.");
      render();
      break;
    case "scalingArm":
      caster.scalingReady = true;
      logMsg("<b>Hércules</b> começou os trabalhos: +1 de ATQ para cada monstro inimigo derrotado daqui em diante.");
      render(); spawnFloat(caster.uid, "Trabalhos!", "info");
      break;
    case "tripleAttack":
      for(var h = 0; h < 3; h++){
        if(caster.hp <= 0 || sideOf(caster) !== side) break;
        var cerbFoe = target ? sideOf(target) : foe;
        if(target && target.hp > 0 && foes.indexOf(cerbFoe) >= 0){
          logMsg("Cabeça " + (h + 1) + " do <b>Cérbero</b> mordeu!");
          resolveAttack(caster, target, 0);
        } else if((G.mode === "duel" || G.mode === "ffa") && cerbFoe &&
                  !fieldChars(cerbFoe).filter(function(t){ return t.hp > 0; }).length){
          /* sem defensor (ou o último caiu na mordida anterior), a
             cabeça que sobrou morde a Glória daquele oponente direto */
          logMsg("Cabeça " + (h + 1) + " do <b>Cérbero</b> mordeu sem defensor em campo!");
          resolveAttack(caster, "gloria", 0, cerbFoe);
        } else break;
      }
      break;
    case "mountAlly": {
      /* Montaria Alada: o aliado escolhido ataca a Glória direto, pelo
         ATQ dele, sem carta de Ataque e sem o Contra-ataque de guarda
         interceptar (guarda só revida quando ela é atacada). Depois do
         voo o Pégaso é destruído e vai para o Submundo — sem salvamento
         do Quíron, a destruição faz parte da habilidade. */
      if((G.mode !== "duel" && G.mode !== "ffa") || !target || target === caster ||
         sideOf(target) !== side || target.hp <= 0 || target.stunned > 0) break;
      var mountDmg = effAtk(target);
      logMsg("<b>Pégaso</b> levou <b>" + esc(defOf(target).name) +
        "</b> por cima dos defensores: <b>" + esc(defOf(target).name) +
        "</b> atacou a Glória direto, <b>" + mountDmg + " de dano</b>.",
        side === "player" ? "good" : "bad");
      hitGloriaWithAbility(target, mountDmg, foe);
      caster.destroyed = true;
      caster.noSave = true;
      logMsg("Depois do voo, o <b>Pégaso</b> foi destruído e foi para o Submundo.");
      render();
      break;
    }
    case "flockAttack": {
      /* Revoada em Bando resolvida de uma vez (máquina/monstro): 3
         ataques de 4 de dano, alvo de cada um escolhido na hora —
         lista de alvos se vier pronta, senão a escolha sensata da IA.
         O jogador escolhe um a um pelo pendente (resolvePlayerFlockHit),
         sem passar por aqui. Se a Harpia cair no meio (dano devolvido)
         ou a partida acabar, os ataques que faltam param. */
      for(var fh = 1; fh <= 3; fh++){
        if(caster.hp <= 0 || caster.destroyed || sideOf(caster) !== side) break;
        if((G.mode === "duel" || G.mode === "ffa") && aliveSides().length < 2) break;
        if(G.mode !== "duel" && !fieldChars(foe).length) break;
        var chosen = Array.isArray(target) ? target[fh - 1] : null;
        if(chosen === null || chosen === undefined)
          chosen = aiFlockTarget(caster, 4 - fh);
        if(!chosen) break;
        flockHit(caster, chosen, fh);
      }
      break;
    }
  }
  checkDeaths();
  render();
}
function abilityBlockReason(caster){
  var side = sideOf(caster);
  if(!side) return "fora de campo";
  var foe = other(side);
  var ab = defOf(caster).ability;
  var foes = foesOf(side).reduce(function(acc, fs){ return acc.concat(fieldChars(fs)); }, []);
  switch(ab.kind){
    case "auraDef": case "auraSea": case "auraHalve":
      return caster.auraOn ? "a habilidade já está ativa enquanto a carta estiver em campo" : null;
    case "tickHeal": case "tickDamageAll":
      return caster.tickOn ? "a habilidade já está ativa enquanto a carta estiver em campo" : null;
    case "dodgeArm": return caster.dodgeReady ? "o desvio já está de prontidão" : null;
    case "reflectArm": return caster.reflectReady ? "a astúcia já está de prontidão" : null;
    case "sacrificeArm": return caster.sacrificeReady ? "o sacrifício já está de prontidão" : null;
    case "reviveArm": return caster.reviveReady ? "as cabeças já estão de prontidão" : null;
    case "deathDefArm": return caster.deathDefReady ? "a pele já está de prontidão" : null;
    case "deathDragArm": return caster.deathDragReady ? "Caríbdis já está à espera" : null;
    case "scalingArm": return caster.scalingReady ? "a Força Bruta já está valendo" : null;
    case "damageOne": case "tripleAttack":
    case "damageAll": case "mutualAttack":
      /* habilidade de dano sem defensor acerta a Glória direto (duelo);
         na campanha não há Glória, então continua precisando de alvo */
      return (foes.length || G.mode === "duel" || G.mode === "ffa") ? null : "não há inimigo em campo";
    case "stunOne": case "petrify": case "stunAll":
      return foes.length ? null : "não há inimigo em campo";
    case "stunGender":
      return foes.some(function(t){ return defOf(t).gender === ab.gender; }) ? null
        : "não há inimigo " + (ab.gender === "m" ? "macho" : "fêmea") + " em campo";
    case "stealChar":
      if(!foes.length) return "não há inimigo em campo para encantar";
      return fieldChars(side).length < 3 ? null : "o campo está cheio: sem espaço para receber a carta encantada";
    case "reviveSubmundo":
      if(!aliveSides().some(function(sd){ return (G[sd].submundo || []).length; }))
        return "os Submundos estão vazios: nenhuma carta derrotada para trazer de volta";
      return fieldChars(side).length < 3 ? null : "o campo está cheio: sem espaço para a carta que voltaria do Submundo";
    case "stealFe":
      return (G.mode === "duel" || G.mode === "ffa") ? null : "o Fogo Roubado só vale no duelo";
    case "healAll":
      return fieldChars(side).some(function(t){ return t.hp < effMaxHp(t); }) ? null : "nenhum aliado está ferido";
    case "draw":
      return (G.mode === "campaign" && side === "enemy") ? "monstros não compram cartas" : null;
    case "flockAttack":
      /* no duelo a Glória é sempre um alvo válido, mesmo com defensores;
         na campanha não há Glória, então precisa de inimigo em campo */
      return (G.mode === "duel" || G.mode === "ffa" || foes.length) ? null : "não há inimigo em campo para a Revoada";
    case "mountAlly":
      if(G.mode !== "duel" && G.mode !== "ffa") return "a Montaria Alada só vale no duelo, atacando a Glória";
      return fieldChars(side).some(function(c){
        return c !== caster && c.hp > 0 && c.stunned === 0;
      }) ? null : "não há outro aliado em campo para o Pégaso levar";
    default:
      return null;
  }
}
function abilityUsable(caster){ return !abilityBlockReason(caster); }
function monsterWillUseAbility(m){
  if(!G || G.mode !== "campaign" || m.stunned > 0 || sideOf(m) !== "enemy") return false;
  var ab = defOf(m).ability;
  if(!abilityUsable(m)) return false;
  var armKinds = {reviveArm:1, deathDefArm:1, deathDragArm:1, tickDamageAll:1,
    auraDef:1, auraSea:1, auraHalve:1, tickHeal:1, dodgeArm:1, reflectArm:1,
    sacrificeArm:1, scalingArm:1};
  if(armKinds[ab.kind]) return true;
  if(m.abilityUsedBattle) return false;
  if(ab.kind === "draw" || ab.kind === "stealFe" || ab.kind === "reviveSubmundo" ||
     ab.kind === "stealChar" || ab.kind === "wipeAll" || ab.kind === "mountAlly") return false;
  return m.monsterTurns >= 1;
}
function consumeHandCard(side, handIdx){
  sfxCard(false);
  var inst = G[side].hand[handIdx];
  G[side].fe -= defOf(inst).cost;
  G[side].hand.splice(handIdx, 1);
  /* Carta usada vai para o descarte do dono e volta ao monte no
     reembaralhamento (deck infinito). Antes ação usada ia para o
     Submundo e nunca voltava: o monte de ações acabava e a compra
     travava (bug relatado pelo Mateus em 26/12/2026). */
  G[side].discard.push(inst);
  return inst;
}
function checkEnd(){
  if(!G || G.over) return true;
  if(G.mode === "ffa") return false; /* eliminação/vencedor são do servidor online */
  if(G.mode === "duel"){
    if(G.enemy.gloria <= 0){ endDuel(true); return true; }
    if(G.player.gloria <= 0){ endDuel(false); return true; }
  } else {
    if(fieldChars("enemy").length === 0){ campaignBattleWon(); return true; }
    if(fieldChars("player").length === 0){ campaignBattleLost(); return true; }
  }
  return false;
}
function endDuel(won){
  G.over = true;
  if(won) sfxVictory(); else sfxDefeat();
  render();
  $("#end-title").textContent = won ? "Vitória no Olimpo!" : "Seu panteão caiu…";
  $("#end-text").textContent = won
    ? "A Glória do panteão rival chegou a zero na rodada " + G.round + ". Os deuses celebram — e o cenário era " + (G.scenario ? defOf(G.scenario).name : "neutro") + "."
    : "Sua Glória chegou a zero na rodada " + G.round + ". Revanche? Trocar o cenário na hora certa e guardar comandos de ataque para os deuses costuma virar o jogo.";
  $("#end-actions").innerHTML =
    '<button class="btn" data-action="start-duel">Jogar de novo</button>' +
    '<button class="btn secondary" data-action="back-menu">Voltar ao menu</button>';
  $("#overlay-end").classList.add("open");
}

/* ================= AÇÕES DO JOGADOR ================= */
function clearSelection(){
  G.selectedHand = null;
  G.pending = null;
}
function defaultHint(){
  if(G.turn !== "player") return G.mode === "campaign" ? "Os monstros estão agindo…" : "O oponente está pensando…";
  /* Aviso da passiva Filhos de Leto: entra uma vez na frente da dica
     padrão (quem invoca/troca chama defaultHint logo depois, e o aviso
     da IA aparece quando o turno volta para o jogador). */
  var notice = G.filhosNotice || "";
  G.filhosNotice = "";
  var cmds = G.player.hand.filter(function(c){ return defOf(c).type === "comando"; }).length;
  var chars = fieldChars("player").length;
  var base;
  if(chars === 0) base = (G.mode === "duel" || G.mode === "ffa")
    ? "Invoque um personagem do lado <b>Personagens</b> da sua mão para entrar na batalha."
    : "Invoque um personagem da sua mão para entrar na batalha.";
  else if(cmds === 0) base = (G.mode === "duel" || G.mode === "ffa")
    ? "Sem cartas de <b>Comando</b> no lado de <b>ações</b> seus personagens não atacam. Invoque, mude o cenário ou encerre o turno para comprar."
    : "Sem cartas de <b>Comando</b> na mão seus personagens não atacam. Invoque, mude o cenário ou encerre o turno para comprar.";
  else base = "Jogue um <b>Comando</b> sobre um personagem seu para atacar ou usar a habilidade dele. Fé restante: <b>" + G.player.fe + "</b>.";
  return notice ? notice + " " + base : base;
}
/* Um alvo escolhido pelo jogador na Revoada em Bando: a carta de
   Habilidade e a Fé só são gastas no PRIMEIRO ataque (antes disso,
   cancelar não gasta nada); depois de cada ataque o pendente volta
   pedindo o próximo alvo — mesma carta, outra carta ou a Glória —
   até fechar os 3. Alvo que caiu no meio não trava nada: os ataques
   que sobram escolhem outro alvo ou a Glória. */
function resolvePlayerFlockHit(pend, target){
  var caster = pend.caster;
  if(!caster || sideOf(caster) !== "player" || caster.hp <= 0 || caster.destroyed){
    clearSelection(); hint(defaultHint()); render(); return;
  }
  if(target !== "gloria" && sideOf(target) !== "enemy") return;
  if(target === "gloria" && G.mode !== "duel") return;
  var hitsLeft = pend.flockHitsLeft || 3;
  var hitNo = 4 - hitsLeft;
  var first = pend.handIdx !== null && pend.handIdx !== undefined;
  clearSelection();
  if(first){
    consumeHandCard("player", pend.handIdx);
    beginAbility(caster);
  }
  flockHit(caster, target, hitNo);
  if(checkEnd()){ render(); return; }
  if(hitsLeft > 1 && caster.hp > 0 && !caster.destroyed &&
     sideOf(caster) === "player" &&
     (G.mode === "duel" || fieldChars("enemy").length)){
    G.pending = {type:"ability-target", caster:caster, handIdx:null,
      cmdId:pend.cmdId, targetSide:"enemy", flockHitsLeft:hitsLeft - 1};
    hint(flockHint(G.pending));
  } else {
    if(hitsLeft > 1)
      logMsg("A <b>Revoada em Bando</b> parou no ataque " + hitNo +
        ": a Harpia não está mais em campo para continuar.");
    hint(defaultHint());
  }
  render();
}
function onHandCard(idx){
  if(!G || G.busy || G.over || G.turn !== "player") return;
  if(flockInProgress()){ hint(flockHint(G.pending)); render(); return; }
  var inst = G.player.hand[idx];
  if(!inst) return;
  inspectDef(inst.defId);
  if(G.selectedHand === idx){ clearSelection(); hint(defaultHint()); render(); return; }
  clearSelection();
  G.selectedHand = idx;
  var d = defOf(inst);
  if(d.cost > G.player.fe){
    hint("<b>" + esc(d.name) + "</b> custa " + d.cost + " de Fé e você tem " + G.player.fe + ". Sua Fé máxima sobe a cada turno — ou troque esta carta.");
  } else if(d.type === "personagem"){
    hint(fieldChars("player").length >= 3
      ? "Seu campo está cheio. Para invocar <b>" + esc(d.name) + "</b> (" + d.cost + " Fé), clique numa carta sua em campo para <b>sacrificar ela</b> e colocar " + esc(d.name) + " no lugar — o sacrifício é grátis, paga só o custo da carta nova."
      : "Invocar <b>" + esc(d.name) + "</b> por " + d.cost + " de Fé? Clique num espaço livre ou no botão Invocar. Ou clique numa carta sua em campo para sacrificar ela e colocar " + esc(d.name) + " no lugar." +
        (scenarioAff() === d.aff ? " Ele combina com o cenário: entra com <b>+3/+3</b>!" : ""));
  } else if(d.type === "cenario"){
    var mine = fieldChars("player").filter(function(c){ return defOf(c).aff === d.aff; }).length;
    var theirs = fieldChars("enemy").filter(function(c){ return defOf(c).aff === d.aff; }).length;
    hint("Mudar o campo para <b>" + esc(d.name) + "</b> (" + d.cost + " Fé): " + mine + " personagem(ns) seu(s) e " + theirs + " do oponente ganham +3/+3." +
      (theirs > mine ? " Cuidado: isso ajuda mais o outro lado!" : ""));
  } else if(d.kind === "recoverActions"){
    G.selectedHand = null;
    G.pending = (typeof ONLINE !== "undefined" && ONLINE.active)
      ? {type: "bencao-pick", handUid: inst.uid, picks: []}
      : {type: "bencao-pick", handIdx: idx, picks: []};
    hint("<b>Bênção do Olimpo</b> (5 Fé): escolha 2 cartas de ação do deck de ação inteiro. Cancelar não gasta nada.");
    render();
    $("#overlay-submundo").classList.add("open");
    return;
  } else if(d.kind === "gloriaShield"){
    hint(G.player.gloriaShield
      ? "<b>Proteção do Olimpo</b>: já há um escudo armado na sua Glória — ele não acumula. Guarde a carta."
      : "<b>Proteção do Olimpo</b> (3 Fé): arma um escudo na sua Glória. O próximo dano direto nela é impedido e o escudo some. Toque no botão para armar.");
  } else if(d.kind === "inspire"){
    hint("<b>" + esc(d.name) + "</b>: " + esc(d.desc));
  } else if(d.kind === "clearScenario"){
    hint(G.scenario
      ? "<b>Dissipar o Campo</b> (1 Fé): retira o cenário <b>" + esc(defOf(G.scenario).name) +
        "</b> e o bônus de +3/+3 de todo mundo. Toque no botão Dissipar cenário."
      : "<b>Dissipar o Campo</b>: não há cenário ativo para retirar. Guarde a carta para quando o oponente mudar o campo. A carta não foi gasta.");
  } else if(d.kind === "reviveMonster"){
    var monsters = ownSubmundoChars("player");
    if(!monsters.length){
      hint("<b>Ressurreição</b>: nenhuma carta sua no Submundo ainda — ela só traz cartas do seu lado. Guarde a carta para quando uma carta sua cair. A carta não foi gasta.");
    } else {
      /* Jogável: tocar na carta já abre a escolha do monstro. Antes ela
         só jogava pelo botão "Usar Ressurreição" da barra de ação, que
         no celular ficava fora da tela (barra com rolagem lateral) —
         na prática a carta parecia não funcionar. */
      G.selectedHand = null;
      G.pending = (typeof ONLINE !== "undefined" && ONLINE.active)
        ? {type: "command-submundo", handUid: inst.uid, cmdId: d.id}
        : {type: "command-submundo", handIdx: idx, cmdId: d.id};
      hint(fieldChars("player").length >= 3
        ? "<b>Ressurreição</b> (" + d.cost + " Fé): campo cheio não bloqueia. Escolha a carta do <b>seu Submundo</b> e depois qual carta sua em campo sai para o Submundo no lugar dela. Cancelar não gasta nada."
        : "<b>Ressurreição</b> (" + d.cost + " Fé): escolha qualquer carta do <b>seu Submundo</b> para voltar ao campo, com a vida cheia — só custa os 5 de Fé da Ressurreição, não o custo dela. Cancelar não gasta nada.");
      render();
      $("#overlay-submundo").classList.add("open");
      return;
    }
  } else if(d.kind === "attack"){
    hint("<b>" + esc(d.name) + "</b> (" + d.cost + " Fé): clique no personagem seu que vai atacar.");
  } else if(d.kind === "ability"){
    hint("<b>Habilidade</b> (" + d.cost + " Fé): clique no personagem seu que vai usar a habilidade dele.");
  } else {
    hint("<b>" + esc(d.name) + "</b> (" + d.cost + " Fé): clique no personagem seu que vai receber o comando.");
  }
  render();
}
function onFieldCard(side, slot){
  if(!G) return;
  var inst = G[side].field[slot];
  if(!inst) return;
  inspectDef(inst.defId);
  /* Fora da hora de agir (turno do oponente, animação, fim de partida),
     tocar na carta só abre ela inteira, igual na galeria. */
  if(G.busy || G.over || G.turn !== "player"){
    openCardDetail(inst.defId, inst, side);
    return;
  }

  /* Revoada começada: tocar numa carta sua só abre o detalhe dela,
     sem cancelar os ataques que faltam */
  if(flockInProgress() && side !== "enemy"){
    hint(flockHint(G.pending));
    render();
    openCardDetail(inst.defId, inst, side);
    return;
  }

  /* resolvendo alvo de ataque / habilidade */
  if(G.pending && ((G.pending.type === "attack" && side === "enemy") ||
     (G.pending.type === "ability-target" &&
      (G.pending.targetSide === "any" || G.pending.targetSide === side ||
       (G.pending.targetSide === "ally" && side === "player"))))){
    var pend = G.pending;
    if(pend.type === "attack"){
      var hits = pend.hitsLeft;
      clearSelection();
      if(pend.handIdx !== null && pend.handIdx !== undefined) consumeHandCard("player", pend.handIdx);
      resolveAttack(pend.attacker, inst, pend.bonus);
      if(checkEnd()) return;
      if(hits > 1 && pend.attacker.hp > 0 && sideOf(pend.attacker) === "player"){
        G.pending = {type:"attack", attacker:pend.attacker, bonus:pend.bonus, hitsLeft:hits - 1, free:true, cmdId:pend.cmdId};
        hint("<b>Fúria:</b> " + esc(defOf(pend.attacker).name) + " ataca de novo! Escolha o alvo.");
      } else hint(defaultHint());
      render();
      return;
    }
    if(pend.type === "ability-target"){
      if(flockPending(pend)){ resolvePlayerFlockHit(pend, inst); return; }
      /* Montaria Alada: o Pégaso não monta em si mesmo e aliado
         atordoado não age — toque inválido não gasta nada */
      if(defOf(pend.caster).ability.kind === "mountAlly" &&
         (inst === pend.caster || inst.stunned > 0)){
        hint(inst === pend.caster
          ? "<b>Montaria Alada</b>: escolha <b>outro aliado</b> em campo para o Pégaso levar. Cancelar não gasta nada."
          : "<b>" + esc(defOf(inst).name) + "</b> está atordoado e não age neste turno. Escolha outro aliado ou cancele sem gastar nada.");
        render(); return;
      }
      clearSelection();
      if(pend.handIdx !== null && pend.handIdx !== undefined) consumeHandCard("player", pend.handIdx);
      resolveAbility(pend.caster, inst);
      if(checkEnd()) return;
      hint(defaultHint());
      render();
      return;
    }
  }

  /* Ressurreição: quem volta já foi escolhido no Submundo; tocar numa
     carta sua em campo arma a troca (ela sai para o Submundo) e a
     confirmação fica na barra sob o campo. Tocar em outra carta sua
     só muda quem sai. Cancelar não gasta a Ressurreição nem a Fé. */
  if(side === "player" && G.pending &&
     (G.pending.type === "ressurreicao-place" || G.pending.type === "ressurreicao-confirm")){
    var pickedRess = (G.player.submundo || []).filter(function(c){
      return c.uid === G.pending.pickedUid;
    })[0];
    if(!pickedRess){ clearSelection(); hint(defaultHint()); render(); return; }
    G.pending = {type: "ressurreicao-confirm", handIdx: G.pending.handIdx,
      pickedUid: G.pending.pickedUid, cmdId: G.pending.cmdId, slot: slot};
    hint("Trocar <b>" + esc(defOf(inst).name) + "</b> por <b>" + esc(defOf(pickedRess).name) +
      "</b> por 5 de Fé? Confirme na barra abaixo do campo ou cancele.");
    render();
    scrollToRessBar();
    return;
  }

  /* sacrifício grátis já armado: tocar em outra carta sua só troca
     quem sai para o Submundo; a confirmação fica na barra sob o campo */
  if(side === "player" && G.pending && G.pending.type === "sacrifice-free"){
    G.pending = {type: "sacrifice-free", slot: slot, uid: inst.uid};
    hint("Sacrificar <b>" + esc(defOf(inst).name) + "</b> de graça para o seu Submundo? " +
      "Confirme na barra abaixo do campo ou cancele — cancelar não gasta nada.");
    render();
    scrollToRessBar();
    return;
  }

  /* sacrificando: com um personagem escolhido na mão, tocar numa
     carta sua em campo arma a troca; confirma no botão da barra de
     ação (grátis, paga só o custo da carta nova) */
  if(side === "player" && G.selectedHand !== null && !G.pending &&
     defOf(G.player.hand[G.selectedHand]).type === "personagem"){
    var newD = defOf(G.player.hand[G.selectedHand]);
    /* o sacrifício é grátis, mas invocar em cima dele exige a Fé
       suficiente da carta nova */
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

  /* escolhendo quem recebe o comando (Inspirar Tropas e Ressurreição
     são jogados pelo botão, então tocar num personagem com eles
     escolhidos cai no clique informativo abaixo e só abre a carta) */
  if(side === "player" && G.selectedHand !== null && !G.pending &&
     defOf(G.player.hand[G.selectedHand]).type === "comando" &&
     defOf(G.player.hand[G.selectedHand]).kind !== "inspire" &&
     defOf(G.player.hand[G.selectedHand]).kind !== "reviveMonster" &&
     defOf(G.player.hand[G.selectedHand]).kind !== "clearScenario"){
    var handIdx = G.selectedHand;
    var cmd = defOf(G.player.hand[handIdx]);
    if(cmd.cost > G.player.fe){ hint("Fé insuficiente para <b>" + esc(cmd.name) + "</b>."); render(); return; }
    if(inst.stunned > 0 && (cmd.kind === "attack" || cmd.kind === "ability")){
      hint("<b>" + esc(defOf(inst).name) + "</b> está atordoado e não age neste turno. Escolha outro personagem.");
      render(); return;
    }
    if(cmd.kind === "attack"){
      G.selectedHand = null;
      G.pending = {type:"attack", attacker:inst, bonus:cmd.bonus || 0, hitsLeft:cmd.hits || 1, handIdx:handIdx, cmdId:cmd.id};
      hint(canAttackGloria(inst) && fieldChars("enemy").length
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
      G.selectedHand = null;
      var abKind = defOf(inst).ability.kind;
      /* dano mirado sem defensor: não há alvo para clicar, resolve
         direto na Glória (Cérbero, Minotauro, Ciclope) */
      var gloriaShot = (abKind === "damageOne" || abKind === "tripleAttack") &&
        G.mode === "duel" && !fieldChars("enemy").length;
      if(ABILITY_TARGET[abKind] && !gloriaShot){
        G.pending = {type:"ability-target", caster:inst, handIdx:handIdx, cmdId:cmd.id,
          targetSide: ABILITY_TARGET[abKind]};
        if(abKind === "flockAttack") G.pending.flockHitsLeft = 3;
        hint(abKind === "flockAttack" ? flockHint(G.pending)
          : "<b>" + esc(defOf(inst).ability.name) + "</b>: " + esc(defOf(inst).ability.desc) +
          (ABILITY_TARGET[abKind] === "any"
            ? " Clique em qualquer carta em campo, sua ou do oponente."
            : ABILITY_TARGET[abKind] === "ally"
              ? " Toque no aliado que vai montar. Cancelar não gasta a carta de Habilidade nem a Fé."
              : " Clique no personagem inimigo alvo."));
        render();
      } else if(abKind === "reviveSubmundo"){
        G.pending = {type:"ability-submundo", caster:inst, handIdx:handIdx, cmdId:cmd.id};
        hint("<b>Portões do Tártaro</b>: escolha uma carta de <b>qualquer Submundo</b> — o seu ou o do oponente — para trazer ela de volta ao seu campo. Se fechar o painel, abra de novo pelo botão <b>Submundo</b> no topo do tabuleiro.");
        render();
        $("#overlay-submundo").classList.add("open");
      } else {
        consumeHandCard("player", handIdx);
        resolveAbility(inst, null);
        if(checkEnd()) return;
        hint(defaultHint());
        render();
      }
      return;
    }
    /* comandos de apoio: resolvem na hora, mas Escudo e Contra-ataque
       ficam ativos no personagem (miniatura no canto inferior da carta) */
    consumeHandCard("player", handIdx);
    clearSelection();
    var supportHint = null;
    if(cmd.kind === "heal"){
      logMsg("Você comandou <b>Cura dos Deuses</b> em " + esc(defOf(inst).name) + ".");
      healChar(inst, cmd.amount);
    } else if(cmd.kind === "defense"){
      inst.defBonus += cmd.amount;
      inst.cmdMarks.escudo = (inst.cmdMarks.escudo || 0) + 1;
      logMsg("<b>" + esc(defOf(inst).name) + "</b> levantou o escudo: +2 de DEF.");
      render(); spawnFloat(inst.uid, "+2 DEF", "info");
      supportHint = "<b>Escudo</b> ativo em <b>" + esc(defOf(inst).name) + "</b>: +2 de DEF permanente. A miniatura do comando fica no canto inferior da carta dele.";
    } else if(cmd.kind === "counter"){
      inst.thorns = Math.max(inst.thorns, cmd.amount);
      logMsg("<b>" + esc(defOf(inst).name) + "</b> está de guarda para contra-atacar.");
      render(); spawnFloat(inst.uid, "De guarda", "info");
      supportHint = "<b>Contra-ataque</b> ativo em <b>" + esc(defOf(inst).name) + "</b>: ele fica de guarda e revida <b>uma única vez</b> com 4 de dano quando for atacado, depois sai de guarda. Sem esse comando, ninguém revida sozinho. A miniatura no canto inferior da carta mostra o comando ativo.";
    }
    hint(supportHint || defaultHint());
    render();
    return;
  }

  /* clique informativo */
  var onCard = activeCommands(inst, side);
  var armedText = armedLabels(inst).length
    ? " Habilidade: <b>" + armedLabels(inst).map(esc).join("; ") + "</b>."
    : "";
  var onCardText = onCard.length
    ? " Comando" + (onCard.length > 1 ? "s" : "") + " na carta: " + onCard.map(function(c){
        return "<b>" + esc(ALL_DEFS[c.id].name) + "</b> (" + esc(c.detail) + ")";
      }).join("; ") + "."
    : "";
  if(side === "player"){
    var hasCmd = G.player.hand.some(function(c){ return defOf(c).type === "comando"; });
    hint("<b>" + esc(defOf(inst).name) + "</b> (" + (defOf(inst).role || "") + ") — ATQ " + effAtk(inst) + ", DEF " + effDef(inst) + ", Vida " + inst.hp + "/" + effMaxHp(inst) + "." + armedText + onCardText +
      (inst.stunned > 0 ? " Atordoado neste turno." :
       hasCmd ? " Jogue uma carta de Comando da mão sobre ele para agir." :
       " Sem carta de Comando na mão, ele não consegue agir.") +
      (!G.pending && G.selectedHand === null
        ? " Na carta aberta dá para <b>sacrificar ele para o Submundo de graça</b>, liberando o espaço."
        : ""));
  } else {
    hint("<b>" + esc(defOf(inst).name) + "</b> inimigo (" + (defOf(inst).role || "") + ") — ATQ " + effAtk(inst) + ", DEF " + effDef(inst) + ", Vida " + inst.hp + "/" + effMaxHp(inst) + "." + armedText + onCardText);
  }
  render();
  /* Toque informativo: abre a carta inteira, igual na galeria, com a
     habilidade escrita. Não gasta ação e mantém qualquer ataque ou
     comando já escolhido esperando atrás do detalhe. */
  openCardDetail(inst.defId, inst, side);
}
function onAttackGloria(){
  if(!G || G.busy || G.over || G.turn !== "player" || !G.pending) return;
  if(flockPending(G.pending)){ resolvePlayerFlockHit(G.pending, "gloria"); return; }
  if(G.pending.type !== "attack") return;
  var pend = G.pending;
  if(!canAttackGloria(pend.attacker)) return;
  clearSelection();
  if(pend.handIdx !== null && pend.handIdx !== undefined) consumeHandCard("player", pend.handIdx);
  resolveAttack(pend.attacker, "gloria", pend.bonus);
  if(checkEnd()) return;
  if(pend.hitsLeft > 1 && pend.attacker.hp > 0){
    G.pending = {type:"attack", attacker:pend.attacker, bonus:pend.bonus, hitsLeft:pend.hitsLeft - 1, free:true, cmdId:pend.cmdId};
    hint("<b>Fúria:</b> ataque de novo! Clique na Glória ou num inimigo.");
  } else hint(defaultHint());
  render();
}
function doSummon(slot){
  var idx = G.selectedHand;
  if(idx === null) return;
  var d = defOf(G.player.hand[idx]);
  if(d.type !== "personagem") return;
  if(d.cost > G.player.fe){ hint("Fé insuficiente para invocar <b>" + esc(d.name) + "</b>."); render(); return; }
  if(fieldChars("player").length >= 3){ hint("Seu campo está cheio (3 personagens)."); render(); return; }
  clearSelection();
  summon("player", idx, slot);
  hint(defaultHint());
  render();
}
function doPlayScenario(){
  var idx = G.selectedHand;
  if(idx === null) return;
  var inst = G.player.hand[idx];
  var d = defOf(inst);
  if(d.type !== "cenario") return;
  if(d.cost > G.player.fe){ hint("Fé insuficiente para mudar o cenário."); render(); return; }
  G.player.fe -= d.cost;
  G.player.hand.splice(idx, 1);
  if(G.scenario) G.player.discard.push(G.scenario);
  clearSelection();
  applyScenario(inst, "player");
  hint(defaultHint());
  render();
}
function doPlayBencao(){
  var idx = G.selectedHand;
  if(idx === null) return;
  var inst = G.player.hand[idx];
  if(!inst || defOf(inst).kind !== "recoverActions") return;
  if(defOf(inst).cost > G.player.fe){ hint("Fé insuficiente para a <b>Bênção do Olimpo</b>."); render(); return; }
  G.selectedHand = null;
  G.pending = {type: "bencao-pick", handIdx: idx, picks: []};
  hint("<b>Bênção do Olimpo</b> (5 Fé): escolha 2 cartas de ação do deck de ação inteiro. Cancelar não gasta nada.");
  render();
  $("#overlay-submundo").classList.add("open");
}
function doPlayProtecao(){
  var idx = G.selectedHand;
  if(idx === null) return;
  var inst = G.player.hand[idx];
  if(!inst || defOf(inst).kind !== "gloriaShield") return;
  if(defOf(inst).cost > G.player.fe){ hint("Fé insuficiente para a <b>Proteção do Olimpo</b>."); render(); return; }
  if(G.player.gloriaShield){
    hint("<b>Proteção do Olimpo</b>: já há um escudo armado na sua Glória — ele não acumula. A carta não foi gasta.");
    render(); return;
  }
  clearSelection();
  playProtecao("player", idx);
  hint("Escudo armado na sua Glória: o próximo dano direto nela será impedido.");
  render();
}
function doPlayInspire(){
  var idx = G.selectedHand;
  if(idx === null) return;
  var d = defOf(G.player.hand[idx]);
  if(d.kind !== "inspire") return;
  if(d.cost > G.player.fe){ hint("Fé insuficiente."); render(); return; }
  if(!fieldChars("player").length){ hint("Você não tem personagens em campo para inspirar."); render(); return; }
  consumeHandCard("player", idx);
  clearSelection();
  fieldChars("player").forEach(function(t){
    t.atkBonus += d.amount;
    t.cmdMarks.inspirar = (t.cmdMarks.inspirar || 0) + 1;
  });
  drawCards("player", 1);
  logMsg("Você <b>inspirou as tropas</b>: +1 de ATQ para todos e comprou 1 carta.");
  render();
  fieldChars("player").forEach(function(t){ spawnFloat(t.uid, "+1 ATQ", "info"); });
  hint("<b>Inspirar Tropas</b> ativo: todos os seus personagens ganharam +1 de ATQ permanente — a miniatura do comando ficou no canto inferior de cada carta. Fé restante: <b>" + G.player.fe + "</b>.");
  render();
}
function doPlayDissipar(){
  var idx = G.selectedHand;
  if(idx === null) return;
  var d = defOf(G.player.hand[idx]);
  if(d.kind !== "clearScenario") return;
  if(d.cost > G.player.fe){ hint("Fé insuficiente para <b>Dissipar o Campo</b>."); render(); return; }
  if(!G.scenario){
    hint("<b>Dissipar o Campo</b>: não há cenário ativo para retirar. A carta não foi gasta.");
    render(); return;
  }
  consumeHandCard("player", idx);
  clearSelection();
  clearScenario("player");
  hint(defaultHint());
  render();
}
function doPlayRessurreicao(){
  var idx = G.selectedHand;
  if(idx === null) return;
  var d = defOf(G.player.hand[idx]);
  if(d.kind !== "reviveMonster") return;
  if(d.cost > G.player.fe){ hint("Fé insuficiente para <b>Ressurreição</b>."); render(); return; }
  if(!ownSubmundoChars("player").length){
    hint("<b>Ressurreição</b> não pode ser usada agora: nenhuma carta sua no Submundo. A carta não foi gasta.");
    render(); return;
  }
  /* Campo cheio não bloqueia: a carta volta por cima de uma sua em
     campo, que vai para o Submundo no lugar (escolha depois do pick). */
  G.selectedHand = null;
  G.pending = {type: "command-submundo", handIdx: idx, cmdId: d.id};
  hint(fieldChars("player").length >= 3
    ? "<b>Ressurreição</b>: campo cheio não bloqueia. Escolha a carta do <b>seu Submundo</b> e depois qual carta sua em campo sai para o Submundo no lugar dela."
    : "<b>Ressurreição</b>: escolha qualquer carta do <b>seu Submundo</b> para voltar ao campo, com a vida cheia — só custa os 5 de Fé da Ressurreição, não o custo dela.");
  render();
  $("#overlay-submundo").classList.add("open");
}
function scrollToRessBar(){
  /* a barra do sacrifício grátis usa a mesma classe/estilo (ress-bar) */
  var el = document.querySelector(".ress-bar");
  if(el && el.scrollIntoView){
    var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({block: "center", behavior: calm ? "auto" : "smooth"});
  }
}
/* Executa a Ressurreição já escolhida: slot null = entra direto no
   espaço livre; slot ocupado = troca, quem estava sai para o Submundo.
   Valida tudo antes de gastar: só cobra os 5 de Fé dela. */
function executeRessurreicao(slot){
  var pend = G.pending;
  if(!pend || (pend.type !== "ressurreicao-place" && pend.type !== "ressurreicao-confirm")) return;
  var handCard = G.player.hand[pend.handIdx];
  var picked = (G.player.submundo || []).filter(function(c){ return c.uid === pend.pickedUid; })[0];
  var victim = (slot === null || slot === undefined) ? null : G.player.field[slot];
  if(!handCard || defOf(handCard).kind !== "reviveMonster" || !picked ||
     defOf(picked).type !== "personagem" ||
     (slot !== null && slot !== undefined && !victim) ||
     ((slot === null || slot === undefined) && fieldChars("player").length >= 3)){
    clearSelection();
    hint("Não deu para usar a <b>Ressurreição</b> agora. A carta não foi gasta.");
    render(); return;
  }
  if(defOf(handCard).cost > G.player.fe){
    clearSelection();
    hint("Fé insuficiente para <b>Ressurreição</b>. A carta não foi gasta.");
    render(); return;
  }
  var pickedName = esc(defOf(picked).name);
  var victimName = victim ? esc(defOf(victim).name) : null;
  clearSelection();
  consumeHandCard("player", pend.handIdx);
  if(reviveFromSubmundo("player", "player", picked, victim ? slot : undefined)){
    logMsg(victim
      ? "Você usou <b>Ressurreição</b>: <b>" + pickedName + "</b> voltou do seu Submundo por cima de <b>" +
        victimName + "</b>, que foi para o seu Submundo no lugar — só os 5 de Fé da Ressurreição!"
      : "Você usou <b>Ressurreição</b>: <b>" + pickedName +
        "</b> voltou do seu Submundo direto ao campo, com a vida cheia!", "good");
  }
  hint(defaultHint());
  render();
}
function doSacrificeConfirm(){
  if(!G.pending || G.pending.type !== "sacrifice") return;
  var pend = G.pending;
  clearSelection();
  if(sacrificeSummon("player", pend.handIdx, pend.slot)){
    hint(defaultHint());
  } else {
    hint("Não deu para sacrificar e invocar agora — a carta nova exige a Fé suficiente dela.");
  }
  render();
}
/* Sacrifício grátis sem substituir: o botão mora na carta aberta
   (toque numa carta sua em campo com nada escolhido) e só ARMA a
   confirmação na barra sob o campo — nada sai de campo sem confirmar,
   e cancelar não gasta nada. */
function doSacrificeFreeStart(slot, uid){
  if(!G || G.busy || G.over || G.turn !== "player" || flockInProgress()) return;
  var victim = G.player.field[slot];
  if(!victim || victim.uid !== uid) return;
  /* armar o sacrifício cancela qualquer seleção/ação armada anterior,
     sem gastar carta nem Fé */
  clearSelection();
  $("#overlay-card").classList.remove("open");
  $("#overlay-submundo").classList.remove("open");
  G.pending = {type: "sacrifice-free", slot: slot, uid: uid};
  hint("Sacrificar <b>" + esc(defOf(victim).name) + "</b> de graça para o seu Submundo? " +
    "Confirme na barra abaixo do campo ou cancele — cancelar não gasta nada.");
  render();
  scrollToRessBar();
}
function doSacrificeFreeConfirm(){
  if(!G || !G.pending || G.pending.type !== "sacrifice-free" ||
     G.busy || G.over || G.turn !== "player") return;
  var pend = G.pending;
  var victim = G.player.field[pend.slot];
  clearSelection();
  if(!victim || victim.uid !== pend.uid){
    hint("Não deu para sacrificar agora. Tente de novo.");
    render();
    return;
  }
  sacrificeToSubmundo("player", pend.slot);
  if(checkEnd()){ render(); return; }
  hint(defaultHint());
  render();
}
function doSwapCard(){
  var idx = G.selectedHand;
  if(idx === null || G.swapped) return;
  var inst = G.player.hand.splice(idx, 1)[0];
  G.player.discard.push(inst);
  G.swapped = true;
  clearSelection();
  drawCards("player", 1);
  logMsg("Você trocou <b>" + esc(defOf(inst).name) + "</b> por outra carta do baralho.");
  hint(defaultHint());
  render();
}

/* Fé do começo do turno: enche até o máximo (mais bônus roubado
   guardado) e, se o Prometeu marcou este lado, metade da Fé que
   ganharia (arredondando para baixo) vai para o outro lado como
   bônus do próximo turno dele, podendo passar do limite. */
function refillFe(side){
  var p = G[side], gain = p.maxFe;
  if(p.feStealNext){
    var stolen = Math.floor(gain / 2) * p.feStealNext;
    stolen = Math.min(stolen, gain);
    p.feStealNext = 0;
    var stealTo = (p.feStealTo && isAliveSide(p.feStealTo)) ? p.feStealTo : other(side);
    p.feStealTo = null;
    G[stealTo].feBonusNext = (G[stealTo].feBonusNext || 0) + stolen;
    gain -= stolen;
    logMsg("O <b>Fogo Roubado</b> de Prometeu desviou " + stolen + " de Fé desta rodada para o outro lado!");
  }
  p.fe = gain + (p.feBonusNext || 0);
  p.feBonusNext = 0;
}

/* ================= TURNOS ================= */
function startPlayerTurn(first){
  G.turn = "player";
  G.swapped = false;
  clearSelection();
  if(!first){
    G.round++;
    G.player.maxFe = Math.min(10, G.player.maxFe + 1);
    drawCards("player", 2);
  }
  refillFe("player");
  fieldChars("player").forEach(function(c){ c.abilityUsed = false; });
  hint(defaultHint());
  render();
}
function endPlayerTurn(){
  if(!G || G.busy || G.over || G.turn !== "player") return;
  if(flockInProgress()){ hint(flockHint(G.pending)); render(); return; }
  clearSelection();
  continuousTicks("player");
  if(checkEnd()){ render(); return; }
  fieldChars("player").forEach(function(c){ if(c.stunned > 0) c.stunned--; });
  G.turn = "enemy";
  G.busy = true;
  hint(G.mode === "campaign" ? "Os monstros estão agindo…" : "O oponente está pensando…");
  render();
  if(G.mode === "campaign") monsterTurn();
  else aiTurn();
}
function startEnemyTurn(){
  /* Quem joga em segundo (o oponente) não sobe a Fé máxima nem compra
     as 2 cartas no primeiro turno dele: os dois começam com a mesma Fé
     e a mesma mão, sem o +1 de Fé permanente que ele tinha antes.
     Da segunda rodada em diante, sobe e compra igual ao jogador. */
  if(G.enemyFirstTurn){
    G.enemyFirstTurn = false;
  } else {
    G.enemy.maxFe = Math.min(10, G.enemy.maxFe + 1);
    drawCards("enemy", 2);
  }
  refillFe("enemy");
  fieldChars("enemy").forEach(function(c){ c.abilityUsed = false; });
}
function endEnemyTurn(){
  continuousTicks("enemy");
  fieldChars("enemy").forEach(function(c){ if(c.stunned > 0) c.stunned--; });
  G.busy = false;
  if(checkEnd()){ render(); return; }
  startPlayerTurn(false);
}

/* ================= IA DO DUELO ================= */
function aiHandIdx(fn){
  return G.enemy.hand.findIndex(function(c){ return fn(defOf(c), c); });
}
/* Sacrifício grátis da máquina, só quando abre espaço para uma
   habilidade que precisa de vaga e vale bem a pena: Hades trazendo uma
   carta bem mais forte de um Submundo, ou Afrodite encantando um
   personagem bem mais forte do jogador, sacrificando o aliado mais
   fraco (nunca o próprio conjurador). Fora isso ela não sacrifica à
   toa. */
function aiFreeSacrificeForAbility(){
  if(fieldChars("enemy").length < 3) return false;
  var abIdx = aiHandIdx(function(d){ return d.kind === "ability" && d.cost <= G.enemy.fe; });
  if(abIdx < 0) return false;
  var caster = fieldChars("enemy").filter(function(c){
    var kind = defOf(c).ability.kind;
    return !c.abilityUsed && c.stunned === 0 &&
      (kind === "reviveSubmundo" || kind === "stealChar");
  }).sort(function(a,b){ return defOf(b).cost - defOf(a).cost; })[0];
  if(!caster) return false;
  var kind = defOf(caster).ability.kind;
  var pool = kind === "reviveSubmundo"
    ? (G.enemy.submundo || []).concat(G.player.submundo || [])
        .filter(function(c){ return defOf(c).type === "personagem"; })
    : fieldChars("player");
  var target = pool.slice().sort(function(a,b){ return defOf(b).cost - defOf(a).cost; })[0];
  if(!target) return false;
  var weakSlot = -1, weakScore = Infinity;
  G.enemy.field.forEach(function(c, i){
    if(!c || c === caster) return;
    var score = defOf(c).cost * 10 + c.hp +
      ((c.auraOn || c.tickOn) ? 20 : 0) + (c.thorns > 0 ? 5 : 0);
    if(score < weakScore){ weakScore = score; weakSlot = i; }
  });
  var weak = weakSlot >= 0 ? G.enemy.field[weakSlot] : null;
  if(!weak) return false;
  if(!(defOf(target).cost >= defOf(weak).cost + 3 ||
       (defOf(target).cost >= defOf(weak).cost + 2 && weak.hp * 3 <= effMaxHp(weak))))
    return false;
  sacrificeToSubmundo("enemy", weakSlot);
  consumeHandCard("enemy", abIdx);
  resolveAbility(caster, target);
  render();
  return true;
}
async function aiTurn(){
  var myG = G;
  await wait(750);
  if(G !== myG || G.over) return;
  startEnemyTurn();
  render();
  await wait(550);
  if(G !== myG || G.over) return;

  /* 1) cenário: joga se bufa o lado dela ou tira o buff do jogador */
  var scenIdx = aiHandIdx(function(d){ return d.type === "cenario" && d.cost <= G.enemy.fe; });
  if(scenIdx >= 0){
    var sd = defOf(G.enemy.hand[scenIdx]);
    var mine = fieldChars("enemy").filter(function(c){ return defOf(c).aff === sd.aff; }).length;
    var inHand = G.enemy.hand.some(function(c){ var d = defOf(c); return d.type === "personagem" && d.aff === sd.aff && d.cost <= G.enemy.fe - sd.cost; });
    var playerBuffed = fieldChars("player").filter(isBuffed).length;
    var enemyBuffed = fieldChars("enemy").filter(isBuffed).length;
    var theirs = fieldChars("player").filter(function(c){ return defOf(c).aff === sd.aff; }).length;
    if(((mine > 0 || inHand) && scenarioAff() !== sd.aff && theirs <= mine + 1) ||
       (playerBuffed > enemyBuffed && theirs === 0 && Math.random() < 0.75)){
      var inst = G.enemy.hand.splice(scenIdx, 1)[0];
      G.enemy.fe -= sd.cost;
      if(G.scenario) G.enemy.discard.push(G.scenario);
      applyScenario(inst, "enemy");
      await wait(800);
      if(G !== myG || checkEnd()) return;
    }
  }

  /* 2) invoca o personagem mais caro que couber, repetindo enquanto der */
  var summoned = true;
  while(summoned && fieldChars("enemy").length < 3){
    summoned = false;
    var best = -1, bestCost = -1;
    G.enemy.hand.forEach(function(c, i){
      var d = defOf(c);
      if(d.type === "personagem" && d.cost <= G.enemy.fe && d.cost > bestCost){ best = i; bestCost = d.cost; }
    });
    if(best >= 0){
      summon("enemy", best);
      summoned = true;
      await wait(750);
      if(G !== myG || G.over) return;
    }
  }

  /* 2b) campo cheio e personagem bem mais forte na mão: sacrifica o
     mais fraco para colocar o forte no lugar (grátis, paga só o novo) */
  if(fieldChars("enemy").length >= 3){
    var strongIdx = -1, strongCost = -1;
    G.enemy.hand.forEach(function(c, i){
      var d = defOf(c);
      if(d.type === "personagem" && d.cost <= G.enemy.fe && d.cost > strongCost){
        strongIdx = i; strongCost = d.cost;
      }
    });
    if(strongIdx >= 0){
      var weakestSlot = -1, weakestScore = Infinity;
      G.enemy.field.forEach(function(c, i){
        if(!c) return;
        var score = defOf(c).cost * 10 + c.hp;
        if(score < weakestScore){ weakestScore = score; weakestSlot = i; }
      });
      if(weakestSlot >= 0 && strongCost >= defOf(G.enemy.field[weakestSlot]).cost + 3){
        sacrificeSummon("enemy", strongIdx, weakestSlot);
        await wait(750);
        if(G !== myG || G.over) return;
      }
    }
  }

  /* 2c) campo cheio e habilidade que precisa de vaga (Hades/Afrodite)
     valendo bem a pena: sacrifica o mais fraco de graça e usa ela */
  if(aiFreeSacrificeForAbility()){
    await wait(800);
    if(G !== myG || checkEnd()) return;
  }

  /* 3) comandos: habilidade, ataques e apoio */
  var guard = 0;
  while(guard++ < 12){
    if(G !== myG || checkEnd()) return;
    var acted = await aiUseOneCommand();
    if(G !== myG || G.over) return;
    if(!acted) break;
    await wait(800);
  }
  if(G !== myG) return;
  endEnemyTurn();
}
function aiAbilityWorth(caster){
  var kind = defOf(caster).ability.kind;
  if(kind === "wipeAll"){
    var mine = fieldChars("enemy").reduce(function(a,c){ return a + defOf(c).cost; }, 0);
    var theirs = fieldChars("player").reduce(function(a,c){ return a + defOf(c).cost; }, 0);
    return theirs > mine + 3 || (fieldChars("enemy").length === 1 && fieldChars("player").length >= 2);
  }
  if(kind === "mutualAttack"){
    var myAtk = fieldChars("enemy").reduce(function(a,c){ return a + effAtk(c); }, 0);
    var theirAtk = fieldChars("player").reduce(function(a,c){ return a + effAtk(c); }, 0);
    return myAtk >= theirAtk - 2;
  }
  if(kind === "stealFe") return true; /* rouba metade da Fé da próxima rodada do jogador */
  if(kind === "destroyOne") return fieldChars("player").length > 0;
  if(kind === "mountAlly"){
    /* Montaria Alada custa o próprio Pégaso: só vale para fechar o jogo,
       levar um aliado de ATQ alto por cima dos defensores, ou aproveitar
       um Pégaso já quase caindo. Sem defensores, ataque normal resolve. */
    var riders = fieldChars("enemy").filter(function(c){
      return c !== caster && c.stunned === 0;
    });
    if(!riders.length) return false;
    var bestAtk = riders.reduce(function(a,c){ return Math.max(a, effAtk(c)); }, 0);
    if(bestAtk >= G.player.gloria) return true;
    if(!fieldChars("player").length) return false;
    return bestAtk >= 8 || (bestAtk >= 6 && caster.hp <= 5) ||
      (bestAtk >= 5 && caster.hp <= 3);
  }
  return true;
}
async function aiUseOneCommand(){
  var hand = G.enemy.hand;
  /* Proteção do Olimpo: arma se o jogador tem voador em campo ou o
     campo da máquina está vazio (dano direto à vista) */
  var protIdx = aiHandIdx(function(d){ return d.kind === "gloriaShield" && d.cost <= G.enemy.fe; });
  if(protIdx >= 0 && !G.enemy.gloriaShield &&
     (fieldChars("player").some(function(c){ return defOf(c).fly; }) ||
      !fieldChars("enemy").length)){
    playProtecao("enemy", protIdx);
    render();
    return true;
  }
  /* Bênção do Olimpo: escolhe 2 ações do deck de ação inteiro,
     conforme a necessidade (sem ataque na mão, pega ataque; com
     personagem caído e campo livre, Ressurreição entra na escolha) */
  var benIdx = aiHandIdx(function(d){ return d.kind === "recoverActions" && d.cost <= G.enemy.fe; });
  if(benIdx >= 0){
    var myCmds = G.enemy.hand.filter(function(c){ return defOf(c).type === "comando"; }).length;
    if(myCmds <= 2){
      var hasAtk = G.enemy.hand.some(function(c){ return defOf(c).kind === "attack"; });
      var picks = [];
      if(ownSubmundoChars("enemy").length && fieldChars("enemy").length < 3)
        picks.push("ressurreicao");
      if(!hasAtk) picks.push("ataque-poderoso");
      if(fieldChars("enemy").length) picks.push("furia");
      if(picks.length < 2) picks.push("habilidade");
      if(picks.length < 2) picks.push("ataque");
      if(playBencao("enemy", benIdx, picks.slice(0, 2))){ render(); return true; }
    }
  }
  /* Dissipar o Campo: se o cenário buffa mais o jogador que a máquina,
     ela retira o cenário (1 Fé) antes de qualquer outro comando */
  var dissIdx = aiHandIdx(function(d){ return d.kind === "clearScenario" && d.cost <= G.enemy.fe; });
  if(dissIdx >= 0 && G.scenario){
    var aff = defOf(G.scenario).aff;
    var mineBuff = fieldChars("enemy").filter(function(c){ return defOf(c).aff === aff; }).length;
    var theirBuff = fieldChars("player").filter(function(c){ return defOf(c).aff === aff; }).length;
    if(theirBuff > mineBuff){
      consumeHandCard("enemy", dissIdx);
      clearScenario("enemy");
      render();
      return true;
    }
  }
  /* Ressurreição: traz a carta mais cara do próprio Submundo (só paga os 5 dela).
     Com o campo cheio, troca a carta mais fraca em campo pela forte do
     Submundo quando vale a pena: bem mais cara, ou um pouco mais cara
     por uma carta já quase caindo. Aura/habilidade ativa em campo
     pesa no valor, para a máquina não trocar fora quem está segurando o lado. */
  var ressIdx = aiHandIdx(function(d){ return d.kind === "reviveMonster" && d.cost <= G.enemy.fe; });
  if(ressIdx >= 0 && ownSubmundoChars("enemy").length){
    var monster = ownSubmundoChars("enemy").slice()
      .sort(function(a,b){ return defOf(b).cost - defOf(a).cost; })[0];
    if(fieldChars("enemy").length < 3){
      consumeHandCard("enemy", ressIdx);
      if(reviveFromSubmundo("enemy", "enemy", monster))
        logMsg("O oponente usou <b>Ressurreição</b>: <b>" + esc(defOf(monster).name) +
          "</b> voltou do Submundo dele direto ao campo, com a vida cheia!");
      render();
      return true;
    }
    var weakSlot = -1, weakScore = Infinity;
    G.enemy.field.forEach(function(c, i){
      if(!c) return;
      var score = defOf(c).cost * 10 + c.hp +
        ((c.auraOn || c.tickOn) ? 20 : 0) + (c.thorns > 0 ? 5 : 0);
      if(score < weakScore){ weakScore = score; weakSlot = i; }
    });
    var weak = weakSlot >= 0 ? G.enemy.field[weakSlot] : null;
    if(weak && (defOf(monster).cost >= defOf(weak).cost + 3 ||
        (defOf(monster).cost >= defOf(weak).cost + 2 && weak.hp * 3 <= effMaxHp(weak)))){
      var weakName = esc(defOf(weak).name);
      consumeHandCard("enemy", ressIdx);
      if(reviveFromSubmundo("enemy", "enemy", monster, weakSlot))
        logMsg("O oponente usou <b>Ressurreição</b>: <b>" + esc(defOf(monster).name) +
          "</b> voltou do Submundo dele por cima de <b>" + weakName +
          "</b>, que foi para o Submundo dele no lugar!");
      render();
      return true;
    }
  }
  var myChars = fieldChars("enemy").filter(function(c){ return c.stunned === 0; });
  if(!myChars.length) return false;

  /* habilidade valiosa */
  var abIdx = aiHandIdx(function(d){ return d.kind === "ability" && d.cost <= G.enemy.fe; });
  if(abIdx >= 0){
    var caster = myChars.filter(function(c){
        return !c.abilityUsed && abilityUsable(c) && aiAbilityWorth(c);
      })
      .sort(function(a,b){ return defOf(b).cost - defOf(a).cost; })[0];
    if(caster){
      consumeHandCard("enemy", abIdx);
      var target = null;
      var kind = defOf(caster).ability.kind;
      var foes = fieldChars("player");
      if(kind === "mountAlly"){
        /* leva o aliado de maior ATQ (nunca o próprio Pégaso) */
        target = fieldChars("enemy").filter(function(c){
            return c !== caster && c.stunned === 0;
          }).sort(function(a,b){ return effAtk(b) - effAtk(a); })[0] || null;
      } else if(kind === "reviveSubmundo"){
        /* Hades da máquina também traz de qualquer Submundo */
        target = (G.enemy.submundo || []).concat(G.player.submundo || []).slice()
          .sort(function(a,b){ return defOf(b).cost - defOf(a).cost; })[0] || null;
      } else if(ABILITY_TARGET[kind] && foes.length){
        if(kind === "buffOneAtk"){
          target = fieldChars("enemy").slice().sort(function(a,b){ return effAtk(b) - effAtk(a); })[0];
        } else if(kind === "destroyOne" || kind === "stealChar"){
          target = foes.slice().sort(function(a,b){ return defOf(b).cost - defOf(a).cost; })[0];
        } else if(kind === "tripleAttack"){
          target = foes.slice().sort(function(a,b){ return a.hp - b.hp; })[0];
        } else if(kind === "petrify"){
          var weak = foes.filter(function(t){ return t.hp <= 5 && !t.dodgeReady && !t.reflectReady; });
          target = weak.length ? weak[0]
            : foes.slice().sort(function(a,b){ return effAtk(b) - effAtk(a); })[0];
        } else if(kind === "stunOne"){
          target = foes.slice().sort(function(a,b){ return effAtk(b) - effAtk(a); })[0];
        } else if(kind === "damageOne"){
          var amount = defOf(caster).ability.amount;
          var killableAb = foes.filter(function(t){
            return t.hp <= amount && !t.dodgeReady && !t.reflectReady;
          });
          target = killableAb.length
            ? killableAb.sort(function(a,b){ return defOf(b).cost - defOf(a).cost; })[0]
            : foes.slice().sort(function(a,b){ return b.hp - a.hp; })[0];
        }
      }
      resolveAbility(caster, target);
      render();
      return true;
    }
  }

  /* ataque: escolhe o melhor atacante e alvo */
  var atkIdx = -1, atkCmd = null;
  hand.forEach(function(c, i){
    var d = defOf(c);
    if(d.kind === "attack" && d.cost <= G.enemy.fe && (!atkCmd || (d.bonus||0) + (d.hits||1) > (atkCmd.bonus||0) + (atkCmd.hits||1))){
      atkIdx = i; atkCmd = d;
    }
  });
  if(atkIdx >= 0){
    var attacker = myChars.slice().sort(function(a,b){ return effAtk(b) - effAtk(a); })[0];
    var foes2 = fieldChars("player");
    var canDirect = foes2.length === 0 || defOf(attacker).fly;
    if(canDirect && (foes2.length === 0 || G.player.gloria <= effAtk(attacker) + (atkCmd.bonus||0))){
      consumeHandCard("enemy", atkIdx);
      var hits = atkCmd.hits || 1;
      for(var h = 0; h < hits; h++){
        resolveAttack(attacker, "gloria", atkCmd.bonus || 0);
        if(checkEnd()) return true;
        if(h < hits - 1) await wait(650);
      }
      render();
      return true;
    }
    if(foes2.length){
      var bonus = atkCmd.bonus || 0;
      var killable = foes2.filter(function(t){
        return !t.dodgeReady && !t.reflectReady &&
          Math.max(1, effAtk(attacker) + bonus - effDef(t)) >= t.hp;
      });
      var target2 = killable.length
        ? killable.sort(function(a,b){ return effAtk(b) - effAtk(a); })[0]
        : foes2.slice().sort(function(a,b){
            var pa = (a.dodgeReady || a.reflectReady) ? -100 : 0;
            var pb = (b.dodgeReady || b.reflectReady) ? -100 : 0;
            return (pb + effAtk(b)) - (pa + effAtk(a));
          })[0];
      var retal = target2.thorns || 0; /* sem revide automático: só a guarda revida */
      var wouldDie = retal >= attacker.hp;
      var kills = Math.max(1, effAtk(attacker) + bonus - effDef(target2)) >= target2.hp;
      if(!(wouldDie && !kills && defOf(attacker).cost >= 6)){
        consumeHandCard("enemy", atkIdx);
        var hits2 = atkCmd.hits || 1;
        for(var h2 = 0; h2 < hits2; h2++){
          if(attacker.hp <= 0 || sideOf(attacker) !== "enemy") break;
          var cur = fieldChars("player");
          if(!cur.length){ resolveAttack(attacker, "gloria", bonus); }
          else {
            var t = cur.indexOf(target2) >= 0 && target2.hp > 0 ? target2
              : cur.slice().sort(function(a,b){ return a.hp - b.hp; })[0];
            resolveAttack(attacker, t, bonus);
          }
          if(checkEnd()) return true;
          if(h2 < hits2 - 1) await wait(650);
        }
        render();
        return true;
      }
    }
  }

  /* apoio: cura quem está mal, escudo/contra/inspirar se sobrar fé */
  var healIdx = aiHandIdx(function(d){ return d.kind === "heal" && d.cost <= G.enemy.fe; });
  if(healIdx >= 0){
    var hurt = fieldChars("enemy").filter(function(c){ return c.hp <= effMaxHp(c) - 5; })
      .sort(function(a,b){ return a.hp - b.hp; })[0];
    if(hurt){
      consumeHandCard("enemy", healIdx);
      logMsg("O oponente comandou <b>Cura dos Deuses</b> em " + esc(defOf(hurt).name) + ".");
      healChar(hurt, 6);
      render();
      return true;
    }
  }
  var supIdx = aiHandIdx(function(d){
    return (d.kind === "inspire" || d.kind === "defense" || d.kind === "counter") && d.cost <= G.enemy.fe;
  });
  if(supIdx >= 0 && Math.random() < 0.8){
    var sup = defOf(hand[supIdx]);
    consumeHandCard("enemy", supIdx);
    if(sup.kind === "inspire"){
      fieldChars("enemy").forEach(function(t){
        t.atkBonus += 1;
        t.cmdMarks.inspirar = (t.cmdMarks.inspirar || 0) + 1;
      });
      drawCards("enemy", 1);
      logMsg("O oponente <b>inspirou as tropas</b>: +1 de ATQ para todos.");
    } else {
      var who = fieldChars("enemy")
        .filter(function(c){ return sup.kind !== "counter" || c.thorns === 0; })
        .sort(function(a,b){ return defOf(b).cost - defOf(a).cost; })[0];
      if(!who) return false;
      if(sup.kind === "defense"){
        who.defBonus += 2;
        who.cmdMarks.escudo = (who.cmdMarks.escudo || 0) + 1;
        logMsg("<b>" + esc(defOf(who).name) + "</b> levantou o escudo: +2 de DEF.");
      }
      else { who.thorns = Math.max(who.thorns, 4); logMsg("<b>" + esc(defOf(who).name) + "</b> está de guarda para contra-atacar."); }
    }
    render();
    return true;
  }
  return false;
}

/* ================= CAMPANHA ================= */
function renderPartyPicker(){
  $("#party-grid").innerHTML = PARTY_CHOICES.map(function(id){
    var inst = makeCard(id);
    return cardHTML(inst, {button:true, action:"pick-party", defId:id,
      selected: partyPicked.indexOf(id) >= 0});
  }).join("");
  document.querySelectorAll("#party-grid .card").forEach(function(el){
    if(partyPicked.indexOf(el.getAttribute("data-def")) >= 0) el.classList.add("picked");
  });
  $("#party-hint").innerHTML = "Grupo escolhido: <b>" + partyPicked.length + " de 3</b>" +
    (partyPicked.length === 3 ? " — " + partyPicked.map(function(id){ return ALL_DEFS[id].name; }).join(", ") + "." : ". Toque nos personagens para montar o grupo.");
  $("#btn-start-campaign").disabled = partyPicked.length !== 3;
}
function startCampaign(){
  campaign = {
    party: partyPicked.map(function(id){ var c = makeCard(id); c.hp = c.hp; return c; }),
    layer: 1, visited: ["entrada"], battlesWon: 0, bonusFe: 0, currentNode: null
  };
  $("#campaign-setup").hidden = true;
  $("#campaign-map").hidden = false;
  renderMap();
  showScreen("screen-campaign");
}
function partyStatusHTML(){
  return campaign.party.map(function(c){
    var d = defOf(c);
    return '<span class="party-chip' + (c.fallen ? " fallen" : "") + '">' + esc(d.name) +
      ' · <span class="hp">' + Math.max(0, c.hp) + "/" + (d.hp + c.hpBonus) + ' vida</span>' +
      (c.atkBonus ? " · +" + c.atkBonus + " ATQ" : "") +
      (c.defBonus ? " · +" + c.defBonus + " DEF" : "") +
      (c.fallen ? " · caído" : "") + '</span>';
  }).join("");
}
function renderMap(){
  $("#party-status").innerHTML = partyStatusHTML();
  $("#map-wrap").innerHTML = NODES.map(function(layer, li){
    return '<div class="map-layer">' + layer.map(function(node){
      var done = campaign.visited.indexOf(node.id) >= 0;
      var available = li === campaign.layer && !done;
      var cls = "node" + (node.kind === "boss" ? " boss" : "") +
        (done ? " done" : available ? " available" : " locked");
      return '<button type="button" class="' + cls + '"' +
        (available ? ' data-action="enter-node" data-node="' + node.id + '"' : " disabled") + '>' +
        '<span class="node-tag">' + esc(node.tag) + (done ? " · vencida" : "") + '</span>' +
        '<b>' + esc(node.name) + '</b><span>' + esc(node.desc) + '</span></button>';
    }).join("") + '</div>';
  }).join("");
}
function findNode(id){
  for(var li = 0; li < NODES.length; li++)
    for(var i = 0; i < NODES[li].length; i++)
      if(NODES[li][i].id === id) return {node: NODES[li][i], layer: li};
  return null;
}
function enterNode(id){
  var found = findNode(id);
  if(!found) return;
  var node = found.node;
  campaign.currentNode = node;
  if(node.kind === "rest"){
    campaign.party.forEach(function(c){
      if(c.fallen){ c.fallen = false; c.hp = Math.ceil((defOf(c).hp + c.hpBonus) / 2); }
      else c.hp = Math.min(defOf(c).hp + c.hpBonus, c.hp + 8);
    });
    campaign.visited.push(node.id);
    campaign.layer = found.layer + 1;
    $("#map-hint").innerHTML = "O grupo descansou no <b>Santuário de Apolo</b>: todos curaram 8 de vida e quem estava caído se levantou. Escolha a próxima sala.";
    renderMap();
    return;
  }
  startCampaignBattle(node);
}
function startCampaignBattle(node){
  var deck = shuffle(commandDeckCards(true).concat(scenarioCards(3, 2)));
  var partyField = [null, null, null];
  campaign.party.forEach(function(c, i){
    c.stunned = 0; c.thorns = 0; c.abilityUsed = false;
    c.dodgeReady = false; c.reflectReady = false; c.sacrificeReady = false;
    c.reviveReady = false; c.deathDefReady = false; c.deathDragReady = false;
    c.scalingReady = false; c.scalingCount = 0; c.auraOn = false; c.tickOn = false;
    c.destroyed = false; c.abilityUsedBattle = false; c.monsterTurns = 0;
    if(!c.fallen && c.hp > 0) partyField[i] = c;
  });
  var enemyField = [null, null, null];
  node.enemies.forEach(function(id, i){ enemyField[i] = makeCard(id); });
  G = {
    mode:"campaign", turn:"player", round:1, busy:false, over:false, swapped:false,
    player:{gloria:0, maxGloria:0, fe:5 + campaign.bonusFe, maxFe:5 + campaign.bonusFe,
      deck:deck, hand:[], field:partyField, discard:[], submundo:[]},
    enemy:{gloria:0, maxGloria:0, fe:0, maxFe:0, deck:[], hand:[], field:enemyField, discard:[], submundo:[]},
    enemyName: node.name, enemySub: node.kind === "boss" ? "Chefão final" : "Monstros da sala",
    scenario:null, selectedHand:null, pending:null, log:[], bossTurns:0, submundoPoints:0,
    hint:""
  };
  chronicleSeen = 0;
  drawCards("player", 5);
  ensurePlayableHand("player");
  /* cenário da sala já entra ativo */
  if(node.scenario){
    var scen = makeCard(node.scenario);
    G.scenario = scen;
    ["player","enemy"].forEach(function(s){
      fieldChars(s).forEach(function(inst){
        if(defOf(inst).aff === defOf(scen).aff) inst.hp = Math.min(effMaxHp(inst), inst.hp + 3);
      });
    });
  }
  logMsg("O grupo entrou em <b>" + esc(node.name) + "</b>. " + esc(node.desc));
  if(G.scenario) logMsg("Cenário da sala: <b>" + esc(defOf(G.scenario).name) + "</b> — " + esc(defOf(G.scenario).desc));
  hint("Seu turno! Comande o grupo com as cartas de <b>Comando</b>. Os monstros mostram quem pretendem atacar.");
  $("#board-title").textContent = "Campanha — " + node.name;
  audioStartGame(node.scenario || null);
  showScreen("screen-board");
  render();
}
async function monsterTurn(){
  var myG = G;
  await wait(800);
  if(G !== myG || G.over) return;
  var monsters = fieldChars("enemy").slice();
  for(var i = 0; i < monsters.length; i++){
    var m = monsters[i];
    if(m.hp <= 0 || m.destroyed || sideOf(m) !== "enemy") continue;
    if(m.stunned > 0){
      logMsg("<b>" + esc(defOf(m).name) + "</b> está atordoado e não age.");
      render();
      await wait(650);
      if(G !== myG || G.over) return;
      m.monsterTurns++;
      continue;
    }
    var alive = fieldChars("player");
    if(!alive.length) break;
    if(monsterWillUseAbility(m)){
      var kind = defOf(m).ability.kind;
      var target = null;
      if(ABILITY_TARGET[kind]){
        if(kind === "buffOneAtk")
          target = fieldChars("enemy").slice().sort(function(a,b){ return effAtk(b) - effAtk(a); })[0];
        else if(kind === "destroyOne" || kind === "stealChar")
          target = alive.slice().sort(function(a,b){ return defOf(b).cost - defOf(a).cost; })[0];
        else if(kind === "petrify"){
          var weak = alive.filter(function(t){ return t.hp <= 5 && !t.dodgeReady && !t.reflectReady; });
          target = weak.length ? weak[0]
            : alive.slice().sort(function(a,b){ return effAtk(b) - effAtk(a); })[0];
        } else if(kind === "stunOne")
          target = alive.slice().sort(function(a,b){ return effAtk(b) - effAtk(a); })[0];
        else
          target = alive.slice().sort(function(a,b){ return a.hp - b.hp; })[0];
      }
      resolveAbility(m, target);
    } else {
      var prey = alive.slice().sort(function(a,b){ return a.hp - b.hp; })[0];
      resolveAttack(m, prey, 0);
    }
    m.monsterTurns++;
    render();
    if(checkEnd()) return;
    await wait(850);
    if(G !== myG || G.over) return;
  }
  endEnemyTurn();
}
function campaignBattleWon(){
  G.over = true;
  sfxVictory();
  campaign.battlesWon++;
  var node = campaign.currentNode;
  campaign.visited.push(node.id);
  /* tira o buff de cenário da vida persistente do grupo */
  campaign.party.forEach(function(c){
    if(!c.fallen) c.hp = Math.min(defOf(c).hp + c.hpBonus, Math.max(1, c.hp - (isBuffed(c) ? 3 : 0)));
    c.stunned = 0; c.thorns = 0;
    c.dodgeReady = false; c.reflectReady = false; c.sacrificeReady = false;
    c.reviveReady = false; c.scalingReady = false; c.auraOn = false; c.tickOn = false;
    c.destroyed = false;
  });
  render();
  if(node.kind === "boss"){
    var alive = campaign.party.filter(function(c){ return !c.fallen; }).length;
    $("#end-title").textContent = "Cronos caiu!";
    $("#end-text").textContent = "O grupo atravessou o labirinto, venceu " + campaign.battlesWon +
      " batalhas e derrotou o Titã do Tempo com " + alive + " de 3 heróis de pé. A saída se abre e o sol de Apolo recebe vocês.";
    $("#end-actions").innerHTML =
      '<button class="btn" data-action="open-campaign">Nova campanha</button>' +
      '<button class="btn secondary" data-action="back-menu">Voltar ao menu</button>';
    $("#overlay-end").classList.add("open");
    return;
  }
  showRewards(node);
}
function campaignBattleLost(){
  G.over = true;
  sfxDefeat();
  render();
  $("#end-title").textContent = "O grupo caiu no labirinto…";
  $("#end-text").textContent = "Os monstros de " + campaign.currentNode.name +
    " venceram desta vez. Na próxima descida, guardem comandos de cura e escolham salas cujo cenário bufa o grupo de vocês.";
  $("#end-actions").innerHTML =
    '<button class="btn" data-action="open-campaign">Tentar de novo</button>' +
    '<button class="btn secondary" data-action="back-menu">Voltar ao menu</button>';
  $("#overlay-end").classList.add("open");
}
function showRewards(node){
  var pool = [
    {id:"cura", name:"Fonte da Juventude", desc:"Todos os heróis de pé curam 7 de vida.",
     apply:function(){ campaign.party.forEach(function(c){ if(!c.fallen) c.hp = Math.min(defOf(c).hp + c.hpBonus, c.hp + 7); }); }},
    {id:"ares", name:"Bênção de Ares", desc:"Todos os heróis ganham +1 de ATQ permanente.",
     apply:function(){ campaign.party.forEach(function(c){ c.atkBonus += 1; }); }},
    {id:"atena", name:"Bênção de Atena", desc:"Todos os heróis ganham +1 de DEF permanente.",
     apply:function(){ campaign.party.forEach(function(c){ c.defBonus += 1; }); }},
    {id:"demeter", name:"Bênção de Deméter", desc:"Todos os heróis ganham +4 de vida máxima e curam 10.",
     apply:function(){ campaign.party.forEach(function(c){ c.hpBonus += 4; if(!c.fallen) c.hp = Math.min(defOf(c).hp + c.hpBonus, c.hp + 10); }); }},
    {id:"hermes", name:"Sandálias de Hermes", desc:"O grupo ganha +1 de Fé máxima em todas as próximas batalhas.",
     apply:function(){ campaign.bonusFe += 1; }}
  ];
  if(campaign.party.some(function(c){ return c.fallen; })){
    pool.push({id:"reviver", name:"Favor de Hades", desc:"Um herói caído volta à vida com metade da vida.",
      apply:function(){
        var c = campaign.party.filter(function(x){ return x.fallen; })[0];
        if(c){ c.fallen = false; c.hp = Math.ceil((defOf(c).hp + c.hpBonus) / 2); }
      }});
  }
  var choices = shuffle(pool.slice()).slice(0, 3);
  $("#reward-text").innerHTML = "Vocês venceram em <b>" + esc(node.name) + "</b>. Escolham uma recompensa para o grupo:";
  $("#reward-grid").innerHTML = choices.map(function(r, i){
    return '<button type="button" class="reward" data-action="pick-reward" data-reward="' + i + '"><b>' +
      esc(r.name) + '</b><span>' + esc(r.desc) + '</span></button>';
  }).join("");
  G.pendingRewards = choices;
  $("#overlay-reward").classList.add("open");
}
function pickReward(i){
  var r = G.pendingRewards[i];
  if(r) r.apply();
  $("#overlay-reward").classList.remove("open");
  var found = findNode(campaign.currentNode.id);
  campaign.layer = found.layer + 1;
  $("#map-hint").innerHTML = "Recompensa escolhida: <b>" + esc(r.name) + "</b>. Escolha a próxima sala do labirinto.";
  $("#campaign-setup").hidden = true;
  $("#campaign-map").hidden = false;
  G = null;
  audioSetScenario(null);
  renderMap();
  showScreen("screen-campaign");
}

/* ================= COLEÇÃO E MENU ================= */
function galleryDefs(){
  return CHARACTERS.concat(CAMPAIGN_CHARS, COMMANDS, SCENARIOS);
}
function galleryTag(d){
  var role = d.role ? (d.role === "tanque" ? "Tanque" : d.role === "atacante" ? "Atacante" : "Equilibrado") : "";
  if(d.type === "comando") return d.count + (d.count === 1 ? " cópia" : " cópias") + " no baralho";
  if(d.type === "cenario") return "Muda o campo · 1 cópia no duelo";
  return role + " · " + AFF[d.aff].label;
}
function renderCollection(){
  var filters = [
    ["todos","Todas"], ["personagem","Personagens"], ["comando","Comandos"], ["cenario","Cenários"],
    ["Titã","Titãs"], ["Deus","Deuses"], ["Semideus","Semideuses"], ["Herói","Heróis"], ["Monstro","Monstros"]
  ];
  $("#collection-filters").innerHTML = filters.map(function(f){
    return '<button type="button" class="filter-btn' + (collectionFilter === f[0] ? " on" : "") +
      '" data-action="filter" data-filter="' + f[0] + '">' + f[1] + '</button>';
  }).join("");
  var q = collectionSearch.trim().toLowerCase();
  var defs = galleryDefs();
  var shown = defs.filter(function(d){
    if(collectionFilter !== "todos"){
      if(["personagem","comando","cenario"].indexOf(collectionFilter) >= 0){
        if(d.type !== collectionFilter) return false;
      } else if(d.tier !== collectionFilter) return false;
    }
    if(!q) return true;
    var hay = [d.name, d.tier || "", d.type, d.role || "",
      d.gender === "f" ? "fêmea femea" : d.gender === "m" ? "macho" : "",
      d.aff ? AFF[d.aff].label : "",
      d.ability ? d.ability.name + " " + d.ability.desc : "",
      d.passive ? d.passive.name + " passiva " + d.passive.desc : "",
      d.desc || "", d.flavor || ""].join(" ").toLowerCase();
    return hay.indexOf(q) >= 0;
  });
  $("#gallery-count").textContent = "Mostrando " + shown.length + " de " + defs.length + " cartas — " +
    CHARACTERS.length + " personagens (todos entram em toda partida de duelo, divididos 18 para cada lado), " +
    COMMANDS.length + " comandos e " + SCENARIOS.length + " cenários.";
  $("#collection-grid").innerHTML = shown.length ? shown.map(function(d){
    return '<div class="gallery-item">' +
      cardHTML(makeCard(d.id), {button:true, action:"gallery-card", defId:d.id}) +
      '<span class="gallery-tag">' + esc(galleryTag(d)) + '</span></div>';
  }).join("") : '<p class="gallery-empty">Nenhuma carta encontrada com esse filtro ou busca.<br>Tente outro nome, afinidade ou limpe a busca.</p>';
}
function openCardDetail(defId, inst, side){
  var d = ALL_DEFS[defId];
  if(!d) return;
  $("#card-detail-title").textContent = d.name;
  var info = "";
  /* Carta tocada no tabuleiro: mostra primeiro como ela está em campo
     agora (dano, buffs e comandos ativos), depois os dados da galeria. */
  if(inst && d.type === "personagem"){
    var onCard = activeCommands(inst, side);
    info += "<p><b>" + (side === "enemy" ? "Carta do oponente em campo agora" : "Sua carta em campo agora") +
      ":</b> ATQ " + effAtk(inst) + " · DEF " + effDef(inst) +
      " · Vida " + inst.hp + "/" + effMaxHp(inst) +
      (isBuffed(inst) ? " (com o +3/+3 do cenário)" : "") +
      (inst.stunned > 0 ? " · <b>atordoada</b> neste turno" : "") + ".</p>" +
      (onCard.length
        ? "<p>Comando" + (onCard.length > 1 ? "s" : "") + " na carta: " + onCard.map(function(c){
            return "<b>" + esc(ALL_DEFS[c.id].name) + "</b> (" + esc(c.detail) + ")";
          }).join("; ") + ".</p>"
        : "");
  }
  if(d.type === "personagem"){
    var scen = SCENARIOS.filter(function(x){ return x.aff === d.aff; })[0];
    /* Estado da habilidade em campo entra uma vez só, junto do texto
       completo dela — sem parágrafo separado repetindo o nome/efeito
       (era a duplicação vista na Ártemis: "Luz da Lua ativa" + o texto
       inteiro de novo). Vale para toda habilidade contínua/prontidão. */
    var abilityState = "";
    if(inst){
      var armed = armedLabels(inst).filter(function(t){
        return t.indexOf(d.ability.name) !== 0;
      });
      var continuous = ["tickHeal","tickDamageAll","auraSea","auraDef","auraHalve","scalingArm",
        "dodgeArm","reflectArm","reviveArm","sacrificeArm","deathDefArm","deathDragArm"]
        .indexOf(d.ability.kind) >= 0;
      if(inst.auraOn || inst.tickOn) abilityState = " (<b>ativa em campo agora</b>)";
      else if(inst.scalingReady) abilityState = " (<b>ativa em campo agora: +" + inst.scalingCount + " ATQ</b>)";
      else if(armed.length) abilityState = " (<b>em campo agora: " + armed.map(esc).join("; ") + "</b>)";
      else if(continuous) abilityState = " (<b>ainda não ativada em campo</b>)";
    }
    info += "<p><b>" + esc(d.tier) + " " + esc(d.role || "") + " de " + esc(AFF[d.aff].label) + "</b> · " +
      (d.gender === "f" ? "fêmea" : "macho") + " · custa <b>" + d.cost +
      " de Fé</b> para invocar.</p>" +
      "<p><b>ATQ " + d.atk + " · DEF " + d.def + " · Vida " + d.hp + "</b>" +
      (d.fly ? " · <b>Voa</b>" : "") + "</p>" +
      "<p>Habilidade <b>" + esc(d.ability.name) + "</b>" + abilityState + ": " + esc(d.ability.desc) + "</p>" +
      (d.passive ? "<p><b>" + esc(d.passive.name) + " (passiva)</b>: " + esc(d.passive.desc) + "</p>" : "") +
      (scen ? "<p>Cenário <b>" + esc(scen.name) + "</b>: +3 ATQ/+3 Vida.</p>" : "");
  } else if(d.type === "comando"){
    info += "<p><b>Carta de Comando</b> · custa <b>" + d.cost + " de Fé</b>.</p>" +
      "<p>" + esc(d.desc) + "</p>" +
      "<p><b>" + d.count + (d.count === 1 ? " cópia" : " cópias") + "</b> por baralho do duelo.</p>";
  } else {
    var buffed = CHARACTERS.concat(CAMPAIGN_CHARS).filter(function(c){ return c.aff === d.aff; });
    info += "<p><b>Carta de Cenário · " + esc(AFF[d.aff].label) + "</b> · custa <b>" + d.cost + " de Fé</b>.</p>" +
      "<p>" + esc(d.desc) + "</p>" +
      "<p>Quem fica mais forte aqui: <b>" + buffed.map(function(c){ return esc(c.name); }).join(", ") + "</b>.</p>";
  }
  if(d.flavor) info += '<p><i>“' + esc(d.flavor) + '”</i></p>';
  /* Sacrifício grátis: na SUA carta em campo, no seu turno, SEMPRE
     visível na carta aberta — mesmo com carta da mão selecionada ou
     outra ação armada (era assim que a opção "sumia" para o jogador:
     ele abria a carta com algo escolhido e o botão não estava lá).
     Só a Revoada em andamento esconde, porque ela não pode cancelar.
     O botão só arma a confirmação na barra sob o campo. */
  if(inst && d.type === "personagem" && side === "player" && G &&
     G.turn === "player" && !G.busy && !G.over && !flockInProgress() &&
     G.player.field.indexOf(inst) >= 0){
    info += "<p><b>Sacrifício grátis:</b> mandar <b>" + esc(d.name) +
      "</b> direto para o seu Submundo, sem custo de Fé e sem disparar habilidade de queda, " +
      "liberando o espaço" + (G.mode === "campaign" ? " — na campanha, ela fica caída até ser revivida" : "") +
      ". Pede confirmação antes.</p>" +
      '<p><button class="btn danger" style="width:100%" data-action="sacrifice-free-start" data-slot="' +
      G.player.field.indexOf(inst) + '" data-uid="' + inst.uid +
      '">Sacrificar ' + esc(d.name) + ' para o Submundo (grátis)</button></p>';
  }
  $("#card-detail").innerHTML =
    '<div class="detail-card">' + cardHTML(inst || makeCard(d.id), inst ? {live:true} : {}) + '</div>' +
    '<div class="detail-info">' + info + '</div>';
  $("#overlay-card").classList.add("open");
}
function renderComboExample(){
  var poseidon = makeCard("poseidon");
  var oceano = makeCard("oceano");
  $("#combo-example").innerHTML =
    '<div style="width:196px;max-width:100%">' + cardHTML(poseidon, {eager:true}) + '</div>' +
    '<div class="plus">+</div>' +
    '<div style="width:196px;max-width:100%">' + cardHTML(oceano, {eager:true}) + '</div>' +
    '<div class="plus">=</div>' +
    '<div class="result">Poseidon com <span class="buff">' + (ALL_DEFS.poseidon.atk + 3) + ' de ATQ e ' + (ALL_DEFS.poseidon.hp + 3) + ' de Vida</span> enquanto o campo for o Oceano. Se o oponente trocar para o Monte Etna, o buff some — e quem é do Fogo fica forte.</div>';
}

/* ================= EVENTOS ================= */
/* Rolar a galeria (ou um painel) com o dedo não pode virar clique na
   carta embaixo do dedo ao soltar — era uma das formas de a galeria
   "fechar sozinha" ao tentar rolar para baixo. */
var scrollGesture = {y: null, moved: false, until: 0};
document.addEventListener("pointerdown", function(ev){
  scrollGesture.y = ev.clientY; scrollGesture.moved = false;
}, true);
document.addEventListener("pointermove", function(ev){
  if(scrollGesture.y !== null && Math.abs(ev.clientY - scrollGesture.y) > 12)
    scrollGesture.moved = true;
}, true);
document.addEventListener("pointerup", function(){
  if(scrollGesture.moved) scrollGesture.until = Date.now() + 350;
  scrollGesture.y = null; scrollGesture.moved = false;
}, true);
document.addEventListener("click", function(ev){
  if(Date.now() < scrollGesture.until && ev.target.closest &&
     ev.target.closest("#screen-collection, .overlay")){
    ev.stopPropagation(); ev.preventDefault();
    return;
  }
  var el = ev.target.closest("[data-action]");
  if(!el) return;
  var action = el.getAttribute("data-action");
  /* qualquer toque reacorda o áudio se o navegador o tiver suspenso */
  if(action !== "toggle-sound" && SOUND.on && SOUND.playing && SOUND.ctx &&
     SOUND.ctx.state === "suspended") SOUND.ctx.resume();
  switch(action){
    case "toggle-sound":
      toggleSound();
      break;
    case "start-duel":
      $("#overlay-end").classList.remove("open");
      $("#overlay-submundo").classList.remove("open");
      startDuel();
      break;
    case "open-campaign":
      $("#overlay-end").classList.remove("open");
      $("#overlay-submundo").classList.remove("open");
      G = null;
      audioSetScenario(null);
      $("#campaign-setup").hidden = false;
      $("#campaign-map").hidden = true;
      renderPartyPicker();
      showScreen("screen-campaign");
      break;
    case "pick-party": {
      var id = el.getAttribute("data-def");
      var at = partyPicked.indexOf(id);
      if(at >= 0) partyPicked.splice(at, 1);
      else if(partyPicked.length < 3) partyPicked.push(id);
      renderPartyPicker();
      break;
    }
    case "start-campaign":
      if(partyPicked.length === 3) startCampaign();
      break;
    case "enter-node":
      enterNode(el.getAttribute("data-node"));
      break;
    case "pick-reward":
      pickReward(parseInt(el.getAttribute("data-reward"), 10));
      break;
    case "open-collection":
      collectionReturn = el.getAttribute("data-from") === "board" && G ? "board" : "menu";
      $("#collection-back").textContent = collectionReturn === "board" ? "Voltar à partida" : "Voltar ao menu";
      renderCollection();
      showScreen("screen-collection");
      break;
    case "back-collection":
      if(collectionReturn === "board" && G){
        showScreen("screen-board");
        render();
      } else {
        G = null;
        audioStopGame();
        showScreen("screen-menu");
      }
      break;
    case "gallery-card":
      openCardDetail(el.getAttribute("data-def"));
      break;
    case "close-card":
      $("#overlay-card").classList.remove("open");
      break;
    case "open-chronicle":
      $("#overlay-chronicle").classList.add("open");
      if(G) chronicleSeen = G.logSeq || 0;
      updateChronicleBadge();
      break;
    case "close-chronicle":
      $("#overlay-chronicle").classList.remove("open");
      break;
    case "open-submundo":
      updateSubmundoPanel();
      $("#overlay-submundo").classList.add("open");
      break;
    case "close-submundo":
      $("#overlay-submundo").classList.remove("open");
      break;
    case "filter":
      collectionFilter = el.getAttribute("data-filter");
      renderCollection();
      break;
    case "open-help":
      $("#overlay-help").classList.add("open");
      break;
    case "close-help":
      $("#overlay-help").classList.remove("open");
      break;
    case "back-menu":
      $("#overlay-end").classList.remove("open");
      $("#overlay-submundo").classList.remove("open");
      G = null;
      audioStopGame();
      showScreen("screen-menu");
      break;
    case "quit-board":
      $("#overlay-submundo").classList.remove("open");
      if(G && G.mode === "campaign" && campaign && !G.over){
        /* abandona a batalha: volta ao mapa sem avançar */
        campaign.party.forEach(function(c){
          if(!c.fallen) c.hp = Math.min(defOf(c).hp + c.hpBonus, Math.max(1, c.hp - (isBuffed(c) ? 3 : 0)));
        });
        G = null;
        $("#campaign-setup").hidden = true;
        $("#campaign-map").hidden = false;
        audioSetScenario(null);
        renderMap();
        showScreen("screen-campaign");
      } else {
        G = null;
        audioStopGame();
        showScreen("screen-menu");
      }
      break;
    case "hand-card":
      onHandCard(parseInt(el.getAttribute("data-hand"), 10));
      break;
    case "field-card":
      onFieldCard(el.getAttribute("data-side"), parseInt(el.getAttribute("data-slot"), 10));
      break;
    case "submundo-card":
      openCardDetail(el.getAttribute("data-def"));
      break;
    case "bencao-pick-card": {
      if(!G || !G.pending || G.pending.type !== "bencao-pick") break;
      var pickId = el.getAttribute("data-def");
      if(!COMMANDS.some(function(c){ return c.id === pickId; })) break;
      var picks = G.pending.picks || (G.pending.picks = []);
      if(picks.length < 2) picks.push(pickId);
      render();
      break;
    }
    case "bencao-unpick": {
      if(!G || !G.pending || G.pending.type !== "bencao-pick") break;
      var unIdx = parseInt(el.getAttribute("data-idx"), 10);
      if(G.pending.picks && G.pending.picks[unIdx] !== undefined)
        G.pending.picks.splice(unIdx, 1);
      render();
      break;
    }
    case "submundo-pick": {
      if(!G || !G.pending ||
         (G.pending.type !== "ability-submundo" && G.pending.type !== "command-submundo")) break;
      var pickUid = parseInt(el.getAttribute("data-uid"), 10);
      var pickSide = el.getAttribute("data-side") === "enemy" ? "enemy" : "player";
      var picked = (G[pickSide].submundo || []).filter(function(c){ return c.uid === pickUid; })[0];
      if(!picked) break;
      var pendSub = G.pending;
      if(pendSub.type === "command-submundo"){
        /* Ressurreição: qualquer personagem do próprio Submundo.
           Campo cheio não bloqueia: depois do pick, o jogador escolhe
           qual carta sua em campo sai para o Submundo no lugar (com
           espaço, pode trazer direto ou trocar mesmo assim). Nada é
           gasto até confirmar na barra sob o campo. */
        if(pickSide !== "player" || defOf(picked).type !== "personagem") break;
        var ressHand = G.player.hand[pendSub.handIdx];
        if(!ressHand || defOf(ressHand).kind !== "reviveMonster" ||
           defOf(ressHand).cost > G.player.fe){
          $("#overlay-submundo").classList.remove("open");
          clearSelection();
          hint("Não deu para usar a <b>Ressurreição</b> agora. A carta não foi gasta.");
          render(); break;
        }
        $("#overlay-submundo").classList.remove("open");
        G.selectedHand = null;
        G.pending = {type: "ressurreicao-place", handIdx: pendSub.handIdx,
          pickedUid: picked.uid, cmdId: pendSub.cmdId};
        hint(fieldChars("player").length >= 3
          ? "<b>" + esc(defOf(picked).name) + "</b> volta por cima de uma carta sua: toque em quem sai para o Submundo."
          : "<b>" + esc(defOf(picked).name) + "</b> volta com a vida cheia: traga direto ou toque numa carta sua para trocar.");
        render();
        scrollToRessBar();
        break;
      }
      $("#overlay-submundo").classList.remove("open");
      clearSelection();
      if(pendSub.handIdx !== null && pendSub.handIdx !== undefined) consumeHandCard("player", pendSub.handIdx);
      resolveAbility(pendSub.caster, picked);
      if(checkEnd()) break;
      hint(defaultHint());
      render();
      break;
    }
    case "play-ressurreicao":
      doPlayRessurreicao();
      break;
    case "ressurreicao-direct":
      executeRessurreicao(null);
      break;
    case "ressurreicao-confirm":
      if(G && G.pending && G.pending.type === "ressurreicao-confirm")
        executeRessurreicao(G.pending.slot);
      break;
    case "ressurreicao-back":
      if(G && G.pending && G.pending.type === "ressurreicao-confirm"){
        G.pending = {type: "ressurreicao-place", handIdx: G.pending.handIdx,
          pickedUid: G.pending.pickedUid, cmdId: G.pending.cmdId};
        hint(fieldChars("player").length >= 3
          ? "Toque na carta sua em campo que sai para o Submundo, ou cancele sem gastar nada."
          : "Traga direto ou toque numa carta sua em campo para trocar. Cancelar não gasta nada.");
        render();
        scrollToRessBar();
      }
      break;
    case "ressurreicao-repick":
      if(G && G.pending && G.pending.type === "ressurreicao-place"){
        G.pending = {type: "command-submundo", handIdx: G.pending.handIdx, cmdId: G.pending.cmdId};
        hint("<b>Ressurreição</b>: escolha outra carta do <b>seu Submundo</b>. Cancelar não gasta nada.");
        render();
        $("#overlay-submundo").classList.add("open");
      }
      break;
    case "sacrifice-confirm":
      doSacrificeConfirm();
      break;
    case "sacrifice-free-start":
      doSacrificeFreeStart(parseInt(el.getAttribute("data-slot"), 10),
        parseInt(el.getAttribute("data-uid"), 10));
      break;
    case "sacrifice-free-confirm":
      doSacrificeFreeConfirm();
      break;
    case "scenario-card":
      if(G && G.scenario) openCardDetail(defOf(G.scenario).id);
      break;
    case "summon-slot":
      doSummon(parseInt(el.getAttribute("data-slot"), 10));
      break;
    case "summon-auto":
      doSummon(undefined);
      break;
    case "play-scenario":
      doPlayScenario();
      break;
    case "play-inspire":
      doPlayInspire();
      break;
    case "play-bencao":
      doPlayBencao();
      break;
    case "play-protecao":
      doPlayProtecao();
      break;
    case "bencao-confirm": {
      if(!G || !G.pending || G.pending.type !== "bencao-pick") break;
      var bPicks = (G.pending.picks || []).slice();
      var bIdx = G.pending.handIdx;
      if(bPicks.length !== 2) break;
      $("#overlay-submundo").classList.remove("open");
      clearSelection();
      if(!playBencao("player", bIdx, bPicks))
        hint("Não deu para usar a <b>Bênção do Olimpo</b> agora. A carta não foi gasta.");
      else hint(defaultHint());
      render();
      break;
    }
    case "play-dissipar":
      doPlayDissipar();
      break;
    case "swap-card":
      doSwapCard();
      break;
    case "cancel":
      $("#overlay-submundo").classList.remove("open");
      if(G && flockInProgress()){ hint(flockHint(G.pending)); render(); break; }
      if(G){ clearSelection(); hint(defaultHint()); render(); }
      break;
    case "attack-gloria":
      onAttackGloria();
      break;
    case "end-turn":
      endPlayerTurn();
      break;
  }
});
document.addEventListener("keydown", function(ev){
  if(ev.key === "Escape"){
    var cardWasOpen = $("#overlay-card").classList.contains("open");
    var submundoWasOpen = $("#overlay-submundo").classList.contains("open");
    $("#overlay-help").classList.remove("open");
    $("#overlay-chronicle").classList.remove("open");
    $("#overlay-submundo").classList.remove("open");
    $("#overlay-card").classList.remove("open");
    /* Fechar o detalhe da carta ou o painel do Submundo não cancela o
       ataque/comando já escolhido (o Hades pode reabrir pelo botão) */
    if(!cardWasOpen && !submundoWasOpen && G && G.turn === "player" && !G.busy && !flockInProgress()){ clearSelection(); hint(defaultHint()); render(); }
  }
  if((ev.key === "Enter" || ev.key === " ") && ev.target.getAttribute){
    var a = ev.target.getAttribute("data-action");
    if(a === "attack-gloria" || a === "summon-slot"){
      ev.preventDefault();
      ev.target.click();
    }
  }
});
["overlay-help","overlay-chronicle","overlay-submundo","overlay-card"].forEach(function(id){
  document.getElementById(id).addEventListener("click", function(ev){
    if(ev.target === this) this.classList.remove("open");
  });
});
$("#gallery-search").addEventListener("input", function(){
  collectionSearch = this.value;
  renderCollection();
});

/* ================= INÍCIO ================= */
syncSoundButtons();
renderComboExample();
renderPartyPicker();
