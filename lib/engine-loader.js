/* Carrega o motor do jogo (game1+2+3 + lib/server-part.js) no servidor,
   com stubs de DOM/áudio. Assim as regras online são exatamente as
   mesmas do duelo contra a máquina, sem duplicar código. */
const fs = require("fs");
const path = require("path");
const Module = require("module");

const STUBS = `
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
    get: function(t, k){ if(k in t) return t[k]; return function(){ return __dummyEl(); }; },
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

let cached = null;
function loadEngine() {
  if (cached) return cached;
  const root = process.cwd();
  const parts = ["game1.js", "game2.js", "game3.js", path.join("lib", "server-part.js")]
    .map(f => fs.readFileSync(path.join(root, f), "utf8"));
  const m = new Module(path.join(root, "lib", "engine-runtime.js"), null);
  m.filename = path.join(root, "lib", "engine-runtime.js");
  m.paths = Module._nodeModulePaths(root);
  m._compile(STUBS + "\n" + parts.join("\n"), m.filename);
  cached = m.exports;
  return cached;
}
module.exports = loadEngine();
