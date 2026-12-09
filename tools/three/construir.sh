#!/bin/sh
# Rehace js/vendor/three.min.js (global THREE) desde la copia de three que tiene el estudio 3D (node_modules de estudio_3d).
# Uso: sh tools/three/construir.sh   (desde la raíz del repositorio). La entrada se copia allá para que encuentre `three`.
set -e
E="$(cd "$(dirname "$0")" && pwd)"
cd "$E/../../../estudio_3d"
cp "$E/entrada.js" .zuka-three.js
node node_modules/rolldown/bin/cli.mjs ./.zuka-three.js --format iife --name THREE --minify --file "$E/../../js/vendor/three.min.js"
rm -f .zuka-three.js
