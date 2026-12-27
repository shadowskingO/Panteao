/* Remonta game3.js a partir dos pedaços em game3-chunks/part-*.b64.
   O arquivo inteiro passou do limite por argumento das ferramentas
   de deploy/GitHub, então ele viaja em pedaços de texto (mesmo
   desenho dos áudios) e é remontado no build da Vercel. */
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const dir = path.join(root, "game3-chunks");
if (fs.existsSync(dir)) {
  const parts = fs.readdirSync(dir).filter(f => f.endsWith(".b64")).sort();
  if (parts.length) {
    const buf = Buffer.concat(parts.map(f =>
      Buffer.from(fs.readFileSync(path.join(dir, f), "utf8").trim(), "base64")));
    fs.writeFileSync(path.join(root, "game3.js"), buf);
    console.log("game3.js remontado:", buf.length, "bytes de", parts.length, "pedaços");
  }
}
