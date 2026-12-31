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

## Etapa 3: lección, evaluación y pantalla final

Lo que estorbaba: la explicación y los ejercicios de una misma lección tenían dos cabeceras y dos barras de avance distintas; en
computador la escena flotaba pequeña en un panel enorme y «Comprobar» quedaba abajo a la izquierda, lejos de ella; la pista se
escribía a 11.7 px; al terminar salían siete cajas y ninguna decía qué se aprendió. Y antes de cada lección había que ver volar una nave.

**Una sola carcasa** (`js/leccion.js`, estilos `css/leccion.css`; vale para explicación, ejercicio, evaluación, gimnasio y simulacros)

- **Arriba:** salir, nombre de la lección (en computador), avance por segmentos y, a la derecha, lo que haga falta: ideas ganadas,
  vidas, reloj y sonido.
- **Avance** (`lecTramos`, pura): con explicación, un segmento por capítulo (sus pasos y los ejercicios que lo practican); si los
  ejercicios van todos al final, uno más ancho, «Práctica»; con video, uno por parte. Hecho turquesa, el de ahora azul. Un ejercicio
  fallado que vuelve a salir cuenta en su sitio.
- **En medio:** el enunciado en negrita y el **lienzo** (`--lz`, blanco en claro) con la escena, que toma todo el alto. En computador,
  dos columnas: qué se pide a la izquierda, dónde se hace a la derecha. La escena crece hasta llenar el lienzo (`lecAjusta`).
- **Abajo:** un pie fijo. A la izquierda la ayuda («Ver pista», «Cómo se juega»; en celular, dos botones de icono) y a la derecha
  «Comprobar». Los botones no se mueven: al acertar o fallar, «Continuar» sale en el mismo sitio. En computador el aviso va en la
  columna del enunciado y no tapa la escena.
- **Capítulos e ideas:** el riel de la izquierda pasa a una hoja que se abre con el botón de las ideas: capítulos (se puede volver a
  uno hecho) y «Lo que llevas construido».
- La pista se abre y se cierra con el mismo botón.

**Sale la nave** (`js/viaje.js`): la lección abre de inmediato.

**Evaluación:** la misma carcasa, con el azul de acción (ya no el color del mundo). «Saltar» a la izquierda, «Responder» a la
derecha. El informe, en dos columnas en computador: el resultado y, al lado, qué repasar, qué dominas y pregunta por pregunta.

**Pantalla final** (`finish`): el robot, qué sabes ahora («Ya sabes sumar y restar» si el título es un verbo; si no, «Lección
completada» y su nombre), cuántos ejercicios salieron a la primera, la meta de hoy, la racha si subió y, si hubo fallos, qué capítulo
repasar (abre la lección en ese capítulo). Al pie, «Siguiente: …» (la lección que sigue, la evaluación o el mundo siguiente) y
«Volver al curso».

## Etapa 4 · Explorar, Tutorías, Tú y la entrada

Pruebas: `tests/etapa-4.test.js` (y las de cada pantalla, puestas al día). No cambian precios, pagos, carrito, cupos ni avance.

### Lo que se encontró

- **Explorar.** El carrusel de arriba repetía los productos de abajo; unos diez botones azules «Comprar» a la vez; tarjetas altas con
  una fila de mundos que se deslizaba dentro de otra fila que también se deslizaba; «Por WhatsApp» como precio junto a «Comprar»;
  3428 px de alto en celular. «Mis pedidos» vacío no decía qué hacer.
- **Clips** no tenía entrada: solo se llegaba por enlace o por un clip guardado. Sus colores (morado) no eran de la gama.
- **Tutorías** se pintaba del color de cada curso, tenía dos filas que se cortaban en el borde, una ficha para arrastrar que no hacía
  falta y un boleto lleno de huecos vacíos.
- **Tú.** El carné ocupaba media pantalla; la meta, otra; los logros iban en dorado; «Tus cursos» repetía Aprender y «Mi plan», lo que
  más se busca, quedaba al final.
- **Portada.** Etiquetas y tarjetas torcidas, coral y amarillo fuera de la gama, botones de WhatsApp repetidos en cada tarjeta además
  del flotante, títulos en mayúsculas y las grabaciones de «Cómo se aprende» con la interfaz vieja (negra).

### Cómo queda

- **Explorar** (`js/tienda.js`, `css/tienda.css`). Tres pestañas: Cursos, Asesorías y Mis pedidos (y Libros cuando
  `LIBROS_VER.venta` vuelva). Arriba, el paquete recomendado con el único botón azul. Debajo, los cursos en dos grupos («Para tu
  examen» y «Para la universidad»): cada uno es una fila de la lista (celular) o una tarjeta (computador) que se toca entera y abre su
  **ficha** (`tiendaFicha`): qué trae, sus mundos por nombre, la duración con su precio y «Comprar». Sin precio no se ofrece comprar:
  dice «Consultar». Al final, asesorías y curiosidades (Clips).
- **Asesorías**: una lista para elegir cuántas horas y un solo botón. Fuera el reloj que se giraba.
- **Clips** se abre desde Explorar (y desde Practicar en las cuentas de colegio, que no ven Explorar). El menú marca esa sección.
- **Tutorías** (`js/tutorias.js`, `css/tutorias.css`). La próxima clase, en una tarjeta con cuánto falta. Para separar: materia en
  fichas que pasan de renglón, semana en rejilla (azul = libre, azul lleno = elegida), mundo en un selector y temas en una lista. Al
  lado (celular: debajo), «Tu asesoría» con lo elegido, lo que falta y el único botón azul.
- **Tú** (`js/perfil.js`, `css/perfil.css`). Encabezado con inicial o robot, nombre, nivel y lo que falta; «Mi plan» de segundo, con el
  código a la vista para copiarlo; «Tu actividad» une la meta de hoy, la racha y el mapa (turquesa = hecho); logros en lista, primero
  los tres más cercanos y el resto plegado. La meta se cambia en Ajustes. Sin «Tus cursos». El color de la figura es de la gama.
- **Ajustes**: los mismos controles, con interruptores que se distinguen apagados.
- **Entrada.** El acceso conserva su animación y su tarjeta. La portada conserva la estructura, la foto y el azul noche, y toma las
  reglas de la app: títulos en minúscula, tarjetas blancas de 16 px sin borde, nada torcido, solo colores de la gama, un WhatsApp
  flotante y uno discreto por tarjeta, y grabaciones de la interfaz de hoy.
