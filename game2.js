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
