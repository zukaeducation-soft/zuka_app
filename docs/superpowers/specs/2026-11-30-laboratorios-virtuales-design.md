# Laboratorios virtuales en Zuka · análisis de PhET y propuesta

Fecha: 2026-11-30. Estado: **camino C aprobado**; piloto del péndulo construido (plan `2026-11-30-laboratorio-pendulo`).

Pedido: analizar desde el código fuente las simulaciones de PhET (Universidad de Colorado Boulder, `github.com/phetsims`) para llevar
simulaciones o laboratorios virtuales a Zuka, primero en Matemáticas y Ciencias del Preicfes y después en otras materias.

## 1. Lo más importante

1. **PhET vació los repositorios de sus simulaciones el 2026-10-09.** Las 78 revisadas tienen un cambio «Sunset polyrepo» (77 de ese
   día, una del anterior) que borra el código; el proyecto pasó a un repositorio único que hoy no es público. El código solo se puede
   leer en el historial de git (el cambio anterior).
2. **Desde el 2026-03-29 las simulaciones nuevas son CC BY-NC 4.0**: cualquier uso en un producto pago o por suscripción necesita
   licencia comercial. Zuka cobra planes: es uso comercial.
3. **Las publicadas antes de esa fecha siguen siendo CC BY 4.0**, y la propia PhET dice que se pueden usar y redistribuir con fines
   comerciales, con la atribución y el logo visible y sin alterar.
4. **El código fuente casi todo es GPL-3.0** y las imágenes y sonidos dicen «contactar a PhET»: no se pueden copiar a Zuka.
5. **Recomendación:** construir laboratorios propios (nuevos, en español, para el celular, calificables y sin internet), usando de
   PhET solo las ideas de qué se manipula y se mide. La ciencia y las fórmulas son libres; su código, arte, textos y marca no.

## 2. Qué se revisó

- La organización tiene **217 repositorios**. La lista interna de PhET nombra 142 simulaciones activas.
- Se descargaron **92** (78 simulaciones y piezas de matemáticas y ciencias, y 14 de la base técnica; las simulaciones, en el último
  estado antes de vaciarlas) a una carpeta temporal. No se ejecutó, instaló ni compiló nada.
- Cuatro lecturas en paralelo: base técnica, matemáticas, física, química y biología. Es una lectura por muestreo (documentos
  `doc/model.md`, carpetas `model/` y extractos), no línea por línea.
- **No revisado:** las demás simulaciones (cuántica, nuclear, astronomía y otras), y las que dependen de repositorios no descargados
  (`magnets-and-electromagnets`, `under-pressure`, partes de `coulombs-law` y `gravity-force-lab`).

## 3. Licencias

| Qué | Licencia | ¿Sirve para Zuka? |
|---|---|---|
| Simulación compilada publicada **antes** del 2026-03-29 | CC BY 4.0 | Sí, incrustada, con condiciones (abajo). Falta confirmar por escrito |
| Simulación compilada publicada **desde** esa fecha | CC BY-NC 4.0 | Solo con acuerdo comercial |
| Código de las simulaciones | GPL-3.0 | No copiarlo ni traducirlo: arrastraría el código de Zuka a GPL |
| `fractions-intro`, `fractions-common` | MIT (archivo y `package.json`) | El código sí; las imágenes se revisan aparte |
| `energy-skate-park`, `energy-forms-and-changes`, `graphing-quadratics`, `wave-interference` | `LICENSE` dice MIT y `package.json` dice GPL-3.0 | Contradictorio: tratarlas como GPL |
| Base técnica (`scenery`, `axon`, `dot`, `kite`, `sun`, `joist`…) | MIT | Legal, pero no conviene (sección 4) |
| Imágenes y sonidos (`license.json`) | La mayoría «contact phethelp@colorado.edu» | No |
| Nombre y logo PhET | Marca registrada | No usarlos en publicidad ni en material de venta |

Condiciones para las versiones anteriores: texto de atribución junto a la simulación («Simulation by PhET Interactive Simulations,
University of Colorado Boulder, licensed under CC BY 4.0 (https://phet.colorado.edu)», traducible), logo visible, sin publicidad con
su marca o sus capturas.

**Zona gris:** los términos del sitio vigentes desde el 2026-09-20 prohíben usar o **enlazar** contenido de PhET con fines
comerciales sin acuerdo, incluso el disponible «bajo otra licencia». Antes de incrustar nada: pedir confirmación escrita, y no
enlazar a `phet.colorado.edu` desde la app. Esto no es asesoría legal.

Correo sugerido para `phet-partnerships@colorado.edu` (copia a `phethelp@colorado.edu`):

> Subject: Commercial use of historical (pre-March 29, 2026) HTML simulations
>
> We run a paid study app for high-school students in Colombia. Your page "Agreement for PhET's historical collection of HTML
> Simulations" states that versions released before March 29, 2026 are CC BY 4.0 and may be redistributed for commercial purposes.
> Please confirm that we may self-host those versions, unmodified, with attribution and the PhET logo visible, and that the Terms of
> Use dated September 20, 2026 do not restrict it. Please also send us the terms and price of a commercial partnership for current
> versions.

## 4. Cómo está hecha una simulación (base técnica)

- Modelo en unidades reales separado de la vista; valores observables que recuerdan su inicio (de ahí sale «reiniciar»); un solo
  ciclo de animación con paso fijo en las de física; caja de diseño de 1024 × 618 que se escala; arrastre con teclado equivalente;
  descripciones para lector de pantalla; sonido atado a los valores; retos con estados y dos intentos.
- Compilar una requiere unos 20 repositorios hermanos y herramientas de Node. Faltaban 9 en lo descargado; hoy es posible pero queda
  congelado (estimación: 1 a 3 días, sin garantía). Cada HTML repite casi toda la base (unos 3.7 MB de código compartido sin
  minificar). La herramienta además marca cada compilación como CC BY-NC.
- Versiones anteriores archivadas, tamaño comprimido: de 0.55 MB (`ohms-law`) a 2.2 MB (`energy-skate-park`).
- **En un celular en vertical se ven diminutas** (probado con `ohms-law` a 375 px: la escena ocupa una franja en el centro).
- La política de seguridad de Zuka bloquea sus scripts en línea: incrustarlas pide una regla propia de cabeceras.
- Usar `scenery` y compañía dentro de Zuka: no. Es TypeScript con dependencias cruzadas, hasta 1.3 MB más `lodash`, y un segundo
  sistema de dibujo. Lo que se necesita (valor observable, transformación, arrastre con ajuste, paso fijo) son pocas líneas propias.

Ideas que sí vale la pena adoptar: modelo puro que la vista solo lee; una transformación por escena; caja de diseño **vertical**;
reloj con paso fijo que no apura; un solo ayudante de arrastre; estado descrito en palabras; retos generados de listas con semilla y
verificados en Node.

## 5. Análisis por simulación

Esfuerzo para un laboratorio **propio** y enfocado en celular: S = 1 sesión, M = 2–3, L = más. Prioridad Saber 11: 1 alta.
Son estimaciones.

### Matemáticas

| Carpeta | Qué se hace | Mundo `icf-ma-` | Esf. | Pri. |
|---|---|---|---|---|
| `center-and-variability` | Mover datos y ver media, mediana, rango y caja | datos, dispersion | M | 1 |
| `graphing-slope-intercept`, `graphing-lines` | Armar rectas y reconocerlas | lineal, potencias | S–M | 1 |
| `unit-rates` | Precios y velocidad sobre una doble recta numérica | proporcion | S–M | 1 |
| `area-builder` | Área frente a perímetro en cuadrícula | medida | S–M | 1 |
| `graphing-quadratics` | Coeficientes, vértice, raíces | curvas | M | 1 |
| `projectile-sampling-distributions` | Tamaño de muestra y dispersión (hacerlo sin proyectiles) | datos | S–M | 1 |
| `equality-explorer` | Operar a ambos lados; inclinación en desigualdades | ecuaciones | M | 1–2 |
| `plinko-probability` | Frecuencia observada frente a teórica | azar | S | 2 |
| `least-squares-regression` | Recta propia, residuos, correlación | dispersion | S | 2 |
| `proportion-playground` | Predecir una razón y revelarla | proporcion | S | 2 |
| `ratio-and-proportion` | Mantener una razón con respuesta inmediata | proporcion | S | 2 |
| `number-line-operations` | Saldos y deudas en la recta | base | S | 2 |
| `area-model-algebra` | Productos como áreas | ecuaciones, base | M | 2 |
| `fractions-intro` | Una fracción en varias representaciones | base, numeros | M | 2 |
| `mean-share-and-balance` | El promedio como reparto y equilibrio | datos | S | 2 |
| `function-builder` | Máquinas de operaciones encadenadas | curvas, lineal | M | 2 |
| `trig-tour` | Círculo unitario y gráfica | curvas, forma | S–M | 2 |
| `projectile-data-lab` | Variabilidad de lanzamientos repetidos | dispersion | M–L | 2 |
| `quadrilateral` | Deformar cuadriláteros (sirve para contraejemplos) | forma, argumenta | S–M | 2 |
| `curve-fitting`, `vector-addition`, `expression-exchange` | Ajuste de curvas, vectores, expresiones | dispersion, espacio, ecuaciones | S–M | 3 |

Sin simulación en lo revisado: orden de operaciones; porcentajes y cambios; leer tablas y moda; combinatoria y eventos
dependientes; raíces y potencias de diez; círculos, volumen y capacidad; comparar planes; Pitágoras, Tales y desigualdad
triangular; sistemas; validar procedimientos; las dos lecciones de finanzas; exponenciales y logaritmos; transformaciones, vistas y
3D; notación científica, conjuntos y sucesiones.

### Física

| Carpeta | Qué se manipula y mide | Mundo `icf-cn-` | Esf. | Pri. |
|---|---|---|---|---|
| `pendulum-lab` | Largo, masa y gravedad; periodo | indaga, movimiento | S | 1 |
| `forces-and-motion-basics` | Empujar con rozamiento; fuerza neta y velocidad | movimiento | S–M | 1 |
| `circuit-construction-kit-dc` | Pilas y resistencias; voltaje y corriente | electrico, indaga | M | 1 |
| `density`, `buoyancy` | Masa, volumen, flotar y desalojar | medir, materia | M | 1 |
| `energy-skate-park` | Pista, energías en barras y gráficas | energia | M | 1 |
| `energy-forms-and-changes` | Calentar y enfriar; temperatura | energia, particulas | M | 1 |
| `wave-on-a-string` | Frecuencia, tensión, extremo fijo o libre | ondas | S | 1 |
| `bending-light` | Ángulos de reflexión y refracción; medio desconocido | ondas | S | 1 |
| `hookes-law`, `masses-and-springs` | Resortes: relación lineal y cuadrática | medir, indaga, energia | S | 2 |
| `balancing-act` | Palanca: masa por distancia | movimiento, medir | S | 2 |
| `projectile-motion` | Tiro parabólico con y sin aire | movimiento, indaga | S–M | 2 |
| `gravity-force-lab`, `coulombs-law` | Inverso del cuadrado | movimiento, electrico | S | 2 |
| `ohms-law`, `resistance-in-a-wire` | Dependencia de V, R, largo y área (dentro de circuitos) | electrico | S | 2 |
| `balloons-and-static-electricity` | Cargar por frotamiento | electrico | S–M | 2 |
| `sound-waves` | Frecuencia y frentes de onda | ondas | S–M | 2 |
| `magnets-and-electromagnets` | Campo e electroimán (modelo no descargado) | electrico | S–M | 2 |
| `friction`, `collision-lab`, `gravity-and-orbits`, `wave-interference`, `geometric-optics`, `color-vision`, `charges-and-fields`, `faradays-law`, `under-pressure` | Temas de apoyo o universitarios | varios | S–L | 3 |

No conviene repetir sus atajos: el juego de halar la cuerda ignora la masa, el balancín depende de los cuadros por segundo, el de
calor baja el calor específico del agua y las fuerzas de los globos no tienen unidades.

### Química, biología y ciencias de la Tierra

| Carpeta | Qué se manipula y mide | Mundo `icf-cn-` | Esf. | Pri. |
|---|---|---|---|---|
| `concentration`, `molarity` | Soluto, agua, evaporar; concentración y saturación | gases, materia | S | 1 |
| `gas-properties`, `gases-intro` | Pistón; P, V, T con una variable fija | gases, medir, indaga | S–M | 1 |
| `natural-selection` | Mutaciones, depredadores, alimento; población | herencia, ecosistemas | M | 1 |
| `membrane-transport` | Proteínas y gradientes (sin agua: no hay ósmosis) | celula | M | 1 |
| `reactants-products-and-leftovers` | Reactivo límite y sobrantes | reacciones | S | 1 |
| `ph-scale`, `acid-base-solutions` | pH, dilución, fuerte y débil (sin neutralización) | reacciones | S–M | 1 |
| `build-an-atom`, `isotopes-and-atomic-mass` | Partículas, carga, masa, isótopos | atomo, particulas | S | 1 |
| `balancing-chemical-equations` | Coeficientes y conteo de átomos | reacciones | S | 1 |
| `diffusion` | Variables que cambian la velocidad de mezcla | celula, gases | S | 1 |
| `states-of-matter` | Partículas y calor (sin mesetas de cambio de estado) | materia, particulas | M | 2 |
| `greenhouse-effect` | Gases, albedo; temperatura | cts, ecosistemas | M | 2 |
| `build-a-molecule`, `molecule-polarity` | Moléculas y polaridad | particulas, atomo | S–M | 2 |
| `gene-expression-essentials` | Expresión de genes (sin codones ni mutaciones) | celula | M | 3 (poco que tomar) |
| `neuron`, `molecule-shapes`, `beers-law-lab` | Impulso, geometría molecular, absorbancia | celula, atomo | S–M | 3 |

Todas GPL-3.0. Huecos donde un laboratorio original aporta más que cualquier cosa de PhET: **diseñar un experimento** (variables,
control, repeticiones, tabla, gráfica, conclusión), redes tróficas, separación de mezclas, cruces y genealogías, homeostasis, ciclos
de la materia, curvas de calentamiento y solubilidad. En física falta además el de gráficas de posición y velocidad.

## 6. Caminos posibles

| Camino | Qué da | Qué cuesta |
|---|---|---|
| **A. Incrustar las versiones CC BY anteriores** | Muchas simulaciones en español en poco tiempo | Congeladas; diminutas en vertical; sin calificación, avance ni tema de Zuka; 0.5–2 MB cada una; logo ajeno; zona gris de los términos |
| **B. Acuerdo comercial con PhET** | Versiones actuales y soporte; con PhET-iO, integración | Precio y plazos desconocidos; siguen pensadas para pantalla ancha |
| **C. Laboratorios propios (recomendado)** | Móvil, sin internet, calificables, alineados al Saber 11, de Zuka | 1 a 3 sesiones por laboratorio |
| D. Bifurcar el código GPL | Nada que C no dé | GPL sobre la app, sin arte, herramientas congeladas. **Descartado** |

**Propuesta:** C como camino principal. En paralelo, enviar el correo de la sección 3; si PhET confirma, A puede cubrir temas de baja
prioridad o universitarios como «laboratorio libre».

## 7. Diseño del camino C

**Lo que Zuka ya tiene** y se reutiliza: el contrato `GAMES` (`grade` puro, `create`), `XG.juego` y las perillas
(`js/games/explora-kit.js`), las ilustraciones `XLAB`, el plano de `recta-kit.js` y `grafica-kit.js`, los paquetes por curso (un
archivo nuevo en `js/games/` queda diferido solo) y las pruebas en Node. Ya hay ejercicios de una sola condición (`boyle-embolo`,
`charles-globo`); el laboratorio agrega lo que no tienen: explorar, repetir, registrar y concluir.

**Un laboratorio = cuatro piezas:**

1. **Modelo** puro (`modelo(variables, semilla) → medidas`), con unidades reales, probado en Node.
2. **Escena** SVG vertical (ancho 340) que se manipula arrastrando el objeto mismo.
3. **Cuaderno**: cada ensayo agrega una fila; la fila se arrastra a la gráfica; se elige la forma que muestran los datos (directa,
   inversa, al cuadrado, ninguna).
4. **Misiones**: «averigua de qué depende», «descubre el valor desconocido», «¿esta prueba fue justa?». Se califica la conclusión y
   que los ensayos la sostengan (cambiar una sola variable).

**Archivos:** `js/games/lab-motor.js` (puro: ensayos, prueba justa, forma de la relación, ruido con semilla, paso fijo),
`js/games/lab-kit.js` (`LAB.juego`, sobre `XG.juego`), `css/lab.css`, y un archivo por laboratorio `js/games/lab-<nombre>.js`.

**Dónde aparece:** como un ejercicio de su lección y en una sección «Laboratorios» en la pantalla del curso (modo libre). En
evaluaciones, sin avisos en vivo (`velo`). Cada uno con pista, guía y demostración, tema claro y oscuro, 300–380 px, sin reloj contra
el estudiante.

**Regla de autoría:** quien programe un laboratorio parte de esta especificación y de ciencia pública; no abre el código de PhET, y no
usa sus textos, arte, nombres de pantalla, datos de niveles, constantes ajustadas ni marca.

## 8. Orden de construcción

| Tanda | Laboratorios | Sesiones (aprox.) |
|---|---|---|
| 0. Piloto | Motor + cuaderno + **El péndulo** (`icf-cn-indaga`: ¿de qué depende el periodo?) | 2 |
| 1. Ciencias | Concentración y saturación · Pistón de gas · Empujar y rozar · Circuitos por casillas | 6–8 |
| 2. Matemáticas | Recta de datos · Rectas y planes · Doble recta numérica · Muestras | 5–7 |
| 3. Más ciencias | Flotar y medir · Rampa de energía · Reactivo límite · pH · Selección natural · Membrana y ósmosis | 10–14 |
| 4. Originales | Redes tróficas · Separación de mezclas · Cruces · Gráficas de movimiento | 6–10 |
| 5. Otras materias | Reusar los motores en Álgebra, Trigonometría, Cálculo, Física y Geometría | según curso |

El piloto se prueba con estudiantes antes de seguir. Está bien si, sin ayuda y en un celular, descubren que la masa no cambia el
periodo y lo sostienen con ensayos donde solo cambiaron la masa.

## 9. Sin verificar

- Que PhET acepte por escrito el camino A, y cómo obtener copias anteriores al 2026-03-29 sin chocar con sus términos (hay copias
  archivadas en web.archive.org; no se descargaron). Cada copia debe mostrar su fecha en «Acerca de».
- El precio de la licencia comercial.
- Esfuerzos y prioridades: estimaciones de lectura de código, sin construir ninguno.

## Fuentes

- Licencias: <https://phet.colorado.edu/en/licensing> · <https://phet.colorado.edu/en/licensing/html> (versiones anteriores)
- Términos: <https://phet.colorado.edu/en/terms-of-use> (vigentes desde el 2026-09-20)
- Anuncio del cambio: <https://phetsims.substack.com/p/a-small-change-to-support-a-big-mission> (2026-03-30)
- Aviso de repositorios sin mantenimiento: el `README.md` actual de, por ejemplo, <https://github.com/phetsims/graphing-lines>
