# Preicfes · Inglés · mundo «Everyday Words»

Segundo de la ruta de Inglés (propuesta en `2026-12-01-vacios-preicfes.md`): base, **palabras**, verbos, avisos y gramática. Mundo
`icf-en-palabras`, cuatro lecciones muy detalladas (14 capítulos con los ejercicios intercalados), doce preguntas de evaluación, un
reto de Fuerza y uno de Élite y lámina de canasta, camiseta y casa.

| Lección | En la lección | Gimnasio |
|---|---|---|
| `-1` Food and shopping | `ew-canasta`, `genero-o-cita`, `ew-precios`, `llena-hueco`, `ew-pedido`, `ew-nevera`, `ew-frase` | `dice-deduce` |
| `-2` My body and health | `ew-silueta`, `genero-o-cita`, `ew-duele`, `llena-hueco`, `ew-atiende`, `ew-pastillas`, `ew-muneco` | `sella-parrafo` |
| `-3` Clothes and weather | `ew-viste`, `genero-o-cita`, `ew-clima`, `ew-maleta`, `ew-pinta`, `llena-hueco`, `pasos-del-proceso` | `dice-deduce` |
| `-4` Town, travel and free time | `ew-mapa`, `ew-letreros`, `genero-o-cita`, `ew-tiquete`, `ew-agenda`, `ew-oficios`, `llena-hueco` | `subraya-rasgo` |

Juegos propios en `js/games/icf-palabras-escena.js` (prefijo `ew-`, global `EW`): pictogramas con su nombre en español y lo que
se lee en inglés. `HOJA.zonas` admite ahora `cara(p, k)` para fichas dibujadas.

Archivos: `js/courses/preicfes-en-palabras.js`, `js/explora-icf-en-palabras.js`, `js/explora-det-icf-en-palabras.js`,
`js/gimnasio-icf-palabras.js`. Pruebas: `tests/preicfes-en-palabras.test.js`.

**Ruta:** «El Verbo Paso a Paso» pasa antes de «Avisos y Vocabulario»; se rehicieron los «recuerda» (palabras recuerda la base,
verbos recuerda palabras, avisos recuerda verbos y gramática recuerda avisos).

## Pendiente

- Aplicar en Supabase `supabase/aplicar/20261201_lecciones_icf_en_palabras.sql` (volver a generarlo si antes se unen otras ramas).
- Mirar el mundo en el navegador (`tests/robot-detalle.js`) a 300–380 px y en los dos temas.
- Revisión docente, videos, resumen y voz.
