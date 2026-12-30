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
