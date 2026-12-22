/* Monta os áudios em assets/*.mp3 a partir dos pedaços em base64
   (assets/audio-chunks/<nome>/part-*.b64). Os arquivos inteiros não
   cabem num upload só das ferramentas de deploy/GitHub (limite por
   argumento), então eles viajam em pedaços de texto e são remontados
   no build da Vercel — mesmo desenho do tema (tools/build-tema.js). */
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const dir = path.join(root, "assets", "audio-chunks");
if (fs.existsSync(dir)) {
  for (const name of fs.readdirSync(dir).sort()) {
    const sub = path.join(dir, name);
    if (!fs.statSync(sub).isDirectory()) continue;
    const parts = fs.readdirSync(sub).filter(f => f.endsWith(".b64")).sort();
    if (!parts.length) continue;
    const buf = Buffer.concat(parts.map(f =>
      Buffer.from(fs.readFileSync(path.join(sub, f), "utf8").trim(), "base64")));
    fs.writeFileSync(path.join(root, "assets", name + ".mp3"), buf);
    console.log(name + ".mp3 remontado:", buf.length, "bytes de", parts.length, "pedaços");
  }
}
