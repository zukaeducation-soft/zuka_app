# Zuka Preicfes para colegios · video de venta (video-shotcraft, creación autónoma)

## Pedido (2026-12-04)

Un video que muestre cómo funciona la app para un colegio que contrate el Preicfes: cómo juegan y aprenden haciendo los estudiantes,
cómo el docente hace seguimiento, el panel del gestor y los beneficios de Zuka. De buen impacto visual y hecho para vender.
Acompaña la presentación `presentacion-preicfes/` (mismos colores y mismas frases).

## Decisiones

| Pedido | Decisión |
|---|---|
| para mostrar a directivos | horizontal 1920 × 1080, 30 fps, 64 s, sin voz; se entiende sin sonido |
| «cómo jugarían» | tres partidas **jugadas de verdad** en la app y grabadas cuadro a cuadro (`tools/capture.mjs`): la vela que se derrite (`derrite-vela`), los cuadrados de Pitágoras (`cuadrados-vivos`) y el arco del balón (`arco-vertice`); el dedo del video sigue al ratón de la grabación |
| docente y gestor | capturas completas del portal de ejemplo (`?demo`, datos inventados) con una cámara que recorre cada sección |
| identidad | gama oficial (azul, cian, turquesa, lima, azul profundo), Plus Jakarta Sans, el robot y el logo; nada de fucsia |
| cifras | las del curso: 56 + 27 + 33 + 44 + 30 = 190 lecciones, 12 laboratorios, 3 simulacros (5 pruebas, 120 preguntas), 5 libros |
| sin precios | la propuesta económica va aparte |
| contacto | el WhatsApp configurado en la app (tabla `ajustes`) |
| sonido | música «House Vibez» (Mixkit, licencia libre), sin efectos; sale también la versión sin música |

## Tomas (`src/tomas.tsx`, tiempos en `src/Main.tsx`)

| # | Toma | Qué muestra |
|---|---|---|
| 1 | `Gancho` | «¿Y si prepararse para el examen fuera como jugar?» con el robot |
| 2 | `Juega` | las tres partidas: «Aprenden haciendo», «Tocan, arrastran y descubren», «Y entienden el porqué» |
| 3 | `Areas` | las cinco pruebas con sus lecciones y las cifras del curso |
| 4 | `Mide` | diagnóstico y simulacros: medidor de 0 a 500 (cifras de ejemplo, lo dice en pantalla) |
| 5 | `Docente` | portal del docente: avance, alertas, salón de un vistazo, grupos por nivel |
| 6 | `Gestor` | panel de gestión: indicadores, servicios, evolución en simulacros, ranking |
| 7 | `Beneficios` | seis beneficios para el colegio |
| 8 | `Cierre` | logo, «Te acercamos a tus sueños», «Pida su propuesta» y WhatsApp |

Piezas comunes en `src/kit.tsx`: `Fondo`, `Titulo` (lo que va entre asteriscos toma el degradado), `Celular` (partida grabada),
`Navegador` (página alta con cámara por claves `[cuadro, centroX, centroY, zoom]`, en px de la página), `Ideas`.

## Producción

- `node_modules` es un enlace (unión) a `../bienvenida/node_modules`.
- Capturas: app servida en `http://localhost:5173` → `node tools/capture.mjs juegos` y `node tools/capture.mjs portal`.
  Las del portal salen en PNG; se recortan a `public/tex/gestor.jpg` y `docente.jpg` (ancho 2860 px del PNG, escala a 1830) y las
  coordenadas de las secciones (`*.json`) son px de la página **sin** el zoom 0.8 del cuerpo.
- Cuadros de control: `node tools/stills.mjs S-docente:60,130 …` → `out/qa/`.
- Render: `node tools/render.mjs` → `out/zuka-preicfes-colegios-venta.mp4` y `…-sin-musica.mp4`.
- Las imágenes, la letra y la música de `public/` no van a GitHub (regla del proyecto): se regeneran con las capturas o se copian
  de `brand/` y de `video/bienvenida/public/audio`.
