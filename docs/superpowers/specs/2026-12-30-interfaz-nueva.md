# Interfaz nueva: un escritorio de estudio claro y tranquilo

Pedido del 2026-12-30: «un cambio total a la interfaz que mejore todo, los colores, el diseño y todo, para que sea más cómoda y
profesional». El usuario aprobó la propuesta («Sí, empieza»). Láminas: `docs/propuesta-interfaz/` (`index.html` las dibuja).
Pruebas: `tests/interfaz-nueva.test.js`.

## Reglas

1. **Claro de entrada.** El oscuro es una opción (Ajustes) y es azul noche, no negro.
2. **Un color, un papel.** Azul `--btn` = tocar (un botón azul por pantalla); turquesa `--hecho` = hecho; lima `--paso` = «Aquí vas»
   y nada más; ámbar y rojo = estados. El degradado solo va en el logo (y en la portada pública).
3. **Menos cajas.** Se separa con espacio y tono: tarjeta blanca sobre fondo gris azulado, sin borde ni sombra en el tema claro.
4. **Menú por intención:** Aprender, Practicar, Tutorías, Explorar, Tú.
5. **Letra:** seis tamaños (`--t1` a `--t6`: 12, 14, 16, 20, 26 y 32 px reales, también con la escala de computador, que pasa de 0.8 a 0.9).
   En celular el título grande (`--t6`) es de 26 px.
6. **El robot en momentos clave:** al empezar, al terminar y cuando no hay nada que mostrar.

## Etapas

1. **Base** (esta entrega): colores, letra, botones, platos lisos, menú y la pantalla Practicar.
2. Aprender, Curso (temario a la izquierda, lecciones a la derecha) y Practicar completos.
3. Lección, evaluación y pantalla final (escena protagonista, botones fijos; sale la nave).
4. Explorar, Tutorías, Tú y la entrada.
5. Paneles de administración y de colegios.

## Etapa 1

- `css/marca-ui.css`: fichas nuevas. La paleta de los juegos (`LECCION_PALETA`) usa el mismo fondo y las mismas superficies.
- Tema: `DEFAULTS.theme = 'light'`. Quien tenía «Según el sistema» (el valor de fábrica) pasa a claro una sola vez (`S.temaClaro`);
  quien eligió Oscuro se queda en oscuro. La misma regla va en el script de `index.html` y de `admin/index.html`, para que no parpadee.
- Menú: «Mis cursos» sale (su vista sigue, desde Aprender). `menuActivo(t)` dice qué botón se marca. El gestor del colegio, cuyo
  Inicio es su panel, ve «Cursos» en lugar de «Aprender». Atrás: curso → Aprender; gimnasio → Practicar.
- `js/practicar.js`: entrenamiento de hoy (`gymRecommend`), gimnasio, evaluación del mundo, diagnóstico y simulacros del curso.
  Sale la pesa flotante, que tapaba textos.
- «Continuar» del Inicio: tarjeta blanca con la lámina del mundo; el robot solo saluda a quien aún no tiene curso.
- «Repasar errores» (en las láminas) es una función nueva: no entra en esta etapa.

## Etapa 2: Aprender, Curso y Practicar

Lo que estorbaba: para llegar a una lección había que pasar por Inicio, «Mis cursos» con su sendero, el mapa del curso y el mundo;
el curso se decía de cuatro maneras (tarjeta con plato, sendero, círculos en zigzag, tarjetas de nivel) y en computador el mapa no
dejaba ver el temario completo.

**Curso** (`renderLearn`, `mundoHTML` en `js/app.js`; estilos `css/aprender.css`, prefijo `cu-`)

- Una sola pantalla con dos partes: el **temario** (`.cu-tem`: todos los mundos, con su estado y cuántas lecciones lleva) y el **mundo**
  elegido (`.cu-mundo`: sus lecciones en lista, la evaluación, «Entrenar este mundo», los laboratorios y el resumen).
- En computador van lado a lado y abre en el mundo que toca. En celular son dos pasos: el temario y, al tocar un mundo, sus lecciones
  (`.cu.en-mundo`); «atrás» vuelve al temario.
- Estados con la misma ficha de 24 px (`.cu-pt`): hecho (chulo turquesa), donde vas (punto azul), por hacer (aro) y cerrado (candado).
  «Aquí vas» en lima, una vez por pantalla. En computador la lección que toca lleva el botón «Continuar».
- Cada lección dice cuánto dura (`lessonPlan`). Antes de bajar el curso, los pasos de cada explicación salen de la lista de paquetes
  (`ZUKA_PAQUETES.pasos`, en el mismo orden que `explora`): la hoja de la lección ya no dice «Video» mientras carga.
- Los cursos con componentes siguen empezando por «Elige un componente» (pedido del usuario), con la misma cabecera.

**Aprender** (`renderHome`, prefijo `ap-`)

- Saludo, la lección que sigue con su lámina y un botón azul, lo que mandó la institución (si hay), y dos columnas: **Tus cursos**
  en filas (qué sigue y cuánto lleva) y **Tu semana** (días hechos, meta de hoy, racha y XP).
- «Para practicar hoy»: el entrenamiento que toca (`prPlan`, la misma cuenta de Practicar) y un acceso a Practicar.
- «Más cursos»: solo los que aún no estudia, con los filtros de siempre. Rutas y asesoría quedan debajo.
- **Sale «Mis cursos» con su sendero** (`mcRuta`, `mcTrazo`…): repetía el curso. `?tab=cursos` y el «Cursos» del gestor muestran las
  mismas filas de Aprender.

**Practicar** ya quedó en la etapa 1; ahora comparte con Aprender la cuenta de lo que toca.
