#!/bin/bash
# Baut pixel-und-vektorgrafiken/wiki-museum.html als eine einzige Datei (braucht Node).
# Aufruf: bash _vorlagen/museum/bauen.sh      Nach Änderungen an Bildern vorher: python3 bilder_bauen.py
set -e; Q="$(cd "$(dirname "$0")" && pwd)"; Z="$Q/../../pixel-und-vektorgrafiken"; A="${BAU_ORDNER:-/tmp/museum-bau}"; mkdir -p "$Z" "$A"
[ -d "$A/node_modules/three" ] || npm i --prefix "$A" three@0.180 esbuild@0.25
NODE_PATH="$A/node_modules" "$A/node_modules/.bin/esbuild" "$Q/spiel.js" --bundle --minify --format=iife --target=es2020 --charset=utf8 --legal-comments=inline --outfile="$A/spiel.min.js"
node -e 'const f=require("fs"),[q,a,z]=process.argv.slice(1);const s=f.readFileSync(a+"/spiel.min.js","utf8").replace(/<\/script/gi,"<\\/script");f.writeFileSync(z+"/wiki-museum.html",f.readFileSync(q+"/shell.html","utf8").replace("/*GERAET*/",()=>f.readFileSync(q+"/../geraet.js","utf8")).replace("/*SPIEL*/",()=>s));console.log("ok",Math.round(f.statSync(z+"/wiki-museum.html").size/1024),"KB")' "$Q" "$A" "$Z"
