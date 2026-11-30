# Datos de cada curso al abrirlo

Fecha: 2026-11-30. Sigue a `2026-11-26-arranque-liviano.md` (juegos y explicaciones por curso, paquetes con huella).
Parte del trabajo de la rama `datos-por-curso` (2026-11-27, sin unir), rebasado sobre `main` y ampliado.

## Problema

La app bajaba 6053 KB de JavaScript al abrir (1904 KB con gzip) y la prueba de peso se subía con cada mundo nuevo: el
contenido de todos los cursos, los retos del gimnasio y los simulacros iban en el arranque. El inicio, los mapas, el
gimnasio, el progreso y la Tienda leen todos los cursos, pero solo su forma: títulos, ids, videos, cuántos ejercicios y
de qué juego.

## Qué se hizo

### Esqueletos en el arranque

`tools/empaquetar.js` carga la app en Node (ya armada, con todas sus capas) y saca cuatro esqueletos, cada uno en el
sitio del orden de `index.html` donde nace esa lista:

| Esqueleto | Qué trae | Qué sale |
|---|---|---|
| `cursos` (`COURSES`) | el árbol entero; cada ejercicio `{ type, game }`, cada escena `{ d }`, cada pregunta de la práctica `{ m, r }` | enunciados, parámetros, pistas, escenas, notas de repaso |
| `retos` (`GYM_RETOS`) | `id, after, level, title, strategy` y de cada paso su tipo y su juego | problema, guion del entrenador, respuesta |
| `simulacros` (`PI_SIMULACROS`) | `id, titulo` y de cada pregunta mundo y correcta | enunciados, opciones, textos |
| `parciales` (`GVA_PRUEBAS`, `GVA_CORTES`) | cada simulacro de Vectorial con sus ejercicios en `{ type, game }` | lo demás |

La respuesta correcta se queda porque una prueba que venció con el estudiante fuera se califica al pintar el curso. El id
de la práctica llevaba una huella de sus enunciados: ahora se calcula al armar el curso (`practicaHuella`,
`js/courses/preicfes.js`) con el mismo algoritmo, así un intento guardado sigue siendo de la misma práctica.

### Un paquete de datos por curso

`zuka-d-<curso>.<huella>.js` (Física, Integral y Lineal comparten `zuka-d-otros`).

- **Archivos de curso** (`js/courses/*.js`, `js/data.js`, `js/alg-practica*.js`): van enteros dentro de una función, con
  un `const COURSES` propio que tapa al esqueleto mientras se arman, y al final `ZUKA_DATOS(COURSES)`. De qué curso es
  cada uno lo dice la tabla `DATOS`, por nombre; **uno nuevo de `js/courses/` que no encaje detiene la herramienta**.
  `sin-escribir.js` va en todos y `preicfes-base.js` se queda en el arranque.
- **Retos y simulacros** (`js/gimnasio-*.js`, `js/simulacro-icf-*.js`): un archivo puede servir a varios cursos y entre
  ellos se retocan (conceptos, retos que se quitan), así que no viaja su código sino el resultado, como datos
  (`ZUKA_EXTRA`): cada curso lleva los retos que abren con sus lecciones, los conceptos que nombran y, el Preicfes, sus
  simulacros. Un reto sin ninguna lección que exista, o con funciones, detiene la herramienta.

Los volcados (`js/carga.js`) trabajan sobre los mismos objetos, así que lo que ya esté en pantalla o armado (un
calentamiento, la vista recortada del portal docente) ve aparecer el contenido.

Fuera de los datos nadie puede usar un nombre que declaran (la herramienta lo comprueba). Por eso los retos que vivían en
`gimnasio.js` pasaron a `js/gimnasio-retos.js` y la sección «Parciales y quices» a `js/gva-pruebas.js`.

### Cuándo se descarga

- Al **abrir la pantalla del curso** (`renderLearn`), en segundo plano: común, juegos y datos de ese curso.
- Al abrir una lección, evaluación, reto o simulacro, si aún no han llegado (aviso «Cargando el curso…»).
- Quien ya estudia un curso lo recibe solo al abrir la app, ya quieta.

### Sin conexión

El service worker **no** baja el contenido de los cursos al instalar (sí el arranque y los juegos, como antes). Cada
paquete de datos queda guardado al bajarlo (`js/carga.js` lo asegura por si el service worker no lo vio pasar). Con la app
quieta se guardan además los de los cursos donde ya hay avance: así siguen sin conexión también al pasar de la versión que
lo traía todo. Al actualizar, el service worker renueva el contenido de los cursos que ya estaban, y si no llega, la
versión no se instala (se reintenta luego): activarla borraría la copia.

Consecuencia: **sin conexión abren los cursos que ya se abrieron**; uno nunca abierto muestra su mapa y avisa que no se
pudo cargar. Antes todos venían con la instalación.

## Publicar mientras alguien tiene la app abierta

Vercel deja de servir los paquetes de la versión anterior. Quien la tenga abierta y abra un curso que nunca bajó recibe un
404: `js/carga.js` pide la lista **a la red** (`lista.js?red=…`, que el service worker deja pasar), ve que hay otra versión,
busca el service worker nuevo, lo activa cuando termina de instalarse y recarga.

## Números

| | Antes | Ahora |
|---|---|---|
| JavaScript para abrir | 6053 KB (1904 KB gzip) | 1555 KB (430 KB gzip) |

Primera vez que se abre un curso (común + juegos + datos, con gzip): Preicfes 1.3 MB, Preuniversitario 0.9 MB,
Vectorial 0.7, Álgebra 0.6, Euclidiana 0.5, Trigonometría 0.4, Cálculo y los pequeños 0.3. El común se baja una vez.

En el arranque quedan los esqueletos (365 KB; el de cursos, 291), `guia.js` (198 KB) y el núcleo.

## Pruebas (`tests/paquetes.test.js`)

- El arranque solo carga sin errores y el esqueleto resume igual que la app completa, sin un enunciado.
- El gimnasio, los simulacros, la práctica y los parciales se pintan igual sin su contenido; una prueba vencida se
  califica bien; el id de la práctica no cambia.
- **Con sus paquetes, cada curso, sus retos, conceptos, simulacros y parciales quedan idénticos a la app completa**, sobre
  los mismos objetos; con todos, en orden inverso, igual.
- `ZUKA_DATOS`, `ZUKA_EXTRA`, cuándo pide `js/carga.js`, y qué guarda y renueva el service worker.
- Un archivo de datos, retos o juegos que falle en Node detiene la herramienta (`revisaCarga`).
- Cada paquete de datos pesa menos de 3 MB (el del Preicfes, 1.9 MB); si uno llega, partir sus datos por componente.

## Al tocar esto

- **Curso nuevo**: su línea en `DATOS`.
- **Una pantalla que no sea una lección, evaluación, reto o simulacro y necesite enunciados** tiene que pedir el curso
  antes: `CARGA.abre(curso.id, {}, sigue)`. Con el esqueleto solo se puede contar con lo de la tabla de arriba. Si calcula
  algo de un ejercicio al pintar una lista, que lo lea al usarlo (como `gymWarmup`).
- **Una lista nueva que pinte datos antes de tiempo** (otro campo del reto, por ejemplo) se añade a la máscara de la
  herramienta; `tests/paquetes.test.js` compara las pantallas.
- **No reordenar ni reemplazar** `c.units`, `u.lessons` o `l.ex` del esqueleto antes del volcado (va por posición).
- En `localhost` los archivos van sueltos y nada de esto actúa: probar con `?paquetes`.
