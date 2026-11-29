#!/bin/sh
# Libros del Preicfes Saber 11 en formato «libro de texto» (spec 2026-11-29-libros-preicfes-formato-texto).
# Uso: sh docs/libros/build-texto.sh [1 … 5]   (1 Matemáticas, 2 Lectura Crítica, 3 Sociales, 4 Ciencias, 5 Inglés; sin números: todos)
# Tres pasadas: la primera escribe el contenido y las respuestas, la segunda pone las páginas y la tercera acomoda las figuras.
# Deja docs/libros/pdf/Zuka_Preicfes_Libro_N.pdf (los PDF no van al repositorio).
cd "$(dirname "$0")/tex" || exit 1
mkdir -p salida ../pdf
nums="$*"; [ -z "$nums" ] && nums="1 2 3 4 5"
for n in $nums; do
  f="libro-icf-$n"
  [ -f "$f.tex" ] || { echo "no existe $f.tex"; continue; }
  ok=1
  for k in 1 2 3; do
    pdflatex -interaction=nonstopmode -halt-on-error -output-directory=salida "$f.tex" > "salida/$f.txt" 2>&1 || { ok=0; break; }
  done
  if [ $ok = 1 ]; then
    cp "salida/$f.pdf" "../pdf/Zuka_Preicfes_Libro_$n.pdf"
    echo "listo: docs/libros/pdf/Zuka_Preicfes_Libro_$n.pdf ($(pdfinfo "salida/$f.pdf" | grep Pages | tr -s ' '))"
  else
    echo "ERROR en $f.tex:"; grep -A5 '^!' "salida/$f.log" | head -10
  fi
done
