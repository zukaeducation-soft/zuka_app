# Ciencias Naturales del Preicfes, lista para estudiantes (2026-12-04)

Segundo componente de la revisión de contenido del Preicfes (el primero fue Matemáticas, spec
`2026-12-04-matematicas-lista`). Mismo método. Siguen Inglés, Lectura y Sociales.

## 1. Método de la revisión

Un revisor independiente por mundo (16) y uno para simulacros, diagnóstico y laboratorios. Cada uno:

1. Resolvió **sin mirar la clave** cada ejercicio, pregunta de evaluación, paso de gimnasio y de zona de examen, y comparó;
   recalculó toda cifra (unidades, fórmulas, cruces, balanceos, moles, pH, circuitos). En los juegos comprobó que la condición
   que califica coincide con el enunciado, que la solución declarada la cumple y que ninguna otra respuesta correcta se rechaza.
2. Verificó la **ciencia** de la explicación tal como la ve el estudiante (la lección armada en Node): definiciones, ejemplos,
   modelos de simulación, dibujos por datos, ideas, pistas y avisos; con atención a las simplificaciones que enseñan un error.
3. Coherencia: que lo que se pide se haya enseñado antes (el estudiante empieza sin saber casi nada de física, química ni
   biología), que el enunciado traiga todos los datos, que la pista y el aviso de error no regalen la respuesta.
4. Lenguaje: español de Colombia, decimales con punto, unidades bien escritas, sin nombrar exámenes.

Corrigió lo claramente mal con el cambio más pequeño y dejó aparte lo que pedía decisión de autor.

## 2. Resultado

Revisado: las 44 lecciones de los 16 mundos (casi 1 000 pasos de explicación armada), unos 660 ítems entre ejercicios,
zona de examen, evaluaciones y gimnasio, las 72 preguntas de Ciencias de los tres simulacros, las 18 del diagnóstico y
las 32 misiones de los 8 laboratorios.

**Ninguna clave de respuesta estaba equivocada** y no se encontró ningún error de ciencia de fondo. Lo corregido (28 cosas):

| Clase de error | Ejemplos |
|---|---|
| Afirmaciones que enseñaban un error | el papel que salta al globo «se atrae» como si tuviera carga contraria (ahora: es neutro y sus cargas se acomodan); el antibiótico «crea» bacterias resistentes (las favorece); genes del X «más frecuentes en hombres» (es el rasgo); el gas «más rápido» que el líquido al hervir; «así respira la hoja» para el intercambio de la fotosíntesis; «en cada paso se pierde el 90 % como calor»; al tapar los estomas el agua «sigue entrando» igual |
| Dibujo que contradecía el dato | la flecha del roce a otra escala (70 N se veían como 105 N); rótulo «iguales se repelen» sobre papelitos atraídos |
| Enunciado sin un dato | el globo del buzo sin la regla de los 10 m; el cristal que se enfría sin decir hasta 20 °C; «el hielo tarda 40 minutos» |
| El juego calificaba mal una respuesta razonable | «Pintarlo de blanco» sí estaba en el texto del horno; el bloque que flota «con la misma parte» (ahora: el mismo porcentaje); «las dantas tienen collar» |
| Pistas y avisos | dos pistas que daban la respuesta (núcleo, párrafos); un aviso falso en `nivel-ph`; «apaga la pila» |
| Lenguaje | «pesa» por «tiene masa» (tres veces: el mundo Medir lo enseña como error); «la azúcar»; «agua dulce» por agua con azúcar; la zanahoria como ejemplo de almidón (yuca); el fríjol «sobre todo proteínas» |

## 3. Pendientes

**Para decidir** (no corregido; con archivo en los informes de la entrega):

- **Diez mundos sin versión detallada**: `js/explora-det-icf-cn-<mundo>.js` está vacío en `atomo`, `energia`, `celula`,
  `reacciones`, `ecosistemas`, `gases`, `herencia`, `ondas`, `electrico` y `cts` (no tienen «Desde cero» ni ejercicios
  intercalados por capítulo; la prueba no lo exige porque no hay `detalle`). Es lo más importante que falta.
- Ejercicios que evalúan lectura y no ciencia dentro de lecciones y evaluaciones (`balanza-tesis` de gases con otro tema,
  `mayor-tramo` en átomo y energía, `donde-buscar` y `mapa-del-texto` en célula; 6 de 9 preguntas de la evaluación de
  ecosistemas).
- Preguntas casi iguales al ejemplo resuelto (medir 3; el astronauta de la evaluación de medir).
- Detalles: la compresa fría como «reacción» endotérmica (suele ser una disolución); el grupo vacunado del dibujo es el
  80 % y el texto habla del 95 %; el resorte en la Luna fuera de escala; el bus a 120 km/h; «hala» y «jala» mezclados;
  Disoluciones misión 3 arranca en 60 g; las fichas de masa a la vista en Empuje misión 1.
- Simulacros: en Ciencias casi no hay preguntas con tabla o gráfica y los temas van siempre en el mismo orden.

**Desde cero: lo que se pide sin haberse enseñado** (insumo para rehacer el componente):

| Mundo | Falta enseñar |
|---|---|
| medir | rapidez como palabra; 1 m³ = 1 000 L con práctica |
| indaga | proporcionalidad inversa, reducirse a la mitad, porcentaje de una mezcla (los pide la evaluación) |
| particulas | disolver, evaporar y colar antes de pedirlos; «en promedio»; proporción |
| materia | presión del aire; fuerzas entre partículas; por qué el hielo es menos denso; condensar y cristalizar |
| movimiento | gráfica curva; distancia de frenado; mareas |
| atomo | capas y electrones externos; metales y no metales; octeto; modelos atómicos |
| energia | ½·m·v² y m·g·h como fórmulas; mJ; enfriamiento cada vez más lento; color y radiación |
| celula | hormona e insulina; ribosoma y aminoácido; difusión; CO₂ como desecho |
| organelos | proteína y aminoácidos (se usan en la lección 1 y se explican en la 4); leer fórmulas; almidón; sales minerales |
| reacciones | clases de reacción; coeficiente y subíndice; rendimiento; iones H⁺ y OH⁻; balancear con cuatro sustancias |
| ecosistemas | bioacumulación; red trófica antes de pedirla; especie invasora |
| gases | porcentaje en masa; molaridad y mol; ppm; pasar de kelvin a Celsius |
| herencia | homocigoto y heterocigoto; XX y XY, ligado al X, portadora; codominancia; cigoto |
| ondas | mecánica y electromagnética; el sonido como onda; tono = frecuencia; λ; lentes |
| electrico | cortocircuito e interruptor automático; el voltaje se reparte en serie; inducción; Coulomb con otros factores |
| cts | placebo antes de usarlo; kWh; muestra sesgada |

**Diseño y dinámica** (lo que más repiten los 16 informes):

- La mayoría de los ejercicios son juegos de **leer un texto** (subrayar, atar, clasificar: `genero-o-cita`,
  `descarta-prueba`, `dice-deduce`, `balanza-tesis`) y se repiten de lección en lección: «se siente comprensión lectora, no
  ciencia». Casi ninguna lección cierra con un juego en movimiento.
- Los «Tu turno» son casi todos `hoja` de tocar una opción o dos `fichas`. Pocas lecciones tienen alguna simulación.
- Piden mando en vivo: Charles, reactivo límite, serie y paralelo, Coulomb, inducción, presa y depredador, ciclos del
  carbono, selección natural por generaciones, mitosis y meiosis, transcribir y mutar, curva de solubilidad, enzima y
  temperatura, el eco, el sonido como zonas apretadas.
- La tabla «mal / bien» de errores es la misma en casi todos los mundos.

## 4. Diseño: la atmósfera de cada mundo

La misma pieza de Matemáticas (`js/explora-atmosfera.js`, `ATM`), ahora con los motivos de Ciencias en `ATM.ciencias`: el
**aparato o la estructura** de cada mundo, a línea fina, que se mueve despacio detrás de la explicación.

| Mundo | Motivo |
|---|---|
| medir | probeta graduada con su menisco, una gota y la regla |
| indaga | tres tubos (uno es el control), la lupa y la tabla de datos |
| particulas | moléculas de agua: un O y dos H a 104.5° |
| materia | los tres estados: partículas en red, juntas y sueltas |
| movimiento | un lanzamiento: posiciones a tiempos iguales y su velocidad |
| atomo | el átomo de sodio: 2, 8 y 1 electrones por capa |
| energia | el péndulo y la rampa |
| celula | la membrana: dos capas de fosfolípidos y un canal |
| organelos | la mitocondria con sus crestas y el cloroplasto con sus tilacoides |
| reacciones | el matraz con burbujas |
| ecosistemas | la pirámide trófica bajo el Sol |
| gases | el cilindro con su émbolo y las partículas |
| herencia | la doble hélice |
| ondas | tres ondas (más frecuencia, menos longitud) y los frentes de una fuente |
| electrico | un circuito cerrado: pila, resistencia y bombillo |
| cts | el planeta, un satélite y un engranaje |

- `ATM.de(id)` reconoce `icf-ma-<mundo>-N` e `icf-cn-<mundo>-N`. En las lecciones `icf-cn-` la escena lleva también la
  sombra suave y la cuenta va en el visor (final de `css/explora.css`, mismo bloque).
- Pruebas `tests/atmosfera-ciencias.test.js`: un motivo por cada archivo `preicfes-cn-<mundo>.js` (**mundo nuevo de Ciencias
  = su motivo en `ATM.ciencias`**), sin texto ni colores, distinto de todos, y con la ciencia cierta (capas del sodio, la
  pirámide que se angosta, H₂O, dos hebras, circuito cerrado).

## 5. Lo que sigue en Ciencias (no es parte de esta entrega)

El pedido del 2026-12-03: rehacer Ciencias como se rehízo Matemáticas (hilo entre lecciones, juegos que se manipulan, un
ambiente por lección), con biología en imágenes casi reales y física y química desde lo más básico. La sección «Desde
cero» y «Diseño y dinámica» de los informes de esta revisión son el insumo para esa etapa: quedan resumidas arriba, en
Pendientes.
