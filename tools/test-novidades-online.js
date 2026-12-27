const engine = require("../lib/engine.js");
let uid = 90000;
function inst(defId, hp) {
  const base = { uid: uid++, defId, type: "personagem", hp: hp ?? 10, atkBonus:0, defBonus:0, hpBonus:0,
    thorns:0, stunned:0, abilityUsed:false, fallen:false, cmdMarks:{}, dodgeReady:false, reflectReady:false,
    sacrificeReady:false, reviveReady:false, deathDefReady:false, deathDragReady:false, scalingReady:false,
    scalingCount:0, auraOn:false, tickOn:false, halvings:0, destroyed:false, lastAttacker:null,
    monsterTurns:1, abilityUsedBattle:false };
  return base;
}
function cmd(defId){ return { uid: uid++, defId, type: "comando" }; }
let room, state;
function fresh(){ room={code:"ZEUS",swappedBy:{player:false,enemy:false},freeAttack:null,flock:null}; state=engine.createDuel(); }
function G(){ engine.restore(state); return engine.getG(); }
function save(){ state=engine.serialize(); }
function act(side, action){ engine.restore(state); engine.apply(side, action, room); save(); }
function assert(c,m){ if(!c) throw new Error(m); console.log("ok -",m); }

// 1) Ressurreição com troca, campo cheio
fresh(); let g=G();
g.player.fe=10; g.player.maxFe=10;
const victim=inst("ciclope"), f2=inst("minotauro"), f3=inst("quimera");
g.player.field=[victim,f2,f3];
const zeus=inst("zeus",1); g.player.submundo=[zeus];
const ress=cmd("ressurreicao"); g.player.hand=[ress]; save();
act("player",{type:"revive",handUid:ress.uid,targetUid:zeus.uid,slot:0});
g=G();
assert(g.player.field[0].defId==="zeus" && g.player.field[0].hp===16,"troca: Zeus voltou com vida cheia no lugar");
assert(g.player.submundo.some(c=>c.defId==="ciclope"),"troca: vítima foi ao Submundo");
assert(g.player.fe===5,"troca: cobrou só 5 de Fé (fe="+g.player.fe+")");

// 2) Ressurreição direta com espaço + campo cheio sem slot é recusada sem gastar
fresh(); g=G(); g.player.fe=10; g.player.field=[inst("ciclope"),null,null];
const hades=inst("hades",2); g.player.submundo=[hades];
const ress2=cmd("ressurreicao"); g.player.hand=[ress2]; save();
act("player",{type:"revive",handUid:ress2.uid,targetUid:hades.uid});
g=G(); assert(g.player.field.some(c=>c&&c.defId==="hades"),"direto: Hades voltou com espaço livre");
fresh(); g=G(); g.player.fe=10; g.player.field=[inst("ciclope"),inst("minotauro"),inst("quimera")];
const z2=inst("zeus"); g.player.submundo=[z2]; const ress3=cmd("ressurreicao"); g.player.hand=[ress3]; save();
let refused=false; try{ act("player",{type:"revive",handUid:ress3.uid,targetUid:z2.uid}); }catch(e){ refused=e.onlineError; }
g=G(); assert(refused && g.player.fe===10 && g.player.hand.length===1,"campo cheio sem slot: recusada sem gastar carta/Fé");

// 3) Montaria Alada
fresh(); g=G(); g.player.fe=10; g.enemy.gloria=30;
const peg=inst("pegaso"), ally=inst("zeus"); ally.atkBonus=0;
g.player.field=[peg,ally,null]; g.enemy.field=[inst("minotauro"),null,null];
const hab=cmd("habilidade"); g.player.hand=[hab]; save();
act("player",{type:"command",handUid:hab.uid,casterUid:peg.uid,targetUid:ally.uid});
g=G();
assert(g.enemy.gloria===20,"montaria: Glória tomou ATQ do Zeus (30->"+g.enemy.gloria+")");
assert(!g.player.field.some(c=>c&&c.defId==="pegaso") && g.player.submundo.some(c=>c.defId==="pegaso"),"montaria: Pégaso destruído, no Submundo");
assert(g.player.hand.length===0,"montaria: gastou só a carta de Habilidade");

// 4) Filhos de Leto ao invocar o segundo gêmeo
fresh(); g=G(); g.player.fe=10; g.player.gloria=15;
g.player.field=[inst("apolo"),null,null];
const art=inst("artemis"); g.player.hand=[art]; save();
act("player",{type:"summon",handUid:art.uid});
g=G(); assert(g.player.gloria===25,"filhos de leto: +10 de Glória (15->"+g.player.gloria+")");
const view=engine.sanitize("enemy",room);
assert(view.enemy.hand.every(c=>c.defId==="ataque"),"sanitize: mão do oponente escondida");
assert(view.log.some(l=>/Filhos de Leto/.test(l.html) && /o oponente curou/.test(l.html)),"sanitize: log dos gêmeos na perspectiva do convidado");
// 5) Sacrificar e invocar em cima exige a Fé da carta nova
//    (bug 26/12 relatado pelo Mateus jogando na Vercel); trocar a
//    carta da mão por outra do baralho continua grátis
fresh(); g=G(); g.player.fe=0; g.player.field=[inst("ciclope"),null,null];
const zSwap=inst("zeus"); g.player.hand=[zSwap]; save();
act("player",{type:"swap",handUid:zSwap.uid});
g=G(); assert(g.player.discard.some(c=>c.defId==="zeus") && g.player.fe===0,
  "trocar carta da mão com Fé zero: grátis, sem bloquear");
fresh(); g=G(); g.player.fe=0; g.player.field=[inst("ciclope"),null,null];
const zSac0=inst("zeus"); g.player.hand=[zSac0]; save();
let sacRefused=false; try{ act("player",{type:"sacrificeSummon",handUid:zSac0.uid,slot:0}); }
catch(e){ sacRefused=e.onlineError; }
g=G(); assert(sacRefused && g.player.field[0].defId==="ciclope" && g.player.hand.length===1,
  "sacrificar e invocar com Fé zero: bloqueado, nada gasto");
fresh(); g=G(); g.player.fe=3; g.player.field=[inst("ciclope"),null,null];
const zSac3=inst("zeus"); g.player.hand=[zSac3]; save();
let sacRefused3=false; try{ act("player",{type:"sacrificeSummon",handUid:zSac3.uid,slot:0}); }
catch(e){ sacRefused3=e.onlineError; }
g=G(); assert(sacRefused3 && g.player.field[0].defId==="ciclope" && g.player.fe===3,
  "sacrificar e invocar com Fé parcial: bloqueado, Fé intacta");
fresh(); g=G(); g.player.fe=10; g.player.field=[inst("ciclope"),null,null];
const zSac10=inst("zeus"); g.player.hand=[zSac10]; save();
act("player",{type:"sacrificeSummon",handUid:zSac10.uid,slot:0});
g=G(); assert(g.player.field[0].defId==="zeus" && g.player.fe===2,
  "sacrificar e invocar com Fé sobrando: paga o custo cheio (8)");
fresh(); g=G(); g.player.fe=0; g.player.field=[inst("ciclope"),null,null];
const zSum=inst("zeus"); g.player.hand=[zSum]; save();
let sumRefused=false; try{ act("player",{type:"summon",handUid:zSum.uid,slot:1}); }
catch(e){ sumRefused=e.onlineError; }
g=G(); assert(sumRefused && g.player.hand.length===1,
  "invocação normal em espaço vazio sem Fé: continua bloqueada");
console.log("TESTE NOVIDADES ONLINE: OK");
