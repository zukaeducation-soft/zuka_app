# Preicfes · vacíos que quedan y mundos nuevos propuestos (2026-12-01)

Diagnóstico posterior a los diez mundos de base. Se revisaron las explicaciones y los ejercicios de los 61 mundos, las
ampliaciones `js/explora-det-icf-*.js`, el temario y las preguntas propias de simulacros y diagnóstico (para ver qué pide la app y no
enseña). En el momento de la revisión solo tenían contenido las ampliaciones de `ma-base`, `lc-bases`, `sc-bases`, `cn-medir` y
`en-base`; las demás estaban vacías. **Antes de escribir un mundo de esta lista, volver a buscar el tema en las ampliaciones nuevas.**

«No está» significa que la búsqueda por palabras no halló una explicación en las lecciones.

## 1. Vacíos que piden lección o mundo nuevo

| Área | Vacío | Evidencia | Mundo propuesto |
|---|---|---|---|
| MA | Valor posicional, cuentas a mano, múltiplos, divisores y primos | `argumenta-2` ej. `siempre-multiplo` y `tumba-todos` los usan; «divisor» y «valor posicional» no están. La ampliación de `ma-base` enseña qué es multiplicar y repartir, no el procedimiento | `icf-ma-cuentas` |
| MA | Frecuencias, tipos de variable, histograma | Cero apariciones; `datos-1` solo trae tabla, barras, líneas y torta | `icf-ma-frecuencias` |
| MA | Polígonos, cuadriláteros y congruencia | `forma-1` a `forma-4` son de triángulos; de cuadriláteros solo hay áreas (`medida-1`) | `icf-ma-figuras` |
| CN | Organelos, respiración celular y fotosíntesis | «mitocondria» y «cloroplasto» no están en ninguna lección y se preguntan en `diagnostico-icf.js:59`, `simulacro-icf-1.js:133` y `simulacro-icf-2.js:142`. `ecosistemas-1` y `-2` dan por sabidas fotosíntesis y respiración | `icf-cn-organelos` |
| CN | Nervios, hormonas, reproducción humana, sangre | Todos los sistemas del cuerpo caben en `celula-2`; «hormona» y «menstruación» no están | `icf-cn-cuerpo` |
| CN | Clasificación de seres vivos, plantas, procariotas | «procariota» no está y se pregunta (`simulacro-icf-3.js:144`) | `icf-cn-vivos` |
| CN | Presión en líquidos, empuje, trabajo, máquinas | La presión solo se explica en gases; flotar se ve solo como densidad (`materia-1`); no hay trabajo ni palancas | `icf-cn-fluidos` |
| CN | Compuestos del carbono, velocidad de reacción, oxidación | «hidrocarburo» y «catalizador» no están; oxidar solo sale como ejemplo de cambio químico | `icf-cn-carbono` |
| CN | Tierra y cielo | Capas, placas, estaciones y fases de la Luna no están | `icf-cn-tierra` |
| SC | Banco de la República, PIB, sectores, presupuesto | Solo menciones dentro de la lectura de economía y un «Tu turno» de `economia-2`; se preguntan (`simulacro-icf-3.js:134-135`) | `icf-sc-hacienda` |
| SC | Pueblos prehispánicos, Conquista, trabajo colonial | `historia-1` empieza en la Colonia; «encomienda» no está y se pregunta (`simulacro-icf-1.js:114`) | `icf-sc-origenes` |
| SC | Gobierno escolar, debido proceso, DIH | «debido proceso» y «Derecho Internacional Humanitario» no están; el personero solo aparece dentro de un caso. Se preguntan (`simulacro-icf-2.js:115` y `:117`) | `icf-sc-convivencia` |
| SC | Geografía del mundo y América Latina | `bases-2` y `geografia` tratan Colombia; casi no hay latitud, husos ni América Latina | `icf-sc-planeta` |
| LC | La oración: quién hace qué, palabras que cambian el sentido, partes de la palabra | «sujeto», «prefijo» y «sufijo» no se explican (la revisión pedía prefijos en `bases-2`) | `icf-lc-oracion` |
| EN | Vocabulario por temas (comida, cuerpo, ropa, clima, viajes) | `avisos-2` pide reconocer cosas, oficios y lugares por su descripción; `base-3` solo cubre familia, casa y calle | `icf-en-palabras` |
| EN | `should`, `have to`, pasiva, condicionales | Los textos usan `should` y `have to`, y `preicfes-en-avisos.js:106` usa `will be removed`; ningún capítulo los enseña (apenas se mencionan) y la pasiva no está | `icf-en-modales` |

## 2. Se resuelve ampliando (no crear mundo)

| Lección | Qué falta |
|---|---|
| `ma-base-2` / `ma-numeros-1` | Multiplicar fracciones como regla antes de `azar-4` (ej. `arbol-bolsa`, `fallan-todos`); dividir fracciones no está |
| `ma-curvas-1` | Pasar de `x² − 2x − 8` a producto (ej. `raices-parabola`); `ecuaciones-2` solo llega al factor común |
| `cn-movimiento-2` | Inercia (se pregunta en `simulacro-icf-3.js:147`) y fuerza normal |
| `cn-ondas-1` | Espectro electromagnético |
| `lc-inferir-2` | Nombrar y distinguir narrar, describir, explicar, argumentar e instruir |
| `en-gramatica-1` | `present perfect` desde cero (hoy va junto con pasado continuo y futuro) |

## 3. Orden: qué debe ir antes

1. **Matemáticas:** `icf-ma-numeros-2` (conjuntos) antes de `azar-1`, que usa «o suma» y lo contado dos veces; `numeros-1` justo
   después de `base`, porque `azar-4` multiplica fracciones.
2. **Sociales:** `icf-sc-mundo` antes de `icf-sc-historia` (la Independencia se apoya en las revoluciones y en Napoleón).
3. **Inglés:** `icf-en-verbos` antes de `icf-en-avisos`: `avisos-2` ya compara `lived`, `lives`, `will live` y `has taught`.
4. **Ciencias y Lectura:** el orden actual sirve; solo se intercalan los mundos nuevos.

Al mover un mundo hay que rehacer sus «recuerda» (`conecta` debe apuntar a una lección anterior).

## 4. Mundos nuevos, en orden de prioridad

Prioridad A (1 a 6): base que falta o contenido que la app ya pregunta. B (7 a 12): temas ausentes de peso. C (13 a 16):
complementos. Todos los ejercicios se responden arrastrando, moviendo o tocando la escena, sin opción múltiple.

### 1. `icf-cn-organelos` · Dentro de la Célula
Ruta: entre `icf-cn-celula` y `icf-cn-reacciones`.
1. **Las partes de la célula** (núcleo, membrana, citoplasma; animal, vegetal y bacteria). Ejercicios: armar la célula soltando piezas; convertir una animal en vegetal; tocar lo que cumple cada tarea; acercar con una lupa deslizante y ubicar tamaños; apagar un organelo y ver qué se detiene.
2. **Respiración celular** (la mitocondria saca energía útil de la glucosa con oxígeno; las plantas también la tienen). Ejercicios: meter glucosa y oxígeno y recoger los productos; mover el esfuerzo de un corredor y ver el consumo; repartir mitocondrias entre células según su trabajo; recorrer el camino del oxígeno; armar la ecuación en palabras.
3. **Fotosíntesis** (en el cloroplasto, con luz, agua y CO₂ se hacen azúcares y se libera oxígeno). Ejercicios: mover la lámpara y contar burbujas; llevar cada entrada por raíz u hoja; pasar de día a noche y ajustar las flechas de gases; tocar las células de la planta que tienen cloroplastos; cerrar el ciclo con la respiración.
4. **Alimento y enzimas** (carbohidratos, grasas y proteínas; una enzima acelera una reacción y tiene forma propia). Ejercicios: armar una cadena con piezas; encajar la molécula en su enzima; subir la temperatura y ver cuándo se daña; cortar una molécula grande en el orden de la digestión; servir un plato y llenar sus barras.

### 2. `icf-ma-cuentas` · Cuentas desde Cero
Ruta: primero de Matemáticas, antes de `icf-ma-base`.
1. **Valor posicional** (unidades a millones, leer, comparar y redondear). Ejercicios: arrastrar bloques a sus columnas; girar ruedas para formar una cifra dicha en palabras; ubicar en una recta; acercar la recta para redondear; canjear diez fichas por una mayor.
2. **Operar por partes** (sumar y restar llevando; multiplicar por áreas y dividir repartiendo). Ejercicios: cortar un rectángulo en decenas y unidades; repartir billetes entre personas; reagrupar una decena para restar; empacar y ver el sobrante; mover un factor hasta un área pedida.
3. **Múltiplos, divisores y primos** (divisibilidad, mínimo común múltiplo y máximo común divisor). Ejercicios: acomodar baldosas en todos los rectángulos posibles; saltar dos ranas hasta que coincidan; tachar la criba del 1 al 50; cortar dos cintas en trozos iguales lo más largos posible; armar un número con fichas primas.

### 3. `icf-en-palabras` · Everyday Words
Ruta: después de `icf-en-base` y antes de `icf-en-verbos` (que se adelanta a `icf-en-avisos`).
1. **Food and shopping.** Ejercicios: llenar la canasta según una lista en inglés; arrastrar precios; servir un pedido; meter cada cosa en la nevera o la alacena según la frase; armar la frase de compra.
2. **My body and health.** Ejercicios: arrastrar nombres sobre una silueta; mover la parte que duele según lo que dice el personaje; llevar al paciente donde quien lo atiende; armar una receta con la hora; doblar el muñeco siguiendo órdenes.
3. **Clothes and weather.** Ejercicios: vestir al personaje según el pronóstico; deslizar el clima y cambiar la frase; empacar la maleta; pintar prendas con el color pedido; ordenar la rutina de vestirse.
4. **Town, travel and free time.** Ejercicios: mover al viajero por un mapa con indicaciones; poner letreros en los edificios; armar un tiquete; completar la agenda con actividades; unir con un hilo oficio, objeto y lugar.

### 4. `icf-ma-frecuencias` · Contar y Graficar
Ruta: después de `icf-ma-datos`, antes de `icf-ma-azar`.
1. **Variables y frecuencias** (cualitativa o cuantitativa; frecuencia absoluta, relativa y acumulada). Ejercicios: apilar respuestas de una encuesta; deslizar el tamaño de la muestra; completar la tabla arrastrando; cortar una barra del 100 %; llenar la escalera de acumulados.
2. **Histogramas y líneas** (intervalos contiguos; qué cambia al variar su ancho). Ejercicios: soltar datos en intervalos; mover el ancho; levantar puntos de una serie; señalar el tramo que cumple una condición dibujando un corchete; reconstruir la tabla desde la figura.
3. **Escoger y comparar gráficas** (según la pregunta; dos grupos de distinto tamaño). Ejercicios: arrastrar los mismos datos a barras, torta o línea; pasar de cantidades a porcentajes; corregir un eje; apilar dos grupos; construir la figura que sostiene una afirmación.

### 5. `icf-en-modales` · Advice, Rules and If
Ruta: después de `icf-en-verbos`, antes de `icf-en-avisos`.
1. **Should and have to** (consejo, obligación, `don't have to` frente a `mustn't`). Ejercicios: mover un medidor de obligación; arrastrar el verbo a un letrero; aconsejar al personaje y ver su reacción; abrir o cerrar puertas según la regla; armar la frase con fichas.
2. **If and will** (`if` con presente y `will`; `might` para lo posible). Ejercicios: accionar un interruptor de causa y ver el efecto; unir dos mitades; ordenar fichas; recorrer un camino que se bifurca; deslizar la seguridad entre `will` y `might`.
3. **It is made** (pasiva de presente, pasado y `will be`). Ejercicios: mover el objeto al frente de la frase; tapar a quien actúa; seguir una fábrica de café paso a paso; arrastrar `is`, `are`, `was` o `will be`; completar un aviso dibujado.

### 6. `icf-cn-cuerpo` · El Cuerpo en Acción
Ruta: después de `icf-cn-organelos`. No repite homeostasis, riñón (`celula-2`) ni vacunas (`cts-1`).
1. **Comida, aire y sangre** (digestión, intercambio de gases, circulación y células de la sangre). Ejercicios: llevar un bocado por el tubo digestivo; mover el diafragma; conducir un glóbulo rojo por los dos circuitos; ubicar el intercambio en pulmón y tejido; ajustar el pulso al esfuerzo.
2. **Nervios y hormonas** (señal rápida y señal por la sangre; reflejo). Ejercicios: tender el camino del reflejo; comparar la llegada de dos mensajes; encajar hormona y receptor; subir y bajar la glucosa; cortar un tramo y ver qué deja de responder.
3. **Reproducción humana** (aparatos, ciclo menstrual, fecundación, anticoncepción e infecciones de transmisión sexual). Ejercicios: ubicar órganos; girar la rueda del ciclo; seguir al óvulo; poner cada método en el punto donde actúa; marcar cuáles además protegen de infecciones (el condón).

### 7. `icf-sc-hacienda` · Quién Cuida la Economía
Ruta: después de `icf-sc-economia`.
1. **Sectores y PIB** (primario, secundario, terciario; valor de bienes y servicios finales). Ejercicios: seguir el café de la finca a la tienda; sumar solo lo final; mover trabajadores entre sectores; estirar barras por año; partir el total por habitante.
2. **Banco de la República** (autónomo; usa su tasa de interés frente a la inflación). Ejercicios: girar la perilla de la tasa; recorrer la cadena crédito, gasto y precios; llevar la inflación a una franja; separar con hilos lo que hacen el Banco y el Gobierno; ver el efecto en una deuda.
3. **Presupuesto público** (ingresos, gasto, déficit; el Congreso lo aprueba cada año). Ejercicios: repartir cien monedas; inclinar la balanza ingreso y gasto; mover una tarifa; ordenar el trámite; recortar y ver quién se afecta.

### 8. `icf-sc-origenes` · Antes de la República
Ruta: antes de `icf-sc-historia` (después de `mundo`).
1. **Pueblos originarios** (muiscas, taironas, zenúes, quimbayas: territorio y oficios). Ejercicios: ubicarlos en el mapa; construir canales y ver la inundación; intercambiar sal, algodón y oro; poner terrazas en la ladera; fijarlos en una línea del tiempo.
2. **La Conquista** (expediciones, fundaciones, causas de la caída de la población). Ejercicios: trazar rutas; clavar fundaciones en orden (Santa Marta 1525, Cartagena 1533, Bogotá 1538); mover la población en el tiempo; unir causa y efecto; cambiar de punto de vista sobre una escena.
3. **Cómo se trabajaba en la Colonia** (encomienda, mita, resguardo, esclavización). Ejercicios: mover el flujo de tributo; asignar turnos de mita; trazar un resguardo; seguir una moneda hasta la Corona; comparar quién decide sobre la tierra en cada caso.

### 9. `icf-cn-vivos` · La Variedad de la Vida
Ruta: antes de `icf-cn-ecosistemas`.
1. **Cómo se clasifican** (procariota y eucariota; dominios, reinos y especie; los virus no son células). Ejercicios: abrir la célula para buscar núcleo; bajar por una clave de preguntas; encajar niveles; separar ramas de un árbol; comparar tamaños con zoom.
2. **Plantas** (raíz, tallo, hoja, flor, fruto y semilla). Ejercicios: armar la planta; subir agua y bajar azúcar; abrir o cerrar estomas; mover polen; ordenar de flor a semilla.
3. **Animales y adaptaciones** (vertebrados e invertebrados; rasgos según el ambiente). Ejercicios: construir el esqueleto; cambiar pico o patas y probar el alimento; mudar al animal de ambiente; tocar los rasgos compartidos; seguir una metamorfosis.

### 10. `icf-sc-convivencia` · Derechos en la Vida Diaria
Ruta: después de `icf-sc-participacion`.
1. **Gobierno escolar** (Ley 115 de 1994: consejo directivo, consejo académico, rector; personero y manual de convivencia). Ejercicios: sentar a cada quien en el consejo; llevar un caso a su instancia; hacer una elección; ajustar una norma a la Constitución; ordenar una ruta de reclamo.
2. **Debido proceso** (artículo 29: ser oído, presentar pruebas, defenderse; presunción de inocencia). Ejercicios: ordenar los pasos; detener el proceso donde falta uno; poner pruebas en la balanza; graduar una sanción proporcional; reparar un expediente.
3. **Derechos humanos y DIH** (Declaración de 1948; Convenios de Ginebra de 1949 en conflicto armado). Ejercicios: trazar la zona protegida; apartar a civiles y heridos; situar hitos; activar el interruptor guerra o paz y ver qué reglas rigen; llevar un caso a quien lo atiende.

### 11. `icf-cn-fluidos` · Empujar, Flotar y Levantar
Ruta: después de `icf-cn-energia`.
1. **Presión** (fuerza entre área; crece con la profundidad; presión atmosférica). Ejercicios: cambiar el apoyo sobre arena; bajar un buzo; perforar una botella a varias alturas; mover pistones; subir una montaña con un globo.
2. **Flotación** (el empuje iguala el peso del fluido desalojado). Ejercicios: lastrar un barco; hundir un bloque y llenar el vaso desalojado; salar el agua; igualar flechas; dar forma a una plastilina para que flote.
3. **Trabajo y potencia** (fuerza por distancia, en julios; por segundo, en vatios). Ejercicios: empujar una caja; igualar el trabajo con dos recorridos; correr dos motores; poner la fuerza perpendicular y ver que no hace trabajo; llenar un tanque en un tiempo pedido.
4. **Máquinas simples** (palanca, polea fija y móvil, rampa: cambian fuerza por distancia). Ejercicios: correr el apoyo; equilibrar un balancín; añadir poleas; alargar la rampa; levantar una carga con fuerza limitada.

### 12. `icf-lc-oracion` · Una Oración a la Vez
Ruta: primero de Lectura, antes de `icf-lc-bases`. No repite referentes, conectores ni contexto.
1. **Quién hace qué** (acción, sujeto, aunque esté omitido, y complementos). Ejercicios: tirar un hilo del verbo a quien actúa; animar la escena con la oración correcta; podar la oración hasta su centro; mover un complemento; cambiar el número y reparar la concordancia.
2. **Palabras que cambian todo** (no, solo, todos, algunos, nunca, apenas, excepto). Ejercicios: mover la palabra y ver cambiar el grupo pintado; deslizar de ninguno a todos; negar una frase; tocar quiénes quedan incluidos; reconstruir la frase desde el dibujo.
3. **Palabras por piezas** (prefijos, sufijos y familias). Ejercicios: armar con raíz y piezas; ver cambiar el objeto al poner `in-`, `re-` o `des-`; hacer crecer un árbol de familia; cortar una palabra larga; llevar la forma correcta al hueco.

### 13. `icf-ma-figuras` · Polígonos y Figuras Iguales
Ruta: antes de `icf-ma-medida`.
1. **Polígonos y sus ángulos** (partir en triángulos; interiores suman `(n − 2) · 180°`). Ejercicios: arrastrar vértices; trazar diagonales; juntar esquinas en una vuelta; embaldosar el piso; mover `n` hasta una suma pedida.
2. **Cuadriláteros** (paralelismo, lados, ángulos y diagonales). Ejercicios: deformar hasta cumplir una condición; cruzar dos diagonales; volver rombo un rectángulo; cerrar con cuatro varillas; descender por la familia.
3. **Figuras congruentes** (misma forma y tamaño; criterios de triángulos). Ejercicios: superponer girando; armar con tres datos; ver cuándo salen dos triángulos distintos; encajar piezas; reparar una cercha.

### 14. `icf-cn-carbono` · Carbono y Reacciones
Ruta: después de `icf-cn-reacciones`.
1. **El carbono y sus cadenas** (cuatro enlaces; hidrocarburos, alcohol `–OH`, ácido `–COOH`). Ejercicios: unir átomos; completar hidrógenos; alargar la cadena; añadir un grupo; construir dos moléculas con la misma fórmula.
2. **Velocidad de reacción** (temperatura, superficie, concentración; el catalizador no se gasta). Ejercicios: calentar el vaso; triturar una pastilla; añadir reactivo; poner catalizador y bajar la barrera; ajustar para terminar en un tiempo.
3. **Oxidación y combustión** (cesión y ganancia de electrones; completa e incompleta). Ejercicios: pasar electrones; abrir el aire de la estufa; balancear productos; proteger un clavo; seguir el combustible hasta sus gases.

### 15. `icf-sc-planeta` · Del País al Mundo
Ruta: después de `icf-sc-geografia`.
1. **Coordenadas y husos** (latitud, longitud; 15° por hora; Colombia en UTC−5). Ejercicios: mover un punto; girar el globo; ajustar relojes; seguir un vuelo; trazar ecuador y Greenwich.
2. **Climas del planeta** (latitud y altura; estaciones fuera del trópico). Ejercicios: arrastrar una ciudad por latitud; subir una montaña; inclinar la Tierra; armar un gráfico de lluvia; mudar un cultivo.
3. **América Latina en el siglo XX** (industrialización, reformas, dictaduras y retorno democrático). Ejercicios: situar países y hechos; extender periodos en una línea; unir causa y efecto; comparar dos trayectorias; seguir una migración.

### 16. `icf-cn-tierra` · La Tierra y el Cielo
Ruta: después de `icf-cn-movimiento`.
1. **Por dentro de la Tierra** (corteza, manto, núcleo; placas, sismos y volcanes). Ejercicios: cortar el globo; empujar placas; ubicar un epicentro; encajar continentes; mover las placas de Nazca, Suramérica y Caribe.
2. **Aire, tiempo y clima** (capas, presión y viento; tiempo frente a clima). Ejercicios: subir un globo sonda; crear viento con dos presiones; empujar nubes contra una cordillera; promediar años; seguir una gota.
3. **Día, año y Luna** (rotación, traslación, eje inclinado unos 23.5°, fases). Ejercicios: girar la Tierra; llevarla por la órbita; quitar la inclinación; mover la Luna hasta una fase; alinear un eclipse.
