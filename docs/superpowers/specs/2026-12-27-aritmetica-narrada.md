# Aritmética contada con historias

Pedido del 2026-12-27: «aplica esto a todo el curso de Aritmética», es decir, las clases narradas de `2026-12-27-clases-narradas.md`.
El estudiante primero **entiende** el concepto dentro de una historia real, ve dónde aparece en la naturaleza o en la vida y lo conecta
con lo que aprendió en otras lecciones. Entretenida, con escenas que se manipulan. Nada de aspecto de chat.

## Qué cambia y qué no

- Cambia la **explicación** de las 51 lecciones: `js/explora-ari-<mundo>.js`, con `xpNarra` (`js/explora-molde.js`) en vez de `xpLec`.
- **No** cambian ids, títulos ni los ocho ejercicios de cada lección (`js/courses/aritmetica-<mundo>.js`, `js/games/`), ni la evaluación
  ni el gimnasio. La explicación tiene que enseñar, **antes** de cada ejercicio, todo lo que ese ejercicio pide.
- Modelos para copiar el estilo: `alg-0a` en `js/explora-ari-conjuntos.js` y `js/explora-alg-series.js`.

## Orden de una lección

`xpNarra(id, { historia, recuerda, ideas: [[título, [juegos], explicación, paso, …]…], aparece, error, errorJuegos, problema, final, cierre })`

1. **`historia`** (`simMira`, ilustrada con `HIS`): alguien de verdad, un año, un problema; termina con una pregunta abierta.
2. **`recuerda`**: `xpLazo('<lección anterior>', simHaz(…))`. Un trozo de la historia que se resuelve **usando** una idea ya aprendida.
3. **De 3 a 6 ideas**. Cada una: explicación (`simMira` o `xpMira`) y luego algo que se mueve (`simHaz` con `predice`; a veces `xpHaz`
   de otro tipo). La primera parte **desde cero**: el estudiante no sabe casi nada. Lo de antes («Desde cero», «Paso a paso»…) se
   reparte aquí sin perder contenido. En `[juegos]` van los ejercicios de esa idea; entre las ideas y `errorJuegos` van los siete
   primeros (el último, en movimiento, queda solo para el final). Cada idea tiene al menos uno.
4. **`aparece`**: tres lugares reales o más (naturaleza, cuerpo, ciencia, Colombia, oficios), dibujados con `hisVueltas`.
5. **`error`**: el tropiezo típico, que se corrige moviendo. 6. **`problema`**: un caso real, distinto de los ejercicios.
7. **`final`** (`simMira` con la escena de la historia): se contesta la pregunta del comienzo con lo aprendido, con una sorpresa.
8. **`cierre`**: la lección en una frase.

La historia es el hilo: las ideas se explican **con los objetos de la historia** (si es la de Shackleton, se reparten sus galletas), no
con ejemplos sueltos. Si un ejemplo pide otro objeto, que sea del mismo mundo del relato.

## Reglas (las exigen `tests/aritmetica-narrada.test.js`, `explora-estructura`, `explora-simula` y `explicaciones-vivas`)

- Español claro, frases cortas para oír. `texto` ≤ 170 letras; `idea` ≤ 135; cada momento ≤ 115 letras y ≤ 22 palabras; 4 a 6 momentos
  y 26 s como máximo por explicación (unas 60–65 palabras en total). `dice` de una escena ≤ 110. Nunca dos explicaciones seguidas.
- Al menos cinco pasos `simHaz` por lección, todos con `predice` de tres opciones, con tres modelos distintos o más, y casi todos con el
  mando **sobre la figura** (`en`/`de`, `cara: 'h' | 'v' | 'xy'`), no con deslizador. La predicción toca un error típico y no se
  contesta sola con el dibujo ni con el enunciado. `porque` explica por qué, sin decir «correcto».
- Tres enlaces o más (`xpLazo`), a dos lecciones **anteriores del curso** o más, que de verdad usen esa idea.
- Opciones de `predice` cortas, para que quepan en un renglón a 375 px. La pantalla del celular (375 × 760) tiene que alcanzar: texto de
  tres renglones, predicción y escena de unos 150–190 de alto.
- Los ejemplos no repiten los de los ejercicios, la evaluación ni el gimnasio de la lección.
- El dibujo no muestra desde el principio lo que se va a hallar; al avanzar un momento, **algo cambia** en el dibujo.
- **Colores**: solo clases. En escenas de historia, las `.hi` de `css/historias.css` (`H.r(x, y, w, h, 'oro')`…); en las demás, las de
  `XPK` (`fa fb fc fg fn fo fk`, `la lf lm d`, letras `ta tg tm tf`, tamaños `s b B`). Texto sobre fondo de historia: `H.t(x, y, s, 'hm|ho|ha|hl|hr s|b|B')`.
  Texto sobre `papel`, `oro` o un relleno claro: clase `tinta`. No se toca `css/`.
- **Movimiento** (motor `VIVA`): empareja las piezas por nombre. Toda figura que se mueva o que aparezca va en un grupo con nombre
  propio y fijo: `H.g(x, y, s, cuerpo, rot, 'nombre')` o `H.f(opacidad, dibujo, 'nombre')`; dos figuras iguales, con nombres
  distintos (`.replace('data-xk="persona"', …)`). Con un valor a medias, nada se dibuja encima de otra cosa ni sale del lienzo.
- Las figuras de `HIS` (`persona`, `arbol`, `carro`, `barco`, `casa`, `planeta`, `piramide`, `columna`, `libro`, `mesa`, `lupa`, `reloj`,
  `hoja`, `tortuga`, `corredor`, `adn`…) se reutilizan; lo que pida la historia se dibuja **en el archivo del mundo**, con volumen simple
  (una sombra `velo`, un brillo `velo2`). Que se reconozca sin leer el rótulo y que ocupe la escena, no que quede diminuto.
- Nombre de los modelos: `SIM.modelos['nr-<corto>-…']`, con el corto del mundo (tabla de abajo). Dibujos planos, vectoriales.
- Datos históricos ciertos. Lo que es tradición lleva «cuentan que…». Lo que no se pudo comprobar se anota al final de esta spec.
  Personas sin pronombre supuesto cuando no conste. No nombrar libros de texto ni exámenes.
- KaTeX con barra doble en JS; decimales con punto; miles con espacio.

## Comprobar un mundo

```
ARI=<mundo> node --test tests/aritmetica-narrada.test.js tests/aritmetica-mundos.test.js
node --test tests/explora-estructura.test.js tests/explora-simula.test.js tests/explicaciones-vivas.test.js tests/aritmetica-revision.test.js
node tools/foto-leccion.js <id> --sale <carpeta>          # y con --claro; hojas de fotos y lista «MAL»
```

Las hojas de fotos se **miran** todas: figuras reconocibles, texto que no se pise, nada fuera del cuadro, dibujo que cuente la frase.

## Historias

| Lección | Historia | Corto |
|---|---|---|
| `alg-0a` | Praga, 2006: el conjunto de los planetas pierde a Plutón | `cj` |
| `alg-0b` | Viena, 1901: Karl Landsteiner y los grupos sanguíneos; donar es ser subconjunto (marcas A, B, Rh) | |
| `alg-0c` | Londres, 1861: James Clerk Maxwell y la foto en color; tres luces, uniones e intersecciones | |
| `ari-operar-1` | El quipu inca: números en base diez hechos con nudos; Leland Locke los descifra (1912) | `op` |
| `ari-operar-2` | Ruan, 1642: Blaise Pascal, con 19 años, construye una máquina que «lleva» sola para ayudar a su padre con los impuestos | |
| `ari-operar-3` | Islas Peligro (Antártida): una mancha vista desde satélite (2014) y el dron que contó más de 1.5 millones de pingüinos adelia | |
| `ari-operar-4` | Roma, 1582: los diez días que no existieron; el año, la semana y lo que sobra | |
| `ari-operar-5` | 1957: John Backus y FORTRAN; una máquina que tenía que leer una fórmula en el orden correcto | |
| `ari-divisibilidad-1` | Babilonia: por qué una hora tiene 60 minutos (60 tiene doce divisores) | `dv` |
| `ari-divisibilidad-2` | El dígito que vigila los libros: el código SBN/ISBN (años 60) y la suma que se divide entre 11 | |
| `ari-divisibilidad-3` | 1977: el reto RSA-129 de Rivest, Shamir y Adleman, un producto de dos primos que resistió 17 años | |
| `ari-divisibilidad-4` | Alejandría: Euclides y el cuadrado más grande que cabe exacto | |
| `ari-divisibilidad-5` | La cita de los planetas: Gary Flandro (1965) y las Voyager; lunas de Júpiter 1 : 2 : 4 | |
| `ari-signos-1` | Upsala, 1742: el termómetro al revés de Anders Celsius; bajo cero | `sg` |
| `ari-signos-2` | China antigua: varillas rojas y negras que se cancelan (Los nueve capítulos; Liu Hui, 263) | |
| `ari-signos-3` | Lyon, 1896: los Lumière proyectan al revés la caída de un muro | |
| `ari-fracciones-1` | Egipto: el papiro de Ahmes y cómo repartir panes entre diez | `fr` |
| `ari-fracciones-2` | Años 80: la hamburguesa de un tercio que fracasó porque la gente creyó que 1/3 era menos que 1/4 | |
| `ari-fracciones-3` | 1959: «Take Five», el compás de cinco cuartos; las figuras musicales que completan el compás | |
| `ari-fracciones-4` | Brno, década de 1860: Gregor Mendel y las arvejas; la mitad de la mitad | |
| `ari-fracciones-5` | El epitafio de Diofanto: una vida contada en fracciones | |
| `ari-decimales-1` | Pekín, 2008: Michael Phelps gana los 100 m mariposa por una centésima (50.58 contra 50.59) | `de` |
| `ari-decimales-2` | Lord Rayleigh y el gas escondido: dos masas de nitrógeno que no daban igual (argón, 1894) | |
| `ari-decimales-3` | Delft, 1676: Antonie van Leeuwenhoek y los animalitos de una gota; cuántos caben | |
| `ari-decimales-4` | 1977: Charles y Ray Eames, «Potencias de diez»; de un pícnic a las galaxias y al átomo | |
| `alg-11` | El hueso de Ishango (hallado en 1950, unos 20 000 años): contar con marcas | `nm` |
| `alg-11b` | La cuerda de Pitágoras: música hecha de cocientes («cuentan que…») | |
| `alg-11c` | La tablilla YBC 7289: la diagonal del cuadrado, hace casi 4 000 años | |
| `alg-12b` | Dublín, 1843: William Rowan Hamilton rompe una regla en el puente; para qué sirven los axiomas | |
| `alg-12c` | 1997: el USS Yorktown se queda quieto por una división entre cero | |
| `alg-12d` | Thomas Harriot y los signos < y > (1631) | |
| `alg-12` | Leonardo y el Hombre de Vitruvio (hacia 1490): el cuerpo en razones | `rz` |
| `alg-12e` | Siena y Alejandría: Eratóstenes mide la Tierra con una sombra | |
| `alg-12f` | Antártida, 1915: Shackleton, 28 personas y las raciones | |
| `alg-13` | Crimea, 1854–1856: Florence Nightingale convence con porcentajes | |
| `alg-13c` | Francia, 1954: Maurice Lauré y el impuesto que se suma y se quita (IVA) | |
| `alg-13d` | La ballena jorobada del Atlántico sur occidental: de unas 450 a unas 25 000 | |
| `alg-21a` | 2002: Britney Gallivan dobla un papel doce veces | `pt` |
| `alg-21b` | Siracusa: Arquímedes cuenta los granos de arena del universo (El arenario) y descubre cómo sumar exponentes | |
| `alg-22a` | 1618: Johannes Kepler y la ley que une el año de un planeta con su distancia (T² = a³) | |
| `alg-22b` | 1786: la carta de Lichtenberg y la hoja que se dobla sin cambiar de forma (√2, A4) | |
| `ari-logaritmos-1` | 1935: Charles Richter y la escala de los sismos | `lg` |
| `ari-logaritmos-2` | 1614: John Napier convierte productos en sumas; Henry Briggs viaja a conocerlo | |
| `ari-logaritmos-3` | Ötzi, el hombre del hielo (1991): el carbono 14 como reloj | |
| `ari-medidas-1` | 1792–1799: Delambre y Méchain miden un arco de la Tierra para inventar el metro | `md` |
| `ari-medidas-2` | El mar de Aral: el lago que perdió casi toda su agua | |
| `ari-medidas-3` | Alaska, 1925: la carrera de trineos que llevó la medicina a Nome | |
| `ari-problemas-1` | Plymouth, 1906: Francis Galton y el buey que pesó la multitud | `pb` |
| `ari-problemas-2` | Venecia, 1494: Luca Pacioli y cómo se reparten las ganancias los socios de un viaje | |
| `ari-problemas-3` | Jobra (Bangladés), 1976: Muhammad Yunus y los 27 dólares | |
| `ari-problemas-4` | 1962: Katherine Johnson revisa a mano las cuentas de la máquina antes del vuelo de John Glenn | |

## Respaldo de los datos

Fuentes consultadas al escribir y en la revisión independiente (2026-12-27). «General» = conocimiento común, sin fuente anotada.

| Mundo | Con fuente | General o dudoso |
|---|---|---|
| Conjuntos | UAI 2006 y Plutón; Landsteiner 1901 (litfl.com, Bibnum); donaciones O+ (INS 2024); Maxwell y Sutton 1861 (Heritage 2023: los filtros eran líquidos de color) | marca Kell, braille, Chocó con dos mares |
| Operaciones | quipus (Gresham, Smithsonian); Pascalina; 751 527 nidos de pingüino adelia (WHOI); calendario de 1582 (USNO, OUP); FORTRAN (IBM, manual de 1956) | los números del quipu son de ejemplo; altura de Machu Picchu |
| Divisibilidad | hora decimal de 1793; ISBN y Gordon Foster; RSA-129 (MathWorld); *Elementos* VII.2; Flandro y la Voyager (NASA, Caltech) | girasol 34 y 55, fechas de paso de la Voyager 2 |
| Signos | Celsius 1742 (Upsala); varillas y Liu Hui (MacTutor); *Démolition d'un mur*; Brahmagupta 628 | el problema de los bueyes: las cuentas cuadran, no se cotejó con el original |
| Fracciones | papiro Rhind; hamburguesa de un tercio (se cuenta como versión del dueño); «Take Five»; Mendel; Diofanto («cuentan que») | cortes de los seis panes, 3 + 2 de «Take Five» |
| Decimales | Phelps y Čavić; Rayleigh (promedios de 1892–1894) y Ramsay; Leeuwenhoek 1676; los Eames 1977 | tamaños redondeados; el animalito de 0.025 mm es un ejemplo |
| Sistemas numéricos | Ishango (su sentido se discute); cuerdas de Pitágoras (leyenda); YBC 7289 (UBC, NYU); Hamilton 1843; Yorktown 1997; Harriot 1631 | acuario tropical, montañas |
| Razones | Vitruvio y Leonardo; Eratóstenes (APS, MacTutor); Shackleton (*South*); Nightingale (MacTutor, National Army Museum); Lauré 1954 (OCDE); jorobadas (Zerbini 2019) | el 7 % anual y las 2 520 libras son supuestos, y se dice |
| Potencias | Gallivan 2002 (Guinness, MathWorld); Arenario; Kepler 1618 (AAS); carta de Lichtenberg 1786 (Cambridge); DIN 476 | aberturas, trastes, decibeles |
| Medidas | Delambre y Méchain (Alder); mar de Aral; Nome 1925 (la marca de 146 km de Seppala varía según la fuente) | pulmones, ballena, rapideces |
| Logaritmos | Richter 1935 (USGS, Caltech: rayo de luz sobre papel fotográfico); Napier y Briggs (MacTutor); Apolo 13 (Smithsonian); Ötzi (Bonani 1994, unos 4 550 años sin calibrar y 5 300 calibrados); Valdivia 9.5 (USGS); El Abra | el cuarto de hora en silencio («cuentan que») |
| Problemas | Galton (Wallis 2014, *Statistical Science*); Pacioli (Pulskamp, MacTutor); Yunus en Jobra 1976 (Nobel 2006); Johnson y Glenn (NASA) | los socios y barcos son inventados; el 10 % semanal es de prestamistas en general; las 7:30 son «sin pausas», no una hora prevista |

Aprendido en la revisión, para los mundos que siguen: la lectura (`lee`) y el dibujo se ven atenuados antes de predecir, así que el estado
inicial no puede mostrar la respuesta; cuidar los singulares («Va 1 nudo»); `limita` devuelve verdadero o falso (un objeto no limita nada);
un ejercicio va después de la idea que lo enseña; no atribuir a una persona real números inventados.
