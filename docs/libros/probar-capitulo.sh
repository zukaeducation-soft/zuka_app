#!/bin/sh
# Compila un capítulo suelto de los libros del Preicfes en formato libro de texto, para revisarlo mientras se escribe.
# Uso: sh docs/libros/probar-capitulo.sh <libro 1-5> <mundo> <número de capítulo> [carpeta para las imágenes]
#   ej.: sh docs/libros/probar-capitulo.sh 1 icf-ma-azar 3 /ruta/imagenes
# El capítulo debe estar en docs/libros/tex/texto/<ma|lc|sc|cn|en>/<mundo>.tex. Hace tres pasadas, dice si hubo errores,
# cuántas cajas se salen más de 5 pt (con su renglón) y cuántas páginas salieron; con carpeta, deja una imagen por página.
cd "$(dirname "$0")/tex" || exit 1
n="$1"; m="$2"; c="$3"; png="$4"
case "$n" in 1) a=ma; comp="Matemáticas";; 2) a=lc; comp="Lectura Crítica";; 3) a=sc; comp="Sociales y Ciudadanas";;
  4) a=cn; comp="Ciencias Naturales";; 5) a=en; comp="Inglés";; *) echo "libro 1 a 5"; exit 1;; esac
[ -f "texto/$a/$m.tex" ] || { echo "no existe texto/$a/$m.tex"; exit 1; }
mkdir -p salida
j="prueba-$m"
cat > "salida/$j.tex" <<EOF
\\documentclass[10pt]{article}
\\usepackage{zuka-texto}
\\input{zuka-portadas.tex}
\\libro{$n}{$comp}
\\begin{document}
\\setcounter{capitulo}{$((c-1))}
\\input{texto/$a/$m}
\\respuestas
\\end{document}
EOF
for k in 1 2 3; do
  pdflatex -interaction=nonstopmode -halt-on-error -output-directory=salida "salida/$j.tex" > "salida/$j.txt" 2>&1 || {
    echo "ERROR (pasada $k):"; grep -B2 -A8 '^!' "salida/$j.log" | head -30; exit 1; }
done
echo "compila bien: $(pdfinfo "salida/$j.pdf" | grep Pages | tr -s ' ')"
echo "cajas que se salen más de 5pt:"
grep -A1 'Overfull \\hbox' "salida/$j.log" | grep -E 'Overfull' | awk -F'[(p]' '{ if ($2+0 > 5) print }' | head -20
grep -i 'undefined' "salida/$j.log" | grep -v 'There were' | head -10
if [ -n "$png" ]; then mkdir -p "$png"; pdftoppm -r 60 -png "salida/$j.pdf" "$png/p"; echo "imágenes en $png"; fi
