#!/usr/bin/env python3
"""Deploy direto para o projeto panteao-jogo na Vercel (arquivos por SHA)."""
import os, base64, json, subprocess, hashlib, sys, time

ROOT = os.path.join(os.path.dirname(__file__), "..")
TEAM = "team_61rc1G0IlVNs0JVmPlNdEXZ6"
PROJECT = "prj_2lX0BEApSN8Fn4s3b9FmHQDl5qlB"
SKIP = {"lib/engine.js", "game3.js", "assets/tema-sem-cenario.mp3",
        "assets/camada-floresta.mp3", "assets/camada-oceano.mp3",
        "assets/camada-etna.mp3", "assets/camada-tempestade.mp3",
        "assets/camada-batalha.mp3", "assets/dano-carta.mp3",
        "assets/dano-gloria.mp3", "assets/habilidade-coro.mp3", "assets/submundo-orfeu-v1.mp3"}
# gerados no build: engine, tema e áudios remontados dos pedaços .b64
# (arquivo inteiro não cabe no upload por argumento das ferramentas)

def call(tool, args):
    r = subprocess.run(["/opt/hatch/bin/vercel", "call-tool", "--name", tool,
                        "--arguments-json", json.dumps(args)],
                       capture_output=True, text=True, timeout=120)
    if r.returncode != 0:
        print(tool, "FALHOU", (r.stdout or "")[:1000], (r.stderr or "")[:1000])
        sys.exit(1)
    return json.loads(r.stdout)

refs = []
for root, dirs, names in os.walk(ROOT):
    dirs[:] = [d for d in dirs if d != "node_modules"]
    for n in sorted(names):
        p = os.path.relpath(os.path.join(root, n), ROOT)
        if p in SKIP:
            continue
        data = open(os.path.join(root, n), "rb").read()
        sha = hashlib.sha1(data).hexdigest()
        call("upload_file", {"teamId": TEAM, "contentLength": len(data),
                             "xVercelDigest": sha,
                             "requestBody": base64.b64encode(data).decode()})
        refs.append({"file": p, "sha": sha, "size": len(data)})
        print("up", p)
result = call("create_deployment", {"teamId": TEAM, "forceNew": "1", "requestBody": {
    "name": "panteao-jogo", "project": PROJECT, "target": "production", "files": refs,
    "projectSettings": {"framework": None, "buildCommand": "npm run build",
                        "installCommand": "npm install", "outputDirectory": "."}}})
dep = json.loads(result["content"][0]["text"])["result"]["deployment"]
print("deployment", dep["id"], dep["url"])
for _ in range(30):
    time.sleep(5)
    r = call("get_deployment", {"idOrUrl": dep["id"], "teamId": TEAM})
    d = json.loads(r["content"][0]["text"])["result"]
    d = d.get("deployment", d)
    print(d.get("readyState"))
    if d.get("readyState") in ("READY", "ERROR", "CANCELED"):
        sys.exit(0 if d.get("readyState") == "READY" else 1)
sys.exit(1)
