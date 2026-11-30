# Revisión pedagógica · Preicfes · Ciencias Naturales

Revisé el resumen (`ciencias.json`: 13 mundos, 33 lecciones, 309 ejercicios) y leí a fondo energía-1/2 (curso, Explora y paso a paso), movimiento-3, átomo-1/2, reacciones-2, gases y electricidad (Explora), ondas-1/2 (textos y ejercicios), célula-1 (paso a paso y ejercicios), las gráficas de los 13 mundos, el simulacro 1 de ciencias y el kit `XLAB`. Supuesto de partida: nivel muy bajo (no manejan unidades ni leen gráficas, y confunden masa con peso, calor con temperatura y átomo con molécula).

Conteos que sostienen el diagnóstico:
- De los 309 ejercicios, 99 son de la zona de examen (`completa-solucion`, `caza-error`, `opcion-examen`).
- **146 son juegos de Comprensión lectora** sobre un texto de laboratorio: `genero-o-cita` 28, `descarta-prueba` 25, `balanza-tesis` 17, `pista-tipo`, `dice-deduce` y `ajusta-alcance` 14 cada uno, más otros.
- 28 son de lectura aritmética de barras (`lee-escala` 19, `mayor-tramo` 9).
- **Solo unos 37 son simuladores de ciencia**, y casi todos están en reacciones, ondas, gases, electricidad y CTS. Los mundos indaga, célula, movimiento, materia, ecosistemas, energía, átomo y herencia no tienen ninguno, salvo `tres-viajes`.
- En Explora, **143 de los 233 «Tu turno» son «Subraya A/B/C»** (`xpHaz('hoja', { modo: 'toca', letras })`), es decir, opción múltiple con otro nombre.

## 1. Diagnóstico por mundo

- **icf-cn-indaga (Indagación).** Da por sabido leer una gráfica de barras y qué es un promedio. Variables y grupo de control están bien llevados, y el «ir juntos no es causar» es lo mejor. Problema: todo es lectura de un texto, nadie diseña nada (no se arma un montaje cambiando una sola variable). En `mayor-tramo` el «período en décimas de segundo» y el crecimiento porcentual distraen de la idea (la tendencia).
- **icf-cn-celula (Célula y organismos).** El «Desde cero» de célula-1 es bueno (ladrillo, membrana, concentración con jugo aguado o cargado) y el contenido de ósmosis es correcto. Huecos: **no hay organelos** (mitocondria, cloroplasto y ribosoma como organelo: 0 menciones de mitocondria y cloroplasto), ni respiración ni fotosíntesis como procesos celulares, y el simulacro 1 pregunta por la mitocondria. La gráfica de célula-1 mezcla dos porcentajes (rótulos «3 % de sal» y valores en «décimas de % de masa»): ilegible para este nivel. Salto grande de homeostasis al riñón.
- **icf-cn-movimiento (Movimiento y fuerzas).** Buen paso a paso con dinamómetro («1 kg ≈ 10 N»), la distinción equilibrio / acción y reacción y la gráfica v-t. Supone que el estudiante maneja m/s y m/s² y que despeja. Masa y peso llegan apenas en la lección 3, después de usar «kg» y «N» en dos lecciones. «La masa es materia» es impreciso: es la cantidad de materia y se mide con balanza. El `mayor-tramo` de aceleración en porcentaje no tiene sentido físico (a = F/m es lineal) y los empujones no se dicen.
- **icf-cn-materia (Materia y mezclas).** El modelo de partículas y lo de evaporar frente a hervir están bien. Saltos: **el tramo plano (calor latente) se enseña antes de distinguir calor y temperatura** (energía-2 llega dos mundos después). Además, materia-2 «Mezcla o compuesto» usa «compuesto» antes de que exista el átomo, y densidad se da sin practicar masa / volumen con probeta y balanza. Su `conecta` (con célula-1, por la difusión) es forzado.
- **icf-cn-ecosistemas (Ecosistemas).** Cadenas, la décima parte y los ciclos son correctos. Supone «energía» (el mundo de energía va después) y CO₂ y fotosíntesis (átomo y reacciones van después). Tres `mayor-tramo` en porcentaje (garzas, maíz) convierten la ecología en aritmética. Lo mejor: «mover un eslabón» y los ciclos con exceso de abono.
- **icf-cn-energia (Energía y calor).** Es el mejor mundo en contenido: la rampa con barras de potencial, cinética y calor, el cuadrado de la velocidad, la lata que «no pasa frío» y la mezcla ponderada. Errores de unidades: «$1\text{ kg}\cdot 10\cdot 1\text{ m} = 10\text{ J}$» deja la g sin m/s². El calor específico «4 200» va sin J/(kg·°C), y nunca se escribe Q = m·c·ΔT aunque se usa. Ningún ejercicio no examen es un simulador: todo es lectura del texto PISTA o CAFE. Los datos [10, 16, 24, 33] de `mayor-tramo` se repiten en átomo-2.
- **icf-cn-atomo (Átomo y enlaces).** Es correcto (isótopo e ion, lectura de la casilla del K, enlaces por sus propiedades P, Q y R, la analogía de la «vaca»). Falta lo que el usuario pide: **átomo frente a molécula** y elemento frente a compuesto con bolitas (la palabra «molécula» sale solo 5 veces en todo el componente). El `mayor-tramo` de solubilidad de una sal no tiene que ver con enlaces.
- **icf-cn-herencia (Herencia y evolución).** Punnett, cruce de prueba, mitosis y meiosis con conteo de cromosomas y el error típico lamarckista están bien. Supone fracciones y porcentajes (proporción 3:1). No hay un simulador de cruces: se ata, se pinta y se lee. Lo mejor: «al azar y escogido» en la selección natural.
- **icf-cn-reacciones (Reacciones y cantidades).** Es de los más interactivos (`balancea-atomos`, `paquetes-limite`, `nivel-ph`). El mol con docenas de huevos está bien. Es el lugar natural del contraste átomo y molécula (2H₂ frente a H₂O) y no se aprovecha. **El propio texto refuerza la confusión masa / peso**: «un mol de carbono **pesa** 12 gramos» y unas 20 frases más con «pesa … g». En pH, «cuánto debe subir» se resta en aritmética y se pierde el ×10.
- **icf-cn-ondas (Ondas, luz y sonido).** El texto es exacto (340 m/s, normal, reflexión total, ecografía) y los simuladores son buenos (`refleja-angulo`, `eco-distancia`, `largo-onda`). Hay un non sequitur: «En el vacío todos los colores van igual… **Por eso** se ve el rayo antes de oír el trueno». Falta el espectro electromagnético (radio, microondas, UV, rayos X), que sale mucho en el examen.
- **icf-cn-gases (Gases y disoluciones).** Boyle, Charles y Kelvin están bien, también el «volumen final no es lo agregado» y las ppm. «Un globo a doscientos kelvin» (−73 °C) es poco real. Concentración se enseña aquí, pero ya se había reexplicado en célula-1; conviene que célula la herede de aquí. Supone despejar proporciones inversas.
- **icf-cn-electrico (Electricidad y magnetismo).** Ohm, serie / paralelo y el recibo en kWh son muy buenos y prácticos. El orden está al revés: **circuitos (corriente = carga en movimiento) antes que cargas**. `fuerza-cambia` («una fuerza de 36») va sin unidad.
- **icf-cn-cts (Ciencia y sociedad).** El riesgo por grupos (8/400 frente a 10/50), el doble ciego y lo de datos frente a valores están muy bien orientados al examen. Retoma ideas de indaga-2 («ir juntos no es causar» se repite casi igual en cts-3). Es el cierre adecuado.

## 2. Problemas transversales

1. **Las ciencias se practican como lectura.** 146 de 309 ejercicios son juegos LEC sobre un texto de 6 párrafos: el estudiante busca la oración, no razona con el fenómeno. Para un estudiante que lee mal, eso duplica la dificultad y no enseña física, química ni biología. Los mundos 1 a 8 no tienen ningún simulador.
2. **Opción múltiple y tarjetas fuera del examen.** En Explora, 143 de 233 «Tu turno» son «Subraya A/B/C». Además, `genero-o-cita` (28) es una tarjeta binaria (¿masa o peso?, ¿físico o químico?) y `pinta-tipos` es clasificar. Las dos cosas van contra la regla del usuario.
3. **Las gráficas no enseñan a leer gráficas científicas.** Solo hay barras sueltas y se pide restar. `mayor-tramo` exige crecimiento porcentual en contextos donde no significa nada (aceleración, solubilidad dentro de enlaces). Hay escalas raras para que salgan enteros (décimas de %, dm/s, «pulsaciones en decenas», bacterias en miles). No hay gráficas x-y con ejes, pendiente, tendencia, variable independiente y dependiente ni curvas (calentamiento, solubilidad, Boyle), que es lo que trae el examen.
4. **Las unidades se dan por sabidas.** No hay ninguna lección de magnitudes y conversiones, aunque los textos usan 100 g, 80 cm, mJ, kWh, K y ppm. Hay fórmulas sin unidades (g = 10, 4 200, «fuerza de 36»), Q = m·c·ΔT no aparece nunca y las fichas de respuesta son números sin unidad, así que no se puede atrapar el error «kg en vez de N».
5. **El lenguaje alimenta las confusiones que se quieren corregir.** Hay «pesa 12 gramos» y unos 20 casos más en química y biología. «Calor» se usa en sentido cotidiano antes de energía-2. Molécula, átomo y elemento no se contrastan nunca con dibujos.
6. **El orden de prerrequisitos está roto en varios puntos:**
   - el tramo plano llega antes que calor y temperatura;
   - «compuesto» llega antes que el átomo;
   - CO₂ y la fotosíntesis llegan antes que átomo y reacciones;
   - el flujo de energía en ecosistemas llega antes que el mundo de energía;
   - la concentración se enseña en célula-1 y otra vez en gases-2;
   - los circuitos llegan antes que las cargas.
7. **Huecos frente al examen:** organelos y respiración celular (el simulacro los pregunta y no se enseñan), átomo y molécula, densidad y flotación, presión en fluidos, trabajo y potencia mecánica, y el espectro electromagnético.
8. **Hay demasiado en cada lección para este nivel.** Son 14 pasos de 5 o 6 frases y 9 o 10 ejercicios. El «Desde cero» ocupa un capítulo y en la misma lección se salta a «Más difícil» (mezcla ponderada, de gramos a gramos). Las cuentas usan decimales y despejes que nadie practicó antes.

## 3. Ruta de prerrequisitos propuesta

**Mundos nuevos de base:**

- **`icf-cn-medir` · «Medir y leer datos».** Va primero, antes de indaga. Lecciones:
  1. *Magnitudes y unidades*: longitud, masa, tiempo y temperatura; prefijos k, c y m; convertir con una regla deslizante.
  2. *Masa, volumen y peso*: balanza frente a dinamómetro, probeta, masa ÷ volumen; la misma bolsa en la Tierra y en la Luna.
  3. *Leer una gráfica de dos ejes*: ubicar puntos, qué va en cada eje, tendencia y pendiente.
  4. *Relaciones en ciencia*: directa, inversa y al cuadrado («doble → doble, mitad, cuádruple»).

  Por qué: ataca de frente unidades, gráficas y masa / peso, de lo que dependen los 13 mundos. Se arma con piezas que `XLAB` ya tiene (`balanza`, `probeta`, `regla`, `cronometro`, `termometro`, `resorte`).
- **`icf-cn-particulas` · «De qué está hecho todo».** Va después de indaga y antes de materia. Lecciones:
  1. *Átomo y molécula*: armar H₂, O₂, H₂O y CO₂ con bolitas.
  2. *Elemento, compuesto y mezcla*: con las mismas bolitas.
  3. *Temperatura y calor en las partículas*: agitación frente a energía que pasa, termómetro.

  Por qué: el estudiante llega a materia, célula, ecosistemas y reacciones con esas tres distinciones claras. Energía-2 queda para profundizar (conducción, calor específico, mezclas).

**Orden propuesto (15 mundos):** `icf-cn-medir` → `icf-cn-indaga` → `icf-cn-particulas` → `icf-cn-materia` → `icf-cn-movimiento` → `icf-cn-atomo` → `icf-cn-energia` → `icf-cn-celula` → `icf-cn-reacciones` → `icf-cn-ecosistemas` → `icf-cn-gases` → `icf-cn-herencia` → `icf-cn-ondas` → `icf-cn-electrico` → `icf-cn-cts`.

Dentro de electricidad, invertir las lecciones: primero electrico-2 (cargas), después electrico-1 (circuitos).

Así, el átomo va antes que las reacciones y que el CO₂ de los ciclos; la energía antes que ecosistemas, ondas, gases y electricidad; materia (y su concentración) antes que gases; y célula después de materia y átomo.

**`conecta` que se rompen o hay que cambiar** (la prueba `tests/preicfes-pasos.test.js` exige que `conecta` apunte a una lección anterior y que la primera del componente tenga `null`):

| Lección | `conecta` actual | Frase que hay que reescribir | Propuesta |
|---|---|---|---|
| icf-cn-indaga-1 | `null` | ninguna hoy: necesita una frase nueva | `icf-cn-medir-3`; medir-1 pasa a `null` |
| icf-cn-materia-1 | `icf-cn-celula-1` | «En la lección de transporte viste que una sustancia se riega sola de donde hay mucho a donde hay poco.» (`js/explora-icf-cn-4-pasos.js:25`) | `icf-cn-particulas-3` o `-1` |
| icf-cn-electrico-2 | `icf-cn-electrico-1` | «En la lección anterior viste que la corriente es carga eléctrica que se mueve.» (`js/explora-icf-cn-11-pasos.js:182`) | `icf-cn-atomo-1` (protón y electrón) |
| icf-cn-electrico-1 | `icf-cn-atomo-2` | «En la lección de enlaces viste que en un metal los electrones se mueven libres.» (`js/explora-icf-cn-11-pasos.js:133`) | puede quedar, o pasar a `icf-cn-electrico-2` |
| icf-cn-celula-1 | `icf-cn-indaga-2` | no se rompe | conviene `icf-cn-materia-3` y quitar su «Desde cero: qué es estar concentrado» |
| icf-cn-atomo-1 | `icf-cn-materia-1` | no se rompe | conviene `icf-cn-particulas-1` |

Las demás se mantienen válidas con el orden nuevo.

También cambian:
- el orden de `PI_TEMARIO` en `js/courses/preicfes-temario.js`;
- el orden de los `<script>` de `index.html`;
- las láminas de `worlds.js` y las etiquetas de los dos mundos nuevos.

## 4. Mejoras de diseño, color e interactividad (con el motor actual)

1. **Un simulador por lección en los mundos 1 a 8**, con el patrón de `boyle-embolo` / `XG.perilla` / `XG.arrastra` sobre dibujos `XLAB`. Ejemplos:
   - `rampa-energia`: se arrastra la altura y se llenan las barras de potencial, cinética y calor.
   - `mezcla-termo`: se arrastran los kilos de dos jarras y se mueve el termómetro final.
   - `papa-osmosis`: se ajusta la sal del vaso y el cilindro se hincha o se arruga.
   - `dinamometro-luna`: la misma masa en la Tierra y en la Luna; la balanza no se mueve y el resorte sí.
   - `punnett-arrastra`: se arrastran alelos a los bordes del cuadro.
   - `piramide-10`: se reparte la energía nivel por nivel.
   - `carrito-xt`: se arrastran puntos en una gráfica posición-tiempo.

   Bajar los juegos LEC a 2 por lección como máximo.
2. **Cambiar los «Subraya A/B/C» de Explora por una acción sobre la escena**: subir el mercurio del termómetro, poner la flecha de calor en el sentido correcto, mover la llama o el émbolo. Lo exige la regla «Explora sin opción múltiple», y los 143 casos se pueden reescribir con `xpHaz('dibujo', …)`.
3. **Unidades en las fichas** («20 N», «2 kg», «300 K», «10 J») con trampas de unidad equivocada («2 kg» donde va peso, «27 °C» en Boyle), con su aviso en `trampas`. Cada fórmula debe llevar su unidad: g = 10 m/s², c = 4 200 J/(kg·°C).
4. **Juego nuevo de gráfica x-y** que reemplace a `mayor-tramo`: se arrastra un punto sobre la curva de calentamiento, solubilidad o Boyle para leer un valor, se marca el tramo plano, se dice qué variable va en cada eje y se compara la pendiente. Escalas reales, sin «décimas de %».
5. **Código de color fijo por magnitud en todo el componente**, como tokens claro / oscuro de `XLAB` y del kit: masa verde, fuerza y peso coral, energía ámbar, calor como flecha naranja, temperatura en la escala azul → rojo del termómetro, carga + roja y − azul. Un estudiante de nivel bajo aprende la magnitud por el color. Hay que revisar el contraste de los rótulos sobre los fondos «foto» en el tema oscuro.
6. **«Recordar el concepto»** (ya existe con `CONCEPTOS` en razonamiento) en los pasos de examen y en los ejercicios: tras el primer fallo, una animación corta de masa / peso, calor / temperatura, átomo / molécula o cómo leer los ejes. Se enlaza con los mundos de base.
7. **Abrir cada capítulo con una apuesta (`apuesta`) sobre el error típico** («¿cae primero la bola pesada?», «¿la lata pasa frío?») y contrastarla después con la escena. Es el cambio conceptual que necesita este nivel.
8. **Partir el «Desde cero» en dos capítulos cortos** (unos 4 pasos cada uno) antes de «Más difícil». Además, limpiar el lenguaje: «tiene una masa de 12 g» en vez de «pesa 12 g» (unos 20 casos), «la masa es la cantidad de materia», quitar el «Por eso» del trueno en ondas-1 y poner un globo a 250–300 K.
