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
