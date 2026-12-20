/* Monta assets/tema-sem-cenario.mp3 a partir dos pedaços em base64
   (assets/tema-chunks/part-*.b64). O áudio inteiro não cabe num
   upload só das ferramentas de deploy/GitHub, então ele viaja em
   pedaços de texto e é remontado no build da Vercel. */
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const dir = path.join(root, "assets", "tema-chunks");
const out = path.join(root, "assets", "tema-sem-cenario.mp3");
if (fs.existsSync(dir)) {
  const parts = fs.readdirSync(dir).filter(f => f.endsWith(".b64")).sort();
  if (parts.length) {
    const buf = Buffer.concat(parts.map(f =>
      Buffer.from(fs.readFileSync(path.join(dir, f), "utf8").trim(), "base64")));
    fs.writeFileSync(out, buf);
    console.log("tema-sem-cenario.mp3 remontado:", buf.length, "bytes de", parts.length, "pedaços");
  }
}
