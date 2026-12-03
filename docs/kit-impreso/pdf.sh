#!/bin/sh
# Imprime a PDF con Edge las páginas de docs/kit-impreso/out/simulacro-N y las copia a Descargas.
# Uso: sh docs/kit-impreso/pdf.sh [N=1]
N=${1:-1}
cd "$(dirname "$0")" || exit 1
EDGE="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
SRC="$(pwd -W)/out/simulacro-$N"
P="Simulacro${N}"; [ "$N" = 1 ] && P="Simulacro_diagnostico"
DEST="$HOME/Downloads/Zuka_Kit_Impreso_Preicfes/$P"
mkdir -p "$DEST"
for f in sesion-1 sesion-2 hojas clave; do
  [ -f "out/simulacro-$N/$f.html" ] || continue
  case $f in
    sesion-1) nom="${P}_Sesion1_Cuadernillo";;
    sesion-2) nom="${P}_Sesion2_Cuadernillo";;
    hojas) nom="${P}_Hojas_de_respuestas";;
    clave) nom="${P}_Clave_del_docente";;
  esac
  "$EDGE" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=20000 \
    --print-to-pdf="$DEST/$nom.pdf" "file:///$(echo "$SRC/$f.html" | sed 's/ /%20/g')" 2>/dev/null | grep -o "[0-9]* bytes"
done
echo "$DEST"
