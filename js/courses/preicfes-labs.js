// Preicfes · laboratorios virtuales (spec 2026-11-30-laboratorios-virtuales-design). Un laboratorio no es una lección (las
// lecciones tienen fijos sus siete ejercicios): es una tarjeta al final del camino de su mundo, con misiones que se juegan
// como ejercicios. js/courses/preicfes.js lo cuelga del mundo (unit.labs) y le pone el candado de su nivel (llave): el
// primero del mundo, o el que diga `tras` (la lección que enseña su contenido).
const PI_LABS = (() => {
  const mision = (q, params, explain, hint) => ICF.x('lab-pendulo', q, params, explain, hint);
  const disol = (q, params, explain, hint) => ICF.x('lab-disolucion', q, params, explain, hint);
  const sal = { s: 'sal', m: 10, w: 100, T: 20 }, nitrato = { s: 'nitrato', m: 10, w: 100, T: 20 };
  const gas = (q, params, explain, hint) => ICF.x('lab-piston', q, params, explain, hint);
  const empuje = (q, params, explain, hint) => ICF.x('lab-empuje', q, params, explain, hint);
  const cir = (q, params, explain, hint) => ICF.x('lab-circuito', q, params, explain, hint);
  // Un circuito de arranque: n bombillos en la primera rama (los datos no pueden usar el juego, que se carga después).
  const foco = (V, n) => ({ V, on: [true, false, false], s: [[1, 2, 3].map(k => (k <= n ? 1 : 0)), [0, 0, 0], [0, 0, 0]] });
  const rec = (q, params, explain, hint) => ICF.x('lab-recta', q, params, explain, hint);
  const plan = (q, params, explain, hint) => ICF.x('lab-planes', q, params, explain, hint);
  const unPlan = { a: [4, 2], b: null, x: 5 };
  const dob = (q, params, explain, hint) => ICF.x('lab-doble', q, params, explain, hint);
  const enc = (q, params, explain, hint) => ICF.x('lab-muestras', q, params, explain, hint);
  const flot = (q, params, explain, hint) => ICF.x('lab-flotar', q, params, explain, hint);
  const bloque = { m: 'madera', v: 20, l: 'agua' };
  const tierra = { L: 1, m: 100, g: 'tierra' }, muestra = { V: 6, n: 20, T: 300 };
  const quieta = { F: 60, m: 20, s: 'madera', v0: 0 };

  return [{
    world: 'icf-ma-proporcion', id: 'icf-lab-doble', lab: true, title: 'Doble recta numérica', resumen: 'Cuatro misiones: el doble, precio por kilo y velocidad.', tras: 'icf-ma-proporcion-4',
    ex: [
      dob('En la tienda A, **4 kg** de naranja cuestan **14 mil**, siempre al mismo precio por kilo. Mide **3 cantidades distintas** (más de cero), con una **el doble** de otra.',
        { meta: 'doble', usa: ['q'], ini: { t: 'A', q: 1 }, frase: 'Si se compra el doble de kilos, el total a pagar', ops: ['es el mismo', 'crece, pero menos del doble', 'es el doble'], va: 2 },
        'Al doble de kilos le toca el doble de plata, porque el precio de cada kilo no cambia. Eso es una proporción directa.',
        'Escoge unos kilos y mide; después busca la cantidad que los duplica y mide otra más. Compara los dos totales en el cuaderno.'),
      dob('La tienda A vende **4 kg por 14 mil** y la B, **5 kg por 16 mil**. Escoge **dos cantidades** (más de cero) y mide cada una en **las dos tiendas**.',
        { meta: 'tiendas', usa: ['q', 't'], ini: { t: 'A', q: 3 }, frase: 'Cada kilo sale más barato en la tienda', ops: ['A', 'B', 'ninguna: cuesta igual'], va: 1 },
        'Con los mismos kilos B siempre cobra menos: cada kilo le vale 3.2 mil y a A, 3.5 mil. El paquete de B cuesta más en total solo porque trae más kilos.',
        'Los dos paquetes traen distinta cantidad. Deja el marcador quieto, mide en una tienda, cambia de tienda y vuelve a medir; haz lo mismo con otra cantidad.'),
      dob('En la tienda A, **4 kg** cuestan **14 mil**. ¿Cuántos kilos se compran con **35 mil**? Deja el marcador ahí y toca **Marcar**: el precio se ve al comprobar. Cuenta tu **último ensayo**.',
        { meta: 'compra', usa: ['q'], ini: { t: 'A', q: 2 }, pide: 35 },
        'Un kilo vale 14 ÷ 4 = 3.5 mil. Con 35 mil alcanzan 35 ÷ 3.5 = 10 kilos.',
        'Averigua primero cuánto vale un solo kilo; con ese dato calcula cuántos caben en la plata que tienes.'),
      dob('Un bus recorre **120 km** en **dos horas y media**, siempre a la misma velocidad. ¿En cuántas horas recorre **168 km**? Deja el marcador ahí y toca **Marcar**: la distancia se ve al comprobar. Cuenta tu **último ensayo**.',
        { meta: 'bus', usa: ['q'], ini: { t: 'bus', q: 1 }, pide: 168 },
        'En una hora recorre 120 ÷ 2.5 = 48 km. Para 168 km necesita 168 ÷ 48 = 3.5 horas, es decir, tres horas y media.',
        'Halla cuántos kilómetros recorre en una sola hora; recuerda que dos horas y media son 2.5 horas.'),
    ],
  }, {
    world: 'icf-ma-lineal', id: 'icf-lab-planes', lab: true, title: 'Rectas y planes', resumen: 'Cuatro misiones: cargo fijo, valor por hora y empate.', tras: 'icf-ma-lineal-3',
    ex: [
      plan('Una bicicleta se alquila con un **cargo fijo** más un valor **por hora**. Cotiza con **3 cargos fijos** distintos, **sin cambiar** el valor por hora ni las horas.',
        { meta: 'fijo', usa: ['a', 'x'], ini: unPlan, frase: 'Si solo sube el cargo fijo, la recta', ops: ['se inclina más', 'sube toda sin cambiar su inclinación', 'se queda igual'], va: 1 },
        'El cargo fijo es donde empieza la recta. Al subirlo, todos sus puntos suben lo mismo y la inclinación no cambia: las rectas quedan paralelas.',
        'No toques el punto de la mitad de la recta ni el marcador de las horas: arrastra solo el punto del comienzo, cotiza cada vez y compara las rectas que van quedando.'),
      plan('Ahora cambia lo que cobra **por hora**: cotiza con **3 valores** distintos, con el **mismo cargo fijo** y las **mismas horas** (más de cero).',
        { meta: 'tasa', usa: ['a', 'x'], ini: unPlan, frase: 'Si solo sube lo que se cobra por hora, la recta', ops: ['sube toda sin cambiar su inclinación', 'se inclina más y sale del mismo punto', 'sale de más arriba y queda igual de inclinada'], va: 1 },
        'Lo que se cobra por hora es la pendiente: cuánto sube la recta en cada hora. Al subirlo la recta se inclina más, pero sale del mismo punto, que es el cargo fijo.',
        'Deja quietos el punto del comienzo y las horas; arrastra solo el punto de la mitad de la recta y cotiza en cada posición. Mira desde dónde sale cada recta.'),
      plan('Hay dos planes, **A** y **B**. Cotiza con unas horas **antes** de que las rectas se crucen, otra vez **justo en el cruce** y otra **después**.',
        { meta: 'cruce', usa: ['x'], ini: { a: [24, 1], b: [12, 3], x: 2 }, frase: 'El plan B, de menor cargo fijo y más por hora, cuesta menos que A', ops: ['siempre', 'solo antes del cruce', 'solo después del cruce'], va: 1 },
        'A cobra 24 fijos y 1 por hora; B, 12 fijos y 3 por hora. Con 6 horas los dos cuestan 30. Antes conviene B, el de menor cargo fijo; después conviene A, que sube más despacio.',
        'Arrastra el marcador de las horas bajo la gráfica y cotiza a cada lado del punto donde las rectas se juntan y justo encima de él. Compara las dos columnas.'),
      plan('Arma el plan **B** para que con **8 horas** cueste **lo mismo que A** y tenga un **cargo fijo menor** que el de A. Cotízalo con **8 horas**; cuenta tu **último ensayo**.',
        { meta: 'armar', usa: ['b', 'x'], ini: { a: [20, 1], b: [0, 4], x: 8 }, x: 8 },
        'Con 8 horas A cuesta 20 + 8 = 28. Un plan B con menos cargo fijo tiene que cobrar más por hora: 12 fijos y 2 por hora, o 4 fijos y 3 por hora, también dan 28.',
        'Calcula primero cuánto cuesta A con 8 horas. Después escoge un cargo fijo más bajo para B y ajusta lo que cobra por hora hasta llegar a ese mismo total.'),
    ],
  }, {
    world: 'icf-ma-datos', id: 'icf-lab-recta', lab: true, title: 'Recta de datos', resumen: 'Cuatro misiones: promedio, mediana y moda.', tras: 'icf-ma-datos-2',
    ex: [
      rec('¿Qué les pasa a los centros si **crece solo el dato más grande**? Mide con ese dato en **3 sitios distintos**, **sin mover** los otros cuatro.',
        { meta: 'extremo', usa: ['d'], ini: { d: [2, 3, 4, 5, 6] }, frase: 'Si solo crece el dato más grande,', ops: ['suben el promedio y la mediana', 'sube el promedio y la mediana no cambia', 'no cambia ninguno de los dos'], va: 1 },
        'El promedio (la media) reparte la suma entre todos: si un dato crece, la suma crece y el promedio sube. La mediana es el dato del centro, y el mayor se aleja sin cambiar quién está en la mitad.',
        'Deja quietos cuatro datos y arrastra únicamente el que está más a la derecha. Mide en cada sitio y compara las dos columnas.'),
      rec('¿Cuánto mueve el promedio **un solo dato**? Mide con **un solo dato** en **3 sitios**, dos de ellos separados **5 unidades**, con los demás quietos.',
        { meta: 'uno', usa: ['d'], ini: { d: [2, 4, 6, 7, 11] }, frase: 'Si de cinco datos uno solo sube 5 unidades, el promedio sube', ops: ['5 unidades', '1 unidad', 'nada'], va: 1 },
        'La suma sube 5 y se reparte entre los cinco datos: a cada uno le toca 1. Por eso el promedio sube 1 unidad, aunque el dato se haya movido 5.',
        'Escoge un dato y no toques los demás. Mide, muévelo cinco pasos y vuelve a medir; después compara cuánto cambió el promedio.'),
      rec('Arma **5 datos** cuyo **promedio sea 6** y cuya **mediana sea 4**. Cuenta tu **último ensayo**.',
        { meta: 'media', usa: ['d'], ini: { d: [1, 2, 3, 4, 5] }, pide: { media: 6, mediana: 4 } },
        'Con mediana 4, dos datos no pasan de 4 y otros dos no bajan de 4. Para que el promedio sea 6 los cinco deben sumar 30: los datos grandes suben el promedio sin mover la mediana.',
        'La mediana es el dato del centro cuando se ordenan. El promedio pide una suma: calcula cuánto deben sumar los cinco y pon lo que falte lejos del centro.'),
      rec('Arma **5 datos** con **promedio 6**, **mediana 5** y **una sola moda: 3**. Cuenta tu **último ensayo**.',
        { meta: 'moda', usa: ['d'], ini: { d: [4, 5, 6, 7, 8] }, pide: { media: 6, mediana: 5, moda: 3 } },
        'El 3 va dos veces y el 5 queda en el centro. Para sumar 30, los dos datos grandes quedan por encima del 5 y suman 19: por ejemplo 8 y 11.',
        'Empieza por la moda y la mediana, que dicen qué datos se repiten y cuál queda en el centro. Al final ajusta los dos más grandes para completar la suma.'),
    ],
  }, {
    world: 'icf-ma-datos', id: 'icf-lab-muestras', lab: true, title: 'Muestras', resumen: 'Cuatro misiones: tamaño de la muestra y sesgo.', tras: 'icf-ma-datos-3',
    ex: [
      enc('¿Quiénes quieren un **huerto** en el colegio? Sorteando en **todo el colegio**, haz **3 encuestas de 10** personas y **3 de 50**, y compara cuánto cambian.',
        { meta: 'tamano', usa: ['n'], ini: { m: 'todos', n: 10 }, frase: 'De una encuesta a otra, los resultados de las muestras de 50 cambian', ops: ['más que los de las muestras de 10', 'menos que los de las muestras de 10', 'nada: siempre dan igual'], va: 1 },
        'Con 10 personas cada una vale 10 puntos y los resultados saltan mucho. Con 50 quedan juntos, cerca de lo que piensa todo el colegio: el 40 %.',
        'Haz las tres de un tamaño y luego las tres del otro. En cada tamaño mira qué tan lejos quedan el resultado más alto y el más bajo.'),
      enc('Compara el **sorteo en todo el colegio** con preguntar solo en el **club de ciencias**: haz **2 encuestas de cada uno** con la **misma cantidad** de personas.',
        { meta: 'sesgo', usa: ['m', 'n'], ini: { m: 'todos', n: 10 }, frase: 'Preguntando solo en el club de ciencias sale un porcentaje', ops: ['parecido al del sorteo', 'mucho mayor que el del sorteo', 'mucho menor que el del sorteo'], va: 1 },
        'En el club la mayoría quiere el huerto (cerca de 7 de cada 10), así que esa muestra no se parece al colegio: está sesgada. El sorteo en todo el colegio ronda el 40 %.',
        'Escoge una cantidad de personas y no la cambies. Cambia solo el lugar y compara los porcentajes que quedan en el cuaderno.'),
      enc('¿El problema del club se arregla preguntando a más gente? Haz una encuesta de **10** y otra de **50** en el **club de ciencias**, y una de **50** por **sorteo**.',
        { meta: 'grande', usa: ['m', 'n'], ini: { m: 'club', n: 10 }, frase: 'Aunque se pregunte a 50 personas en el club, el resultado', ops: ['queda igual al del sorteo', 'sigue muy lejos, por arriba del sorteo', 'queda muy por debajo del sorteo'], va: 1 },
        'Una muestra más grande hace que el resultado varíe menos, pero no corrige el sesgo: aun preguntando a todo el club, sus 50 personas, sale 72 %, lejos del 40 % del colegio.',
        'Compara las tres filas: dos preguntan en el mismo lugar con distinta cantidad y la otra, en todo el colegio.'),
      enc('El rector quiere saber qué porcentaje de **todo el colegio** quiere el huerto. Haz la encuesta **más confiable** que se pueda aquí. Cuenta tu **último ensayo**.',
        { meta: 'mejor', usa: ['m', 'n'], ini: { m: 'canchas', n: 10 } },
        'La más confiable junta dos cosas: sortear en todo el colegio, para que la muestra se le parezca, y preguntar a la mayor cantidad posible, para que varíe poco.',
        'Piensa en dos cosas por separado: a quiénes hay que preguntar para que se parezcan al colegio y cuántos conviene que sean.'),
    ],
  }, {
    world: 'icf-cn-materia', id: 'icf-lab-flotar', lab: true, title: 'Flotar y medir', resumen: 'Cuatro misiones: masa, volumen y densidad.', tras: 'icf-cn-materia-1',
    ex: [
      flot('¿Un bloque **más pesado** se hunde? Con un material que **flote en agua**, mete en la probeta **3 tamaños** distintos, **sin cambiar el material**.',
        { meta: 'v', usa: ['m', 'v'], ini: bloque, frase: 'Un bloque más grande del mismo material, aunque pese más,', ops: ['se hunde', 'flota con la misma parte bajo el agua', 'flota, pero con una parte mayor bajo el agua'], va: 1 },
        'Al crecer el bloque crecen en la misma proporción la masa y el volumen. Por eso la madera queda 60 % bajo el agua tanto si pesa 12 g como si pesa 60 g.',
        'Escoge un material que se quede arriba, cambia únicamente el tamaño y mete cada bloque en la probeta. Compara la última columna.'),
      flot('Ahora, en agua, mete **3 materiales del mismo tamaño**, con alguno que **flote** y alguno que **se hunda**. Ten presente que **cada cm³ de agua tiene 1 g**.',
        { meta: 'm', usa: ['m', 'v'], ini: { ...bloque, v: 50 }, frase: 'Con el mismo volumen, se hunden en agua los bloques que tienen', ops: ['más masa que ese volumen de agua', 'menos masa que ese volumen de agua', 'una masa distinta a la de los demás'], va: 0 },
        '50 cm³ de agua tienen 50 g. Los bloques de 50 cm³ que pasan de 50 g, como el de nailon (55 g) o el de aluminio (135 g), se hunden; los que no llegan, como el de madera (30 g), flotan.',
        'No cambies el tamaño. Piensa cuánta masa tendría un poco de agua que ocupe lo mismo que el bloque y compárala con lo que marca la balanza en cada caso.'),
      flot('¿Importa **el líquido**? Mete **el mismo bloque** en los **3 líquidos**. Escoge uno que **flote en alguno** y **se hunda en otro**.',
        { meta: 'l', usa: ['m', 'l'], ini: { m: 'madera', v: 50, l: 'aceite' }, frase: 'Un mismo bloque flota con más facilidad en un líquido', ops: ['de menor densidad', 'de mayor densidad', 'cualquiera: el líquido no influye'], va: 1 },
        'El bloque no cambia; cambia aquello con lo que se compara. El plástico, un poco menos denso que el agua y algo más que el aceite, se hunde en aceite (0.9 g/cm³), pero flota en agua (1) y en agua con sal (1.2).',
        'Un bloque que haga lo mismo en los tres no te dice nada: prueba otro material. Después compara la densidad escrita en cada líquido con lo que pasó.'),
      flot('Mira la **masa** de esta pieza en la balanza, métela en la **probeta** para hallar su volumen, pon su **densidad** con el deslizador y toca **Marcar**. Cuenta tu **último ensayo**.',
        { meta: 'densidad', usa: ['d'], ini: { d: 1 }, pieza: { masa: 175, vol: 70 } },
        'El agua subió de 200 a 270 mL: la pieza ocupa 70 cm³. Su densidad es 175 ÷ 70 = 2.5 g/cm³; como pasa de 1 g/cm³, en agua se hunde.',
        'El agua sube justo lo que ocupa la pieza: resta los dos niveles. Después reparte la masa entre ese volumen.'),
    ],
  }, {
    world: 'icf-cn-electrico', id: 'icf-lab-circuito', lab: true, title: 'Circuitos por casillas', resumen: 'Cuatro misiones: serie, paralelo y voltaje.',
    ex: [
      cir('¿Qué pasa al poner bombillos **en serie**? Con la **misma pila**, mide con **1, 2 y 3 bombillos** en la **misma rama**, con las otras ramas **abiertas**.',
        { meta: 'serie', usa: ['V', 'b'], ini: foco(12, 1), frase: 'Si se agregan bombillos en serie, la corriente que entrega la pila', ops: ['aumenta', 'no cambia', 'disminuye'], va: 2 },
        'En serie hay un solo camino y las resistencias se suman: 4, 8 y 12 ohmios. Con la pila de 12 V la corriente pasa de 3 A a 1.5 A y a 1 A, y cada bombillo brilla menos.',
        'No cambies la pila. Mide con un bombillo, agrega otro en la misma rama y mide, y luego un tercero. Compara la última columna.'),
      cir('¿Y **en paralelo**? Con la **misma pila**, mide con **1, 2 y 3 ramas** cerradas, cada una con **un solo bombillo**.',
        { meta: 'par', usa: ['V', 'b'], ini: foco(12, 1), frase: 'Si se agregan bombillos en paralelo, la corriente que entrega la pila', ops: ['aumenta', 'no cambia', 'disminuye'], va: 0 },
        'En paralelo cada rama recibe todo el voltaje de la pila: cada bombillo brilla igual y lleva su propia corriente. La pila entrega la suma, así que crece: con 12 V, 3, 6 y 9 A.',
        'Deja la pila quieta. Pon un bombillo en otra rama, cierra su interruptor y mide; repite con la tercera. Mira también cómo brillan.'),
      cir('¿Qué hace el **voltaje**? **Sin cambiar los bombillos**, mide con las **3 pilas**.',
        { meta: 'V', usa: ['V', 'b'], ini: foco(6, 2), frase: 'Si el voltaje se duplica, con el mismo circuito la corriente', ops: ['se duplica', 'no cambia', 'se reduce a la mitad'], va: 0 },
        'Con la misma resistencia, la corriente sigue al voltaje: con el doble de voltios pasa el doble de amperios. Es la ley de Ohm: voltaje igual a corriente por resistencia.',
        'No toques los bombillos ni los interruptores: cambia solo la pila y mide cada vez. Compara dos pilas donde una tenga el doble de voltios.'),
      cir('Con la pila de **12 V** y **exactamente 3 bombillos** conectados, haz que la pila entregue **4.5 A**. Cuenta tu **último ensayo**.',
        { meta: 'armar', usa: ['b'], ini: foco(12, 1), n: 3, I: 4.5 },
        'Una rama con un solo bombillo lleva 3 A y otra con dos en serie lleva 1.5 A. En paralelo las corrientes se suman: 4.5 A.',
        'Mide primero cuánto lleva una sola rama con uno, con dos y con tres bombillos. En paralelo las corrientes de las ramas se suman: busca cuáles dan lo que se pide.'),
    ],
  }, {
    world: 'icf-cn-movimiento', tras: 'icf-cn-movimiento-2', id: 'icf-lab-empuje', lab: true, title: 'Empujar y rozar', resumen: 'Cuatro misiones: fuerza neta, roce y aceleración.',
    ex: [
      empuje('La caja **ya se está moviendo**. Cambiando **solo el empuje**, ensaya uno **menor** que el roce, uno **igual** y uno **mayor**.',
        { meta: 'v', usa: ['F', 'm'], ini: { ...quieta, F: 0, v0: 6 }, frase: 'Si el empuje sobre una caja en movimiento es igual al roce, la caja', ops: ['se va frenando', 'sigue a la misma velocidad', 'va cada vez más rápido'], va: 1 },
        'Con el empuje igual al roce la fuerza neta es cero: la caja no cambia su movimiento y sigue a 6 m/s. Con menos empuje que roce se frena; con más, acelera.',
        'Empuja una vez para ver cuánto frena el piso. Después prueba un empuje por debajo de ese número, otro justo en él y otro por encima, y compara las velocidades.'),
      empuje('Cambiando **solo el empuje**, ensaya **3 empujes** que muevan la caja; en dos de ellos la **fuerza neta** (empuje menos roce) debe ser **el doble** una de la otra.',
        { meta: 'F', usa: ['F'], ini: quieta, frase: 'Con la misma caja y el mismo piso, si la fuerza neta se duplica, la aceleración', ops: ['no cambia', 'se duplica', 'crece, pero menos del doble'], va: 1 },
        'La aceleración sigue a la fuerza neta, no al empuje: si la neta pasa de 20 a 40 N, la aceleración pasa de 1 a 2 m/s². Duplicar el empuje no da lo mismo, porque el roce se resta.',
        'Con un empuje grande mira cuánto frena el piso cuando la caja se mueve. Escoge los empujes restando ese roce y compara la última columna.'),
      empuje('¿Importa la **masa**? Ensaya las **3 cajas** cambiando **solo la caja**, con un empuje que **mueva** a las tres.',
        { meta: 'm', usa: ['F', 'm', 's'], ini: quieta, frase: 'Con el mismo empuje y el mismo piso, si la caja tiene más masa, la aceleración es', ops: ['mayor', 'la misma', 'menor'], va: 2 },
        'Con más masa la aceleración es menor por dos razones: la fuerza neta se reparte en más masa y, además, el piso frena más a una caja pesada.',
        'Escoge un empuje capaz de mover también la caja más pesada y no lo toques: cambia solo la caja y empuja cada vez.'),
      empuje('La caja de **40 kg** está quieta sobre **hielo**. Encuentra el empuje que la hace ganar exactamente **2 m/s en cada segundo**. Cuenta tu **último ensayo**.',
        { meta: 'acel', usa: ['F', 'm'], ini: { F: 20, m: 40, s: 'hielo', v0: 0 }, a: 2 },
        'Ganar 2 m/s cada segundo con 40 kg pide 40 × 2 = 80 N de fuerza neta. El hielo se lleva 20 N, así que hay que empujar con 100 N.',
        'Empuja lo suficiente para que se mueva y mira cuánto frena el hielo. Halla la fuerza neta que pide esa masa y recuerda que el piso se lleva una parte.'),
    ],
  }, {
    world: 'icf-cn-indaga', id: 'icf-lab-pendulo', lab: true, title: 'El péndulo', resumen: 'Cuatro misiones: ensaya, anota y concluye.',
    ex: [
      mision('¿La **masa** cambia lo que tarda un péndulo en ir y volver? Ensaya **3 pesas distintas** cambiando **solo la pesa** y completa la conclusión.',
        { meta: 'm', usa: ['L', 'm'], ini: tierra, frase: 'Si la pesa tiene más masa, el período', ops: ['aumenta', 'se queda igual', 'disminuye'], va: 1 },
        'Con la misma cuerda, pesas distintas tardan lo mismo: la masa no cambia el período. Si al repetir un ensayo ves una centésima de diferencia, es el cronómetro.',
        'Deja la cuerda como está, cambia únicamente la pesa y suelta el péndulo cada vez. Luego compara la última columna.'),
      mision('¿Qué le hace el **largo** de la cuerda al período? Ensaya **3 largos distintos** cambiando **solo la cuerda**; el mayor debe ser al menos **4 veces** el menor.',
        { meta: 'L', usa: ['L', 'm'], ini: tierra, frase: 'Si la cuerda se alarga, el período', ops: ['se queda igual', 'crece en la misma proporción', 'crece, pero más despacio que la cuerda', 'disminuye'], va: 2 },
        'El período crece con la cuerda, pero más despacio: con una cuerda cuatro veces más larga tarda solo el doble, porque va con la raíz cuadrada del largo.',
        'Usa siempre la misma pesa. Después compara cuántas veces creció la cuerda con cuántas veces creció el tiempo.'),
      mision('¿Importa el **lugar**? Haz ensayos en la **Tierra, Marte y la Luna** donde **solo cambie el lugar**, y completa la conclusión.',
        { meta: 'g', usa: ['L', 'm', 'g'], ini: tierra, frase: 'Donde la gravedad es menor, el período', ops: ['es mayor', 'es igual', 'es menor'], va: 0 },
        'Con menos gravedad la pesa regresa con menos fuerza y tarda más: en la Luna el mismo péndulo va y vuelve unas dos veces y media más despacio.',
        'Escoge una cuerda y una pesa y no las toques: cambia solo el lugar. El número de cada lugar dice qué tan fuerte es su gravedad.'),
      mision('En la **Tierra**, arma un péndulo que tarde **entre 2.42 y 2.58 s** en ir y volver. Cuenta tu **último ensayo**.',
        { meta: 'reloj', usa: ['L', 'm'], ini: { L: 0.6, m: 100, g: 'tierra' }, g: 'tierra', lo: 2.42, hi: 2.58 },
        'En la Tierra solo la cuerda mueve el período: con 1.5 m o 1.6 m el péndulo tarda unos dos segundos y medio, cualquiera que sea la pesa.',
        'Ya viste qué cosa cambia el período y cuál no. Mira si a tu ensayo le faltó o le sobró tiempo y corrige solo eso.'),
    ],
  }, {
    world: 'icf-cn-gases', id: 'icf-lab-piston', lab: true, title: 'El pistón de gas', resumen: 'Cuatro misiones: volumen, temperatura y partículas.',
    ex: [
      gas('¿Qué le hace el **volumen** a la presión? Ensaya **3 volúmenes distintos** cambiando **solo el émbolo**; uno debe ser **el doble** de otro.',
        { meta: 'V', usa: ['V', 'T'], ini: { ...muestra, V: 8 }, frase: 'Con la temperatura fija, si el volumen se reduce a la mitad, la presión', ops: ['se reduce a la mitad', 'no cambia', 'sube, pero menos del doble', 'se duplica'], va: 3 },
        'A la mitad del volumen las partículas chocan el doble de seguido contra las paredes: la presión se duplica y el producto de presión por volumen no cambia. Es la ley de Boyle.',
        'Deja quieto el termómetro y mueve solo el émbolo. Mide con cada volumen y compara dos ensayos donde uno tenga el doble de litros que el otro.'),
      gas('¿Y la **temperatura**? Ensaya **3 temperaturas distintas** cambiando **solo el termómetro**; una, en **kelvin**, debe ser **el doble** de otra.',
        { meta: 'T', usa: ['V', 'T'], ini: muestra, frase: 'Con el volumen fijo, si los kelvin se duplican, la presión', ops: ['no cambia', 'se duplica', 'sube apenas un poco'], va: 1 },
        'Con el volumen fijo, la presión sigue a los kelvin: de 300 a 600 K pasa de 2 a 4 atm. Es la ley de Gay-Lussac. En grados Celsius esa proporción no se ve.',
        'No muevas el émbolo: cambia solo la temperatura. Busca dos ensayos donde uno tenga el doble de kelvin que el otro y compara la última columna.'),
      gas('¿Importa **cuánto gas** hay? Mide con **las 3 cantidades de partículas** cambiando **solo eso** y completa la conclusión.',
        { meta: 'n', usa: ['V', 'n', 'T'], ini: { ...muestra, V: 4, n: 10 }, frase: 'Con el mismo volumen y la misma temperatura, con el triple de partículas la presión es', ops: ['la misma', 'la tercera parte', 'el triple'], va: 2 },
        'Cada partícula que entra suma choques contra las paredes: con el triple de partículas hay el triple de choques y la presión es el triple. Por eso al inflar una llanta sube la presión.',
        'No toques el émbolo ni el termómetro: escoge una cantidad, mide, y repite con las otras dos. Compara cuántas veces creció cada columna.'),
      gas('La muestra está a **4 L** y **300 K**, y marca **3 atm**. Caliéntala a **450 K** y deja el émbolo donde vuelva a marcar **3 atm**. Cuenta tu **último ensayo**.',
        { meta: 'charles', usa: ['V', 'T'], ini: { ...muestra, V: 4 }, T: 450 },
        'Para que la presión no cambie, el volumen debe crecer en la misma proporción que los kelvin: 450 es una vez y media 300, así que el volumen pasa de 4 a 6 L. Es la ley de Charles.',
        'Al calentar, las partículas empujan más fuerte. Piensa hacia dónde debe moverse el émbolo para que empujen como antes, y compara cuántas veces crecieron los kelvin.'),
    ],
  }, {
    world: 'icf-cn-gases', tras: 'icf-cn-gases-2', id: 'icf-lab-disolucion', lab: true, title: 'Disoluciones', resumen: 'Cuatro misiones: concentración, saturación y calor.',
    ex: [
      disol('Una muestra tiene **15 g de sal en 100 g de agua**. Prepara en **200 g de agua** una disolución con **esa misma concentración**. Cuenta tu **último ensayo**.',
        { meta: 'conc', usa: ['m', 'w'], ini: sal, muestra: { m: 15, w: 100 }, agua: 200 },
        'La concentración compara el soluto con toda la disolución: 15 g en 115 g es un 13 % en masa. Con el doble de agua hace falta el doble de sal: 30 g en 230 g es el mismo 13 %.',
        'No se trata de echar la misma sal: si el agua se duplica, piensa qué debe pasar con la sal para que la proporción siga igual. Mira el porcentaje.'),
      disol('¿Qué pasa si echas cada vez más sal? Ensaya **3 cantidades distintas** cambiando **solo la sal**; en **al menos 2** debe quedar sal en el fondo.',
        { meta: 'm', usa: ['m', 'w'], ini: sal, frase: 'Si se echa más sal cuando ya hay en el fondo, lo disuelto', ops: ['sigue subiendo', 'ya no cambia', 'baja'], va: 1 },
        'Cuando ya hay fondo, la disolución está saturada: lo disuelto se queda en el máximo (36 g en cada 100 g de agua a 20 °C) y lo que sobra se asienta.',
        'Deja el agua quieta y sube la cantidad de sal hasta que veas fondo. Después compara la columna de lo disuelto.'),
      disol('¿El calor cambia cuánto cabe? Con nitrato de potasio, ensaya las **3 temperaturas** cambiando **solo la temperatura**, y que **en las tres** quede fondo.',
        { meta: 'T', usa: ['m', 'w', 'T'], ini: { ...nitrato, m: 60 }, frase: 'Si el agua está más caliente, de nitrato de potasio cabe', ops: ['más', 'lo mismo', 'menos'], va: 0 },
        'A 20, 40 y 60 °C caben 32, 64 y 110 g en cada 100 g de agua: el calor cambia mucho cuánto nitrato se disuelve. Con la sal casi no cambia.',
        'Echa bastante nitrato para que sobre en las tres, no cambies ni la cantidad ni el agua y mueve solo el termómetro.'),
      disol('A **40 °C**, disuelve **del todo 90 g de nitrato de potasio** usando **la menor cantidad de agua** que marca el vaso. Cuenta tu **último ensayo**.',
        { meta: 'agua', usa: ['m', 'w', 'T'], ini: nitrato, T: 40, m: 90 },
        'A 40 °C caben 64 g en cada 100 g de agua. En 100 g no alcanza; en 150 g caben 96, así que los 90 g se disuelven del todo con la menor cantidad.',
        'Averigua cuánto cabe en 100 g de agua a esa temperatura y piensa con cuánta agua alcanza para todo lo que hay que disolver.'),
    ],
  }];
})();
