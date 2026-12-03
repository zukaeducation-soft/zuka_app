# Kit impreso del Preicfes para colegios

Material que se imprime para el servicio a colegios (estudiante, docente de cada componente y gestor). Solo va al papel lo que se
usa con lápiz, sirve sin pantalla, queda a la vista o es un documento institucional; el contenido de las lecciones se queda en la app.

- `muestra.js` + `muestra.css`: muestra de una página de cada pieza (`out/muestra.html`).
- `cuadernillo.js` + `cuadernillo.css`: cuadernillo de simulacro (dos sesiones), hojas de respuestas y clave del docente.
  Datos en `simulacros/impreso-N/` (formato en `simulacros/FORMATO.md`; pruebas `tests/kit-impreso.test.js`).

```sh
NODE_PATH=<carpeta con node_modules/qrcode> node docs/kit-impreso/cuadernillo.js 1
sh docs/kit-impreso/pdf.sh 1      # PDF con Edge → Descargas/Zuka_Kit_Impreso_Preicfes/Simulacro_1
```

El simulacro 1 tiene 120 preguntas originales (24 por prueba), escritas y revisadas por separado: sesión 1 = Matemáticas,
Lectura crítica y Sociales (72); sesión 2 = Ciencias e Inglés (48). Falta en el portal «Simulacros → Registrar hojas», que
califique la hoja con los datos de `simulacros/impreso-N/` (mismo formato que `PI_SIMULACROS`).

## Cartilla de clase y guías del docente (muestra del 2026-12-03)

- `metodologia.md` → `node metodologia.js` → `out/metodologia.html`: la metodología para colegios (semana, clase, cortes y rutas).
- `cartilla/FORMATO.md`: formato de un mundo (dos páginas del estudiante y una del docente, del mismo archivo).
- `cartilla/bloque-1/<componente>.js`: un mundo de muestra por componente. `cartilla.js` + `cartilla.css` arman la cartilla del
  estudiante (los cinco componentes en un cuaderno) y una guía del docente por componente; `sh cartilla.sh 1` las imprime a PDF
  en `Downloads/Zuka_Kit_Impreso_Preicfes/Muestra_Cartilla_1` (para el QR, `NODE_PATH` con `qrcode`).
- El Simulacro 1 es el **simulacro diagnóstico** de la semana 1 (`pdf.sh 1` lo deja en `Simulacro_diagnostico/`).
- Falta, cuando se apruebe la muestra: los otros 9 mundos del bloque 1 y los bloques 2 y 3.
