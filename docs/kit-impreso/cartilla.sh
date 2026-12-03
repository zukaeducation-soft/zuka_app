#!/bin/sh
# Genera la cartilla del estudiante y las guías del docente de un bloque y las imprime a PDF con Edge.
# Uso: sh docs/kit-impreso/cartilla.sh [N=1]   (QR: NODE_PATH debe apuntar a un node_modules con «qrcode»)
N=${1:-1}
cd "$(dirname "$0")" || exit 1
node cartilla.js "$N" || exit 1
EDGE="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
SRC="$(pwd -W)/out/cartilla-$N"
DEST="$HOME/Downloads/Zuka_Kit_Impreso_Preicfes/Muestra_Cartilla_$N"
mkdir -p "$DEST"
for f in out/cartilla-"$N"/*.html; do
  b=$(basename "$f" .html)
  case $b in
    estudiante) nom="Cartilla${N}_Estudiante";;
    docente-*) nom="Guia_docente_$(echo "${b#docente-}" | sed 's/^./\U&/')";;
  esac
  "$EDGE" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=20000 \
    --print-to-pdf="$DEST/$nom.pdf" "file:///$(echo "$SRC/$b.html" | sed 's/ /%20/g')" 2>/dev/null | grep -o "[0-9]* bytes"
done
echo "$DEST"
