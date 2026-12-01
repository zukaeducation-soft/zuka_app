# Promo del Preicfes para colegios · diseño (video-shotcraft, creación autónoma)

## Brief

- **Producto:** curso Preicfes Saber 11 de Zuka (5 pruebas, 52 mundos, 143 lecciones, 1.001 ejercicios, 3 simulacros completos) y
  su paquete institucional: portal del colegio, dos docentes de Zuka con asesorías presenciales los sábados, metas e informe mensual.
- **Uso:** publicidad dirigida a colegios (rectores y coordinadores); acompaña la presentación «Zuka Preicfes para su institución».
- **Pedido del usuario (2026-12-01):** promocionar solo el Preicfes, mostrar todos sus beneficios, **sobre todo en tema claro**, hecho
  con video-shotcraft. Sin precios en el video (la propuesta va aparte) y sin libros físicos (están por cotizar).
- **Formato:** vertical 1080 × 1920, 30 fps, unos 52 s, sin voz. Música de fondo; versión sin música desde la misma línea de tiempo.
- **Modo:** creación autónoma (el CLAUDE.md pide no hacer preguntas).

## Decisiones (pedido → ejecución)

| Pedido | Decisión |
|---|---|
| tema claro | paleta `LOOKS.zukaLight` (tokens de `:root[data-theme="light"]`): fondo `#f4f6fb`, tinta `#0a1230`, azul `#0b5ed7`, fucsia del Preicfes para letra `#c026d3` (el del curso, `#e879f9`, solo de relleno); todas las capturas en tema claro |
| beneficios | un plano por beneficio: las 5 pruebas, la explicación desde cero, la práctica, la zona «Como en el examen», los simulacros con reloj, el portal del colegio y los dos docentes |
| real | solo capturas reales (Playwright, celular 390 × 844 a 3x, `tools/capture.mjs`); el portal es el de ejemplo, con datos inventados |
| colegios | el gancho y el cierre hablan al colegio («para su colegio», «Pida su propuesta») |
| sonido | música «House Vibez» (Mixkit, licencia libre) reutilizada del video de bienvenida; sin efectos de sonido (no se buscaron en Freesound) |
| formato | vertical para redes y WhatsApp; reutiliza el motor ya probado de `video/bienvenida` |

## Función → toma

| # | Función | Ficha | Archivo | Duración |
|---|---|---|---|---|
| 1 | gancho: «El Saber 11 / se memoriza» → «se entiende.» | typewriter-moves (A error-retype) | src/shots/S1Gancho.tsx | 177f |
| 2 | las 5 pruebas | carousel-3d | src/shots/S2Componentes.tsx | 164f |
| 3 | explicación desde cero (escena del Estado) | spotlight-hero-card, en versión clara (velo blanco en vez de teatro a oscuras) | src/shots/S3Explica.tsx | 172f |
| 4 | práctica: 9 pantallas de las 5 pruebas | card-stack | src/shots/S4Practica.tsx | 175f |
| 5 | «Como en el examen»: escaneo, cuatro toques, «¡Muy bien!» | scanline-annotate-focus | src/shots/S5Examen.tsx | 205f |
| 6 | simulacros con reloj | scan-bracket-sweep | src/shots/S6Simulacro.tsx | 165f |
| 7 | portal del colegio (resumen del gestor) | radial-ripple-phone-chips | src/shots/S7Portal.tsx | 180f |
| 8 | dos docentes: diagnóstico, asesorías, simulacros, informe | plano tipográfico propio | src/shots/S8Docentes.tsx | 165f |
| 9 | cierre: piezas reales alrededor de la marca | outro-group-photo-launch | src/shots/S9Cierre.tsx | 165f |

Los demos de referencia están en `src/ref/` (copiados del video de bienvenida, con sus tiempos y curvas).

## Producción

- Capturas: app servida en `http://localhost:5173` (vista previa «zuka») → `node tools/capture.mjs [grupo,…]`.
- Cuadros de control: `node tools/stills.mjs S-examen:60,130,200 …` → `out/qa/`.
- Render: `node tools/render.mjs` → `out/preicfes-colegios.mp4` y `out/preicfes-colegios-sin-musica.mp4`.
- `node_modules` es un enlace (unión) a `../bienvenida/node_modules`.

## Revisión independiente (etapa 7) y cambios

Un subagente sin contexto revisó el corte 1. Se corrigió: el primer mundo de Inglés llevaba un cartel «NO ENTRY» (se usa el
segundo), el velo de la explicación lavaba el texto al entrar, las fichas de simulacros y el rótulo de la práctica caían en la
franja de botones de Reels/TikTok, el carrusel volvía a Matemáticas al final y las tarjetas de los docentes tardaban en entrar.
Quedan para el usuario: el cierre no dice cómo contactar (falta un WhatsApp o una web) y la foto de estudiantes es la de la web de
Zuka (confirmar su licencia o cambiarla).
