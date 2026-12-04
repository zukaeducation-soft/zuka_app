# Aprendizaje activo: lo que Zuka toma de Brilliant (2026-12-04)

Pedido del usuario: tener en cuenta cómo enseña Brilliant (resumen que pegó en la conversación) para mejorar las
lecciones, y un plan para llevarlo a Zuka. Lo que ya está hecho va en «Estado»; lo demás es plan.

## Estado (2026-12-04)

El usuario aprobó empezar con las **fases 0 y 1 en las cuatro lecciones piloto**. Hechas (pruebas
`tests/aprendizaje-activo.test.js`); las fases 2 a 6 siguen siendo plan.

**Fase 1, cómo quedó.** `ACTIVO_PILOTO` (`js/exercises.js`) lista las lecciones con el formato nuevo; `activoEn(id)`.
En `startLesson` (`js/app.js`):

- **Primer fallo** → `casi()`: aviso «Todavía no» (clase `.feedback.casi`, color de la marca, no rojo) con el mensaje
  de `errorTipico(ex, estado)`. No muestra la solución, no quita vida y no repite el ejercicio al final. Botones
  «Intentar otra vez» (la escena sigue con lo que el estudiante tenía; «Comprobar» espera a que cambie algo) y
  «Empezar de nuevo». La pista late.
- **Segundo fallo** → lo de siempre («Incorrecto», la respuesta, la explicación), más el porqué de ese error.
- **Acierto** → la explicación lleva el rótulo «Por qué funciona».
- Los juegos con intentos propios (`sinReintento`: `tiros`, `tira`, `intentos`) solo ofrecen «Empezar de nuevo».
- Evaluaciones, gimnasio y las demás lecciones no cambian.

**Errores típicos.** `errores: [{ si(estado, params), dice: texto | (estado, params) → texto, ej(params) }]` en el
juego (`GAMES[x].errores`) o en el ejercicio (`ex.errores`); si ninguno aplica se usa el `aviso` del armazón. `ej` da
un estado de ejemplo que cae en ese error: la prueba comprueba que el mensaje sale, que no trae la respuesta y que el
ejemplo está mal resuelto. En la zona de examen: `completa-solucion` dice en qué renglón mirar, `caza-error` distingue
paso equivocado de corrección equivocada y `opcion-examen` acepta `porque[i]` (sexto argumento de `opc`).

**Ensayo.** Un juego `XG.juego` con `ensaya: true` recibe `fin(ok, prueba)`: con `prueba` ejecuta en la escena lo que
respondió el estudiante, deja su nota y **se detiene antes de mostrar la buena**. `sigue()` vuelve a montar la escena
con el mismo estado, así que `monta` debe dibujar desde `ui.s`. Ya lo hacen los armazones `figura`, `rotula`, `tacto`,
`marca` y `conPerillas` y los siete juegos de `pu-cm-1`.

**Fase 0, cómo quedó.** `js/medida.js` junta en el equipo, por lección y juego: vistos, a la primera, al segundo
intento, fallados, con pista y dejados (sin nada del estudiante), y lo sube sumado con `medida_guardar` al terminar o
dejar la lección. No mide en `localhost` ni en modo revisión. Tabla `medida_ejercicios` (migración
`20261204000002_medida_ejercicios.sql`, **aplicada en Supabase el 2026-12-04** y probada allí con una transacción que se deshizo) y pantalla **Aprendizaje** en `/admin#aprendizaje` (últimos 30 días, primero lo que más se falla o se deja).

**Para pasar otra lección al formato:** añadir su id a `ACTIVO_PILOTO`, correr la prueba y escribir los `errores` (o
`aviso`) y el `ensaya` que pida para sus juegos.

## 1. Lo que Zuka ya hace (no se rehace)

| Idea de Brilliant | En Zuka hoy |
|---|---|
| Lecciones interactivas en vez de videos | Explora (`js/explora.js`); el video queda en «Prefiero ver el video» |
| Lo visual antes que la notación | escenas `dibujo`, `VV`, `SIM`, `XG.tacto`; la cuenta se escribe sola |
| Manipular, reordenar, barras y fichas | kits `XG`, `AP`, `HOJA`, `LAB`, `tacto-kit` |
| Predecir antes de ver | `XP.predice`, `apuesta` y `predice` de `simula` (solo en algunas lecciones) |
| Una idea por sección, de simple a difícil | capítulos «Desde cero» → «Paso a paso» → «Más difícil» (`xpDetalla`, `xpAmplia`) |
| Ejercicios mezclados con la explicación | `xpRuta` |
| Detectar un enfoque que falla | `caza-error` de la zona de examen |
| Chequeo al final de la unidad | evaluación por mundo, diagnóstico de entrada del Preicfes |
| Personaje, XP, rachas, metas | robot (`js/mascota.js`), racha, XP, Actividad |

## 2. Lo que no se adopta, y por qué

- **Rive**: necesita archivos de su editor; el movimiento de Zuka es código (ya decidido el 2026-11-30).
- **Teclado matemático**: la app es «sin escribir» (spec `2026-11-17-sin-escribir`).
- **Opción múltiple como ejercicio**: solo en la zona de examen y las evaluaciones.
- **Una herramienta de diagramas propia**: los kits de escenas por datos ya cumplen ese papel.
- **Tutor de IA**: se quitó de la app el 2026-12-01. La fase 5 da casi todo su valor sin IA; volver a un tutor con
  modelo es decisión del dueño (costo por pregunta y revisión de lo que responde).

## 3. Lo que falta, por fases

Cada fase se prueba primero en **cuatro lecciones piloto** (`pu-cm-1`, `icf-ma-lineal-1`, `alg-0a`, `trig-41a`), el
usuario la mira, y después se extiende por mundos. Cada una lleva sus pruebas antes del código.

### Fase 0 · Medir (pequeña; necesita una migración de Supabase)

Hoy no se sabe qué ejercicio enseña y cuál solo estorba. Guardar por ejercicio: intentos hasta acertar, si pidió
pista, si lo dejó. Tabla agregada por día (sin texto del estudiante) y una pantalla en `/admin`: aciertos a la
primera, ejercicios donde más se abandona, lecciones que nadie termina. Esas cifras dicen por dónde seguir.

### Fase 1 · El error enseña (la de más efecto por lo que cuesta)

Hoy al fallar sale «Incorrecto» y «La respuesta correcta es:».

- Cada ejercicio declara sus **errores típicos**: `errores: [{ si(estado, params) → bool, dice }]`, funciones puras
  que se prueban en Node. Al comprobar, si la respuesta cae en uno, el aviso dice **por qué esa idea falla** con la
  respuesta del estudiante todavía dibujada (los juegos `XG` ya ejecutan primero lo que hizo el estudiante).
- **Otro intento antes de revelar**: el primer fallo no muestra la solución; ofrece «Inténtalo otra vez» (y
  «Empezar de nuevo», que devuelve la escena a su inicio). Al segundo fallo se muestra la buena, paso a paso.
- Al acertar, una línea de **por qué funciona** queda a la vista (hoy la explicación solo se lee al fallar).
- Se hace en los armazones (`XG.juego`, `AP`, `tacto-kit`, `examen-kit`), no juego por juego; cada juego solo añade
  sus `errores`. La prueba de estructura exige al menos un error típico con mensaje por ejercicio de las lecciones
  ya pasadas a este formato.
- Las evaluaciones no cambian (siguen sin avisar hasta el final).

### Fase 2 · La pregunta llega antes que la explicación

Hoy cada capítulo abre con una explicación que corre sola (`muestra`) y después viene «Tu turno».

- Formato nuevo del capítulo: **apuesta o manipulación breve → explicación que responde a esa apuesta → Tu turno →
  problema de contexto**. La apuesta no se califica: equivocarse no frena y la explicación dice «creíste X; mira».
- Paso nuevo **`estima`**: se suelta una marca en una recta («¿más o menos cuánto?») antes de que la escena haga
  la cuenta; acierta quien cae en una franja ancha.
- `tests/explora-estructura.test.js` pasa a exigir que ningún capítulo empiece con dos `muestra` seguidas sin que el
  estudiante haya hecho algo.
- Se aplica con `xpCambia` sobre las lecciones ya escritas, sin reescribirlas.

### Fase 3 · Práctica que vuelve (recuperar, espaciar, intercalar)

Es lo que Zuka no tiene: una idea se ve en su lección y no regresa hasta la evaluación.

- Motor `js/repaso.js`: cada ejercicio resuelto anota su idea (lección + juego) en `S.dominio` con una caja y una
  fecha (1, 3, 7, 16 y 35 días; fallar la devuelve a la primera). Sube a la nube con el resto del estado.
- **«Repaso de hoy»** en el Inicio y en «Continúa aprendiendo»: cinco o seis ejercicios de lecciones distintas,
  unos cinco minutos, **sin demostración ni pista al abrir** (la pista sigue disponible, pero cuenta como fallo
  para el espaciado) y **con otros datos**: en Razonamiento lógico el banco ya existe (las rondas viejas que
  conserva cada `setLesson`); en los demás cursos, las rondas que el juego ya trae.
- Si falla algo que depende de otra lección (`conecta`), esa lección entra al repaso de mañana.
- Las evaluaciones de mundo añaden dos o tres preguntas de mundos anteriores.

### Fase 4 · Comprobar que se entendió, no que se repitió

- Paso **`traduce`**: la misma idea en palabras, dibujo, gráfica y ecuación; se unen o se arma la que falta.
- Paso **`estrategia`**: se elige cómo atacar el problema antes de resolverlo, sin pista, y la escena ejecuta la
  estrategia elegida (también la mala, hasta donde llega).
- Uno de cada tipo por lección, hacia el final.

### Fase 5 · El robot acompaña (sin IA)

- **Habla primero**: una línea al abrir cada paso que dice qué cambió frente al anterior (campo `cambia`).
- **Reacciona** según cómo fue: a la primera, con esfuerzo, con pista (las poses ya existen).
- **Pregunta intermedia**: tras dos fallos o un rato quieto, ofrece una pregunta más pequeña escrita por el autor
  (`ayuda: [{ q, ops, luz }]`) y enciende sobre la escena la parte de la que habla. No da la respuesta. No se
  equivoca en matemáticas porque no improvisa.
- En el repaso y las evaluaciones no aparece.

### Fase 6 · Motivación (la última)

Ligas semanales por grupo para los colegios y celebraciones mejores. Va al final: la evidencia dice que la
gamificación ayuda poco al aprendizaje; sirve para el hábito.

## 4. Orden

0 y 1 juntas (medir y que el error enseñe), luego 2, luego 3. Las fases 4 a 6 se deciden con las cifras de la fase 0.
Las reglas de cada fase aprobada pasan a `CLAUDE.md` como estándar para toda lección nueva.
