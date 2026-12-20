// Restaura as artes .webp a partir dos arquivos .b64 versionados no repositório.
const fs=require('fs'),path=require('path');
function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())walk(p);else if(p.endsWith('.webp.b64')){fs.writeFileSync(p.slice(0,-4),Buffer.from(fs.readFileSync(p,'utf8'),'base64'));}}}
walk(path.join(__dirname,'assets'));
console.log('artes restauradas');
