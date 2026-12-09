# Clase con tutor en 3D y narrada (Preicfes)

Pedido del usuario (2026-12-09), después de la clase con tutor socrática:

> rediseña las lecciones y sus animaciones para que usen three.js y que sean muy interactivas, mejora la interfaz para que el
> espacio de la animación ocupe más pantalla (sobre todo en celular), el chat abajo y las letras apareciendo como si se fuera
> narrando; que se sienta como una interacción con un profesor; para probar la voz, la que genera Claude en los artefactos
> educativos. Para todo el Preicfes.

## Decisiones

1. **Pantalla**: el escenario (figura) ocupa cerca de dos tercios del alto en celular y la conversación queda abajo, con las
   últimas burbujas a la vista. En computador, igual: escenario arriba y conversación abajo, centrada.
2. **Narración**: el tutor escribe **letra por letra** (no palabra por palabra) y, si la voz está encendida, habla al mismo
   tiempo; las letras siguen a la voz (eventos `boundary`). La voz es la del navegador (Web Speech API, `speechSynthesis`), la
   misma que usan los artefactos educativos de Claude: sin servidor ni llaves. Botón de voz en la barra del tutor
   (`S.tutorVoz`, encendida por defecto). Lo que se dice pasa por una versión hablada del texto (sin TeX ni asteriscos).
   «Sigue» aparece cuando terminan la escritura y la voz.
3. **three.js** (`js/vendor/three.min.js`, r187, paquete IIFE hecho con `sh tools/three/construir.sh` desde `estudio_3d`; se
   baja solo al abrir una clase con tutor). Kit **`TRES`** (`js/tres.js`): escenario, luces, sombras suaves, órbita con el dedo,
   piezas con volumen en la gama de la marca, etiquetas HTML con TeX, animaciones con resorte, toques y mandos que se arrastran
   (cada mando tiene además su deslizador accesible).
4. **Dibujos en 3D (todas las lecciones, automático)**: cada explicación que corre sola con escena `dibujo` se pinta en 3D:
   el dibujo de siempre se dibuja fuera de la vista y `TRES.lamina` lo convierte en piezas con volumen sobre una lámina
   (rellenos extruidos, trazos, textos como texturas), con la profundidad del orden del dibujo. Cada momento hace entrar
   las piezas nuevas con un resorte; la lámina se puede girar y una pieza tocada se levanta. El contenido es el mismo dibujo:
   nada se reescribe a mano.
5. **Maqueta 3D por mundo**: `TRES.escenas['<mundo>']` (archivo `js/tres-<mundo>.js`) es un modelo 3D interactivo del tema
   (un circuito, un átomo, una célula, un plano con rectas…) con estados por lección y capítulo: al empezar un capítulo con
   estado, el tutor invita a manipularlo («gira», «toca», «arrastra») y la maqueta responde. Se ve en el escenario; el dibujo
   del momento pasa a una pizarra pequeña que se abre con un toque.
6. **«Tu turno» y textos**: los pasos que se califican y las hojas de texto (lectura, inglés, sociales) siguen en HTML/SVG,
   pero en el escenario grande; su lógica no cambia.
7. Sin WebGL, con «reducir movimiento» o si three.js no carga: todo sigue como antes (2D), sin errores.

## Estado (2026-12-09)

Hecho:
- **Pantalla:** figura grande arriba y chat abajo.
- **Narración:** las letras aparecen en vivo, con la voz del navegador.
- **Lámina 3D:** automática en todas las explicaciones dibujadas.
- **Maquetas:** las 66 maquetas del Preicfes (unas 250 escenas con actos, todas con meta), escritas por agentes con la guía de
  este documento. Las 73 pruebas de `tests/tres.test.js` pasan. El robot recorre cada acto con three.js real sin errores:
  monta, resuelve y comprueba la meta.
- **Kit:** encuadre automático para celular, etiquetas que no se enciman y botones de teclado para lo que se toca.

Para revisión docente (datos ilustrativos que inventaron los agentes, con la idea correcta pero sin fuente):
- **Ciencias:**
  - burbujas por distancia de la lámpara;
  - series de liebres y zorros;
  - escarabajos por generación;
  - oxígeno del lago con abono;
  - CO₂ +10/+5/+20;
  - vacunación (49, 37, 25, 1, 1);
  - rebotes 44/61/43/45/44 cm.
- **Ciencias, la Luna:** su gravedad es distinta en Movimiento (peso ÷ 6) y en Medir (1.6 N/kg); cada uno sigue a su lección.
- **Ciencias, colores:** el pH va sin colores de indicador y los metales en gris, porque la gama no tiene rojo ni violeta.
- **Sociales:**
  - impuesto regresivo/progresivo;
  - ratas, multas y heridos;
  - tasa de interés (cualitativo);
  - mapas esquemáticos;
  - ubicación aproximada de grupos étnicos.
- **Cifras reales usadas en Sociales:** plebiscito 2016, Frente Nacional, independencias de África, Comuneros 1781, 1830/1903,
  abolición 1851.
- **Lectura:** casos propios (comedor «La Olla», barrios 6/60 y 4/20, sueño de los perros). En literario-1, el paso 6 usa las
  mismas marcas que el «Tu turno» del paso 7.
- **Inglés:**
  - en verbos-1, el paso 32 lleva 4 días de 7 a «usually»;
  - en corto-2, el paso 6 tiene una tapa en español.
- **Matemáticas:**
  - edades inventadas en frecuencias-2;
  - datos 3, 7, 4, 3, 5 en datos-2;
  - bolas «doradas/rojas» de la lección hechas lima/turquesa en la maqueta.

Falta: mirar cada maqueta en pantalla (encuadre y legibilidad a 375 px). Se revisó una muestra.

## 2D o 3D (pedido del 2026-12-09: «hay lecciones que no se necesitan en 3D y quedan mejor en 2D, sobre todo las de matemáticas»)

Decisión: el 3D se usa solo donde el espacio es la idea.

- **Lámina 3D apagada en todo el Preicfes** (`TRES.laminas = []`, `TRES.laminaEn(id)`). Un dibujo plano vuelto losa inclinada
  no explica mejor que el dibujo 2D, que además trae sus animaciones (VIVA) y sus manijas. El código queda: para probarla en un
  mundo, poner su prefijo en `TRES.laminas`.
- **Cada acto de una maqueta tiene su vista** (`TRES.vistaDe(lección, paso)`): `'3d'` (se gira, con sombras), `'frente'` o
  `'arriba'` (vista plana: cámara casi sin perspectiva, sin girar, sin sombras, sin piso; se lee como un dibujo y conserva todo
  lo que se toca, se arrastra y se desliza) o `'plano'` (elige sola: desde arriba si lo visible está tendido sobre la mesa, de
  frente si está de pie, nunca mirando a lo largo de algo que se arrastra). `TRES.vistaMundo` da la vista de un mundo entero y
  `TRES.vistas` la de un acto suelto; lo que no está en ninguna va en 3D.
- **Matemáticas**: todo en plano (rectas, barras, gráficas, curvas, tableros, Venn, cuadrículas, balanzas) salvo lo espacial:
  las esquinas del cubo, las torres y sus vistas, el molde que se dobla, el punto en tres coordenadas, las capas de cubitos, el
  cono que se vacía en el cilindro, las caras de la caja, el cuadrado y el cubo que crecen y los bloques de base diez. Unos 20
  actos con cosas de pie (torres, balanza, jarras, escaleras, la rueda, la rampa, la pared) van fijos «de frente»: la elección
  sola los miraba desde arriba. Revisado acto por acto con la galería del robot (`__tres.galeria('icf-ma-', { vistas:
  ['plano'] })` y `__tres.hoja(n)`).
- **Ciencias y Sociales**: en 3D (átomos, células, aparatos, circuitos, mapas, pirámides), salvo reglas, barras y gráficas.
- **Inglés y Lectura**: en 3D las metáforas que son objetos (la mesa con patas, la balanza, el puente, la tarima, el muñeco);
  en plano lo que pasa sobre un texto (hilos, lupa, renglones, párrafos), las líneas del tiempo, los relojes y la casa vista
  desde arriba.
