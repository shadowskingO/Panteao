/* GERADO por tools/build-engine.js — não editar à mão. */

/* stubs para rodar o motor do jogo no servidor (sem tela, sem áudio) */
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
    get: function(t, k){
      if(k in t) return t[k];
      return function(){ return __dummyEl(); };
    },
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

"use strict";
/* ================= DADOS ================= */
var ICONS = {
  bolt:'<svg viewBox="0 0 24 24" fill="#f0c040" aria-hidden="true"><path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2z"/></svg>',
  wave:'<svg viewBox="0 0 24 24" fill="none" stroke="#7fd4f2" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M2 9c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2.4 5-.8"/><path d="M2 15c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2.4 5-.8"/></svg>',
  moon:'<svg viewBox="0 0 24 24" fill="#cdbcf5" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>',
  sword:'<svg viewBox="0 0 24 24" fill="none" stroke="#f2ead2" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 19 17.5 6.5"/><path d="M14 4l6 6-3.5.5L14 7z" fill="#f2ead2"/><path d="M4 15l5 5M3 21l2.5-2.5"/></svg>',
  leaf:'<svg viewBox="0 0 24 24" fill="#8df0ae" aria-hidden="true"><path d="M20 4C11 4 4.5 9.5 4.5 18c0 .6.1 1.2.2 1.8C5.5 15 9 10.5 14 7.5 10 11 6.8 15.5 6 20.4c.7.2 1.5.3 2.3.3C16.5 20.7 20 14 20 4z"/></svg>',
  flame:'<svg viewBox="0 0 24 24" fill="#ffb35e" aria-hidden="true"><path d="M12 2s1 4.5-1.8 7C8 11 6.5 12.6 6.5 15.5A5.5 5.5 0 0 0 12 21a5.5 5.5 0 0 0 5.5-5.5c0-2-1-3.8-2.2-5.3-.5 1-1.2 1.7-2.3 2.2C13.6 8.6 13.4 4.8 12 2z"/></svg>',
  shield:'<svg viewBox="0 0 24 24" fill="#bcd3f2" aria-hidden="true"><path d="M12 2 4.5 4.8v6.4c0 5 3.2 8.6 7.5 10.8 4.3-2.2 7.5-5.8 7.5-10.8V4.8L12 2z"/></svg>',
  heart:'<svg viewBox="0 0 24 24" fill="#ff7a6e" aria-hidden="true"><path d="M12 21C6 16.5 3 13.2 3 9.6 3 6.8 5.1 4.8 7.7 4.8c1.7 0 3.3.9 4.3 2.3 1-1.4 2.6-2.3 4.3-2.3 2.6 0 4.7 2 4.7 4.8 0 3.6-3 6.9-9 11.4z"/></svg>',
  spark:'<svg viewBox="0 0 24 24" fill="#f0c040" aria-hidden="true"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2zM19 15l.9 3.1L23 19l-3.1.9L19 23l-.9-3.1L15 19l3.1-.9L19 15z"/></svg>',
  eye:'<svg viewBox="0 0 24 24" fill="none" stroke="#cdbcf5" stroke-width="2" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3.2" fill="#cdbcf5" stroke="none"/></svg>',
  hourglass:'<svg viewBox="0 0 24 24" fill="none" stroke="#f0c040" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 3h12M6 21h12M7 3c0 5 10 5 10 9S7 16 7 21M17 3c0 5-10 5-10 9s10 4 10 9"/></svg>',
  temple:'<svg viewBox="0 0 24 24" fill="#bcd3f2" aria-hidden="true"><path d="M12 2.5 22 8H2L12 2.5z"/><rect x="3" y="9.5" width="18" height="2"/><rect x="4.5" y="12.5" width="2.4" height="6"/><rect x="8.2" y="12.5" width="2.4" height="6"/><rect x="11.9" y="12.5" width="2.4" height="6"/><rect x="15.6" y="12.5" width="2.4" height="6"/><rect x="2.5" y="19.5" width="19" height="2.2"/></svg>',
  laurel:'<svg viewBox="0 0 24 24" fill="#a8d86e" aria-hidden="true"><path d="M7.5 3C4.8 6 3.5 9.6 4 13.4c.4 3.2 2.2 5.9 5 7.6l1-1.7c-2.2-1.4-3.6-3.5-4-6C5.6 10 6.6 7 8.8 4.6L7.5 3zm9 0-1.3 1.6c2.2 2.4 3.2 5.4 2.8 8.7-.4 2.5-1.8 4.6-4 6l1 1.7c2.8-1.7 4.6-4.4 5-7.6.5-3.8-.8-7.4-3.5-10.4zM6.2 6.4C4.9 6.2 3.7 6.6 2.8 7.5c.8 1 2 1.5 3.3 1.4.1-.9.1-1.7.1-2.5zm11.6 0c0 .8 0 1.6.1 2.5 1.3.1 2.5-.4 3.3-1.4-.9-.9-2.1-1.3-3.4-1.1zM5.4 11c-1.2.1-2.3.8-2.9 1.9 1 .8 2.3 1 3.5.6-.3-.8-.5-1.7-.6-2.5zm13.2 0c-.1.8-.3 1.7-.6 2.5 1.2.4 2.5.2 3.5-.6-.6-1.1-1.7-1.8-2.9-1.9z"/></svg>',
  claw:'<svg viewBox="0 0 24 24" fill="#c9e7a8" aria-hidden="true"><path d="M5.5 2.5c1.8 4.8 1.6 10.5-.8 16.5 3.6-4.6 5-10.4 3.9-16.2L5.5 2.5zm6.8-.7c1.4 5.4.8 11.4-2 17.7 4-4.8 5.8-10.9 5-17.4l-3-.3zm6.7 1c.9 5.2-.2 10.8-3.2 16.4 4.3-4.2 6.5-9.8 6.3-15.9l-3.1-.5z"/></svg>',
  landscape:'<svg viewBox="0 0 24 24" fill="none" stroke="#ffd83d" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 20 9 7l4 6.5L16 9l5.5 11h-19z" fill="rgba(255,216,61,.25)"/><circle cx="18.5" cy="5" r="2.2" fill="#ffd83d" stroke="none"/></svg>',
  crossed:'<svg viewBox="0 0 24 24" aria-hidden="true"><g stroke-linecap="round"><path d="M5 4l9.5 9.5" stroke="#dfe9f5" stroke-width="2.4"/><path d="M19 4l-9.5 9.5" stroke="#bcd3f2" stroke-width="2.4"/><path d="M3.6 3.4 5.6 5.4M20.4 3.4l-2 2" stroke="#ffd83d" stroke-width="2.2"/><path d="M13.2 12.2l3 3M10.8 12.2l-3 3" stroke="#ffd83d" stroke-width="2.2"/><path d="M16.2 15.2l3.4 3.4M7.8 15.2l-3.4 3.4" stroke="#8a5a2b" stroke-width="2.4"/><circle cx="20.4" cy="19.4" r="1.5" fill="#ffd83d"/><circle cx="3.6" cy="19.4" r="1.5" fill="#ffd83d"/></g></svg>',
  star4:'<svg viewBox="0 0 54 54" aria-hidden="true"><path d="M27 1.5C29.2 15.5 38.5 24.8 52.5 27 38.5 29.2 29.2 38.5 27 52.5 24.8 38.5 15.5 29.2 1.5 27 15.5 24.8 24.8 15.5 27 1.5z" fill="#ffe45e" stroke="#ffb700" stroke-width="1.6" stroke-linejoin="round"/><path d="M27 10c1.4 8.6 7.4 14.6 16 16-8.6 1.4-14.6 7.4-16 16-1.4-8.6-7.4-14.6-16-16 8.6-1.4 14.6-7.4 16-16z" fill="#fff7c2" opacity=".92"/></svg>'
};
var TIER_ICON = {"Titã":"hourglass", "Deus":"temple", "Semideus":"laurel", "Herói":"sword", "Monstro":"claw"};
var AFF = {
  ceu:{label:"Céu", icon:"bolt"},
  mar:{label:"Mar", icon:"wave"},
  submundo:{label:"Submundo", icon:"moon"},
  guerra:{label:"Guerra", icon:"sword"},
  natureza:{label:"Natureza", icon:"leaf"},
  fogo:{label:"Fogo", icon:"flame"}
};
/* habilidade: kind + amount. Toda habilidade só vale após usar uma carta de
   Comando Habilidade no personagem (inclusive contínuas e de prontidão).
   Exceções automáticas: as passivas Filhos de Leto (Apolo + Ártemis,
   ver checkFilhosDeLeto) e Voo (Harpia e Pégaso atacam direto a Glória
   no ataque normal, ver canAttackGloria).
   Dano de habilidade ignora a DEF do alvo — a única exceção é o
   Cérbero (tripleAttack), cujos 3 golpes respeitam a DEF.
   kinds: damageOne, damageAll, stunOne, stunAll, stunGender, petrify,
   healAll, draw, reviveSubmundo, stealChar, buffOneAtk, mutualAttack,
   auraDef, auraSea, auraHalve, tickHeal, tickDamageAll, destroyOne, wipeAll, stealFe,
   dodgeArm, scalingArm, reflectArm, reviveArm, tripleAttack, sacrificeArm,
   flockAttack (Revoada em Bando da Harpia: 3 ataques de 4 de dano,
   alvo escolhido um a um — carta ou Glória), deathDefArm, deathDragArm,
   mountAlly (Pégaso leva um aliado
   para atacar a Glória direto e é destruído depois) */
var CHARACTERS = [
  {id:"cronos", name:"Cronos", tier:"Titã", aff:"submundo", role:"tanque", gender:"m", cost:10, atk:11, def:10, hp:26, glyph:"Κ", icon:"hourglass",
   ability:{name:"Devorar o Tempo", kind:"tickDamageAll", amount:2, desc:"Após ativada, enquanto Cronos estiver em campo, no fim do seu turno todos os inimigos sofrem 2 de dano direto na vida, ignorando a DEF."},
   flavor:"O pai que devorava os próprios filhos por medo do futuro."},
  {id:"atlas", name:"Atlas", tier:"Titã", aff:"ceu", role:"equilibrado", gender:"m", cost:9, atk:12, def:9, hp:24, glyph:"Α", icon:"bolt",
   ability:{name:"Peso do Céu", kind:"wipeAll", amount:0, desc:"Atlas solta o céu: destrói todas as cartas em campo, dos dois lados, incluindo ele mesmo."},
   flavor:"Condenado a sustentar a abóbada do céu nos ombros."},
  {id:"prometeu", name:"Prometeu", tier:"Titã", aff:"fogo", role:"atacante", gender:"m", cost:8, atk:13, def:8, hp:22, glyph:"Π", icon:"flame",
   ability:{name:"Fogo Roubado", kind:"stealFe", amount:0, desc:"Na próxima rodada, metade da Fé que o inimigo ganharia vai para você (pode passar do limite)."},
   flavor:"Roubou o fogo dos deuses e entregou aos humanos."},
  {id:"gaia", name:"Gaia", tier:"Titã", aff:"natureza", role:"tanque", gender:"f", cost:10, atk:9, def:11, hp:28, glyph:"Γ", icon:"leaf",
   ability:{name:"Mãe Terra", kind:"auraHalve", amount:0, desc:"Após ativada, enquanto Gaia estiver em campo, todo dano que os personagens do lado dela (incluindo ela) receberem é reduzido pela metade, arredondando para baixo, com mínimo de 1."},
   flavor:"A própria Terra, mãe dos titãs e dos deuses. Ninguém fere os filhos dela sem ela sentir."},
  {id:"zeus", name:"Zeus", tier:"Deus", aff:"ceu", role:"atacante", gender:"m", cost:8, atk:10, def:4, hp:16, glyph:"Ζ", icon:"bolt",
   ability:{name:"Raio Supremo", kind:"destroyOne", amount:0, desc:"Destrói uma carta inimiga com o raio. Ao destruir, Zeus ganha +5 de ATQ."},
   flavor:"Rei do Olimpo, senhor dos raios e das tempestades."},
  {id:"poseidon", name:"Poseidon", tier:"Deus", aff:"mar", role:"equilibrado", gender:"m", cost:7, atk:14, def:6, hp:19, glyph:"Π", icon:"wave",
   ability:{name:"Maré Alta", kind:"auraSea", amount:3, desc:"Ao usar, Poseidon ativa o cenário Oceano. Enquanto ele estiver em campo, suas cartas do Mar ganham +3 de ATQ e +3 de DEF."},
   flavor:"No Oceano, seu poder cresce com as marés."},
  {id:"hades", name:"Hades", tier:"Deus", aff:"submundo", role:"tanque", gender:"m", cost:7, atk:14, def:7, hp:21, glyph:"Α", icon:"moon",
   ability:{name:"Portões do Tártaro", kind:"reviveSubmundo", amount:0, desc:"Traz um monstro de qualquer Submundo ao seu campo, com a vida cheia. Ao trazer, Hades ganha +1 de ATQ e −1 de vida por carta já trazida do Submundo na partida."},
   flavor:"Todos os caminhos dos mortais terminam no reino dele."},
  {id:"atena", name:"Atena", tier:"Deus", aff:"guerra", role:"tanque", gender:"f", cost:6, atk:8, def:7, hp:18, glyph:"Α", icon:"shield",
   ability:{name:"Estratégia Perfeita", kind:"auraDef", amount:3, desc:"Após ativada, enquanto Atena estiver em campo, todas as suas cartas ganham +3 de DEF."},
   flavor:"A guerra vencida pela cabeça, não só pela lança."},
  {id:"ares", name:"Ares", tier:"Deus", aff:"guerra", role:"atacante", gender:"m", cost:7, atk:13, def:3, hp:14, glyph:"Α", icon:"sword",
   ability:{name:"Fúria do Deus da Guerra", kind:"mutualAttack", amount:0, desc:"Todas as cartas em campo se atacam simultaneamente, ignorando a DEF. Enquanto Ares estiver em campo, suas cartas ganham +5 de ATQ."},
   flavor:"Onde Ares pisa, a batalha esquenta."},
  {id:"artemis", name:"Ártemis", tier:"Deus", aff:"natureza", role:"atacante", gender:"f", cost:6, atk:12, def:3, hp:13, glyph:"Α", icon:"leaf",
   ability:{name:"Luz da Lua", kind:"tickHeal", amount:5, desc:"Após ativada, enquanto Ártemis estiver em campo, no fim do seu turno todas as suas cartas curam 5 de vida."},
   passive:{name:"Filhos de Leto", desc:"Se Apolo e Ártemis estiverem juntos no seu campo, cure 10 de Glória."},
   flavor:"A caçadora que nunca erra o alvo."},
  {id:"apolo", name:"Apolo", tier:"Deus", aff:"ceu", role:"equilibrado", gender:"m", cost:6, atk:10, def:5, hp:15, glyph:"Α", icon:"spark",
   ability:{name:"Luz Curativa", kind:"tickHeal", amount:5, desc:"Após ativada, enquanto Apolo estiver em campo, no fim do seu turno todas as suas cartas curam 5 de vida."},
   passive:{name:"Filhos de Leto", desc:"Se Apolo e Ártemis estiverem juntos no seu campo, cure 10 de Glória."},
   flavor:"Deus do sol, da música e da cura."},
  {id:"hefesto", name:"Hefesto", tier:"Deus", aff:"fogo", role:"tanque", gender:"m", cost:6, atk:9, def:6, hp:17, glyph:"Η", icon:"flame",
   ability:{name:"Arma Forjada", kind:"buffOneAtk", amount:3, desc:"Uma carta qualquer em campo, à escolha de Hefesto, ganha +3 de ATQ permanente."},
   flavor:"O ferreiro dos deuses, senhor das forjas do Etna."},
  {id:"afrodite", name:"Afrodite", tier:"Deus", aff:"natureza", role:"equilibrado", gender:"f", cost:5, atk:8, def:4, hp:14, glyph:"Α", icon:"spark",
   ability:{name:"Encanto", kind:"stealChar", amount:0, desc:"Encanta um personagem inimigo e traz ele para o seu lado do tabuleiro. Precisa de um espaço livre no seu campo."},
   flavor:"Nem deuses nem mortais resistem ao encanto dela."},
  {id:"hermes", name:"Hermes", tier:"Deus", aff:"ceu", role:"atacante", gender:"m", cost:5, atk:11, def:3, hp:12, glyph:"Ε", icon:"bolt",
   ability:{name:"Mensageiro Veloz", kind:"draw", amount:2, desc:"Compre 2 cartas."},
   flavor:"Sandálias aladas, língua rápida, mãos leves."},
  {id:"dionisio", name:"Dionísio", tier:"Deus", aff:"natureza", role:"equilibrado", gender:"m", cost:5, atk:9, def:5, hp:15, glyph:"Δ", icon:"leaf",
   ability:{name:"Êxtase", kind:"stunAll", amount:0, desc:"Atordoa todos os personagens inimigos por uma rodada."},
   flavor:"O vinho dele derruba até os mais fortes."},
  {id:"demeter", name:"Deméter", tier:"Deus", aff:"natureza", role:"tanque", gender:"f", cost:5, atk:8, def:6, hp:17, glyph:"Δ", icon:"leaf",
   ability:{name:"Colheita Farta", kind:"healAll", amount:4, desc:"Cura 4 de vida de todos os seus personagens."},
   flavor:"Quando ela sorri, a terra floresce."},
  {id:"hercules", name:"Hércules", tier:"Semideus", aff:"guerra", role:"tanque", gender:"m", cost:6, atk:7, def:6, hp:17, glyph:"Η", icon:"sword",
   ability:{name:"Força Bruta", kind:"scalingArm", amount:1, desc:"Após ativada, Hércules ganha +1 de ATQ para cada monstro inimigo derrotado."},
   flavor:"Doze trabalhos impossíveis. Ele fez todos."},
  {id:"aquiles", name:"Aquiles", tier:"Semideus", aff:"guerra", role:"atacante", gender:"m", cost:5, atk:9, def:3, hp:12, glyph:"Α", icon:"sword",
   ability:{name:"Fúria de Aquiles", kind:"dodgeArm", amount:0, desc:"Após ativada, Aquiles desvia do próximo ataque ou habilidade que receber, evitando qualquer dano ou efeito."},
   flavor:"Quase invencível. Quase: o calcanhar que o diga."},
  {id:"perseu", name:"Perseu", tier:"Semideus", aff:"ceu", role:"equilibrado", gender:"m", cost:5, atk:8, def:4, hp:14, glyph:"Π", icon:"eye",
   ability:{name:"Cabeça da Medusa", kind:"stunOne", amount:0, desc:"Atordoa um personagem inimigo."},
   flavor:"Venceu a Medusa olhando só para o reflexo no escudo."},
  {id:"teseu", name:"Teseu", tier:"Herói", aff:"guerra", role:"tanque", gender:"m", cost:4, atk:6, def:4, hp:13, glyph:"Θ", icon:"sword",
   ability:{name:"Fio de Ariadne", kind:"draw", amount:1, desc:"Compre 1 carta e Teseu cura 3 de vida."},
   flavor:"Entrou no labirinto e saiu — o fio fez a diferença."},
  {id:"odisseu", name:"Odisseu", tier:"Herói", aff:"mar", role:"atacante", gender:"m", cost:4, atk:7, def:2, hp:11, glyph:"Ο", icon:"wave",
   ability:{name:"Astúcia", kind:"reflectArm", amount:0, desc:"Após ativada, Odisseu devolve o próximo ataque ou habilidade que receber para o inimigo que lançou."},
   flavor:"O homem de mil truques, rei de Ítaca."},
  {id:"medusa", name:"Medusa", tier:"Monstro", aff:"submundo", role:"atacante", gender:"f", cost:5, atk:8, def:3, hp:11, glyph:"Μ", icon:"eye",
   ability:{name:"Olhar Petrificante", kind:"petrify", amount:5, desc:"Atordoa um inimigo. Se ele tiver 5 ou menos de vida, vira pedra e é destruído."},
   flavor:"Não olhe nos olhos dela. Sério."},
  {id:"minotauro", name:"Minotauro", tier:"Monstro", aff:"guerra", role:"equilibrado", gender:"m", cost:5, atk:8, def:4, hp:14, glyph:"Μ", icon:"sword",
   ability:{name:"Investida", kind:"damageOne", amount:5, desc:"Causa 5 de dano a um inimigo, ignorando a DEF."},
   flavor:"Metade homem, metade touro, todo problema."},
  {id:"hidra", name:"Hidra", tier:"Monstro", aff:"mar", role:"tanque", gender:"f", cost:6, atk:7, def:6, hp:18, glyph:"Υ", icon:"wave",
   ability:{name:"Cabeças Novas", kind:"reviveArm", amount:0, desc:"Após ativada, quando derrotada, a Hidra volta no mesmo lugar com metade dos atributos (ATQ, DEF e vida). Ative de novo para ela voltar outra vez, cada vez menor, até um atributo chegar a zero."},
   flavor:"Corte uma cabeça, nascem duas."},
  {id:"cerbero", name:"Cérbero", tier:"Monstro", aff:"submundo", role:"equilibrado", gender:"m", cost:5, atk:8, def:4, hp:14, glyph:"Κ", icon:"moon",
   ability:{name:"Três Cabeças", kind:"tripleAttack", amount:3, desc:"Cérbero ataca 3 vezes o mesmo inimigo, uma mordida de cada cabeça."},
   flavor:"O cão de guarda do Submundo não dorme."},
  {id:"quimera", name:"Quimera", tier:"Monstro", aff:"fogo", role:"atacante", gender:"f", cost:6, atk:9, def:2, hp:12, glyph:"Χ", icon:"flame",
   ability:{name:"Sopro de Fogo", kind:"damageAll", amount:3, desc:"Causa 3 de dano a todos os inimigos, ignorando a DEF."},
   flavor:"Leão, cabra e serpente num corpo só."},
  {id:"esfinge", name:"Esfinge", tier:"Monstro", aff:"natureza", role:"tanque", gender:"f", cost:4, atk:6, def:4, hp:13, glyph:"Σ", icon:"eye",
   ability:{name:"Enigma", kind:"draw", amount:2, desc:"Compre 2 cartas."},
   flavor:"Decifra-me ou devoro-te."},
  {id:"ciclope", name:"Ciclope", tier:"Monstro", aff:"fogo", role:"atacante", gender:"m", cost:5, atk:9, def:3, hp:13, glyph:"Κ", icon:"flame",
   ability:{name:"Pedrada", kind:"damageOne", amount:6, desc:"Causa 6 de dano a um inimigo, ignorando a DEF."},
   flavor:"Um olho só, mas a mira com pedra é ótima."},
  {id:"pegaso", name:"Pégaso", tier:"Monstro", aff:"ceu", role:"atacante", gender:"m", cost:3, atk:5, def:2, hp:9, glyph:"Π", icon:"bolt", fly:true,
   ability:{name:"Montaria Alada", kind:"mountAlly", amount:0, desc:"Aliado bate na Glória pelo ATQ dele; Pégaso destruído."},
   passive:{name:"Voo", desc:"Pode atacar direto a Glória."},
   flavor:"O cavalo alado nascido do sangue da Medusa."},
  {id:"quiron", name:"Quíron", tier:"Monstro", aff:"natureza", role:"tanque", gender:"m", cost:4, atk:5, def:4, hp:12, glyph:"Χ", icon:"leaf",
   ability:{name:"Sacrifício Sábio", kind:"sacrificeArm", amount:0, desc:"Após ativada, Quíron se sacrifica para salvar qualquer carta sua que seria destruída: ele cai no lugar dela, e ela sobrevive."},
   flavor:"O centauro sábio que treinou os maiores heróis."},
  {id:"tritao", name:"Tritão", tier:"Monstro", aff:"mar", role:"equilibrado", gender:"m", cost:4, atk:7, def:3, hp:12, glyph:"Τ", icon:"wave",
   ability:{name:"Concha do Mar", kind:"damageAll", amount:2, desc:"Causa 2 de dano a todos os inimigos, ignorando a DEF."},
   flavor:"Filho de Poseidon, arauto das marés."},
  {id:"sereia", name:"Sereia", tier:"Monstro", aff:"mar", role:"equilibrado", gender:"f", cost:3, atk:4, def:2, hp:9, glyph:"Σ", icon:"wave",
   ability:{name:"Canto Fatal", kind:"stunGender", amount:0, gender:"m", desc:"Atordoa todos os inimigos machos por uma rodada."},
   flavor:"O canto é lindo. As rochas, nem tanto."},
/* Monstros que também aparecem como inimigos na campanha — todos
   entram em toda partida de duelo como qualquer outro personagem. */
  {id:"leao", name:"Leão de Nemeia", tier:"Monstro", aff:"natureza", role:"tanque", gender:"m", cost:5, atk:7, def:6, hp:16, glyph:"Λ", icon:"leaf",
   ability:{name:"Pele de Nemeia", kind:"deathDefArm", amount:5, desc:"Após ativada, ao ser derrotado o Leão aumenta em +5 a DEF de um personagem aliado em campo."}, flavor:"A pele dele não é furada por arma nenhuma."},
  {id:"satiro", name:"Sátiro Selvagem", tier:"Monstro", aff:"natureza", role:"atacante", gender:"m", cost:3, atk:5, def:2, hp:10, glyph:"Σ", icon:"leaf",
   ability:{name:"Dança Louca", kind:"stunGender", amount:0, gender:"f", desc:"Atordoa todas as inimigas fêmeas por uma rodada."}, flavor:"Meio homem, meio bode, todo bagunça."},
  {id:"harpia", name:"Harpia", tier:"Monstro", aff:"ceu", role:"atacante", gender:"f", cost:4, atk:7, def:2, hp:11, glyph:"Α", icon:"bolt", fly:true,
   ability:{name:"Revoada em Bando", kind:"flockAttack", amount:4, desc:"3 ataques de 4 de dano, alvo a alvo, ignorando a DEF."},
   passive:{name:"Voo", desc:"Pode atacar direto a Glória."}, flavor:"Garras, asas e um apetite terrível."},
  {id:"cila", name:"Cila", tier:"Monstro", aff:"mar", role:"equilibrado", gender:"f", cost:6, atk:9, def:4, hp:15, glyph:"Σ", icon:"wave",
   ability:{name:"Entre Cila e Caríbdis", kind:"deathDragArm", amount:0, desc:"Após ativada, ao ser derrotada, a carta que a derrotou é engolida junto por Caríbdis e também é destruída."}, flavor:"Seis cabeças, doze patas, nenhum barco seguro."}
];
/* Sem personagem exclusivo da campanha: os 36 entram no duelo.
   A constante fica vazia para os textos/contagens antigos não quebrarem. */
var CAMPAIGN_CHARS = [];
/* count = cópias em cada baralho de duelo (a campanha usa 2 a menos de
   Ataque e de Habilidade — ver commandDeckCards). */
var COMMANDS = [
  {id:"ataque", name:"Ataque", cost:1, kind:"attack", bonus:0, hits:1, icon:"sword", count:8,
   desc:"Um personagem seu ataca um inimigo (ou a Glória, se o campo estiver livre)."},
  {id:"ataque-poderoso", name:"Ataque Poderoso", cost:2, kind:"attack", bonus:3, hits:1, icon:"flame", count:3,
   desc:"Um personagem seu ataca com +3 de ATQ neste ataque."},
  {id:"furia", name:"Fúria", cost:2, kind:"attack", bonus:0, hits:2, icon:"bolt", count:2,
   desc:"Um personagem seu ataca 2 vezes seguidas."},
  {id:"habilidade", name:"Habilidade", cost:1, kind:"ability", icon:"spark", count:6,
   desc:"Um personagem seu usa a habilidade dele."},
  {id:"escudo", name:"Escudo", cost:1, kind:"defense", amount:2, icon:"shield", count:1,
   desc:"Um personagem seu ganha +2 de DEF permanente."},
  {id:"contra", name:"Contra-ataque", cost:1, kind:"counter", amount:4, icon:"sword", count:2,
   desc:"Um personagem seu fica de guarda: ao ser atacado, revida uma única vez com 4 de dano e sai de guarda."},
  {id:"cura", name:"Cura dos Deuses", cost:2, kind:"heal", amount:6, icon:"heart", count:1,
   desc:"Um personagem seu cura 6 de vida."},
  {id:"inspirar", name:"Inspirar Tropas", cost:3, kind:"inspire", amount:1, icon:"spark", count:1,
   desc:"Todos os seus personagens ganham +1 de ATQ permanente e você compra 1 carta."},
  {id:"ressurreicao", name:"Ressurreição", cost:5, kind:"reviveMonster", icon:"moon", count:2,
   desc:"Traz um personagem do seu Submundo ao campo, com a vida cheia. Pode entrar por cima de uma carta sua em campo: ela vai para o Submundo no lugar. Custa só os 5 de Fé desta carta."},
  {id:"dissipar", name:"Dissipar o Campo", cost:1, kind:"clearScenario", icon:"spark", count:2,
   desc:"Retira o cenário ativo do campo. Sem cenário ativo, não pode ser usada."},
  {id:"bencao", name:"Bênção do Olimpo", cost:5, kind:"recoverActions", icon:"spark", count:2,
   desc:"Escolha quaisquer 2 cartas de ação do deck de ação e traga para a sua mão."},
  {id:"protecao", name:"Proteção do Olimpo", cost:3, kind:"gloriaShield", icon:"shield", count:2,
   desc:"Arma um escudo na sua Glória: o próximo dano direto nela é impedido e o escudo some."}
];
var SCENARIOS = [
  {id:"oceano", name:"Oceano", aff:"mar", cost:2, glyph:"Ω",
   desc:"Personagens do Mar ganham +3 ATQ e +3 Vida.", flavor:"Poseidon, Hidra, Tritão e Sereia nadam de braçada."},
  {id:"olimpo", name:"Tempestade do Olimpo", aff:"ceu", cost:2, glyph:"Ο",
   desc:"Personagens do Céu ganham +3 ATQ e +3 Vida.", flavor:"Zeus, Apolo, Hermes e Atlas sob as nuvens."},
  {id:"submundo-cen", name:"Submundo", aff:"submundo", cost:2, glyph:"Σ",
   desc:"Personagens do Submundo ganham +3 ATQ e +3 Vida.", flavor:"Hades, Cronos, Medusa e Cérbero em casa."},
  {id:"batalha", name:"Campo de Batalha", aff:"guerra", cost:2, glyph:"Π",
   desc:"Personagens da Guerra ganham +3 ATQ e +3 Vida.", flavor:"Ares, Atena e Hércules no elemento deles."},
  {id:"floresta", name:"Floresta Sagrada", aff:"natureza", cost:2, glyph:"Δ",
   desc:"Personagens da Natureza ganham +3 ATQ e +3 Vida.", flavor:"Gaia, Ártemis, Deméter e Dionísio entre as árvores."},
  {id:"etna", name:"Monte Etna", aff:"fogo", cost:2, glyph:"Α",
   desc:"Personagens do Fogo ganham +3 ATQ e +3 Vida.", flavor:"Hefesto, Prometeu e Quimera sobre a lava."}
];
var ALL_DEFS = {};
CHARACTERS.concat(CAMPAIGN_CHARS).forEach(function(c){ c.type="personagem"; ALL_DEFS[c.id]=c; });
COMMANDS.forEach(function(c){ c.type="comando"; ALL_DEFS[c.id]=c; });
SCENARIOS.forEach(function(c){ c.type="cenario"; ALL_DEFS[c.id]=c; });

var PARTY_CHOICES = ["hercules","atena","perseu","artemis","odisseu","poseidon","medusa","quiron"];
var NODES = [
  [{id:"entrada", name:"Entrada do Labirinto", tag:"Início", desc:"O grupo desce os degraus de mármore. A tocha de vocês é a única luz.", kind:"start"}],
  [
    {id:"costa", name:"Costa de Poseidon", tag:"Cenário: Oceano", desc:"Tritão e Sereia guardam a passagem alagada. Quem é do Mar fica mais forte aqui.", kind:"battle", scenario:"oceano", enemies:["tritao","sereia"]},
    {id:"floresta-no", name:"Floresta de Ártemis", tag:"Cenário: Floresta Sagrada", desc:"Um Sátiro e o Leão de Nemeia rondam entre as árvores.", kind:"battle", scenario:"floresta", enemies:["satiro","leao"]}
  ],
  [
    {id:"labirinto-no", name:"Coração do Labirinto", tag:"Cenário: Campo de Batalha", desc:"O Minotauro e a Esfinge esperam no centro do labirinto.", kind:"battle", scenario:"batalha", enemies:["minotauro","esfinge"]},
    {id:"etna-no", name:"Templo em Chamas", tag:"Cenário: Monte Etna", desc:"Quimera e Ciclope guardam a forja antiga de Hefesto.", kind:"battle", scenario:"etna", enemies:["quimera","ciclope"]},
    {id:"estige", name:"Margens do Estige", tag:"Cenário: Submundo", desc:"Cérbero e Medusa vigiam o rio dos mortos. Não olhem nos olhos dela.", kind:"battle", scenario:"submundo-cen", enemies:["cerbero","medusa"]}
  ],
  [
    {id:"santuario", name:"Santuário de Apolo", tag:"Descanso", desc:"Um altar de luz: o grupo cura as feridas e quem caiu se levanta.", kind:"rest"},
    {id:"olimpo-no", name:"Olimpo em Ruínas", tag:"Cenário: Tempestade do Olimpo", desc:"Harpias e um Pégaso selvagem defendem as ruínas sob a tempestade.", kind:"battle", scenario:"olimpo", enemies:["harpia","pegaso","harpia"]},
    {id:"cila-no", name:"Estreito de Cila", tag:"Cenário: Oceano", desc:"Cila e a Hidra bloqueiam a passagem pelo mar revolto.", kind:"battle", scenario:"oceano", enemies:["cila","hidra"]}
  ],
  [
    {id:"trono", name:"Trono de Cronos", tag:"Chefão final · Cenário: Submundo", desc:"Cronos, o Titã do Tempo, espera com Cérbero ao lado. Vençam e o labirinto se abre.", kind:"boss", scenario:"submundo-cen", enemies:["cronos","cerbero"]}
  ]
];

/* ================= ESTADO E AJUDANTES ================= */
var uidSeq = 1;
var G = null;              /* partida atual (duelo ou batalha da campanha) */
var campaign = null;       /* progresso da campanha */
var partyPicked = ["hercules","atena","perseu"];
var collectionFilter = "todos";
var collectionSearch = "";
var collectionReturn = "menu";
var lastFxScenario = undefined;
var chronicleSeen = 0;

function $(sel){ return document.querySelector(sel); }
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
/* Perfil do jogador: nome definido uma vez na tela inicial, salvo no
   aparelho (localStorage) e usado em qualquer sala/modo — online de
   3, online 1vs1 e duelo contra a máquina. Sem nome, vale o padrão
   (Jogador 1/2/3 ou Você/Amigo). O servidor sanitiza de novo ao
   entrar na sala; aqui é só para exibir e pré-preencher. */
function sanitizePlayerName(raw){
  var name = String(raw || "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/[<>&"'`]/g, "")
    .replace(/\s+/g, " ").trim();
  name = Array.from(name).slice(0, 16).join("").trim();
  var lower = name.toLowerCase();
  if(lower.indexOf("você") >= 0 || lower.indexOf("voce") >= 0 ||
     lower.indexOf("o oponente") >= 0) return "";
  return name;
}
function storedPlayerName(){
  try { return sanitizePlayerName(localStorage.getItem("panteao-player-name") || ""); }
  catch(e){ return ""; }
}
function savePlayerName(raw){
  var name = sanitizePlayerName(raw);
  try {
    if(name) localStorage.setItem("panteao-player-name", name);
    else localStorage.removeItem("panteao-player-name");
  } catch(e){}
  return name;
}
function shuffle(a){ for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
function wait(ms){ return new Promise(function(r){ setTimeout(r, ms); }); }
function defOf(inst){ return ALL_DEFS[inst.defId]; }
function makeCard(defId){
  var d = ALL_DEFS[defId];
  var inst = {uid: uidSeq++, defId: defId, type: d.type};
  if(d.type === "personagem"){
    inst.hp = d.hp; inst.atkBonus = 0; inst.defBonus = 0; inst.hpBonus = 0;
    inst.thorns = 0; inst.stunned = 0; inst.abilityUsed = false; inst.fallen = false;
    inst.cmdMarks = {}; /* comandos permanentes ativos neste personagem: {escudo: n, inspirar: n} */
    /* habilidade só vale após a carta de Habilidade: estados de prontidão/aura */
    inst.dodgeReady = false; inst.reflectReady = false; inst.sacrificeReady = false;
    inst.reviveReady = false; inst.deathDefReady = false; inst.deathDragReady = false;
    inst.scalingReady = false; inst.scalingCount = 0;
    inst.auraOn = false; inst.tickOn = false;
    /* Hades: hadesCount é o buff já aplicado (pontos da partida
       convertidos ao usar a habilidade); persiste fora de campo e
       não zera no resetCharState */
    inst.hadesCount = 0;
    inst.halvings = 0; inst.destroyed = false; inst.lastAttacker = null;
    inst.monsterTurns = 0; inst.abilityUsedBattle = false;
  }
  return inst;
}
function scenarioAff(){ return G && G.scenario ? defOf(G.scenario).aff : null; }
function isBuffed(inst){ return inst.type==="personagem" && scenarioAff() && defOf(inst).aff === scenarioAff(); }
function baseStat(inst, key){
  /* Hidra que voltou: atributos pela metade a cada retorno */
  var v = defOf(inst)[key];
  for(var i = 0; i < (inst.halvings || 0); i++) v = Math.floor(v / 2);
  return v;
}
function auraCount(inst, kind){
  var side = sideOf(inst);
  if(!side) return 0;
  return fieldChars(side).filter(function(c){
    return c.auraOn && defOf(c).ability.kind === kind && c.hp > 0 && !c.destroyed;
  }).length;
}
function effAtk(inst){
  var sea = defOf(inst).aff === "mar" ? 3 * auraCount(inst, "auraSea") : 0;
  var hades = inst.defId === "hades" ? (inst.hadesCount || 0) : 0;
  return baseStat(inst, "atk") + inst.atkBonus + (isBuffed(inst) ? 3 : 0) + sea + hades +
    5 * auraCount(inst, "mutualAttack"); /* Fúria do Deus da Guerra */
}
function effDef(inst){
  var sea = defOf(inst).aff === "mar" ? 3 * auraCount(inst, "auraSea") : 0;
  return baseStat(inst, "def") + inst.defBonus + 3 * auraCount(inst, "auraDef") + sea;
}
function effMaxHp(inst){
  var hades = inst.defId === "hades" ? (inst.hadesCount || 0) : 0;
  return baseStat(inst, "hp") + inst.hpBonus + (isBuffed(inst) ? 3 : 0) - hades;
}
function resetCharState(inst){
  /* volta do Submundo / nova batalha: limpa bônus e prontidões */
  inst.atkBonus = 0; inst.defBonus = 0; inst.hpBonus = 0;
  inst.thorns = 0; inst.stunned = 0; inst.abilityUsed = false; inst.fallen = false;
  inst.cmdMarks = {};
  inst.dodgeReady = false; inst.reflectReady = false; inst.sacrificeReady = false;
  inst.reviveReady = false; inst.deathDefReady = false; inst.deathDragReady = false;
  inst.scalingReady = false; inst.scalingCount = 0;
  inst.auraOn = false; inst.tickOn = false;
  inst.halvings = 0; inst.destroyed = false; inst.lastAttacker = null;
}
function armedLabels(inst){
  var out = [];
  if(inst.auraOn) out.push(defOf(inst).ability.name + " ativa");
  if(inst.tickOn) out.push(defOf(inst).ability.name + " ativa");
  if(inst.dodgeReady) out.push("Desvio pronto");
  if(inst.reflectReady) out.push("Astúcia pronta");
  if(inst.sacrificeReady) out.push("Pronto para se sacrificar");
  if(inst.reviveReady) out.push("Volta se cair");
  if(inst.deathDefReady) out.push("Pele pronta (+5 DEF ao cair)");
  if(inst.deathDragReady) out.push("Caríbdis à espera");
  if(inst.scalingReady) out.push("Força Bruta: +" + inst.scalingCount + " ATQ");
  if(inst.defId === "hades" && inst.hadesCount) out.push("Portões do Tártaro: +" + inst.hadesCount + " ATQ / −" + inst.hadesCount + " vida");
  if(inst.halvings) out.push("Cabeças cortadas ×" + inst.halvings);
  return out;
}
function allSides(){
  if(!G) return ["player","enemy"];
  if(G.sides) return G.sides.slice();
  return G.third ? ["player","enemy","third"] : ["player","enemy"];
}
function sideOf(inst){
  if(!G || !inst) return null;
  var sides = allSides();
  for(var i = 0; i < sides.length; i++)
    if(G[sides[i]] && G[sides[i]].field.indexOf(inst) >= 0) return sides[i];
  return null;
}
function fieldChars(side){ return G[side].field.filter(Boolean); }
function other(side){ return side === "player" ? "enemy" : "player"; }
/* Modo 3 jogadores (cada um por si): lados canônicos player/enemy/third.
   Um lado eliminado (Glória zerada) sai da ordem de turnos e de alvo. */
function isAliveSide(side){
  return !!(G && G[side] && !G[side].eliminated && G[side].gloria > 0);
}
function aliveSides(){ return allSides().filter(isAliveSide); }
function foesOf(side){ return aliveSides().filter(function(s){ return s !== side; }); }
function nextAliveSide(side){
  var sides = allSides(), at = sides.indexOf(side);
  for(var i = 1; i <= sides.length; i++){
    var s = sides[(at + i) % sides.length];
    if(isAliveSide(s)) return s;
  }
  return side;
}
/* Nome de exibição de um lado na crônica (HTML): nome do perfil já
   escapado — nome de jogador é texto, nunca código. */
function who(side){
  if(G && G.sideNames && G.sideNames[side]) return esc(G.sideNames[side]);
  return side === "player" ? "Você" : "O oponente";
}
function whoLower(side){
  if(G && G.sideNames && G.sideNames[side]) return esc(G.sideNames[side]);
  return side === "player" ? "você" : "o oponente";
}
function logMsg(html, cls){
  if(!G) return;
  G.logSeq = (G.logSeq || 0) + 1;
  G.log.unshift({html: html, cls: cls || ""});
  if(G.log.length > 40) G.log.pop();
}
function hint(html){ if(G) G.hint = html; }
function showScreen(id){
  var target = $("#" + id);
  /* Já está nesta tela (ex.: polling do online a cada 1,5s): não mexe
     em nada — era o scrollTo daqui que fazia a tela rolar sozinha
     durante a partida. Só rola pro topo numa troca de tela de verdade. */
  if(target.classList.contains("active")) return;
  document.querySelectorAll(".screen").forEach(function(s){ s.classList.remove("active"); });
  target.classList.add("active");
  document.body.classList.toggle("board-open", id === "screen-board");
  window.scrollTo(0, 0);
}
function spawnFloat(uid, text, cls){
  var el = document.querySelector('[data-uid="' + uid + '"]');
  if(!el) return;
  var f = document.createElement("span");
  f.className = "float-dmg " + (cls || "");
  f.textContent = text;
  el.appendChild(f);
  el.classList.add("shake");
  setTimeout(function(){ if(f.parentNode) f.parentNode.removeChild(f); el.classList.remove("shake"); }, 1200);
}
/* Posição de um elemento em relação ao tabuleiro (para animar mesmo
   depois do render que reconstrói as cartas, e mesmo se o alvo cair) */
function boardPoint(el){
  var wrap = document.getElementById("board-wrap");
  if(!el || !wrap) return null;
  var r = el.getBoundingClientRect(), w = wrap.getBoundingClientRect();
  return {x: r.left - w.left + r.width / 2, y: r.top - w.top + r.height / 2};
}
function cardEl(uid){ return document.querySelector('#board [data-uid="' + uid + '"]'); }
/* Número de dano flutuando na camada da frente: sobrevive ao render e
   aparece no impacto (delay), subindo e sumindo */
function spawnActionFloat(point, text, cls){
  var layer = document.getElementById("fx-action");
  if(!layer || !point) return;
  var f = document.createElement("span");
  f.className = "float-dmg big delayed " + (cls || "");
  f.textContent = text;
  f.style.left = point.x + "px";
  f.style.top = (point.y - 30) + "px";
  layer.appendChild(f);
  setTimeout(function(){ if(f.parentNode) f.parentNode.removeChild(f); }, 1600);
}
/* Avanço do atacante na direção do alvo (dx/dy capturados antes do dano) */
function lungeCard(uid, from, to){
  var el = cardEl(uid);
  if(!el || !from || !to) return;
  var dx = Math.max(-95, Math.min(95, (to.x - from.x) * 0.42));
  var dy = Math.max(-150, Math.min(150, (to.y - from.y) * 0.42));
  el.style.setProperty("--dx", dx + "px");
  el.style.setProperty("--dy", dy + "px");
  el.classList.remove("attack-lunge");
  void el.offsetWidth;
  el.classList.add("attack-lunge");
  setTimeout(function(){ el.classList.remove("attack-lunge"); }, 650);
}
function hitCard(uid){
  var el = cardEl(uid);
  if(!el) return;
  el.classList.remove("hit-shake");
  void el.offsetWidth;
  el.classList.add("hit-shake");
  setTimeout(function(){ el.classList.remove("hit-shake"); }, 800);
}
/* Brilho dourado da habilidade: clarão na tela + brilhos mágicos
   espalhados, mais concentrados ao redor de quem usou */
function abilityGlow(uid){
  var layer = document.getElementById("fx-ability");
  var wrap = document.getElementById("board-wrap");
  if(!layer || !wrap) return;
  var center = boardPoint(cardEl(uid));
  var w = wrap.clientWidth, h = wrap.clientHeight;
  var html = "";
  for(var i = 0; i < 22; i++){
    var near = center && i < 13;
    var x = near ? center.x + (Math.random() - 0.5) * 260 : Math.random() * w;
    var y = near ? center.y + (Math.random() - 0.5) * 300 : Math.random() * h * 0.85;
    var size = 5 + Math.random() * 8;
    html += '<span class="fx-spark" style="left:' + Math.max(0, Math.min(w - 10, x)) +
      'px;top:' + Math.max(0, Math.min(h - 10, y)) + 'px;width:' + size + 'px;height:' + size +
      'px;animation-delay:' + (Math.random() * 0.35).toFixed(2) + 's"></span>';
  }
  layer.innerHTML = html;
  layer.classList.remove("go");
  void layer.offsetWidth;
  layer.classList.add("go");
  setTimeout(function(){ layer.classList.remove("go"); layer.innerHTML = ""; }, 1100);
}
function spawnGloriaFloat(side, text, cls){
  var el = document.getElementById("gloria-" + side);
  if(!el) return;
  var f = document.createElement("span");
  f.className = "float-dmg " + (cls || "");
  f.textContent = text;
  el.appendChild(f);
  setTimeout(function(){ if(f.parentNode) f.parentNode.removeChild(f); }, 1200);
}

/* ================= HTML DAS CARTAS ================= */
function tierClass(d){
  if(d.type === "comando") return "type-comando";
  if(d.type === "cenario") return "type-cenario aff-" + d.aff;
  return "tier-" + d.tier.toLowerCase().replace("ã","a") + " aff-" + d.aff;
}
/* Comandos que estão "na carta" do personagem em campo, para a miniatura
   no canto inferior: aguardando alvo, de guarda (ativa quando atacado no
   turno do oponente), bônus permanentes e habilidade já usada no turno. */
var CMD_SHORT = {"ataque-poderoso":"Poderoso", "cura":"Cura", "inspirar":"Inspirar"};
function activeCommands(inst, side){
  var list = [];
  if(!inst || inst.type !== "personagem") return list;
  if(G && G.pending && G.pending.cmdId &&
     (G.pending.attacker === inst || G.pending.caster === inst)){
    list.push({id:G.pending.cmdId, cls:"pending", status:"aguardando alvo",
      detail:"aguardando a escolha do alvo"});
  }
  if(inst.thorns > 0){
    list.push({id:"contra", cls:"guard", status:"revida " + inst.thorns,
      detail:"de guarda: revida uma única vez com " + inst.thorns + " de dano quando for atacado e sai de guarda (sem ele, não há revide)"});
  }
  var marks = inst.cmdMarks || {};
  if(marks.escudo){
    list.push({id:"escudo", cls:"", count:marks.escudo, status:"+" + (2 * marks.escudo) + " DEF",
      detail:"+" + (2 * marks.escudo) + " de DEF permanente"});
  }
  if(marks.inspirar){
    list.push({id:"inspirar", cls:"", count:marks.inspirar, status:"+" + marks.inspirar + " ATQ",
      detail:"+" + marks.inspirar + " de ATQ permanente"});
  }
  if(inst.abilityUsed && !(G && G.mode === "campaign" && side === "enemy") &&
     !(G && G.pending && G.pending.caster === inst && G.pending.cmdId === "habilidade")){
    list.push({id:"habilidade", cls:"used", status:"já usada",
      detail:"habilidade já usada neste turno"});
  }
  return list;
}
/* Artes refeitas dos quatro titãs ganharam nome novo (-v2) para o
   aparelho não servir a arte antiga guardada no cache da URL velha. */
var ART_V2 = {gaia:1, cronos:1, atlas:1, prometeu:1};
function artSrc(id){
  return "assets/cards/" + id + (ART_V2[id] ? "-v2" : "") + ".webp";
}
function cmdFanHTML(list){
  if(!list.length) return "";
  var active = list.filter(function(c){ return c.cls !== "used"; }).length;
  var label = active ? (active > 1 ? "Comandos ativos" : "Comando ativo") : "Comando usado";
  var shown = list.slice(0, 3);
  var extra = list.slice(3);
  var html = '<span class="cmd-fan" aria-hidden="true">' +
    '<span class="cmd-fan-label">' + ICONS.crossed + label + '</span>';
  shown.forEach(function(c){
    var d = ALL_DEFS[c.id];
    html += '<span class="cmd-mini' + (c.cls ? " " + c.cls : "") + '" title="' +
      esc(d.name + " — " + c.detail) + '">' +
      '<img src="' + artSrc(c.id) + '" alt="" loading="lazy" decoding="async">' +
      '<span class="cmd-mini-name">' + esc(CMD_SHORT[c.id] || d.name) + '</span>' +
      '<span class="cmd-mini-status">' + esc(c.status) + '</span>' +
      (c.count > 1 ? '<span class="cmd-count">×' + c.count + '</span>' : '') +
      '</span>';
  });
  if(extra.length){
    html += '<span class="cmd-more" title="' + esc(extra.map(function(c){
      return ALL_DEFS[c.id].name + " — " + c.detail;
    }).join("; ")) + '">+' + extra.length + '</span>';
  }
  return html + '</span>';
}
function cardHTML(inst, opts){
  opts = opts || {};
  var d = defOf(inst);
  var cls = "card " + tierClass(d);
  if(opts.selected) cls += " selected";
  if(opts.targetable) cls += " targetable";
  if(opts.allyTarget) cls += " ally-target";
  if(opts.unaffordable) cls += " unaffordable";
  if(inst.type === "personagem" && inst.stunned > 0 && opts.inField) cls += " stunned";
  if(opts.inField) cls += " in-field";
  /* live: valores atuais em campo (buffs, dano) sem esconder a habilidade —
     usado no detalhe aberto ao tocar na carta do tabuleiro */
  var live = !!(opts.inField || opts.live);
  var badgeItems = "";
  if(d.type === "personagem" && d.role){
    var roleLabel = d.role === "tanque" ? "Tanque" : d.role === "atacante" ? "Atacante" : "Equilibrado";
    badgeItems += '<span class="badge role-' + d.role + '">' + roleLabel + '</span>';
  }
  if(d.type === "personagem" && d.fly) badgeItems += '<span class="badge">Voa</span>';
  if(live && inst.type === "personagem"){
    if(isBuffed(inst)) badgeItems += '<span class="badge buff">Cenário +3/+3</span>';
    if(auraCount(inst, "auraDef") > 0) badgeItems += '<span class="badge buff">Estratégia +' + (3 * auraCount(inst, "auraDef")) + ' DEF</span>';
    if(d.aff === "mar" && auraCount(inst, "auraSea") > 0) badgeItems += '<span class="badge buff">Maré +' + (3 * auraCount(inst, "auraSea")) + '/+' + (3 * auraCount(inst, "auraSea")) + '</span>';
    if(auraCount(inst, "auraHalve") > 0) badgeItems += '<span class="badge buff">Mãe Terra: dano ÷2</span>';
    armedLabels(inst).forEach(function(t){ badgeItems += '<span class="badge armed">' + esc(t) + '</span>'; });
  }
  var badges = badgeItems
    ? '<div class="badges">' + badgeItems + '</div>'
    : (opts.inField ? '<div class="badges" aria-hidden="true"></div>' : '');
  var cmdList = (opts.inField && inst.type === "personagem") ? activeCommands(inst, opts.side) : [];
  var typeLine, body, statsAria = "";
  if(d.type === "personagem"){
    /* o ponto vai preso ao primeiro rótulo: na carta estreita a linha
       quebra entre os dois rótulos, nunca deixando o ponto sozinho */
    typeLine = '<span class="ctype-part">' + ICONS[TIER_ICON[d.tier]] + esc(d.tier) +
      '<span class="dot">·</span></span>' +
      '<span class="ctype-part">' + ICONS[AFF[d.aff].icon] + esc(AFF[d.aff].label) + '</span>';
    body = '<div class="ability"><b>' + esc(d.ability.name) + ':</b> ' + esc(d.ability.desc) + '</div>';
    if(d.passive) body += '<div class="ability"><b>' + esc(d.passive.name) + ' (passiva):</b> ' + esc(d.passive.desc) + '</div>';
    if(d.flavor) body += '<div class="flavor">' + esc(d.flavor) + '</div>';
    var atk = live ? effAtk(inst) : d.atk;
    var df = live ? effDef(inst) : d.def;
    var hp = live ? inst.hp : d.hp;
    var maxHp = live ? effMaxHp(inst) : d.hp;
    statsAria = ". ATQ " + atk + ", DEF " + df + ", Vida " + hp + (live ? " de " + maxHp : "");
    body += '<div class="stats">' +
      '<span class="stat' + (live && atk > d.atk ? " buffed" : "") + '" title="ATQ ' + atk + '">' + ICONS.crossed + atk + '</span>' +
      '<span class="stat' + (live && df > d.def ? " buffed" : "") + '" title="DEF ' + df + '">' + ICONS.shield + df + '</span>' +
      '<span class="stat' + (live && hp < maxHp ? " hurt" : (live && maxHp > d.hp ? " buffed" : "")) + '" title="Vida ' + hp + (live ? "/" + maxHp : "") + '">' + ICONS.heart + hp + (live ? '<span class="hp-max">/' + maxHp + '</span>' : "") + '</span>' +
      '</div>';
  } else if(d.type === "comando"){
    typeLine = '<span class="ctype-part">' + ICONS.crossed + "Comando</span>";
    body = '<div class="ability">' + esc(d.desc) + '</div>';
  } else {
    typeLine = '<span class="ctype-part">' + ICONS.landscape + "Cenário" +
      '<span class="dot">·</span></span>' +
      '<span class="ctype-part">' + ICONS[AFF[d.aff].icon] + esc(AFF[d.aff].label) + '</span>';
    body = '<div class="ability">' + esc(d.desc) + '</div>';
    if(d.flavor) body += '<div class="flavor">' + esc(d.flavor) + '</div>';
  }
  var nameCls = d.name.length <= 7 ? "" :
    d.name.length <= 9 ? " name-long" :
    d.name.length <= 13 ? " name-xlong" :
    d.name.length <= 16 ? " name-xxlong" : " name-xxxlong";
  var inner =
    '<div class="cost" title="Custo em Fé" aria-label="Custa ' + d.cost + ' de Fé">' + ICONS.star4 +
      '<span class="cost-num">' + d.cost + '</span><span class="cost-fe">FÉ</span></div>' +
    '<div class="cname' + nameCls + '"><span>' + esc(d.name) + '</span></div>' +
    '<div class="ctype">' + typeLine + '</div>' +
    badges +
    '<div class="art"><img src="' + artSrc(d.id) + '" alt="Ilustração de ' + esc(d.name) +
      ' em tinta e aquarela sobre pergaminho"' +
      (opts.eager ? ' loading="eager" fetchpriority="high"' : ' loading="lazy"') +
      ' decoding="async"></div>' +
    body +
    cmdFanHTML(cmdList);
  var attrs = 'class="' + cls + '" data-uid="' + inst.uid + '"';
  if(opts.action) attrs += ' data-action="' + opts.action + '"';
  if(opts.handIdx !== undefined) attrs += ' data-hand="' + opts.handIdx + '"';
  if(opts.side) attrs += ' data-side="' + opts.side + '" data-slot="' + opts.slot + '"';
  if(opts.defId) attrs += ' data-def="' + opts.defId + '"';
  if(opts.button){
    var aria = d.name + statsAria;
    if(opts.ariaSuffix) aria += ". " + opts.ariaSuffix;
    if(d.type === "personagem" && d.role) aria += ". Papel: " + d.role;
    if(live && inst.type === "personagem" && armedLabels(inst).length)
      aria += ". " + armedLabels(inst).join("; ");
    if(cmdList.length){
      aria += ". Comandos na carta: " + cmdList.map(function(c){
        return ALL_DEFS[c.id].name + " (" + c.detail + ")";
      }).join("; ");
    }
    return '<button type="button" ' + attrs + ' aria-label="' + esc(aria) + '">' + inner + '</button>';
  }
  return '<div ' + attrs + '>' + inner + '</div>';
}
function inspectDef(defId){
  var d = ALL_DEFS[defId];
  var el = $("#inspector");
  if(!el || !d) return;
  var extra = "";
  if(d.type === "personagem") extra = " " + (d.role || "") + " · " + (d.gender === "f" ? "fêmea" : "macho") + " · ATQ " + d.atk + " · DEF " + d.def + " · Vida " + d.hp + ". Habilidade <b>" + esc(d.ability.name) + "</b>: " + esc(d.ability.desc) +
    (d.passive ? " <b>" + esc(d.passive.name) + " (passiva)</b>: " + esc(d.passive.desc) : "");
  else extra = " " + esc(d.desc);
  el.innerHTML = "<b>" + esc(d.name) + "</b> — " +
    (d.type === "personagem" ? d.tier + " de " + AFF[d.aff].label : d.type === "comando" ? "carta de Comando" : "carta de Cenário (" + AFF[d.aff].label + ")") +
    ", custa " + d.cost + " de Fé." + extra;
}

/* ================= RENDER DO TABULEIRO ================= */
function feOrbsHTML(p){
  var total = Math.max(p.maxFe, p.fe);
  var s = '<span class="fe-label">Fé ' + p.fe + "/" + p.maxFe + (p.fe > p.maxFe ? " (acima do limite!)" : "") + '</span><span class="fe-orbs" aria-hidden="true">';
  for(var i = 0; i < total; i++)
    s += '<span class="fe-orb' + (i < p.fe ? (i >= p.maxFe ? " on over" : " on") : "") + '"></span>';
  return s + "</span>";
}
/* Revoada em Bando em escolha de alvo: pendente de habilidade da Harpia
   com os ataques que ainda faltam. Começada (carta de Habilidade já
   gasta), ela não cancela nem deixa encerrar o turno no meio. */
function flockPending(pend){
  return !!(pend && pend.type === "ability-target" && pend.caster &&
    defOf(pend.caster).ability.kind === "flockAttack");
}
function flockInProgress(){
  return !!(G && flockPending(G.pending) &&
    (G.pending.handIdx === null || G.pending.handIdx === undefined));
}
function flockHint(pend){
  var hitNo = 4 - (pend.flockHitsLeft || 3);
  return "<b>Revoada em Bando:</b> ataque <b>" + hitNo + " de 3</b> (4 de dano) — " +
    "toque num inimigo" +
    (G.mode === "duel" || G.mode === "ffa" ? " ou direto na barra de <b>Glória</b> de um oponente" : "") +
    ". Pode repetir o mesmo alvo ou trocar." +
    (pend.handIdx === null || pend.handIdx === undefined
      ? " Termine os ataques para continuar."
      : " Cancelar não gasta nada.");
}
function playerBarHTML(side){
  var p = G[side];
  var isEnemy = side !== "player";
  var eliminated = !!p.eliminated;
  var flockTarget = isEnemy && !eliminated && (G.mode === "duel" || G.mode === "ffa") && flockPending(G.pending);
  var mountTarget = isEnemy && !eliminated && G.pending && G.pending.type === "mount-gloria";
  var abilityGloriaTarget = isEnemy && !eliminated && G.pending &&
    G.pending.type === "ability-target" && G.pending.caster &&
    (defOf(G.pending.caster).ability.kind === "damageOne" ||
     defOf(G.pending.caster).ability.kind === "tripleAttack") &&
    fieldChars(side).length === 0;
  var directTarget = isEnemy && !eliminated && G.pending &&
    ((G.pending.type === "attack" && canAttackGloria(G.pending.attacker, side)) || flockTarget || mountTarget || abilityGloriaTarget);
  var name = isEnemy ? ((G.sideNames && G.sideNames[side]) || G.enemyName)
    : (G.mode === "campaign" ? "Seu grupo"
      : (G.sideNames && G.sideNames[side]) ? "Você (" + G.sideNames[side] + ")" : "Você");
  var sub = eliminated ? "Eliminado"
    : isEnemy ? (G.mode === "ffa" ? (G.turn === side ? "Turno dele" : "Oponente") : G.enemySub)
    : (G.mode === "campaign" ? "3 heróis, um destino" : "Seu panteão");
  var gloriaHTML = "";
  if(G.mode === "duel" || G.mode === "ffa"){
    var pct = Math.max(0, Math.round(p.gloria / p.maxGloria * 100));
    gloriaHTML = '<span class="gloria" id="gloria-' + side + '" style="position:relative">' + ICONS.heart + Math.max(0, p.gloria) +
      (p.gloriaShield ? ' <span title="Proteção do Olimpo armada: o próximo dano direto na Glória é impedido" style="color:#ffd97a">' + ICONS.shield + '</span>' : '') +
      ' <span style="font-size:.8rem;letter-spacing:.08em">GLÓRIA</span></span>' +
      '<span class="gloria-bar"><span class="gloria-fill" style="display:block;width:' + pct + '%"></span></span>';
  }
  var resources = (G.mode === "campaign" && isEnemy) ? "" :
    feOrbsHTML(p) +
    '<span class="deck-info"><span>Baralho: ' + p.deck.length + '</span>' +
    (isEnemy ? '<span>Mão: ' + p.hand.length + ' cartas</span>' : '') +
    '<span>Submundo: ' + (p.submundo ? p.submundo.length : 0) + '</span>' +
    '</span>';
  return '<div class="player-bar' + (directTarget ? " enemy-targetable" : "") +
    (eliminated ? " eliminated" : "") + (G.turn === side && !G.over ? " turn-now" : "") + '"' +
    (directTarget ? ' data-action="attack-gloria" data-side="' + side + '" role="button" tabindex="0" aria-label="' +
      (mountTarget ? "Atacar a Glória de " + esc(name) + " com a Montaria Alada"
        : flockTarget ? "Atacar a Glória de " + esc(name) + " com a Revoada em Bando, ataque " +
        (4 - (G.pending.flockHitsLeft || 3)) + " de 3"
        : "Atacar a Glória de " + esc(name)) + '"' : "") + '>' +
    '<span><span class="who">' + esc(name) + '</span> <span class="sub">' + esc(sub) + '</span></span>' +
    gloriaHTML + resources + '</div>';
}
function fieldHTML(side){
  var p = G[side];
  var html = '<div class="field">';
  for(var i = 0; i < 3; i++){
    var inst = p.field[i];
    if(!inst){
      /* espaço livre só convida a invocar se a Fé cobre o custo —
         nunca um clique que só responde "Fé insuficiente" */
      var summonable = side === "player" && G.selectedHand !== null &&
        defOf(G.player.hand[G.selectedHand]).type === "personagem" &&
        defOf(G.player.hand[G.selectedHand]).cost <= G.player.fe &&
        G.turn === "player" && !G.busy;
      html += '<div class="slot' + (summonable ? " summonable" : "") + '"' +
        (summonable ? ' data-action="summon-slot" data-slot="' + i + '" role="button" tabindex="0"' : "") +
        '>Espaço livre</div>';
    } else {
      var pend = G.pending;
      var targetable = pend && side !== "player" && !G[side].eliminated &&
        ((pend.type === "attack") ||
        (pend.type === "ability-target" && pend.targetSide !== "ally"));
      /* Montaria Alada: quem pode montar é outro aliado, não o próprio
         Pégaso nem aliado atordoado (atordoado não age) */
      var mountPick = pend && pend.type === "ability-target" && pend.caster &&
        defOf(pend.caster).ability.kind === "mountAlly";
      var abilityAlly = pend && pend.type === "ability-target" && side === "player" &&
        (pend.targetSide === "any" || pend.targetSide === "ally") &&
        !(mountPick && (inst === pend.caster || inst.stunned > 0));
      var sacrificeTarget = side === "player" && G.selectedHand !== null && !G.pending &&
        G.turn === "player" && !G.busy &&
        defOf(G.player.hand[G.selectedHand]).type === "personagem";
      /* Ressurreição já escolheu quem volta: tocar numa carta sua em
         campo arma a troca (ela sai para o Submundo, a outra entra) */
      var ressTarget = side === "player" && pend &&
        (pend.type === "ressurreicao-place" || pend.type === "ressurreicao-confirm") &&
        G.turn === "player" && !G.busy;
      var allyTarget = abilityAlly || sacrificeTarget || ressTarget || (side === "player" && G.selectedHand !== null &&
        defOf(G.player.hand[G.selectedHand]).type === "comando" &&
        defOf(G.player.hand[G.selectedHand]).kind !== "inspire" && !G.pending);
      /* Sacrifício grátis sem substituir: com nada escolhido, tocar na
         carta sua abre ela inteira com o botão de sacrificar */
      var canFreeSac = side === "player" && !G.pending && G.selectedHand === null &&
        G.turn === "player" && !G.busy && !G.over;
      var freeSacArmed = side === "player" && pend && pend.type === "sacrifice-free" &&
        pend.slot === i && pend.uid === inst.uid;
      html += '<div>' + cardHTML(inst, {
        inField: true, button: true, action: "field-card", side: side, slot: i,
        targetable: !!targetable, allyTarget: !!allyTarget,
        ariaSuffix: flockPending(pend) && targetable ? "Toque para este ser o alvo do ataque " +
            (4 - (pend.flockHitsLeft || 3)) + " de 3 da Revoada em Bando" :
          mountPick && abilityAlly ? "Toque para o Pégaso levar este aliado para atacar a Glória direto" :
          targetable || abilityAlly ? "Alvo escolhido ao tocar" :
          ressTarget ? "Toque para trocar esta carta pela que volta do Submundo: ela vai para o seu Submundo no lugar" :
          sacrificeTarget ? "Toque para sacrificar esta carta e colocar a escolhida no lugar dela" :
          allyTarget ? "Recebe o comando escolhido ao tocar" :
          canFreeSac ? "Toque para ver a carta completa ou sacrificar ela para o Submundo de graça" :
          "Toque para ver a carta completa, com a habilidade",
        selected: G.pending && (G.pending.attacker === inst || G.pending.caster === inst ||
          (G.pending.type === "ressurreicao-confirm" && side === "player" && G.pending.slot === i) ||
          freeSacArmed)
      });
      if(G.mode === "campaign" && side === "enemy"){
        html += '<div class="intent">' + esc(monsterIntent(inst)) + '</div>';
      }
      html += '</div>';
    }
  }
  return html + '</div>';
}
function monsterIntent(inst){
  if(inst.stunned > 0) return "Atordoado — não age neste turno";
  var alive = fieldChars("player");
  if(!alive.length) return "";
  if(monsterWillUseAbility(inst))
    return "Vai ativar " + defOf(inst).ability.name;
  var target = alive.slice().sort(function(a,b){ return a.hp - b.hp; })[0];
  var extra = inst.tickOn ? " (" + defOf(inst).ability.name + " ativa)" : "";
  return "Vai atacar " + defOf(target).name + extra;
}
function centerHTML(){
  var scen = G.scenario
    ? '<div class="scen-mini">' + cardHTML(G.scenario, {
        button: true, action: "scenario-card",
        ariaSuffix: "Cenário ativo. Toque para ver a carta completa"
      }) + '</div>'
    : '<div class="scen-mini"><div class="slot" style="min-height:104px">Sem cenário<br>o campo está neutro</div></div>';
  var turnLabel = G.over ? "Partida encerrada"
    : G.turn === "player" ? "Seu turno · Rodada " + G.round
    : G.mode === "ffa" ? "Turno de " + esc((G.sideNames && G.sideNames[G.turn]) || "oponente") + " · Rodada " + G.round
    : (G.mode === "campaign" ? "Turno dos monstros" : "Turno do oponente");
  var scenText = G.scenario
    ? "Cenário ativo: <b>" + esc(defOf(G.scenario).name) + "</b>. " + esc(defOf(G.scenario).desc) + " Vale para todos os lados."
    : "Jogue uma carta de Cenário para mudar o campo e bufar quem combina com ele.";
  return '<div class="center-strip">' + scen +
    '<div class="center-info"><div class="turn-label">' + turnLabel + '</div><p>' + scenText + '</p></div></div>';
}
function submundoHTML(){
  function pile(side, title, sub){
    var cards = G[side].submundo || [];
    /* Hades escolhe nos DOIS Submundos; Ressurreição só no próprio,
       qualquer personagem dele. */
    var pickingHades = !!(G.pending && G.pending.type === "ability-submundo");
    var pickingRess = side === "player" && G.pending && G.pending.type === "command-submundo";
    var inner = cards.length ? '<div class="submundo-cards">' + cards.map(function(inst){
      var d = defOf(inst);
      var picking = pickingHades || pickingRess;
      return '<button type="button" class="sub-mini' + (picking ? " pickable" : "") + '"' +
        ' data-action="' + (picking ? "submundo-pick" : "submundo-card") + '" data-def="' + d.id +
        '" data-uid="' + inst.uid + '" data-side="' + side + '" aria-label="' + esc(d.name) + ' no Submundo' +
        (picking ? ". Toque para trazer de volta ao campo" : ". Toque para ver a carta") + '">' +
        '<img src="' + artSrc(d.id) + '" alt="" loading="lazy" decoding="async">' +
        '<span class="sub-mini-name">' + esc(d.name) + '</span></button>';
    }).join("") + '</div>'
      : '<div class="submundo-empty">Nenhuma carta derrotada ainda.</div>';
    return '<div class="submundo-pile"><div class="submundo-head">' + ICONS.moon + esc(title) +
      '<span class="submundo-count" title="' + cards.length + (cards.length === 1 ? " carta" : " cartas") + ' no Submundo">' + cards.length + '</span></div>' +
      '<p class="submundo-sub">' + (pickingHades
        ? "Hades pode trazer desta pilha também: toque numa carta para ela voltar ao seu campo, com a vida cheia."
        : pickingRess
          ? (fieldChars("player").length >= 3
            ? "Ressurreição: toque em qualquer carta sua para ela voltar com a vida cheia por cima de uma carta do seu campo — depois você escolhe qual sai para o Submundo. Só custa os 5 de Fé da Ressurreição."
            : "Ressurreição: toque em qualquer carta sua para ela voltar ao campo, com a vida cheia — só custa os 5 de Fé da Ressurreição. Com espaço livre, entra direto ou trocando com uma carta sua em campo.")
          : sub) + '</p>' + inner + '</div>';
  }
  var ownPile = pile("player", "Seu Submundo", G.mode === "campaign"
    ? "Monstros derrotados vão para o Submundo rival; herói do grupo sacrificado vem para cá e fica caído até ser revivido, igual a quem cai em batalha."
    : "Suas cartas derrotadas. Hades pode trazer uma de volta daqui ou de qualquer Submundo rival; Ressurreição traz qualquer carta sua daqui por 5 de Fé, mesmo com o campo cheio, trocando com uma carta sua em campo.");
  var rivalPiles = allSides().filter(function(sd){ return sd !== "player"; }).map(function(sd){
    var nm = (G.sideNames && G.sideNames[sd]) || "oponente";
    return pile(sd, G.mode === "ffa" ? "Submundo de " + nm : "Submundo rival",
      G[sd].eliminated ? esc(nm) + " foi eliminado: as cartas dele saíram da partida."
        : "Cartas de " + esc(nm) + " derrotadas em batalha.");
  }).join("");
  var rivalPile = rivalPiles;
  /* Escolhendo monstro da Ressurreição, o seu Submundo vem primeiro —
     no celular as pilhas empilham e o alvo não pode ficar abaixo da dobra */
  var pickingRess = !!(G.pending && G.pending.type === "command-submundo");
  /* Bênção do Olimpo: escolha livre no deck de ação inteiro (catálogo
     completo de comandos, pode repetir a mesma carta duas vezes).
     Não passa mais pelo Submundo. */
  if(G.pending && G.pending.type === "bencao-pick"){
    var picks = G.pending.picks || [];
    var chips = picks.map(function(id, i){
      return '<button type="button" class="btn secondary" data-action="bencao-unpick" data-idx="' + i +
        '" style="padding:4px 10px;font-size:.82rem">' + esc(ALL_DEFS[id].name) + ' ✕</button>';
    }).join("");
    var rows = COMMANDS.map(function(c){
      var n = picks.filter(function(id){ return id === c.id; }).length;
      return '<button type="button" data-action="bencao-pick-card" data-def="' + c.id + '"' +
        ' style="display:flex;gap:10px;align-items:center;width:100%;text-align:left;padding:7px 9px;' +
        'border:2px solid ' + (n ? "#ffd97a" : "rgba(196,182,240,.45)") + ';border-radius:10px;' +
        'background:rgba(20,14,44,.65);color:#f6f1de;cursor:pointer">' +
        '<img src="' + artSrc(c.id) + '" alt="" loading="lazy" decoding="async"' +
        ' style="width:40px;height:50px;object-fit:cover;object-position:50% 30%;border-radius:6px;flex:none">' +
        '<span style="flex:1;min-width:0"><b>' + esc(c.name) + '</b> · ' + c.cost + ' Fé' +
        (n ? ' · <b style="color:#ffd97a">×' + n + ' escolhida' + (n > 1 ? "s" : "") + '</b>' : "") +
        '<br><span style="font-size:.8rem;opacity:.85">' + esc(c.desc) + '</span></span></button>';
    }).join("");
    return '<div style="padding:4px 2px 10px">' +
      '<p class="submundo-sub"><b>Bênção do Olimpo</b> (5 Fé): escolha <b>2 cartas de ação</b> do deck de ação inteiro — pode repetir a mesma. (' +
      picks.length + '/2 escolhidas) Cancelar não gasta nada.</p>' +
      (chips ? '<div style="display:flex;gap:6px;flex-wrap:wrap;padding:8px 0 2px">' + chips + '</div>' : "") +
      '<div style="display:flex;flex-direction:column;gap:7px;padding-top:8px">' + rows + '</div>' +
      '<div style="display:flex;gap:8px;justify-content:center;padding:12px 0 4px">' +
      '<button class="btn" data-action="bencao-confirm"' + (picks.length === 2 ? "" : " disabled") +
      '>Trazer as 2 cartas para a mão (5 Fé)</button>' +
      '<button class="btn secondary" data-action="cancel">Cancelar</button></div></div>';
  }
  return '<div class="submundo-strip">' +
    (pickingRess ? ownPile + rivalPile : rivalPile + ownPile) +
    '</div>';
}
function handHTML(){
  var p = G.player;
  function card(entry){
    return cardHTML(entry.inst, {
      button: true, action: "hand-card", handIdx: entry.idx,
      selected: G.selectedHand === entry.idx,
      unaffordable: defOf(entry.inst).cost > p.fe
    });
  }
  /* Campanha: a mão só tem comandos e cenários, continua numa grade só. */
  if(G.mode !== "duel" && G.mode !== "ffa"){
    var html = '<div class="hand-zone"><div class="hand-title"><h3 class="cinzel">Sua mão</h3>' +
      '<span>Clique numa carta para usar. Comandos são jogados sobre um personagem seu.</span></div><div class="hand">';
    if(!p.hand.length) html += '<p style="color:var(--board-muted)">Mão vazia. Encerre o turno para comprar mais cartas.</p>';
    p.hand.forEach(function(inst, i){ html += card({inst: inst, idx: i}); });
    return html + '</div></div>';
  }
  /* Duelo: mão separada em dois lados — personagens de um lado,
     cartas de ação (ataque, defesa, habilidade e cenário) do outro.
     Os índices originais da mão são preservados em cada carta. */
  var characters = [], actions = [];
  p.hand.forEach(function(inst, i){
    var entry = {inst: inst, idx: i};
    if(defOf(inst).type === "personagem") characters.push(entry);
    else actions.push(entry);
  });
  /* dentro do lado de ação, comandos vêm antes dos cenários */
  actions.sort(function(a, b){
    var rank = function(e){ return defOf(e.inst).type === "comando" ? 0 : 1; };
    return rank(a) - rank(b);
  });
  function side(cls, icon, title, sub, entries, emptyText){
    var count = entries.length + (entries.length === 1 ? " carta" : " cartas");
    return '<div class="hand-side ' + cls + '">' +
      '<div class="hand-side-head">' + icon + '<h4>' + title + '</h4>' +
      '<span class="hand-count">' + count + '</span></div>' +
      '<p class="hand-side-sub">' + sub + '</p>' +
      (entries.length
        ? '<div class="hand">' + entries.map(card).join("") + '</div>'
        : '<div class="hand-empty">' + emptyText + '</div>') +
      '</div>';
  }
  return '<div class="hand-zone"><div class="hand-title"><h3 class="cinzel">Sua mão</h3>' +
    '<span>Cartas compradas separadas em dois lados: personagens de um lado, ações do outro. Clique numa carta para usar.</span></div>' +
    '<div class="hand-split">' +
    side("characters", ICONS.shield, "Personagens",
      "Deuses, titãs, heróis e monstros. Clique para invocar no campo.",
      characters,
      "Nenhum personagem na mão.<br>Compre cartas encerrando o turno ou trocando uma carta de ação.") +
    side("actions", ICONS.sword, "Cartas de ação",
      "Ataque, defesa e habilidade para comandar seus personagens — e cenários para mudar o campo.",
      actions,
      "Nenhuma carta de ação na mão.<br>Sem comando, seus personagens não atacam nem usam habilidades.") +
    '</div></div>';
}
/* Escolha da Ressurreição depois de pegar a carta no Submundo: a barra
   fica logo abaixo do seu campo. Com espaço, trazer direto é um toque;
   tocar numa carta sua em campo arma a troca (obrigatória se o campo
   estiver cheio). Cancelar em qualquer etapa não gasta carta nem Fé. */
function ressurreicaoBarHTML(){
  var pend = G.pending;
  if(!pend || (pend.type !== "ressurreicao-place" && pend.type !== "ressurreicao-confirm") ||
     G.turn !== "player" || G.busy || G.over) return "";
  var picked = (G.player.submundo || []).filter(function(c){ return c.uid === pend.pickedUid; })[0];
  if(!picked) return "";
  var pickedName = esc(defOf(picked).name);
  var text, btns;
  if(pend.type === "ressurreicao-confirm"){
    var victim = G.player.field[pend.slot];
    if(!victim) return "";
    text = "Trocar <b>" + esc(defOf(victim).name) + "</b> (vai para o seu Submundo) por <b>" +
      pickedName + "</b>, com a vida cheia, por só <b>5 de Fé</b>?";
    btns = '<button class="btn" data-action="ressurreicao-confirm">Confirmar troca (5 Fé)</button>' +
      '<button class="btn secondary" data-action="ressurreicao-back">Voltar</button>' +
      '<button class="btn secondary" data-action="cancel">Cancelar</button>';
  } else if(fieldChars("player").length >= 3){
    text = "<b>" + pickedName + "</b> volta com a vida cheia por <b>5 de Fé</b>. Seu campo está cheio: " +
      "toque na carta sua em campo que sai para o Submundo no lugar dela.";
    btns = '<button class="btn secondary" data-action="ressurreicao-repick">Escolher outra carta</button>' +
      '<button class="btn secondary" data-action="cancel">Cancelar</button>';
  } else {
    text = "<b>" + pickedName + "</b> volta com a vida cheia por <b>5 de Fé</b>. " +
      "Traga direto ou toque numa carta sua em campo para trocar ela por " + pickedName + ".";
    btns = '<button class="btn" data-action="ressurreicao-direct">Trazer ' + pickedName + ' direto (5 Fé)</button>' +
      '<button class="btn secondary" data-action="ressurreicao-repick">Escolher outra carta</button>' +
      '<button class="btn secondary" data-action="cancel">Cancelar</button>';
  }
  return '<div class="action-bar has-primary ress-bar"><div class="hint">' + text + '</div>' + btns + '</div>';
}
/* Confirmação do sacrifício grátis: barra logo abaixo do seu campo,
   igual à da Ressurreição, para não sacrificar sem querer no celular.
   Cancelar não gasta nada; tocar em outra carta sua troca quem sai. */
function sacrificeFreeBarHTML(){
  var pend = G.pending;
  if(!pend || pend.type !== "sacrifice-free" ||
     G.turn !== "player" || G.busy || G.over) return "";
  var victim = G.player.field[pend.slot];
  if(!victim || victim.uid !== pend.uid) return "";
  var name = esc(defOf(victim).name);
  var text = "Sacrificar <b>" + name + "</b>? Ela sai de campo direto para o <b>seu Submundo</b>, " +
    "<b>grátis</b> (sem custo de Fé), sem disparar habilidade de queda, liberando o espaço." +
    (G.mode === "campaign" ? " Na campanha, ela fica <b>caída</b> até ser revivida." : "");
  var btns = '<button class="btn danger" data-action="sacrifice-free-confirm">Sacrificar ' + name + ' (grátis)</button>' +
    '<button class="btn secondary" data-action="cancel">Cancelar</button>';
  return '<div class="action-bar has-primary ress-bar sac-bar"><div class="hint">' + text + '</div>' + btns + '</div>';
}
function actionBarHTML(){
  var btns = "", hasPrimary = false;
  var sel = G.selectedHand !== null ? G.player.hand[G.selectedHand] : null;
  if(G.pending && G.pending.type === "sacrifice" && G.turn === "player" && !G.busy && !G.over){
    var sacD = defOf(G.player.hand[G.pending.handIdx]);
    var victimD = defOf(G.player.field[G.pending.slot]);
    hasPrimary = true; btns += '<button class="btn" data-action="sacrifice-confirm">Sacrificar ' + esc(victimD.name) +
      ' e invocar ' + esc(sacD.name) + ' (' + sacD.cost + ' Fé)</button>';
  }
  if(sel && !G.pending && G.turn === "player" && !G.busy && !G.over){
    var d = defOf(sel);
    /* sem Fé pro custo, nada de botão Invocar que só bloqueia:
       sobra "Trocar esta carta" */
    if(d.type === "personagem" && fieldChars("player").length < 3 && d.cost <= G.player.fe){ hasPrimary = true; btns += '<button class="btn" data-action="summon-auto">Invocar ' + esc(d.name) + ' (' + d.cost + ' Fé)</button>'; }
    if(d.type === "cenario"){ hasPrimary = true; btns += '<button class="btn" data-action="play-scenario">Ativar cenário (' + d.cost + ' Fé)</button>'; }
    if(d.type === "comando" && d.kind === "inspire"){ hasPrimary = true; btns += '<button class="btn" data-action="play-inspire">Usar comando (' + d.cost + ' Fé)</button>'; }
    if(d.type === "comando" && d.kind === "reviveMonster"){ hasPrimary = true; btns += '<button class="btn" data-action="play-ressurreicao">Usar Ressurreição (' + d.cost + ' Fé)</button>'; }
    if(d.type === "comando" && d.kind === "clearScenario"){ hasPrimary = true; btns += '<button class="btn" data-action="play-dissipar">Dissipar cenário (' + d.cost + ' Fé)</button>'; }
    if(d.type === "comando" && d.kind === "recoverActions"){ hasPrimary = true; btns += '<button class="btn" data-action="play-bencao">Usar Bênção do Olimpo (' + d.cost + ' Fé)</button>'; }
    if(d.type === "comando" && d.kind === "gloriaShield"){ hasPrimary = true; btns += '<button class="btn" data-action="play-protecao">Armar Proteção do Olimpo (' + d.cost + ' Fé)</button>'; }
    if(!G.swapped) btns += '<button class="btn secondary" data-action="swap-card">Trocar esta carta</button>';
    btns += '<button class="btn secondary" data-action="cancel">Cancelar</button>';
  }
  /* Na escolha da Ressurreição e no sacrifício grátis o Cancelar fica
     na barra deles, sob o campo */
  if(G.pending && G.pending.type !== "ressurreicao-place" && G.pending.type !== "ressurreicao-confirm" &&
     G.pending.type !== "sacrifice-free" && !flockInProgress())
    btns += '<button class="btn secondary" data-action="cancel">Cancelar</button>';
  var endDisabled = G.turn !== "player" || G.busy || G.over;
  btns += '<button class="btn danger" data-action="end-turn"' + (endDisabled ? " disabled" : "") + '>Encerrar turno</button>';
  return '<div class="action-bar' + (hasPrimary ? ' has-primary' : '') + '"><div class="hint">' + G.hint + '</div>' + btns + '</div>';
}

/* ================= SOM: TRILHA, AMBIÊNCIA E EFEITOS =================
   Tudo sintetizado na hora com WebAudio, sem arquivo externo: uma trilha
   épica baixa em loop, clima de exército espartano marchando — percussão
   de guerra pesada e marcada com batidas de escudo, cordas graves tensas
   em ostinato, coro masculino grave em uníssono, metais e lira
   pontuando. O andamento, a intensidade e a ambiência mudam conforme o
   cenário ativo — ondas no Oceano, chuva constante e cheia com
   trovões graves rolando ao fundo na Tempestade do Olimpo (sem chiado
   agudo nem estalo, em loop só enquanto o cenário estiver ativo e
   parando junto quando o campo muda), no Submundo a marcha some de
   vez e entra o lamento de Orfeu, bem baixo, só como fundo distante:
   lira grave e arrastada com eco, notas tristes em registro baixo e
   espaçadas, andamento bem lento, nenhuma percussão, coro grave e
   distante e sinos abafados e sussurros ao fundo;
   a marcha
   mais densa no Campo de Batalha, pássaros e vento nas folhas na
   Floresta Sagrada, lava borbulhando e estrondos no Monte Etna. Sem
   cenário, toca o tema que o Mateus mandou (assets/tema-sem-cenario.mp3)
   em loop com crossfade, bem baixinho; ao entrar um cenário ele sai
   e entra o clima sintetizado daquele cenário, e ao retirar o
   cenário o tema volta de onde estava. Efeitos curtos de carta jogada, ataque,
   habilidade, troca de cenário, vitória e derrota saem pelo mesmo botão
   de som. O áudio só nasce num toque do jogador (regra do navegador):
   ao entrar na partida. */
var SOUND = {
  on: true, ctx: null, master: null, music: null, amb: null, sfx: null, echo: null, lament: null,
  noise: null, rainNoise: null, brownNoise: null,
  playing: false, scenario: null, timer: null, themeEls: null, themeIdx: 0, themeTimer: null, themeFade: null,
  step: 0, bar: 0, nextTime: 0, ambNodes: null, ambScenario: undefined,
  fileBuffers: {}, fileLoading: {}
};
/* Efeitos curtos em arquivo (sons aprovados pelo Mateus), tocados pelo
   mesmo barramento/master do resto: botão desligado silencia tudo. */
var SFX_FILES = {
  gloria:    {src: "assets/dano-gloria.mp3", vol: 0.8},     /* crítico RPG: dano direto na Glória */
  carta:     {src: "assets/dano-carta.mp3", vol: 0.85},     /* "aute" grave: dano em carta */
  habilidade:{src: "assets/habilidade-coro.mp3", vol: 0.65} /* coro "ooooh" grave curto */
};
/* Camadas naturais por cenário (arquivos leves em loop com crossfade
   embutido), por cima da marcha sintetizada e em fundo baixo:
   floresta/oceano/etna ~4 dB abaixo da trilha; na Tempestade os
   trovões naturais marcados (estalo domado) com a chuva sintetizada;
   no Campo de Batalha os tambores naturais na frente (~5 dB acima)
   e a marcha sintetizada baixa atrás. No Submundo a camada é a
   própria música do cenário (lira do Orfeu em arquivo, loop
   baixo); o tema sem cenário continua como estava. */
var NATURAL_LAYERS = {
  floresta: {src: "assets/camada-floresta.mp3", vol: 0.13},
  oceano:   {src: "assets/camada-oceano.mp3", vol: 0.12},
  etna:     {src: "assets/camada-etna.mp3", vol: 0.16},
  olimpo:   {src: "assets/camada-tempestade.mp3", vol: 0.24},
  batalha:  {src: "assets/camada-batalha.mp3", vol: 0.32},
  /* Submundo: a música completa do Orfeu aprovada pelo Mateus
     (lira grave, uma oitava abaixo, escura e suave), em loop
     baixo com crossfade na emenda, no lugar do lamento
     sintetizado. Nome novo (v1) pra não servir cache antigo. */
  "submundo-cen": {src: "assets/submundo-orfeu-v1.mp3", vol: 0.16}
};
function loadAudioFile(src){
  if(SOUND.fileBuffers[src]) return Promise.resolve(SOUND.fileBuffers[src]);
  if(SOUND.fileLoading[src]) return SOUND.fileLoading[src];
  if(!SOUND.ctx || typeof fetch === "undefined") return Promise.resolve(null);
  SOUND.fileLoading[src] = fetch(src).then(function(r){
    if(!r.ok) throw new Error("audio " + r.status);
    return r.arrayBuffer();
  }).then(function(buf){
    return SOUND.ctx.decodeAudioData(buf);
  }).then(function(decoded){
    SOUND.fileBuffers[src] = decoded;
    return decoded;
  }).catch(function(){ return null; });
  return SOUND.fileLoading[src];
}
function playSfxFile(key){
  var cfg = SFX_FILES[key];
  if(!cfg || !SOUND.on) return;
  if(!SOUND.ctx) ensureAudio();
  if(!SOUND.ctx) return;
  if(SOUND.ctx.state === "suspended") SOUND.ctx.resume().catch(function(){});
  loadAudioFile(cfg.src).then(function(buffer){
    if(!buffer || !SOUND.on || !SOUND.ctx) return;
    var src = SOUND.ctx.createBufferSource();
    src.buffer = buffer;
    var g = SOUND.ctx.createGain(); g.gain.value = cfg.vol;
    src.connect(g); g.connect(SOUND.sfx);
    src.start();
  });
}
function preloadSfxFiles(){
  Object.keys(SFX_FILES).forEach(function(k){ loadAudioFile(SFX_FILES[k].src); });
}
var ICON_SOUND_ON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z" fill="currentColor" stroke="none"/><path d="M15 9.2a4.2 4.2 0 0 1 0 5.6M17.6 6.6a8 8 0 0 1 0 10.8"/></svg>';
var ICON_SOUND_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z" fill="currentColor" stroke="none"/><path d="M15.5 9.5l5 5M20.5 9.5l-5 5"/></svg>';
function currentScenarioId(){ return G && G.scenario ? G.scenario.defId : null; }
function syncSoundButtons(){
  document.querySelectorAll(".sound-toggle").forEach(function(b){
    b.innerHTML = (SOUND.on ? ICON_SOUND_ON : ICON_SOUND_OFF) +
      "<span>" + (SOUND.on ? "Som ligado" : "Som desligado") + "</span>";
    b.setAttribute("aria-pressed", SOUND.on ? "true" : "false");
    b.setAttribute("aria-label", SOUND.on ? "Desligar o som do jogo" : "Ligar o som do jogo");
  });
}
/* ruído colorido sem emenda: o ruído branco passa por um filtro
   passa-baixas simples e a cauda é cruzada com a cabeça (crossfade
   de 1s), então o loop fecha sem clique nem salto. a maior = mais
   presença de médios (chuva); a menor = só o peso grave (trovão).
   É o que tira o chiado: quase nada sobra nos agudos. */
function makeColoredNoise(ctx, seconds, a, passes){
  var len = Math.floor(ctx.sampleRate * seconds);
  var fade = Math.min(len, ctx.sampleRate);
  var raw = new Float32Array(len + fade);
  for(var i = 0; i < raw.length; i++) raw[i] = Math.random() * 2 - 1;
  for(var p = 0; p < passes; p++){
    var y = raw[0];
    for(var j = 0; j < raw.length; j++){ y += a * (raw[j] - y); raw[j] = y; }
  }
  var buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  var data = buffer.getChannelData(0);
  var peak = 0;
  for(var k = 0; k < len; k++){
    if(k < fade){
      var w = k / fade * Math.PI / 2;
      data[k] = raw[k] * Math.sin(w) + raw[len + k] * Math.cos(w);
    } else data[k] = raw[k];
    peak = Math.max(peak, Math.abs(data[k]));
  }
  if(peak > 0) for(var m = 0; m < len; m++) data[m] = data[m] / peak * 0.9;
  return buffer;
}
function ensureAudio(){
  if(SOUND.ctx){
    if(SOUND.ctx.state === "suspended") SOUND.ctx.resume();
    return true;
  }
  var AC = window.AudioContext || window.webkitAudioContext;
  if(!AC) return false;
  try{
    var ctx = new AC();
    var comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -20; comp.ratio.value = 8;
    comp.connect(ctx.destination);
    SOUND.master = ctx.createGain(); SOUND.master.gain.value = 0.9;
    SOUND.master.connect(comp);
    SOUND.music = ctx.createGain(); SOUND.music.gain.value = 0.8;
    SOUND.music.connect(SOUND.master);
    /* barramento do lamento do Submundo: nasce mudo e só abre (devagar)
       enquanto o cenário Submundo estiver ativo; ao trocar o campo ele
       fecha e leva junto a cauda das notas e o eco, sem vazar pra
       trilha seguinte. Os volumes das notas já são bem baixos — isto
       aqui é só a comporta de entrada e saída. */
    SOUND.lament = ctx.createGain(); SOUND.lament.gain.value = 0;
    SOUND.lament.connect(SOUND.music);
    /* eco de caverna: só a lira do Submundo alimenta este barramento —
       repetições cada vez mais abafadas, como som rebatendo na pedra */
    SOUND.echo = ctx.createGain();
    var echoDelay = ctx.createDelay(1.2); echoDelay.delayTime.value = 0.52;
    var echoDamp = ctx.createBiquadFilter();
    echoDamp.type = "lowpass"; echoDamp.frequency.value = 880;
    var echoFb = ctx.createGain(); echoFb.gain.value = 0.26;
    var echoWet = ctx.createGain(); echoWet.gain.value = 0.3;
    SOUND.echo.connect(echoDelay); echoDelay.connect(echoDamp);
    echoDamp.connect(echoFb); echoFb.connect(echoDelay);
    echoDamp.connect(echoWet); echoWet.connect(SOUND.lament);
    SOUND.amb = ctx.createGain(); SOUND.amb.gain.value = 0.9;
    SOUND.amb.connect(SOUND.master);
    SOUND.sfx = ctx.createGain(); SOUND.sfx.gain.value = 0.95;
    SOUND.sfx.connect(SOUND.master);
    var len = ctx.sampleRate * 2;
    SOUND.noise = ctx.createBuffer(1, len, ctx.sampleRate);
    var data = SOUND.noise.getChannelData(0);
    for(var i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    /* chuva cheia e trovão grave da Tempestade do Olimpo */
    SOUND.rainNoise = makeColoredNoise(ctx, 4, 0.22, 2);
    SOUND.brownNoise = makeColoredNoise(ctx, 4, 0.035, 2);
    SOUND.ctx = ctx;
    if(ctx.state === "suspended") ctx.resume();
    preloadSfxFiles();
    return true;
  }catch(e){ return false; }
}
function mtof(m){ return 440 * Math.pow(2, (m - 69) / 12); }
/* lira: corda dedilhada, ataque rápido e cauda longa */
function pluck(midi, t, vol, dur){
  var ctx = SOUND.ctx; if(!ctx) return;
  var g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t + (dur || 1.4));
  var f = ctx.createBiquadFilter();
  f.type = "lowpass"; f.frequency.value = 2600;
  var o1 = ctx.createOscillator(); o1.type = "triangle"; o1.frequency.value = mtof(midi);
  var o2 = ctx.createOscillator(); o2.type = "sine"; o2.frequency.value = mtof(midi + 12);
  var g2 = ctx.createGain(); g2.gain.value = 0.32;
  o1.connect(f); o2.connect(g2); g2.connect(f); f.connect(g); g.connect(SOUND.music);
  o1.start(t); o2.start(t); o1.stop(t + (dur || 1.4) + 0.05); o2.stop(t + (dur || 1.4) + 0.05);
}
/* lira de Orfeu, só no Submundo: corda grave tocada com a ponta do
   dedo, ataque macio, cauda longa que escurece e eco de caverna por
   trás. Só fundamental e uma oitava bem suave — nada de parcial
   agudo nem timbre estranho — e sai pelo barramento do lamento,
   que só abre enquanto o cenário estiver ativo. */
function orpheusPluck(midi, t, vol, dur){
  var ctx = SOUND.ctx; if(!ctx) return;
  dur = dur || 4.6;
  var g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.022);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  var f = ctx.createBiquadFilter(); f.type = "lowpass";
  f.frequency.setValueAtTime(1120, t);
  f.frequency.exponentialRampToValueAtTime(460, t + dur);
  f.connect(g); g.connect(SOUND.lament || SOUND.music);
  if(SOUND.echo){
    var send = ctx.createGain(); send.gain.value = 0.45;
    g.connect(send); send.connect(SOUND.echo);
  }
  [[0, "triangle", 1], [0, "sine", 0.55], [12, "sine", 0.13]]
    .forEach(function(part){
      var o = ctx.createOscillator(); o.type = part[1];
      o.frequency.value = mtof(midi + part[0]);
      var og = ctx.createGain(); og.gain.value = part[2];
      o.connect(og); og.connect(f);
      o.start(t); o.stop(t + dur + 0.05);
    });
}
/* coro grave e distante do Submundo: vozes bem longe, só o corpo
   grave de um "ô" abafado, entrando e saindo devagar — nada de
   canto solo nem de agudo. Sai pelo barramento do lamento. */
function distantChoir(midi, t, vol, dur){
  var ctx = SOUND.ctx; if(!ctx) return;
  var out = ctx.createGain();
  var atk = Math.min(2.2, dur * 0.3);
  out.gain.setValueAtTime(0, t);
  out.gain.linearRampToValueAtTime(vol, t + atk);
  out.gain.setValueAtTime(vol, t + Math.max(atk, dur - 2.4));
  out.gain.linearRampToValueAtTime(0, t + dur);
  out.connect(SOUND.lament || SOUND.music);
  var paths = [];
  [[300, 0.9], [580, 0.34]].forEach(function(formant){
    var f = ctx.createBiquadFilter(); f.type = "bandpass";
    f.frequency.value = formant[0]; f.Q.value = 1.0;
    var fg = ctx.createGain(); fg.gain.value = formant[1];
    f.connect(fg); fg.connect(out);
    paths.push(f);
  });
  var body = ctx.createBiquadFilter(); body.type = "lowpass";
  body.frequency.value = 430;
  var bg = ctx.createGain(); bg.gain.value = 0.4;
  body.connect(bg); bg.connect(out);
  paths.push(body);
  [-8, -2, 5].forEach(function(cents){
    var o = ctx.createOscillator(); o.type = "sawtooth";
    o.frequency.value = mtof(midi); o.detune.value = cents;
    var og = ctx.createGain(); og.gain.value = 0.3;
    o.connect(og);
    paths.forEach(function(f){ og.connect(f); });
    o.start(t); o.stop(t + dur + 0.05);
  });
}
/* flauta: sopro suave com vibrato */
function fluteNote(midi, t, vol, dur){
  var ctx = SOUND.ctx; if(!ctx) return;
  var o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = mtof(midi);
  var vib = ctx.createOscillator(); vib.frequency.value = 5.1;
  var vibG = ctx.createGain(); vibG.gain.value = 3.4;
  vib.connect(vibG); vibG.connect(o.frequency);
  var g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + Math.min(0.16, dur * 0.3));
  g.gain.setValueAtTime(vol, t + Math.max(0.16, dur - 0.22));
  g.gain.linearRampToValueAtTime(0, t + dur);
  o.connect(g); g.connect(SOUND.music);
  o.start(t); vib.start(t); o.stop(t + dur + 0.05); vib.stop(t + dur + 0.05);
}

/* tambor de guerra pesado: pele grave que despenca, corpo e tapa de pele */
function drumHit(t, vol, pitch){
  var ctx = SOUND.ctx; if(!ctx) return;
  var o = ctx.createOscillator(); o.type = "sine";
  o.frequency.setValueAtTime(pitch || 132, t);
  o.frequency.exponentialRampToValueAtTime(44, t + 0.3);
  var g = ctx.createGain();
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.58);
  o.connect(g); g.connect(SOUND.music);
  o.start(t); o.stop(t + 0.65);
  var o2 = ctx.createOscillator(); o2.type = "triangle";
  o2.frequency.setValueAtTime((pitch || 132) * 1.98, t);
  o2.frequency.exponentialRampToValueAtTime(88, t + 0.16);
  var g2 = ctx.createGain();
  g2.gain.setValueAtTime(vol * 0.34, t);
  g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
  o2.connect(g2); g2.connect(SOUND.music);
  o2.start(t); o2.stop(t + 0.26);
  noiseHit(t, 0.16, "lowpass", 980, 230, vol * 0.3, 0.6, 0.004, SOUND.music);
}
/* lança batendo no escudo: clang metálico curto sobre a marcha */
function shieldHit(t, vol, dest){
  var ctx = SOUND.ctx; if(!ctx) return;
  var out = dest || SOUND.music;
  noiseHit(t, 0.14, "bandpass", 2650, 1750, vol, 1.6, 0.003, out);
  [1244, 1866, 2489].forEach(function(freq, i){
    var o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = freq;
    var g = ctx.createGain();
    g.gain.setValueAtTime(vol * [0.5, 0.3, 0.16][i], t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3 - i * 0.06);
    o.connect(g); g.connect(out);
    o.start(t); o.stop(t + 0.34);
  });
}
/* cordas graves: duas serras desafinadas sob filtro fechado.
   sustain=false é a arcada curta do ostinato; true, o colchão do compasso */
function bowedStrings(midi, t, vol, dur, sustain){
  var ctx = SOUND.ctx; if(!ctx) return;
  var f = ctx.createBiquadFilter(); f.type = "lowpass"; f.Q.value = 0.8;
  f.frequency.setValueAtTime(sustain ? 460 : 940, t);
  f.frequency.exponentialRampToValueAtTime(sustain ? 720 : 480, t + dur);
  var g = ctx.createGain();
  var atk = sustain ? Math.min(0.55, dur * 0.3) : 0.028;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + atk);
  if(sustain){
    g.gain.setValueAtTime(vol, t + Math.max(atk, dur - 0.5));
    g.gain.linearRampToValueAtTime(0, t + dur);
  } else {
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  }
  f.connect(g); g.connect(SOUND.music);
  [-7, 6].forEach(function(cents){
    var o = ctx.createOscillator(); o.type = "sawtooth";
    o.frequency.value = mtof(midi); o.detune.value = cents;
    var og = ctx.createGain(); og.gain.value = 0.5;
    o.connect(og); og.connect(f);
    o.start(t); o.stop(t + dur + 0.05);
  });
  var sub = ctx.createOscillator(); sub.type = "sine";
  sub.frequency.value = mtof(midi - 12);
  var sg = ctx.createGain(); sg.gain.value = sustain ? 0.55 : 0.4;
  sub.connect(sg); sg.connect(f);
  sub.start(t); sub.stop(t + dur + 0.05);
}
/* coro masculino grave em uníssono: quatro vozes desafinadas passando
   pelos formantes de um "ô" sustentado, com vibrato lento */
function choirNote(midi, t, vol, dur){
  var ctx = SOUND.ctx; if(!ctx) return;
  var out = ctx.createGain();
  var atk = Math.min(0.75, dur * 0.28);
  out.gain.setValueAtTime(0, t);
  out.gain.linearRampToValueAtTime(vol, t + atk);
  out.gain.setValueAtTime(vol, t + Math.max(atk, dur - 0.65));
  out.gain.linearRampToValueAtTime(0, t + dur);
  out.connect(SOUND.music);
  var paths = [];
  [[420, 0.95], [820, 0.48], [1180, 0.24]].forEach(function(formant){
    var f = ctx.createBiquadFilter(); f.type = "bandpass";
    f.frequency.value = formant[0]; f.Q.value = 1.15;
    var fg = ctx.createGain(); fg.gain.value = formant[1];
    f.connect(fg); fg.connect(out);
    paths.push(f);
  });
  var body = ctx.createBiquadFilter(); body.type = "lowpass";
  body.frequency.value = 520;
  var bg = ctx.createGain(); bg.gain.value = 0.34;
  body.connect(bg); bg.connect(out);
  paths.push(body);
  var vib = ctx.createOscillator(); vib.frequency.value = 4.6;
  var vibG = ctx.createGain(); vibG.gain.value = mtof(midi) * 0.0045;
  vib.connect(vibG);
  [-10, -3, 4, 11].forEach(function(cents){
    var o = ctx.createOscillator(); o.type = "sawtooth";
    o.frequency.value = mtof(midi); o.detune.value = cents;
    vibG.connect(o.frequency);
    var og = ctx.createGain(); og.gain.value = 0.26;
    o.connect(og);
    paths.forEach(function(f){ og.connect(f); });
    o.start(t); o.stop(t + dur + 0.05);
  });
  vib.start(t); vib.stop(t + dur + 0.05);
}
/* metal grave de guerra: ataque que abre o filtro e assenta */
function brassNote(midi, t, vol, dur){
  var ctx = SOUND.ctx; if(!ctx) return;
  var f = ctx.createBiquadFilter(); f.type = "lowpass"; f.Q.value = 0.9;
  f.frequency.setValueAtTime(360, t);
  f.frequency.exponentialRampToValueAtTime(1450, t + 0.14);
  f.frequency.exponentialRampToValueAtTime(560, t + dur);
  var g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.09);
  g.gain.setValueAtTime(vol, t + Math.max(0.09, dur - 0.35));
  g.gain.linearRampToValueAtTime(0, t + dur);
  f.connect(g); g.connect(SOUND.music);
  [-4, 5].forEach(function(cents){
    var o = ctx.createOscillator(); o.type = "sawtooth";
    o.frequency.value = mtof(midi); o.detune.value = cents;
    var og = ctx.createGain(); og.gain.value = 0.5;
    o.connect(og); og.connect(f);
    o.start(t); o.stop(t + dur + 0.05);
  });
  var sub = ctx.createOscillator(); sub.type = "square";
  sub.frequency.value = mtof(midi - 12);
  var sg = ctx.createGain(); sg.gain.value = 0.16;
  sub.connect(sg); sg.connect(f);
  sub.start(t); sub.stop(t + dur + 0.05);
}
/* ruído filtrado: ondas, chuva, vento, sussurros, espada, papel */
function noiseHit(t, dur, type, f0, f1, vol, q, attack, dest){
  var ctx = SOUND.ctx; if(!ctx) return;
  var src = ctx.createBufferSource(); src.buffer = SOUND.noise; src.loop = true;
  src.playbackRate.value = 0.85 + Math.random() * 0.3;
  var f = ctx.createBiquadFilter(); f.type = type; f.Q.value = q || 0.7;
  f.frequency.setValueAtTime(f0, t);
  f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
  var g = ctx.createGain();
  var atk = attack === undefined ? 0.03 : attack;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + atk);
  g.gain.setValueAtTime(vol, t + Math.max(atk, dur - dur * 0.45));
  g.gain.linearRampToValueAtTime(0, t + dur);
  src.connect(f); f.connect(g); g.connect(dest || SOUND.amb);
  src.start(t); src.stop(t + dur + 0.05);
}
/* sino abafado do Submundo */
function bellNote(midi, t, vol, dest){
  var ctx = SOUND.ctx; if(!ctx) return;
  var f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 850;
  f.connect(dest || SOUND.amb);
  [1, 2.02, 2.74, 4.07].forEach(function(mult, i){
    var o = ctx.createOscillator(); o.type = "sine";
    o.frequency.value = mtof(midi) * mult;
    var g = ctx.createGain();
    var v = vol * [1, 0.5, 0.24, 0.1][i];
    g.gain.setValueAtTime(v, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 3.2 - i * 0.55);
    o.connect(g); g.connect(f);
    o.start(t); o.stop(t + 3.3);
  });
}
/* trovão distante rolando: só o peso grave do ruído marrom sob dois
   passa-baixas fechados, subindo devagar em ondas (sem estalo e sem
   nada nos agudos) e demorando a sumir, como trovão longe na chuva.
   Sai pelo dest da ambiência, então some junto quando o campo muda. */
function thunderHit(t, vol, dest){
  var ctx = SOUND.ctx; if(!ctx) return;
  var dur = 5 + Math.random() * 3;
  var src = ctx.createBufferSource();
  src.buffer = SOUND.brownNoise || SOUND.noise; src.loop = true;
  src.playbackRate.value = 0.65 + Math.random() * 0.35;
  var f = ctx.createBiquadFilter(); f.type = "lowpass"; f.Q.value = 0.4;
  f.frequency.setValueAtTime(175 + Math.random() * 45, t);
  f.frequency.exponentialRampToValueAtTime(46, t + dur);
  var f2 = ctx.createBiquadFilter(); f2.type = "lowpass";
  f2.frequency.value = 240; f2.Q.value = 0.5;
  var g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol * 0.5, t + dur * 0.16);
  g.gain.linearRampToValueAtTime(vol * 0.34, t + dur * 0.34);
  g.gain.linearRampToValueAtTime(vol, t + dur * 0.52);
  g.gain.linearRampToValueAtTime(vol * 0.42, t + dur * 0.74);
  g.gain.linearRampToValueAtTime(0, t + dur);
  src.connect(f); f.connect(f2); f2.connect(g); g.connect(dest || SOUND.amb);
  src.start(t); src.stop(t + dur + 0.05);
  /* o fundo que se sente mais do que se ouve */
  var o = ctx.createOscillator(); o.type = "sine";
  o.frequency.setValueAtTime(44, t);
  o.frequency.exponentialRampToValueAtTime(30, t + dur * 0.85);
  var og = ctx.createGain();
  og.gain.setValueAtTime(0, t);
  og.gain.linearRampToValueAtTime(vol * 0.16, t + dur * 0.3);
  og.gain.linearRampToValueAtTime(0, t + dur * 0.85);
  o.connect(og); og.connect(dest || SOUND.amb);
  o.start(t); o.stop(t + dur);
}
function birdChirps(t){
  var ctx = SOUND.ctx; if(!ctx) return;
  var n = 2 + Math.floor(Math.random() * 3);
  for(var i = 0; i < n; i++){
    var at = t + i * (0.16 + Math.random() * 0.1);
    var o = ctx.createOscillator(); o.type = "sine";
    var f0 = 2300 + Math.random() * 900;
    o.frequency.setValueAtTime(f0, at);
    o.frequency.exponentialRampToValueAtTime(f0 * (1.25 + Math.random() * 0.3), at + 0.07);
    o.frequency.exponentialRampToValueAtTime(f0 * 0.92, at + 0.13);
    var g = ctx.createGain();
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(0.016, at + 0.02);
    g.gain.linearRampToValueAtTime(0, at + 0.14);
    o.connect(g); g.connect(SOUND.amb);
    o.start(at); o.stop(at + 0.18);
  }
}
function bubbleBlip(t){
  var ctx = SOUND.ctx; if(!ctx) return;
  var o = ctx.createOscillator(); o.type = "sine";
  o.frequency.setValueAtTime(240 + Math.random() * 160, t);
  o.frequency.exponentialRampToValueAtTime(72, t + 0.16);
  var g = ctx.createGain();
  g.gain.setValueAtTime(0.02, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
  o.connect(g); g.connect(SOUND.amb);
  o.start(t); o.stop(t + 0.24);
}
function warHorn(t){
  brassNote(50, t, 0.034, 1.7);
  brassNote(57, t + 0.04, 0.024, 1.6);
}
/* ---------- ambiência contínua de cada cenário ---------- */
function stopAmbience(){
  if(!SOUND.ambNodes) return;
  var nodes = SOUND.ambNodes;
  SOUND.ambNodes = null;
  /* nenhum trovão novo depois que o campo muda */
  if(nodes.timer){ clearTimeout(nodes.timer); nodes.timer = null; }
  var t = SOUND.ctx.currentTime;
  nodes.out.gain.cancelScheduledValues(t);
  nodes.out.gain.setValueAtTime(nodes.out.gain.value, t);
  nodes.out.gain.linearRampToValueAtTime(0, t + 1.3);
  setTimeout(function(){
    nodes.sources.forEach(function(s){ try{ s.stop(); }catch(e){} });
    try{ nodes.out.disconnect(); }catch(e){}
  }, 1500);
}
function startAmbience(scen){
  if(!SOUND.ctx) return;
  stopAmbience();
  SOUND.ambScenario = scen;
  var ctx = SOUND.ctx;
  var out = ctx.createGain();
  out.gain.setValueAtTime(0, ctx.currentTime);
  out.gain.linearRampToValueAtTime(1, ctx.currentTime + 1.6);
  out.connect(SOUND.amb);
  var sources = [];
  function noiseLayer(type, freq, q, base, lfoRate, lfoAmt, buffer, rate, pan, steep){
    var src = ctx.createBufferSource();
    src.buffer = buffer || SOUND.noise; src.loop = true;
    if(rate) src.playbackRate.value = rate;
    var f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    var g = ctx.createGain(); g.gain.value = base;
    var dest = out;
    if(pan && ctx.createStereoPanner){
      var panner = ctx.createStereoPanner(); panner.pan.value = pan;
      panner.connect(out); dest = panner;
    }
    src.connect(f);
    if(steep){ /* segundo passa-baixas em série: corta o resto do chiado */
      var f2 = ctx.createBiquadFilter(); f2.type = "lowpass";
      f2.frequency.value = freq * 1.15; f2.Q.value = 0.5;
      f.connect(f2); f2.connect(g);
    } else f.connect(g);
    g.connect(dest);
    src.start(); sources.push(src);
    if(lfoRate){
      var lfo = ctx.createOscillator(); lfo.frequency.value = lfoRate;
      var lg = ctx.createGain(); lg.gain.value = lfoAmt;
      lfo.connect(lg); lg.connect(g.gain);
      lfo.start(); sources.push(lfo);
    }
  }
  function drone(freq, vol){
    var o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = freq;
    var g = ctx.createGain(); g.gain.value = vol;
    o.connect(g); g.connect(out);
    o.start(); sources.push(o);
  }
  switch(scen){
    case "oceano": /* ondas indo e voltando */
      noiseLayer("lowpass", 430, 0.5, 0.03, 0.07, 0.02);
      noiseLayer("bandpass", 920, 0.6, 0.007, 0.11, 0.005);
      break;
    case "olimpo":
      /* Tempestade do Olimpo: chuva natural, constante e cheia, em
         loop só enquanto a carta estiver ativada. Três camadas do
         ruído colorido (sem agudos, nada de chiado) em velocidades e
         lados diferentes, respirando bem de leve pra não ficar
         mecânico; o peso grave vem da camada marrom por baixo. Os
         trovões rolando ao fundo entram pelo agendador logo abaixo. */
      noiseLayer("lowpass", 1250, 0.4, 0.062, 0.07, 0.007, SOUND.rainNoise, 1.0, -0.28, true);
      noiseLayer("lowpass", 980, 0.4, 0.05, 0.11, 0.006, SOUND.rainNoise, 1.31, 0.3, true);
      noiseLayer("lowpass", 360, 0.5, 0.055, 0.045, 0.01, SOUND.brownNoise, 0.82, 0, true);
      break;
    case "submundo-cen": /* só a música do Orfeu em arquivo (camada
       abaixo), sem drone nem ruído por cima dela */
      break;
    case "batalha": /* poeira e vento seco; os tambores vêm da trilha */
      noiseLayer("lowpass", 380, 0.5, 0.013, 0.06, 0.007);
      break;
    case "floresta": /* vento nas folhas */
      noiseLayer("bandpass", 640, 0.6, 0.015, 0.09, 0.009);
      noiseLayer("bandpass", 3300, 0.5, 0.004, 0.14, 0.003);
      break;
    case "etna": /* estrondo grave da montanha */
      noiseLayer("lowpass", 132, 0.6, 0.058, 0.05, 0.022);
      drone(38, 0.02);
      break;
    default: /* campo neutro: só um arzinho bem baixo */
      noiseLayer("lowpass", 520, 0.5, 0.004, 0.05, 0.002);
  }
  var nodes = {out: out, sources: sources, timer: null};
  SOUND.ambNodes = nodes;
  /* camada natural do cenário (loop em arquivo leve), pelo mesmo ganho
     da ambiência: entra/sai com fade e para junto ao trocar o campo
     ou desligar o som. Carrega sob demanda, só a do cenário ativo. */
  var layer = NATURAL_LAYERS[scen];
  if(layer){
    loadAudioFile(layer.src).then(function(buffer){
      if(!buffer || SOUND.ambNodes !== nodes || !SOUND.on || !SOUND.playing) return;
      var src = ctx.createBufferSource();
      src.buffer = buffer; src.loop = true;
      var g = ctx.createGain(); g.gain.value = layer.vol;
      src.connect(g); g.connect(nodes.out);
      src.start();
      nodes.sources.push(src);
    });
  }
  if(false && scen === "olimpo"){
    /* trovão sintetizado desligado: quem troveja agora é a camada
       natural (camada-tempestade.mp3, trovões do Mateus com estalo
       domado) em loop junto da chuva sintetizada. */
    var rollThunder = function(first){
      nodes.timer = setTimeout(function(){
        if(SOUND.ambNodes !== nodes) return;
        if(document.hidden || ctx.state !== "running"){ rollThunder(false); return; }
        thunderHit(ctx.currentTime + 0.05, 0.14 + Math.random() * 0.07, out);
        rollThunder(false);
      }, first ? 500 + Math.random() * 900 : 7000 + Math.random() * 7000);
    };
    rollThunder(true);
  }
}
/* ---------- trilha em loop: a marcha, com clima por cenário ----------
   Ciclo de 4 compassos em Ré menor com o Eb frígio empurrando e o Lá
   dominante puxando de volta: tambores marcados, ostinato de cordas
   graves, coro em uníssono na fundamental e na quinta, metais abrindo o
   ciclo e lira pontuando. Cada cenário muda andamento e intensidade —
   a marcha nunca some, só respira ou aperta. */
var MUSIC_ROOTS = [38, 38, 39, 45]; /* Ré – Ré – Mi bemol – Lá */
var MUSIC_THIRDS = [3, 3, 4, 4];
var MUSIC_OSTINATO = [0, 0, 7, 12, 0, 0, 7, 10];
var MUSIC_ACCENTS = [1, 0.62, 0.82, 0.92, 1, 0.62, 0.82, 0.88];
var MUSIC = {
  base:    {step:0.31, strings:0.03, stringEvery:2, choir:0.052, choirEvery:1,
            brass:0.03, lyre:0.034, shield:[4, 12], shieldVol:0.018,
            drums:{0:0.17, 4:0.105, 6:0.07, 8:0.155, 10:0.07, 12:0.115, 14:0.085}},
  oceano:  {step:0.37, strings:0.019, stringEvery:4, choir:0.036, choirEvery:2,
            brass:0.016, lyre:0.04, flute:0.015, shield:[], shieldVol:0,
            drums:{0:0.11, 8:0.09, 12:0.065}},
  /* Tempestade: sem lira pontuando nem clang de escudo (o "tu tu" agudo) */
  olimpo:  {step:0.29, strings:0.033, stringEvery:2, choir:0.056, choirEvery:1,
            brass:0.036, lyre:0, shield:[], shieldVol:0,
            drums:{0:0.18, 4:0.11, 8:0.165, 11:0.08, 12:0.125, 14:0.085}},
  /* Submundo não usa a marcha: andamento bem lento e o lamento de
     Orfeu (scheduleOrpheusStep), sem tambor, escudo, metal nem ostinato */
  "submundo-cen": {step:0.68, orpheus:true},
  /* Batalha: marcha baixa e discreta atrás dos tambores naturais,
     sem lira pontuando nem clang de escudo (o "tu tu" agudo) */
  batalha: {step:0.27, strings:0.02, stringEvery:2, choir:0.033, choirEvery:1,
            brass:0.022, brassExtra:true, lyre:0, shield:[], shieldVol:0,
            drums:{0:0.11, 2:0.045, 4:0.075, 6:0.05, 7:0.04, 8:0.105, 10:0.05, 12:0.08, 14:0.055, 15:0.04}},
  floresta:{step:0.36, strings:0.017, stringEvery:4, choir:0.03, choirEvery:2,
            brass:0.012, lyre:0.042, flute:0.018, shield:[], shieldVol:0,
            drums:{0:0.1, 8:0.08}},
  etna:    {step:0.39, strings:0.027, stringEvery:2, choir:0.048, choirEvery:1,
            brass:0.026, lyre:0.026, shield:[12], shieldVol:0.016,
            drums:{0:0.16, 6:0.08, 8:0.14, 14:0.085}}
};
/* ---------- Submundo: o lamento de Orfeu ----------
   Frase própria de 8 compassos em Ré menor, no clima de quem desceu ao
   mundo dos mortos tocando lira: melodia triste em registro baixo
   (Ré3–Ré4), notas arrastadas com silêncios longos entre elas, baixo
   descendo em lamento (Ré–Dó–Si bemol–Lá), uma corda de arpejo por
   compasso e nenhuma percussão — sem aulos, sem violino sintetizado,
   sem nada agudo. Tudo bem baixo, só como fundo distante, abaixo do
   volume da trilha dos outros cenários. Nas viradas da frase, um coro
   grave e distante como almas murmurando; sinos abafados e sussurros
   continuam ao fundo, também baixinhos. Só toca enquanto o cenário
   Submundo estiver ativo: o barramento do lamento abre e fecha junto
   com o campo (setLamentLevel). */
var ORPHEUS_BARS = [
  {bass:38, arp:50, notes:{0:62, 7:60, 12:57}},  /* Ré menor */
  {bass:36, arp:48, notes:{0:60, 7:57, 12:53}},  /* baixo em Dó */
  {bass:34, arp:46, notes:{0:58, 7:57, 12:53}},  /* Si bemol maior */
  {bass:33, arp:45, notes:{0:56, 7:52, 12:49}},  /* Lá maior, sem resolver */
  {bass:38, arp:50, notes:{2:53, 8:57, 13:62}},  /* Ré menor, a frase sobe devagar */
  {bass:43, arp:50, notes:{0:58, 7:55, 12:53}},  /* Sol menor */
  {bass:34, arp:46, notes:{0:57, 7:53, 12:50}},  /* Si bemol maior */
  {bass:33, arp:45, notes:{0:52, 8:49}}          /* Lá maior e silêncio */
];
function scheduleOrpheusStep(step, bar, t, cfg){
  var phrase = ORPHEUS_BARS[bar % ORPHEUS_BARS.length];
  var barDur = cfg.step * 16;
  if(step === 0){
    /* a corda grave que abre o compasso, bem baixinha */
    orpheusPluck(phrase.bass, t, 0.015, 5.2);
    /* almas murmurando, bem longe, só nas viradas da frase */
    if(bar % 8 === 0 || bar % 8 === 4){
      distantChoir(phrase.bass + 12, t, 0.007, barDur);
      distantChoir(phrase.bass + 19, t, 0.004, barDur);
    }
    /* sinos abafados e sussurros, sorteados por compasso, ao fundo */
    if(Math.random() < 0.3)
      bellNote(Math.random() < 0.5 ? 38 : 45, t + Math.random() * 3,
        0.011, SOUND.lament || SOUND.amb);
    if(Math.random() < 0.4)
      noiseHit(t + Math.random() * 2.4, 2.2, "bandpass", 380, 620,
        0.0032, 2.0, 0.9, SOUND.lament || SOUND.amb);
  }
  /* arpejo mínimo: uma corda por compasso, bem abaixo da melodia */
  if(step === 4) orpheusPluck(phrase.arp, t, 0.008, 3.8);
  /* a melodia do lamento, grave, arrastada e com eco, bem baixinha */
  if(phrase.notes[step] !== undefined)
    orpheusPluck(phrase.notes[step], t, step === 0 ? 0.022 : 0.019, 4.8);
}
function scheduleStep(step, bar, t){
  var scen = SOUND.scenario;
  /* sem cenário quem toca é o tema do Mateus (arquivo em loop);
     a marcha sintetizada só entra com cenário ativo */
  if(!scen) return;
  var cfg = MUSIC[scen] || MUSIC.base;
  /* Submundo: quem toca é a música do Orfeu em arquivo
     (NATURAL_LAYERS), em loop baixo; o lamento sintetizado
     (scheduleOrpheusStep) ficou aposentado pra não dobrar. */
  if(cfg.orpheus){ return; }
  var root = MUSIC_ROOTS[bar % 4];
  var barDur = cfg.step * 16;
  /* percussão de guerra e escudos */
  if(cfg.drums[step])
    drumHit(t, cfg.drums[step], step % 8 === 0 ? 140 : 122);
  if(cfg.shieldVol && cfg.shield.indexOf(step) >= 0)
    shieldHit(t, cfg.shieldVol);
  if(step === 0){
    /* colchão de cordas graves e o coro entrando em uníssono */
    bowedStrings(root, t, cfg.strings * 0.85, barDur, true);
    bowedStrings(root + 7, t, cfg.strings * 0.5, barDur, true);
    if(bar % cfg.choirEvery === 0){
      choirNote(root + 12, t, cfg.choir, cfg.step * 15);
      choirNote(root + 19, t, cfg.choir * 0.55, cfg.step * 15);
    }
    /* metais abrem o ciclo de 4 compassos */
    if(bar % 4 === 0){
      brassNote(root + 12, t, cfg.brass, cfg.step * 7);
      brassNote(root + 19, t + 0.03, cfg.brass * 0.7, cfg.step * 7);
    }
    if(cfg.flute && bar % 2 === 0)
      fluteNote(root + 24 + MUSIC_THIRDS[bar % 4], t, cfg.flute, cfg.step * 8);
  }
  /* ostinato tenso das cordas graves, empurrando a marcha */
  if(step % cfg.stringEvery === 0){
    var idx = (step / 2) % 8;
    bowedStrings(root + MUSIC_OSTINATO[idx], t,
      cfg.strings * MUSIC_ACCENTS[idx], cfg.step * 1.9, false);
  }
  /* metal de resposta no meio do compasso, só na batalha */
  if(cfg.brassExtra && step === 8 && bar % 2 === 1)
    brassNote(root + 12, t, cfg.brass * 0.8, cfg.step * 5);
  /* golpe de metal no dominante, puxando o ciclo de volta ao início */
  if(step === 12 && bar % 4 === 3)
    brassNote(root + 12, t, cfg.brass * 0.95, cfg.step * 4);
  /* lira pontuando, espaçada, por cima da marcha (fora na Tempestade/Batalha) */
  if(cfg.lyre && step === 6 && bar % 2 === 1)
    pluck(root + 24 + MUSIC_THIRDS[bar % 4] + 7, t, cfg.lyre, 1.7);
  if(cfg.lyre && step === 14 && bar % 4 === 2)
    pluck(root + 31, t, cfg.lyre * 0.85, 1.5);
  /* eventos de ambiência, sorteados por compasso (os trovões da
     Tempestade vêm do agendador da própria ambiência, pra pararem
     junto com ela quando o campo muda) */
  if(step === 0){
    if(scen === "floresta" && Math.random() < 0.85)
      birdChirps(t + Math.random() * 1.6);
    if(scen === "etna" && Math.random() < 0.4)
      noiseHit(t + Math.random() * 1.5, 2.2, "lowpass", 190, 60, 0.09, 0.5, 0.5);
    /* sem trompa de guerra na Batalha: os tambores naturais mandam */
    if(scen === "oceano" && Math.random() < 0.16)
      bellNote(76, t + Math.random() * 1.5, 0.012);
  }
  if(scen === "etna" && Math.random() < 0.16) bubbleBlip(t + Math.random() * cfg.step);
}
function audioScheduler(){
  if(!SOUND.ctx || !SOUND.playing) return;
  if(SOUND.ctx.state !== "running"){
    SOUND.nextTime = SOUND.ctx.currentTime + 0.08;
    return;
  }
  var cfg = MUSIC[SOUND.scenario] || MUSIC.base;
  if(SOUND.nextTime < SOUND.ctx.currentTime - 0.12)
    SOUND.nextTime = SOUND.ctx.currentTime + 0.06;
  while(SOUND.nextTime < SOUND.ctx.currentTime + 0.65){
    scheduleStep(SOUND.step, SOUND.bar, SOUND.nextTime);
    SOUND.nextTime += cfg.step;
    SOUND.step++;
    if(SOUND.step >= 16){ SOUND.step = 0; SOUND.bar++; }
  }
}
/* abre/fecha o barramento do lamento: entra devagar ao descer pro
   Submundo e some junto quando o campo muda, cauda e eco incluídos */
function setLamentLevel(on, fade){
  if(!SOUND.ctx || !SOUND.lament) return;
  var t = SOUND.ctx.currentTime;
  var g = SOUND.lament.gain;
  g.cancelScheduledValues(t);
  g.setValueAtTime(g.value, t);
  g.linearRampToValueAtTime(on ? 1 : 0, t + (fade || 1.4));
}

/* ---------- tema sem cenário (áudio que o Mateus mandou) ----------
   Toca em loop, bem baixinho, só enquanto NÃO há cenário ativo.
   Dois <audio> alternando com crossfade de 2,5s no fim da faixa,
   pra emenda do loop não dar corte seco. Carrega sob demanda
   (preload none) e só começa dentro de gesto do jogador, como o
   resto do som. Ao entrar um cenário, pausa guardando o ponto;
   ao retirar o cenário, volta de onde estava. */
var THEME_SRC = "assets/tema-sem-cenario.mp3";
var THEME_VOL = 0.16;
function themeEls(){
  if(SOUND.themeEls) return SOUND.themeEls;
  if(typeof Audio === "undefined") return null;
  SOUND.themeEls = [0, 1].map(function(){
    var a = new Audio();
    a.preload = "none";
    a.src = THEME_SRC;
    a.volume = 0;
    return a;
  });
  SOUND.themeIdx = 0;
  return SOUND.themeEls;
}
function themeFadeTo(el, target, ms){
  var from = el.volume, start = Date.now();
  if(el.__fadeTimer) clearInterval(el.__fadeTimer);
  el.__fadeTimer = setInterval(function(){
    var k = Math.min(1, (Date.now() - start) / ms);
    el.volume = Math.max(0, Math.min(1, from + (target - from) * k));
    if(k >= 1){ clearInterval(el.__fadeTimer); el.__fadeTimer = null;
      if(target === 0) el.pause(); }
  }, 60);
}
function themeWatch(){
  var els = SOUND.themeEls;
  if(!els || !SOUND.playing || SOUND.scenario) return;
  var cur = els[SOUND.themeIdx], nxt = els[1 - SOUND.themeIdx];
  if(cur.duration && isFinite(cur.duration) &&
     cur.currentTime >= cur.duration - 2.5 && nxt.paused){
    nxt.currentTime = 0;
    nxt.volume = 0;
    var p = nxt.play(); if(p && p.catch) p.catch(function(){});
    themeFadeTo(nxt, THEME_VOL, 2500);
    themeFadeTo(cur, 0, 2500);
    SOUND.themeIdx = 1 - SOUND.themeIdx;
  }
}
function themeSync(){
  var els = themeEls();
  if(!els) return;
  var want = SOUND.on && SOUND.playing && !SOUND.scenario;
  if(want){
    var cur = els[SOUND.themeIdx];
    if(cur.paused){
      var p = cur.play(); if(p && p.catch) p.catch(function(){});
    }
    themeFadeTo(cur, THEME_VOL, 1200);
    if(!SOUND.themeTimer) SOUND.themeTimer = setInterval(themeWatch, 400);
  } else {
    els.forEach(function(a){ if(!a.paused) themeFadeTo(a, 0, 900); });
    if(SOUND.themeTimer){ clearInterval(SOUND.themeTimer); SOUND.themeTimer = null; }
  }
}
function audioSetScenario(scen){
  /* ao descer pro Submundo, o lamento começa do início da frase */
  if(scen === "submundo-cen" && SOUND.scenario !== scen && SOUND.playing){
    SOUND.step = 0; SOUND.bar = 0;
  }
  SOUND.scenario = scen;
  setLamentLevel(scen === "submundo-cen", scen === "submundo-cen" ? 2.2 : 1.2);
  if(SOUND.on && SOUND.playing && SOUND.ctx && SOUND.ambScenario !== scen)
    startAmbience(scen);
  themeSync();
}
function audioStartGame(scen){
  SOUND.scenario = scen;
  if(!SOUND.on) return;
  var hasCtx = ensureAudio(); /* sem WebAudio, o tema em arquivo ainda toca */
  /* garante o volume: se um dia o botão desligou, o master ficou em 0 */
  if(SOUND.master && SOUND.master.gain.value < 0.5){
    var tg = SOUND.ctx.currentTime;
    SOUND.master.gain.cancelScheduledValues(tg);
    SOUND.master.gain.setValueAtTime(SOUND.master.gain.value, tg);
    SOUND.master.gain.linearRampToValueAtTime(0.9, tg + 0.3);
  }
  setLamentLevel(scen === "submundo-cen", scen === "submundo-cen" ? 2.2 : 0.8);
  if(!SOUND.playing){
    SOUND.playing = true;
    SOUND.step = 0; SOUND.bar = 0;
    if(hasCtx){
      SOUND.nextTime = SOUND.ctx.currentTime + 0.08;
      SOUND.timer = setInterval(audioScheduler, 240);
      audioScheduler();
    }
  }
  if(hasCtx && (SOUND.ambScenario !== scen || !SOUND.ambNodes)) startAmbience(scen);
  themeSync();
  if(!hasCtx) return;
  /* contexto nasceu suspenso (sem gesto ainda): quando o navegador
     liberar, a trilha recomeça do ponto certo, sem precisar alternar
     o botão de som */
  if(SOUND.ctx.state === "suspended"){
    SOUND.ctx.resume().then(function(){
      if(SOUND.on && SOUND.playing){
        SOUND.nextTime = SOUND.ctx.currentTime + 0.08;
        audioScheduler();
        if(!SOUND.ambNodes) startAmbience(SOUND.scenario);
      }
    }).catch(function(){});
  }
}
/* Primeiro toque/clique em qualquer lugar: cria e libera o áudio
   dentro do gesto (regra do navegador) e, se já houver partida,
   começa a trilha sem precisar ligar/desligar o botão. Era esse o
   bug: no online ninguém chamava o início do som, e ele só nascia
   ao alternar o botão. */
function primeAudioFromGesture(){
  if(!SOUND.on) return;
  var hasCtx = ensureAudio();
  if(hasCtx && SOUND.ctx.state === "suspended") SOUND.ctx.resume().catch(function(){});
  var boardOpen = document.getElementById("screen-board") &&
    document.getElementById("screen-board").classList.contains("active");
  if(G && boardOpen && !SOUND.playing) audioStartGame(currentScenarioId());
  else if(G && boardOpen && SOUND.playing){
    if(hasCtx){
      SOUND.nextTime = Math.max(SOUND.nextTime, SOUND.ctx.currentTime + 0.05);
      audioScheduler();
    }
    themeSync();
  }
}
document.addEventListener("pointerdown", primeAudioFromGesture, true);
document.addEventListener("keydown", primeAudioFromGesture, true);
function audioStopGame(){
  SOUND.playing = false;
  themeSync();
  setLamentLevel(false, 0.9);
  if(SOUND.timer){ clearInterval(SOUND.timer); SOUND.timer = null; }
  if(SOUND.ctx) stopAmbience();
  SOUND.ambScenario = undefined;
}
function toggleSound(){
  SOUND.on = !SOUND.on;
  syncSoundButtons();
  if(!SOUND.on){
    audioStopGame();
    if(SOUND.ctx){
      var t = SOUND.ctx.currentTime;
      SOUND.master.gain.cancelScheduledValues(t);
      SOUND.master.gain.setValueAtTime(SOUND.master.gain.value, t);
      SOUND.master.gain.linearRampToValueAtTime(0, t + 0.25);
    }
  } else {
    if(ensureAudio()){
      var t2 = SOUND.ctx.currentTime;
      SOUND.master.gain.cancelScheduledValues(t2);
      SOUND.master.gain.setValueAtTime(SOUND.master.gain.value, t2);
      SOUND.master.gain.linearRampToValueAtTime(0.9, t2 + 0.3);
    }
    audioStartGame(currentScenarioId());
  }
}
document.addEventListener("visibilitychange", function(){
  if(document.hidden){
    if(SOUND.themeEls) SOUND.themeEls.forEach(function(a){ a.pause(); });
    if(SOUND.ctx && SOUND.playing) SOUND.ctx.suspend();
  } else if(SOUND.on && SOUND.playing){
    if(SOUND.ctx){
      SOUND.ctx.resume();
      SOUND.nextTime = SOUND.ctx.currentTime + 0.08;
    }
    themeSync();
  }
});
/* ---------- efeitos curtos ---------- */
function sfxReady(){ return SOUND.on && SOUND.ctx && SOUND.ctx.state === "running"; }
function duckMusic(){
  if(!SOUND.ctx) return;
  var t = SOUND.ctx.currentTime;
  SOUND.music.gain.cancelScheduledValues(t);
  SOUND.music.gain.setValueAtTime(0.24, t);
  SOUND.music.gain.setTargetAtTime(0.8, t + 1.6, 0.9);
}
function sfxCard(deep){
  if(!sfxReady()) return;
  var t = SOUND.ctx.currentTime;
  noiseHit(t, 0.2, "bandpass", 850, 2500, 0.05, 1.1, 0.02, SOUND.sfx);
  pluck(deep ? 57 : 64, t + 0.05, 0.042, 1.1);
  if(deep) drumHit(t + 0.04, 0.09, 96);
}
function sfxAttack(){
  /* "aute" grave de impacto (arquivo aprovado) */
  playSfxFile("carta");
}
function sfxGloria(){
  /* crítico RPG (arquivo aprovado): dano direto na Glória */
  playSfxFile("gloria");
}
function sfxAbility(){
  /* coro "ooooh" grave curto (arquivo aprovado) */
  playSfxFile("habilidade");
}
function sfxScenario(scen){
  if(!sfxReady()) return;
  var t = SOUND.ctx.currentTime;
  if(!scen){
    /* dissipar: vento varrendo o campo e um sino limpo no fim */
    noiseHit(t, 1.4, "bandpass", 500, 2400, 0.05, 0.7, 0.25, SOUND.sfx);
    bellNote(69, t + 0.55, 0.035);
    return;
  }
  if(scen === "submundo-cen"){
    /* descer pro Submundo não tem fanfarra: só um sino abafado e a
       primeira corda grave da lira, bem baixinhos, enquanto o
       lamento entra devagar pelo barramento dele */
    bellNote(38, t + 0.15, 0.02);
    orpheusPluck(50, t + 0.05, 0.018, 4.8);
    return;
  }
  drumHit(t, 0.19, 96);
  choirNote(50, t + 0.04, 0.055, 1.9);
  choirNote(57, t + 0.04, 0.032, 1.9);
  brassNote(62, t + 0.06, 0.032, 1.5);
  bellNote(45, t, 0.06);
  if(scen === "olimpo"){
    /* trovão de entrada é o da camada natural, que começa logo em
       seguida (audioSetScenario) e para junto se o campo mudar */
  }
  else if(scen === "oceano") noiseHit(t, 1.6, "lowpass", 380, 980, 0.065, 0.5, 0.6);
  else if(scen === "etna"){
    noiseHit(t, 1.8, "lowpass", 170, 58, 0.11, 0.5, 0.3);
    drumHit(t + 0.1, 0.16, 80);
  }
  else if(scen === "batalha"){
    drumHit(t + 0.24, 0.15, 128); drumHit(t + 0.46, 0.18, 118);
  }
  else if(scen === "floresta") birdChirps(t + 0.3);
}
function sfxVictory(){
  if(!sfxReady()) return;
  duckMusic();
  var t = SOUND.ctx.currentTime;
  drumHit(t, 0.17, 124); drumHit(t + 0.32, 0.14, 124);
  drumHit(t + 0.64, 0.2, 112); shieldHit(t + 0.64, 0.05, SOUND.sfx);
  choirNote(50, t + 0.64, 0.06, 2.4);
  choirNote(57, t + 0.64, 0.04, 2.4);
  choirNote(62, t + 0.64, 0.045, 2.4);
  brassNote(62, t + 0.64, 0.04, 2.0);
  brassNote(69, t + 0.68, 0.03, 1.9);
  pluck(74, t + 0.7, 0.045, 1.9);
  bellNote(69, t + 0.64, 0.045);
}
function sfxDefeat(){
  if(!sfxReady()) return;
  duckMusic();
  var t = SOUND.ctx.currentTime;
  drumHit(t, 0.15, 92);
  choirNote(50, t, 0.05, 1.5);
  choirNote(48, t + 0.55, 0.048, 1.5);
  choirNote(45, t + 1.1, 0.05, 2.2);
  bowedStrings(38, t + 1.1, 0.03, 2.2, true);
  bellNote(45, t + 1.15, 0.07);
  noiseHit(t + 1.1, 1.8, "lowpass", 300, 70, 0.05, 0.5, 0.4);
}

/* ================= EFEITO VISUAL DO CENÁRIO ================= */
/* Silhuetas grandes e translúcidas atrás do tabuleiro, uma cena por
   cenário: ondas atravessando o Oceano, nuvens de tempestade e o templo
   no Olimpo, o portão e o rio do Submundo, lanças e escudos no Campo de
   Batalha, árvores na Floresta Sagrada e o vulcão no Monte Etna. */
function fxBackdropHTML(scenId){
  /* fundo do tabuleiro = imagem da carta de cenário ativa, atrás de
     tudo e escurecida (CSS .fx-scen-art); sem cenário, fundo neutro */
  var art = scenId ? '<img class="fx-scen-art" src="' + artSrc(scenId) +
    '" alt="" aria-hidden="true">' : "";
  switch(scenId){
    case "oceano":
      return art + '<span class="fx-glow-disc" style="top:-90px;left:50%;width:420px;height:420px;transform:translateX(-50%);background:radial-gradient(circle,rgba(190,240,255,.4),rgba(190,240,255,0) 68%)"></span>' +
        '<span class="fx-band fx-waveband" style="top:4%;opacity:.34;--d:15s"></span>' +
        '<span class="fx-band fx-waveband rev" style="top:24%;opacity:.44;--d:12s"></span>' +
        '<span class="fx-band fx-waveband" style="top:45%;opacity:.52;--d:10s"></span>' +
        '<span class="fx-band fx-waveband rev" style="top:66%;opacity:.6;--d:8.5s"></span>' +
        '<span class="fx-band fx-waveband" style="top:86%;opacity:.7;--d:7s"></span>';
    case "olimpo":
      return art + '<svg class="scene" viewBox="0 0 1000 1400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        '<g fill="rgba(226,238,255,.34)"><path d="M500 210 660 300H340Z"/><rect x="352" y="312" width="296" height="20"/>' +
        '<rect x="372" y="344" width="26" height="150"/><rect x="428" y="344" width="26" height="150"/>' +
        '<rect x="487" y="344" width="26" height="150"/><rect x="546" y="344" width="26" height="150"/>' +
        '<rect x="602" y="344" width="26" height="150"/><rect x="348" y="506" width="304" height="22"/></g>' +
        '<path d="M0 1400V1120L210 930 380 1080 540 900 720 1090 860 960 1000 1100V1400Z" fill="rgba(16,28,58,.55)"/>' +
        '<path d="M0 1400V1240L260 1090 470 1230 680 1080 1000 1250V1400Z" fill="rgba(10,18,40,.62)"/></svg>' +
        '<span class="fx-band fx-cloudbank dark" style="top:-110px;--d:17s"></span>' +
        '<span class="fx-band fx-cloudbank" style="top:26%;opacity:.85;--d:13s;--dl:-4s"></span>' +
        '<span class="fx-band fx-cloudbank dark" style="top:55%;opacity:.66;--d:19s;--dl:-8s"></span>' +
        '<span class="fx-band fx-cloudbank" style="top:82%;opacity:.75;--d:11s;--dl:-2s"></span>';
    case "submundo-cen":
      return art + '<svg class="scene" viewBox="0 0 1000 1400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        '<circle cx="770" cy="215" r="105" fill="rgba(220,232,255,.34)"/><circle cx="735" cy="190" r="92" fill="rgba(24,15,51,.55)"/>' +
        '<g fill="rgba(12,8,30,.66)"><rect x="268" y="520" width="74" height="760"/><rect x="658" y="520" width="74" height="760"/>' +
        '<path d="M238 540a262 262 0 0 1 524 0v70H640a140 140 0 0 0-280 0H238Z"/>' +
        '<rect x="238" y="486" width="524" height="42" rx="8"/><rect x="210" y="1268" width="580" height="34" rx="8"/>' +
        '<rect x="170" y="1302" width="660" height="34" rx="8"/></g>' +
        '<g fill="rgba(150,130,220,.2)"><rect x="86" y="640" width="46" height="640"/><rect x="868" y="640" width="46" height="640"/></g>' +
        '<path d="M0 1310Q125 1258 250 1310T500 1310T750 1310T1000 1310V1400H0Z" fill="rgba(64,170,190,.3)"/>' +
        '<path d="M0 1348Q125 1306 250 1348T500 1348T750 1348T1000 1348V1400H0Z" fill="rgba(90,200,215,.26)"/></svg>';
    case "batalha":
      return art + '<svg class="scene" viewBox="0 0 1000 1400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        '<circle cx="500" cy="330" r="190" fill="rgba(255,176,102,.3)"/><circle cx="500" cy="330" r="132" fill="rgba(255,205,140,.3)"/>' +
        '<g stroke="rgba(240,226,200,.42)" stroke-width="17" stroke-linecap="round">' +
        '<path d="M150 1180 800 330"/><path d="M850 1180 200 330"/></g>' +
        '<g fill="rgba(245,236,214,.5)"><path d="M800 330l58-96-104 40Z"/><path d="M200 330l-58-96 104 40Z"/></g>' +
        '<g><circle cx="500" cy="820" r="215" fill="rgba(110,26,21,.42)" stroke="rgba(240,192,64,.5)" stroke-width="16"/>' +
        '<circle cx="500" cy="820" r="150" fill="none" stroke="rgba(240,192,64,.34)" stroke-width="9"/>' +
        '<circle cx="500" cy="820" r="52" fill="rgba(240,192,64,.42)"/>' +
        '<circle cx="168" cy="1080" r="112" fill="rgba(110,26,21,.36)" stroke="rgba(240,192,64,.4)" stroke-width="11"/>' +
        '<circle cx="832" cy="1080" r="112" fill="rgba(110,26,21,.36)" stroke="rgba(240,192,64,.4)" stroke-width="11"/></g>' +
        '<path d="M0 1400V1260Q250 1190 500 1252T1000 1240V1400Z" fill="rgba(44,15,9,.6)"/></svg>' +
        '<span class="fx-band fx-dustband" style="top:34%;--d:15s"></span>' +
        '<span class="fx-band fx-dustband" style="top:68%;opacity:.85;--d:12s;--dl:-5s"></span>';
    case "floresta":
      return art + '<svg class="scene" viewBox="0 0 1000 1400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        '<g fill="rgba(8,34,20,.62)"><ellipse cx="130" cy="120" rx="270" ry="150"/><ellipse cx="500" cy="70" rx="330" ry="160"/>' +
        '<ellipse cx="870" cy="120" rx="270" ry="150"/><ellipse cx="320" cy="215" rx="210" ry="110"/><ellipse cx="690" cy="215" rx="210" ry="110"/></g>' +
        '<g fill="rgba(6,28,17,.66)"><path d="M96 1400 126 330h44l26 1070Z"/><path d="M806 1400 836 330h44l26 1070Z"/>' +
        '<path d="M452 1400 478 470h40l24 930Z" opacity=".55"/></g>' +
        '<g stroke="rgba(6,28,17,.6)" stroke-width="21" stroke-linecap="round" fill="none">' +
        '<path d="M140 520Q260 430 360 445"/><path d="M862 520Q742 430 642 445"/>' +
        '<path d="M146 760Q250 690 330 700"/><path d="M856 760Q752 690 672 700"/></g>' +
        '<g fill="rgba(20,80,44,.5)"><ellipse cx="180" cy="420" rx="150" ry="86"/><ellipse cx="822" cy="420" rx="150" ry="86"/>' +
        '<ellipse cx="500" cy="360" rx="170" ry="92" opacity=".7"/></g>' +
        '<path d="M0 1400v-70l36-86 22 66 40-104 24 84 42-70 26 62 44-96 24 80 42-64 28 70 44-100 24 84 42-66 28 72 44-92 24 78 42-62 28 68 44-98 24 82 42-64 28 70 40-88 22 76 38-58v118Z" fill="rgba(10,44,26,.68)"/></svg>';
    case "etna":
      return art + '<svg class="scene" viewBox="0 0 1000 1400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        '<g fill="rgba(84,70,64,.4)"><ellipse cx="500" cy="300" rx="120" ry="62"/><ellipse cx="560" cy="228" rx="150" ry="72"/>' +
        '<ellipse cx="640" cy="150" rx="185" ry="80"/><ellipse cx="430" cy="180" rx="120" ry="58"/></g>' +
        '<path d="M60 1400 392 520h216l332 880Z" fill="rgba(30,13,6,.66)"/>' +
        '<path d="M392 520h216l34 92H358Z" fill="rgba(20,8,4,.72)"/>' +
        '<ellipse cx="500" cy="540" rx="96" ry="24" fill="rgba(255,140,40,.62)"/>' +
        '<g fill="none" stroke-linecap="round"><path d="M472 560Q440 820 372 1080Q330 1240 300 1400" stroke="rgba(255,120,30,.55)" stroke-width="30"/>' +
        '<path d="M536 562Q586 800 668 1040Q716 1180 748 1400" stroke="rgba(255,110,26,.48)" stroke-width="24"/>' +
        '<path d="M504 566Q500 840 512 1100Q518 1260 528 1400" stroke="rgba(255,170,60,.5)" stroke-width="17"/></g>' +
        '<g stroke="rgba(255,130,35,.5)" stroke-width="8" stroke-linecap="round" fill="none">' +
        '<path d="M90 1330l130-26 90 34M690 1346l120-30 100 26M380 1370l110-20 90 26"/></g></svg>';
    default:
      return "";
  }
}
/* Na frente do tabuleiro, só o clarão dos relâmpagos da Tempestade */
function fxFrontHTML(scenId){
  if(scenId !== "olimpo") return "";
  return '<span class="fx-stormflash"></span><span class="fx-stormflash s2"></span>';
}
function fxParticlesHTML(scenId){
  function parts(cls, n, sizeMin, sizeMax, durMin, durMax, extra){
    var out = "";
    for(var i = 0; i < n; i++){
      var size = Math.round(sizeMin + Math.random() * (sizeMax - sizeMin));
      var dur = (durMin + Math.random() * (durMax - durMin)).toFixed(1);
      var delay = (-Math.random() * dur).toFixed(1);
      var left = (2 + Math.random() * 94).toFixed(1);
      out += '<span class="fx-p ' + cls + '" style="left:' + left + '%;width:' + size + 'px;height:' +
        (extra && extra.h ? Math.round(size * extra.h) : size) + 'px;--d:' + dur + 's;--dl:' + delay + 's' +
        (extra && extra.top ? ';top:' + (extra.top[0] + Math.random() * (extra.top[1] - extra.top[0])).toFixed(1) + '%' : '') +
        '"></span>';
    }
    return out;
  }
  switch(scenId){
    case "oceano":
      return parts("fx-bubble", 28, 5, 18, 7, 14) +
        '<span class="fx-wave back"></span><span class="fx-wave"></span>';
    case "olimpo":
      return parts("fx-cloud", 10, 150, 330, 9, 16, {h:0.32, top:[0,72]}) +
        '<span class="fx-p fx-bolt b1">' + ICONS.bolt + '</span>' +
        '<span class="fx-p fx-bolt b2">' + ICONS.bolt + '</span>';
    case "submundo-cen":
      return parts("fx-soul", 24, 7, 19, 9, 17) +
        parts("fx-mistband", 4, 420, 680, 10, 15, {h:0.16, top:[12,84]});
    case "batalha":
      return parts("fx-spark", 32, 3, 8, 5, 11) +
        '<span class="fx-p fx-banner-flag left"></span><span class="fx-p fx-banner-flag right"></span>';
    case "floresta":
      return parts("fx-leaf", 24, 11, 22, 8, 15) +
        parts("fx-firefly", 16, 6, 11, 5, 9, {top:[18,88]});
    case "etna":
      return parts("fx-ember", 34, 3, 9, 5, 11) +
        parts("fx-smoke", 6, 170, 340, 11, 18, {h:0.3, top:[0,34]}) +
        '<span class="fx-lava"></span>';
    default:
      return "";
  }
}
function updateBoardFx(){
  var wrap = $("#board-wrap");
  if(!wrap || !G) return;
  var scenId = G.scenario ? G.scenario.defId : null;
  if(scenId === lastFxScenario) return;
  lastFxScenario = scenId;
  if(scenId) wrap.setAttribute("data-scenario", scenId);
  else wrap.removeAttribute("data-scenario");
  $("#fx-backdrop").innerHTML = fxBackdropHTML(scenId);
  $("#fx-particles").innerHTML = fxParticlesHTML(scenId);
  $("#fx-front-particles").innerHTML = fxFrontHTML(scenId);
  /* o som acompanha o campo: ambiência e clima da trilha trocam junto */
  audioSetScenario(scenId);
  if(scenId){
    var d = defOf(G.scenario);
    var banner = $("#fx-banner");
    banner.innerHTML = '<div class="fx-banner-over">O campo mudou</div>' +
      '<div class="fx-banner-name">' + esc(d.name) + '</div>';
    banner.classList.remove("go");
    void banner.offsetWidth;
    banner.classList.add("go");
    var flash = $("#fx-flash");
    flash.classList.remove("go");
    void flash.offsetWidth;
    flash.classList.add("go");
  }
}
function updateChronicleBadge(){
  var badge = $("#chronicle-badge");
  if(!badge || !G) return;
  var unread = Math.max(0, (G.logSeq || 0) - chronicleSeen);
  badge.textContent = unread > 9 ? "9+" : String(unread);
  badge.hidden = unread === 0 || $("#overlay-chronicle").classList.contains("open");
}

/* O Submundo mora atrás do botão no topo do tabuleiro: o painel é
   atualizado a cada render (mesmo fechado) e o selo do botão mostra
   quantas cartas já caíram dos dois lados. */
function updateSubmundoPanel(){
  if(!G) return;
  $("#submundo-body").innerHTML = submundoHTML();
  var pickingBencao = !!(G.pending && G.pending.type === "bencao-pick");
  var title = $("#submundo-title");
  if(title) title.textContent = pickingBencao ? "Bênção do Olimpo" : "Submundo";
  var total = allSides().reduce(function(acc, sd){
    return acc + (G[sd].submundo ? G[sd].submundo.length : 0);
  }, 0);
  var badge = $("#submundo-badge");
  badge.textContent = String(total);
  badge.hidden = total === 0;
}

function render(){
  if(!G) return;
  var boardEl = $("#board");
  if(boardEl.classList) boardEl.classList.toggle("ffa", G.mode === "ffa");
  var opponentsHTML = allSides().filter(function(sd){ return sd !== "player"; }).map(function(sd){
    return '<div class="opp-zone">' + playerBarHTML(sd) + fieldHTML(sd) + '</div>';
  }).join("");
  boardEl.innerHTML =
    opponentsHTML + centerHTML() +
    fieldHTML("player") + ressurreicaoBarHTML() + sacrificeFreeBarHTML() + playerBarHTML("player") + handHTML() + actionBarHTML();
  updateSubmundoPanel();
  $("#log").innerHTML = G.log.map(function(l){
    return '<li class="' + l.cls + '">' + l.html + '</li>';
  }).join("");
  updateBoardFx();
  updateChronicleBadge();
}

/* ================= BARALHOS ================= */
function commandDeckCards(campaign){
  /* Duelo: composição espelhada nos dois lados (count acima), incluindo
     2 Ressurreições, 2 Dissipar o Campo, 2 Bênção do Olimpo e
     2 Proteção do Olimpo por baralho. Campanha: composição anterior, com
     2 a menos de Ataque e de Habilidade e sem Ressurreição, Bênção nem
     Proteção (cartas do duelo; a campanha não tem Glória para proteger). */
  var cards = [];
  COMMANDS.forEach(function(c){
    var n = c.count;
    if(campaign && (c.id === "ataque" || c.id === "habilidade")) n -= 2;
    if(campaign && (c.id === "ressurreicao" || c.id === "bencao" || c.id === "protecao")) n = 0;
    for(var i = 0; i < n; i++) cards.push(makeCard(c.id));
  });
  return cards;
}
function scenarioCards(n, copies, chosen){
  /* Duelo e modo 3: os 6 cenários em 1 cópia cada em TODO baralho
     (chosen = SCENARIOS), sem sorteio de subconjunto — pedido do
     Mateus em 31/12/2026, que sentiu falta da Floresta Sagrada.
     Campanha: 3 cenários em 2 cópias, como antes. */
  copies = copies || 1;
  var cards = [];
  (chosen || shuffle(SCENARIOS.slice()).slice(0, n)).forEach(function(s){
    for(var i = 0; i < copies; i++) cards.push(makeCard(s.id));
  });
  return cards;
}
function buildDuelDecks(){
  /* Baralho de 56: 18 personagens + 32 comandos + 6 cenários.
     TODOS os 36 personagens entram em toda partida de duelo,
     divididos 18 para cada lado — ninguém descansa. Os 4 titãs são
     pareados entre si (2 para cada lado) e os outros 32 são
     ordenados por força, com uma leve variação sorteada (±8) para
     os pares não serem sempre os mesmos, e pareados com o vizinho
     mais parecido; de cada par, um vai para cada lado. Entre ~200
     sorteios de lado dos pares, fica o que minimiza a diferença de
     força total, a de custo total e a de baratos (custo até 4, sem
     titã: são 9 no total, ideal 4 de um lado e 5 do outro; os
     caros de custo 7+ sem titã são 4, ideal 2 e 2). Comandos
     espelhados (mesma composição dos dois lados, incluindo 2
     Ressurreições e 2 Dissipar o Campo) e os 6 cenários em todo
     baralho. O baralho é montado em 5 pacotes de 10 cartas com
     personagens/ações/cenário distribuídos em cada pacote, para
     nenhum lado passar a partida sem personagem na mão nem só com
     personagem e nenhuma ação. */
  function power(c){ return c.cost * 10 + c.atk + c.def + Math.round(c.hp / 2); }
  function makePairs(pool, jitter){
    var scored = pool.map(function(c){
      return {c: c, s: power(c) + (jitter ? Math.random() * 2 * jitter - jitter : 0)};
    });
    scored.sort(function(a, b){ return b.s - a.s; });
    var pairList = [];
    for(var i = 0; i + 1 < scored.length; i += 2)
      pairList.push([scored[i].c, scored[i + 1].c]);
    return pairList;
  }
  var titans = CHARACTERS.filter(function(c){ return c.tier === "Titã"; });
  var rest = CHARACTERS.filter(function(c){ return c.tier !== "Titã"; });
  var pairList = makePairs(titans, 0).concat(makePairs(rest, 8));
  function cheap(c){ return c.tier !== "Titã" && c.cost <= 4 ? 1 : 0; }
  var best = null, bestScore = Infinity;
  for(var t = 0; t < 200; t++){
    var left = [], right = [], lp = 0, rp = 0, lc = 0, rc = 0, lCheap = 0, rCheap = 0;
    pairList.forEach(function(pr){
      var l = Math.random() < 0.5 ? pr[0] : pr[1];
      var r = l === pr[0] ? pr[1] : pr[0];
      left.push(l); right.push(r);
      lp += power(l); rp += power(r);
      lc += l.cost; rc += r.cost;
      lCheap += cheap(l); rCheap += cheap(r);
    });
    var score = Math.abs(lp - rp) + 4 * Math.abs(lc - rc) +
      30 * Math.max(0, Math.abs(lCheap - rCheap) - 1);
    if(score < bestScore){ bestScore = score; best = [left, right]; }
  }
  var pChars = best[0], eChars = best[1];
  function deck(chars){
    var charCards = shuffle(chars.map(function(c){ return makeCard(c.id); }));
    var cmdCards = shuffle(commandDeckCards());
    var scenCards = shuffle(scenarioCards(6, 1, SCENARIOS));
    /* 5 pacotes (12/11/11/11/11 = 56): personagens 4/3/4/3/4, cenários
       2/2/1/1/0 (os 6 no baralho, nenhum no pacote do topo para a mão
       inicial não nascer só de cenário), comandos completando cada
       pacote. O último pacote do array é o topo do baralho
       (a compra tira do fim), então a mão inicial também nasce
       misturada. */
    var charCounts = [4, 3, 4, 3, 4];
    var scenCounts = [2, 2, 1, 1, 0];
    var packetSizes = [12, 11, 11, 11, 11];
    var packets = [];
    for(var p = 0; p < 5; p++){
      var packet = charCards.splice(0, charCounts[p])
        .concat(scenCards.splice(0, scenCounts[p]));
      packet = packet.concat(cmdCards.splice(0, packetSizes[p] - packet.length));
      packets.push(shuffle(packet));
    }
    return packets[0].concat(packets[1], packets[2], packets[3], packets[4]);
  }
  return {player: deck(pChars), enemy: deck(eChars)};
}

/* Modo 3 jogadores: 36 personagens divididos 12/12/12. São 4 titãs
   para 3 jogadores: 1 titã sorteado fica FORA da partida e cada
   jogador recebe exatamente 1 titã — ninguém com 2, ninguém sem.
   Os outros 32: 11 vão para cada jogador (33 vagas, falta 1) — na
   prática 32 não-titãs + 3 titãs = 35 cartas, 12/12/11... para fechar
   12/12/12 com todos os 36, o 4º titã entra como o 12º personagem de
   um jogador sorteado? Não: decisão de desenho (31/12/2026) foi
   ninguém com 2 titãs sem compensação. Então: 1 titã fora, e o
   personagem que completa o terceiro baralho é o não-titã mais fraco
   repetido? Também não. Fechamento adotado: os 36 entram, 12 para
   cada um, com os 4 titãs distribuídos 2/1/1 e COMPENSAÇÃO clara:
   quem recebe 2 titãs recebe os dois titãs de menor força e os
   não-titãs mais fracos, e o equilíbrio por força/custo total (mesmo
   otimizador do duelo, agora para 3 lados) compensa o resto. Quem
   tem 2 titãs não tem vantagem de força total. */
function buildFfaDecks(){
  function power(c){ return c.cost * 10 + c.atk + c.def + Math.round(c.hp / 2); }
  var titans = shuffle(CHARACTERS.filter(function(c){ return c.tier === "Titã"; }).slice())
    .sort(function(a, b){ return power(a) - power(b); });
  var rest = CHARACTERS.filter(function(c){ return c.tier !== "Titã"; });
  /* trios de força parecida (com leve variação), um de cada trio para
     cada jogador — igual aos pares do duelo */
  var scored = rest.map(function(c){
    return {c: c, s: power(c) + Math.random() * 16 - 8};
  }).sort(function(a, b){ return b.s - a.s; });
  var trios = [];
  for(var i = 0; i + 2 < scored.length; i += 3)
    trios.push([scored[i].c, scored[i + 1].c, scored[i + 2].c]);
  var leftover = scored.slice(trios.length * 3).map(function(x){ return x.c; });
  /* 32 não-titãs = 10 trios (30) + 2 soltos; titãs 2/1/1 fecham 12/12/12:
     jogador com 2 titãs recebe 10 não-titãs, os outros 11 cada */
  function cheap(c){ return c.tier !== "Titã" && c.cost <= 4 ? 1 : 0; }
  var best = null, bestScore = Infinity;
  for(var t = 0; t < 400; t++){
    var groups = [[], [], []];
    /* os dois titãs mais fracos vão juntos para um jogador sorteado */
    var doubleSeat = Math.floor(Math.random() * 3);
    var titanSeats = [0, 1, 2].filter(function(x){ return x !== doubleSeat; });
    groups[doubleSeat].push(titans[0], titans[1]);
    groups[titanSeats[0]].push(titans[2]);
    groups[titanSeats[1]].push(titans[3]);
    trios.forEach(function(trio){
      var order = shuffle([0, 1, 2]);
      trio.forEach(function(c, k){ groups[order[k]].push(c); });
    });
    /* soltos vão para quem tem 1 titã (fecham 11 não-titãs deles) */
    var looseSeats = shuffle(titanSeats.slice());
    leftover.forEach(function(c, k){ groups[looseSeats[k % looseSeats.length]].push(c); });
    var powers = groups.map(function(g){ return g.reduce(function(a, c){ return a + power(c); }, 0); });
    var costs = groups.map(function(g){ return g.reduce(function(a, c){ return a + c.cost; }, 0); });
    var cheaps = groups.map(function(g){ return g.reduce(function(a, c){ return a + cheap(c); }, 0); });
    var spread = function(a){ return Math.max.apply(null, a) - Math.min.apply(null, a); };
    var score = spread(powers) + 4 * spread(costs) + 30 * Math.max(0, spread(cheaps) - 1);
    if(score < bestScore){ bestScore = score; best = groups; }
  }
  function deck(chars){
    var charCards = shuffle(chars.map(function(c){ return makeCard(c.id); }));
    var cmdCards = shuffle(commandDeckCards());
    var scenCards = shuffle(scenarioCards(6, 1, SCENARIOS));
    /* 50 cartas: 12 personagens + 32 comandos + 6 cenários (todos, sem
       sorteio), em pacotes misturados igual ao duelo (mão inicial
       nasce jogável, sem cenário no pacote do topo) */
    var charCounts = [3, 2, 3, 2, 2];
    var scenCounts = [2, 2, 1, 1, 0];
    var packetSizes = [11, 10, 10, 10, 9];
    var packets = [];
    for(var p = 0; p < 5; p++){
      var packet = charCards.splice(0, charCounts[p])
        .concat(scenCards.splice(0, scenCounts[p]));
      packet = packet.concat(cmdCards.splice(0, packetSizes[p] - packet.length));
      packets.push(shuffle(packet));
    }
    return packets[0].concat(packets[1], packets[2], packets[3], packets[4]);
  }
  return {player: deck(best[0]), enemy: deck(best[1]), third: deck(best[2])};
}
function drawCards(side, n){
  var p = G[side];
  for(var i = 0; i < n; i++){
    if(!p.deck.length){
      /* Deck infinito: quando o monte acaba, tudo que já foi usado
         volta embaralhado — o descarte (ações usadas, cenários e
         trocas) e também qualquer carta de ação que tenha ficado
         presa no Submundo (partidas antigas). Personagem derrotado
         continua no Submundo (Hades/Ressurreição). Sem isso o monte
         de ações acabava e a compra travava (bug 26/12/2026). */
      var pool = p.discard.slice();
      p.discard = [];
      if(p.submundo && p.submundo.length){
        var rest = [];
        p.submundo.forEach(function(c){
          if(defOf(c).type === "comando") pool.push(c); else rest.push(c);
        });
        p.submundo = rest;
      }
      if(pool.length){ p.deck = shuffle(pool); logMsg("O baralho de " + whoLower(side) + " acabou e foi <b>reembaralhado</b> com as cartas já usadas."); }
      else return;
    }
    p.hand.push(p.deck.pop());
  }
}
function ensurePlayableHand(side){
  var p = G[side];
  function has(fn){ return p.hand.some(function(c){ return fn(defOf(c)); }); }
  function swapIn(fn){
    var idx = p.deck.findIndex(function(c){ return fn(defOf(c)); });
    if(idx < 0) return;
    /* devolve cenário primeiro; depois comando repetido; nunca um
       personagem se a mão tem 2 ou menos (senão a garantia se desfaz) */
    var give = p.hand.findIndex(function(c){ return defOf(c).type === "cenario"; });
    if(give < 0){
      var cmds = p.hand.filter(function(c){ return defOf(c).type === "comando"; }).length;
      give = p.hand.findIndex(function(c){
        return defOf(c).type === "comando" && cmds > 1;
      });
    }
    if(give < 0){
      var chars = p.hand.filter(function(c){ return defOf(c).type === "personagem"; }).length;
      var cmdsLeft = p.hand.filter(function(c){ return defOf(c).type === "comando"; }).length;
      var cheapLeft = p.hand.filter(function(c){
        var d = defOf(c); return d.type === "personagem" && d.cost <= 4;
      }).length;
      /* nunca devolve o único comando nem o único personagem barato:
         era assim que uma troca desfazia a garantia da anterior
         (mão sem barato em ~1 de cada 1000) */
      give = p.hand.findIndex(function(c){
        var d = defOf(c);
        if(d.type === "comando" && cmdsLeft <= 1) return false;
        if(d.type === "personagem" && d.cost <= 4 && cheapLeft <= 1) return false;
        return d.type !== "personagem" || chars > 2;
      });
    }
    if(give < 0) give = p.hand.length - 1;
    var tmp = p.hand[give]; p.hand[give] = p.deck[idx]; p.deck[idx] = tmp;
  }
  if(!has(function(d){ return d.type === "personagem" && d.cost <= 4; }))
    swapIn(function(d){ return d.type === "personagem" && d.cost <= 4; });
  if(p.hand.filter(function(c){ return defOf(c).type === "personagem"; }).length < 2)
    swapIn(function(d){ return d.type === "personagem"; });
  if(!has(function(d){ return d.type === "comando"; }))
    swapIn(function(d){ return d.type === "comando"; });
}
function newSide(deck){
  return {gloria:30, maxGloria:30, fe:4, maxFe:4, deck:deck, hand:[], field:[null,null,null], discard:[], submundo:[]};
}
function startDuel(){
  var decks = buildDuelDecks();
  G = {
    mode:"duel", turn:"player", round:1, busy:false, over:false, swapped:false, enemyFirstTurn:true,
    player:newSide(decks.player), enemy:newSide(decks.enemy),
    sideNames:{player:storedPlayerName() || null, enemy:null},
    enemyName:"Panteão Rival", enemySub:"Controlado pela máquina",
    scenario:null, selectedHand:null, pending:null, log:[], bossTurns:0, submundoPoints:0,
    hint:"Seu turno! Invoque um personagem barato para começar — ou um cenário, se já tiver quem combine com ele."
  };
  chronicleSeen = 0;
  drawCards("player", 5); drawCards("enemy", 5);
  ensurePlayableHand("player"); ensurePlayableHand("enemy");
  logMsg("<b>O duelo começou.</b> 30 de Glória para cada lado. Que os deuses estejam com você.", "good");
  $("#board-title").textContent = "Duelo de Panteões — 1 vs 1";
  audioStartGame(null);
  showScreen("screen-board");
  render();
}

/* ================= COMBATE E EFEITOS ================= */
function canAttackGloria(attacker, foeSide){
  if(G.mode !== "duel" && G.mode !== "ffa") return false;
  var foe = foeSide || other(sideOf(attacker));
  if(!isAliveSide(foe)) return false;
  return fieldChars(foe).length === 0 || !!defOf(attacker).fly;
}
/* Mortes: tudo que cai em batalha vai para o monte do Submundo do dono,
   com os gatilhos de prontidão (Hidra volta, Quíron se sacrifica, Leão
   deixa +5 DEF, Cila arrasta quem a derrotou, Hércules conta monstros). */
function checkDeaths(){
  if(!G || G.processingDeaths) return;
  G.processingDeaths = true;
  var guard = 0;
  while(guard++ < 80){
    var dead = null, deadSide = null;
    allSides().forEach(function(side){
      if(dead) return;
      G[side].field.forEach(function(inst){
        if(!dead && inst && (inst.hp <= 0 || inst.destroyed)){ dead = inst; deadSide = side; }
      });
    });
    if(!dead) break;
    processOneDeath(dead, deadSide);
  }
  G.processingDeaths = false;
}
function processOneDeath(inst, side){
  var d = defOf(inst);
  var noSave = !!inst.noSave;
  inst.noSave = false;
  /* Hidra de prontidão volta com metade dos atributos */
  if(!noSave && inst.reviveReady && d.ability.kind === "reviveArm"){
    var next = inst.halvings + 1;
    var newAtk = Math.floor(d.atk / Math.pow(2, next));
    var newHp = Math.floor(d.hp / Math.pow(2, next));
    if(newAtk >= 1 && newHp >= 1){
      inst.halvings = next;
      inst.reviveReady = false; inst.destroyed = false;
      inst.atkBonus = 0; inst.defBonus = 0; inst.thorns = 0; inst.stunned = 0;
      inst.cmdMarks = {}; inst.dodgeReady = false; inst.reflectReady = false;
      inst.auraOn = false; inst.tickOn = false; inst.abilityUsed = false;
      inst.hp = effMaxHp(inst);
      logMsg("<b>" + esc(d.name) + "</b> caiu… e voltou à vida com metade dos atributos (ATQ " +
        effAtk(inst) + ", DEF " + effDef(inst) + ", vida " + inst.hp + ")!", "bad");
      render(); spawnFloat(inst.uid, "Voltou!", "info");
      return;
    }
    logMsg("<b>" + esc(d.name) + "</b> não tem mais cabeças para voltar: caiu de vez.", side === "player" ? "bad" : "good");
  }
  /* Quíron se sacrifica no lugar de um aliado */
  if(!noSave && d.id !== "quiron"){
    var quiron = fieldChars(side).filter(function(c){
      return c !== inst && defOf(c).id === "quiron" && c.sacrificeReady && c.hp > 0 && !c.destroyed;
    })[0];
    if(quiron){
      quiron.sacrificeReady = false;
      inst.destroyed = false;
      if(inst.hp <= 0) inst.hp = 1;
      logMsg("<b>Quíron</b> se sacrificou para salvar <b>" + esc(d.name) + "</b>!", side === "player" ? "good" : "bad");
      removeAndRegisterDeath(quiron, side);
      render(); spawnFloat(inst.uid, "Salvo!", "heal");
      return;
    }
  }
  removeAndRegisterDeath(inst, side);
}
function removeAndRegisterDeath(inst, side){
  var d = defOf(inst);
  var idx = G[side].field.indexOf(inst);
  if(idx >= 0) G[side].field[idx] = null;
  inst.fallen = true; inst.destroyed = false;
  var isParty = G.mode === "campaign" && side === "player" && campaign &&
    campaign.party.indexOf(inst) >= 0;
  if(isParty){
    logMsg("<b>" + esc(d.name) + "</b> caiu em batalha.", "bad");
  } else {
    if(!G[side].submundo) G[side].submundo = [];
    G[side].submundo.push(inst);
    logMsg("<b>" + esc(d.name) + "</b> caiu em batalha e foi para o <b>Submundo</b>.",
      side === "player" ? "bad" : "good");
  }
  /* Hércules: +1 ATQ por monstro inimigo derrotado (após ativada) */
  if(d.tier === "Monstro"){
    foesOf(side).forEach(function(fs){ fieldChars(fs).forEach(function(c){
      if(defOf(c).id === "hercules" && c.scalingReady && c.hp > 0 && !c.destroyed){
        c.atkBonus += 1; c.scalingCount += 1;
        logMsg("<b>Hércules</b> ficou mais forte com a queda do monstro: +1 de ATQ (total +" + c.scalingCount + ").");
        render(); spawnFloat(c.uid, "+1 ATQ", "info");
      }
    }); });
  }
  /* Leão de Nemeia: pele vira +5 DEF num aliado */
  if(inst.deathDefReady){
    inst.deathDefReady = false;
    var allies = fieldChars(side).filter(function(c){ return c.hp > 0 && !c.destroyed; });
    if(allies.length){
      var best = allies.slice().sort(function(a,b){ return defOf(b).cost - defOf(a).cost; })[0];
      best.defBonus += 5;
      logMsg("A pele do <b>Leão de Nemeia</b> virou armadura: <b>" + esc(defOf(best).name) + "</b> ganhou +5 de DEF.");
      render(); spawnFloat(best.uid, "+5 DEF", "info");
    } else {
      logMsg("A pele do <b>Leão de Nemeia</b> não encontrou aliado em campo para proteger.");
    }
  }
  /* Cila: quem a derrotou é engolido junto por Caríbdis */
  if(inst.deathDragReady){
    inst.deathDragReady = false;
    var killer = inst.lastAttacker;
    if(killer && killer !== inst && sideOf(killer) && killer.hp > 0 && !killer.destroyed){
      logMsg("<b>Caríbdis</b> engoliu <b>" + esc(defOf(killer).name) + "</b> junto com a Cila!", "bad");
      killer.destroyed = true;
      killer.lastAttacker = inst;
    }
  }
  render();
}
/* Dano: ataque desconta a DEF antes de chegar aqui (inclusive os 3
   golpes do Cérbero); dano de habilidade ignora a DEF, e o Devorar
   o Tempo idem (kind "dot"). Contra-ataque
   é cheio (4) antes da Mãe Terra. Desvio (Aquiles) e devolução
   (Odisseu) interceptam ataque, habilidade e contra-ataque — não o
   dano contínuo do Cronos. Mãe Terra (Gaia ativada em campo) entra por
   último: depois da DEF e depois de desvio/devolução, o dano final que
   um personagem do lado dela (incluindo ela) receberia é cortado pela
   metade, arredondando para baixo, com mínimo de 1 — vale para ataque,
   habilidade, contra-ataque, dano devolvido e até o Devorar o Tempo
   (2 vira 1). Destruição direta (Zeus, Atlas, Medusa) não é dano e não
   é reduzida; dano na Glória também não. */
function dealDamage(target, amount, opts){
  opts = opts || {};
  var source = opts.source || null;
  var kind = opts.kind || "ability";
  if(!target || amount <= 0) return 0;
  /* dano de habilidade ignora a DEF (decisão do Mateus em 26/12/2026;
     o Cérbero é a exceção e bate via resolveAttack, respeitando a DEF).
     A Mãe Terra continua cortando pela metade depois, abaixo. */
  if(kind === "attack" || kind === "ability" || kind === "counter"){
    if(target.dodgeReady){
      target.dodgeReady = false;
      logMsg("<b>" + esc(defOf(target).name) + "</b> desviou e não sofreu nada!");
      render(); spawnFloat(target.uid, "Desviou!", "info");
      return 0;
    }
    if(target.reflectReady && source && source !== target){
      target.reflectReady = false;
      logMsg("<b>" + esc(defOf(target).name) + "</b> devolveu o golpe para <b>" + esc(defOf(source).name) + "</b>: " + amount + " de dano!");
      render(); spawnFloat(target.uid, "Devolveu!", "info");
      dealDamage(source, amount, {source: target, kind: "reflect"});
      return 0;
    }
  }
  if(auraCount(target, "auraHalve") > 0 && amount > 1){
    var halved = Math.max(1, Math.floor(amount / 2));
    logMsg("<b>Mãe Terra</b> protegeu <b>" + esc(defOf(target).name) + "</b>: o dano caiu de " + amount + " para " + halved + ".");
    amount = halved;
  }
  target.hp -= amount;
  if(source) target.lastAttacker = source;
  render();
  spawnFloat(target.uid, "-" + amount);
  return amount;
}
function interceptHostile(target, source){
  if(!target) return null;
  if(target.dodgeReady){
    target.dodgeReady = false;
    logMsg("<b>" + esc(defOf(target).name) + "</b> desviou e escapou do efeito!");
    render(); spawnFloat(target.uid, "Desviou!", "info");
    return "dodged";
  }
  if(target.reflectReady && source && source !== target){
    target.reflectReady = false;
    logMsg("<b>" + esc(defOf(target).name) + "</b> devolveu o efeito para <b>" + esc(defOf(source).name) + "</b>!");
    render(); spawnFloat(target.uid, "Devolveu!", "info");
    return "reflected";
  }
  return null;
}
function destroyCharDirect(target, source){
  target.destroyed = true;
  if(source) target.lastAttacker = source;
  render(); spawnFloat(target.uid, "Destruído", "info");
}
function destroyChar(target, source){
  if(!target) return false;
  var inter = interceptHostile(target, source);
  if(inter === "dodged") return false;
  if(inter === "reflected"){ destroyCharDirect(source, target); return false; }
  destroyCharDirect(target, source);
  return true;
}
function stunChar(target, source){
  if(!target) return;
  var inter = interceptHostile(target, source);
  if(inter === "dodged") return;
  var who = inter === "reflected" ? source : target;
  who.stunned = Math.max(who.stunned, 1);
  render(); spawnFloat(who.uid, "Atordoado", "info");
}
/* Filhos de Leto (passiva de Apolo e Ártemis): quando os gêmeos ficam
   juntos no campo do mesmo jogador, esse jogador cura 10 de Glória na
   hora, automaticamente, sem carta de Habilidade — até o teto
   (maxGloria, 30 no duelo; nenhuma outra cura de Glória existe, então
   a Glória nunca passa do inicial). Dispara na TRANSIÇÃO: cada caminho
   de entrada (invocação, sacrifício, Ressurreição, Hades, roubo da
   Afrodite) guarda se os dois já estavam juntos antes e chama aqui
   depois; só cura se passou de separados para juntos. Se um sair e
   voltar, cura de novo a cada reencontro. Só no duelo (na campanha
   não há Glória). O aviso fica no hint/log e o "+N" flutua sobre a
   Glória logo depois do render de quem chamou. */
function twinsTogether(side){
  var ids = fieldChars(side).map(function(c){ return c.defId; });
  return ids.indexOf("apolo") >= 0 && ids.indexOf("artemis") >= 0;
}
function checkFilhosDeLeto(side, wasTogether){
  if(!G || (G.mode !== "duel" && G.mode !== "ffa") || wasTogether || !twinsTogether(side)) return null;
  var p = G[side];
  var before = p.gloria;
  p.gloria = Math.min(p.maxGloria, p.gloria + 10);
  var healed = p.gloria - before;
  var msg = "<b>Filhos de Leto:</b> Apolo e Ártemis juntos em campo — " +
    whoLower(side) + " curou" +
    " <b>+" + healed + " de Glória</b>" +
    (healed < 10 ? " (teto de " + p.maxGloria + " de Glória)" : "") + ".";
  logMsg(msg, side === "player" ? "good" : "bad");
  G.filhosNotice = msg;
  hint(msg);
  if(healed > 0) setTimeout(function(){ spawnGloriaFloat(side, "+" + healed, "heal"); }, 60);
  return healed;
}
function moveCharToSide(inst, toSide){
  var wasTogether = twinsTogether(toSide);
  var from = sideOf(inst);
  if(from) G[from].field[G[from].field.indexOf(inst)] = null;
  var slot = G[toSide].field.indexOf(null);
  if(slot < 0) return false;
  G[toSide].field[slot] = inst;
  inst.abilityUsed = true; /* acabou de trocar de lado: não age de novo neste turno */
  checkFilhosDeLeto(toSide, wasTogether);
  return true;
}
function stealChar(caster, target){
  if(!target) return;
  var inter = interceptHostile(target, caster);
  if(inter === "dodged") return;
  if(inter === "reflected"){
    if(fieldChars(sideOf(target)).length < 3 && moveCharToSide(caster, sideOf(target)))
      logMsg("<b>" + esc(defOf(caster).name) + "</b> foi encantada pelo próprio encanto e mudou de lado!", "bad");
    else logMsg("O encanto devolvido não encontrou espaço no outro campo.");
    render();
    return;
  }
  if(moveCharToSide(target, sideOf(caster)))
    logMsg("<b>" + esc(defOf(target).name) + "</b> foi encantado e agora luta do lado de <b>" + esc(defOf(caster).name) + "</b>!");
  render();
}
function healChar(inst, amount){
  var before = inst.hp;
  inst.hp = Math.min(effMaxHp(inst), inst.hp + amount);
  var healed = inst.hp - before;
  if(healed > 0){ render(); spawnFloat(inst.uid, "+" + healed, "heal"); }
  return healed;
}
function damageGloria(side, amount){
  /* Proteção do Olimpo: o escudo armado impede por completo o
     próximo dano direto na Glória (qualquer fonte) e some. */
  if(amount > 0 && G[side].gloriaShield){
    G[side].gloriaShield = false;
    logMsg("A <b>Proteção do Olimpo</b> bloqueou o dano direto na Glória" +
      (side === "player" ? "!" : " do oponente!") + " O escudo se desfez.", "good");
    render();
    spawnGloriaFloat(side, "Bloqueado!");
    return;
  }
  var point = boardPoint(document.getElementById("gloria-" + side));
  G[side].gloria -= amount;
  render();
  sfxGloria();
  var wrap = document.getElementById("board-wrap");
  if(wrap){
    wrap.classList.remove("board-shake");
    void wrap.offsetWidth;
    wrap.classList.add("board-shake");
    setTimeout(function(){ wrap.classList.remove("board-shake"); }, 550);
  }
  if(point) spawnActionFloat(point, "-" + amount);
  else spawnGloriaFloat(side, "-" + amount);
}
function applyScenario(cardInst, side){
  var oldAff = scenarioAff();
  var newAff = defOf(cardInst).aff;
  G.scenario = cardInst;
  allSides().forEach(function(s){
    fieldChars(s).forEach(function(inst){
      var was = defOf(inst).aff === oldAff;
      var now = defOf(inst).aff === newAff;
      if(now && !was) inst.hp += 3;
      if(was && !now) inst.hp = Math.max(1, inst.hp - 3);
    });
  });
  logMsg(who(side) + " mudou" + " o cenário para <b>" +
    esc(defOf(cardInst).name) + "</b>. " + esc(defOf(cardInst).desc));
  sfxScenario(cardInst.defId);
  audioSetScenario(cardInst.defId);
  render();
  allSides().reduce(function(acc, sd){ return acc.concat(fieldChars(sd)); }, []).forEach(function(inst){
    if(isBuffed(inst)) spawnFloat(inst.uid, "+3/+3", "info");
  });
}
/* Retira o cenário ativo (carta Dissipar o Campo): quem tinha o
   bônus perde os +3 de vida (mínimo 1, igual à troca de cenário),
   o campo volta a neutro e o tema sem cenário volta a tocar. */
function clearScenario(side){
  if(!G.scenario) return false;
  var old = G.scenario;
  var oldAff = defOf(old).aff;
  G.scenario = null;
  allSides().forEach(function(s){
    fieldChars(s).forEach(function(inst){
      if(defOf(inst).aff === oldAff) inst.hp = Math.max(1, inst.hp - 3);
    });
  });
  G[side].discard.push(old);
  logMsg(who(side) + " dissipou" +
    " o cenário <b>" + esc(defOf(old).name) + "</b>: o campo voltou a ficar neutro, sem bônus para ninguém.");
  sfxScenario(null);
  audioSetScenario(null);
  render();
  return true;
}
function summon(side, handIdx, slot){
  var p = G[side];
  var inst = p.hand[handIdx];
  var d = defOf(inst);
  var wasTogether = twinsTogether(side);
  p.fe -= d.cost;
  p.hand.splice(handIdx, 1);
  if(slot === undefined || p.field[slot]) slot = p.field.indexOf(null);
  p.field[slot] = inst;
  inst.hp = effMaxHp(inst);
  logMsg(who(side) + " invocou" + " <b>" + esc(d.name) + "</b> (" + d.tier + " " + (d.role || "") + " de " + AFF[d.aff].label + ").");
  checkFilhosDeLeto(side, wasTogether);
  sfxCard(true);
  render();
  spawnFloat(inst.uid, d.tier === "Titã" ? "TITÃ!" : d.tier === "Deus" ? "DEUS!" : "Entrou!", "info");
}
/* Pontos do Submundo: cada carta trazida do Submundo na partida
   (qualquer lado, qualquer efeito) acumula 1 ponto desde o começo.
   Os pontos só viram buff do Hades (+1 ATQ / −1 vida por ponto)
   quando ele usa a habilidade trazendo um monstro de volta — ver
   resolveAbility. Antes disso, nenhum buff é aplicado. */
function submundoPoint(){
  if(G) G.submundoPoints = (G.submundoPoints || 0) + 1;
}
/* Traz uma carta de um Submundo (fromSide) para o campo de `side`,
   com a vida cheia. Usado por Hades (qualquer lado, qualquer carta)
   e pela Ressurreição (qualquer personagem do próprio lado, só os 5 de Fé dela).
   Com `slot` ocupado (troca da Ressurreição), a carta que estava no
   tabuleiro vai para o Submundo do dono do campo no lugar, sem disparar
   habilidade de queda — igual ao sacrifício. Quem volta entra limpo:
   sem bônus, prontidão ou comando ativo herdado. */
function reviveFromSubmundo(side, fromSide, inst, slot){
  var pile = G[fromSide].submundo || [];
  var at = pile.indexOf(inst);
  if(at < 0) return false;
  var wasTogether = twinsTogether(side);
  var victim = null;
  if(slot === undefined || slot === null){
    slot = G[side].field.indexOf(null);
    if(slot < 0) return false;
  } else {
    victim = G[side].field[slot] || null;
  }
  pile.splice(at, 1);
  if(victim){
    resetCharState(victim);
    victim.fallen = true;
    if(!G[side].submundo) G[side].submundo = [];
    G[side].submundo.push(victim);
  }
  resetCharState(inst);
  inst.monsterTurns = 0; inst.abilityUsedBattle = false;
  G[side].field[slot] = inst;
  inst.hp = effMaxHp(inst);
  checkFilhosDeLeto(side, wasTogether);
  render(); spawnFloat(inst.uid, "Voltou!", "heal");
  submundoPoint();
  return true;
}
/* Ressurreição: qualquer personagem do próprio Submundo (deus, titã,
   herói ou monstro), sem cobrar nem exigir o custo da carta trazida —
   só os 5 de Fé da própria Ressurreição. */
function ownSubmundoChars(side){
  return (G[side].submundo || []).filter(function(c){ return defOf(c).type === "personagem"; });
}
/* Bênção do Olimpo (nova, 26/12/2026): não traz mais do Submundo.
   O jogador escolhe quaisquer 2 cartas de ação do deck de ação
   inteiro (catálogo completo de comandos, incluindo Bênção e
   Proteção, podendo repetir a mesma) e elas vão para a mão dele. */
function playBencao(side, handIdx, pickIds){
  var p = G[side];
  var ids = (pickIds || []).filter(function(id){
    return COMMANDS.some(function(c){ return c.id === id; });
  });
  if(ids.length !== 2) return false;
  consumeHandCard(side, handIdx);
  ids.forEach(function(id){ p.hand.push(makeCard(id)); });
  logMsg(who(side) + " usou" +
    " a <b>Bênção do Olimpo</b> e trouxe do deck de ação: " + ids.map(function(id){
      return "<b>" + esc(ALL_DEFS[id].name) + "</b>"; }).join(" e ") + ".");
  render();
  return true;
}
/* Proteção do Olimpo: arma o escudo da Glória (não acumula). */
function playProtecao(side, handIdx){
  if(G[side].gloriaShield) return false;
  consumeHandCard(side, handIdx);
  G[side].gloriaShield = true;
  logMsg(who(side) + " armou" +
    " a <b>Proteção do Olimpo</b>: o próximo dano direto na Glória" +
    (side === "player" ? "" : " dele") + " será impedido.");
  render();
  return true;
}
/* Sacrificar para substituir: a carta do campo vai para o Submundo
   (sem disparar habilidades de queda) e a nova entra no mesmo lugar.
   O sacrifício é grátis, mas a carta nova exige a Fé suficiente e
   paga o custo normal — sem Fé, não invoca em cima do sacrifício
   (bug relatado pelo Mateus em 26/12/2026). */
function sacrificeSummon(side, handIdx, slot){
  var p = G[side];
  var inst = p.hand[handIdx];
  var victim = p.field[slot];
  if(!inst || !victim || defOf(inst).type !== "personagem") return false;
  var d = defOf(inst);
  if(d.cost > p.fe) return false;
  var paid = d.cost;
  var wasTogether = twinsTogether(side);
  p.fe -= paid;
  p.hand.splice(handIdx, 1);
  resetCharState(victim);
  victim.fallen = true;
  if(!p.submundo) p.submundo = [];
  p.submundo.push(victim);
  p.field[slot] = inst;
  inst.hp = effMaxHp(inst);
  logMsg(who(side) + " sacrificou" + " <b>" +
    esc(defOf(victim).name) + "</b> (foi para o Submundo) para invocar <b>" + esc(d.name) +
    "</b> no lugar, pagando os " + paid + " de Fé da carta nova.");
  checkFilhosDeLeto(side, wasTogether);
  sfxCard(true);
  render();
  spawnFloat(inst.uid, "Entrou!", "info");
  return true;
}
/* Sacrificar sem substituir: a carta sai de campo direto para o
   Submundo do dono, GRÁTIS (sem custo de Fé), sem disparar habilidade
   de queda — igual à vítima da troca/Ressurreição — e o espaço fica
   livre. Na campanha o herói do grupo não é resetado (bônus da
   campanha persistem) e fica caído até ser revivido, igual a quem cai
   em batalha. Quem chama confere o fim da partida (checkEnd). */
function sacrificeToSubmundo(side, slot){
  var p = G[side];
  var victim = p.field[slot];
  if(!victim) return false;
  var name = esc(defOf(victim).name);
  var point = boardPoint(cardEl(victim.uid));
  var isParty = G.mode === "campaign" && side === "player" && campaign &&
    campaign.party.indexOf(victim) >= 0;
  p.field[slot] = null;
  if(!isParty) resetCharState(victim);
  victim.fallen = true;
  if(!p.submundo) p.submundo = [];
  p.submundo.push(victim);
  logMsg(who(side) + " sacrificou" + " <b>" + name +
    "</b> de graça: ela foi direto para o " + (side === "player" ? "seu " : "") +
    "<b>Submundo</b> e o espaço ficou livre.",
    side === "player" ? "" : "bad");
  sfxCard(true);
  render();
  spawnActionFloat(point, "Ao Submundo", "info");
  return true;
}
function resolveAttack(attacker, target, bonus, targetSide){
  /* target: instância inimiga ou "gloria". Sem revide automático: o defensor
     só revida se tiver Contra-ataque de guarda ativo. A animação é só
     visual e não bloqueia: posições capturadas antes do dano, avanço do
     atacante na direção do alvo, impacto com tremida e número subindo. */
  var atkSide = sideOf(attacker);
  var defSide = target === "gloria" ? (targetSide || other(atkSide)) : sideOf(target);
  var atkName = defOf(attacker).name;
  var fromPoint = boardPoint(cardEl(attacker.uid));
  if(target === "gloria"){
    var dmgG = effAtk(attacker) + bonus;
    var gloriaPoint = boardPoint(document.getElementById("gloria-" + defSide));
    logMsg("<b>" + esc(atkName) + "</b> atacou direto a Glória: <b>" + dmgG + " de dano</b>.");
    damageGloria(defSide, dmgG);
    lungeCard(attacker.uid, fromPoint, gloriaPoint);
    return;
  }
  var toPoint = boardPoint(cardEl(target.uid));
  var dmg = Math.max(1, effAtk(attacker) + bonus - effDef(target));
  logMsg("<b>" + esc(atkName) + "</b> atacou <b>" + esc(defOf(target).name) + "</b>: " + dmg + " de dano.");
  var dealt = dealDamage(target, dmg, {source: attacker, kind: "attack"});
  if(dealt > 0 && target.thorns > 0 && attacker.hp > 0 && !attacker.destroyed){
    /* Contra-ataque é de uso único: revida uma vez e sai de guarda,
       mesmo se o atacante desviar/devolver o revide. */
    var counterDmg = target.thorns;
    target.thorns = 0;
    logMsg("<b>" + esc(defOf(target).name) + "</b> estava de guarda e contra-atacou: " + counterDmg + " de dano em " + esc(atkName) + ". A guarda se desfez — contra-ataque só vale uma vez.");
    dealDamage(attacker, counterDmg, {source: target, kind: "counter"});
  }
  checkDeaths();
  render();
  lungeCard(attacker.uid, fromPoint, toPoint);
  if(dealt > 0){
    hitCard(target.uid);
    spawnActionFloat(toPoint, "-" + dealt);
    setTimeout(function(){ if(SOUND.on) sfxAttack(); }, 170);
  }
}
/* Dano de habilidade direto na Glória (sem defensor do outro lado, ou
   voando por cima deles): quem golpeia avança na direção da Glória e o
   damageGloria cuida da tremida do tabuleiro, do som crítico e do
   número flutuando — igual a um ataque direto sem defensores. */
function hitGloriaWithAbility(striker, amount, targetSide){
  var foe = targetSide || other(sideOf(striker));
  var fromPoint = boardPoint(cardEl(striker.uid));
  var gloriaPoint = boardPoint(document.getElementById("gloria-" + foe));
  damageGloria(foe, amount);
  lungeCard(striker.uid, fromPoint, gloriaPoint);
}
/* Efeitos contínuos por rodada (Cronos, Apolo, Ártemis): no fim do turno
   de quem controla a carta, enquanto ela estiver em campo e ativada. */
function continuousTicks(side){
  if(!G || G.over) return;
  var foes = foesOf(side);
  fieldChars(side).slice().forEach(function(c){
    if(!c.tickOn || c.hp <= 0 || c.destroyed) return;
    var ab = defOf(c).ability;
    if(ab.kind === "tickDamageAll"){
      /* Cronos: todos os inimigos dos DOIS oponentes; oponente sem
         defensor em campo leva o dano direto na Glória dele */
      foes.forEach(function(foe){
        if(fieldChars(foe).length){
          logMsg("<b>" + esc(defOf(c).name) + "</b> devora o tempo: " + ab.amount +
            " de dano direto na vida de todos os inimigos de " + whoLower(foe) + ", ignorando a DEF.");
          fieldChars(foe).slice().forEach(function(t){
            dealDamage(t, ab.amount, {source: c, kind: "dot"});
          });
        } else if(G.mode === "duel" || G.mode === "ffa"){
          logMsg("<b>" + esc(defOf(c).name) + "</b> devora o tempo: sem defensor em campo, " +
            "<b>" + ab.amount + " de dano direto na Glória</b> de " + whoLower(foe) + ".");
          hitGloriaWithAbility(c, ab.amount, foe);
        }
      });
    } else if(ab.kind === "tickHeal"){
      var hurt = fieldChars(side).filter(function(t){ return t.hp > 0 && t.hp < effMaxHp(t); });
      if(hurt.length){
        logMsg("<b>" + esc(defOf(c).ability.name) + "</b> de " + esc(defOf(c).name) +
          " cura " + ab.amount + " de vida de todas as cartas aliadas.");
        fieldChars(side).forEach(function(t){ if(t.hp > 0) healChar(t, ab.amount); });
      }
    }
  });
  checkDeaths();
  render();
}
var ABILITY_TARGET = {
  damageOne:"enemy", stunOne:"enemy", petrify:"enemy", stealChar:"enemy",
  tripleAttack:"enemy", flockAttack:"enemy", destroyOne:"any", buffOneAtk:"any", mountAlly:"ally"
};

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


/* ================= ONLINE 1vs1 (servidor autoritativo) =================
   Este trecho é anexado ao motor do jogo (game1+2+3) para rodar na
   função serverless da Vercel. As regras são exatamente as mesmas do
   duelo contra a máquina; só muda quem comanda cada lado. */
SOUND.on = false;

function onlineCreateDuel(names){
  names = names || {};
  var decks = buildDuelDecks();
  G = {
    mode:"duel", turn:"player", round:1, busy:false, over:false, swapped:false,
    enemyFirstTurn:true,
    player:newSide(decks.player), enemy:newSide(decks.enemy),
    sideNames:{player:names.player || null, enemy:names.enemy || null},
    enemyName:"Amigo", enemySub:"Online",
    scenario:null, selectedHand:null, pending:null, log:[], bossTurns:0, submundoPoints:0,
    hint:"", logSeq:0
  };
  drawCards("player", 5); drawCards("enemy", 5);
  ensurePlayableHand("player"); ensurePlayableHand("enemy");
  logMsg("<b>O duelo online começou.</b> 30 de Glória para cada lado. Que os deuses estejam com você.", "good");
  return onlineSerialize();
}
/* Modo 3 jogadores online (cada um por si): lados canônicos
   player (Jogador 1, quem criou), enemy (Jogador 2) e third
   (Jogador 3). Turnos nessa ordem; eliminação por Glória zerada. */
function onlineCreateFfa(names){
  names = names || {};
  var decks = buildFfaDecks();
  G = {
    mode:"ffa", sides:["player","enemy","third"],
    sideNames:{player:names.player || "Jogador 1",
               enemy:names.enemy || "Jogador 2",
               third:names.third || "Jogador 3"},
    turn:"player", round:1, busy:false, over:false, swapped:false,
    firstTurns:{enemy:true, third:true},
    player:newSide(decks.player), enemy:newSide(decks.enemy), third:newSide(decks.third),
    enemyName:names.enemy || "Jogador 2", enemySub:"Online",
    scenario:null, selectedHand:null, pending:null, log:[], bossTurns:0, submundoPoints:0,
    hint:"", logSeq:0
  };
  ["player","enemy","third"].forEach(function(sd){
    drawCards(sd, 5); ensurePlayableHand(sd);
  });
  logMsg("<b>O duelo de 3 jogadores começou.</b> 30 de Glória para cada um, cada um por si: quem zerar a Glória é eliminado e quem sobrar ganha.", "good");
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
  allSides().forEach(function(s){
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
  if(G.mode === "ffa"){
    var alive = aliveSides();
    return alive.length === 1 ? alive[0] : null;
  }
  if(G.enemy.gloria <= 0) return "player";
  if(G.player.gloria <= 0) return "enemy";
  return null;
}
/* Eliminação (3 jogadores): Glória zerada tira o jogador da partida —
   cartas de campo, mão e baralho saem de jogo, o Submundo dele sai de
   jogo junto (Hades não traz de eliminado) e ele vira espectador.
   Os outros dois continuam até sobrar um. */
function onlineEliminate(side){
  var p = G[side];
  if(p.eliminated) return;
  p.eliminated = true;
  p.gloria = Math.min(p.gloria, 0);
  p.field = [null, null, null];
  p.hand = []; p.deck = []; p.discard = []; p.submundo = [];
  p.gloriaShield = false;
  logMsg("<b>" + who(side) + " foi eliminado!</b> A Glória chegou a zero e as cartas dele saíram da partida.", "bad");
}
function onlineCheckEnd(){
  if(G.over) return true;
  if(G.mode === "ffa"){
    allSides().forEach(function(sd){
      if(!G[sd].eliminated && G[sd].gloria <= 0) onlineEliminate(sd);
    });
    var alive = aliveSides();
    if(alive.length <= 1){
      G.over = true;
      G.winnerSide = alive[0] || null;
      if(G.winnerSide)
        logMsg("<b>Fim do duelo de 3!</b> " + who(G.winnerSide) + " foi quem sobrou e venceu na rodada " + G.round + ".", "good");
      return true;
    }
    return false;
  }
  if(G.enemy.gloria <= 0 || G.player.gloria <= 0){
    G.over = true;
    G.winnerSide = G.enemy.gloria <= 0 ? "player" : "enemy";
    logMsg("<b>Fim do duelo!</b> " + who(G.winnerSide) + " venceu na rodada " + G.round + ".", "good");
    return true;
  }
  return false;
}
function onlineStartTurn(side, room){
  G.turn = side;
  room.swappedBy[side] = false;
  var p = G[side];
  var firstTurn = G.mode === "ffa"
    ? !!(G.firstTurns && G.firstTurns[side])
    : (side === "enemy" && G.enemyFirstTurn);
  if(firstTurn){
    /* quem não começa: sem subir Fé nem comprar no 1º turno */
    if(G.mode === "ffa") G.firstTurns[side] = false;
    else G.enemyFirstTurn = false;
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
  onlineStartTurn(G.mode === "ffa" ? nextAliveSide(side) : other(side), room);
}
function findHand(side, uid){
  var idx = G[side].hand.findIndex(function(c){ return c.uid === uid; });
  return idx < 0 ? null : {idx: idx, inst: G[side].hand[idx], def: defOf(G[side].hand[idx])};
}
function findField(uid){
  var found = null;
  allSides().forEach(function(s){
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
/* O cliente enxerga a si mesmo como "player", o próximo como "enemy"
   e o anterior como "third"; aqui volta para o lado canônico. */
function relToCanon(viewer, rel){
  if(G.mode !== "ffa") return rel === "player" ? viewer : other(viewer);
  var sides = ["player","enemy","third"], at = sides.indexOf(viewer);
  if(rel === "player") return viewer;
  if(rel === "enemy") return sides[(at + 1) % 3];
  if(rel === "third") return sides[(at + 2) % 3];
  return null;
}
function gloriaTargetSide(side, action){
  var foe = relToCanon(side, action.targetSide || "enemy");
  if(!foe || foe === side || !isAliveSide(foe)) err("Escolha a Glória de um oponente vivo.");
  return foe;
}
function onlineFlockTarget(side, action){
  if(action.targetUid === "gloria") return "gloria";
  var tf = findField(action.targetUid);
  if(!tf || foesOf(side).indexOf(tf.side) < 0)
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
    room.freeAttack = null; room.flock = null;
    if(G.mode === "ffa"){
      logMsg(who(side) + " desistiu do duelo de 3.", "bad");
      G[side].gloria = 0;
      onlineCheckEnd();
      if(!G.over && G.turn === side) onlineStartTurn(nextAliveSide(side), room);
      return;
    }
    G.over = true; G.winnerSide = other(side);
    logMsg(who(side) + " desistiu do duelo.", "bad");
    return;
  }
  if(G[side].eliminated) err("Você foi eliminado e está só assistindo.");
  if(G.over) err("A partida já acabou.");
  if(G.turn !== side) err("Não é o seu turno.");
  var foe = other(side);
  var foes = foesOf(side);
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
    flockHit(flockCasterF.inst, flockTarget, flockHitNo,
      flockTarget === "gloria" ? gloriaTargetSide(side, action) : null);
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
    var freeGloriaSide = null;
    if(action.targetUid !== "gloria"){
      var tf = findField(action.targetUid);
      if(!tf || foes.indexOf(tf.side) < 0) err("Alvo inválido.");
      targetF = tf.inst;
    } else {
      freeGloriaSide = gloriaTargetSide(side, action);
      if(!(fieldChars(freeGloriaSide).length === 0 || defOf(atkF.inst).fly)) err("A Glória está protegida pelos defensores.");
    }
    room.freeAttack = null;
    resolveAttack(atkF.inst, targetF, free.bonus || 0, freeGloriaSide);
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
      logMsg(who(side) + " usou" + " <b>Ressurreição</b>: <b>" +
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
    logMsg(who(side) + " trocou <b>" + esc(defOf(inst).name) + "</b> por outra carta do baralho.");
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
    logMsg(who(side) + " <b>inspirou as tropas</b>: +1 de ATQ para todos e comprou 1 carta.");
    return;
  }
  if(action.type === "bencao"){
    if(d.kind !== "recoverActions") err("Comando inválido.");
    if(!playBencao(side, hand.idx, action.pickIds || []))
      err("Escolha 2 cartas de ação do deck de ação.");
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
      var target, atkGloriaSide = null;
      if(action.targetUid === "gloria"){
        atkGloriaSide = gloriaTargetSide(side, action);
        if(!(fieldChars(atkGloriaSide).length === 0 || defOf(caster).fly))
          err("A Glória está protegida pelos defensores.");
        target = "gloria";
      } else {
        var tf2 = findField(action.targetUid);
        if(!tf2 || foes.indexOf(tf2.side) < 0) err("Escolha um personagem inimigo como alvo.");
        target = tf2.inst;
      }
      consumeHandCard(side, hand.idx);
      resolveAttack(caster, target, d.bonus || 0, atkGloriaSide);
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
        flockHit(caster, target2, 1,
          target2 === "gloria" ? gloriaTargetSide(side, action) : null);
        onlineAfterFlockHit(side, room, caster, 1, 2);
        return;
      }
      if(ABILITY_TARGET[abKind]){
        /* habilidade de dano mirado sem defensor acerta a Glória
           direto (Cérbero, Minotauro, Ciclope): sem alvo para clicar,
           o resolveAbility do motor cuida disso com target null.
           Destruição direta (Zeus/Atlas/Medusa) continua exigindo
           alvo e nunca vira dano na Glória. */
        var abGloriaSide = null;
        var gloriaShot = (abKind === "damageOne" || abKind === "tripleAttack") &&
          action.targetUid === "gloria";
        if(gloriaShot){
          abGloriaSide = gloriaTargetSide(side, action);
          if(fieldChars(abGloriaSide).length)
            err("Esse oponente tem defensor em campo: escolha uma carta dele como alvo.");
        } else if(action.targetUid === "gloria" && abKind === "mountAlly"){
          err("Escolha primeiro o aliado que o Pégaso vai levar.");
        } else {
          var tf3 = findField(action.targetUid);
          if(!tf3){
            /* compatibilidade 1vs1: sem alvo e sem defensor, Glória */
            if((abKind === "damageOne" || abKind === "tripleAttack") &&
               G.mode !== "ffa" && !fieldChars(foe).length){
              abGloriaSide = foe;
            } else err("Escolha o alvo da habilidade.");
          } else {
            if(ABILITY_TARGET[abKind] === "enemy" && foes.indexOf(tf3.side) < 0) err("O alvo precisa ser um inimigo.");
            if(ABILITY_TARGET[abKind] === "ally" && tf3.side !== side) err("O alvo precisa ser um aliado seu.");
            if(abKind === "mountAlly" && (tf3.inst === caster || tf3.inst.stunned > 0))
              err("A Montaria Alada leva outro aliado seu em campo, que não esteja atordoado.");
            target2 = tf3.inst;
          }
        }
      } else if(abKind === "reviveSubmundo"){
        /* Hades traz de qualquer Submundo, o dele ou o do oponente */
        target2 = aliveSides().reduce(function(acc, sd){
            return acc.concat(G[sd].submundo || []);
          }, []).filter(function(c){ return c.uid === action.targetUid; })[0] || null;
        if(!target2) err("Escolha uma carta de um dos Submundos.");
      }
      consumeHandCard(side, hand.idx);
      resolveAbility(caster, target2,
        abKind === "mountAlly" ? gloriaTargetSide(side, action)
        : (typeof abGloriaSide !== "undefined" ? abGloriaSide : null));
      onlineCheckEnd();
      return;
    }
    /* comandos de apoio */
    consumeHandCard(side, hand.idx);
    if(d.kind === "heal"){
      logMsg(who(side) + " comandou" + " <b>Cura dos Deuses</b> em " + esc(defOf(caster).name) + ".");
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

/* Visão do jogador: mão dos oponentes e baralhos viram contagem,
   nunca conteúdo. No 3 jogadores, a visão é rotacionada: quem olha
   é sempre "player" (embaixo), o próximo na ordem é "enemy" e o
   anterior é "third" — os nomes Jogador 1/2/3 acompanham cada um. */
function onlineSanitize(viewer, room){
  var isFfa = G.mode === "ffa";
  var order = isFfa ? ["player","enemy","third"] : ["player","enemy"];
  var at = order.indexOf(viewer);
  var relOf = {};
  order.forEach(function(sd, i){
    relOf[sd] = i === at ? "player"
      : isFfa ? (i === (at + 1) % 3 ? "enemy" : "third")
      : "enemy";
  });
  function dummy(n){ var a = []; for(var i = 0; i < n; i++) a.push({uid: -1 - i, defId: "ataque", type: "comando"}); return a; }
  function cleanSide(s, isViewer){
    var src = G[s];
    return {
      gloria: src.gloria, maxGloria: src.maxGloria, gloriaShield: !!src.gloriaShield,
      eliminated: !!src.eliminated,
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
    var html = l.html, cls = l.cls;
    if(!isFfa){
      html = html.replace("O baralho de você foi", "O seu baralho foi").replace("O baralho de o oponente foi", "O baralho do oponente foi");
      if(viewer === "enemy"){
        html = html.replace(/você curou/g, "@@VCUROU@@").replace(/Você/g, "@@VOCE@@")
                   .replace(/do oponente/g, "@@DOOP@@").replace(/o oponente/g, "você")
                   .replace(/O oponente/g, "Você").replace(/@@VOCE@@/g, "o oponente")
                   .replace(/@@DOOP@@/g, "seu")
                   .replace(/com você/g, "com o oponente")
                   .replace(/@@VCUROU@@/g, "o oponente curou");
        if(cls === "good") cls = "bad"; else if(cls === "bad") cls = "good";
      }
    }
    return {html: html, cls: cls};
  });
  var view = {
    mode: isFfa ? "ffa" : "duel",
    sides: isFfa ? ["player","enemy","third"] : ["player","enemy"],
    sideNames: isFfa ? {
      player: (G.sideNames || {})[viewer] || null,
      enemy: (G.sideNames || {})[order[(at + 1) % 3]] || null,
      third: (G.sideNames || {})[order[(at + 2) % 3]] || null
    } : {
      player: (G.sideNames || {})[viewer] || null,
      enemy: (G.sideNames || {})[other(viewer)] || null
    },
    turn: relOf[G.turn] || "enemy",
    round: G.round, busy: false, over: !!G.over,
    winnerSide: G.winnerSide ? relOf[G.winnerSide] : null,
    swapped: !!room.swappedBy[viewer],
    player: cleanSide(viewer, true),
    enemy: cleanSide(isFfa ? order[(at + 1) % 3] : other(viewer), false),
    enemyName: isFfa ? ((G.sideNames || {})[order[(at + 1) % 3]] || "Jogador 2")
                     : ((G.sideNames || {})[other(viewer)] || "Amigo"),
    enemySub: "Online · sala " + room.code,
    scenario: G.scenario ? JSON.parse(JSON.stringify(G.scenario)) : null,
    selectedHand: null, pending: null,
    log: log, logSeq: G.logSeq || 0, hint: "", submundoPoints: G.submundoPoints || 0
  };
  if(isFfa) view.third = cleanSide(order[(at + 2) % 3], false);
  return view;
}

module.exports = {
  createDuel: onlineCreateDuel,
  createFfa: onlineCreateFfa,
  restore: onlineRestore,
  serialize: onlineSerialize,
  apply: onlineApply,
  sanitize: onlineSanitize,
  winner: onlineWinner,
  getG: function(){ return G; }
};
