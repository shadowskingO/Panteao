/* Gera lib/engine.js: o mesmo motor do jogo (game1+2+3) com stubs de
   DOM/áudio para rodar na função serverless, + lib/server-part.js. */
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const stubs = `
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
`;
const parts = ["game1.js", "game2.js", "game3.js"].map(f => fs.readFileSync(path.join(root, f), "utf8"));
const serverPart = fs.readFileSync(path.join(root, "lib", "server-part.js"), "utf8");
fs.writeFileSync(path.join(root, "lib", "engine.js"),
  "/* GERADO por tools/build-engine.js — não editar à mão. */\n" + stubs + "\n" + parts.join("\n") + "\n" + serverPart);
console.log("lib/engine.js gerado");
