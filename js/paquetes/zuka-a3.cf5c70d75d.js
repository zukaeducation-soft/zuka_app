// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/courses/preuda-l-referencia.js
// Preuniversitario · Comprensión lectora · mundo 11 «Referencia y cohesión» con textos de verdad (spec
// 2026-11-19-preuda-lectura-textos): un relato de dos guardianes de faro lleno de «este», «aquel», «esto último» y «lo cual»
// (pronombres y referentes) y una crónica del aguacate que nombra lo mismo de muchas maneras y omite verbos con comas
// (sustituciones y elipsis). La evaluación usa un texto sobre un constructor de canoas. Textos escritos para Zuka.
PU_LEC_JUEGOS.push(({ setLesson, setExam }) => {
  const FAROS = {
    id: 'lec-guardianes-faro', title: 'Los guardianes de la bahía',
    ficha: { autor: 'Relato de una escritora del Caribe', fuente: 'Antología de relatos del mar', fecha: '2024' },
    paras: [
      'En la bahía de Taganga hubo durante años dos guardianes de faro: don Eliécer, que cuidaba el faro del morro, y su sobrino Abel, que vigilaba la boya luminosa de la entrada. Este era joven y confiaba en los aparatos; aquel había aprendido el oficio de memoria y desconfiaba de todo lo que tuviera batería.',
      'Cada noche, don Eliécer subía los ochenta escalones del faro con una linterna, aunque la luz ya se prendía sola desde 1990. Lo hacía por costumbre, decía, pero también porque desde arriba podía ver lo que ningún sensor veía: una lancha sin luces, un pescador que se demoraba demasiado, una nube que anunciaba tormenta. Esto último, según él, no lo enseñaba ningún manual.',
      'Abel, en cambio, revisaba la boya desde su celular. Una aplicación le avisaba si la batería bajaba o si la luz dejaba de parpadear, lo cual le permitía dormir tranquilo. Su tío se burlaba de él: decía que un guardián que duerme no es guardián, sino inquilino. Abel se reía y le mostraba en la pantalla cuántas horas llevaba encendida la boya sin una sola falla.',
      'Una noche de octubre, la aplicación dejó de funcionar porque se cayó la señal de todo el pueblo. Abel no se dio cuenta de que la boya se había apagado: dormía con el celular en la mano, esperando un aviso que nunca llegó. Quien sí lo notó fue don Eliécer, que desde lo alto del morro vio un barco de turistas acercarse a las rocas de la entrada. Bajó como pudo, despertó a su sobrino y entre los dos encendieron a mano una lámpara de emergencia que este había dejado olvidada en el bote.',
      'Al día siguiente, el capitán del barco fue a darles las gracias. Le dijo a Abel que la aplicación era una maravilla, siempre que alguien siguiera mirando el mar. Abel no respondió nada, pero esa noche subió con su tío los ochenta escalones. Desde entonces lo acompaña los jueves, y don Eliécer, a cambio, aprendió a leer los avisos del celular, cosa que nunca pensó que haría.',
    ],
  };

  const AGUACATE = {
    id: 'lec-oro-verde', title: 'El oro verde',
    ficha: { autor: 'Reportaje de una periodista agraria', fuente: 'Revista de un periódico de Antioquia', fecha: 'Julio de 2025' },
    paras: [
      'Hace veinte años, el aguacate hass era casi desconocido en las fincas del oriente antioqueño. Hoy, esta variedad de piel rugosa ocupa miles de hectáreas, y el llamado «oro verde» se exporta a Europa en contenedores refrigerados; cada semana salen de la región decenas de camiones rumbo al puerto. Los productores de papa, muchos de ellos, cambiaron de cultivo; los de leche, unos pocos.',
      'El fruto tiene ventajas claras para el campesino: se vende en dólares, aguanta bien el viaje y los compradores extranjeros pagan por él más que el mercado local. Por eso muchas familias dejaron sus potreros y sembraron árboles; otras, sus huertas de pancoger. En algunas veredas, el paisaje cambió tanto que los mayores dicen no reconocer las lomas donde crecieron. Los jornaleros, en cambio, encontraron trabajo casi todo el año en la recolección.',
      'Pero la bonanza tiene un costo. Cada árbol necesita mucha agua, y en algunas veredas los acueductos comunitarios ya han tenido que racionar el líquido en verano. Además, el monocultivo deja al productor en manos de unos pocos compradores: si el precio internacional cae, toda la región cae con él. Eso ya pasó con el café en otras épocas, cuando una caída del precio dejó endeudadas a muchas familias.',
      'Algunos agrónomos recomiendan no apostarlo todo a la misma fruta. Doña Amparo Gómez, por ejemplo, tiene aguacates en la parte alta de su finca, café en la media y una huerta en la baja. Cuando el precio de los primeros bajó el año pasado, el segundo la salvó; y la tercera, como siempre, le dio la comida. Su finca no es la que más gana en la vereda, dice, pero es la única que nunca ha tenido que venderse.',
      'El aguacate no es el villano de esta historia ni tampoco el héroe. Es un cultivo, y como todo cultivo conviene sembrarlo con las cuentas claras: cuánta agua hay, cuántos compradores, qué pasa si un año sale mal. Quien hace esas cuentas antes de sembrar no se arrepiente después de haber sembrado.',
    ],
  };

  // ---------------- Lección 1 · Pronombres y referentes ----------------
  setLesson('pu-rf-1', [
    play('tira-referente', 'Ata cada palabra a aquello a lo que apunta.', { doc: FAROS, texto: 'Hubo dos guardianes: |don Eliécer|, que cuidaba |el faro del morro|, y su sobrino |Abel|, que vigilaba |la boya|. Este era joven; aquel había aprendido el oficio de memoria.', tarjetas: ['«Este»', '«aquel»'], va: [2, 0],
      mira: ['Es el más cercano de los dos guardianes nombrados.', 'Es el más lejano de los dos guardianes nombrados.'], bien: 'Este, el cercano; aquel, el lejano.' },
      '«Este» es Abel, el último guardián nombrado; «aquel», don Eliécer, el primero.',
      { hint: 'Cuenta hacia atrás: ¿cuál de los dos guardianes se nombró más cerca?' }),
    play('pinta-voces', '¿A quién apunta la palabra en mayúsculas?', { doc: FAROS, plumas: ['don Eliécer', 'Abel'], lineas: ['Don Eliécer despertó a su sobrino y buscó la lámpara que ESTE había dejado en el bote.', 'Abel revisaba el celular; su tío se burlaba de ÉL.', 'Don Eliécer miraba el mar mientras Abel dormía: fue ÉL quien vio el barco.', 'Abel subió los jueves con su tío, y ESTE aprendió a leer los avisos.'], va: [1, 1, 0, 0],
      mira: ['El más cercano de los dos nombrados.', '¿De quién se burla el tío?', '¿Quién estaba despierto?', 'El más cercano de los dos nombrados.'], bien: 'Lo cercano y el sentido deciden juntos.' },
      'La lámpara la dejó el más cercano, Abel; el tío se burla de Abel; el que miraba el mar era don Eliécer; y «este», en la última, es el tío, recién nombrado.',
      { hint: 'Reemplaza la palabra por cada nombre y lee la oración completa.' }),
    play('cambia-tipo', 'Completa con «este» y «aquel» para que diga eso. Sobran fichas.', { de: 'lo que pasó', antes: 'Luis se quedó y Darío se fue.', frase: 'Vinieron Darío y Luis; [0] se quedó, [1] se fue.', rot: ['¿quién se quedó?', '¿quién se fue?'], fichas: ['este', 'aquel', 'ella', 'esto'], va: [0, 1, null, null],
      mira: ['Se quedó el que se nombró más cerca.', 'Se fue el que se nombró más lejos.', 'Los dos son hombres.', 'No se reemplaza a una persona con eso.'], bien: 'Luis está cerca; Darío, lejos.' },
      'Luis se nombró de último: «este». Darío, primero: «aquel».',
      { hint: 'Mira el orden en que aparecen los dos nombres en la oración.' }),
    play('ordena-texto', 'Se desordenó el relato. La primera tira está en su puesto.', { doc: { title: FAROS.title, ficha: FAROS.ficha }, fija: 1, ini: [0, 3, 1, 4, 2], tiras: ['En la bahía de Taganga hubo durante años dos guardianes de faro: don Eliécer, que cuidaba el faro del morro, y su sobrino Abel, que vigilaba la boya luminosa de la entrada.', 'Cada noche, don Eliécer subía los ochenta escalones del faro con una linterna, aunque la luz ya se prendía sola desde 1990.', 'Abel, en cambio, revisaba la boya desde su celular.', 'Una noche de octubre, la aplicación dejó de funcionar porque se cayó la señal de todo el pueblo.', 'Al día siguiente, el capitán del barco fue a darles las gracias.'],
      mira: ['', 'Cuenta lo que hacía uno de los dos guardianes.', '«En cambio» se opone a otro ya contado.', '«La aplicación» ya se había nombrado.', '«Al día siguiente» ¿de qué noche?'], bien: 'Los dos, el tío, el sobrino, la noche y el día después.' },
      'El tío; «Abel, en cambio»; la noche en que falla «la aplicación»; y «Al día siguiente».',
      { hint: 'Busca a qué se opone «en cambio», qué aplicación es y después de qué noche.' }),
    play('pasos-del-proceso', 'Ordena lo que pasó la noche del apagón.', { que: 'lo que cuenta el párrafo 4', de: 'De la señal a la lámpara', fija: 0, ini: [3, 1, 0, 2], tiras: ['Se cae la señal.', 'La aplicación deja de avisar.', 'Don Eliécer ve el barco.', 'Encienden una lámpara a mano.'],
      mira: ['Es lo que empieza todo.', 'Sin señal no hay aviso.', 'Lo ve porque nadie más se enteró.', 'La encienden por lo que él vio.'], bien: 'Un «porque» y un par de ojos.' },
      'Sin señal no hay aviso; don Eliécer ve el barco y entre los dos encienden la lámpara.',
      { hint: 'Busca el «porque» de la primera oración del párrafo 4.' }),
    play('comprueba-apuesta', 'Subraya en el párrafo 5 la oración que mejor prueba esta conclusión.', { doc: FAROS, nums: [5], n: 1, apuesta: 'El capitán cree que la tecnología sirve, pero no basta.', va: ['5.1'],
      mira: { '5.0': 'Solo dice a qué fue.', '5.2': 'Habla de lo que hizo Abel.', '5.3': 'Cuenta lo que aprendió cada uno.' }, bien: '«Siempre que alguien siguiera mirando.»' },
      '«Era una maravilla, siempre que alguien siguiera mirando el mar»: la acepta con una condición.',
      { hint: 'Busca las palabras del capitán y la condición que pone.' }),
    play('genero-o-cita', '¿Se cumple la idea: la tecnología ayuda, pero no reemplaza la atención?', { rot: ['se cumple', 'no se cumple'], doc: FAROS, fichas: ['Una piloto mira los instrumentos aunque vuele en automático.', 'Un señor cambia su celular dañado.', 'Un enfermero revisa al paciente aunque la máquina diga que está bien.', 'Una niña aprende a montar en bicicleta.'], va: [0, 1, 0, 1],
      mira: ['¿Hay máquina y, además, alguien atento?', '¿Hay alguien que siga mirando?', '¿Hay máquina y, además, alguien atento?', '¿Hay alguna máquina en la que se confíe?'], bien: 'Máquina y mirada: las dos piezas.' },
      'La piloto y el enfermero usan la máquina sin dejar de mirar. En las otras falta una de las piezas.',
      { hint: 'Busca dos cosas: un aparato que ayuda y una persona que no se confía.' }),
    play('descarta-prueba', 'Estas tres opciones son falsas. Ata cada una a una oración que la desmiente.', { doc: FAROS, nums: [4, 5], pregunta: 'Queda en pie', queda: 'Los dos aprendieron algo del otro.', tarjetas: ['Abel fue quien vio el barco.', 'La luz de emergencia se prendió sola.', 'Abel no volvió a subir al faro.'], va: [[1, 2], 3, [6, 7]],
      mira: ['Busca «Quien sí lo notó».', 'Busca «a mano».', 'Busca los ochenta escalones.'], bien: 'Cada falsa cae con una oración.' },
      'Quien lo notó fue don Eliécer; la encendieron «a mano»; y Abel subió esa noche y los jueves.',
      { hint: 'Busca la oración que habla de lo mismo y mira quién hace qué.' }),
  ]);

  // ---------------- Lección 2 · Sustituciones y elipsis ----------------
  setLesson('pu-rf-2', [
    play('pinta-voces', 'Muchos nombres para lo mismo: pinta cada expresión según lo que nombra.', { doc: AGUACATE, plumas: ['el aguacate', 'el agua', 'el café'], lineas: ['esta variedad de piel rugosa', 'el líquido que se raciona', 'el llamado «oro verde»', 'el segundo cultivo de doña Amparo', 'la misma fruta'], va: [0, 1, 0, 2, 0],
      mira: ['¿Cuál tiene la piel así?', '¿Qué reparten los acueductos?', '¿Qué se exporta a Europa?', 'Cuenta en orden lo que tiene en su finca.', '¿A cuál no conviene apostarle todo?'], bien: 'Sustituir es nombrar sin repetir.' },
      'Variedad, oro verde y fruta son el aguacate; el líquido, el agua; y el segundo de la lista, el café.',
      { hint: 'Busca cada expresión en el texto y mira de qué se venía hablando.' }),
    play('tira-referente', 'Ata cada palabra a aquello a lo que apunta.', { doc: AGUACATE, texto: 'Doña Amparo tiene |aguacates| en la parte alta, |café| en la media y |una huerta| en la baja. Cuando el precio de los primeros bajó, el segundo la salvó; y la tercera le dio la comida.', tarjetas: ['«los primeros»', '«el segundo»', '«la tercera»'], va: [0, 1, 2],
      mira: ['Cuenta en orden y mira el plural.', 'Cuenta en orden.', 'Cuenta en orden y mira el femenino.'], bien: 'Se cuenta en el orden en que se nombró.' },
      'Aguacates, café y huerta: primeros, segundo y tercera, en el orden en que se nombraron.',
      { hint: 'Numera los tres cultivos en el orden de la primera oración.' }),
    play('cambia-tipo', 'En «los de leche, unos pocos» se omitió algo. Escríbelo completo. Sobran fichas.', { de: 'con elipsis', antes: 'Los productores de papa, muchos de ellos, cambiaron de cultivo; los de leche, unos pocos.', frase: '[0] de leche, unos pocos, [1].', rot: ['¿quiénes?', '¿qué hicieron?'], fichas: ['Los productores', 'cambiaron de cultivo', 'Los camiones', 'vendieron leche'], va: [0, 1, null, null],
      mira: ['Es lo mismo que hay antes de «de papa».', 'Es lo que hicieron los de papa.', 'Van al puerto: ¿son «de leche»?', 'Eso no se dijo de los de papa.'], bien: 'La elipsis calla lo que ya se sabe.' },
      'Se omitieron «productores» y «cambiaron de cultivo», que ya se habían dicho de los de papa.',
      { hint: 'Mira la primera mitad de la oración: lo que falta en la segunda está allí.' }),
    play('signo-oficio', 'Ata cada oficio al signo que lo hace.', { doc: AGUACATE, texto: 'Muchas familias dejaron sus potreros; otras|,| sus huertas. El llamado |«oro verde»| se exporta a Europa. Pero la bonanza tiene un costo: |¿cuánta agua hay?|', tarjetas: ['ocupa el lugar de un verbo que no se repite', 'marca un apodo'], va: [0, 1],
      mira: ['Busca dónde falta «dejaron».', 'Busca un nombre puesto por la gente.'], bien: 'La coma también guarda silencio.' },
      'La coma de «otras, sus huertas» ocupa el lugar de «dejaron». Las comillas marcan el apodo «oro verde».',
      { hint: 'Lee en voz alta y busca dónde tendrías que repetir un verbo.' }),
    play('ordena-texto', 'Se desordenó el reportaje. La primera tira está en su puesto.', { doc: { title: AGUACATE.title, ficha: AGUACATE.ficha }, fija: 1, ini: [0, 3, 1, 4, 2], tiras: ['Hace veinte años, el aguacate hass era casi desconocido en las fincas del oriente antioqueño.', 'El fruto tiene ventajas claras para el campesino: se vende en dólares, aguanta bien el viaje y los compradores extranjeros pagan por él más que el mercado local.', 'Pero la bonanza tiene un costo.', 'Algunos agrónomos recomiendan no apostarlo todo a la misma fruta.', 'El aguacate no es el villano de esta historia ni tampoco el héroe.'],
      mira: ['', 'Cuenta lo bueno del fruto ya nombrado.', '«Pero» se opone a algo bueno: ¿ya se dijo?', 'Recomiendan por algo malo: ¿ya se dijo?', 'Cierra pesando lo bueno y lo malo.'], bien: 'Auge, ventajas, costo, consejo y balance.' },
      'El auge; sus ventajas; «Pero» el costo; el consejo; y el balance: ni villano ni héroe.',
      { hint: 'El «Pero» necesita algo bueno antes, y el balance final, lo bueno y lo malo.' }),
    play('bisagras', 'Pon en cada hueco la palabra que une las dos ideas. Sobran dos.', { doc: AGUACATE, pares: [['Se vende en dólares;', 'muchos dejaron sus potreros.'], ['Trajo bonanza;', 'gasta mucha agua.'], ['Conviene variar;', 'doña Amparo tiene tres cultivos.']], fichas: ['por eso', 'sin embargo,', 'por ejemplo,', 'es decir,', 'porque'], va: [0, 1, 2, null, null],
      mira: ['¿Dónde lo segundo resulta?', '¿Dónde lo bueno choca con lo malo?', '¿Dónde lo segundo es un caso?', 'Ninguna segunda idea aclara la primera.', 'Ninguna segunda idea es la causa de la primera.'], bien: 'Resulta, choca e ilustra.' },
      'Cambiar de cultivo resulta de los dólares; el agua choca con la bonanza; y doña Amparo es un caso.',
      { hint: 'Pregunta si lo segundo es resultado, obstáculo o caso.' }),
    play('balanza-tesis', 'Tesis: conviene no depender de un solo cultivo. ¿Qué hace cada dato?', { doc: AGUACATE, tesis: 'Conviene no depender de un solo cultivo', fichas: ['Si el precio cae, toda la región cae.', 'A doña Amparo la salvó el café.', 'Las fincas de un cultivo resisten mejor.', 'El hass tiene la piel rugosa.'], va: [0, 0, 1, 2],
      mira: ['Si todo cae junto, ¿la tesis gana o pierde?', 'Si otro cultivo salva, ¿la tesis gana o pierde?', 'Si resisten mejor, ¿la tesis gana o pierde?', '¿La piel da o quita razones?'], bien: 'La piel rugosa no pesa.' },
      'La caída y el café apoyan; resistir mejor con uno solo la debilitaría; la piel no pesa.',
      { hint: 'Supón que cada dato es cierto y pregunta qué le hace a la tesis.' }),
    play('tacha-resumen', 'Tacha las tres oraciones que no hacen falta para entender el reportaje.', { doc: AGUACATE, n: 3, lineas: ['El aguacate creció mucho en pocos años.', 'Salen camiones rumbo al puerto.', 'Da ganancias, pero gasta agua y depende de pocos compradores.', 'Los mayores no reconocen las lomas.', 'Conviene variar y sembrar con las cuentas claras.', 'Amparo tiene café en la parte media.'], va: [1, 3, 5],
      mira: { 0: 'Es el tema del reportaje.', 2: 'Reúne lo bueno y lo malo.', 4: 'Es la recomendación.' }, bien: 'Auge, balance y consejo.' },
      'Los camiones, las lomas y el café de Amparo ilustran. Quedan el auge, el balance y el consejo.',
      { hint: 'Guarda qué pasó, qué tiene de bueno y de malo, y qué se aconseja.' }),
  ]);

  // ---------------- Evaluación: formato real, texto nuevo ----------------
  const CANOA = {
    id: 'lec-canoas-tumaco', title: 'Las canoas de don Pastor',
    paras: [
      'En el puerto de Tumaco, algunos constructores de canoas todavía trabajan con machete y azuela. Don Pastor Quiñones, el más viejo de ellos, aprendió de su padre, y este, de un abuelo que había llegado del Chocó. Sus canoas se reconocen en todo el puerto: la proa es más alta que la de las demás, lo cual las hace más seguras con oleaje.',
      'Cada embarcación sale de un solo tronco. El árbol se escoge en el monte, se corta y se arrastra hasta el río; allí, el agua lo lleva hasta el taller. Tallarlo toma dos meses; pintarlo, una semana.',
      'Los jóvenes prefieren las lanchas de fibra de vidrio, que son más rápidas y no se pudren. Don Pastor no los culpa. Solo les pide que, antes de comprar una, aprendan a hacer la otra.',
    ],
  };
  const Q = (q, options, answer, explain, hint) => play('pregunta-examen', 'Pregunta del examen', { doc: CANOA, q, options, answer }, explain, { hint, kind: 'Comprensión lectora' });
  setExam('pu-referencia', 'Evaluación · Referencia y cohesión', [
    ['pu-rf-1', '«Este» señala a lo más cercano de lo que se acaba de nombrar.',
      Q('En «aprendió de su padre, y este, de un abuelo», la palabra «este» se refiere a:', ['don Pastor', 'el padre de don Pastor', 'el abuelo', 'el Chocó'], 1,
        '«Este» es el último nombrado antes: el padre, que a su vez aprendió de un abuelo.',
        'Busca el nombre más cercano antes de «este» y prueba reemplazándolo.')],
    ['pu-rf-1', '«Lo cual» se refiere a toda una idea dicha antes, no a una sola palabra.',
      Q('En el párrafo 1, «lo cual» se refiere a:', ['que la proa sea más alta que la de las demás', 'el puerto de Tumaco', 'las demás canoas', 'el oleaje'], 0,
        'Lo que hace más seguras a las canoas es que su proa sea más alta: «lo cual» recoge esa idea entera.',
        'Pregúntate qué hace más seguras las canoas con oleaje.')],
    ['pu-rf-1', 'Un pronombre concuerda en género y número con su referente.',
      Q('En «Don Pastor no los culpa», «los» se refiere a:', ['las lanchas', 'los troncos', 'los constructores', 'los jóvenes'], 3,
        'Lo que don Pastor podría reprochar es que los jóvenes prefieran las lanchas: no los culpa a ellos.',
        'Busca en la oración anterior un grupo, en masculino plural, al que se pueda culpar de algo.')],
    ['pu-rf-2', 'En la elipsis, la coma ocupa el lugar de una palabra que no se repite.',
      Q('En «Tallarlo toma dos meses; pintarlo, una semana», la coma después de «pintarlo» ocupa el lugar de:', ['tronco', 'semana', 'toma', 'dos meses'], 2,
        'La frase completa sería «pintarlo toma una semana»; el verbo se omite para no repetirlo.',
        'Reconstruye la segunda parte con la palabra que falta.')],
    ['pu-rf-2', 'Un texto nombra lo mismo de varias maneras para no repetir.',
      Q('La expresión «Cada embarcación» (párrafo 2) sustituye a:', ['las canoas', 'los troncos', 'las lanchas de fibra', 'los talleres'], 0,
        'El párrafo 2 sigue hablando de las canoas de don Pastor: cada una sale de un solo tronco.',
        'Las lanchas de fibra aparecen después. ¿De qué se hablaba al final del párrafo 1?')],
    ['pu-rf-2', '«El otro» o «la otra» señalan el término de la pareja que no se acaba de mencionar.',
      Q('En «aprendan a hacer la otra», «la otra» se refiere a:', ['la lancha de fibra de vidrio', 'la canoa de un solo tronco', 'la proa', 'la azuela'], 1,
        'Frente a la lancha que van a comprar, «la otra» es la canoa tradicional que don Pastor les pide aprender a hacer.',
        'En el párrafo 3 hay dos tipos de embarcación. Si una es la que se compra, ¿cuál es la otra?')],
  ]);
});
;
//#archivo js/courses/preuda-l-figurado.js
// Preuniversitario · Comprensión lectora · mundo 12 «Lenguaje figurado» con textos de verdad (spec
// 2026-11-19-preuda-lectura-textos): una crónica de Medellín de madrugada llena de metáforas, comparaciones, personificaciones e
// hipérboles (figuras literarias) y un «elogio» del trancón que dice lo contrario de lo que piensa (ironía). La evaluación usa el
// recuerdo de un abuelo pescador del río Cauca. Textos escritos para Zuka.
PU_LEC_JUEGOS.push(({ setLesson, setExam }) => {
  const MADRUGADA = {
    id: 'lec-ciudad-cinco', title: 'La ciudad a las cinco',
    ficha: { autor: 'Crónica de un escritor de Medellín', fuente: 'Suplemento literario de un periódico', fecha: 'Enero de 2025' },
    paras: [
      'A las cinco de la mañana, Medellín todavía no se ha puesto los zapatos. Las montañas que la rodean son un abrazo oscuro, y las luces de las laderas parecen un pesebre que alguien se olvidó de recoger en enero. En el centro, los primeros buses bostezan en los paraderos con las puertas abiertas, y un perro callejero cruza la avenida vacía como si fuera el dueño de la ciudad.',
      'Los que madrugan forman una ciudad aparte. Hay panaderos con los brazos blancos de harina, como estatuas que se movieran; vigilantes que llevan cien años sin dormir; vendedoras de tinto que empujan sus carritos cuesta arriba con una paciencia de piedra. Nadie habla mucho a esa hora: las palabras también están dormidas, y los saludos se hacen con la cabeza, antes de que salga el sol.',
      'A las seis, el sol asoma por el oriente y la ciudad empieza a desperezarse. El río, que de noche era una cinta negra, se vuelve de plata por unos minutos. Las palomas del parque Berrío ocupan sus puestos como funcionarias puntuales, y el metro, ese gusano de acero, empieza a tragarse a la gente por montones. En los vagones, muchos dormitan de pie, agarrados de las barras, como si todavía estuvieran soñando con la cama.',
      'A las siete ya no queda nada de aquella ciudad en voz baja. Los pitos, los gritos de los vendedores y la música de los almacenes llenan cada rincón, y uno tiene la impresión de que todo el mundo llegó tarde a la misma cita. Los semáforos cambian de color sin que nadie los mire, y hasta los edificios parecen tener prisa. Nadie se acuerda ya del perro de las cinco ni de las palabras dormidas.',
      'Pero quien vio la ciudad a las cinco sabe que ella también tiene un rato de silencio, y que lo guarda solo para los que madrugan. Es un secreto pequeño, de una hora apenas, que no sale en las postales ni en los noticieros. Para conocerlo no hay que pagar nada: basta con poner el despertador un poco antes que el sol.',
    ],
  };

  const TRANCON = {
    id: 'lec-elogio-trancon', title: 'Elogio del trancón',
    ficha: { autor: 'Columna de humor', fuente: 'Periódico de Medellín, página de opinión', fecha: 'Noviembre de 2025' },
    paras: [
      'Quiero dedicar estas líneas a una institución que no recibe el reconocimiento que merece: el trancón de la autopista a las seis de la tarde. Mientras otras ciudades desperdician su tiempo en trenes rápidos y carriles exclusivos, nosotros hemos sabido conservar una tradición que nos regala, cada día, hora y media de reflexión obligatoria. Todos los días, sin falta: ni el colegio fue nunca tan puntual.',
      'Gracias al trancón, miles de personas han descubierto la música de los vendedores ambulantes, el arte de comer empanada sin soltar el volante y la paciencia, esa virtud que los monjes buscan durante años en las montañas y que nosotros encontramos entre una buseta y un camión de gaseosas. ¿Qué más se le puede pedir a una vía? Hay quienes han aprendido a leer, a rezar el rosario completo y hasta a cortarse las uñas mientras esperan que se mueva el carro de adelante.',
      'Hay quienes se quejan, claro. Dicen que pasan más tiempo en el carro que con sus hijos, que el humo les irrita los ojos y que llegan a la casa sin ganas de nada. Son, sin duda, personas que no han entendido la belleza de quedarse quietas durante cuarenta minutos frente a la misma valla de un colchón. Allá ellos, que se lo pierden.',
      'Las autoridades, sabias como siempre, han decidido proteger esta tradición. Llevan quince años estudiando la ampliación de la vía, y es de esperar que la sigan estudiando quince más, por si acaso. Construirla de afán sería, como todo el mundo sabe, un error imperdonable. Mientras tanto, cada año se venden más carros y la vía sigue midiendo lo mismo, lo cual garantiza que la tradición no corra ningún peligro.',
      'Así que la próxima vez que esté detenido en la autopista, no se desespere ni pite por gusto. Apague el radio, mire a su alrededor y respire hondo el aire fresco del tubo de escape del carro de adelante: está rodeado de miles de personas que, como usted, están aprovechando al máximo su vida.',
    ],
  };

  // ---------------- Lección 1 · Figuras literarias ----------------
  setLesson('pu-lf-1', [
    play('pinta-tipos', 'Pinta cada frase según la figura que tiene.', { doc: MADRUGADA, plumas: ['metáfora', 'comparación', 'personificación', 'hipérbole'], lineas: ['Las montañas son un abrazo oscuro.', 'Un perro cruza la avenida como si fuera el dueño.', 'Los buses bostezan en los paraderos.', 'Vigilantes que llevan cien años sin dormir.', 'El río era una cinta negra.'], va: [0, 1, 2, 3, 0],
      mira: ['¿Dice que es o dice que es como?', '¿Dice que es o dice que es como?', '¿Quién bosteza de verdad?', '¿Se puede vivir cien años despierto?', '¿Dice que es o dice que es como?'], bien: 'Es, como, humano o exagerado.' },
      '«Son un abrazo» y «era una cinta» son metáforas; «como si», comparación; bostezar, personificación; y cien años despiertos, hipérbole.',
      { hint: 'Busca «como». Si no está, pregunta si una cosa hace algo humano, si exagera o si se dice que es otra.' }),
    play('pista-tipo', 'Lo que importa es qué quiere decir. Ata cada significado a su frase.', { doc: MADRUGADA, lineas: ['Las palabras también están dormidas.', 'El metro empieza a tragarse a la gente.', 'Hasta los edificios parecen tener prisa.', 'La ciudad guarda un rato de silencio.'], tarjetas: ['casi nadie habla', 'entran muchos a los vagones', 'todo se mueve rápido', 'hay un momento de calma que pocos ven'], va: [0, 1, 2, 3],
      mira: ['¿Qué pasa si las palabras duermen?', '¿Cómo se ve una estación llena?', '¿Qué se siente a las siete?', '¿Quiénes conocen ese momento?'], bien: 'La figura dice algo: se traduce.' },
      'Palabras dormidas: nadie habla; tragarse: entran muchos; edificios con prisa: todo se mueve rápido; guardar silencio: una calma que pocos ven.',
      { hint: 'Imagina la escena tal cual y pregúntate qué hay de cierto detrás de la imagen.' }),
    play('cambia-palabra', 'Pon en cada hueco lo que quiere decir la imagen. Sobran dos.', { doc: MADRUGADA, frases: [[1, 'Medellín todavía no ', 'se ha puesto los zapatos', '.'], [2, 'empujan sus carritos cuesta arriba con una ', 'paciencia de piedra', '.']], fichas: ['ha empezado su día', 'paciencia incansable', 'ha comprado ropa', 'poca paciencia'], va: [0, 1, null, null],
      mira: ['¿Cuándo se pone uno los zapatos?', '¿Cómo es algo que no se gasta ni se mueve?', 'Una ciudad no compra ropa.', 'Suben la loma cada día: ¿tendrían poca?'], bien: 'Del zapato a la mañana.' },
      'No haberse puesto los zapatos es no haber empezado; paciencia de piedra es firme, incansable.',
      { hint: 'Piensa en qué momento del día o en qué cualidad hace pensar la imagen.' }),
    play('talla-idea', '¿Qué quiere decir «las montañas son un abrazo oscuro»? Pon cada versión en su talla.', { doc: MADRUGADA, p: 1, rot: ['al pie de la letra', 'justa', 'dice de más'], fichas: ['Las montañas tienen brazos.', 'Rodean la ciudad, todavía en sombra.', 'Nunca dejan salir a nadie de la ciudad.'], va: [0, 1, 2],
      mira: ['¿Alguien lo creería tal cual?', 'Mira «que la rodean».', '¿Dónde dice que no dejan salir?'], luz: [[1, 'Las montañas que la rodean son un abrazo oscuro']], bien: 'La imagen se traduce sin agregarle.' },
      'Tener brazos es leerla al pie de la letra; «nunca dejan salir» agrega. Rodean la ciudad y aún está oscuro.',
      { hint: 'Un abrazo rodea; «oscuro» dice la hora. No hace falta más.' }),
    play('genero-o-cita', '¿Hay personificación?', { rot: ['sí', 'no'], doc: MADRUGADA, fichas: ['El viento golpeaba con rabia.', 'La casa era grande y vieja.', 'La nevera ronca.', 'Corrió como un rayo.'], va: [0, 1, 0, 1],
      mira: ['¿Quién siente rabia?', '¿Hay algo humano ahí?', '¿Quién ronca?', '¿Se le da algo humano a una cosa, o se compara?'], bien: 'Rasgos humanos a lo que no lo es.' },
      'La rabia y roncar son de personas. «Grande y vieja» describe y «como un rayo» compara.',
      { hint: 'Busca una acción o un sentimiento humano puesto en una cosa.' }),
    play('signo-oficio', 'Ata cada oficio al signo que lo hace.', { doc: MADRUGADA, texto: 'Nadie habla mucho a esa hora|:| las palabras también están dormidas. El metro|,| ese gusano de acero, empieza a tragarse a la gente|.|', tarjetas: ['anuncia por qué', 'abre otro nombre para lo mismo'], va: [0, 1],
      mira: ['Busca el signo después del cual se da una razón.', 'Busca el signo que abre una metáfora.'], bien: 'La coma abrió una metáfora.' },
      'Los dos puntos anuncian por qué nadie habla. La coma abre «ese gusano de acero», otro nombre del metro.',
      { hint: 'Mira qué viene después de cada signo: ¿una razón o un nombre?' }),
    play('ordena-texto', 'Se desordenó la crónica. La primera tira está en su puesto: sigue el reloj.', { doc: { title: MADRUGADA.title, ficha: MADRUGADA.ficha }, fija: 1, ini: [0, 3, 2, 4, 1], tiras: ['A las cinco de la mañana, Medellín todavía no se ha puesto los zapatos.', 'Nadie habla mucho a esa hora: las palabras también están dormidas, y los saludos se hacen con la cabeza, antes de que salga el sol.', 'A las seis, el sol asoma por el oriente y la ciudad empieza a desperezarse.', 'A las siete ya no queda nada de aquella ciudad en voz baja.', 'Pero quien vio la ciudad a las cinco sabe que ella también tiene un rato de silencio, y que lo guarda solo para los que madrugan.'],
      mira: ['', '«A esa hora» ¿a cuál?', 'Aquí el sol ya asoma: ¿qué se cuenta antes?', '«Aquella ciudad» ya se describió.', 'Vuelve a las cinco después de contarlo todo.'], bien: 'Cinco, seis, siete y el secreto.' },
      'Las cinco, lo que pasa «a esa hora», las seis, las siete y el cierre que vuelve a las cinco.',
      { hint: 'Sigue las horas y mira si ya salió el sol. El «Pero» cierra.' }),
    play('tacha-resumen', 'Tacha las tres oraciones que no hacen falta para entender la crónica.', { doc: MADRUGADA, n: 3, lineas: ['A las cinco la ciudad calla y solo la recorren los que madrugan.', 'Un perro cruza la avenida.', 'Con el sol despierta y a las siete es puro ruido.', 'Las palomas ocupan sus puestos.', 'Ese silencio es un secreto de los madrugadores.', 'El río se ve de plata.'], va: [1, 3, 5],
      mira: { 0: 'Es el comienzo de todo.', 2: 'Es el cambio.', 4: 'Es lo que la crónica quiere decir.' }, bien: 'Silencio, ruido y secreto.' },
      'El perro, las palomas y el río pintan cada hora. Quedan el silencio, el ruido y el secreto.',
      { hint: 'Las imágenes hacen ver; el resumen guarda qué cambia y a dónde llega.' }),
  ]);

  // ---------------- Lección 2 · Ironía ----------------
  setLesson('pu-lf-2', [
    play('antes-de-leer', 'El texto está tapado. Con sus bordes, completa la apuesta. Sobran fichas.', { doc: TRANCON, frase: 'Es [0] sobre [1], escrita para [2].', rot: ['¿qué género?', '¿qué tema?', '¿para qué?'], fichas: ['una columna de humor', 'el trancón', 'criticar al revés', 'un manual', 'los carros nuevos', 'dar un premio'], va: [0, 1, 2, null, null, null],
      mira: ['Está en uno de los bordes.', 'Está en el título.', '¿Alguien elogiaría eso en serio?', 'Los bordes nombran otra clase de texto.', 'El título nombra otra cosa.', 'Un elogio en una columna de humor no premia.'], luz: [[1, 'una institución que no recibe el reconocimiento que merece'], [1, 'ni el colegio fue nunca tan puntual']], bien: 'Elogiar un trancón: la ironía está en el título.' },
      'Una columna de humor que «elogia» el trancón: se espera una crítica dicha al revés.',
      { hint: 'El género está en la ficha; y pregúntate si un trancón se puede elogiar en serio.' }),
    play('pinta-voces', '¿Lo dice en serio o con ironía?', { doc: TRANCON, plumas: ['con ironía', 'en serio'], lineas: ['Las autoridades, sabias como siempre.', 'Llevan quince años estudiando la ampliación.', '¿Qué más se le puede pedir a una vía?', 'Cada año se venden más carros.', 'Están aprovechando al máximo su vida.'], va: [0, 1, 0, 1, 0],
      mira: ['¿Los hechos muestran que sean sabias?', '¿Se puede comprobar?', '¿De verdad cree que no le falta nada?', '¿Se puede comprobar?', '¿Se aprovecha la vida en un trancón?'], bien: 'La ironía choca con los hechos.' },
      'Los quince años y los carros son datos. «Sabias», «qué más se le puede pedir» y «aprovechando» chocan con lo que pasa.',
      { hint: 'Compara cada frase con los hechos que cuenta el texto: ¿encaja o choca?' }),
    play('pista-tipo', 'Ata lo que el autor **piensa** a lo que **dice**.', { doc: TRANCON, lineas: ['Construirla de afán sería un error imperdonable.', 'Respire hondo el aire fresco del tubo de escape.', 'Ni el colegio fue nunca tan puntual.', 'Allá ellos, que se lo pierden.'], tarjetas: ['se han demorado demasiado', 'el aire está sucio', 'el trancón no falla un solo día', 'quienes se quejan tienen razón'], va: [0, 1, 2, 3],
      mira: ['¿Cuál finge temer la prisa?', '¿Cuál llama bueno a algo que hace daño?', '¿Cuál alaba que algo malo se repita?', '¿Cuál se burla de los que protestan?'], bien: 'Debajo del elogio está lo que piensa.' },
      'Temer la prisa dice que tardan; el aire «fresco», que está sucio; lo puntual, que nunca falla; y «se lo pierden», que tienen razón.',
      { hint: 'Dale la vuelta a cada frase y mira qué crítica queda.' }),
    play('genero-o-cita', '¿Ironía evidente (dice lo contrario de un hecho) o **sutil** (un tono que no va con el asunto)?', { rot: ['evidente', 'sutil'], doc: TRANCON, fichas: ['«Qué fresco», con cuarenta grados.', 'Inauguró, con discurso y cinta, una caneca.', '«Excelente servicio», tras dos horas de fila.', 'Firmó el recibo como quien firma la paz.'], va: [0, 1, 0, 1],
      mira: ['¿Hay un hecho que la contradice de frente?', '¿Hay un hecho en contra o un tono demasiado solemne?', '¿Hay un hecho que la contradice de frente?', '¿Hay un hecho en contra o una comparación burlona?'], bien: 'La sutil no miente: exagera el tono.' },
      'El calor y la fila contradicen de frente. La cinta para una caneca y el recibo firmado como la paz no dicen lo contrario de nada: ponen un tono que no va.',
      { hint: 'Busca si hay un hecho que desmienta la frase. Si no, mira el tono o la comparación.' }),
    play('balanza-tesis', 'La tesis **escondida**: el trancón es un problema que no han querido resolver. ¿Qué hace cada dato?', { doc: TRANCON, tesis: 'Es un problema que no han querido resolver', fichas: ['Llevan quince años estudiando la vía.', 'Pasan más tiempo en el carro que con sus hijos.', 'Ampliaron la vía y ya no hay trancón.', 'Hay una valla de colchones.'], va: [0, 0, 1, 2],
      mira: ['Si no la hacen, ¿la tesis gana o pierde?', 'Si hace daño, ¿la tesis gana o pierde?', 'Si lo resolvieron, ¿la tesis gana o pierde?', '¿La valla da o quita razones?'], bien: 'La tesis estaba detrás del elogio.' },
      'La demora y el daño la apoyan; haberlo resuelto la tumbaría; la valla es un detalle.',
      { hint: 'Pesa contra la tesis de verdad, no contra el elogio.' }),
    play('comprueba-apuesta', 'Subraya en el párrafo 4 la oración que mejor prueba esta conclusión.', { doc: TRANCON, nums: [4], n: 1, apuesta: 'El autor se burla de lo que tardan en decidir.', va: ['4.1'],
      mira: { '4.0': 'Se burla de ellas, pero no dice cuánto tardan.', '4.2': 'Finge temer la prisa; no dice cuánto llevan.', '4.3': 'Habla de los carros y del tamaño de la vía.' }, bien: 'Quince y quince más: ahí está la burla.' },
      '«Llevan quince años… y es de esperar que la sigan estudiando quince más»: cuenta la demora y se burla.',
      { hint: 'Busca la oración con el tiempo que llevan.' }),
    play('cambia-palabra', 'Pon en cada hueco lo que significa la palabra. Sobran dos.', { doc: TRANCON, frases: [[1, 'que nos regala, cada día, hora y media de reflexión ', 'obligatoria', '.'], [4, 'Construirla de afán sería, como todo el mundo sabe, un error ', 'imperdonable', '.']], fichas: ['que no se puede evitar', 'muy grave', 'voluntaria', 'pequeño'], va: [0, 1, null, null],
      mira: ['¿Alguien elige quedarse en un trancón?', '¿Qué clase de error no se perdona?', 'Nadie eligió el trancón: ¿algo ahí es voluntario?', 'Un error pequeño sí se perdona.'], bien: '«Regala» y «obligatoria» chocan: ahí está la ironía.' },
      'Obligatoria es que no se puede evitar; imperdonable, muy grave. La ironía está en «regalar» algo obligatorio.',
      { hint: 'Primero el significado de la palabra; después nota con cuál otra choca.' }),
    play('signo-oficio', 'Ata cada oficio al signo que lo hace.', { doc: TRANCON, texto: '|¿Qué más se le puede pedir a una vía?| Las autoridades|, sabias como siempre,| han decidido proteger esta tradición|.|', tarjetas: ['pregunta sin esperar respuesta', 'mete un elogio irónico'], va: [0, 1],
      mira: ['Busca dónde se finge preguntar.', 'Busca dónde se mete algo que se podría quitar.'], bien: 'Retórica e inciso: dos maneras de ironizar.' },
      'La pregunta es retórica: finge admiración. Y entre las comas va el inciso «sabias como siempre».',
      { hint: 'Una parte parece pedir algo y la otra se puede quitar sin dañar la oración.' }),
  ]);

  // ---------------- Evaluación: formato real, texto nuevo ----------------
  const ABUELO = {
    id: 'lec-abuelo-rio', title: 'Mi abuelo y el río',
    paras: [
      'Mi abuelo tenía las manos como raíces: anchas, torcidas y llenas de tierra aunque se las lavara. Decía que el río Cauca era un señor de mal genio que no avisaba antes de crecer, y que había que hablarle con respeto.',
      'Cuando construyeron la represa, un funcionario vino a explicarnos que el río ahora sería «más ordenado». Mi abuelo lo escuchó con atención y le dio las gracias: «Qué bueno, doctor. A ver si ahora los peces también aprenden a hacer fila».',
      'El folleto que repartió la empresa ese mismo día prometía «un río al servicio del progreso» y traía una foto del embalse al atardecer, con dos garzas muy bien ubicadas. Explicaba, con la seriedad de un manual de instrucciones, que el caudal sería «estable» todo el año y que los pescadores podrían aprovechar los cursos de turismo que se dictarían en la cabecera municipal, a dos horas en chiva.',
      'Ese año pescó tan poco que, según él, los pescados venían a contarle chistes de lo vacía que estaba la canoa. Mi abuela, que no perdía ocasión, le decía que por lo menos ahora llegaba temprano a almorzar. Él se reía, pero se quedaba mirando el agua quieta como quien espera una visita que no llega.',
      'Hoy el embalse sale en las postales del departamento, y los turistas se toman fotos en el mirador con las garzas de verdad, que son menos puntuales que las del folleto. Mi abuelo no volvió a hablarle al río; decía que ya no tenía con quién discutir. Yo voy de vez en cuando y le hablo por él, con el respeto que me enseñó, aunque no sé si este río nuevo todavía entiende.',
    ],
  };
  const Q = (q, options, answer, explain, hint) => play('pregunta-examen', 'Pregunta del examen', { doc: ABUELO, q, options, answer }, explain, { hint, kind: 'Comprensión lectora' });
  setExam('pu-figurado', 'Evaluación · Lenguaje figurado', [
    ['pu-lf-1', 'La comparación une dos cosas con «como»; la metáfora las identifica sin «como».',
      Q('La expresión «las manos como raíces» es:', ['una ironía', 'una hipérbole', 'una comparación', 'una personificación'], 2,
        'Une las manos y las raíces con «como»: es una comparación.',
        '¿Hay alguna palabra que una las dos cosas?')],
    ['pu-lf-1', 'La personificación da rasgos humanos a lo que no es humano.',
      Q('Decir que el río «era un señor de mal genio» es una figura que:', ['exagera el tamaño del río', 'le da rasgos humanos al río', 'dice lo contrario de lo que se piensa', 'compara el río con una raíz'], 1,
        'Tener mal genio y no avisar son rasgos de una persona: el río está personificado.',
        'Pregúntate quién puede tener mal genio.')],
    ['pu-lf-1', 'Una hipérbole exagera para decir algo con fuerza; se lee por su sentido.',
      Q('La frase «los pescados venían a contarle chistes de lo vacía que estaba la canoa» quiere decir que:', ['los peces hablaban', 'la canoa estaba rota', 'el abuelo contaba chistes', 'pescó muy poco'], 3,
        'La exageración humorística dice que la canoa estaba casi vacía: pescó muy poco ese año.',
        'No la leas al pie de la letra: ¿qué quiere mostrar la exageración?')],
    ['pu-lf-1', 'Una personificación les da rasgos humanos a las cosas; también puede mostrar el cariño del narrador.',
      Q('En «no sé si este río nuevo todavía entiende» (párrafo 5), el narrador:', ['sigue tratando al río como a una persona, igual que su abuelo', 'cree que el embalse ya no tiene agua suficiente para los peces', 'compara el río de antes con una canoa vacía y quieta', 'se burla con cariño de la costumbre de su abuelo de hablarle al río'], 0,
        'Dice que el río «entiende» y que le habla con respeto, como su abuelo: es una personificación que continúa la del párrafo 1. No se burla: hace lo mismo que él.',
        'Pregúntate quién puede «entender», y qué hace el narrador cuando va al río.')],
    ['pu-lf-2', 'La ironía sutil no contradice un hecho: se nota en un detalle que sobra o en un tono solemne para algo pequeño.',
      Q('La frase «con dos garzas muy bien ubicadas» (párrafo 3) sugiere que el narrador:', ['desconfía de una foto demasiado arreglada para vender la represa', 'admira lo bien tomada que quedó la foto del folleto de la empresa', 'sabe mucho de las aves que viven cerca del embalse', 'cree que las garzas volvieron al río gracias a la nueva represa'], 0,
        'Nadie dice que la foto sea falsa, pero «muy bien ubicadas» toma distancia: las garzas parecen puestas para la foto. Es una ironía sutil, de registro, que el párrafo 5 confirma con las garzas «menos puntuales que las del folleto».',
        'Si solo quisiera describir la foto, ¿haría falta decir que las garzas estaban «muy bien ubicadas»?')],
    ['pu-lf-2', 'Un dato puesto al final, sin comentario, también puede ser irónico.',
      Q('Los cursos de turismo «en la cabecera municipal, a dos horas en chiva» muestran que el narrador piensa que:', ['la oferta de la empresa estaba lejos de servirles a los pescadores', 'los pescadores debían aprender turismo para no quedarse sin oficio', 'la chiva era el mejor transporte para llegar a la cabecera', 'la empresa se preocupó de verdad por el futuro de los pescadores'], 0,
        'No dice que los cursos sean inútiles: lo deja ver con el dato del final, dos horas en chiva para quien vivía de pescar en el río. Esa distancia es la ironía.',
        'Fíjate en el dato que el narrador agrega después de la coma. ¿Por qué lo pondría?')],
    ['pu-lf-2', 'La ironía dice lo contrario de lo que se piensa; los hechos la delatan.',
      Q('Cuando el abuelo dice «Qué bueno, doctor», su intención es:', ['agradecer de corazón la explicación del funcionario', 'burlarse con ironía de la promesa del funcionario', 'pedir un favor para la familia de pescadores', 'felicitar al funcionario por la obra terminada'], 1,
        'Enseguida dice que los peces tendrán que «hacer fila»: se burla de la idea de un río «ordenado».',
        'Lee lo que el abuelo dice justo después del «Qué bueno».')],
    ['pu-lf-2', 'Las comillas pueden marcar distancia frente a la palabra de otro.',
      Q('Las comillas en «más ordenado» indican que el narrador:', ['toma distancia de la palabra del funcionario', 'cita una frase que repetía siempre su abuelo', 'marca el título oficial del proyecto de la represa', 'destaca una palabra técnica que no conocía'], 0,
        'Son las palabras del funcionario, y el narrador las cita con distancia, porque el resultado fue que el abuelo casi no pescó.',
        'Pregúntate de quién son esas palabras y si el narrador está de acuerdo con ellas.')],
    ['pu-lf-2', 'La ironía se reconoce cuando lo que se dice choca con lo que pasa.',
      Q('Lo que delata la ironía del abuelo es que:', ['el funcionario era doctor y sabía mucho de ríos y represas', 'el río era tan grande que nadie podía ordenarlo de verdad', 'los peces no pueden hacer fila, y después casi no pescó', 'el abuelo era amable con todos los que venían a la vereda'], 2,
        'La imagen absurda de los peces en fila y la pesca que se acabó muestran que el «Qué bueno» no era sincero.',
        'Busca el hecho que contradice el agradecimiento del abuelo.')],
  ]);
});
;
//#archivo js/courses/preuda-lectura-juegos.js
// Preuniversitario UdeA · Comprensión lectora con textos de verdad (spec 2026-11-19-preuda-lectura-textos). Va después de
// preuda-lectura.js y de los preuda-l-<mundo>.js: en cada mundo terminado, cada lección pasa a tener 7 juegos distintos sobre un
// mismo texto, y el mundo una evaluación en formato real (pregunta-examen). PU_LEC_HECHOS lista los mundos terminados: la prueba
// tests/preuda-lectura.test.js les exige el estándar.
const PU_LEC_HECHOS = [];
// Mundos con explicación interactiva y ejercicios sobre la hoja (spec 2026-11-24-lectura-explora; tests/lectura-explora.test.js).
const PU_LEC_EXPLORA = ['pu-estrategias', 'pu-tipos', 'pu-explicita', 'pu-inferencia', 'pu-vocabulario', 'pu-aplicacion', 'pu-fuentes', 'pu-conectores', 'pu-argumentacion', 'pu-dos-textos', 'pu-referencia', 'pu-figurado'];
(() => {
  const lessons = PU_LECTURA.flatMap(u => u.lessons);
  const L = id => { const l = lessons.find(l => l.id === id); if (!l) throw new Error(`no existe ${id}`); return l; };
  // La guía se dibuja sobre el lienzo solo en los juegos de p5; estos son HTML y usan la tarjeta «Cómo se juega».
  const setLesson = (id, list) => { L(id).ex = list; };
  // Evaluación del mundo: [lección, nota de repaso, ejercicio]. Formato real: tiempo del examen (2 min 15 s por pregunta).
  const setExam = (world, title, items) => {
    const u = PU_LECTURA.find(u => u.world === world), order = u.lessons.map(l => l.id);
    u.exam = { id: `exam-${world}`, title, minutes: 0, items: items.map(([lesson, review, ex]) => ({ lesson, review, ex: { ...ex, exam: true } })) };
    u.exam.items.sort((a, b) => order.indexOf(a.lesson) - order.indexOf(b.lesson));
    u.exam.minutes = Math.max(8, Math.ceil(u.exam.items.length * 2.25));
    PU_LEC_HECHOS.push(world);
  };
  PU_LEC_JUEGOS.forEach(f => f({ L, setLesson, setExam }));
})();
;
//#archivo js/courses/preuda.js
// Curso Preuniversitario UdeA (spec 2026-11-18-curso-preuda): preuniversitario para el examen de admisión, con dos componentes que
// se estudian por separado: Razonamiento lógico (js/courses/preuda-razonamiento.js) y Comprensión lectora
// (js/courses/preuda-lectura.js). Cada unidad es un mundo con `block`; `blocks` da el nombre y la descripción de cada
// componente, que el mapa muestra como encabezado. Nace en borrador (js/cuenta.js): se habilita tras revisión docente.

const COURSE_PREUDA = {
  id: 'preuda', level: 'Admisión', name: 'Preuniversitario UdeA', icon: 'pU', color: '#a3e635',
  tagline: 'El examen de admisión: razonamiento lógico y comprensión lectora.',
  blocks: [
    { id: 'razonamiento', name: 'Razonamiento lógico', desc: '40 preguntas sin calculadora · la mitad del puntaje' },
    { id: 'lectura', name: 'Comprensión lectora', desc: '40 preguntas sobre dos textos largos · la otra mitad' },
  ],
  units: [...PU_RAZONAMIENTO, ...PU_LECTURA],
};
;
//#archivo js/courses/preicfes-base.js
// Curso Preicfes Saber 11 (spec 2026-11-20-curso-preicfes): ayudantes comunes. Cada mundo vive en su archivo
// js/courses/preicfes-<área>-<mundo>.js y hace PI_MUNDOS.push(ICF.mundo(…)); js/courses/preicfes.js (después de data.js) arma el
// curso en el orden de los componentes. PI_HECHOS lista los mundos terminados (con el estándar de la spec y su evaluación).
const PI_MUNDOS = [];
const PI_HECHOS = [];
const PI_BLOCKS = [
  { id: 'matematicas', name: 'Matemáticas', desc: '50 preguntas · datos, geometría, álgebra y finanzas' },
  { id: 'lectura', name: 'Lectura Crítica', desc: '41 preguntas · textos continuos y discontinuos' },
  { id: 'sociales', name: 'Sociales y Ciudadanas', desc: '50 preguntas · Constitución, historia y ciudadanía' },
  { id: 'ciencias', name: 'Ciencias Naturales', desc: '58 preguntas · biología, química, física e indagación' },
  { id: 'ingles', name: 'Inglés', desc: '55 preguntas · siete partes, del nivel A1 al B1' },
];
const ICF = (() => {
  const KIND = { matematicas: 'Matemáticas', lectura: 'Lectura Crítica', sociales: 'Sociales y Ciudadanas', ciencias: 'Ciencias Naturales', ingles: 'Inglés' };
  // Zona de examen (js/games/examen-kit.js). En `err` la corrección buena va primero en `fixes`: el juego las revuelve.
  const sol = (q, lines, extra, explain, hint) => play('completa-solucion', 'Completa la solución: arrastra cada ficha a su hueco.', { q, lines, extra }, explain, { hint });
  const err = (q, steps, wrong, fixes, explain, hint) => play('caza-error', 'Encuentra el paso equivocado y corrígelo.', { q, steps, wrong, fixes, fix: 0 }, explain, { hint });
  const opc = (q, options, answer, explain, hint) => play('opcion-examen', 'Así sale en el examen.', { q, options, answer }, explain, { hint });
  // Pregunta A–D sobre un texto (evaluaciones de Lectura, Sociales e Inglés).
  const preg = (doc, block) => (q, options, answer, explain, hint) => play('pregunta-examen', 'Pregunta del examen', { doc, q, options, answer }, explain, { hint, kind: KIND[block] });
  // Ejercicios con escena (los del Preuniversitario, hoja-kit.js y graficas-escena.js): x(juego, enunciado, datos, explicación, pista).
  const x = (game, q, params, explain, hint) => play(game, q, params, explain, { hint });
  // Cada ficha, tarjeta o línea se escribe junto con su lugar y su aviso: [texto, va, aviso]. S: lo que se marca y el aviso de lo demás.
  const lista = k => (...l) => ({ [k]: l.map(q => q[0]), va: l.map(q => q[1]), mira: l.map(q => q[2]) });
  const F = lista('fichas'), T = lista('tarjetas'), P = lista('lineas');
  const S = (va, mira) => ({ va, n: va.length, mira });
  // Escenas de respaldo por si la explicación no carga: [título, texto].
  const guion = (...l) => l.map(([title, text]) => sc(7, text, { title }));
  const leccion = (id, title, scenes, ex) => ({ id, title, clip: { scenes }, ex });
  // Mundo con su evaluación: items = [[lección, nota de repaso, ejercicio]]. Tiempo: 1.5 min por juego; 2.25 por pregunta de lectura.
  const mundo = (world, title, block, lessons, items) => {
    const order = lessons.map(l => l.id);
    const exam = { id: `exam-${world}`, title: `Evaluación · ${title}`, minutes: 0, items: items.map(([lesson, review, ex]) => ({ lesson, review,
      ex: { ...ex, kind: ex.kind || KIND[block], canvasGuide: true, exam: true, params: { ...ex.params, autoDemo: false } } })) };
    exam.items.sort((a, b) => order.indexOf(a.lesson) - order.indexOf(b.lesson));
    exam.minutes = Math.max(8, Math.ceil(exam.items.length * (exam.items.every(it => it.ex.game === 'pregunta-examen') ? 2.25 : 1.5)));
    PI_HECHOS.push(world);
    return { world, title, block, lessons, exam };
  };
  return { guion, sol, err, opc, preg, x, F, T, P, S, leccion, mundo, KIND };
})();
;
//#archivo js/courses/preicfes-temario.js
// Preicfes Saber 11 · temario completo (spec 2026-11-25-preicfes-estructura): los mundos y lecciones de cada componente, en el orden
// en que se estudian. Sale de los marcos de referencia, las infografías y los niveles de desempeño del examen, y de lo que más se
// pregunta en los cuadernillos. Un mundo que aún no tiene su archivo sale en el mapa como «En preparación» (COURSE_PREICFES.soon).
// [id, nombre, [lecciones], qué practica del examen]
const PI_TEMARIO = {
  matematicas: [
    ['icf-ma-base', 'Operar sin Miedo', ['Enteros: deber y tener', 'Fracciones con barras', 'Decimales y el porcentaje como factor', 'Orden de operaciones y despeje'], 'álgebra y cálculo'],
    ['icf-ma-proporcion', 'Proporciones y Porcentajes', ['Razones y escalas', 'Porcentajes y cambios', 'Regla de tres directa e inversa', 'Tasas: velocidad, precio y moneda'], 'Álgebra y cálculo'],
    ['icf-ma-datos', 'Datos y Gráficas', ['Leer tablas y gráficas', 'Promedio, mediana y moda', 'Muestras y conclusiones'], 'Estadística'],
    ['icf-ma-azar', 'Conteo y Probabilidad', ['Sumar o multiplicar casos', 'Permutaciones y combinaciones', 'Probabilidad simple', 'Tablas y eventos dependientes'], 'Estadística'],
    ['icf-ma-potencias', 'Potencias, Raíces y Plano', ['Cuadrado y raíz cuadrada', 'Potencias de diez', 'El plano cartesiano'], 'álgebra y geometría'],
    ['icf-ma-medida', 'Áreas y Volúmenes', ['Perímetro y área', 'Figuras compuestas y círculos', 'Volumen y capacidad'], 'Geometría'],
    ['icf-ma-lineal', 'Funciones Lineales', ['Pendiente como razón de cambio', 'De la situación a la ecuación', 'Comparar planes'], 'Álgebra y cálculo'],
    ['icf-ma-forma', 'Triángulos y Semejanza', ['Ángulos y desigualdad triangular', 'Pitágoras', 'Tales y semejanza', 'Razones trigonométricas'], 'Geometría'],
    ['icf-ma-ecuaciones', 'Ecuaciones en Contexto', ['Plantear ecuaciones', 'Expresiones algebraicas', 'Sistemas', 'Desigualdades'], 'Álgebra y cálculo'],
    ['icf-ma-argumenta', 'Validar Procedimientos', ['¿Es correcto el razonamiento?', 'Contraejemplos', '¿Alcanza la información?'], 'Argumentación'],
    ['icf-ma-finanzas', 'Dinero y Créditos', ['Interés simple y compuesto', 'Cuotas, IVA y descuentos'], 'Álgebra y cálculo'],
    ['icf-ma-dispersion', 'Dispersión y Comparación', ['Rango, varianza y desviación', 'Percentiles y cajas', 'Correlación'], 'Estadística'],
    ['icf-ma-curvas', 'Funciones que Curvan', ['Cuadráticas: trayectorias y máximos', 'Exponenciales y logarítmicas', 'Trigonométricas y periódicas', 'Dominio, rango y cortes'], 'Álgebra y cálculo'],
    ['icf-ma-espacio', 'Movimientos y Vistas', ['Traslación, rotación, reflexión y homotecia', 'Vistas y desarrollos planos', 'Coordenadas cartesianas, polares y en 3D'], 'Geometría'],
    ['icf-ma-numeros', 'Números y Sucesiones', ['Fracciones, decimales y notación científica', 'Conjuntos y diagramas', 'Sucesiones y sus límites'], 'Álgebra y cálculo'],
  ],
  lectura: [
    ['icf-lc-bases', 'Leer por Partes', ['Tema e idea principal', 'Palabras que no conozco', 'Conectores básicos', 'Un texto largo, párrafo a párrafo'], 'contenidos locales'],
    ['icf-lc-literal', 'Lo que Dice el Texto', ['Datos e ideas del texto', 'Palabras y referencias'], 'Contenidos locales'],
    ['icf-lc-estructura', 'Cómo se Arma un Texto', ['Función de cada párrafo', 'Conectores y relaciones', 'Voces del texto'], 'Sentido global'],
    ['icf-lc-inferir', 'Leer entre Líneas', ['Deducir con pistas', 'Para qué se escribió', 'Hecho y opinión'], 'sentido global'],
    ['icf-lc-discontinuo', 'Textos Discontinuos', ['Infografías, tablas y etiquetas', 'Cómics y caricaturas', 'Textos que mezclan formatos'], 'Sentido global'],
    ['icf-lc-literario', 'Textos Literarios', ['Narrador y personajes', 'Figuras y sentido', 'Poemas y canciones'], 'Sentido global'],
    ['icf-lc-argumento', 'Tesis y Argumentos', ['Tesis y razones', 'Fortalecer y debilitar'], 'Sentido global'],
    ['icf-lc-evalua', 'Evaluar un Texto', ['Supuestos e intención', 'Validez de un enunciado', 'Valores y visión del mundo'], 'Reflexionar y evaluar'],
    ['icf-lc-filosofico', 'Textos Filosóficos', ['La pregunta del filósofo', 'Conceptos y ejemplos'], 'Sentido global'],
    ['icf-lc-comparar', 'Comparar Textos', ['Dos textos, un tema', 'Posturas que se cruzan'], 'Reflexionar y evaluar'],
  ],
  sociales: [
    ['icf-sc-bases', 'Tiempo, Mapa y Estado', ['Siglos, décadas y líneas de tiempo', 'El mapa de Colombia', 'Norma, autoridad y Estado'], 'pensamiento social'],
    ['icf-sc-constitucion', 'Constitución y Estado', ['Estado social de derecho y ramas del poder', 'Derechos y mecanismos de protección'], 'Pensamiento social'],
    ['icf-sc-ciudadania', 'Derechos, Deberes y Diversidad', ['Derecho, deber o favor', 'El Estado completo: niveles, cortes y Registraduría', 'Un país diverso'], 'pensamiento social'],
    ['icf-sc-participacion', 'Participación y Control', ['Voto y mecanismos de participación', 'Organismos de control', 'Reformar la Constitución'], 'Pensamiento social'],
    ['icf-sc-modelos', 'Modelos para Decidir', ['Conceptos básicos', 'Modelos y decisiones públicas'], 'Pensamiento reflexivo y sistémico'],
    ['icf-sc-geografia', 'Territorio y Ambiente', ['Regiones, mapas y población', 'Recursos, ambiente y desarrollo'], 'Pensamiento social'],
    ['icf-sc-economia', 'Economía y Globalización', ['Mercado, precios e impuestos', 'Inflación, desempleo y pobreza', 'Globalización'], 'Pensamiento social'],
    ['icf-sc-historia', 'Historia de Colombia', ['De la Colonia a la República', 'Siglo XIX', 'Siglo XX y conflicto armado'], 'Pensamiento social'],
    ['icf-sc-mundo', 'Historia del Mundo', ['Revoluciones y democracia', 'Guerras y Guerra Fría', 'Descolonización y movimientos sociales'], 'Pensamiento social'],
    ['icf-sc-perspectivas', 'Perspectivas e Intereses', ['Actores de un conflicto', 'Cosmovisiones y prejuicios', 'Soluciones y quién las acepta'], 'Interpretación y análisis de perspectivas'],
    ['icf-sc-fuentes', 'Fuentes y Argumentos', ['Leer una fuente en su contexto', 'Qué prueba y qué no una fuente', 'Caricaturas y discursos'], 'Interpretación y análisis de perspectivas'],
    ['icf-sc-sistemico', 'Problemas Complejos', ['Causas y consecuencias', 'Dimensiones en choque', 'Efectos de una intervención'], 'Pensamiento reflexivo y sistémico'],
  ],
  ciencias: [
    ['icf-cn-medir', 'Medir y Leer Datos', ['Unidades y prefijos', 'Masa, volumen y peso', 'Gráficas de dos ejes', 'Directa, inversa y al cuadrado'], 'indagación'],
    ['icf-cn-indaga', 'Indagación Científica', ['Preguntas, variables y control', 'Datos y conclusiones'], 'Indagación'],
    ['icf-cn-particulas', 'De Qué Está Hecho Todo', ['Átomo y molécula', 'Elemento, compuesto y mezcla', 'Calor y temperatura en las partículas'], 'químico'],
    ['icf-cn-materia', 'Materia y Mezclas', ['Estados y propiedades', 'Mezclas y separación', 'Solubilidad'], 'Químico'],
    ['icf-cn-movimiento', 'Movimiento y Fuerzas', ['Posición, velocidad y aceleración', 'Fuerzas y equilibrio', 'Gravedad'], 'Físico'],
    ['icf-cn-atomo', 'Átomo y Enlaces', ['El átomo y la tabla periódica', 'Tipos de enlace'], 'Químico'],
    ['icf-cn-energia', 'Energía y Calor', ['Energía mecánica', 'Calor y temperatura'], 'Físico'],
    ['icf-cn-celula', 'Célula y Organismos', ['Célula y transporte', 'Sistemas del cuerpo y homeostasis', 'Del ADN a la proteína'], 'Biológico'],
    ['icf-cn-reacciones', 'Reacciones y Cantidades', ['Reacciones y conservación', 'Estequiometría', 'Ácidos, bases y pH'], 'Químico'],
    ['icf-cn-ecosistemas', 'Ecosistemas y Energía', ['Cadenas y pirámides tróficas', 'Ciclos de la materia', 'Relaciones entre especies'], 'Biológico'],
    ['icf-cn-gases', 'Gases y Disoluciones', ['Leyes de los gases', 'Concentración'], 'Químico'],
    ['icf-cn-herencia', 'Herencia y Evolución', ['Genes y cruces', 'Reproducción', 'Selección natural'], 'Biológico'],
    ['icf-cn-ondas', 'Ondas, Luz y Sonido', ['Frecuencia y longitud', 'Reflexión y refracción'], 'Físico'],
    ['icf-cn-electrico', 'Electricidad y Magnetismo', ['Circuitos', 'Cargas e imanes'], 'Físico'],
    ['icf-cn-cts', 'Ciencia y Sociedad', ['Salud y tecnología', 'Recursos y ambiente', 'Decisiones con evidencia'], 'CTS'],
  ],
  ingles: [
    ['icf-en-base', 'Primeros Pasos', ['I am, you are', 'Numbers, time and days', 'My world', "Do it, don't do it"], 'Pre A1'],
    ['icf-en-avisos', 'Avisos y Vocabulario', ['Signs and notices', 'Words and meanings'], 'Partes 1 y 2 · Pre A1 y A1'],
    ['icf-en-verbos', 'El Verbo Paso a Paso', ['Every day', 'Right now', 'Yesterday'], 'A1'],
    ['icf-en-gramatica', 'Gramática en Contexto', ['Verbs and tenses', 'Small words that matter', 'Comparing things'], 'Parte 4 · A1 y A2'],
    ['icf-en-dialogos', 'Conversaciones Cortas', ['Everyday replies', 'Polite answers', 'Feelings and plans'], 'Parte 3 · Pre A1 a A2'],
    ['icf-en-corto', 'Textos Cortos', ['Short messages', 'What the text says'], 'Parte 5 · A2'],
    ['icf-en-vocabulario', 'Palabras en Contexto', ['Choosing the right word', 'Word families and connectors'], 'Parte 7 · A2 y B1'],
    ['icf-en-largo', 'Textos Largos', ['Main idea and details', 'The writer and the reader'], 'Parte 6 · B1'],
    ['icf-en-inferencia', 'Inferir y Opinar', ['Reading between the lines', 'Opinions and facts'], 'Partes 5 y 6 · B1'],
  ],
};
// Mundos que faltan por escribir, con la forma que usa el mapa.
// `antes`: el primer mundo hecho que le sigue en la ruta (los mundos de base van antes de lo publicado).
const piPendientes = hechos => Object.entries(PI_TEMARIO).flatMap(([block, l]) => l.map((t, i) => [t, i]).filter(([[w]]) => !hechos.some(u => u.world === w))
  .map(([[world, title, lessons, area], i]) => ({ block, world, title, lessons, area, antes: l.slice(i + 1).find(([w]) => hechos.some(u => u.world === w))?.[1] || null })));
;
//#archivo js/courses/preicfes-ma-base.js
// Preicfes · Matemáticas · mundo base «Operar sin Miedo» (spec 2026-11-30-preicfes-ma-base): el primero de la ruta, para un
// estudiante de nivel muy bajo. Enteros, fracciones, decimales y porcentaje como factor, orden de operaciones y despeje. Siete juegos
// de concepto por lección (los cinco primeros quedan en la lección), uno en movimiento y la zona de examen. Números y contextos propios.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, sol, err, opc, guion } = ICF;

  const l1 = leccion('icf-ma-base-1', 'Enteros: deber y tener', guion(
    ['El signo dice de qué lado', 'Un número negativo está bajo el cero: una deuda, una temperatura bajo cero, un sótano. Entre dos enteros es menor el que está más a la izquierda de la recta.'],
    ['Sumar es moverse', 'Sumar un positivo lleva a la derecha y sumar un negativo, a la izquierda. Tener 2 y gastar 7 deja una deuda de 5: $2 + (-7) = -5$.'],
    ['Restar es al revés', 'Restar es sumar el opuesto: $4 - (-3) = 4 + 3 = 7$. Que perdonen una deuda es como ganar.'],
    ['Repetir deudas', 'Multiplicar es repetir: deber 2 a tres amigos es deber 6. Con varios factores se cuentan los signos menos: par da positivo, impar da negativo.']), [
    x('recta-muda', 'En esta recta solo quedaron escritos el 0 y el 5. Cuelga cada número donde va.', { min: -9, max: 9, rotulos: [0, 5], fichas: [
      { t: '-6', v: -6 }, { t: '-1', v: -1 }, { t: '3', v: 3 }, { t: '-(-4)', v: 4 }] },
      '$-6$ está seis pasos a la izquierda del 0, más lejos que $-1$: es menor. $-(-4)$ es el opuesto de $-4$, o sea $4$, entre el 3 y el 5.',
      'Cuenta los pasos desde el 0: a la derecha van los positivos y a la izquierda los negativos. Un menos delante de un paréntesis da el opuesto.'),
    x('termometro-cambio', 'En el páramo de Sumapaz, a las 5 de la mañana hace **−2 °C**. Al mediodía la temperatura **sube 9 °C** y en la tarde **baja 5 °C**. Deja la perilla en la temperatura de la tarde.',
      { desde: -2, cambios: [9, -5], min: -10, max: 12 },
      '$-2 + 9 = 7$ y $7 - 5 = 2$ °C. Subir es moverse a la derecha del termómetro y bajar, a la izquierda; al pasar el cero se sigue contando.',
      'Haz un cambio a la vez, empezando en −2. Cuando la temperatura pasa por el cero, sigue contando del otro lado.'),
    x('arma-viaje', 'Sara debe **5** mil: su saldo es $-5$. Con **dos** movimientos de la lista debe quedar con **4** mil a favor. ¿Cuáles?', { min: -9, max: 9, desde: -5, meta: 4, cartas: [
      { t: '+ (-3)', d: -3 }, { t: '- (-6)', d: 6 }, { t: '+ 3', d: 3 }, { t: '- 3', d: -3 }, { t: '+ (-6)', d: -6 }, { t: '- (-2)', d: 2 }] },
      'De $-5$ a $4$ hay que subir 9. Restar $-6$ es sumar 6 y luego se suman 3: $-5 - (-6) + 3 = 4$.',
      'Cuenta cuánto hay que subir de −5 a 4. Restar un negativo sube; sumar un negativo baja.'),
    x('taller-saltos', 'Ajusta el salto y las veces para caer en **−12**, con la cadena **dando la vuelta** en el 0 (las veces son negativas).', { min: -16, max: 16, cada: 2, tope: 6, meta: -12 },
      'Con las veces negativas la cadena se voltea. Para caer en el lado negativo, el salto debe ser positivo: $6 \\cdot (-2)$, $4 \\cdot (-3)$, $3 \\cdot (-4)$ o $2 \\cdot (-6)$: todos dan $-12$.',
      'Las veces negativas voltean la cadena hacia el otro lado del 0. Piensa de qué lado debe estar el salto antes de voltearse.'),
    x('signos-condiciones', 'Cambia los signos de 1, 2, 4 y 5 para que el **producto** sea positivo y la **suma** negativa, dejando **al menos uno** positivo.', { factores: [1, 2, 4, 5] },
      'El producto solo mira cuántos menos hay: deben ser dos. La suma mira cuánto pesan: los negativos deben ser los grandes. Por ejemplo, con $-4$ y $-5$: el producto es $40$ y la suma, $1 + 2 - 4 - 5 = -6$ (también sirven $-2$ y $-5$).',
      'El producto mira cuántos signos menos hay; la suma mira cuánto pesa cada número. Decide primero cuántos menos necesitas.'),
    x('dos-radares', 'Dos boyas en el mar miden a qué **distancia** está un bote, pero no de qué lado. ¿Dónde está el bote?', { min: -9, max: 9, desde: 0, radares: [{ v: -4, d: 3 }, { v: 3, d: 4 }] },
      'A 3 pasos de $-4$ están $-7$ y $-1$; a 4 pasos de $3$ están $-1$ y $7$. Solo el $-1$ está en las dos parejas.',
      'Una distancia se cuenta hacia los dos lados: halla los dos lugares que permite cada boya y busca el que se repite.'),
    x('lanza-ficha', 'Lanza la ficha al resultado de cada operación: decide hacia dónde y cuántos pasos. Puedes fallar **una** vez.', { min: -8, max: 8, tope: 9, tiros: [
      { t: '-3 + 7', desde: -3, d: 7 }, { t: '2 - 8', desde: 2, d: -8 }, { t: '-4 - (-6)', desde: -4, d: 6 }] },
      '$-3 + 7 = 4$, $2 - 8 = -6$ y $-4 - (-6) = -4 + 6 = 2$. Restar un negativo lleva a la derecha.',
      'Mira la operación: sumar un positivo lleva a la derecha, restar un positivo a la izquierda y restar un negativo, a la derecha.'),
    sol('Una persona tiene 35 mil pesos en su cuenta. Paga un recibo de 50 mil, el banco le cobra 4 mil por quedar en rojo y después recibe un pago de 30 mil. ¿Cuál es su saldo final?',
      ['Después del recibo: $35 - 50 =$ [[−15]] mil', 'Con el cobro del banco: $-15 - 4 =$ [[−19]] mil', 'Con el pago: $-19 + 30 =$ [[11]] mil', 'El saldo final es [[positivo]]: tiene dinero a favor'], ['15', '−11', 'negativo'],
      'Pagar más de lo que hay deja el saldo bajo cero: $-15$. El cobro lo baja a $-19$ y el pago lo sube 30: quedan 11 mil a favor.',
      'Escribe lo que se paga con signo menos y lo que llega con signo más, y avanza un movimiento a la vez.'),
    err('Un buzo está a 18 m bajo el nivel del mar, en $-18$ m. Sube 7 m y después baja 12 m. ¿A qué profundidad queda?',
      ['Empieza en $-18$ m', 'Al subir 7 m queda en $-18 + 7 = -25$ m', 'Al bajar 12 m queda en $-25 - 12 = -37$ m'], 1,
      ['Al subir 7 m queda en $-18 + 7 = -11$ m', 'Al subir 7 m queda en $-18 + 7 = 11$ m', 'Al subir 7 m queda en $-18 + 7 = -7$ m'],
      'Subir acerca al cero: $-18 + 7 = -11$. Luego $-11 - 12 = -23$: queda a 23 m de profundidad. Quien suma los números sin mirar el signo se hunde de más.',
      'En la recta, subir 7 desde −18 es moverse hacia el cero. ¿El resultado queda más cerca o más lejos de la superficie?'),
    opc('En una ciudad, la temperatura mínima del lunes fue $-4$ °C y la máxima, $9$ °C. La diferencia entre la máxima y la mínima es:',
      ['5 °C', '13 °C', '−13 °C', '−5 °C'], 1,
      '$9 - (-4) = 9 + 4 = 13$ °C: 4 grados hasta el cero y 9 más. Una diferencia de temperaturas se cuenta en grados, sin signo.',
      'Ubica las dos temperaturas en un termómetro y cuenta los grados que las separan, pasando por el cero.'),
  ]);

  const l2 = leccion('icf-ma-base-2', 'Fracciones con barras', guion(
    ['Partes iguales', 'Una fracción dice en cuántas partes iguales se partió algo (abajo, el denominador) y cuántas se toman (arriba, el numerador).'],
    ['La misma cantidad', 'Multiplicar o dividir arriba y abajo por el mismo número da una fracción equivalente: $\\tfrac23 = \\tfrac{8}{12}$.'],
    ['Pedazos del mismo tamaño', 'Para comparar, sumar o restar se pasan a pedazos iguales: $\\tfrac16 + \\tfrac14 = \\tfrac{2}{12} + \\tfrac{3}{12} = \\tfrac{5}{12}$.'],
    ['La fracción de una cantidad', 'Para sacar $\\tfrac25$ de 30 se divide entre 5 (6 por parte) y se toman 2 partes: 12.']), [
    x('corta-iguales', 'Una baldosa de 24 cm se marcó mal: las partes salieron disparejas. Corrige los cortes para partirla en **cuartos** y toma **tres cuartos**.', { ticks: 24, n: 4, toma: 3, ini: [5, 13, 20] },
      'Cuartos iguales de 24 cm miden 6 cm: los cortes van en 6, 12 y 18. Tres cuartos son tres de esas partes, 18 cm.',
      'Cuatro partes iguales de 24: ¿cuánto mide cada una? Ubica cada corte sumando esa medida desde la punta.'),
    x('fraccion-gemela', 'Arma una fracción que mida **lo mismo** que $\\tfrac{4}{10}$, pero con **más** de 10 partes.', { a: [4, 10], max: 20 },
      '$\\tfrac{4}{10} = \\tfrac25$, así que sirven $\\tfrac{6}{15}$ o $\\tfrac{8}{20}$: se multiplica arriba y abajo por el mismo número.',
      'Primero simplifica $\\tfrac{4}{10}$. Después multiplica arriba y abajo por un mismo número hasta pasar de 10 partes.'),
    x('entre-fracciones', 'Arma una fracción que caiga **entre** $\\tfrac13$ y $\\tfrac12$.', { lo: [1, 3], hi: [1, 2], max: 12 },
      'En sextos no cabe nada ($\\tfrac26$ y $\\tfrac36$ son vecinos), pero en doceavos sí: entre $\\tfrac{4}{12}$ y $\\tfrac{6}{12}$ queda $\\tfrac{5}{12}$. También sirve $\\tfrac25$.',
      'Pasa las dos fracciones a pedazos más pequeños del mismo tamaño, por ejemplo doceavos, y busca una que quede en medio.'),
    x('resta-falta', 'Una botella de aceite estaba llena hasta $\\tfrac34$ y después de cocinar marca $\\tfrac13$. ¿Qué fracción de la botella se usó?', { de: [3, 4], queda: [1, 3], max: 12 },
      'En doceavos: estaba en $\\tfrac{9}{12}$ y quedó en $\\tfrac{4}{12}$. Se usaron $\\tfrac{9}{12} - \\tfrac{4}{12} = \\tfrac{5}{12}$ de la botella.',
      'Pasa las dos fracciones a pedazos del mismo tamaño: ¿en qué partes caben a la vez los cuartos y los tercios?'),
    x('parte-de-parte', 'En una huerta, $\\tfrac23$ del terreno tiene hortalizas y **la mitad de las hortalizas** es lechuga. Marca la lechuga.', { cols: 6, filas: 4, de: [2, 3], parte: [1, 2] },
      'La mitad de dos tercios es un tercio: $\\tfrac12 \\cdot \\tfrac23 = \\tfrac13$, 8 de las 24 casillas.',
      'Primero marca los dos tercios del terreno; después toma la mitad de esa parte, no de todo el terreno.'),
    x('piezas-exactas', 'Escoge los **tres** pedazos que juntos llenan justo $\\tfrac56$ de la barra.', { meta: [5, 6], den: 12, k: 3, piezas: [[1, 2], [1, 4], [1, 6], [1, 3], [1, 12]] },
      'En doceavos, $\\tfrac56 = \\tfrac{10}{12}$: $\\tfrac{6}{12} + \\tfrac{3}{12} + \\tfrac{1}{12} = \\tfrac{10}{12}$. Son la mitad, el cuarto y el doceavo.',
      'Pasa todo a doceavos: $\\tfrac56$ son 10 doceavos. Busca tres pedazos que sumen 10.'),
    x('total-escondido', 'En un bus ya se subieron 18 pasajeros, que son $\\tfrac23$ de los puestos. Reconstruye el total de puestos.', { frac: [2, 3], vale: 18 },
      '18 son dos tercios: cada tercio son 9 y el total, $3 \\cdot 9 = 27$ puestos.',
      'Si 2 partes valen 18, ¿cuánto vale una? Después cuenta cuántas partes tiene el total.'),
    x('lanza-fraccion', 'Cada marca es **un décimo**. Lanza la ficha al resultado de cada operación. Puedes fallar **una** vez.', { min: 0, max: 18, tope: 10, den: 10, unidad: ['décimo', 'décimos'], tiros: [
      { t: '\\tfrac12 + \\tfrac15', desde: 5, d: 2 }, { t: '\\tfrac{9}{10} - \\tfrac25', desde: 9, d: -4 }, { t: '\\tfrac35 + \\tfrac12', desde: 6, d: 5 }] },
      'En décimos: $\\tfrac{5}{10} + \\tfrac{2}{10} = \\tfrac{7}{10}$, $\\tfrac{9}{10} - \\tfrac{4}{10} = \\tfrac{5}{10} = \\tfrac12$ y $\\tfrac{6}{10} + \\tfrac{5}{10} = \\tfrac{11}{10}$.',
      'Pasa la segunda fracción a décimos: ese es el número de marcas que debe saltar la ficha.'),
    sol('Una familia gasta $\\tfrac25$ de su sueldo de 2 000 000 en arriendo y $\\tfrac14$ en mercado. ¿Cuánto le queda para lo demás?',
      ['Un quinto del sueldo es $2\\,000\\,000 \\div 5 =$ [[400 000]]', 'El arriendo, dos quintos, es [[800 000]]', 'El mercado, un cuarto, es [[500 000]]', 'Quedan $2\\,000\\,000 - 800\\,000 - 500\\,000 =$ [[700 000]]'],
      ['1 300 000', '600 000', '1 200 000'],
      'Cada fracción se saca del sueldo completo: 800 000 y 500 000. Quedan 700 000, que son $\\tfrac{7}{20}$ del sueldo.',
      'Saca cada fracción del sueldo entero: divide entre el de abajo y multiplica por el de arriba.'),
    err('Ana se comió $\\tfrac13$ de una torta y Beto $\\tfrac14$. ¿Qué parte de la torta se comieron entre los dos?',
      ['Para sumar se necesitan pedazos del mismo tamaño: doceavos', '$\\tfrac13 = \\tfrac{4}{12}$ y $\\tfrac14 = \\tfrac{3}{12}$', 'Juntos: $\\tfrac{4}{12} + \\tfrac{3}{12} = \\tfrac{7}{24}$'], 2,
      ['Juntos: $\\tfrac{4}{12} + \\tfrac{3}{12} = \\tfrac{7}{12}$', 'Juntos: $\\tfrac{4}{12} + \\tfrac{3}{12} = \\tfrac{12}{7}$', 'Juntos: $\\tfrac{4}{12} + \\tfrac{3}{12} = \\tfrac{1}{12}$'],
      'Al juntar pedazos del mismo tamaño se cuentan los de arriba y el tamaño no cambia: $\\tfrac{7}{12}$. Sumar también los de abajo cambiaría el tamaño del pedazo.',
      'Cuatro doceavos y tres doceavos: ¿cuántos doceavos son? El tamaño del pedazo no cambia al juntarlos.'),
    opc('Lucía gasta $\\tfrac13$ de su dinero en un libro y luego la mitad de lo que le queda en un almuerzo. Si al principio tenía 60 000 pesos, le quedan:',
      ['10 000', '30 000', '20 000', '40 000'], 2,
      'El libro cuesta 20 000 y quedan 40 000. La mitad de lo que queda son 20 000: le quedan 20 000. Sacar $\\tfrac13 + \\tfrac12$ del total daría 10 000, pero la mitad no es del total.',
      'Haz un gasto a la vez. La mitad se saca de lo que quedó después del libro, no de los 60 000.'),
  ]);

  const l3 = leccion('icf-ma-base-3', 'Decimales y el porcentaje como factor', guion(
    ['Décimas y centésimas', 'En 0.25 hay 2 décimas y 5 centésimas: 25 de 100 casillas. Un decimal es una fracción con 10, 100 o 1 000 abajo.'],
    ['Correr el punto', 'Multiplicar por 10, 100 o 1 000 corre el punto a la derecha uno, dos o tres lugares; por 0.1 o 0.01, a la izquierda.'],
    ['De cada cien', 'El 40 % es 40 de cada 100: 0.4. Para sacarlo de 150 se multiplica: $0.4 \\cdot 150 = 60$.'],
    ['El porcentaje como factor', 'Subir 15 % es multiplicar por 1.15 y bajar 30 %, por 0.7. Para volver atrás se divide entre ese mismo factor.']), [
    x('cuelga-decimales', 'La recta va de 0 a 1 y cada marca vale **0.05**. Cuelga cada número donde va.', { min: 0, max: 20, den: 20, rotulos: [0, 10, 20], pie: 'De una marca a la siguiente hay 0.05.', fichas: [
      { t: '0.4', v: 8 }, { t: '0.05', v: 1 }, { t: '0.75', v: 15 }, { t: '\\tfrac{3}{10}', v: 6 }] },
      '0.4 son 40 centésimas: 8 marcas. 0.05 es una sola marca, no la mitad. 0.75 son 15 marcas y $\\tfrac{3}{10} = 0.3$, 6 marcas.',
      'Pasa cada número a centésimas y divide entre 5: así sabes cuántas marcas hay desde el 0. Ojo con 0.05 y 0.5.'),
    x('corre-coma', 'Un tornillo pesa **0.36** gramos. ¿Cuánto pesan **100** tornillos? Corre el punto.', { n: '0.36', por: 100 },
      'Multiplicar por 100 corre el punto dos lugares a la derecha: $0.36 \\times 100 = 36$ gramos.',
      'Por 10, 100 o 1 000 el número crece: el punto va a la derecha tantos lugares como ceros tenga.'),
    x('rejilla-otra', 'En un auditorio de 60 sillas, el **35 %** está ocupado. Pinta las sillas ocupadas.', { cols: 10, filas: 6, pct: 35 },
      'El 10 % de 60 son 6 y el 5 % son 3: el 35 % son $3 \\cdot 6 + 3 = 21$ sillas. También: $0.35 \\cdot 60 = 21$.',
      'Busca cuánto es el 10 % y el 5 % de 60 y júntalos para armar el 35 %.'),
    x('pedazos-porciento', 'El total es **300**. Escoge las **tres** cartas que juntas son el **27 %**.', { total: 300, pct: 27, k: 3, cartas: [150, 30, 60, 3, 15, 6] },
      'El 27 % es 20 % + 5 % + 2 %: $60 + 15 + 6 = 81$. El 1 % de 300 es 3 y el 10 %, 30.',
      'Calcula el 1 % y el 10 % de 300 y arma el 27 % con ellos.'),
    x('factor-final', 'Un arriendo **sube 20 %** un año y al siguiente **baja 25 %**. De cada 100 pesos, ¿cuántos quedan?', { cambios: [20, -25], min: 80, max: 110, ini: 80 },
      '$100 \\cdot 1.2 = 120$ y $120 \\cdot 0.75 = 90$: de cada 100 quedan 90. No vuelve a 100 porque el 25 % se saca de 120.',
      'Convierte cada cambio en un factor y multiplícalos. El segundo porcentaje se saca del valor ya cambiado.'),
    x('que-porcentaje', 'En un curso de 40 estudiantes, 14 llegaron en bicicleta. ¿Qué **porcentaje** llegó en bicicleta?', { parte: 14, todo: 40 },
      '$\\tfrac{14}{40} = \\tfrac{35}{100}$: el 35 %. También $14 \\div 40 = 0.35$.',
      'Cada estudiante vale $\\tfrac{100}{40} = 2.5\\,\\%$. También puedes dividir 14 entre 40 y correr el punto.'),
    x('etiqueta-vieja', 'Con un descuento del **25 %**, unos tenis cuestan **90** mil. ¿Cuánto costaban **antes**?', { baja: 25, queda: 90 },
      '90 es el 75 % del precio de antes: $90 \\div 0.75 = 120$ mil. Sumarle el 25 % a 90 daría 112.5, que no es.',
      'Lo que se paga no es el 100 %: ¿qué porcentaje del precio viejo queda después del descuento?'),
    x('tiro-porciento', 'Llena el balde con la cantidad justa. Puedes fallar **una** vez.', { tiros: [
      { q: 'El **10 %** de 250', r: 25, c: '0.1 \\cdot 250' },
      { q: 'El **40 %** de 80', r: 32, c: '0.4 \\cdot 80', e: { 40: 'Copiaste el porcentaje: es el 40 % de 80.' } },
      { q: '30 mil con un descuento del **20 %**', r: 24, c: '30 \\cdot 0.8', e: { 6: 'Ese es solo el descuento.' } }] },
      '$0.1 \\cdot 250 = 25$; $0.4 \\cdot 80 = 32$; $30 \\cdot 0.8 = 24$.',
      'Convierte cada porcentaje en un decimal y multiplica. Bajar 20 % es quedarse con el 80 %.'),
    sol('Una nevera cuesta 1 500 000 pesos y sube el 12 %. ¿Cuál es el precio nuevo?',
      ['El 12 % se escribe como el decimal [[0.12]]', 'El aumento es $0.12 \\cdot 1\\,500\\,000 =$ [[180 000]]', 'El precio nuevo es [[1 680 000]]', 'En un solo paso se multiplica por [[1.12]]'],
      ['1.2', '12', '1 320 000'],
      'Subir 12 % es multiplicar por 1.12: el precio de antes (1) más el aumento (0.12). Da 1 680 000.',
      'Escribe el 12 % como decimal corriendo el punto dos lugares a la izquierda. Subir es sumar ese decimal a 1.'),
    err('Un celular de 800 mil tiene un descuento del 15 %. ¿Cuánto se paga?',
      ['El 15 % es 0.15', 'Pagar con descuento es multiplicar por $1 - 0.15 = 0.85$', '$800 \\cdot 0.85 = 6\\,800$ mil'], 2,
      ['$800 \\cdot 0.85 = 680$ mil', '$800 \\cdot 0.85 = 68$ mil', '$800 \\cdot 0.85 = 785$ mil'],
      '$8 \\cdot 85 = 680$ y $800 \\cdot 0.85 = 680$ mil. Multiplicar por menos de 1 siempre achica: 6 800 era imposible.',
      'Multiplicar por 0.85 tiene que dar menos que 800. Cuenta las cifras decimales al ubicar el punto.'),
    opc('Después de un aumento del 20 %, el pasaje de un bus cuesta 3 000 pesos. Antes del aumento costaba:',
      ['2 500', '2 400', '2 600', '3 600'], 0,
      '3 000 es el 120 % del precio de antes: $3\\,000 \\div 1.2 = 2\\,500$. Quitarle el 20 % a 3 000 da 2 400, pero ese 20 % sería de otro precio.',
      'El precio de ahora es el de antes multiplicado por 1.2. Para volver, haz lo contrario.'),
  ]);

  const l4 = leccion('icf-ma-base-4', 'Orden de operaciones y despeje', guion(
    ['Por capas', 'Primero lo que hay entre paréntesis, luego potencias, después multiplicaciones y divisiones y al final sumas y restas.'],
    ['Reemplazar', 'Una fórmula es una máquina: si un parqueadero cobra $C = 3 + 2h$ (en miles), con 4 horas cobra $3 + 8 = 11$.'],
    ['Deshacer', 'Para saber qué entró se deshacen los pasos al revés: si cobró 17, primero se quitan los 3 y luego se divide entre 2.'],
    ['La balanza', 'Una ecuación es una balanza derecha: lo que se haga a un lado se hace al otro.']), [
    x('parentesis-justo', 'A esta cuenta se le borró el paréntesis y ya no da lo que debía. Vuelve a ponerlo para que dé **35**.', { expr: '2 + 4 * 6 - 1', meta: 35 },
      '$(2 + 4) \\cdot 6 - 1 = 6 \\cdot 6 - 1 = 35$. Sin paréntesis la multiplicación va primero: $2 + 24 - 1 = 25$.',
      'Sin paréntesis la cuenta da 25 porque 4 · 6 va primero. ¿Qué suma tendría que hacerse antes de multiplicar?'),
    x('misma-x', 'Ana ahorra **x** mil por semana. Beto ahorra 3 mil más que Ana, Carla el triple de Beto y Dani 4 mil menos que Carla. Escribe lo de cada uno.', {
      et: ['Beto', 'Carla', 'Dani'], metas: ['x + 3', '3(x + 3)', '3(x + 3) − 4'], fichas: ['x + 3', '3(x + 3)', '3(x + 3) − 4', '3x + 3', '4 − 3(x + 3)', '3x', 'x − 3'],
      mira: ['A lo de Ana súmale 3.', 'El triple de todo lo de Beto.', 'A lo de Carla quítale 4.'],
      trampas: { '0:3x': 'Eso es el triple de lo de Ana.', '0:x − 3': 'Beto ahorra más que Ana.', '1:3x + 3': 'Falta triplicar también los 3 mil.', '2:4 − 3(x + 3)': 'Al revés: los 4 se le quitan a Carla.' }, ok: 'Todos quedaron escritos con la misma x.' },
      'Beto $x + 3$; Carla $3(x + 3)$; Dani $3(x + 3) - 4$. El paréntesis dice que se triplica todo lo de Beto.',
      'Escribe primero lo de Beto. Para Carla, triplica todo lo de Beto: usa paréntesis.'),
    x('maquina-formula', 'Una recarga cobra los gigas **por 3** (mil pesos) y le **suma 4** mil de servicio. Se pagaron **25** mil. ¿Cuántos gigas fueron?', { a: 3, b: 4, meta: 25, min: 0, max: 12, et: 'gigas' },
      'Al revés: $25 - 4 = 21$ y $21 \\div 3 = 7$ gigas. Comprobación: $3 \\cdot 7 + 4 = 25$.',
      'La máquina multiplica y después suma. Para deshacerla, primero quita lo que sumó y después divide.'),
    x('sigue-equilibrada', 'La balanza está derecha: $4x + 7 = x + 19$. Toca **todos** los cambios que la dejan derecha.', { casos: [
      { t: 'quitar x de cada lado', si: true }, { t: 'quitar 7 de cada lado', si: true },
      { t: 'quitar 7 de la izquierda y 19 de la derecha', no: 'Se quitan pesos distintos en cada lado: la balanza se inclina.' },
      { t: 'multiplicar cada lado por 2', si: true },
      { t: 'quitar 4x de la izquierda y nada de la derecha', no: 'Quitar de un solo lado inclina la balanza.' }],
      no: 'Alguno de los marcados no hace lo mismo en los dos lados.', falta: 'Falta otro: sirve todo lo que se haga a los dos lados por igual.', ok: 'Lo mismo a los dos lados: sigue derecha.' },
      'Sirve todo lo que se haga igual a los dos lados: quitar x, quitar 7 o duplicar. Quitar cantidades distintas, o de un solo lado, la inclina.',
      'Para cada cambio pregúntate: ¿se le hace exactamente lo mismo a los dos platos?'),
    x('pasos-despeje', 'Despeja paso a paso $6x - 5 = 2x + 15$. Cada renglón sale del anterior.', { ec: '6x - 5 = 2x + 15', et: ['sin 2x', 'sin el −5', 'entre 4'],
      metas: ['4x - 5 = 15', '4x = 20', 'x = 5'], fichas: ['4x - 5 = 15', '4x = 20', 'x = 5', '8x - 5 = 15', '4x = 10', 'x = 16'],
      mira: ['Quita 2x de los dos lados.', 'Suma 5 a los dos lados para quitar el −5.', 'Reparte los dos lados entre 4.'],
      trampas: { '0:8x - 5 = 15': 'A 6x se le quitan 2x, no se le suman.', '1:4x = 10': 'Para quitar el −5 se suma 5 a los dos lados.', '2:x = 16': 'El 4 multiplica: se reparte, no se resta.' }, ok: '6 · 5 − 5 = 25 y 2 · 5 + 15 = 25.' },
      '$6x - 2x = 4x$, así que $4x - 5 = 15$; sumando 5, $4x = 20$; y entre 4, $x = 5$.',
      'Haz una sola cosa por renglón y hazla a los dos lados: primero junta las x, después quita el número suelto y al final reparte.'),
    x('desde-el-final', 'Alguien gasta $\\tfrac13$ de su plata en un regalo y después $\\tfrac14$ de lo que le queda en transporte. Al final le quedan **30** mil. Camina hacia atrás.', {
      s: ['gasta 1/3', 'gasta 1/4'], queda: '30', metas: ['60', '40'], fichas: ['60', '40', '120', '90', '45', '70'],
      mira: ['Lo que había después del regalo son dos tercios del principio: ¿cuánto es un tercio?', '30 es lo que quedó al gastar un cuarto: son tres cuartos de lo que había.'],
      trampas: { '0:120': '40 no es un tercio de lo que había: es lo que quedó, dos tercios.', '0:90': 'No se multiplica por 3: lo que quedó son dos tercios, no uno.', '1:120': '30 no es el cuarto gastado: son los tres cuartos que quedaron.', '1:45': 'Volver atrás no es sumar la mitad: 30 son tres cuartos de lo que había.' }, ok: '60 − 20 = 40 y 40 − 10 = 30.' },
      '30 son tres cuartos: un cuarto son 10 y antes había 40. Y 40 son dos tercios: un tercio son 20 y al principio había 60.',
      'Empieza por el final: 30 es lo que quedó después de gastar un cuarto, o sea, tres cuartos de lo que había.'),
    x('traduce-frases', 'Une cada frase con su expresión.', { et: ['el triple de x, más 2', 'el triple de la suma de x y 2', '2 menos que x', 'la mitad de x, menos 2'],
      metas: ['3x + 2', '3(x + 2)', 'x − 2', 'x/2 − 2'], fichas: ['3x + 2', '3(x + 2)', 'x − 2', 'x/2 − 2', '2 − x', '(x − 2)/2'],
      mira: ['La coma separa: primero el triple y después se suma.', 'Primero se hace la suma y después el triple de todo.', 'A x se le quitan 2.', 'Primero la mitad y después se resta.'],
      trampas: { '0:3(x + 2)': 'Ahí se triplica también el 2.', '2:2 − x': 'Eso es «x menos que 2»: prueba con x = 10.', '3:(x − 2)/2': 'Ahí primero se resta y después se parte.' }, ok: 'La frase dice qué operación va primero.' },
      '$3x + 2$; $3(x + 2)$; $x - 2$ y $\\tfrac x2 - 2$. La coma y «la suma de» dicen qué va primero.',
      'Busca qué operación se hace primero: la coma separa los pasos y «la suma de» pide paréntesis.'),
    x('lanza-regla', 'Llena el balde con lo que entró a cada máquina. Puedes fallar **una** vez.', { tiros: [
      { q: 'La máquina hace **× 2** y luego **+ 6**. Salió **20**. ¿Qué entró?', r: 7, c: '(20 - 6) \\div 2', e: { 14: 'Quitaste el 6 pero falta repartir entre 2.' } },
      { q: '**× 4** y luego **− 3**. Salió **29**. ¿Qué entró?', r: 8, c: '(29 + 3) \\div 4', e: { 32: 'Devolviste el 3 pero falta repartir entre 4.' } },
      { q: '$5x + 2 = 32$. ¿Cuánto vale $x$?', r: 6, c: '(32 - 2) \\div 5', e: { 30: 'Quitaste el 2 pero falta repartir entre 5.' } }] },
      '$(20 - 6) \\div 2 = 7$; $(29 + 3) \\div 4 = 8$; $(32 - 2) \\div 5 = 6$.',
      'Deshaz al revés: primero lo que se sumó o restó al final, y después la multiplicación.'),
    sol('Un plan de celular cobra 20 000 pesos fijos más 300 por cada minuto extra. Un mes se pagaron 29 000. ¿Cuántos minutos extra se usaron?',
      ['La cuenta es $20\\,000 + 300m = 29\\,000$', 'Se quita el cargo fijo: $300m =$ [[9 000]]', 'Se reparte entre 300: $m =$ [[30]] minutos', 'Comprobación: $20\\,000 + 300 \\cdot 30 =$ [[29 000]]'],
      ['49 000', '3', '96.7'],
      'Se deshace en orden inverso: primero se quita lo que se sumó (20 000) y después se divide entre lo que multiplicaba (300): 30 minutos extra.',
      'Primero quita el cargo fijo de los dos lados; lo que queda es lo que costaron los minutos.'),
    err('Para calcular $18 - 2 \\cdot (3 + 4)$, una persona escribe:',
      ['Primero el paréntesis: $3 + 4 = 7$', 'Después $18 - 2 = 16$', 'Al final $16 \\cdot 7 = 112$'], 1,
      ['Después $2 \\cdot 7 = 14$', 'Después $18 \\cdot 7 = 126$', 'Después $18 - 7 = 11$'],
      'La multiplicación va antes que la resta: $2 \\cdot 7 = 14$ y $18 - 14 = 4$. El 2 multiplica al paréntesis, no al 18.',
      'Después del paréntesis, mira qué operaciones quedan: ¿cuál va primero, la resta o la multiplicación?'),
    opc('Un taxi cobra 5 000 pesos de banderazo y 1 000 por cada kilómetro. Si una carrera costó 17 000, la ecuación y los kilómetros son:',
      ['$5\\,000k + 1\\,000 = 17\\,000$; 3.2 km', '$1\\,000k = 17\\,000$; 17 km', '$5\\,000 + 1\\,000k = 22\\,000$; 17 km', '$5\\,000 + 1\\,000k = 17\\,000$; 12 km'], 3,
      'El banderazo se paga una vez y el kilómetro se multiplica: $5\\,000 + 1\\,000k = 17\\,000$, de donde $1\\,000k = 12\\,000$ y $k = 12$.',
      'Pregúntate qué se paga una sola vez y qué se paga por cada kilómetro. Después deshaz en orden inverso.'),
  ]);

  return mundo('icf-ma-base', 'Operar sin Miedo', 'matematicas', [l1, l2, l3, l4], [
    ['icf-ma-base-1', 'Subir es moverse a la derecha del cero; bajar, a la izquierda. Un cambio a la vez.', x('termometro-cambio', 'En una nevera industrial hace **−8 °C**. Se daña y la temperatura **sube 13 °C**; al arreglarla **baja 9 °C**. Deja la perilla en la temperatura final.',
      { desde: -8, cambios: [13, -9], min: -12, max: 12 }, '$-8 + 13 = 5$ y $5 - 9 = -4$ °C.', 'Haz un cambio a la vez desde −8 y cuenta pasando por el cero.')],
    ['icf-ma-base-1', 'Restar un negativo es sumar; sumar un negativo es bajar.', x('arma-viaje', 'Una cuenta está en **4** mil. Con **dos** movimientos de la lista debe quedar en **−3** mil. ¿Cuáles?', { min: -9, max: 9, desde: 4, meta: -3, cartas: [
      { t: '- 5', d: -5 }, { t: '+ (-2)', d: -2 }, { t: '- (-4)', d: 4 }, { t: '+ 6', d: 6 }, { t: '- (-1)', d: 1 }, { t: '+ (-9)', d: -9 }] },
      'De 4 a $-3$ hay que bajar 7: restar 5 y sumar $-2$. $4 - 5 + (-2) = -3$.', 'Cuenta cuánto hay que bajar de 4 a −3 y busca dos cartas que bajen eso.')],
    ['icf-ma-base-1', 'Con signo: lo de abajo es negativo, subir suma y bajar resta.', opc('Un ascensor está en el piso $-2$ (un sótano). Sube 7 pisos y luego baja 3. Queda en el piso:',
      ['2', '12', '−8', '8'], 0, '$-2 + 7 = 5$ y $5 - 3 = 2$: queda en el piso 2.', 'Escribe el sótano con signo menos y haz un movimiento a la vez.')],
    ['icf-ma-base-2', 'Una fracción equivalente se arma multiplicando arriba y abajo por lo mismo.', x('fraccion-gemela', 'Arma una fracción que mida **lo mismo** que $\\tfrac34$, pero con **más** de 4 partes.', { a: [3, 4], max: 16 },
      'Sirven $\\tfrac68$, $\\tfrac{9}{12}$ o $\\tfrac{12}{16}$: arriba y abajo por el mismo número.', 'Multiplica el 3 y el 4 por un mismo número.')],
    ['icf-ma-base-2', 'Si una parte vale tanto, divide entre las partes y cuenta todas.', x('total-escondido', 'En una biblioteca ya se prestaron 27 libros, que son $\\tfrac34$ de todos. Reconstruye el total.', { frac: [3, 4], vale: 27 },
      'Cada cuarto son 9 libros y el total, $4 \\cdot 9 = 36$.', 'Si 3 partes valen 27, ¿cuánto vale una?')],
    ['icf-ma-base-2', 'Para comparar fracciones se pasan a pedazos del mismo tamaño.', opc('En una carrera, Ana lleva $\\tfrac25$ del recorrido y Bruno $\\tfrac38$. Es correcto afirmar que:',
      ['Bruno va adelante, porque 8 es mayor que 5', 'Ana va adelante: $\\tfrac{16}{40}$ contra $\\tfrac{15}{40}$', 'Van empatados', 'No se puede saber sin el largo del recorrido'], 1,
      'En cuarentavos, $\\tfrac25 = \\tfrac{16}{40}$ y $\\tfrac38 = \\tfrac{15}{40}$: Ana lleva un poco más. Un denominador grande no hace mayor la fracción.', 'Pasa las dos fracciones a pedazos del mismo tamaño.')],
    ['icf-ma-base-3', 'Por 0.1 el punto corre un lugar a la izquierda.', x('corre-coma', 'Un kilo de café cuesta **18.5** mil. ¿Cuánto cuestan **0.1** kilos? Corre el punto.', { n: '18.5', por: 0.1 },
      '$18.5 \\times 0.1 = 1.85$ mil: el punto corre un lugar a la izquierda.', 'Multiplicar por 0.1 es dividir entre 10: el número se achica.')],
    ['icf-ma-base-3', 'Subir y bajar el mismo porcentaje no se cancela.', x('vuelta-al-precio', 'Un arriendo **subió el 25 %**. ¿Qué descuento lo devuelve **exactamente** al precio de antes?', { sube: 25 },
      'Subir 25 % es multiplicar por 1.25; para volver se multiplica por 0.8: un descuento del 20 %.', 'Prueba con un precio de 100: ¿cuánto quedó y cuánto hay que quitarle?')],
    ['icf-ma-base-3', 'Bajar un porcentaje es multiplicar por lo que queda.', opc('Una camisa de 60 000 pesos tiene un descuento del 30 %. El precio con descuento se calcula como:',
      ['$60\\,000 \\cdot 0.7 = 42\\,000$', '$60\\,000 \\cdot 0.3 = 18\\,000$', '$60\\,000 - 30 = 59\\,970$', '$60\\,000 \\cdot 1.3 = 78\\,000$'], 0,
      'Con 30 % de descuento se paga el 70 %: $60\\,000 \\cdot 0.7 = 42\\,000$. 18 000 es solo el descuento.', 'Si quitan el 30 %, ¿qué porcentaje del precio se paga?')],
    ['icf-ma-base-4', 'Una máquina se deshace al revés: primero lo último.', x('maquina-formula', 'En un parque, la entrada cuesta **2** mil por persona más **5** mil por el carro. Una familia pagó **17** mil. ¿Cuántas personas eran?', { a: 2, b: 5, meta: 17, min: 0, max: 12, et: 'personas' },
      '$17 - 5 = 12$ y $12 \\div 2 = 6$ personas.', 'Quita primero lo del carro y reparte lo que queda.')],
    ['icf-ma-base-4', 'El paréntesis cambia el orden de la cuenta.', x('parentesis-justo', 'Pon el paréntesis para que la cuenta dé **16**.', { expr: '20 - 6 - 4 * 2', meta: 16 },
      '$20 - (6 - 4) \\cdot 2 = 20 - 2 \\cdot 2 = 16$. Sin paréntesis da $20 - 6 - 8 = 6$.', 'Busca qué resta tendría que hacerse antes de multiplicar.')],
    ['icf-ma-base-4', 'Lo fijo se quita primero; después se reparte.', opc('Para alquilar una bicicleta se pagan 3 000 pesos fijos y 2 000 por cada hora. Con 15 000 pesos se puede alquilar durante:',
      ['7.5 horas', '9 horas', '5 horas', '6 horas'], 3, '$15\\,000 - 3\\,000 = 12\\,000$ y $12\\,000 \\div 2\\,000 = 6$ horas.', 'Quita lo fijo y reparte entre lo que cuesta cada hora.')],
  ]);
})());
;
//#archivo js/courses/preicfes-ma-potencias.js
// Preicfes · Matemáticas · mundo base «Potencias, Raíces y Plano» (spec 2026-11-30-preicfes-ma-potencias): el segundo de base de
// la ruta, antes de Áreas. Cuadrado y raíz cuadrada, potencias de diez y notación científica, el plano cartesiano. Siete juegos de
// concepto o más por lección (los cinco primeros quedan en la lección), uno en movimiento y la zona de examen. Números propios.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, sol, err, opc, guion } = ICF;

  const l1 = leccion('icf-ma-potencias-1', 'Cuadrado y raíz cuadrada', guion(
    ['El cuadrado es un área', 'Elevar al cuadrado es multiplicar un número por sí mismo: $5^2 = 5 \\cdot 5 = 25$, los cuadritos de un cuadrado de lado 5.'],
    ['La raíz es el lado', 'La raíz cuadrada pregunta por el lado: $\\sqrt{49} = 7$ porque $7 \\cdot 7 = 49$. Deshace el cuadrado.'],
    ['Primero la potencia', 'En $(-4)^2 = 16$ el menos está dentro del paréntesis y se multiplica dos veces. En $-4^2$ el cuadrado solo toma el 4: da $-16$.'],
    ['Raíces que no son exactas', '$\\sqrt{20}$ queda entre 4 y 5 porque $16 < 20 < 25$. Si el lado se multiplica por 2, el área se multiplica por 4.']), [
    x('patio-cuadrado', 'Un salón se va a enchapar con **196** baldosas, sin que sobre ni falte ninguna, y el piso es **cuadrado**. Mueve el lado hasta que el piso quede justo.', { n: 196, max: 18, et: 'baldosas' },
      'El lado es la raíz cuadrada: $\\sqrt{196} = 14$, porque $14 \\cdot 14 = 196$. Con lado 13 sobran 27 baldosas y con lado 15 faltan 29.',
      'Busca un número que multiplicado por sí mismo dé 196. Prueba con 10, que da 100, y sube de a uno.'),
    x('recta-muda', 'En esta recta solo quedaron escritos el 0 y el 10. Cuelga cada número donde va.', { min: 0, max: 12, rotulos: [0, 10], fichas: [
      { t: '3^2', v: 9 }, { t: '\\sqrt{16}', v: 4 }, { t: '\\sqrt{36}', v: 6 }, { t: '\\sqrt{121}', v: 11 }] },
      '$3^2 = 3 \\cdot 3 = 9$ (no 6). $\\sqrt{16} = 4$, $\\sqrt{36} = 6$ y $\\sqrt{121} = 11$, porque $4 \\cdot 4 = 16$, $6 \\cdot 6 = 36$ y $11 \\cdot 11 = 121$.',
      'El cuadrado multiplica el número por sí mismo; la raíz busca qué número por sí mismo da el de adentro.'),
    x('potencia-signo', 'Arma una potencia que valga $-36$ y que lleve un menos **dentro** del paréntesis.', { base: 6, max: 4, meta: -36 },
      '$(-6)^2 = 36$: los dos menos se cancelan. Para que valga $-36$ hace falta otro menos afuera: $-(-6)^2 = -36$.',
      'Con el menos adentro, un cuadrado da positivo. ¿Dónde más puedes poner un menos?'),
    x('raiz-bandera', 'Sin calculadora: ¿cuánto vale $\\sqrt{30}$, en décimas? Pon la bandera.', { n: 30, min: 4, max: 7, tol: 0.05 },
      '$25 < 30 < 36$, así que $\\sqrt{30}$ está entre 5 y 6. Como $5.5 \\cdot 5.5 = 30.25$, queda muy cerca de 5.5.',
      'Busca los dos cuadrados exactos que encierran a 30. Después prueba con el punto medio entre sus raíces.'),
    x('cuadrado-justo', 'Un huerto cuadrado mide **2 m** de lado. Se quiere otro, también cuadrado, con **9 veces** su área. ¿Cuánto debe medir el lado nuevo?', { lado: 2, veces: 9, max: 9 },
      'Si el lado se multiplica por 3, el área se multiplica por $3^2 = 9$: el lado nuevo mide 6 m y el área, $36 = 9 \\cdot 4$ m². Multiplicar el lado por 9 haría el área 81 veces mayor.',
      'Si el lado se multiplica por un número, el área se multiplica por ese número al cuadrado. ¿Qué número al cuadrado da 9?'),
    x('lanza-potencia', 'Sale un cuadrado o una raíz. Lanza la ficha, que espera en el 6, hasta su valor. Puedes fallar **una** vez.', { min: 0, max: 20, cada: 2, tope: 14, pie: 'Estira hacia el lado donde está el valor y suelta.', tiros: [
      { t: '4^2', desde: 6, d: 10 }, { t: '\\sqrt{64}', desde: 6, d: 2 }, { t: '(-3)^2', desde: 6, d: 3 }] },
      '$4^2 = 16$ (no 8), $\\sqrt{64} = 8$ y $(-3)^2 = 9$: el menos dentro del paréntesis se multiplica dos veces y se cancela.',
      'El cuadrado multiplica el número por sí mismo; la raíz busca el lado. Un negativo al cuadrado da positivo.'),
    sol('Un lote cuadrado tiene un área de 400 m² y se va a cercar con **3 vueltas** de alambre. ¿Cuántos metros de alambre se necesitan?',
      ['El lado es $\\sqrt{400} =$ [[20]] m', 'Una vuelta recorre los cuatro lados: $4 \\cdot 20 =$ [[80]] m', 'Tres vueltas son $3 \\cdot 80 =$ [[240]] m'], ['200', '100', '1 200'],
      'Primero el lado: $\\sqrt{400} = 20$, porque $20 \\cdot 20 = 400$. Una vuelta son 80 m y tres vueltas, 240 m. Partir 400 entre 2 o entre 4 no da el lado.',
      'El área es lado por lado: busca qué número por sí mismo da 400. Una vuelta recorre los cuatro lados.'),
    err('Para calcular $-5^2 + \\sqrt{36}$, una persona escribe:',
      ['Primero la potencia: $-5^2 = 25$', 'Después la raíz: $\\sqrt{36} = 6$', 'Total: $25 + 6 = 31$'], 0,
      ['Primero la potencia: $-5^2 = -25$', 'Primero la potencia: $-5^2 = -10$', 'Primero la potencia: $-5^2 = 10$'],
      'Sin paréntesis, el cuadrado solo toma el 5: $-5^2 = -(5 \\cdot 5) = -25$, y el total es $-25 + 6 = -19$. Solo $(-5)^2$ vale 25.',
      '¿El cuadrado toma el 5 solo o el $-5$ completo? Mira si hay paréntesis.'),
    opc('Un parque cuadrado tiene un área de 2 500 m². Una persona le da una vuelta completa por el borde. Recorre:',
      ['50 m', '625 m', '200 m', '100 m'], 2,
      'El lado es $\\sqrt{2\\,500} = 50$ m y una vuelta son los cuatro lados: $4 \\cdot 50 = 200$ m. 50 es un solo lado y 625 sale de partir el área entre 4.',
      'Primero halla el lado con la raíz; después recorre los cuatro lados.'),
  ]);

  const l2 = leccion('icf-ma-potencias-2', 'Potencias de diez', guion(
    ['Un uno con ceros', '$10^4 = 10\\,000$: el exponente cuenta los ceros. Multiplicar $10^2 \\cdot 10^3$ junta los ceros: $10^5$.'],
    ['Hacia lo pequeño', 'Con exponente negativo el número es menor que 1: $10^{-3} = 0.001$. Multiplicar por $10^{-3}$ corre el punto tres lugares a la izquierda.'],
    ['Notación científica', 'Un número entre 1 y 10 por una potencia de diez: $52\\,000 = 5.2 \\cdot 10^4$ y $0.0009 = 9 \\cdot 10^{-4}$.'],
    ['Cuántas veces más', 'Para comparar se dividen las potencias, restando exponentes: $10^{6} \\div 10^{2} = 10^4$, diez mil veces.']), [
    x('crece-factor', 'Una colonia empieza con **una** bacteria y cada hora el número se multiplica por **10**. ¿En cuántas horas llega a **cien mil**?', { base: 10, meta: 100000, max: 8 },
      '$10^5 = 100\\,000$: un uno con cinco ceros, así que son 5 horas. Cada hora agrega un cero.',
      'Cuenta los ceros de cien mil: cada multiplicación por 10 agrega uno.'),
    x('estima-diez', 'Estima $3\\,900 \\times 210$ redondeando **cada número a una cifra** seguida de ceros. Escribe el resultado como una cifra seguida de ceros.', { x: 3900, y: 210, redondo: [4000, 200], a: 8, e: 5 },
      '$4\\,000 \\cdot 200 = 4 \\cdot 2 \\cdot 10^3 \\cdot 10^2 = 8 \\cdot 10^5 = 800\\,000$. El valor exacto es $819\\,000$: muy cerca.',
      'Multiplica las primeras cifras, 4 y 2, y junta los ceros de los dos números.'),
    x('corre-coma', 'Una moneda pesa **7.5** gramos. Un gramo es $10^{-3}$ kilos, así que se multiplica por **0.001**. Corre el punto para tenerla en kilos.', { n: '7.5', por: 0.001 },
      'Multiplicar por $10^{-3} = 0.001$ corre el punto tres lugares a la izquierda: $7.5 \\times 0.001 = 0.0075$ kilos.',
      'Un exponente negativo achica: el punto va a la izquierda tantos lugares como dice el exponente.'),
    x('coma-cientifica', 'La Luna está a unos **384 000** km de la Tierra. Mueve el exponente para que sea el **mismo número**.', { m: '3.84', et: '384 000', e: 5, lo: -8, hi: 8 },
      '$384\\,000 = 3.84 \\cdot 10^5$: el punto corre cinco lugares, desde el final hasta después del 3.',
      'Cuenta cuántos lugares hay que correr el punto para que quede un solo número antes de él.'),
    x('saltos-de-diez', 'Un grano de arena mide unos **0.001** m y un glóbulo rojo, $10^{-5}$ m. ¿Cuántas veces más grande es el grano? Salta de × 10 en × 10 desde el glóbulo.', {
      a: { t: 'grano de arena', e: -3, txt: '0.001 m' }, b: { t: 'glóbulo rojo', e: -5, txt: '10⁻⁵ m' }, lo: -7, hi: 1 },
      '$0.001 = 10^{-3}$. De $10^{-5}$ a $10^{-3}$ hay 2 saltos de × 10: $10^{-3} \\div 10^{-5} = 10^2 = 100$ veces.',
      'Escribe 0.001 como potencia de diez. Cada salto multiplica por 10: cuenta los saltos de un exponente al otro.'),
    x('opera-cientifica', 'Resuelve y deja en **notación científica**.', { et: ['(3·10⁴)·(2·10²)', '(8·10⁹) ÷ (4·10³)', '(4·10⁵)·(5·10³)'], metas: ['6·10⁶', '2·10⁶', '2·10⁹'],
      fichas: ['6·10⁶', '2·10⁶', '2·10⁹', '6·10⁸', '2·10³', '20·10⁸', '2·10¹²'], mira: ['Multiplica los números y suma los exponentes.', 'Divide los números y resta los exponentes.', 'Da 20: ajústalo para que quede entre 1 y 10.'],
      trampas: { '0:6·10⁸': 'Los exponentes se suman, no se multiplican.', '1:2·10³': 'Al dividir se restan los exponentes: 9 − 3.', '2:20·10⁸': 'Vale lo mismo, pero el número debe quedar entre 1 y 10.' }, ok: 'Los números por un lado y las potencias por el otro.' },
      '$6 \\cdot 10^6$; $2 \\cdot 10^6$; y $20 \\cdot 10^8 = 2 \\cdot 10^9$.', 'Opera por aparte los números y las potencias de 10.'),
    x('lanza-ficha', 'En esta recta cada número es un **exponente** de 10. La ficha espera en el exponente del primer número: lánzala al exponente del resultado. Puedes fallar **una** vez.', { min: -6, max: 8, tope: 8, tiros: [
      { t: '10^4 \\cdot 10^3', desde: 4, d: 3, res: '10^7' }, { t: '10^6 \\div 10^4', desde: 6, d: -4, res: '10^2' }, { t: '10^{-1} \\cdot 10^{-3}', desde: -1, d: -3, res: '10^{-4}' }] },
      'Al multiplicar se suman los exponentes: $10^{4+3} = 10^7$. Al dividir se restan: $10^{6-4} = 10^2$. Y $10^{-1-3} = 10^{-4}$.',
      'Multiplicar potencias de diez suma los exponentes; dividir, los resta.'),
    sol('La Tierra está a unos $1.5 \\cdot 10^8$ km del Sol y la luz recorre $3 \\cdot 10^5$ km cada segundo. ¿Cuántos segundos tarda la luz del Sol en llegar?',
      ['Se divide la distancia entre lo que la luz recorre en un segundo', 'Los números: $1.5 \\div 3 =$ [[0.5]]', 'Las potencias: $10^8 \\div 10^5$ es diez a la [[3]]', 'Juntos: $0.5 \\cdot 10^3 =$ [[500]] segundos'], ['5', '13', '5 000'],
      'Se dividen por aparte los números y las potencias: $0.5 \\cdot 10^3 = 500$ segundos, unos 8 minutos. Al dividir potencias los exponentes se restan, no se dividen ni se suman.',
      'Divide 1.5 entre 3 y, aparte, resta los exponentes de las potencias de 10.'),
    err('Para escribir $0.00072$ en notación científica, una persona hace:',
      ['El número entre 1 y 10 es $7.2$', 'El punto corrió 4 lugares a la derecha', 'Entonces $0.00072 = 7.2 \\cdot 10^{4}$'], 2,
      ['Entonces $0.00072 = 7.2 \\cdot 10^{-4}$', 'Entonces $0.00072 = 7.2 \\cdot 10^{-5}$', 'Entonces $0.00072 = 7.2 \\cdot 10^{3}$'],
      'Un número menor que 1 lleva exponente negativo: $7.2 \\cdot 10^{-4} = 0.00072$. Con $10^4$ sería 72 000, un número enorme.',
      '¿El número de partida es mayor o menor que 1? Eso decide el signo del exponente.'),
    opc('Una bacteria mide $0.000\\,002$ m. En notación científica, su tamaño es:',
      ['$2 \\cdot 10^{6}$ m', '$2 \\cdot 10^{-5}$ m', '$0.2 \\cdot 10^{-5}$ m', '$2 \\cdot 10^{-6}$ m'], 3,
      'El punto corre 6 lugares a la derecha hasta quedar después del 2: $2 \\cdot 10^{-6}$, negativo porque el número es menor que 1. Contar solo los 5 ceros da $10^{-5}$, y $0.2$ no está entre 1 y 10.',
      'Cuenta cuántos lugares corre el punto hasta dejar un solo número, el 2, antes de él.'),
  ]);

  const l3 = leccion('icf-ma-potencias-3', 'El plano cartesiano', guion(
    ['Dos números, un lugar', 'En $(3, -2)$ el primer número es x: 3 a la derecha; el segundo es y: 2 hacia abajo. Siempre desde el origen, $(0, 0)$.'],
    ['Moverse en el plano', 'Ir a la derecha suma a la x y bajar resta a la y: de $(-2, 4)$, 5 a la derecha y 3 abajo, se llega a $(3, 1)$.'],
    ['Signos y reflejos', 'x negativa, a la izquierda; y negativa, abajo. Reflejar en el eje y cambia el signo de la x; en el eje x, el de la y.'],
    ['Distancia en una misma línea', 'Si dos puntos tienen la misma y, la distancia es la resta de las x: de $(-3, 2)$ a $(5, 2)$ hay $5 - (-3) = 8$.']), [
    x('ubica-punto', 'En el plano de un barrio cada cuadro es una cuadra y el origen es la plaza. La biblioteca está en $(-4, 3)$. Arrastra el punto hasta la biblioteca.', { P: [-4, 3], et: 'biblioteca', otros: [{ t: 'colegio', P: [2, 1] }, { t: 'cancha', P: [3, -4] }] },
      'Desde la plaza, 4 cuadras a la izquierda (x negativa) y 3 hacia arriba: $(-4, 3)$. El orden importa: $(3, -4)$ es otro lugar, la cancha.',
      'El primer número dice cuánto ir de lado y el segundo, cuánto de alto. Empieza en el origen.'),
    x('traslada-punto', 'Una figura de un juego de mesa tiene una esquina en **A**. La figura se mueve **5 a la derecha** y **4 hacia abajo**. Arrastra el punto a donde queda **A**.', { A: [-3, 2], otros: [[-1, 2], [-3, 4]], v: [5, -4] },
      '$(-3 + 5, 2 - 4) = (2, -2)$: ir a la derecha suma a la x y bajar resta a la y.',
      'Moverse de lado cambia solo la x; moverse de alto, solo la y.'),
    x('refleja-punto', 'La figura se refleja en el **eje x**, la línea resaltada, como en el agua de un lago. Arrastra el punto a donde queda **A**.', { A: [-4, 3], otros: [[-1, 3], [-4, 1]], eje: 'x' },
      '$(-4, 3)$ se refleja en el eje x en $(-4, -3)$: la x se queda y la y cambia de signo, porque el reflejo queda igual de lejos, del otro lado.',
      'En el eje x el reflejo queda igual de lejos, pero del otro lado: ¿qué coordenada cambia?'),
    x('cuarto-vertice', 'A, B y C son tres esquinas seguidas de un **rectángulo**. Arrastra la cuarta esquina, **D**, a su lugar.', { A: [-4, 3], B: [-4, -1], C: [3, -1] },
      'De B a A se suben 4; de C a D también: $D = (3, -1 + 4) = (3, 3)$. Tiene la x de C y la y de A.',
      'Los lados opuestos se caminan igual: lo que se camina de B a A se camina de C a D.'),
    x('mide-tramo', 'En un mapa por cuadras, la estación está en $(-4, 2)$ y el parque en $(5, 2)$. ¿Cuántas cuadras hay entre los dos? Mueve la perilla.', { A: [-4, 2], B: [5, 2], et: ['estación', 'parque'], u: 'cuadras' },
      'Tienen la misma y: la distancia es la resta de las x, $5 - (-4) = 9$ cuadras, 4 hasta el eje y 5 más.',
      'Las dos están a la misma altura. Cuenta de la x de una a la x de la otra, pasando por el cero.'),
    x('punto-medio', 'Dos amigos viven en **A** y **B** y quieren encontrarse justo a mitad de camino. Arrastra el punto de encuentro al **medio** del segmento.', { A: [-4, -3], B: [2, 5] },
      '$x = \\tfrac{-4 + 2}{2} = -1$ y $y = \\tfrac{-3 + 5}{2} = 1$: el punto medio es $(-1, 1)$, el promedio de las x y el de las y.',
      'Promedia las x y promedia las y por separado.'),
    x('dron-cuadras', 'Un dron de reparto vuela de A a B por encima de las calles: primero de lado y después de alto. Dale las cuadras justas. Puedes fallar **una** vez.', { tiros: [
      { q: 'De $(-3, 1)$ a $(4, 1)$', A: [-3, 1], B: [4, 1], r: 7, c: '4 - (-3)', e: { 1: 'Restaste sin el signo: −3 está al otro lado del cero.' } },
      { q: 'De $(2, -3)$ a $(2, 5)$', A: [2, -3], B: [2, 5], r: 8, c: '5 - (-3)', e: { 2: 'Restaste sin el signo: −3 está debajo del cero.' } },
      { q: 'De $(-2, -1)$ a $(3, 4)$', A: [-2, -1], B: [3, 4], r: 10, c: '5 + 5', e: { 5: 'Esa es solo una parte: falta el tramo de alto.' } }] },
      'De $-3$ a 4 hay 7 cuadras; de $-3$ a 5, 8; y de $(-2, -1)$ a $(3, 4)$ hay 5 de lado y 5 de alto: 10 por las calles.',
      'Por las calles se camina de lado y de alto: cuenta cada parte pasando por el cero y súmalas.'),
    sol('Un lote rectangular tiene esquinas en $(-3, -2)$, $(5, -2)$, $(5, 4)$ y $(-3, 4)$, en metros. ¿Cuánto mide su área?',
      ['El largo, de x = −3 a x = 5: $5 - (-3) =$ [[8]] m', 'El ancho, de y = −2 a y = 4: $4 - (-2) =$ [[6]] m', 'El área es $8 \\cdot 6 =$ [[48]] m²'], ['2', '28', '24'],
      'Cada lado cruza el cero, así que se suman los dos tramos: 8 y 6. El área es 48 m². Restar sin el signo daría 2 y 2.',
      'Mide un lado con las x y el otro con las y; si cruzan el cero, se suman los dos tramos.'),
    err('Para ubicar el punto $(-2, 5)$, una persona hace:',
      ['Empieza en el origen, $(0, 0)$', 'Sube 2 y camina 5 a la izquierda', 'Allí marca el punto'], 1,
      ['Camina 2 a la izquierda y sube 5', 'Camina 2 a la derecha y sube 5', 'Baja 2 y camina 5 a la izquierda'],
      'El primer número es x, de lado: 2 a la izquierda. El segundo es y, de alto: 5 hacia arriba. Al cambiar el orden quedó en $(-5, 2)$.',
      '¿Qué dice el primer número del par: de lado o de alto?'),
    opc('En un plano por cuadras, una tienda está en $(-2, 4)$ y una casa en $(5, 4)$. La distancia entre las dos es:',
      ['3 cuadras', '7 cuadras', '11 cuadras', '9 cuadras'], 1,
      'Están a la misma altura, y = 4: la distancia es $5 - (-2) = 7$ cuadras. 3 sale de restar sin el signo, $5 - 2$, y 11 de sumar también la altura.',
      'Mira cuál coordenada es igual en los dos puntos y resta la otra con su signo.'),
  ]);

  return mundo('icf-ma-potencias', 'Potencias, Raíces y Plano', 'matematicas', [l1, l2, l3], [
    ['icf-ma-potencias-1', 'La raíz cuadrada es el lado del cuadrado que tiene esa área.', x('patio-cuadrado', 'Un mural **cuadrado** se arma con **225** fichas, sin que sobre ni falte ninguna. Mueve el lado hasta que el mural quede justo.', { n: 225, max: 18, et: 'fichas' },
      '$\\sqrt{225} = 15$, porque $15 \\cdot 15 = 225$.', 'Busca un número que por sí mismo dé 225; termina en 5.')],
    ['icf-ma-potencias-1', 'Una raíz no exacta se encierra entre dos cuadrados conocidos.', x('raiz-bandera', 'Sin calculadora: ¿cuánto vale $\\sqrt{50}$, en décimas? Pon la bandera.', { n: 50, min: 5, max: 9, tol: 0.05 },
      '$49 < 50 < 64$: $\\sqrt{50}$ está entre 7 y 8, muy cerca de 7. Como $7.1 \\cdot 7.1 = 50.41$, vale 7.1.', 'Busca los dos cuadrados exactos que encierran a 50.')],
    ['icf-ma-potencias-1', 'Un número negativo al cuadrado también da positivo.', opc('Un número multiplicado por sí mismo da 64. Ese número puede ser:',
      ['solo 8', '8 o −8', 'solo −8', '32'], 1, '$8 \\cdot 8 = 64$ y también $(-8)(-8) = 64$: hay dos números. 32 es la mitad, no la raíz.', 'Prueba con un número negativo: menos por menos da más.')],
    ['icf-ma-potencias-2', 'Notación científica: un número entre 1 y 10 por una potencia de diez.', x('coma-cientifica', 'Una gota de agua pesa unos **0.00025** kg. Mueve el exponente para que sea el **mismo número**.', { m: '2.5', et: '0.00025', e: -4, lo: -8, hi: 8 },
      '$0.00025 = 2.5 \\cdot 10^{-4}$: el punto corre cuatro lugares a la derecha.', 'Un número menor que 1 lleva exponente negativo.')],
    ['icf-ma-potencias-2', 'Cada salto de × 10 suma uno al exponente.', x('saltos-de-diez', 'Una hormiga mide $10^{-2}$ m y una cancha, **100** m. ¿Cuántas veces más larga es la cancha? Salta desde la hormiga.', {
      a: { t: 'cancha', e: 2, txt: '100 m' }, b: { t: 'hormiga', e: -2, txt: '10⁻² m' }, lo: -4, hi: 4 },
      '$100 = 10^2$ y $10^2 \\div 10^{-2} = 10^4$: 4 saltos, diez mil veces.', 'Escribe 100 como potencia de diez y cuenta los saltos.')],
    ['icf-ma-potencias-2', 'Al multiplicar potencias de diez se suman los exponentes.', opc('El producto $10^3 \\cdot 10^4$ es igual a:',
      ['$10^{12}$', '$10^{7}$', '$100^{7}$', '$20^{7}$'], 1, 'Se juntan los ceros: tres más cuatro, $10^7$. Multiplicar los exponentes da $10^{12}$, que tiene demasiados ceros.', 'Escribe cuántos ceros tiene cada uno y júntalos.')],
    ['icf-ma-potencias-3', 'Primero x, de lado; después y, de alto.', x('ubica-punto', 'Un mapa del tesoro tiene el origen en la cabaña. El pozo está en $(3, -5)$. Arrastra el punto hasta el pozo.', { P: [3, -5], et: 'pozo', otros: [{ t: 'árbol', P: [-5, 3] }] },
      '3 a la derecha y 5 hacia abajo: $(3, -5)$. $(-5, 3)$ es el árbol.', 'El primer número va de lado y el segundo, de alto.')],
    ['icf-ma-potencias-3', 'Con la misma x, la distancia es la resta de las y.', x('mide-tramo', 'Un ascensor va del punto A al punto B de un edificio dibujado en el plano. ¿Cuántos pisos recorre?', { A: [1, -4], B: [1, 3], et: ['A', 'B'], u: 'pisos' },
      'Tienen la misma x: $3 - (-4) = 7$ pisos.', 'Cuenta desde la y de A hasta la y de B, pasando por el cero.')],
    ['icf-ma-potencias-3', 'Moverse a la izquierda resta a la x; subir suma a la y.', opc('El punto $(2, -3)$ se mueve 4 unidades a la izquierda y 6 hacia arriba. Queda en:',
      ['$(6, 3)$', '$(-2, 3)$', '$(-2, -9)$', '$(8, -7)$'], 1, '$(2 - 4, -3 + 6) = (-2, 3)$. Ir a la izquierda resta a la x y subir suma a la y.', 'Cambia la x con el movimiento de lado y la y con el de alto.')],
  ]);
})());
;
//#archivo js/courses/preicfes-lc-bases.js
// Preicfes · Lectura Crítica · mundo base «Leer por Partes» (spec 2026-11-30-preicfes-lc-bases): el primero de la ruta del
// componente, para un estudiante de nivel muy bajo. Tema e idea principal, palabras que no se conocen, conectores básicos y un
// texto largo leído párrafo a párrafo. Cada lección trabaja un texto original con ocho juegos de lectura distintos (siete en la
// lección, uno en el gimnasio); la evaluación usa otro texto con preguntas A–D. Textos escritos para Zuka.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, F, T, P, S, preg, guion } = ICF;

  const HUERTA = {
    id: 'icf-huerta', title: 'De bodega a huerta: la terraza que se volvió salón',
    ficha: { autor: 'Redacción de educación', fuente: 'Periódico escolar', fecha: 'Abril de 2026' },
    paras: [
      'En un colegio público de Ibagué, la terraza del tercer piso era un lugar que nadie usaba. Allí se amontonaban pupitres rotos y tejas viejas, y los estudiantes la llamaban «la bodega». Hace dos años, un grupo de estudiantes de noveno le propuso al rector convertirla en una huerta. Hoy crecen allí cilantro, lechuga, tomate y fríjol, y la huerta se volvió una de las clases favoritas del colegio.',
      'La idea nació de una pregunta en la clase de ciencias: ¿de dónde viene lo que comemos? Casi ninguno de los estudiantes había sembrado una semilla. La profesora Luz Marina Rojas les propuso averiguarlo con las manos. Primero midieron la terraza, después calcularon cuánta tierra cabía en cajones de madera reciclada y, por último, consiguieron semillas con las familias que tenían finca. Al principio, nadie sabía cuánta agua necesitaba una mata de tomate.',
      'Lo que más sorprendió fue todo lo que se aprende en un cajón de tierra. Para saber cuánto regar, los estudiantes llevan una tabla con la lluvia de cada semana; para repartir el espacio, usan fracciones; para alejar las plagas sin veneno, investigan qué plantas las espantan. «Aquí las matemáticas sirven para algo que uno se come», dice Camilo, de décimo. Para muchos, es la primera vez que una tabla de datos tiene sentido.',
      'La huerta también cambió la convivencia. Los grupos se turnan para regar durante las vacaciones, y los estudiantes más grandes les enseñan a los de sexto a trasplantar. Algunos que casi no hablaban en clase son ahora los que más saben de abonos. La profesora cuenta que en dos años no ha tenido que resolver una sola pelea en la terraza. Hasta algunos padres suben los sábados a ayudar con la cosecha.',
      'No todo ha sido fácil. El primer año, una plaga de hormigas acabó con la lechuga, y en temporada de lluvias los cajones se inundaron. Pero cada problema terminó en una nueva lección. Por eso, el colegio piensa abrir otras dos huertas el próximo año: los estudiantes demostraron que un lugar abandonado puede convertirse en un salón de clase lleno de vida.',
    ],
  };

  const PARAMO = {
    id: 'icf-paramo', title: 'El páramo, una esponja en lo alto',
    ficha: { autor: 'Equipo de una fundación ambiental', fuente: 'Boletín para colegios', fecha: 'Junio de 2026' },
    paras: [
      'Por encima de los tres mil metros, donde ya no crecen árboles, se extiende el páramo, un ecosistema frío y húmedo que solo existe en unas pocas montañas del mundo. Colombia tiene cerca de la mitad de todos los páramos del planeta. Quien sube por primera vez cree que llegó a un lugar vacío: niebla, viento y pastos bajos. Pero ese paisaje, en apariencia pobre, trabaja día y noche.',
      'Su trabajo es guardar agua. El suelo del páramo es negro y esponjoso, lleno de restos de plantas que se descomponen muy despacio por el frío. En algunas partes forma turberas, es decir, capas de musgo y materia vegetal que pueden retener muchas veces su propio peso en agua. Como una esponja, el suelo se llena cuando llueve y suelta el agua poco a poco durante los meses secos.',
      'Las plantas ayudan. El frailejón, la planta más conocida del páramo, tiene hojas cubiertas de pelos finos, como una cobija de lana, que lo protegen de las heladas de la noche. Además, sus hojas atrapan las gotas de la niebla y las dejan caer al suelo. Por eso se dice que el frailejón «ordeña» las nubes: saca agua del aire.',
      'De ese trabajo silencioso dependen millones de personas. Buena parte del agua que llega a las casas de Bogotá, Medellín o Bucaramanga nace en un páramo. Los ríos no empiezan en un gran chorro, sino en miles de hilos de agua que brotan del suelo esponjoso. Si el páramo se seca, esos nacimientos desaparecen y el río llega más débil a la ciudad.',
      'El problema es que el páramo es frágil. Un frailejón crece apenas un centímetro al año, de modo que uno de un metro puede tener cien años. Cuando se ara la tierra para sembrar papa o se deja entrar el ganado, el suelo se compacta, es decir, se aprieta y pierde los espacios donde guardaba el agua. Recuperarlo puede tomar siglos. Cuidar el páramo, en cambio, es casi gratis: basta con no destruirlo.',
    ],
  };

  const CICLOVIA = {
    id: 'icf-ciclovia', title: 'La calle que cambia de dueño los domingos',
    ficha: { autor: 'Sección de ciudad', fuente: 'Revista de un periódico', fecha: 'Julio de 2026' },
    paras: [
      'Cada domingo, en muchas ciudades colombianas, algunas avenidas cambian de dueño. Desde temprano y hasta el mediodía o las dos de la tarde, según la ciudad, los carros no pueden pasar y las calles se llenan de bicicletas, patines y personas que trotan. Para muchas familias, es el mejor plan gratis de la semana. Esta costumbre, llamada ciclovía, empezó hace varias décadas como una idea pequeña; sin embargo, hoy la copian ciudades de todo el mundo.',
      '¿Por qué tuvo tanto éxito? En primer lugar, porque es barata. No hay que construir nada: basta con poner conos y conseguir guardianes que orienten a la gente. Además, no exige tener una bicicleta costosa, pues cualquiera puede caminar o trotar. Por eso, en una misma cuadra se encuentran familias, deportistas y abuelos que salen a pasear. Tampoco hay que pagar una entrada ni inscribirse.',
      'En segundo lugar, la ciclovía cambia la manera de ver la ciudad. Entre semana, una avenida es un lugar de afán, ruido y humo; en cambio, el domingo se vuelve un parque largo. Muchas personas descubren barrios por los que solo habían pasado en bus. Por ejemplo, hay quienes recorren veinte kilómetros y conocen tiendas, plazas y murales que nunca habían visto. Y los niños aprenden a montar en bicicleta sin el peligro de los carros.',
      'Aunque casi todos la disfrutan, la ciclovía también tiene críticos. Algunos comerciantes dicen que venden menos porque sus clientes no pueden llegar en carro. Otros vecinos se quejan del ruido de los parlantes. Sin embargo, otros comerciantes cuentan que venden más, ya que miles de personas pasan frente a sus negocios a pie. Por eso, varias ciudades han tenido que ajustar los horarios y las rutas.',
      'Primero fue un experimento; luego, una costumbre; finalmente, un orgullo. La ciclovía demuestra que una ciudad no siempre necesita grandes obras para mejorar la vida de su gente. Lo que empezó con unas pocas cuadras hoy suma muchos kilómetros de calles abiertas a la gente. A veces basta con cambiar, por unas horas, quién puede usar la calle.',
    ],
  };

  const CAFE = {
    id: 'icf-cafe', title: 'El largo viaje de una taza de café',
    ficha: { autor: 'Sección de economía', fuente: 'Revista de divulgación', fecha: 'Mayo de 2026' },
    paras: [
      'Una taza de café se toma en cinco minutos, pero su viaje empieza muchos meses antes y a veces a miles de kilómetros. Antes de llegar a una cafetería de Bogotá o de Tokio, cada grano pasa por las manos de decenas de personas. Seguir ese recorrido ayuda a entender por qué el café es mucho más que una bebida.',
      'Todo empieza en una ladera. En muchas fincas cafeteras de Colombia, los cafetos crecen en montañas tan empinadas que no entra ninguna máquina. Por eso la cosecha se hace a mano: los recolectores recorren cada árbol y escogen solo los frutos rojos, que están maduros. Tienen que volver al mismo árbol varias veces, porque los frutos no maduran todos al tiempo.',
      'El mismo día de la cosecha comienza el beneficio, que es el proceso para sacar el grano del fruto. Primero, una máquina despulpadora le quita la cáscara roja. Luego, los granos se dejan fermentar en tanques durante unas horas, para que se suelte la baba que los cubre. Después se lavan con agua limpia y, finalmente, se secan al sol hasta que pierden casi toda su humedad.',
      'El grano seco, todavía con una delgada cascarilla, se llama café pergamino. Así lo venden muchas familias a una cooperativa o a un comprador del pueblo. De ahí pasa a una trilladora, donde le quitan la cascarilla y lo clasifican por tamaño. El resultado es el café verde, que viaja en sacos o en contenedores hasta los puertos y desde allí a otros países.',
      'Lo que convierte ese grano verde en el café que conocemos es la tostión. En hornos especiales, el grano se calienta a más de doscientos grados y cambia por completo: se oscurece, se agranda y suelta los aceites que dan el aroma. Un mismo grano puede saber muy distinto según cuánto tiempo se tueste, y por eso los tostadores cuidan cada minuto.',
      'Sin embargo, el dinero no se reparte igual a lo largo del viaje. Quien siembra, cuida y cosecha recibe una parte pequeña de lo que se paga por una taza en una cafetería. La mayor parte se queda en las etapas finales: la tostión, la marca, el transporte y el local donde se sirve. Algunas familias han empezado a tostar y vender su propio café para quedarse con una parte mayor.',
      'La próxima vez que alguien tome un tinto, vale la pena recordar ese recorrido: la ladera, la mano que escogió el fruto rojo, el tanque, el sol, el puerto y el horno. Detrás de cinco minutos hay meses de trabajo. Saberlo no cambia el sabor, pero sí la manera de mirar la taza.',
    ],
  };

  // --------------------------------------------------------------------------------------- 1 · tema e idea principal
  const l1 = leccion('icf-lc-bases-1', 'Tema e idea principal', guion(
    ['El tema', 'El **tema** es de qué habla el texto, en pocas palabras: «una huerta en un colegio». El título y la fuente suelen anunciarlo antes de leer.'],
    ['La idea principal', 'La **idea principal** es lo que el texto dice de su tema: «una terraza abandonada se volvió una huerta que enseña». Responde a «¿y qué pasa con eso?».'],
    ['Dónde se esconde', 'A veces está escrita en una oración, casi siempre al principio o al final. Otras veces hay que armarla juntando lo que dicen todos los párrafos.'],
    ['Ni detalle ni exageración', 'Una buena idea principal vale para todo el texto: no se queda en un ejemplo ni promete más de lo que el texto dice.']), [
    x('antes-de-leer', 'El texto está tapado. Con el título y la ficha, completa la apuesta. Sobran fichas.', { doc: HUERTA, frase: 'Va a hablar de [0]. Seguramente cuenta [1].', rot: ['¿de qué tema?', '¿qué va a contar?'],
      ...F(['una huerta en un colegio', 0, 'El título nombra una huerta y la fuente es un periódico escolar.'], ['cómo un lugar sin uso se volvió útil', 1, '«De bodega a huerta» anuncia un cambio: de qué era a qué es.'],
        ['la vida de los campesinos', null, 'Nada en el título habla del campo: habla de una terraza.'], ['recetas con verduras', null, 'El título no promete enseñar a cocinar.']),
      luz: [[1, 'convertirla en una huerta'], [5, 'un lugar abandonado puede convertirse en un salón de clase']], bien: 'Título y ficha anuncian el tema y el cambio.' },
      'El título habla de una huerta que salió de una bodega y lo publica un periódico escolar: el tema es la huerta del colegio y lo que cuenta es el cambio de la terraza.',
      'Lee por separado el título, que dice el tema, y la fuente, que dice dónde pasa. Las fichas que no nombran nada del título sobran.'),
    x('arma-titulo', 'Arma otro título que diga la **idea principal** del texto. Sobran fichas.', { doc: HUERTA, rot: ['¿qué?', '¿qué pasó?', '¿con qué resultado?'],
      fichas: ['Una terraza olvidada', 'se volvió huerta', 'y ahora enseña y une', 'Las hormigas del colegio', 'acabaron con la lechuga', 'y el rector compró semillas'], va: [0, 1, 2, null, null, null],
      mira: ['Es de lo que hablan todos los párrafos: el lugar que cambió.', 'Es lo que le pasó a la terraza.', 'Recoge lo que se aprende y la convivencia.', 'Las hormigas solo aparecen en el último párrafo.', 'Es un problema del primer año, no la idea de todo el texto.', 'El texto no dice que el rector comprara nada.'],
      luz: [[1, 'convertirla en una huerta'], [2, 'averiguarlo con las manos']], bien: 'Un buen título es la idea principal en pocas palabras.' },
      'La idea principal es que una terraza olvidada se volvió una huerta que enseña y une. Las hormigas y la lechuga son un detalle de un solo párrafo.',
      'Antes de escoger, pregúntate qué dicen juntos todos los párrafos. Una ficha que solo sale en un párrafo es un detalle.'),
    x('subraya-tesis', 'Subraya la oración del párrafo 5 que dice la **idea principal de todo el texto**.', { doc: HUERTA, nums: [5], n: 1, va: ['5.3'],
      mira: { '5.0': 'Anuncia que hubo problemas; todavía no dice la idea de todo el texto.', '5.1': 'Cuenta dos problemas: es un detalle.', '5.2': 'Dice qué pasó con los problemas, pero no qué demuestra la huerta.' },
      bien: 'La última oración recoge todo: un lugar abandonado se volvió un salón de clase.' },
      'La última oración junta todo el texto: el lugar abandonado, la huerta y lo que se aprende allí. Las otras hablan solo de los problemas.',
      'Busca la oración que valga para el primer párrafo y también para el último. Las que cuentan un solo hecho son detalles.'),
    x('talla-idea', 'Tres resúmenes del párrafo 3: pon cada uno en su talla.', { doc: HUERTA, p: 3, rot: ['se queda en un detalle', 'justa', 'dice de más'],
      ...F(['Camilo cree que las matemáticas sirven.', 0, 'Es cierto, pero es solo lo que dice un estudiante.'], ['En la huerta se aprenden ciencias y matemáticas.', 1, 'Compárala con la primera oración del párrafo.'], ['La huerta reemplaza todas las clases.', 2, '¿El párrafo dice «todas» o habla de algunas cosas que se aprenden?']),
      luz: [[3, 'todo lo que se aprende en un cajón de tierra']], bien: 'La idea justa cubre todo el párrafo y no promete de más.' },
      'El párrafo dice cuánto se aprende en la huerta: lluvia, fracciones y plagas. La frase de Camilo es un ejemplo y «todas las clases» exagera.',
      'Una idea justa vale para todo el párrafo. Desconfía de las palabras que lo abarcan todo, como «todas» o «siempre».'),
    x('pilares', 'El techo es la idea principal. Lleva abajo lo que la sostiene y al patio lo que solo adorna.', { doc: HUERTA, idea: 'Una terraza olvidada se volvió un lugar donde se aprende',
      ...F(['Con una tabla de lluvia aprenden a regar.', 0, '¿Muestra algo que se aprende en la huerta?'], ['Los grandes enseñan a los de sexto a trasplantar.', 0, '¿Muestra algo que se aprende allí?'], ['Cada problema terminó en una nueva lección.', 0, '¿Muestra que hasta los problemas enseñaron?'],
        ['La terraza queda en el tercer piso.', 1, 'Si quedara en el segundo, ¿cambiaría la idea?'], ['Las tejas eran viejas.', 1, 'Si las tejas fueran nuevas, ¿cambiaría la idea?']),
      bien: 'Tres hechos sostienen la idea; el piso y las tejas son adornos.' },
      'Regar con una tabla, enseñar a trasplantar y aprender de los problemas muestran que allí se aprende. El piso de la terraza y las tejas no cambian la idea.',
      'Quita cada oración y mira si la idea principal queda igual de firme. Si no cambia nada, solo adorna.'),
    x('todo-o-parte', 'Todas suenan bien. ¿Cuáles **dice el texto** y cuáles no?', { doc: HUERTA, rot: ['lo dice el texto', 'solo suena cierto'],
      fichas: ['La idea nació en la clase de ciencias.', 'Comer lo de la huerta mejora las notas.', 'Una plaga acabó con la lechuga.', 'Todos los colegios deberían tener una huerta.', 'Los de sexto aprenden a trasplantar.'], va: [0, 1, 0, 1, 0],
      mira: ['Busca dónde nació la idea, en el párrafo 2.', '¿Algún párrafo habla de notas?', 'Busca qué pasó el primer año.', 'El texto habla de un colegio: ¿pide algo para todos?', 'Busca quién les enseña a los de sexto.'],
      luz: [[2, 'en la clase de ciencias'], [4, 'enseñan a los de sexto a trasplantar'], [5, 'acabó con la lechuga']], bien: 'Sonar bien no es estar en el texto.' },
      'La clase de ciencias, la plaga y los de sexto están escritos. Las notas y la huerta en todos los colegios pueden sonar bien, pero el texto no las dice.',
      'Antes de aceptar cada frase, señala en el texto la oración que la dice. Si solo la apoya lo que tú piensas, no está.'),
    x('tacha-resumen', 'Este resumen salió muy largo. Tacha las dos oraciones que no hacen falta.', { doc: HUERTA,
      lineas: ['Una terraza abandonada se volvió huerta.', 'Allí había tejas viejas.', 'En la huerta se aprenden ciencias y matemáticas.', 'Mejoró la convivencia entre los grupos.', 'Camilo está en décimo.', 'Los problemas también enseñaron y vendrán más huertas.'],
      ...S([1, 4], { 0: 'Es el cambio de todo el texto.', 2: 'Es lo que se aprende.', 3: 'Es el otro resultado.', 5: 'Es el cierre del texto.' }), bien: 'Cambio, aprendizaje, convivencia y cierre.' },
      'Las tejas y el curso de Camilo son detalles: sin ellos el resumen se entiende igual.',
      'Quita cada oración y pregúntate si todavía se entiende qué pasó y qué se logró. Lo que sobra es un detalle.'),
    x('donde-mirar', 'De cada párrafo solo ves el comienzo. Lleva cada pregunta al párrafo donde la buscarías.', { doc: HUERTA,
      ...F(['¿Para qué llevan una tabla de lluvia?', 2, 'Busca el comienzo que habla de lo que se aprende.'], ['¿Cómo cambiaron las peleas?', 3, 'Busca el comienzo que habla de la convivencia.'], ['¿Qué dañó la lechuga?', 4, 'Busca el comienzo que anuncia problemas.']),
      luz: [[3, 'una tabla con la lluvia de cada semana'], [4, 'una sola pelea'], [5, 'una plaga de hormigas']], bien: 'El comienzo de un párrafo anuncia lo que trae.' },
      'El párrafo 3 empieza con lo que se aprende, el 4 con la convivencia y el 5 con los problemas.',
      'Subraya la palabra clave de cada pregunta y busca qué comienzo de párrafo la promete.'),
  ]);

  // ------------------------------------------------------------------------------------ 2 · palabras que no conozco
  const l2 = leccion('icf-lc-bases-2', 'Palabras que no conozco', guion(
    ['No te detengas', 'Una palabra desconocida no es una pared. Se sigue leyendo: casi siempre la oración o la siguiente la explican.'],
    ['Las pistas', 'Hay pistas que definen («es decir», una coma), que comparan («como una esponja»), que dan un ejemplo o que oponen («en apariencia pobre, pero…»).'],
    ['Palabras que apuntan', '«Él», «esos», «la» o «uno» apuntan a algo dicho antes: se busca hacia atrás lo que concuerda.'],
    ['Probar el significado', 'Para elegir un significado se pone en el lugar de la palabra y se lee la oración completa: se queda el que no cambia el sentido.']), [
    x('subraya-rasgo', 'No sabes qué es una **turbera**. Subraya la oración del párrafo 2 que lo explica.', { doc: PARAMO, nums: [2], n: 1, va: ['2.2'],
      mira: { '2.0': 'Dice cuál es el trabajo del páramo; no nombra la turbera.', '2.1': 'Describe el suelo, pero aún no dice qué es una turbera.', '2.3': 'Compara el suelo con una esponja; la palabra ya se explicó antes.' },
      bien: '«Es decir» anuncia la explicación de la palabra.', falta: 'Busca la oración donde aparece la palabra.' },
      'La tercera oración dice «turberas, es decir, capas de musgo y materia vegetal»: la explicación viene justo después de la palabra.',
      'Busca la oración donde aparece la palabra y mira qué viene justo después de ella.'),
    x('cambia-palabra', 'Pon en cada hueco lo que dice lo mismo que la palabra tachada. Sobran dos.', { doc: PARAMO,
      frases: [[2, 'que pueden ', 'retener', ' muchas veces su propio peso en agua'], [3, 'que lo protegen de las ', 'heladas', ' de la noche'], [4, 'Si el páramo se seca, esos ', 'nacimientos', ' desaparecen']],
      ...F(['guardar', 0, '¿Qué hace la turbera con el agua: la suelta de una vez o la conserva?'], ['los fríos muy fuertes', 1, '¿De qué protege una cobija de lana en la noche?'], ['lugares donde brota el agua', 2, 'Lee la oración anterior: ¿qué brota del suelo esponjoso?'],
        ['soltar', null, 'Eso es lo contrario: el suelo suelta el agua en los meses secos.'], ['los partos', null, 'Es otro sentido de la palabra: aquí se habla de ríos, no de bebés.']), bien: 'El texto explica cada palabra a su alrededor.' },
      'Retener es guardar, las heladas son los fríos de la noche y los nacimientos son los lugares donde brotan los ríos. «Partos» es otro sentido de la palabra que no va en esta oración.',
      'Pon cada ficha en lugar de la palabra tachada y lee la oración completa. La buena no cambia el sentido.'),
    x('pista-tipo', 'Cada palabra difícil trae una pista distinta. Ata cada tipo de pista a la oración que la tiene.', { doc: PARAMO,
      lineas: ['Forma turberas, es decir, capas de musgo.', 'Hojas con pelos finos, como una cobija de lana.', 'Ese paisaje, en apariencia pobre, trabaja día y noche.', 'Es frágil. Un frailejón crece apenas un centímetro al año.'],
      ...T(['la explica con «es decir»', 0, 'Busca la oración con «es decir».'], ['la compara con algo de otra clase', 1, 'Busca «como» seguido de algo que no es del páramo.'], ['la aclara con un contraste', 2, 'Busca algo que parece una cosa y es otra.'], ['la muestra con un ejemplo', 3, 'Busca un caso concreto con números.']),
      bien: 'Definición, comparación, contraste y ejemplo.' },
      '«Es decir» define, «como una cobija» compara, «en apariencia pobre» contrasta con lo que trabaja y el centímetro al año es un ejemplo de lo frágil.',
      'Mira la palabra que viene antes de la pista: «es decir» define, «como» compara y un caso con números es un ejemplo.'),
    x('signo-oficio', 'Los signos también explican palabras. Ata cada oficio al signo que lo hace.', { doc: PARAMO, texto: 'El páramo es un ecosistema |(|frío y húmedo) que guarda agua|.| Se dice que el frailejón «ordeña» las nubes|:| saca agua del aire.',
      ...T(['abre una aclaración', 0, 'Busca el signo que encierra cómo es el ecosistema.'], ['anuncia qué quiere decir lo anterior', 2, 'Busca el signo que va antes de «saca agua del aire».']), bien: 'El paréntesis aclara y los dos puntos explican.' },
      'El paréntesis encierra cómo es el ecosistema y los dos puntos anuncian qué quiere decir que el frailejón «ordeña» las nubes.',
      'Mira qué queda dentro de cada signo o justo después de él: si explica lo anterior, ese es su oficio.'),
    x('tira-referente', 'Ata cada palabra a aquello a lo que apunta.', { doc: PARAMO, texto: '|El frailejón| tiene |hojas| cubiertas de pelos finos. Estas atrapan las gotas de |la niebla|, y así él lleva agua hasta |el suelo|.',
      ...T(['«Estas», en «Estas atrapan las gotas»', 1, 'Femenino y plural: ¿qué tiene pelos y atrapa gotas?'], ['«él», en «él lleva agua»', 0, 'Masculino y singular: ¿quién lleva el agua hasta el suelo?']), bien: 'Las hojas atrapan las gotas y el frailejón lleva el agua.' },
      '«Estas» es femenino y plural: las hojas, que atrapan las gotas. «Él» es masculino y singular y lleva el agua hasta el suelo: el frailejón.',
      'Busca hacia atrás lo que concuerde en género y número, y pruébalo en la oración.'),
    x('ajusta-alcance', 'Mueve cada perilla hasta que la oración diga lo mismo que el texto.', { doc: PARAMO,
      filas: [{ antes: 'Una turbera es', topes: ['un río que corre bajo tierra', 'una capa de musgo que guarda agua', 'una planta con hojas peludas'], va: 1 },
        { antes: 'Que el suelo se compacte quiere decir que', topes: ['se vuelve más fértil', 'se llena de agua', 'se aprieta y guarda menos agua'], va: 2 },
        { antes: 'Que el frailejón «ordeñe» las nubes quiere decir que', topes: ['saca agua de la niebla', 'da leche', 'hace llover'], va: 0 }],
      mira: ['Relee la oración de «es decir» del párrafo 2.', 'Relee la explicación que sigue a «compacta» en el párrafo 5.', 'Relee lo que viene después de los dos puntos en el párrafo 3.'],
      luz: [[2, 'capas de musgo y materia vegetal'], [3, 'saca agua del aire'], [5, 'se aprieta y pierde los espacios']], bien: 'Cada palabra significa lo que el texto explica.' },
      'Una turbera es una capa de musgo que guarda agua, compactarse es apretarse y perder espacio, y «ordeñar» las nubes es sacar agua de la niebla.',
      'No uses lo que la palabra significa en otra parte: busca la explicación que el mismo texto da cerca de ella.'),
    x('comprueba-apuesta', 'Alguien entendió que «frágil» quiere decir que el suelo del páramo se daña, pero se recupera en pocos años. Subraya la oración del párrafo 5 que lo **desmiente**.', { doc: PARAMO, nums: [5], apuesta: 'El suelo se daña, pero se recupera en pocos años.',
      ...S(['5.3'], { '5.0': 'Solo dice que es frágil; no dice cuánto tarda en arreglarse.', '5.1': 'Habla del frailejón, no de cuánto tarda el suelo en recuperarse.', '5.2': 'Cuenta cómo se daña el suelo, no cuánto tarda en volver.', '5.4': 'Habla de cuidar, no de recuperar.' }),
      bien: '«Puede tomar siglos» desmiente que se arregle rápido.' },
      '«Recuperarlo puede tomar siglos» muestra que frágil quiere decir que se daña fácil y tarda muchísimo en recuperarse.',
      'Lee lo que dice el párrafo justo después de contar cómo se daña el suelo.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón: ¿el texto la dice, se deduce o no hay de dónde sacarla?', { doc: PARAMO, nums: [3, 4], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['Las hojas del frailejón atrapan gotas de niebla.', 0, 'Busca qué hacen sus hojas con la niebla.'], ['Sin frailejones llegaría menos agua al suelo.', 1, 'No está con esas palabras: ¿qué pasa si nadie atrapa la niebla?'], ['El frailejón es la planta más alta del páramo.', 2, '¿Algún párrafo habla de su altura comparada con otras?'], ['Parte del agua de Bogotá nace en un páramo.', 0, 'Busca las ciudades del párrafo 4.']),
      luz: [[3, 'atrapan las gotas de la niebla'], [4, 'nace en un páramo']], bien: 'Escrito, pensado con lo escrito o inventado.' },
      'Las gotas de niebla y el agua de Bogotá están escritas; que llegue menos agua sin frailejones sale de juntar ideas; su altura no aparece.',
      'Busca primero si está escrita. Si no, pregunta qué oraciones tendrías que juntar para llegar a ella.'),
  ]);

  // ----------------------------------------------------------------------------------------- 3 · conectores básicos
  const l3 = leccion('icf-lc-bases-3', 'Conectores básicos', guion(
    ['Las bisagras', 'Los **conectores** unen dos ideas y dicen cómo se relacionan. «Y», «además» y «también» suman; «pero», «sin embargo» y «en cambio» oponen.'],
    ['Causa y consecuencia', '«Porque», «pues» y «ya que» dan la causa; «por eso», «así que» y «por lo tanto» sacan la consecuencia.'],
    ['Ejemplo y orden', '«Por ejemplo» trae un caso. «Primero», «luego» y «finalmente» ordenan en el tiempo, y «en primer lugar» ordena las razones.'],
    ['Conceder', '«Aunque» reconoce algo para después decir lo contrario: lo importante viene en la otra parte de la oración.']), [
    x('genero-o-cita', 'Lleva cada conector del texto a lo que hace. Algunos van en el mismo lugar.', { doc: CICLOVIA, rot: ['suma una idea', 'opone una idea', 'da una causa', 'saca una consecuencia'],
      ...F(['además', 0, '¿Agrega otra razón a la que ya se dio?'], ['sin embargo', 1, '¿Lo que sigue va en contra de lo anterior?'], ['porque', 2, '¿Responde a «por qué»?'], ['por eso', 3, '¿Lo que sigue es el resultado de lo anterior?'], ['en cambio', 1, '¿Compara dos cosas distintas?'], ['ya que', 2, '¿Explica la razón de algo?']),
      luz: [[2, 'Además'], [2, 'Por eso'], [3, 'en cambio'], [4, 'ya que']], bien: 'Sumar, oponer, explicar y concluir.' },
      '«Además» suma; «sin embargo» y «en cambio» oponen; «porque» y «ya que» dan la causa, y «por eso» saca la consecuencia.',
      'Tapa el conector y di con tus palabras qué pasa entre las dos ideas: ¿se suma, choca, se explica o resulta?'),
    x('bisagras', 'Pon en cada hueco el conector que une las dos ideas. Sobran dos.', { doc: CICLOVIA,
      pares: [['La ciclovía empezó como una idea pequeña;', 'hoy la copian ciudades de todo el mundo.'], ['Algunos comerciantes venden menos', 'sus clientes no pueden llegar en carro.'], ['No hay que construir nada.', 'la ciudad casi no gasta dinero en ella.']],
      ...F(['sin embargo,', 0, 'Opone: ¿dónde lo segundo sorprende frente a lo primero?'], ['porque', 1, 'Da la causa: ¿dónde lo segundo explica por qué pasa lo primero?'], ['Por eso,', 2, 'Concluye: ¿dónde lo segundo es el resultado de lo primero?'], ['Por ejemplo,', null, 'Traería un caso: ninguna segunda idea es un caso de la primera.'], ['Primero,', null, 'Ordenaría pasos en el tiempo: ninguna pareja cuenta pasos.']),
      bien: 'Oponer, explicar y concluir.' },
      'De algo pequeño a algo mundial hay un contraste; no llegar en carro explica por qué venden menos, y no construir nada trae como resultado que se gaste poco.',
      'Antes de mirar las fichas, di qué hace la segunda idea frente a la primera: ¿choca, explica o resulta?'),
    x('pinta-tipos', 'Pinta cada oración según lo que marca su conector.', { doc: CICLOVIA, plumas: ['causa', 'consecuencia', 'contraste'],
      ...P(['Venden menos porque sus clientes no llegan en carro.', 0, '¿«Porque» dice por qué pasa algo o qué resulta?'], ['Por eso, en una cuadra hay familias y abuelos.', 1, '¿«Por eso» da la razón o el resultado?'],
        ['Entre semana hay afán; en cambio, el domingo es un parque.', 2, '¿Se comparan dos cosas distintas?'], ['Venden más, ya que miles pasan a pie.', 0, '¿«Ya que» explica la razón o el resultado?'], ['Los domingos se camina sin afán, pero entre semana todo es prisa.', 2, '¿«Pero» une ideas que van juntas o que chocan?']),
      bien: 'Porque y ya que, causa; por eso, consecuencia; en cambio y pero, contraste.' },
      '«Porque» y «ya que» dan la causa, «por eso» trae el resultado, y «en cambio» y «pero» marcan un contraste.',
      'Busca el conector de cada oración y pregúntate si responde «¿por qué?», «¿y entonces?» o si une dos cosas que chocan.'),
    x('linea-vida', 'Lleva cada momento de la ciclovía a su lugar en el tiempo.', { doc: CICLOVIA, rot: ['al principio', 'luego', 'al final y hoy'],
      ...F(['Era un experimento.', 0, 'Busca qué fue «primero».'], ['Empezó como una idea pequeña.', 0, 'Busca cómo empezó hace varias décadas.'], ['Se volvió una costumbre.', 1, 'Busca qué fue «luego».'], ['Es un orgullo que copian otras ciudades.', 2, 'Busca qué fue «finalmente» y qué pasa «hoy».']),
      luz: [[1, 'empezó hace varias décadas como una idea pequeña'], [5, 'Primero fue un experimento; luego, una costumbre; finalmente, un orgullo']], bien: 'Primero, luego, finalmente: el orden en el tiempo.' },
      'Primero fue un experimento, una idea pequeña; luego, una costumbre, y finalmente un orgullo que hoy copian ciudades de todo el mundo.',
      'Busca las palabras que ordenan en el tiempo: «primero», «luego», «finalmente» y «hoy».'),
    x('ordena-texto', 'Se desordenaron los comienzos de los párrafos. El primero está en su puesto: ordena los demás.', { doc: CICLOVIA, fija: 1, ini: [0, 3, 1, 4, 2],
      tiras: ['Cada domingo, en muchas ciudades colombianas, algunas avenidas cambian de dueño.', '¿Por qué tuvo tanto éxito? En primer lugar, porque es barata.', 'En segundo lugar, la ciclovía cambia la manera de ver la ciudad.', 'Aunque casi todos la disfrutan, la ciclovía también tiene críticos.', 'Primero fue un experimento; luego, una costumbre; finalmente, un orgullo.'],
      mira: ['', '«En primer lugar» abre la lista de razones.', '«En segundo lugar» va después del primero.', 'Las críticas llegan después de las razones del éxito.', 'Este comienzo resume toda la historia: va al final.'], bien: 'Presentación, dos razones, críticas y cierre.' },
      'Primero se presenta la ciclovía, luego vienen la primera y la segunda razón, después las críticas y al final el resumen.',
      'Guíate por los conectores de orden: «en primer lugar», «en segundo lugar», «aunque» y «finalmente».'),
    x('descarta-prueba', 'Estas tres opciones son falsas. Ata cada una a la oración del párrafo 4 que la desmiente.', { doc: CICLOVIA, nums: [4], pregunta: 'Queda en pie', queda: 'La ciclovía tiene críticos, pero también comerciantes que ganan con ella.',
      ...T(['Nadie critica la ciclovía.', 0, 'Busca la oración que empieza con «Aunque».'], ['Todos los comerciantes venden menos.', 3, 'Busca lo que cuentan «otros comerciantes».'], ['Los vecinos solo se quejan de los carros.', 2, 'Busca de qué se quejan otros vecinos.']),
      bien: '«Aunque» y «sin embargo» muestran las dos caras.' },
      '«Aunque» reconoce que hay críticos; «sin embargo, otros comerciantes cuentan que venden más» muestra que no todos pierden, y los vecinos se quejan del ruido.',
      'Saca la palabra clave de cada opción y busca qué dice el párrafo justo sobre ella. Fíjate en lo que viene después de «aunque» y de «sin embargo».'),
    x('mapa-margen', 'Lleva al margen qué hace cada párrafo. Sobra una nota.', { doc: CICLOVIA,
      ...F(['presenta la costumbre', 0, 'Busca qué pasa «cada domingo».'], ['da la primera razón del éxito', 1, 'Busca «En primer lugar».'], ['da la segunda razón', 2, 'Busca «En segundo lugar».'], ['muestra las críticas y una respuesta', 3, 'Busca «Aunque» y «Sin embargo».'], ['cierra con lo que demuestra', 4, 'Busca «finalmente».'], ['cuenta cómo nació en otro país', null, 'El texto no dice dónde nació.']),
      luz: [[2, 'En primer lugar'], [3, 'En segundo lugar'], [4, 'Aunque'], [5, 'demuestra']], bien: 'Los conectores dicen qué hace cada párrafo.' },
      'Los conectores del comienzo de cada párrafo («en primer lugar», «en segundo lugar», «aunque», «finalmente») anuncian lo que hace cada uno.',
      'Lee el conector con que empieza cada párrafo: casi siempre anuncia lo que ese párrafo hace.'),
    x('sella-parrafo', '«Según el texto, la ciclovía tuvo éxito por todo esto, **EXCEPTO**:» Ata cada opción al párrafo que la dice.', { doc: CICLOVIA,
      ...T(['Es barata', 1, 'Busca «En primer lugar».'], ['No exige una bicicleta costosa', 1, 'Busca «Además».'], ['Cambia la manera de ver la ciudad', 2, 'Busca «En segundo lugar».'], ['Da premios a quien más pedalea', 5, '¿Algún párrafo habla de premios?']),
      luz: [[2, 'porque es barata'], [2, 'no exige tener una bicicleta costosa'], [3, 'cambia la manera de ver la ciudad']], bien: 'La opción sin párrafo es la respuesta.' },
      'Que es barata y que no exige bicicleta están en el párrafo 2, y la nueva mirada a la ciudad en el 3. Los premios no aparecen: es la respuesta.',
      'Los conectores «en primer lugar» y «en segundo lugar» marcan las razones del éxito: busca allí cada opción.'),
  ]);

  // ------------------------------------------------------------------------------ 4 · un texto largo, párrafo a párrafo
  const l4 = leccion('icf-lc-bases-4', 'Un texto largo, párrafo a párrafo', guion(
    ['Primero la pregunta', 'Ante un texto largo, se lee primero qué pide la pregunta: dónde buscar, de qué y qué opción se pide.'],
    ['Un párrafo a la vez', 'Se lee un párrafo, se para y se le pone una etiqueta corta: qué hace o de qué habla. Así se arma un mapa del texto.'],
    ['Resumir cada parte', 'Cada etiqueta es una idea pequeña. Juntas, en orden, son el resumen del texto entero.'],
    ['El mapa sirve', 'Con el mapa no hay que releer todo: se va directo al párrafo donde está la respuesta, también en las preguntas EXCEPTO.']), [
    x('lee-la-orden', 'Antes de las opciones está la orden. Subraya las tres partes que dicen **dónde** buscar, **de qué** y **cuál** opción se pide.', { doc: CAFE, n: 3,
      orden: 'De acuerdo con |el texto|, en |el párrafo 3| se describen |los pasos del beneficio|. |Todos| se mencionan, |EXCEPTO|:', va: [3, 5, 9],
      mira: { 1: 'Vale para cualquier pregunta: no dice dónde buscar.', 7: 'Es parte de la frase, pero no dice qué opción se pide.' }, bien: 'Dónde, de qué y cuál: el párrafo 3, el beneficio y la que no está.' },
      'La orden dice dónde (el párrafo 3), de qué (los pasos del beneficio) y cuál opción se pide (la que NO se menciona).',
      'Busca un lugar del texto, un tema y una palabra en mayúsculas: esas tres partes guían la búsqueda.'),
    x('donde-mirar', 'De cada párrafo solo ves el comienzo. Lleva cada pregunta al párrafo donde la buscarías.', { doc: CAFE,
      ...F(['¿Por qué la cosecha se hace a mano?', 1, 'Busca el comienzo que habla de una ladera.'], ['¿Dónde le quitan la cascarilla?', 3, 'Busca el comienzo con el grano seco.'], ['¿Qué pasa en los hornos?', 4, 'Busca el comienzo que nombra la tostión.'], ['¿Quién recibe la parte más pequeña?', 5, 'Busca el comienzo que habla de cómo se reparte.']),
      luz: [[2, 'no entra ninguna máquina'], [4, 'una trilladora'], [5, 'más de doscientos grados'], [6, 'una parte pequeña']], bien: 'Cada pregunta tiene su párrafo.' },
      'La ladera está en el 2, la trilladora en el 4, los hornos en el 5 y el reparto del dinero en el 6.',
      'Subraya la palabra clave de cada pregunta y busca qué comienzo de párrafo la promete.'),
    x('mapa-margen', 'Arma el mapa: lleva al margen qué hace cada párrafo. Sobra una nota.', { doc: CAFE,
      ...F(['presenta el viaje del café', 0, 'Busca el párrafo de los cinco minutos.'], ['cuenta la cosecha', 1, 'Busca la ladera y los frutos rojos.'], ['explica el beneficio', 2, 'Busca la despulpadora y los tanques.'], ['cuenta la trilla y el viaje', 3, 'Busca el pergamino y los puertos.'],
        ['explica la tostión', 4, 'Busca los hornos.'], ['muestra cómo se reparte el dinero', 5, 'Busca la parte pequeña.'], ['cierra invitando a mirar distinto la taza', 6, 'Busca «La próxima vez».'], ['da una receta para preparar tinto', null, 'El texto no enseña a preparar café.']),
      luz: [[1, 'Seguir ese recorrido'], [3, 'el beneficio'], [5, 'la tostión'], [6, 'no se reparte igual'], [7, 'La próxima vez']], bien: 'Siete párrafos, siete etiquetas.' },
      'El texto sigue el viaje en orden: presentación, cosecha, beneficio, trilla, tostión, reparto del dinero y cierre.',
      'Lee cada párrafo y ponle una etiqueta corta antes de pasar al siguiente: ¿qué paso del viaje cuenta?'),
    x('pasos-del-proceso', 'Ordena los pasos del beneficio. El primero está en su puesto.', { doc: CAFE, que: 'el proceso', de: 'El beneficio del café', fija: 1, ini: [0, 2, 3, 1],
      tiras: ['Una despulpadora quita la cáscara roja.', 'Los granos fermentan en tanques.', 'Se lavan con agua limpia.', 'Se secan al sol.'],
      mira: ['', 'Va «luego» de despulpar.', 'Va «después» de fermentar.', 'Es lo que se hace «finalmente».'], bien: 'Despulpar, fermentar, lavar y secar.' },
      'El párrafo 3 lo ordena con «primero», «luego», «después» y «finalmente»: despulpar, fermentar, lavar y secar.',
      'Busca en el párrafo 3 las palabras que ordenan: «primero», «luego», «después» y «finalmente».'),
    x('talla-idea', 'Tres resúmenes del párrafo 6: pon cada uno en su talla.', { doc: CAFE, p: 6, rot: ['se queda en un detalle', 'justa', 'dice de más'],
      ...F(['Algunas familias tuestan su propio café.', 0, 'Es cierto, pero es la última oración, no lo que dice todo el párrafo.'], ['Quien cultiva recibe poco; la mayor parte queda al final.', 1, 'Compárala con la primera oración del párrafo.'], ['El café no le deja dinero a nadie.', 2, '¿El párrafo dice que nadie gana o que se reparte desigual?']),
      luz: [[6, 'no se reparte igual']], bien: 'La idea justa cubre todo el párrafo.' },
      'El párrafo dice que el dinero se reparte desigual: poco para quien cultiva y mucho al final. Tostar en casa es un ejemplo y «a nadie» exagera.',
      'Una idea justa vale para la primera y la última oración del párrafo. Desconfía de «nadie» y «todos».'),
    x('sella-parrafo', '«Según el texto, en el viaje del café ocurre todo esto, **EXCEPTO**:» Ata cada opción al párrafo que la dice.', { doc: CAFE,
      ...T(['Se escogen solo los frutos rojos', 1, 'Busca la cosecha.'], ['Se quita la cascarilla en una trilladora', 3, 'Busca el café pergamino.'], ['Se calienta a más de doscientos grados', 4, 'Busca los hornos.'], ['Se le agrega azúcar antes de exportarlo', 7, '¿Algún párrafo habla de azúcar?']),
      luz: [[2, 'escogen solo los frutos rojos'], [4, 'le quitan la cascarilla'], [5, 'más de doscientos grados']], bien: 'La opción sin párrafo es la respuesta.' },
      'Los frutos rojos están en el 2, la trilladora en el 4 y los hornos en el 5. El azúcar no aparece en ningún párrafo: es la respuesta.',
      'Usa tu mapa: lleva cada opción al párrafo donde debería estar y mira si de verdad lo dice.'),
    x('tacha-resumen', 'Este resumen del texto salió muy largo. Tacha las dos oraciones que no hacen falta.', { doc: CAFE,
      lineas: ['El café recorre un largo camino antes de la taza.', 'Los sacos viajan en contenedores.', 'Se cosecha a mano y se beneficia en la finca.', 'Se trilla, se exporta y se tuesta.', 'En Tokio hay cafeterías.', 'Quien lo cultiva recibe la parte más pequeña.'],
      ...S([1, 4], { 0: 'Es la idea de todo el texto.', 2: 'Son los primeros pasos.', 3: 'Son los pasos siguientes.', 5: 'Es el problema que plantea el texto.' }), bien: 'Viaje, pasos y reparto: el mapa en pocas líneas.' },
      'Los contenedores y Tokio son detalles. El resumen guarda el viaje, sus pasos y el problema del reparto.',
      'Un buen resumen junta una idea por cada parte del mapa. Lo que no es un paso ni una idea, sobra.'),
    x('dentro-fuera', '«Según el **párrafo 3**…, EXCEPTO:» Lleva cada opción al lugar donde de verdad está.', { doc: CAFE, p: 3, rot: ['en el párrafo 3', 'en otro párrafo', 'en ninguno'],
      fichas: ['Los granos fermentan en tanques.', 'Se secan al sol.', 'Se quita la cascarilla en la trilladora.', 'Se escogen los frutos rojos.', 'Se muelen en la finca.'], va: [0, 0, 1, 1, 2],
      mira: ['Busca los tanques en el párrafo que está a la vista.', 'Lee la última oración del párrafo 3.', 'La cascarilla sí se nombra: abre el texto completo y mira dónde.', 'Los frutos rojos están en el texto: abre el texto completo y busca la cosecha.', 'Puede sonar posible, pero búscalo: ¿algún párrafo habla de moler?'],
      luz: [[3, 'fermentar en tanques'], [3, 'se secan al sol']], bien: 'Lo que está en otro párrafo también es intruso.' },
      'Los tanques y el sol están en el párrafo 3. La cascarilla (párrafo 4) y los frutos rojos (párrafo 2) están en el texto, pero no donde la pregunta pide. Moler no aparece.',
      'Que suene conocida no basta. Si no está en el párrafo 3, abre el texto completo y busca dónde está antes de decidir.'),
  ]);

  // ---------------------------------------------------------------------------------------------------- evaluación
  const LANCHA = {
    id: 'icf-lancha', title: 'La biblioteca que llega por el río',
    ficha: { autor: 'Redacción regional', fuente: 'Periódico del Pacífico', fecha: 'Agosto de 2026' },
    paras: [
      'En los pueblos que quedan a orillas del río, donde no llega ninguna carretera, los libros eran casi un lujo. La escuela tenía unos pocos, viejos y sin portada, y los niños los leían tantas veces que terminaban sabiéndolos de memoria. Hace cuatro años, sin embargo, empezó a llegar cada quince días una lancha pintada de amarillo con una carga distinta: cajas llenas de cuentos, enciclopedias y revistas.',
      'La idea fue de Yolanda Mosquera, una maestra jubilada que creció en uno de esos pueblos. Con donaciones de librerías y de familias de la ciudad reunió más de dos mil libros. Un pescador le presta la lancha a cambio de la gasolina. Yolanda viaja en cada recorrido, y dos jóvenes de la zona la acompañan como lectores voluntarios.',
      'Cuando la lancha atraca, el muelle se vuelve una sala de lectura. Los niños escogen dos libros cada uno y los devuelven en la siguiente visita. Mientras tanto, los voluntarios leen en voz alta para quienes todavía no saben leer, y algunos abuelos aprovechan para pedir los periódicos. «Aquí el río no nos separa: nos trae», dice Yolanda.',
      'Los resultados se notan. Según las maestras de la zona, los niños que participan leen con más fluidez y se atreven más a hablar en clase. Además, como los libros viajan de casa en casa, también los padres han empezado a leer. En uno de los pueblos, un grupo de madres formó un club de lectura que se reúne los sábados.',
      'Aun así, el proyecto es frágil. Depende de la gasolina, que es cara, y de una sola lancha, que ya necesita reparación. En la temporada seca, cuando el río baja, hay pueblos a los que no se puede llegar. Por eso Yolanda busca apoyo de la alcaldía para comprar un motor nuevo y abrir pequeñas bibliotecas fijas en cada escuela, de modo que los libros no dependan solo del agua.',
    ],
  };
  const Q = preg(LANCHA, 'lectura');
  return mundo('icf-lc-bases', 'Leer por Partes', 'lectura', [l1, l2, l3, l4], [
    ['icf-lc-bases-1', 'El tema es de qué habla todo el texto, no un detalle de un párrafo.',
      Q('¿De qué trata principalmente el texto?', ['De una biblioteca que lleva libros en lancha a pueblos sin carretera', 'De la vida de los pescadores del río', 'De cómo se repara el motor de una lancha', 'De los periódicos que leen los abuelos'], 0,
        'Todos los párrafos hablan de la biblioteca de la lancha: cómo empezó, cómo funciona, qué logró y qué la amenaza. Los pescadores, el motor y los periódicos son detalles.',
        'Busca lo que se repite en todos los párrafos, no lo que aparece una sola vez.')],
    ['icf-lc-bases-1', 'La idea principal dice qué pasa con el tema y vale para todo el texto.',
      Q('¿Cuál enunciado expresa mejor la idea principal del texto?', ['La lancha amarilla necesita una reparación urgente', 'Una biblioteca en lancha acercó los libros a pueblos aislados, aunque el proyecto es frágil', 'Todos los niños del río ya leen con fluidez', 'Yolanda Mosquera fue maestra durante muchos años'], 1,
        'La idea principal junta lo que logró la biblioteca y lo que la pone en riesgo. La reparación y la historia de Yolanda son detalles, y «todos los niños» exagera.',
        'Descarta las opciones que solo hablan de un párrafo y las que dicen más de lo que el texto dice.')],
    ['icf-lc-bases-1', 'La idea de un párrafo cubre todas sus oraciones, sin quedarse en un ejemplo.',
      Q('La idea principal del párrafo 4 es que:', ['Las madres de un pueblo se reúnen los sábados', 'Las maestras de la zona leen mucho', 'Los niños ya no necesitan ir a la escuela', 'La biblioteca mejoró la lectura de los niños y llevó libros a las familias'], 3,
        'El párrafo empieza con «Los resultados se notan» y cuenta los cambios en los niños y en los padres. El club de madres es un ejemplo.',
        'Lee la primera oración del párrafo: anuncia de qué tratan las demás.')],
    ['icf-lc-bases-2', 'El sentido de una palabra se prueba en su oración.',
      Q('En el párrafo 3, la expresión «cuando la lancha atraca» quiere decir:', ['Cuando la lancha es asaltada', 'Cuando la lancha se hunde', 'Cuando la lancha llega y se detiene en el muelle', 'Cuando la lancha sale del pueblo'], 2,
        'Justo después dice que el muelle se vuelve una sala de lectura: la lancha llegó y se detuvo allí. «Asaltar» es otro sentido de la palabra que no cabe en la oración.',
        'Lee lo que pasa justo después en la misma oración: ¿dónde está la lancha?')],
    ['icf-lc-bases-2', 'El texto suele explicar una palabra con un ejemplo cercano.',
      Q('En el párrafo 5, la palabra «frágil» significa que el proyecto:', ['Está hecho de vidrio', 'Tiene muchos libros rotos', 'Es muy pequeño', 'Puede detenerse con facilidad'], 3,
        'Las oraciones siguientes lo explican: depende de gasolina cara, de una sola lancha dañada y del nivel del río. Cualquiera de esas cosas lo puede detener.',
        'Lee lo que viene después de «frágil»: ¿qué cosas pueden hacer que el proyecto se acabe?')],
    ['icf-lc-bases-2', 'Una palabra que apunta se entiende buscando hacia atrás.',
      Q('En el párrafo 2, «la acompañan» se refiere a que los jóvenes acompañan a:', ['Los niños', 'La gasolina', 'Yolanda Mosquera', 'La ciudad'], 2,
        'Justo antes se dice que Yolanda viaja en cada recorrido: «la» es femenino y singular y apunta a ella. Los niños son plural y la gasolina no se acompaña.',
        'Pon cada opción en el lugar de «la» y lee la oración completa: ¿a quién acompañan como lectores?')],
    ['icf-lc-bases-3', '«Sin embargo» presenta algo que contrasta con lo anterior.',
      Q('En el párrafo 1, la expresión «sin embargo» introduce:', ['Un cambio frente a la falta de libros que se acaba de describir', 'Una causa de que hubiera pocos libros', 'Un ejemplo de los libros viejos', 'Una conclusión de todo el texto'], 0,
        'Primero se describe que casi no había libros; «sin embargo» anuncia lo contrario: empezó a llegar la lancha cargada de libros.',
        'Compara lo que se dice antes y después del conector: ¿van en la misma dirección o chocan?')],
    ['icf-lc-bases-3', '«Además» suma una idea a la anterior.',
      Q('En el párrafo 4, la palabra «Además» sirve para:', ['Oponer dos resultados', 'Agregar otro resultado al que ya se mencionó', 'Explicar la causa de que los niños lean', 'Cerrar el texto'], 1,
        'Primero se dicen los resultados en los niños; «además» suma otro: también los padres leen.',
        'Pregúntate si lo que sigue choca con lo anterior, lo explica o se suma.')],
    ['icf-lc-bases-3', '«Por eso» presenta lo que se hace como resultado de lo anterior.',
      Q('En el párrafo 5, lo que viene después de «Por eso» es:', ['La causa de que la gasolina sea cara', 'Una consecuencia de los problemas que se acaban de nombrar', 'Un ejemplo de pueblos sin carretera', 'Una opinión contraria a la de Yolanda'], 1,
        'Como el proyecto depende de la gasolina, de una lancha dañada y del río, Yolanda busca apoyo: es lo que resulta de esos problemas.',
        'Fíjate qué se dijo antes del conector y qué hace Yolanda después: ¿es la causa o el resultado?')],
    ['icf-lc-bases-4', 'Para saber qué hace un párrafo, mira qué agrega frente al anterior.',
      Q('El párrafo 2 cumple la función de:', ['Presentar quién tuvo la idea y cómo la puso en marcha', 'Describir lo que pasa en el muelle', 'Contar los resultados del proyecto', 'Mostrar las dificultades del proyecto'], 0,
        'El párrafo 2 cuenta que la idea fue de Yolanda, cómo reunió los libros y quién le ayuda con la lancha. El muelle, los resultados y las dificultades vienen después.',
        'Ponle una etiqueta corta a cada párrafo y mira cuál corresponde al segundo.')],
    ['icf-lc-bases-4', 'Con el mapa de párrafos se va directo a la respuesta.',
      Q('Para saber qué hacen los niños cuando llega la lancha, hay que leer el párrafo:', ['1', '2', '3', '5'], 2,
        'El párrafo 3 empieza «Cuando la lancha atraca» y cuenta que los niños escogen dos libros y los devuelven en la siguiente visita.',
        'Busca el párrafo cuyo comienzo habla de la llegada de la lancha.')],
    ['icf-lc-bases-4', 'En una pregunta EXCEPTO, cada opción se busca en su párrafo; la que no está es la respuesta.',
      Q('Según el texto, son dificultades del proyecto, EXCEPTO:', ['El precio de la gasolina', 'Una lancha que necesita reparación', 'Los pueblos sin acceso en la temporada seca', 'Que los niños no devuelven los libros'], 3,
        'Las tres primeras están en el párrafo 5. El texto dice que los niños devuelven los libros en la siguiente visita: esa no es una dificultad.',
        'Vuelve al párrafo de los problemas y marca cada opción que encuentres allí.')],
  ]);
})());
;
//#archivo js/courses/preicfes-ma-datos.js
// Preicfes · Matemáticas · mundo 1 «Datos y Gráficas» (spec 2026-11-20-curso-preicfes). Es lo que más pregunta la prueba:
// leer tablas y gráficas con su escala, promedios y qué se puede concluir de una muestra. Estándar de diez: juegos distintos de una
// ronda, uno en movimiento y la zona de examen. Problemas con números y contextos propios.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, sol, err, opc } = ICF;

  const l1 = leccion('icf-ma-datos-1', 'Leer tablas y gráficas', [
    sc(6, 'Una gráfica es una tabla dibujada: cada barra, punto o porción guarda un número. Antes de mirar alturas hay que leer **la escala**: cuánto vale cada raya.', { title: 'Primero, la escala' }),
    sc(7, 'Ejemplo: en una gráfica de lluvias, las rayas van de 25 en 25 mm. Una barra que llega a la mitad entre 50 y 75 vale 62.5 mm, no 60.', { title: 'Rayas de 25 en 25' }),
    sc(7, 'Para comparar dos momentos se usa el **cambio** (cuánto subió) y el **cambio porcentual** (cuánto subió comparado con lo de antes). Pasar de 8 a 12 es subir 4, un 50 %; pasar de 40 a 46 es subir 6, solo un 15 %.', { title: 'Cambio y cambio porcentual' }),
    sc(6, 'En una gráfica circular el todo es 360°: cada 1 % son 3.6°. Un sector de 90° es la cuarta parte, el 25 %.', { title: 'La torta: 360° = 100 %' }),
    sc(6, 'La pregunta típica: «¿cuál afirmación es correcta según la gráfica?». Se revisa cada opción contra los números, una por una, sin suponer lo que la gráfica no muestra.', { title: 'Afirmación por afirmación' }),
  ], [
    x('lee-escala', 'Una tienda escolar anotó los jugos de tres sabores. Pon cuántos se vendieron de **cada uno** y el **total**.', { vals: [70, 45, 35], rot: ['mora', 'lulo', 'mango'], hi: 80, st: 20, et: ['mora', 'lulo', 'mango', 'total'], ops: ['+', '+', '='], metas: ['70', '45', '35', '150'], fichas: ['70', '45', '35', '150', '65', '41', '31'],
      mira: ['Está a mitad de camino entre 60 y 80.', 'Está a un cuarto del camino entre 40 y 60.', 'Está a tres cuartos del camino entre 20 y 40.', 'Suma las tres barras.'], trampas: { '0:65': 'Cada línea vale 20: la mitad son 10, no 5.', '1:41': 'Un cuarto de 20 son 5, no 1.', '2:31': 'Tres cuartos de 20 son 15, no 11.' }, ok: 'Primero la escala, luego la punta.' },
      'Las líneas van de 20 en 20: $60 + 10$, $40 + 5$ y $20 + 15$. En total, $70 + 45 + 35 = 150$.', 'Mira cuánto vale cada línea del eje y qué parte de ese espacio alcanza cada barra.'),
    x('pasa-tabla', 'Una encuesta preguntó cómo llegan al colegio: bus **180**, bicicleta **60**, a pie **120**. Pasa la tabla a la gráfica.', { vals: [180, 60, 120], rot: ['bus', 'bici', 'a pie'], hi: 200, st: 40, paso: 20 },
      'Las líneas van de 40 en 40: 120 cae en una línea; 180 y 60 van a mitad de camino entre dos.', 'Cada línea vale 40. ¿Cuánto es la mitad de ese espacio?'),
    x('mayor-tramo', 'La emisora escolar cuenta sus seguidores (en cientos) cada mes. Toca el tramo que más creció **en porcentaje**.', { v: [10, 15, 21, 30] },
      'De 10 a 15 sube $\\tfrac{5}{10} = 50\\,\\%$; de 15 a 21, 40 %; de 21 a 30, cerca de 43 %. El último sube más unidades, pero no más porcentaje.', 'Divide lo que subió cada tramo entre el valor con que empezó ese tramo.'),
    x('barra-baja', 'Un embalse tenía **60** millones de litros y en la sequía bajó el **40 %**. Arrastra la barra hasta donde debe quedar.', { a: 60, pc: 40, max: 96 },
      'El 40 % de 60 son 24: quedan $60 - 24 = 36$.', 'El porcentaje es de lo que había antes. Halla cuánto se pierde y réstalo.'),
    x('ida-vuelta-porciento', 'El dólar de una casa de cambio pasa de 40 a 50 y después vuelve a 40 (en cientos de pesos). Pon el **cambio en porcentaje** de cada paso.', { a: 40, b: 50, et: ['40 → 50', '50 → 40'], metas: ['+25 %', '−20 %'], fichas: ['+25 %', '−20 %', '+20 %', '−25 %', '+10 %', '−10 %'],
      mira: ['Sube 10: compáralo con lo que valía antes de subir.', 'Baja 10: compáralo con lo que valía antes de bajar.'], trampas: { '0:+20 %': 'Dividiste entre 50; lo de antes es 40.', '0:+10 %': '10 son las unidades que subió, no el porcentaje.', '1:−25 %': 'Dividiste entre 40; ahora lo de antes es 50.', '1:−10 %': '10 son las unidades que bajó, no el porcentaje.' }, ok: 'La misma diferencia, distinto porcentaje.' },
      '$\\tfrac{10}{40} = 25\\,\\%$ de subida; de vuelta, $\\tfrac{10}{50} = 20\\,\\%$ de bajada.', 'La diferencia es la misma en los dos pasos. ¿Entre qué número se divide en cada uno?'),
    x('abre-sector', 'De **180** personas de una plaza, **63** usan el cable. Abre el sector del cable hasta el tamaño que le toca.', { parte: 63, total: 180 },
      '$\\tfrac{63}{180} = 35\\,\\%$, y $35 \\cdot 3.6^\\circ = 126^\\circ$.', 'Halla qué porcentaje del total son. La vuelta completa es el 100 %.'),
    x('sector-cantidad', 'En la torta de gastos de una familia de **800** mil pesos, el transporte ocupa **54°**. Pon su porcentaje y cuántos **miles** son.', { g: 54, total: 800, et: ['porcentaje', 'miles'], metas: ['15 %', '120'], fichas: ['15 %', '120', '54 %', '432', '54', '25 %'],
      mira: ['Compara 54° con la vuelta completa de 360°.', 'Saca ese porcentaje de los 800 mil.'], trampas: { '0:54 %': 'Los grados no son porcentaje: la vuelta tiene 360°.', '1:432': 'Ese es el 54 % de 800: el sector no es el 54 %.', '1:54': 'No son mil pesos por grado.' }, ok: 'El sector es una fracción de la vuelta.' },
      '$\\tfrac{54}{360} = 15\\,\\%$, y el 15 % de 800 son 120 mil pesos.', '¿Qué fracción de la vuelta completa es el sector?'),
    x('sube-grafica', 'Sube al número que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'Las líneas van de **8 en 8**. Una barra queda a **mitad** entre 16 y 24. ¿Cuánto vale?', r: 20, c: '16 + 4', e: { 17: 'La mitad de 8 no es 1.' } },
      { q: 'Los inscritos pasan de **50** a **70**. ¿En qué **porcentaje** aumentaron?', r: 40, c: '20 \\div 50 \\cdot 100', e: { 20: 'Esas son las personas.', 29: 'Dividiste entre 70: se divide entre lo de antes.' } },
      { q: 'Un sector mide **90°** en una torta de **240** personas. ¿Cuántas son?', r: 60, c: '240 \\div 4', e: { 90: 'Esos son los grados.' } }] },
      '$16 + 4 = 20$; $\\tfrac{20}{50} = 40\\,\\%$; y 90° es un cuarto de la vuelta: $240 \\div 4 = 60$.', 'Escala primero, valor de antes después y 360° para la torta.'),
    sol('Un colegio tiene 140 estudiantes en sexto, 100 en séptimo, 80 en octavo y 80 en noveno. Se va a dibujar una gráfica circular. ¿Qué porcentaje del colegio es noveno y cuánto mide su sector?',
      ['Total de estudiantes: $140 + 100 + 80 + 80 =$ [[400]]', 'Noveno es esa parte del total: el [[20]] % del colegio', 'Su sector es esa misma parte de 360°: [[72]]°'],
      ['36', '288', '25'],
      'Primero el total, después la fracción y al final los grados: $0.2 \\cdot 360 = 72°$. Quien divide 80 entre 360 confunde estudiantes con grados.',
      'El círculo completo es el total de estudiantes y también los 360°: halla primero qué fracción del total es noveno.'),
    err('Una papelería vendió 400 cuadernos en enero, 500 en febrero y 450 en marzo. ¿Cuál fue la variación porcentual de febrero a marzo?',
      ['De febrero a marzo cambian $450 - 500 = -50$ cuadernos', 'La variación se mide sobre marzo: $\\tfrac{-50}{450}$', 'Es cerca de $-0.11$: bajó un 11 %'], 1,
      ['La variación se mide sobre febrero: $\\tfrac{-50}{500}$', 'La variación se mide sobre enero: $\\tfrac{-50}{400}$', 'La variación se mide sobre el total: $\\tfrac{-50}{1350}$'],
      'El cambio porcentual se compara con el valor de partida, el de febrero: $\\tfrac{-50}{500} = -0.1$, una caída del 10 %.',
      'Pregúntate desde qué mes se está midiendo el cambio: ese valor es el 100 %.'),
    opc('Una cooperativa registró su producción de café, en toneladas, por trimestre: primero 40, segundo 50, tercero 45 y cuarto 60. Según los datos, es correcto afirmar que:',
      ['La producción aumentó en todos los trimestres', 'El mayor aumento porcentual se dio del tercero al cuarto trimestre', 'Del primero al segundo trimestre la producción creció un 10 %', 'En el cuarto trimestre se produjo el doble que en el primero'], 1,
      'Del tercero al cuarto sube 15 sobre 45, cerca del 33 %; del primero al segundo sube 10 sobre 40, el 25 %. Del segundo al tercero bajó, y 60 no es el doble de 40.',
      'Revisa cada afirmación con los números: calcula los cambios porcentuales sobre el valor de partida de cada tramo.'),
  ]);

  const l2 = leccion('icf-ma-datos-2', 'Promedio, mediana y moda', [
    sc(6, 'El **promedio** (media) es lo que le tocaría a cada uno si se repartiera todo por igual: se suman los datos y se divide entre cuántos son.', { title: 'Repartir parejo' }),
    sc(7, 'Ejemplo: tres amigas tienen 2, 5 y 11 láminas. Juntas tienen 18; repartidas por igual, 6 cada una. El 11 «presta» 5 a las otras.', { title: '$\\tfrac{2 + 5 + 11}{3} = 6$' }),
    sc(7, 'La **mediana** es el dato del medio cuando se ordenan; con una cantidad par, el promedio de los dos del centro. La **moda** es el que más se repite.', { title: 'Ordenar y contar' }),
    sc(7, 'Un dato muy grande jala la media, pero casi no mueve la mediana: en 1, 2, 2, 3, 22 la media es 6 y la mediana es 2. Por eso los salarios se describen con la mediana.', { title: 'El dato que jala' }),
    sc(7, 'En un promedio **ponderado** cada dato pesa distinto: un examen del 40 % cuenta más que un taller del 20 %. Se multiplica cada nota por su peso y se suman.', { title: 'Notas con peso' }),
  ], [
    x('nivela-linea', 'Cinco salones recogieron **7, 3, 9, 5 y 6** kilos de papel. Lleva la línea al **promedio**.', { d: [7, 3, 9, 5, 6] },
      'Entre todos son 30 kilos y entre cinco salones, $30 \\div 5 = 6$.', 'Junta todos los kilos y repártelos por igual. Lo que sobra arriba llena lo que falta abajo.'),
    x('dato-para-promedio', 'Una ciclista lleva 4, 7, 3 y 6 kilómetros y le falta **un día**. Muévelo hasta que el **promedio** sea 6.', { d: [4, 7, 3, 6], m: 6 },
      'Cinco días con promedio 6 suman 30. Lleva 20: le faltan 10.', 'Halla cuánto deben sumar los cinco días y resta lo que ya lleva.'),
    x('ordena-centro', 'Siete familias pagan estos valores (en miles). Ponlos **en orden**, de menor a mayor, y después la **mediana**.', { d: [64, 49, 82, 49, 77, 51, 90], metas: ['49', '49', '51', '64', '77', '82', '90', '64'], fichas: ['49', '49', '51', '64', '77', '82', '90', '64', '49', '66'],
      mira: ['Va el menor.', 'El menor está dos veces: se escribe dos veces.', 'De los que faltan, va el menor.', 'De los que faltan, va el menor.', 'De los que faltan, va el menor.', 'De los que faltan, va el menor.', 'Va el mayor.', 'La mediana deja tres datos a cada lado.'], trampas: { '7:49': 'Está en el medio sin ordenar: primero se ordena.', '7:66': 'Ese es el promedio: la mediana es el del medio.' }, ok: 'Ordenar primero; el del centro es la mediana.' },
      'Ordenados: 49, 49, 51, **64**, 77, 82, 90. Con siete datos, la mediana es el cuarto: 64.', 'Con siete datos, la mediana es el que queda en el cuarto lugar después de ordenar.'),
    x('centros-par', 'Seis estudiantes cuentan sus hermanos. Pon el **promedio**, la **mediana** y la **moda**.', { d: [5, 1, 3, 1, 6, 2], et: ['promedio', 'mediana', 'moda'], metas: ['3', '2.5', '1'], fichas: ['3', '2.5', '1', '18', '2', '6', '3.5'],
      mira: ['Suma los seis y divide entre seis.', 'Ordena: con seis datos hay dos en el medio.', 'La moda es el que más se repite.'], trampas: { '0:18': 'Esa es la suma: falta dividir.', '0:2.5': 'Ese es el punto medio de los dos del centro.', '1:2': 'Con seis datos hay dos en el medio: falta el otro.', '1:3': 'Con seis datos hay dos en el medio.', '2:6': 'Es el mayor, no el que más se repite.' }, ok: 'Tres centros distintos para los mismos datos.' },
      'Suman 18: promedio 3. Ordenados 1, 1, 2, 3, 5, 6: mediana $\\tfrac{2 + 3}{2} = 2.5$. El 1 se repite: moda 1.', 'Ordena los datos antes de buscar la mediana: con una cantidad par hay dos en el centro.'),
    x('dato-exagerado', 'En una lista de salarios se escribió **95** en lugar de 15. Toca **todo** lo que **cambia**.', { d: [6, 7, 7, 10, 15], e: [6, 7, 7, 10, 95], cols: 2, fichas: ['promedio', 'mediana', 'moda', 'suma'] },
      'La suma y el promedio usan todos los datos; la mediana y la moda siguen en 7.', '¿Cuáles de esas medidas necesitan sumar el dato más grande?'),
    x('apoyo-grupos', 'En una prueba, **cuatro** estudiantes sacaron **2** y **uno** sacó **7**. Lleva el apoyo al **promedio** de los cinco.', { g: [[4, 2], [1, 7]] },
      '$\\tfrac{4 \\cdot 2 + 1 \\cdot 7}{5} = \\tfrac{15}{5} = 3$. No es 4.5: el grupo de cuatro pesa más.', 'El grupo con más personas jala el apoyo hacia su lado.'),
    x('aportes-nota', 'Las notas pesan 25 %, 25 % y 50 %. Con 4.0 en la primera y 3.2 en la segunda, ¿qué nota hace falta en la tercera para una definitiva de **3.6**?', { et: ['aporta el 25 % de 4.0', 'aporta el 25 % de 3.2', 'aporte que falta', 'nota de la tercera'], metas: ['1.0', '0.8', '1.8', '3.6'], fichas: ['1.0', '0.8', '1.8', '3.6', '2.8', '0.4', '3.9'],
      mira: ['La cuarta parte de 4.0.', 'La cuarta parte de 3.2.', 'De 3.6 quita los dos aportes.', 'Lo que falta es solo el 50 % de la nota.'], trampas: { '3:1.8': 'Eso es el aporte: es la mitad de la nota.', '2:2.8': 'Solo quitaste un aporte.' }, ok: 'Cada nota aporta según su peso.' },
      '$1.0 + 0.8 = 1.8$; faltan $3.6 - 1.8 = 1.8$, que es la mitad de la nota: $1.8 \\div 0.5 = 3.6$.', 'Halla cuánto aporta cada nota por su peso y cuánto falta para la meta.'),
    x('sube-centro', 'Sube al número que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'El **promedio** de 6, 8, 10 y 16 es…', r: 10, c: '40 \\div 4', e: { 9: 'Ese es el punto medio de 8 y 10: la mediana.' } },
      { q: 'La **mediana** de 12, 4, 20, 7 y 9 es…', r: 9, c: '4, 7, [9], 12, 20 \\Rightarrow \\text{mediana}', e: { 20: 'Está en el medio sin ordenar: primero se ordena.' } },
      { q: 'Dos sacaron **4** y tres sacaron **14**. El **promedio** de los cinco es…', r: 10, c: '(8 + 42) \\div 5', e: { 9: 'Promediaste 4 y 14, pero los grupos no son iguales.' } }] },
      '$40 \\div 4 = 10$; ordenados, el del centro es 9; y $(8 + 42) \\div 5 = 10$.', 'Promedio: suma y divide. Mediana: ordena. Grupos: cuenta cuántos hay en cada uno.'),
    sol('Las edades de los 8 integrantes de una banda de música son 18, 16, 24, 15, 16, 20, 16 y 19 años. Halla la media, la mediana y la moda.',
      ['Ordenadas: 15, 16, 16, 16, 18, 19, 20, 24. La suma es [[144]]', 'Media: la suma entre 8, es decir, [[18]] años', 'Mediana: el promedio del 4.º y el 5.º dato, es decir, [[17]] años', 'Moda: [[16]] años, la que más se repite'],
      ['16.5', '20', '8'],
      'Con ocho datos la mediana está entre el cuarto (16) y el quinto (18). El 24 sube la media hasta 18, por encima de la mediana.',
      'Ordena las edades primero; con una cantidad par de datos, la mediana queda entre dos.'),
    err('Laura tiene 4.0 en talleres (30 %), 3.0 en el parcial (30 %) y 3.5 en el final (40 %). ¿Cuál es su nota definitiva?',
      ['Talleres aportan $0.3 \\cdot 4.0 = 1.2$', 'El parcial aporta $0.3 \\cdot 3.0 = 0.9$', 'El final aporta $0.4 \\cdot 3.5 = 1.4$', 'Definitiva: $\\tfrac{1.2 + 0.9 + 1.4}{3} \\approx 1.17$'], 3,
      ['Definitiva: $1.2 + 0.9 + 1.4 = 3.5$', 'Definitiva: $\\tfrac{4.0 + 3.0 + 3.5}{3} \\approx 3.33$', 'Definitiva: $1.2 + 0.9 + 1.4 = 3.6$'],
      'Cada aporte ya está multiplicado por su peso, y los pesos suman 100 %: la definitiva es la suma, $3.5$. Dividir entre 3 cuenta los pesos dos veces.',
      'Revisa los pasos uno por uno: ¿cuánto suman los pesos y qué se hace con los aportes ya multiplicados?'),
    opc('El promedio de estatura de 5 jugadores de baloncesto es 1.80 m. Si entra al equipo un sexto jugador que mide 1.92 m, el nuevo promedio es:',
      ['1.86 m', '1.81 m', '1.82 m', '1.92 m'], 2,
      'Los cinco suman $5 \\cdot 1.80 = 9.00$ m; con el nuevo, $10.92$ m. Entre seis: $10.92 \\div 6 = 1.82$ m. No es el promedio entre 1.80 y 1.92, porque el grupo de cinco pesa más.',
      'Recupera primero la suma de las estaturas a partir del promedio; luego agrega al nuevo y divide entre seis.'),
  ]);

  const G = ['1111000000', '1111100000', '1110000000', '1111000000', '1111000000', '1111100000', '1110000000', '1111000000', '1111000000', '1110000000'];
  const l3 = leccion('icf-ma-datos-3', 'Muestras y conclusiones', [
    sc(6, 'Casi nunca se le pregunta a todo el mundo: se toma una **muestra**. Sirve si se parece a la población entera, con la misma mezcla de personas.', { title: 'Una parte que represente al todo' }),
    sc(7, 'Ejemplo: para saber cuánto leen los jóvenes de una ciudad no sirve preguntar solo en la biblioteca: ahí todos leen. Esa muestra está **sesgada**.', { title: 'El sesgo de la biblioteca' }),
    sc(7, 'Para comparar grupos de distinto tamaño se usan porcentajes: 30 de 50 (60 %) es mejor resultado que 40 de 80 (50 %), aunque 40 sea más que 30.', { title: 'Más no es mejor' }),
    sc(6, 'Una gráfica puede engañar si su eje no empieza en cero: una barra de 52 parece el doble de una de 50. Se leen los números, no el tamaño del dibujo.', { title: 'El eje cortado' }),
    sc(7, 'La pregunta del examen: «¿la conclusión es válida?». Se revisa si la muestra representa a quien se nombra en la conclusión y si los números la respaldan.', { title: '¿Se puede concluir eso?' }),
  ], [
    x('sube-piso', 'Un noticiero muestra que el canal A tuvo 60 y el B 70. ¿En qué número debe **empezar el eje** para que B **parezca el doble** de alto que A?', { a: 60, b: 70, veces: 2 },
      'Desde 50, A mide 10 y B mide 20: parece el doble, aunque la diferencia es 10.', 'Busca un piso desde el que la altura de B sea dos veces la de A.'),
    x('diferencia-real', 'Mira dónde empieza el eje. Pon cuánto **más** vendió B y qué **porcentaje** más vendió.', { vals: [50, 60], rot: ['A: 50', 'B: 60'], hi: 65, st: 5, lo: 45, et: ['unidades', 'porcentaje'], metas: ['10', '20 %'], fichas: ['10', '20 %', '15', '200 %', '10 %', '17 %'],
      mira: ['Resta los dos valores, no las alturas.', 'Compara lo que B vendió de más con lo que vendió A.'], trampas: { '0:15': 'Esa es la altura de B desde 45: resta los valores.', '1:200 %': 'Comparaste el dibujo, que empieza en 45: compara los números.', '1:17 %': 'Dividiste entre 60: se compara con A.', '1:10 %': 'Esas son las unidades.' }, ok: 'Se comparan números, no dibujos.' },
      '$60 - 50 = 10$ y $\\tfrac{10}{50} = 20\\,\\%$, aunque el dibujo parezca el triple.', 'Olvida las alturas: usa los números escritos debajo de cada barra.'),
    x('pasan-porciento', 'En cada colegio se cuenta cuántos pasaron a la universidad. Toca **todos** los colegios donde son el **60 % o más**.', { min: 60, cols: 3, fichas: ['18 de 30', '40 de 80', '27 de 45', '35 de 50', '33 de 60', '28 de 70'] },
      '$\\tfrac{18}{30}$ y $\\tfrac{27}{45}$ son 60 %, y $\\tfrac{35}{50}$ es 70 %. Los demás no llegan.', 'El 60 % de un grupo es seis veces su décima parte: compáralo con los que pasaron.'),
    x('misma-proporcion', 'En el barrio norte, **18 de 30** hogares reciclan. ¿Cuántos deben reciclar en el sur, que tiene **50**, para que la **proporción** sea la misma?', { ka: 18, ta: 30, tb: 50 },
      '$\\tfrac{18}{30} = 60\\,\\%$, y el 60 % de 50 son 30.', 'Halla qué parte del norte recicla y busca esa misma parte en el sur.'),
    x('muestra-parecida', 'Un municipio tiene 60 % de gente urbana, 30 % rural y 10 % en el puerto. Arma una muestra de **40** con **la misma mezcla**.', { tot: [60, 30, 10], et: ['urbana', 'rural', 'puerto'], metas: ['24', '12', '4'], fichas: ['24', '12', '4', '14', '13', '40', '10'],
      mira: ['La urbana es el 60 % de la muestra.', 'La rural es el 30 % de la muestra.', 'El puerto es el 10 % de la muestra.'], trampas: { '0:14': 'Eso sería repartir por igual; la urbana es más de la mitad.', '0:40': '40 es toda la muestra: no queda nadie para las demás zonas.', '2:10': 'El 10 % es de 40 personas, no 10 personas.' }, ok: 'La muestra se parece al municipio.' },
      'El 60 % de 40 son 24, el 30 % son 12 y el 10 % son 4: juntos, 40.', 'Saca de 40 el mismo porcentaje que tiene cada zona en el municipio.'),
    x('muestras-sirven', 'Se quiere saber cuánto leen **todos** los jóvenes de una ciudad. Toca **todas** las muestras que sirven.', { casos: [{ t: 'sortear 200 jóvenes entre todos los barrios', si: true }, { t: 'los que están en la biblioteca', no: 'Los de la biblioteca leen más que los demás.' }, { t: 'solo los de un colegio privado', no: 'Los de otros colegios nunca pueden salir.' }, { t: 'sortear jóvenes en cada colegio y fuera de él', si: true }, { t: 'quienes respondan en una página de libros', no: 'Solo responden los que ya se interesan por los libros.' }], falta: 'Falta otra donde cualquiera podría salir.' },
      'Sirven las que sortean entre todos: cualquiera puede salir. Las demás escogen un grupo que lee distinto.', 'Pregunta en cada caso si hay jóvenes que nunca podrían salir en la muestra.'),
    x('se-concluye', 'De **80** pacientes escogidos al azar en un hospital, **48** fuman y **20** hacen ejercicio. Toca **todo** lo que se concluye de esos datos.', { casos: [{ t: 'el 60 % de la muestra fuma', si: true }, { t: 'el 60 % del país fuma', no: 'Solo se preguntó en un hospital: no dice nada de todo el país.' }, { t: '32 encuestados no fuman', si: true }, { t: 'fuman porque están enfermos', no: 'Los datos dicen cuántos, no por qué.' }, { t: '1 de cada 4 encuestados hace ejercicio', si: true }], falta: 'Falta algo que sale directo de los números.' },
      '$\\tfrac{48}{80} = 60\\,\\%$, $80 - 48 = 32$ y $\\tfrac{20}{80} = \\tfrac14$. Ni el país ni el porqué están en los datos.', 'Una conclusión válida sale solo de los números y habla solo de quienes se encuestó.'),
    x('sube-dato-real', 'Sube al número que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'El eje empieza en **20**. A llega a 40 y B llega a 60. ¿Qué **porcentaje** más vendió B?', r: 50, c: '20 \\div 40 \\cdot 100', e: { 20: 'Esas son las unidades.', 100: 'Comparaste el dibujo, que empieza en 20: compara los números.' } },
      { q: '**21 de 60** usan gafas. ¿Qué **porcentaje** es?', r: 35, c: '21 \\div 60 \\cdot 100', e: { 21: 'Esas son las personas.' } },
      { q: 'El 15 % de una muestra de **300** dice que no. ¿Cuántos **dicen que no**?', r: 45, c: '0.15 \\cdot 300', e: { 15: 'Ese es el porcentaje.' } }] },
      '$\\tfrac{20}{40} = 50\\,\\%$; $\\tfrac{21}{60} = 35\\,\\%$; y $0.15 \\cdot 300 = 45$.', 'Usa los números y no las alturas; para un porcentaje, divide entre el grupo del que se habla.'),
    sol('Para saber si los jóvenes de un municipio prefieren estudiar de día o de noche, se encuestó a 80 estudiantes de un colegio nocturno: 68 dijeron que prefieren la noche. ¿Qué porcentaje es y qué se puede concluir?',
      ['$\\tfrac{68}{80}$ es [[0.85]], es decir, el [[85]] % de la muestra', 'La muestra salió solo de un colegio [[nocturno]]', 'Por eso [[no]] representa a todos los jóvenes del municipio'],
      ['68', 'diurno', 'sí'],
      'El 85 % es cierto para la muestra, pero quien estudia de noche ya eligió la noche: la muestra está sesgada y no sirve para hablar de todo el municipio.',
      'Calcula el porcentaje y después pregúntate a quién se le preguntó: ¿se parece a todos los jóvenes del municipio?'),
    err('En el colegio A aprobaron 45 de 60 estudiantes y en el colegio B, 52 de 80. Un estudiante quiere saber cuál colegio tuvo mejor resultado.',
      ['En A aprobaron $\\tfrac{45}{60} = 75\\,\\%$', 'En B aprobaron $\\tfrac{52}{80} = 65\\,\\%$', 'Como 52 es mayor que 45, B tuvo mejor resultado'], 2,
      ['Como 75 % es mayor que 65 %, A tuvo mejor resultado', 'Como 80 es mayor que 60, B tuvo mejor resultado', 'Los dos tuvieron el mismo resultado, porque la diferencia es 10'],
      'Los porcentajes ya estaban bien calculados: para comparar grupos de distinto tamaño se comparan ellos, no las cantidades. Gana A, con 75 %.',
      'Mira el último paso: ¿compara lo mismo que se calculó en los pasos anteriores?'),
    opc('Una emisora preguntó por teléfono a sus oyentes si escuchan radio todos los días y el 92 % dijo que sí. La emisora concluye que el 92 % de los habitantes del país escucha radio a diario. Esta conclusión es:',
      ['Válida, porque el porcentaje es muy alto', 'Válida, porque la encuesta se hizo por teléfono', 'No válida, porque el 8 % no respondió', 'No válida, porque solo se preguntó a quienes ya oyen esa emisora'], 3,
      'Los oyentes de una emisora no se parecen a todo el país: casi todos escuchan radio. La muestra está sesgada, aunque el porcentaje sea alto. El 8 % sí respondió: dijo que no.',
      'Antes de mirar el número, pregúntate a quién se le preguntó y a quién se refiere la conclusión.'),
  ]);

  return mundo('icf-ma-datos', 'Datos y Gráficas', 'matematicas', [l1, l2, l3], [
    ['icf-ma-datos-1', 'Antes de leer una barra, mira cuánto vale cada raya de la escala.',
      play('lee-barras', 'Las ventas de boletas de una rifa, por curso. ¿Cuánto suman?', { rounds: [{ bars: [['10A', 60], ['10B', 25], ['11A', 40]], hi: 80, step: 20, q: 'sum', max: 160, tstep: 5 }] },
        '$60 + 25 + 40 = 125$ boletas. Con rayas de 20 en 20, el 25 queda un cuarto del camino entre 20 y 40.', { hint: 'Lee cada barra con la escala antes de sumar: las rayas no van de 10 en 10.' })],
    ['icf-ma-datos-1', 'El cambio porcentual se mide sobre el valor de partida de cada tramo.',
      play('mayor-subida', 'Las visitas a la página del colegio. ¿En qué tramo fue mayor el aumento en porcentaje?', { rounds: [{ pts: [['1', 5], ['2', 12], ['3', 25], ['4', 36]], hi: 40, step: 10, q: 'pct' }] },
        'De 5 a 12 es +140 %, el mayor, aunque el salto de 12 a 25 sea de más visitas.', { hint: 'Divide lo que subió cada tramo entre el valor con el que empezó.' })],
    ['icf-ma-datos-1', 'En una torta, el todo es 360°: la fracción del ángulo es la fracción del total.',
      opc('En la gráfica circular de los gastos de una familia, el arriendo ocupa un sector de 108°. Si los gastos del mes suman 2 000 000 de pesos, el arriendo cuesta:',
        ['600 000 pesos', '1 080 000 pesos', '540 000 pesos', '300 000 pesos'], 0,
        '$\\tfrac{108}{360} = 0.3$: el arriendo es el 30 % de los gastos, $0.3 \\cdot 2\\,000\\,000 = 600\\,000$ pesos.', 'Compara el ángulo con el círculo completo para saber qué parte del total es.')],
    ['icf-ma-datos-2', 'El promedio es el nivel donde lo que sobra arriba llena lo que falta abajo.',
      play('nivela-datos', 'Cuatro amigos ahorraron 3, 10, 7 y 4 mil pesos. Nivela para hallar el promedio', { rounds: [{ data: [3, 10, 7, 4], hi: 12, step: 2 }] },
        'Suman 24 mil: $24 \\div 4 = 6$ mil pesos cada uno.', { hint: 'Sube o baja la línea hasta que lo que sobra arriba sea igual a lo que falta abajo.' })],
    ['icf-ma-datos-2', 'Con datos cargados a un lado, media, mediana y moda no coinciden.',
      play('tres-centros', 'Los goles de seis jugadores en un torneo. Ubica los tres centros', { rounds: [{ data: [1, 2, 2, 2, 3, 8], lo: 0, hi: 8 }] },
        'Media $\\tfrac{18}{6} = 3$, mediana 2 y moda 2: el 8 jala la media.', { hint: 'La moda es la pila más alta; la mediana queda entre los dos datos del centro.' })],
    ['icf-ma-datos-2', 'La suma de los datos es el promedio por la cantidad de datos.',
      opc('Las notas de Pedro en cuatro quices son 3.0, 4.5, 3.5 y 4.0. Para que su promedio en cinco quices sea 4.0, en el quinto necesita:',
        ['4.0', '4.5', '5.0', 'No lo puede lograr'], 2,
        'Para promediar 4.0 en cinco quices debe sumar 20. Ya suma 15: necesita 5.0, que es posible.', 'Multiplica el promedio que quiere por la cantidad de quices y compáralo con lo que ya suma.')],
    ['icf-ma-datos-3', 'Para comparar grupos de distinto tamaño se usan porcentajes.',
      play('tabla-doble', 'Dos barrios y su reciclaje. ¿Dónde es mayor la proporción?', { rounds: [{ rows: [['norte', 36, 48], ['sur', 39, 60]], what: 'recicla' }] },
        'Norte: $\\tfrac{36}{48} = 75\\,\\%$. Sur: $\\tfrac{39}{60} = 65\\,\\%$, más gente pero menos proporción.', { hint: 'Divide cada «sí» entre el total de su propio barrio.' })],
    ['icf-ma-datos-3', 'Un eje que no empieza en cero exagera las diferencias.',
      play('eje-engano', 'Dos marcas de leche con el eje cortado. ¿Cuánto más vende A?', { rounds: [{ a: ['marca A', 63], b: ['marca B', 60], floor: 55 }] },
        '$\\tfrac{63 - 60}{60} = 5\\,\\%$ más, aunque en el dibujo parezca el doble.', { hint: 'Baja el eje a cero y calcula con los números, no con el tamaño de las barras.' })],
    ['icf-ma-datos-3', 'Una muestra sirve para la población a la que se parece.',
      opc('De 200 personas encuestadas en un centro comercial, 150 dijeron que compran ropa por internet. El municipio tiene 40 000 habitantes. La afirmación más razonable es:',
        ['Exactamente 30 000 habitantes compran ropa por internet', 'El 75 % de la muestra compra por internet, pero la muestra puede no representar al municipio', 'El 25 % de los habitantes nunca compra ropa', 'La encuesta no sirve porque 200 es menos del 1 % de la población'], 1,
        'El 75 % es cierto para la muestra. Quien está en un centro comercial no representa necesariamente a todo el municipio, y el 25 % que no compra por internet sí compra ropa.', 'Separa lo que dicen los números de la muestra de lo que se puede decir de todo el municipio.')],
  ]);
})());
;
//#archivo js/courses/preicfes-ma-proporcion.js
// Preicfes · Matemáticas · mundo 2 «Proporciones y Porcentajes» (spec 2026-11-25-preicfes-estructura): ocho ejercicios dibujados por
// lección y la zona de examen. Números y contextos propios.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, sol, err, opc, guion } = ICF;

  const l1 = leccion('icf-ma-proporcion-1', 'Razones y escalas', guion(
    ['Comparar dividiendo', 'Una razón compara dos cantidades: 4 de jugo por 6 de agua es lo mismo que 2 por 3. Se conserva al multiplicar o dividir las dos por el mismo número.'],
    ['Partes iguales', 'Para repartir en razón $2 : 3$ se cuentan 5 partes iguales y se halla cuánto vale una sola.'],
    ['La escala', 'En un plano $1 : 100$, un centímetro del papel son 100 centímetros de verdad, es decir, un metro.'],
    ['Cuidado al sumar', 'Agregar lo mismo a los dos lados cambia la razón: $1 : 2$ no es igual a $2 : 3$.']), [
    x('mismo-sabor', 'La mezcla modelo lleva 4 de jugo y 6 de agua. Toca **todas** las jarras que saben **igual**.', { modelo: [4, 6], jarras: [[6, 9], [5, 7], [2, 3], [6, 4], [10, 15], [8, 10]] },
      'Todas las que se reducen a $2 : 3$: $6 : 9$, $2 : 3$ y $10 : 15$. Agregar lo mismo a los dos cambia el sabor.', 'Simplifica la razón del modelo y compara cada jarra con esa razón, en el mismo orden.'),
    x('mezcla-total', 'Un mortero lleva **4** baldes de arena por cada **3** de cemento. Prepara **28** baldes en total.', { p: 4, q: 3, total: 28, ea: 'baldes de arena', eb: 'baldes de cemento' },
      'Son 7 partes; $28 \\div 7 = 4$ baldes por parte: 16 de arena y 12 de cemento.', 'Cuenta cuántas partes iguales forman el total y halla cuánto vale una.'),
    x('corta-reparto', 'Tres veredas se reparten **72** horas de riego en razón **1 : 3 : 5**. Pon los dos cortes, en ese orden.', { r: [1, 3, 5], total: 72, paso: 4, que: 'horas' },
      'Son 9 partes de 8 horas: 8, 24 y 40. Los cortes van en 8 y en 32.', 'Suma los tres números de la razón: en tantas partes iguales se corta la barra.'),
    x('una-parte', 'Ema, Fito y Gala aportan en razón **3 : 4 : 2**. Fito puso **48** mil. ¿Cuánto pusieron las otras dos personas y cuánto hay en total, en miles?', { r: [3, 4, 2], k: 1, sabe: 48, nom: ['Ema', 'Fito', 'Gala'], fichas: ['36', '24', '108', '12', '16', '96'] },
      'Fito tiene 4 partes: cada una vale 12. Ema 36, Gala 24 y en total $9 \\cdot 12 = 108$.', 'Con lo de Fito puedes saber cuánto vale una sola parte.'),
    x('escala-real', 'En un mapa, la escuela y el río están a 7 cm. Estira la distancia **real**.', { den: 20000, cm: 7 },
      '$7 \\cdot 20\\,000 = 140\\,000$ cm, que son 1 400 m: 1.4 km.', 'Multiplica los centímetros por la escala y pasa el resultado a kilómetros.'),
    x('escala-plano', 'Dos miradores están a **3 km**. Ubica el segundo en el mapa, a su medida en centímetros.', { den: 50000, km: 3 },
      '3 km son 300 000 cm; $300\\,000 \\div 50\\,000 = 6$ cm.', 'Pasa los kilómetros a centímetros antes de dividir entre la escala.'),
    x('arregla-razon', 'Hay 4 vasos de jugo y 6 de agua. Agrega **solo jugo** hasta que la razón de jugo a agua sea **3 : 2**.', { a: 4, b: 6, p: 3, q: 2 },
      'El agua sigue en 6, que son 2 partes de 3: el jugo debe llegar a 9. Faltan 5.', 'El agua no cambia. ¿Cuánto vale cada parte si los 6 vasos son dos partes?'),
    x('sirve-partes', 'Sirve la cantidad justa que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'Reparte 45 en razón $2 : 7$. ¿Cuánto es la parte **menor**?', r: 10, c: '2 \\cdot 5', e: { 5: 'Eso vale una sola parte.', 35: 'Esa es la parte mayor.' } },
      { q: 'Rojo y azul van en razón $5 : 4$. Con 20 de azul, ¿cuánto **rojo**?', r: 25, c: '5 \\cdot 5', e: { 21: 'Sumaste la diferencia; en una razón se multiplica.', 16: 'Pusiste la razón al revés.' } },
      { q: 'Plano $1 : 300$. Un muro mide 6 cm. ¿Cuántos **metros** son?', r: 18, c: '6 \\cdot 3', e: { 6: 'Un centímetro de este plano no es un metro.' } }] },
      '$45 \\div 9 = 5$ y $2 \\cdot 5 = 10$; $20 \\div 4 = 5$ y $5 \\cdot 5 = 25$; $6 \\cdot 3 = 18$ m.', 'Halla primero cuánto vale una parte, o cuántos metros vale un centímetro.'),
    sol('Para un tinte se mezclan verde y blanco en razón $3 : 5$. Se quieren preparar 40 litros. ¿Cuántos litros de cada color hacen falta?',
      ['En total hay $3 + 5 =$ [[8]] partes iguales', 'Cada parte vale $40 \\div 8 =$ [[5]] litros', 'De verde: $3 \\cdot 5 =$ [[15]] litros', 'De blanco: $5 \\cdot 5 =$ [[25]] litros'], ['24', '13.3', '20'],
      'Se reparte en partes iguales: 15 de verde y 25 de blanco suman los 40 litros.', 'Cuenta las partes de la razón antes de dividir el total.'),
    err('En un plano a escala $1 : 250$, una sala mide 4 cm de largo. ¿Cuánto mide en realidad?',
      ['1 cm del plano son 250 cm de verdad', '4 cm del plano son $4 \\cdot 250 = 1\\,000$ cm', '1 000 cm son 100 m'], 2,
      ['1 000 cm son 10 m', '1 000 cm son 1 m', '1 000 cm son 1 000 m'],
      'Un metro tiene 100 centímetros: $1\\,000 \\div 100 = 10$ m.', 'La cuenta está bien hasta cambiar de unidad: ¿cuántos centímetros tiene un metro?'),
    opc('Una fotocopiadora amplía una foto de 8 cm de ancho y 6 cm de alto hasta que mide 20 cm de ancho, sin deformarla. El alto de la ampliación es:',
      ['18 cm', '16 cm', '15 cm', '12 cm'], 2, 'El ancho se multiplicó por $\\tfrac{20}{8} = 2.5$; el alto, también: $6 \\cdot 2.5 = 15$ cm. Sumar 12 a los dos la deformaría.', 'Si no se deforma, las dos medidas se multiplican por el mismo número.'),
  ]);

  const l2 = leccion('icf-ma-proporcion-2', 'Porcentajes y cambios', guion(
    ['De cada cien', 'El 35 % son 35 de cada 100. Para sacarlo de 80 se puede sumar 25 % (20) y 10 % (8): 28.'],
    ['De la parte al total', 'Si 12 es el 25 % de algo, ese algo es 4 veces 12: 48.'],
    ['Factores', 'Subir 35 % es multiplicar por 1.35; bajar 30 %, por 0.70.'],
    ['Cambios seguidos', 'Los cambios seguidos se multiplican: subir 10 % y bajar 10 % no devuelve al precio de antes.']), [
    x('parte-barra', 'En un cultivo de **80** matas, el **35 %** ya floreció. Arrastra hasta esa cantidad.', { total: 80, pct: 35, paso: 2 },
      'El 10 % de 80 son 8; el 35 % son tres veces 8 y la mitad de 8: $24 + 4 = 28$.', 'Halla el 10 % y arma con él el porcentaje pedido.'),
    x('piezas-diez', 'Toca las piezas que arman el **23 %** de 400.', { total: 400, pct: 23, piezas: [200, 40, 40, 40, 20, 4, 4, 4] },
      'El 10 % son 40 y el 1 % son 4: dos de 40 y tres de 4 son 92.', 'Descompón el 23 % en decenas y unidades de porcentaje.'),
    x('porcentaje-barra', 'De **40** buses, **18** son eléctricos. Arrastra hasta el porcentaje.', { parte: 18, total: 40 },
      '$\\tfrac{18}{40} = \\tfrac{45}{100}$: el 45 %.', 'Cada bus es la cuadragésima parte: ¿qué porcentaje vale uno?'),
    x('total-barra', 'Treinta y seis libros prestados son el **45 %** de la biblioteca del salón. Estira la barra hasta el **total**.', { parte: 36, pct: 45, min: 30, max: 120 },
      'Si 45 % son 36, el 5 % son 4 y el 100 % son $20 \\cdot 4 = 80$.', 'Busca cuánto vale el 5 % y llega desde ahí al 100 %.'),
    x('precio-nuevo', 'Una bicicleta de **80** mil **sube 35 %**. Estira la barra hasta el precio nuevo.', { a: 80, c: 35, max: 150, paso: 3 },
      '$80 \\cdot 1.35 = 108$ mil: el 35 % de 80 son 28, que se suman.', 'El porcentaje se saca del precio de antes y después se agrega.'),
    x('dos-cambios', 'Un arriendo de **160** mil **sube 25 %** y después **baja 30 %**. ¿En cuánto queda?', { a: 160, c: [25, -30], max: 230, paso: 5 },
      '$160 \\cdot 1.25 = 200$ y $200 \\cdot 0.70 = 140$ mil. El segundo cambio actúa sobre 200.', 'Haz un cambio a la vez: el segundo porcentaje es del precio ya cambiado.'),
    x('vuelta-atras', 'Tras **bajar 25 %**, unos audífonos quedaron en **60** mil. Arrastra su precio de **antes**.', { q: 60, c: -25, min: 50, max: 110, paso: 2 },
      '60 es el 75 % de lo de antes: $60 \\div 0.75 = 80$ mil.', 'Lo que quedó no es el 100 %: ¿qué porcentaje del precio viejo es?'),
    x('tiro-precio', 'Dale al balde el precio justo. Puedes fallar **una** vez.', { tiros: [
      { q: '40 mil, **sube 25 %**', r: 50, c: '40 \\cdot 1.25', e: { 10: 'Ese es solo el aumento.', 65: 'Sumaste 25; es el 25 % de 40.' } },
      { q: '50 mil, **baja 40 %**', r: 30, c: '50 \\cdot 0.6', e: { 20: 'Ese es solo el descuento.', 10: 'Restaste 40; es el 40 % de 50.' } },
      { q: 'Quedó en 66 mil después de **subir 10 %**. ¿Cuánto valía **antes**?', r: 60, c: '66 \\div 1.1' }] },
      '$40 \\cdot 1.25 = 50$; $50 \\cdot 0.6 = 30$; $66 \\div 1.1 = 60$.', 'Convierte cada cambio en un factor. Para volver atrás, divide.'),
    sol('Un televisor cuesta 800 mil pesos. La tienda le hace un descuento del 15 % y al valor rebajado le suma un cargo de envío del 5 %. ¿Cuánto se paga, en miles?',
      ['El descuento es $0.15 \\cdot 800 =$ [[120]]', 'El valor rebajado es $800 - 120 =$ [[680]]', 'El envío es $0.05 \\cdot 680 =$ [[34]]', 'Se paga $680 + 34 =$ [[714]]'], ['720', '40', '640'],
      'El envío se calcula sobre 680, no sobre 800: se pagan 714 mil. No es un descuento del 10 %.', 'El segundo porcentaje se saca del valor que dejó el primero.'),
    err('Un artículo sube 20 % y luego baja 20 %. Alguien explica qué pasa con un precio de 100 mil.',
      ['Sube: $100 \\cdot 1.20 = 120$', 'Baja: el 20 % de 120 es 24', 'Queda en $120 - 24 = 96$', 'Como subió y bajó lo mismo, el precio no cambió'], 3,
      ['El precio final es 4 % menor que el inicial', 'El precio final es 4 % mayor que el inicial', 'El precio final es 20 % menor que el inicial'],
      'De 100 a 96 hay una baja del 4 %: los dos 20 % se toman de precios distintos.', 'Compara el precio del paso 3 con el precio inicial.'),
    opc('En una elección votaron 240 estudiantes. El 60 % votó por la lista azul y, de esos, el 25 % era de grado once. ¿Cuántos estudiantes de once votaron por la lista azul?',
      ['36', '60', '84', '144'], 0, 'El 60 % de 240 son 144, y el 25 % de 144 son 36. No se suman ni se restan los porcentajes.', 'Haz dos pasos: primero los de la lista azul; de ese grupo, los de once.'),
  ]);

  const l3 = leccion('icf-ma-proporcion-3', 'Regla de tres directa e inversa', guion(
    ['¿Crecen juntas?', 'Más kilos, más precio: proporción directa, se conserva el cociente. Más obreros, menos días: inversa, se conserva el producto.'],
    ['El valor de uno', 'En una directa, halla lo que vale una unidad y multiplica.'],
    ['El trabajo total', 'En una inversa, 6 obreros en 10 días son 60 días de trabajo: ese total no cambia.'],
    ['Con tres cantidades', 'Si cambian máquinas, horas y piezas, halla lo que hace una máquina en una hora.']), [
    x('precio-unidad', '**4** metros de tela cuestan 18 mil. Estira el precio de **10** metros.', { x1: 4, y1: 18, x2: 10, ex: 'metros', max: 60, paso: 1 },
      'Un metro vale $18 \\div 4 = 4.5$ mil; diez, 45 mil.', 'Halla cuánto vale un solo metro y después multiplica por diez.'),
    x('crece-o-baja', 'Toca **todas** las parejas en que, si una se **duplica**, la otra queda a la **mitad**.', { casos: [{ t: 'llaves abiertas y tiempo de llenado', inv: true }, { t: 'huevos y precio de la bandeja', inv: false }, { t: 'invitados y porción de una misma torta', inv: true }, { t: 'horas de trabajo y pago por horas', inv: false }, { t: 'velocidad y tiempo, en una misma ruta', inv: true }] },
      'Son inversas las que reparten algo fijo: el tanque, la torta y la ruta. Huevos y horas crecen junto con el precio.', 'Pregunta en cada pareja si hay algo fijo que se reparte.'),
    x('rectangulo-trabajo', '**6** máquinas terminan un pedido en **10** días. Con **5** máquinas iguales, ¿cuántos días tarda?', { a1: 6, b1: 10, a2: 5, ea: 'máquinas', eb: 'días', max: 18 },
      'El trabajo es $6 \\cdot 10 = 60$; con 5 máquinas, $60 \\div 5 = 12$ días.', 'El producto de máquinas por días no cambia.'),
    x('tabla-directa', 'Las fotos se cobran siempre al mismo precio. Completa la tabla.', { k: 2.5, x: [2, 6, 8, 1], ex: 'fotos', ey: 'precio (miles)', huecos: [['y', 1], ['x', 2], ['y', 3]], fichas: ['15', '8', '2.5', '9', '17.5', '5'] },
      'Cada foto vale 2.5: seis valen 15; con 20 se pagan ocho; y una vale 2.5.', 'Con la primera columna puedes saber cuánto vale una foto.'),
    x('cuadros-trabajo', '2 sembradores en 5 horas siembran 40 surcos. ¿Cuántas horas necesitan **4** para sembrar **96**?', { a1: 2, b1: 5, c1: 40, fijo: 4, c: 96, max: 8, ea: 'sembradores', que: 'surcos' },
      'Cada uno siembra $40 \\div 10 = 4$ surcos por hora; cuatro, 16 por hora: $96 \\div 16 = 6$ horas.', 'Halla lo que hace un sembrador en una hora.'),
    x('maquinas-justas', '3 hornos en 4 horas sacan 180 panes. ¿Cuántos hornos hacen falta para sacar **450** panes en **6** horas?', { a1: 3, b1: 4, c1: 180, fijo: 6, c: 450, max: 9, ea: 'hornos', que: 'panes' },
      'Un horno saca $180 \\div 12 = 15$ por hora; en 6 horas, 90: $450 \\div 90 = 5$ hornos.', 'Halla cuánto saca un horno en una hora y luego en las seis.'),
    x('raciones-dias', 'Doce excursionistas tienen comida para **10** días. Pasados **4** días llegan **6** más. ¿Para cuántos días **más** alcanza?', { g: 12, d: 10, pasan: 4, llegan: 6 },
      'Quedan $12 \\cdot 6 = 72$ raciones para 18 personas: $72 \\div 18 = 4$ días.', 'Calcula las raciones que quedan cuando llegan los demás.'),
    x('lanza-regla', 'Sirve la cantidad justa que responde. Puedes fallar **una** vez.', { tiros: [
      { q: '5 empanadas cuestan 12 mil. ¿Cuántos **miles** cuestan 15?', r: 36, c: '3 \\cdot 12', e: { 22: 'Sumaste la diferencia; son tres veces más.' } },
      { q: '4 obreros tardan 15 días. ¿Cuántos **días** tardan 6?', r: 10, c: '60 \\div 6', e: { 17: 'Con más obreros no puede tardar más.' } },
      { q: '3 cosedoras en 2 horas hacen 24 bolsas. ¿Cuántas hacen 2 en 3 horas?', r: 24, c: '4 \\cdot 6', e: { 16: 'Faltó contar las horas.', 36: 'Faltó contar las cosedoras.' } }] },
      'El triple de 12 es 36; $60 \\div 6 = 10$ días; $24 \\div 6 = 4$ por hora y $4 \\cdot 6 = 24$.', 'Antes de calcular decide si la respuesta debe subir o bajar.'),
    sol('Una bomba de 3 caballos vacía un pozo en 8 horas. Si el tiempo es inversamente proporcional a la potencia, ¿cuánto tarda una bomba de 4 caballos?',
      ['El producto que no cambia es $3 \\cdot 8 =$ [[24]]', 'Con 4 caballos: $24 \\div 4 =$ [[6]] horas', 'Con más potencia, el tiempo [[baja]]'], ['10.7', '9', 'sube'],
      'Inversa: se conserva el producto. $24 \\div 4 = 6$ horas, menos que antes, como debe ser.', 'Comprueba el sentido: con más potencia, ¿tarda más o menos?'),
    err('Ocho vacas comen un pastal en 15 días. ¿Cuánto dura para 10 vacas?',
      ['Más vacas comen más rápido: es proporción inversa', 'Raciones en total: $8 \\cdot 15 = 120$', 'Para 10 vacas: $120 \\cdot 10 = 1\\,200$ días'], 2,
      ['Para 10 vacas: $120 \\div 10 = 12$ días', 'Para 10 vacas: $15 \\cdot \\tfrac{10}{8} = 18.75$ días', 'Para 10 vacas: $15 - 2 = 13$ días'],
      'Las 120 raciones se reparten entre 10 vacas: 12 días.', 'El total de raciones se reparte: ¿qué operación hace eso?'),
    opc('Un carro gasta 3 galones en 120 km. Con el mismo consumo, ¿cuál expresión da los galones necesarios para $d$ kilómetros?',
      ['$40 \\cdot d$', '$\\dfrac{d}{40}$', '$\\dfrac{40}{d}$', '$3 \\cdot d$'], 1, 'Cada galón alcanza para 40 km; los galones son los kilómetros divididos entre 40. Con 120 da 3.', 'Prueba cada expresión con $d = 120$: debe dar 3.'),
  ]);

  const l4 = leccion('icf-ma-proporcion-4', 'Tasas: velocidad, precio y moneda', guion(
    ['Algo por cada uno', 'Una tasa dice cuánto hay de algo por cada unidad de otra cosa: kilómetros por hora, pesos por dólar, pesos por kilo.'],
    ['Velocidad', 'Distancia = velocidad por tiempo. Media hora es 0.5 horas, no 0.30.'],
    ['Acercarse o perseguir', 'De frente, las velocidades se suman; detrás, se restan.'],
    ['Moneda', 'Si un dólar vale 4 000 pesos, pasar a dólares es dividir entre 4 000. Un porcentaje de ganancia es el mismo en las dos monedas si el cambio no varía.']), [
    x('tres-viajes', 'Completa el dato que falta en cada viaje.', { viajes: [{ n: 'lancha', d: 60, v: 40, t: 1.5, falta: 'd' }, { n: 'bici', d: 45, v: 15, t: 3, falta: 't' }, { n: 'carro', d: 140, v: 70, t: 2, falta: 'v' }], fichas: ['60', '3', '70', '55', '30', '280'] },
      '$40 \\cdot 1.5 = 60$ km; $45 \\div 15 = 3$ h; $140 \\div 2 = 70$ km/h.', 'Distancia es velocidad por tiempo; las otras dos se despejan dividiendo.'),
    x('reloj-encuentro', 'Dos motos salen al tiempo, una hacia la otra. Pon el reloj en el momento en que se **encuentran**.', { D: 300, va: 70, vb: 50, max: 6 },
      'Se acercan a $70 + 50 = 120$ km/h: $300 \\div 120 = 2.5$ horas.', 'En cada hora la distancia se acorta por lo que avanzan las dos.'),
    x('reloj-caza', 'El carro de atrás persigue al de adelante, que le lleva **60 km**. ¿A las cuántas horas lo alcanza?', { D: 600, va: 55, vb: 85, vent: 60, max: 6 },
      'Descuenta $85 - 55 = 30$ km por hora: $60 \\div 30 = 2$ horas.', 'Calcula cuánto se acerca en una sola hora.'),
    x('sale-despues', 'Una chiva sale a 40 km/h. **Dos horas después** sale un bus por la misma vía, a 60 km/h. ¿Cuántas horas tarda el **bus** en alcanzarla?', { D: 600, va: 40, vb: 60, vent: 80, horas: 2, max: 7 },
      'La ventaja es $40 \\cdot 2 = 80$ km y descuenta 20 por hora: 4 horas.', 'Primero la ventaja; después, cuánto se acorta cada hora.'),
    x('media-viaje', 'Un viaje tiene dos tramos **iguales** de 120 km: uno a 30 km/h y otro a 60 km/h. Pon su velocidad **media**.', { d: 120, v1: 30, v2: 60 },
      'Tarda $4 + 2 = 6$ horas en 240 km: 40 km/h. No es 45: pasa más tiempo yendo lento.', 'Halla el tiempo de cada tramo y divide toda la distancia entre todo el tiempo.'),
    x('juntos-llenan', 'Una manguera sola llena el estanque en **12** horas y otra, en **24**. ¿En cuántas horas lo llenan **juntas**?', { A: 12, B: 24, max: 30 },
      'En una hora llenan $\\tfrac{1}{12} + \\tfrac{1}{24} = \\tfrac18$: tardan 8 horas.', 'Suma la fracción de estanque que llena cada manguera en una hora.'),
    x('segunda-llave', 'Dos llaves **juntas** llenan un tanque en **4** horas. La primera sola tarda **6**. ¿Cuánto tarda la **segunda** sola?', { j: 4, A: 6, max: 20 },
      '$\\tfrac14 - \\tfrac16 = \\tfrac{1}{12}$: la segunda tarda 12 horas.', 'Resta lo que hace la primera en una hora de lo que hacen las dos.'),
    x('lanza-viaje', 'Da las horas justas que responden: el bus anda ese tiempo. Puedes fallar **una** vez.', { tiros: [
      { q: 'Dos trenes a 280 km, uno hacia el otro, a 40 y a 30 km/h. ¿En cuántas horas se encuentran?', r: 4, c: '280 \\div 70', e: { 7: 'El otro también avanza.' } },
      { q: 'Uno lleva 50 km de ventaja a 60 km/h; otro lo sigue a 70 km/h. ¿En cuántas horas lo alcanza?', r: 5, c: '50 \\div 10' },
      { q: 'Una llave llena en 4 horas y otra en 12. ¿En cuántas horas, juntas?', r: 3, c: '1 \\div \\left(\\tfrac14 + \\tfrac{1}{12}\\right)', e: { 8: 'Juntas tardan menos que la más rápida sola.', 4: 'Juntas tardan menos que la más rápida sola.' } }] },
      '$280 \\div 70 = 4$; $50 \\div 10 = 5$; $\\tfrac14 + \\tfrac{1}{12} = \\tfrac13$: 3 horas.', 'De frente se suman, detrás se restan y trabajando juntas se suman las fracciones por hora.'),
    sol('Una persona tiene 500 dólares. Cada dólar se compra a 4 200 pesos. Con ese dinero quiere comprar un portátil de 1 800 000 pesos. ¿Le alcanza y cuánto le sobra?',
      ['500 dólares son $500 \\cdot 4\\,200 =$ [[2 100 000]] pesos', 'Como es más que 1 800 000, [[sí]] le alcanza', 'Le sobran [[300 000]] pesos'], ['no', '210 000', '3 900 000'],
      'Se multiplica por la tasa para pasar a pesos: 2 100 000. Al pagar 1 800 000 le quedan 300 000.', 'Pasa los dólares a pesos antes de comparar.'),
    err('Un ciclista recorre 30 km en 1 hora y 15 minutos. ¿Cuál es su velocidad media?',
      ['La velocidad es distancia entre tiempo', '1 hora y 15 minutos son 1.15 horas', 'La velocidad es $30 \\div 1.15 \\approx 26$ km/h'], 1,
      ['1 hora y 15 minutos son 1.25 horas', '1 hora y 15 minutos son 1.5 horas', '1 hora y 15 minutos son 75 horas'],
      '15 minutos son un cuarto de hora: 0.25. La velocidad es $30 \\div 1.25 = 24$ km/h.', '¿Qué fracción de una hora son 15 minutos?'),
    opc('Un paquete A de 400 g de café cuesta 12 000 pesos y un paquete B de 250 g cuesta 8 000. Según el precio por gramo, es correcto afirmar que:',
      ['B es más barato, porque cuesta 4 000 pesos menos', 'Cuestan lo mismo por gramo', 'No se puede comparar, porque pesan distinto', 'A es más barato: 30 pesos por gramo contra 32'], 3, '$12\\,000 \\div 400 = 30$ y $8\\,000 \\div 250 = 32$. El precio por gramo permite comparar paquetes distintos.', 'Divide el precio de cada paquete entre sus gramos.'),
  ]);

  return mundo('icf-ma-proporcion', 'Proporciones y Porcentajes', 'matematicas', [l1, l2, l3, l4], [
    ['icf-ma-proporcion-1', 'Para repartir en una razón, cuenta primero las partes iguales.', play('barra-razon', 'Se reparten 42 litros de pintura entre blanco y azul en razón 4 : 3. Corta la barra', { rounds: [{ T: 42, p: 4, q: 3, A: 'blanco', B: 'azul' }] }, 'Son 7 partes de 6 litros: 24 de blanco y 18 de azul.', { hint: 'Suma las partes y divide el total entre ellas.' })],
    ['icf-ma-proporcion-1', 'Una escala dice cuánto vale de verdad cada centímetro del mapa.', play('mapa-escala', 'En un mapa, 1 cm son 4 km. Dos pueblos están a 18 km', { rounds: [{ cm: 1, km: 4, real: 18 }] }, '$18 \\div 4 = 4.5$ cm en el mapa.', { hint: '¿Cuántas veces caben 4 km en la distancia real?' })],
    ['icf-ma-proporcion-1', 'Una razón se conserva al multiplicar, no al sumar.', opc('En un coro hay 2 hombres por cada 5 mujeres. Si hay 35 mujeres, los hombres son:', ['32', '14', '10', '70'], 1, '$35 \\div 5 = 7$ grupos, con 2 hombres cada uno: 14.', 'Halla cuántos grupos de 5 mujeres hay.')],
    ['icf-ma-proporcion-2', 'De la parte al total: halla cuánto vale el 1 % o el 10 %.', play('estira-todo', 'Veinticuatro sillas son el 40 % del salón. Estira hasta el total', { rounds: [{ part: 24, p: 40, step: 5, max: 150 }] }, 'El 10 % son 6: el total, 60 sillas.', { hint: 'Si 40 % son 24, ¿cuánto es el 10 %?' })],
    ['icf-ma-proporcion-2', 'Para volver al precio de antes se divide entre el factor.', play('precio-original', 'Con un aumento del 20 %, una mesa cuesta 180 mil. ¿Cuánto costaba?', { rounds: [{ r: 20, now: 180, step: 5, max: 300 }] }, '$180 \\div 1.2 = 150$ mil.', { hint: 'El precio de ahora es el 120 % del de antes.' })],
    ['icf-ma-proporcion-2', 'Los cambios seguidos se multiplican.', opc('Un precio baja 50 % y después sube 50 %. Comparado con el inicial, el precio final es:', ['igual', '25 % mayor', '25 % menor', '50 % menor'], 2, '$0.5 \\cdot 1.5 = 0.75$: queda el 75 %, un 25 % menos.', 'Prueba con un precio de 100.')],
    ['icf-ma-proporcion-3', 'En una inversa se conserva el producto.', play('la-obra', 'Ocho obreros tardan 15 días. Deja los obreros para terminar en 10', { workers: 8, days: 15, askDays: 10, max: 20 }, '$8 \\cdot 15 = 120$ y $120 \\div 10 = 12$ obreros.', { hint: 'El producto obreros por días no cambia.' })],
    ['icf-ma-proporcion-3', 'Con tres cantidades, halla lo que hace una en una hora.', play('tabla-compuesta', 'Tres impresoras en 2 horas sacan 240 hojas. ¿Cuántas sacan 5 en 2 horas?', { rounds: [{ who: 'impresoras', what: 'hojas', m1: 3, h1: 2, c1: 240, m2: 5, h2: 2, step: 10, max: 100 }] }, 'Cada una saca 40 por hora: $5 \\cdot 2 \\cdot 40 = 400$.', { hint: 'Divide las hojas entre las impresoras y entre las horas.' })],
    ['icf-ma-proporcion-3', 'Más personas, menos tiempo: es inversa.', opc('Una familia de 4 tiene mercado para 15 días. Si llegan 2 personas más, el mercado dura:', ['22.5 días', '13 días', '7.5 días', '10 días'], 3, '$4 \\cdot 15 = 60$ raciones entre 6 personas: 10 días.', 'Cuenta las raciones y repártelas entre todos.')],
    ['icf-ma-proporcion-4', 'Trabajando juntas, se suman las fracciones por hora.', play('trabajo-conjunto', 'Una bomba llena en 4 horas y otra en 12. ¿Juntas?', { rounds: [{ who: ['A', 'B'], a: 4, b: 12 }] }, '$\\tfrac14 + \\tfrac{1}{12} = \\tfrac13$: 3 horas.', { hint: 'Suma lo que llena cada una en una hora.' })],
    ['icf-ma-proporcion-4', 'La velocidad media es toda la distancia entre todo el tiempo.', play('velocidad-media', 'Dos tramos de 60 km: uno a 60 km/h y otro a 30. Halla la media', { rounds: [{ legs: [[60, 60], [60, 30]] }] }, 'Son 120 km en $1 + 2 = 3$ horas: 40 km/h.', { hint: 'Calcula el tiempo de cada tramo.' })],
    ['icf-ma-proporcion-4', 'Una ganancia en porcentaje no cambia de una moneda a otra si la tasa es fija.', opc('Una persona invierte 200 dólares y gana el 5 %. Si el dólar se mantiene en 4 000 pesos, su ganancia en pesos es:', ['40 000, el 5 % de lo invertido en pesos', '10, porque el porcentaje es en dólares', '20 000 000, porque se multiplica por 4 000 dos veces', 'No se sabe sin conocer la tasa del mes pasado'], 0, 'Gana 10 dólares, que son 40 000 pesos; es también el 5 % de los 800 000 pesos invertidos.', 'Calcula la ganancia en dólares y pásala a pesos.')],
  ]);
})());
;
//#archivo js/courses/preicfes-ma-azar.js
// Preicfes · Matemáticas · mundo 3 «Conteo y Probabilidad» (spec 2026-11-25-preicfes-estructura). Números y contextos propios.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, sol, err, opc, guion } = ICF;

  const l1 = leccion('icf-ma-azar-1', 'Sumar o multiplicar casos', guion(
    ['Y multiplica', 'Si se hace una cosa y además otra, los casos se multiplican: 3 camisas y 2 pantalones son 6 pintas.'],
    ['O suma', 'Si se hace una cosa o la otra, se suman: 4 buses o 3 trenes son 7 viajes.'],
    ['Casilla por casilla', 'Una clave se cuenta escribiendo cuántas opciones tiene cada casilla.'],
    ['Lo repetido', 'Si hay elementos en los dos grupos, al sumar se cuentan dos veces: se restan una.']), [
    x('arbol-ramas', 'Un menú se arma con **2** entradas, varios **platos** y **3** bebidas. ¿Cuántos platos debe haber para que existan **24** menús?', { a: 2, c: 3, total: 24, max: 10, et: 'platos' },
      '$2 \\cdot n \\cdot 3 = 24$: hacen falta 4 platos.', 'Cada entrada va con cada plato y con cada bebida. ¿Qué número multiplicado por 6 da el total?'),
    x('se-multiplica', 'Hay 4 camisas, 3 gorras y 5 medias. Toca **todas** las situaciones en que los números se **multiplican**.', { casos: [{ t: 'ponerse una camisa y una gorra', si: true }, { t: 'regalar una gorra o unas medias, solo una cosa', si: false }, { t: 'una camisa, una gorra y unas medias', si: true }, { t: 'comprar una sola prenda de la tienda', si: false }, { t: 'ponerse una gorra hoy y unas medias mañana', si: true }], no: 'En una de esas se escoge una sola cosa: ahí se suma.', falta: 'Falta otra en la que se hacen las dos cosas.', ok: 'Una cosa y además otra: se multiplica.' },
      'Cuando se hacen varias elecciones se multiplica; cuando se escoge una sola cosa entre todas, se suma.', 'Pregunta en cada caso si al final se tiene una cosa o varias.'),
    x('placa-casillas', 'Una clave lleva **una letra** de la A a la E y después **dos dígitos distintos**. Pon las opciones de cada casilla y cuántas claves hay.', { modelo: ['C', '4', '9'], et: ['letra', 'dígito 1', 'dígito 2', 'claves'], ops: ['·', '·', '='], metas: ['5', '10', '9', '450'], fichas: ['5', '10', '9', '450', '500', '24', '8'],
      mira: ['De la A a la E hay cinco letras.', 'Los dígitos van del 0 al 9.', 'El segundo no puede repetir el primero.', 'Se multiplican las opciones de las tres casillas.'], trampas: { '2:10': 'El segundo dígito no puede repetir el primero.', '3:500': 'Así el segundo dígito podría repetirse.', '3:24': 'Las opciones se multiplican, no se suman.' }, ok: 'Una casilla por decisión.' },
      'Cinco letras, diez dígitos y, sin repetir, nueve: $5 \\cdot 10 \\cdot 9 = 450$ claves.', 'Escribe cuántas opciones quedan en cada casilla, de izquierda a derecha.'),
    x('rutas-tramos', 'De A a C se va **pasando por B** (4 caminos y luego 2) o **directo** (3 caminos). ¿Cuántas maneras hay por cada lado y en total?', { ab: 4, bz: 2, az: 3, et: ['por B', 'directo', 'en total'], ops: ['', '', ''], metas: ['8', '3', '11'], fichas: ['8', '3', '11', '6', '9', '24'], mira: ['Por B se hacen los dos tramos: se multiplica.', 'Directo hay tantas maneras como caminos.', 'Se va por un lado o por el otro: se suma.'], trampas: { '0:6': 'Por B se hacen los dos tramos: se multiplica.', '2:24': 'Se va por un lado o por el otro, no por los dos.' }, ok: 'Tramos seguidos se multiplican; lados distintos se suman.' },
      'Por B, $4 \\cdot 2 = 8$; directo, 3; en total, $8 + 3 = 11$.', 'Decide en cada paso si haces los dos tramos o escoges uno de los lados.'),
    x('interruptores', 'Un panel con luces de **prender o apagar** puede quedar de **32** maneras. ¿Cuántas luces tiene?', { total: 32, max: 10 },
      'Cada luz duplica las maneras: $2^5 = 32$.', 'Con una luz hay 2 maneras; cada luz nueva duplica lo que había.'),
    x('rejilla-permitida', 'Se combinan 3 panes con 4 rellenos, pero el **integral** no va con **queso** ni con **huevo**. Toca **todas** las que se pueden.', { filas: 3, cols: 4, ef: ['integral', 'blanco', 'maíz'], ec: ['queso', 'huevo', 'pollo', 'atún'], veta: [[0, 0], [0, 1]] },
      'Son $3 \\cdot 4 = 12$ combinaciones menos las 2 prohibidas: 10.', 'Toca todas las casillas y deja por fuera las dos prohibidas.'),
    x('cruce-barras', 'En un grupo de **30**, **20** hablan inglés y **16** francés, y todos hablan **alguno**. ¿Cuántos hablan los **dos**?', { a: 20, b: 16, total: 30, max: 16, ea: 'inglés', eb: 'francés' },
      '$20 + 16 = 36$, y solo hay 30: sobran 6, que se contaron dos veces.', 'Al sumar los dos grupos, quienes están en ambos se cuentan dos veces.'),
    x('sube-arbol', 'Sube al número que responde. Puedes fallar **una** vez.', { tiros: [
      { q: '3 sopas y 6 jugos: una sopa **y** un jugo', r: 18, c: '3 \\cdot 6', e: { 9: 'Se llevan las dos cosas: se multiplica.' } },
      { q: '8 rutas en bus **o** 3 en tren: un solo viaje', r: 11, c: '8 + 3', e: { 24: 'Se toma uno o el otro: se suma.' } },
      { q: 'Dos letras **distintas** de A, B, C, D, en orden', r: 12, c: '4 \\cdot 3', e: { 16: 'Las dos letras no pueden ser iguales.', 7: 'Son dos decisiones seguidas: se multiplica.' } }] },
      '$3 \\cdot 6 = 18$; $8 + 3 = 11$; $4 \\cdot 3 = 12$.', 'La palabra «y» multiplica; la palabra «o», cuando se escoge una sola cosa, suma.'),
    sol('Un candado tiene 3 ruedas con los dígitos del 0 al 9. ¿Cuántas claves se pueden formar si la primera no puede ser 0 y se permite repetir?', ['La primera rueda tiene [[9]] opciones', 'La segunda y la tercera, [[10]] cada una', 'En total: $9 \\cdot 10 \\cdot 10 =$ [[900]]'], ['1 000', '8', '29'], 'Solo la primera pierde el 0: $9 \\cdot 10 \\cdot 10 = 900$.', 'Mira qué dígito se pierde en la primera rueda.'),
    err('De 50 estudiantes, 30 practican natación y 25 atletismo; 12 hacen las dos. ¿Cuántos hacen alguna?', ['Natación o atletismo: se suman los grupos', '$30 + 25 = 55$', 'Hacen alguna 55 estudiantes'], 2, ['Hacen alguna $55 - 12 = 43$', 'Hacen alguna $55 + 12 = 67$', 'Hacen alguna $55 - 50 = 5$'], 'Los 12 se contaron dos veces: se quitan una vez y quedan 43.', '¿Puede haber más estudiantes que hacen algo que estudiantes en total?'),
    opc('Una heladería ofrece 5 sabores, 3 tamaños y la opción de agregar o no salsa. ¿Cuántos helados distintos de un solo sabor se pueden pedir?', ['10', '16', '30', '15'], 2, '$5 \\cdot 3 \\cdot 2 = 30$: la salsa tiene dos opciones, llevarla o no.', 'No olvides que «con o sin salsa» son dos opciones.'),
  ]);

  const l2 = leccion('icf-ma-azar-2', 'Permutaciones y combinaciones', guion(
    ['¿Importa el orden?', 'Si cambiar el orden cambia el resultado, es una permutación. Si queda lo mismo, una combinación.'],
    ['Con orden', 'Para 3 puestos entre 8 personas: $8 \\cdot 7 \\cdot 6$.'],
    ['Sin orden', 'Se divide entre las veces que se repite cada grupo: con 3 personas, $3! = 6$.'],
    ['Repetidos', 'Si hay letras iguales, también se divide entre sus órdenes.']), [
    x('fila-factorial', 'Cuatro cuadros distintos van en fila. Pon cuántas opciones quedan en cada puesto y el total.', { et: ['1.º', '2.º', '3.º', '4.º', 'filas'], ops: ['·', '·', '·', '='], metas: ['4', '3', '2', '1', '24'], fichas: ['4', '3', '2', '1', '24', '10', '16'], mira: ['Para el primer puesto sirven los cuatro.', 'Ya se puso uno: quedan tres.', 'Ya se pusieron dos cuadros.', 'Solo queda uno por poner.', 'Se multiplican las opciones de los puestos.'], trampas: { '4:10': 'Las opciones se multiplican, no se suman.' }, ok: 'Cada puesto gasta uno: 4!.' },
      'Cada puesto gasta un cuadro: $4 \\cdot 3 \\cdot 2 \\cdot 1 = 24$ filas.', 'Después de poner un cuadro queda uno menos para el puesto siguiente.'),
    x('podio-puestos', 'Ocho ciclistas compiten por **oro, plata y bronce**. Completa las opciones y el total de podios.', { n: 8, et: ['oro', 'plata', 'bronce', 'podios'], ops: ['·', '·', '='], metas: ['8', '7', '6', '336'], fichas: ['8', '7', '6', '336', '56', '21', '512'], mira: ['Para el oro sirve cualquiera de los ocho.', 'Quien ganó el oro ya no puede ganar la plata.', 'Ya hay dos medallas entregadas.', 'Se multiplican las opciones de las tres medallas.'], trampas: { '3:512': 'Nadie gana dos medallas.', '3:56': 'Aquí el orden importa: no se divide.', '3:21': 'Las opciones se multiplican, no se suman.' }, ok: 'Tres puestos: ahí se para.' },
      'Las medallas son distintas, así que no se divide: $8 \\cdot 7 \\cdot 6 = 336$ podios.', 'Las medallas son distintas: importa quién queda en cada puesto.'),
    x('cuantos-candidatos', 'En un consejo se puede elegir **personero y contralor** de **30** maneras. ¿Cuántos candidatos hay?', { total: 30, max: 12, cargos: ['personero', 'contralor'] },
      'Seis candidatos: $6 \\cdot 5 = 30$. Los cargos son distintos.', 'Busca dos números seguidos que multiplicados den el total.'),
    x('orden-no-importa', 'Toca **todas** las situaciones en que el orden **no** importa.', { casos: [{ t: 'escoger 2 frutas para una ensalada', si: true }, { t: 'repartir primer y segundo premio', si: false }, { t: 'formar un equipo de 4 sin cargos', si: true }, { t: 'hacer una contraseña de 3 letras', si: false }, { t: 'escoger 5 preguntas para responder', si: true }], no: 'En una de esas, cambiar el orden cambia el resultado.', falta: 'Falta otra: si cambias el orden, queda lo mismo.', ok: 'Si al cambiar el orden queda lo mismo, es combinación.' },
      'Frutas, equipo y preguntas quedan igual al cambiar el orden; los premios y la contraseña, no.', 'Cambia de lugar dos elementos y mira si el resultado es otro.'),
    x('divide-ordenes', 'De **8** voluntarias se eligen **3** para una brigada sin cargos. Completa la cuenta.', { n: 8, k: 3, et: ['con orden', 'órdenes', 'brigadas'], ops: ['÷', '='], metas: ['336', '6', '56'], fichas: ['336', '6', '56', '3', '112', '24', '512'], mira: ['Con orden serían 8 · 7 · 6.', 'Tres personas se ordenan de 3! maneras.', 'Divide entre las veces que se repite cada brigada.'], trampas: { '1:3': 'Tres personas se ordenan de 3 · 2 · 1 maneras, no de 3.', '2:112': 'Dividiste entre 3; cada brigada se repite 6 veces.' }, ok: 'Cada brigada se contó 6 veces.' },
      'Cada brigada se contó seis veces: $336 \\div 6 = 56$ brigadas.', 'Cuenta como si importara el orden y después quita lo que se repite.'),
    x('comite-mixto', 'De **5** profesoras (arriba) y **4** profesores (abajo) se forma un jurado con **2** y **2**. Completa la cuenta.', { a: 5, b: 4, et: ['profesoras', 'profesores', 'jurados'], ops: ['·', '='], metas: ['10', '6', '60'], fichas: ['10', '6', '60', '16', '20', '12', '126'], mira: ['Escoger 2 de 5, sin orden.', 'Escoger 2 de 4, sin orden.', 'Se escogen unas y otros: se multiplica.'], trampas: { '0:20': 'Sin orden: se divide entre 2.', '1:12': 'Sin orden: se divide entre 2.', '2:16': 'Se hacen las dos elecciones: se multiplica.', '2:126': 'Así se escogen 4 de los 9 sin cuidar cuántos hay de cada uno.' }, ok: 'Dos elecciones juntas: se multiplican.' },
      'Se hacen las dos elecciones, así que se multiplica: $10 \\cdot 6 = 60$ jurados.', 'Cuenta las parejas de cada grupo por aparte.'),
    x('repetidas-divide', '¿De cuántas maneras se ordenan las letras de **CASACA**? Completa la cuenta.', { palabra: 'CASACA', et: ['seis letras', 'se divide entre', 'órdenes'], ops: ['÷', '='], metas: ['720', '12', '60'], fichas: ['720', '12', '60', '6', '120', '5', '360'], mira: ['Si las seis fueran distintas serían 6!.', 'La A está tres veces y la C dos: 3! por 2!.', 'Divide los órdenes entre los que se ven iguales.'], trampas: { '1:6': 'También se repite la C.', '1:5': 'Se multiplican 3! y 2!, no se suman letras.', '2:120': 'También se repite la C.' }, ok: 'Cada orden se contó 12 veces.' },
      'La A se repite tres veces y la C dos: $720 \\div (6 \\cdot 2) = 60$.', 'Cuenta cuántas veces está cada letra repetida y multiplica sus factoriales.'),
    x('sube-grupo', 'Sube al número de grupos. Puedes fallar **una** vez.', { tiros: [
      { q: 'De 8 libros, escoger **2** para leer', r: 28, c: '\\tfrac{8 \\cdot 7}{2}', e: { 16: 'No es 8 por 2: cada uno va con cada otro.' } },
      { q: 'De 6 sillas, escoger **4** para ocupar', r: 15, c: '\\tfrac{6 \\cdot 5}{2}', e: { 24: 'No es 6 por 4: escoger 4 es dejar 2.', 30: 'Sin orden: divide entre 2.' } },
      { q: 'De 4 rojas y 3 azules: **2** rojas y **2** azules', r: 18, c: '6 \\cdot 3', e: { 9: 'Se hacen las dos elecciones: se multiplica.' } }] },
      'Sin orden se divide entre 2: $28$ y $15$; en el último, $6 \\cdot 3 = 18$.', 'Sin orden se divide. Escoger muchos es lo mismo que escoger los que se dejan.'),
    sol('Entre 10 canciones se escogen 3 para un concurso y se decide en qué orden suenan. ¿De cuántas maneras se puede hacer?', ['Para la primera hay [[10]] opciones', 'Para la segunda, [[9]], y para la tercera, [[8]]', 'Como el orden importa, son $10 \\cdot 9 \\cdot 8 =$ [[720]]'], ['120', '30', '1 000'], 'Importa el orden: no se divide. $10 \\cdot 9 \\cdot 8 = 720$.', 'Lee si se decide el orden antes de dividir.'),
    err('¿Cuántas parejas distintas se forman con 7 personas para bailar, sin importar el orden?', ['Para la primera persona hay 7 opciones', 'Para la segunda, 6', '$7 \\cdot 6 = 42$', 'Hay 42 parejas'], 3, ['Hay $42 \\div 2 = 21$ parejas', 'Hay $42 + 7 = 49$ parejas', 'Hay $42 \\div 7 = 6$ parejas'], 'Ana con Beto y Beto con Ana son la misma pareja: se divide entre 2.', '¿Cuántas veces se contó la misma pareja?'),
    opc('En un torneo, cada uno de 6 equipos juega una vez contra cada uno de los demás. El número de partidos es:', ['36', '30', '15', '12'], 2, 'Son parejas sin orden: $\\tfrac{6 \\cdot 5}{2} = 15$.', 'El partido A contra B es el mismo que B contra A.'),
  ]);

  const l3 = leccion('icf-ma-azar-3', 'Probabilidad simple', guion(
    ['Favorables entre posibles', 'La probabilidad es casos favorables entre casos posibles, si todos son igual de fáciles.'],
    ['De 0 a 1', '0 es imposible y 1, seguro. Nunca pasa de 1.'],
    ['Lo contrario', 'Lo que pasa y lo que no pasa completan 1.'],
    ['Comparar', 'Para comparar dos urnas no basta contar favorables: hay que mirar también el total.']), [
    x('punto-escala', 'En una bolsa hay **15** bolas y **6** son naranjas. Pon en la escala la probabilidad de sacar **naranja**.', { k: 6, n: 15 },
      '$\\tfrac{6}{15} = 0.4$: un poco menos de la mitad de la escala.', 'Divide las bolas naranjas entre todas las bolas de la bolsa.'),
    x('iguala-urnas', 'La urna A tiene **3** naranjas de **9** bolas. La B tiene **5** naranjas: échale verdes hasta que sacar naranja sea **igual de probable** en las dos.', { a: 3, t: 9, b: 5, max: 14 },
      'En A es $\\tfrac13$: en B las 5 deben ser un tercio de 15, así que van 10 verdes.', 'Halla qué parte de la urna A es naranja y busca el total de B.'),
    x('cero-a-uno', 'Se saca al azar una tarjeta numerada del **1 al 10**. Pon la probabilidad de cada cosa.', { et: ['mayor que 10', 'menor que 11', 'impar', 'múltiplo de 3'], metas: ['0', '1', '1/2', '3/10'], fichas: ['0', '1', '1/2', '3/10', '3', '1/3', '10'], mira: ['¿Hay alguna tarjeta que sirva?', '¿Hay alguna que no sirva?', '¿Cuántas de las diez sirven?', 'Cuenta las que sirven y compáralas con las diez.'], trampas: { '1:10': 'Esas son las que sirven: falta dividir entre 10.', '3:3': 'Esas son las que sirven: falta dividir.', '3:1/3': 'Son 3 tarjetas, pero de 10.' }, ok: '0 es imposible y 1, seguro.' },
      '0, 1, $\\tfrac{5}{10}$ y $\\tfrac{3}{10}$ (el 3, el 6 y el 9).', 'Cuenta cuántas tarjetas sirven y divide entre todas.'),
    x('cuantas-parejas', 'Se lanzan dos dados. Pon la probabilidad de cada cosa.', { et: ['la suma es 5', 'la suma es 10', 'los dos son impares', 'la suma es 12'], metas: ['4/36', '3/36', '9/36', '1/36'], fichas: ['4/36', '3/36', '9/36', '1/36', '2/36', '6/36', '1/11'], mira: ['Cuenta las parejas ordenadas que suman 5.', 'Cuenta las parejas ordenadas que suman 10.', 'Tres opciones en cada dado.', '¿Cuántas parejas dan doce?'], trampas: { '0:1/11': 'Hay 11 sumas, pero no son igual de fáciles.', '0:2/36': '1 + 4 y 4 + 1 son casos distintos.', '1:2/36': 'Cuenta 4 + 6 y 6 + 4 por aparte, y revisa los dobles.', '2:6/36': 'Se multiplican las opciones de los dos dados.' }, ok: 'Se cuentan las 36 parejas.' },
      'Suma 5: 4 parejas; suma 10: 3; dos impares: $3 \\cdot 3 = 9$; suma 12: 1.', 'Las 36 parejas están ordenadas: (1, 4) y (4, 1) cuentan por aparte.'),
    x('lo-que-falta', 'Pon en cada renglón la probabilidad que **completa** el total.', { et: ['llueve 2/5: no llueve', 'acierta el 85 %: falla', 'todas 1/6: alguna no', 'ninguna 2/9: al menos una'], metas: ['3/5', '15 %', '5/6', '7/9'], fichas: ['3/5', '15 %', '5/6', '7/9', '5/2', '25 %', '2/9'], mira: ['Las dos juntas deben dar 5/5.', 'Las dos juntas deben dar 100 %.', 'Si no son todas, hay alguna que no.', 'Al menos una es todo lo que no es «ninguna».'], trampas: { '0:5/2': 'Una probabilidad no pasa de 1.', '1:25 %': 'El total es 100 %.', '3:2/9': 'Esa es la de ninguna.' }, ok: 'Lo que pasa y lo que no pasa completan 1.' },
      'Se resta de 1 o de 100 %: $\\tfrac35$, 15 %, $\\tfrac56$ y $\\tfrac79$.', 'Pregunta qué falta para llegar a 1 o a 100 %.'),
    x('misma-proporcion', 'En **20** lanzamientos, una chinche cayó con la punta arriba **14** veces. Con la misma proporción, ¿cuántas veces caería así en **30**?', { ka: 14, ta: 20, tb: 30 },
      '$\\tfrac{14}{20} = 0.7$, y $0.7 \\cdot 30 = 21$ veces.', 'Halla la proporción de los 20 lanzamientos y aplícala a los 30.'),
    x('sube-favorables', 'Sube al número que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'De las 36 parejas de dos dados, ¿en cuántas los dos números son **iguales**?', r: 6, c: '6 \\cdot 1', e: { 1: 'Hay una pareja igual por cada número.' } },
      { q: 'En una urna de **30** bolas, la probabilidad de azul es $\\tfrac25$. ¿Cuántas **azules** hay?', r: 12, c: '\\tfrac25 \\cdot 30', e: { 2: 'Son 2 de cada 5.', 18: 'Esas son las que no son azules.' } },
      { q: 'Hay **8** rojas y la probabilidad de roja es $\\tfrac14$. ¿Cuántas bolas hay **en total**?', r: 32, c: '8 \\cdot 4', e: { 2: 'Dividiste: el total es mayor que las rojas.', 24: 'Esas son las que no son rojas.' } }] },
      '6 parejas iguales; $\\tfrac25 \\cdot 30 = 12$; $8 \\cdot 4 = 32$.', 'La probabilidad es una fracción del total: úsala de ida o de vuelta.'),
    sol('En una caja hay 5 chocolates de leche, 3 blancos y 4 amargos. Se saca uno al azar. ¿Cuál es la probabilidad de que no sea amargo?', ['En total hay [[12]] chocolates', 'No amargos hay $5 + 3 =$ [[8]]', 'La probabilidad es $\\tfrac{8}{12}$, que simplificada es [[2/3]]'], ['1/3', '4', '3/2'], 'Favorables entre posibles: $\\tfrac{8}{12} = \\tfrac23$. También es 1 menos $\\tfrac{4}{12}$.', 'Cuenta los que sirven y todos los que hay.'),
    err('La urna A tiene 4 rojas de 10 bolas y la B, 6 rojas de 20. ¿De cuál conviene sacar para obtener roja?', ['En A la probabilidad es $\\tfrac{4}{10}$', 'En B es $\\tfrac{6}{20} = \\tfrac{3}{10}$', 'Conviene B, porque tiene más rojas'], 2, ['Conviene A, porque $\\tfrac{4}{10}$ es mayor que $\\tfrac{3}{10}$', 'Da igual, porque las dos tienen rojas', 'Conviene B, porque tiene más bolas'], 'Más rojas no es más probable: se compara la parte del total. Gana A.', 'Compara las probabilidades que ya se calcularon.'),
    opc('Al lanzar una moneda equilibrada 5 veces salió cara en todas. La probabilidad de que en el sexto lanzamiento salga cara es:', ['Mayor que $\\tfrac12$, porque viene en racha', 'Menor que $\\tfrac12$, porque ya toca sello', '$\\tfrac12$, porque los anteriores no cambian la moneda', '$\\tfrac{1}{64}$, por ser el sexto'], 2, 'La moneda no tiene memoria: en cada lanzamiento hay dos casos igual de fáciles.', '¿Cambió algo en la moneda por lo que salió antes?'),
  ]);

  const l4 = leccion('icf-ma-azar-4', 'Tablas y eventos dependientes', guion(
    ['¿Sobre quiénes?', 'En una tabla, la pregunta dice sobre qué grupo se divide: todos, solo las mujeres, solo quienes usan gafas.'],
    ['Seguidos', 'Dos cosas seguidas se multiplican.'],
    ['Con o sin devolver', 'Si no se devuelve, la segunda vez hay menos casos.'],
    ['Al menos uno', 'Es 1 menos la probabilidad de ninguno.']), [
    x('grupo-gafas', 'En un grupo hay **20** mujeres y **10** hombres. Usan gafas **8** mujeres y **4** hombres. Se escoge a una persona al azar (la raya son las gafas). Pon la probabilidad de cada cosa.', { n: 30, m: 20, mg: 8, hg: 4, et: ['mujer', 'usa gafas', 'hombre sin gafas'], metas: ['2/3', '2/5', '1/5'], fichas: ['2/3', '2/5', '1/5', '2', '1/3', '3/5', '4/15'], mira: ['Mujeres sobre todas las personas.', 'Junta a los que usan gafas, de los dos grupos.', 'Quita de los hombres los que usan gafas; abajo van todas las personas.'], trampas: { '0:2': 'Eso es mujeres sobre hombres: pasa de 1.', '1:4/15': 'Esas son solo las mujeres con gafas.', '2:3/5': 'Eso es sobre los 10 hombres, y se escoge entre todos.' }, ok: 'Siempre sobre las 30 personas.' },
      '$\\tfrac{20}{30}$, $\\tfrac{12}{30}$ y $\\tfrac{6}{30}$, simplificadas.', 'Se escoge entre todos: abajo siempre van las 30 personas.'),
    x('arbol-bolsa', 'Una bolsa tiene **5** naranjas y **2** verdes. Se sacan dos **sin devolver**. Pon la probabilidad de cada segunda rama.', { n: 5, v: 2, p1: ['5/7', '2/7'], metas: ['4/6', '2/6', '5/6', '1/6'], fichas: ['4/6', '2/6', '5/6', '1/6', '5/7', '2/7', '4/7', '3/6'], mira: ['Salió naranja: ¿cuántas naranjas quedan, de cuántas bolas?', 'Salió naranja: ¿cuántas verdes quedan, de cuántas bolas?', 'Salió verde: ¿cuántas naranjas quedan, de cuántas bolas?', 'Salió verde: ¿cuántas verdes quedan, de cuántas bolas?'], trampas: { '0:5/7': 'Esa es la primera rama: ahora hay una bola menos.', '0:4/7': 'También hay una bola menos en total.', '1:2/7': 'En total hay una bola menos.', '2:5/7': 'En total hay una bola menos.', '3:2/6': 'La verde que salió ya no está.' }, ok: 'Una bola menos, y del color que salió.' },
      'Tras naranja quedan 4 y 2 de 6; tras verde, 5 y 1 de 6.', 'Saca la bola de verdad: ¿cuántas quedan de cada color y cuántas en total?'),
    x('devuelve-o-no', 'Una bolsa tiene **2** rojas y **3** blancas. Se sacan dos, una y luego otra. Pon la probabilidad de cada cosa.', { et: ['2.ª roja tras roja, devolviendo', '2.ª roja tras roja, sin devolver', 'dos rojas, devolviendo', 'dos rojas, sin devolver'], metas: ['2/5', '1/4', '4/25', '1/10'], fichas: ['2/5', '1/4', '4/25', '1/10', '1/5', '4/5', '2/25'], mira: ['Si se devuelve, la bolsa queda igual que al comienzo.', 'Hay una roja menos y una bola menos.', 'Multiplica dos veces la misma probabilidad.', 'Multiplica la primera por la segunda, que ya cambió, y simplifica.'], trampas: { '1:1/5': 'Quitaste la roja, pero no bajaste el total.', '2:4/5': 'Se multiplican, no se suman.', '2:2/25': 'Al devolver, la segunda vez hay otra vez 2 rojas.' }, ok: 'Devolver deja todo igual; no devolver cambia la segunda.' },
      '$\\tfrac25$; $\\tfrac14$; $\\tfrac25 \\cdot \\tfrac25 = \\tfrac{4}{25}$; $\\tfrac25 \\cdot \\tfrac14 = \\tfrac{1}{10}$.', 'Piensa qué hay en la bolsa justo antes de la segunda vez.'),
    x('no-se-afectan', '¿En cuáles lo primero **no cambia** la probabilidad de lo segundo? Toca todas.', { casos: [{ t: 'lanzar una moneda tres veces', si: true }, { t: 'sortear dos premios sin repetir boleta', no: 'Para el segundo premio hay una boleta menos.' }, { t: 'girar dos ruletas distintas', si: true }, { t: 'sacar dos medias del cajón, una tras otra', no: 'Al sacar la segunda, el cajón ya tiene una media menos.' }, { t: 'sacar una carta, devolverla y barajar', si: true }], falta: 'Falta otra: mira si lo segundo tiene los mismos casos.', ok: 'En esas se multiplica sin cambiar nada.' },
      'La moneda, las ruletas y la carta devuelta no cambian; las boletas y las medias, sí.', 'Pregunta si la segunda vez hay exactamente los mismos casos.'),
    x('fallan-todos', 'Un arquero ataja con probabilidad $\\tfrac13$ y otro con $\\tfrac15$, cada uno por su lado. Completa.', { x: 'ataja 1/3', y: 'ataja 1/5', et: ['falla el 1.º', 'falla el 2.º', 'fallan ambos', 'ataja alguno'], metas: ['2/3', '4/5', '8/15', '7/15'], fichas: ['2/3', '4/5', '8/15', '7/15', '1/15', '22/15', '1/2'], mira: ['Lo que le falta a 1/3 para 1.', 'Lo que le falta a 1/5 para 1.', 'Multiplica las dos probabilidades de fallar.', 'Todo lo que no es «fallan ambos».'], trampas: { '2:22/15': 'Se multiplican; sumadas pasan de 1.', '2:1/15': 'Esa es la de que atajen los dos.', '3:1/15': 'Esa es la de que atajen los dos.' }, ok: 'Alguno es 1 menos ninguno.' },
      '$\\tfrac23 \\cdot \\tfrac45 = \\tfrac{8}{15}$ y $1 - \\tfrac{8}{15} = \\tfrac{7}{15}$.', 'Para «alguno», halla primero que fallen los dos.'),
    x('falla-cuadrado', 'Dos sensores independientes fallan con la **misma** probabilidad. La de que **al menos uno funcione** es **0.64**. Mueve la probabilidad de fallar.', { al: 0.64 },
      'Que fallen los dos es $1 - 0.64 = 0.36 = 0.6^2$: cada uno falla con 0.6.', 'Si al menos uno funciona con 0.64, ¿con cuánta probabilidad fallan los dos?'),
    x('sube-por-ciento', 'Sube al porcentaje que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'Un bus llega tarde con **20 %** y llueve con **50 %**, sin afectarse. ¿Con qué porcentaje pasan **los dos**?', r: 10, c: '0.2 \\cdot 0.5 \\cdot 100', e: { 70: 'Se multiplican, no se suman.' } },
      { q: 'Dos alarmas fallan con **10 %** y **20 %**, cada una por su lado. ¿Con qué porcentaje suena **al menos una**?', r: 98, c: '100 - 0.1 \\cdot 0.2 \\cdot 100', e: { 2: 'Así fallan las dos.', 70: 'Los fallos se multiplican.', 72: 'Así suenan las dos.' } },
      { q: 'Hay **4** dulces de menta y **2** de coco. Se sacan dos **sin devolver**. ¿Con qué porcentaje los dos son de **menta**?', r: 40, c: '\\tfrac46 \\cdot \\tfrac35 \\cdot 100', e: { 44: 'Así se devolvería el primero.' } }] },
      '10 %, 98 % y $\\tfrac46 \\cdot \\tfrac35 = \\tfrac25$: 40 %.', 'Seguidos se multiplican; «al menos uno» es todo menos ninguno.'),
    sol('En un curso hay 18 mujeres y 12 hombres. Estudian música 9 mujeres y 3 hombres. Se elige una persona entre quienes estudian música. ¿Cuál es la probabilidad de que sea mujer?', ['Estudian música $9 + 3 =$ [[12]]', 'De ellas, mujeres son [[9]]', 'La probabilidad es $\\tfrac{9}{12}$, es decir, [[3/4]]'], ['1/2', '18', '3/10'], 'El total no son los 30: solo los 12 de música. $\\tfrac{9}{12} = \\tfrac34$.', 'Lee entre quiénes se elige: ese grupo va abajo.'),
    err('Una bolsa tiene 3 blancas y 2 negras. Se sacan dos sin devolver. ¿Cuál es la probabilidad de que las dos sean negras?', ['La primera negra: $\\tfrac25$', 'La segunda negra: $\\tfrac15$', 'Las dos: $\\tfrac25 \\cdot \\tfrac15 = \\tfrac{2}{25}$'], 1, ['La segunda negra: $\\tfrac14$', 'La segunda negra: $\\tfrac25$', 'La segunda negra: $\\tfrac24$'], 'Queda una negra de 4 bolas: $\\tfrac25 \\cdot \\tfrac14 = \\tfrac{1}{10}$.', 'Después de sacar la primera, ¿cuántas bolas quedan en total?'),
    opc('Una prueba médica acierta en 9 de cada 10 personas. En un pueblo se aplica a 100 sanas y 10 enfermas. ¿Cuántas personas sanas recibirán, aproximadamente, un resultado equivocado?', ['1', '9', '11', '10'], 3, 'Falla en 1 de cada 10: entre 100 sanas, cerca de 10. Entre las enfermas falla cerca de 1.', 'Aplica el error de la prueba solo al grupo que se pregunta.'),
  ]);

  return mundo('icf-ma-azar', 'Conteo y Probabilidad', 'matematicas', [l1, l2, l3, l4], [
    ['icf-ma-azar-1', 'Una cosa y además otra: se multiplica.', play('arbol-opciones', 'Un almuerzo con 3 sopas y varios jugos da 12 opciones. Completa el árbol', { rounds: [{ levels: [{ name: 'sopas', n: 3 }, { name: 'jugos', n: 4 }], miss: 1, total: 12 }] }, '$3 \\cdot 4 = 12$: hay 4 jugos.', { hint: '¿Qué número multiplicado por 3 da 12?' })],
    ['icf-ma-azar-1', 'Cada casilla tiene sus opciones.', play('placas-codigo', 'Un código con un dígito y una vocal', { rounds: [{ slots: ['dígito', 'vocal'], rule: 'Un dígito y una vocal de 5.', want: [10, 5], tray: [10, 9, 5, 26] }] }, '10 dígitos y 5 vocales: 50 códigos.', { hint: 'Los dígitos van del 0 al 9.' })],
    ['icf-ma-azar-1', 'Lo que está en los dos grupos se cuenta una sola vez.', opc('De 40 personas, 22 leen y 25 cantan; 10 hacen las dos. ¿Cuántas no hacen ninguna?', ['7', '3', '13', '10'], 1, '$22 + 25 - 10 = 37$ hacen alguna; quedan 3.', 'Halla primero cuántas hacen alguna.')],
    ['icf-ma-azar-2', 'Las letras repetidas dividen.', play('anagramas', 'Cuenta los órdenes de COCO', { rounds: [{ word: 'COCO' }] }, '$\\tfrac{4!}{2! \\cdot 2!} = 6$.', { hint: 'La C y la O están dos veces.' })],
    ['icf-ma-azar-2', 'Sin orden, se divide.', play('elige-comite', 'Elige cuántas personas de 6 forman 15 comités', { rounds: [{ n: 6, ways: 15 }] }, 'Escoger 2 (o 4) de 6 da 15.', { hint: 'Prueba con pocas personas en el comité.' })],
    ['icf-ma-azar-2', 'Con cargos distintos, el orden importa.', opc('De 5 personas se eligen presidente y tesorero. Las maneras son:', ['10', '25', '20', '9'], 2, '$5 \\cdot 4 = 20$: los cargos son distintos.', '¿Es lo mismo ser presidente que tesorero?')],
    ['icf-ma-azar-3', 'Se cuentan las 36 parejas de dos dados.', play('tabla-dados', 'Marca las parejas en que la suma es 4', { rounds: [{ say: 'la suma es 4', f: (a, b) => a + b === 4 }] }, 'Son (1, 3), (2, 2) y (3, 1): 3 de 36.', { hint: 'Las parejas están ordenadas: (1, 3) y (3, 1) son dos.' })],
    ['icf-ma-azar-3', 'La probabilidad es una parte del total.', play('urna-fraccion', 'Arma la urna para que el amarillo tenga probabilidad un tercio', { rounds: [{ color: 'sun', others: [['coral', 6]], target: [1, 3] }] }, 'Con 3 amarillas hay 9 bolas: $\\tfrac39 = \\tfrac13$.', { hint: 'Las 6 que no son amarillas son dos tercios.' })],
    ['icf-ma-azar-3', 'Lo que no pasa es 1 menos lo que pasa.', opc('La probabilidad de que un vuelo salga a tiempo es 0.82. La de que no salga a tiempo es:', ['0.18', '0.82', '1.82', '0.28'], 0, 'Lo que no pasa completa 1: $1 - 0.82 = 0.18$.', 'Las dos probabilidades juntas deben dar 1.')],
    ['icf-ma-azar-4', 'Seguir una rama es multiplicar.', play('arbol-caminos', 'Dos monedas: sigue el camino en que salen dos caras', { rounds: [{ steps: [[['C', 1, 2], ['S', 1, 2]], [['C', 1, 2], ['S', 1, 2]]], say: 'salen dos caras', f: pa => pa[0] === 0 && pa[1] === 0 }] }, '$\\tfrac12 \\cdot \\tfrac12 = \\tfrac14$.', { hint: 'Sigue la rama C las dos veces.' })],
    ['icf-ma-azar-4', 'Dos cosas que no se afectan: se multiplican.', play('area-probabilidad', 'Halla lo que falta para que pasen las dos cosas', { rounds: [{ a: [1, 2], b: null, both: [1, 6], grid: 6 }] }, '$\\tfrac12 \\cdot \\tfrac13 = \\tfrac16$.', { hint: '¿Qué parte de la mitad es un sexto del total?' })],
    ['icf-ma-azar-4', 'La pregunta dice sobre qué grupo se divide.', opc('De 60 empleados, 24 trabajan de noche; de esos, 6 viven lejos. Si se elige uno de los que trabajan de noche, la probabilidad de que viva lejos es:', ['$\\tfrac{1}{10}$', '$\\tfrac{2}{5}$', '$\\tfrac{6}{60}$', '$\\tfrac{1}{4}$'], 3, '$\\tfrac{6}{24} = \\tfrac14$: el total son los 24 de la noche.', 'Mira entre quiénes se elige a la persona.')],
  ]);
})());
;
//#archivo js/courses/preicfes-ma-medida.js
// Preicfes · Matemáticas · mundo 4 «Áreas y Volúmenes» (spec 2026-11-25-preicfes-estructura). Números y contextos propios.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, sol, err, opc, guion } = ICF;

  const l1 = leccion('icf-ma-medida-1', 'Perímetro y área', guion(
    ['Borde y superficie', 'El perímetro es lo que mide el borde, en metros. El área es lo que se cubre, en metros cuadrados.'],
    ['Medio rectángulo', 'Un triángulo ocupa la mitad del rectángulo de su base y su altura.'],
    ['Promedio de bases', 'Un trapecio ocupa lo mismo que un rectángulo con el promedio de sus bases.'],
    ['Mismo borde, otra área', 'Un marco que se inclina conserva el perímetro y pierde área.']), [
    x('misma-area', 'Sube el vértice hasta que el triángulo ocupe **lo mismo** que el rectángulo.', { w: 9, H: 4, b: 12 },
      'El rectángulo vale $9 \\cdot 4 = 36$. El triángulo, $\\tfrac{12 \\cdot h}{2} = 36$: la altura es 6.', 'Halla el área del rectángulo; el triángulo es la mitad de base por altura.'),
    x('inclina-marco', 'Un marco de varillas de 8 y 5 se puede inclinar. Acuéstalo hasta que encierre un área de **32**.', { b: 8, l: 5, area: 32 },
      'Base por altura: $32 \\div 8 = 4$ de altura. La varilla de 5 es la hipotenusa: se corre 3, porque $3^2 + 4^2 = 5^2$.', 'La base no cambia: ¿qué altura debe quedar para esa área?'),
    x('trapecio-gemelo', 'Las dos figuras tienen la misma altura. Estira el rectángulo hasta que ocupe **lo mismo** que el trapecio.', { B: 13, b: 7 },
      'El trapecio vale el promedio de sus bases por la altura: $\\tfrac{13 + 7}{2} = 10$.', 'Busca el número que está a mitad de camino entre las dos bases.'),
    x('rombo-diagonales', 'Una cometa con forma de rombo tiene una diagonal de 6. Estira la otra hasta que el área sea **36**.', { d: 6, area: 36 },
      'El rombo es la mitad de la caja: $\\tfrac{6 \\cdot D}{2} = 36$ da $D = 12$.', 'El rombo ocupa la mitad del rectángulo que forman sus diagonales.'),
    x('vertice-lejos', 'La base está **parada** y mide 6. Mueve el vértice hasta que el triángulo tenga área **21**.', { base: 6, area: 21 },
      '$\\tfrac{6 \\cdot h}{2} = 21$ da $h = 7$: el vértice debe alejarse 7 cuadros de la base.', 'La altura es la distancia del vértice a la base, aunque la base esté parada.'),
    x('caja-torcida', 'El lote T está torcido. Pon el área de las tres esquinas que sobran en la caja y la de T.', { w: 8, h: 6, ya: 2, xc: 6, fichas: ['8', '6', '12', '22', '24', '16', '26'] },
      'La caja vale $8 \\cdot 6 = 48$ y las esquinas, $8 + 6 + 12 = 26$: quedan 22.', 'Cada esquina es un triángulo rectángulo. Réstalas de la caja.'),
    x('llena-lanza', 'Lanza la pintura justa para cubrir lo sombreado. Puedes fallar **una** vez.', { tiros: [
      { q: 'Un cuadrado de lado 5 con un hueco de 2 por 3', f: { w: 5, h: 5, hueco: [2, 3] }, r: 19, c: '25 - 6', e: { 25: 'Falta quitar el hueco.' } },
      { q: 'Un triángulo de base 10 y altura 4 con un hueco de 2 por 1', f: { w: 10, h: 4, tri: true, hueco: [2, 1] }, r: 18, c: '20 - 2', e: { 20: 'Falta quitar el hueco.', 38: 'El triángulo vale la mitad de base por altura.' } },
      { q: 'Un rectángulo de 9 por 4 sin dos esquinas de catetos 3 y 4', f: { w: 9, h: 4, esq: 3 }, r: 24, c: '36 - 6 - 6', e: { 12: 'Cada esquina es medio rectángulo.', 30: 'Son dos esquinas.' } }] },
      '$25 - 6 = 19$; $\\tfrac{10 \\cdot 4}{2} - 2 = 18$; $36 - 2 \\cdot \\tfrac{3 \\cdot 4}{2} = 24$.', 'Halla la figura completa y quita lo que no se pinta.'),
    sol('Una huerta rectangular mide 15 m de largo y 8 m de ancho. Se cerca con tres vueltas de alambre y cada metro vale 2 mil pesos. ¿Cuánto cuesta, en miles?', ['El perímetro es $2 \\cdot (15 + 8) =$ [[46]] m', 'Tres vueltas son $3 \\cdot 46 =$ [[138]] m', 'Cuesta $138 \\cdot 2 =$ [[276]] mil'], ['120', '23', '69'], 'Cercar usa el borde, no el área: 46 m por vuelta, 138 m en total.', '¿Se cubre la huerta o se rodea?'),
    err('A un terreno cuadrado de 10 m de lado se le duplican los lados. ¿Qué pasa con su área?', ['El área era $10 \\cdot 10 = 100$', 'Los lados nuevos miden 20 m', 'El área se duplica: 200'], 2, ['El área se cuadruplica: 400', 'El área no cambia: 100', 'El área aumenta 20: 120'], '$20 \\cdot 20 = 400$, cuatro veces la de antes: al duplicar los lados, el área se multiplica por $2^2$.', 'Calcula el área con los lados nuevos.'),
    opc('Dos rectángulos tienen el mismo perímetro, 24 m. Uno mide 11 por 1 y el otro, 6 por 6. Es correcto afirmar que:', ['Tienen la misma área, porque el borde es igual', 'El primero tiene mayor área por ser más largo', 'No se pueden comparar', 'El segundo tiene mayor área: 36 contra 11'], 3, '$11 \\cdot 1 = 11$ y $6 \\cdot 6 = 36$: con el mismo borde, el cuadrado encierra más.', 'Calcula las dos áreas: el perímetro no las decide.'),
  ]);

  const l2 = leccion('icf-ma-medida-2', 'Figuras compuestas y círculos', guion(
    ['Cortar o quitar', 'Una figura rara se corta en piezas conocidas, o se completa y se quita lo que sobra.'],
    ['El círculo', 'Borde: $2\\pi r$. Área: $\\pi r^2$. Una vuelta de rueda avanza su borde.'],
    ['Partes del círculo', 'Un arco o un sector es la misma fracción que su ángulo de 360°.'],
    ['Anillos y andenes', 'Son lo de afuera menos lo de adentro.']), [
    x('radio-area', 'Una pista circular ocupa $49\\pi$ m². Arrastra el borde hasta su radio.', { area: 49 },
      '$\\pi r^2 = 49\\pi$ da $r^2 = 49$: el radio es 7.', 'El área es π por el radio al cuadrado: ¿qué número al cuadrado sirve?'),
    x('arco-justo', 'El radio mide 6. Abre el sector hasta que su **borde curvo** mida $4\\pi$.', { r: 6, arco: 4 },
      'El borde entero mide $12\\pi$; $4\\pi$ es un tercio de la vuelta: 120°.', 'Compara el arco con el borde completo del círculo.'),
    x('borde-mixto', 'Una ventana es un rectángulo de 4 por 9 con medio círculo encima. ¿Cuánto mide su **borde**?', { w: 4, h: 9, fichas: ['2π', '4π', '22', '26', '22 + 2π', '26 + 2π'] },
      'Por fuera hay dos lados de 9 y uno de 4: 22. La curva es media circunferencia de radio 2: $2\\pi$.', 'Recorre el borde con el dedo: la unión del rectángulo con el arco no se cuenta.'),
    x('marco-hueco', 'A una lámina de 10 por 8 se le abre un hueco **cuadrado**. Ajústalo hasta que queden **64** cuadros.', { w: 10, h: 8, area: 64 },
      'La lámina vale 80; se quitan 16, un cuadrado de lado 4.', 'Resta lo que debe quedar del total: eso mide el hueco.'),
    x('anillo-justo', 'A un disco de radio 6 se le abre un hueco redondo. Ajústalo hasta que el **área** del anillo sea $20\\pi$.', { R: 6, area: 20 },
      '$36\\pi - 20\\pi = 16\\pi$: el radio del hueco es 4.', 'El anillo es lo que queda al restar áreas: no restes los radios.'),
    x('techo-justo', 'La fachada, con techo y todo, debe medir **32** cuadros. Mueve la punta del techo.', { w: 8, h: 3, area: 32 },
      'La pared vale 24; al techo le tocan 8. $\\tfrac{8 \\cdot h}{2} = 8$ da $h = 2$.', 'Quita la pared del total y mira qué triángulo falta.'),
    x('anden-ancho', 'Una cancha de 5 por 4 lleva un andén parejo por todo el borde. Ensánchalo hasta que **el andén** mida **36**.', { w: 5, h: 4, area: 36 },
      'Andén y cancha suman 56, un rectángulo de 8 por 7: creció 1.5 por cada lado.', 'Suma el andén a la cancha y busca el rectángulo grande.'),
    x('rueda-lanza', 'Dale a la rueda las vueltas justas para parar en la bandera. Puedes fallar **una** vez.', { tiros: [
      { q: 'La rueda tiene **radio** 3 y debe avanzar $24\\pi$', d: 'radio 3', m: '24π', r: 4, c: '24\\pi \\div 6\\pi', e: { 8: 'Usaste el radio: una vuelta mide dos radios por π.' } },
      { q: 'La rueda tiene **diámetro** 4 y debe avanzar $20\\pi$', d: 'diámetro 4', m: '20π', r: 5, c: '20\\pi \\div 4\\pi' },
      { q: 'La rueda tiene **radio** 1 y debe avanzar $12\\pi$', d: 'radio 1', m: '12π', r: 6, c: '12\\pi \\div 2\\pi', e: { 12: 'Usaste el radio: una vuelta mide dos radios por π.' } }] },
      'Una vuelta avanza $2\\pi r$: $24 \\div 6 = 4$, $20 \\div 4 = 5$ y $12 \\div 2 = 6$.', 'Halla cuánto avanza en una vuelta y mira cuántas caben.'),
    sol('Una piscina rectangular de 6 m por 4 m tiene en un extremo medio círculo cuyo diámetro es el lado de 4 m. ¿Cuál es su área?', ['El rectángulo mide $6 \\cdot 4 =$ [[24]] m²', 'El radio del medio círculo es [[2]] m', 'Medio círculo mide $\\tfrac{4\\pi}{2} =$ [[2π]]', 'En total: [[24 + 2π]] m²'], ['4', '4π', '28'], 'El diámetro es 4, así que el radio es 2: medio círculo vale $2\\pi$.', 'El lado de 4 es el diámetro, no el radio.'),
    err('Una glorieta tiene radio 5 m y un jardín central de radio 3 m. ¿Cuánto mide la vía?', ['El círculo grande mide $25\\pi$', 'El jardín mide $9\\pi$', 'La vía mide $\\pi \\cdot (5 - 3)^2 = 4\\pi$'], 2, ['La vía mide $25\\pi - 9\\pi = 16\\pi$', 'La vía mide $25\\pi + 9\\pi = 34\\pi$', 'La vía mide $10\\pi - 6\\pi = 4\\pi$'], 'Se restan las áreas: $16\\pi$ m². Restar los radios y elevar al cuadrado no da lo mismo.', 'Ya están las dos áreas: ¿qué se hace con ellas?'),
    opc('Una pizza de 20 cm de radio se corta en 8 porciones iguales. El área de una porción, en cm², es:', ['$5\\pi$', '$50\\pi$', '$400\\pi$', '$40\\pi$'], 1, 'La pizza mide $400\\pi$; la octava parte, $50\\pi$.', 'Halla el área completa y repártela en 8.'),
  ]);

  const l3 = leccion('icf-ma-medida-3', 'Volumen y capacidad', guion(
    ['Capas', 'Un prisma o un cilindro es su base repetida: volumen = área de la base por altura.'],
    ['Un tercio', 'Un cono o una pirámide llenan la tercera parte del cilindro o prisma de igual base y altura.'],
    ['Piel', 'La superficie se suma cara por cara.'],
    ['Litros', 'Un metro cúbico son 1 000 litros; un decímetro cúbico, uno.']), [
    x('capas-caja', 'La base de la caja es de 3 por 5. Apila capas hasta tener **90** cubitos.', { a: 3, b: 5, vol: 90 },
      'Cada capa tiene 15 cubitos: $90 \\div 15 = 6$ capas.', 'Cuenta los cubitos de una sola capa y mira cuántas hacen falta.'),
    x('cilindro-altura', 'Un tarro cilíndrico de radio 3 debe contener $72\\pi$. Dale su altura.', { r: 3, vol: 72 },
      'La base vale $9\\pi$ y $72 \\div 9 = 8$: el tarro mide 8 de alto.', 'Halla el área de la base redonda y mira cuántas veces cabe.'),
    x('cono-agua', 'El **cono** lleno se vacía en el cilindro de igual base y altura. Marca hasta dónde sube el agua.', { conos: 1, h: 12 },
      'Un cono llena un tercio del cilindro: $12 \\div 3 = 4$.', 'Recuerda cuántos conos caben en el cilindro.'),
    x('piramide-altura', 'La base de la pirámide es un cuadrado de lado 3. Súbela hasta que su volumen sea **27**.', { a: 3, vol: 27 },
      '$\\tfrac13 \\cdot 9 \\cdot h = 3h = 27$ da $h = 9$.', 'La pirámide es la tercera parte del prisma de igual base y altura.'),
    x('caras-caja', 'Una caja de zapatos mide 5 por 4 de base y 2 de alto. Pon el área de cada cara y la de **toda** la piel.', { a: 5, b: 4, h: 2, fichas: ['20', '10', '8', '76', '38', '11'] },
      'Tapa 20, frente 10, costado 8; cada una dos veces: $2 \\cdot 38 = 76$.', 'Hay tres clases de cara y de cada una, dos.'),
    x('cubo-arista', 'Para forrar un cubo se usan **96** cm² de papel. Dale su arista.', { sup: 96 },
      'Son seis caras: $96 \\div 6 = 16$, y la arista es 4 cm.', 'Reparte el papel entre las caras y busca el lado del cuadrado.'),
    x('litros-nivel', 'Un tanque tiene fondo de 4 m por 2 m. Se le echan **12 000 litros**. ¿Hasta qué altura sube el agua?', { a: 4, b: 2, litros: 12000 },
      'Son 12 m³; el fondo mide 8 m²: $12 \\div 8 = 1.5$ m.', 'Pasa los litros a metros cúbicos: cada uno tiene mil.'),
    x('llena-tanque', 'Bombea el agua justa, contada en π, para llenar cada recipiente. Puedes fallar **una** vez.', { tiros: [
      { q: 'Un **cilindro** de radio 3 y altura 4', t: 'cil', rad: 3, h: 4, r: 36, c: '9\\pi \\cdot 4', e: { 12: 'La base es r por r, no r.' } },
      { q: 'Un **cono** de radio 2 y altura 6', t: 'cono', rad: 2, h: 6, r: 8, c: '\\tfrac13 \\cdot 4\\pi \\cdot 6', e: { 24: 'Ese es el cilindro; el cono es la tercera parte.' } },
      { q: 'Una **esfera** que cabe justa en un cilindro de $36\\pi$', t: 'esf', cilindro: 36, r: 24, c: '\\tfrac23 \\cdot 36\\pi', e: { 12: 'Un tercio es el cono; la esfera es el doble.' } }] },
      '$9 \\cdot 4 = 36$; $\\tfrac13 \\cdot 24 = 8$; dos tercios de 36 son 24.', 'Cilindro: base por altura. Cono: un tercio. Esfera: dos tercios del cilindro justo.'),
    sol('Una pecera mide 50 cm de largo, 30 cm de ancho y 40 cm de alto. Se llena hasta las tres cuartas partes. ¿Cuántos litros tiene?', ['El volumen es $50 \\cdot 30 \\cdot 40 =$ [[60 000]] cm³', 'Tres cuartas partes son [[45 000]] cm³', 'Cada litro son 1 000 cm³: tiene [[45]] litros'], ['20 000', '15', '450'], '$45\\,000 \\div 1\\,000 = 45$ litros.', 'Halla el volumen, saca las tres cuartas partes y pasa a litros.'),
    err('Se duplica la arista de un cubo de 3 cm. ¿Qué pasa con su volumen?', ['El volumen era $3^3 = 27$', 'La arista nueva mide 6 cm', 'El volumen se duplica: 54'], 2, ['El volumen se multiplica por 8: 216', 'El volumen se multiplica por 4: 108', 'El volumen no cambia: 27'], '$6^3 = 216$, ocho veces 27: crecen las tres medidas.', 'Calcula el volumen con la arista nueva.'),
    opc('Un vaso cilíndrico y un cono tienen la misma base y la misma altura. Si el cono se llena y se vacía en el vaso, ¿cuántas veces hay que hacerlo para llenarlo?', ['2', '1', '4', '3'], 3, 'El cono es la tercera parte del cilindro: tres veces.', 'Recuerda qué parte del cilindro llena el cono.'),
  ]);

  return mundo('icf-ma-medida', 'Áreas y Volúmenes', 'matematicas', [l1, l2, l3], [
    ['icf-ma-medida-1', 'Un paralelogramo mide base por altura, no base por lado.', play('corta-paralelogramo', 'Dale al paralelogramo la base para que su área sea 24', { rounds: [{ h: 3, slant: 5, target: 24 }] }, '$24 \\div 3 = 8$: se usa la altura, no el lado inclinado.', { hint: 'Al cortar y mover una punta queda un rectángulo.' })],
    ['icf-ma-medida-1', 'Un triángulo es la mitad de base por altura.', play('triangulo-cuadricula', 'Con base 6, mueve el vértice para que el área sea 12', { rounds: [{ b: 6, target: 12 }] }, '$\\tfrac{6 \\cdot h}{2} = 12$ da $h = 4$.', { hint: 'La altura es la distancia del vértice a la base.' })],
    ['icf-ma-medida-1', 'Rodear usa el perímetro; cubrir, el área.', opc('Para embaldosar una sala de 6 m por 4 m con baldosas de medio metro de lado se necesitan:', ['24 baldosas', '48 baldosas', '96 baldosas', '20 baldosas'], 2, 'La sala mide 24 m² y cada baldosa 0.25 m²: $24 \\div 0.25 = 96$.', 'En cada metro cuadrado caben cuatro baldosas.')],
    ['icf-ma-medida-2', 'El área del círculo es π por el radio al cuadrado.', play('mide-circulo', 'Ajusta el radio para que el área sea 16π', { rounds: [{ ask: 'A', target: 16 }] }, '$r^2 = 16$: el radio es 4.', { hint: 'Busca un número que al cuadrado dé 16.' })],
    ['icf-ma-medida-2', 'Lo sombreado es lo de afuera menos lo de adentro.', play('sombreado-resta', 'Ajusta el cuadrado de adentro para que queden 33', { rounds: [{ s: 7, kind: 'sq', target: 33 }] }, '$49 - 33 = 16$: un cuadrado de lado 4.', { hint: 'Resta lo que debe quedar del cuadrado grande.' })],
    ['icf-ma-medida-2', 'Una vuelta de rueda avanza su borde.', opc('Una rueda de 50 cm de diámetro da 10 vueltas. La distancia que avanza, en cm, es:', ['$500\\pi$', '$250\\pi$', '$1\\,000\\pi$', '$50\\pi$'], 0, 'Cada vuelta avanza $50\\pi$; diez, $500\\pi$.', 'El borde es π por el diámetro.')],
    ['icf-ma-medida-3', 'Volumen: área de la base por altura.', play('prisma-capas', 'Apila capas en el cilindro de radio 2 hasta 20π', { rounds: [{ base: 'circ', dims: [2], target: 20 }] }, 'La base vale $4\\pi$: cinco capas.', { hint: 'Halla el área de la base redonda.' })],
    ['icf-ma-medida-3', 'Pirámide y cono: la tercera parte.', play('cono-tercio', 'La base es de 3 por 5. Dale altura para que el volumen sea 20', { rounds: [{ base: 'rect', dims: [3, 5], target: 20 }] }, '$\\tfrac{15 \\cdot h}{3} = 5h = 20$ da 4.', { hint: 'Es la tercera parte de la caja de igual base y altura.' })],
    ['icf-ma-medida-3', 'Un metro cúbico son mil litros.', opc('Una alberca cuyo piso mide 2 m por 1.5 m tiene agua hasta 0.5 m de altura. ¿Cuántos litros hay?', ['150', '15 000', '3 000', '1 500'], 3, '$2 \\cdot 1.5 \\cdot 0.5 = 1.5$ m³, que son 1 500 litros.', 'Halla los metros cúbicos y multiplica por mil.')],
  ]);
})());
;
//#archivo js/courses/preicfes-ma-lineal.js
// Preicfes · Matemáticas · mundo 5 «Funciones Lineales» (spec 2026-11-25-preicfes-estructura). Números y contextos propios.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, sol, err, opc, guion } = ICF;

  const l1 = leccion('icf-ma-lineal-1', 'Pendiente como razón de cambio', guion(
    ['Por cada uno', 'La pendiente dice cuánto cambia una cantidad por cada unidad de la otra: lo que sube entre lo que avanza.'],
    ['Signo', 'Si sube, es positiva; si baja, negativa; si es horizontal, cero.'],
    ['Con unidades', '3 litros por minuto, 2 mil por kilómetro: la pendiente siempre lleva dos unidades.'],
    ['Igual en todo el camino', 'En una función lineal el cambio por unidad es el mismo en cualquier tramo.']), [
    x('lee-pendiente', 'La gráfica muestra los litros de un tanque. Entre los puntos marcados, pon cuánto **avanza**, cuánto **sube** y cuántos litros entran por minuto.', { xm: 8, ym: 20, sy: 4, ex: 'minutos', ey: 'litros', q: [[0, 4], [8, 20]], marca: [[2, 8], [6, 16]], et: ['avanza', 'sube', 'por minuto'], metas: ['4', '8', '2'], fichas: ['4', '8', '2', '16', '6', '0.5'], mira: ['Resta los minutos de los dos puntos.', 'Resta los litros de los dos puntos.', 'Reparte lo que sube entre lo que avanza.'], trampas: { '0:6': 'Ese es el minuto del segundo punto, no lo que avanza.', '1:16': 'Esos son los litros del segundo punto.', '2:0.5': 'Se reparten litros entre minutos, no al revés.' }, ok: 'Sube 8 en 4 minutos: 2 por minuto.' },
      'De 2 a 6 avanza 4; de 8 a 16 sube 8; $8 \\div 4 = 2$ litros por minuto.', 'Compara los dos puntos: primero en el eje de abajo y después en el de la izquierda.'),
    x('pendiente-escalon', 'Arrastra el punto para que la recta suba **1.5 por cada 1** desde A.', { a: [1, 1], m: 1.5, xm: 8, ym: 10, sy: 2, ex: 'x', ey: 'y' },
      'Subir 1.5 por cada 1 es subir 3 por cada 2: desde (1, 1) pasa por (3, 4), (5, 7) y (7, 10).', 'Busca un avance en que lo que sube sea un número entero.'),
    x('tabla-lineal', 'El precio de un envío sube siempre lo mismo por kilo. Pon cuánto sube **por kilo**, el precio de **8** kilos y el cargo **fijo**.', { ex: 'kilos', ey: 'mil $', t: [[2, 11], [4, 17], [6, 23], [8, null]], et: ['por kilo', '8 kilos', 'fijo'], metas: ['3', '29', '5'], fichas: ['3', '29', '5', '6', '26', '11'], mira: ['Mira cuánto sube el precio y en cuántos kilos.', 'Desde 6 kilos faltan dos más.', 'Al precio de 2 kilos quítale lo de esos 2 kilos.'], trampas: { '0:6': 'Eso sube en dos kilos.', '1:26': 'Eso es un solo kilo más.', '2:11': 'Ese precio ya trae dos kilos.' }, ok: 'Fijo 5 y 3 por kilo.' },
      'Sube 6 en 2 kilos: 3 por kilo. $23 + 6 = 29$ y $11 - 2 \\cdot 3 = 5$.', 'La tabla salta de dos en dos kilos: reparte lo que sube.'),
    x('vacia-tanque', 'Un tanque tiene 90 litros y salen **6 por minuto**. ¿En cuántos minutos quedan **24**?', { b: 90, m: 6, q: 24, max: 18 },
      'Salen $90 - 24 = 66$ litros: $66 \\div 6 = 11$ minutos.', 'Piensa cuántos litros tienen que salir y cuántos salen cada minuto.'),
    x('historia-grafica', 'La gráfica muestra a qué distancia de la casa está un perro. Pon lo que hizo en cada tramo.', { xm: 8, ym: 8, sy: 2, ex: 'minutos', ey: 'cuadras', q: [[0, 0], [2, 6], [5, 6], [8, 0]], et: ['A', 'B', 'C'], metas: ['se aleja', 'no cambia', 'regresa'], fichas: ['se aleja', 'no cambia', 'regresa', 'corre más'], mira: ['Mira si la línea sube, baja o va horizontal.', 'Mira si la línea sube, baja o va horizontal.', 'Mira si la línea sube, baja o va horizontal.'], ok: 'Sube, horizontal y baja.' },
      'A sube: se aleja. B es horizontal: la distancia no cambia. C baja: regresa.', 'El eje de la izquierda es la distancia a la casa: mira cuándo crece.'),
    x('sube-tarifa', 'Sube al número que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'Un cultivo pasa de 12 a 33 cm en 3 semanas, parejo. ¿Cuánto crece **por semana**?', r: 7, c: '21 \\div 3', e: { 21: 'Eso crece en las tres semanas.', 11: 'Dividiste la altura final: usa lo que creció.' } },
      { q: 'Una vela mide 30 cm y baja 4 por hora. ¿Cuánto mide a las **5 horas**?', r: 10, c: '30 - 20', e: { 20: 'Eso es lo que se gastó.', 50: 'La vela se gasta: baja.' } },
      { q: 'Un taxi cobra 6 fijos y 2 por kilómetro. ¿Cuánto cuestan **9 km**?', r: 24, c: '6 + 18', e: { 18: 'Falta el cargo fijo.' } }] },
      '$21 \\div 3 = 7$; $30 - 4 \\cdot 5 = 10$; $6 + 2 \\cdot 9 = 24$.', 'Separa lo fijo de lo que cambia por cada unidad.'),
    sol('Un celular tiene 85 % de batería a las 8:00 y 61 % a las 11:00. Baja parejo. ¿A qué hora tendrá 29 %?', ['De 8 a 11 baja $85 - 61 =$ [[24]] %', 'Son 3 horas: cada una baja [[8]] %', 'De 61 a 29 faltan 32: son [[4]] horas más', 'Será a las [[15:00]]'], ['12', '12:00', '3'], '24 en 3 horas son 8 por hora; 32 son 4 horas después de las 11.', 'Primero halla cuánto baja en una hora.'),
    err('Una planta medía 10 cm el día 4 y 22 cm el día 10. Halla cuánto crece por día.', ['Creció $22 - 10 = 12$ cm', 'Pasaron $10 - 4 = 6$ días', 'Crece $6 \\div 12 = 0.5$ cm por día'], 2, ['Crece $12 \\div 6 = 2$ cm por día', 'Crece $22 \\div 10 = 2.2$ cm por día', 'Crece $12 \\cdot 6 = 72$ cm por día'], 'Se reparten los centímetros entre los días: 2 por día.', '¿Qué se reparte entre qué para tener centímetros por día?'),
    opc('El valor de una moto, en millones, es $V = 9 - 0.8t$, con $t$ en años. El número $-0.8$ significa que:', ['La moto costó 0.8 millones', 'La moto vale 0.8 veces menos cada año', 'En 0.8 años no vale nada', 'Cada año pierde 0.8 millones'], 3, 'Es el cambio por cada año: baja 0.8 millones. El 9 es lo que costó.', 'Mira a qué multiplica ese número y qué signo tiene.'),
  ]);

  const l2 = leccion('icf-ma-lineal-2', 'De la situación a la ecuación', guion(
    ['Fijo más por cada uno', 'Total = fijo + cambio · cantidad: $y = b + mx$.'],
    ['Traducir', '«El doble de x, más 3» y «el doble de x más 3 juntos» no se escriben igual.'],
    ['Devolverse', 'Si se conoce el total, se quita lo fijo y se reparte.'],
    ['En el plano', 'Lo fijo es donde empieza la recta; el cambio, su inclinación.']), [
    x('traduce-frases', 'Une cada situación con su expresión. $x$ es la cantidad de horas.', { et: ['4 fijos más 3 por hora', '3 fijos más 4 por hora', '40 que se gastan de a 3 por hora', '3 por hora, la mitad del total'], metas: ['4 + 3x', '3 + 4x', '40 − 3x', '3x/2'], fichas: ['4 + 3x', '3 + 4x', '40 − 3x', '3x/2', '7x', '3x − 40'], mira: ['Lo fijo va solo; lo de cada hora va con x.', 'Lo fijo va solo; lo de cada hora va con x.', 'Lo que se gasta se resta de lo que había.', 'Primero lo de todas las horas y después la mitad.'], trampas: { '0:7x': 'Los fijos se cobran una sola vez.', '1:7x': 'Los fijos se cobran una sola vez.', '2:3x − 40': 'Al revés: a 40 se le quita.' }, ok: 'Fijo solo y cambio con x.' },
      'Lo fijo va solo y lo de cada hora multiplica a $x$; gastar es restar.', 'Pregunta en cada frase qué se paga una vez y qué se repite cada hora.'),
    x('tarifa-recta', 'Un parqueadero cobra **2 mil** por entrar y **3 mil por hora**. Arma su recta.', { b: 2, m: 3, xm: 6, ym: 24, sy: 2, ex: 'horas', ey: 'mil $' },
      'Empieza en 2 y a las 6 horas va en $2 + 3 \\cdot 6 = 20$.', 'El extremo izquierdo es lo que se paga con cero horas.'),
    x('llega-presupuesto', 'Alquilar un salón vale **60** fijos y **8 por persona** (en miles). ¿Cuántas personas dan un total de **180**?', { b: 60, m: 8, total: 180, max: 20, et: 'personas', uno: 'persona' },
      '$180 - 60 = 120$ y $120 \\div 8 = 15$ personas.', 'Quita lo fijo antes de repartir lo que queda.'),
    x('pasos-despeje', 'La cuenta fue $7x + 12 = 4x + 33$. Despeja paso a paso.', { ec: '7x + 12 = 4x + 33', et: ['sin 4x', 'sin el 12', 'entre 3'], metas: ['3x + 12 = 33', '3x = 21', 'x = 7'], fichas: ['3x + 12 = 33', '3x = 21', 'x = 7', '11x + 12 = 33', '3x = 45', 'x = 18'], mira: ['Quita 4x de los dos lados.', 'Quita 12 de los dos lados.', 'Reparte los dos lados entre 3.'], trampas: { '0:11x + 12 = 33': 'A 7x se le quitan 4x.', '1:3x = 45': 'El 12 se quita de los dos lados.', '2:x = 18': 'El 3 multiplica: se reparte, no se resta.' }, ok: '7 · 7 + 12 = 61 y 4 · 7 + 33 = 61.' },
      'Se quita $4x$, luego 12 y se reparte entre 3: $x = 7$.', 'Haz lo mismo en los dos lados en cada renglón.'),
    x('maquina-dos-pasos', 'Una fotocopiadora cobra un valor por hoja y después **suma** un cargo, siempre los mismos. Halla los dos y lo que cobra por 20 hojas.', { e: [['5', '13'], ['8', '19'], ['12', '27']], et: ['por hoja', 'cargo', '20 hojas'], metas: ['2', '3', '43'], fichas: ['2', '3', '43', '6', '13', '40'], mira: ['De 5 a 8 hojas sube 3 la entrada. ¿Cuánto sube el cobro?', 'A lo de 5 hojas quítale esas hojas.', 'Usa los dos números con 20 hojas.'], trampas: { '0:6': 'Eso sube con tres hojas.', '1:13': 'Ahí ya están las cinco hojas.', '2:40': 'Falta el cargo.' }, ok: 'Sirve con los tres recibos.' },
      'Sube 6 en 3 hojas: 2 por hoja; $13 - 10 = 3$ de cargo; $20 \\cdot 2 + 3 = 43$.', 'Compara dos recibos para saber lo de cada hoja y después busca el cargo.'),
    x('sube-ecuacion', 'Sube al valor que se pide. Puedes fallar **una** vez.', { tiros: [
      { q: 'Pagué 41 por un viaje: 5 fijos y 4 por kilómetro. ¿Cuántos **kilómetros**?', r: 9, c: '36 \\div 4', e: { 10: 'Primero se quitan los 5 fijos.', 11: 'Los 5 se quitan, no se suman.' } },
      { q: 'Tenía 60 y gasté 7 por día. Me quedan 11. ¿Cuántos **días**?', r: 7, c: '49 \\div 7', e: { 49: 'Eso es lo gastado.' } },
      { q: '$5x - 8 = 2x + 34$. ¿Cuánto vale **x**?', r: 14, c: '42 \\div 3', e: { 42: 'Eso vale 3x.' } }] },
      '$(41 - 5) \\div 4 = 9$; $(60 - 11) \\div 7 = 7$; $3x = 42$ da 14.', 'Quita lo fijo y reparte lo que queda entre lo de cada unidad.'),
    sol('Un gimnasio cobra una inscripción de 40 mil y 25 mil por mes. Laura pagó 215 mil. ¿Cuántos meses fue?', ['Sin la inscripción son $215 - 40 =$ [[175]]', 'Eso se reparte entre lo de cada mes: [[7]] meses', 'Con dos meses más habría pagado [[265]]'], ['255', '240', '9'], 'Se quita lo fijo y se reparte: 7 meses. Dos más suman 50: 265.', '¿Qué se paga una sola vez?'),
    err('Un técnico cobra 30 por la visita y 20 por hora. Escribe el cobro por $h$ horas y el de 4 horas.', ['Fijo: 30', 'Por hora: 20', 'El cobro es $(30 + 20) \\cdot h = 50h$', 'Con 4 horas: se reemplaza $h$ por 4'], 2, ['El cobro es $30 + 20h$', 'El cobro es $30h + 20$', 'El cobro es $30 - 20h$'], 'La visita se cobra una vez: $30 + 20h$; con 4 horas, 110.', '¿La visita se cobra en cada hora?'),
    opc('La gráfica del costo de imprimir corta el eje vertical en 12 y pasa por (10, 32). El costo de $n$ copias es:', ['$12 + 2n$', '$12 + 3.2n$', '$32 + 10n$', '$2 + 12n$'], 0, 'Empieza en 12 y sube 20 en 10 copias: 2 por copia.', 'Lo que corta el eje vertical es lo fijo; halla cuánto sube por copia.'),
  ]);

  const l3 = leccion('icf-ma-lineal-3', 'Comparar planes', guion(
    ['Dos maneras de cobrar', 'Uno cobra más fijo; el otro, más por cada unidad.'],
    ['El cruce', 'Hay una cantidad en que los dos cuestan lo mismo.'],
    ['De cada lado', 'Antes del cruce conviene el de menor fijo; después, el que sube menos.'],
    ['Cuánto cambia la decisión', 'Se decide con la cantidad que se usará, no con el nombre del plan.']), [
    x('cruce-planes', 'El plan A cobra **20** fijos y **2 por GB**; el plan B, **8** fijos y **4 por GB**. ¿Con cuántos GB cuestan **lo mismo**?', { a: [20, 2], c: [8, 4], max: 12, et: 'GB', uno: 'GB' },
      'B empieza 12 abajo y sube 2 más por GB: $12 \\div 2 = 6$ GB; los dos valen 32.', 'Mira cuánto se llevan al comienzo y cuánto se acercan con cada GB.'),
    x('zona-conviene', 'El taxi A cobra **9** fijos y **3 por km**; el B, **3** fijos y **5 por km**. Pinta los kilómetros en que **B es más barato**.', { max: 10, x: 3, d: -1, et: 'kilómetros en que B es más barato', ok: 'En 3 km empatan; antes gana B.' },
      'Empatan en 3 km: 18. Con menos, gana B, que tiene menor fijo: en 1 km cobra 8 y A, 12.', 'Halla dónde empatan y prueba un kilómetro de cada lado.'),
    x('tabla-lineal', 'El gimnasio A cobra 70 al mes. El B cobra por clase, como en la tabla. Pon cuánto vale una **clase** en B, lo de **10** clases y con cuántas clases **empatan**.', { ex: 'clases', ey: 'mil $', t: [[2, 14], [5, 35], [7, 49], [10, null]], et: ['una clase', '10 clases', 'empatan en'], metas: ['7', '70', '10'], fichas: ['7', '70', '10', '14', '80', '9'], mira: ['Reparte lo de dos clases.', 'Multiplica por diez lo de una.', 'Busca cuándo B llega a lo de A.'], trampas: { '0:14': 'Eso son dos clases.', '2:9': 'Con 9 clases, B aún vale menos.' }, ok: 'Con 10 clases los dos valen 70.' },
      '$14 \\div 2 = 7$ por clase; con 10 clases son 70, igual que A.', 'Aquí no hay cargo fijo en B: reparte cualquier columna.'),
    x('iguala-recibos', 'Con **2 copias a color y 6 en negro** pagué **20**; con **5 a color y 3 en negro**, **26**. Duplica el segundo y resta.', { et: ['a color al duplicar el segundo', 'lo que vale ese doble', 'a color que quedan al restar', 'una a color'], metas: ['10', '52', '8', '4'], fichas: ['10', '52', '8', '4', '5', '26', '12'], mira: ['Se duplica todo el recibo.', 'También se duplica el precio.', 'Quita las del primer recibo.', 'Lo que se pagó de más, entre las que quedan.'], trampas: { '1:26': 'El precio también se duplica.', '2:12': 'Se restan, no se suman.' }, ok: 'A color 4 y en negro 2: 8 + 12 = 20 y 20 + 6 = 26.' },
      'El doble es 10 y 6 por 52; al restar 20 quedan 8 a color por 32: 4 cada una.', 'Al duplicar el segundo, las copias en negro quedan iguales y se van al restar.'),
    x('punto-comun', 'Las rectas de dos planes son $y = x + 2$ y $y = 8 - x$. Arrastra el punto hasta donde cuestan **lo mismo**.', { e: [[-1, 1, 2], [1, 1, 8]], l: [[0, 2, 6, 8], [0, 8, 8, 0]], texto: '(3, 5)' },
      '$x + 2 = 8 - x$ da $2x = 6$: $x = 3$ y $y = 5$.', 'El punto debe cumplir las dos igualdades a la vez.'),
    x('lee-pendiente', 'La gráfica muestra el costo de un plan. Pon lo **fijo**, lo que sube **por mes** y lo que cuesta un **año**.', { xm: 6, ym: 24, sy: 4, ex: 'meses', ey: 'mil $', q: [[0, 6], [6, 24]], marca: [[0, 6], [2, 12], [6, 24]], et: ['fijo', 'por mes', 'un año'], metas: ['6', '3', '42'], fichas: ['6', '3', '42', '12', '48', '36'], mira: ['Mira dónde empieza la recta.', 'Mira cuánto sube en dos meses.', 'Son doce meses, más lo fijo.'], trampas: { '1:6': 'Eso sube en dos meses.', '2:48': 'El doble de 6 meses cuenta dos veces lo fijo.', '2:36': 'Falta lo fijo.' }, ok: '6 + 3 · 12 = 42.' },
      'Empieza en 6; sube 6 en 2 meses: 3 por mes; $6 + 3 \\cdot 12 = 42$.', 'Un año no es el doble de seis meses si hay un cargo fijo.'),
    x('sube-tarifa', 'Sube al número que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'A cobra 30 fijos. B cobra 2 por hora. ¿Con cuántas horas **empatan**?', r: 15, c: '30 \\div 2', e: {} },
      { q: 'A: 12 fijos y 1 por km. B: 4 por km. ¿Cuánto vale el viaje en que **empatan**?', r: 16, c: '12 + 4', e: { 4: 'Ese es el kilómetro: se pide el precio.' } },
      { q: 'A: 10 fijos y 5 por día. B: 40 fijos y 2 por día. ¿Con cuántos días **empatan**?', r: 10, c: '30 \\div 3', e: { 30: 'Eso se llevan al comienzo.', 6: 'Reparte entre lo que se acercan por día.' } }] },
      '$30 \\div 2 = 15$; $12 \\div 3 = 4$ km, que valen 16; $30 \\div 3 = 10$ días.', 'Lo que se llevan al comienzo, entre lo que se acercan cada vez.'),
    sol('La papelería A cobra 100 por copia. La B, 1 800 fijos y 40 por copia. ¿Desde cuántas copias conviene B?', ['Por copia, B cobra $100 - 40 =$ [[60]] menos', 'Para recuperar los 1 800 hacen falta [[30]] copias', 'Con esa cantidad las dos cobran [[3 000]]', 'B conviene con [[más]] copias que esas'], ['140', 'menos', '18', '1 800'], 'Con 30 copias empatan en 3 000; después B sube más despacio.', '¿Cuánto se ahorra en cada copia con B?'),
    err('A: 5 fijos y 3 por hora. B: 11 fijos y 1 por hora. ¿Cuál conviene para 6 horas?', ['A cobra $5 + 3 \\cdot 6 = 23$', 'B cobra $11 + 1 \\cdot 6 = 17$', 'Conviene A, porque su fijo es menor'], 2, ['Conviene B, porque 17 es menos que 23', 'Da lo mismo, porque los dos suben', 'Conviene A, porque 23 es más'], 'Para 6 horas B cuesta 17: el fijo no decide solo.', 'Ya están los dos costos: compáralos.'),
    opc('Dos planes se cruzan en 50 minutos. Antes del cruce A es más barato. Si se sabe que cada plan es lineal, para 80 minutos:', ['Conviene A, porque empezó más barato', 'No se puede saber sin los precios', 'Conviene B, porque después del cruce A queda por encima', 'Cuestan lo mismo'], 2, 'Dos rectas distintas se cruzan una sola vez: después de 50, B es el más barato.', 'Piensa cuántas veces se pueden cruzar dos rectas.'),
  ]);

  return mundo('icf-ma-lineal', 'Funciones Lineales', 'matematicas', [l1, l2, l3], [
    ['icf-ma-lineal-1', 'En una relación directa, cada unidad cambia lo mismo y empieza en cero.', play('grafica-relacion', 'Mueve los puntos para que la relación sea **directa**', { kind: 'directa', k: 2, given: [[2, 4]], xs: [3, 5, 6], tol: 0.25, xmax: 8, ymax: 14 }, 'Cada unidad vale 2: 6, 10 y 12.', { hint: 'Halla cuánto vale una unidad con el punto dado.' })],
    ['icf-ma-lineal-1', 'Pendiente: lo que sube entre lo que avanza.', play('laser-recta', 'Ajusta el láser para que atraviese **los dos cristales**', { rounds: [{ P: [-2, -3], Q: [2, 5] }] }, 'Sube 8 en 4: pendiente 2; en cero vale 1.', { hint: 'Cuenta cuánto sube y cuánto avanza de un cristal al otro.' })],
    ['icf-ma-lineal-1', 'La razón de cambio lleva dos unidades.', opc('Un globo pasa de 120 m a 300 m de altura entre el minuto 4 y el 10. Si sube parejo, lo hace a razón de:', ['18 m por minuto', '180 m por minuto', '45 m por minuto', '30 m por minuto'], 3, 'Sube 180 en 6 minutos: 30 por minuto.', 'Resta las alturas y resta los minutos.')],
    ['icf-ma-lineal-2', 'Despejar: lo mismo en los dos lados.', play('despeja-x', 'Despeja x aplicando lo mismo a los dos lados de la ecuación', { rounds: [{ a: 6, b: -5, c: 31, cards: [['+', 5], ['+', -5], ['×', 1 / 6], ['×', 6]] }] }, 'Se suma 5: $6x = 36$. Se divide entre 6: $x = 6$.', { hint: 'Quita primero lo que está solo.' })],
    ['icf-ma-lineal-2', 'Plantear: nombra lo que no conoces y escribe la suma.', play('consecutivos', 'Números seguidos que suman', { rounds: [{ k: 3, d: 1, S: 87 }] }, '28, 29 y 30: el del medio es $87 \\div 3$.', { hint: 'El número del medio es el promedio de los tres.' })],
    ['icf-ma-lineal-2', 'Lo fijo va solo; lo de cada unidad, con la variable.', opc('Una app cobra 8 mil por descarga y 1 500 por cada juego extra. El costo total de $j$ juegos extra es:', ['$9\\,500 j$', '$8\\,000 + 1\\,500 j$', '$8\\,000 j + 1\\,500$', '$8\\,000 - 1\\,500 j$'], 1, 'La descarga se paga una vez y cada juego suma 1 500.', '¿Qué se paga una vez y qué se repite?')],
    ['icf-ma-lineal-3', 'Dos rectas se cruzan donde valen lo mismo.', play('dos-rectas', 'La solución es el punto de las dos rectas', { rounds: [{ e1: [1, 1, 5], e2: [3, -1, 3] }] }, 'El punto (2, 3) cumple las dos.', { hint: 'Desliza el punto por una recta hasta cumplir la otra.' })],
    ['icf-ma-lineal-3', 'El empate: lo que se llevan entre lo que se acercan.', play('encuentro-caminantes', '¿Cuándo se encuentran los dos caminantes?', { rounds: [{ A: [70, 0], B: [50, 160], max: 14 }] }, 'Se acercan 20 por minuto: $160 \\div 20 = 8$.', { hint: 'Mira cuánto se acercan en cada minuto.' })],
    ['icf-ma-lineal-3', 'Después del cruce conviene el que sube menos.', opc('El plan X cobra 15 fijos y 1 por llamada; el Z, 3 por llamada. Para 10 llamadas conviene:', ['X, que cuesta 25', 'Z, que cuesta 13', 'Da lo mismo', 'X, que cuesta 15'], 0, 'X cuesta $15 + 10 = 25$ y Z, 30.', 'Calcula los dos para la cantidad pedida.')],
  ]);
})());
;
//#archivo js/courses/preicfes-ma-forma.js
// Preicfes · Matemáticas · mundo 6 «Triángulos y Semejanza» (spec 2026-11-25-preicfes-estructura). Números y contextos propios.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, sol, err, opc, guion } = ICF;

  const l1 = leccion('icf-ma-forma-1', 'Ángulos y desigualdad triangular', guion(
    ['Media vuelta', 'Dos ángulos vecinos sobre una recta suman 180°. Los opuestos por el vértice son iguales.'],
    ['Paralelas', 'Una recta que cruza dos paralelas repite los mismos ángulos.'],
    ['Triángulo', 'Los tres ángulos suman 180°; el exterior vale los dos interiores lejanos.'],
    ['¿Cierra?', 'Cada lado debe ser menor que la suma de los otros dos.']), [
    x('vecinos-razon', 'Dos ángulos vecinos completan una recta. Gira el rayo hasta que el de la derecha sea **3 veces** el dorado.', { k: 3 },
      'Son cuatro partes iguales en 180°: cada una vale 45°, y tres son 135°.', 'Los dos juntos llenan media vuelta: cuenta en cuántas partes iguales queda.'),
    x('cruce-ocho', 'Las dos horizontales son paralelas. Pon los cuatro ángulos que faltan.', { a: 64, fichas: ['64°', '64°', '64°', '116°', '116°', '26°'] },
      'El mismo ángulo se repite en el otro cruce; su vecino mide $180^\\circ - 64^\\circ = 116^\\circ$.', 'En cada cruce solo hay dos medidas: el ángulo y su vecino.'),
    x('tercer-angulo', 'La punta de un tejado debe abrir $84^\\circ$ y tener los dos ángulos de abajo **iguales**. Ajústalo.', { top: 84 },
      '$180^\\circ - 84^\\circ = 96^\\circ$, repartidos en dos: 48° cada uno.', 'Quita el de arriba a 180° y reparte lo que queda.'),
    x('exterior-alcanza', 'Corre el vértice de la derecha hasta que el ángulo **exterior** mida $115^\\circ$.', { a: 60, ext: 115 },
      'El exterior vale los dos interiores lejanos: $60^\\circ + 55^\\circ = 115^\\circ$.', 'El exterior es la suma de los dos ángulos que no lo tocan.'),
    x('tercer-lado', 'Dos varillas miden **7** y **4**. ¿Entre qué números enteros puede medir la tercera para que el triángulo **cierre**?', { a: 7, b: 4, max: 14 },
      'Más que la resta, 3, y menos que la suma, 11: de 4 a 10.', 'Si es muy corta no alcanza; si es muy larga, las otras dos no llegan.'),
    x('cierran-o-no', 'Toca **todas** las ternas que forman un triángulo.', { casos: [{ t: '5, 6 y 10', si: true }, { t: '3, 4 y 8', no: 'En 3, 4 y 8 las dos cortas suman 7: no alcanzan a la de 8.' }, { t: '7, 7 y 13', si: true }, { t: '2, 5 y 7', no: 'En 2, 5 y 7 las dos cortas apenas igualan a la larga: queda una línea.' }, { t: '9, 4 y 6', si: true }], no: 'Alguna de las marcadas no cierra: compara el lado mayor con la suma de los otros.', falta: 'Falta alguna que sí cierra.', ok: 'En todas, el mayor es menor que la suma.' },
      '$5 + 6 > 10$, $7 + 7 > 13$ y $4 + 6 > 9$. En 2, 5 y 7 la suma apenas iguala: queda una línea.', 'Basta con comparar el lado mayor con la suma de los otros dos.'),
    x('lanza-angulo', 'El faro gira desde la derecha. Dale el ángulo que se pide y suéltalo. Puedes fallar **una** vez.', { tiros: [
      { q: 'El vecino de $140^\\circ$ sobre una recta', r: 40, c: '180^\\circ - 140^\\circ', e: { 140: 'Ese es el dato: falta lo que completa la recta.' } },
      { q: 'El tercer ángulo de un triángulo con $35^\\circ$ y $70^\\circ$', r: 75, c: '180^\\circ - 35^\\circ - 70^\\circ', e: { 105: 'Esa es la suma de los otros dos.' } },
      { q: 'El exterior de un triángulo cuyos interiores lejanos miden $50^\\circ$ y $60^\\circ$', r: 110, c: '50^\\circ + 60^\\circ', e: { 70: 'Ese es el tercer ángulo interior.' } }] },
      '$180 - 140 = 40$; $180 - 105 = 75$; $50 + 60 = 110$.', 'Recta y triángulo suman 180°; el exterior suma los dos lejanos.'),
    sol('En un triángulo isósceles, el ángulo desigual mide el doble de cada uno de los otros. ¿Cuánto miden?', ['Son $1 + 1 + 2 =$ [[4]] partes iguales', 'Cada parte mide [[45]]°', 'El desigual mide [[90]]°'], ['3', '60', '120'], 'Cuatro partes en 180°: 45, 45 y 90.', 'Cuenta en cuántas partes iguales se reparten los 180°.'),
    err('Con varillas de 3, 5 y 9 cm, ¿se arma un triángulo?', ['El lado mayor mide 9', 'Los otros dos suman $3 + 5 = 8$', 'Como 9 es mayor que 8, sí se arma'], 2, ['Como 9 es mayor que 8, no cierra', 'Como 9 es mayor que 3, sí se arma', 'Como 8 es mayor que 5, sí se arma'], 'Las dos cortas juntas no alcanzan a la larga.', '¿Las dos varillas cortas alcanzan a tocarse sobre la larga?'),
    opc('Dos caminos paralelos son cruzados por una carretera. Uno de los ángulos mide 125°. Los ángulos que NO miden 125° miden:', ['35°', '55°', '65°', '125°'], 1, '$180^\\circ - 125^\\circ = 55^\\circ$: son los vecinos.', 'En cada cruce hay dos medidas que suman media vuelta.'),
  ]);

  const l2 = leccion('icf-ma-forma-2', 'Pitágoras', guion(
    ['Cuadrados', 'En un triángulo rectángulo, el cuadrado de la hipotenusa vale los cuadrados de los catetos juntos.'],
    ['Falta un lado', 'Para la hipotenusa se suma; para un cateto se resta.'],
    ['Familias', '3-4-5, 5-12-13, 8-15-17 y sus múltiplos.'],
    ['En la vida', 'Diagonales, escaleras, atajos y alturas.']), [
    x('cuadrado-catetos', 'El cuadrado sobre la hipotenusa debe valer **65**, y los dos catetos tienen que ser mayores que 2.', { c2: 65, mas: 2 },
      '$4^2 + 7^2 = 16 + 49 = 65$. También $1 + 64$, pero 1 es muy corto.', 'Haz la lista de los cuadrados y busca dos que sumen lo pedido.'),
    x('cateto-falta', 'Un cable de **17 m** baja de la punta de una torre hasta una estaca a **8 m** del pie. Dale a la torre su altura.', { c: 17, b: 8 },
      '$17^2 - 8^2 = 289 - 64 = 225$: la torre mide 15 m.', 'El cable es la hipotenusa: aquí se resta.'),
    x('lados-familia', 'Cada triángulo es rectángulo y le falta un lado. Pon las medidas.', { tri: [{ a: 9, b: 12 }, { a: 18, h: 30 }, { a: 15, b: 20 }], fichas: ['15', '24', '25', '21', '16', '35'] },
      '$9, 12 \\to 15$ (por 3); $18, 24, 30$ (por 6); $15, 20 \\to 25$ (por 5).', 'Divide cada pareja por un número y reconoce la familia.'),
    x('a-diez-pasos', 'Pon la banderita exactamente a **5** cuadros de A en línea recta, pero en diagonal: ni en su fila ni en su columna.', { A: [2, 2], d: 5 },
      'Con 3 hacia un lado y 4 hacia otro, la diagonal mide 5.', 'Busca dos catetos enteros cuya hipotenusa sea la pedida.'),
    x('dos-pasos', 'De la punta de una antena bajan dos cables: uno de **13 m** hasta 5 m del pie. El otro llega a **16 m** del pie. ¿Cuánto mide?', { c1: 13, b1: 5, b2: 16 },
      'La antena mide $\\sqrt{169 - 25} = 12$ y el otro cable $\\sqrt{144 + 256} = 20$.', 'Primero halla la altura de la antena con el cable conocido.'),
    x('diagonal-cuadrado', 'Un potrero cuadrado mide 12 m de lado. Corta la cinta que va de una esquina a la **opuesta**, lo más justa que puedas.', { lado: 12 },
      'La diagonal es $12\\sqrt2 \\approx 16.97$: casi 17 m.', 'La diagonal es hipotenusa de dos lados iguales.'),
    x('lanza-cuerda', 'Lanza la cuerda con el largo justo del lado que falta. Puedes fallar **una** vez.', { tiros: [
      { q: 'Catetos 12 y 35: lanza la hipotenusa', a: 12, b: 35, r: 37 }, { q: 'Hipotenusa 25 y cateto 7: lanza el otro cateto', h: 25, b: 7, r: 24 }, { q: 'Hipotenusa 34 y cateto 16: lanza el otro cateto', h: 34, b: 16, r: 30 }] },
      '$144 + 1225 = 37^2$; $625 - 49 = 24^2$; $1156 - 256 = 30^2$.', 'Hipotenusa: se suman los cuadrados. Cateto: se restan.'),
    sol('Ana camina 9 cuadras al norte y 12 al oriente. ¿Cuánto ahorra si va en línea recta?', ['Por las calles camina [[21]] cuadras', 'En línea recta son [[15]]', 'Ahorra [[6]] cuadras'], ['225', '3', '25'], '$81 + 144 = 225 = 15^2$; $21 - 15 = 6$.', 'El atajo es la hipotenusa de los dos recorridos.'),
    err('Una escalera de 10 m se apoya con el pie a 6 m de la pared. ¿A qué altura llega?', ['La escalera es la hipotenusa', 'La altura es un cateto', 'Altura: $\\sqrt{100 + 36} \\approx 11.7$ m'], 2, ['Altura: $\\sqrt{100 - 36} = 8$ m', 'Altura: $10 - 6 = 4$ m', 'Altura: $10 + 6 = 16$ m'], 'Para un cateto se restan los cuadrados: 8 m. No puede llegar más alto que su largo.', '¿Puede la altura ser mayor que la escalera?'),
    opc('Un televisor de 80 cm de ancho y 60 cm de alto tiene una diagonal de:', ['140 cm', '20 cm', '70 cm', '100 cm'], 3, '$6\\,400 + 3\\,600 = 10\\,000 = 100^2$.', 'Reconoce la familia 3-4-5.'),
  ]);

  const l3 = leccion('icf-ma-forma-3', 'Tales y semejanza', guion(
    ['Misma forma', 'Dos figuras son semejantes si tienen los mismos ángulos y sus lados crecen por el mismo número.'],
    ['Sombras', 'A la misma hora, altura y sombra forman triángulos semejantes.'],
    ['Paralelas que cortan', 'Parten dos rectas en trozos proporcionales.'],
    ['Al escalar', 'Los lados crecen por k; el área, por k²; el volumen, por k³.']), [
    x('foto-fiel', 'Amplía la foto de 6 por 4 hasta que mida **7 de alto**, sin deformarla.', { w0: 6, h0: 4, h: 7 },
      'El alto creció por 1.75: el ancho es $6 \\cdot 1.75 = 10.5$.', 'Halla por cuánto creció el alto y haz lo mismo con el ancho.'),
    x('sombra-poste', 'Un niño de 1 m da una sombra de 1.5 m. A la misma hora, un árbol da **12 m** de sombra. Dale su altura.', { h0: 1, s0: 1.5, s: 12 },
      'La sombra es 8 veces la del niño: el árbol mide 8 m.', 'Compara las dos sombras: ¿cuántas veces cabe una en otra?'),
    x('tales-corte', 'Tres paralelas parten una recta en trozos de 6 y 9; en la otra, el primer trozo mide 8. Pon el punto donde pasa la **tercera** paralela.', { a: 6, b: 9, c: 8 },
      'El segundo trozo es 1.5 veces el primero: $8 \\cdot 1.5 = 12$.', 'La razón entre los dos trozos es la misma en las dos rectas.'),
    x('papel-factor', 'Un afiche se agrandó y ahora gasta **25 veces** el papel de antes. ¿Por cuánto se multiplicó su lado?', { veces: 25 },
      'El papel crece con el cuadrado: $5^2 = 25$.', 'El papel es superficie: crece por el factor dos veces.'),
    x('tres-crecimientos', 'Un cubo se copia con la arista **4 veces** más larga. ¿Por cuánto se multiplica lo que gasta en cada material?', { k: 4, fichas: ['× 4', '× 16', '× 64', '× 8', '× 12'] },
      'Lo que se mide en largo, por 4; en superficie, por 16; en volumen, por 64.', 'Mira si el material se mide en metros, en cuadrados o en cubos.'),
    x('escala-plano', 'Dos torres están a **4.5 km**. Ubica la segunda en el mapa, a su medida en centímetros.', { den: 90000, km: 4.5 },
      'Cada centímetro son 900 m: $4\\,500 \\div 900 = 5$ cm.', 'Primero di cuántos metros vale cada centímetro del mapa.'),
    x('lanza-escala', 'Manda el dron al número que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'Plano $1 : 200$. Un corredor mide 6 cm: ¿cuántos metros reales?', r: 12, c: '6 \\cdot 200 \\div 100', e: { 6: 'Un centímetro de este plano son 2 metros.' } },
      { q: 'Lados 4 y 7; en la copia semejante, el de 4 mide 12. ¿Cuánto mide el de 7?', r: 21, c: '7 \\cdot 3', e: { 15: 'Sumaste 8; los lados se multiplican.' } },
      { q: 'Un palo de 3 m da 2 m de sombra; un faro da 18 m. ¿Cuánto mide el faro?', r: 27, c: '3 \\cdot 9', e: { 19: 'Sumaste; las sombras guardan la razón.', 12: 'Al revés: este palo mide más que su sombra.' } }] },
      '$6 \\cdot 2 = 12$; $7 \\cdot 3 = 21$; $3 \\cdot 9 = 27$.', 'Halla primero por qué número se multiplica.'),
    sol('Un triángulo de lados 6, 8 y 10 es semejante a otro cuyo lado menor mide 15. ¿Cuánto mide su perímetro?', ['El factor es $15 \\div 6 =$ [[2.5]]', 'El perímetro del pequeño es [[24]]', 'El del grande es [[60]]'], ['9', '33', '150'], 'El perímetro también crece por 2.5: $24 \\cdot 2.5 = 60$.', 'El perímetro es un largo: crece por el mismo factor.'),
    err('Una maqueta $1 : 10$ de un tanque tiene 3 litros de capacidad. ¿Cuántos tiene el tanque real?', ['Los largos crecen por 10', 'La capacidad es un volumen', 'El tanque tiene $3 \\cdot 10 = 30$ litros'], 2, ['El tanque tiene $3 \\cdot 1\\,000 = 3\\,000$ litros', 'El tanque tiene $3 \\cdot 100 = 300$ litros', 'El tanque tiene $3 + 10 = 13$ litros'], 'El volumen crece por $10^3 = 1\\,000$.', '¿Cuántas medidas crecen cuando se trata de un volumen?'),
    opc('Dos rectángulos son semejantes. El primero mide 4 por 10 y el segundo tiene 6 de ancho (el lado menor). Su largo es:', ['12', '15', '24', '14'], 1, 'El factor es 1.5: $10 \\cdot 1.5 = 15$.', 'Divide los anchos para hallar el factor.'),
  ]);

  const tri = (o, t) => ({ ...o, trampas: {}, t });
  const l4 = leccion('icf-ma-forma-4', 'Razones trigonométricas', guion(
    ['Tres lados, un ángulo', 'Desde θ: el opuesto queda enfrente, el adyacente al lado y la hipotenusa frente al ángulo recto.'],
    ['Seno, coseno y tangente', 'sen = op/hip, cos = ady/hip, tan = op/ady.'],
    ['Solo importa el ángulo', 'En triángulos semejantes la razón es la misma.'],
    ['Medir sin llegar', 'Con un ángulo y una distancia se halla una altura.']), [
    x('lados-nombra', 'Triángulo de lados 8, 15 y 17. Desde θ, el opuesto es el **15**. Pon los otros.', tri({ et: ['adyacente', 'hipotenusa'], metas: ['8', '17'], fichas: ['8', '17', '15', '23'], mira: ['Es el cateto que toca a θ.', 'Es el lado frente al ángulo recto.'], ok: 'Al lado 8 y enfrente del recto 17.' }, { co: '15' }),
      'La hipotenusa es el mayor, 17; el otro cateto, 8, queda al lado de θ.', 'La hipotenusa siempre es el lado más largo.'),
    x('razones-tres', 'Opuesto 9, adyacente 40, hipotenusa 41. Pon cada razón de θ.', tri({ et: ['sen', 'cos', 'tan'], metas: ['9/41', '40/41', '9/40'], fichas: ['9/41', '40/41', '9/40', '41/9', '40/9'], mira: ['Opuesto sobre hipotenusa.', 'Adyacente sobre hipotenusa.', 'Opuesto sobre adyacente.'], ok: 'SOH, CAH y TOA.' }, { co: '9', ca: '40', hi: '41' }),
      'Seno 9/41, coseno 40/41 y tangente 9/40, cada una con sus dos lados.', 'Seno y coseno llevan abajo la hipotenusa; la tangente, no.'),
    x('catetos-razon', 'Mueve los catetos hasta que la **tangente** de θ sea $\\tfrac{5}{8}$.', { mira: 'La tangente es opuesto sobre adyacente, en ese orden.', ok: 'Opuesto 5 y adyacente 8.', ks: [['x', 2, 12, 'adyacente'], ['y', 2, 8, 'opuesto']], v: { x: 4, y: 4 }, meta: { x: 8, y: 5 } },
      'Tangente: opuesto entre adyacente, 5 entre 8.', 'Arriba va el cateto de enfrente y abajo, el de al lado.'),
    x('escalera-apoya', 'El pie de una escalera queda a la **mitad** de su largo desde la pared. Inclínala.', { mira: 'Distancia sobre escalera es el coseno: busca el ángulo notable.', ok: 'El coseno de 60° es un medio.', ks: [['g', 15, 75, 'ángulo con el piso', 15]], v: { g: 15 }, meta: { g: 60 } },
      '$\\cos 60^\\circ = \\tfrac12$: el pie queda a la mitad de la escalera.', 'La distancia al pie es el adyacente: ¿qué razón usa adyacente e hipotenusa?'),
    x('recta-notables', 'El triángulo de **30°** tiene opuesto 6. Pon el adyacente y la hipotenusa.', tri({ et: ['adyacente', 'hipotenusa'], metas: ['6√3', '12'], fichas: ['6√3', '12', '6√2', '12√3', '3'], mira: ['Es el lado corto por raíz de tres.', 'Es el doble del lado frente a 30°.'], ok: 'Corto 6, largo 6√3 e hipotenusa 12.' }, { a: '30°', co: '6' }),
      'Frente a 30° está la mitad de la hipotenusa: 12; el otro cateto es $6\\sqrt3$.', 'Es medio triángulo equilátero: el lado corto es la mitad de la hipotenusa.'),
    x('mirador', 'Desde **30 m**, la altura de una torre es $30\\sqrt3$ m. Inclina la mirada.', { mira: 'Altura sobre distancia da raíz de tres: es la tangente.', ok: 'La tangente de 60° es raíz de tres.', d: 30, ks: [['g', 15, 60, 'elevación', 15]], v: { g: 15 }, meta: { g: 60 } },
      'Altura entre distancia es $\\sqrt3$, y $\\tan 60^\\circ = \\sqrt3$.', 'La tangente compara la altura con la distancia.'),
    sol('Una cometa vuela con 40 m de cuerda tensa que forma 30° con el suelo. ¿A qué altura está? ($\\operatorname{sen}30^\\circ = 0.5$)', ['La altura es el lado [[opuesto]] a 30°', 'La cuerda es la [[hipotenusa]]', 'Altura: $40 \\cdot 0.5 =$ [[20]] m'], ['adyacente', '80', '35'], 'Seno: opuesto sobre hipotenusa; $40 \\cdot 0.5 = 20$.', 'Dibuja el triángulo y nombra los lados desde los 30°.'),
    err('A 50 m de un edificio se ve su techo con 40° de elevación. Halla la altura ($\\tan 40^\\circ \\approx 0.84$).', ['La distancia, 50, es el adyacente', 'La altura es el opuesto', 'Altura: $50 \\div 0.84 \\approx 59.5$ m'], 2, ['Altura: $50 \\cdot 0.84 = 42$ m', 'Altura: $50 + 0.84 = 50.84$ m', 'Altura: $0.84 \\div 50$ m'], 'Opuesto = adyacente por tangente: 42 m.', 'Tangente es opuesto sobre adyacente: despeja el opuesto.'),
    opc('Una rampa sube 1 m por cada 2 m de recorrido sobre ella. El ángulo con el piso cumple que su seno es:', ['$\\tfrac12$', '2', '$\\tfrac{\\sqrt3}{2}$', '$\\tfrac13$'], 0, 'Opuesto 1 sobre hipotenusa 2.', 'El recorrido sobre la rampa es la hipotenusa.'),
  ]);

  return mundo('icf-ma-forma', 'Triángulos y Semejanza', 'matematicas', [l1, l2, l3, l4], [
    ['icf-ma-forma-1', 'Vecinos: media vuelta. Opuestos: iguales.', play('tijera-angulos', 'Deduce el ángulo que se pide', { rounds: [{ kind: 'sup', given: 65 }] }, 'Los vecinos llenan media vuelta: el otro mide 115°.', { hint: 'Los dos juntos llenan media vuelta.' })],
    ['icf-ma-forma-1', 'Los tres ángulos de un triángulo suman 180°.', play('apice-triangulo', 'El ángulo que falta en el triángulo', { rounds: [{ mode: 'falta', A: 60, C: 75 }] }, 'B = 180° − 135° = 45°.', { hint: 'Los tres ángulos llenan media vuelta.' })],
    ['icf-ma-forma-1', 'Cada lado, menor que la suma de los otros dos.', opc('Dos lados de un triángulo miden 6 y 10. El tercero NO puede medir:', ['5', '9', '16', '15'], 2, '$6 + 10 = 16$: con 16 queda una línea.', 'El tercero debe ser menor que la suma.')],
    ['icf-ma-forma-2', 'Pitágoras con escaleras: el largo es la hipotenusa.', play('escalera-pared', 'Apoya la escalera en la ventana', { rounds: [{ L: 17, h: 15 }] }, 'El pie queda a 8: 8-15-17.', { hint: 'Resta los cuadrados del largo y de la altura.' })],
    ['icf-ma-forma-2', 'Familias: 3-4-5 y 5-12-13.', play('cuadrados-pitagoras', 'Mueve los catetos hasta que la hipotenusa mida 10', { max: 12, rounds: [{ c2: 100 }] }, 'Los cuadrados de 6 y 8 suman 100: la hipotenusa mide 10.', { hint: 'Busca dos cuadrados que sumen el de la hipotenusa.' })],
    ['icf-ma-forma-2', 'La diagonal es la hipotenusa.', opc('La diagonal de un rectángulo mide 25 y su ancho 15. Su largo es:', ['10', '40', '20', '$\\sqrt{850}$'], 2, '$625 - 225 = 400 = 20^2$.', 'El largo es un cateto: se restan los cuadrados.')],
    ['icf-ma-forma-3', 'Paralelas: trozos proporcionales.', play('tales-rectas', 'Ubica el punto para que las rectas queden paralelas', { rounds: [{ a: 4, b: 6, c: 5 }] }, '$4/6 = 5/x$: $x = 7.5$.', { hint: 'La razón entre los trozos es la misma en las dos rectas.' })],
    ['icf-ma-forma-3', 'El volumen crece con el cubo del factor.', play('factor-area', 'Escala el cubo hasta el volumen pedido', { rounds: [{ kind: 'vol', side: 1, target: 27 }] }, 'De 1 a 27 cubitos: el factor es 3.', { hint: 'Busca un número que tres veces por sí mismo dé el volumen.' })],
    ['icf-ma-forma-3', 'Sombras a la misma hora: triángulos semejantes.', opc('Una persona de 1.8 m da 1.2 m de sombra. Un árbol da 6 m de sombra a la misma hora. El árbol mide:', ['4 m', '6.6 m', '9 m', '7.2 m'], 2, '$6 \\div 1.2 = 5$ y $1.8 \\cdot 5 = 9$.', 'Mira cuántas veces cabe una sombra en la otra.')],
    ['icf-ma-forma-4', 'Con un ángulo y una distancia se halla la altura.', play('mide-altura', 'Muévete hasta ver la cima con el ángulo pedido', { rounds: [{ kind: 'edificio', h: 25, angle: 45, maxD: 60 }] }, 'Con 45° la distancia es igual a la altura: 25 m.', { hint: 'La tangente de 45° vale uno.' })],
    ['icf-ma-forma-4', 'Seno: opuesto sobre hipotenusa.', play('toca-lados', 'Toca los lados que pide cada razón', { rounds: [{ items: [{ fn: 'sen', t: 2, len: [8, 15, 17] }, { fn: 'cos', t: 5, len: [20, 21, 29] }] }] }, 'Seno usa el opuesto y la hipotenusa; coseno, el adyacente y la hipotenusa.', { hint: 'Mira qué lado queda frente al ángulo.' })],
    ['icf-ma-forma-4', 'Coseno: adyacente sobre hipotenusa.', opc('En un triángulo rectángulo, desde θ: opuesto 12, adyacente 5. El coseno de θ es:', ['12/13', '5/12', '12/5', '5/13'], 3, 'La hipotenusa es 13: adyacente sobre hipotenusa, 5/13.', 'Primero halla la hipotenusa.')],
  ]);
})());
;
//#archivo js/courses/preicfes-ma-ecuaciones.js
// Preicfes · Matemáticas · mundo 7 «Ecuaciones en Contexto» (spec 2026-11-25-preicfes-estructura). Números y contextos propios.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, sol, err, opc, guion } = ICF;

  const l1 = leccion('icf-ma-ecuaciones-1', 'Plantear ecuaciones', guion(
    ['Ponerle nombre', 'La cantidad que no se conoce se llama x; lo demás se escribe con ella.'],
    ['Balanza', 'Lo que se hace en un lado se hace en el otro.'],
    ['Frase por frase', '«El doble de x, más 3» no es «el doble de x más 3 juntos».'],
    ['Comprobar', 'El valor hallado se lleva al enunciado.']), [
    x('misma-x', 'Lina tiene **x** láminas. Omar tiene el triple que Lina, Paz 8 menos que Omar y Rita la mitad de Paz. Escribe cada cantidad.', { et: ['Omar', 'Paz', 'Rita'], metas: ['3x', '3x − 8', '(3x − 8)/2'], fichas: ['3x', '3x − 8', '(3x − 8)/2', '8 − 3x', '3x/2 − 8', 'x + 3', '3(x − 8)'], mira: ['El triple es tres veces.', 'A las de Omar quítales 8.', 'La mitad de todo lo de Paz.'], trampas: { '0:x + 3': 'Eso es tener 3 más.', '1:8 − 3x': 'Al revés: se le quitan 8 a Omar.', '1:3(x − 8)': 'Los 8 se quitan después de triplicar.', '2:3x/2 − 8': 'También los 8 se parten por la mitad.' }, ok: 'Todas con la misma x.' },
      'Triple: $3x$; 8 menos: $3x - 8$; mitad de eso: $\\tfrac{3x - 8}{2}$.', 'Escribe cada persona a partir de la anterior, sin cambiar de letra.'),
    x('sigue-equilibrada', 'La balanza está derecha: $5x + 4 = 3x + 18$. Toca **todos** los cambios que la dejan derecha.', { casos: [{ t: 'quitar 3x de cada lado', si: true }, { t: 'quitar 4 de la izquierda y sumar 4 a la derecha', no: 'Quitar en un lado y sumar en el otro no es hacer lo mismo.' }, { t: 'sumar 10 a cada lado', si: true }, { t: 'partir cada lado por la mitad', si: true }, { t: 'quitar 5x de la izquierda y 3x de la derecha', no: 'Se quitan cantidades distintas en cada lado.' }], no: 'Alguno de los marcados no hace lo mismo en los dos lados.', falta: 'Falta otro: sirve todo lo que se les haga a los dos lados por igual.', ok: 'Lo mismo a los dos lados: sigue derecha.' },
      'Quitar $3x$, sumar 10 o partir por la mitad, en los dos lados a la vez, la deja derecha.', 'Compara lo que se hace en un plato con lo que se hace en el otro.'),
    x('ancho-del-marco', 'El **largo** de una huerta es **1 menos que el doble del ancho**, y su borde mide **34**. Mueve el ancho.', { k: 2, q: 1, P: 34, max: 10 },
      'Ancho $a$ y largo $2a - 1$: $2(3a - 1) = 34$ da $a = 6$ y el largo, 11.', 'La mitad del borde es un ancho y un largo juntos.'),
    x('cinco-seguidos', '**Cinco** números enteros seguidos suman **140**. Encuentra estos tres.', { n: 5, et: ['el del medio', 'el menor', 'el mayor'], metas: ['28', '26', '30'], fichas: ['28', '26', '30', '29', '27', '24', '32'], mira: ['Lo que les falta a los de antes les sobra a los de después.', 'Retrocede desde el del medio.', 'Avanza desde el del medio.'], trampas: { '1:27': 'Antes del medio hay dos números, no uno.', '2:29': 'Después del medio hay dos números, no uno.' }, ok: '26 + 27 + 28 + 29 + 30 = 140.' },
      'El del medio es $140 \\div 5 = 28$: van del 26 al 30.', 'Si repartes la suma por igual, ¿cuál de los cinco sale?'),
    x('dos-cuerdas', 'Una cinta mide **5 m más que el doble** de otra, y juntas miden **41 m**. Completa.', { et: ['la corta', 'la larga', 'se llevan'], metas: ['12', '29', '17'], fichas: ['12', '29', '17', '36', '24', '20', '5'], mira: ['Son tres veces la corta y 5 más: quita primero los 5.', 'El doble de la corta, más 5.', 'Resta las dos.'], trampas: { '0:36': 'Esas son las tres veces: falta repartir.', '1:24': 'Faltan los 5 de más.', '2:5': 'Los 5 son sobre el doble, no sobre la corta.' }, ok: '12 + 29 = 41.' },
      '$3c + 5 = 41$: $c = 12$, la larga 29 y se llevan 17.', 'Cuenta cuántas veces la corta hay en total y arregla los 5.'),
    x('hace-cuantos', 'Hoy una mamá tiene **44** años y su hijo **16**. Retrocede hasta que ella tuviera **cinco veces** la edad del hijo.', { a: 44, b: 16, k: 5, na: 'mamá', nb: 'hijo' },
      'Hace 9 años ella tenía 35 y él 7, y $35 = 5 \\cdot 7$.', 'La diferencia de edades no cambia: compárala con la edad del hijo.'),
    x('sube-ecuacion', 'Sube al valor que se pide. Puedes fallar **una** vez.', { tiros: [
      { q: '$7x - 5 = 4x + 22$. ¿Cuánto vale **x**?', r: 9, c: '27 \\div 3', e: { 27: 'Eso vale 3x.' } },
      { q: 'A un número le quito 18 y queda su **tercera parte**. ¿Cuál es?', r: 27, c: '18 \\cdot \\tfrac32', e: { 9: 'Esa es la tercera parte.', 54: 'Los 18 son dos terceras partes, no una.' } },
      { q: 'El doble de un número más 11 es **47**. ¿Cuál es?', r: 18, c: '36 \\div 2', e: { 36: 'Ese es el doble.', 29: 'Los 11 se quitan, no se suman.' } }] },
      '$3x = 27$; 18 son dos tercios de 27; $2x = 36$.', 'Escribe la frase como igualdad antes de calcular.'),
    sol('Tres hermanos reparten 94 mil: el segundo recibe 6 mil más que el primero y el tercero, el doble del primero. ¿Cuánto recibe cada uno?', ['Juntos: $x + (x + 6) + 2x$ son [[4x + 6]]', 'Sin los 6 quedan [[88]]', 'El primero recibe [[22]] mil'], ['4x', '100', '44'], '$4x = 88$: 22; el segundo 28 y el tercero 44.', 'Suma las tres partes escritas con la misma letra.'),
    err('«El doble de la edad de Iván, aumentada en 5, es 44». Lo que se dobla es la edad ya aumentada.', ['Sea $x$ la edad de Iván', 'La edad aumentada en 5 es $x + 5$', 'El doble de eso es $2x + 5 = 44$'], 2, ['El doble de eso es $2(x + 5) = 44$', 'El doble de eso es $x + 10 = 44$', 'El doble de eso es $2x - 5 = 44$'], 'Se dobla toda la edad aumentada: $2(x + 5) = 44$, $x = 17$.', '¿Los 5 también se doblan?'),
    opc('Un libro de 180 páginas se lee en tres días: cada día se leen 10 páginas más que el anterior. Si $x$ son las del primer día, la ecuación es:', ['$x + 10x + 20x = 180$', '$3x + 10 = 180$', '$3x + 20 = 180$', '$3x + 30 = 180$'], 3, '$x + (x + 10) + (x + 20) = 3x + 30$.', 'Escribe las páginas de cada día y súmalas.'),
  ]);

  const l2 = leccion('icf-ma-ecuaciones-2', 'Expresiones algebraicas', guion(
    ['Términos semejantes', 'Se juntan los de la misma clase: $3x$ con $2x$, números con números.'],
    ['Áreas', 'Un producto es un rectángulo: $(x + a)(x + b)$ tiene cuatro pedazos.'],
    ['Factor común', 'Es el alto que comparten dos rectángulos.'],
    ['Reemplazar', 'Dos expresiones equivalentes dan lo mismo con cualquier número.']), [
    x('junta-terminos', 'Junta los términos de la misma clase.', { t: ['5x', '+ 8', '− 2x', '− 3', '+ 4x'], c: [0, 1, 0, 1, 0], et: ['los de x', 'los números', 'con x = 2'], metas: ['7x', '5', '19'], fichas: ['7x', '5', '19', '11x', '3x', '12', '24'], mira: ['Mira el signo que va delante de cada uno.', 'Resta los números con su signo.', 'Reemplaza en lo que quedó.'], trampas: { '0:11x': 'El 2x se resta.' }, ok: '7x + 5.' },
      '$5x - 2x + 4x = 7x$ y $8 - 3 = 5$; con $x = 2$, $14 + 5 = 19$.', 'El signo que va delante de un término es suyo.'),
    x('area-letras', 'Un lote mide $(x + 6)$ por $(x + 4)$. Pon el área del cuadrado grande, de los **dos** pedazos iguales de color juntos y de la esquina.', { a: 6, b: 4, et: ['cuadrado', 'los dos juntos', 'la esquina'], metas: ['x²', '10x', '24'], fichas: ['x²', '10x', '24', '24x', '10', '2x'], mira: ['Su lado mide x por los dos lados.', 'Uno mide 6 por x y otro, x por 4.', 'Multiplica los dos números.'], trampas: { '1:24x': 'Los dos se suman: 6x y 4x.', '2:10': 'La esquina se multiplica, no se suma.' }, ok: 'x² + 10x + 24.' },
      '$x^2$, $6x + 4x = 10x$ y $6 \\cdot 4 = 24$.', 'El área de cada pedazo es su base por su altura.'),
    x('factor-comun', 'Los dos rectángulos se pegan por el **alto común más grande**: $18x + 24$. Muévelo.', { a: 18, b: 24, x: 'x', k: 6, max: 12 },
      'El 6 divide a 18 y a 24, y no hay uno mayor: $6(3x + 4)$.', 'Busca el número más grande que divida a los dos.'),
    x('cuadrado-falta', 'Faltan cuadritos para completar el cuadrado: $x^2 + 6x + ?$', { a: 3, max: 14 },
      'Las tiras de $6x$ se parten en dos grupos de $3x$: la esquina es de 3 por 3, nueve.', 'La esquina mide lo mismo que el ancho de cada grupo de tiras.'),
    x('equivalen-no', 'Toca **todas** las que equivalen a $4(x + 3)$.', { casos: [{ t: '4x + 12', si: true }, { t: '4x + 3', no: 'Con x = 1 da 7, y la de arriba, 16: falta multiplicar el 3.' }, { t: '2(2x + 6)', si: true }, { t: '4x + 7', no: 'Con x = 1 da 11, y la de arriba, 16: el 3 se multiplica, no se suma.' }, { t: '12 + 4x', si: true }], no: 'Alguna de las marcadas da otro número: pruébala con x = 1.', falta: 'Falta otra que da lo mismo: prueba con x = 1.', ok: 'Con x = 1 todas valen 16.' },
      'El 4 multiplica a los dos: $4x + 12$, que también es $2(2x + 6)$.', 'Prueba cada una con un número cualquiera.'),
    x('tabla-lineal', 'Una máquina hace $3x - 2$. Pon lo que sale con 4, lo que entró si salió 34 y lo que sale con 0.', { ex: 'entra', ey: 'sale', t: [[1, 1], [4, null], [7, 19]], et: ['con 4', 'salió 34', 'con 0'], metas: ['10', '12', '−2'], fichas: ['10', '12', '−2', '14', '2', '100'], mira: ['Triplica y quita 2.', 'Devuélvete: suma 2 y reparte en 3.', 'Triplicar 0 da 0: falta quitar.'], trampas: { '0:14': 'Se quitan 2, no se suman.', '1:100': 'Eso es aplicarla de nuevo: aquí se devuelve.', '2:2': 'Quitar 2 a cero da un negativo.' }, ok: 'Ida y vuelta.' },
      '$3 \\cdot 4 - 2 = 10$; $(34 + 2) \\div 3 = 12$; con 0 da $-2$.', 'De ida se triplica y se quita; de vuelta, al revés.'),
    x('sube-tarifa', 'Sube al número que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'Si $x = 5$, ¿cuánto vale $x^2 + 2x$?', r: 35, c: '25 + 10', e: { 20: 'x² es 5 por 5, no 5 por 2.' } },
      { q: 'Si $a = 4$ y $b = 3$, ¿cuánto vale $2a(b + 1)$?', r: 32, c: '8 \\cdot 4', e: { 25: 'El paréntesis va primero.' } },
      { q: 'Si $m + n = 9$, ¿cuánto vale $3m + 3n + 1$?', r: 28, c: '3 \\cdot 9 + 1', e: { 27: 'Falta sumar 1.', 10: 'La suma se triplica primero.' } }] },
      '$25 + 10$; $8 \\cdot 4$; $3(m + n) + 1 = 28$.', 'No siempre hace falta conocer cada letra: busca la suma.'),
    sol('El perímetro de un rectángulo de lados $x + 5$ y $2x$ es 40. ¿Cuánto mide $x$?', ['Los dos lados suman [[3x + 5]]', 'Eso es la mitad del perímetro: [[20]]', '$x =$ [[5]]'], ['2x + 5', '40', '15'], 'De $3x + 5 = 20$ sale $3x = 15$ y $x = 5$.', 'El perímetro es dos veces la suma de los lados.'),
    err('Alguien simplifica la expresión $2(x + 4) - 3(x - 1)$.', ['$2x + 8 - 3(x - 1)$', '$2x + 8 - 3x - 3$', 'Se juntan las x y los números'], 1, ['$2x + 8 - 3x + 3$', '$2x + 8 + 3x - 3$', '$2x + 4 - 3x + 3$'], '$-3 \\cdot (-1) = +3$: queda $-x + 11$.', 'Mira el signo del producto de los dos negativos.'),
    opc('Un número de dos cifras tiene $a$ decenas y $b$ unidades. El número se escribe:', ['$ab$', '$a + b$', '$10a + b$', '$10(a + b)$'], 2, 'Cada decena vale 10: $10a + b$.', 'Piensa en 47: ¿cuántas decenas y unidades tiene?'),
  ]);

  const l3 = leccion('icf-ma-ecuaciones-3', 'Sistemas', guion(
    ['Dos condiciones', 'Un sistema pide números que cumplan dos igualdades a la vez.'],
    ['Comparar recibos', 'Al restar, lo que es igual desaparece.'],
    ['Suponer', 'Si todos fueran de una clase, lo que sobra o falta dice cuántos hay de la otra.'],
    ['En el plano', 'La solución es el punto que está en las dos rectas.']), [
    x('resta-recibos', 'Los cuadros son **cuadernos** y los círculos **lápices**. Compara los dos recibos.', { f: [[4, 1, 26], [4, 4, 32]], et: ['más lápices', 'más precio', 'un lápiz', 'un cuaderno'], metas: ['3', '6', '2', '6'], fichas: ['3', '6', '2', '6', '5', '58', '24'], mira: ['¿En cuántos lápices se diferencian?', '¿En cuánto se diferencian los totales?', 'Reparte lo que cuesta de más entre los lápices de más.', 'Quita los lápices y reparte entre los cuadernos.'], trampas: { '1:58': 'Se restan los totales.', '3:24': 'Eso valen los cuatro cuadernos.' }, ok: '4 · 6 + 2 = 26 y 4 · 6 + 8 = 32.' },
      'Tres lápices más cuestan 6 más: 2 cada uno. $26 - 2 = 24$: 6 cada cuaderno.', 'Los cuadernos son iguales en los dos: compara solo lo distinto.'),
    x('todos-iguales', 'En un parqueadero hay **18** vehículos entre motos (2 llantas) y carros (4), y **52** llantas. Completa.', { n: 18, et: ['todos motos', 'faltan', 'carros', 'motos'], metas: ['36', '16', '8', '10'], fichas: ['36', '16', '8', '10', '72', '9', '14'], mira: ['Supón que los 18 son motos.', 'De lo que supusiste hasta 52.', 'Cada cambio de moto por carro sube 2.', 'Los demás, hasta completar 18.'], trampas: { '0:72': 'Eso sería con todos carros.' }, ok: '8 · 4 + 10 · 2 = 52.' },
      'Con todas motos serían 36; faltan 16 y cada carro sube 2: 8 carros.', 'Imagina que todos son de una sola clase y mira cuánto falta.'),
    x('aranas-hormigas', 'En un terrario hay **9** animales entre arañas (8 patas) y hormigas (6 patas), y **64** patas. Mueve la cantidad de arañas.', { n: 9, T: 64 },
      'Con todas hormigas serían 54; faltan 10 y cada araña suma 2: 5 arañas.', 'Supón que todas son hormigas y mira cuántas patas faltan.'),
    x('lleva-ventaja', 'Dos equipos suman **52** puntos y uno le lleva **8** al otro. Mueve el menor.', { s: 52, d: 8, max: 30 },
      'Sin los 8 quedan 44, dos veces el menor: 22.', 'Quita la ventaja del total y reparte por igual.'),
    x('punto-comun', 'Arrastra el punto hasta el que cumple **las dos** condiciones: $2x + y = 10$ y $x - y = 2$.', { e: [[2, 1, 10], [1, -1, 2]], l: [[1, 8, 5, 0], [2, 0, 8, 6]], texto: '(4, 2)' },
      '$2 \\cdot 4 + 2 = 10$ y $4 - 2 = 2$: el punto (4, 2).', 'Prueba puntos de una recta hasta que uno cumpla la otra.'),
    x('aguado', 'Hay **6 L** de jugo con **50 %** de pulpa. Agrega agua hasta que la pulpa sea el **30 %** de todo.', { L: 6, pu: 3, d: 30, max: 6 },
      'Hay 3 L de pulpa; para que sean el 30 % el total debe ser 10 L: 4 de agua.', 'La pulpa no cambia: ¿de cuántos litros es el 30 %?'),
    x('sube-sistema', 'Sube al número que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'Dos números suman **46** y se llevan **14**. ¿Cuál es el **mayor**?', r: 30, c: '(46 + 14) \\div 2', e: { 16: 'Ese es el menor.' } },
      { q: 'Dos panes y un café valen **11**; un pan y un café, **8**. ¿Cuánto vale el **café**?', r: 5, c: '8 - 3', e: { 3: 'Eso vale un pan.' } },
      { q: 'Hay **15** billetes de 2 y de 5 que suman **51**. ¿Cuántos son de **5**?', r: 7, c: '(51 - 30) \\div 3', e: { 8: 'Esos son los de 2.', 21: 'Eso falta: cada cambio sube 3.' } }] },
      '$(46 + 14) \\div 2 = 30$; $11 - 8 = 3$ el pan y 5 el café; $21 \\div 3 = 7$.', 'Compara, resta o supón que todos son iguales.'),
    sol('En un teatro, 5 adultos y 2 niños pagan 120; 3 adultos y 2 niños, 80. ¿Cuánto paga cada uno?', ['Al restar desaparecen los [[niños]]', 'La resta de los pagos es [[40]]', 'Cada adulto paga [[20]]', 'Cada niño paga [[10]]'], ['adultos', '200', '60'], '$120 - 80 = 40$: 20 por adulto; $80 - 60 = 20$ por dos niños.', 'Resta los recibos: lo igual se va.'),
    err('Alguien resuelve el sistema $x + y = 15$, $x - y = 5$.', ['Se suman las dos ecuaciones', '$2x = 20$, $x = 10$', '$y = 15 + 10 = 25$'], 2, ['$y = 15 - 10 = 5$', '$y = 10 - 15 = -5$', '$y = 5 + 10 = 15$'], 'En $x + y = 15$, con $x = 10$ queda $y = 5$.', 'Reemplaza en la primera y despeja.'),
    opc('Un sistema tiene dos rectas paralelas distintas. El número de soluciones es:', ['Una', 'Dos', 'Ninguna', 'Infinitas'], 2, 'Las paralelas distintas no se cruzan: no hay punto común.', 'Piensa cuántos puntos comparten.'),
  ]);

  const l4 = leccion('icf-ma-ecuaciones-4', 'Desigualdades', guion(
    ['Muchas respuestas', 'Una desigualdad la cumplen muchos números: se pintan en la recta.'],
    ['El signo', 'Sumar o restar no lo cambia; multiplicar o dividir por un negativo lo voltea.'],
    ['El borde', 'Entra con ≤ o ≥ y no entra con < o >.'],
    ['Como máximo, al menos', '«Como máximo» es ≤; «al menos», ≥.']), [
    x('voltea-o-sigue', 'Se sabe que $4 > -2$. Si se les hace lo mismo a los dos números, ¿el signo **sigue** igual o **se voltea**?', { et: ['sumar 5', 'multiplicar por −2', 'dividir entre 2', 'dividir entre −1'], metas: ['sigue', 'se voltea', 'sigue', 'se voltea'], fichas: ['sigue', 'sigue', 'sigue', 'se voltea', 'se voltea', 'se voltea'], mira: ['Quedan 9 y 3: ¿cuál está más a la derecha?', 'Quedan −8 y 4: ¿cuál está más a la derecha?', 'Quedan 2 y −1: ¿cuál está más a la derecha?', 'Quedan −4 y 2: ¿cuál está más a la derecha?'], ok: 'Solo multiplicar o dividir por un negativo lo voltea.' },
      'Sumar y dividir entre positivo lo conservan; por un negativo se voltea.', 'Calcula los dos números nuevos y mira cuál queda más a la derecha.'),
    x('pinta-intervalo', 'Pinta todos los números que cumplen $1 - 2x > 5$.', { n: 1, m: -2, c: 5, b: -2, dir: -1, ab: 1, texto: 'x menor que −2, sin el −2' },
      '$-2x > 4$: al dividir entre $-2$ se voltea, $x < -2$, y el $-2$ no entra.', 'Despeja con cuidado del signo y prueba el borde.'),
    x('enteros-entre', 'Toca todos los enteros que cumplen las dos partes: $-3 < 2x + 1 \\le 9$.', { nums: [-4, -3, -2, -1, 0, 1, 2, 3, 4, 5], ex: '2x + 1', g: n => 2 * n + 1, si: n => -3 < 2 * n + 1 && 2 * n + 1 <= 9, ok: 'El −2 da justo −3 y no entra; el 4 da 9 y sí.' },
      'Con $-1$ da $-1$; con 4 da 9. Van de $-1$ a 4.', 'Prueba cada entero y cuida los dos bordes.'),
    x('zona-conviene', 'Una app cobra **12** fijos y **2 por viaje**; otra, **4 por viaje** sin fijo. Pinta los viajes en que **la primera es más barata**.', { max: 12, x: 6, d: 1, st: 2, et: 'viajes en que la primera es más barata', ok: 'Con más de 6 gana la de menor cobro por viaje.' },
      '$12 + 2v < 4v$ da $v > 6$: con más de seis viajes.', 'Halla dónde empatan y prueba un número de cada lado.'),
    x('precio-posible', 'Se mezcla maní de **4 mil** con nueces de **12 mil** el kilo, poniendo **más maní**. ¿Cuánto puede valer el kilo de la mezcla? Toca todos.', { a: 4, b: 12, nums: [3, 5, 7, 8, 9, 13], ok: 'Entre 4 y 8: más cerca de lo que más se puso.' },
      'El promedio en partes iguales sería 8; con más maní queda entre 4 y 8.', 'Piensa en el precio si hubiera partes iguales.'),
    x('llega-presupuesto', 'Un paseo cuesta **90** fijos y **15 por persona** (en miles). ¿Cuántas personas pueden ir, **como máximo**, con **300**?', { b: 90, m: 15, total: 300, max: 20, et: 'personas', uno: 'persona' },
      '$90 + 15p \\le 300$: $p \\le 14$, así que máximo 14.', 'Quita lo fijo y mira cuántas veces cabe lo de cada uno.'),
    x('sube-tarifa', 'Sube al número que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'El mayor entero que cumple $3x - 4 < 20$', r: 7, c: '3x < 24 \\Rightarrow x_{\\text{máx}}', e: { 8: 'Con 8 da justo 20: no es menor.' } },
      { q: 'El menor entero que cumple $2x + 1 \\ge 24$', r: 12, c: '2x \\ge 23 \\Rightarrow x_{\\text{mín}}', e: { 11: 'Con 11 da 23: no alcanza.' } },
      { q: 'Un montacargas aguanta 400 kg. Sube un operario de 70 con cajas de 18 kg. ¿Cuántas cajas **como máximo**?', r: 18, c: '18n \\le 330 \\Rightarrow n_{\\text{máx}}', e: { 19: 'Con 19 se pasa.', 22: 'Falta contar al operario.' } }] },
      '$x < 8$: 7; $x \\ge 11.5$: 12; $330 \\div 18 = 18.3$: 18.', 'Mira si el borde entra y si la respuesta debe ser entera.'),
    sol('Una estudiante tiene 3.2, 4.1 y 3.5. ¿Cuánto necesita en la cuarta nota para que el promedio sea al menos 3.8?', ['Las cuatro deben sumar al menos [[15.2]]', 'Las tres que tiene suman [[10.8]]', 'Necesita al menos [[4.4]]'], ['3.8', '11.4', '4.0'], '$3.8 \\cdot 4 = 15.2$ y $15.2 - 10.8 = 4.4$.', 'Multiplica el promedio por las cuatro notas.'),
    err('Alguien resuelve la desigualdad $8 - 2x > 2$ paso a paso.', ['Se quita 8: $-2x > -6$', 'Se divide entre $-2$', 'Queda $x > 3$'], 2, ['Queda $x < 3$', 'Queda $x > -3$', 'Queda $x < -3$'], 'Al dividir entre un negativo el signo se voltea: $x < 3$.', '¿Qué le pasa al signo al dividir entre un negativo?'),
    opc('Para subir a una montaña rusa se debe medir al menos 1.40 m y pesar menos de 110 kg. Si $h$ es la altura y $p$ el peso, las condiciones son:', ['$h \\ge 1.40$ y $p < 110$', '$h > 1.40$ y $p \\le 110$', '$h \\le 1.40$ y $p < 110$', '$h \\ge 1.40$ y $p > 110$'], 0, '«Al menos» incluye 1.40; «menos de» no incluye 110.', 'Pregunta si el borde entra en cada frase.'),
  ]);

  return mundo('icf-ma-ecuaciones', 'Ecuaciones en Contexto', 'matematicas', [l1, l2, l3, l4], [
    ['icf-ma-ecuaciones-1', 'Escribe todas las cantidades con la misma letra.', play('cinta-ecuacion', 'Arma la cinta hasta el total pedido', { rounds: [{ say: 'Uno tiene 7 más que otro y suman 33', parts: [[1, 0, 'menor'], [1, 7, 'mayor']], total: 33, lo: 0, hi: 20 }] }, '$2x + 7 = 33$: 13 y 20.', { hint: 'Quita los 7 y reparte en dos.' })],
    ['icf-ma-ecuaciones-1', 'Despejar: lo mismo en los dos lados.', play('despeja-x', 'Despeja x aplicando lo mismo a los dos lados', { rounds: [{ a: 4, b: 9, c: 37, cards: [['+', -9], ['+', 9], ['×', 0.25], ['×', 4]] }] }, '$4x = 28$ y $x = 7$: se quita 9 y se parte en 4.', { hint: 'Quita primero lo que está solo.' })],
    ['icf-ma-ecuaciones-1', 'Comprueba siempre en el enunciado.', opc('La suma de un número y su mitad es 36. El número es:', ['18', '12', '24', '72'], 2, '$24 + 12 = 36$, así que es 24.', 'El número y su mitad son tres mitades.')],
    ['icf-ma-ecuaciones-2', 'Un producto es un rectángulo con cuatro pedazos.', play('llena-rectangulo', 'Multiplica llenando el rectángulo con los bloques', { rounds: [{ a: 1, b: 4 }] }, '$(x + 1)(x + 4) = x^2 + 5x + 4$.', { hint: 'Cuenta las franjas de cada lado y la esquina.' })],
    ['icf-ma-ecuaciones-2', 'Factor común: el alto que comparten.', play('une-rectangulos', 'Factor común: junta los rectángulos que comparten el alto', { rounds: [{ base: [5, 6], others: [[5, 4], [3, 4], [5, 2]] }] }, 'Los de alto 5: $5(6 + 4 + 2)$.', { hint: 'Solo pegan los que tienen el mismo alto.' })],
    ['icf-ma-ecuaciones-2', 'Equivalentes: dan lo mismo con cualquier número.', opc('La expresión $3(2x - 1) + 4$ equivale a:', ['$6x + 3$', '$6x + 1$', '$6x - 1$', '$5x + 3$'], 1, '$6x - 3 + 4 = 6x + 1$.', 'El 3 multiplica a los dos términos.')],
    ['icf-ma-ecuaciones-3', 'Supón que todas son iguales y corrige.', play('alcancia-monedas', 'Mueve la divisoria hasta que la alcancía sume lo pedido', { rounds: [{ n: 10, v: [500, 200], total: 3200 }] }, 'Con todas de 200 serían 2 000; faltan 1 200 y cada cambio sube 300: 4 de 500.', { hint: 'Empieza con todas de 200 y mira cuánto falta.' })],
    ['icf-ma-ecuaciones-3', 'En una mezcla se suman los costos y los kilos.', play('mezcla-precio', 'Mezcla hasta que el kilo valga lo pedido', { rounds: [{ a: ['café A', 12000], b: ['café B', 6000], total: 6, target: 8000, step: 1 }] }, 'Dos kilos de A y cuatro de B: $24 + 24 = 48$ mil en 6 kilos.', { hint: 'Calcula cuánto debe costar toda la mezcla.' })],
    ['icf-ma-ecuaciones-3', 'Al restar, lo igual desaparece.', opc('Tres jugos y dos tortas valen 27; tres jugos y cinco tortas, 45. Una torta vale:', ['9', '5', '3', '6'], 3, 'Tres tortas más valen 18: 6 cada una.', 'Compara los dos recibos.')],
    ['icf-ma-ecuaciones-4', 'El borde entra o no según el signo.', play('intervalo-solucion', 'Pinta la solución de la desigualdad', { rounds: [{ tex: '3x - 2 \\ge 4', f: x => 3 * x - 2 >= 4, lo: -3, hi: 7 }] }, '$3x \\ge 6$: $x \\ge 2$, con el 2.', { hint: 'Despeja y prueba si el borde cumple.' })],
    ['icf-ma-ecuaciones-4', 'Entre dos números: dos bordes.', play('dibuja-intervalo', 'Dibuja en la recta los números que cumplen $-1 \\le x < 4$', { min: -4, max: 8, a: -1, b: 4, aClosed: true, bClosed: false, set: '−1 ≤ x < 4' }, 'El $-1$ entra y el 4 no.', { hint: 'Mira qué signo lleva cada borde.' })],
    ['icf-ma-ecuaciones-4', 'Como máximo: menor o igual.', opc('Con 50 mil se compran empanadas de 3 mil y un jugo de 8 mil. Como máximo se compran:', ['14 empanadas', '16 empanadas', '13 empanadas', '15 empanadas'], 0, '$42 \\div 3 = 14$, justo.', 'Quita el jugo y reparte lo que queda.')],
  ]);
})());
;
//#archivo js/courses/preicfes-ma-argumenta.js
// Preicfes · Matemáticas · mundo 8 «Validar Procedimientos» (spec 2026-11-25-preicfes-estructura). Números y contextos propios.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, sol, err, opc, guion } = ICF;

  const l1 = leccion('icf-ma-argumenta-1', '¿Es correcto el razonamiento?', guion(
    ['Del «si… entonces»', 'Si pasa lo primero, pasa lo segundo. No va al revés.'],
    ['Al revés y negado', '«Si no pasa lo segundo, no pasó lo primero» sí vale.'],
    ['Basta o hace falta', 'Una condición puede bastar o solo ser necesaria.'],
    ['Paso a paso', 'Un procedimiento vale si cada paso se puede justificar.']), [
    x('deduce-seguro', '«**Si un número termina en 0, es múltiplo de 5**». ¿Qué se concluye de cada dato?', { et: ['termina en 0', 'no es de 5', 'es de 5', 'no termina en 0'], metas: ['es de 5', 'no termina en 0', 'no se sabe', 'no se sabe'], fichas: ['es de 5', 'no termina en 0', 'no se sabe', 'no se sabe', 'termina en 0', 'no es de 5'], mira: ['Si pasa lo primero, pasa lo segundo.', 'Si terminara en 0 sería de 5.', 'Piensa en el 15 y en el 20.', 'Piensa en el 15 y en el 12.'], trampas: { '1:no se sabe': 'Sí se sabe: si terminara en 0, sería de 5.', '2:termina en 0': 'La frase no va al revés: el 15 es de 5.', '3:no es de 5': 'El 15 no termina en 0 y es de 5.' }, ok: 'Solo sirven lo primero y lo contrario de lo segundo.' },
      'Terminar en 0 asegura ser de 5 y no ser de 5 asegura no terminar en 0; lo demás queda abierto.', 'Busca un número que cumpla el dato y mira si obliga a lo otro.'),
    x('basta-falta', 'Ser lo **primero**, ¿**basta** o solo **hace falta** para lo segundo?', { et: ['múltiplo de 6 … para par', 'par … para múltiplo de 6', '3 lados iguales … para isósceles'], metas: ['basta', 'hace falta', 'basta'], fichas: ['basta', 'hace falta', 'basta', 'hace falta', 'hace falta'], mira: ['¿Todo múltiplo de 6 es par?', 'El 4 es par: ¿es múltiplo de 6?', '¿Todo triángulo con tres lados iguales tiene dos iguales?'], ok: 'El más exigente basta; el menos exigente hace falta.' },
      'Todo múltiplo de 6 es par; un par puede no ser de 6; y con tres lados iguales ya hay dos.', 'Busca un caso que cumpla lo primero y no lo segundo: si no hay, basta.'),
    x('cadena-si', 'Con estas tres cosas, ¿qué se concluye?', { da: ['Si la caja es cúbica, sus aristas son iguales.', 'Si sus aristas son iguales, sus caras son cuadradas.', 'Esta caja tiene una cara que no es cuadrada.'], et: ['¿aristas iguales?', '¿cúbica?'], metas: ['no son iguales', 'no es cúbica'], fichas: ['no son iguales', 'no es cúbica', 'son iguales', 'es cúbica', 'no se sabe', 'no se sabe'], mira: ['Si fueran iguales, todas sus caras serían cuadradas.', 'Si fuera cúbica, sus aristas serían iguales.'], trampas: { '0:no se sabe': 'Sí se sabe: mira la segunda frase al revés y negada.', '1:no se sabe': 'Sí se sabe: mira la primera frase al revés y negada.' }, ok: 'Se devuelve la cadena negando.' },
      'Una cara no cuadrada niega las aristas iguales, y eso niega que sea cúbica.', 'Empieza por el último dato y devuélvete por la cadena.'),
    x('revisa-regla', 'Regla: «**si el producto está en oferta, tiene etiqueta amarilla**». De cada producto se sabe **una** cosa. Toca **solo** los que hay que revisar.', { cartas: [{ t: 'está en oferta', si: true }, { t: 'no está en oferta', no: 'La regla no dice nada de los que no están en oferta.' }, { t: 'etiqueta amarilla', no: 'Con etiqueta amarilla no rompe la regla.' }, { t: 'etiqueta blanca', si: true }], falta: 'Falta otro que podría estar rompiendo la regla.', ok: 'Solo esos dos podrían romperla.' },
      'La oferta sin amarilla la rompe: se revisan los de oferta y los de etiqueta blanca.', 'Pregunta qué combinación rompería la regla.'),
    x('voltea-niega', 'Arma el **contrarrecíproco** de esta frase.', { frase: '«si un número es impar, su cuadrado es impar»', metas: ['su cuadrado es par', 'el número es par'], fichas: ['su cuadrado es par', 'el número es par', 'el número es impar', 'su cuadrado es impar'], mira: ['El contrarrecíproco empieza con la negación de la segunda parte.', 'Termina con la negación de la primera parte.'], trampas: { '0:el número es par': 'Falta cambiarlas de lugar.', '0:su cuadrado es impar': 'Cambiaste de lugar, pero falta negar.', '1:el número es impar': 'Falta negar la primera parte.' }, ok: 'Negar las dos y voltear.' },
      '«Si su cuadrado es par, el número es par» dice lo mismo que la frase.', 'Se niegan las dos partes y se cambian de lugar.'),
    x('vale-o-no', 'Para hallar el **20 % de descuento** de 45 mil, toca **todos** los procedimientos que dan el precio final.', { casos: [{ t: '45 por 0.8', si: true }, { t: '45 menos 20', no: 'Eso quita 20 mil, no el 20 %.' }, { t: '45 menos 45 por 0.2', si: true }, { t: '45 entre 1.2', no: 'Eso deshace un aumento del 20 %: da 37.5.' }, { t: '4 por la quinta parte de 45', si: true }], falta: 'Falta otro que también da 36: calcula cada uno.', ok: 'Los tres dan 36.' },
      'Los tres dan 36: $45 \\cdot 0.8$, $45 - 9$ y $4 \\cdot 9$.', 'Calcula cada procedimiento y compáralo con el precio final.'),
    x('sube-regla-si', 'Sube al número que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'Todo el que juega ajedrez juega damas. Juegan ajedrez **14** y damas **33**. ¿Cuántos juegan damas y **no** ajedrez?', r: 19, c: '33 - 14', e: { 14: 'Esos juegan las dos.' } },
      { q: 'Regla: si la carta es par, atrás es roja. Se ven **5** pares, **4** impares, **3** rojas y **6** azules, de cartas distintas. ¿Cuántas hay que **voltear**?', r: 11, c: '5 + 6', e: { 5: 'Hay otras que también podrían romperla.', 8: 'Las rojas no pueden romperla.' } },
      { q: 'De 9 cajas, «todas están llenas» es **falsa**. ¿Cuántas vacías hay, **como mínimo**?', r: 1, c: '\\text{basta } 1', e: { 9: 'Para tumbarla basta menos.' } }] },
      '$33 - 14 = 19$; pares y azules, 11; con una vacía basta.', 'Piensa quiénes pueden romper la regla y quiénes no.'),
    sol('Alguien dice: «Si sumo dos impares, el resultado es par». Justifícalo.', ['Un impar se escribe $2a +$ [[1]]', 'Dos impares suman $2a + 2b +$ [[2]]', 'Eso es dos veces $(a + b + 1)$: es [[par]]'], ['0', 'impar', '3'], 'Los dos sueltos hacen pareja: $2(a + b + 1)$ es par.', 'Escribe cada impar como un par más uno.'),
    err('«Como 20 es múltiplo de 4, todo múltiplo de 5 es múltiplo de 4». Revisa el razonamiento.', ['20 es múltiplo de 5', '20 es múltiplo de 4', 'Entonces todo múltiplo de 5 es múltiplo de 4'], 2, ['Entonces algún múltiplo de 5 es múltiplo de 4', 'Entonces ningún múltiplo de 5 es múltiplo de 4', 'Entonces todo múltiplo de 4 es múltiplo de 5'], 'Un caso muestra que hay alguno, no que todos: 15 no es múltiplo de 4.', '¿Un solo caso alcanza para decir «todo»?'),
    opc('«Si un cuadrilátero es rectángulo, sus diagonales son iguales». De un cuadrilátero con diagonales iguales se puede afirmar que:', ['Es un rectángulo', 'No es un rectángulo', 'Es un cuadrado', 'No se sabe si es rectángulo'], 3, 'La frase no va al revés: hay trapecios con diagonales iguales.', 'Fíjate en qué dirección va la frase.'),
  ]);

  const l2 = leccion('icf-ma-argumenta-2', 'Contraejemplos', guion(
    ['Uno basta', 'Una afirmación con «todos» cae con un solo caso que la incumpla.'],
    ['Cumplir una parte no sirve', 'El contraejemplo debe cumplir la condición y fallar la conclusión.'],
    ['Muchos casos no prueban', 'Mil ejemplos a favor no demuestran un «todos».'],
    ['Siempre o a veces', 'Para decir «siempre» hace falta una razón general.']), [
    x('tumba-todos', '«**Todos los múltiplos de 3 son múltiplos de 6**». Toca **todos** los números que la tumban.', { a: 3, b: 6, nums: [9, 12, 15, 18, 20, 21] },
      '9, 15 y 21 son múltiplos de 3 y no de 6. El 20 ni siquiera es de 3: no la tumba.', 'El que la tumba debe ser múltiplo de 3 y no serlo de 6.'),
    x('siempre-par', 'n es un número **par** cualquiera. ¿Cuáles son **siempre** impares? Toca todas.', { casos: [{ t: 'n + 1', si: true }, { t: 'n · n', no: 'Par por par es par: 2 · 2 = 4.' }, { t: '3n + 5', si: true }, { t: 'n + n', no: 'Dos pares suman par: 2 + 2 = 4.' }, { t: 'n · n + 1', si: true }], falta: 'Falta otra: mira si cada pedazo es par o impar.', ok: 'Par más impar da impar.' },
      '$n + 1$, $3n + 5$ y $n^2 + 1$ son par más impar.', 'Mira si cada pedazo de la suma es par o impar.'),
    x('siempre-multiplo', 'Un número es múltiplo de **18**, pero no se sabe cuál. ¿Qué es cierto **siempre**? Toca todas.', { casos: [{ t: 'es múltiplo de 9', si: true }, { t: 'es múltiplo de 4', no: 'El 18 es múltiplo de 18 y no de 4.' }, { t: 'es múltiplo de 6', si: true }, { t: 'es múltiplo de 36', no: 'El 18 es múltiplo de 18 y no de 36.' }, { t: 'es divisible entre 2', si: true }], falta: 'Falta otra: los divisores de 18 dividen a todos sus múltiplos.', ok: 'Todo divisor de 18 divide a sus múltiplos.' },
      '9, 6 y 2 dividen a 18, así que dividen a sus múltiplos; el propio 18 tumba las otras.', 'Prueba con el más pequeño: si falla ahí, no es siempre.'),
    x('regla-todos', 'Una máquina hizo estas tres cosas. Toca **todas** las reglas que sirven con los tres ejemplos.', { e: [[3, 9], [4, 12], [6, 18]], casos: [{ t: 'sumar 6', f: n => n + 6 }, { t: 'multiplicar por 3', f: n => 3 * n }, { t: 'doblar y sumar el número', f: n => 2 * n + n }, { t: 'por 4 y restar 3', f: n => 4 * n - 3 }] },
      'Por 3 sirve siempre, y doblar y sumar el número también es por 3. Las otras aciertan solo con el 3.', 'Una regla cae si falla en un solo ejemplo.'),
    x('dato-exagerado', 'El mayor de estos datos se escribió mal: **62** en lugar de 12. Alguien dice que «todo cambia». Toca solo lo que **cambia**.', { d: [3, 6, 6, 8, 12], e: [3, 6, 6, 8, 62], cols: 2, fichas: ['promedio', 'mediana', 'moda', 'suma'] },
      'La suma y el promedio cambian; la mediana sigue en 6 y la moda también.', 'Ordena los datos: ¿quién queda en el medio y cuál se repite?'),
    x('seguro-o-suerte', 'En una bolsa hay **5 canicas de cada uno de 3 colores**. Toca lo que pasa **siempre**, sin depender de la suerte.', { casos: [{ t: 'con 4 hay dos del mismo color', si: true }, { t: 'con 3 hay dos del mismo color', no: 'Con 3 puede salir una de cada color.' }, { t: 'con 11 salen los 3 colores', si: true }, { t: 'con 6 salen los 3 colores', no: 'Con 6 pueden salir cinco de un color y una de otro.' }, { t: 'con 7 hay tres del mismo color', si: true }], falta: 'Falta otra: piensa en la peor suerte para cada una.', ok: '3 + 1, 2 · 5 + 1 y 2 · 3 + 1.' },
      'Con 4 se repite color; con 11 ya no caben en dos colores; con 7 alguno llega a tres.', 'Imagina la peor suerte posible en cada caso.'),
    x('sube-niega', 'Sube al número que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'El **menor** número primo que tumba «todos los primos son impares»', r: 2, c: '\\text{primo par}', e: { 1: 'El 1 no es primo.', 3: 'El 3 es impar: no la tumba.' } },
      { q: 'El **menor** entero positivo $n$ que tumba «$n^2 + n + 3$ es siempre primo»', r: 2, c: '4 + 2 + 3 = 9 \\Rightarrow n', e: { 1: 'Con 1 da 5, que es primo.', 3: 'Con 3 da 15, pero hay uno menor.' } },
      { q: 'De **15** frascos, «alguno está roto» es **falsa**. ¿Cuántos están **sanos**?', r: 15, c: '15 - 0', e: { 14: 'Si hubiera uno roto, la frase sería verdadera.' } }] },
      'El 2 es primo y par; con $n = 2$ sale 9; si ninguno está roto, los 15 están sanos.', 'Prueba desde el más pequeño y revisa si cumple la condición.'),
    sol('«El cuadrado de un número siempre es mayor que el número». Búscale un contraejemplo.', ['Con 3 da [[9]], que es mayor', 'Con $\\tfrac12$ da [[1/4]], que es [[menor]]', 'La afirmación es [[falsa]]'], ['1', 'verdadera', '6'], 'Entre 0 y 1 el cuadrado es menor; con 1 son iguales.', 'Prueba con un número entre 0 y 1.'),
    err('Alguien quiere tumbar «todo rectángulo es un cuadrado».', ['Hace falta un rectángulo que no sea cuadrado', 'Un rectángulo de 3 por 5 no es cuadrado', 'Un triángulo tampoco es cuadrado: sirve también'], 2, ['Un triángulo no es rectángulo: no sirve', 'Un cuadrado de 4 por 4 también sirve', 'Un círculo también sirve'], 'El contraejemplo debe cumplir la condición: ser rectángulo.', '¿El triángulo cumple la primera parte de la frase?'),
    opc('¿Cuál número muestra que es falsa la afirmación «si un número es divisible entre 2 y entre 4, es divisible entre 8»?', ['16', '10', '12', '24'], 2, '12 es divisible entre 2 y 4, pero no entre 8.', 'Debe cumplir las dos condiciones y fallar la conclusión.'),
  ]);

  const l3 = leccion('icf-ma-argumenta-3', '¿Alcanza la información?', guion(
    ['¿Qué falta?', 'Antes de calcular, mira si los datos determinan una sola respuesta.'],
    ['¿Qué sobra?', 'Un enunciado puede traer datos que no hacen falta.'],
    ['Dos casos', 'Si con los mismos datos salen dos respuestas, no alcanza.'],
    ['Juntos o por separado', 'A veces un dato solo no alcanza, pero dos sí.']), [
    x('alcanza-o-no', 'Se quiere saber el **área de un rectángulo**. Con cada dato, ¿**alcanza** o **no alcanza**?', { et: ['mide 6 por 9', 'su perímetro es 30', 'es cuadrado y su lado es 7', 'su base mide 8'], metas: ['alcanza', 'no alcanza', 'alcanza', 'no alcanza'], fichas: ['alcanza', 'alcanza', 'no alcanza', 'no alcanza', 'alcanza', 'no alcanza'], mira: ['Base y altura están.', '10 por 5 y 8 por 7 tienen ese perímetro.', 'Con el lado basta.', 'Falta la altura.'], ok: 'Alcanza si solo hay una respuesta posible.' },
      'Con dos lados o el lado de un cuadrado hay una sola área; con solo el perímetro o la base hay muchas.', 'Busca dos rectángulos distintos que cumplan el dato.'),
    x('datos-que-sobran', 'Un bus azul sale a las 7:00 con 40 pasajeros, viaja 180 km y llega a las 10:00. Se quiere su **velocidad media**. Toca los datos que **sobran**.', { casos: [{ t: 'salió a las 7:00', no: 'Hace falta para saber cuánto tardó.' }, { t: 'llevaba 40 pasajeros', si: true }, { t: 'viajó 180 km', no: 'La distancia hace falta.' }, { t: 'llegó a las 10:00', no: 'Hace falta para saber cuánto tardó.' }, { t: 'el bus es azul', si: true }], falta: 'Falta otro que no cambia la velocidad.', ok: 'Bastan la distancia y el tiempo.' },
      'La velocidad es $180 \\div 3 = 60$ km/h: los pasajeros y el color no hacen falta.', 'Pregunta si la respuesta cambiaría al cambiar ese dato.'),
    x('basta-con', '¿En cuáles **basta** revisar esos dos números para estar seguro de que la división es exacta? Toca todas.', { casos: [{ t: 'entre 10: con el 2 y el 5', si: true }, { t: 'entre 24: con el 4 y el 6', no: 'El 12 cumple con 4 y con 6, pero no es divisible entre 24.' }, { t: 'entre 24: con el 3 y el 8', si: true }, { t: 'entre 20: con el 2 y el 10', no: 'El 10 cumple con 2 y con 10, pero no es divisible entre 20.' }, { t: 'entre 21: con el 3 y el 7', si: true }], falta: 'Falta otra: sirve si los dos no comparten primos y, multiplicados, dan el grande.', ok: 'No comparten primos y su producto es el grande.' },
      '2 y 5, 3 y 8, 3 y 7 no comparten primos; las otras tienen contraejemplo.', 'Busca un número que cumpla los dos y falle con el grande.'),
    x('dato-para-promedio', 'Los datos son 6, 9, 4 y **uno más**. Con el promedio sí alcanza para hallarlo: muévelo hasta que el **promedio** sea 7.', { d: [6, 9, 4], m: 7 },
      'Con promedio 7 los cuatro suman 28: $28 - 19 = 9$.', 'Multiplica el promedio por la cantidad de datos.'),
    x('desde-los-totales', 'De **50** personas, **28** hablan inglés, **21** francés y **9** ninguno. Con eso **sí alcanza**: completa.', { a: 'A: 28', b: 'B: 21', et: ['alguno', 'solo B', 'los dos', 'solo A'], metas: ['41', '13', '8', '20'], fichas: ['41', '13', '8', '20', '49', '21', '59'], mira: ['Quita las que no hablan ninguno.', 'De las que hablan alguno, quita las de A.', 'De las de B, quita las que solo hablan B.', 'De las de A, quita las que hablan los dos.'], trampas: { '0:49': 'Sumaste las dos listas: hay personas repetidas.', '1:21': 'Entre esas hay algunas que también hablan A.' }, ok: '20 + 8 + 13 + 9 = 50.' },
      '$50 - 9 = 41$; $41 - 28 = 13$; $21 - 13 = 8$; $28 - 8 = 20$.', 'Empieza por las personas que hablan al menos uno.'),
    x('punto-comun', 'Un dato solo no alcanza, los dos sí. Arrastra el punto que cumple **las dos**: $x + y = 8$ y $y = 3x$.', { e: [[1, 1, 8], [-3, 1, 0]], l: [[0, 8, 8, 0], [0, 0, 2.667, 8]], texto: '(2, 6)' },
      'Al reemplazar, $x + 3x = 8$ da $x = 2$ y $y = 6$.', 'Cada condición sola tiene muchos puntos: busca el que está en las dos.'),
    x('sube-extremo', 'No se sabe el valor exacto, pero sí hasta dónde llega. Sube al número. Puedes fallar **una** vez.', { tiros: [
      { q: 'Tres enteros positivos **distintos** suman **20**. ¿Cuánto vale, **como mucho**, uno de ellos?', r: 17, c: '20 - (1 + 2)', e: { 18: 'Los otros dos no pueden ser ambos 1.' } },
      { q: 'Los lados de un triángulo son enteros; dos miden 5 y 8. ¿Cuánto mide el tercero, **como mucho**?', r: 12, c: '5 + 8 - 1', e: { 13: 'Con 13 queda una línea.' } },
      { q: 'Se lanzan 4 dados y suman 15. ¿Cuánto vale, **como mínimo**, el mayor?', r: 4, c: '\\text{el mayor de } 4, 4, 4, 3', e: { 3: 'Con todos hasta 3 suman, a lo más, 12.', 6: 'Puede ser menor.' } }] },
      '$20 - 3 = 17$; menos que 13: 12; repartiendo parejo, el mayor es al menos 4.', 'Lleva los demás al extremo y mira qué queda.'),
    sol('¿Alcanza la información para saber cuántas rojas hay? «En una caja hay bolas rojas y azules. Hay 6 rojas más que azules».', ['Con 1 azul hay [[7]] rojas', 'Con 4 azules hay [[10]] rojas', 'Como salen varias respuestas, la información [[no alcanza]]'], ['alcanza', '6', '24'], 'Falta el total u otro dato: hay muchas parejas posibles.', 'Prueba con dos cantidades distintas de azules.'),
    err('«Tres amigos gastaron 60 mil. Ana gastó 15. ¿Cuánto gastó Beto?». Alguien responde.', ['Entre los otros dos gastaron $60 - 15 = 45$', 'Son dos personas', 'Beto gastó la mitad: 22.5'], 2, ['No se sabe: falta cómo se repartieron los 45', 'Beto gastó 45', 'Beto gastó 15'], 'Nada dice que hayan gastado lo mismo: la información no alcanza.', '¿Dice el enunciado que gastaron igual?'),
    opc('Se quiere saber si un número $n$ es par. Dato 1: $n + 3$ es impar. Dato 2: $n$ es múltiplo de 3. Se puede responder:', ['Solo con los dos datos juntos', 'Con el dato 2 solo', 'Con el dato 1 solo', 'Con ninguno'], 2, 'Si $n + 3$ es impar, $n$ es par. El dato 2 no dice nada: 3 y 6.', 'Prueba cada dato por separado con dos números.'),
  ]);

  return mundo('icf-ma-argumenta', 'Validar Procedimientos', 'matematicas', [l1, l2, l3], [
    ['icf-ma-argumenta-1', 'El condicional solo se rompe en un caso.', play('rompe-promesa', 'Toca los casos en que la frase queda falsa', { rounds: [{ say: 'Si el número es de 10, termina en 0', p: 'es de 10', q: 'termina en 0', f: (p, q) => !p || q, want: false }] }, 'Solo se rompe si es de 10 y no termina en 0.', { hint: 'Busca el caso en que se cumple lo primero y no lo segundo.' })],
    ['icf-ma-argumenta-1', 'Un procedimiento vale si cada paso se justifica.', play('despeja-x', 'Arma un procedimiento válido: aplica lo mismo a los dos lados', { rounds: [{ a: 5, b: -8, c: 27, cards: [['+', -8], ['+', 8], ['×', 0.2], ['×', 5]] }] }, 'Se suma 8: $5x = 35$. Se multiplica por 0.2: $x = 7$.', { hint: 'Cada paso vale si se hace lo mismo en los dos lados.' })],
    ['icf-ma-argumenta-1', '«Si… entonces» no va al revés.', opc('«Si un número es múltiplo de 12, es múltiplo de 4». Si un número no es múltiplo de 4, entonces:', ['Es múltiplo de 12', 'No es múltiplo de 12', 'No se sabe', 'Es múltiplo de 3'], 1, 'Si fuera de 12 sería de 4: al negar lo segundo se niega lo primero.', 'Devuélvete por la frase negando.')],
    ['icf-ma-argumenta-2', 'Para tumbar un «todos» basta uno.', play('contraejemplo', 'Toca la ficha que tumba la afirmación', { rounds: [{ claim: 'Todos los múltiplos de 5 de la caja son impares', items: [15, 35, 20, 25, 8], bad: x => x % 5 === 0 && x % 2 === 0 }] }, 'El 20 es múltiplo de 5 y es par; el 8 no es múltiplo de 5.', { hint: 'Debe ser múltiplo de 5 y no ser impar.' })],
    ['icf-ma-argumenta-2', '«Todas» cae con una sola que no cumpla.', play('niega-todos', 'Cambia lo menos posible para que la frase sea falsa', { rounds: [{ kind: 'ninguna', on: [false, false, false, false] }] }, 'Con una prendida, «ninguna está prendida» ya es falsa.', { hint: 'Busca el cambio más pequeño posible.' })],
    ['icf-ma-argumenta-2', 'El contraejemplo cumple la condición y falla la conclusión.', opc('«La suma de dos números es mayor que cada uno de ellos». La tumba la pareja:', ['4 y 7', '1 y 2', '10 y 10', '5 y −3'], 3, '$5 + (-3) = 2$, menor que 5.', 'Suma cada pareja y compara con los dos números.')],
    ['icf-ma-argumenta-3', 'Con el promedio y los demás datos, alcanza.', play('dato-faltante', 'Mueve el dato que falta hasta el promedio pedido', { rounds: [{ data: [10, null, 6, 13], mean: 9, hi: 15, step: 1 }] }, '$36 - 29 = 7$: con el promedio alcanza.', { hint: 'Multiplica el promedio por los cuatro datos.' })],
    ['icf-ma-argumenta-3', 'Con las pistas justas queda un solo acomodo.', play('descarta-casos', 'Tacha los acomodos que no cumplen las pistas', { rounds: [{ cands: [['A', 'B', 'C'], ['B', 'C', 'A'], ['C', 'A', 'B']], clues: [{ t: 'before', a: 'C', b: 'A', say: 'C va antes que A' }, { t: 'notAt', a: 'C', i: 0, say: 'C no es el primero' }] }] }, 'Las otras dos chocan con una pista: solo queda B, C, A.', { hint: 'Una pista basta para tachar un acomodo.' })],
    ['icf-ma-argumenta-3', 'Si salen dos respuestas, no alcanza.', opc('Se quiere saber la edad de Nora. ¿Cuál dato, solo, alcanza?', ['Es mayor que Luis', 'Hace 5 años tenía 14', 'Nació un martes', 'Su edad es un número par'], 1, 'Si hace 5 años tenía 14, hoy tiene 19.', 'Busca el único que da una sola edad.')],
  ]);
})());
;
//#archivo js/courses/preicfes-ma-finanzas.js
// Preicfes · Matemáticas · mundo 9 «Dinero y Créditos» (spec 2026-11-25-preicfes-estructura). Números y contextos propios.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, sol, err, opc, guion } = ICF;

  const l1 = leccion('icf-ma-finanzas-1', 'Interés simple y compuesto', guion(
    ['Simple: suma lo mismo', 'El interés se calcula siempre sobre lo que se puso al comienzo.'],
    ['Compuesto: multiplica', 'El interés se calcula sobre todo lo que hay: gana interés el interés.'],
    ['La tasa y el tiempo', 'Deben hablar del mismo periodo: mes con mes, año con año.'],
    ['Comparar', 'En un periodo dan igual; después el compuesto va adelante.']), [
    x('plazo-simple', 'Se prestan **400** mil al **5 % mensual simple**. Mueve los meses hasta que la deuda sea de **520** mil.', { C: 400, i: 20, meta: 520, max: 14, et: 'meses' },
      'Cada mes agrega $0.05 \\cdot 400 = 20$ mil; faltan 120: son 6 meses.', 'Halla cuánto agrega un solo mes y cuánto falta en total.'),
    x('plazo-compuesto', 'Se ahorran **100** mil al **20 % anual compuesto**. Mueve hasta el **primer** año en que haya **200** mil o más.', { C: 100, r: 20, meta: 200, max: 10 },
      '120, 144, 172.8 y 207.36: se pasa de 200 en el año 4.', 'Multiplica por 1.2 año por año y mira cuándo pasa de la meta.'),
    x('simple-o-compuesto', '¿Cada ahorro crece con interés **simple** o **compuesto**?', { et: ['sube 30 mil cada mes', 'por 1.03 cada mes', '100, 110, 120, 130', '100, 110, 121, 133.1'], metas: ['simple', 'compuesto', 'simple', 'compuesto'], fichas: ['simple', 'compuesto', 'simple', 'compuesto', 'simple', 'compuesto'], mira: ['Siempre suma la misma cantidad.', 'Cada mes multiplica lo que hay.', 'Mira las diferencias: 10, 10 y 10.', 'Mira las diferencias: 10, 11 y 12.1.'], ok: 'Sumar lo mismo o multiplicar por lo mismo.' },
      'El simple suma siempre lo mismo; el compuesto multiplica siempre por lo mismo.', 'Resta los saldos seguidos: ¿la diferencia se mantiene o crece?'),
    x('tabla-ahorro', 'Se ponen **500** mil al **10 % anual compuesto**. Llena la tabla, en miles.', { et: ['saldo al año 1', 'saldo al año 2', 'interés del año 3'], metas: ['550', '605', '60.5'], fichas: ['550', '605', '60.5', '600', '50', '55'], mira: ['Agrega el 10 % de 500.', 'Agrega el 10 % de lo que había al año 1.', 'Saca el 10 % de lo que había al año 2.'], trampas: { '1:600': 'Eso sería con interés simple.', '2:50': 'Eso sería con interés simple.', '2:55': 'Ese es el interés del año 2.' }, ok: 'Cada año, el 10 % de lo que hay.' },
      '$500 \\cdot 1.1 = 550$; $550 \\cdot 1.1 = 605$; el interés del año 3 es 60.5.', 'El 10 % de cada año se saca del saldo del año anterior.'),
    x('traduce-tasa', 'Con interés **simple**, pon cada tasa en el periodo que se pide.', { et: ['1 % mensual, al año', '24 % anual, al mes', '3 % trimestral, al año', '6 % semestral, en 3 años'], metas: ['12 %', '2 %', '12 %', '36 %'], fichas: ['12 %', '2 %', '12 %', '36 %', '1 %', '18 %', '9 %'], mira: ['Un año tiene 12 meses.', 'Reparte los 24 entre 12 meses.', 'Un año tiene 4 trimestres.', 'Cuenta los semestres que hay en 3 años.'], trampas: { '3:18 %': 'En 3 años hay 6 semestres, no 3.', '2:9 %': 'En un año hay 4 trimestres.' }, ok: 'Se cuentan los periodos.' },
      '12 meses, 4 trimestres y 6 semestres: se cuenta cuántos periodos caben.', 'Pregunta cuántas veces cabe el periodo de la tasa en el que se pide.'),
    x('da-el-saldo', 'Se ponen **200** mil al **5 % anual compuesto** por **3 años**. Toca **todas** las cuentas que dan el saldo final.', { casos: [{ t: '200 · 1.05 · 1.05 · 1.05', si: true }, { t: '200 + 3 · 10', no: 'Eso es interés simple: da 230.' }, { t: '210 · 1.05 · 1.05', si: true }, { t: '200 · 1.15', no: 'Juntar los tres 5 % es interés simple: da 230.' }, { t: '220.5 · 1.05', si: true }], falta: 'Falta otra: el saldo del año 1 es 210 y el del año 2 es 220.5.', ok: 'Todas multiplican tres veces por 1.05.' },
      '$200 \\cdot 1.05^3 = 231.525$; 210 y 220.5 son los saldos de los años 1 y 2.', 'Mira desde qué año empieza cada cuenta y cuántas veces multiplica.'),
    x('sube-interes', 'Sube a la cantidad que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'Interés **simple** de **300** mil al **2 % mensual** en **6** meses, en miles.', r: 36, c: '300 \\cdot 0.02 \\cdot 6', e: { 6: 'Ese es el interés de un mes.' } },
      { q: '**250** mil al **20 % anual compuesto**: ¿cuánto **interés**, en miles, se gana **en el segundo año**?', r: 60, c: '0.2 \\cdot 300', e: { 50: 'Ese es el del primer año.' } },
      { q: 'A los **2** años, ¿cuántos miles **más** da el compuesto que el simple con **600** mil al **10 % anual**?', r: 6, c: '726 - 720', e: { 60: 'Ese es el interés de un año.' } }] },
      '36 mil; el 20 % de 300 son 60 mil; y $726 - 720 = 6$ mil.', 'En el compuesto, el segundo año parte de un saldo mayor.'),
    sol('Se invierten 800 mil al 10 % anual compuesto. ¿Cuánto hay a los 2 años y cuánto es interés?', ['Al año 1 hay [[880]] mil', 'Al año 2 hay $880 \\cdot 1.1 =$ [[968]] mil', 'El interés total es [[168]] mil'], ['960', '160', '88'], '$968 - 800 = 168$ mil: 80 del primer año y 88 del segundo.', 'El segundo año se calcula sobre lo que había al final del primero.'),
    err('Un préstamo de 200 mil cobra 3 % mensual simple durante un año. Se halla el interés.', ['Un año son 12 meses', 'El interés de un mes es $0.03 \\cdot 200 = 6$ mil', 'El interés del año es 6 mil'], 2, ['El interés del año es $12 \\cdot 6 = 72$ mil', 'El interés del año es $200 + 6 = 206$ mil', 'El interés del año es $6 \\div 12 = 0.5$ mil'], 'La tasa es mensual: los 6 mil se pagan cada uno de los 12 meses.', '¿De qué periodo es la tasa y cuántos hay?'),
    opc('Dos ahorros empiezan con 100 mil: uno al 10 % anual simple y otro al 10 % anual compuesto. Es cierto que:', ['Al final del primer año tienen lo mismo', 'Al final del primer año gana el compuesto', 'Siempre tienen lo mismo', 'Al final del segundo año gana el simple'], 0, 'Al año 1 ambos tienen 110; al año 2, 120 frente a 121.', 'Calcula los dos saldos del año 1 y del año 2.'),
  ]);

  const l2 = leccion('icf-ma-finanzas-2', 'Cuotas, IVA y descuentos', guion(
    ['IVA', 'Se agrega al precio: con 19 % se multiplica por 1.19 y para devolverse se divide.'],
    ['Descuentos seguidos', 'El segundo se hace sobre lo que quedó.'],
    ['Cuotas', 'Cada cuota paga interés de lo que se debe y abona a la deuda.'],
    ['Comparar ofertas', 'Se compara lo que se paga en total o por unidad.']), [
    x('antes-del-iva', 'Un teclado cuesta **238** mil con el IVA del **19 %** incluido. Mueve hasta su precio **sin IVA**, en miles.', { final: 238, iva: 19, min: 150, max: 250, paso: 1 },
      '$238 \\div 1.19 = 200$ mil. Quitar el 19 % de 238 no sirve: el IVA se calculó sobre el precio sin IVA.', 'El precio sin IVA, multiplicado por 1.19, debe dar el total.'),
    x('un-solo-descuento', 'Una tienda descuenta **20 %** y, sobre lo que queda, otro **25 %**. Mueve el descuento **único** que equivale a los dos.', { a: 20, b: 25, max: 60 },
      'Queda $0.8 \\cdot 0.75 = 0.6$ del precio: el descuento es del 40 %.', 'Imagina que cuesta 100 y haz los descuentos uno tras otro.'),
    x('recibo-pago', 'Se compran **3** cuadernos de 8 mil y un morral de 76 mil. Hay **10 %** de descuento y después se agrega el IVA del **19 %**. Llena el recibo, en miles.', { et: ['subtotal', 'descuento', 'IVA', 'total a pagar'], metas: ['100', '10', '17.1', '107.1'], fichas: ['100', '10', '17.1', '107.1', '19', '109', '84'], mira: ['Suma los tres cuadernos y el morral.', 'Saca el 10 % del subtotal.', 'Se calcula sobre lo que queda después del descuento.', 'Suma el IVA a lo que quedó.'], trampas: { '2:19': 'El IVA se saca después del descuento, sobre 90.', '3:109': 'Sumaste y restaste porcentajes del subtotal.', '0:84': 'Son tres cuadernos, no uno.' }, ok: 'Descuento, IVA y total.' },
      'El subtotal es 100; quedan 90; el IVA es $0.19 \\cdot 90 = 17.1$ y se pagan 107.1 mil.', 'Sigue el orden del enunciado: primero el descuento y luego el IVA.'),
    x('oferta-mejor', 'Una camisa vale **60** mil. Toca **todas** las ofertas en que cada camisa sale **más barata** que con **40 % de descuento**.', { casos: [{ t: 'lleve 2 y pague 1', si: true }, { t: 'lleve 3 y pague 2', no: 'Son 120 mil por 3: cada una sale en 40.' }, { t: '20 % y, sobre lo que queda, 30 %', si: true }, { t: '20 mil menos en cada una', no: 'Cada una sale en 40, y con 40 % sale en 36.' }, { t: 'lleve 4 por 140 mil', si: true }], falta: 'Falta otra que sale en menos de 36 mil.', ok: 'Salen en 30, 33.6 y 35 mil.' },
      'Con 40 % sale en 36 mil. Las otras: 30, 40, 33.6, 40 y 35 mil.', 'Halla cuánto se paga por una sola camisa en cada oferta.'),
    x('cuota-partes', 'Se deben **600** mil al **2 % mensual** sobre lo que se debe. Cada mes se abonan **100** mil a la deuda, más el interés. Llena, en miles.', { et: ['interés del mes 1', 'cuota del mes 1', 'deuda que queda', 'interés del mes 2'], metas: ['12', '112', '500', '10'], fichas: ['12', '112', '500', '10', '488', '100', '14'], mira: ['Saca el 2 % de lo que se debe.', 'Suma el abono y el interés.', 'Solo el abono baja la deuda.', 'Saca el 2 % de lo que queda debiendo.'], trampas: { '2:488': 'El interés no baja la deuda.', '3:12': 'Ya se debe menos.', '1:100': 'Falta el interés.' }, ok: 'La deuda baja y el interés también.' },
      'Interés 12, cuota 112, quedan 500 y el interés siguiente es 10: la cuota va bajando.', 'Separa lo que es interés de lo que abona a la deuda.'),
    x('cuotas-justas', 'Una nevera vale **1 200** mil. A plazos se paga **10 % más**: **240** mil de inicial y cuotas de **90** mil. Mueve el número de cuotas.', { total: 1320, ini: 240, cuota: 90, max: 18 },
      '$1\\,200 \\cdot 1.1 = 1\\,320$; $1\\,320 - 240 = 1\\,080$ y $1\\,080 \\div 90 = 12$ cuotas.', 'Halla primero el total a plazos y quítale la cuota inicial.'),
    x('sube-cuota', 'Sube a la cantidad que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'Una cafetera de **80** mil tiene **35 %** de descuento. ¿Cuánto se **paga**, en miles?', r: 52, c: '80 \\cdot 0.65', e: { 28: 'Eso es lo que se descuenta.' } },
      { q: 'Se pagó **45** mil con **25 %** de descuento. ¿Cuánto **valía**, en miles?', r: 60, c: '45 \\div 0.75', e: { 56: 'El descuento se hizo sobre el precio inicial, no sobre 45.' } },
      { q: 'De contado vale **500** mil; a plazos, **6** cuotas de **95**. ¿Cuántos miles **más** se pagan?', r: 70, c: '6 \\cdot 95 - 500', e: { 94: 'Multiplica la cuota por 6.' } }] },
      '$80 \\cdot 0.65 = 52$; $45 \\div 0.75 = 60$; y $570 - 500 = 70$.', 'Para volver al precio de antes se divide entre la parte que se pagó.'),
    sol('Un televisor vale 900 mil sin IVA. Se agrega el 19 % y se paga en 10 cuotas iguales sin interés. ¿De cuánto es cada cuota?', ['El IVA es [[171]] mil', 'El total es $900 + 171 =$ [[1071]] mil', 'Cada cuota es de [[107.1]] mil'], ['190', '90', '1090'], '$900 \\cdot 1.19 = 1\\,071$ y $1\\,071 \\div 10 = 107.1$ mil.', 'Halla primero el total con IVA.'),
    err('Un precio con IVA del 19 % es de 119 mil. Se quiere el precio sin IVA.', ['El precio sin IVA es el 100 %', 'Con IVA es el 119 %', 'Se quita el 19 % de 119: queda $96.39$ mil'], 2, ['Se divide: $119 \\div 1.19 = 100$ mil', 'Se multiplica: $119 \\cdot 1.19 = 141.61$ mil', 'Se restan 19 %: queda 119 mil'], 'El 19 % se calculó sobre el precio sin IVA; por eso se divide entre 1.19.', '¿Sobre qué cantidad se calculó el IVA?'),
    opc('Un artículo sube 20 % y después tiene un descuento del 20 %. Frente al precio inicial, al final cuesta:', ['Lo mismo', '4 % más', '40 % menos', '4 % menos'], 3, '$1.2 \\cdot 0.8 = 0.96$: un 4 % menos.', 'Prueba con un artículo de 100.'),
  ]);

  return mundo('icf-ma-finanzas', 'Dinero y Créditos', 'matematicas', [l1, l2], [
    ['icf-ma-finanzas-1', 'El compuesto multiplica cada año por lo mismo.', play('dos-bancos', 'Toca el primer año en que el ahorro llega a la meta', { rounds: [{ title: 'Ahorro', items: [{ kind: 'comp', rate: 50, goal: 5 }] }] }, '$1.5^3 = 3.375$ y $1.5^4 = 5.0625$: pasa de 5 en el año 4.', { hint: 'Multiplica por 1.5 año tras año desde 1.' })],
    ['icf-ma-finanzas-1', 'Para alcanzar al compuesto, la tasa simple debe ser mayor.', play('alcancias-gemelas', 'Elige la tasa simple que llena la alcancía igual que el compuesto', { tol: 0.06, max: 40, rounds: [{ C: 1000, r: 20, n: 2 }] }, '$1.2^2 = 1.44$: 44 % en dos años, es decir, 22 % simple por año.', { hint: 'Halla cuánto creció en total el compuesto y repártelo.' })],
    ['icf-ma-finanzas-1', 'La tasa y el tiempo van en el mismo periodo.', opc('Se invierten 400 mil al 2 % mensual simple durante un año y medio. El interés es de:', ['12 mil', '8 mil', '144 mil', '96 mil'], 2, '18 meses por 8 mil: 144 mil.', 'Pasa el tiempo a meses.')],
    ['icf-ma-finanzas-2', 'Los cambios seguidos se multiplican.', play('cadena-cambios', 'Pon dos sellos para que el precio cambie lo que se pide', { stamps: [10, 20, -10, -20, -50], rounds: [{ goal: 0.88, text: 'El precio final debe ser el 88 % del inicial' }] }, '$1.1 \\cdot 0.8 = 0.88$.', { hint: 'Busca dos factores que multiplicados den 0.88.' })],
    ['icf-ma-finanzas-2', 'El cambio se mide sobre el valor de antes.', play('porcentaje-cambio', 'Fija en qué porcentaje cambió la cuota', { rounds: [{ from: 80, to: 92, unit: 'mil' }] }, 'Subió 12 sobre 80: 15 %.', { hint: 'Divide lo que cambió entre lo que valía antes.' })],
    ['icf-ma-finanzas-2', 'El precio de antes se halla dividiendo.', opc('Con un descuento del 30 %, unos zapatos quedaron en 84 mil. Antes costaban:', ['120 mil', '109.2 mil', '114 mil', '58.8 mil'], 0, '$84 \\div 0.7 = 120$ mil.', '¿Qué porcentaje del precio son los 84 mil?')],
  ]);
})());
;
//#archivo js/courses/preicfes-ma-curvas.js
// Preicfes · Matemáticas · mundo 10 «Funciones que Curvan» (spec 2026-11-25-preicfes-estructura). Números y contextos propios.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, sol, err, opc, guion } = ICF;

  const l1 = leccion('icf-ma-curvas-1', 'Cuadráticas: trayectorias y máximos', guion(
    ['La parábola', 'Una función con $x^2$ dibuja una curva simétrica.'],
    ['El vértice', 'Está a mitad de camino entre dos puntos de igual altura.'],
    ['Los ceros', 'Donde la curva toca el eje x: ahí la función vale 0.'],
    ['Máximos', 'Si abre hacia abajo, el vértice es el punto más alto.']), [
    x('vertice-parabola', 'Un balón sale del suelo en **2 m** y cae en **14 m**. Mueve hasta la distancia en que llega **más alto**.', { r1: 2, r2: 14, h: 9, max: 18, et: 'distancia (m)' },
      'La parábola es simétrica: el punto más alto está en $\\tfrac{2 + 14}{2} = 8$ m.', 'Sale y cae a la misma altura: busca el punto que está a igual distancia de los dos.'),
    x('ancho-maximo', 'Con **24 m** de cerca se hace un corral contra un muro, que sirve de cuarto lado. Mueve el lado **perpendicular al muro** que da la **mayor área**.', { total: 24, muro: true },
      'El área es $x(24 - 2x)$: vale 0 en 0 y en 12, y es mayor en $x = 6$ (72 m²).', 'Busca los lados que dan área 0 y piensa en la simetría.'),
    x('raices-parabola', 'Mueve los dos puntos donde $y = x^2 - 2x - 8$ corta el **eje x**.', { b: -2, c: -8, r: [-2, 4], lo: -6, hi: 6 },
      '$x^2 - 2x - 8 = (x - 4)(x + 2)$: vale 0 en $-2$ y en 4.', 'Busca dos números que multiplicados den $-8$ y sumados $-2$.'),
    x('lee-parabola', 'La altura de una pelota es $h = -5t^2 + 20t + 25$ (metros, segundos). Completa.', { et: ['altura al salir', 'instante más alto', 'altura máxima', 'instante en que cae'], metas: ['25 m', '2 s', '45 m', '5 s'], fichas: ['25 m', '2 s', '45 m', '5 s', '20 m', '4 s', '40 m'], mira: ['Reemplaza $t = 0$.', 'En 0 y en 4 tiene la misma altura: ¿qué está en medio?', 'Reemplaza el instante más alto.', 'Busca cuándo la altura es 0.'], trampas: { '1:4 s': 'A los 4 s vuelve a la altura de salida.', '2:20 m': 'Ese es el número que acompaña a t.' }, ok: 'Sale, sube, baja y cae.' },
      'En 0, 25 m; en $t = 2$, $-20 + 40 + 25 = 45$ m; y en $t = 5$ vale 0.', 'Reemplaza los instantes y usa la simetría.'),
    x('abre-arriba', '¿Cada parábola tiene **máximo** o **mínimo**?', { et: ['y = 3x² − 1', 'y = −x² + 8x', 'y = 5 − 2x²', 'y = (x − 4)²'], metas: ['mínimo', 'máximo', 'máximo', 'mínimo'], fichas: ['mínimo', 'máximo', 'máximo', 'mínimo', 'máximo', 'mínimo'], mira: ['Mira el signo del que acompaña a x².', 'Mira el signo del que acompaña a x².', 'El término con x² va de segundo: mira su signo.', 'Al desarrollar, x² queda positivo.'], ok: 'Positivo abre arriba; negativo, abajo.' },
      'Con $x^2$ positivo abre hacia arriba y tiene mínimo; con negativo, máximo.', 'Busca el número que multiplica a x² y mira su signo.'),
    x('punto-en-curva', 'Toca **todos** los puntos por los que pasa $y = x^2 - 3x$.', { casos: [{ t: '(3, 0)', si: true }, { t: '(2, 2)', no: 'Con 2 da 4 − 6 = −2.' }, { t: '(−1, 4)', si: true }, { t: '(−2, −2)', no: 'Con −2 da 4 + 6 = 10.' }, { t: '(5, 10)', si: true }], falta: 'Falta otro: reemplaza cada x y compara.', ok: 'Los tres cumplen la ecuación.' },
      '$9 - 9 = 0$, $1 + 3 = 4$ y $25 - 15 = 10$.', 'Reemplaza la primera coordenada y mira si sale la segunda.'),
    x('sube-parabola', 'Sube al número que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'La ganancia es $g = -x^2 + 16x$ (miles). ¿Cuál es la ganancia **máxima**?', r: 64, c: '8 \\cdot 8', e: { 8: 'Esa es la cantidad que la produce.', 16: 'Ahí la ganancia es 0.' } },
      { q: 'Dos números suman **12**. ¿Cuál es el **mayor** producto posible?', r: 36, c: '6 \\cdot 6', e: { 12: 'Esa es la suma.' } },
      { q: '¿Cuánto vale $y = 2x^2 - 6$ en $x = -4$?', r: 26, c: '2 \\cdot 16 - 6', e: { 38: 'Los 6 se restan.' } }] },
      'En $x = 8$ hay 64; $6 \\cdot 6 = 36$; y $32 - 6 = 26$.', 'El máximo está a mitad de camino entre los dos ceros.'),
    sol('Se venden entradas: con precio $p$ (miles) llegan $60 - 2p$ personas. ¿Con qué precio se recibe más?', ['El ingreso es $p(60 - 2p)$: vale 0 con $p = 0$ y con $p =$ [[30]]', 'El máximo está en la mitad: $p =$ [[15]] mil', 'Llegan [[30 personas]]'], ['60', '20', '45 personas'], '$15 \\cdot 30 = 450$ mil, el mayor ingreso.', 'Halla los precios con ingreso 0 y busca la mitad.'),
    err('Alguien busca el punto más alto de $y = -x^2 + 10x$.', ['Los ceros están en $x = 0$ y $x = 10$', 'El eje está en $x = 5$', 'La altura máxima es 5'], 2, ['La altura máxima es $-25 + 50 = 25$', 'La altura máxima es 10', 'La altura máxima es $0$'], '5 es dónde ocurre; la altura se halla reemplazando.', '¿Ese número es una x o una y?'),
    opc('La trayectoria de un chorro es $y = -x^2 + 6x$. El chorro alcanza su altura máxima en:', ['$x = 3$ y la altura es 9', '$x = 6$ y la altura es 0', '$x = 3$ y la altura es 6', '$x = 9$ y la altura es 3'], 0, 'Los ceros son 0 y 6: el eje es 3 y $-9 + 18 = 9$.', 'Busca la mitad entre los dos cortes.'),
  ]);

  const l2 = leccion('icf-ma-curvas-2', 'Exponenciales y logarítmicas', guion(
    ['Multiplicar siempre por lo mismo', '$y = C \\cdot k^x$: en cada paso se multiplica por $k$.'],
    ['Crece o baja', 'Con base mayor que 1 crece; entre 0 y 1, baja sin llegar a 0.'],
    ['El logaritmo', 'Pregunta a qué exponente hay que elevar.'],
    ['Escalas', 'En una escala logarítmica cada paso es multiplicar.']), [
    x('veces-factor', 'Un cultivo tiene **5** bacterias y se **duplica** cada hora. Mueve las horas hasta tener **160**.', { C: 5, k: 2, meta: 160, max: 10, et: 'horas' },
      'Debe multiplicarse por $160 \\div 5 = 32 = 2^5$: 5 horas.', 'Divide la meta entre lo que había y mira qué potencia de 2 es.'),
    x('tabla-exponencial', 'La función es $y = 3 \\cdot 2^x$. Completa la tabla.', { et: ['x = 0', 'x = 1', 'x = 3', 'x = −1'], metas: ['3', '6', '24', '1.5'], fichas: ['3', '6', '24', '1.5', '0', '18', '−6'], mira: ['Todo número (no cero) a la cero es 1.', 'Multiplica por 2 una vez.', 'Multiplica por 2 tres veces.', 'Un exponente negativo divide.'], trampas: { '0:0': '$2^0$ es 1, no 0.', '2:18': '$2^3$ es 8, no 6.', '3:−6': 'El exponente negativo no cambia el signo: divide.' }, ok: 'Por 2 en cada paso.' },
      '$3 \\cdot 1$, $3 \\cdot 2$, $3 \\cdot 8$ y $3 \\div 2$.', 'Halla primero la potencia de 2 y después multiplica por 3.'),
    x('crece-como', '¿Cada tabla crece de forma **lineal** o **exponencial**?', { et: ['4, 8, 12, 16', '4, 8, 16, 32', '100, 50, 25, 12.5', '100, 80, 60, 40'], metas: ['lineal', 'exponencial', 'exponencial', 'lineal'], fichas: ['lineal', 'exponencial', 'exponencial', 'lineal', 'lineal', 'exponencial'], mira: ['Resta los seguidos.', 'Divide los seguidos.', 'Cada uno es la mitad del anterior.', 'Cada uno es 20 menos que el anterior.'], ok: 'Sumar lo mismo o multiplicar por lo mismo.' },
      'Con diferencia fija es lineal; con razón fija, exponencial, aunque baje.', 'Prueba restando y dividiendo términos seguidos.'),
    x('log-es', 'Pon cada logaritmo.', { et: ['log₂ 16', 'log₁₀ 1 000 000', 'log₅ 25', 'log₃ 1'], metas: ['4', '6', '2', '0'], fichas: ['3', '6', '2', '0', '4', '5', '1'], mira: ['¿2 a qué potencia da 16?', 'Cuenta los ceros.', '¿5 a qué potencia da 25?', '¿3 a qué potencia da 1?'], trampas: { '0:3': '$2^3$ es 8.', '2:5': 'Dividiste: se busca el exponente.', '3:1': '$3^1$ es 3.' }, ok: 'El exponente que falta.' },
      '$2^4 = 16$, $10^6$, $5^2 = 25$ y $3^0 = 1$.', 'Pregunta a qué exponente hay que elevar la base.'),
    x('sube-o-baja-base', 'Al aumentar x, ¿cada función **crece** o **baja**?', { et: ['y = 1.04ˣ', 'y = 0.9ˣ', 'y = 5 · (1/2)ˣ', 'y = 2 · 3ˣ'], metas: ['crece', 'baja', 'baja', 'crece'], fichas: ['crece', 'baja', 'baja', 'crece', 'crece', 'baja'], mira: ['Compara la base con 1.', 'Compara la base con 1.', 'La base es un medio.', 'La base es 3.'], ok: 'Se compara la base con 1.' },
      'Con base mayor que 1 crece; con base entre 0 y 1 baja.', 'Mira el número que está elevado, no el que multiplica.'),
    x('igual-potencia', 'Toca **todas** las expresiones iguales a $2^6$.', { casos: [{ t: '4³', si: true }, { t: '2³ + 2³', no: 'Eso es 8 + 8 = 16.' }, { t: '2² · 2⁴', si: true }, { t: '2² · 2³', no: 'Los exponentes se suman: da 2⁵.' }, { t: '8²', si: true }], falta: 'Falta otra: escribe la base como potencia de 2.', ok: 'Todas valen 64.' },
      'Como $2^6 = 64$, sirven $4^3$, $2^2 \\cdot 2^4$ y $8^2$.', 'Calcula $2^6$ y compara con él cada expresión.'),
    x('sube-logaritmo', 'Sube al número que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'Un medicamento de **80 mg** baja a la **mitad** cada 4 horas. ¿Cuántas **horas** pasan hasta que quedan **5 mg**?', r: 16, c: '4 \\cdot 4', e: { 4: 'Son 4 mitades, de 4 horas cada una.' } },
      { q: '¿Cuánto vale $2^x$ si $x = \\log_2 13$?', r: 13, c: '2^{\\log_2 13}', e: {} },
      { q: 'Un sismo de magnitud **7** mueve el suelo $10^2$ veces lo que uno de **5**. ¿Cuánto vale $\\log_{10} 100 + \\log_{10} 1\\,000$?', r: 5, c: '2 + 3', e: { 6: 'Los exponentes se suman.' } }] },
      'Cuatro mitades de 4 horas: 16; el logaritmo deshace la potencia: 13; y $2 + 3 = 5$.', 'Cuenta cuántas veces se multiplica o se divide.'),
    sol('Un carro de 40 millones pierde cada año el 10 % de su valor. ¿Cuánto vale a los 2 años?', ['Cada año queda el [[90]] %', 'Al año 1 vale [[36]] millones', 'Al año 2 vale [[32.4]] millones'], ['10', '32', '30'], '$40 \\cdot 0.9^2 = 32.4$ millones.', 'El segundo 10 % se saca de lo que quedó.'),
    err('Alguien resuelve $3^x = 81$.', ['Se escribe 81 como potencia de 3', '$81 = 3^4$', 'Entonces $x = 81 \\div 3 = 27$'], 2, ['Entonces $x = 4$', 'Entonces $x = 3$', 'Entonces $x = 78$'], 'Si las bases son iguales, los exponentes son iguales: $x = 4$.', 'Compara los exponentes de las dos potencias.'),
    opc('Una población se triplica cada año y hoy hay 20. La expresión que da la población a los $t$ años es:', ['$20 + 3t$', '$20 \\cdot 3t$', '$3 \\cdot 20^t$', '$20 \\cdot 3^t$'], 3, 'Se empieza en 20 y se multiplica por 3 una vez cada año.', 'Prueba con $t = 1$ y $t = 2$.'),
  ]);

  const l3 = leccion('icf-ma-curvas-3', 'Trigonométricas y periódicas', guion(
    ['Periódica', 'Se repite igual cada cierto tiempo: ese tiempo es el periodo.'],
    ['Línea media', 'Está a mitad de camino entre el máximo y el mínimo.'],
    ['Amplitud', 'Es la distancia de la línea media al máximo.'],
    ['Seno y giro', 'El seno da la altura de un punto que gira.']), [
    x('amplitud-onda', 'La marea sube hasta **11 m** y baja hasta **3 m**. Mueve la **línea media** y la **amplitud**.', { min: 3, max: 11, hi: 12 },
      'La media es $\\tfrac{11 + 3}{2} = 7$ y la amplitud, $11 - 7 = 4$.', 'Primero busca el punto que está a igual distancia del máximo y del mínimo.'),
    x('periodo-onda', 'Una rueda da **6** vueltas en **72 s**. Mueve su **periodo**.', { n: 6, total: 72, max: 24, u: 's' },
      'Se reparten los segundos entre las vueltas: $72 \\div 6 = 12$ s.', 'El periodo es lo que tarda una sola vuelta.'),
    x('lee-onda', 'La temperatura es $T = 18 + 5\\operatorname{sen}(\\ldots)$, con periodo de 24 h. Completa.', { et: ['línea media', 'amplitud', 'temperatura máxima', 'temperatura mínima'], metas: ['18', '5', '23', '13'], fichas: ['18', '5', '23', '13', '24', '10', '0'], mira: ['Es el valor del centro.', 'Es lo que multiplica al seno.', 'El seno llega a 1.', 'El seno llega a −1.'], trampas: { '1:10': 'De mínimo a máximo hay 10: la amplitud es la mitad.', '2:24': 'Ese es el periodo.' }, ok: 'Centro, más y menos la amplitud.' },
      'El seno va de $-1$ a 1: de $18 - 5 = 13$ a $18 + 5 = 23$.', 'Recuerda entre qué valores se mueve el seno.'),
    x('en-que-momento', 'Un fenómeno con periodo de **8 h** tuvo un máximo a las **3**. Pon el momento de cada uno.', { et: ['próximo máximo', 'primer mínimo después de las 3', 'segundo máximo después', 'máximo anterior (la víspera)'], metas: ['11', '7', '19', '19 h ayer'], fichas: ['11', '7', '19', '19 h ayer', '8', '5', '24'], mira: ['Suma un periodo.', 'El mínimo está a medio periodo.', 'Suma dos periodos.', 'Resta un periodo a las 3.'], trampas: { '1:5': 'Medio periodo son 4 horas.', '0:8': 'Se suma el periodo a la hora del máximo.' }, ok: 'Periodos y medios periodos.' },
      '$3 + 8 = 11$, $3 + 4 = 7$, $3 + 16 = 19$ y $3 - 8$ son las 19 h de ayer.', 'Recuerda que de máximo a mínimo hay medio periodo.'),
    x('altura-rueda', 'La rueda tiene radio **10 m** y su centro está a **12 m**. Gira la cabina hasta que esté, por **primera** vez, a **17 m**.', { r: 10, c: 12, y: 17, g: 30, max: 180 },
      'Falta subir 5 de 10: $\\operatorname{sen}\\theta = 0.5$, es decir, 30°.', 'Compara lo que sube sobre el centro con el radio.'),
    x('es-periodica', 'Toca **todas** las situaciones **periódicas**.', { casos: [{ t: 'altura de una cabina de noria', si: true }, { t: 'altura de un niño al crecer', no: 'Crece, pero no vuelve a repetirse.' }, { t: 'hora del amanecer en un año y otro', si: true }, { t: 'dinero que se va gastando', no: 'Baja sin repetir su recorrido.' }, { t: 'posición de un péndulo', si: true }], falta: 'Falta otra que se repite igual.', ok: 'Se repiten cada cierto tiempo.' },
      'La noria, el amanecer de cada año y el péndulo se repiten.', 'Pregunta si, pasado un tiempo, vuelve a hacer lo mismo.'),
    x('sube-onda', 'Sube al número que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'Una onda va de **7** a **31**. ¿Cuál es su **amplitud**?', r: 12, c: '24 \\div 2', e: { 24: 'Eso es del mínimo al máximo.', 19: 'Esa es la línea media.' } },
      { q: 'Un faro da **5** destellos en **60 s**. ¿Cuál es su **periodo** en segundos?', r: 12, c: '60 \\div 5', e: { 5: 'Esos son los destellos.' } },
      { q: '¿Cuál es el **máximo** de $y = 20 + 15\\cos x$?', r: 35, c: '20 + 15', e: { 20: 'Esa es la línea media.', 15: 'Esa es la amplitud.' } }] },
      '$24 \\div 2 = 12$; $60 \\div 5 = 12$; y $20 + 15 = 35$.', 'Recuerda que el coseno, como el seno, va de $-1$ a 1.'),
    sol('El nivel de un tanque va de 4 m a 16 m y se repite cada 6 h. Escribe sus medidas.', ['La línea media es [[10]] m', 'La amplitud es [[6]] m', 'En un día se repite [[4 veces]]'], ['12', '20', '3 veces'], '$\\tfrac{4 + 16}{2} = 10$, $16 - 10 = 6$ y $24 \\div 6 = 4$.', 'Busca primero el centro.'),
    err('Alguien lee una onda que va de 2 a 8 con periodo 5.', ['La línea media es 5', 'La amplitud es $8 - 2 = 6$', 'Un máximo se repite cada 5'], 1, ['La amplitud es $8 - 5 = 3$', 'La amplitud es 8', 'La amplitud es 5'], 'La amplitud va de la línea media al máximo: 3.', '¿Desde dónde se mide la amplitud?'),
    opc('El seno de un ángulo puede valer:', ['2', '0.8', '−1.5', '10'], 1, 'El seno va de $-1$ a 1: solo 0.8 está ahí.', 'Piensa en la altura de un punto en un círculo de radio 1.'),
  ]);

  const l4 = leccion('icf-ma-curvas-4', 'Dominio, rango y cortes', guion(
    ['Función', 'A cada entrada le toca una sola salida.'],
    ['Dominio', 'Las entradas que se pueden usar: no se divide entre 0 ni se saca raíz cuadrada de un negativo.'],
    ['Rango', 'Las salidas que sí aparecen.'],
    ['Cortes', 'Con el eje y, $x = 0$; con el eje x, $y = 0$.']), [
    x('rango-ventana', 'La curva va de un extremo al otro. Mueve el piso y el techo hasta su **rango**.', { f: t => t * t - 2, dom: [-1, 3], win: [-2, 4, -4, 8], lo: -2, hi: 7 },
      'El punto más bajo está en $-2$ (en el vértice) y el más alto, en 7.', 'Recorre la curva y busca el punto más bajo y el más alto, no solo los extremos.'),
    x('corte-ejes', 'Mueve los cortes de $2x + 3y = 24$ con los ejes.', { a: 2, b: 3, c: 24, max: 14 },
      'Con $y = 0$, $x = 12$; con $x = 0$, $y = 8$.', 'Piensa cuánto vale la otra coordenada sobre un eje.'),
    x('dominio-valores', 'Toca **todos** los valores que **no** se pueden usar en $\\dfrac{\\sqrt{x - 2}}{x - 5}$.', { casos: [{ t: 'x = 0', si: true }, { t: 'x = 2', no: 'La raíz de 0 es 0: sí se puede.' }, { t: 'x = 5', si: true }, { t: 'x = 6', no: 'Da raíz de 4 entre 1: sí se puede.' }, { t: 'x = −3', si: true }], falta: 'Falta otro: mira la raíz y también el denominador.', ok: 'Raíz de negativo o división entre 0.' },
      'Con 0 y $-3$ la raíz es de un negativo; con 5 se divide entre 0.', 'Reemplaza cada valor y mira la raíz y el denominador.'),
    x('es-funcion', 'Toca **todas** las listas de parejas (entrada, salida) que **sí** son una función.', { casos: [{ t: '(1, 4), (2, 4), (3, 4)', si: true }, { t: '(1, 2), (1, 3), (2, 5)', no: 'La entrada 1 tiene dos salidas.' }, { t: '(0, 7), (5, 1), (9, 0)', si: true }, { t: '(4, 2), (4, −2)', no: 'La entrada 4 tiene dos salidas.' }, { t: '(−1, 1), (1, 1)', si: true }], falta: 'Falta otra: dos entradas sí pueden dar la misma salida.', ok: 'Una sola salida por entrada.' },
      'Repetir salidas está permitido; repetir una entrada con salidas distintas, no.', 'Mira si alguna entrada aparece con dos salidas.'),
    x('lee-cortes', 'Para $y = x^2 - 9$, completa.', { et: ['corte con el eje y', 'corte izquierdo con x', 'corte derecho con x', 'menor valor de y'], metas: ['−9', '−3', '3', '−9'], fichas: ['−9', '−3', '3', '−9', '9', '0', '−6'], mira: ['Reemplaza $x = 0$.', 'Busca dónde vale 0.', 'Busca dónde vale 0.', 'El cuadrado es, por lo menos, 0.'], trampas: { '0:0': 'Ese es el valor de x.', '2:9': 'Con 9 da 72.' }, ok: 'Ejes y mínimo.' },
      'En $x = 0$ vale $-9$; vale 0 en $-3$ y 3; y su mínimo es $-9$.', 'Para cada corte, una de las coordenadas es 0.'),
    x('contexto-dominio', 'Pon el **dominio** que tiene sentido en cada caso.', { et: ['precio según personas', 'bus de 40 puestos', 'hora de un día', 'lado de un cuadrado'], metas: ['0, 1, 2, 3…', '0, 1, …, 40', 'de 0 a 24', 'más de 0'], fichas: ['0, 1, 2, 3…', '0, 1, …, 40', 'de 0 a 24', 'más de 0', 'todos', 'menos de 0'], mira: ['No hay media persona.', 'Hay un tope de puestos.', 'El tiempo no va a saltos.', 'Puede medir 2.5, pero no 0.'], trampas: { '0:todos': 'No hay menos tres personas.', '2:0, 1, …, 40': 'Un día tiene 24 horas.', '3:todos': 'Un lado no puede ser negativo.' }, ok: 'El contexto manda.' },
      'Las personas se cuentan, el bus tiene tope, el día va de 0 a 24 y el lado es positivo.', 'Piensa qué números tendrían sentido en la vida real.'),
    x('sube-funcion', 'Sube al número que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'La entrada **más pequeña** que se puede usar en $\\sqrt{3x - 36}$.', r: 12, c: '36 \\div 3', e: { 36: 'Con 36 la raíz es de 72: hay menores que sirven.' } },
      { q: 'Si $f(x) = x^2 + 5$, ¿cuánto vale $f(-6)$?', r: 41, c: '36 + 5', e: { 31: 'El cuadrado de −6 es positivo y se suma 5.' } },
      { q: '¿Con qué **número** se corta el eje y en $y = 4(x - 2)^2 + 7$?', r: 23, c: '4 \\cdot 4 + 7', e: { 7: 'Ese es el valor del vértice.' } }] },
      '$36 \\div 3 = 12$; $36 + 5 = 41$; y con $x = 0$, $16 + 7 = 23$.', 'En el eje y la x vale 0; dentro de la raíz no puede haber negativos.'),
    sol('Analiza $f(x) = \\dfrac{12}{x - 4}$.', ['No se puede usar $x =$ [[4]]', 'Corta el eje y en [[−3]]', 'Con el eje x: [[no corta]]'], ['0', '3', 'corta en 12'], '$12 \\div (-4) = -3$; y 12 entre algo nunca da 0.', 'Reemplaza 0 para el eje y; para el eje x pregunta si puede dar 0.'),
    err('Alguien busca el dominio de $\\sqrt{10 - x}$.', ['La raíz cuadrada necesita un número que no sea negativo', 'Entonces $10 - x \\geq 0$', 'Por eso $x \\geq 10$'], 2, ['Por eso $x \\leq 10$', 'Por eso $x = 10$', 'Por eso x puede ser cualquiera'], 'Con 11 la raíz sería de $-1$: sirven los números hasta 10.', 'Prueba con 11 y con 9.'),
    opc('El rango de $y = x^2 + 3$, con x cualquier número real, es:', ['Todos los reales', 'Los reales mayores que 0', 'Los reales mayores o iguales a 3', 'Los reales menores o iguales a 3'], 2, 'El cuadrado es por lo menos 0: y es por lo menos 3, y llega a 3 con $x = 0$.', '¿Cuál es el menor valor que puede tomar el cuadrado?'),
  ]);

  return mundo('icf-ma-curvas', 'Funciones que Curvan', 'matematicas', [l1, l2, l3, l4], [
    ['icf-ma-curvas-1', 'El vértice y la abertura dan la parábola.', play('mueve-parabola', 'Pon el **vértice** y la **abertura** de la ecuación', { rounds: [{ a: -1, b: 4, c: -1 }] }, 'El eje está en 2 y la altura es $-4 + 8 - 1 = 3$; abre hacia abajo.', { hint: 'Busca el eje y reemplaza para hallar la altura.' })],
    ['icf-ma-curvas-1', 'El vértice es donde da la vuelta.', play('apunta-chorro', 'Toca el punto donde el chorro **da la vuelta** y lánzalo', { rounds: [{ title: 'El chorro', items: [{ a: -1, h: 2, k: 5, std: true }] }] }, 'El eje está en 2 y ahí la altura es 5.', { hint: 'Halla el eje y reemplaza en la ecuación.' })],
    ['icf-ma-curvas-1', 'El máximo está a mitad de camino entre los ceros.', opc('El área de un rectángulo de perímetro 40 y lado $x$ es $x(20 - x)$. El área máxima es:', ['20', '400', '10', '100'], 3, 'Los ceros son 0 y 20; en 10 hay $10 \\cdot 10 = 100$.', 'Busca el lado que está entre los dos que dan área 0.')],
    ['icf-ma-curvas-2', 'Duplicar hacia adelante es partir hacia atrás.', play('lirios-laguna', 'Los lirios se duplican cada día. Retrocede hasta el día que te piden', { rounds: [{ title: 'La laguna', items: [{ full: 10, ask: 'eighth' }] }] }, 'Un octavo son tres mitades: 3 días antes, el 7.', { hint: 'Cada día hacia atrás es la mitad.' })],
    ['icf-ma-curvas-2', 'Multiplicar potencias es sumar exponentes.', play('regla-de-calculo', 'Multiplica **sumando distancias** en la regla', { rounds: [{ title: 'Potencias de 3', items: [{ base: 3, a: 9, b: 27 }] }] }, '$3^2 \\cdot 3^3 = 3^5 = 243$.', { hint: 'Escribe cada número como potencia de 3.' })],
    ['icf-ma-curvas-2', 'El logaritmo es un exponente.', opc('Si $\\log_2 x = 5$, entonces $x$ vale:', ['10', '32', '25', '7'], 1, '$2^5 = 32$.  El logaritmo es el exponente.', 'Escríbelo como potencia.')],
    ['icf-ma-curvas-3', 'Amplitud, repeticiones y línea media.', play('sintoniza-onda', 'Sintoniza tu onda con la onda fantasma', { rounds: [{ fn: 'sen', target: { a: 2, b: 2, cq: 0, d: 1 }, knobs: ['a', 'b', 'd'] }] }, 'Amplitud 2, dos repeticiones y línea media 1.', { hint: 'Empieza por la línea media y sigue con la altura.' })],
    ['icf-ma-curvas-3', 'El seno es la altura; el coseno, el avance.', play('noria', 'Gira la noria hasta un ángulo que cumpla la condición', { rounds: [{ prompt: 'Seno positivo y coseno negativo', sen: '+', cos: '-' }] }, 'Arriba y a la izquierda: entre 90° y 180°.', { hint: 'El seno es la altura y el coseno, qué tan a la derecha está.' })],
    ['icf-ma-curvas-3', 'De mínimo a máximo hay dos amplitudes.', opc('Una onda tiene línea media 30 y amplitud 12. Sus valores van:', ['De 18 a 42', 'De 12 a 30', 'De 0 a 42', 'De 24 a 36'], 0, '$30 - 12 = 18$ y $30 + 12 = 42$.', 'La amplitud se suma y se resta al centro.')],
    ['icf-ma-curvas-4', 'En el eje x la función vale 0.', play('donde-cae', 'Pon un balde donde **cae el agua** (solo adelante de la boquilla) y abre la llave', { rounds: [{ title: 'El corte', items: [{ eq: '-x^2 + 3x + 10 = 0', roots: [5, -2] }] }] }, '$-x^2 + 3x + 10 = -(x - 5)(x + 2)$: cae en 5.', { hint: 'Busca dos números con producto −10 y suma 3.' })],
    ['icf-ma-curvas-4', 'En un corte, las dos funciones valen lo mismo.', play('corte-parabola-recta', 'Arrastra la recta hasta que pase por el corte marcado', { rounds: [{ a: 1, m: 2, x0: 3 }] }, 'En $x = 3$ la parábola vale 9: $9 = 6 + n$ y $n = 3$.', { hint: 'En el corte, la recta y la parábola tienen la misma altura.' })],
    ['icf-ma-curvas-4', 'No se divide entre 0.', opc('El dominio de $f(x) = \\dfrac{x + 1}{x^2 - 16}$ son todos los reales, excepto:', ['$-1$', '16', '4 y $-4$', 'Solo 4'], 2, '$x^2 = 16$ con 4 y con $-4$: ahí se divide entre 0.', 'Busca todos los valores que hacen 0 el denominador.')],
  ]);
})());
;
//#archivo js/courses/preicfes-ma-espacio.js
// Preicfes · Matemáticas · mundo 11 «Movimientos y Vistas» (spec 2026-11-25-preicfes-estructura). Números y contextos propios.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, sol, err, opc, guion } = ICF;

  const l1 = leccion('icf-ma-espacio-1', 'Traslación, rotación, reflexión y homotecia', guion(
    ['Trasladar', 'Todos los puntos se mueven lo mismo.'],
    ['Reflejar', 'La imagen queda igual de lejos de la línea, al otro lado.'],
    ['Rotar', 'Cada punto gira sin cambiar su distancia al centro.'],
    ['Homotecia', 'Las distancias al centro se multiplican por el factor.']), [
    x('traslada-punto', 'La figura se traslada **5 a la derecha** y **3 hacia abajo**. Arrastra el punto a donde queda **A**.', { A: [-3, 2], otros: [[-1, 2], [-3, 5]], v: [5, -3] },
      'A $(-3, 2)$ pasa a $(-3 + 5, 2 - 3) = (2, -1)$.', 'Suma el movimiento de lado a la x y el de arriba o abajo a la y.'),
    x('refleja-punto', 'La figura se refleja en el **eje y**, la línea resaltada. Arrastra el punto a donde queda **A**.', { A: [4, 3], otros: [[1, 3], [4, -1]], eje: 'y' },
      'Queda a la misma altura y a 4 del eje, del otro lado: $(-4, 3)$.', 'Cuenta cuántos cuadros separan a A de la línea.'),
    x('rota-punto', 'La figura gira **90° contra el reloj** alrededor del punto resaltado. Arrastra el punto a donde queda **A**.', { A: [4, 1], otros: [[2, 1], [4, 4]], g: 90 },
      'Al girar un cuarto de vuelta, $(4, 1)$ pasa a $(-1, 4)$.', 'Lo que estaba a la derecha pasa arriba; lo de arriba, a la izquierda.'),
    x('homotecia-punto', 'Homotecia con centro en el punto resaltado y **factor 3**. Arrastra el punto a donde queda **A**.', { A: [2, -1], otros: [[1, -1], [1, 1]], k: 3 },
      'Las coordenadas se multiplican por 3: $(6, -3)$.', 'La imagen está en la misma recta que pasa por el centro y por A.'),
    x('que-movimiento', '¿Qué **movimiento** lleva el primer punto al segundo? Las reflexiones son en un eje; los giros y la homotecia, alrededor del origen. Usa cada movimiento una sola vez.', { et: ['(3, 1) → (−3, 1)', '(3, 1) → (5, 4)', '(3, 1) → (−3, −1)', '(3, 1) → (6, 2)'], metas: ['reflexión', 'traslación', 'media vuelta', 'homotecia'], fichas: ['reflexión', 'traslación', 'media vuelta', 'homotecia', 'cuarto de vuelta'], mira: ['Solo cambió el signo de una coordenada.', 'A cada coordenada se le sumó algo.', 'Cambiaron los dos signos y sigue a igual distancia.', 'Las dos se multiplicaron por lo mismo.'], trampas: { '0:media vuelta': 'En una media vuelta cambian los dos signos.', '2:reflexión': 'En una reflexión en un eje cambia un solo signo.' }, ok: 'Cambiar un signo, sumar, cambiar dos y multiplicar.' },
      'Un signo: reflexión; sumar: traslación; los dos signos: media vuelta; por 2: homotecia.', 'Compara cada coordenada antes y después del movimiento.'),
    x('que-se-conserva', 'Toca **todo** lo que **siempre** se conserva en una homotecia de factor 2.', { casos: [{ t: 'los ángulos', si: true }, { t: 'el área', no: 'El área se multiplica por 4.' }, { t: 'la forma', si: true }, { t: 'la longitud de los lados', no: 'Los lados se duplican.' }, { t: 'que los lados paralelos sigan paralelos', si: true }], falta: 'Falta otra: cambia el tamaño, no la forma.', ok: 'Cambia el tamaño, no la forma.' },
      'Ángulos, forma y paralelismo se conservan; lados y área cambian.', 'Piensa en una foto ampliada: ¿qué cambia y qué no?'),
    x('sube-movimiento', 'Sube a la cantidad que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'Homotecia de factor **3** a una figura de área **8**. ¿Cuál es el **área** nueva?', r: 72, c: '8 \\cdot 9', e: { 24: 'El área se multiplica por el factor al cuadrado.' } },
      { q: 'Una figura tiene lados **6**, **8** y **10**. Se gira 130°. ¿Cuál es su **perímetro**?', r: 24, c: '6 + 8 + 10', e: {} },
      { q: 'Un lado de **35** queda de **15** con una homotecia. ¿Cuánto mide el que era de **70**?', r: 30, c: '70 \\cdot \\tfrac{15}{35}', e: { 50: 'No se restan 20: se multiplica por el factor.' } }] },
      '$8 \\cdot 3^2 = 72$; girar no cambia el perímetro, 24; y el factor es $\\tfrac{3}{7}$: 30.', 'Mira si se pide una longitud o un área y usa el factor.'),
    sol('A $(2, 5)$ se refleja en el eje x y después se traslada 3 a la izquierda.', ['Al reflejar, la y cambia de signo: $(2,$ [[−5]]$)$', 'Al trasladar, $x = 2 - 3 =$ [[−1]]', 'Queda en el cuadrante [[tercero]]'], ['5', '1', 'segundo'], 'Queda en $(-1, -5)$: x y y negativas.', 'Haz un movimiento a la vez.'),
    err('Se aplica una homotecia de centro en el origen y factor 2 a $(3, -4)$.', ['Se multiplica cada coordenada por 2', 'Queda $(6, -8)$', 'La distancia al origen pasa de 5 a 7'], 2, ['La distancia al origen pasa de 5 a 10', 'La distancia al origen sigue en 5', 'La distancia al origen pasa de 5 a 25'], 'Todas las distancias al centro se multiplican por 2.', '¿Qué les hace la homotecia a las distancias?'),
    opc('Al girar 180° alrededor del origen el punto $(-5, 2)$, queda en:', ['$(5, 2)$', '$(5, -2)$', '$(-5, -2)$', '$(2, -5)$'], 1, 'En una media vuelta cambian los dos signos.', 'Media vuelta: pasa al lado opuesto del origen.'),
  ]);

  const l2 = leccion('icf-ma-espacio-2', 'Vistas y desarrollos planos', guion(
    ['Vistas', 'De frente se ve la torre más alta de cada columna; de lado, la de cada fila.'],
    ['Contar', 'Se suman las alturas, incluso lo que queda oculto.'],
    ['Desarrollo', 'El molde plano que al doblarse arma el cuerpo.'],
    ['Opuestas', 'En fila, dos caras separadas por una quedan opuestas.']), [
    x('vista-frente', 'Este es el plano desde arriba, con la altura de cada torre. Toca los cuadros que se ven **de frente**.', { h: [[2, 1, 1], [1, 1, 3]], alto: 4 },
      'En cada columna se ve la torre más alta: 2, 1 y 3.', 'Recorre cada columna de adelante hacia atrás y quédate con la mayor.'),
    x('vista-izquierda', 'Toca los cuadros que se ven **desde la izquierda**; la fila de atrás queda a la izquierda del dibujo.', { h: [[1, 3, 1], [2, 1, 2], [4, 1, 1]], alto: 4 },
      'De atrás hacia adelante, las filas muestran 4, 2 y 3.', 'En cada fila se ve solamente su torre más alta.'),
    x('torres-suma', 'Los números dicen la altura de cada torre. Cuenta los cubos de cada fila y el total.', { h: [[1, 1, 2], [2, 2, 3], [3, 3, 3]], et: ['adelante', 'en medio', 'atrás', 'total'], ops: ['+', '+', '='], metas: ['4', '7', '9', '20'], fichas: ['4', '7', '9', '20', '3', '8', '15'], mira: ['Suma la fila de adelante: 1, 1 y 2.', 'Suma 2, 2 y 3.', 'Suma 3, 3 y 3.', 'Suma las tres filas.'], trampas: {}, ok: 'También cuentan los que no se ven.' },
      '$4 + 7 + 9 = 20$ cubos, incluidos los que quedan tapados.', 'La altura de una torre ya cuenta los cubos de abajo.'),
    x('plano-maximo', 'De frente se ven columnas de **3** y **4**; desde la izquierda, **4** atrás y **3** adelante. Pon las alturas con la **mayor** cantidad de cubos.', { cols: [3, 4], filas: [4, 3], fichas: ['3', '4', '3', '3', '5', '2'] },
      'Cada torre sube hasta la menor de sus dos alturas.', 'Compara la altura de su columna con la de su fila y usa la menor.'),
    x('cierra-cubo', 'Toca **todos** los moldes que, al doblarse, **cierran** un cubo.', { moldes: [
      [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2], [1, 3]], [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [2, 1]], [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]], [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [3, 1]]] },
      'Cierran la cruz, la escalera y la tira de cuatro con una tapa a cada lado.', 'Cuatro en fila dan la vuelta; las otras dos deben quedar de tapas a lados distintos.'),
    x('opuestas-molde', 'Este molde se dobla y arma un cubo. Pon la cara **opuesta** de cada una.', { cel: [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [3, 2]], letras: 'ABCDEF', pide: ['A', 'B', 'E'], fichas: ['C', 'D', 'F', 'B', 'E'] },
      'En la tira, A con C y B con D; las tapas E y F quedan opuestas.', 'En una fila, salta una cara: la siguiente es la opuesta.'),
    x('vecinas-cara', 'Con este molde armado, toca **todas** las caras que se **tocan** con la **T**.', { cel: [[1, 0], [1, 1], [1, 2], [1, 3], [0, 1], [2, 3]], letras: 'RSTUVW', de: 'T' },
      'T se toca con todas menos con su opuesta, que es R.', 'Busca primero la opuesta de T: es la única que no toca.'),
    x('dado-escondidas', 'En un dado corriente, las caras opuestas suman 7. Se ven **6** arriba, **2** al frente y **4** a la derecha. Pon las escondidas.', { ve: [6, 2, 4], et: ['abajo', 'atrás', 'izquierda'], metas: ['1', '5', '3'], fichas: ['1', '5', '3', '2', '4', '6'], mira: ['Abajo está frente a la de arriba.', 'Atrás está frente a la del frente.', 'Izquierda está frente a la de la derecha.'], trampas: {}, ok: 'Cada pareja suma 7.' },
      'Cada pareja suma 7: $7 - 6 = 1$, $7 - 2 = 5$ y $7 - 4 = 3$.', 'Resta de 7 la cara que está al otro lado.'),
    sol('Un prisma recto tiene base triangular. ¿Qué piezas lleva su desarrollo plano?', ['Lleva [[2]] triángulos', 'Lleva [[3]] rectángulos', 'En total, [[5]] caras'], ['4', '6', '1'], 'Dos bases y una cara por cada lado de la base.', 'Cuenta las bases y los lados de la base.'),
    err('Alguien dibuja el desarrollo de un cilindro.', ['Lleva dos círculos, que son las tapas', 'La cara curva se abre en un rectángulo', 'El rectángulo mide de largo el diámetro del círculo'], 2, ['El rectángulo mide de largo la circunferencia del círculo', 'El rectángulo mide de largo el radio del círculo', 'El rectángulo mide de largo la altura'], 'La cara curva da toda la vuelta al borde de la tapa.', '¿Qué recorre el borde del rectángulo al enrollarse?'),
    opc('Un sólido visto de frente es un triángulo y visto desde arriba es un círculo. El sólido puede ser:', ['Una esfera', 'Un cilindro', 'Un cubo', 'Un cono'], 3, 'El cono se ve como triángulo de frente y como círculo desde arriba.', 'Descarta los que de frente no se ven como un triángulo.'),
  ]);

  const l3 = leccion('icf-ma-espacio-3', 'Coordenadas cartesianas, polares y en 3D', guion(
    ['Cartesianas', 'Cuánto de lado y cuánto de alto.'],
    ['Polares', 'Cuánto girar desde la derecha y cuántos pasos dar.'],
    ['En el espacio', 'Tres números: x, y y la altura z.'],
    ['Distancia', 'Con Pitágoras, sobre las diferencias.']), [
    x('cuarto-vertice', 'A, B y C son vértices **seguidos** de un paralelogramo. Arrastra el punto al vértice **D**.', { A: [-4, -2], B: [-2, 3], C: [4, 3] },
      'De B a A se baja 5 y se va 2 a la izquierda; desde C, lo mismo: $(2, -2)$.', 'D está junto a A y a C: mira cuánto hay de B a A.'),
    x('punto-medio', 'Arrastra el punto al **medio** del segmento **AB**.', { A: [-5, 4], B: [3, -2] },
      'Se promedian: $\\tfrac{-5 + 3}{2} = -1$ y $\\tfrac{4 - 2}{2} = 1$.', 'Promedia las x de los extremos y después sus y.'),
    x('polar-gira', 'Pon el **giro** (desde la derecha, contra el reloj) y los **pasos** para llegar del origen al punto.', { P: [0, -4], r: 4, g: 270 },
      'El punto está abajo: tres cuartos de vuelta, 270°, y 4 pasos.', 'Cuenta los cuartos de vuelta desde la derecha.'),
    x('polar-a-cartesiana', 'Pasa cada punto polar (pasos; giro) a **cartesianas**.', { et: ['(5; 0°)', '(3; 90°)', '(2; 180°)', '(6; 30°)'], metas: ['(5, 0)', '(0, 3)', '(−2, 0)', '(5.2, 3)'], fichas: ['(5, 0)', '(0, 3)', '(−2, 0)', '(5.2, 3)', '(0, 5)', '(3, 5.2)', '(2, 0)'], mira: ['Sin girar, queda a la derecha.', 'Un cuarto de vuelta: arriba.', 'Media vuelta: a la izquierda.', 'A 30°, la altura es la mitad de los pasos.'], trampas: { '2:(2, 0)': 'Media vuelta lo deja a la izquierda.', '3:(3, 5.2)': 'A 30° está más a la derecha que arriba.', '0:(0, 5)': 'Sin girar no sube.' }, ok: 'Girar y caminar.' },
      'A 30° la altura es $6 \\cdot 0.5 = 3$ y el avance, cerca de 5.2.', 'Imagina hacia dónde mira al girar y luego camina.'),
    x('mismo-polar', 'Toca **todas** las instrucciones que llevan al mismo punto que **4 pasos a 60°**.', { casos: [{ t: '4 pasos a 420°', si: true }, { t: '4 pasos a 120°', no: 'A 120° mira hacia la izquierda.' }, { t: '4 pasos a −300°', si: true }, { t: '60 pasos a 4°', no: 'Cambiaste los pasos por el giro.' }, { t: '4 pasos a 780°', si: true }], falta: 'Falta otra: quita o suma vueltas completas.', ok: 'Vueltas completas de 360°.' },
      '$420 - 360 = 60$, $-300 + 360 = 60$ y $780 - 720 = 60$.', 'Una vuelta completa, 360°, no cambia hacia dónde se mira.'),
    x('caja-coordenadas', 'La caja mide **3** en x, **2** en y y **4** en z, con una esquina en el origen. Pon las coordenadas de cada vértice.', { d: [3, 2, 4], ver: [['P', [3, 0, 4]], ['Q', [0, 2, 0]], ['R', [3, 2, 4]]], metas: ['(3, 0, 4)', '(0, 2, 0)', '(3, 2, 4)'], fichas: ['(3, 0, 4)', '(0, 2, 0)', '(3, 2, 4)', '(0, 2, 4)', '(3, 2, 0)'], mira: ['Está arriba, sobre el eje x: no avanza en y.', 'Está en el piso, sobre el eje y.', 'Está en la esquina opuesta al origen.'], trampas: { '1:(0, 2, 4)': 'Q está en el piso: su altura es 0.', '2:(3, 2, 0)': 'R está arriba.' }, ok: 'Lado, fondo y altura.' },
      'P no avanza en y, Q está en el piso y R es la esquina opuesta al origen.', 'Pregunta cuánto avanza en x, en y y en z para llegar.'),
    x('sube-distancia', 'Sube a la cantidad que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'Distancia entre $(1, 2)$ y $(9, 17)$.', r: 17, c: '\\sqrt{8^2 + 15^2}', e: { 23: 'Sumaste los catetos: falta Pitágoras.' } },
      { q: 'Diagonal interior de una caja de **2**, **3** y **6**.', r: 7, c: '\\sqrt{4 + 9 + 36}', e: { 11: 'Sumaste los lados: se suman sus cuadrados.' } },
      { q: 'Área del rectángulo con vértices $(-2, 1)$, $(6, 1)$, $(6, 6)$ y $(-2, 6)$.', r: 40, c: '8 \\cdot 5', e: { 26: 'Ese es el perímetro.' } }] },
      '$\\sqrt{64 + 225} = 17$; $\\sqrt{49} = 7$; y $8 \\cdot 5 = 40$.', 'Resta las coordenadas para hallar los lados.'),
    sol('Un dron sale de $(0, 0, 0)$ y llega a $(4, 4, 7)$. ¿Cuánto vuela en línea recta?', ['Los cuadrados son 16, 16 y [[49]]', 'Suman [[81]]', 'Vuela [[9]]'], ['14', '65', '15'], '$\\sqrt{16 + 16 + 49} = 9$.', 'Suma los cuadrados de los tres avances.'),
    err('Alguien pasa $(-3, 0)$ a polares.', ['Está a 3 pasos del origen', 'Está a la izquierda', 'Es 3 pasos a 90°'], 2, ['Es 3 pasos a 180°', 'Es 3 pasos a 0°', 'Es 3 pasos a 270°'], 'A la izquierda se mira tras media vuelta: 180°.', '¿Cuánto hay que girar desde la derecha?'),
    opc('Un punto está a 10 pasos del origen, a 90°. Sus coordenadas cartesianas son:', ['$(0, 10)$', '$(10, 0)$', '$(10, 90)$', '$(0, -10)$'], 0, 'Un cuarto de vuelta deja mirando hacia arriba: $(0, 10)$.', 'Piensa hacia dónde se mira tras un cuarto de vuelta.'),
  ]);

  return mundo('icf-ma-espacio', 'Movimientos y Vistas', 'matematicas', [l1, l2, l3], [
    ['icf-ma-espacio-1', 'Reflejar: igual de lejos, al otro lado.', play('espejo-figura', 'Pinta el reflejo de la figura', { rounds: [{ n: 6, axis: 'v', cells: [[0, 1], [1, 1], [2, 2], [1, 3]] }] }, 'Cada cuadro queda igual de lejos de la línea, en el mismo renglón.', { hint: 'Cuenta cuántos cuadros hay hasta la línea.' })],
    ['icf-ma-espacio-1', 'Girar conserva la forma.', play('gira-figura', 'Gira la figura hasta que quede como la pedida', { rounds: [{ cells: [[0, 0], [0, 1], [0, 2], [1, 2], [1, 0]], k: 3 }] }, 'Tres cuartos de vuelta.', { hint: 'Fíjate en hacia dónde apunta la parte abierta.' })],
    ['icf-ma-espacio-1', 'En una homotecia el área va por el cuadrado.', opc('Se amplía una figura con factor 4. Su área queda multiplicada por:', ['4', '8', '16', '2'], 2, 'El área se multiplica por el factor al cuadrado: 16.', 'Piensa en un cuadrado de lado 1.')],
    ['icf-ma-espacio-2', 'Se cuentan también los que no se ven.', play('cubos-ocultos', '¿Cuántos cubos hay en la pila?', { rounds: [{ h: [[3, 4], [2, 3], [1, 1]] }] }, 'Las alturas suman 14.', { hint: 'Suma la altura de cada torre.' })],
    ['icf-ma-espacio-2', 'La menor de las dos vistas limita la torre.', play('torres-vistas', 'Arma la construcción con **más cubos** que tenga estas dos vistas', { rounds: [{ front: [2, 4], side: [4, 2] }] }, 'Cada torre no pasa de la menor de sus dos vistas.', { hint: 'Empieza por la torre más alta.' })],
    ['icf-ma-espacio-2', 'Un molde debe cerrar.', opc('El desarrollo plano de una pirámide de base cuadrada lleva:', ['Cuatro triángulos', 'Un cuadrado y cuatro triángulos', 'Dos cuadrados y cuatro rectángulos', 'Cinco triángulos'], 1, 'Una base y una cara triangular por cada lado.', 'Cuenta la base y las caras que llegan a la punta.')],
    ['icf-ma-espacio-3', 'Polares: giro y pasos.', play('atrapa-punto', 'Toca el punto al que se llega con el giro pedido', { rounds: [{ prompt: 'Gira 225° desde la derecha', angles: [225] }] }, '225° es media vuelta y 45° más: abajo a la izquierda.', { hint: 'Media vuelta son 180°: mira cuánto falta.' })],
    ['icf-ma-espacio-3', 'La distancia sale de Pitágoras.', play('escalera-pared', 'Apoya la escalera en la ventana', { rounds: [{ L: 13, h: 12 }] }, '$169 - 144 = 25$: el pie queda a 5.', { hint: 'Resta los cuadrados del largo y de la altura.' })],
    ['icf-ma-espacio-3', 'Tres coordenadas en el espacio.', opc('Una caja va de $(0, 0, 0)$ a $(5, 3, 2)$. El vértice que está en el piso, opuesto al origen, es:', ['$(5, 3, 2)$', '$(0, 3, 2)$', '$(5, 0, 2)$', '$(5, 3, 0)$'], 3, 'En el piso la altura es 0 y los otros dos avances son completos.', 'En el piso, ¿cuánto vale z?')],
  ]);
})());
;
//#archivo js/courses/preicfes-ma-dispersion.js
// Preicfes · Matemáticas · mundo 12 «Dispersión y Comparación» (spec 2026-11-25-preicfes-estructura). Números y contextos propios.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, sol, err, opc, guion } = ICF;

  const l1 = leccion('icf-ma-dispersion-1', 'Rango, varianza y desviación', guion(
    ['Qué tan regados', 'Dos grupos pueden tener el mismo promedio y estar muy distintos.'],
    ['Rango', 'El mayor menos el menor: solo mira los extremos.'],
    ['Varianza', 'El promedio de los cuadrados de las desviaciones.'],
    ['Desviación estándar', 'La raíz de la varianza: vuelve a la unidad de los datos.']), [
    x('desvios-cero', 'Mueve el apoyo hasta que las **desviaciones** sumen **0** y la regla quede en equilibrio.', { d: [1, 3, 4, 8, 9], hi: 10 },
      'El equilibrio está en el promedio: $25 \\div 5 = 5$.', 'Reparte la suma de los datos entre todos por igual.'),
    x('mueve-rango', 'Mueve el dato **mayor** hasta que el **rango** de los datos sea **8**.', { d: [3, 5, 5, 6], rango: 8, hi: 14 },
      'El menor es 3: el mayor debe ser $3 + 8 = 11$.', 'El rango se cuenta siempre desde el dato menor.'),
    x('varianza-pasos', 'Para los datos **2, 4, 6** y **8**, completa.', { et: ['promedio', 'suma de los cuadrados', 'varianza', 'rango'], metas: ['5', '20', '5', '6'], fichas: ['5', '20', '5', '6', '10', '4', '0'], mira: ['Suma y reparte entre 4.', 'Las desviaciones son −3, −1, 1 y 3.', 'Promedia los cuadrados.', 'El mayor menos el menor.'], trampas: { '1:0': 'Esa es la suma sin elevar al cuadrado.', '2:20': 'Falta dividir entre los 4 datos.' }, ok: 'Promedio, cuadrados y otra vez promedio.' },
      '$9 + 1 + 1 + 9 = 20$ y $20 \\div 4 = 5$; el rango es $8 - 2 = 6$.', 'Resta el promedio a cada dato y eleva al cuadrado.'),
    x('mas-disperso', 'El grupo modelo es **4, 5, 6**. Toca **todos** los grupos con **mayor** desviación estándar.', { casos: [{ t: '1, 5, 9', si: true }, { t: '14, 15, 16', no: 'Está igual de regado, solo que corrido.' }, { t: '0, 5, 10', si: true }, { t: '5, 5, 5', no: 'No se aparta nada del promedio.' }, { t: '40, 50, 60', si: true }], falta: 'Falta otro: mira cuánto se apartan del promedio, no qué tan grandes son.', ok: 'Importa cuánto se apartan.' },
      'Se apartan 4, 5 y 10 del promedio; 14, 15, 16 se aparta 1, igual que el modelo.', 'Compara las distancias al promedio de cada grupo.'),
    x('suma-igual', 'Un grupo tiene promedio **10** y desviación estándar **2**. ¿Cómo quedan?', { et: ['promedio, si se suma 5 a todos', 'desviación, si se suma 5', 'promedio, si se duplican', 'desviación, si se duplican'], metas: ['15', '2', '20', '4'], fichas: ['15', '2', '20', '4', '7', '10'], mira: ['Todos se corren 5.', 'Al correrse juntos no se separan.', 'Todos se duplican.', 'Las distancias también se duplican.'], trampas: { '1:7': 'Correr los datos no los separa más.' }, ok: 'Correr no separa; multiplicar sí.' },
      'Sumar corre el promedio y no cambia la desviación; duplicar duplica los dos.', 'Piensa si los datos quedan más separados entre sí.'),
    x('elige-regular', 'Dos buses tardan en promedio **30** min. Desviación: **A, 2** y **B, 9**. ¿Cuál conviene?', { et: ['llegar casi siempre a tiempo', 'jugársela por llegar en 20', 'tiempos más parejos', 'a veces tarda más de 40'], metas: ['A', 'B', 'A', 'B'], fichas: ['A', 'B', 'A', 'B', 'A', 'B'], mira: ['Busca el más regular.', 'Busca el que varía más.', 'Menor desviación.', 'Mayor desviación.'], ok: 'Menor desviación, más regular.' },
      'A es más regular; B varía tanto que a veces llega muy pronto o muy tarde.', 'La desviación dice cuánto se aparta del promedio.'),
    x('sube-varianza', 'Sube a la cantidad que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'Varianza de **1**, **1**, **7** y **7**.', r: 9, c: '(9 + 9 + 9 + 9) \\div 4', e: { 3: 'Esa es la desviación estándar.', 36: 'Falta dividir entre 4.' } },
      { q: 'La varianza es **49**. ¿Cuál es la **desviación estándar**?', r: 7, c: '\\sqrt{49}', e: { 25: 'Se saca la raíz, no la mitad.' } },
      { q: 'Rango de **−4**, **3**, **11** y **8**.', r: 15, c: '11 - (-4)', e: { 7: 'El menor es −4: se le resta.' } }] },
      'Promedio 4 y cuadrados de 9: varianza 9; $\\sqrt{49} = 7$; y $11 + 4 = 15$.', 'La desviación estándar es la raíz de la varianza.'),
    sol('Halla la desviación estándar de 3, 7, 7 y 11.', ['El promedio es [[7]]', 'Los cuadrados de las desviaciones suman [[32]]', 'La varianza es [[8]]: la desviación es cerca de 2.83'], ['28', '16', '4'], '$16 + 0 + 0 + 16 = 32$ y $32 \\div 4 = 8$.', 'Resta el promedio a cada dato.'),
    err('Alguien halla la varianza de 1, 5 y 6.', ['El promedio es 4', 'Las desviaciones son $-3$, 1 y 2', 'Suman 0: la varianza es 0'], 2, ['Los cuadrados suman 14: la varianza es $14 \\div 3$', 'La varianza es 5, el rango', 'La varianza es 4, el promedio'], 'Las desviaciones siempre suman 0; por eso se elevan al cuadrado.', '¿Qué se hace con las desviaciones antes de sumarlas?'),
    opc('Los puntajes de A son 40, 50 y 60; los de B, 49, 50 y 51. Es correcto que:', ['Tienen igual promedio y A está más disperso', 'Tienen igual promedio e igual dispersión', 'A tiene mayor promedio', 'B está más disperso'], 0, 'Los dos promedian 50; los de A se apartan 10 y los de B, 1.', 'Calcula el promedio y mira cuánto se apartan.'),
  ]);

  const l2 = leccion('icf-ma-dispersion-2', 'Percentiles y cajas', guion(
    ['Percentil', 'El percentil 80 deja por debajo al 80 % de los datos.'],
    ['Cuartiles', 'Parten los datos ordenados en cuatro grupos iguales.'],
    ['La caja', 'Va del primer al tercer cuartil y guarda la mitad central.'],
    ['Comparar', 'Una caja corta es un grupo parejo.']), [
    x('arma-caja', 'Los datos, en orden, son 1, 3, 3, 5, 6, 6, 8, 9, 9, 10 y 12. Pon los tres **cortes** de su caja.', { d: [1, 3, 3, 5, 6, 6, 8, 9, 9, 10, 12], hi: 12 },
      'La mediana es 6; la mitad de abajo (1, 3, 3, 5, 6) tiene mediana 3 y la de arriba, 9.', 'Primero el dato del medio; después, el medio de cada mitad.'),
    x('lee-caja', 'Lee la caja de los puntajes de un grupo.', { q: [10, 25, 40, 55, 80], hi: 100, paso: 10, et: ['mediana', 'largo de la caja', 'rango', 'por debajo de 25'], metas: ['40', '30', '70', '25 %'], fichas: ['40', '30', '70', '25 %', '45', '50 %', '55'], mira: ['Es la línea dentro de la caja.', 'Del primer al tercer cuartil.', 'De un bigote al otro.', 'El primer cuartil deja una cuarta parte.'], trampas: { '0:45': 'No es la mitad entre los extremos: es la línea de la caja.', '3:50 %': 'La mitad queda por debajo de la mediana.' }, ok: 'Línea, caja y bigotes.' },
      'La mediana es 40; la caja mide $55 - 25 = 30$; el rango, $80 - 10 = 70$; y queda el 25 %.', 'Cada tramo de la gráfica guarda una cuarta parte de los datos.'),
    x('percentil-puesto', 'En un examen de **600** personas, Lía quedó en el percentil **85**. Mueve cuántas quedaron **por debajo**.', { n: 600, pc: 85, paso: 10 },
      'Por debajo queda el 85 % de 600: son 510 personas.', 'El percentil es el porcentaje de personas que queda por debajo.'),
    x('compara-cajas', 'A y B son los tiempos de dos equipos. ¿Cuál cumple?', { A: [10, 20, 30, 50, 70], B: [20, 35, 40, 45, 60], hi: 80, paso: 10, et: ['mayor mediana', 'mitad central más pareja', 'mayor rango', 'la cuarta parte tarda 20 o menos'], metas: ['B', 'B', 'A', 'A'], fichas: ['B', 'B', 'A', 'A', 'A', 'B'], mira: ['Compara las líneas de adentro.', 'Compara el largo de las cajas.', 'Compara de bigote a bigote.', 'Mira dónde empieza cada caja.'], ok: 'Línea, caja, bigotes y cuartil.' },
      'Las medianas son 30 y 40; las cajas, 30 y 10; los rangos, 60 y 40; y el primer cuartil de A es 20.', 'Lee los cinco números de cada gráfica y compáralos.'),
    x('dice-la-caja', 'Una caja va de **12** a **20**, con mediana **18**; bigotes en **5** y **26**. Toca **todo** lo que se puede **asegurar**.', { casos: [{ t: 'la mitad de los datos es de 18 o menos', si: true }, { t: 'el promedio es 18', no: 'La caja muestra la mediana, no el promedio.' }, { t: 'la cuarta parte está entre 20 y 26', si: true }, { t: 'hay más datos entre 12 y 18 que entre 18 y 20', no: 'Cada tramo guarda la cuarta parte: el corto está más apretado.' }, { t: 'el rango es 21', si: true }], falta: 'Falta otra que sale de los cinco números.', ok: 'Cuartas partes y extremos.' },
      'Cada tramo guarda la cuarta parte; el rango es $26 - 5 = 21$; del promedio no se sabe.', 'Un tramo largo no tiene más datos: los tiene más regados.'),
    x('sube-percentil', 'Sube a la cantidad que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'De **250** atletas, **190** tardaron más que Rut. ¿Qué **porcentaje** tardó **más**?', r: 76, c: '190 \\div 250 \\cdot 100', e: { 24: 'Ese es el resto.' } },
      { q: 'Mediana de **4**, **10**, **12**, **20**, **31** y **50**.', r: 16, c: '(12 + 20) \\div 2', e: { 12: 'Hay dos datos en el medio.', 20: 'Hay dos datos en el medio.' } },
      { q: 'Los cuartiles son **14**, **22** y **40**. ¿Cuánto mide la **caja**?', r: 26, c: '40 - 14', e: { 18: 'Se va del primero al tercero.' } }] },
      '$190 \\div 250 = 76\\%$; $\\tfrac{12 + 20}{2} = 16$; y $40 - 14 = 26$.', 'Con una cantidad par de datos, la mediana promedia los dos del medio.'),
    sol('En un colegio de 400 estudiantes, 320 tienen menos puntaje que Iván. ¿En qué percentil está?', ['Se divide $320 \\div 400 =$ [[0.8]]', 'Está en el percentil [[80]]', 'Por encima o igual quedan [[80 estudiantes]]'], ['32', '0.32', '20 estudiantes'], 'El 80 % quedó por debajo; $400 - 320 = 80$.', 'Compara los de abajo con el total.'),
    err('Alguien lee una caja con cuartiles 10, 30 y 35.', ['La mitad de los datos está entre 10 y 35', 'La mediana es 30', 'Entre 10 y 30 hay más datos que entre 30 y 35'], 2, ['Hay igual cantidad: los de 30 a 35 están más apretados', 'Entre 30 y 35 hay el doble de datos', 'Entre 10 y 30 no hay datos'], 'Cada tramo guarda la cuarta parte de los datos.', '¿Qué parte de los datos guarda cada tramo?'),
    opc('Un bebé está en el percentil 30 de peso. Esto significa que:', ['Pesa 30 libras', 'El 30 % de los bebés de su edad pesa menos que él', 'El 30 % de los bebés pesa más que él', 'Pesa el 30 % de lo normal'], 1, 'El percentil dice qué porcentaje queda por debajo.', 'Pregunta qué parte queda por debajo.'),
  ]);

  const l3 = leccion('icf-ma-dispersion-3', 'Correlación', guion(
    ['La nube', 'Cada punto es un caso con dos datos.'],
    ['Positiva o negativa', 'Suben juntas, o una sube y la otra baja.'],
    ['Qué tan fuerte', 'De −1 a 1: cerca de 0 no hay relación de línea.'],
    ['No es causa', 'Dos cosas pueden ir juntas por una tercera o por azar.']), [
    x('predice-nube', 'La nube muestra horas de práctica y puntos. Mueve la **predicción** para **6** horas según la tendencia.', { pts: [[1, 13], [1, 17], [2, 19], [3, 24], [3, 26], [4, 31], [5, 34], [5, 36]], m: 5, b: 10, x: 6, tol: 2, hx: 8, hy: 60 },
      'Por cada hora hay unos 5 puntos más: cerca de 40.', 'Imagina la línea que pasa por la mitad de la nube y alárgala.'),
    x('punto-raro', 'Toca el punto que **se sale** de la tendencia.', { pts: [[1, 18], [2, 16], [3, 13], [4, 12], [5, 4], [6, 8], [7, 6], [8, 3]], raro: 4, hx: 9, hy: 20, ok: 'Ese queda muy por debajo.' },
      'Todos bajan poco a poco; el de (5, 4) queda muy por debajo.', 'Sigue con la vista la línea de los demás puntos.'),
    x('signo-correlacion', '¿La correlación esperable es **positiva**, **negativa** o **ninguna**?', { et: ['edad del carro y su precio', 'área y precio de una casa', 'altura y letras del nombre', 'temperatura y venta de abrigos'], metas: ['negativa', 'positiva', 'ninguna', 'negativa'], fichas: ['negativa', 'positiva', 'ninguna', 'negativa', 'positiva', 'ninguna'], mira: ['Al envejecer, ¿vale más o menos?', 'Más grande, ¿más o menos cara?', '¿Tiene algo que ver una con otra?', 'Con más calor, ¿más o menos abrigos?'], ok: 'Juntas, al contrario o sin relación.' },
      'El carro viejo y el calor van al contrario; el área sube con el precio; el nombre no se relaciona.', 'Piensa qué hace la segunda cuando la primera aumenta.'),
    x('fuerza-r', '¿Qué indica cada coeficiente de correlación?', { et: ['r = 0.95', 'r = −0.9', 'r = 0.05', 'r = −0.4'], metas: ['fuerte, sube', 'fuerte, baja', 'casi nula', 'débil, baja'], fichas: ['fuerte, sube', 'fuerte, baja', 'casi nula', 'débil, baja', 'débil, sube'], mira: ['Está cerca de 1.', 'Está cerca de −1.', 'Está cerca de 0.', 'Es negativo y está lejos de −1.'], trampas: { '1:débil, baja': 'Está muy cerca de −1: es fuerte.' }, ok: 'El signo dice el sentido; la cercanía a 1 o −1, la fuerza.' },
      'Cerca de 1 o de $-1$ es fuerte; cerca de 0, casi nula; el signo da el sentido.', 'Mira por separado el signo y qué tan lejos está de 0.'),
    x('tercer-factor', 'Estas cosas van juntas sin que una cause la otra. Pon lo que **explica** las dos.', { et: ['helados y ahogados', 'zapato y lectura', 'bomberos y daños'], metas: ['el calor', 'la edad', 'el incendio'], fichas: ['el calor', 'la edad', 'el incendio', 'la lluvia', 'el dinero'], mira: ['¿Cuándo se come más helado y se nada más?', '¿Qué hace crecer el pie y leer mejor?', '¿Cuándo van más bomberos?'], ok: 'Una tercera cosa mueve a las dos.' },
      'El calor, la edad y el tamaño del incendio hacen subir las dos a la vez.', 'Busca algo que, al aumentar, haga aumentar las dos.'),
    x('causa-o-no', 'En una ciudad, los barrios con **más árboles** tienen **menos asma**. Toca **todo** lo que se puede decir **solo con eso**.', { casos: [{ t: 'van juntas: correlación negativa', si: true }, { t: 'los árboles curan el asma', no: 'Eso es afirmar una causa; puede haber otra.' }, { t: 'otra cosa podría explicar las dos', si: true }, { t: 'si se siembra, el asma bajará seguro', no: 'Para saberlo hace falta un experimento.' }, { t: 'haría falta un estudio para hablar de causa', si: true }], falta: 'Falta otra que no afirma una causa.', ok: 'Ir juntas no es causar.' },
      'Se ve una correlación negativa; para hablar de causa hace falta más.', 'Separa lo que se observa de lo que se supone.'),
    x('sube-nube', 'Sube a la cantidad que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'La tendencia es $y = 3x + 8$. ¿Cuánto predice para $x = 12$?', r: 44, c: '3 \\cdot 12 + 8', e: { 36: 'Falta sumar 8.' } },
      { q: 'Con **2** horas hay **14** puntos y con **7** horas, **39**, en línea. ¿Cuántos puntos **por hora**?', r: 5, c: '25 \\div 5', e: { 25: 'Esa es la subida total.' } },
      { q: 'La tendencia $y = 50 - 4x$ predice **22**. ¿Cuánto vale $x$?', r: 7, c: '(50 - 22) \\div 4', e: { 28: 'Falta dividir entre 4.' } }] },
      '$36 + 8 = 44$; $25 \\div 5 = 5$; y $28 \\div 4 = 7$.', 'Reemplaza lo que conoces en la tendencia.'),
    sol('La tendencia entre edad $x$ (años) y precio $y$ (millones) de una moto es $y = 12 - 1.5x$.', ['Cada año pierde [[1.5]] millones', 'A los 4 años valdría [[6]] millones', 'La correlación es [[negativa]]'], ['12', '10.5', 'positiva'], '$12 - 6 = 6$; al aumentar la edad baja el precio.', 'Reemplaza $x = 4$ y mira el signo.'),
    err('Un informe dice que en los países con más televisores la gente vive más.', ['La correlación es positiva', 'Puede deberse a que son países más ricos', 'Regalar televisores alargaría la vida'], 2, ['Con eso no se puede decir que los televisores alarguen la vida', 'Quitar televisores alargaría la vida', 'La correlación es negativa'], 'La riqueza explica las dos: ir juntas no es causar.', '¿Hay algo que explique las dos cosas?'),
    opc('En una nube de puntos, cuando $x$ aumenta, $y$ disminuye casi en línea recta. Un coeficiente de correlación posible es:', ['$0.97$', '$0.1$', '$-0.1$', '$-0.96$'], 3, 'Baja y casi en línea: negativo y cerca de $-1$.', 'Mira el sentido y qué tan en línea están.'),
  ]);

  return mundo('icf-ma-dispersion', 'Dispersión y Comparación', 'matematicas', [l1, l2, l3], [
    ['icf-ma-dispersion-1', 'El promedio equilibra las desviaciones.', play('balanza-promedio', 'Pon el apoyo en el promedio de todo el grupo', { rounds: [{ groups: [{ lab: 'Talleres', n: 3, mean: 4 }, { lab: 'Examen', n: 1, mean: 8 }], lo: 0, hi: 10 }] }, '$(3 \\cdot 4 + 8) \\div 4 = 5$.', { hint: 'El grupo más grande pesa más en el promedio.' })],
    ['icf-ma-dispersion-1', 'Con el promedio se recupera un dato.', play('dato-faltante', 'Mueve el dato que falta hasta el promedio pedido', { rounds: [{ data: [5, 12, null, 9], mean: 8, hi: 15, step: 1 }] }, 'Los cuatro suman 32 y los que hay, 26: falta 6.', { hint: 'Multiplica el promedio por la cantidad de datos.' })],
    ['icf-ma-dispersion-1', 'La dispersión mira cuánto se apartan.', opc('El grupo de datos con menor desviación estándar es:', ['2, 8, 14', '0, 8, 16', '7, 8, 9', '5, 8, 11'], 2, 'Todos promedian 8; 7, 8, 9 se aparta menos.', 'Compara cuánto se aparta cada dato del promedio.')],
    ['icf-ma-dispersion-2', 'La mediana es el dato del medio, en orden.', play('ordena-mediana', 'Ordena los datos y encuentra la mediana', { rounds: [{ data: [9, 4, 15, 7, 12] }] }, 'En orden: 4, 7, 9, 12, 15. La mediana es 9.', { hint: 'Ordena de menor a mayor antes de buscar el medio.' })],
    ['icf-ma-dispersion-2', 'Cada medida de centro responde otra pregunta.', play('tres-centros', 'Ubica el promedio, la mediana y la moda', { rounds: [{ data: [1, 3, 3, 4, 9], lo: 0, hi: 10 }] }, 'Promedio 4, mediana 3 y moda 3.', { hint: 'El dato grande corre el promedio, no la mediana.' })],
    ['icf-ma-dispersion-2', 'La caja guarda la mitad central.', opc('En una caja, el primer cuartil es 20 y el tercero, 50. Se puede asegurar que:', ['El promedio es 35', 'La mitad de los datos está entre 20 y 50', 'La mediana es 35', 'Ningún dato pasa de 50'], 1, 'Entre el primer y el tercer cuartil está la mitad de los datos.', 'Cada cuartil separa una cuarta parte.')],
    ['icf-ma-dispersion-3', 'La tendencia es una línea: pendiente y arranque.', play('laser-recta', 'Ajusta la línea de tendencia para que pase por **los dos puntos**', { rounds: [{ P: [-1, 4], Q: [3, -4] }] }, 'Baja 8 en 4: pendiente $-2$; en cero vale 2.', { hint: 'Cuenta cuánto baja de un punto al otro y cuánto avanza.' })],
    ['icf-ma-dispersion-3', 'Un porcentaje cambia en puntos o en proporción.', play('puntos-o-porciento', 'Fija el cambio en **porcentaje** de la tasa', { rounds: [{ what: 'El asma en el barrio', from: 40, to: 50 }] }, 'Subió 10 puntos, que son el 25 % de 40.', { hint: 'Compara la diferencia con el valor de antes.' })],
    ['icf-ma-dispersion-3', 'Ir juntas no es causar.', opc('En un colegio, quienes desayunan tienen mejores notas. Con solo este dato se puede concluir que:', ['Desayunar mejora las notas', 'Las buenas notas dan hambre', 'Quien no desayuna pierde el año', 'Desayuno y notas están relacionados, pero no se sabe la causa'], 3, 'Es una correlación; otra cosa puede explicar las dos.', 'Pregunta si hubo un experimento.')],
  ]);
})());
;
//#archivo js/courses/preicfes-ma-numeros.js
// Preicfes · Matemáticas · mundo 13 «Números y Sucesiones» (spec 2026-11-25-preicfes-estructura). Números y contextos propios.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, sol, err, opc, guion } = ICF;

  const l1 = leccion('icf-ma-numeros-1', 'Fracciones, decimales y notación científica', guion(
    ['Mismo número', 'Una fracción, un decimal y un porcentaje pueden ser el mismo número.'],
    ['Qué conjunto', 'Naturales, enteros, racionales e irracionales.'],
    ['Notación científica', 'Un número entre 1 y 10 por una potencia de 10.'],
    ['Operar', 'Se operan los números y se suman o restan los exponentes.']), [
    x('fraccion-recta', 'Cada unidad tiene **12** marcas. Mueve el punto a $\\tfrac{7}{4}$.', { n: 7, d: 4, partes: 12, hi: 2, et: '7/4' },
      'Cada cuarto son 3 marcas: $7 \\cdot 3 = 21$ marcas.', 'Halla cuántas marcas tiene un solo cuarto de unidad.'),
    x('coma-cientifica', 'Mueve el exponente para que sea el **mismo número**.', { m: '4.6', et: '0.00046', e: -4, lo: -8, hi: 8 },
      'La coma corre 4 lugares a la derecha: $4.6 \\cdot 10^{-4}$.', 'Cuenta cuántos lugares corre la coma y hacia qué lado.'),
    x('fraccion-decimal', 'Pon el decimal de cada número.', { et: ['3/8', '7/20', '12.5 %', '2/3'], metas: ['0.375', '0.35', '0.125', '0.666…'], fichas: ['0.375', '0.35', '0.125', '0.666…', '0.38', '1.25', '0.23'], mira: ['Divide 3 entre 8.', 'Amplifica a 100.', 'Divide entre 100.', 'Divide 2 entre 3: se repite.'], trampas: { '0:0.38': 'Una fracción no se lee pegando los números.', '2:1.25': 'Se corre la coma dos lugares.', '3:0.23': 'Una fracción no se lee pegando los números.' }, ok: 'Dividir o amplificar.' },
      '$3 \\div 8 = 0.375$; $\\tfrac{35}{100}$; $12.5 \\div 100$; y 2 entre 3 se repite.', 'La raya de la fracción es una división: hazla.'),
    x('opera-cientifica', 'Resuelve y deja en **notación científica**.', { et: ['(2·10³)·(4·10⁵)', '(9·10⁷) ÷ (3·10²)', '(5·10⁴)·(6·10³)', '3·10⁴ + 2·10³'], metas: ['8·10⁸', '3·10⁵', '3·10⁸', '3.2·10⁴'], fichas: ['8·10⁸', '3·10⁵', '3·10⁸', '3.2·10⁴', '8·10¹⁵', '30·10⁷', '5·10⁷'], mira: ['Multiplica los números y suma los exponentes.', 'Divide los números y resta los exponentes.', 'Da 30: ajústalo para que quede entre 1 y 10.', 'Escríbelos con la misma potencia antes de sumar.'], trampas: { '0:8·10¹⁵': 'Los exponentes se suman, no se multiplican.', '2:30·10⁷': 'Vale lo mismo, pero el número debe quedar entre 1 y 10.', '3:5·10⁷': 'Para sumar, las potencias deben ser iguales.' }, ok: 'Exponentes que se suman, se restan o se igualan.' },
      '$8 \\cdot 10^8$; $3 \\cdot 10^5$; $30 \\cdot 10^7 = 3 \\cdot 10^8$; y $30\\,000 + 2\\,000$.', 'Opera por aparte los números y las potencias de 10.'),
    x('entre-los-dos', 'Toca **todos** los números que están **entre** $\\tfrac12$ y $\\tfrac34$.', { casos: [{ t: '0.6', si: true }, { t: '5/6', no: '5/6 es 0.833…: pasa de 0.75.' }, { t: '5/8', si: true }, { t: '0.49', no: 'Es menor que 0.5.' }, { t: '70 %', si: true }], falta: 'Falta otro: pásalos todos a decimal.', ok: 'Entre 0.5 y 0.75.' },
      'En decimales, 0.6, 0.625 y 0.7 están entre 0.5 y 0.75.', 'Escríbelos todos de la misma manera y compáralos.'),
    x('a-que-conjunto', 'Pon el conjunto **más pequeño** al que pertenece cada número.', { et: ['−6', '0.25', '√2', '√49'], metas: ['enteros', 'racionales', 'irracionales', 'naturales'], fichas: ['enteros', 'racionales', 'irracionales', 'naturales', 'racionales'], mira: ['No es natural: es negativo.', 'Se escribe como fracción.', 'Su decimal no termina ni se repite.', 'Saca la raíz.'], trampas: { '3:irracionales': 'La raíz de 49 es 7.' }, ok: 'Mira primero cuánto vale.' },
      '$-6$ es entero, $0.25 = \\tfrac14$, $\\sqrt2$ es irracional y $\\sqrt{49} = 7$.', 'Calcula su valor antes de decidir el conjunto.'),
    x('sube-fraccion', 'Sube a la cantidad que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'Los $\\tfrac{3}{5}$ de un número son **60**. ¿Cuál es el **número**?', r: 100, c: '60 \\div 3 \\cdot 5', e: { 36: 'Esos son los tres quintos de 60.' } },
      { q: '$\\tfrac{2}{3}$ de $\\tfrac{3}{4}$ de **100**.', r: 50, c: '\\tfrac{2}{3} \\cdot 75', e: { 66: 'Falta sacar primero los tres cuartos.' } },
      { q: '¿Cuántas veces cabe $2 \\cdot 10^3$ en $6.4 \\cdot 10^4$?', r: 32, c: '64\\,000 \\div 2\\,000', e: {} }] },
      '$60 \\div 3 = 20$ y $20 \\cdot 5 = 100$; $\\tfrac23$ de 75 son 50; y $64 \\div 2 = 32$.', 'Halla primero cuánto vale una sola parte.'),
    sol('La luz recorre $3 \\cdot 10^5$ km cada segundo. ¿Cuánto tarda en recorrer $1.5 \\cdot 10^8$ km?', ['Se divide: $1.5 \\div 3 =$ [[0.5]]', 'Los exponentes: $8 - 5 =$ [[3]]', 'Son $0.5 \\cdot 10^3 =$ [[500]] segundos'], ['13', '4.5', '50'], '$0.5 \\cdot 10^3 = 500$ s: algo más de 8 minutos.', 'Divide los números y resta los exponentes.'),
    err('Alguien suma $\\tfrac{1}{3} + \\tfrac{1}{4}$.', ['Se busca un denominador común: 12', '$\\tfrac{1}{3} = \\tfrac{4}{12}$ y $\\tfrac{1}{4} = \\tfrac{3}{12}$', 'La suma es $\\tfrac{7}{24}$'], 2, ['La suma es $\\tfrac{7}{12}$', 'La suma es $\\tfrac{2}{7}$', 'La suma es $\\tfrac{12}{7}$'], 'Las partes son doceavos: se suman y siguen siendo doceavos.', '¿De qué tamaño son las partes que se suman?'),
    opc('Una bacteria mide $2 \\cdot 10^{-6}$ m y un cabello tiene $8 \\cdot 10^{-5}$ m de grueso. El cabello es más grueso:', ['4 veces', '40 veces', '400 veces', '0.4 veces'], 1, '$\\tfrac{8}{2} = 4$ y $10^{-5+6} = 10$: 40 veces.', 'Divide los números y resta los exponentes.'),
  ]);

  const l2 = leccion('icf-ma-numeros-2', 'Conjuntos y diagramas', guion(
    ['Dos grupos', 'Solo A, solo B, los dos o ninguno.'],
    ['Unión e intersección', 'En alguno, o en los dos.'],
    ['Contar', 'Al sumar, los de los dos se cuentan dos veces: se restan una.'],
    ['Complemento y diferencia', 'Los que no están; los que están en uno y no en el otro.']), [
    x('cruce-grupos', 'De **50** personas, **28** hablan inglés, **20** francés y **9** ninguno. Mueve cuántas hablan **los dos**.', { a: 28, b: 20, total: 50, fuera: 9, A: 'inglés', B: 'francés' },
      'Hablan alguno $50 - 9 = 41$; $28 + 20 - 41 = 7$.', 'Quita primero a los que no hablan ninguno de los dos.'),
    x('llena-zonas', 'De **40** estudiantes, **22** juegan ajedrez, **15** pintan y **6** hacen las dos. Llena el diagrama.', { A: 'ajedrez', B: 'pintura', metas: ['16', '6', '9', '9'], fichas: ['16', '6', '9', '9', '22', '15', '3'], mira: ['Quita de los de ajedrez los que hacen las dos.', 'Es el dato que ya dan.', 'Quita de los de pintura los que hacen las dos.', 'Quita del total los que hacen algo.'], trampas: { '0:22': 'Entre los 22 están los que también pintan.', '2:15': 'Entre los 15 están los que también juegan.', '3:3': 'Los de las dos se restaron dos veces.' }, ok: 'Del centro hacia afuera.' },
      '$22 - 6 = 16$, $15 - 6 = 9$ y $40 - 31 = 9$ no hacen ninguna.', 'Empieza por el centro y ve llenando hacia afuera.'),
    x('pinta-zona', 'Toca las zonas de «**está en A o en B, pero no en los dos**».', { zonas: [0, 2], mira: ['Solo A cumple: está en uno.', 'El centro está en los dos: no cumple.', 'Solo B cumple: está en uno.', 'Los de afuera no están en ninguno.'], ok: 'Las dos lunas.' },
      'Cumplen las dos lunas: los de solo A y los de solo B.', 'Revisa cada zona y pregunta en cuántos grupos está.'),
    x('cuantos-conjunto', '**U** = números del 1 al 12; **A** = los pares; **B** = los múltiplos de 3. ¿Cuántos tiene cada uno?', { et: ['A', 'A y B a la vez', 'A o B', 'ni A ni B'], metas: ['6', '2', '8', '4'], fichas: ['6', '2', '8', '4', '10', '3'], mira: ['Cuenta los pares hasta 12.', 'Busca los múltiplos de 6.', 'Suma y quita los repetidos.', 'Quita del total los que están en alguno.'], trampas: { '2:10': 'Los de los dos se contaron dos veces.' }, ok: 'Contar sin repetir.' },
      'A tiene 6, los dos son 6 y 12, la unión $6 + 4 - 2 = 8$ y quedan 4.', 'Escribe las listas y busca los repetidos.'),
    x('verdad-conjuntos', 'A = {2, 4, 6, 8} y B = {4, 8}. Toca **todo** lo verdadero.', { casos: [{ t: 'B es subconjunto de A', si: true }, { t: 'A es subconjunto de B', no: 'El 2 está en A y no en B.' }, { t: 'A y B a la vez es B', si: true }, { t: '6 está en B', no: 'B solo tiene al 4 y al 8.' }, { t: 'A menos B es {2, 6}', si: true }], falta: 'Falta otra: revisa elemento por elemento.', ok: 'B está dentro de A.' },
      'Todo B está en A; lo común es B y al quitarlo quedan 2 y 6.', 'Revisa cada elemento en los dos conjuntos.'),
    x('sube-conjunto', 'Sube a la cantidad que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'A tiene **18**, B tiene **25** y en los dos hay **7**. ¿Cuántos están en **alguno**?', r: 36, c: '18 + 25 - 7', e: { 43: 'Los de los dos se contaron dos veces.' } },
      { q: 'De **60**, **35** tienen perro y **11** de ellos también gato. ¿Cuántos tienen **solo perro**?', r: 24, c: '35 - 11', e: { 49: 'Se quitan de los que tienen perro.' } },
      { q: 'Un conjunto tiene **4** elementos. ¿Cuántos **subconjuntos** tiene, con el vacío?', r: 16, c: '2^4', e: { 8: 'Cada elemento puede estar o no: se duplica por cada uno.', 4: 'También hay de dos, de tres, de ninguno…' } }] },
      '$18 + 25 - 7 = 36$; $35 - 11 = 24$; y $2^4 = 16$.', 'Al sumar dos grupos se quitan una vez los repetidos.'),
    sol('En una encuesta, el 60 % usa la red P, el 45 % la red Q y el 25 % las dos. ¿Qué porcentaje no usa ninguna?', ['Usan alguna: $60 + 45 - 25 =$ [[80]] %', 'No usan ninguna: [[20]] %', 'Usan solo P: [[35]] %'], ['105', '40', '60'], '$100 - 80 = 20$ y $60 - 25 = 35$.', 'Cuenta primero los que usan alguna.'),
    err('De 30 niños, 18 comen mango, 16 comen fresa y todos comen alguna.', ['Suman $18 + 16 = 34$', 'Hay 4 de más: son los que se contaron dos veces', 'Entonces 4 niños no comen fruta'], 2, ['Entonces 4 niños comen las dos', 'Entonces 34 niños comen las dos', 'Entonces 26 niños comen las dos'], 'Los que sobran en la suma son los que están en los dos grupos.', '¿Por qué la suma pasa de 30?'),
    opc('Todos los que bailan cantan, y algunos que cantan no bailan. El diagrama correcto muestra:', ['Dos círculos separados', 'El círculo de los que cantan dentro del de los que bailan', 'El círculo de los que bailan dentro del de los que cantan', 'Dos círculos iguales'], 2, 'Todo el que baila está entre los que cantan.', 'Pregunta qué grupo queda completo adentro del otro.'),
  ]);

  const l3 = leccion('icf-ma-numeros-3', 'Sucesiones y sus límites', guion(
    ['Aritmética', 'Siempre se suma lo mismo.'],
    ['Geométrica', 'Siempre se multiplica por lo mismo.'],
    ['El término n', 'Para llegar al lugar n se dan $n - 1$ pasos.'],
    ['El límite', 'El número al que se acerca cada vez más.']), [
    x('que-termino', 'La sucesión **5, 8, 11…** sigue igual. Mueve el lugar en que está el **44**.', { a: 5, d: 3, meta: 44, max: 20 },
      'Del 5 al 44 hay 39: 13 saltos de 3. Está en el lugar 14.', 'Cuenta los saltos: el lugar es uno más que los saltos.'),
    x('suma-o-multiplica', '¿Cada sucesión es **aritmética**, **geométrica** o **ninguna**?', { et: ['7, 4, 1, −2', '2, 6, 18, 54', '1, 4, 9, 16', '80, 40, 20, 10'], metas: ['aritmética', 'geométrica', 'ninguna', 'geométrica'], fichas: ['aritmética', 'geométrica', 'ninguna', 'geométrica', 'aritmética', 'ninguna'], mira: ['Resta los seguidos.', 'Divide los seguidos.', 'Prueba a restar y a dividir.', 'Divide los seguidos.'], ok: 'Diferencia fija o razón fija.' },
      'Se resta 3; se triplica; son cuadrados; y se parte en dos.', 'Resta términos seguidos y, si no sirve, divídelos.'),
    x('lugar-lejano', 'Pon el término que se pide.', { et: ['2, 7, 12…: lugar 10', '3, 6, 12…: lugar 6', '50, 46, 42…: lugar 8', '4n − 1: lugar 9'], metas: ['47', '96', '22', '35'], fichas: ['47', '96', '22', '35', '52', '192', '18'], mira: ['Son 9 saltos de 5.', 'Se duplica 5 veces.', 'Son 7 saltos hacia abajo.', 'Reemplaza n por 9.'], trampas: { '0:52': 'Al lugar 10 se llega con 9 saltos.', '1:192': 'Al lugar 6 se llega con 5 pasos.', '2:18': 'Al lugar 8 se llega con 7 saltos.' }, ok: 'Un salto menos que el lugar.' },
      '$2 + 9 \\cdot 5 = 47$; $3 \\cdot 2^5 = 96$; $50 - 7 \\cdot 4 = 22$; y $36 - 1 = 35$.', 'Para llegar al lugar n se dan $n - 1$ pasos.'),
    x('se-acerca-a', '¿A qué número se **acerca** cada sucesión?', { et: ['1, 1/2, 1/4, 1/8…', '0.9, 0.99, 0.999…', '3 + 1/n', '5, 5, 5, 5…'], metas: ['0', '1', '3', '5'], fichas: ['0', '1', '3', '5', '4', '1/8', '0.9'], mira: ['Cada uno es la mitad del anterior.', 'Cada vez le falta menos.', 'La fracción se hace diminuta.', 'No cambia.'], trampas: { '0:1/8': 'Sigue bajando: no se detiene ahí.', '2:4': 'Eso vale solo el primero.' }, ok: 'Acercarse, aunque no se llegue.' },
      'Las cuatro se acercan, en orden, a 0, a 1, a 3 y a 5.', 'Imagina un término muy lejano de cada sucesión.'),
    x('tiene-limite', 'Toca **todas** las sucesiones que se **acercan a un número**.', { casos: [{ t: '10, 1, 0.1, 0.01…', si: true }, { t: '2, 4, 6, 8…', no: 'Crece sin parar.' }, { t: '2 − 1/n', si: true }, { t: '1, −1, 1, −1…', no: 'Salta entre dos números y no se decide.' }, { t: '0.3, 0.33, 0.333…', si: true }], falta: 'Falta otra que se acerca cada vez más a un número.', ok: '0, 2 y un tercio.' },
      'Se acercan a 0, a 2 y a $\\tfrac13$; la otra crece y la última salta.', 'Pregunta si los términos lejanos quedan casi iguales.'),
    x('mitades-faltan', 'En cada paso se recorre la **mitad** de lo que falta. Mueve cuántos pasos hacen que falte **1/64** del camino.', { tope: 64, max: 10 },
      '$2^6 = 64$: después de 6 pasos falta $\\tfrac{1}{64}$.', 'Mira cuánto falta después de uno, dos y tres pasos.'),
    x('sube-sucesion', 'Sube a la cantidad que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'Suma de **1 + 2 + 3 + … + 12**.', r: 78, c: '13 \\cdot 6', e: { 72: 'Cada pareja suma 13.' } },
      { q: 'El lugar **7** de una aritmética es **40** y el **10** es **58**. ¿Cuál es el **11**?', r: 64, c: '58 + 6', e: { 76: 'Los 18 se reparten en 3 saltos.' } },
      { q: 'A qué se acerca $16 + 8 + 4 + 2 + \\ldots$', r: 32, c: '16 \\cdot 2', e: { 30: 'Siguen sumándose mitades.' } }] },
      'Seis parejas de 13; saltos de 6; y cada vez falta la mitad para 32.', 'En la última, mira cuánto falta siempre para completar.'),
    sol('Un balón rebota a la mitad de la altura. Se suelta desde 8 m. ¿Cuánto sube en total en todos sus rebotes?', ['El primer rebote sube [[4]] m', 'El segundo sube [[2]] m', 'La suma de todos se acerca a [[8]] m'], ['16', '6', '1'], '$4 + 2 + 1 + \\ldots$: siempre falta lo último que se sumó para llegar a 8.', 'Suma los primeros y mira cuánto falta.'),
    err('Alguien halla el término 20 de 6, 10, 14…', ['Es aritmética: se suma 4', 'Para llegar al lugar 20 se dan 20 saltos', 'Al 6 se le suma lo que se avanzó en esos saltos'], 1, ['Para llegar al lugar 20 se dan 19 saltos', 'Para llegar al lugar 20 se dan 21 saltos', 'Para llegar al lugar 20 se dan 10 saltos'], 'Desde el primero hasta el 20 hay 19 saltos: $6 + 76 = 82$.', '¿Cuántos saltos hay del lugar 1 al 2?'),
    opc('La sucesión $\\dfrac{2n + 1}{n}$ da 3, 2.5, 2.33… Al crecer $n$ se acerca a:', ['0', '3', '1', '2'], 3, '$\\tfrac{2n + 1}{n} = 2 + \\tfrac1n$, y $\\tfrac1n$ se acerca a 0.', 'Prueba con un n muy grande.'),
  ]);

  return mundo('icf-ma-numeros', 'Números y Sucesiones', 'matematicas', [l1, l2, l3], [
    ['icf-ma-numeros-1', 'Cada lugar que corre la coma cambia el exponente.', play('salta-la-coma', 'Corre el **punto decimal** hasta dejarlo en notación científica', { rounds: [{ digits: '52700', point: 5, goal: 'sci' }] }, '$52\\,700 = 5.27 \\cdot 10^4$.', { hint: 'El número de adelante queda entre 1 y 10.' })],
    ['icf-ma-numeros-1', 'Para sumar, partes del mismo tamaño.', play('amplifica-fraccion', 'Completa cada fracción al común denominador', { rounds: [{ f1: ['1', ['2', '3']], f2: ['1', ['3', '5']], chips: ['5', '2', '3', '4'], sum: '\\dfrac{5 + 2}{30} = \\dfrac{7}{30}' }] }, 'A 6 le falta el 5 y a 15 le falta el 2 para ser 30.', { hint: 'Mira qué factor le falta a cada denominador.' })],
    ['icf-ma-numeros-1', 'Al dividir potencias se restan exponentes.', opc('El resultado de $(8 \\cdot 10^9) \\div (4 \\cdot 10^3)$ es:', ['$2 \\cdot 10^6$', '$2 \\cdot 10^3$', '$4 \\cdot 10^6$', '$2 \\cdot 10^{12}$'], 0, '$8 \\div 4 = 2$ y $9 - 3 = 6$.', 'Divide los números y resta los exponentes.')],
    ['icf-ma-numeros-2', 'Del centro hacia afuera.', play('encuesta-venn', 'Llena el diagrama de la encuesta', { rounds: [{ text: 'De 45 personas, 26 leen novelas, 18 leen poemas y 7 leen las dos cosas.', labels: ['Novelas', 'Poemas'], total: 45, a: 26, b: 18, both: 7 }] }, 'Solo novelas 19, las dos 7, solo poemas 11 y ninguna 8.', { hint: 'Empieza por los que leen las dos cosas.' })],
    ['icf-ma-numeros-2', 'La diferencia quita lo común.', play('pinta-venn', 'Pinta la operación en el diagrama', { rounds: [{ text: 'B − A', n: 2, f: (a, b) => b && !a }] }, 'Lo que está en B y no en A.', { hint: 'Revisa zona por zona si está en B y falta en A.' })],
    ['icf-ma-numeros-2', 'Los repetidos se restan una vez.', opc('En un grupo, 24 tienen bicicleta, 19 patines y 10 las dos cosas. ¿Cuántos tienen exactamente una?', ['43', '33', '23', '14'], 2, 'Solo bicicleta 14 y solo patines 9: son 23.', 'Quita los que tienen las dos a cada grupo.')],
    ['icf-ma-numeros-3', 'Dos términos bastan para hallar el salto.', play('pisa-huellas', 'Elige el primer paso y el salto para pisar las banderas', { rounds: [{ known: [[3, 14], [6, 26]], a1: 6, d: 4 }] }, 'De 14 a 26 hay 12 en 3 saltos: 4; y $14 - 8 = 6$.', { hint: 'Reparte la diferencia entre los saltos que hay.' })],
    ['icf-ma-numeros-3', 'Saltos que se achican tienen un límite.', play('rana-zenon', 'Toca el estanque para saltar y luego la **bandera** a la que se acerca', { rounds: [{ title: 'Saltos a la mitad', items: [{ a1: 6, r: [1, 2], flags: ['12', '9', '18'], answer: 0, max: 20 }] }] }, '$6 + 3 + 1.5 + \\ldots$ se acerca a 12.', { hint: 'Mira cuánto falta después de cada salto.' })],
    ['icf-ma-numeros-3', 'Al lugar n se llega con n − 1 pasos.', opc('El término 8 de la sucesión 3, 9, 15, 21… es:', ['48', '51', '54', '45'], 3, '$3 + 7 \\cdot 6 = 45$: siete saltos de 6.', 'Cuenta los saltos desde el primero.')],
  ]);
})());
;
//#archivo js/courses/preicfes-lc-literal.js
// Preicfes · Lectura Crítica · mundo 1 «Lo que Dice el Texto» (spec 2026-11-20-curso-preicfes): la primera competencia de la
// prueba, identificar y entender los contenidos locales (datos, ideas de cada párrafo, palabras y referencias). Cada lección
// trabaja un texto original en 7 juegos LEC distintos y cierra con un juego en movimiento; la evaluación usa otro texto con
// preguntas A–D. Textos escritos para Zuka.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, F, T, P, S, preg } = ICF;

  const AGUA = {
    id: 'icf-agua', title: 'El agua que se pierde antes de llegar',
    ficha: { autor: 'Redacción de medio ambiente', fuente: 'Periódico regional', fecha: 'Marzo de 2026' },
    paras: [
      'En muchas ciudades colombianas, de cada 100 litros de agua que una planta potabiliza, cerca de 40 nunca llegan a una casa. Se escapan por tubos rotos, conexiones ilegales y medidores que marcan menos de lo que pasa por ellos. Los ingenieros llaman a esa diferencia «agua no contabilizada», y es uno de los problemas más caros y menos visibles de los acueductos.',
      'La mayor parte de esa agua no se pierde en grandes rupturas, que se ven y se reparan rápido, sino en fugas pequeñas y constantes. Un tubo con una grieta del tamaño de una lenteja puede botar más de mil litros al día durante años, enterrado bajo el pavimento, sin que nadie lo note. Como el agua se filtra hacia el suelo, la calle sigue seca y la fuga sigue abierta.',
      'Encontrar esas fugas es un trabajo de oído. Por la noche, cuando casi nadie usa el agua y el tráfico disminuye, los técnicos recorren las calles con geófonos, unos audífonos conectados a un sensor que se apoya en el piso. El agua que escapa a presión produce un silbido característico. «Uno aprende a distinguir el sonido de una fuga del de un desagüe o un motor», cuenta Marcela Ortiz, técnica de un acueducto municipal que lleva doce años en ese oficio.',
      'Reparar no basta si el agua circula a una presión mayor de la necesaria. Por eso algunas empresas dividieron sus redes en sectores y les instalaron válvulas que bajan la presión en la madrugada. Con menos presión, las fugas pierden menos agua y los tubos se rompen con menos frecuencia. En un municipio del Valle del Cauca, esa medida redujo las pérdidas en una cuarta parte en tres años.',
      'El problema también tiene un lado social. Algunas familias que viven en barrios sin redes formales se conectan como pueden, con mangueras y uniones improvisadas que se rompen con facilidad. Para los acueductos, convertir esas conexiones en servicios legales, con medidor y tarifas diferenciales, recupera agua y, al mismo tiempo, garantiza un derecho.',
      'Cada litro recuperado es un litro que no hay que sacar de un río ni tratar de nuevo. En temporadas secas, cuando los embalses bajan, esa diferencia puede decidir si una ciudad raciona o no. Cerrar las fugas, concluyen los expertos, es la fuente de agua más barata que existe.',
    ],
  };

  const SUENO = {
    id: 'icf-sueno', title: 'Dormir tarde no siempre es pereza',
    ficha: { autor: 'Equipo de divulgación de una facultad de medicina', fuente: 'Revista para familias', fecha: 'Febrero de 2026' },
    paras: [
      'A las once de la noche, Daniela, de dieciséis años, no tiene sueño. Su mamá cree que es por el celular; sus profesores, que es desorden. Sin embargo, buena parte de la explicación está en su cuerpo: durante la adolescencia, el reloj interno que regula el sueño se corre más o menos dos horas hacia la noche.',
      'Ese reloj depende, entre otras cosas, de la melatonina, una hormona que el cerebro libera cuando oscurece y que prepara al cuerpo para dormir. En los niños aparece temprano, hacia las ocho o nueve de la noche; en los adolescentes, en cambio, llega cerca de las once. Por eso un joven que se acuesta a las nueve suele quedarse mirando el techo: su cuerpo todavía no da la señal.',
      'El problema es que el horario del colegio no se corre con él. Si la jornada empieza a las seis y media de la mañana, Daniela tiene que levantarse a las cinco, y con suerte habrá dormido seis horas, cuando los especialistas recomiendan entre ocho y diez a esa edad. La falta de sueño no se nota solo en los bostezos: afecta la memoria, el ánimo y la capacidad de concentrarse en clase.',
      'Algunos colegios de otros países hicieron un experimento sencillo: retrasaron la entrada una hora. Los estudiantes no se acostaron más tarde, como temían los rectores; durmieron más. Las faltas de asistencia bajaron y las notas de las primeras clases mejoraron. Aun así, el cambio no es fácil: mover el horario afecta el transporte escolar, el trabajo de los padres y las actividades de la tarde.',
      'Mientras tanto, hay hábitos que ayudan. La luz de las pantallas (sobre todo la azul) retrasa la melatonina todavía más, así que apagar el celular una hora antes de dormir sí sirve. También ayuda levantarse a la misma hora los fines de semana: dormir hasta el mediodía el domingo hace que el lunes se sienta como un viaje a otro país.',
      'Entender el reloj de los adolescentes no significa justificarlo todo. Significa dejar de llamar «pereza» a lo que en parte es biología, y buscar soluciones que trabajen con ese reloj y no contra él.',
    ],
  };

  const l1 = leccion('icf-lc-literal-1', 'Datos e ideas del texto', [
    sc(6, 'Casi la mitad de la prueba se responde volviendo al texto. La primera habilidad es saber **qué dice**: sus datos, quién habla y cuál es la idea de cada párrafo.', { title: 'Volver al texto' }),
    sc(7, 'Antes de leer, el título, el autor y la fuente anuncian el tema y el propósito. «Cómo funciona una vacuna», en una revista de ciencia, promete explicar; una columna de opinión promete defender una postura.', { title: 'La ficha avisa' }),
    sc(7, 'Cada párrafo hace algo: presenta un problema, explica una causa, da un ejemplo, cita a alguien o concluye. Ponerle una etiqueta a cada uno arma el **esqueleto** del texto.', { title: 'El esqueleto' }),
    sc(7, 'Ejemplo: «El café se cultiva entre 1 200 y 2 000 metros» es un dato que el texto **dice**. «En la costa no se cultiva café» **se deduce**. «El café colombiano es el mejor» **no lo dice**, aunque suene bien.', { title: 'Dice, se deduce, no lo dice' }),
    sc(6, 'En una pregunta EXCEPTO, se busca cada opción en el texto. La que no aparece, o la que lo contradice, es la respuesta.', { title: 'La trampa del EXCEPTO' }),
  ], [
    x('antes-de-leer', 'El texto está tapado. Con sus bordes, completa la apuesta. Sobran fichas.', { doc: AGUA, frase: 'Va a hablar de [0], para [1]. Será [2].', rot: ['¿qué tema?', '¿para qué?', '¿qué clase de texto?'],
      ...F(['el agua que pierden los acueductos', 0, 'El título habla de agua que no alcanza a llegar a alguna parte.'], ['informar de un problema', 1, 'Una redacción de periódico, ¿para qué suele escribir?'], ['un artículo informativo', 2, 'Mira la fuente: un periódico regional.'], ['la historia de los ríos', null, 'El título habla de llegar, no de ríos antiguos.'], ['convencer de no pagar', null, 'Una redacción de periódico no firma campañas de ese tipo.'], ['un cuento', null, 'La fecha y la fuente no son de un libro de cuentos.']),
      luz: [[1, 'cerca de 40 nunca llegan a una casa'], [6, 'Cerrar las fugas']], bien: 'La apuesta se cumple: un problema, sus causas y sus soluciones.' },
      'El título nombra el agua que se pierde y lo firma una redacción de medio ambiente en un periódico: se espera un texto que informa.', 'Lee título, autor y fuente por separado: cada uno responde una parte distinta de la apuesta.'),
    x('mapa-margen', 'Lleva al margen qué hace cada párrafo. Sobra una nota.', { doc: AGUA,
      ...F(['presenta el problema con un dato', 0, 'Busca el párrafo que da una cantidad de cada 100.'], ['explica dónde se pierde más', 1, 'Busca el que compara rupturas grandes y fugas pequeñas.'], ['describe cómo se buscan', 2, 'Busca el de los aparatos y el oído.'], ['presenta una medida y su resultado', 3, 'Busca el que habla de la presión.'], ['muestra el lado social', 4, 'Busca el que habla de familias y conexiones.'], ['concluye', 5, 'Busca el que junta todo en una idea final.'], ['cuenta la vida de una técnica', null, 'La técnica solo aparece en una cita: ningún párrafo cuenta su vida.']),
      luz: [[1, 'cerca de 40 nunca llegan'], [3, 'geófonos'], [4, 'válvulas'], [5, 'lado social']], bien: 'Problema, causa, búsqueda, medida, lado social y conclusión.' },
      'El texto va del dato al problema de fondo, luego a cómo se busca, qué se hace, a quién afecta y qué se concluye.', 'Para cada párrafo no digas de qué habla, sino qué hace: ¿da un dato, explica, describe, propone o cierra?'),
    x('donde-mirar', 'De cada párrafo solo ves el comienzo. Lleva cada pregunta al párrafo donde la buscarías.', { doc: AGUA,
      ...F(['¿Qué instrumento se usa para oír fugas?', 2, 'Busca el comienzo que habla de oír.'], ['¿Para qué se instalaron válvulas?', 3, 'Busca el comienzo que nombra la presión.'], ['¿Quiénes se conectan con mangueras?', 4, 'Busca el comienzo que anuncia personas y no tubos.']),
      luz: [[3, 'geófonos'], [4, 'bajan la presión en la madrugada'], [5, 'barrios sin redes formales']], bien: 'El comienzo de un párrafo anuncia lo que trae.' },
      'El tercer párrafo empieza con «un trabajo de oído»; el cuarto, con la presión; el quinto, con «un lado social».', 'Subraya en cada pregunta su palabra clave y busca qué comienzo la promete.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón: ¿el texto la dice, se deduce o habría que inventarla?', { doc: AGUA, nums: [2, 6], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['La mayor parte del agua perdida se va en fugas pequeñas.', 0, 'Léela junto a la primera oración del párrafo 2.'], ['Una fuga sin charco tarda más en repararse.', 1, 'No está con esas palabras: ¿qué pasa si la calle sigue seca?'], ['Con menos fugas baja el riesgo de racionar.', 1, 'El párrafo 6 no lo afirma así: junta los embalses con el agua recuperada.'], ['La mitad de las fugas son ilegales.', 2, '¿En cuál de estas oraciones hay una cantidad de conexiones ilegales?'], ['Cerrar fugas es la fuente de agua más barata.', 0, 'Léela junto a la última oración del texto.']),
      luz: [[2, 'fugas pequeñas y constantes'], [2, 'la calle sigue seca y la fuga sigue abierta'], [6, 'la fuente de agua más barata que existe']], bien: 'Escrito, pensado con lo escrito o inventado.' },
      'Dos están casi con las mismas palabras; dos salen de juntar oraciones; la de la mitad no tiene de dónde salir.', 'Busca primero si está escrita. Si no, pregunta qué oraciones tendrías que juntar para llegar a ella.'),
    x('talla-idea', 'Tres resúmenes del párrafo 4: pon cada uno en su talla.', { doc: AGUA, p: 4, rot: ['se queda en un detalle', 'justa', 'dice de más'],
      ...F(['Hubo una medida en el Valle del Cauca.', 0, 'Es cierto, pero ¿cubre lo que dice todo el párrafo?'], ['Bajar la presión reduce pérdidas y roturas.', 1, 'Compárala con el principio y el final del párrafo.'], ['Bajando la presión se acaban las fugas.', 2, 'Compara el verbo con lo que el párrafo dice que pasó.']),
      luz: [[4, 'pierden menos agua y los tubos se rompen con menos frecuencia']], bien: 'La idea justa cubre todo el párrafo y no promete de más.' },
      'El Valle es solo el ejemplo; «se acaban» exagera, porque las pérdidas bajaron una cuarta parte.', 'Una idea justa vale para el comienzo y el final del párrafo. Desconfía de los verbos absolutos.'),
    x('sella-parrafo', '«El agua se pierde por todo lo siguiente, **EXCEPTO**:» Ata cada opción al párrafo que la prueba; la respuesta es la que no está.', { doc: AGUA,
      ...T(['Grietas del tamaño de una lenteja', 1, 'Busca la comparación con un grano.'], ['Uniones improvisadas que se rompen', 4, 'Busca el párrafo de las mangueras.'], ['Más presión de la necesaria', 3, 'Busca el párrafo que habla de la madrugada.'], ['Evaporación en los embalses', 6, 'Los embalses se nombran. ¿Dice el texto que ahí se pierda agua?']),
      luz: [[2, 'del tamaño de una lenteja'], [4, 'a una presión mayor de la necesaria'], [5, 'uniones improvisadas']], bien: 'La opción sin párrafo es la respuesta.' },
      'Las grietas están en el 2, la presión en el 4 y las uniones en el 5; los embalses aparecen, pero no como causa de pérdida.', 'Nombrar una palabra del texto no basta: la opción debe estar como causa de pérdida.'),
    x('pinta-voces', 'Pinta cada oración con el color de quien la sostiene.', { doc: AGUA, plumas: ['el autor', 'la técnica', 'los expertos'],
      ...P(['Se aprende a distinguir el sonido de una fuga.', 1, 'Busca las comillas y mira quién «cuenta».'], ['Cerrar las fugas es lo más barato.', 2, 'Busca el verbo que presenta de quién es esa conclusión.'], ['La mayor parte se pierde en fugas pequeñas.', 0, '¿Hay comillas o un «según» cerca de esa idea?'], ['El problema también es social.', 0, '¿Alguien más la firma en el párrafo 5?']), bien: 'Comillas y verbos de decir muestran quién habla.' },
      'Las comillas son de Marcela Ortiz, «concluyen los expertos» presenta la última idea y lo demás lo dice el autor.', 'Busca verbos como «cuenta» o «concluyen». Lo que no tiene dueño es de quien escribe.'),
    x('tacha-resumen', 'Este resumen salió muy largo. Tacha las dos oraciones que no hacen falta.', { doc: AGUA, lineas: ['De cada 100 litros tratados se pierden unos 40.', 'La técnica lleva doce años en el oficio.', 'Se pierden sobre todo en fugas pequeñas y ocultas.', 'Las fugas se oyen y la presión se puede bajar.', 'La grieta era como una lenteja.', 'Cerrar fugas es la fuente más barata.'], ...S([1, 4], { 0: 'Es el dato que plantea el problema.', 2: 'Es la causa principal del problema.', 3: 'Son las dos maneras de enfrentarlo.', 5: 'Es la conclusión del texto.' }), bien: 'Queda una idea por cada parte del mapa.' },
      'Los años de la técnica y la lenteja son detalles: sin ellos, el texto se entiende igual.', 'Quita cada oración y pregúntate si todavía se entiende el problema, la causa, la medida y la conclusión.'),
  ]);

  const l2 = leccion('icf-lc-literal-2', 'Palabras y referencias', [
    sc(6, 'Muchas preguntas piden el sentido de una palabra **en esa oración**. El diccionario da varias; el texto escoge una.', { title: 'La palabra en su lugar' }),
    sc(7, 'Ejemplo: «el río **arrastra** troncos» es llevar; «él **arrastra** una tristeza» es cargar con algo. Se prueba cada opción dentro de la oración y se queda la que no cambia el sentido.', { title: 'Probar en la oración' }),
    sc(7, 'Palabras como «este», «ella», «lo», «las primeras» o «él» **apuntan** a algo dicho antes. Para saber a qué, se busca hacia atrás lo que concuerda en género, número y sentido.', { title: 'Hilos hacia atrás' }),
    sc(7, 'Los conectores dicen cómo se unen dos ideas: «sin embargo» contrasta, «por eso» saca una consecuencia, «porque» da la causa y «por ejemplo» ilustra.', { title: 'Bisagras entre ideas' }),
    sc(6, 'Los signos también hablan: las comillas citan o presentan un nombre, los paréntesis aclaran y los dos puntos anuncian una explicación.', { title: 'Lo que hacen los signos' }),
  ], [
    x('cambia-palabra', 'Pon en cada hueco la palabra que dice lo mismo que la tachada. Sobran dos.', { doc: SUENO, frases: [[1, 'el reloj interno que ', 'regula', ' el sueño'], [2, 'una hormona que el cerebro ', 'libera', ' cuando oscurece'], [6, 'no significa ', 'justificarlo', ' todo']],
      ...F(['controla', 0, '¿Qué hace el reloj con el sueño: lo impide, lo acorta o lo maneja?'], ['suelta', 1, '¿Qué hace el cerebro con la hormona cuando llega la noche?'], ['darle la razón en', 2, '¿Qué se evita hacer con todo lo que hagan los adolescentes?'], ['prohíbe', null, 'El reloj no impide dormir: decide la hora.'], ['compra', null, 'En el cuerpo nadie paga por las hormonas.']), bien: 'La palabra cambia; lo que dice la oración, no.' },
      'Regular es controlar, liberar es soltar y justificar, dar la razón: cada una se prueba dentro de su oración.', 'Pon cada opción en la oración y léela completa: la buena no cambia el sentido.'),
    x('tira-referente', 'Ata cada palabra a aquello a lo que apunta.', { doc: SUENO, texto: 'Conviene buscar |soluciones| que trabajen con |ese reloj| y no contra |los adolescentes|. Él no se apaga por orden de nadie; ellas, en cambio, sí se pueden escoger.',
      ...T(['«Él»', 1, 'Pon en su lugar lo que ataste: ¿qué es lo que no se apaga?'], ['«ellas»', 0, 'Pon en su lugar lo que ataste: ¿qué se puede escoger?']), bien: 'Género, número y sentido llevan al referente.' },
      '«Él» es masculino singular y no se apaga: el reloj. «Ellas» es femenino plural y se escogen: las soluciones.', 'Busca hacia atrás lo que concuerde en género y número y después prueba el sentido.'),
    x('bisagras', 'Pon en cada hueco la palabra que une las dos ideas. Sobran dos.', { doc: SUENO, pares: [['Su mamá cree que es por el celular.', 'buena parte de la explicación está en su cuerpo.'], ['La melatonina llega cerca de las once.', 'un joven que se acuesta a las nueve se queda mirando el techo.'], ['Apagar el celular una hora antes ayuda.', 'levantarse siempre a la misma hora.']],
      ...F(['Sin embargo,', 0, 'Opone: ¿dónde la segunda idea contradice a la primera?'], ['Por eso', 1, 'Concluye: ¿dónde la segunda idea es resultado de la primera?'], ['También ayuda', 2, 'Suma: ¿dónde la segunda idea va en la misma dirección?'], ['Porque', null, 'Daría la causa de lo anterior y ninguna segunda idea lo es.'], ['Por ejemplo,', null, 'Ninguna segunda idea es un caso de la primera.']), bien: 'Se oponen, se concluye y se suma.' },
      'La mamá y la biología se oponen, la hora de la melatonina trae la consecuencia y los hábitos se suman.', 'Antes de mirar las fichas, di qué hace la segunda idea: ¿choca, resulta o agrega?'),
    x('signo-oficio', 'Ata cada oficio al signo que lo hace.', { doc: SUENO, texto: 'La luz de las pantallas |(|sobre todo la azul) retrasa la melatonina todavía más|.| Significa dejar de llamar |«|pereza» a lo que en parte es biología.',
      ...T(['abre una aclaración', 0, 'Busca el signo que encierra cuál luz es.'], ['toma distancia de una palabra', 2, 'Busca la palabra que usan otros y el autor no acepta.']), bien: 'El paréntesis precisa; las comillas toman distancia.' },
      'El paréntesis precisa qué luz es; las comillas marcan la palabra «pereza», que el autor no comparte.', 'Mira qué queda dentro de cada signo y si el autor lo diría con su propia voz.'),
    x('pista-tipo', 'Cada pista está en una oración. Átala.', { doc: SUENO, lineas: ['A las once de la noche, Daniela no tiene sueño.', 'La melatonina prepara al cuerpo para dormir.', 'Las faltas bajaron cuando retrasaron la entrada.', 'Conviene apagar el celular una hora antes.'],
      ...T(['un caso concreto', 0, 'Busca la oración con una persona y una hora.'], ['para qué sirve algo', 1, 'Busca la que dice qué hace una sustancia.'], ['el resultado de un cambio', 2, 'Busca la que compara antes y después.'], ['un consejo', 3, 'Busca la que dice qué es bueno hacer.']), bien: 'Caso, explicación, resultado y consejo.' },
      'El texto abre con un caso, explica la hormona, muestra un resultado y termina con consejos.', 'Pregunta a cada oración qué hace: ¿presenta a alguien, explica, compara o recomienda?'),
    x('comprueba-apuesta', 'Alguien dijo: «Retrasar la entrada solo haría que se acostaran más tarde». Subraya la oración del párrafo 4 que lo desmiente.', { doc: SUENO, nums: [4], apuesta: 'Si entran más tarde, se acostarán más tarde.', ...S(['4.1'], { '4.0': 'Dice qué hicieron los colegios, no qué pasó con la hora de acostarse.', '4.2': 'Habla de faltas y de notas, no de la hora de acostarse.', '4.3': 'Cuenta las dificultades del cambio.' }), bien: 'No se acostaron más tarde: durmieron más.' },
      'La segunda oración del párrafo 4 dice que no se acostaron más tarde, como se temía, sino que durmieron más.', 'Busca la oración que habla justamente de a qué hora se acostaron.'),
    x('descarta-prueba', 'Estas tres opciones son falsas. Ata cada una a una oración que la desmiente.', { doc: SUENO, nums: [2, 3, 6], pregunta: 'Queda en pie', queda: 'El reloj del sueño de un adolescente va más tarde que el de un niño.',
      ...T(['A un adolescente le bastan seis horas de sueño.', 4, 'Busca la oración que dice cuántas horas se recomiendan.'], ['La falta de sueño solo hace bostezar.', 5, 'Busca la oración que nombra la memoria y el ánimo.'], ['Entender el reloj es perdonarlo todo.', 6, 'Busca la oración que dice qué no significa entender.']), bien: 'Cada opción cae con una oración del texto.' },
      'Se recomiendan entre ocho y diez horas, la falta de sueño afecta la memoria y entender no es justificarlo todo.', 'Saca la palabra clave de cada opción y busca qué dice el texto justo sobre ella.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en este resumen.', { doc: SUENO, lineas: ['El reloj del sueño se corre en la adolescencia.', 'Daniela mira el techo.', 'El horario del colegio no se corre con él.', 'Retrasar la entrada ayudó, aunque es difícil.', 'El domingo parece un viaje a otro país.', 'Conviene trabajar con el reloj y no contra él.'], ...S([1, 4], { 0: 'Es la causa que explica todo el texto.', 2: 'Es el problema que trae ese corrimiento.', 3: 'Es la prueba de que hay una salida.', 5: 'Es la conclusión del autor.' }), bien: 'Quedan causa, problema, prueba y conclusión.' },
      'El techo y el viaje son imágenes que ilustran: las ideas quedan completas sin ellas.', 'Una imagen o una comparación se puede quitar; una causa o una conclusión, no.'),
  ]);

  const MURALES = {
    id: 'icf-murales', title: 'Las paredes que cuentan el barrio',
    paras: [
      'Hace diez años, la calle principal del barrio era una fila de muros grises con avisos de «se vende» y grafitis sin firma. Hoy, los buses turísticos se detienen allí para que los visitantes fotografíen más de cuarenta murales pintados por artistas del sector. Lo que empezó como una jornada de limpieza organizada por la junta de acción comunal se convirtió en uno de los recorridos más visitados de la ciudad.',
      'Los murales no son decoración al azar. Cada uno cuenta un episodio de la historia del barrio: la llegada de las primeras familias desplazadas del campo, la construcción del acueducto comunitario con trabajo de los propios vecinos, los partidos de fútbol en el potrero que hoy es una cancha. «Pintar es nuestra manera de que no se olvide lo que costó levantar esto», explica Yeison Mosquera, uno de los artistas.',
      'El recorrido trajo beneficios visibles. Abrieron cafeterías y tiendas de recuerdos, varios jóvenes trabajan como guías y algunos artistas reciben encargos de otras ciudades. La junta calcula que unas trescientas personas obtienen hoy algún ingreso relacionado con los visitantes, y que la calle es más segura porque siempre hay gente en ella.',
      'Sin embargo, no todos están contentos. Algunos vecinos se quejan del ruido, de la basura y de los visitantes que toman fotos de sus casas sin pedir permiso. Otros temen que el éxito haga subir los arriendos y que las familias de siempre terminen yéndose, como ha ocurrido en barrios de otras ciudades que se pusieron de moda.',
      'Para evitarlo, la junta propuso reglas: horarios para los recorridos, guías obligatorios del propio barrio y un aporte de cada visitante para mantener los murales y apoyar a las familias con arriendos más altos. La propuesta todavía se discute, pero deja clara una idea: un barrio puede abrir sus paredes al turismo sin dejar de pertenecer a quienes lo construyeron.',
    ],
  };
  const Q = preg(MURALES, 'lectura');
  return mundo('icf-lc-literal', 'Lo que Dice el Texto', 'lectura', [l1, l2], [
    ['icf-lc-literal-1', 'La idea central reúne lo que dicen todos los párrafos, sin quedarse en un detalle.',
      Q('¿Cuál de los siguientes enunciados resume mejor el texto?', ['Los murales atraen muchos turistas, pero la basura es el mayor problema del barrio', 'Un barrio convirtió sus muros en un recorrido turístico que trae beneficios y tensiones, y busca reglas para seguir siendo de sus vecinos', 'Los artistas del barrio reciben encargos de otras ciudades', 'Las juntas de acción comunal organizan jornadas de limpieza'], 1,
        'El texto recorre el origen de los murales, su sentido, sus beneficios, las quejas y la propuesta de reglas. Las demás opciones toman un solo detalle de un párrafo.',
        'El resumen tiene que valer para el principio y el final del texto, no solo para un párrafo.')],
    ['icf-lc-literal-1', 'Para saber la función de un párrafo, mira qué hace frente al anterior.',
      Q('El párrafo 4 cumple la función de:', ['Presentar las dificultades que trajo el éxito del recorrido', 'Explicar el significado de cada mural', 'Contar la historia de las primeras familias', 'Proponer las reglas para los recorridos'], 0,
        '«Sin embargo, no todos están contentos» anuncia el giro: el párrafo enumera el ruido, la basura, las fotos sin permiso y el miedo a los arriendos.',
        'Lee la primera oración del párrafo: indica qué viene después de los beneficios.')],
    ['icf-lc-literal-1', 'En una pregunta EXCEPTO, cada opción se busca en el texto; la que no está es la respuesta.',
      Q('Según el texto, son beneficios del recorrido, EXCEPTO:', ['Nuevas cafeterías y tiendas', 'Trabajo de guías para jóvenes', 'Encargos para los artistas', 'Arriendos más baratos para las familias'], 3,
        'Las tres primeras están en el párrafo 3. Los arriendos aparecen en el párrafo 4, pero como un temor de que suban, no como un beneficio.',
        'Vuelve al párrafo de los beneficios y marca cada opción que encuentres allí.')],
    ['icf-lc-literal-2', 'Una referencia se entiende buscando hacia atrás lo que concuerda con ella.',
      Q('En el párrafo 5, la expresión «para evitarlo» se refiere a evitar que:', ['Los buses turísticos dejen de llegar', 'Las familias de siempre tengan que irse del barrio', 'Los artistas pinten nuevos murales', 'La junta pierda el control de la cancha'], 1,
        'El párrafo anterior termina con el temor de que suban los arriendos y las familias se vayan; las reglas buscan evitar eso.',
        'Lee la última idea del párrafo 4: «lo» recoge lo que se acaba de decir.')],
    ['icf-lc-literal-2', 'El sentido de una palabra se prueba dentro de su oración.',
      Q('En el párrafo 2, la palabra «levantar» significa:', ['Construir con esfuerzo', 'Despertarse temprano', 'Subir un objeto pesado', 'Protestar contra algo'], 0,
        '«Lo que costó levantar esto» se refiere al barrio: construirlo con el trabajo de las familias, como el acueducto comunitario.',
        'Pregúntate qué es «esto» en la cita del artista y prueba cada opción en la oración.')],
    ['icf-lc-literal-2', 'Las comillas con un nombre al lado citan las palabras de una persona.',
      Q('En el párrafo 2, las comillas se usan para:', ['Destacar una palabra que el autor no acepta', 'Presentar el título de un mural', 'Reproducir lo que dice uno de los artistas', 'Indicar una frase en otro idioma'], 2,
        'Después de la cita viene «explica Yeison Mosquera, uno de los artistas»: las comillas reproducen sus palabras.',
        'Mira lo que viene justo después de las comillas: dice quién habla.')],
  ]);
})());
;
//#archivo js/courses/preicfes-lc-estructura.js
// Preicfes · Lectura Crítica · mundo 2 «Cómo se Arma un Texto» (spec 2026-11-25-preicfes-estructura): función de los párrafos,
// conectores y voces. Textos escritos para Zuka.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, F, T, P, S, preg, guion } = ICF;

  const PUENTES = {
    id: 'icf-luciernagas', title: 'La noche que dejó de parpadear',
    ficha: { autor: 'Elena Rojas, bióloga', fuente: 'Revista de ciencia para todos', fecha: 'Abril de 2026' },
    paras: [
      'Hace treinta años, en las afueras de muchos pueblos colombianos, las noches de mayo parpadeaban. Los niños atrapaban luciérnagas en frascos y las soltaban antes de dormir. Hoy, en esos mismos potreros, cuesta encontrar una docena de ellas en toda la noche.',
      'Para entender qué pasó hay que saber para qué brillan. La luz de una luciérnaga no es adorno: es un mensaje. Cada especie tiene su propio ritmo de destellos, y con él los machos anuncian quiénes son. Si la hembra reconoce el ritmo, responde con otro destello desde la hierba. Sin ese diálogo no hay pareja, y sin pareja no hay crías.',
      'La primera causa del silencio es, precisamente, la luz. Un bombillo blanco encendido toda la noche borra los destellos como un altavoz borra una conversación. En un experimento, los machos que volaban cerca de una lámpara dejaron de brillar casi por completo, aunque a pocos metros, en la oscuridad, otros seguían llamando.',
      'La segunda causa está en el suelo. Las larvas pasan meses bajo tierra comiendo caracoles y lombrices. Cuando un potrero húmedo se drena o se llena de insecticida, las larvas mueren sin que nadie lo note, porque nadie extraña a un animal que todavía no ha brillado.',
      'Algunos creen que la solución es criarlas y soltarlas. Sin embargo, soltar luciérnagas en un lugar iluminado y seco es como repartir cartas en un pueblo donde nadie puede leer: el mensaje sale, pero no llega. Primero hay que devolverles la oscuridad y el barro.',
      'Por eso las propuestas más sensatas son también las más sencillas: bombillos de luz cálida, dirigidos hacia abajo y apagados después de la medianoche; franjas de pasto alto sin veneno junto a las quebradas. Cuesta poco y se nota pronto. En un colegio rural que cambió sus lámparas, los estudiantes contaron tres destellos el primer año y más de cuarenta al tercero. Una noche que vuelve a parpadear es la prueba de que el suelo y el cielo de un lugar siguen vivos.',
    ],
  };
  const l1 = leccion('icf-lc-estructura-1', 'Función de cada párrafo', guion(
    ['Todo párrafo trabaja', 'Un párrafo presenta, explica, da causas, pone un ejemplo, responde una objeción o concluye. Su oficio se ve frente a los demás.'],
    ['Las primeras palabras', '«La primera causa», «Sin embargo» o «Por eso» anuncian lo que viene.'],
    ['El orden importa', 'Si explicas antes para qué brilla un insecto, después se entiende por qué la luz lo apaga.'],
    ['La comparación', 'Una comparación no agrega un dato: hace ver el que ya se dio.']), [
    x('mapa-margen', 'Lleva al margen la función de cada párrafo. Sobra una nota.', { doc: PUENTES,
      ...F(['contrasta antes y hoy', 0, 'Busca «Hace treinta años» y «Hoy».'], ['explica para qué sirve la luz', 1, 'Busca el que habla del mensaje.'], ['da una causa visible', 2, 'Busca la causa que se ve de noche.'], ['da una causa escondida', 3, 'Busca la causa que nadie nota.'], ['responde a otra solución', 4, 'Busca «Algunos creen».'], ['propone y concluye', 5, 'Busca «Por eso».'], ['cuenta un viaje de la autora', null, 'La autora no narra ningún viaje.']),
      luz: [[1, 'Hace treinta años'], [2, 'para qué brillan'], [3, 'La primera causa'], [4, 'La segunda causa'], [5, 'Algunos creen'], [6, 'Por eso']], bien: 'Cada comienzo anunciaba su oficio.' },
      'Contraste, explicación, dos causas, respuesta a otra solución y propuesta: las primeras palabras lo anuncian.', 'Lee solo el comienzo de cada párrafo y di qué anuncia antes de mirar las notas.'),
    x('ordena-texto', 'Se desordenaron los comienzos. El primero está en su puesto: ordena los demás.', { doc: PUENTES, fija: 1, ini: [0, 3, 1, 4, 2], tiras: ['Hace treinta años, en las afueras de muchos pueblos colombianos, las noches de mayo parpadeaban.', 'Para entender qué pasó hay que saber para qué brillan.', 'La primera causa del silencio es, precisamente, la luz.', 'La segunda causa está en el suelo.', 'Por eso las propuestas más sensatas son también las más sencillas: bombillos de luz cálida, dirigidos hacia abajo y apagados después de la medianoche; franjas de pasto alto sin veneno junto a las quebradas.'],
      mira: ['', '«Qué pasó» recoge lo que se acaba de contar.', 'Antes de las causas hace falta entender la luz.', 'Va detrás de otra que se anunció como la inicial.', '«Por eso» saca una conclusión de lo ya explicado.'], bien: 'Contraste, explicación, causa, causa y propuesta.' },
      'Primero el cambio, luego la explicación, las dos causas en orden y la propuesta que sale de ellas.', 'Guíate por «para entender», «primera», «segunda» y «por eso».'),
    x('pista-tipo', 'Ata cada función a la oración que la cumple.', { doc: PUENTES, lineas: ['Las noches de mayo parpadeaban.', 'La luz es un mensaje.', 'Es como repartir cartas donde nadie lee.', 'Conviene usar bombillos de luz cálida.'],
      ...T(['evoca cómo era antes', 0, 'Busca la oración en pasado.'], ['define para qué sirve algo', 1, 'Busca la que dice qué es.'], ['compara para que se entienda', 2, 'Busca la que pone una cosa junto a otra.'], ['recomienda', 3, 'Busca la que dice qué es mejor hacer.']), bien: 'Evocar, definir, comparar y recomendar.' },
      '«Parpadeaban» evoca, «es un mensaje» define, «como» compara y «conviene» recomienda.', 'Mira el verbo o la palabra que hace el trabajo en cada oración.'),
    x('pilares', 'El techo es la idea central. Lleva abajo lo que la sostiene y al patio lo que adorna.', { doc: PUENTES, idea: 'Las luciérnagas vuelven si se les devuelve la oscuridad y el barro',
      ...F(['La lámpara apagó el brillo de los machos.', 0, '¿Muestra que la oscuridad importa?'], ['Sin destellos no hay pareja.', 0, '¿Explica por qué importa verse?'], ['Las larvas viven en suelo húmedo.', 0, '¿Muestra que el barro importa?'], ['Los niños usaban frascos.', 1, 'Si usaran cajas, ¿cambiaría la idea?'], ['Las noches eran de mayo.', 1, 'Si fueran de junio, ¿cambiaría la idea?']), bien: 'Tres razones sostienen; dos recuerdos adornan.' },
      'El experimento, el diálogo de luces y el suelo sostienen la idea; los frascos y el mes solo ambientan.', 'Quita cada oración y pregunta si la idea sigue igual de firme.'),
    x('talla-idea', 'Tres resúmenes del párrafo 3: pon cada uno en su talla.', { doc: PUENTES, p: 3, rot: ['se queda en un detalle', 'justa', 'dice de más'],
      ...F(['Hubo un experimento con machos.', 0, 'Es cierto, pero ¿para qué se cuenta?'], ['La luz artificial borra los destellos.', 1, 'Compárala con la primera oración y con el experimento.'], ['Toda luz mata a las luciérnagas.', 2, 'Compara «mata» y «toda» con lo que dice el párrafo.']),
      luz: [[3, 'borra los destellos']], bien: 'Ni el ejemplo solo ni una exageración.' },
      'El experimento es la prueba; la idea es que la luz borra los destellos. Ninguna oración dice que las mate.', 'La idea justa vale para la primera oración y para el experimento.'),
    x('comprueba-apuesta', 'Subraya en el párrafo 5 la oración que **responde** a quienes quieren criarlas y soltarlas.', { doc: PUENTES, nums: [5], apuesta: 'Soltarlas no basta si el lugar sigue igual.', ...S(['5.1'], { '5.0': 'Esa presenta lo que otros creen.', '5.2': 'Esa dice qué hacer en lugar de eso.' }), bien: '«Sin embargo» abre la respuesta.' },
      'Después de presentar la idea ajena, «Sin embargo» introduce la respuesta con una comparación.', 'Busca el conector que opone la opinión de otros a la de la autora.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: PUENTES, nums: [2, 4], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['Cada especie tiene su ritmo.', 0, 'Léela junto a la tercera oración del párrafo 2.'], ['Dos especies vecinas no se confunden de pareja.', 1, '¿Qué pasa si cada una tiene su propio ritmo?'], ['Las larvas comen caracoles.', 0, 'Léela junto a la segunda oración del párrafo 4.'], ['Las larvas brillan más que los adultos.', 2, '¿Alguna oración compara esos brillos?']),
      luz: [[2, 'su propio ritmo'], [4, 'comiendo caracoles']], bien: 'Escrito, pensado o inventado.' },
      'El ritmo y los caracoles están escritos; que no se confundan sale del ritmo propio; el brillo comparado no está.', 'Busca primero si está escrita; si no, de qué oración saldría.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: PUENTES, lineas: ['Las luciérnagas han disminuido.', 'Los frascos eran de los niños.', 'Su luz es un mensaje de pareja.', 'La luz artificial y el suelo dañado lo impiden.', 'Un bombillo se parece a un altavoz.', 'Hay que devolverles oscuridad y barro.'], ...S([1, 4], { 0: 'Es el cambio que abre el texto.', 2: 'Es la explicación que sostiene lo demás.', 3: 'Son las dos causas.', 5: 'Es la propuesta.' }), bien: 'Cambio, explicación, causas y propuesta.' },
      'Los frascos ambientan y el altavoz compara: sin ellos la idea queda completa.', 'Una comparación y un recuerdo se pueden quitar; una causa, no.'),
  ]);

  const TRUEQUE = {
    id: 'icf-trueque', title: 'Un mercado sin billetes',
    ficha: { autor: 'Andrés Cuaical, periodista', fuente: 'Semanario del suroccidente', fecha: 'Febrero de 2026' },
    paras: [
      'El último sábado de cada mes, en una plaza del Cauca, nadie trae dinero. Las familias del páramo bajan con papa y ulluco; las del valle suben con plátano y panela. A las siete empieza el trueque y, antes del mediodía, cada quien regresa a su casa con lo que no puede sembrar.',
      'A primera vista parece una costumbre del pasado. No obstante, el mercado actual es joven: se reanudó hace unos veinte años, cuando los precios del transporte subieron tanto que a muchos campesinos les salía más caro vender su papa que dejarla en la tierra. El trueque nació entonces como una respuesta a un problema muy moderno.',
      'Su funcionamiento también desmiente la idea de que todo vale lo mismo. Hay equivalencias que se acuerdan cada temporada; por ejemplo, una arroba de papa por tres libras de panela. Si una cosecha se daña, las equivalencias se discuten de nuevo, ya que el precio justo no es el más alto ni el más bajo, sino el que permite que ambos vuelvan el mes siguiente.',
      'Además, en la plaza circulan cosas que no caben en una balanza. Las mayoras cambian semillas y, con ellas, instrucciones: a qué luna sembrar, qué planta poner al lado. Nadie les pone precio a esos consejos, pero todos saben quién los dio y a quién hay que devolvérselos. Un joven de la ciudad llegó con una bicicleta arreglada y se fue con frijol y con una receta.',
      'Ahora bien, el trueque no reemplaza al dinero. Los útiles escolares, la medicina y el bus se pagan con billetes; por lo tanto, las familias siguen vendiendo una parte de lo que siembran. Lo que cambia es la proporción: mientras más se cubre con el intercambio, menos dependen de un precio que no deciden.',
      'En resumen, el mercado sin billetes no es una nostalgia ni una solución para todo. Es una manera de que la distancia entre el frío y el calor, que antes los separaba, los obligue a encontrarse.',
    ],
  };
  const l2 = leccion('icf-lc-estructura-2', 'Conectores y relaciones', guion(
    ['Bisagras', '«No obstante» opone; «ya que» da la causa; «por lo tanto», la consecuencia; «además» suma; «en resumen» recoge.'],
    ['Causa o consecuencia', '«Ya que» y «porque» van antes de la causa; «por eso» y «por lo tanto», antes de lo que resulta.'],
    ['Matizar', '«Ahora bien» no niega lo anterior: le pone un límite.'],
    ['Sin conector', 'Los dos puntos también unen: anuncian la explicación de lo que se dijo.']), [
    x('bisagras', 'Pon en cada hueco la palabra que une las dos ideas. Sobran dos.', { doc: TRUEQUE, pares: [['Parece una costumbre del pasado.', 'el mercado actual es joven.'], ['Las equivalencias se discuten de nuevo,', 'el precio justo permite que ambos vuelvan.'], ['La medicina se paga con billetes;', 'las familias siguen vendiendo una parte.']],
      ...F(['No obstante,', 0, 'Opone: ¿dónde la segunda idea contradice lo que parecía?'], ['ya que', 1, 'Da la razón: ¿dónde lo segundo explica lo primero?'], ['por lo tanto,', 2, 'Concluye: ¿dónde lo segundo resulta de lo primero?'], ['Es decir,', null, 'Repetiría lo mismo con otras palabras: aquí ninguna repite.'], ['por ejemplo,', null, 'Ninguna segunda idea es un caso de la primera.']), bien: 'Oponer, dar razón y concluir.' },
      'Lo viejo choca con lo joven, el precio justo es la razón y vender es la consecuencia.', 'Tapa las fichas y di con tus palabras qué pasa entre las dos ideas.'),
    x('pinta-tipos', 'Pinta cada oración según lo que anuncia su conector.', { doc: TRUEQUE, plumas: ['opone o limita', 'suma', 'da causa o resultado'],
      ...P(['No obstante, el mercado es joven.', 0, '¿La idea choca, se agrega o explica?'], ['Además, circulan cosas que no se pesan.', 1, '¿La idea choca, se agrega o explica?'], ['Por lo tanto, siguen vendiendo.', 2, '¿La idea choca, se agrega o resulta de otra?'], ['Ahora bien, no reemplaza al dinero.', 0, '¿Se niega todo, se agrega o se pone un tope?'], ['Se discuten, ya que una cosecha se dañó.', 2, '¿La segunda parte explica la primera?']), bien: 'Tres familias de conectores.' },
      '«No obstante» y «ahora bien» limitan, «además» suma y «por lo tanto» y «ya que» unen causa y resultado.', 'Lee la oración con otro conector de la misma familia: si sigue igual, vas bien.'),
    x('pasos-del-proceso', 'Ordena la cadena que hizo renacer el trueque. El primer paso está en su puesto.', { que: 'la cadena de causas', de: 'De los fletes al trueque', fija: 1, ini: [0, 2, 3, 1], tiras: ['Subió el precio del transporte.', 'Salió más caro vender la papa que dejarla.', 'Los campesinos buscaron otra salida.', 'Se reanudó el trueque.'], mira: ['', 'Vender cuesta más cuando algo subió.', 'Se busca salida cuando vender ya no sirve.', 'Es la respuesta que encontraron.'], bien: 'Cada hecho empuja al siguiente.' },
      'El flete encarece la venta, vender deja de servir, se busca salida y renace el trueque.', 'Pregunta de cada hecho qué tuvo que pasar antes.'),
    x('tira-referente', 'Ata cada palabra a aquello a lo que apunta.', { doc: TRUEQUE, texto: '|Las mayoras| cambian |semillas| y, con ellas, instrucciones. Un joven llegó con |una bicicleta| y la dejó por frijol.',
      ...T(['«ellas»', 1, 'Pon en su lugar lo que ataste: ¿con qué van las instrucciones?'], ['«la»', 2, 'Pon en su lugar lo que ataste: ¿qué dejó el joven?']), bien: 'Con las semillas van los consejos.' },
      'Las instrucciones acompañan a las semillas, y lo que el joven deja es la bicicleta.', 'Comprueba género, número y sentido poniendo el candidato en su lugar.'),
    x('signo-oficio', 'Ata cada oficio al signo que lo hace.', { doc: TRUEQUE, texto: 'Las familias bajan con papa|;| las del valle suben con panela. Con las semillas van instrucciones|:| a qué luna sembrar|,| qué planta poner al lado|.|',
      ...T(['separa dos ideas paralelas', 0, 'Busca el signo entre quienes bajan y quienes suben.'], ['anuncia en qué consisten', 1, 'Busca el signo antes de la lista de consejos.']), bien: 'Punto y coma y dos puntos.' },
      'El punto y coma separa lo que hacen unos y otros; los dos puntos anuncian cuáles son las instrucciones.', 'Mira qué hay antes y después de cada signo.'),
    x('sella-parrafo', '«Según el texto, el trueque sirve para todo esto, **EXCEPTO**:» Ata cada opción.', { doc: TRUEQUE,
      ...T(['Conseguir lo que no se puede sembrar', 0, 'Busca con qué regresa cada quien.'], ['Pasar saberes', 3, 'Busca lo que no cabe en la balanza.'], ['Depender menos de los precios', 4, 'Busca lo que cambia con la proporción.'], ['Comprar los útiles escolares', 6, 'Los útiles se nombran: ¿cómo se pagan?']),
      luz: [[1, 'lo que no puede sembrar'], [4, 'instrucciones'], [5, 'menos dependen de un precio']], bien: 'Los útiles se pagan con billetes.' },
      'El texto dice que los útiles se pagan con billetes; las otras tres opciones están en los párrafos 1, 4 y 5.', 'Que una palabra aparezca no basta: mira qué se dice de ella.'),
    x('ajusta-alcance', 'Mueve cada perilla hasta que la oración diga lo mismo que el texto.', { doc: TRUEQUE, filas: [{ antes: 'El trueque al dinero', topes: ['lo reemplaza', 'lo prohíbe', 'lo complementa'], va: 2 }, { antes: 'Las equivalencias', topes: ['cambian según la temporada', 'nunca cambian', 'las fija el gobierno'], va: 0 }, { antes: 'El mercado actual es', topes: ['milenario', 'reciente', 'de la Colonia'], va: 1 }], mira: ['Relee el comienzo del párrafo 5.', 'Relee la segunda oración del párrafo 3.', 'Relee lo que opone «No obstante» en el párrafo 2.'], luz: [[5, 'no reemplaza al dinero'], [3, 'se acuerdan cada temporada'], [2, 'el mercado actual es joven']], bien: 'Ni más ni menos de lo dicho.' },
      'No reemplaza al dinero, las equivalencias se acuerdan cada temporada y el mercado tiene unos veinte años.', 'Busca la oración exacta y compara el verbo.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: TRUEQUE, lineas: ['El trueque respondió al alza del transporte.', 'El trueque empieza a las siete.', 'Tiene equivalencias acordadas.', 'También pasa saberes.', 'El joven traía una bicicleta.', 'Convive con el dinero.'], ...S([1, 4], { 0: 'Es la causa del mercado actual.', 2: 'Es cómo funciona.', 3: 'Es lo que agrega «Además».', 5: 'Es el límite que pone «Ahora bien».' }), bien: 'Causa, reglas, saberes y límite.' },
      'La hora y la bicicleta son detalles; las otras cuatro corresponden a lo que anuncia cada conector.', 'Guarda una idea por cada conector importante.'),
  ]);

  const RELATO = {
    id: 'icf-radio', title: 'La voz de las cinco',
    ficha: { autor: 'Mateo Salcedo, cronista', fuente: 'Libro de crónicas de provincia', fecha: 'Marzo de 2026' },
    paras: [
      'Cuando llegué a la emisora, a las cuatro y media, la puerta estaba abierta y olía a café. Me habían dicho que Berta Luna no daba entrevistas. «No da entrevistas porque nadie madruga», me corrigió el vigilante, y siguió barriendo.',
      'Berta tiene setenta y un años y lleva cuarenta y seis diciendo la hora. Su programa, que se oye en once veredas, empieza con el clima, sigue con los mensajes y termina con los cumpleaños. Los críticos de la capital lo han llamado un fósil; un profesor de comunicación escribió, en cambio, que es «la red social más antigua del departamento».',
      '«Yo no soy periodista», advierte ella. «Yo soy un corredor». Señala una pila de papeles doblados: «Doña Inés, que mandó los pollos en el bus de las seis». «Al hijo de Arcesio, que llame». Antes de que hubiera señal en la montaña, esos papeles decidían si alguien bajaba o no a recibir a un enfermo.',
      'Le pregunto si el celular no acabó con todo eso. Se ríe. Cuenta que hace dos inviernos se cayó la antena y estuvieron nueve días incomunicados. Según el alcalde de entonces, la emisora evitó una tragedia, porque avisó por dónde se podía cruzar el río. Berta no lo cuenta así: dice que ella solo leyó lo que la gente le llevó en la mano.',
      'A las cinco en punto se enciende el bombillo rojo. La mujer que hace un momento hablaba bajito se endereza y su voz llena el cuarto. Afuera sigue oscuro y hace mucho frío en la montaña. Pienso que en once veredas alguien acaba de encender un fogón, y que ese alguien, sin conocerla, le está diciendo buenos días.',
      'Salgo con el sol. En la puerta ya hay dos personas con papeles doblados y un niño que pregunta si todavía alcanza a felicitar a su abuela. El vigilante me pregunta si dio la entrevista. Le digo la verdad: que hablé muy poco y que, por primera vez en años, escuché un programa completo.',
    ],
  };
  const l3 = leccion('icf-lc-estructura-3', 'Voces del texto', guion(
    ['¿Quién habla?', 'En una crónica habla el narrador, pero deja oír a otros: entre comillas, o con «según», «dice», «cuenta».'],
    ['Citar o contar', '«Soy un corredor», dice ella, es cita directa. Dice que es un corredor, es cita indirecta: la cuenta otro.'],
    ['Voces que chocan', 'El mismo hecho puede sonar distinto según quién lo cuente: el alcalde habla de tragedia evitada; ella, de leer papeles.'],
    ['El narrador también opina', '«Pienso que» marca una idea suya, no un hecho.']), [
    x('pinta-voces', 'Pinta cada idea con quien la sostiene.', { doc: RELATO, plumas: ['el cronista', 'Berta', 'otros'],
      ...P(['Soy un corredor, no una periodista.', 1, 'Busca quién habla entre comillas de sí misma.'], ['El programa es un fósil.', 2, 'Busca quiénes lo «han llamado» así.'], ['La puerta estaba abierta y olía a café.', 0, '¿Quién llegó y contó lo que vio?'], ['La emisora evitó una tragedia.', 2, 'Busca la palabra «según».'], ['Alguien acaba de encender un fogón.', 0, 'Busca el verbo «Pienso».']), bien: 'Comillas, «según» y primera persona.' },
      'Berta habla de sí entre comillas; los críticos y el alcalde son otros; lo visto y lo pensado es del cronista.', 'Busca las marcas de cada voz: comillas, «según» o un verbo en primera persona.'),
    x('genero-o-cita', '¿Es cita **directa** (palabras exactas) o **indirecta** (contada por otro)?', { doc: RELATO, rot: ['cita directa', 'cita indirecta'],
      ...F(['«Yo no soy periodista», advierte ella.', 0, '¿Están sus palabras tal cual?'], ['Dice que ella solo leyó.', 1, '¿Están sus palabras tal cual?'], ['Según el alcalde, evitó una tragedia.', 1, '¿Habla el alcalde o lo cuentan?'], ['«No da entrevistas porque nadie madruga», me corrigió.', 0, '¿Están sus palabras tal cual?']), bien: 'Comillas: exactas. «Dice que»: contadas.' },
      'Con comillas se oyen las palabras exactas; con «dice que» o «según» las cuenta el cronista.', 'Mira si hay comillas o un «que» antes de lo dicho.'),
    x('voz-de-la-fuente', 'Cada quien ve el programa a su manera. Ata la frase a su dueño.', { ayuda: 'Tira un hilo desde cada frase hasta quien la diría.', doc: RELATO, portadas: [['Los críticos', 'de la capital'], ['El profesor', 'de comunicación'], ['El alcalde', 'de entonces'], ['Berta', 'la locutora']],
      ...T(['Es cosa del pasado', 0, 'Busca quién usa una imagen de algo muerto hace mucho.'], ['Conecta a la gente como pocas cosas', 1, 'Busca quién lo compara con una red.'], ['Salvó a muchos en el invierno', 2, 'Busca quién habla de tragedia.'], ['Solo paso recados', 3, 'Busca quién se quita importancia.']), bien: 'Cuatro miradas sobre lo mismo.' },
      '«Fósil» es de los críticos, «red social» del profesor, la tragedia del alcalde y el corredor, de Berta.', 'Busca en el texto la palabra que cada uno usa para hablar del programa.'),
    x('donde-mirar', 'Lleva cada pregunta al párrafo donde la buscarías.', { doc: RELATO,
      ...F(['¿Cuántos años lleva al aire?', 1, 'Busca el comienzo que da edades.'], ['¿Qué pasó con la llegada del celular?', 3, 'Busca el comienzo que nombra ese aparato.'], ['¿Qué ocurre cuando empieza el programa?', 4, 'Busca el comienzo que da la hora.']),
      luz: [[2, 'lleva cuarenta y seis'], [4, 'se cayó la antena'], [5, 'se endereza']], bien: 'Edades, celular y hora.' },
      'El párrafo 2 da las edades, el 4 pregunta por el celular y el 5 empieza a las cinco en punto.', 'Busca en los comienzos la palabra clave de cada pregunta.'),
    x('tira-referente', 'Ata cada palabra a aquello a lo que apunta.', { doc: RELATO, texto: '|Un profesor| defiende |el programa|. |Los críticos| lo llaman fósil; él, en cambio, piensa en una red social.',
      ...T(['«lo»', 1, 'Pon en su lugar lo que ataste: ¿qué es llamado fósil?'], ['«él»', 0, 'Pon en su lugar lo que ataste: ¿quién compara con una red?']), bien: 'El programa y el profesor.' },
      'Lo que llaman fósil es el programa; quien piensa en una red social es el profesor.', 'Comprueba si el candidato puede ser llamado fósil o pensar en una red.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: RELATO, nums: [3, 4], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['Estuvieron nueve días incomunicados.', 0, 'Léela junto a lo que pasó con la antena.'], ['Berta no presume de lo que hizo.', 1, '¿Cómo cuenta ella lo que el alcalde elogia?'], ['Los papeles traían recados.', 1, 'Nadie los llama así: lee los dos ejemplos.'], ['El alcalde era su amigo.', 2, '¿Alguna oración habla de su relación?']),
      luz: [[4, 'nueve días incomunicados'], [4, 'Berta no lo cuenta así']], bien: 'La modestia se ve, no se nombra.' },
      'Los nueve días están escritos; la modestia y los recados se deducen; la amistad se inventa.', 'Fíjate en cómo habla Berta, no solo en lo que dice.'),
    x('linea-vida', 'Lleva cada hecho a su momento en la mañana del cronista.', { doc: RELATO, rot: ['antes de las cinco', 'a las cinco', 'con el sol'],
      ...F(['El vigilante barre', 0, '¿Pasa al llegar o al salir?'], ['Berta señala los papeles', 0, '¿Ya estaba al aire cuando conversaba?'], ['Se enciende el bombillo rojo', 1, 'Busca la hora exacta.'], ['Reconoce que habló muy poco', 2, '¿A quién se lo dice y cuándo?']), luz: [[5, 'A las cinco en punto'], [6, 'Salgo con el sol']], bien: 'Llegada, programa y salida.' },
      'Al llegar ve al vigilante y conversa; a las cinco empieza el programa; con el sol sale y lo cuenta.', 'Busca las horas y las señales de luz del texto.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: RELATO, lineas: ['Un cronista visita a una locutora de madrugada.', 'Olía a café.', 'Su programa lleva mensajes a once veredas.', 'Unos lo creen viejo y otros, necesario.', 'El vigilante barría.', 'El cronista termina escuchando.'], ...S([1, 4], { 0: 'Es la situación que se cuenta.', 2: 'Es lo que hace el programa.', 3: 'Son las voces que chocan.', 5: 'Es el cambio del narrador.' }), bien: 'Situación, oficio, voces y cambio.' },
      'El café y la escoba crean ambiente; las demás dicen qué pasa, qué se discute y cómo termina.', 'Deja lo que alguien necesitaría para entender de qué trata la crónica.'),
  ]);

  const BARRO = {
    id: 'icf-barro', title: 'Lo que guarda una vasija',
    paras: [
      'En un taller de Ráquira, Consuelo Vargas amasa el barro con los talones. Su nieta la graba con el celular. «Si no lo pisa, se raja», explica la abuela, y la frase, que parece un consejo de cocina, resume cuatrocientos años de ensayo y error.',
      'Los manuales de ingeniería dicen lo mismo con otras palabras. Al amasar la arcilla salen las burbujas de aire; si quedan atrapadas, se dilatan con el calor del horno y rompen la pieza. Consuelo no usa la palabra «dilatación». Sin embargo, sabe por el sonido del golpe si una vasija va a resistir.',
      'Según la arqueóloga Lucía Peña, ese saber no es menos exacto que el de los libros: «Es una ciencia que se guardó en las manos porque nadie la escribió». Otros investigadores son más prudentes. Advierten que algunas costumbres del taller no mejoran la pieza y se conservan solo por respeto a los mayores.',
      'El problema es que las manos no duran. De los treinta hornos de leña que había en la vereda quedan nueve, ya que el humo fue prohibido cerca del pueblo y un horno eléctrico cuesta más que una cosecha. Además, los jóvenes prefieren trabajos con sueldo fijo.',
      'Por eso la nieta graba. Al principio quería mostrar a su abuela en las redes; ahora, en cambio, anota tiempos, temperaturas y sonidos en una tabla. Los números empezaron a mostrar cosas que la abuela hacía sin decirlas: que amasa más tiempo los días húmedos, por ejemplo, o que cambia de leña cuando el horno silba. No pretende reemplazar el taller por un archivo. Quiere que, si algún día alguien vuelve a encender los hornos, no tenga que empezar otra vez por las vasijas rajadas.',
      'Una vasija guarda agua, pero también guarda decisiones. Escuchar a quien las tomó es más barato que volver a equivocarse durante cuatro siglos.',
    ],
  };
  const Q = preg(BARRO, 'lectura');
  return mundo('icf-lc-estructura', 'Cómo se Arma un Texto', 'lectura', [l1, l2, l3], [
    ['icf-lc-estructura-1', 'La función de un párrafo se ve frente al anterior.', Q('El párrafo 2 cumple la función de:', ['Contradecir lo que dice la abuela', 'Explicar con otras palabras por qué la frase de la abuela es cierta', 'Narrar la historia de los manuales', 'Proponer un horno nuevo'], 1, 'Empieza con «dicen lo mismo con otras palabras» y explica las burbujas de aire.', 'Lee la primera oración y compárala con la cita del párrafo 1.')],
    ['icf-lc-estructura-1', 'Un buen título recoge la idea de todo el texto.', Q('¿Cuál enunciado recoge mejor la idea central?', ['Los hornos de leña contaminan el pueblo', 'Las redes sociales dañan los oficios', 'La ingeniería reemplazó a los alfareros', 'El saber de los oficios merece escucharse y registrarse antes de que se pierda'], 3, 'El texto muestra un saber exacto, por qué se pierde y cómo se registra; el final pide escucharlo.', 'Debe valer para la abuela, la arqueóloga, los hornos y la nieta.')],
    ['icf-lc-estructura-2', '«Ya que» introduce la causa de lo que se acaba de decir.', Q('En el párrafo 4, «ya que» introduce:', ['La causa de que queden pocos hornos', 'Una consecuencia de que los jóvenes se vayan', 'Un ejemplo de horno eléctrico', 'Una objeción a la prohibición'], 0, 'Quedan nueve hornos porque el humo se prohibió y el horno eléctrico es caro.', 'Pregunta «¿por qué?» a lo que va antes del conector.')],
    ['icf-lc-estructura-2', '«En cambio» contrasta dos momentos o dos ideas.', Q('En el párrafo 5, la expresión «en cambio» contrasta:', ['A la abuela con la nieta', 'El archivo con el taller', 'Lo que la nieta quería al principio con lo que hace ahora', 'Las redes con los libros'], 2, '«Al principio quería… ahora, en cambio, anota…»: dos propósitos de la misma persona.', 'Mira qué se dice antes y después de «ahora».')],
    ['icf-lc-estructura-3', '«Según» y las comillas muestran de quién es una idea.', Q('La idea de que el saber del taller «se guardó en las manos» la sostiene:', ['Consuelo Vargas', 'La nieta', 'La arqueóloga Lucía Peña', 'El autor del texto'], 2, 'Viene después de «Según la arqueóloga Lucía Peña», entre comillas.', 'Busca quién está antes de los dos puntos.')],
    ['icf-lc-estructura-3', 'Dos voces pueden estar de acuerdo en parte y discrepar en otra.', Q('Los «otros investigadores» del párrafo 3 se diferencian de la arqueóloga en que:', ['Creen que no todas las costumbres del taller sirven', 'Niegan que la abuela sepa hacer vasijas', 'Piensan que hay que prohibir los hornos', 'Defienden que todo está en los libros'], 0, 'Son «más prudentes»: advierten que algunas costumbres no mejoran la pieza, sin negar el resto.', 'Lee qué advierten y fíjate en la palabra «algunas».')],
  ]);
})());
;
//#archivo js/courses/preicfes-lc-argumento.js
// Preicfes · Lectura Crítica · mundo 3 «Tesis y Argumentos» (spec 2026-11-25-preicfes-estructura). Textos escritos para Zuka.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, F, T, P, S, preg, guion } = ICF;

  const RECREO = {
    id: 'icf-recreo', title: 'Devuélvannos el recreo',
    ficha: { autor: 'Camila Duarte, profesora', fuente: 'Columna de opinión de un diario regional', fecha: 'Abril de 2026' },
    paras: [
      'En muchos colegios el recreo se ha ido encogiendo sin que nadie lo decidiera en voz alta. Primero fueron cinco minutos para un anuncio; después, diez para recuperar una clase. Hoy hay jornadas de siete horas con un descanso que apenas alcanza para hacer la fila de la tienda. Sostengo que recortar el recreo no le gana tiempo al aprendizaje: se lo quita.',
      'La primera razón es que la atención se gasta. Cualquiera que haya dictado una sexta hora sabe que repetir una explicación a un grupo agotado toma más tiempo que darla una sola vez a un grupo despierto. Un estudio en escuelas rurales comparó dos horarios iguales, salvo por un segundo descanso de quince minutos: los cursos que lo tenían terminaron el mismo programa con menos tareas pendientes.',
      'La segunda razón es menos evidente. En el patio se aprende algo que no cabe en el tablero: ponerse de acuerdo sobre unas reglas, perder sin pelear, invitar a quien se quedó solo. Ningún taller de convivencia reemplaza esa práctica diaria, porque nadie aprende a negociar escuchando una charla sobre negociación.',
      'Se dirá que los resultados de las pruebas son bajos y que cada minuto cuenta. Es una preocupación legítima; la comparto. Pero contar minutos no es lo mismo que aprovecharlos. Si de una hora de clase solo se aprovecha la mitad, quitar el descanso para añadir otra hora igual es echar agua en un balde roto.',
      'También se dirá que en el recreo ocurren los conflictos. Es cierto que ocurren allí; no es cierto que el recreo los cause. Los conflictos llegan de la casa, del salón o del celular, y el patio es el lugar donde se ven. Cerrarlo para que no se vean se parece a romper el termómetro para bajar la fiebre.',
      'No pido recreos eternos. Pido dos descansos de veinte minutos, vigilados y con algo que hacer, y que durante un semestre se midan las tareas, las faltas y los conflictos. Si me equivoco, los datos lo dirán. Si no, habremos recuperado algo que nunca debimos gastar.',
    ],
  };
  const l1 = leccion('icf-lc-argumento-1', 'Tesis y razones', guion(
    ['La tesis', 'Es lo que el autor quiere que aceptes. A veces la anuncia: «sostengo que», «creo que».'],
    ['Las razones', 'Responden por qué. Sin ellas la tesis es solo una opinión.'],
    ['El contraargumento', 'Es lo que dirían otros: «se dirá que…». El autor lo trae para responderlo.'],
    ['El ejemplo y la analogía', 'Un dato prueba; una comparación hace ver. No son lo mismo.']), [
    x('subraya-tesis', 'Subraya la oración del párrafo 1 que dice lo que la columna va a **defender**.', { doc: RECREO, nums: [1], n: 1, va: ['1.3'], mira: { '1.0': 'Cuenta un cambio que se ha dado; todavía no defiende nada.', '1.1': 'Da dos casos de ese cambio.', '1.2': 'Describe lo que pasa hoy en las jornadas.' }, bien: '«Sostengo que» anuncia la tesis.' },
      'La última oración empieza con «Sostengo que»: lo demás prepara el terreno.', 'Busca el verbo con el que la autora toma posición.'),
    x('pieza-argumento', 'Ata cada pieza a la oración que cumple ese papel.', { doc: RECREO, lineas: ['Se dirá que cada minuto cuenta.', 'Recortar el recreo le quita tiempo al aprendizaje.', 'Contar minutos no es aprovecharlos.', 'Un grupo agotado necesita más explicaciones.'],
      ...T(['tesis', 1, 'Es lo que se defiende en toda la columna.'], ['argumento', 3, 'Es una razón a favor de lo que se defiende.'], ['contraargumento', 0, 'Es lo que dirían quienes piensan distinto.'], ['respuesta al contraargumento', 2, 'Contesta a quienes piensan distinto.']), bien: 'Tesis, razón, objeción y respuesta.' },
      'La tesis es lo defendido, el cansancio es una razón, «se dirá» trae la objeción y la diferencia entre contar y aprovechar la responde.', 'Pregunta en cada oración: ¿se defiende, se razona, se objeta o se contesta?'),
    x('mapa-margen', 'Lleva al margen qué hace cada párrafo. Sobra una nota.', { doc: RECREO,
      ...F(['presenta el problema y la tesis', 0, 'Busca «Sostengo».'], ['da una razón con un estudio', 1, 'Busca «La primera razón».'], ['da una razón de convivencia', 2, 'Busca «La segunda razón».'], ['responde a quien cuenta minutos', 3, 'Busca las pruebas y los minutos.'], ['responde a quien teme conflictos', 4, 'Busca «También se dirá».'], ['propone y se arriesga a medir', 5, 'Busca lo que pide.'], ['narra un recreo de su infancia', null, 'La autora no cuenta su infancia.']),
      luz: [[1, 'Sostengo que'], [2, 'La primera razón'], [3, 'La segunda razón'], [4, 'Se dirá que'], [5, 'También se dirá'], [6, 'Pido dos descansos']], bien: 'Tesis, dos razones, dos respuestas y una propuesta.' },
      'La columna anuncia su tesis, la apoya dos veces, responde dos objeciones y termina con una propuesta que se puede medir.', 'Lee los comienzos: «sostengo», «la primera», «se dirá», «pido».'),
    x('pilares', 'El techo es la tesis. Lleva abajo lo que la sostiene y al patio lo que no.', { doc: RECREO, idea: 'Recortar el recreo le quita tiempo al aprendizaje',
      ...F(['Con un segundo descanso quedaron menos tareas pendientes.', 0, '¿Muestra que descansar ayudó a avanzar?'], ['Un grupo cansado obliga a repetir.', 0, '¿Muestra que el cansancio gasta tiempo?'], ['En el patio se aprende a negociar.', 0, '¿Muestra un aprendizaje que se perdería?'], ['Hay fila en la tienda.', 1, 'Si no hubiera fila, ¿cambiaría la tesis?'], ['La columna salió en un diario regional.', 1, 'Si saliera en otro, ¿cambiaría la tesis?']), bien: 'Tres razones sostienen; dos datos sueltos, no.' },
      'El estudio, el cansancio y la negociación sostienen la tesis; la fila y el diario no la tocan.', 'Quita cada oración y mira si la tesis queda igual de firme.'),
    x('pinta-tipos', 'Pinta cada oración según lo que aporta.', { doc: RECREO, plumas: ['dato', 'comparación', 'opinión'],
      ...P(['Los cursos con segundo descanso terminaron el programa.', 0, '¿Se midió, se compara con otra cosa o se juzga?'], ['Es echar agua en un balde roto.', 1, '¿Se midió, se compara con otra cosa o se juzga?'], ['Es una preocupación legítima.', 2, '¿Se midió, se compara con otra cosa o se juzga?'], ['Se parece a romper el termómetro.', 1, '¿Se midió, se compara con otra cosa o se juzga?'], ['Nunca debimos gastarlo.', 2, '¿Se midió, se compara con otra cosa o se juzga?']), bien: 'Medir, comparar y juzgar.' },
      'El estudio se midió, el balde y el termómetro comparan, y «legítima» y «nunca debimos» juzgan.', 'Pregunta si la oración se podría comprobar con un registro.'),
    x('talla-idea', 'Tres resúmenes del párrafo 5: pon cada uno en su talla.', { doc: RECREO, p: 5, rot: ['se queda en un detalle', 'justa', 'dice de más'],
      ...F(['Algunos conflictos llegan del celular.', 0, 'Es cierto, pero ¿para qué lo dice?'], ['Los conflictos se ven en el recreo, pero no los causa.', 1, 'Compárala con las dos primeras oraciones.'], ['En el recreo nunca hay conflictos.', 2, 'Compara «nunca» con la segunda oración.']),
      luz: [[5, 'no es cierto que el recreo los cause']], bien: 'Ocurrir en un lugar no es ser causado por él.' },
      'El celular es un ejemplo; «nunca» contradice que la autora acepta que allí ocurren.', 'La idea justa vale para la concesión y para la respuesta.'),
    x('bisagras', 'Pon en cada hueco la palabra que une las dos ideas. Sobran dos.', { doc: RECREO, pares: [['Es una preocupación legítima.', 'contar minutos no es aprovecharlos.'], ['Ningún taller reemplaza esa práctica,', 'nadie aprende a negociar oyendo una charla.'], ['Durante un semestre se medirá.', 'sabremos quién tenía razón.']],
      ...F(['Pero', 0, 'Opone: ¿dónde se concede algo y luego se corrige?'], ['porque', 1, 'Da la razón: ¿dónde lo segundo explica lo primero?'], ['Así', 2, 'Trae el resultado: ¿dónde lo segundo sale de lo primero?'], ['Es decir,', null, 'Repetiría la misma idea: ninguna pareja repite.'], ['por ejemplo,', null, 'Daría un caso: ninguna segunda idea lo es.']), bien: 'Conceder, explicar y concluir.' },
      'Se concede y se corrige, se explica por qué y se saca el resultado de medir.', 'Di con tus palabras qué hace la segunda idea.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: RECREO, lineas: ['Recortar el recreo le quita tiempo al aprendizaje.', 'La jornada tiene siete horas.', 'El cansancio hace repetir y el patio enseña a convivir.', 'Contar minutos no es aprovecharlos.', 'La fila es larga.', 'Propone dos descansos y medir.'], ...S([1, 4], { 0: 'Es la tesis de la columna.', 2: 'Son las dos razones.', 3: 'Es la respuesta a la objeción.', 5: 'Es la propuesta.' }), bien: 'Tesis, razones, respuesta y propuesta.' },
      'Las horas y la fila describen; las demás arman el argumento.', 'Guarda lo que alguien necesitaría para discutir con la autora.'),
  ]);

  const ARBOL = {
    id: 'icf-nativas', title: '¿Sembrar mil árboles en un día?',
    ficha: { autor: 'Julián Mosquera, ingeniero forestal', fuente: 'Revista ambiental universitaria', fecha: 'Mayo de 2026' },
    paras: [
      'Cada año, por estas fechas, aparecen fotos de jornadas en las que se siembran mil árboles en una mañana. La gente suda, se ensucia, canta y sonríe. Yo he estado en varias, con botas prestadas, y guardo esas fotos con cariño. Por eso me cuesta decir lo que sigue: la mayoría de esas jornadas no siembra bosques.',
      'Para saberlo, un equipo de la universidad volvió, tres años después, a veintidós lugares donde se había celebrado una siembra masiva. De cada cien árboles seguían vivos veintiocho. En los seis lugares donde una familia o una escuela se había encargado de regar y limpiar, vivían sesenta y cuatro. La diferencia no estaba en la especie ni en el suelo: estaba en que alguien volviera.',
      'Hay un segundo problema. Para que la siembra sea rápida se escogen árboles que crecen rápido, casi siempre de una sola especie y traídos de otra parte. Un grupo de árboles iguales no es un bosque, del mismo modo que una bodega llena de ladrillos no es una casa. Faltan las relaciones: la planta que le da sombra a otra, el insecto que la poliniza, el hongo que le lleva agua.',
      'Quienes organizan estas jornadas responden que, aunque muchos árboles mueran, la siembra educa. Tienen parte de razón. Una niña que planta un árbol mira distinto la montaña. Pero si al año siguiente vuelve y encuentra un palo seco, también aprende algo, y no es lo que queríamos enseñarle.',
      'No propongo dejar de sembrar. Propongo cambiar la unidad de medida. En vez de contar cuántos árboles se plantaron, contemos cuántos viven a los tres años. Con esa sola pregunta, las jornadas serían más pequeñas, usarían especies nativas y tendrían un responsable por cada árbol. Algunas no se harían, y estaría bien: es mejor una cuadrilla que cuida doscientos árboles durante tres años que mil personas que no vuelven nunca.',
      'Sembrar es un verbo que engaña: parece que termina cuando se tapa el hueco. En realidad, ahí apenas empieza.',
    ],
  };
  const l2 = leccion('icf-lc-argumento-2', 'Fortalecer y debilitar', guion(
    ['Fortalecer', 'Un dato nuevo fortalece si hace más creíble la tesis.'],
    ['Debilitar', 'La debilita si muestra una excepción importante, una causa distinta o que la prueba falla.'],
    ['Ni lo uno ni lo otro', 'Muchos datos son ciertos y no pesan nada.'],
    ['Generalizar', 'De pocos casos no se concluye sobre todos: mira cuántos y cómo se escogieron.']), [
    x('balanza-tesis', 'Tesis: los árboles sobreviven más si alguien los cuida. ¿Qué hace cada dato?', { doc: ARBOL, tesis: 'Los árboles sobreviven más si alguien los cuida',
      ...F(['En otros diez lugares cuidados vivieron más de la mitad.', 0, '¿El cuidado volvió a servir?'], ['Donde se dejó de regar, murieron en un año.', 0, '¿Qué pasó al quitar el cuidado?'], ['Los lugares cuidados tenían, además, riego del municipio.', 1, '¿Podría deberse a otra causa?'], ['Las fotos se publicaron en redes.', 2, '¿Cambia cuántos árboles viven?']), bien: 'Otra causa posible debilita.' },
      'Repetir el resultado y quitar el cuidado apoyan; un riego aparte ofrece otra causa; las fotos no pesan.', 'Supón cierto cada dato: ¿creerías más o menos en que fue el cuidado?'),
    x('subraya-tesis', 'Subraya la oración del párrafo 1 que dice lo que el autor va a **defender**.', { doc: ARBOL, nums: [1], n: 1, va: ['1.3'], mira: { '1.0': 'Cuenta lo que se ve cada año.', '1.1': 'Describe a la gente en las jornadas.', '1.2': 'Cuenta que él participó y les tiene cariño.' }, bien: 'Los dos puntos anuncian la tesis.' },
      'Después de «lo que sigue» vienen los dos puntos y la tesis: la mayoría no siembra bosques.', 'Busca la oración que alguien podría discutir.'),
    x('genero-o-cita', '¿El dato **fortalece** o **debilita** la tesis de que «una sola especie no hace un bosque»?', { doc: ARBOL, rot: ['fortalece', 'debilita'],
      ...F(['Donde hay una sola especie hay menos aves', 0, '¿Muestra que faltan relaciones?'], ['Una plaga mató un cultivo de una sola especie', 0, '¿Le fue bien o mal a lo que es igual?'], ['Un bosque natural de una sola especie lleva siglos sano', 1, '¿Es un caso que contradice la tesis?'], ['En un plantío de pinos volvieron todos los insectos', 1, '¿Faltan o no las relaciones?']), bien: 'Un contraejemplo debilita.' },
      'Menos aves y la plaga apoyan; un bosque sano de una especie y los insectos que vuelven la contradicen.', 'Compara cada dato con lo que la tesis diría que debe pasar.'),
    x('descarta-prueba', 'Estas tres opciones son falsas. Ata cada una a una oración que la desmiente.', { doc: ARBOL, nums: [2, 4, 5], pregunta: 'Queda en pie', queda: 'El autor quiere medir los árboles que viven.',
      ...T(['La diferencia se debió a la especie.', 3, 'Busca en qué estaba la diferencia.'], ['El autor cree que la siembra no educa nada.', [5, 6], 'Busca qué concede a los organizadores.'], ['El autor propone no sembrar más.', 8, 'Busca lo que dice que no propone.']), bien: 'Cada opción cae con una oración.' },
      'La diferencia estaba en que alguien volviera, concede que tienen parte de razón y no propone dejar de sembrar.', 'Saca la palabra clave de cada opción y busca lo que el autor dice de ella.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: ARBOL, nums: [2, 5], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['Sin cuidado vivían 28 de cada 100.', 2, 'Mira bien: ¿el 28 es de los no cuidados o de todos los lugares?'], ['Se revisaron veintidós lugares.', 0, 'Léela junto a la primera oración del párrafo 2.'], ['Con la nueva medida habría jornadas más pequeñas.', 0, 'Léela junto a la propuesta del párrafo 5.'], ['Algunas jornadas de hoy dejarían pocos árboles vivos.', 1, '¿Por qué «algunas no se harían»?']),
      luz: [[2, 'veintidós lugares'], [5, 'las jornadas serían más pequeñas']], bien: 'El 28 es de todos los lugares juntos.' },
      'Los 22 lugares y el tamaño están escritos; que algunas no valgan se deduce; el 28 es del conjunto, no de los descuidados.', 'Revisa de qué grupo es cada número antes de aceptar la frase.'),
    x('pista-tipo', 'Ata cada manera de convencer a su oración.', { doc: ARBOL, lineas: ['Yo he estado en varias y guardo esas fotos.', 'De cada cien seguían vivos veintiocho.', 'Una bodega de ladrillos no es una casa.', 'Tienen parte de razón.'],
      ...T(['habla desde su experiencia', 0, 'Busca la primera persona.'], ['da una cifra', 1, 'Busca números.'], ['usa una analogía', 2, 'Busca una cosa comparada con otra.'], ['concede al contrario', 3, 'Busca dónde le reconoce algo a otros.']), bien: 'Experiencia, cifra, analogía y concesión.' },
      'El autor combina su experiencia, un dato, una analogía y una concesión.', 'Pregunta con qué intenta convencer cada oración.'),
    x('ajusta-alcance', 'Mueve cada perilla hasta que la conclusión no diga más que los datos.', { doc: ARBOL, filas: [{ antes: 'Los datos hablan de', topes: ['todas las siembras del país', 'veintidós lugares', 'un solo árbol'], va: 1 }, { antes: 'De las jornadas, el autor dice que no siembra bosques', topes: ['ninguna', 'la mitad', 'la mayoría'], va: 2 }, { antes: 'Propone contar los árboles', topes: ['vivos a los tres años', 'sembrados', 'vendidos'], va: 0 }], mira: ['Relee a cuántos lugares volvió el equipo.', 'Relee la última oración del párrafo 1.', 'Relee lo que propone contar en el párrafo 5.'], luz: [[2, 'veintidós lugares'], [1, 'la mayoría de esas jornadas'], [5, 'cuántos viven a los tres años']], bien: 'El alcance justo.' },
      'Se estudiaron 22 lugares, se habla de la mayoría y se propone contar los que viven a los tres años.', 'Cuidado con «todas» y «ninguna»: compara con las palabras exactas.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: ARBOL, lineas: ['La mayoría de las siembras masivas no hace bosque.', 'La gente suda.', 'Los árboles viven más si alguien vuelve.', 'Una sola especie no basta.', 'El autor guarda fotos.', 'Conviene contar los que viven.'], ...S([1, 4], { 0: 'Es la tesis del autor.', 2: 'Es la primera razón, con su estudio.', 3: 'Es la segunda razón.', 5: 'Es la propuesta.' }), bien: 'Tesis, dos razones y propuesta.' },
      'El sudor y las fotos ambientan; lo demás es el argumento.', 'Deja lo que haría falta para discutir la propuesta.'),
  ]);

  const PANTALLA = {
    id: 'icf-partituras', title: 'Tocar sin partitura',
    paras: [
      'Hace un año, la banda de nuestro municipio reemplazó las carpetas de partituras por tabletas. El director explicó que se ahorraría papel y que nadie volvería a perder una hoja en un desfile. Tenía razón en ambas cosas. Aun así, creo que fue un error hacerlo del todo y de una vez.',
      'Mi razón no es la nostalgia. En el papel, cada músico anotaba: aquí respirar, aquí esperar al bombo, aquí Rosita entra tarde. Esas marcas pasaban de mano en mano durante años y eran la memoria de la banda. La tableta permite anotar, es cierto, pero al cambiar de versión se borran, y los jóvenes, que no vieron las viejas, no saben qué se perdió.',
      'Además, hay una cuestión práctica. En los ensayos del semestre hicimos una lista de interrupciones. De cuarenta y una, veintiséis fueron por baterías, pantallas bloqueadas o luz del sol. Con papel, el viento también nos interrumpía, pero nadie esperó nunca diez minutos a que se cargara el viento.',
      'Los defensores del cambio recuerdan que tres compañeros con baja visión ahora agrandan las notas y tocan con los demás. Es el mejor argumento que he oído, y no pienso discutirlo: para ellos la tableta no es un lujo, es la puerta de entrada. Lo que discuto es que esa puerta obligue a todos a salir por la misma ventana.',
      'Propongo que convivan. Tabletas para quien las necesita y para ensayar obras nuevas; carpetas para los desfiles y para guardar las marcas. Costaría menos que renovar todos los aparatos dentro de tres años, como ya se anunció. Y si alguien piensa que exagero con lo de la memoria, que venga el domingo: en el compás cuarenta, donde decía «esperar al bombo», nadie espera.',
      'Las herramientas nuevas no obligan a botar las viejas. Obligan a preguntarse qué hacía cada una que no habíamos notado.',
    ],
  };
  const Q = preg(PANTALLA, 'lectura');
  return mundo('icf-lc-argumento', 'Tesis y Argumentos', 'lectura', [l1, l2], [
    ['icf-lc-argumento-1', 'La tesis es lo que el autor quiere que aceptes, no el tema.', Q('La tesis del autor es que:', ['Las tabletas no deberían existir', 'Fue un error reemplazar por completo y de una vez las partituras de papel', 'El papel es mejor que cualquier aparato', 'El director mintió sobre el ahorro'], 1, 'Reconoce ventajas y critica que se hiciera «del todo y de una vez».', 'Busca la oración que empieza con «creo que».')],
    ['icf-lc-argumento-1', 'Una concesión reconoce lo bueno de la otra postura.', Q('En el párrafo 4, al hablar de los compañeros con baja visión, el autor:', ['Concede un argumento a quienes defienden el cambio', 'Se burla de sus compañeros', 'Da una cifra para probar que las tabletas fallan', 'Contradice que existan las tabletas'], 0, 'Dice que es el mejor argumento que ha oído y que no lo discute: lo concede.', 'Fíjate en «no pienso discutirlo».')],
    ['icf-lc-argumento-1', 'Una analogía o imagen hace ver una idea; no la prueba.', Q('La frase «nadie esperó nunca diez minutos a que se cargara el viento» sirve para:', ['Dar una cifra exacta de los ensayos', 'Mostrar con humor que las fallas de la tableta demoran más', 'Explicar cómo funciona una batería', 'Proponer ensayar en la calle'], 1, 'Compara las dos interrupciones con ironía: la del viento no obliga a esperar.', 'Piensa qué diferencia quiere hacer notar entre las dos fallas.')],
    ['icf-lc-argumento-2', 'Un dato fortalece si hace más creíble la razón.', Q('¿Cuál dato fortalecería más la razón del párrafo 2?', ['Las tabletas pesan menos que las carpetas', 'La banda tiene treinta músicos', 'Después de una actualización, ningún músico recuperó sus anotaciones', 'El director estudió en otra ciudad'], 2, 'La razón es que las marcas se borran: confirmarlo la fortalece.', 'Recuerda de qué trata el párrafo 2: ¿qué se pierde?')],
    ['icf-lc-argumento-2', 'Debilita lo que muestra que la prueba no es confiable o que hay otra causa.', Q('¿Cuál dato debilitaría más la razón del párrafo 3?', ['El año anterior, con papel, hubo noventa interrupciones por hojas voladas o perdidas', 'Los ensayos eran los martes', 'El bombo es muy antiguo', 'Las tabletas son negras'], 0, 'Si con papel había más interrupciones, la lista de 41 ya no prueba que la tableta interrumpa más.', 'La razón compara interrupciones: ¿cuál dato cambia esa comparación?')],
    ['icf-lc-argumento-2', 'Una conclusión no puede decir más que el texto.', Q('Del texto se puede concluir que el autor estaría de acuerdo con:', ['Prohibir las tabletas en los desfiles y en los ensayos', 'Que cada quien bote lo viejo', 'Copiar las marcas de las carpetas antes de cambiar de herramienta', 'Cambiar de director'], 2, 'Le preocupa la memoria que se pierde: copiar las marcas la conserva.', 'Busca la opción que cuida lo que el autor no quiere perder.')],
  ]);
})());
;
//#archivo js/courses/preicfes-lc-literario.js
// Preicfes · Lectura Crítica · mundo 4 «Textos Literarios» (spec 2026-11-25-preicfes-estructura). Cuentos y versos escritos para Zuka.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, F, T, P, S, preg, guion } = ICF;

  const RELOJ = {
    id: 'icf-relojero', title: 'El relojero que atrasaba',
    ficha: { autor: 'Cuento de Mariela Quintana', fuente: 'Libro «Oficios de pueblo»', fecha: 'Primera edición, 2026' },
    paras: [
      'En el pueblo todos sabían que don Aurelio atrasaba los relojes. Uno le llevaba el suyo para que le cambiara la correa y, a la semana, descubría que había perdido cuatro minutos. Nadie se quejaba. Cobraba poco, hablaba menos, trabajaba todos los días del año, y el que necesitaba la hora exacta miraba la torre de la iglesia, que él mismo cuidaba.',
      'Yo tenía once años y barría su taller los sábados. Creía que se equivocaba por viejo. Una tarde lo vi abrir el reloj de la señora Dominga, que iba perfecto, y correrle la aguja hacia atrás con una pinza. Se dio cuenta de que lo miraba. No se puso rojo. Solo dijo: «Pásame el trapo».',
      'Desde entonces llevé la cuenta. Al boticario le quitó tres minutos; al alcalde, diez. A mi papá, que siempre andaba corriendo, le quitó un cuarto de hora, y en la casa notamos que se quedaba a terminar el café. A la señora Dominga, que esperaba cada tarde una carta de su hijo, le quitaba dos minutos cada mes, como quien no quiere la cosa.',
      'Me demoré años en preguntarle. Él tenía ya las manos torpes y yo le sostenía las piezas. «La gente viene porque siente que el tiempo se le va», me dijo. «Yo no sé devolverlo. Pero puedo hacer que llegue un poquito después.» Luego se quedó mirando la lupa, como si se hubiera gastado todas las palabras del año.',
      'El día de su entierro, la torre dio las cuatro. Vi a la gente levantar la muñeca para comprobar la hora y quedarse quieta, confundida: en cada reloj faltaba algo. Entonces la señora Dominga se rio. Después el boticario. Nos fuimos contagiando, al lado de la fosa, sin saber bien de qué nos reíamos, hasta que la campana calló.',
      'Yo heredé la pinza. No arreglo relojes: soy maestra. Pero los viernes, cuando faltan cuatro minutos para la salida y los niños están callados leyendo, me subo en la silla y, despacio, corro hacia atrás la aguja del salón.',
    ],
  };
  const l1 = leccion('icf-lc-literario-1', 'Narrador y personajes', guion(
    ['¿Quién cuenta?', 'Un narrador en primera persona participa o mira: «yo barría». Uno en tercera cuenta desde afuera: «él barría».'],
    ['El autor no es el narrador', 'Quien firma el libro inventa la voz que cuenta.'],
    ['Conocer por lo que hacen', 'Un personaje se conoce por sus actos: correr una aguja puede ser un acto de cariño.'],
    ['El cambio', 'Al final, algo o alguien ya no es como al comienzo.']), [
    x('mapa-margen', 'Lleva al margen qué pasa en cada parte. Sobra una nota.', { doc: RELOJ,
      ...F(['presenta al personaje y su rareza', 0, 'Busca lo que «todos sabían».'], ['la niña descubre que es a propósito', 1, 'Busca la pinza y el trapo.'], ['lleva la cuenta de los minutos', 2, 'Busca a quién le quitó cuánto.'], ['él explica su razón', 3, 'Busca la pregunta que tardó años.'], ['la despedida y la risa', 4, 'Busca la campana.'], ['ella continúa el gesto', 5, 'Busca qué heredó.'], ['el relojero pierde su taller', null, 'Nadie le quita el taller.']),
      luz: [[1, 'todos sabían'], [2, 'correrle la aguja'], [3, 'llevé la cuenta'], [4, 'Yo no sé devolverlo'], [5, 'El día de su entierro'], [6, 'Yo heredé la pinza']], bien: 'Rareza, descubrimiento, cuenta, razón, despedida y herencia.' },
      'El cuento va de la rareza a su secreto, de ahí a la razón y termina con quien hereda el gesto.', 'Di qué pasa en cada párrafo, no solo a quién nombra.'),
    x('genero-o-cita', '¿Lo **vivió o vio** la narradora, o lo **supone**?', { doc: RELOJ, rot: ['lo vivió o vio', 'lo supone'],
      ...F(['Barría el taller los sábados', 0, '¿Lo hizo ella misma?'], ['Se equivocaba por viejo', 1, '¿Lo comprobó o lo creía?'], ['Él corrió la aguja con una pinza', 0, '¿Lo presenció?'], ['Parecía haber gastado todas sus palabras', 1, '¿Es un hecho o lo que le parece?']), bien: '«Creía» y «como si» marcan lo supuesto.' },
      'Barrer y ver la pinza son hechos vividos; «creía» y «como si» muestran lo que ella supone.', 'Busca verbos como «creía» o expresiones como «como si».'),
    x('linea-vida', 'Lleva cada hecho al momento de la vida de la narradora.', { doc: RELOJ, rot: ['a los once años', 'de joven', 'ahora'],
      ...F(['Cree que él se equivoca por viejo', 0, '¿Qué edad tenía cuando lo creía?'], ['Le sostiene las piezas y pregunta', 1, 'Busca «me demoré años».'], ['Corre la aguja del salón', 2, 'Busca a qué se dedica.'], ['Lo ve correr la aguja de Dominga', 0, '¿Cuándo barría el taller?']), luz: [[2, 'once años'], [4, 'Me demoré años'], [6, 'soy maestra']], bien: 'Niña, joven y maestra.' },
      'A los once descubre, de joven pregunta y como maestra repite el gesto.', 'Busca edades y palabras como «años» o «ahora».'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: RELOJ, nums: [3, 5], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['Al alcalde le quitó diez minutos.', 0, 'Léela junto a la cuenta del párrafo 3.'], ['El padre empezó a vivir con menos prisa.', 1, '¿Qué notaron en la casa?'], ['En el entierro la gente notó que sus relojes iban atrasados.', 1, '¿Qué comparó la gente cuando sonó la torre?'], ['El hijo de Dominga nunca volvió.', 2, '¿Se dice qué pasó con él?']),
      luz: [[3, 'al alcalde, diez'], [3, 'se quedaba a terminar el café'], [5, 'en cada reloj faltaba algo']], bien: 'El café y los relojes dicen sin decir.' },
      'Los diez minutos están escritos; la calma del padre y el descubrimiento se deducen; del hijo no se sabe más.', 'Mira qué hace la gente: los gestos hablan.'),
    x('pista-tipo', 'Ata cada rasgo de don Aurelio a lo que lo muestra.', { doc: RELOJ, lineas: ['Cobraba poco y hablaba menos.', 'No se puso rojo: «Pásame el trapo».', 'A Dominga le quitaba dos minutos cada mes.', 'Trabajaba todos los días del año.'],
      ...T(['callado', 0, 'Busca la que habla de hablar.'], ['sin vergüenza de lo que hace', 1, 'Busca lo que hizo al ser descubierto.'], ['cuidadoso con quien espera', 2, 'Busca a quien aguarda una carta.'], ['constante', 3, 'Busca la que muestra que no descansaba.']), bien: 'Se conoce por lo que hace.' },
      'Sus gestos lo muestran: calla, no se avergüenza, cuida a quien espera y sigue trabajando.', 'Pregunta qué diría de una persona cada acto.'),
    x('tira-referente', 'Ata cada palabra a aquello a lo que apunta.', { doc: RELOJ, texto: '|Don Aurelio| no sabe devolver |el tiempo| a |la gente|. Él puede, eso sí, hacer que lo sienta llegar un poquito después.',
      ...T(['«Él»', 0, 'Pon en su lugar lo que ataste: ¿quién puede hacer algo?'], ['«lo»', 1, 'Pon en su lugar lo que ataste: ¿qué llega después?']), bien: 'El relojero y el tiempo.' },
      '«Él» es don Aurelio; lo que llega un poquito después es el tiempo.', 'Comprueba quién actúa y qué es lo que llega.'),
    x('comprueba-apuesta', 'Subraya en el párrafo 4 la oración que dice **qué puede hacer** él por la gente.', { doc: RELOJ, nums: [4], apuesta: 'No devuelve el tiempo, pero lo demora.', ...S(['4.4'], { '4.0': 'Cuenta cuándo se atrevió ella a preguntar.', '4.1': 'Cuenta cómo estaban sus manos.', '4.2': 'Dice por qué viene la gente.', '4.3': 'Dice lo que no sabe hacer.', '4.5': 'Cuenta cómo se quedó callado.' }), bien: '«Pero puedo» abre su razón.' },
      'Después de «Yo no sé devolverlo», «Pero puedo» dice lo que sí hace: que llegue un poquito después.', 'Busca la oración que empieza con un contraste.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: RELOJ, lineas: ['Un relojero atrasa los relojes a propósito.', 'Cambiaba correas.', 'Una niña lo descubre.', 'Él quiere que el tiempo llegue después.', 'La torre da las cuatro.', 'Ella, ya maestra, repite el gesto.'], ...S([1, 4], { 0: 'Es la rareza que mueve el cuento.', 2: 'Es quien cuenta y descubre.', 3: 'Es la razón del personaje.', 5: 'Es el final de la historia.' }), bien: 'Rareza, descubrimiento, razón y final.' },
      'Las correas y la torre ambientan; las demás son el hilo del cuento.', 'Quita cada oración y mira si la historia se entiende.'),
  ]);

  const RIO = {
    id: 'icf-canoa', title: 'La canoa de los que no volvieron',
    ficha: { autor: 'Relato de Ramiro Palacios', fuente: 'Antología de cuentos del Pacífico', fecha: 'Segunda edición, 2026' },
    paras: [
      'El río era un viejo que hablaba dormido. Eso decía mi abuela, y cuando la corriente rezongaba contra las piedras nos mandaba callar: «Déjenlo, que está contando». Nosotros nos reíamos. Pero de noche, con la casa a oscuras y el agua diciendo cosas debajo del piso, ninguno se reía.',
      'Mi abuela tenía una canoa amarrada al muelle que nadie usaba y que nadie se atrevía a pedir prestada. Estaba pintada de azul, llevaba siempre un remo y, cada viernes, ella le ponía adentro una hogaza y una vela apagada. Era la canoa de los que no volvieron. No había una tumba para mi abuelo ni para los otros siete; había esa cáscara azul, esperando como un perro a la puerta de una tienda.',
      'Un año llovieron mil noches en una. El río se tragó la cancha, el corral y la mitad de la escuela. Los hombres gritaban órdenes que el agua borraba antes de que llegaran. Alguien dijo que había que soltar la canoa, porque golpeaba contra el muelle y lo iba a arrancar. Mi abuela no contestó. Se metió al agua hasta la cintura, con su vestido flotando alrededor como una flor oscura, y la desamarró ella misma.',
      'Yo creí que iba a llorar. Le pasó la mano por el borde, como se despide a un hijo que viaja, y encendió la vela. Es mentira que una vela pueda arder bajo semejante aguacero; yo la vi arder. La canoa dio una vuelta, buscó la corriente y se fue, alumbrando poquito, hasta que dobló la curva.',
      'A los tres días, río abajo, la encontró una familia que llevaba dos noches subida en un techo. En ella salieron los cinco. Nos la devolvieron en agosto, despintada y con olor a barro, con un banco nuevo que el papá le había clavado en agradecimiento.',
      'Mi abuela la amarró en el mismo sitio. El viernes puso la hogaza, pero no puso la vela. «Ya volvieron», dijo. Esa noche el río habló como siempre, y por primera vez me pareció que no contaba, sino que escuchaba.',
    ],
  };
  const l2 = leccion('icf-lc-literario-2', 'Figuras y sentido', guion(
    ['Personificación', 'Dar a una cosa rasgos de persona: «el río hablaba dormido».'],
    ['Símil y metáfora', 'El símil compara con «como»; la metáfora dice que una cosa es otra.'],
    ['Hipérbole', 'Exagera para que se sienta: «llovieron mil noches en una».'],
    ['Símbolo', 'Un objeto que carga con algo más: la canoa, los que no volvieron.']), [
    x('pinta-tipos', 'Pinta cada frase con la figura que usa.', { doc: RIO, plumas: ['personificación', 'símil', 'hipérbole'],
      ...P(['El río hablaba dormido.', 0, '¿Da rasgos de persona, compara con «como» o exagera?'], ['Esperando como un perro a la puerta.', 1, '¿Da rasgos de persona, compara con «como» o exagera?'], ['Llovieron mil noches en una.', 2, '¿Da rasgos de persona, compara con «como» o exagera?'], ['Su vestido flotaba como una flor oscura.', 1, '¿Da rasgos de persona, compara con «como» o exagera?'], ['El río se tragó la cancha.', 0, '¿Da rasgos de ser vivo, compara con «como» o exagera?']), bien: 'Hablar y tragar, «como» y exagerar.' },
      'Hablar y tragar son de seres vivos, «como» introduce un símil y mil noches en una exagera.', 'Busca primero la palabra «como»; después, acciones de persona o exageraciones.'),
    x('comprueba-apuesta', 'Subraya en el párrafo 6 la oración que muestra que el narrador **siente distinto** al río.', { doc: RIO, nums: [6], apuesta: 'El río ya no cuenta: escucha.', ...S(['6.3'], { '6.0': 'Cuenta dónde quedó la canoa.', '6.1': 'Cuenta qué puso la abuela y qué no.', '6.2': 'Dice por qué no puso la vela.' }), bien: 'El cierre vuelve al comienzo del cuento.' },
      'Al comienzo el río «está contando»; en la última oración «no contaba, sino que escuchaba».', 'Busca la oración que recuerda lo que decía la abuela al principio.'),
    x('voz-de-la-fuente', 'Ata cada objeto a lo que representa en el cuento.', { ayuda: 'Tira un hilo desde cada significado hasta su objeto.', doc: RIO, portadas: [['La canoa', 'objeto'], ['La vela encendida', 'objeto'], ['El banco nuevo', 'objeto'], ['El río', 'elemento']],
      ...T(['los que no volvieron', 0, '¿Qué cosa ocupa el lugar de una tumba?'], ['la despedida', 1, '¿Qué se enciende al soltar la canoa?'], ['la gratitud', 2, '¿Qué clavó el papá de la familia?'], ['la memoria que habla', 3, '¿Qué cuenta cosas de noche?']), bien: 'Objetos que cargan sentido.' },
      'La canoa guarda a los ausentes, la vela despide, el banco agradece y el río cuenta.', 'Pregunta qué siente la gente con cada objeto.'),
    x('cambia-palabra', 'Pon en cada hueco lo que dice lo mismo, sin la imagen. Sobran dos.', { doc: RIO, frases: [[1, 'cuando la corriente ', 'rezongaba', ' contra las piedras'], [3, 'órdenes que el agua ', 'borraba', ' antes de que llegaran'], [5, 'En ella ', 'salieron', ' los cinco']],
      ...F(['sonaba ronca', 0, '¿Qué ruido hace el agua en las piedras?'], ['tapaba con su ruido', 1, '¿Qué les pasa a los gritos con tanta agua?'], ['se salvaron', 2, '¿Qué les pasó a los que estaban en el techo?'], ['escribía', null, 'El agua no deja nada por escrito.'], ['se ahogaron', null, 'Es lo contrario de lo que ocurrió.']), bien: 'Lo literal detrás de la imagen.' },
      'Rezongar es sonar ronco, borrar las órdenes es taparlas y salir de allí es salvarse.', 'Piensa qué pasó de verdad en cada escena.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: RIO, nums: [2, 6], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['La canoa estaba pintada de azul.', 0, 'Léela junto a la descripción de la canoa.'], ['El abuelo se perdió en el río.', 1, '¿Qué significa que no haya tumba y sí una canoa?'], ['La abuela cerró su duelo.', 1, '¿Por qué ya no puso la vela?'], ['El abuelo era pescador de camarones.', 2, '¿Se dice qué pescaba?']),
      luz: [[2, 'pintada de azul'], [2, 'No había una tumba'], [6, 'Ya volvieron']], bien: 'El duelo se cierra sin nombrarlo.' },
      'El color está escrito; la pérdida y el cierre del duelo se deducen; el oficio exacto no aparece.', 'Junta un objeto con lo que la abuela hace con él.'),
    x('genero-o-cita', '¿La frase va en sentido **literal** o **figurado**?', { doc: RIO, rot: ['literal', 'figurado'],
      ...F(['Llevaba dos noches subida en un techo', 0, '¿Pudo pasar tal como se dice?'], ['El río era un viejo', 1, '¿Pudo pasar tal como se dice?'], ['Le clavó un banco nuevo', 0, '¿Pudo pasar tal como se dice?'], ['Las órdenes se borraban', 1, '¿Pudo pasar tal como se dice?'], ['Se metió al agua hasta la cintura', 0, '¿Pudo pasar tal como se dice?']), bien: 'Si no puede pasar tal cual, es figurado.' },
      'El techo, el banco y el agua a la cintura ocurrieron; el río viejo y las órdenes borradas son imágenes.', 'Pregunta si una cámara lo habría grabado así.'),
    x('pasos-del-proceso', 'Ordena el viaje de la canoa. El primer paso está en su puesto.', { doc: RIO, que: 'el viaje', de: 'La canoa azul', fija: 1, ini: [0, 3, 1, 4, 2], tiras: ['Espera amarrada en el muelle.', 'Golpea el muelle en la creciente.', 'La abuela la suelta con la vela.', 'Salva a una familia.', 'Vuelve despintada en agosto.'], mira: ['', 'Es lo que hace pedir que la suelten.', 'La suelta porque está dañando el muelle.', 'Pasa río abajo, después de soltarla.', 'La devuelven quienes la encontraron.'], bien: 'Esperar, golpear, soltar, salvar y volver.' },
      'Espera, la creciente la hace golpear, la sueltan, salva y regresa.', 'Sigue el orden de las aguas: antes, durante y después.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: RIO, lineas: ['Una abuela guarda una canoa por los que no volvieron.', 'La canoa es azul.', 'En una creciente debe soltarla.', 'La canoa salva a una familia.', 'El banco tiene clavos.', 'La abuela siente que ya volvieron.'], ...S([1, 4], { 0: 'Es el símbolo del cuento.', 2: 'Es el conflicto.', 3: 'Es lo que cambia todo.', 5: 'Es el final de la historia.' }), bien: 'Símbolo, conflicto, giro y final.' },
      'El color y los clavos son detalles; lo demás es el hilo del cuento.', 'Deja lo que hace falta para entender «ya volvieron».'),
  ]);

  const CANTO = {
    id: 'icf-barrendera', title: 'Canto de la que barre la plaza',
    ficha: { autor: 'Poema de Jacinta Mora', fuente: 'Libro «Oficios del alba»', fecha: 'Tercera edición, 2026' },
    paras: [
      'A las cuatro, cuando la ciudad es un animal que ronca, yo salgo con mi escoba a peinarle la espalda. Tengo un río de hojas, tengo un mar de papeles, tengo una luna vieja que me alumbra a medias. Nadie me ve llegar. Solo el perro sin dueño, que también trabaja de noche y no cobra, me saluda con la cola y camina a mi lado hasta la fuente.',
      'Barro el beso que anoche se cayó de una banca. Barro el boleto roto del que perdió su tren. Barro la flor que un hombre compró para una puerta que no se abrió. Barro, y lo que barro pesa. La gente cree que la basura son cáscaras; yo digo que son cartas que nadie terminó, y que mi recogedor las lee antes de que el camión se las lleve.',
      'Mi madre barrió esta plaza y la suya también. Me dejaron la escoba y un secreto: no se barre hacia afuera, se barre hacia el centro, como quien junta a los hijos para contarles algo. Por eso a las seis, en medio de la plaza, tengo un montón pequeño que parece un nido. Me siento junto a él. Respiro. Y por un minuto la ciudad es mía, limpia y callada como una iglesia sin misa.',
      'Después llegan ellos. Llegan los zapatos con prisa, los carros con hambre, las palomas con su burocracia. El primer cigarrillo cae, siempre, a las seis y diez. No me enojo. Si la plaza amaneciera limpia para siempre, ¿quién sabría que existo? Mi oficio es como el de la luna: se borra cada día y cada noche vuelve a comenzar.',
      'Un niño me preguntó si no me cansaba de barrer lo mismo. Le dije que nunca es lo mismo: que hoy había una pluma azul, ayer un botón, mañana quién sabe. Le di el botón. Se lo puso en el ojo como un monóculo y miró la plaza entera por el hueco. «Está linda», dijo. Y yo, que no lloro, barrí un rato el mismo sitio.',
      'Cuando me muera, no me hagan estatua. Las estatuas no barren y las palomas no las respetan. Que alguien, a las cuatro, junte las hojas hacia el centro. Que se siente. Que respire. Y si un perro sin dueño se le acuesta al lado, sabrá que estoy ahí, peinándole la espalda a la ciudad dormida.',
    ],
  };
  const l3 = leccion('icf-lc-literario-3', 'Poemas y canciones', guion(
    ['La voz poética', 'En un poema habla una voz, que no es el poeta: aquí, una barrendera.'],
    ['Repetir para decir', 'Repetir «barro» al comienzo de las frases da ritmo y peso: es una anáfora.'],
    ['Imágenes', 'Una imagen hace ver o sentir: «la ciudad es un animal que ronca».'],
    ['El tema y el tono', 'El tema es de qué habla en el fondo; el tono, con qué sentimiento.']), [
    x('mapa-margen', 'Lleva al margen qué hace cada estrofa. Sobra una nota.', { doc: CANTO,
      ...F(['la salida de madrugada', 0, 'Busca la hora y el perro.'], ['lo que de verdad barre', 1, 'Busca lo que se repite al empezar.'], ['el secreto heredado', 2, 'Busca a la madre.'], ['la llegada de los demás', 3, 'Busca los zapatos y los carros.'], ['el encuentro con un niño', 4, 'Busca el botón.'], ['lo que pide para después', 5, 'Busca «Cuando me muera».'], ['su jubilación', null, 'Nadie habla de jubilarse.']),
      luz: [[1, 'A las cuatro'], [2, 'Barro el beso'], [3, 'un secreto'], [4, 'Después llegan ellos'], [5, 'Un niño'], [6, 'Cuando me muera']], bien: 'Salir, barrer, heredar, recibir, encontrar y pedir.' },
      'El poema sigue un día de trabajo y termina con una petición para después de la vida.', 'Busca la imagen principal de cada estrofa.'),
    x('pinta-tipos', 'Pinta cada frase con el recurso que usa.', { doc: CANTO, plumas: ['metáfora', 'símil', 'repetición'],
      ...P(['La ciudad es un animal que ronca.', 0, '¿Dice que una cosa es otra, compara con «como» o repite?'], ['Como quien junta a los hijos.', 1, '¿Dice que una cosa es otra, compara con «como» o repite?'], ['Barro el beso. Barro el boleto. Barro la flor.', 2, '¿Dice que una cosa es otra, compara con «como» o repite?'], ['Callada como una iglesia sin misa.', 1, '¿Dice que una cosa es otra, compara con «como» o repite?'], ['Son cartas que nadie terminó.', 0, '¿Dice que una cosa es otra, compara con «como» o repite?']), bien: 'Es, como y otra vez.' },
      '«Es» y «son» identifican, «como» compara y «Barro… Barro…» repite.', 'Busca «es», «como» o una palabra que vuelve.'),
    x('genero-o-cita', '¿Se barre algo **material** o algo que **representa** una historia?', { doc: CANTO, rot: ['cosa material', 'historia o sentimiento'],
      ...F(['Hojas secas', 0, '¿Se puede echar en una bolsa?'], ['El beso que se cayó de una banca', 1, '¿Se puede echar en una bolsa?'], ['Cáscaras', 0, '¿Se puede echar en una bolsa?'], ['La espera de una puerta que no se abrió', 1, '¿Se puede echar en una bolsa?'], ['Un botón', 0, '¿Se puede echar en una bolsa?']), bien: 'La basura cuenta historias.' },
      'Hojas, cáscaras y botón son cosas; el beso y la espera son lo que la voz imagina en ellas.', 'Pregunta si eso se puede tocar y cabe en el recogedor.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: CANTO, nums: [3, 5], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['Su madre también barrió la plaza.', 0, 'Léela junto al comienzo de la estrofa 3.'], ['La frase del niño la conmovió.', 1, '¿Por qué barre un rato el mismo sitio?'], ['Le enorgullece su oficio.', 1, '¿Cómo habla de su secreto y de su minuto?'], ['El niño es su nieto.', 2, '¿Se dice quién es el niño?']),
      luz: [[3, 'Mi madre barrió esta plaza'], [5, 'barrí un rato el mismo sitio']], bien: 'Barrer el mismo sitio es llorar sin decirlo.' },
      'Lo de la madre está escrito; la emoción y el orgullo se deducen; el parentesco no.', 'Mira lo que hace la voz después de oír al niño.'),
    x('talla-idea', 'Tres interpretaciones de la estrofa 4: pon cada una en su talla.', { doc: CANTO, p: 4, rot: ['se queda en un detalle', 'justa', 'dice de más'],
      ...F(['El primer cigarrillo cae a las seis y diez.', 0, 'Es cierto, pero ¿qué quiere decir con eso?'], ['Que su trabajo se deshaga cada día también le da sentido.', 1, 'Compárala con la pregunta y con la luna.'], ['Le gustaría que la gente ensuciara más.', 2, '¿Alguna oración pide más basura?']),
      luz: [[4, '¿quién sabría que existo?'], [4, 'cada noche vuelve a comenzar']], bien: 'Como la luna, vuelve a empezar.' },
      'La hora es un detalle; no pide más basura: acepta que su oficio recomienza y que eso la hace existir.', 'La idea justa explica la pregunta y la comparación con la luna.'),
    x('signo-oficio', 'Ata cada oficio al signo que lo hace.', { doc: CANTO, texto: 'Me dejaron un secreto|:| no se barre hacia afuera. |«|Está linda», dijo|.| Si amaneciera limpia, |¿|quién sabría que existo?',
      ...T(['anuncia en qué consiste', 0, 'Busca el signo después de «secreto».'], ['trae la voz del niño', 1, 'Busca el signo antes de lo que él dijo.'], ['abre una pregunta sin respuesta', 3, 'Busca dónde la voz se pregunta algo.']), bien: 'Anunciar, citar y preguntar.' },
      'Los dos puntos anuncian el secreto, las comillas traen al niño y la interrogación abre una pregunta retórica.', 'Mira qué viene justo después de cada signo.'),
    x('tira-referente', 'Ata cada palabra a aquello a lo que apunta.', { doc: CANTO, texto: '|Un niño| tomó |el botón| y miró |la plaza|. Se lo puso en el ojo y dijo que estaba linda, y ella le pareció nueva.',
      ...T(['«lo»', 1, 'Pon en su lugar lo que ataste: ¿qué se puso en el ojo?'], ['«ella»', 2, 'Pon en su lugar lo que ataste: ¿qué le pareció nueva?']), bien: 'El botón y la plaza.' },
      'Lo que cabe en el ojo es el botón; lo que le pareció nueva es la plaza.', 'Comprueba género y sentido en la oración.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran.', { doc: CANTO, lineas: ['Una barrendera canta su oficio de madrugada.', 'La pluma era azul.', 'Dice que barre historias, no solo basura.', 'Heredó un secreto: juntar hacia el centro.', 'Las palomas llegan con los demás.', 'Pide que alguien siga su gesto.'], ...S([1, 4], { 0: 'Es la voz y su situación.', 2: 'Es la imagen central.', 3: 'Es lo que le da sentido a su oficio.', 5: 'Es el cierre.' }), bien: 'Voz, imagen, herencia y petición.' },
      'La pluma y las palomas son detalles; lo demás es el sentido del poema.', 'Deja lo que dirías si te preguntan de qué trata.'),
  ]);

  const MUDANZA = {
    id: 'icf-mudanza', title: 'Inventario',
    paras: [
      'El camión llegó a las siete, cuando la casa todavía olía a sueño. Papá había hecho una lista en un cuaderno cuadriculado: una nevera, dos camas, siete cajas de loza, un televisor que solo obedecía a golpes. Iba tachando a medida que los hombres subían las cosas. Le temblaba un poco el lápiz, pero era por el frío, dijo.',
      'Yo tenía mi propia lista, en la cabeza. La mancha del techo con forma de caballo. El escalón que se quejaba. El clavo donde mamá colgaba el delantal y que nadie, en dos años, se había atrevido a quitar. Esas cosas no cabían en el camión. Las repasé una por una, como quien cuenta ovejas, hasta que me sonó la voz de papá: «¿Ya está todo?».',
      'Le dije que sí. Entonces él caminó hasta la cocina, se quedó frente al clavo y levantó la mano. Pensé que iba a arrancarlo. Colgó la gorra un momento, la volvió a tomar, y apagó la luz aunque ya era de día.',
      'En el camión íbamos los tres apretados: el conductor, papá y yo, con la jaula del canario en las piernas. El canario, que no cantaba desde hacía dos años, empezó a cantar al pasar el puente. El conductor se rio bajito, sin decir nada. Papá miró por la ventana todo el camino, como si la carretera fuera un libro difícil.',
      'La casa nueva era blanca, recta y sin historia. Las paredes daban eco. Mientras bajaban la nevera, papá sacó del bolsillo un martillo pequeño y una cosa envuelta en un pañuelo. Buscó un sitio al lado de la estufa, midió con los dedos, dudó. Después dio tres golpes cortos.',
      'En el cuaderno, debajo del televisor, encontré años después un renglón sin tachar, escrito con otra letra o con la misma letra de otro día: «Un clavo».',
    ],
  };
  const Q = preg(MUDANZA, 'lectura');
  return mundo('icf-lc-literario', 'Textos Literarios', 'lectura', [l1, l2, l3], [
    ['icf-lc-literario-1', 'El narrador en primera persona participa en lo que cuenta.', Q('El narrador del cuento es:', ['El conductor del camión', 'El padre', 'Un hijo o una hija que vivió la mudanza', 'Alguien que no conoció a la familia'], 2, '«Yo tenía mi propia lista»: cuenta en primera persona y llama «papá» al otro personaje.', 'Busca quién dice «yo» y cómo llama al hombre de la lista.')],
    ['icf-lc-literario-1', 'A un personaje se le conoce por sus gestos.', Q('Cuando el padre dice que el lápiz le tiembla por el frío, el lector puede entender que:', ['Está enfermo', 'Quiere ocultar su emoción', 'La nevera estaba abierta', 'No sabe escribir'], 1, 'El gesto y la excusa («dijo») muestran que le cuesta dejar la casa.', 'Fíjate en la palabra «dijo» y en lo que está haciendo.')],
    ['icf-lc-literario-2', 'Un símil compara con «como».', Q('En «como si la carretera fuera un libro difícil», la comparación sugiere que el padre:', ['Está concentrado y le cuesta entender lo que siente', 'Va leyendo un libro', 'No conoce la carretera', 'Está enojado con el conductor'], 0, 'Mira fijo, como quien se esfuerza por leer: está metido en sus pensamientos.', '¿Cómo se mira un libro difícil?')],
    ['icf-lc-literario-2', 'Un símbolo es un objeto que carga con algo más.', Q('El clavo representa en el cuento:', ['El costo de la mudanza', 'La pereza de la familia', 'La fuerza del padre', 'La presencia de la madre, que la familia no quiere perder'], 3, 'Era donde ella colgaba el delantal y nadie se atrevía a quitarlo; el padre lo lleva a la casa nueva.', '¿Quién usaba el clavo y por qué nadie lo quitó?')],
    ['icf-lc-literario-3', 'Lo que se siente en un texto literario casi nunca se nombra.', Q('La frase «La casa nueva era blanca, recta y sin historia» expresa:', ['Alegría por el cambio', 'Que a la casa le faltan recuerdos', 'Que la casa está mal construida', 'Que la casa es más barata'], 1, '«Sin historia» se opone a la casa vieja, llena de marcas y recuerdos.', 'Compárala con la lista que el narrador llevaba en la cabeza.')],
    ['icf-lc-literario-3', 'El título puede tener más de un sentido.', Q('El título «Inventario» se refiere a:', ['Solo a los objetos del camión', 'A un almacén', 'A la lista de las cosas y, también, a lo que no se puede empacar', 'A los pasajeros del camión'], 2, 'Hay dos listas, la del cuaderno y la de la cabeza, y el último renglón las une: «Un clavo».', 'Cuenta cuántas listas hay en el cuento.')],
  ]);
})());
;
//#archivo js/courses/preicfes-lc-filosofico.js
// Preicfes · Lectura Crítica · mundo 5 «Textos Filosóficos» (spec 2026-11-25-preicfes-estructura). Ensayos escritos para Zuka.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, F, T, P, S, preg, guion } = ICF;

  const BARCO = {
    id: 'icf-chiva', title: 'La chiva que nunca fue la misma',
    ficha: { autor: 'Ensayo de Elías Montoya', fuente: 'Revista escolar de filosofía', fecha: 'Febrero de 2026' },
    paras: [
      'La chiva de mi abuelo cumplió sesenta años y el pueblo le hizo una fiesta. Pero don Arcadio, el mecánico, bebía su aguardiente con cara de duda. «En estos años», dijo, «le cambiamos el motor, las llantas, las bancas, la lata y hasta el nombre. No queda un solo tornillo del comienzo. ¿A quién le estamos cantando?».',
      'La pregunta parece un chiste y es muy vieja. Los griegos la hacían sobre un barco al que se le reemplazaban las tablas. Es una pregunta filosófica porque no se contesta mirando más de cerca: todos los datos están sobre la mesa y, sin embargo, no sabemos qué decir. Lo que falta no es información, sino entender qué significa «la misma».',
      'Una primera respuesta dice que una cosa es la materia de la que está hecha. Si cambió la materia, cambió la cosa. Es una respuesta clara, pero cuesta cara: nuestro cuerpo también renueva casi todo lo que lo compone. Si la regla vale para la chiva, yo no sería quien aprendió a leer en primero de primaria, y nadie podría cobrarme hoy una promesa de ayer.',
      'Una segunda respuesta dice que lo que importa es la forma: la chiva es la misma mientras conserve su figura y su oficio. Suena mejor. Pero supongamos que alguien guardó las piezas viejas y las volvió a armar en un garaje. Habría dos chivas con la misma figura, una con el oficio y otra con los tornillos. ¿Las dos serían la de mi abuelo?',
      'Yo creo que la identidad de una cosa no está en sus piezas ni en su figura, sino en su historia: en que cada cambio se haya hecho sobre lo anterior, sin cortes. La chiva de la fiesta es la de mi abuelo porque nunca dejó de serlo por el camino. La del garaje es un recuerdo muy bien hecho.',
      'Sé lo que dirá don Arcadio: que una historia también puede partirse en dos, y que entonces volveríamos al principio. Tiene razón. No creo haber cerrado la pregunta. Pero ahora sé que, cuando cantamos, no le cantamos a una lata, sino a un camino. Y eso, por lo menos, se puede celebrar.',
    ],
  };
  const l1 = leccion('icf-lc-filosofico-1', 'La pregunta del filósofo', guion(
    ['Una pregunta distinta', 'No se contesta con más datos: pregunta qué significa una idea.'],
    ['Respuestas en fila', 'El filósofo prueba una respuesta, le busca un problema y pasa a otra.'],
    ['El experimento mental', '«Supongamos que…» imagina un caso para poner a prueba una idea.'],
    ['La tesis', 'Casi siempre llega después de descartar, con «yo creo» o «sostengo».']), [
    x('mapa-margen', 'Lleva al margen qué hace cada párrafo. Sobra una nota.', { doc: BARCO,
      ...F(['cuenta el caso que despierta la duda', 0, 'Busca la fiesta.'], ['explica por qué es filosófica', 1, 'Busca qué falta, si no es información.'], ['prueba la materia y la objeta', 2, 'Busca la primera respuesta.'], ['prueba la forma y la objeta', 3, 'Busca el garaje.'], ['da su propia respuesta', 4, 'Busca «Yo creo».'], ['reconoce un límite y cierra', 5, 'Busca lo que dirá don Arcadio.'], ['explica cómo reparar un motor', null, 'Ningún párrafo enseña mecánica.']),
      luz: [[1, '¿A quién le estamos cantando?'], [2, 'una pregunta filosófica'], [3, 'Una primera respuesta'], [4, 'Una segunda respuesta'], [5, 'Yo creo'], [6, 'Tiene razón']], bien: 'Caso, pregunta, dos intentos, tesis y límite.' },
      'Del caso pasa a la pregunta, prueba dos respuestas, da la suya y reconoce un límite.', 'Lee el comienzo de cada párrafo y di qué hace con la pregunta.'),
    x('subraya-tesis', 'Subraya en el párrafo 5 la oración que dice la **tesis** del autor.', { doc: BARCO, nums: [5], n: 1, va: ['5.0'], mira: { '5.1': 'Aplica la tesis al caso de la fiesta.', '5.2': 'Aplica la tesis a la otra chiva.' }, bien: 'La anuncia en primera persona.' },
      'La primera oración afirma que la identidad está en la historia sin cortes; las otras la aplican.', 'Busca la afirmación general, no los casos en que se aplica.'),
    x('genero-o-cita', '¿Se contesta con **datos** o es una pregunta **filosófica**?', { doc: BARCO, rot: ['con datos', 'filosófica'],
      ...F(['¿Cuántos años cumple la chiva?', 0, '¿Alguien lo puede comprobar?'], ['¿Qué hace que algo siga siendo lo mismo?', 1, '¿Bastaría con mirar mejor?'], ['¿Cuándo le cambiaron el motor?', 0, '¿Alguien lo puede comprobar?'], ['¿Está obligado a cumplir quien ya cambió?', 1, '¿Bastaría con mirar mejor?']), bien: 'Comprobar o entender.' },
      'Los años y el motor se averiguan; qué es ser lo mismo y qué obliga se piensan.', 'Pregunta si un dato nuevo cerraría la discusión.'),
    x('pieza-argumento', 'Ata cada papel a su oración.', { doc: BARCO, lineas: ['Si cambió la materia, cambió la cosa.', 'Nuestro cuerpo también se renueva.', 'Supongamos que alguien guardó las piezas.', 'La identidad está en su historia.'],
      ...T(['respuesta que se prueba primero', 0, 'Busca la que habla de lo que compone.'], ['objeción con un ejemplo real', 1, 'Busca la que habla de personas.'], ['caso imaginado para probar', 2, 'Busca un verbo que invite a imaginar.'], ['lo que defiende el autor', 3, 'Busca lo que queda al final.']), bien: 'Prueba, objeta, imagina y sostiene.' },
      'La materia se prueba, el cuerpo la objeta, el garaje es imaginado y la historia es la tesis.', 'Busca primero la respuesta que el autor conserva.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: BARCO, nums: [3, 6], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['El cuerpo renueva casi todo lo que lo compone.', 0, 'Léela junto al párrafo 3.'], ['Cobrar una promesa supone que la persona es la misma.', 1, '¿Por qué nadie podría cobrarla?'], ['El autor acepta que su respuesta puede fallar.', 1, '¿Qué reconoce después de «Tiene razón»?'], ['Don Arcadio estudió filosofía.', 2, '¿Se dice qué estudió?']),
      luz: [[3, 'casi todo lo que lo compone'], [3, 'cobrarme hoy una promesa'], [6, 'No creo haber cerrado la pregunta']], bien: 'Las promesas suponen identidad.' },
      'Lo del cuerpo está escrito; lo de la promesa y la duda se deducen; el estudio no aparece.', 'Pregunta qué tendría que ser cierto para que esa frase tenga sentido.'),
    x('descarta-prueba', 'Estas tres opciones son falsas. Ata cada una a la oración que la desmiente.', { doc: BARCO, nums: [2, 5, 6], pregunta: 'Queda en pie', queda: 'La identidad depende de la historia de la cosa.',
      ...T(['Faltan datos para contestar la pregunta.', [2, 3], 'Busca qué es lo que falta y lo que no.'], ['La chiva del garaje es la verdadera.', [5, 6], 'Busca qué es la del garaje.'], ['El autor cree haber resuelto todo.', 9, 'Busca qué confiesa el autor.']), bien: 'Una oración desmiente cada una.' },
      'No falta información, la del garaje es un recuerdo y el autor no cree haber cerrado la pregunta.', 'Saca la palabra clave: datos, garaje, resuelto.'),
    x('balanza-tesis', 'Tesis: «la identidad está en la historia sin cortes». ¿Qué hace cada caso?', { doc: BARCO, tesis: 'La identidad está en la historia sin cortes',
      ...F(['Reconozco mi barrio aunque cambió casa por casa.', 0, '¿Hubo cambio poco a poco?'], ['Un río se divide en dos y ambos vienen del mismo.', 1, '¿Cuál sería el mismo si los dos tienen esa historia?'], ['La chiva está pintada de colores.', 2, '¿Dice algo de ser la misma?']), bien: 'Dos herederos la ponen en aprietos.' },
      'El barrio la apoya, el río partido la pone en problemas y el color no pesa.', 'Supón cierto cada caso y pregunta si la tesis sale ganando.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: BARCO, lineas: ['Una chiva cambió todas sus piezas: ¿es la misma?', 'Don Arcadio bebía aguardiente.', 'Ni la materia ni la forma bastan.', 'El autor propone la historia sin cortes.', 'La chiva tenía bancas.', 'Reconoce que la pregunta sigue abierta.'], ...S([1, 4], { 0: 'Es la pregunta del ensayo.', 2: 'Son las respuestas descartadas.', 3: 'Es la tesis del autor.', 5: 'Es el límite que reconoce.' }), bien: 'Pregunta, descartes, tesis y límite.' },
      'El aguardiente y las bancas ambientan; lo demás es el hilo del razonamiento.', 'Deja lo que necesitas para entender la discusión.'),
  ]);

  const LIBRE = {
    id: 'icf-fila', title: 'Libre de o libre para',
    ficha: { autor: 'Ensayo de Noemí Arbeláez', fuente: 'Libro «Pensar en la fila»', fecha: 'Segunda edición, 2026' },
    paras: [
      'Decimos «libre» de muchas cosas: una tarde, una línea telefónica, un pájaro, un preso que sale. Como la palabra es una, creemos que la idea también lo es. Propongo separar dos ideas que se esconden en ella, porque buena parte de nuestras discusiones consiste en que uno habla de la primera y el otro le contesta con la segunda.',
      'Llamaré «libertad de» a la ausencia de obstáculos puestos por otros. Soy libre de salir si nadie cierra la puerta con llave. Esta libertad se mide por lo que no hay: ni candados, ni amenazas, ni permisos. Un muchacho que vive junto a una universidad sin que nadie le prohíba entrar tiene, en este sentido, toda la libertad de estudiar.',
      'Llamaré «libertad para» a la capacidad real de hacer algo. Ese mismo muchacho trabaja doce horas y no aprendió a leer bien. Nadie se lo impide, pero no puede. Esta libertad se mide por lo que sí hay: tiempo, salud, educación, transporte. Se parece menos a una puerta abierta que a unas piernas que caminan, y casi siempre cuesta más, porque no basta con que alguien se aparte.',
      'Alguien objetará que confundo libertad con poder. No poder volar, dirá, no me quita libertad: solo me faltan alas. La objeción es buena y me obliga a precisar. No llamo falta de libertad a cualquier incapacidad, sino a la que depende de cómo vivimos juntos y podría ser de otro modo. Que nadie vuele no es culpa de nadie. Que un niño no aprenda a leer, sí.',
      'La distinción importa al decidir. Quien solo ve la primera dirá que el Estado debe apartarse; quien solo ve la segunda, que debe darlo todo. La primera sin la segunda es una puerta abierta frente a quien no puede cruzarla. La segunda sin la primera es una casa muy cómoda de la que no dejan salir.',
      'No sé cuánto de cada una necesita un país. Sí sé que, cuando en la fila alguien diga «aquí somos libres», vale la pena preguntar, con toda cortesía: ¿libres de qué?, ¿y para qué?',
    ],
  };
  const l2 = leccion('icf-lc-filosofico-2', 'Conceptos y ejemplos', guion(
    ['Definir', 'El autor le pone nombre a una idea: «llamaré… a…».'],
    ['Distinguir', 'Separa dos ideas que se confunden y dice en qué se diferencian.'],
    ['Ejemplo y analogía', 'El ejemplo es un caso; la analogía compara con otra cosa.'],
    ['Objeción y precisión', 'Una buena objeción obliga a ajustar el concepto.']), [
    x('pinta-tipos', 'Pinta cada caso con el concepto que muestra.', { doc: LIBRE, plumas: ['libertad de', 'libertad para'],
      ...P(['Nadie cierra la puerta con llave.', 0, '¿Habla de un obstáculo que no hay o de una capacidad que sí hay?'], ['Hay un bus que llega hasta la escuela.', 1, '¿Habla de un obstáculo que no hay o de una capacidad que sí hay?'], ['Se quita la censura a un periódico.', 0, '¿Habla de un obstáculo que no hay o de una capacidad que sí hay?'], ['Una persona aprende a leer.', 1, '¿Habla de un obstáculo que no hay o de una capacidad que sí hay?']), bien: 'Lo que no hay y lo que sí hay.' },
      'La puerta y la censura son obstáculos que se quitan; el bus y la lectura son capacidades.', 'Pregunta si alguien dejó de impedir o si ahora se puede más.'),
    x('voz-de-la-fuente', 'Ata cada comparación a lo que explica.', { ayuda: 'Tira un hilo desde cada imagen hasta lo que explica.', doc: LIBRE, portadas: [['Libertad de', 'concepto'], ['Libertad para', 'concepto'], ['La primera sin la segunda', 'riesgo'], ['La segunda sin la primera', 'riesgo']],
      ...T(['una puerta abierta', 0, '¿Qué se mide por lo que no hay?'], ['unas piernas que caminan', 1, '¿Qué se mide por lo que sí hay?'], ['una puerta abierta que no se puede cruzar', 2, '¿A cuál le faltan las capacidades?'], ['una casa cómoda de la que no dejan salir', 3, '¿A cuál le sobra cuidado y le falta permiso?']), bien: 'Cada imagen, su idea.' },
      'La puerta es no tener obstáculos; las piernas, poder; y cada una sola deja un problema.', 'Mira si la imagen habla de permiso o de capacidad.'),
    x('cambia-palabra', 'Pon en cada hueco lo que dice lo mismo. Sobran dos.', { doc: LIBRE, frases: [[2, 'la ', 'ausencia', ' de obstáculos puestos por otros'], [4, 'me obliga a ', 'precisar', ''], [5, 'dirá que el Estado debe ', 'apartarse', '']],
      ...F(['falta', 0, '¿Qué pasa con los obstáculos?'], ['aclarar', 1, '¿Qué hace la autora con su concepto?'], ['no intervenir', 2, '¿Qué pediría quien solo cuida que no haya obstáculos?'], ['abundancia', null, 'Es lo contrario de lo que se define.'], ['gobernar más', null, 'Es lo contrario de lo que pediría.']), bien: 'El contexto las explica.' },
      'Ausencia es falta, precisar es aclarar y apartarse es no intervenir.', 'Lee lo que viene después de cada palabra.'),
    x('comprueba-apuesta', 'Subraya en el párrafo 4 la oración que **ajusta** el concepto después de la objeción.', { doc: LIBRE, nums: [4], apuesta: 'Solo cuenta la incapacidad que podría ser de otro modo.', ...S(['4.3'], { '4.0': 'Presenta la objeción.', '4.1': 'Da el ejemplo de quien objeta.', '4.2': 'Reconoce la objeción, pero aún no ajusta nada.', '4.4': 'Da un ejemplo de lo que no cuenta.', '4.5': 'Da un ejemplo de lo que sí cuenta.' }), bien: '«No… sino» marca el ajuste.' },
      'La cuarta oración dice qué cuenta y qué no como falta de libertad.', 'Busca la oración con «no… sino» que fija qué se llama falta de libertad.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: LIBRE, nums: [1, 5], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['Muchas discusiones mezclan las dos ideas.', 0, 'Léela junto al final del párrafo 1.'], ['Para la autora, hacen falta las dos libertades.', 1, '¿Qué muestran las dos imágenes del párrafo 5?'], ['Ningún país tiene libertad.', 2, '¿Habla de todos los países?'], ['Quitar prohibiciones no basta para que todos estudien.', 1, '¿A quién se le abre la puerta en el párrafo 5?']),
      luz: [[1, 'uno habla de la primera'], [5, 'La primera sin la segunda'], [5, 'La segunda sin la primera']], bien: 'Cada una sola se queda corta.' },
      'La mezcla está escrita; que se necesiten las dos y que no baste quitar prohibiciones se deducen; lo de todo país no.', 'Mira qué le falta a cada libertad cuando va sola.'),
    x('bisagras', 'Pon en cada hueco la palabra que une. Sobran dos.', { doc: LIBRE, pares: [['Nadie se lo impide,', 'no puede.'], ['Muchos no tienen tiempo;', 'no estudian.'], ['Conviene separar las dos ideas,', 'se confunden al discutir.']],
      ...F(['pero', 0, 'Contrasta: ¿dónde lo segundo no es lo que se esperaba?'], ['por eso', 1, 'Trae el resultado: ¿dónde lo segundo sale de lo primero?'], ['porque', 2, 'Trae la razón: ¿dónde lo segundo explica lo primero?'], ['por ejemplo,', null, 'Anunciaría un caso: ninguna segunda parte lo es.'], ['es decir,', null, 'Repetiría lo mismo: ninguna pareja repite.']), bien: 'Contraste, resultado y razón.' },
      'No hay obstáculo y aun así no puede; la falta de tiempo trae un resultado; y se da la razón de separar.', 'Di qué hace la segunda idea: contrasta, resulta o explica.'),
    x('ajusta-alcance', 'Mueve cada perilla hasta que diga lo mismo que el ensayo.', { doc: LIBRE, filas: [{ antes: 'Es falta de libertad', topes: ['toda incapacidad', 'ninguna incapacidad', 'la incapacidad que podría evitarse'], va: 2 }, { antes: 'La objeción de las alas le parece', topes: ['mala', 'buena', 'ofensiva'], va: 1 }, { antes: 'Cuánto de cada una necesita un país', topes: ['no lo sabe', 'lo sabe', 'no le importa'], va: 0 }], mira: ['Relee lo que precisa en el párrafo 4.', 'Relee cómo recibe la objeción.', 'Relee el comienzo del párrafo 6.'], luz: [[4, 'podría ser de otro modo'], [4, 'La objeción es buena'], [6, 'No sé cuánto']], bien: 'Precisa, reconoce y duda.' },
      'Cuenta la que podría ser de otro modo, la objeción es buena y no sabe cuánto de cada una.', 'Busca la oración exacta que pone el alcance.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: LIBRE, lineas: ['«Libre» esconde dos ideas distintas.', 'Los pájaros vuelan.', 'Una es no tener obstáculos; otra, poder de verdad.', 'La objeción obliga a precisar la segunda.', 'El muchacho vive cerca.', 'Cada una, sola, se queda corta.'], ...S([1, 4], { 0: 'Es el punto de partida.', 2: 'Son los dos conceptos.', 3: 'Es el ajuste.', 5: 'Es por qué importa.' }), bien: 'Distinguir, definir, ajustar y usar.' },
      'El pájaro y la cercanía son ejemplos; lo demás es el razonamiento.', 'Quita los ejemplos y deja los conceptos y el ajuste.'),
  ]);

  const MENTIRA = {
    id: 'icf-mentira', title: 'La mentira del dibujo',
    paras: [
      'Mi sobrina de cinco años me mostró un dibujo: cuatro manchas y una raya. «Es usted», dijo. «Me quedó bonito, ¿cierto?». Le contesté que sí. No era cierto. Pasé la noche pensando si hice algo malo.',
      'Un filósofo muy severo, al que leí en el colegio, diría que sí. Según él, hay que actuar solo como querríamos que todos actuaran siempre. Si todos mintieran cuando les conviene, nadie creería en la palabra de nadie y hasta mentir sería inútil. Por tanto, no se debe mentir, ni siquiera por cariño.',
      'Otro filósofo, menos severo, miraría las consecuencias. Una acción es buena si produce más bienestar que daño. Mi «sí» hizo feliz a una niña y no le quitó nada a nadie. Para él, la mentira del dibujo no solo está permitida: casi era mi deber.',
      'Los dos me convencen un rato y ninguno toda la noche. Al primero le pregunto: ¿también habría que decirle la verdad al asesino que busca a un amigo escondido en mi casa? Al segundo: ¿y si la niña crece creyendo que todo le sale bien, y un día nadie le miente? El primero olvida que las reglas se hicieron para las personas. El segundo olvida que las consecuencias no terminan el mismo día.',
      'Tal vez la pregunta estaba mal hecha. Yo pensaba en mi frase, verdadera o falsa, como quien califica un examen. Pero mi sobrina no me pidió un juicio sobre el arte. Me pidió que mirara con ella. A la mañana siguiente le dije: «Cuénteme de esta raya». Era mi bigote. No tengo bigote. «Es para cuando sea grande», me explicó.',
      'No mentí, no la herí y entendí el dibujo. A veces, entre decir la verdad y decir una mentira, hay una tercera cosa que cuesta más trabajo: prestar atención. Ni el severo ni el otro la incluyeron en sus libros, o yo no llegué a esa página. Desde entonces, cuando alguien me muestra algo que hizo, pregunto antes de opinar; y casi siempre descubro que no me estaban pidiendo una nota.',
    ],
  };
  const Q = preg(MENTIRA, 'lectura');
  return mundo('icf-lc-filosofico', 'Textos Filosóficos', 'lectura', [l1, l2], [
    ['icf-lc-filosofico-1', 'Una pregunta filosófica no se cierra con más datos.', Q('La pregunta que pone en marcha el ensayo es:', ['Cómo dibujan los niños', 'Si está mal mentir por cariño', 'Quién inventó la mentira', 'Si el autor tiene bigote'], 1, '«Pasé la noche pensando si hice algo malo»: pregunta por el valor de su mentira.', 'Mira en qué se quedó pensando el autor.')],
    ['icf-lc-filosofico-1', 'El filósofo prueba respuestas y les busca problemas.', Q('En el párrafo 4, las dos preguntas sirven para:', ['Mostrar un problema en cada respuesta', 'Pedirle consejo al lector', 'Defender al filósofo severo', 'Contar lo que le pasó a un amigo'], 0, 'Cada pregunta plantea un caso que pone en aprietos a una de las dos posturas.', 'Fíjate a quién va dirigida cada pregunta y qué busca.')],
    ['icf-lc-filosofico-1', 'La tesis suele llegar al final, después de descartar.', Q('La conclusión del autor es que:', ['Siempre hay que decir la verdad', 'Mentir es bueno si alguien queda feliz', 'Los filósofos no sirven para la vida', 'A veces hay algo mejor que escoger entre la verdad y la mentira: prestar atención'], 3, '«Hay una tercera cosa que cuesta más trabajo: prestar atención».', 'Busca la «tercera cosa» del último párrafo.')],
    ['icf-lc-filosofico-2', 'Distinguir dos conceptos ayuda a pensar.', Q('La diferencia entre los dos filósofos es que:', ['Uno mira la regla y el otro, los resultados', 'Uno ama a los niños y el otro no', 'Uno miente y el otro dice la verdad', 'Uno es griego y el otro no'], 0, 'El severo exige una regla para todos; el otro mide bienestar y daño.', 'Compara qué mira cada uno para decir si algo está bien.')],
    ['icf-lc-filosofico-2', 'Un ejemplo pone a prueba una idea.', Q('El caso del asesino que busca a un amigo se usa para mostrar que:', ['Los amigos deben esconderse', 'Las consecuencias nunca importan', 'Una regla sin excepciones puede llevar a algo inaceptable', 'La policía debe intervenir'], 2, 'Si nunca se puede mentir, habría que delatar al amigo: eso parece inaceptable.', 'Piensa qué obligaría a hacer la regla del filósofo severo.')],
    ['icf-lc-filosofico-2', 'Las objeciones muestran lo que una idea olvida.', Q('Según el autor, quien solo mira las consecuencias olvida que:', ['Las reglas fueron hechas por personas', 'Los efectos de una acción pueden llegar mucho después', 'Los dibujos no son arte', 'La felicidad no existe'], 1, '«Olvida que las consecuencias no terminan el mismo día».', 'Relee la última oración del párrafo 4.')],
  ]);
})());
;
//#archivo js/courses/preicfes-lc-discontinuo.js
// Preicfes · Lectura Crítica · mundo 6 «Textos Discontinuos» (spec 2026-11-25-preicfes-estructura). Infografías, cómics y mezclas originales.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, F, T, P, S, preg, guion } = ICF;

  const AGUA = {
    id: 'icf-ducha', title: 'Infografía: ¿En qué se va el agua de tu casa?',
    ficha: { autor: 'Acueducto de Monteclaro', fuente: 'Afiche para las estaciones de bus', fecha: 'Marzo de 2026' },
    paras: [
      'RECUADRO CENTRAL. Dibujo de una casa partida por la mitad. Dentro de cada cuarto hay una gota; mientras más grande la gota, más agua se gasta allí. La del baño ocupa casi todo el cuarto. Debajo se lee: «Una persona de Monteclaro usa, en promedio, 140 litros al día. Con 50 se puede vivir bien».',
      'TABLA A LA DERECHA, «Litros por persona al día». Ducha: 56. Sanitario: 42. Lavar ropa: 21. Cocina y platos: 14. Otros: 7. Nota al pie de la tabla: «Datos de 300 casas con contador, estratos 1 a 6, medidos durante dos meses. No incluye fincas ni industrias».',
      'FLECHA DESDE LA DUCHA. «Una ducha de ocho minutos gasta 56 litros. Si la cierras mientras te enjabonas, gasta 28». Al lado hay un reloj de arena y una cara sonriente. La flecha es azul y gruesa, y termina en un balde con la frase: «Lo que ahorras en un mes llena 84 baldes de diez litros».',
      'RECUADRO INFERIOR, fondo rojo. «¿Sabías que una llave que gotea pierde hasta 30 litros al día?». Dibujo de una llave con una gota colgando y, junto a ella, un calendario en el que todos los días están tachados. En letra más grande: «Llámanos: la reparación es gratis para los estratos 1 y 2».',
      'ETIQUETA EN LA ESQUINA. Copia de la etiqueta de un sanitario: «Consumo: 4.8 litros por descarga. Los modelos anteriores a 1995 gastan entre 12 y 20. Categoría A, la de mayor ahorro». Una lupa señala la palabra «descarga».',
      'PIE DEL AFICHE. Logotipo del acueducto, número de teléfono y una frase en letra pequeña: «El 35 % del agua que sale de nuestra planta se pierde en tuberías viejas antes de llegar a las casas. Plan de cambio de redes: 2026 a 2034». Va en letra gris y no lleva color ni recuadro.',
      'CÓDIGO QR junto al teléfono, con la invitación: «Mide tu consumo y compárate con tu cuadra». Al abrirlo, la página pide la dirección, el número de personas y las lecturas de dos meses seguidos. Con esos datos dibuja dos barras, la tuya y la del promedio de tus vecinos, sin mostrar el nombre de nadie.',
    ],
  };
  const l1 = leccion('icf-lc-discontinuo-1', 'Infografías, tablas y etiquetas', guion(
    ['No se lee en fila', 'Primero el título y la imagen grande; después las partes.'],
    ['Cada parte hace algo', 'La tabla da datos, la flecha explica, el recuadro avisa.'],
    ['Tamaño y color', 'Lo grande y lo rojo quieren atención; la letra pequeña también dice cosas.'],
    ['Nota al pie', 'Dice de dónde salen los datos y qué dejan por fuera.']), [
    x('antes-de-leer', 'El texto está tapado. Con sus bordes, completa la apuesta. Sobran fichas.', { doc: AGUA, frase: 'Es [0] que hace [1] para [2].', rot: ['¿qué tipo de texto?', '¿quién lo hace?', '¿para qué?'],
      ...F(['una infografía', 0, 'Lee la primera palabra del título.'], ['un acueducto', 1, 'Mira quién aparece en la ficha.'], ['informar del consumo', 2, 'Vuelve a la pregunta del título.'], ['un cuento', null, 'El título dice qué es.'], ['una fábrica de duchas', null, 'La ficha dice quién lo hizo.'], ['vender una casa', null, 'La pregunta del título es otra.']),
      luz: [[1, 'mientras más grande la gota'], [2, 'Litros por persona al día']], bien: 'Título y ficha bastan para la apuesta.' },
      'El título dice «infografía» y pregunta por el agua; la ficha dice quién la hizo.', 'Lee por separado la primera palabra, la ficha y la pregunta.'),
    x('donde-mirar', 'Lleva cada pregunta a la parte del afiche donde la buscarías.', { doc: AGUA,
      ...F(['¿De cuántas casas salen los datos?', 1, 'Busca la parte que trae números en filas.'], ['¿A qué teléfono se llama?', 5, 'Busca la parte de abajo del todo.'], ['¿Cuánto gasta cada descarga?', 4, 'Busca la parte copiada de un aparato.'], ['¿Cómo me comparo con mis vecinos?', 6, 'Busca la parte que se abre con el celular.']),
      luz: [[2, '300 casas'], [6, 'número de teléfono'], [5, '4.8 litros por descarga'], [7, 'compárate con tu cuadra']], bien: 'Tabla, pie, etiqueta y código.' },
      'Las casas están en la nota de la tabla; el teléfono, en el pie; la descarga, en la etiqueta; la comparación, en el código.', 'Lee solo las mayúsculas con que empieza cada parte.'),
    x('pista-tipo', 'Ata cada función a su parte del afiche.', { doc: AGUA, lineas: ['la tabla', 'la flecha', 'el recuadro rojo', 'la nota al pie de la tabla'],
      ...T(['da las cantidades', 0, '¿Cuál ordena números?'], ['muestra cómo ahorrar y cuánto', 1, '¿Cuál une la ducha con un balde?'], ['alerta y ofrece ayuda', 2, '¿Cuál usa un color de aviso?'], ['dice de dónde salen los datos', 3, '¿Cuál habla de casas con contador?']), bien: 'Cantidades, ahorro, alerta y origen.' },
      'La tabla cuantifica, la flecha muestra el ahorro, el rojo alerta y la nota da el origen.', 'Pregunta para qué está cada parte y no solo qué dice.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: AGUA, nums: [2, 3], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['La ducha gasta 56 litros por persona al día.', 0, 'Búscala en la tabla.'], ['En la ducha se va el 40 % del agua de una persona.', 1, 'Compara 56 con el total del día.'], ['La frase de los 84 baldes supone una ducha diaria.', 1, 'Reparte los litros de un mes entre los días.'], ['Las industrias gastan más que las casas.', 2, '¿La tabla incluye industrias?']),
      luz: [[2, 'Ducha: 56'], [3, '84 baldes'], [2, 'No incluye fincas ni industrias']], bien: 'Los números también se deducen.' },
      '56 está en la tabla; 56 de 140 es 40 %; ahorrar 28 por 30 días son 840 litros, 84 baldes; de industrias no hay datos.', 'Usa el total del recuadro central y el ahorro de la flecha.'),
    x('voz-de-la-fuente', 'Ata cada recurso a lo que logra.', { ayuda: 'Tira un hilo desde cada efecto hasta su recurso.', doc: AGUA, portadas: [['Gotas de distinto tamaño', 'recurso'], ['Fondo rojo', 'recurso'], ['Letra pequeña sin dibujo', 'recurso'], ['Lupa sobre una palabra', 'recurso']],
      ...T(['comparar de un vistazo', 0, '¿Qué cambia de un cuarto a otro?'], ['que parezca urgente', 1, '¿Qué color suele avisar?'], ['que pase casi sin verse', 2, '¿Qué llama menos la atención?'], ['que te fijes en el detalle', 3, '¿Qué señala algo exacto?']), bien: 'La forma también dice.' },
      'El tamaño compara, el rojo urge, la letra pequeña esconde y la lupa señala.', 'Piensa qué mirarías primero y qué último.'),
    x('descarta-prueba', 'Estas tres opciones son falsas. Ata cada una a la oración que la desmiente.', { doc: AGUA, nums: [1, 2, 6], pregunta: 'Queda en pie', queda: 'El acueducto también pierde agua.',
      ...T(['Se necesitan 140 litros para vivir bien.', 5, 'Busca con cuánto se puede vivir bien.'], ['Los datos incluyen las industrias.', 13, 'Busca lo que la tabla deja por fuera.'], ['Toda el agua de la planta llega a las casas.', 15, 'Busca qué pasa en las tuberías.']), bien: 'Números y letra pequeña.' },
      'Con 50 se vive bien, la tabla no incluye industrias y el 35 % se pierde antes de llegar.', 'Busca la palabra clave: vivir, industrias, planta.'),
    x('ajusta-alcance', 'Mueve cada perilla hasta que diga lo que permite el afiche.', { doc: AGUA, filas: [{ antes: 'Los datos sirven para', topes: ['todo el país', 'las casas medidas de Monteclaro', 'las fincas'], va: 1 }, { antes: 'Una llave que gotea pierde', topes: ['siempre 30 litros', 'más de 30 litros', 'hasta 30 litros'], va: 2 }, { antes: 'La reparación es gratis para', topes: ['los estratos 1 y 2', 'todos', 'nadie'], va: 0 }], mira: ['Relee la nota de la tabla.', 'Fíjate en la palabra que va antes del número.', 'Relee la letra grande del recuadro rojo.'], luz: [[2, '300 casas con contador'], [4, 'hasta 30 litros'], [4, 'gratis para los estratos 1 y 2']], bien: 'Cada dato con su alcance.' },
      'Los datos son de las casas medidas, «hasta» pone un tope y la reparación es para dos estratos.', 'Busca en el afiche la palabra que limita cada frase.'),
    x('balanza-tesis', 'Crítica: «el afiche carga la culpa en las personas». ¿Qué hace cada dato?', { doc: AGUA, tesis: 'El afiche carga la culpa en las personas',
      ...F(['La pérdida de tuberías va en letra pequeña y sin dibujo.', 0, '¿Qué tanto se destaca la parte del acueducto?'], ['Casi todos los dibujos muestran gastos de la casa.', 0, '¿A quién señalan los dibujos?'], ['Otro afiche igual de grande habla solo de las tuberías.', 1, '¿Seguiría cargando la culpa en las personas?'], ['La flecha es azul.', 2, '¿Cambia a quién se culpa?']), bien: 'El diseño también argumenta.' },
      'La letra pequeña y los dibujos apoyan la crítica; otro afiche la debilitaría; el color no pesa.', 'Mira qué se destaca en el afiche y qué se esconde.'),
  ]);

  const COMIC = {
    id: 'icf-robot', title: 'Cómic: El robot que quería ayudar',
    ficha: { autor: 'Guion y dibujo: Samuel Ospina', fuente: 'Revista «Viñeta Sur»', fecha: 'Abril de 2026' },
    paras: [
      'VIÑETA 1. Plano general de una cocina. Una abuela, doña Rosa, amasa arepas. En la puerta, su nieto sostiene una caja enorme con un moño. Globo del nieto: «¡Feliz día, abuela! Le traje un robot para que no trabaje más». La abuela mira las arepas, no la caja. En la pared hay un reloj: las seis de la mañana.',
      'VIÑETA 2. Primer plano del robot, con ojos redondos y una sonrisa pintada. Globo con bordes cuadrados: «BUENOS DÍAS, ROSA. DETECTO UNA TAREA REPETITIVA». Detrás, muy pequeña, la mano de la abuela levanta el rodillo como si fuera a defenderse. Onomatopeya sobre el rodillo: «¡ejem!».',
      'VIÑETA 3. El robot amasa a toda velocidad; líneas de movimiento llenan el cuadro. Onomatopeya gigante: «¡PAM, PAM, PAM!». A la derecha, una torre de arepas idénticas toca el techo. La abuela está sentada en un butaco, con las manos quietas sobre el delantal. Cartela: «Cuarenta segundos después…».',
      'VIÑETA 4. Sin globos. La abuela mira por la ventana. Afuera, tres vecinas con canastos hacen fila, como todos los días. Una levanta la mano para saludar. El reloj marca las seis y un minuto. Es la única viñeta en blanco y negro, y ocupa el ancho de toda la página.',
      'VIÑETA 5. Las vecinas frente a la puerta. El robot les entrega las arepas sin mirarlas. Globo del robot: «TRANSACCIÓN COMPLETA. SIGUIENTE». Globo de pensamiento de una vecina: un corazón partido y, dentro, el dibujo de dos tazas de café. La fila avanza tan rápido que las figuras salen borrosas.',
      'VIÑETA 6. Noche. La abuela, con unas gafas en la punta de la nariz, tiene un destornillador en la mano y el robot abierto sobre la mesa. Globo: «A ver, mijo, dónde es que se le pone la conversa». El nieto, en la sombra, se tapa la boca para no reírse.',
      'VIÑETA 7. Seis de la mañana otra vez, a todo color. La abuela amasa. A su lado, el robot sostiene una taza y le dice a una vecina, con un globo de bordes redondos: «¿Y cómo sigue la rodilla, doña Nelly?». La torre de arepas es pequeña y cada arepa tiene una forma distinta. Cartela final: «Cuarenta minutos después…».',
    ],
  };
  const l2 = leccion('icf-lc-discontinuo-2', 'Cómics y caricaturas', guion(
    ['Viñetas y cartelas', 'La viñeta es el cuadro; la cartela, la voz que narra.'],
    ['Globos', 'El borde dice cómo suena: cuadrado, de máquina; nube, pensamiento.'],
    ['Plano y color', 'Un primer plano acerca; un cambio de color cambia el ánimo.'],
    ['Entre viñetas', 'Lo que no se dibuja lo completa el lector.']), [
    x('pasos-del-proceso', 'Ordena la historia. La primera parte está en su puesto.', { doc: COMIC, que: 'la historia', de: 'La abuela y el robot', fija: 1, ini: [0, 3, 1, 4, 2], tiras: ['El nieto trae el regalo.', 'El robot amasa solo.', 'La abuela queda sin oficio.', 'Ella lo abre de noche.', 'El robot aprende a conversar.'], mira: ['', 'Ocurre apenas se enciende.', 'La muestra la viñeta sin globos.', 'Ocurre con un destornillador.', 'Es el final del cómic.'], bien: 'Regalo, velocidad, vacío, arreglo y conversa.' },
      'Llega el robot, amasa, la abuela queda sin nada que hacer, lo abre y lo cambia.', 'Sigue el reloj y la luz que hay en cada viñeta.'),
    x('voz-de-la-fuente', 'Ata cada efecto al recurso del cómic.', { ayuda: 'Tira un hilo desde cada efecto hasta su recurso.', doc: COMIC, portadas: [['Globo de bordes cuadrados', 'viñeta 2'], ['Líneas de movimiento', 'viñeta 3'], ['Blanco y negro, sin globos', 'viñeta 4'], ['Globo de bordes redondos', 'viñeta 7']],
      ...T(['voz de máquina', 0, '¿Cómo suena un robot al llegar?'], ['velocidad', 1, '¿Qué llena el cuadro al amasar?'], ['tristeza y silencio', 2, '¿Qué cambia cuando ella mira por la ventana?'], ['voz más humana', 3, '¿Cómo suena el robot al final?']), bien: 'El borde, la línea y el color hablan.' },
      'El borde cuadrado suena a máquina, las líneas aceleran, el blanco y negro entristece y el redondo humaniza.', 'Compara cómo está hecha cada viñeta con la anterior.'),
    x('genero-o-cita', '¿Se **dice** con palabras o se **muestra** con el dibujo?', { doc: COMIC, rot: ['con palabras', 'con el dibujo'],
      ...F(['Que es un regalo del nieto', 0, '¿Está en un globo?'], ['Que la abuela se siente sin oficio', 1, '¿Está en un globo?'], ['Que el robot pregunta por la rodilla', 0, '¿Está en un globo?'], ['Que la vecina extraña el café', 1, '¿Qué se ve en su pensamiento?']), bien: 'Lo más triste no lleva palabras.' },
      'El regalo y la rodilla están en globos; las manos quietas y las tazas se dibujan.', 'Busca si hay un globo con texto o solo una imagen.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: COMIC, nums: [4, 5, 7], rot: ['se ve o se lee', 'se deduce', 'ni se ve ni se deduce'],
      ...F(['Las vecinas hacen fila como todos los días.', 0, 'Búscala en la viñeta 4.'], ['A las vecinas les importaba más conversar que comprar rápido.', 1, '¿Qué piensa la vecina de la viñeta 5?'], ['La abuela cambió cómo funciona el robot.', 1, 'Compara cómo habla antes y después.'], ['El nieto devolvió el robot a la tienda.', 2, '¿Aparece alguna tienda?']),
      luz: [[4, 'como todos los días'], [5, 'dos tazas de café'], [7, 'una taza']], bien: 'El lector completa entre viñetas.' },
      'La fila se lee; la conversa y el cambio se deducen; la tienda no aparece.', 'Compara cómo atiende el robot en la viñeta 5 y en la 7.'),
    x('talla-idea', 'Tres mensajes del cómic: pon cada uno en su talla.', { doc: COMIC, p: 7, rot: ['se queda en un detalle', 'justo', 'dice de más'],
      ...F(['Las arepas tienen formas distintas.', 0, 'Es cierto, pero ¿qué quiere decir?'], ['La tecnología ayuda cuando respeta lo que nos une.', 1, 'Compárala con lo que cambia del robot.'], ['Los robots deberían prohibirse.', 2, '¿El robot desaparece al final?']),
      luz: [[7, '¿Y cómo sigue la rodilla'], [7, 'La abuela amasa']], bien: 'El robot se queda, pero conversa.' },
      'Las formas son un detalle, no se prohíbe nada y el final une al robot con la conversa.', 'Mira qué se queda y qué cambia en la última viñeta.'),
    x('cambia-palabra', 'Pon en cada hueco lo que dice lo mismo. Sobran dos.', { doc: COMIC, frases: [[3, 'una torre de arepas ', 'idénticas', ' toca el techo'], [5, '«TRANSACCIÓN ', 'COMPLETA', '. SIGUIENTE»'], [6, 'dónde es que se le pone ', 'la conversa', '»']],
      ...F(['todas iguales', 0, '¿Cómo salen de una máquina?'], ['terminada', 1, '¿Cómo queda la venta para el robot?'], ['el hablar con la gente', 2, '¿Qué le falta al robot, según ella?'], ['muy ricas', null, 'Nadie las prueba en esa viñeta.'], ['la batería', null, 'El robot ya funciona.']), bien: 'El contexto las explica.' },
      'Idénticas son iguales, completa es terminada y la conversa es hablar con la gente.', 'Mira qué pasa en la viñeta de cada palabra.'),
    x('tira-referente', 'Ata cada palabra a aquello a lo que apunta.', { doc: COMIC, texto: '|La abuela| abrió |el robot| de noche. Él no conversaba, y ella lo arregló.',
      ...T(['«Él»', 1, 'Pon en su lugar lo que ataste: ¿quién no conversaba?'], ['«ella»', 0, 'Pon en su lugar lo que ataste: ¿quién lo arregló?']), bien: 'El robot y la abuela.' },
      'Quien no conversaba es el robot; quien lo arregla, la abuela.', 'Comprueba género y sentido en la oración.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: COMIC, lineas: ['Un nieto regala un robot para que la abuela descanse.', 'La caja tiene un moño.', 'El robot es rápido, pero acaba con la conversa.', 'La abuela lo abre y lo cambia.', 'La puerta está en la cocina.', 'Al final trabajan y conversan juntos.'], ...S([1, 4], { 0: 'Es el comienzo.', 2: 'Es el problema.', 3: 'Es lo que hace ella.', 5: 'Es el final de la historia.' }), bien: 'Regalo, problema, arreglo y final.' },
      'El moño y la puerta son detalles del dibujo; lo demás es la historia.', 'Deja lo que contarías sin mostrar los dibujos.'),
  ]);

  const MIXTO = {
    id: 'icf-mercado', title: 'Los domingos sin carro',
    ficha: { autor: 'Redacción de «El Pedal»', fuente: 'Página doble de un periódico local', fecha: 'Mayo de 2026' },
    paras: [
      'TITULAR: «La calle es de todos, al menos seis horas». Desde hace un año, la carrera décima de Villaluz se cierra a los carros los domingos de siete a una. Se puede caminar, montar en bicicleta o sentarse en la mitad. Muchos comerciantes se opusieron: sin carros, decían, no habría clientes. Esta página intenta responder si tenían razón, con datos, voces y un mapa que cada lector puede comparar por su cuenta.',
      'GRÁFICA DE BARRAS, «Ventas de los domingos en 40 locales de la décima (en millones)». Antes del cierre: 60. Primer mes: 45. Sexto mes: 66. Un año: 78. La barra del primer mes es roja; las demás, verdes. Nota: «Datos entregados por los comerciantes. Doce locales no respondieron».',
      'RECUADRO DE OPINIÓN, con foto. «Yo fui la primera en pelear contra esto», cuenta Amparo Nieto, dueña de una panadería. «El primer mes casi cierro. Después puse dos mesas afuera. Ahora el domingo es mi mejor día y contraté a dos muchachos del barrio para que me ayuden a atender». Debajo de la foto se lee: «A los de repuestos no les fue igual».',
      'CARTA DE UN LECTOR. «Vendo llantas desde hace veinte años. Mi local no está en la gráfica, porque cerré. Un cliente no compra una llanta en bicicleta. No digo que abran la calle; digo que alguien debió sentarse con los que vendemos para carros, y digo que la página de ustedes no me cuenta». Firma: Hernando Pabón.',
      'MAPA. Una línea verde muestra la calle cerrada; dos rojas, las paralelas por donde pasan los carros ese día. Sobre las rojas, una nube gris y el dato: «Ruido: 78 decibeles, seis más que antes». Sobre la verde, un árbol: «58 decibeles, quince menos».',
      'CONCLUSIÓN DE LA REDACCIÓN. «El cierre le sirvió a la mayoría de los locales que respondieron, a quienes pasean y a los pulmones de la décima. No les sirvió a todos, y parte del ruido se mudó a las cuadras vecinas. Antes de extenderlo, convendría preguntarles a ellas. Y a Hernando».',
    ],
  };
  const l3 = leccion('icf-lc-discontinuo-3', 'Textos que mezclan formatos', guion(
    ['Varias piezas, un tema', 'Titular, gráfica, foto, carta y mapa hablan de lo mismo.'],
    ['Se completan o se contradicen', 'Una carta puede mostrar lo que una gráfica deja fuera.'],
    ['¿Quién no respondió?', 'Mira quién falta en los datos.'],
    ['La conclusión', 'Debe tener en cuenta todas las piezas.']), [
    x('mapa-margen', 'Lleva al margen qué hace cada pieza. Sobra una nota.', { doc: MIXTO,
      ...F(['plantea la pregunta', 0, 'Busca lo que la página intenta responder.'], ['da las ventas en números', 1, 'Busca las barras.'], ['trae una voz que cambió de idea', 2, 'Busca a quien peleaba antes.'], ['trae una voz que falta en los datos', 3, 'Busca a quien cerró.'], ['ubica el efecto en la ciudad', 4, 'Busca las líneas de colores.'], ['junta todo con sus límites', 5, 'Busca la opinión de la redacción.'], ['vende bicicletas', null, 'Ninguna pieza vende.']),
      luz: [[1, 'intenta responder'], [2, 'Ventas de los domingos'], [3, 'la primera en pelear'], [4, 'no está en la gráfica'], [5, 'Una línea verde'], [6, 'No les sirvió a todos']], bien: 'Pregunta, números, voces, lugar y conclusión.' },
      'El titular pregunta, la gráfica cuantifica, dos voces opinan, el mapa ubica y la redacción concluye.', 'Mira qué aporta cada pieza que las otras no tienen.'),
    x('genero-o-cita', '¿Es un **dato** medido o una **opinión**?', { doc: MIXTO, rot: ['dato', 'opinión'],
      ...F(['El ruido subió seis decibeles', 0, '¿Se midió o se piensa?'], ['La calle es de todos', 1, '¿Se midió o se piensa?'], ['Doce locales no respondieron', 0, '¿Se contó o se piensa?'], ['La página no me cuenta', 1, '¿Se midió o es lo que alguien siente?']), bien: 'Medir y opinar conviven.' },
      'Los decibeles y los locales se cuentan; el titular y el reclamo opinan.', 'Pregunta si alguien podría no estar de acuerdo.'),
    x('voz-de-la-fuente', 'Ata cada cosa a la pieza que la muestra.', { ayuda: 'Tira un hilo desde cada cosa hasta su pieza.', doc: MIXTO, portadas: [['La gráfica', 'pieza'], ['La carta', 'pieza'], ['El mapa', 'pieza'], ['El recuadro con foto', 'pieza']],
      ...T(['las ventas cayeron y luego subieron', 0, '¿Cuál tiene barras?'], ['un negocio que no entró en los datos', 1, '¿Quién cerró?'], ['el ruido se corrió a otras calles', 2, '¿Cuál tiene líneas rojas?'], ['cómo se adaptó una comerciante', 3, '¿Quién puso mesas?']), bien: 'Cada pieza, lo suyo.' },
      'La gráfica muestra el recorrido, la carta la ausencia, el mapa el ruido y el recuadro la adaptación.', 'Di qué se sabría si solo tuvieras esa pieza.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: MIXTO, nums: [2, 4, 5], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['Al año se vendieron 78 millones los domingos.', 0, 'Búscala en la gráfica.'], ['La gráfica puede verse mejor de lo que fue para todos.', 1, '¿Quiénes no están en ella?'], ['El ruido total de la zona no desapareció.', 1, '¿Adónde se fue una parte?'], ['Los carros contaminan menos en las paralelas.', 2, '¿Se midió la contaminación de las paralelas?']),
      luz: [[2, 'Un año: 78'], [4, 'porque cerré'], [5, 'seis más que antes']], bien: 'Lo que falta también informa.' },
      'Las ventas están escritas; el sesgo y el ruido mudado se deducen; la contaminación no se midió.', 'Junta la nota de la gráfica con la carta.'),
    x('balanza-tesis', 'Afirmación: «el cierre benefició a todos los comerciantes». ¿Qué hace cada pieza?', { doc: MIXTO, tesis: 'El cierre benefició a todos los comerciantes',
      ...F(['Las ventas pasaron de 60 a 78.', 0, '¿Apoya, al menos en parte?'], ['Hernando cerró su local.', 1, '¿Benefició a todos?'], ['A los de repuestos no les fue igual.', 1, '¿Benefició a todos?'], ['El árbol del mapa es verde.', 2, '¿Habla de comerciantes?']), bien: 'Un «todos» cae con un solo caso.' },
      'La subida la apoya; Hernando y los repuestos la debilitan; el árbol no pesa.', 'Fíjate en la palabra «todos» de la afirmación.'),
    x('comprueba-apuesta', 'Subraya en el párrafo 6 la oración que **reconoce los límites** del cierre.', { doc: MIXTO, nums: [6], apuesta: 'No sirvió a todos y el ruido se mudó.', ...S(['6.2'], { '6.0': 'Es el rótulo de la pieza.', '6.1': 'Dice a quiénes sirvió.', '6.3': 'Dice qué convendría hacer antes.', '6.4': 'Añade a quién más preguntarle.' }), bien: 'Reconocer límites da confianza.' },
      'Después de decir a quién sirvió, la siguiente aclara a quién no.', 'Busca la oración con una negación y un efecto sobre los vecinos.'),
    x('ajusta-alcance', 'Mueve cada perilla hasta que diga lo que permite la página.', { doc: MIXTO, filas: [{ antes: 'El primer mes, las ventas', topes: ['subieron', 'bajaron', 'no cambiaron'], va: 1 }, { antes: 'Los datos de ventas son de', topes: ['todos los locales', 'los que cerraron', 'quienes respondieron'], va: 2 }, { antes: 'Sobre extender el cierre, recomienda', topes: ['preguntar antes', 'hacerlo ya', 'no hacerlo nunca'], va: 0 }], mira: ['Compara 60 con 45.', 'Relee la nota de la gráfica.', 'Relee la conclusión.'], luz: [[2, 'Primer mes: 45'], [2, 'Doce locales no respondieron'], [6, 'convendría preguntarles']], bien: 'Bajaron, respondieron y preguntar.' },
      'El primer mes bajaron, los datos son de quienes respondieron y recomienda preguntar.', 'Busca el dato exacto en la pieza que corresponde.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: MIXTO, lineas: ['Una calle se cierra a los carros los domingos.', 'La foto está arriba de una frase.', 'Las ventas cayeron al comienzo y luego subieron.', 'A algunos negocios no les sirvió.', 'La nube es gris.', 'Antes de ampliarlo conviene oír a los afectados.'], ...S([1, 4], { 0: 'Es el tema de la página.', 2: 'Es el dato principal.', 3: 'Es el límite.', 5: 'Es la conclusión.' }), bien: 'Tema, dato, límite y conclusión.' },
      'La posición de la foto y el color de la nube son detalles; lo demás responde la pregunta.', 'Deja lo que ayuda a contestar si tenían razón.'),
  ]);

  const BIBLIO = {
    id: 'icf-cartel', title: 'Campaña «Devuélvelo»',
    paras: [
      'CARTEL EN LA PUERTA DE LA BIBLIOTECA. Dibujo de un libro con piernas y una maleta, parado bajo la lluvia. Globo: «¿Ya puedo volver a casa?». Abajo, en letras amarillas: «1 240 libros están perdidos. Uno puede estar debajo de tu cama. Devuélvelo en mayo: sin multa y sin preguntas».',
      'TABLA PEGADA AL LADO, «Libros sin devolver por tipo». Novelas: 520. Cómics: 310. Cocina: 180. Escolares: 160. Poesía: 70. Nota: «Total de la colección: 31 000. La biblioteca tiene 9 000 novelas y 1 000 cómics».',
      'CARTA DE UNA USUARIA, en el tablero de corcho. «Me da pena entrar. Saqué un libro de cocina hace muchos años, cuando mi mamá estaba enferma, y aprendí sus recetas. Después ella murió y no fui capaz de soltarlo. Está manchado de salsa. ¿Todavía lo reciben?». Sin firma.',
      'RESPUESTA DE LA BIBLIOTECARIA, en un papel azul, pegada debajo. «Claro que sí. Y si quiere, cópienos una receta en la última página antes de entregarlo. Un libro manchado es un libro que sirvió. Si prefiere quedárselo, tráiganos otro a cambio: también vale. Aquí nadie le va a preguntar por qué se demoró».',
      'GRÁFICA, puesta en junio sobre el cartel. Línea de devoluciones por semana en mayo: primera, 30; segunda, 45; tercera, 210; cuarta, 380. Una flecha señala el comienzo de la tercera semana y dice: «Aquí se pegó la carta». Al pie: «Total: 665. Gracias».',
      'ÚLTIMO PAPEL, escrito a mano, sin fecha. «Devolví seis. Uno no era de aquí, pero llovía y me dio pesar dejarlo afuera». Alguien dibujó al lado el mismo libro con piernas, ahora sin maleta, sentado junto a una ventana. Debajo, en letra de niño: «¿Y el que está debajo de mi cama?». La bibliotecaria contestó con una flecha que apunta hacia la puerta y una sola palabra: «Tráelo». Al día siguiente la flecha tenía un corazón.',
    ],
  };
  const Q = preg(BIBLIO, 'lectura');
  return mundo('icf-lc-discontinuo', 'Textos Discontinuos', 'lectura', [l1, l2, l3], [
    ['icf-lc-discontinuo-1', 'En una tabla, mira también la nota al pie.', Q('Según la tabla y su nota, el tipo con mayor **proporción** de libros sin devolver, entre novelas y cómics, es:', ['Las novelas, porque son 520', 'Los cómics: 310 de 1 000', 'Son iguales', 'No se puede saber'], 1, '520 de 9 000 es menos del 6 %; 310 de 1 000 es 31 %.', 'Compara cada número con el total de su tipo.')],
    ['icf-lc-discontinuo-1', 'La forma también comunica.', Q('La frase «Uno puede estar debajo de tu cama» busca:', ['Acusar de robo', 'Enseñar a ordenar el cuarto', 'Que el lector se sienta parte del problema sin regañarlo', 'Vender libros'], 2, 'Habla de «tu cama» con humor y ofrece volver sin multa ni preguntas.', 'Mira a quién le habla y qué ofrece después.')],
    ['icf-lc-discontinuo-2', 'En un dibujo, dar vida a un objeto crea cercanía.', Q('El libro con piernas, maleta y lluvia sirve para:', ['Informar cuántos libros hay', 'Despertar ternura por los libros perdidos', 'Anunciar el clima', 'Mostrar un viaje real'], 1, 'Darle rasgos de persona y pena mueve a devolverlo.', 'Pregunta qué sentimiento produce el dibujo.')],
    ['icf-lc-discontinuo-2', 'Compara el dibujo del comienzo con el del final.', Q('Que al final el libro aparezca sin maleta y junto a una ventana sugiere que:', ['Se perdió otra vez', 'Está de viaje', 'Fue vendido', 'Ya volvió a casa'], 3, 'Sin maleta y bajo techo: llegó.', 'Recuerda qué preguntaba en el primer cartel.')],
    ['icf-lc-discontinuo-3', 'Una pieza puede explicar a otra.', Q('La flecha de la gráfica sugiere que el aumento de devoluciones se debió a:', ['La lluvia', 'La carta y su respuesta', 'El final del año', 'Las multas'], 1, 'La flecha señala el comienzo de la tercera semana, cuando se pegó la carta.', 'Lee lo que dice la flecha y qué pasa después.')],
    ['icf-lc-discontinuo-3', 'Que algo ocurra después no prueba que sea la causa.', Q('Alguien podría cuestionar la conclusión de la gráfica diciendo que:', ['La línea es azul', 'Había libros de poesía', 'La carta no tiene firma', 'En la última parte del mes la gente también se apura por el plazo'], 3, 'El plazo vencía en mayo: el final del plazo es otra explicación posible.', 'Busca otra causa para el aumento al final del mes.')],
  ]);
})());
;
//#archivo js/courses/preicfes-lc-evalua.js
// Preicfes · Lectura Crítica · mundo 7 «Evaluar un Texto» (spec 2026-11-25-preicfes-estructura). Textos escritos para Zuka.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, F, T, P, S, preg, guion } = ICF;

  const TAREA = {
    id: 'icf-tareas', title: 'Por qué dejé de poner tareas',
    ficha: { autor: 'Columna de Hernán Cubillos, profesor', fuente: 'Revista «Aula abierta»', fecha: 'Marzo de 2026' },
    paras: [
      'Durante quince años puse tareas todos los días, como quien pone la mesa. Este año no puse ninguna. Nadie me lo pidió. Lo decidí una noche, mientras calificaba: de treinta cuadernos, veintiséis tenían exactamente el mismo error, en el mismo renglón. No había treinta tareas. Había una, copiada con mucho esmero.',
      'La tarea supone una casa tranquila, una mesa y alguien que ayude. En mi curso hay quien hace la comida de sus hermanos, quien trabaja en la tarde y quien no tiene luz después de las ocho. Para ellos, la tarea no es una oportunidad de aprender: es una manera de llegar al día siguiente en deuda.',
      'Reemplacé la tarea por la primera media hora de clase. Cada uno resuelve, en silencio, tres problemas. Yo camino entre las mesas. Ahora veo el error cuando nace y no cuando ya está seco. También descubrí algo que me avergüenza: en quince años nunca había visto a mis estudiantes pensar. Solo había visto lo que traían pensado.',
      'Un colega me dice que así no se forman hábitos. «La vida pone tareas», repite. Puede ser. Pero el hábito que yo veía formarse era el de copiar sin que se note, y ese la vida ya lo enseña gratis. Otro me recuerda que en otros países dejan muchas tareas y les va bien. También hay países donde dejan pocas y les va mejor. Con los países se puede probar casi cualquier cosa.',
      'No digo que la tarea sea mala. Digo que la mía lo era. Una tarea que nadie puede copiar, porque pregunta por la propia casa o la propia calle, me parece un regalo. El año entrante pondré tres o cuatro de esas, no más.',
      'Los resultados de fin de período subieron un poco. No voy a presumir: el curso también tuvo, por primera vez, textos para todos. No sé cuánto se debe a una cosa y cuánto a la otra. Lo que sí sé es que volví a dormir los domingos, y que ellos también.',
    ],
  };
  const l1 = leccion('icf-lc-evalua-1', 'Supuestos e intención', guion(
    ['Supuesto', 'Lo que el autor da por cierto sin decirlo, y que necesita para que su idea se sostenga.'],
    ['Intención', 'Qué busca en el lector: convencer, conmover, cuestionar, explicar.'],
    ['Recursos', 'Una anécdota, una cifra, una ironía: cada uno con su efecto.'],
    ['Honestidad', 'Un texto gana fuerza cuando reconoce sus límites.']), [
    x('pilares', 'El techo es una idea del autor. ¿Cuáles de estas la sostienen?', { doc: TAREA, idea: 'La tarea diaria no le estaba sirviendo a su curso',
      ...F(['Veintiséis cuadernos tenían el mismo error.', 0, '¿Muestra que la tarea no enseñaba?'], ['Algunos no tienen luz ni tiempo en casa.', 0, '¿Muestra que no todos podían hacerla?'], ['Decidió el cambio una noche.', 1, '¿Dice algo de si servía?'], ['Puso tareas durante quince años.', 1, '¿Dice algo de si servía?']), bien: 'Copia y condiciones, no fechas.' },
      'El error repetido y las condiciones la sostienen; la noche y los años solo ubican.', 'Pregunta si esa frase responde «¿por qué no servía?».'),
    x('genero-o-cita', '¿El autor lo **dice** o lo **supone** para que su idea funcione?', { doc: TAREA, rot: ['lo dice', 'lo supone'],
      ...F(['Hay quien trabaja en la tarde', 0, '¿Encuentras la oración?'], ['Si muchos tienen el mismo error, es porque copiaron', 1, '¿Lo demuestra o lo da por hecho?'], ['Tres problemas cada día, en silencio', 0, '¿Encuentras la oración?'], ['Ver el error mientras nace ayuda a corregirlo', 1, '¿Lo demuestra o lo da por hecho?']), bien: 'Lo supuesto no se escribe: se necesita.' },
      'El trabajo y los tres problemas están escritos; que el error igual sea copia y que verlo nacer ayude se dan por hechos.', 'Si puedes señalar la oración, lo dice; si hace falta para creerle, lo supone.'),
    x('voz-de-la-fuente', 'Ata cada efecto al recurso que lo logra.', { ayuda: 'Tira un hilo desde cada efecto hasta su recurso.', doc: TAREA, portadas: [['Los veintiséis cuadernos', 'párrafo 1'], ['«Ese la vida ya lo enseña gratis»', 'párrafo 4'], ['«Algo que me avergüenza»', 'párrafo 3'], ['«No sé cuánto se debe»', 'párrafo 6']],
      ...T(['mostrar el problema con un caso', 0, '¿Cuál es una anécdota?'], ['responder con ironía', 1, '¿Cuál se burla con elegancia?'], ['confesar para ganar confianza', 2, '¿Cuál admite una falta propia?'], ['reconocer un límite', 3, '¿Cuál dice que no se puede saber?']), bien: 'Caso, ironía, confesión y límite.' },
      'La anécdota muestra, la ironía responde, la confesión acerca y el «no sé» reconoce un límite.', 'Piensa qué siente el lector con cada frase.'),
    x('comprueba-apuesta', 'Subraya en el párrafo 5 la oración que **aclara** qué es lo que critica.', { doc: TAREA, nums: [5], apuesta: 'Critica su tarea, no toda tarea.', ...S(['5.1'], { '5.0': 'Dice lo que no afirma; aún no aclara lo que sí.', '5.2': 'Da un ejemplo de tarea buena.', '5.3': 'Anuncia lo que hará.' }), bien: 'Aclarar evita exagerar.' },
      '«Digo que la mía lo era» precisa lo que critica.', 'Una oración dice lo que no afirma: busca la que dice lo que sí.'),
    x('talla-idea', 'Tres versiones de la intención del autor: pon cada una en su talla.', { doc: TAREA, p: 6, rot: ['se queda en un detalle', 'justa', 'dice de más'],
      ...F(['Contar que duerme los domingos.', 0, 'Es cierto, pero ¿para eso escribe?'], ['Invitar a revisar si las tareas que se ponen enseñan.', 1, 'Compárala con todo el texto.'], ['Lograr que se prohíban las tareas en el país.', 2, '¿Pide prohibir algo?']),
      luz: [[6, 'No voy a presumir'], [6, 'No sé cuánto']], bien: 'Invita a revisar, sin prohibir.' },
      'Dormir es un detalle; no pide prohibir: cuenta su cambio para que otros revisen el suyo.', 'Mira con qué cuidado habla de los resultados.'),
    x('balanza-tesis', 'Idea: «quitar la tarea mejoró los resultados». ¿Qué hace cada dato?', { doc: TAREA, tesis: 'Quitar la tarea mejoró los resultados',
      ...F(['Los resultados subieron ese período.', 0, '¿Va en la misma dirección?'], ['Ese año hubo textos para todos por primera vez.', 1, '¿Da otra explicación?'], ['En otro curso con textos y con tarea subieron igual.', 1, '¿Hizo falta quitarla?'], ['El profesor lleva quince años.', 2, '¿Dice algo de los resultados?']), bien: 'Otra causa posible debilita.' },
      'La subida la apoya; los textos y el otro curso dan otra explicación; los años no pesan.', 'Pregunta qué más cambió en el curso ese año.'),
    x('cambia-palabra', 'Pon en cada hueco lo que dice lo mismo. Sobran dos.', { doc: TAREA, frases: [[1, 'copiada con mucho ', 'esmero', ''], [2, 'llegar al día siguiente ', 'en deuda', ''], [6, 'No voy a ', 'presumir', '']],
      ...F(['cuidado', 0, '¿Cómo quedaron esas copias tan iguales?'], ['debiendo algo', 1, '¿Cómo llega quien no pudo hacerla?'], ['alardear', 2, '¿Qué evita hacer con los resultados?'], ['descuido', null, 'Es lo contrario de cómo copiaban.'], ['suponer', null, 'Aquí se trata de no lucirse.']), bien: 'El contexto las explica.' },
      'Esmero es cuidado, en deuda es debiendo y presumir es alardear.', 'Lee la oración completa y prueba la palabra.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: TAREA, lineas: ['Un profesor dejó de poner tareas diarias.', 'Calificaba de noche.', 'Vio que se copiaban y que no todos podían hacerlas.', 'Las cambió por problemas en clase.', 'Un colega repite una frase.', 'Los resultados subieron, sin que sepa del todo por qué.'], ...S([1, 4], { 0: 'Es la decisión.', 2: 'Son las razones.', 3: 'Es el cambio que hizo.', 5: 'Es el resultado con su límite.' }), bien: 'Decisión, razones, cambio y resultado.' },
      'La noche y la frase del colega son detalles; lo demás es el argumento.', 'Deja lo que te ayuda a decidir si le crees al autor.'),
  ]);

  const MIEL = {
    id: 'icf-miel', title: 'La miel que lo cura todo',
    ficha: { autor: 'Sección «Vida sana»', fuente: 'Página web de una tienda naturista', fecha: 'Abril de 2026' },
    paras: [
      '¿Cansado de los resfriados? La ciencia lo confirma: la miel de monte fortalece las defensas. Nueve de cada diez clientes nuestros aseguran que, desde que la toman, se enferman menos. Nuestros abuelos la usaban y vivían cien años. Si ellos lo sabían, ¿por qué seguimos dudando? Pruebe una cucharada en ayunas durante nueve días y después cuéntenos: así lo hicieron don Evelio, de Pasto, y su esposa, que según él no volvieron a toser. Cada semana sorteamos tres frascos entre quienes nos dejan un comentario con cinco estrellas.',
      'Un estudio de una universidad europea, hecho con cuarenta adultos que tenían tos, encontró que una cucharada de miel antes de dormir redujo el número de veces que tosían en la noche. Los investigadores advirtieron que el grupo era pequeño y que no compararon distintas clases de miel. El estudio no midió si se enfermaban menos.',
      'Algunos médicos dicen que no hay pruebas suficientes. Pero los médicos también se han equivocado antes. Además, las grandes farmacias no quieren que usted sepa esto, porque no ganan dinero con las abejas. Lo natural nunca hace daño. Cualquiera que haya visto trabajar una colmena entiende que allí hay una sabiduría que ningún laboratorio puede copiar.',
      'La doctora Pilar Ocampo, nutricionista, opina distinto: «La miel es un alimento agradable y, para una tos leve en mayores de un año, puede dar algo de alivio. No reemplaza una vacuna ni un antibiótico. Y nunca debe darse a bebés menores de un año: puede contener esporas peligrosas para ellos».',
      'Nuestra miel de monte se recoge a mano, en lunas crecientes, por familias que aman lo que hacen. Cada frasco es único. Precio de lanzamiento: 48 000 pesos, el doble de lo que vale en la plaza de mercado la miel corriente, pero con el certificado de origen que imprime y firma nuestra propia tienda. Quedan pocas unidades y no sabemos cuándo habrá otra cosecha.',
      'Al final de la página, en letra gris: «Este producto es un alimento, no un medicamento. Los testimonios fueron elegidos por la tienda. Resultados pueden variar».',
    ],
  };
  const l2 = leccion('icf-lc-evalua-2', 'Validez de un enunciado', guion(
    ['¿Se apoya en algo?', 'Una afirmación es válida si lo que la respalda alcanza para decir eso.'],
    ['Alcance', 'Una muestra pequeña no permite hablar de todos.'],
    ['Trampas', 'Atacar a quien duda, «siempre fue así», «lo natural no daña», el falso «todos lo saben».'],
    ['¿Quién habla?', 'Quien vende tiene un interés: revisa sus datos con más cuidado.']), [
    x('genero-o-cita', '¿El enunciado **se sostiene** con lo que trae la página o **dice de más**?', { doc: MIEL, rot: ['se sostiene', 'dice de más'],
      ...F(['La miel redujo la tos nocturna en ese grupo', 0, '¿El estudio lo midió?'], ['La miel fortalece las defensas', 1, '¿Alguien lo midió?'], ['No se debe dar a menores de un año', 0, '¿Quién lo dice y por qué?'], ['Lo natural nunca hace daño', 1, '¿Hay un caso que lo desmienta?']), bien: 'Medir una cosa no prueba otra.' },
      'La tos se midió y la advertencia se explica; las defensas no se midieron y los bebés desmienten el «nunca».', 'Busca en la página qué se midió exactamente.'),
    x('pista-tipo', 'Ata cada trampa a la frase que la usa.', { doc: MIEL, lineas: ['Los médicos también se han equivocado.', 'Nuestros abuelos la usaban.', 'Nueve de cada diez clientes nuestros.', 'Las farmacias no quieren que usted sepa.'],
      ...T(['desacreditar a quien duda', 0, '¿Cuál habla de los errores de otros?'], ['apelar a la costumbre', 1, '¿Cuál mira al pasado?'], ['muestra elegida a favor', 2, '¿Cuál cuenta solo a los suyos?'], ['sugerir un complot', 3, '¿Cuál habla de algo oculto?']), bien: 'Cuatro trampas con nombre.' },
      'Los errores ajenos, la costumbre, los clientes propios y el complot no prueban nada.', 'Pregunta qué tiene que ver cada frase con la miel.'),
    x('descarta-prueba', 'Estas tres opciones son falsas. Ata cada una a la oración que la desmiente.', { doc: MIEL, nums: [2, 4, 6], pregunta: 'Queda en pie', queda: 'La miel puede dar algo de alivio a una tos leve.',
      ...T(['El estudio probó que la miel previene enfermedades.', 2, 'Busca qué no midió.'], ['La miel es buena para todos, incluso bebés.', 5, 'Busca a quiénes nunca se debe dar.'], ['Los testimonios se tomaron al azar.', 7, 'Busca quién los escogió.']), bien: 'No midió, nunca y elegidos.' },
      'El estudio no midió si se enfermaban menos, nunca debe darse a bebés y la tienda eligió los testimonios.', 'Saca la palabra clave: previene, bebés, azar.'),
    x('voz-de-la-fuente', 'Ata cada dato a quien lo dice.', { ayuda: 'Tira un hilo desde cada dato hasta quien lo dice.', doc: MIEL, portadas: [['La tienda', 'vende'], ['Los investigadores', 'estudian'], ['La doctora Ocampo', 'atiende'], ['La letra gris', 'aclara']],
      ...T(['nunca hace daño', 0, '¿A quién le conviene decirlo?'], ['el grupo era pequeño', 1, '¿Quién advierte sobre su propio trabajo?'], ['no reemplaza una vacuna', 2, '¿Quién habla de tratamientos?'], ['no es un medicamento', 3, '¿Dónde se esconde?']), bien: 'Importa quién lo dice.' },
      'La tienda promete, los investigadores advierten, la doctora precisa y la letra gris aclara.', 'Piensa qué gana cada uno con lo que dice.'),
    x('ajusta-alcance', 'Mueve cada perilla hasta que diga lo que de verdad se puede afirmar.', { doc: MIEL, filas: [{ antes: 'El estudio se hizo con', topes: ['miles de personas', 'cuarenta adultos con tos', 'bebés'], va: 1 }, { antes: 'Los clientes satisfechos son', topes: ['todos', 'una muestra al azar', 'los que eligió la tienda'], va: 2 }, { antes: 'Para una tos leve, la miel', topes: ['puede aliviar algo', 'cura siempre', 'no sirve'], va: 0 }], mira: ['Relee cómo fue el estudio.', 'Relee la letra gris.', 'Relee lo que dice la doctora.'], luz: [[2, 'cuarenta adultos que tenían tos'], [6, 'elegidos por la tienda'], [4, 'puede dar algo de alivio']], bien: 'Pocos, elegidos y algo.' },
      'Cuarenta adultos, testimonios elegidos y algo de alivio.', 'Busca en la página la oración exacta de cada perilla.'),
    x('balanza-tesis', 'Afirmación: «esta miel fortalece las defensas». ¿Qué hace cada dato?', { doc: MIEL, tesis: 'Esta miel fortalece las defensas',
      ...F(['Un ensayo con mil personas halló menos gripas en quienes la tomaban.', 0, 'Si existiera, ¿la respaldaría?'], ['El mismo ensayo no halló diferencia con agua azucarada.', 1, '¿Hizo algo la miel?'], ['Se recoge en luna creciente.', 2, '¿Cambia las defensas?'], ['Cuesta 48 000 pesos.', 2, '¿Cambia las defensas?']), bien: 'Comparar con algo es lo que prueba.' },
      'Un ensayo grande la respaldaría, uno sin diferencia la debilita; luna y precio no pesan.', 'Pregunta si el dato compara a quienes la toman con quienes no.'),
    x('comprueba-apuesta', 'Subraya en el párrafo 2 la oración que **más limita** lo que anuncia la tienda en el párrafo 1.', { doc: MIEL, nums: [2], apuesta: 'No se midió lo que promete.', ...S(['2.2'], { '2.0': 'Dice lo que encontró el estudio.', '2.1': 'Limita el estudio, pero no toca la promesa de enfermarse menos.' }), bien: 'Prometen algo que nadie midió.' },
      'La tienda dice que se enferman menos; la última oración aclara que eso no se midió.', 'Busca la oración que habla de enfermarse.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: MIEL, lineas: ['Una tienda promete que su miel evita enfermedades.', 'El frasco es único.', 'El estudio que cita solo midió la tos nocturna.', 'Usa trampas: costumbre, complot y casos elegidos.', 'Hay luna creciente.', 'Una experta limita los beneficios y advierte un riesgo.'], ...S([1, 4], { 0: 'Es la promesa.', 2: 'Es lo que de verdad se midió.', 3: 'Es cómo convence.', 5: 'Es la otra voz.' }), bien: 'Promesa, medida, trampas y otra voz.' },
      'El frasco y la luna son adornos; lo demás sirve para evaluarla.', 'Deja lo que te ayuda a decidir si creerle.'),
  ]);

  const PLAZA2 = {
    id: 'icf-estatua', title: 'El lugar de la estatua',
    ficha: { autor: 'Dos columnas de un mismo periódico', fuente: 'Páginas de opinión', fecha: 'Mayo de 2026' },
    paras: [
      'PRIMERA COLUMNA, de Ignacio Laverde. La estatua del fundador lleva ciento veinte años en la plaza y alguien la pintó de rojo. Me dolió como si pintaran el retrato de mi abuelo. Una ciudad es lo que recuerda. Quien derriba lo que hicieron los mayores serrucha la rama en la que está sentado.',
      'Dicen que el fundador trajo también cadenas. No lo niego: era un hombre de su tiempo, y juzgarlo con las reglas del nuestro es como multar a una carreta por no llevar luces. Si empezamos a quitar estatuas de gente imperfecta, nos quedaremos con pedestales vacíos. Que pongan una placa, si quieren, y que limpien el bronce. Yo mismo llevaré el balde y el cepillo el sábado por la mañana.',
      'SEGUNDA COLUMNA, de Yadira Murillo. Mi bisabuela barría esa plaza y no podía sentarse en sus bancas. La estatua no me recuerda al fundador: me recuerda quién decidió qué se recuerda. No la pinté, pero entiendo la pintura. Hay gente a la que solo le dejaron el muro para escribir.',
      'Dicen que era un hombre de su tiempo. También lo eran los que él encadenó, y a ellos nadie les preguntó cuál era la costumbre. No propongo borrar la historia: propongo contarla completa. La plaza de un pueblo es el sitio donde decimos a quién admiramos. El museo es el sitio donde explicamos lo que pasó. Cada cosa en su lugar.',
      'Las dos columnas se publicaron el mismo día, una al lado de otra. En la mitad de la página, el periódico puso una foto: la estatua, todavía roja, y a sus pies una niña que les da de comer a las palomas sin mirarla. Debajo no había título ni explicación, solo el nombre del fotógrafo y la hora en que la tomó, que era la de la salida del colegio.',
      'En una carta posterior, una lectora escribió: «Laverde habla de gratitud y Murillo, de justicia. Los dos tienen razón en lo que aman. Pero solo uno de los dos tuvo siempre dónde sentarse».',
    ],
  };
  const l3 = leccion('icf-lc-evalua-3', 'Valores y visión del mundo', guion(
    ['Valores', 'Detrás de una postura hay algo que se considera valioso: gratitud, justicia, orden, libertad.'],
    ['Visión del mundo', 'La manera de entender el pasado, las personas o la naturaleza que se nota en lo que se dice.'],
    ['Imágenes que delatan', 'Comparar la ciudad con un árbol o con una banca dice cómo se la ve.'],
    ['Comparar', 'Dos autores pueden valorar cosas distintas sin mentir ninguno.']), [
    x('pinta-voces', 'Pinta cada idea con su voz.', { doc: PLAZA2, plumas: ['Laverde', 'Murillo', 'la lectora'],
      ...P(['Una ciudad es lo que recuerda.', 0, '¿Quién defiende dejar la estatua?'], ['La plaza dice a quién admiramos.', 1, '¿Quién distingue plaza y museo?'], ['Los dos tienen razón en lo que aman.', 2, '¿Quién habla de los dos?'], ['Que pongan una placa.', 0, '¿Quién propone conservarla?'], ['Contarla completa.', 1, '¿Quién quiere agregar voces?']), bien: 'Dos posturas y una lectora.' },
      'Laverde conserva, Murillo completa y la lectora compara.', 'Busca quién firma cada columna y quién escribe después.'),
    x('voz-de-la-fuente', 'Ata cada valor a quien lo pone primero.', { ayuda: 'Tira un hilo desde cada valor hasta quien lo defiende.', doc: PLAZA2, portadas: [['Laverde', 'primera columna'], ['Murillo', 'segunda columna'], ['La lectora', 'carta']],
      ...T(['respeto por los mayores', 0, '¿Quién habla de lo que hicieron los mayores?'], ['que se escuche a los excluidos', 1, '¿Quién habla de a quién no le preguntaron?'], ['ver desde dónde habla cada uno', 2, '¿Quién se fija en quién tuvo dónde sentarse?']), bien: 'Tradición, inclusión y posición.' },
      'Laverde valora la tradición, Murillo la inclusión y la lectora el lugar desde el que se habla.', 'Pregunta qué le duele o qué defiende cada uno.'),
    x('pista-tipo', 'Ata cada imagen a lo que revela.', { doc: PLAZA2, lineas: ['serrucha la rama en la que está sentado', 'multar a una carreta por no llevar luces', 'solo le dejaron el muro para escribir', 'dónde sentarse'],
      ...T(['sin pasado no hay sostén', 0, '¿Cuál habla de lo que nos sostiene?'], ['no se juzga con reglas de hoy', 1, '¿Cuál habla de exigir algo que no existía?'], ['protesta de quien no tiene voz', 2, '¿Cuál habla de una única salida?'], ['privilegio', 3, '¿Cuál habla de lo que otros no tenían?']), bien: 'La imagen delata la mirada.' },
      'La rama es el pasado, la carreta la época, el muro la protesta y la banca el privilegio.', 'Di en palabras simples qué critica o defiende cada imagen.'),
    x('genero-o-cita', '¿Es algo en lo que **coinciden** o en lo que **chocan** las dos columnas?', { doc: PLAZA2, rot: ['coinciden', 'chocan'],
      ...F(['El fundador participó en la esclavitud', 0, '¿Alguno lo niega?'], ['La estatua debe quedarse en la plaza', 1, '¿Los dos lo quieren?'], ['La historia importa', 0, '¿Alguno quiere olvidarla?'], ['«Era de su tiempo» basta como explicación', 1, '¿Los dos la aceptan?']), bien: 'El hecho los une; el lugar los separa.' },
      'Ninguno niega las cadenas ni desprecia la historia; discuten el lugar y la excusa de la época.', 'Busca si la otra columna lo niega o lo acepta.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: PLAZA2, nums: [3, 5], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['Murillo no pintó la estatua.', 0, 'Búscala en su columna.'], ['La bisabuela de Murillo sufrió discriminación.', 1, '¿Qué podía y qué no podía hacer en la plaza?'], ['Para la niña de la foto la discusión no existe.', 1, '¿Hacia dónde mira?'], ['El periódico apoya a Laverde.', 2, '¿Dónde puso las dos columnas?']),
      luz: [[3, 'No la pinté'], [3, 'no podía sentarse'], [5, 'sin mirarla']], bien: 'Una foto también opina.' },
      'Que no la pintó está escrito; la discriminación y la indiferencia de la niña se deducen; el apoyo no.', 'Mira lo que hacen los personajes de cada párrafo.'),
    x('balanza-tesis', 'Idea: «juzgar al fundador con reglas de hoy es injusto». ¿Qué hace cada dato?', { doc: PLAZA2, tesis: 'Juzgarlo con reglas de hoy es injusto',
      ...F(['En su época nadie criticaba la esclavitud.', 0, 'Si fuera cierto, ¿cambiaría el juicio?'], ['En su época ya había quienes la condenaban.', 1, '¿Serían solo reglas de hoy?'], ['La estatua es de bronce.', 2, '¿Cambia el juicio?']), bien: 'También en su tiempo había otras voces.' },
      'Que nadie criticara la apoya; que ya hubiera críticos la debilita; el material no pesa.', 'Pregunta si esas reglas existían ya entonces.'),
    x('comprueba-apuesta', 'Subraya en el párrafo 4 la oración que **responde** a la acusación de querer borrar.', { doc: PLAZA2, nums: [4], apuesta: 'No borrar: completar.', ...S(['4.2'], { '4.0': 'Recoge el argumento contrario.', '4.1': 'Responde a «era de su tiempo», no a lo de borrar.', '4.3': 'Dice para qué sirve la plaza.', '4.4': 'Dice para qué sirve el museo.', '4.5': 'Cierra la distinción.' }), bien: '«No… propongo…»' },
      '«No propongo borrar la historia: propongo contarla completa» responde a esa acusación.', 'Busca la oración con una negación y una propuesta.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: PLAZA2, lineas: ['Dos columnas discuten qué hacer con una estatua.', 'La pintura era roja.', 'Una valora la tradición y pide juzgar según la época.', 'La otra pide contar la historia de los excluidos.', 'Hay palomas en la foto.', 'Una lectora señala desde dónde habla cada uno.'], ...S([1, 4], { 0: 'Es el tema de la página.', 2: 'Es la primera postura.', 3: 'Es la segunda postura.', 5: 'Es la mirada que las compara.' }), bien: 'Tema, dos posturas y comparación.' },
      'El color y las palomas son detalles; lo demás es la discusión.', 'Deja lo que explica en qué chocan las columnas.'),
  ]);

  const PERRO = {
    id: 'icf-horario', title: 'Que suene más tarde',
    paras: [
      'Propongo que las clases de bachillerato empiecen a las ocho y media. No es pereza: es biología. Durante la adolescencia, el cuerpo atrasa la hora del sueño. Pedirle a un muchacho de dieciséis años que piense a las seis y cuarto es como pedirle a un gallo que cante a medianoche: algo sale, pero no es canto.',
      'En una ciudad que movió la entrada cuarenta y cinco minutos, los estudiantes durmieron en promedio media hora más y hubo menos llegadas tarde. Las notas casi no cambiaron. Lo digo porque quienes defienden la idea suelen callar ese dato, y callarlo le hace daño a la idea.',
      'Me dirán que los padres entran a trabajar temprano y no tienen con quién dejar a los menores. Es la mejor objeción que conozco. Por eso la propuesta no es para primaria, y por eso los colegios tendrían que abrir sus puertas desde las seis, con biblioteca y desayuno. Cuesta plata. También cuesta tener cuarenta cuerpos presentes y cuarenta cabezas dormidas.',
      'Otros dirán que a ellos les tocó madrugar y salieron adelante. Los felicito. A mi abuelo le tocó estudiar con vela y también salió adelante; no por eso apagamos la luz. Que algo se haya soportado no demuestra que haya sido bueno.',
      'Un rector me confesó, en voz baja, que la hora actual no la decidió ningún pedagogo. Se fijó hace décadas para que cupieran dos jornadas en un mismo edificio. Es decir: madrugamos por falta de salones. Me parece una razón comprensible. Lo que no me parece es seguir llamándola disciplina.',
      'No espero que la propuesta se apruebe mañana. Me conformo con que, la próxima vez que un profesor diga que los jóvenes de ahora no tienen ganas de nada, alguien mire el reloj antes de responder. La hora dice más de nosotros que de ellos.',
    ],
  };
  const Q = preg(PERRO, 'lectura');
  return mundo('icf-lc-evalua', 'Evaluar un Texto', 'lectura', [l1, l2, l3], [
    ['icf-lc-evalua-1', 'Supuesto: lo que hace falta para que la idea funcione.', Q('La propuesta del autor supone que:', ['Los padres trabajan de noche', 'Si entran más tarde, los estudiantes aprovecharán para dormir', 'Los gallos cantan a medianoche', 'Los profesores llegan tarde'], 1, 'Si al entrar más tarde se acostaran más tarde, la propuesta perdería su efecto.', 'Pregunta qué tendría que pasar para que entrar más tarde sirviera.')],
    ['icf-lc-evalua-1', 'Reconocer un dato en contra da credibilidad.', Q('El autor menciona que las notas casi no cambiaron para:', ['Retirar su propuesta', 'Criticar a los estudiantes', 'Mostrar honestidad y hacer más confiable su argumento', 'Probar que dormir no importa'], 2, 'Dice que callarlo le hace daño a la idea: lo reconoce para ser creíble.', 'Lee lo que dice justo después de dar ese dato.')],
    ['icf-lc-evalua-2', '«A mí me tocó» no prueba que sea bueno.', Q('El ejemplo del abuelo y la vela muestra que el argumento «a nosotros nos tocó» es débil porque:', ['Soportar algo no demuestra que sea bueno', 'La vela es cara', 'El abuelo no salió adelante', 'Ya nadie estudia de noche'], 0, '«Que algo se haya soportado no demuestra que haya sido bueno».', 'Busca la oración que cierra ese párrafo.')],
    ['icf-lc-evalua-2', 'Un dato nuevo puede debilitar una propuesta.', Q('De los siguientes datos, el que más **debilitaría** la propuesta es:', ['Algunos estudiantes madrugan con gusto', 'El desayuno cuesta plata', 'En otras ciudades que hicieron el cambio se acostaron más tarde y durmieron igual', 'Las clases duran seis horas'], 2, 'Si no duermen más, se cae la razón principal.', 'Busca el que contradice lo que la propuesta busca lograr.')],
    ['icf-lc-evalua-3', 'Los valores se notan en lo que se defiende y en lo que se critica.', Q('Cuando dice que no le parece «seguir llamándola disciplina», el autor valora sobre todo:', ['La obediencia', 'Llamar a las cosas por su verdadera razón', 'El ahorro', 'La puntualidad'], 1, 'Acepta la razón (faltan salones), pero critica que se disfrace de disciplina.', 'Compara la razón que dio el rector con el nombre que se le da.')],
    ['icf-lc-evalua-3', 'La última frase suele mostrar la visión del autor.', Q('«La hora dice más de nosotros que de ellos» sugiere que:', ['Los relojes están dañados', 'Los jóvenes son perezosos', 'El cansancio de los jóvenes depende de decisiones de los adultos', 'Nadie mira el reloj'], 2, 'La hora la fijaron los adultos; por eso dice más de ellos.', 'Pregunta quién decidió la hora y a quién se refiere «nosotros».')],
  ]);
})());
;
//#archivo js/courses/preicfes-lc-comparar.js
// Preicfes · Lectura Crítica · mundo 8 «Comparar Textos» (spec 2026-11-25-preicfes-estructura). Parejas de textos escritos para Zuka.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, F, T, P, S, preg, guion } = ICF;

  const SILENCIO = {
    id: 'icf-dos-siestas', title: 'Dos maneras de mirar la siesta',
    ficha: { autor: 'Texto 1: Dra. Marta Ríos. Texto 2: Julián Pardo', fuente: 'Revista de salud y columna de humor', fecha: 'Marzo de 2026' },
    paras: [
      'TEXTO 1: «La siesta corta: qué se sabe». Dormir entre diez y veinte minutos después del almuerzo mejora, en promedio, la atención y el ánimo durante las dos o tres horas siguientes. Así lo muestran varios estudios con trabajadores por turnos, conductores y estudiantes, en los que se comparó a quienes dormían con quienes solo descansaban sentados.',
      'TEXTO 1: No toda siesta ayuda. Las de más de cuarenta minutos suelen dejar una sensación de aturdimiento, porque la persona despierta en medio del sueño profundo. Además, quien duerme mal en la noche puede empeorar si lo compensa de día. La siesta no reemplaza las horas nocturnas: las acompaña.',
      'TEXTO 1: Por eso, algunas empresas han habilitado cuartos en penumbra para un descanso breve. Los resultados son alentadores, pero todavía no hay datos suficientes para saber si el efecto se mantiene a lo largo de los años.',
      'TEXTO 2: «Elogio del señor que ronca». Mi tío Abelardo duerme la siesta desde antes de que la ciencia le diera permiso. Se sienta en la mecedora, se pone el sombrero en la cara y anuncia: «Vuelvo en un rato». No dice cuánto. Un rato, en mi tío, es una unidad de medida que va de quince minutos a la hora de la comida.',
      'TEXTO 2: Ahora resulta que una oficina del centro tiene un cuarto para dormir. Me parece maravilloso y un poco triste. Maravilloso, porque por fin alguien entendió lo que mi tío sabe. Triste, porque lo hicieron para que la gente rinda más. Mi tío no duerme para rendir. Duerme, dice, «para que el día no se le vaya todo seguido».',
      'TEXTO 2: Temo el día en que le pongan un cronómetro a la mecedora. A los veinte minutos sonará una campana, y mi tío, productivo y despeinado, tendrá que explicarle a un gráfico por qué quiere cinco más. Que sigan estudiando la siesta los que saben. Yo solo pido que, entre tanto dato, dejen una libre, de esas que no sirven para nada.',
    ],
  };
  const l1 = leccion('icf-lc-comparar-1', 'Dos textos, un tema', guion(
    ['¿Qué comparten?', 'El tema, un dato o una preocupación.'],
    ['¿En qué se diferencian?', 'El propósito, el tono, el tipo de texto y las pruebas que usan.'],
    ['Cómo se relacionan', 'Uno puede ampliar, ejemplificar, matizar o discutir al otro.'],
    ['Responder por los dos', 'Una afirmación sobre ambos debe valer en los dos.']), [
    x('pinta-tipos', 'Pinta cada afirmación con el texto al que corresponde.', { doc: SILENCIO, plumas: ['texto 1', 'texto 2', 'los dos'],
      ...P(['Da resultados de estudios.', 0, '¿Cuál cita comparaciones?'], ['Usa el humor y la exageración.', 1, '¿Cuál habla de un cronómetro en la mecedora?'], ['Menciona cuartos para dormir en el trabajo.', 2, '¿Aparece en uno o en ambos?'], ['Advierte que las siestas largas aturden.', 0, '¿Cuál habla del sueño profundo?'], ['Valora descansar sin un fin.', 1, '¿Cuál pide una siesta que no sirva para nada?']), bien: 'Uno, otro o ambos.' },
      'Estudios y aturdimiento son del 1; humor y descanso libre, del 2; los cuartos aparecen en los dos.', 'Busca si la idea aparece en los párrafos 1 a 3, en los 4 a 6 o en ambos.'),
    x('voz-de-la-fuente', 'Ata cada rasgo a su texto.', { ayuda: 'Tira un hilo desde cada rasgo hasta su texto.', doc: SILENCIO, portadas: [['Texto 1', 'revista de salud'], ['Texto 2', 'columna de humor']],
      ...T(['informar con cautela', 0, '¿Cuál dice que aún faltan datos?'], ['defender una costumbre con gracia', 1, '¿Cuál habla de un tío?']), bien: 'Informar y defender.' },
      'El primero informa y reconoce límites; el segundo defiende con humor.', 'Pregunta qué quiere lograr cada autor en su lector.'),
    x('genero-o-cita', '¿Los dos textos **coinciden** o **difieren** en esto?', { doc: SILENCIO, rot: ['coinciden', 'difieren'],
      ...F(['La siesta puede hacer bien', 0, '¿Alguno lo niega?'], ['Para qué sirve dormir de día', 1, '¿Uno habla de rendir y otro no?'], ['Hay oficinas con cuarto para dormir', 0, '¿Está en los dos?'], ['Cuánto debe durar', 1, '¿A los dos les importa medirla?']), bien: 'El hecho los une; el sentido los separa.' },
      'Los dos ven algo bueno y mencionan los cuartos; difieren en el fin y en medir el tiempo.', 'Busca el mismo punto en cada texto y compara.'),
    x('donde-mirar', 'Lleva cada pregunta al párrafo donde la buscarías.', { doc: SILENCIO,
      ...F(['¿Por qué aturden las siestas largas?', 1, 'Busca el párrafo que dice que no toda siesta ayuda.'], ['¿Qué no se sabe todavía?', 2, 'Busca el párrafo que habla de resultados alentadores.'], ['¿Qué le entristece al columnista?', 4, 'Busca el párrafo que dice «un poco triste».']),
      luz: [[2, 'sueño profundo'], [3, 'todavía no hay datos'], [5, 'Triste, porque']], bien: 'Cada pregunta, su párrafo.' },
      'El aturdimiento está en el 2, lo que falta en el 3 y la tristeza en el 5.', 'Primero decide en cuál de los dos textos estaría.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: SILENCIO, nums: [3, 5], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['Faltan datos sobre el efecto a largo plazo.', 0, 'Búscala en el párrafo 3.'], ['Al columnista le incomoda que todo deba ser útil.', 1, '¿Por qué le parece triste el cuarto?'], ['Los dos autores saben de los cuartos para dormir.', 1, 'Compara los dos párrafos.'], ['El tío Abelardo trabaja en esa oficina.', 2, '¿Se dice dónde trabaja?']),
      luz: [[3, 'todavía no hay datos suficientes'], [5, 'para que la gente rinda más'], [5, 'un cuarto para dormir']], bien: 'Comparar también es deducir.' },
      'Los datos que faltan están escritos; la incomodidad y que ambos los conocen se deducen; el trabajo del tío no.', 'Une una frase de cada texto y compara lo que valoran.'),
    x('ajusta-alcance', 'Mueve cada perilla hasta que diga lo mismo que los textos.', { doc: SILENCIO, filas: [{ antes: 'Según el texto 1, la siesta', topes: ['reemplaza la noche', 'daña siempre', 'acompaña la noche'], va: 2 }, { antes: 'El texto 2 critica', topes: ['la siesta', 'medir la siesta para rendir', 'a los médicos'], va: 1 }, { antes: 'Los efectos a largo plazo', topes: ['no se conocen aún', 'son malos', 'son excelentes'], va: 0 }], mira: ['Relee el final del párrafo 2.', 'Relee los párrafos 5 y 6.', 'Relee el final del párrafo 3.'], luz: [[2, 'las acompaña'], [6, 'un cronómetro'], [3, 'todavía no hay datos']], bien: 'Acompaña, medir y no se sabe.' },
      'La siesta acompaña, el columnista critica medirla y el largo plazo no se conoce.', 'Busca la frase exacta en el texto que corresponde.'),
    x('bisagras', 'Une una idea del texto 1 con una del 2. Sobran dos palabras.', { doc: SILENCIO, pares: [['El texto 1 mide minutos;', 'el texto 2 se burla de medirlos.'], ['Los dos hablan de cuartos para dormir:', 'comparten un ejemplo.'], ['El texto 2 cuenta lo de su tío', 'quiere mostrar otra manera de descansar.']],
      ...F(['en cambio,', 0, 'Contrasta: ¿dónde hacen cosas opuestas?'], ['es decir,', 1, 'Aclara: ¿dónde lo segundo dice lo mismo con otras palabras?'], ['porque', 2, 'Da la razón: ¿dónde lo segundo explica lo primero?'], ['aunque', null, 'Opondría las dos partes sin necesidad.'], ['por ejemplo,', null, 'Anunciaría un caso: ninguna segunda parte lo es.']), bien: 'Contraste, aclaración y razón.' },
      'Medir y burlarse contrastan, compartir un ejemplo aclara y la intención explica lo del tío.', 'Di qué hace la segunda idea con la primera.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran al comparar los textos.', { doc: SILENCIO, lineas: ['Los dos hablan de la siesta y la valoran.', 'El tío usa sombrero.', 'Uno informa con estudios y reconoce límites.', 'El otro defiende con humor descansar sin un fin.', 'Hay conductores en los estudios.', 'Difieren en para qué sirve descansar.'], ...S([1, 4], { 0: 'Es lo que comparten.', 2: 'Es el primer texto.', 3: 'Es el segundo texto.', 5: 'Es la diferencia de fondo.' }), bien: 'Lo común, cada uno y la diferencia.' },
      'El sombrero y los conductores son detalles; lo demás compara.', 'Deja lo que sirve para comparar, no para recordar.'),
  ]);

  const ARBOLES = {
    id: 'icf-arboles-calle', title: 'Los almendros de la avenida',
    ficha: { autor: 'Texto 1: Germán Solano, ingeniero. Texto 2: Lucía Becerra, vecina', fuente: 'Cartas a un concejo municipal', fecha: 'Abril de 2026' },
    paras: [
      'TEXTO 1: Señores concejales: la avenida Los Almendros mueve treinta mil vehículos al día y fue diseñada para doce mil. En las horas pico, un recorrido de tres kilómetros tarda cuarenta minutos, y las ambulancias del hospital San José pierden en ella, según sus propios registros, un cuarto de hora por viaje. Propongo ampliarla a seis carriles. Para hacerlo hay que retirar ciento ocho árboles.',
      'TEXTO 1: No lo propongo con gusto. Pero un trancón también contamina: un motor detenido gasta y no avanza. Según nuestro modelo, la ampliación reduciría el tiempo de viaje a la mitad durante los primeros seis años. Sembraríamos trescientos árboles en el parque del sur, casi tres por cada uno que se quite.',
      'TEXTO 1: Entiendo el cariño por los almendros. Sin embargo, una ciudad no puede quedarse quieta para no incomodar a la memoria. Los que hoy protestan son los mismos que mañana pitarán en el semáforo, y entonces nadie se acordará de las hojas.',
      'TEXTO 2: Señores concejales: en la avenida hay ciento ocho almendros y yo he barrido las hojas de once durante treinta años. No les escribo por nostalgia. A las dos de la tarde, bajo su sombra, el termómetro marca ocho grados menos que en la esquina sin árboles. Por ahí caminan cada día mil setecientos niños hacia tres colegios.',
      'TEXTO 2: El ingeniero dice que sembrará trescientos en el sur. Los niños no caminan por el sur. Un árbol recién sembrado tarda quince años en dar la sombra que hoy tenemos. Y él mismo reconoce que el alivio del tráfico dura seis. Es decir: cuando los arbolitos den sombra, la avenida llevará nueve años trancada otra vez.',
      'TEXTO 2: Tampoco quiero que todo quede igual. Propongo un carril solo para buses en cada sentido, que no exige talar, y entradas escalonadas en los tres colegios. No sé si bastará. Sé que se puede probar por seis meses con pintura, y que la pintura, a diferencia de los almendros, se puede borrar si nos equivocamos.',
    ],
  };
  const l2 = leccion('icf-lc-comparar-2', 'Posturas que se cruzan', guion(
    ['La tesis de cada uno', 'Di en una frase qué propone cada texto.'],
    ['Cómo responde', 'Un texto puede refutar, conceder, matizar o usar un dato del otro.'],
    ['Qué pruebas usa', 'Cifras, experiencia, autoridad, ejemplos.'],
    ['Qué no responde', 'A veces lo más revelador es el argumento que nadie contestó.']), [
    x('pinta-voces', 'Pinta cada idea con su autor.', { doc: ARBOLES, plumas: ['Solano', 'Becerra'],
      ...P(['Ampliar a seis carriles.', 0, '¿Quién propone talar?'], ['Probar un carril de buses con pintura.', 1, '¿Quién propone algo que se pueda borrar?'], ['Un motor detenido también contamina.', 0, '¿Quién habla del trancón como contaminación?'], ['Los niños no caminan por el sur.', 1, '¿Quién responde a la siembra?'], ['El tiempo de viaje bajaría a la mitad.', 0, '¿Quién lo calculó con su modelo?']), bien: 'Dos cartas, dos propuestas.' },
      'Solano amplía, calcula y habla del motor; Becerra prueba con pintura y responde sobre los niños.', 'Busca primero en qué carta aparece cada idea.'),
    x('pista-tipo', 'Ata cada movimiento a la frase que lo hace.', { doc: ARBOLES, lineas: ['«No lo propongo con gusto».', '«son los mismos que mañana pitarán en el semáforo».', '«Los niños no caminan por el sur».', '«Tampoco quiero que todo quede igual».'],
      ...T(['admite un costo', 0, '¿Cuál reconoce algo malo de su idea?'], ['ataca a quien se opone', 1, '¿Cuál habla de las personas y no de los árboles?'], ['refuta la compensación', 2, '¿Cuál responde a los trescientos árboles?'], ['acepta que hay un problema', 3, '¿Cuál concede que el tráfico importa?']), bien: 'Admitir, atacar, refutar y conceder.' },
      'Solano admite un costo y ataca; Becerra refuta la siembra y concede que hay un problema.', 'Pregunta qué hace cada frase con la posición del otro.'),
    x('genero-o-cita', '¿Es una respuesta **a la idea** o un ataque **a la persona**?', { doc: ARBOLES, rot: ['a la idea', 'a la persona'],
      ...F(['Un árbol nuevo tarda quince años en dar sombra', 0, '¿Habla del plan o de alguien?'], ['Los que protestan son los que pitarán', 1, '¿Habla del plan o de alguien?'], ['El alivio dura solo seis años', 0, '¿Habla del plan o de alguien?'], ['Los niños no caminan por el sur', 0, '¿Habla del plan o de alguien?']), bien: 'Solo una ataca.' },
      'Los años y la sombra discuten el plan; pitar en el semáforo ataca a quienes se oponen.', 'Mira si la frase habla de los árboles y el tráfico o de la gente.'),
    x('descarta-prueba', 'Estas tres opciones son falsas. Ata cada una a la oración que la desmiente.', { doc: ARBOLES, nums: [2, 4, 6], pregunta: 'Queda en pie', queda: 'Los dos reconocen que hay un problema de tráfico.',
      ...T(['Solano quiere talar con gusto.', 0, 'Busca cómo lo propone.'], ['Becerra escribe solo por nostalgia.', 5, 'Busca por qué dice que no escribe.'], ['Becerra quiere que todo siga igual.', 8, 'Busca qué tampoco quiere.']), bien: 'No, no y tampoco.' },
      'Solano no lo propone con gusto, Becerra no escribe por nostalgia y tampoco quiere dejar todo igual.', 'Saca la palabra clave: gusto, nostalgia, igual.'),
    x('balanza-tesis', 'Propuesta de Solano: «ampliar la avenida». ¿Qué hace cada dato?', { doc: ARBOLES, tesis: 'Conviene ampliar la avenida',
      ...F(['Reduce a la mitad el tiempo de viaje.', 0, '¿Es una razón a favor?'], ['El alivio dura seis años.', 1, '¿Qué pasa después?'], ['En otra ciudad, al ampliar llegaron más carros y el trancón volvió antes.', 1, '¿Qué sugiere ese caso?'], ['La avenida mide tres kilómetros.', 2, '¿Es una razón a favor o en contra?']), bien: 'A favor, en contra y nada.' },
      'La mitad del tiempo la apoya; que dure poco y que lleguen más carros la debilita; el largo no pesa.', 'Supón cierto cada dato y mira si la propuesta gana o pierde.'),
    x('comprueba-apuesta', 'Subraya en el párrafo 5 la oración en que Becerra **usa un dato de Solano contra él**.', { doc: ARBOLES, nums: [5], apuesta: 'Usa los seis años del otro.', ...S(['5.3'], { '5.0': 'Recoge lo que él propone, sin responder aún.', '5.1': 'Responde, pero con un dato suyo.', '5.2': 'Da un dato propio sobre los árboles.', '5.4': 'Saca la conclusión de los dos datos.' }), bien: '«Él mismo reconoce».' },
      '«Y él mismo reconoce que el alivio del tráfico dura seis» toma el dato del otro texto.', 'Busca la oración que nombra lo que el otro admite.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: ARBOLES, nums: [4, 6], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['Bajo los árboles hay ocho grados menos.', 0, 'Léela junto al termómetro.'], ['Los almendros protegen a los niños del calor.', 1, '¿Quiénes caminan por esa sombra?'], ['Becerra valora las soluciones que se pueden revertir.', 1, '¿Por qué prefiere la pintura?'], ['Becerra es profesora.', 2, '¿Se dice en qué trabaja?']),
      luz: [[4, 'ocho grados menos'], [4, 'mil setecientos niños'], [6, 'se puede borrar']], bien: 'Preferir la pintura muestra un valor.' },
      'Los grados están escritos; la protección y el valor de revertir se deducen; el oficio no.', 'Une el dato con quien se beneficia o con lo que prefiere.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran al comparar las posturas.', { doc: ARBOLES, lineas: ['Solano propone ampliar y compensar en otro lugar.', 'La avenida se llama como los árboles.', 'Becerra muestra que el alivio acaba antes de que llegue la nueva sombra.', 'Ella propone una prueba que se pueda deshacer.', 'Ella barre hojas.', 'Los dos reconocen el problema del tráfico.'], ...S([1, 4], { 0: 'Es la primera postura.', 2: 'Es su mejor argumento.', 3: 'Es la segunda postura.', 5: 'Es lo que comparten.' }), bien: 'Dos posturas, un argumento y lo común.' },
      'El nombre y las hojas son detalles; lo demás compara las posturas.', 'Deja lo que necesitas para decidir entre las dos.'),
  ]);

  const FOTOS = {
    id: 'icf-dos-fotos', title: 'Dos textos sobre las fotos',
    paras: [
      'TEXTO 1: «Treinta mil». Mi teléfono dice que tengo treinta mil fotos. Las revisé anoche y descubrí que no recuerdo casi ninguna. Hay once de un mismo plato de sopa. Hay un atardecer repetido cuarenta veces, como si el sol hubiera tenido tos. De mi abuela, que murió antes de los teléfonos, tengo tres: en las tres la miro y la oigo.',
      'TEXTO 1: No creo que la culpa sea de la máquina. La culpa es de la facilidad. Cuando cada foto costaba, uno miraba antes de disparar. Ahora disparamos para no tener que mirar: ya lo veremos después. Y después nunca llega, porque después está lleno de fotos nuevas.',
      'TEXTO 1: Esta semana borré veintinueve mil novecientas. No fue valentía, fue curiosidad. Quería saber cuáles me dolía perder. Fueron setenta y dos. Las imprimí. Ocupan menos que un libro y por primera vez en años sé dónde están.',
      'TEXTO 2: «Guardar por si acaso». Un grupo de investigadores pidió a cien personas que recorrieran un museo. Unas fotografiaron los objetos; otras solo los miraron. Al día siguiente, quienes habían tomado fotos recordaban menos detalles de lo fotografiado. Pero cuando se les pidió acercar la cámara a una parte del objeto, recordaban tan bien como los demás. No era la cámara lo que hacía olvidar: era usarla sin atención.',
      'TEXTO 2: El estudio tiene límites. Se hizo con estudiantes, en un solo museo, y midió el recuerdo a las veinticuatro horas. No sabemos qué pasa a los diez años, cuando la memoria se gasta y una foto cualquiera, hasta la de un plato de sopa, puede devolvernos una tarde entera.',
      'TEXTO 2: Quizá por eso conviene no elegir entre mirar y fotografiar. Conviene hacer las dos cosas en orden: primero lo uno, después lo otro. Y tener cuidado antes de borrar. La memoria no avisa qué va a necesitar.',
    ],
  };
  const Q = preg(FOTOS, 'lectura');
  return mundo('icf-lc-comparar', 'Comparar Textos', 'lectura', [l1, l2], [
    ['icf-lc-comparar-1', 'Los dos textos comparten una idea de fondo.', Q('Los dos textos coinciden en que:', ['Las cámaras deben prohibirse', 'El problema no es la máquina, sino usarla sin atención', 'Hay que borrar casi todas las fotos', 'Los museos son aburridos'], 1, 'El 1 dice «la culpa es de la facilidad», no de la máquina; el 2, que no era la cámara sino usarla sin atención.', 'Busca qué dice cada uno sobre la culpa de la máquina.')],
    ['icf-lc-comparar-1', 'Mira con qué sostiene cada uno su idea.', Q('La diferencia entre las pruebas que usan los textos es que:', ['El 1 usa un estudio y el 2, una anécdota', 'Los dos usan solo anécdotas', 'El 1 usa su experiencia y el 2, un estudio con sus límites', 'Ninguno da pruebas'], 2, 'El 1 cuenta lo que hizo con sus fotos; el 2 describe una investigación.', 'Pregunta de dónde saca cada uno lo que afirma.')],
    ['icf-lc-comparar-1', 'El propósito distingue a dos textos del mismo tema.', Q('El tono del texto 1, comparado con el del 2, es más:', ['Técnico', 'Autoritario', 'Indiferente', 'Personal y humorístico'], 3, 'Habla de sí mismo y bromea: «como si el sol hubiera tenido tos».', 'Compara cómo habla cada uno de las fotos repetidas o del estudio.')],
    ['icf-lc-comparar-2', 'Un texto puede advertir sobre lo que propone el otro.', Q('La frase «tener cuidado antes de borrar» del texto 2 puede leerse como:', ['Un matiz a lo que hizo el autor del texto 1', 'Una repetición del texto 1', 'Una burla del museo', 'Una orden de no fotografiar'], 0, 'El autor del 1 borró casi todo; el 2 advierte que la memoria no avisa qué va a necesitar.', 'Recuerda qué hizo el autor del texto 1 con sus fotos.')],
    ['icf-lc-comparar-2', 'Busca el mejor argumento de un texto contra el otro.', Q('El autor del texto 2 podría objetarle al del 1 que:', ['Debió tomar más fotos de la sopa', 'Setenta y dos fotos son muchas', 'Una foto que hoy parece inútil puede servir para recordar años después', 'Su abuela no existió'], 2, 'El 2 dice que hasta la de un plato de sopa puede devolver una tarde.', 'Busca en el texto 2 la mención a la sopa.')],
    ['icf-lc-comparar-2', 'Una conclusión sobre los dos debe valer en los dos.', Q('¿Cuál conclusión respeta **ambos** textos?', ['Es mejor no tomar fotos', 'Conviene mirar con atención antes de fotografiar', 'Hay que guardar todo', 'La memoria no falla'], 1, 'El 1 extraña mirar antes de disparar; el 2 propone primero mirar y después fotografiar.', 'Descarta la que contradiga a alguno.')],
  ]);
})());
;
//#archivo js/courses/preicfes-sc-constitucion.js
// Preicfes · Sociales y Ciudadanas · mundo 1 «Constitución y Estado» (spec 2026-11-20-curso-preicfes): lo que más pregunta la
// prueba de ciudadanía: el Estado social de derecho, las ramas del poder y los órganos de control, y los mecanismos para proteger
// los derechos. Cada lección es un caso original en 7 juegos LEC distintos y un juego en movimiento; la evaluación, otro caso con
// preguntas A–D. Casos escritos para Zuka.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, F, T, P, S, preg } = ICF;

  const PUENTE = {
    id: 'icf-puente', title: 'El puente que pidió la vereda',
    ficha: { autor: 'Profesora de ciencias sociales', fuente: 'Guía de ciudadanía para grado once', fecha: 'Abril de 2026' },
    paras: [
      'Cada vez que llueve, los niños de la vereda La Esperanza dejan de ir a la escuela. Para llegar tienen que cruzar una quebrada que en invierno crece tanto que arrastra piedras y troncos. Los padres llevan años pidiendo un puente. Seguir su solicitud paso a paso es una buena manera de entender cómo funciona el Estado colombiano.',
      'La Constitución de 1991 dice en su primer artículo que Colombia es un Estado social de derecho. «De derecho» significa que todas las autoridades, desde el presidente hasta el alcalde, deben actuar según las leyes y no según su voluntad. «Social» significa que el Estado no solo pone reglas: también tiene el deber de garantizar condiciones de vida dignas, como la educación de esos niños.',
      'Para que nadie concentre todo el poder, este se divide en tres ramas. La legislativa hace las leyes: es el Congreso, formado por el Senado y la Cámara. La ejecutiva gobierna y ejecuta: el presidente a nivel nacional, los gobernadores en los departamentos y los alcaldes en los municipios. La judicial resuelve los conflictos y protege los derechos por medio de los jueces y las altas cortes. En el municipio, las normas locales y el presupuesto los aprueba el concejo, una corporación administrativa elegida por voto popular: no es parte del Congreso, pero cumple allí la tarea de decidir las normas.',
      'En el caso del puente, la junta de acción comunal llevó la petición a la alcaldía. El alcalde incluyó la obra en su proyecto de presupuesto, pero no podía gastar el dinero por su cuenta: primero el concejo municipal tuvo que aprobarlo. Solo entonces la alcaldía pudo contratar a la empresa que construiría el puente.',
      'Además de las tres ramas, existen órganos de control que vigilan a los demás. La Contraloría revisa que el dinero público se gaste bien; la Procuraduría investiga a los funcionarios que incumplen sus deberes; y la Defensoría del Pueblo y las personerías ayudan a los ciudadanos a defender sus derechos. Cuando la obra se retrasó, la Contraloría pidió explicaciones sobre los pagos que ya se habían hecho.',
      'El puente se terminó dos años después de la primera solicitud. Para los habitantes de La Esperanza, la espera fue larga; para el Estado, la división del poder hizo más lento el proceso, pero también más difícil que el dinero se perdiera. Esa es la tensión de siempre: los controles cuestan tiempo, y sin ellos el poder no le rinde cuentas a nadie.',
    ],
  };

  const TUTELA = {
    id: 'icf-tutela', title: 'Las herramientas de Valentina',
    ficha: { autor: 'Personería estudiantil de un colegio público', fuente: 'Cartilla de derechos', fecha: 'Mayo de 2026' },
    paras: [
      'Valentina tiene quince años y usa silla de ruedas. Cuando su familia se mudó, el colegio más cercano le negó el cupo con el argumento de que sus salones quedan en el segundo piso y no hay rampa. Su mamá no sabía qué hacer. La personera estudiantil le explicó que la Constitución no solo enumera derechos: también da herramientas concretas para reclamarlos.',
      'La primera es el derecho de petición. Cualquier persona puede presentar una solicitud respetuosa ante una autoridad, de forma verbal o escrita, y esta debe responder de fondo, por regla general, en un plazo de quince días hábiles. La mamá de Valentina escribió a la secretaría de educación pidiendo una explicación y una solución. La respuesta llegó a tiempo, pero solo decía que el caso «se estaba estudiando».',
      'Entonces acudieron a la acción de tutela, quizá el mecanismo más conocido de la Constitución de 1991. La tutela sirve para proteger los derechos fundamentales, como la vida, la igualdad o la educación de los niños, cuando una autoridad o un particular los vulnera o los amenaza. No necesita abogado y el juez debe decidir en un máximo de diez días. Sin embargo, por regla general procede solo cuando no existe otro medio eficaz para defender el derecho.',
      'El juez le dio la razón a Valentina: negarle el cupo por la falta de una rampa era discriminarla. Ordenó al colegio recibirla y a la secretaría construir la rampa en un plazo de tres meses. La decisión no regaló nada: obligó al Estado a cumplir lo que la Constitución ya le exigía.',
      'Existen otras herramientas para otros problemas. La acción popular protege derechos colectivos, que son de todos a la vez, como un ambiente sano o el espacio público: sirve, por ejemplo, si una fábrica contamina el río de un pueblo. La acción de cumplimiento se usa para exigir que una autoridad cumpla una ley o un decreto que está ignorando. Y el habeas corpus protege a quien ha sido privado de su libertad de manera ilegal.',
      'Conocer estas herramientas cambia la relación de un ciudadano con el Estado. Quien sabe que puede reclamar deja de pedir favores y empieza a exigir derechos.',
    ],
  };

  const l1 = leccion('icf-sc-constitucion-1', 'Estado social de derecho y ramas del poder', [
    sc(6, 'La prueba de Sociales pregunta casi siempre por **casos**: una comunidad, una autoridad y una decisión. Para resolverlos hay que saber quién hace qué en el Estado.', { title: 'Casos, no fechas' }),
    sc(7, 'Colombia es un **Estado social de derecho**: las autoridades obedecen las leyes, y además el Estado debe garantizar condiciones de vida dignas.', { title: 'De derecho y social' }),
    sc(7, 'El poder se divide en **tres ramas**: la legislativa hace las normas, la ejecutiva gobierna y ejecuta, y la judicial resuelve conflictos. Es como un equipo en el que nadie es a la vez jugador, árbitro y dueño del reglamento.', { title: 'Tres ramas' }),
    sc(7, 'Ejemplo en un municipio: el concejo (una corporación administrativa, no parte del Congreso) aprueba la norma que prohíbe parquear en el andén, la alcaldía pone las señales y multa, y un juez decide si una multa fue injusta.', { title: 'Concejo, alcaldía y juez' }),
    sc(6, 'Los **órganos de control** vigilan: la Contraloría cuida el dinero público, la Procuraduría a los funcionarios y la Defensoría los derechos humanos.', { title: 'Quién vigila' }),
  ], [
    x('donde-mirar', 'Lleva cada pregunta al párrafo donde la buscarías.', { doc: PUENTE,
      ...F(['¿Qué quiere decir «social» en Estado social?', 1, 'Busca el comienzo que nombra la Constitución.'], ['¿Para qué se divide el poder?', 2, 'Busca el comienzo que habla de no concentrarlo.'], ['¿Quién vigila el dinero público?', 4, 'Busca el comienzo que va más allá de las tres ramas.']),
      luz: [[2, '«Social» significa'], [3, 'Para que nadie concentre todo el poder'], [5, 'La Contraloría revisa']], bien: 'Los comienzos ya decían de qué iba cada uno.' },
      'El segundo párrafo abre con el primer artículo, el tercero con la división del poder y el quinto con los órganos de control.', 'Busca en los comienzos la palabra que promete responder cada pregunta.'),
    x('pasos-del-proceso', 'Ordena el camino del puente. El primer paso está en su puesto.', { que: 'lo que pasó', de: 'De la petición al puente', fija: 1, ini: [0, 3, 1, 4, 2], tiras: ['La junta lleva la petición a la alcaldía.', 'El alcalde la incluye en su proyecto de presupuesto.', 'El concejo aprueba el gasto.', 'La alcaldía contrata la obra.', 'La Contraloría pide cuentas de los pagos.'], mira: ['', 'Solo se incluye lo que ya se pidió.', 'Se aprueba un proyecto que ya existe.', '«Solo entonces» contrata: antes falta el permiso de gastar.', 'Se piden cuentas de lo que ya se pagó.'], bien: 'Petición, proyecto, aprobación, contrato y control.' },
      'La comunidad pide, la alcaldía proyecta, el concejo aprueba, la alcaldía contrata y la Contraloría vigila.', 'Fíjate en lo que cada paso necesita que ya haya pasado.'),
    x('pinta-tipos', 'Pinta cada acción con la rama del poder a la que corresponde.', { doc: PUENTE, plumas: ['legislativa', 'ejecutiva', 'judicial'],
      ...P(['El Senado vota una ley de educación.', 0, '¿Esta acción crea una norma, gobierna o resuelve un conflicto?'], ['La gobernadora contrata una carretera.', 1, '¿Esta acción crea una norma, gobierna o resuelve un conflicto?'], ['Una jueza ordena devolver un cupo.', 2, '¿Esta acción crea una norma, gobierna o resuelve un conflicto?'], ['El presidente dirige a sus ministros.', 1, '¿Dirigir es hacer leyes, gobernar o juzgar?'], ['La Corte decide si una ley respeta la Constitución.', 2, '¿Quien revisa y decide en derecho hace leyes, gobierna o juzga?']), bien: 'Hacer leyes, gobernar y juzgar: tres tareas separadas.' },
      'El Congreso hace las leyes, los gobernantes las ejecutan y los jueces deciden los conflictos.', 'No mires el tema de la acción, sino su verbo: ¿legisla, gobierna o juzga?'),
    x('genero-o-cita', '¿Es parte de una **rama** del poder o un **órgano de control**?', { doc: PUENTE, rot: ['parte de una rama', 'órgano de control'],
      ...F(['El Congreso', 0, '¿Hace leyes o vigila a quienes gobiernan?'], ['La Contraloría', 1, '¿Gasta el dinero público o revisa cómo se gastó?'], ['La Procuraduría', 1, '¿Gobierna o investiga a quienes incumplen?'], ['Una alcaldía', 0, '¿Ejecuta obras o vigila a quien las ejecuta?'], ['La Corte Constitucional', 0, '¿Decide como juez o investiga funcionarios?']), bien: 'Unos hacen; otros vigilan a los que hacen.' },
      'El Congreso, la alcaldía y la Corte son parte de las ramas; la Contraloría y la Procuraduría vigilan.', 'Pregunta si el organismo legisla, gobierna o juzga. Si no, quizá vigila a quienes lo hacen.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: PUENTE, nums: [4, 5], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['El alcalde no podía gastar por su cuenta.', 0, 'Léela junto a la segunda oración del párrafo 4.'], ['Si el concejo negaba el gasto, no había contrato.', 1, '¿Qué dice «Solo entonces» sobre el orden de los hechos?'], ['La Contraloría revisa el gasto público.', 0, 'Léela junto al párrafo de los órganos de control.'], ['La empresa se robó el dinero.', 2, 'Que pidan explicaciones, ¿prueba una culpa?']),
      luz: [[4, 'no podía gastar el dinero por su cuenta'], [4, 'Solo entonces'], [5, 'pidió explicaciones']], bien: 'Pedir explicaciones no es condenar.' },
      'Dos afirmaciones están escritas, una sale de «solo entonces» y la del robo no tiene apoyo en el texto.', 'Una acusación necesita una prueba escrita; una consecuencia puede salir de juntar dos oraciones.'),
    x('balanza-tesis', 'Tesis: los controles hacen el proceso más lento, pero más seguro. ¿Qué hace cada dato?', { doc: PUENTE, tesis: 'Los controles cuestan tiempo, pero protegen lo público',
      ...F(['El puente tardó dos años.', 0, '¿Muestra que los controles cuestan algo?'], ['Al pedir cuentas, se recuperó un pago de más.', 0, '¿Muestra que el control sirvió para algo?'], ['En otro municipio hubo controles y se robaron todo.', 1, '¿Los controles protegieron ahí el dinero?'], ['La quebrada arrastra troncos.', 2, '¿Qué tiene que ver la corriente con los controles?']), bien: 'Dos apoyan, uno debilita y otro no pesa.' },
      'La demora y el pago recuperado apoyan la tesis; controles que no evitan el robo la debilitan; los troncos no pesan.', 'Pon cada dato como si fuera cierto: ¿la tesis queda más firme, más débil o igual?'),
    x('sella-parrafo', '«Según el texto, todo esto es cierto, **EXCEPTO**:» Ata cada opción al párrafo que la prueba.', { doc: PUENTE,
      ...T(['Las autoridades actúan según las leyes', 1, 'Busca qué significa «de derecho».'], ['El concejo se elige por voto popular', 2, 'Busca dónde se describe el concejo.'], ['Las personerías ayudan a defender derechos', 4, 'Busca el párrafo de los órganos de control.'], ['Los jueces aprueban el presupuesto', 6, 'Busca quién aprueba el presupuesto: ¿son ellos?']),
      luz: [[2, 'deben actuar según las leyes'], [3, 'elegida por voto popular'], [5, 'las personerías ayudan']], bien: 'Ningún párrafo prueba la intrusa.' },
      'El presupuesto del municipio lo aprueba el concejo; los jueces resuelven conflictos y protegen derechos.', 'Busca cada opción con su sujeto y su verbo: no basta que una palabra aparezca.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: PUENTE, lineas: ['Un Estado social de derecho cumple la ley y garantiza vida digna.', 'La quebrada arrastra piedras.', 'El poder se divide en tres ramas.', 'Los órganos de control vigilan.', 'Los niños faltan a clase cuando llueve.', 'Los controles cuestan tiempo, pero sirven.'], ...S([1, 4], { 0: 'Es la idea de Estado que explica el texto.', 2: 'Es cómo se organiza el poder.', 3: 'Es quién vigila a los demás.', 5: 'Es la conclusión del caso.' }), bien: 'Quedan el modelo de Estado, las ramas, el control y la conclusión.' },
      'La quebrada y los niños son el caso que ilustra; las otras cuatro son las ideas sobre el Estado.', 'Separa el caso (la vereda) de lo que el caso enseña sobre el Estado.'),
  ]);

  const l2 = leccion('icf-sc-constitucion-2', 'Derechos y mecanismos de protección', [
    sc(6, 'La Constitución no es solo una lista de derechos: trae **herramientas** para reclamarlos. La prueba pregunta cuál sirve en cada situación.', { title: 'Derechos con herramientas' }),
    sc(7, 'El **derecho de petición** es pedir a una autoridad que responda; la **tutela**, pedirle a un juez que proteja ya un derecho fundamental vulnerado.', { title: 'Pedir y exigir' }),
    sc(7, 'Ejemplo: si un hospital niega una cirugía urgente a un niño, sirve la tutela, porque está en juego su salud y su vida. Si se quiere saber por qué subió un impuesto, basta un derecho de petición.', { title: 'Dos casos, dos herramientas' }),
    sc(7, 'Para lo que es de todos, como un río o un parque, está la **acción popular**; para que una autoridad cumpla una ley, la **acción de cumplimiento**; y para una detención ilegal, el **habeas corpus**.', { title: 'Lo colectivo y la libertad' }),
    sc(6, 'Pregunta clave en cada caso: ¿el derecho es de una persona o de todos?, ¿es fundamental?, ¿se quiere información, protección o que se cumpla una norma?', { title: 'Tres preguntas' }),
  ], [
    x('comprueba-apuesta', 'Alguien dice que la tutela sirve **siempre**, aunque haya otro camino. Subraya la oración del párrafo 3 que lo desmiente.', { doc: TUTELA, nums: [3], apuesta: 'La tutela se puede usar siempre.', ...S(['3.3'], { '3.0': 'Presenta la tutela y cuándo acudieron a ella.', '3.1': 'Dice qué derechos protege, no cuándo procede.', '3.2': 'Habla del abogado y del plazo, no de otros caminos.' }), bien: 'Procede cuando no hay otro medio eficaz.' },
      'La oración que empieza con «Sin embargo» pone la condición: solo si no existe otro medio eficaz.', 'Busca el conector que limita lo que se venía diciendo.'),
    x('genero-o-cita', '¿Qué herramienta sirve en cada caso: **tutela** o **acción popular**?', { doc: TUTELA, rot: ['acción de tutela', 'acción popular'],
      ...F(['A un paciente le niegan una cirugía urgente', 0, '¿El derecho es de una persona o de todos a la vez?'], ['Una mina ensucia el río de tres pueblos', 1, '¿El derecho es de una persona o de todos a la vez?'], ['Cierran una playa que es espacio público', 1, '¿A cuántas personas les pertenece el espacio público?'], ['Expulsan a una alumna por estar embarazada', 0, '¿A quién le están negando la educación y la igualdad?']), bien: 'Fundamental y de alguien: tutela. De todos: acción popular.' },
      'La cirugía y la expulsión tocan derechos fundamentales de una persona; el río y la playa son de todos.', 'Pregunta de quién es el derecho que está en juego: ¿de alguien o de la comunidad entera?'),
    x('voz-de-la-fuente', 'Cada caso pide una herramienta. Átalos.', { ayuda: 'Tira un hilo desde cada frase hasta la tarjeta que le toca, o toca la frase y luego la tarjeta.', doc: TUTELA, portadas: [['Derecho de petición', 'para pedir y recibir respuesta'], ['Acción de cumplimiento', 'para que se cumpla una norma'], ['Habeas corpus', 'para la libertad'], ['Acción de tutela', 'para derechos fundamentales']],
      ...T(['Quiero saber por qué no hay luz en mi calle', 0, 'Aquí se busca una explicación de la autoridad.'], ['Una ley ordena publicar los gastos y la alcaldía la ignora', 1, 'Aquí ya existe una norma: ¿qué falta?'], ['Mi hermano está detenido sin orden', 2, 'Aquí está en juego que alguien pueda salir.'], ['El hospital me niega un tratamiento vital', 3, 'Aquí está en juego la vida de alguien.']), bien: 'Cada problema tiene su herramienta.' },
      'Pedir información es derecho de petición; exigir una norma, cumplimiento; la libertad, habeas corpus; la vida, tutela.', 'Di en una palabra qué se reclama: respuesta, cumplimiento, libertad o un derecho fundamental.'),
    x('pasos-del-proceso', 'Ordena lo que hizo la familia. El primer paso está en su puesto.', { que: 'lo que pasó', de: 'El caso de Valentina', fija: 1, ini: [0, 3, 1, 4, 2], tiras: ['El colegio negó el cupo.', 'La mamá envió un derecho de petición.', 'La secretaría respondió sin resolver.', 'Presentaron una tutela.', 'El juez ordenó recibirla y construir la rampa.'], mira: ['', 'Se pide explicación antes de demandar.', 'Responde quien ya recibió la petición.', 'Acudieron a ella después de una respuesta que no resolvía.', 'El juez decide cuando alguien acude a él.'], bien: 'Negativa, petición, respuesta vacía, tutela y fallo.' },
      'Primero se pidió una respuesta; como no resolvía nada, se acudió a la tutela y el juez decidió.', 'Cada paso responde a lo que falló en el anterior.'),
    x('ajusta-alcance', 'Mueve cada perilla hasta que la oración diga lo mismo que el texto.', { doc: TUTELA, filas: [{ antes: 'Para presentar una tutela el abogado es', topes: ['obligatorio', 'elegido por el juez', 'innecesario'], va: 2 }, { antes: 'En la tutela, el juez decide en un plazo de', topes: ['tres días', 'diez días', 'tres meses'], va: 1 }, { antes: 'La acción popular protege derechos', topes: ['de una persona', 'de toda la comunidad', 'de los funcionarios'], va: 1 }], mira: ['Relee el párrafo 3: ¿qué dice del abogado?', 'Cuidado: en el texto hay otros plazos, para otras cosas.', 'Relee el párrafo 5: ¿de quién son los derechos colectivos?'], luz: [[3, 'No necesita abogado'], [3, 'en un máximo de diez días'], [5, 'que son de todos a la vez']], bien: 'Ni más ni menos de lo que dice el texto.' },
      'La tutela no necesita abogado y se decide en diez días; los quince son de la petición y los tres meses, de la rampa.', 'El texto tiene tres plazos distintos: busca de qué es cada uno.'),
    x('pilares', 'El techo es el fallo del juez. Lleva abajo lo que lo sostiene y al patio lo que solo adorna.', { doc: TUTELA, idea: 'El colegio debe recibir a Valentina',
      ...F(['La educación de los niños es un derecho fundamental.', 0, 'Si no fuera un derecho, ¿podría ordenarlo un juez?'], ['Negar el cupo por la rampa es discriminar.', 0, '¿Qué motivo dio el juez para su decisión?'], ['El Estado ya estaba obligado por la Constitución.', 0, '¿Fue un regalo o un deber?'], ['La familia se había mudado.', 1, 'Si no se hubieran mudado, ¿cambiaría el derecho?'], ['La personera estudiantil le explicó.', 1, '¿Es una razón para decidir o parte de la historia?']), bien: 'Derecho, igualdad y deber sostienen el fallo.' },
      'El fallo se apoya en el derecho a la educación, la igualdad y el deber del Estado; lo demás cuenta el caso.', 'Quita cada oración: si el juez aún podría decidir lo mismo, esa no lo sostenía.'),
    x('tira-referente', 'Ata cada palabra a aquello a lo que apunta.', { doc: TUTELA, texto: '|La mamá de Valentina| escribió a |la secretaría| porque |el colegio| no cambió de idea. Esta respondió a tiempo, pero aquella siguió sin |un cupo| para su hija.',
      ...T(['«Esta»', 1, 'Pon en su lugar lo que ataste: ¿quién responde una petición?'], ['«aquella»', 0, 'Pon en su lugar lo que ataste: ¿quién tiene una hija?']), bien: '«Esta» recoge lo cercano; «aquella», lo lejano.' },
      'Quien responde la petición es la secretaría, y quien tiene una hija es la mamá: género y sentido lo confirman.', 'Prueba cada candidata en la oración: solo una puede responder y solo una tiene hija.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: TUTELA, lineas: ['La Constitución da herramientas para reclamar.', 'Valentina tiene quince años.', 'La petición exige respuesta.', 'La tutela protege derechos fundamentales.', 'El colegio tiene dos pisos.', 'Quien conoce sus herramientas exige derechos.'], ...S([1, 4], { 0: 'Es la idea que abre toda la cartilla.', 2: 'Es la primera herramienta.', 3: 'Es la herramienta central del texto.', 5: 'Es la conclusión.' }), bien: 'Queda la idea, dos herramientas y la conclusión.' },
      'La edad y los pisos ayudan a contar el caso, pero no explican las herramientas.', 'Piensa qué necesitaría saber alguien que quiere reclamar un derecho.'),
  ]);

  const PARQUE = {
    id: 'icf-parque', title: 'El parque que la alcaldía quería vender',
    paras: [
      'En un municipio de la sabana, la alcaldía presentó al concejo un proyecto para vender el lote del parque El Recreo a una constructora. Con ese dinero, explicó el alcalde, se terminaría el hospital, cuya obra está detenida hace dos años por falta de recursos. El concejo debía decidir en tres semanas.',
      'Los vecinos del parque reaccionaron de inmediato. Para ellos, El Recreo es el único espacio verde del barrio, el lugar donde juegan los niños y se reúnen los adultos mayores. «Nos están pidiendo escoger entre la salud y el aire», dijo la presidenta de la junta de acción comunal en una sesión abierta del concejo. Al día siguiente, más de dos mil vecinos firmaron una carta para pedir que el lote siguiera siendo un parque y que el hospital se financiara de otra manera.',
      'Los comerciantes de la zona, en cambio, apoyaron la venta: el nuevo conjunto de vivienda traería clientes y empleo. Y los médicos del municipio recordaron que, mientras el hospital siga cerrado, los pacientes graves deben viajar dos horas hasta la capital del departamento, y que algunos no alcanzan a llegar a tiempo.',
      'Un grupo de vecinos presentó una acción popular ante un juez. Argumentaron que el espacio público es un derecho colectivo y que la ley exige que un parque no pierda su destino sin ser reemplazado por otro de igual área en la misma zona. El juez ordenó suspender la venta mientras estudiaba el caso. La alcaldía respondió que respetaría la decisión, pero insistió en que el hospital no podía esperar mucho más.',
      'Mientras tanto, varios concejales propusieron otra salida: buscar recursos del departamento para el hospital y declarar el parque como zona protegida. La discusión sigue abierta, pero el caso dejó una lección: en una democracia, los conflictos entre intereses legítimos se resuelven con reglas, y cada parte tiene herramientas para hacerse oír.',
    ],
  };
  const Q = preg(PARQUE, 'sociales');
  return mundo('icf-sc-constitucion', 'Constitución y Estado', 'sociales', [l1, l2], [
    ['icf-sc-constitucion-1', 'El concejo hace las normas del municipio y aprueba lo que propone el alcalde.',
      Q('En el caso, la decisión de vender o no el parque le corresponde, en primer lugar, al concejo municipal porque:', ['Es la autoridad judicial del municipio', 'Es el órgano que aprueba las normas y decisiones que presenta la alcaldía', 'Es el órgano de control que vigila al alcalde', 'Representa a los comerciantes de la zona'], 1,
        'El concejo es la corporación administrativa del municipio, elegida por voto popular: aprueba o rechaza las normas y los proyectos del alcalde. No es un juez ni un órgano de control, y tampoco representa a un gremio.',
        'Recuerda qué hace cada parte del Estado: hacer normas, ejecutar, juzgar o vigilar.')],
    ['icf-sc-constitucion-1', 'Cada rama cumple su función: el juez decide sobre los conflictos y los derechos.',
      Q('Cuando el juez ordena suspender la venta, actúa como parte de:', ['La rama ejecutiva, porque gobierna el municipio', 'La rama legislativa, porque cambia una norma', 'Los órganos de control, porque vigila el dinero', 'La rama judicial, porque resuelve un conflicto sobre derechos'], 3,
        'El juez no gobierna ni hace leyes: decide un conflicto y protege un derecho colectivo. Eso es propio de la rama judicial.',
        'Pregúntate qué está haciendo el juez: ¿gobierna, hace normas, vigila o decide un conflicto?')],
    ['icf-sc-constitucion-1', 'En los casos de la prueba cada actor defiende un interés distinto, a veces legítimo.',
      Q('De acuerdo con el texto, los comerciantes y los vecinos del parque tienen posiciones opuestas porque:', ['Los comerciantes valoran el empleo y los clientes que traería la venta, y los vecinos el espacio verde del barrio', 'Los vecinos quieren el hospital y los comerciantes no', 'Los comerciantes quieren vender el parque para hacer un hospital privado', 'Los vecinos son propietarios del lote y no lo quieren vender'], 0,
        'El párrafo 3 dice que los comerciantes esperan clientes y empleo; el párrafo 2, que para los vecinos es el único espacio verde. Nadie dice que los vecinos sean dueños del lote.',
        'Busca en el texto qué gana o pierde cada grupo con la venta.')],
    ['icf-sc-constitucion-2', 'La acción popular protege derechos colectivos, como el espacio público.',
      Q('Los vecinos usaron una acción popular, y no una tutela, porque:', ['La tutela solo la puede presentar un abogado', 'La acción popular es más rápida que cualquier otro mecanismo', 'El espacio público es un derecho colectivo, que pertenece a toda la comunidad', 'El concejo no puede ser demandado con una tutela'], 2,
        'El parque es de todos: el espacio público es un derecho colectivo, y para eso está la acción popular. La tutela no exige abogado y protege derechos fundamentales.',
        'Pregúntate de quién es el derecho en juego: de una persona o de la comunidad entera.')],
    ['icf-sc-constitucion-2', 'Un derecho de petición obliga a la autoridad a responder.',
      Q('Si la junta de acción comunal quisiera conocer el avalúo del lote y los estudios de la venta, la herramienta más adecuada sería:', ['Un derecho de petición ante la alcaldía', 'Un habeas corpus', 'Una acción de cumplimiento contra los comerciantes', 'Una tutela contra los médicos'], 0,
        'Pedir información a una autoridad es un derecho de petición, que debe responderse de fondo. El habeas corpus es para detenciones ilegales y las otras opciones se dirigen a quien no tiene la información.',
        'Lo que se quiere es información que tiene una autoridad: ¿qué herramienta obliga a responder?')],
    ['icf-sc-constitucion-2', 'La ley y los mecanismos sirven para resolver conflictos entre intereses legítimos.',
      Q('La idea con la que concluye el texto es que:', ['El hospital es más importante que el parque', 'Los conflictos entre intereses legítimos se resuelven con reglas y con herramientas para que cada parte se haga oír', 'Los jueces deben decidir todos los asuntos del municipio', 'Los concejales deben obedecer siempre a los vecinos'], 1,
        'El último párrafo lo dice: en una democracia los conflictos se resuelven con reglas y cada parte tiene herramientas. El texto no decide entre el hospital y el parque.',
        'Lee la última oración del texto y descarta las opciones que toman partido por uno de los grupos.')],
  ]);
})());
;
//#archivo js/courses/preicfes-sc-participacion.js
// Preicfes · Sociales y Ciudadanas · mundo 2 «Participación y Control» (spec 2026-11-25-preicfes-estructura). Casos escritos para Zuka.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, F, T, P, S, preg, guion } = ICF;

  const VOTO = {
    id: 'icf-relleno', title: 'La consulta del relleno',
    ficha: { autor: 'Profesor de ciencias políticas', fuente: 'Cartilla de participación ciudadana', fecha: 'Marzo de 2026' },
    paras: [
      'En San Pedro del Monte, la alcaldía anunció que el nuevo relleno sanitario quedaría a un kilómetro del acueducto. Muchos vecinos no estaban de acuerdo, pero no sabían si bastaba con quejarse. El profesor de sociales reunió a sus estudiantes y les hizo una pregunta: además de votar cada cuatro años, ¿qué puede hacer un ciudadano?',
      'La Constitución de 1991 dice que Colombia es una democracia representativa y participativa. Representativa, porque elegimos a quienes deciden en nuestro nombre. Participativa, porque también podemos decidir directamente en ciertos casos. El artículo 103 enumera los mecanismos: el voto, el plebiscito, el referendo, la consulta popular, el cabildo abierto, la iniciativa legislativa y la revocatoria del mandato.',
      'Cada uno responde a una necesidad distinta. En un plebiscito, el presidente pide a los ciudadanos apoyar o rechazar una decisión suya. En un referendo se aprueba o se deroga una norma. En una consulta popular se pregunta sobre un asunto de interés nacional, departamental o municipal. En un cabildo abierto, los vecinos discuten un tema con el concejo o la junta administradora, sin votar sobre él.',
      'La iniciativa permite que un grupo de ciudadanos presente un proyecto de ley, de ordenanza o de acuerdo. La revocatoria, en cambio, sirve para retirar del cargo a un gobernador o a un alcalde que no cumple su programa de gobierno; no se aplica al presidente ni a los congresistas, y solo puede pedirse cuando ha pasado al menos un año de mandato.',
      'Los estudiantes propusieron empezar por un cabildo abierto, porque la mayoría de los vecinos aún no conocía el proyecto. Reunieron las firmas necesarias y el concejo citó la sesión. Allí, por primera vez, la alcaldía mostró los estudios y los vecinos expusieron sus dudas sobre el agua.',
      'El alcalde no estaba obligado a cambiar de opinión, pero sí a responder. Dos meses después, el relleno se trasladó a otro predio. No siempre termina así. Lo que sí cambia siempre es la pregunta: participar no garantiza ganar, garantiza que la decisión no se tome en silencio.',
    ],
  };
  const l1 = leccion('icf-sc-participacion-1', 'Voto y mecanismos de participación', guion(
    ['Representar y participar', 'Elegir a alguien es democracia representativa; decidir directamente es participativa. Colombia reconoce las dos.'],
    ['Cada mecanismo, su uso', 'Plebiscito: una decisión del presidente. Referendo: una norma. Consulta: un asunto de interés público. Cabildo: deliberar.'],
    ['Quitar del cargo', 'La revocatoria es solo para gobernadores y alcaldes, después de un año.'],
    ['Firmas', 'La iniciativa popular deja que los ciudadanos presenten una norma.']), [
    x('voz-de-la-fuente', 'Cada situación pide un mecanismo. Átalas.', { ayuda: 'Tira un hilo desde cada situación hasta su mecanismo.', doc: VOTO, portadas: [['Referendo', 'sobre una norma'], ['Plebiscito', 'decisión presidencial'], ['Cabildo abierto', 'deliberar'], ['Revocatoria', 'retirar del cargo']],
      ...T(['El pueblo vota si deroga una ley', 0, '¿Qué se somete a votación: una norma, una decisión o una persona?'], ['El presidente pide apoyo a un acuerdo suyo', 1, '¿Quién pide apoyo y para qué?'], ['Los vecinos discuten una vía con el concejo', 2, '¿Se vota o se conversa?'], ['Quieren retirar a una alcaldesa que no cumple', 3, '¿Se discute una norma o un cargo?']), bien: 'Norma, decisión, discusión y cargo.' },
      'La norma va a referendo, la decisión presidencial a plebiscito, la discusión a cabildo y el cargo a revocatoria.', 'Pregunta qué está en juego en cada caso: una norma, una decisión, una conversación o un cargo.'),
    x('donde-mirar', 'Lleva cada pregunta al párrafo donde la buscarías.', { doc: VOTO,
      ...F(['¿Por qué se llama participativa?', 1, 'Busca el comienzo que nombra la Constitución.'], ['¿A quién no se le puede revocar?', 3, 'Busca el comienzo que habla de proyectos de ciudadanos.'], ['¿Por qué escogieron el cabildo?', 4, 'Busca el comienzo que nombra a los estudiantes.']),
      luz: [[2, 'también podemos decidir directamente'], [4, 'no se aplica al presidente'], [5, 'aún no conocía el proyecto']], bien: 'Cada comienzo abre su tema.' },
      'La Constitución está en el 2, la revocatoria en el 4 y la elección de los estudiantes en el 5.', 'Busca en los comienzos la palabra más cercana a cada pregunta.'),
    x('genero-o-cita', '¿Es democracia **representativa** o **participativa**?', { doc: VOTO, rot: ['representativa', 'participativa'],
      ...F(['Elegir a una senadora', 0, '¿Decide el ciudadano o elige a quien decide?'], ['Votar una consulta sobre minería', 1, '¿Decide el ciudadano o elige a quien decide?'], ['Firmar un proyecto de ley ciudadano', 1, '¿Actúa el ciudadano o su representante?'], ['El concejo aprueba un acuerdo', 0, '¿Actúa el ciudadano o su representante?']), bien: 'Elegir a otro o decidir uno mismo.' },
      'Elegir y dejar decidir a los elegidos es representativa; votar una consulta o presentar un proyecto, participativa.', 'Mira quién toma la decisión final en cada caso.'),
    x('pasos-del-proceso', 'Ordena lo que hicieron en San Pedro. El primer paso está en su puesto.', { que: 'lo que pasó', de: 'Del anuncio al traslado', fija: 1, ini: [0, 3, 1, 4, 2], tiras: ['La alcaldía anunció el relleno.', 'Los estudiantes propusieron un cabildo.', 'Reunieron las firmas.', 'El concejo citó la sesión.', 'El relleno se trasladó.'], mira: ['', 'Se propone algo frente a lo ya anunciado.', 'Se firma lo que ya se propuso.', 'Se cita cuando ya hay respaldo suficiente.', 'Es lo que ocurre después de discutir.'], bien: 'Anuncio, propuesta, firmas, sesión y cambio.' },
      'El anuncio provoca la propuesta; las firmas permiten la sesión; después llega el traslado.', 'Pregunta qué hacía falta para poder dar cada paso.'),
    x('ajusta-alcance', 'Mueve cada perilla hasta que diga lo mismo que el texto.', { doc: VOTO, filas: [{ antes: 'La revocatoria se aplica a', topes: ['presidentes', 'congresistas', 'alcaldes y gobernadores'], va: 2 }, { antes: 'En el cabildo abierto los vecinos', topes: ['discuten', 'votan la norma', 'eligen concejales'], va: 0 }, { antes: 'Participar garantiza', topes: ['ganar', 'que se discuta', 'que nada cambie'], va: 1 }], mira: ['Relee el párrafo 4: ¿a quién no se aplica?', 'Relee el final del párrafo 3.', 'Relee la última oración del texto.'], luz: [[4, 'no se aplica al presidente ni a los congresistas'], [3, 'sin votar sobre él'], [6, 'que la decisión no se tome en silencio']], bien: 'Cada mecanismo con su alcance.' },
      'La revocatoria es para alcaldes y gobernadores, el cabildo es para deliberar y participar no asegura ganar.', 'Busca la oración que pone límites a cada mecanismo.'),
    x('comprueba-apuesta', 'Alguien dice: «participar no sirve, porque el alcalde puede no hacer caso». Subraya en el párrafo 6 la oración que le **concede** una parte y le pone un límite.', { doc: VOTO, nums: [6], apuesta: 'El alcalde puede no hacer caso.', ...S(['6.0'], { '6.1': 'Cuenta qué pasó con el relleno.', '6.2': 'Dice que no siempre sale bien, sin hablar de responder.', '6.3': 'Es la conclusión sobre participar en general.' }), bien: 'No está obligado a cambiar, pero sí a responder.' },
      'La primera oración acepta que no debe cambiar de opinión y agrega su obligación: responder.', 'Busca la oración con «pero» que habla de la obligación del alcalde.'),
    x('balanza-tesis', 'Tesis: el cabildo fue útil en San Pedro. ¿Qué hace cada dato?', { doc: VOTO, tesis: 'El cabildo fue útil en San Pedro',
      ...F(['La alcaldía mostró los estudios por primera vez.', 0, '¿Se logró algo que antes no había?'], ['Los vecinos expusieron sus dudas.', 0, '¿Se logró algo que antes no había?'], ['El traslado ya estaba decidido antes.', 1, 'Si fuera cierto, ¿el cabildo habría cambiado algo?'], ['El profesor enseña sociales.', 2, '¿Cambia lo que logró el cabildo?']), bien: 'Dos apoyan, uno debilita y otro no pesa.' },
      'Estudios a la vista y dudas escuchadas apoyan; un traslado decidido antes debilita; la materia no pesa.', 'Supón cierto cada dato y mira si creerías más o menos en la tesis.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: VOTO, lineas: ['La democracia colombiana es representativa y participativa.', 'El relleno quedaba a un kilómetro.', 'Hay varios mecanismos, cada uno con su uso.', 'La revocatoria es para alcaldes y gobernadores.', 'El profesor reunió a sus estudiantes.', 'Participar hace que se discuta la decisión.'], ...S([1, 4], { 0: 'Es el modelo de democracia.', 2: 'Es la idea que organiza el texto.', 3: 'Es una regla que conviene recordar.', 5: 'Es la conclusión.' }), bien: 'Modelo, mecanismos, regla y conclusión.' },
      'La distancia y la reunión cuentan el caso; las demás enseñan sobre la participación.', 'Separa el caso del relleno de lo que ese caso enseña sobre participar.'),
  ]);

  const CONTROL = {
    id: 'icf-comedor', title: 'Los almuerzos que no llegaban',
    ficha: { autor: 'Equipo de una veeduría ciudadana', fuente: 'Boletín comunitario', fecha: 'Mayo de 2026' },
    paras: [
      'El contrato decía que cada estudiante del colegio Los Almendros recibiría un almuerzo con carne, verdura y fruta. En la mesa solo había arroz y una galleta. Durante tres meses, las familias pensaron que era un error. Después, cansadas de esperar, empezaron a tomar fotos.',
      'Una madre, Rosalba Tique, propuso conformar una veeduría ciudadana: un grupo de vecinos que, según la ley, puede vigilar cómo se gasta el dinero público y pedir información a las entidades. Con un derecho de petición obtuvieron una copia del contrato y compararon lo pagado con lo servido.',
      'La diferencia era grande, y el caso llegó a varios organismos a la vez. La Contraloría revisó las cuentas, porque su tarea es vigilar el uso de los recursos públicos; si comprueba un daño, puede exigir que se devuelva el dinero. La Procuraduría investigó a la funcionaria que firmó los recibos sin verificar los platos, porque vigila la conducta de los servidores públicos y puede sancionarlos.',
      'La personería del municipio, que forma parte del Ministerio Público, acompañó a las familias y recibió sus quejas. Como había indicios de un delito, también intervino la Fiscalía, que investiga los delitos y acusa ante los jueces. La Fiscalía no es un organismo de control: pertenece a la rama judicial. Una misma falta puede tener, entonces, consecuencias fiscales, disciplinarias y penales.',
      'Algunos vecinos preguntaron por qué tantas entidades se ocupaban de unos platos de arroz. La respuesta es que cada una hace una pregunta distinta: si se perdió dinero, si alguien incumplió su deber, si se cometió un delito, si se vulneró un derecho. Responder una no responde las demás.',
      'El contratista fue cambiado y parte del dinero se recuperó. La veeduría no se disolvió. Los lunes, dos madres visitan el comedor con una libreta y anotan qué se sirvió, cuánto y a qué hora. Cada mes publican esos datos en la cartelera del colegio. «Lo público es de todos», dice Rosalba, «y lo que es de todos necesita muchos ojos».',
    ],
  };
  const l2 = leccion('icf-sc-participacion-2', 'Organismos de control', guion(
    ['Contraloría', 'Sigue el dinero público: ¿se perdió?, ¿quién debe devolverlo? Es el control fiscal.'],
    ['Procuraduría', 'Vigila la conducta de los funcionarios y puede sancionarlos. Es el control disciplinario.'],
    ['Fiscalía', 'Investiga delitos y acusa ante los jueces. Es de la rama judicial, no un organismo de control.'],
    ['Veedurías', 'Los ciudadanos también pueden vigilar: piden información y comparan lo pagado con lo hecho.']), [
    x('pinta-tipos', 'Pinta cada pregunta con quien la responde.', { doc: CONTROL, plumas: ['Contraloría', 'Procuraduría', 'Fiscalía'],
      ...P(['¿Cuánto dinero del comedor se perdió?', 0, '¿La pregunta es por dinero, por conducta o por delito?'], ['¿La funcionaria incumplió su deber?', 1, '¿La pregunta es por dinero, por conducta o por delito?'], ['¿Hubo un robo que deba ir a juicio?', 2, '¿La pregunta es por dinero, por conducta o por delito?'], ['¿Un inspector llegó borracho a trabajar?', 1, '¿La pregunta es por dinero, por conducta o por delito?'], ['¿Quién debe devolver lo pagado de más?', 0, '¿La pregunta es por dinero, por conducta o por delito?']), bien: 'Dinero, conducta y delito.' },
      'El dinero es de la Contraloría, la conducta del funcionario de la Procuraduría y el delito de la Fiscalía.', 'Subraya en cada pregunta si habla de plata, de deber o de delito.'),
    x('mapa-margen', 'Lleva al margen qué hace cada párrafo. Sobra una nota.', { doc: CONTROL,
      ...F(['muestra el incumplimiento', 0, 'Busca lo que decía y lo que había.'], ['cuenta cómo vigilaron los vecinos', 1, 'Busca la veeduría.'], ['explica dos controles', 2, 'Busca Contraloría y Procuraduría.'], ['suma a quien acompaña y a quien acusa', 3, 'Busca personería y Fiscalía.'], ['responde una duda', 4, 'Busca lo que preguntaron los vecinos.'], ['cierra con lo que quedó', 5, 'Busca qué pasó con el contratista.'], ['critica a los maestros', null, 'Ningún párrafo habla de los maestros.']),
      luz: [[1, 'El contrato decía'], [2, 'veeduría ciudadana'], [3, 'La Contraloría'], [4, 'la Fiscalía'], [5, 'preguntaron'], [6, 'La veeduría no se disolvió']], bien: 'Falla, vigilancia, controles, duda y cierre.' },
      'El texto muestra la falla, quién la vigiló, qué hizo cada entidad, por qué son varias y qué quedó.', 'Pregunta qué hace cada párrafo, no solo a quién nombra.'),
    x('descarta-prueba', 'Estas tres opciones son falsas. Ata cada una a la oración que la desmiente.', { doc: CONTROL, nums: [2, 4], pregunta: 'Queda en pie', queda: 'Una falta puede tener varias consecuencias.',
      ...T(['Los vecinos no pueden vigilar el gasto.', [0, 1], 'Busca qué es una veeduría o qué logró.'], ['La Fiscalía es un organismo de control.', 4, 'Busca a qué rama pertenece.'], ['La personería es una rama del poder.', 2, 'Busca de qué forma parte.']), bien: 'Cada opción cae con una oración.' },
      'La ley permite las veedurías, la Fiscalía es de la rama judicial y la personería, del Ministerio Público.', 'Saca la entidad de cada opción y busca qué se dice de ella.'),
    x('genero-o-cita', '¿Puede hacerlo la **veeduría** o le toca a una **entidad del Estado**?', { doc: CONTROL, rot: ['la veeduría', 'una entidad'],
      ...F(['Pedir copia del contrato', 0, '¿Basta con ser ciudadano?'], ['Sancionar a la funcionaria', 1, '¿Un vecino puede castigar?'], ['Comparar lo pagado con lo servido', 0, '¿Basta con ser ciudadano?'], ['Acusar ante un juez penal', 1, '¿Quién acusa en nombre del Estado?'], ['Visitar el comedor y anotar', 0, '¿Basta con ser ciudadano?']), bien: 'Vigilar y pedir; sancionar y acusar.' },
      'La veeduría pide, compara y observa; sancionar es de la Procuraduría y acusar, de la Fiscalía.', 'Distingue entre mirar y pedir, por un lado, y castigar o acusar, por otro.'),
    x('pilares', 'El techo es la respuesta a los vecinos. ¿Qué la sostiene y qué adorna?', { doc: CONTROL, idea: 'Hacen falta varias entidades porque cada una pregunta algo distinto',
      ...F(['La Contraloría pregunta por el dinero.', 0, '¿Muestra una pregunta propia?'], ['La Procuraduría pregunta por el deber.', 0, '¿Muestra una pregunta propia?'], ['La Fiscalía pregunta por el delito.', 0, '¿Muestra una pregunta propia?'], ['Había arroz y una galleta.', 1, 'Si hubiera sopa, ¿cambiaría la idea?'], ['Las visitas son los lunes.', 1, 'Si fueran los martes, ¿cambiaría la idea?']), bien: 'Tres preguntas sostienen; dos detalles adornan.' },
      'Cada entidad con su pregunta sostiene la idea; el menú y el día solo cuentan el caso.', 'Pregunta si cada oración muestra una tarea distinta.'),
    x('tira-referente', 'Ata cada palabra a aquello a lo que apunta.', { doc: CONTROL, texto: '|La Contraloría| revisó |las cuentas| y, después, actuó |la Procuraduría|. Esta puede sancionar; aquella, pedir que se devuelva |el dinero|.',
      ...T(['«Esta»', 2, 'Pon en su lugar lo que ataste: ¿quién puede sancionar?'], ['«aquella»', 0, 'Pon en su lugar lo que ataste: ¿quién sigue la plata?']), bien: '«Esta», la cercana; «aquella», la lejana.' },
      'Sancionar es de la Procuraduría, la más cercana; pedir el dinero, de la Contraloría, la más lejana.', 'Comprueba con la tarea de cada entidad, no solo con la distancia.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: CONTROL, nums: [3, 6], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['La funcionaria firmó sin verificar.', 0, 'Léela junto a lo que investigó la Procuraduría.'], ['No todo el dinero volvió.', 1, 'Mira con cuidado cuánto se recuperó.'], ['El contratista fue cambiado.', 0, 'Léela junto al comienzo del párrafo 6.'], ['El contratista está preso.', 2, '¿Alguna oración habla de cárcel?']),
      luz: [[3, 'firmó los recibos sin verificar'], [6, 'parte del dinero se recuperó']], bien: '«Parte» dice más de lo que parece.' },
      'Firmar y cambiar están escritos; si se recuperó una parte, otra no; la cárcel se inventa.', 'Fíjate en palabras como «parte», que dejan algo por fuera.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: CONTROL, lineas: ['Una veeduría vigiló un contrato incumplido.', 'Dos madres llevan una libreta.', 'La Contraloría sigue el dinero.', 'La Procuraduría, la conducta.', 'En la mesa había arroz.', 'La Fiscalía investiga delitos y es de la rama judicial.'], ...S([1, 4], { 0: 'Es quién vigiló y qué.', 2: 'Es el control fiscal.', 3: 'Es el control disciplinario.', 5: 'Es una distinción que se pregunta mucho.' }), bien: 'Quién vigila y qué pregunta cada quien.' },
      'La libreta y el arroz son del caso; las demás explican quién controla qué.', 'Piensa qué serviría para otro caso distinto.'),
  ]);

  const REFORMA = {
    id: 'icf-reforma', title: 'Cómo se cambia la regla mayor',
    ficha: { autor: 'Abogada constitucionalista', fuente: 'Columna pedagógica de un diario', fecha: 'Abril de 2026' },
    paras: [
      'Una Constitución es la regla que está por encima de las demás reglas. Si una ley la contradice, la ley pierde. Por eso surge una duda razonable: si el país cambia, ¿cómo se cambia la Constitución sin que cualquiera la acomode a su gusto?',
      'La nuestra, de 1991, prevé tres caminos. El primero es el acto legislativo, que tramita el Congreso. No basta una votación: se exigen en total ocho debates, en dos períodos ordinarios y consecutivos, y en el segundo período debe aprobarlo la mayoría de los miembros de cada cámara. Es lento a propósito. Entre un período y otro, el país alcanza a enterarse y a opinar.',
      'El segundo es el referendo constitucional. El gobierno o un grupo de ciudadanos presenta un texto, el Congreso aprueba una ley que convoca a votar y la Corte Constitucional revisa esa ley antes de que se vote. Después, los ciudadanos dicen sí o no. El tercero es la asamblea constituyente: el pueblo decide, primero, si la convoca y con qué temas; luego elige a sus miembros.',
      'En los tres casos hay un vigilante. La Corte Constitucional revisa que se hayan cumplido los trámites. También ha dicho que reformar no es lo mismo que sustituir: el Congreso puede cambiar partes de la Constitución, pero no reemplazarla por otra distinta, porque quien la puede reemplazar es el pueblo.',
      'Hay quienes ven en estas reglas un obstáculo. Argumentan que una mayoría reciente debería poder cambiarlo todo con rapidez. Otros responden que una mayoría de hoy puede ser minoría mañana, y que las reglas difíciles de cambiar protegen a ambas. Por eso algunas constituciones del mundo exigen aún más pasos que la nuestra, y otras, menos. La discusión es vieja y no tiene una respuesta única.',
      'Lo que sí muestra es para qué sirve la lentitud. Cambiar la regla mayor debe ser posible, o el país quedaría atado para siempre a sus abuelos. Pero debe costar trabajo, o quedaría atado al humor de una semana.',
    ],
  };
  const l3 = leccion('icf-sc-participacion-3', 'Reformar la Constitución', guion(
    ['La regla mayor', 'La Constitución está por encima de las leyes; cambiarla exige un trámite más difícil.'],
    ['Tres caminos', 'Acto legislativo (Congreso, ocho debates en dos períodos), referendo y asamblea constituyente.'],
    ['El vigilante', 'La Corte Constitucional revisa el trámite y que no se reemplace la Constitución disfrazando el cambio de reforma.'],
    ['¿Por qué lento?', 'La dificultad protege a las minorías y da tiempo de discutir.']), [
    x('genero-o-cita', '¿Es **acto legislativo** o **asamblea constituyente**?', { doc: REFORMA, rot: ['acto legislativo', 'asamblea constituyente'],
      ...F(['Ocho debates en el Congreso', 0, '¿Quién discute: congresistas o miembros elegidos para eso?'], ['El pueblo decide si la convoca', 1, '¿Hay una votación para convocarla?'], ['Se eligen miembros especiales', 1, '¿Discuten congresistas u otros elegidos?'], ['Dos períodos consecutivos', 0, '¿De quién son los períodos ordinarios?']), bien: 'Uno en el Congreso, otro con miembros propios.' },
      'Los debates y los períodos son del Congreso; convocarla y elegir miembros es de la constituyente.', 'Busca en el texto quién discute en cada camino.'),
    x('mapa-margen', 'Lleva al margen qué hace cada párrafo. Sobra una nota.', { doc: REFORMA,
      ...F(['plantea la pregunta', 0, 'Busca los signos de interrogación.'], ['explica el primer camino', 1, 'Busca el acto legislativo.'], ['explica los otros dos', 2, 'Busca «segundo» y «tercero».'], ['presenta al vigilante', 3, 'Busca quién revisa.'], ['muestra dos posturas', 4, 'Busca «Hay quienes» y «Otros».'], ['concluye', 5, 'Busca para qué sirve la lentitud.'], ['cuenta la vida de un senador', null, 'No se narra la vida de nadie.']),
      luz: [[1, '¿cómo se cambia la Constitución'], [2, 'acto legislativo'], [3, 'asamblea constituyente'], [4, 'hay un vigilante'], [5, 'Hay quienes'], [6, 'para qué sirve la lentitud']], bien: 'Pregunta, caminos, vigilante, posturas y cierre.' },
      'El texto pregunta, responde con tres caminos, presenta a la Corte, contrasta posturas y concluye.', 'Guíate por los números y por las palabras que presentan posturas.'),
    x('pasos-del-proceso', 'Ordena el camino de un referendo constitucional. El primer paso está en su puesto.', { que: 'el trámite', de: 'Referendo constitucional', fija: 1, ini: [0, 2, 3, 1], tiras: ['Se presenta un texto.', 'El Congreso aprueba la ley que convoca.', 'La Corte revisa esa ley.', 'Los ciudadanos votan.'], mira: ['', 'Se convoca sobre un texto ya presentado.', 'Se revisa una ley que ya existe.', 'Se vota cuando ya se revisó.'], bien: 'Texto, ley, revisión y voto.' },
      'Primero el texto, después la ley que convoca, la revisión de la Corte y al final la votación.', 'Busca «antes de que se vote» y «Después».'),
    x('pinta-voces', 'Pinta cada idea con quien la sostiene.', { doc: REFORMA, plumas: ['los del cambio rápido', 'los que defienden la dificultad', 'la Corte'],
      ...P(['La mayoría reciente debería poder cambiarlo todo.', 0, 'Busca quiénes ven un obstáculo.'], ['Quien es mayoría hoy puede ser minoría mañana.', 1, 'Busca quiénes «responden».'], ['Reformar no es sustituir.', 2, 'Busca quién «ha dicho» eso.'], ['Las reglas difíciles protegen a todos.', 1, 'Busca quiénes «responden».']), bien: 'Dos posturas y un juez.' },
      'Unos piden rapidez, otros defienden la dificultad y la distinción entre reformar y sustituir es de la Corte.', 'Busca «Argumentan», «responden» y «ha dicho».'),
    x('bisagras', 'Pon en cada hueco la palabra que une las dos ideas. Sobran dos.', { doc: REFORMA, pares: [['La Constitución está por encima de las leyes.', 'si una ley la contradice, la ley pierde.'], ['El Congreso puede cambiar partes de ella,', 'no puede reemplazarla.'], ['No puede reemplazarla,', 'eso solo puede hacerlo el pueblo.']],
      ...F(['Por eso,', 0, 'Concluye: ¿dónde lo segundo resulta de lo primero?'], ['pero', 1, 'Limita: ¿dónde se permite algo y se prohíbe otra cosa?'], ['porque', 2, 'Da la razón: ¿dónde lo segundo explica lo primero?'], ['para que', null, 'Anunciaría un propósito: aquí nada se hace con ese fin.'], ['a fin de que', null, 'Anunciaría un propósito: aquí nada se hace con ese fin.']), bien: 'Concluir, limitar y explicar.' },
      'Que la ley pierda es consecuencia; no reemplazar es un límite; que solo el pueblo pueda es la razón.', 'Di qué hace la segunda idea antes de escoger la palabra.'),
    x('ajusta-alcance', 'Mueve cada perilla hasta que diga lo mismo que el texto.', { doc: REFORMA, filas: [{ antes: 'El acto legislativo lo tramita', topes: ['el presidente', 'el Congreso', 'la Corte'], va: 1 }, { antes: 'Necesita debates en número de', topes: ['cuatro', 'seis', 'ocho'], va: 2 }, { antes: 'La Corte revisa la ley del referendo', topes: ['antes de votar', 'al contar los votos', 'un año después'], va: 0 }], mira: ['Relee la segunda oración del párrafo 2.', 'Relee lo que se exige en el párrafo 2.', 'Relee el párrafo 3: ¿cuándo revisa?'], luz: [[2, 'que tramita el Congreso'], [2, 'ocho debates'], [3, 'antes de que se vote']], bien: 'Quién, cuántos y cuándo.' },
      'El Congreso lo tramita en ocho debates, y la Corte revisa la ley del referendo antes de la votación.', 'Cada perilla tiene su dato exacto en los párrafos 2 y 3.'),
    x('descarta-prueba', 'Estas tres opciones son falsas. Ata cada una a la oración que la desmiente.', { doc: REFORMA, nums: [2, 4], pregunta: 'Queda en pie', queda: 'La Constitución se puede reformar, con límites.',
      ...T(['Basta una sola votación del Congreso.', 2, 'Busca cuántos debates se exigen.'], ['Es lento por descuido.', 3, 'Busca si la demora es intencional.'], ['El Congreso puede cambiarla por otra.', 7, 'Busca la diferencia entre reformar y sustituir.']), bien: 'Tres oraciones, tres desmentidos.' },
      'Se exigen ocho debates, la lentitud es intencional y el Congreso no puede reemplazarla.', 'Busca en cada opción la palabra que el texto niega.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: REFORMA, lineas: ['La Constitución está sobre las leyes.', 'La discusión es vieja.', 'Se reforma por tres caminos.', 'La Corte vigila el trámite.', 'Otros países exigen más pasos.', 'La dificultad protege y da tiempo.'], ...S([1, 4], { 0: 'Es la razón de que cambiarla sea difícil.', 2: 'Es la respuesta a la pregunta.', 3: 'Es el control sobre la reforma.', 5: 'Es la conclusión.' }), bien: 'Jerarquía, caminos, control y razón.' },
      'Que la discusión sea vieja y que otros países exijan más pasos no explica cómo se reforma aquí.', 'Deja lo que responde a la pregunta del comienzo.'),
  ]);

  const BARRIO = {
    id: 'icf-ciclorruta', title: 'La avenida de los dos carriles',
    paras: [
      'La alcaldía de Puerto Nuevo decidió quitar un carril de la avenida principal para construir una ciclorruta. El alcalde lo había prometido en su programa de gobierno y contaba con el presupuesto aprobado por el concejo. Aun así, el anuncio dividió a la ciudad.',
      'Los transportadores convocaron una marcha y anunciaron que recogerían firmas para revocarle el mandato. El alcalde llevaba cinco meses en el cargo. Un grupo de ciclistas, en cambio, pidió un cabildo abierto para que la comunidad conociera los planos y opinara sobre las paradas de bus.',
      'Mientras tanto, una concejala denunció que el contrato se había firmado con la empresa de un primo del secretario de obras. La denuncia llegó a la Procuraduría y a la Contraloría. El secretario respondió que el precio era el más bajo y que la ley se había cumplido.',
      'En el cabildo hablaron setenta y dos personas. Los comerciantes temían perder clientes; los médicos mostraron cifras de accidentes de ciclistas; las personas con discapacidad recordaron que los andenes también estaban dañados. Nadie votó, pero la alcaldía se comprometió a responder cada propuesta por escrito.',
      'La marcha fue pacífica y numerosa. Un columnista escribió que protestar era irrespetar la decisión de las urnas. Una lectora le contestó al día siguiente que el voto elige gobernantes, no los vuelve dueños de la ciudad, y que la Constitución protege la protesta pacífica.',
      'Al terminar la marcha, los organizadores barrieron la plaza y entregaron un pliego con seis peticiones. La alcaldía aceptó tres y explicó por qué no podía cumplir las otras: dos dependían del gobierno departamental y una iba en contra de una norma sobre andenes. Esa respuesta, escrita y pública, se discutió durante varios días en la emisora. La obra comenzó con tres cambios: dos paradas más, andenes reparados y una veeduría con representantes de los transportadores y de los ciclistas. La investigación sobre el contrato sigue abierta.',
    ],
  };
  const Q = preg(BARRIO, 'sociales');
  return mundo('icf-sc-participacion', 'Participación y Control', 'sociales', [l1, l2, l3], [
    ['icf-sc-participacion-1', 'La revocatoria exige que haya pasado al menos un año de mandato.', Q('La iniciativa de los transportadores de revocar al alcalde no puede prosperar en ese momento porque:', ['Los alcaldes no pueden ser revocados', 'Solo el concejo puede revocar', 'El alcalde aún no cumple un año en el cargo', 'La marcha fue pacífica'], 2, 'La revocatoria sí procede contra alcaldes, pero después de un año; lleva cinco meses.', 'Busca cuánto tiempo lleva en el cargo y recuerda la condición de tiempo.')],
    ['icf-sc-participacion-1', 'En un cabildo abierto se delibera; no se vota la decisión.', Q('El cabildo abierto permitió principalmente que:', ['Los ciudadanos aprobaran la obra por votación', 'La comunidad expusiera sus posturas y recibiera respuesta', 'El alcalde dejara el cargo', 'Se modificara la Constitución'], 1, '«Nadie votó, pero la alcaldía se comprometió a responder»: se deliberó.', 'Lee el final del párrafo 4.')],
    ['icf-sc-participacion-2', 'Contraloría: dinero público. Procuraduría: conducta del funcionario.', Q('Frente a la denuncia sobre el contrato, a la Contraloría le corresponde establecer:', ['Si se causó un daño al dinero público', 'Si el secretario es buen conductor', 'Si el concejo debe cambiar', 'Si la ciclorruta es bonita'], 0, 'La Contraloría vigila los recursos públicos; la conducta del secretario la revisa la Procuraduría.', 'Recuerda qué pregunta hace cada organismo.')],
    ['icf-sc-participacion-2', 'Una investigación abierta no prueba una culpa.', Q('A partir del texto, sobre el secretario de obras se puede afirmar que:', ['Es culpable, porque hay denuncia', 'Es inocente, porque el precio era bajo', 'Fue retirado por la Procuraduría', 'Está siendo investigado y aún no hay decisión'], 3, 'La investigación sigue abierta: no hay condena ni absolución.', 'Lee la última oración del texto.')],
    ['icf-sc-participacion-3', 'La Constitución está por encima de las demás decisiones y protege derechos de todos.', Q('La lectora responde al columnista apoyándose en que:', ['La mayoría siempre tiene la razón', 'Protestar anula las elecciones', 'La Constitución protege la protesta pacífica aun contra decisiones de quien ganó', 'El columnista no votó'], 2, 'El voto elige, pero no quita derechos: la protesta pacífica tiene protección constitucional.', 'Relee lo que dice la lectora después de «que la Constitución».')],
    ['icf-sc-participacion-3', 'Para quitar un derecho de la Constitución habría que reformarla por sus caminos.', Q('Si el concejo quisiera prohibir toda protesta pacífica en la ciudad, la norma:', ['Sería válida, porque el concejo representa a la ciudad', 'Sería contraria a la Constitución, que está por encima de los acuerdos municipales', 'Sería válida si el alcalde la firma', 'Reformaría la Constitución en ese municipio'], 1, 'Un acuerdo municipal no puede contradecir la Constitución ni reformarla.', 'Compara la jerarquía de las dos normas.')],
  ]);
})());
;
//#archivo js/courses/preicfes-sc-perspectivas.js
// Preicfes · Sociales y Ciudadanas · mundo 3 «Perspectivas e Intereses» (spec 2026-11-25-preicfes-estructura). Casos escritos para Zuka.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, F, T, P, S, preg, guion } = ICF;

  const PLAYA = {
    id: 'icf-mangle', title: 'El manglar de Boca Grande',
    ficha: { autor: 'Grupo de sociales de grado once', fuente: 'Estudio de caso escolar', fecha: 'Marzo de 2026' },
    paras: [
      'Boca Grande es un pueblo de pescadores rodeado de manglar. Hace dos años, una empresa propuso construir un muelle turístico en la zona donde los mangles son más viejos. El proyecto prometía doscientos empleos, y la autoridad ambiental debía decidir si lo autorizaba. El pueblo se dividió, pero no en dos bandos, como suele contarse, sino en muchos más.',
      'Los pescadores se opusieron. Entre las raíces del mangle crecen los peces y los camarones de los que viven; sin ellas, la pesca bajaría en pocos años. Las piangüeras, mujeres que recogen conchas en el barro, compartían el temor, aunque agregaban otro: el muelle pasaría justo por donde trabajan, y nadie les había preguntado.',
      'Los jóvenes estaban repartidos. Muchos querían el muelle, porque estaban cansados de tener que irse a la ciudad para conseguir un sueldo. Otros respondían que los empleos serían para gente de afuera, con estudios de hotelería que allí nadie ofrece. Los dueños de las dos tiendas apoyaban el proyecto, pues esperaban más clientes.',
      'La empresa aseguraba que sembraría diez mangles por cada uno que cortara. La alcaldía, interesada en los impuestos que recibiría, pedía una decisión rápida. Una bióloga explicó que un mangle tarda unos veinte años en cumplir la función de los viejos y que, mientras tanto, la costa quedaría más expuesta al oleaje.',
      'En la reunión pública, una piangüera hizo la pregunta que cambió la discusión: «¿Por qué el muelle tiene que ir ahí?». Nadie había pensado en otra respuesta. Dos kilómetros al sur había una playa sin mangle. La empresa la había descartado porque costaba más llegar; los jóvenes, en cambio, vieron que el camino también daría trabajo.',
      'La autoridad negó el primer sitio y aceptó estudiar el segundo. No todos quedaron contentos: los tenderos lamentaron que los turistas no pasarían por el centro. Pero casi todos reconocieron algo. Cuando solo se pregunta «sí o no», cada quien defiende su posición; cuando se pregunta «para qué», aparecen los intereses, y a veces caben juntos.',
    ],
  };
  const l1 = leccion('icf-sc-perspectivas-1', 'Actores de un conflicto', guion(
    ['Actores', 'En un conflicto hay varios actores: personas, grupos, empresas, autoridades.'],
    ['Posición e interés', 'La posición es lo que piden; el interés, para qué lo piden.'],
    ['Coincidir por razones distintas', 'Dos actores pueden pedir lo mismo por motivos diferentes.'],
    ['Dentro de un grupo', 'No todos los jóvenes ni todos los comerciantes piensan igual.']), [
    x('voz-de-la-fuente', 'Ata cada interés al actor que lo tiene.', { ayuda: 'Tira un hilo desde cada interés hasta su actor.', doc: PLAYA, portadas: [['Los pescadores', 'actor'], ['La alcaldía', 'actor'], ['Los tenderos', 'actor'], ['Jóvenes a favor', 'actor']],
      ...T(['Que siga habiendo peces', 0, '¿Quién vive de lo que crece en las raíces?'], ['Recibir impuestos', 1, '¿Quién cobra por lo que se construye?'], ['Tener más clientes', 2, '¿Quién vende en el centro?'], ['Trabajar sin irse del pueblo', 3, '¿Quién está cansado de irse?']), bien: 'Cada quien, con su para qué.' },
      'Los peces son de los pescadores, los impuestos de la alcaldía, los clientes de los tenderos y el empleo cercano, de los jóvenes.', 'Busca en el texto por qué cada actor apoya o rechaza.'),
    x('genero-o-cita', '¿Es una **posición** (lo que piden) o un **interés** (para qué)?', { doc: PLAYA, rot: ['posición', 'interés'],
      ...F(['No al muelle', 0, '¿Dice qué quieren o para qué?'], ['Conservar el lugar donde trabajan', 1, '¿Dice qué quieren o para qué?'], ['Que se autorice ya', 0, '¿Dice qué quieren o para qué?'], ['Conseguir un sueldo en el pueblo', 1, '¿Dice qué quieren o para qué?']), bien: 'La posición se grita; el interés se pregunta.' },
      '«No al muelle» y «que se autorice» son posiciones; el trabajo y el sueldo son los intereses de fondo.', 'Pregunta «¿para qué?»: si ya lo responde, es un interés.'),
    x('donde-mirar', 'Lleva cada pregunta al párrafo donde la buscarías.', { doc: PLAYA,
      ...F(['¿Qué temían las mujeres que recogen conchas?', 1, 'Busca el comienzo que habla de oponerse.'], ['¿Qué prometía la empresa sobre los árboles?', 3, 'Busca el comienzo que la nombra.'], ['¿Qué pregunta cambió la discusión?', 4, 'Busca el comienzo de la reunión.']),
      luz: [[2, 'nadie les había preguntado'], [4, 'sembraría diez mangles'], [5, '¿Por qué el muelle tiene que ir ahí?']], bien: 'Opositores, empresa y reunión.' },
      'La oposición abre el 2, la empresa el 4 y la reunión el 5.', 'Busca en los comienzos quién o qué momento se nombra.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: PLAYA, nums: [3, 4], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['Los jóvenes no piensan todos igual.', 1, 'No está con esas palabras: ¿qué querían unos y qué respondían otros?'], ['Los tenderos esperaban más clientes.', 0, 'Léela junto al final del párrafo 3.'], ['Sembrar diez no repone enseguida lo perdido.', 1, '¿Cuánto tarda un mangle en cumplir su función?'], ['La empresa es extranjera.', 2, '¿Alguna oración dice de dónde es?']),
      luz: [[3, 'esperaban más clientes'], [4, 'unos veinte años']], bien: 'Dentro de un grupo también hay diferencias.' },
      'Los clientes están escritos; la división de los jóvenes y la demora se deducen; el origen de la empresa no está.', 'Junta dos oraciones antes de decidir que algo no está.'),
    x('pinta-voces', 'Pinta cada razón con quien la da.', { doc: PLAYA, plumas: ['a favor del primer sitio', 'en contra'],
      ...P(['Daría empleos en el pueblo.', 0, '¿Con esa razón se acepta o se rechaza?'], ['Bajaría la pesca.', 1, '¿Con esa razón se acepta o se rechaza?'], ['Se recibirían impuestos.', 0, '¿Con esa razón se acepta o se rechaza?'], ['La costa quedaría expuesta al oleaje.', 1, '¿Con esa razón se acepta o se rechaza?'], ['Los empleos serían para gente de afuera.', 1, '¿Con esa razón se acepta o se rechaza?']), bien: 'Razones de dinero, de ambiente y de justicia.' },
      'Empleos e impuestos apoyan; la pesca, el oleaje y los empleos para otros van en contra.', 'Imagina que esa razón es cierta: ¿aceptarías el muelle ahí?'),
    x('balanza-tesis', 'Tesis: el segundo sitio reúne más intereses. ¿Qué hace cada dato?', { doc: PLAYA, tesis: 'El segundo sitio reúne más intereses',
      ...F(['Allí no hay mangle.', 0, '¿Protege lo que pedían los pescadores?'], ['El camino también daría trabajo.', 0, '¿Atiende lo que pedían los jóvenes?'], ['Los turistas no pasarían por el centro.', 1, '¿A quién deja por fuera?'], ['El pueblo se llama Boca Grande.', 2, '¿Cambia los intereses de alguien?']), bien: 'Reúne más, aunque no todos.' },
      'Sin mangle y con trabajo atiende a pescadores y jóvenes; deja por fuera a los tenderos; el nombre no pesa.', 'Mira a qué actor ayuda o perjudica cada dato.'),
    x('comprueba-apuesta', 'Subraya en el párrafo 6 la oración que dice la **enseñanza** del caso.', { doc: PLAYA, nums: [6], apuesta: 'Preguntar «para qué» ayuda a encontrar salidas.', ...S(['6.3'], { '6.0': 'Cuenta qué decidió la autoridad.', '6.1': 'Cuenta quién quedó inconforme.', '6.2': 'Anuncia que hay algo que reconocer, sin decirlo.' }), bien: 'De las posiciones a los intereses.' },
      'La última oración opone «sí o no» a «para qué» y explica por qué a veces los intereses caben juntos.', 'Busca la oración que valdría para cualquier otro conflicto.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: PLAYA, lineas: ['Un muelle dividió a un pueblo en muchos actores.', 'El pueblo tiene dos tiendas.', 'Cada actor tenía su interés.', 'Una pregunta abrió otra salida.', 'El otro sitio queda al sur.', 'Los intereses a veces caben juntos.'], ...S([1, 4], { 0: 'Es el conflicto.', 2: 'Es lo que explica las posturas.', 3: 'Es lo que cambió la discusión.', 5: 'Es la enseñanza.' }), bien: 'Conflicto, intereses, pregunta y enseñanza.' },
      'El número de tiendas y el punto cardinal son detalles del caso.', 'Deja lo que serviría para entender otro conflicto.'),
  ]);

  const MARCHA = {
    id: 'icf-vecinos', title: 'La casa de los recién llegados',
    ficha: { autor: 'Laura Benavides, antropóloga', fuente: 'Revista de divulgación social', fecha: 'Abril de 2026' },
    paras: [
      'En el barrio La Esperanza, la junta alquiló una casa vacía para alojar a doce familias que llegaron de otro país. Al mes, alguien pintó en la pared una frase que pedía que se fueran. Yo hacía allí un trabajo de campo y decidí preguntar, casa por casa y sin prisa, qué pensaban los vecinos.',
      'Don Elías me dijo que desde que llegaron hay más robos. Le pregunté si le habían robado. Respondió que no, pero que «esa gente es así». Busqué los datos de la inspección de policía: en los seis meses anteriores hubo catorce denuncias; en los seis siguientes, trece. La afirmación de don Elías no se apoyaba en un hecho. Era un prejuicio: un juicio hecho antes de conocer y aplicado a todo un grupo.',
      'Su vecina, Teresa, pensaba distinto. Ella misma llegó al barrio hace treinta años, desplazada por la violencia, y recuerda que entonces a su familia también la miraban mal. Su experiencia no prueba que los nuevos sean buenos o malos, pero le permite ponerse en su lugar.',
      'El pastor de la iglesia había organizado una colecta. Para él, ayudar es un mandato: en su manera de ver el mundo, el forastero es un enviado. Un comerciante colaboró por otro motivo; calculaba que doce familias son doce clientes. Ambos hicieron lo mismo, movidos por ideas muy diferentes de lo que está bien.',
      'También hablé con Génesis, una de las recién llegadas. Creía que los vecinos no saludaban porque la odiaban. Al contarle que en ese barrio casi nadie saluda antes de las diez, porque todos salen corriendo a trabajar, se rió. También ella había juzgado antes de conocer.',
      'Nadie ve el mundo desde ninguna parte. La edad, la fe, el oficio y lo que cada quien ha vivido forman una cosmovisión, un lente con el que se miran las cosas. El lente no es un defecto: todos lo llevamos. El problema empieza cuando se olvida que está ahí y se confunde con el paisaje.',
    ],
  };
  const l2 = leccion('icf-sc-perspectivas-2', 'Cosmovisiones y prejuicios', guion(
    ['Cosmovisión', 'Es la manera de ver el mundo: fe, oficio, edad, experiencia.'],
    ['Prejuicio', 'Un juicio hecho antes de conocer y aplicado a todo un grupo.'],
    ['Misma acción, otra razón', 'Dos personas pueden ayudar por motivos muy distintos.'],
    ['Comprobar', 'Un prejuicio se detecta al pedir el hecho que lo sostiene.']), [
    x('genero-o-cita', '¿Es un **prejuicio** o una afirmación que se puede **comprobar**?', { doc: MARCHA, rot: ['prejuicio', 'se puede comprobar'],
      ...F(['Esa gente es así', 0, '¿Habla de un hecho o de todo un grupo sin conocerlo?'], ['Hubo trece denuncias en seis meses', 1, '¿Habría un registro para verlo?'], ['Los jóvenes no respetan nada', 0, '¿Habla de un hecho o de todo un grupo?'], ['Llegaron doce familias', 1, '¿Se podría contar?'], ['Los ricos son tacaños', 0, '¿Habla de un hecho o de todo un grupo?']), bien: 'Todo un grupo, sin conocerlo.' },
      'Los prejuicios juzgan a un grupo entero; las denuncias y las familias se pueden contar.', 'Pregunta qué registro o conteo permitiría saber si es cierto.'),
    x('mapa-margen', 'Lleva al margen qué hace cada párrafo. Sobra una nota.', { doc: MARCHA,
      ...F(['presenta el caso', 0, 'Busca qué pasó en el barrio.'], ['muestra un prejuicio y lo contrasta con datos', 1, 'Busca las denuncias.'], ['muestra a quien se pone en el lugar del otro', 2, 'Busca a la vecina desplazada.'], ['compara dos motivos para ayudar', 3, 'Busca al pastor.'], ['muestra un prejuicio de quien llega', 4, 'Busca a Génesis.'], ['define y concluye', 5, 'Busca «cosmovisión».'], ['narra un robo', null, 'Ningún párrafo cuenta un robo.']),
      luz: [[1, 'doce familias'], [2, 'catorce denuncias'], [3, 'ponerse en su lugar'], [4, 'movidos por ideas muy diferentes'], [5, 'juzgado antes de conocer'], [6, 'una cosmovisión']], bien: 'Caso, prejuicio, empatía, motivos, otro prejuicio y concepto.' },
      'La autora va de persona en persona y al final nombra el concepto que las une.', 'Busca a quién se entrevista en cada párrafo.'),
    x('voz-de-la-fuente', 'Ata cada razón para actuar a quien la tiene.', { ayuda: 'Tira un hilo desde cada razón hasta su dueño.', doc: MARCHA, portadas: [['El pastor', 'vecino'], ['El comerciante', 'vecino'], ['Teresa', 'vecina'], ['Don Elías', 'vecino']],
      ...T(['Ayudar es un deber de fe', 0, '¿Quién ve al forastero como un enviado?'], ['Más familias, más ventas', 1, '¿Quién piensa en clientes?'], ['A mí también me pasó', 2, '¿Quién llegó hace treinta años?'], ['Los de afuera traen problemas', 3, '¿Quién habló de robos sin datos?']), bien: 'Fe, negocio, memoria y temor.' },
      'La fe es del pastor, el cálculo del comerciante, el recuerdo de Teresa y el temor de don Elías.', 'Busca qué experiencia o idea mueve a cada persona.'),
    x('descarta-prueba', 'Estas tres opciones son falsas. Ata cada una a la oración que la desmiente.', { doc: MARCHA, nums: [2, 4, 5], pregunta: 'Queda en pie', queda: 'Todos miran con algún lente.',
      ...T(['A don Elías lo habían robado.', 2, 'Busca qué respondió a la pregunta.'], ['El pastor y el comerciante ayudaron por lo mismo.', [8, 9], 'Busca qué los movía.'], ['Solo los vecinos juzgaron antes de conocer.', 13, 'Busca qué se dice de Génesis al final.']), bien: 'Cada opción, su oración.' },
      'A don Elías no lo habían robado, los motivos eran diferentes y Génesis también había juzgado.', 'Lee la oración completa donde aparece cada persona.'),
    x('ajusta-alcance', 'Mueve cada perilla hasta que diga lo mismo que el texto.', { doc: MARCHA, filas: [{ antes: 'Después de la llegada, las denuncias', topes: ['se duplicaron', 'casi no cambiaron', 'desaparecieron'], va: 1 }, { antes: 'Tener una cosmovisión es', topes: ['un defecto', 'un delito', 'algo de todos'], va: 2 }, { antes: 'Un prejuicio se forma', topes: ['antes de conocer', 'después de medir', 'por ley'], va: 0 }], mira: ['Compara catorce y trece.', 'Relee la última parte del párrafo 6.', 'Relee cómo se define en el párrafo 2.'], luz: [[2, 'catorce denuncias; en los seis siguientes, trece'], [6, 'todos lo llevamos'], [2, 'un juicio hecho antes de conocer']], bien: 'Dato, lente y definición.' },
      'De 14 a 13 casi no cambia; todos tienen un lente; el prejuicio es anterior a conocer.', 'Cada perilla tiene su frase exacta en el texto.'),
    x('balanza-tesis', 'Afirmación de don Elías: «desde que llegaron hay más robos». ¿Qué hace cada dato?', { doc: MARCHA, tesis: 'Desde que llegaron hay más robos',
      ...F(['Las denuncias pasaron de 14 a 13.', 1, '¿Hay más o menos?'], ['Se descubrió que muchos robos nuevos no se denunciaron.', 0, '¿Podría haber más de los que se ven?'], ['Una encuesta en el barrio halló menos robos que antes.', 1, '¿Apoya que haya más?'], ['La casa estaba vacía.', 2, '¿Dice algo de los robos?']), bien: 'Un dato nuevo puede obligar a revisar.' },
      'Menos denuncias y menos robos en la encuesta debilitan; robos sin denunciar podrían apoyarla; la casa vacía no pesa.', 'Olvida quién lo dijo: mira si el dato la hace más o menos creíble.'),
    x('tira-referente', 'Ata cada palabra a aquello a lo que apunta.', { doc: MARCHA, texto: '|El lente| no es |un defecto|: |todos| lo llevamos. El problema empieza cuando se olvida que está ahí y se confunde con |el paisaje|.',
      ...T(['el «lo» de «lo llevamos»', 0, 'Pon en su lugar lo que ataste: ¿qué se lleva puesto?'], ['lo que «se olvida que está ahí»', 0, 'Pon en su lugar lo que ataste: ¿qué se olvida?']), bien: 'El lente, las dos veces.' },
      'Lo que todos llevamos y lo que se olvida es lo mismo: el lente con el que se mira.', 'Comprueba si lo que ataste se puede llevar y olvidar.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: MARCHA, lineas: ['Una autora entrevista a un barrio dividido.', 'La frase estaba en la pared.', 'Un prejuicio no se apoya en hechos.', 'La misma acción puede tener motivos distintos.', 'Nadie saluda antes de las diez.', 'Todos miran con un lente y conviene recordarlo.'], ...S([1, 4], { 0: 'Es lo que hace la autora.', 2: 'Es el primer concepto.', 3: 'Es la comparación entre vecinos.', 5: 'Es la conclusión.' }), bien: 'Caso, conceptos y conclusión.' },
      'La pared y la hora del saludo son detalles; lo demás explica prejuicio y cosmovisión.', 'Deja los conceptos y el hilo del caso; quita los detalles.'),
  ]);

  const AGUA = {
    id: 'icf-represa', title: 'El turno del agua',
    ficha: { autor: 'Comité de riego de una vereda', fuente: 'Memoria comunitaria', fecha: 'Mayo de 2026' },
    paras: [
      'Cuando la quebrada baja poca agua, en la vereda El Cedro todos la necesitan al mismo tiempo. Las familias de arriba cultivan fresas; las de abajo crían ganado; en la mitad está la escuela. Durante una sequía, los de arriba cerraron la compuerta para llenar sus tanques, y a los de abajo no les llegó nada en once días.',
      'La primera solución fue de la alcaldía: multar a quien cerrara la compuerta. Nadie la aceptó, ni siquiera quienes pedían mano dura. Los de arriba la sintieron como un castigo por cuidar su cosecha; los de abajo dijeron que una multa no da de beber. Además, no había quién vigilara de noche.',
      'La segunda la propuso un ingeniero: construir un reservorio. Resolvía el problema de fondo, pero costaba más de lo que la vereda reúne en diez años y tardaría dos en estar listo. A los de abajo les pareció bien; a los de arriba, también, siempre que no fuera en sus tierras.',
      'La tercera salió de la escuela. Los estudiantes midieron el caudal durante una semana y dibujaron un horario: de noche, los tanques de arriba; al amanecer, la escuela; de día, los bebederos de abajo. No daba a nadie todo lo que pedía. Daba a cada uno lo que necesitaba en la hora en que lo necesitaba, porque las fresas pueden regarse de noche y las vacas no beben a oscuras.',
      'Aceptaron probarlo quince días. Hubo reclamos: una familia de arriba trabajaba en la ciudad y no podía abrir la llave a las diez. Se cambió con un vecino y todo siguió. El comité, formado por dos personas de cada sector, anotaba los incumplimientos en un cuaderno que cualquiera podía leer.',
      'El reservorio sigue siendo necesario, y la vereda ahorra para él. Pero el turno mostró que una solución no se acepta por ser la mejor en el papel, sino porque quienes deben cumplirla ayudaron a hacerla, ven que es justa y pueden comprobar que los demás también la cumplen.',
    ],
  };
  const l3 = leccion('icf-sc-perspectivas-3', 'Soluciones y quién las acepta', guion(
    ['¿A quién ayuda?', 'Cada solución atiende unos intereses y deja otros por fuera.'],
    ['¿Se puede hacer?', 'Una buena idea puede fallar por costo, por tiempo o porque nadie la vigila.'],
    ['¿La aceptan?', 'Se cumple más lo que se construyó entre todos.'],
    ['Corto y largo plazo', 'Un turno ayuda hoy; un reservorio, dentro de dos años.']), [
    x('mapa-margen', 'Lleva al margen qué hace cada párrafo. Sobra una nota.', { doc: AGUA,
      ...F(['plantea el conflicto', 0, 'Busca lo que pasó en la sequía.'], ['muestra una solución que nadie aceptó', 1, 'Busca la multa.'], ['muestra una buena pero costosa', 2, 'Busca el reservorio.'], ['muestra la que repartió horas', 3, 'Busca a los estudiantes.'], ['cuenta cómo se ajustó', 4, 'Busca los reclamos.'], ['saca la enseñanza', 5, 'Busca por qué se acepta una solución.'], ['describe el sabor de las fresas', null, 'Nadie habla del sabor.']),
      luz: [[1, 'cerraron la compuerta'], [2, 'Nadie la aceptó'], [3, 'costaba más'], [4, 'dibujaron un horario'], [5, 'Hubo reclamos'], [6, 'ayudaron a hacerla']], bien: 'Conflicto, tres soluciones, ajuste y enseñanza.' },
      'El texto presenta el conflicto, prueba tres salidas, cuenta el ajuste y explica por qué una funcionó.', 'Busca «primera», «segunda» y «tercera» en los comienzos.'),
    x('genero-o-cita', '¿La solución se queda corta por **viabilidad** o por **falta de acuerdo**?', { doc: AGUA, rot: ['no es viable aún', 'no hay acuerdo'],
      ...F(['Cuesta lo de diez años', 0, '¿Falta dinero o falta que la acepten?'], ['La sienten como un castigo', 1, '¿Falta dinero o falta que la acepten?'], ['Tardaría dos años', 0, '¿Falta tiempo o falta que la acepten?'], ['No quieren que sea en sus tierras', 1, '¿Falta tiempo o falta que la acepten?']), bien: 'Poder hacerla y querer cumplirla.' },
      'El costo y la demora son de viabilidad; el castigo y las tierras, de acuerdo.', 'Pregunta si con más dinero o tiempo se resolvería.'),
    x('pinta-tipos', 'Pinta cada efecto con la dimensión que toca.', { doc: AGUA, plumas: ['económica', 'ambiental', 'social'],
      ...P(['Se pierde la cosecha de fresas.', 0, '¿Toca el dinero, la naturaleza o la convivencia?'], ['La quebrada se seca aguas abajo.', 1, '¿Toca el dinero, la naturaleza o la convivencia?'], ['Dos sectores dejan de hablarse.', 2, '¿Toca el dinero, la naturaleza o la convivencia?'], ['Construir vale lo de diez años.', 0, '¿Toca el dinero, la naturaleza o la convivencia?'], ['El comité reúne a los dos lados.', 2, '¿Toca el dinero, la naturaleza o la convivencia?']), bien: 'Un conflicto tiene varias dimensiones.' },
      'La cosecha y el costo son económicos, la quebrada es ambiental y el trato entre sectores, social.', 'Di qué se gana o se pierde: plata, naturaleza o relaciones.'),
    x('pasos-del-proceso', 'Ordena lo que pasó en El Cedro. El primer paso está en su puesto.', { que: 'lo que pasó', de: 'Del cierre al turno', fija: 1, ini: [0, 3, 1, 4, 2], tiras: ['Cerraron la compuerta.', 'La alcaldía propuso multas.', 'Un ingeniero propuso un reservorio.', 'Los estudiantes propusieron turnos.', 'Se ajustaron los turnos tras los reclamos.'], mira: ['', 'Fue la reacción inicial de la autoridad.', 'Llegó después de una idea que nadie aceptó.', 'Salió de la escuela, después de otras dos.', 'Se ajusta lo que ya se está probando.'], bien: 'Cierre, multa, reservorio, turnos y ajuste.' },
      'Tras el cierre vienen tres propuestas en orden y, al probar la última, sus ajustes.', 'Guíate por «primera», «segunda» y «tercera».'),
    x('balanza-tesis', 'Tesis: el horario fue una solución justa. ¿Qué hace cada dato?', { doc: AGUA, tesis: 'El horario fue una solución justa',
      ...F(['Cada sector recibe en la hora que necesita.', 0, '¿Atiende las necesidades de todos?'], ['El cuaderno lo puede leer cualquiera.', 0, '¿Permite comprobar que todos cumplen?'], ['El comité lo formaban solo los de arriba.', 1, 'Si fuera cierto, ¿estarían todos representados?'], ['Se midió durante una semana.', 2, '¿Medir un tiempo lo hace más o menos justo?']), bien: 'Necesidad, control y representación.' },
      'Atender necesidades y poder comprobar apoyan; un comité de un solo lado debilitaría; la semana no decide la justicia.', 'Piensa en lo que haría que un grupo se sintiera excluido.'),
    x('sella-parrafo', '«El horario funcionó por todo esto, **EXCEPTO**:» Ata cada opción.', { doc: AGUA,
      ...T(['Las fresas pueden regarse de noche', 3, 'Busca por qué servía esa hora.'], ['Se permitió cambiar turnos', 4, 'Busca qué hizo la familia de la ciudad.'], ['Quienes lo cumplían ayudaron a hacerlo', 5, 'Busca por qué se acepta una solución.'], ['Había multas altas', 6, 'Las multas se nombran: ¿se aplicaron en el horario?']),
      luz: [[4, 'las fresas pueden regarse de noche'], [5, 'Se cambió con un vecino'], [6, 'ayudaron a hacerla']], bien: 'Las multas fueron de otra propuesta.' },
      'Las multas se propusieron y nadie las aceptó; las otras tres razones están en los párrafos 4, 5 y 6.', 'Mira de qué propuesta habla el texto cuando nombra cada cosa.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: AGUA, nums: [3, 6], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['El reservorio tardaría dos años.', 0, 'Léela junto al párrafo 3.'], ['El turno no reemplaza del todo al reservorio.', 1, '¿Por qué la vereda sigue ahorrando?'], ['Cada quien quería la obra lejos de lo suyo.', 2, '¿Eso se dice de todos o solo de los de arriba?'], ['El reservorio sigue siendo necesario.', 0, 'Léela junto al comienzo del párrafo 6.']),
      luz: [[3, 'tardaría dos'], [6, 'sigue siendo necesario']], bien: 'De un sector no se concluye sobre todos.' },
      'Los dos años y la necesidad están escritos; que el turno no baste se deduce; «cada quien» generaliza lo de un sector.', 'Cuidado con palabras como «cada quien» y «todos».'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: AGUA, lineas: ['Una sequía enfrentó a dos sectores.', 'La escuela está en la mitad.', 'La multa no se aceptó y el reservorio costaba mucho.', 'Un horario repartió el agua según la necesidad.', 'Faltó agua once días.', 'Se cumple lo que se construye entre todos.'], ...S([1, 4], { 0: 'Es el conflicto.', 2: 'Son las soluciones que no bastaron.', 3: 'Es la que funcionó.', 5: 'Es la enseñanza.' }), bien: 'Conflicto, intentos, solución y enseñanza.' },
      'La ubicación y los días son detalles; lo demás explica por qué una solución se acepta.', 'Deja lo que ayudaría a resolver otro conflicto.'),
  ]);

  const MERCADO = {
    id: 'icf-plazuela', title: 'La plazuela de las ventas',
    paras: [
      'En la plazuela San Roque trabajan unos noventa vendedores informales. La alcaldía quiere recuperar el espacio para instalar juegos y árboles, y les ofrece trasladarse a un centro comercial popular a ocho cuadras. El anuncio abrió una discusión que ya lleva cuatro meses.',
      'Los vendedores más antiguos rechazan el traslado. Dicen que sus clientes son los pasajeros del paradero y que nadie camina ocho cuadras por un jugo. Los más jóvenes están dispuestos a irse si les garantizan seis meses de arriendo gratis. Las madres del sector quieren los juegos, pero compran a diario en los puestos y temen que los precios suban.',
      'Los comerciantes con local apoyan la recuperación. Argumentan que pagan impuestos y que compiten con quien no los paga. Una líder de los vendedores les respondió que pagar no los hace dueños de la calle y que la informalidad no se escoge por gusto: se cae en ella cuando no hay otro empleo.',
      'Un concejal afirmó en la radio que «los vendedores son los culpables de los atracos». La Policía aclaró que las denuncias han bajado desde que el paradero tiene luz, hace un año, y que no hay registro de vendedores capturados por robo en el sector.',
      'La universidad presentó un estudio con tres alternativas. Trasladar a todos en un mes cuesta menos, pero en otras dos ciudades la mitad volvió a la calle antes del año. Dejar a la mitad, con puestos ordenados y horarios, libera espacio para los juegos. No hacer nada aplaza el problema y aumenta el desorden.',
      'La alcaldía citó una mesa con todos los sectores. La primera sesión terminó en gritos. En la segunda, una moderadora pidió que nadie dijera qué quería, sino para qué lo quería. Escribieron las respuestas en un tablero: trabajar, jugar sin peligro, caminar, vender lo mismo, respetar las reglas. Alguien notó que ninguna era contraria a las otras.',
    ],
  };
  const Q = preg(MERCADO, 'sociales');
  return mundo('icf-sc-perspectivas', 'Perspectivas e Intereses', 'sociales', [l1, l2, l3], [
    ['icf-sc-perspectivas-1', 'Dentro de un mismo grupo puede haber intereses distintos.', Q('Sobre los vendedores, del texto se concluye que:', ['Todos rechazan el traslado', 'Todos quieren irse ya', 'No tienen una sola postura frente al traslado', 'Prefieren pagar impuestos'], 2, 'Los antiguos lo rechazan y los jóvenes lo aceptarían con condiciones.', 'Compara a los antiguos con los jóvenes.')],
    ['icf-sc-perspectivas-1', 'La posición es lo que se pide; el interés, para qué.', Q('La moderadora logró avanzar porque pidió hablar de:', ['Los intereses, en lugar de las posiciones', 'Los precios, en lugar de los juegos', 'La ley, en lugar de la convivencia', 'El pasado, en lugar del futuro'], 0, 'Pidió decir «para qué», no «qué»: los intereses podían convivir.', 'Distingue entre qué se quiere y para qué.')],
    ['icf-sc-perspectivas-2', 'Un prejuicio se detecta al pedir el hecho que lo sostiene.', Q('La frase del concejal expresa un prejuicio porque:', ['La dijo en la radio', 'Culpa a todo un grupo sin un hecho que lo respalde', 'Habla de la plazuela', 'Contradice al alcalde'], 1, 'Generaliza a todos los vendedores, y la Policía no tiene registro que lo apoye.', 'Busca qué datos aclaró la Policía.')],
    ['icf-sc-perspectivas-2', 'La experiencia y el oficio influyen en lo que cada quien considera justo.', Q('Los comerciantes con local y la líder de los vendedores discrepan principalmente sobre:', ['El color de los juegos', 'La cantidad de pasajeros', 'La luz del paradero', 'Qué es justo en el uso de la calle y por qué existe la informalidad'], 3, 'Unos apelan a los impuestos; la otra, a que la calle es de todos y a la falta de empleo.', 'Lee las razones que da cada uno en el párrafo 3.')],
    ['icf-sc-perspectivas-3', 'Una solución se evalúa por sus efectos, no solo por su costo.', Q('Según el estudio, el principal riesgo de trasladar a todos en un mes es que:', ['Cueste más que las otras', 'Muchos vuelvan a la calle', 'No haya árboles', 'Aumente la luz'], 1, 'Cuesta menos, pero en otras ciudades la mitad regresó antes del año.', 'Busca el «pero» del párrafo 5.')],
    ['icf-sc-perspectivas-3', 'Una solución que reúne intereses tiene más probabilidad de aceptarse.', Q('La alternativa que atiende más intereses a la vez es:', ['Trasladar a todos', 'No hacer nada', 'Dejar a la mitad con orden y horarios, y abrir espacio para juegos', 'Cerrar el paradero'], 2, 'Combina venta ordenada y juegos, aunque habría que resolver qué pasa con la otra mitad; trasladar a todos hace que muchos regresen y no hacer nada aplaza el problema.', 'Compara cada alternativa con la lista del tablero.')],
  ]);
})());
;
//#archivo js/courses/preicfes-sc-fuentes.js
// Preicfes · Sociales y Ciudadanas · mundo 4 «Fuentes y Argumentos» (spec 2026-11-25-preicfes-estructura). Fuentes inventadas para Zuka.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, F, T, P, S, preg, guion } = ICF;

  const CARTA = {
    id: 'icf-carta-tren', title: 'Una carta, un mapa y un recibo',
    ficha: { autor: 'Taller de historia local', fuente: 'Cuaderno de una casa de la cultura', fecha: 'Marzo de 2026' },
    paras: [
      'En el desván de una casa de Puerto Sereno apareció una caja con tres papeles. El primero es una carta de 1926 en la que Clementina Rojas le cuenta a su hermana la llegada del tren: «Trajeron música y discursos. El gobernador dijo que desde hoy seremos ricos. Yo vi bajar a los peones por el lado donde no había música». El segundo es un mapa de la compañía del ferrocarril. El tercero, un recibo por la venta de un lote.',
      'Los tres son fuentes primarias: se hicieron en la época de los hechos, por gente que los vivió. Un libro escrito hoy sobre ese tren sería una fuente secundaria, porque estudia el pasado a partir de otras fuentes. Que una fuente sea primaria no la vuelve verdadera; la vuelve cercana. Clementina estuvo allí, pero miró desde un lugar.',
      'Para leerla hay que ponerla en su contexto. En aquellos años, el país recibió una indemnización por la pérdida de Panamá y muchos préstamos de bancos extranjeros. Con ese dinero se construyeron vías férreas y puertos para sacar el café. Los discursos de riqueza no eran una ocurrencia del gobernador: los repetían los periódicos de medio país.',
      'También hay que preguntar quién escribe, para quién y con qué fin. Clementina le escribe a su hermana, en privado; no tiene que quedar bien con nadie. El mapa, en cambio, lo hizo la compañía para atraer compradores: dibuja calles que nunca existieron. El recibo no opina. Solo dice que un campesino vendió por doce pesos un lote que, según otro papel, la compañía revendió por noventa al año siguiente.',
      'Ninguno de los tres cuenta la historia completa. La carta muestra que no todos celebraron; el mapa, lo que se prometía; el recibo, quién ganó. Juntos dicen más que cada uno por separado, y además se corrigen: los discursos prometen riqueza para todos y el recibo muestra quién se quedó con ella.',
      'La caja no tiene la voz de los peones. No sabían escribir o nadie guardó lo que escribieron. Ese silencio también es un dato. Un buen lector de fuentes no solo pregunta qué dicen los papeles, sino quién falta en ellos.',
    ],
  };
  const l1 = leccion('icf-sc-fuentes-1', 'Leer una fuente en su contexto', guion(
    ['Primaria o secundaria', 'Primaria: de la época, de quien lo vivió. Secundaria: un estudio posterior.'],
    ['Quién, para quién, para qué', 'Una carta privada y un aviso comercial no se leen igual.'],
    ['El contexto', 'Qué pasaba entonces en la economía, la política o la cultura.'],
    ['El silencio', 'También importa quién no aparece.']), [
    x('genero-o-cita', '¿Es fuente **primaria** o **secundaria** sobre el tren de 1926?', { doc: CARTA, rot: ['primaria', 'secundaria'],
      ...F(['La carta de Clementina', 0, '¿Es de la época y de quien lo vivió?'], ['Un libro de historia escrito hoy', 1, '¿Es de la época o la estudia después?'], ['El mapa de la compañía', 0, '¿Es de la época?'], ['Un documental de este año', 1, '¿Es de la época o la estudia después?'], ['El recibo del lote', 0, '¿Es de la época?']), bien: 'De la época o sobre la época.' },
      'La carta, el mapa y el recibo son de entonces; el libro y el documental estudian ese pasado.', 'Pregunta cuándo se hizo y si quien la hizo estuvo allí.'),
    x('mapa-margen', 'Lleva al margen qué hace cada párrafo. Sobra una nota.', { doc: CARTA,
      ...F(['presenta los tres papeles', 0, 'Busca la caja.'], ['define los tipos de fuente', 1, 'Busca «primarias» y «secundaria».'], ['da el contexto de la época', 2, 'Busca los préstamos.'], ['pregunta quién y para qué', 3, 'Busca con qué fin se hicieron.'], ['compara lo que aporta cada una', 4, 'Busca «juntos dicen más».'], ['señala quién falta', 5, 'Busca el silencio.'], ['describe un viaje en tren', null, 'Nadie cuenta un viaje.']),
      luz: [[1, 'una caja con tres papeles'], [2, 'fuentes primarias'], [3, 'ponerla en su contexto'], [4, 'quién escribe'], [5, 'Juntos dicen más'], [6, 'Ese silencio']], bien: 'Papeles, tipos, contexto, propósito, comparación y silencio.' },
      'El texto enseña a leer una fuente paso a paso, con tres papeles de ejemplo.', 'Lee el comienzo de cada párrafo y di qué pregunta responde.'),
    x('voz-de-la-fuente', 'Ata cada propósito a su fuente.', { ayuda: 'Tira un hilo desde cada propósito hasta su fuente.', doc: CARTA, portadas: [['La carta', 'fuente'], ['El mapa', 'fuente'], ['El recibo', 'fuente'], ['Un libro actual', 'fuente']],
      ...T(['contarle algo a alguien querido', 0, '¿Cuál es privada?'], ['atraer compradores', 1, '¿Cuál dibuja calles que no existieron?'], ['dejar constancia de una venta', 2, '¿Cuál no opina?'], ['explicar el pasado con otras fuentes', 3, '¿Cuál se hace mucho después?']), bien: 'Contar, vender, constar y explicar.' },
      'La carta cuenta en privado, el mapa vende, el recibo deja constancia y el libro explica.', 'Pregunta qué ganaba cada autor con su documento.'),
    x('descarta-prueba', 'Estas tres opciones son falsas. Ata cada una a la oración que la desmiente.', { doc: CARTA, nums: [2, 4, 5], pregunta: 'Queda en pie', queda: 'Las fuentes se corrigen unas a otras.',
      ...T(['Toda fuente primaria es verdadera.', 2, 'Busca qué la vuelve ser primaria.'], ['El mapa muestra las calles reales.', 6, 'Busca qué dibuja la compañía.'], ['Con la carta basta para saberlo todo.', [9, 11], 'Busca si alguno cuenta la historia completa.']), bien: 'Cercana no es verdadera.' },
      'Ser primaria la vuelve cercana, el mapa dibuja calles que no existieron y ninguno cuenta todo.', 'Saca la palabra clave: verdadera, calles, todo.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: CARTA, nums: [1, 4], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['El lote se vendió por doce pesos.', 0, 'Léela junto a lo que dice el recibo.'], ['La compañía ganó mucho con la reventa.', 1, 'Compara doce con noventa.'], ['Clementina desconfiaba de los discursos.', 1, '¿Qué vio ella mientras sonaba la música?'], ['Los peones hicieron una huelga.', 2, '¿Alguna oración la nombra?']),
      luz: [[4, 'vendió por doce pesos'], [1, 'por el lado donde no había música']], bien: 'Una imagen puede ser una crítica.' },
      'Los doce pesos están escritos; la ganancia y la desconfianza se deducen; la huelga no aparece.', 'Compara los números y piensa qué contrasta la carta.'),
    x('comprueba-apuesta', 'Subraya en el párrafo 3 la oración que explica que esos discursos eran **propios de la época**, no solo del gobernador.', { doc: CARTA, nums: [3], apuesta: 'La idea de riqueza circulaba en todo el país.', ...S(['3.3'], { '3.0': 'Dice qué hay que hacer con la fuente.', '3.1': 'Da el origen del dinero.', '3.2': 'Dice en qué se gastó el dinero.' }), bien: 'Eso es poner una fuente en contexto.' },
      'La última oración dice que los repetían los periódicos de medio país.', 'Busca la oración que compara al gobernador con otros.'),
    x('tira-referente', 'Ata cada palabra a aquello a lo que apunta.', { doc: CARTA, texto: '|La carta| se escribió en privado y |el mapa|, para vender. Este dibuja calles que no existieron; aquella no tiene que quedar bien con |nadie|.',
      ...T(['«Este»', 1, 'Pon en su lugar lo que ataste: ¿qué dibuja calles?'], ['«aquella»', 0, 'Pon en su lugar lo que ataste: ¿cuál es privada?']), bien: 'Este, el cercano; aquella, la lejana.' },
      'El que dibuja es el mapa; la que no tiene que quedar bien es la carta.', 'Comprueba con lo que cada documento hace.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: CARTA, lineas: ['Una fuente primaria es cercana, no siempre verdadera.', 'La caja estaba en un desván.', 'Hay que preguntar quién, para quién y para qué.', 'El contexto ayuda a entenderla.', 'La hermana recibió la carta.', 'También importa quién no aparece.'], ...S([1, 4], { 0: 'Es la idea sobre el tipo de fuente.', 2: 'Es la pregunta por el propósito.', 3: 'Es el contexto.', 5: 'Es el silencio.' }), bien: 'Tipo, propósito, contexto y silencio.' },
      'El desván y la hermana son del caso; lo demás sirve para leer cualquier fuente.', 'Deja lo que usarías para leer otro documento.'),
  ]);

  const CIFRA = {
    id: 'icf-cifras-colegio', title: '¿Subió o bajó la violencia?',
    ficha: { autor: 'Equipo de periodismo de datos', fuente: 'Portal de verificación', fecha: 'Abril de 2026' },
    paras: [
      'Dos candidatos a la alcaldía de una misma ciudad publicaron, el mismo día, dos frases opuestas. «Los robos bajaron 20 %», dijo uno. «La inseguridad está peor que nunca», dijo la otra. Ambos citaron una fuente. Ninguno mintió en el dato que citó. ¿Cómo es posible?',
      'El primero usó las denuncias que recibe la Policía: pasaron de 5 000 a 4 000 en un año. Es una fuente oficial, completa y fácil de comparar. Pero solo cuenta lo que se denuncia. Ese año cerraron dos estaciones y denunciar por internet exigía llenar once páginas. Puede que hubiera menos robos; puede que hubiera menos denuncias. Con esa fuente sola es imposible distinguir una cosa de la otra.',
      'La segunda usó una encuesta: siete de cada diez personas dijeron sentirse inseguras. Las encuestas captan lo que no se denuncia, pero preguntan por una sensación, y la sensación cambia con las noticias. Además, esta se hizo por teléfono fijo, un aparato que ya casi solo conservan los mayores. Nadie preguntó a los jóvenes, que usan el transporte de noche, ni a quienes viven en arriendo.',
      'Una tercera fuente, menos citada, ayuda a decidir: las atenciones por heridas en robos en los hospitales. No dependen de que alguien quiera denunciar ni de cómo se sienta. Subieron 4 %. No sirven para contar robos sin heridos, que son la mayoría, pero indican que una caída del 20 % es poco probable.',
      'De esto no se concluye que las cifras no sirvan. Se concluye que cada fuente prueba unas cosas y no otras. Las denuncias prueban cuánto se denuncia; la encuesta, cómo se siente un grupo; los hospitales, los robos con heridos. Usar una para afirmar lo que no mide es un argumento débil, aunque el número sea exacto.',
      'Lo honesto habría sido decir: «Se denuncia menos, la gente se siente insegura y los robos con heridos subieron un poco; no sabemos si hubo más o menos robos». No cabe en un afiche. Pero gobernar no es hacer afiches, y votar bien exige preguntar de dónde sale cada número.',
    ],
  };
  const l2 = leccion('icf-sc-fuentes-2', 'Qué prueba y qué no una fuente', guion(
    ['Cada fuente mide algo', 'Las denuncias miden lo denunciado; una encuesta, lo que la gente dice.'],
    ['Límites', 'Toda fuente deja algo por fuera: hay que decirlo.'],
    ['Comparar', 'Dos fuentes independientes que coinciden pesan más.'],
    ['No decir de más', 'Un dato exacto puede sostener una conclusión equivocada.']), [
    x('voz-de-la-fuente', 'Ata cada cosa a la fuente que la puede probar.', { ayuda: 'Tira un hilo desde cada cosa hasta su fuente.', doc: CIFRA, portadas: [['Denuncias', 'fuente'], ['Encuesta', 'fuente'], ['Hospitales', 'fuente']],
      ...T(['Cuánta gente acudió a la Policía', 0, '¿Cuál cuenta lo que se reporta?'], ['Cuánta gente dice sentirse insegura', 1, '¿Cuál pregunta por una sensación?'], ['Cuántos robos dejaron heridos', 2, '¿Cuál atiende heridas?']), bien: 'Reportar, sentir y atender.' },
      'La Policía cuenta denuncias, la encuesta sensaciones y los hospitales, heridos.', 'Pregunta qué cosas se cuentan en cada lugar.'),
    x('genero-o-cita', '¿La conclusión **sale** de su fuente o **dice de más**?', { doc: CIFRA, rot: ['sale de la fuente', 'dice de más'],
      ...F(['Se recibieron 1 000 denuncias menos', 0, '¿Es justo lo que se contó?'], ['Hubo 20 % menos robos', 1, '¿Las denuncias cuentan todos los robos?'], ['Siete de cada diez encuestados se sienten inseguros', 0, '¿Es justo lo que se preguntó?'], ['La ciudad es más peligrosa que nunca', 1, '¿La encuesta compara con todos los años?']), bien: 'Contar no es lo mismo que concluir.' },
      'Las denuncias y las respuestas se contaron; los robos totales y el «nunca» van más allá.', 'Compara cada conclusión con lo que la fuente mide de verdad.'),
    x('donde-mirar', 'Lleva cada pregunta al párrafo donde la buscarías.', { doc: CIFRA,
      ...F(['¿Por qué pudo bajar la cifra de denuncias?', 1, 'Busca el comienzo que nombra a la Policía.'], ['¿A quiénes se llamó en la encuesta?', 2, 'Busca el comienzo que nombra la encuesta.'], ['¿Qué habría sido honesto decir?', 5, 'Busca el comienzo que habla de honestidad.']),
      luz: [[2, 'cerraron dos estaciones'], [3, 'por teléfono fijo'], [6, 'Lo honesto habría sido']], bien: 'Policía, encuesta y honestidad.' },
      'Las denuncias están en el 2, la encuesta en el 3 y lo honesto en el 6.', 'Busca en los comienzos la fuente o la palabra clave.'),
    x('balanza-tesis', 'Tesis: «los robos bajaron 20 %». ¿Qué hace cada dato?', { doc: CIFRA, tesis: 'Los robos bajaron 20 %',
      ...F(['Las denuncias bajaron de 5 000 a 4 000.', 0, '¿La apoya o la pone en duda?'], ['Cerraron dos estaciones donde se denunciaba.', 1, '¿Podría explicar la baja de otra manera?'], ['Las heridas por robo subieron 4 %.', 1, '¿Va en la misma dirección que la tesis?'], ['El afiche era amarillo.', 2, '¿Eso mide cuántos robos hubo?']), bien: 'Otra explicación y otra fuente la debilitan.' },
      'Las denuncias la apoyan; el cierre ofrece otra causa y los hospitales van al contrario; el afiche no pesa.', 'Supón cierto cada dato: ¿creerías más o menos en la caída?'),
    x('ajusta-alcance', 'Mueve cada perilla hasta que diga lo mismo que el texto.', { doc: CIFRA, filas: [{ antes: 'Los candidatos, en el dato que citaron,', topes: ['mintieron', 'no mintieron', 'copiaron mal'], va: 1 }, { antes: 'Los hospitales cuentan', topes: ['todos los robos', 'ningún robo', 'robos con heridos'], va: 2 }, { antes: 'De los robos totales', topes: ['no se sabe', 'bajaron', 'subieron'], va: 0 }], mira: ['Relee el final del párrafo 1.', 'Relee para qué no sirven en el párrafo 4.', 'Relee la frase honesta del párrafo 6.'], luz: [[1, 'Ninguno mintió'], [5, 'los robos con heridos'], [6, 'no sabemos si hubo más o menos robos']], bien: 'Dato exacto, conclusión dudosa.' },
      'Ninguno mintió en el dato, los hospitales cuentan robos con heridos y del total no se sabe.', 'Busca la oración exacta que pone el límite.'),
    x('pinta-tipos', 'Pinta cada límite con su fuente.', { doc: CIFRA, plumas: ['denuncias', 'encuesta', 'hospitales'],
      ...P(['Deja por fuera lo que nadie reporta.', 0, '¿A cuál le falta lo que no se cuenta a la Policía?'], ['Depende de cómo se siente la gente.', 1, '¿A cuál la mueven las noticias?'], ['No ve los robos sin golpes.', 2, '¿A cuál llegan solo los lastimados?'], ['Llamó casi solo a personas mayores.', 1, '¿Cuál usó teléfono fijo?'], ['Baja si denunciar se vuelve difícil.', 0, '¿Cuál depende de un trámite?']), bien: 'Toda fuente tiene su límite.' },
      'Lo no reportado y el trámite limitan las denuncias; la sensación y el teléfono, la encuesta; los golpes, los hospitales.', 'Pregunta qué casos se le escapan a cada fuente.'),
    x('bisagras', 'Pon en cada hueco la palabra que une. Sobran dos.', { doc: CIFRA, pares: [['Es una fuente oficial y completa.', 'solo cuenta lo que se denuncia.'], ['No dependen de que alguien denuncie;', 'sirven para comparar.'], ['La sensación cambia', 'las noticias la mueven.']],
      ...F(['Pero', 0, 'Limita: ¿dónde se reconoce algo y luego se le pone un tope?'], ['por eso', 1, 'Trae el resultado: ¿dónde lo segundo sale de lo primero?'], ['porque', 2, 'Trae la causa: ¿dónde lo segundo explica lo primero?'], ['Es decir,', null, 'Repetiría lo mismo: ninguna pareja repite.'], ['para que', null, 'Anunciaría un propósito: aquí nadie lo busca.']), bien: 'Tope, resultado y causa.' },
      'A la fuente se le pone un tope, su independencia trae una utilidad y las noticias explican la sensación.', 'Di qué hace la segunda idea: limita, resulta o explica.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: CIFRA, lineas: ['Dos candidatos usan datos ciertos para decir lo contrario.', 'Había once páginas.', 'Cada fuente mide una cosa y deja otra por fuera.', 'Comparar fuentes ayuda a decidir.', 'El teléfono era fijo.', 'Concluir más de lo que se mide es un argumento débil.'], ...S([1, 4], { 0: 'Es el problema.', 2: 'Es la idea central.', 3: 'Es lo que hace la tercera fuente.', 5: 'Es la conclusión.' }), bien: 'Problema, idea, comparación y conclusión.' },
      'Las páginas y el teléfono son detalles; lo demás sirve para evaluar cualquier cifra.', 'Deja lo que ayudaría a revisar otra noticia.'),
  ]);

  const DISCURSO = {
    id: 'icf-dibujo', title: 'El dibujo del balcón',
    ficha: { autor: 'Curso de medios y sociedad', fuente: 'Guía de lectura crítica de imágenes', fecha: 'Mayo de 2026' },
    paras: [
      'La caricatura apareció en un periódico regional el día en que el gobierno anunció que bajaría el precio de la gasolina. En ella, un funcionario sonriente lanza desde un balcón un billete diminuto atado a un globo. Abajo, una multitud salta para alcanzarlo. Detrás del balcón se ve una habitación llena de bolsas marcadas con la palabra «impuestos». Al pie dice: «¡Cójanlo entre todos!».',
      'Una caricatura es un argumento con dibujos. No busca informar, sino hacer ver. Para eso exagera: el billete no es pequeño, es ridículo; la multitud no es grande, es inmensa. Con esa desproporción, el dibujante opina que el alivio es mínimo frente a lo que la gente paga.',
      'También usa símbolos. El balcón es el poder, que está arriba y lejos. El globo recuerda las promesas, que se inflan y se van. La frase es irónica: suena generosa y dice lo contrario. Quien no conozca el anuncio sobre la gasolina verá una escena graciosa, pero no entenderá de qué se ríe: sin contexto no hay caricatura.',
      'Ese mismo día, el funcionario pronunció un discurso. Dijo: «Hoy empieza una nueva era. Los que nos critican son los de siempre, los que nunca han hecho nada por este país. El pueblo sabe quién está con él». El discurso también es un argumento, aunque no tenga dibujos. Promete una era, divide el mundo entre «los de siempre» y «el pueblo», y en lugar de responder a una crítica descalifica a quienes la hacen.',
      'Ni la caricatura ni el discurso son neutrales, y no tienen por qué serlo. La pregunta no es si opinan, sino cómo. El dibujante exagera un dato que se puede revisar: cuánto baja el precio y cuánto se paga en impuestos. El funcionario no da ninguno. Uno invita a comparar; el otro, a escoger un bando.',
      'Leer imágenes y discursos exige las mismas preguntas: ¿qué muestra?, ¿qué exagera?, ¿a quién deja mal parado?, ¿qué tendría que ser cierto para que tenga razón? Quien las hace no deja de reírse ni de emocionarse. Solo lo hace sabiendo por qué.',
    ],
  };
  const l3 = leccion('icf-sc-fuentes-3', 'Caricaturas y discursos', guion(
    ['Exagerar para opinar', 'Una caricatura agranda o encoge lo que quiere criticar.'],
    ['Símbolos', 'Un balcón puede ser el poder; un globo, una promesa.'],
    ['Ironía', 'Dice una cosa para que se entienda la contraria.'],
    ['Discursos', 'Mira qué promete, a quién divide y si responde con razones o ataca a la persona.']), [
    x('voz-de-la-fuente', 'Ata cada idea al elemento que la representa.', { ayuda: 'Tira un hilo desde cada idea hasta el elemento del dibujo.', doc: DISCURSO, portadas: [['El balcón', 'elemento'], ['El globo', 'elemento'], ['El billete diminuto', 'elemento'], ['Las bolsas', 'elemento']],
      ...T(['el poder, lejos de la gente', 0, '¿Qué está arriba?'], ['las promesas que se van', 1, '¿Qué se infla?'], ['un alivio mínimo', 2, '¿Qué es ridículamente pequeño?'], ['lo que la gente paga', 3, '¿Qué está detrás y marcado?']), bien: 'Cada objeto opina.' },
      'El balcón es el poder, el globo la promesa, el billete el alivio y las bolsas, los impuestos.', 'Pregunta qué tiene de particular cada objeto: su lugar, su tamaño o su rótulo.'),
    x('mapa-margen', 'Lleva al margen qué hace cada párrafo. Sobra una nota.', { doc: DISCURSO,
      ...F(['describe el dibujo', 0, 'Busca lo que se ve.'], ['explica la exageración', 1, 'Busca la desproporción.'], ['explica símbolos e ironía', 2, 'Busca el globo y la frase.'], ['analiza un discurso', 3, 'Busca lo que dijo el funcionario.'], ['compara los dos', 4, 'Busca «Ni… ni…».'], ['deja preguntas para leer', 5, 'Busca los signos de interrogación.'], ['cuenta la vida del dibujante', null, 'No se cuenta su vida.']),
      luz: [[1, 'un funcionario sonriente'], [2, 'exagera'], [3, 'usa símbolos'], [4, 'pronunció un discurso'], [5, 'Ni la caricatura ni el discurso'], [6, '¿qué exagera?']], bien: 'Describir, exagerar, simbolizar, analizar, comparar y preguntar.' },
      'El texto describe el dibujo, explica sus recursos, analiza el discurso, los compara y deja preguntas.', 'Di qué hace cada párrafo con el dibujo o el discurso.'),
    x('genero-o-cita', 'Si un discurso dijera esto, ¿**daría razones** o **descalificaría** a alguien?', { doc: DISCURSO, rot: ['da razones', 'descalifica'],
      ...F(['Los que critican son los de siempre', 1, '¿Responde a la crítica o habla de quien la hace?'], ['El precio baja doscientos pesos por galón', 0, '¿Da un dato o habla de alguien?'], ['Nunca han hecho nada por el país', 1, '¿Responde a la crítica o habla de quien la hace?'], ['El costo se cubrirá con otro ahorro', 0, '¿Explica algo o habla de alguien?']), bien: 'Contestar la idea o atacar a quien la dice.' },
      'El precio y el costo son razones; «los de siempre» y «nunca han hecho nada» atacan a las personas.', 'Pregunta si la frase habla del tema o de quien opina.'),
    x('pinta-tipos', 'Pinta cada parte con el recurso que usa.', { doc: DISCURSO, plumas: ['exageración', 'símbolo', 'ironía'],
      ...P(['Una multitud inmensa tras un billete.', 0, '¿Agranda, representa otra cosa o dice lo contrario?'], ['Un globo que se va por el aire.', 1, '¿Agranda, representa otra cosa o dice lo contrario?'], ['«¡Cójanlo entre todos!»', 2, '¿Agranda, representa otra cosa o dice lo contrario?'], ['Un balcón muy arriba.', 1, '¿Agranda, representa otra cosa o dice lo contrario?']), bien: 'Tamaño, objeto y frase.' },
      'La multitud exagera, el globo y el balcón simbolizan y la frase generosa es irónica.', 'Mira si cambia el tamaño, si el objeto significa algo más o si la frase se burla.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: DISCURSO, nums: [3, 5], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['Sin contexto no se entiende la caricatura.', 0, 'Léela junto al final del párrafo 3.'], ['El discurso no ayuda a saber si el alivio es suficiente.', 1, '¿Qué datos da, según la comparación?'], ['El dibujante fue despedido.', 2, '¿Se dice qué pasó con él?'], ['Con las cifras de la gasolina se sabría si la caricatura es justa.', 1, '¿Qué se puede revisar de ella?']),
      luz: [[3, 'sin contexto no hay caricatura'], [5, 'un dato que se puede revisar'], [5, 'El funcionario no da ninguno']], bien: 'Opinar con algo que se pueda revisar.' },
      'El contexto está escrito; lo que aclaran las cifras y lo que le falta al discurso se deducen; el despido se inventa.', 'Junta lo que se dice de cada uno en el párrafo 5.'),
    x('comprueba-apuesta', 'Subraya en el párrafo 2 la oración que dice **qué opina** el dibujante.', { doc: DISCURSO, nums: [2], apuesta: 'El alivio es muy poco frente a lo que se paga.', ...S(['2.3'], { '2.0': 'Define qué es una caricatura.', '2.1': 'Dice qué busca una caricatura.', '2.2': 'Muestra cómo exagera.' }), bien: 'La desproporción opina.' },
      'La última oración une la desproporción con la opinión: el alivio es mínimo.', 'Busca la oración que pasa de lo que se ve a lo que piensa el autor.'),
    x('balanza-tesis', 'Lo que opina la caricatura: el alivio es mínimo. ¿Qué hace cada dato?', { doc: DISCURSO, tesis: 'El alivio es mínimo frente a lo que se paga',
      ...F(['La gasolina bajó 1 % y los impuestos son el 30 %.', 0, '¿Es poco o mucho?'], ['Con la baja, el pasaje de bus se redujo a la mitad.', 1, '¿El alivio fue pequeño?'], ['El dibujo es en blanco y negro.', 2, '¿Cambia el alivio?']), bien: 'Se revisa con datos.' },
      'Un 1 % apoya; que el pasaje bajara a la mitad debilita; el color no pesa.', 'Compara el tamaño del alivio con lo que se paga.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: DISCURSO, lineas: ['Una caricatura opina exagerando y con símbolos.', 'El periódico era regional.', 'La ironía dice lo contrario.', 'Un discurso puede descalificar en vez de responder.', 'El funcionario sonríe.', 'Conviene preguntar qué tendría que ser cierto.'], ...S([1, 4], { 0: 'Es la idea sobre la caricatura.', 2: 'Es otro recurso.', 3: 'Es la idea sobre el discurso.', 5: 'Es la pregunta para leerlos.' }), bien: 'Recursos, discurso y pregunta.' },
      'El periódico y la sonrisa son detalles; lo demás sirve para cualquier caricatura o discurso.', 'Deja lo que usarías para leer otra imagen.'),
  ]);

  const PLAZA = {
    id: 'icf-fuentes-mina', title: 'Tres voces sobre una mina',
    paras: [
      'En 1974 abrió una mina de carbón en el municipio de Las Lajas y en 2001 cerró. Un grupo de estudiantes reunió fuentes para contar qué cambió en el pueblo. La primera fue un folleto de la empresa, impreso en 1975: «Llegó el progreso. Cada familia tendrá empleo, escuela y hospital». Lo acompañan fotos a color de niños con uniforme nuevo.',
      'La segunda fue una entrevista a Hermelinda Ortiz, de ochenta y un años, hecha este año. Recuerda que hubo empleo para los hombres, que su marido murió de los pulmones a los cuarenta y cuatro y que el hospital «fue un consultorio con una cama». También dijo que nunca volvió a ver el pueblo tan alegre como en aquellos años.',
      'La tercera fue un libro publicado en 2010 por una economista. Con archivos de la alcaldía muestra que los ingresos del municipio se multiplicaron por seis, que la mitad de los obreros venía de otras regiones y que, dos años después del cierre, la población se había reducido a la tercera parte.',
      'Los estudiantes pegaron además una caricatura de 1979, sacada de un periódico sindical: un hombre gordo, con el casco de la empresa, sopla un pastel que dice «cinco años»; los invitados, de cara tiznada, tosen en lugar de cantar.',
      'En clase discutieron cuál fuente era «la verdadera». Una estudiante sostuvo que el libro, porque trae cifras. Otro, que la entrevista, porque la señora lo vivió. La profesora preguntó qué podía probar cada una y qué no. Hicieron una tabla. El folleto probaba lo que la empresa quería que se creyera; la entrevista, cómo lo vivió una mujer; el libro, cómo cambiaron las cuentas y la población; la caricatura, qué reclamaban los obreros.',
      'Al final escribieron un texto de una página. La última línea decía: «La mina trajo dinero y se llevó gente; según a quién se le pregunte, fue las dos cosas o solo una de ellas».',
    ],
  };
  const Q = preg(PLAZA, 'sociales');
  return mundo('icf-sc-fuentes', 'Fuentes y Argumentos', 'sociales', [l1, l2, l3], [
    ['icf-sc-fuentes-1', 'Secundaria: estudia el pasado a partir de otras fuentes.', Q('De las fuentes reunidas, es secundaria:', ['El folleto de 1975', 'La caricatura de 1979', 'El libro de 2010', 'Ninguna de ellas'], 2, 'El libro estudia lo ocurrido con archivos; el folleto y la caricatura son de la época.', '¿Cuál se hizo después, a partir de otros documentos?')],
    ['icf-sc-fuentes-1', 'Pregunta quién hizo la fuente y para qué.', Q('El folleto de la empresa debe leerse con cuidado principalmente porque:', ['Tiene fotos a color', 'Su propósito era mostrar el proyecto de forma favorable', 'Es muy antiguo', 'No habla de niños'], 1, 'La empresa quería que se creyera en el progreso que prometía.', 'Piensa qué ganaba la empresa con el folleto.')],
    ['icf-sc-fuentes-2', 'Cada fuente prueba unas cosas y no otras.', Q('El libro de la economista NO permite saber:', ['Cómo cambiaron los ingresos del municipio', 'De dónde venían los obreros', 'Cuánto se redujo la población', 'Cómo se sintió una familia al perder a alguien'], 3, 'El libro trabaja con cuentas y población; lo vivido por una familia lo da la entrevista.', 'Busca la opción que no se puede contar con archivos.')],
    ['icf-sc-fuentes-2', 'Un solo testimonio no permite generalizar.', Q('A partir de la entrevista, sería un error concluir que:', ['El marido de Hermelinda murió joven', 'Todas las familias del pueblo lo vivieron igual', 'Hermelinda recuerda alegría y pérdida', 'El hospital prometido fue pequeño, según ella'], 1, 'Es la voz de una persona: no prueba lo que vivieron todas.', 'Cuidado con la palabra «todas».')],
    ['icf-sc-fuentes-3', 'La caricatura opina con contraste y exageración.', Q('En la caricatura, que los invitados tosan en lugar de cantar critica:', ['La falta de música en las fiestas', 'El daño a la salud de los obreros mientras la empresa celebra', 'El precio de los pasteles', 'La edad de los invitados'], 1, 'Las caras tiznadas y la tos señalan el daño de la mina; la empresa celebra su aniversario.', 'Une la tos, las caras tiznadas y el pastel.')],
    ['icf-sc-fuentes-3', 'Un texto que reúne voces no las borra: las muestra.', Q('La última línea del texto de los estudiantes expresa que:', ['La mina fue mala para todos', 'La mina fue buena para todos', 'La valoración depende de la perspectiva de cada fuente', 'No se puede saber nada del pasado'], 2, '«Según a quién se le pregunte»: las fuentes miran desde lugares distintos.', 'Fíjate en la expresión «según a quién».')],
  ]);
})());
;
//#archivo js/courses/preicfes-sc-sistemico.js
// Preicfes · Sociales y Ciudadanas · mundo 5 «Problemas Complejos» (spec 2026-11-25-preicfes-estructura). Casos inventados para Zuka.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, F, T, P, S, preg, guion } = ICF;

  const BASURA = {
    id: 'icf-quebrada', title: 'La quebrada que se desborda',
    ficha: { autor: 'Equipo de una emisora comunitaria', fuente: 'Serie «Preguntas del barrio»', fecha: 'Marzo de 2026' },
    paras: [
      'En abril la quebrada La Honda se desbordó por tercera vez en cinco años y dejó barro en ciento veinte casas. «Fue el aguacero», dijeron muchos. Tenían razón a medias. Ese día llovió fuerte, pero en 1998 llovió más y no pasó nada. El aguacero fue lo que disparó el desborde; no explica por qué ahora sí.',
      'Las causas de fondo se fueron juntando. Cuando la fábrica de tejidos cerró, llegaron familias sin empleo que construyeron en la ladera, donde el suelo era barato. Para hacer las casas se cortaron árboles; sin raíces, la tierra se suelta y baja hasta el cauce. Además, el camión de la basura no sube hasta allá, así que una parte termina en el agua y tapa el paso.',
      'Las consecuencias también vienen en cadena. Con el barro se cerró la escuela dos semanas. Sin clases, varias madres dejaron de ir a trabajar para cuidar a los hijos. Con menos ingresos, algunas familias se atrasaron en el arriendo y se mudaron más arriba, a la ladera, donde es más barato. Así, una consecuencia del desborde se volvió una nueva causa.',
      'En la reunión del barrio, un líder propuso un culpable: «Esto es por los que llegaron». Una vecina le respondió que ellos no cerraron la fábrica ni decidieron por dónde sube el camión. Que dos cosas ocurran juntas no significa que una sea la única causa de la otra. Además, señalar a un grupo suele tapar las decisiones que nadie quiere revisar.',
      'La ingeniera de la alcaldía llevó un mapa con flechas. En él, casi ninguna flecha salía de un solo lugar. Empleo, vivienda, bosque, basura y lluvia se empujaban unos a otros. «Si solo hacemos un muro», advirtió, «el agua pasará, pero volverá a taparse».',
      'Acordaron tres cosas: una ruta de recolección que suba, sembrar con las familias en las zonas de mayor riesgo y reubicar a las veinte casas que están dentro del cauce. El muro quedó para el final. Nadie cree que esto evite todos los aguaceros. La idea es que un aguacero vuelva a ser solo un aguacero.',
    ],
  };
  const l1 = leccion('icf-sc-sistemico-1', 'Causas y consecuencias', guion(
    ['Detonante y causa de fondo', 'El detonante dispara; las causas de fondo explican por qué esta vez sí.'],
    ['Varias causas', 'Los problemas sociales casi nunca tienen una sola.'],
    ['En cadena y en círculo', 'Una consecuencia puede volverse una nueva causa.'],
    ['Juntas no es por', 'Que dos cosas pasen a la vez no prueba que una cause la otra.']), [
    x('genero-o-cita', '¿Es el **detonante** o una **causa de fondo**?', { doc: BASURA, rot: ['detonante', 'causa de fondo'],
      ...F(['El aguacero de ese día', 0, '¿Disparó el hecho o lo venía preparando?'], ['Casas en la ladera sin árboles', 1, '¿Disparó el hecho o lo venía preparando?'], ['El camión no sube por la basura', 1, '¿Disparó el hecho o lo venía preparando?'], ['El cierre de la fábrica', 1, '¿Disparó el hecho o lo venía preparando?']), bien: 'Lo que dispara y lo que prepara.' },
      'El aguacero disparó el desborde; la ladera, la basura y el cierre lo fueron preparando.', 'Pregunta si ocurrió ese día o si venía de tiempo atrás.'),
    x('pasos-del-proceso', 'Ordena la cadena. El primer paso está en su puesto.', { doc: BASURA, que: 'la cadena', de: 'Del cierre al desborde', fija: 1, ini: [0, 3, 1, 4, 2], tiras: ['Cierra la fábrica.', 'Llegan familias a la ladera.', 'Se cortan árboles.', 'La tierra baja al cauce.', 'Un aguacero lo desborda.'], mira: ['', 'Llegan cuando ya no hay empleo.', 'Se cortan para construir las casas.', 'La tierra se suelta cuando faltan raíces.', 'Es lo que dispara al final.'], bien: 'Cierre, ladera, tala, tierra y desborde.' },
      'El cierre lleva familias a la ladera, se tala, la tierra baja y el aguacero desborda.', 'Busca en el párrafo 2 qué pasó antes y qué después.'),
    x('mapa-margen', 'Lleva al margen qué hace cada párrafo. Sobra una nota.', { doc: BASURA,
      ...F(['cuenta el hecho y separa el detonante', 0, 'Busca el desborde.'], ['explica las causas de fondo', 1, 'Busca lo que se fue juntando.'], ['sigue las consecuencias', 2, 'Busca la escuela.'], ['discute una explicación simple', 3, 'Busca el culpable.'], ['muestra cómo se conectan', 4, 'Busca el mapa.'], ['cuenta lo que acordaron', 5, 'Busca las tres cosas.'], ['narra la historia de la fábrica', null, 'La fábrica solo se nombra.']),
      luz: [[1, 'lo que disparó el desborde'], [2, 'Las causas de fondo'], [3, 'Las consecuencias'], [4, 'un culpable'], [5, 'un mapa con flechas'], [6, 'Acordaron tres cosas']], bien: 'Hecho, causas, consecuencias, crítica, mapa y acuerdo.' },
      'Va del hecho a las causas, las consecuencias, una explicación simple, el mapa y el acuerdo.', 'Busca en el comienzo de cada párrafo de qué se ocupa.'),
    x('tira-referente', 'Ata cada palabra a aquello a lo que apunta.', { doc: BASURA, texto: '|El líder| señaló a |los recién llegados|. Una vecina le respondió que ellos no cerraron la fábrica.',
      ...T(['«le»', 0, 'Pon en su lugar lo que ataste: ¿a quién respondió?'], ['«ellos»', 1, 'Pon en su lugar lo que ataste: ¿quiénes no la cerraron?']), bien: 'El líder y los recién llegados.' },
      'La vecina le responde al líder y «ellos» son los que llegaron al barrio.', 'Mira si la palabra nombra a uno o a varios.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: BASURA, nums: [1, 3], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['En 1998 llovió más y no se desbordó.', 0, 'Léela junto al párrafo 1.'], ['Algo cambió en la quebrada después de 1998.', 1, '¿Por qué con más lluvia no pasó nada?'], ['El problema puede repetirse con más fuerza.', 1, '¿Adónde se mudan las familias después?'], ['La alcaldía ocultó el mapa.', 2, '¿Alguna oración lo dice?']),
      luz: [[1, 'en 1998 llovió más'], [3, 'a la ladera'], [3, 'una nueva causa']], bien: 'Comparar dos fechas descubre causas.' },
      '1998 está escrito; que algo cambió y que puede repetirse se deducen; ocultar el mapa se inventa.', 'Compara los dos aguaceros y sigue el círculo del párrafo 3.'),
    x('balanza-tesis', 'Afirmación: «la única causa es la lluvia». ¿Qué hace cada dato?', { doc: BASURA, tesis: 'La única causa es la lluvia',
      ...F(['Con una lluvia mayor, años atrás, no pasó nada.', 1, '¿Bastó la lluvia esa vez?'], ['Otra quebrada limpia y con bosque no se desbordó ese día.', 1, '¿Le llovió también?'], ['Todas las quebradas de la región se desbordaron, sin importar su estado.', 0, 'Si fuera así, ¿qué explicaría todo?'], ['La reunión fue un martes.', 2, '¿Dice algo de las causas?']), bien: 'Comparar casos prueba causas.' },
      'Que no pasara con más lluvia o con bosque la debilita; que todas se desbordaran la apoyaría; el martes no pesa.', 'Pregunta qué cambia entre los casos que se desbordan y los que no.'),
    x('descarta-prueba', 'Estas tres opciones son falsas. Ata cada una a la oración que la desmiente.', { doc: BASURA, nums: [4, 5, 6], pregunta: 'Queda en pie', queda: 'El desborde tiene varias causas conectadas.',
      ...T(['Los recién llegados cerraron la fábrica.', 1, 'Busca qué no hicieron ellos.'], ['Un muro bastaría para siempre.', 7, 'Busca qué advirtió la ingeniera.'], ['El acuerdo evitará todos los aguaceros.', 10, 'Busca qué cree la gente del acuerdo.']), bien: 'Una oración desmiente cada una.' },
      'Ellos no la cerraron, el muro volvería a taparse y nadie cree que evite todos los aguaceros.', 'Saca la palabra clave: fábrica, muro, aguaceros.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: BASURA, lineas: ['La lluvia disparó el desborde, pero no lo explica sola.', 'El barro era oscuro.', 'Desempleo, tala y basura lo fueron preparando.', 'Las consecuencias se vuelven nuevas causas.', 'El camión es de basura.', 'Las soluciones atienden varias causas.'], ...S([1, 4], { 0: 'Separa detonante y fondo.', 2: 'Son las causas de fondo.', 3: 'Es el círculo.', 5: 'Es el acuerdo.' }), bien: 'Detonante, fondo, círculo y acuerdo.' },
      'El color del barro y el tipo de camión no explican nada; lo demás sí.', 'Deja lo que ayuda a entender por qué pasó.'),
  ]);

  const MINA = {
    id: 'icf-turismo', title: 'Un hotel frente a la ciénaga',
    ficha: { autor: 'Periódico escolar «El Manglar»', fuente: 'Edición especial', fecha: 'Abril de 2026' },
    paras: [
      'Una empresa quiere construir un hotel de doscientas habitaciones frente a la ciénaga de Las Garzas. El proyecto parece un asunto de dinero y, en efecto, lo es: promete cien empleos y más impuestos para un municipio que apenas paga sus profesores. Pero los que fuimos a preguntar volvimos con un cuaderno lleno de otras cosas.',
      'La bióloga del parque nos habló de la dimensión ambiental. El manglar cría los peces que se pescan en toda la costa y frena las olas en las tormentas. Cortar cuatro hectáreas para el muelle no acaba con la ciénaga, dijo, pero la parte en dos, y hay animales que no cruzan.',
      'Doña Petrona, que preside el consejo comunitario, nos habló de lo cultural. En esa orilla se hace cada año el velorio de los santos del agua, y allí están enterrados los ombligos de medio pueblo. «Ustedes ven una playa», nos dijo; «nosotros vemos un altar». Para ella no hay precio que alcance, porque no está en venta.',
      'El alcalde insistió en lo político y en lo legal. Como se trata de territorio de una comunidad negra, la ley ordena una consulta previa antes de decidir. Él la apoya, aunque teme que se alargue. También hay división: los jóvenes del puerto están a favor, porque llevan dos años buscando trabajo.',
      'Al comparar notas descubrimos que casi todos tenían razón en lo suyo. El choque no es entre buenos y malos, sino entre dimensiones: lo que mejora la economía puede dañar el ambiente; lo que cuida la cultura puede dejar sin empleo a los jóvenes. Incluso dentro de una misma dimensión hay tensiones: el hotel daría trabajo, pero podría quitárselo a los pescadores.',
      'Un profesor propuso una regla que nos gustó: antes de votar, cada grupo debe explicar con sus palabras lo que más le importa al otro, hasta que el otro diga «sí, es eso». Todavía no hay decisión. Hay, eso sí, un nuevo plano del hotel: más pequeño, sin muelle y lejos de la orilla. Nadie está feliz del todo. Quizá esa sea una buena señal.',
    ],
  };
  const l2 = leccion('icf-sc-sistemico-2', 'Dimensiones en choque', guion(
    ['Mirar por dimensiones', 'Económica, ambiental, cultural, política, legal, social.'],
    ['Cada actor enfatiza una', 'La bióloga, el ambiente; la líder, la cultura; la empresa, el dinero.'],
    ['El choque', 'Lo que mejora una dimensión puede empeorar otra.'],
    ['Acordar', 'Ceder un poco en cada una suele ser mejor que ganar solo en una.']), [
    x('pinta-tipos', 'Pinta cada dato con su dimensión.', { doc: MINA, plumas: ['económica', 'ambiental', 'cultural'],
      ...P(['El manglar cría los peces de la costa.', 1, '¿Habla de dinero, de naturaleza o de creencias y costumbres?'], ['Habrá más impuestos para el municipio.', 0, '¿Habla de dinero, de naturaleza o de creencias y costumbres?'], ['Se hace el velorio de los santos del agua.', 2, '¿Habla de dinero, de naturaleza o de creencias y costumbres?'], ['Hay animales que no cruzan.', 1, '¿Habla de dinero, de naturaleza o de creencias y costumbres?'], ['Promete cien empleos.', 0, '¿Habla de dinero, de naturaleza o de creencias y costumbres?']), bien: 'Dinero, naturaleza y costumbres.' },
      'Impuestos y empleos son económicos; peces y animales, ambientales; el velorio, cultural.', 'Pregunta qué se gana o se pierde en cada dato.'),
    x('voz-de-la-fuente', 'Ata cada preocupación a quien la tiene.', { ayuda: 'Tira un hilo desde cada preocupación hasta quien la tiene.', doc: MINA, portadas: [['La bióloga', 'actor'], ['Doña Petrona', 'actor'], ['El alcalde', 'actor'], ['Los jóvenes del puerto', 'actor']],
      ...T(['que la ciénaga quede partida', 0, '¿Quién habla de animales que no cruzan?'], ['que se pierda un lugar sagrado', 1, '¿Quién ve un altar?'], ['que el trámite se alargue', 2, '¿Quién habla de la ley?'], ['seguir sin trabajo', 3, '¿Quién lleva dos años buscando?']), bien: 'Cada actor, su dimensión.' },
      'La bióloga cuida la ciénaga, doña Petrona lo sagrado, el alcalde el trámite y los jóvenes el empleo.', 'Busca quién dijo cada cosa y qué le preocupa.'),
    x('donde-mirar', 'Lleva cada pregunta al párrafo donde la buscarías.', { doc: MINA,
      ...F(['¿Qué exige la ley antes de decidir?', 3, 'Busca el comienzo que habla de lo legal.'], ['¿Para qué sirve el manglar?', 1, 'Busca el comienzo que habla del ambiente.'], ['¿Qué regla propuso un profesor?', 5, 'Busca el comienzo que lo nombra.']),
      luz: [[4, 'una consulta previa'], [2, 'frena las olas'], [6, 'cada grupo debe explicar']], bien: 'Ley, ambiente y regla.' },
      'La ley está en el 4, el manglar en el 2 y la regla en el 6.', 'Lee solo el comienzo de cada párrafo y decide.'),
    x('genero-o-cita', '¿El choque es **entre dimensiones** o **dentro de una misma**?', { doc: MINA, rot: ['entre dimensiones', 'dentro de una'],
      ...F(['Más empleo en el hotel, menos para los pescadores', 1, '¿Las dos partes hablan de lo mismo?'], ['Más impuestos, menos manglar', 0, '¿Las dos partes hablan de lo mismo?'], ['Se cuida un altar y se frena el empleo', 0, '¿Las dos partes hablan de lo mismo?'], ['Los jóvenes ganan sueldo, los pescadores pierden ventas', 1, '¿Las dos partes hablan de lo mismo?']), bien: 'Dos temas o uno solo.' },
      'Empleo contra empleo y sueldo contra ventas son de una misma; impuestos y altar chocan con otra.', 'Nombra la dimensión de cada parte y compáralas.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: MINA, nums: [3, 6], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['Doña Petrona preside el consejo comunitario.', 0, 'Léela junto al párrafo 3.'], ['Ofrecerle más dinero no cambiaría su posición.', 1, '¿Qué dice ella del precio?'], ['El nuevo plano atiende a quienes se oponían.', 1, '¿Qué le quitaron al hotel y adónde lo movieron?'], ['El hotel ya abrió.', 2, '¿Hay decisión?']),
      luz: [[3, 'no hay precio que alcance'], [6, 'sin muelle y lejos de la orilla']], bien: 'Los cambios muestran a quién se oyó.' },
      'El cargo está escrito; lo del dinero y lo del plano se deducen; aún no hay decisión.', 'Compara el plano nuevo con las quejas de cada uno.'),
    x('ajusta-alcance', 'Mueve cada perilla hasta que diga lo mismo que el texto.', { doc: MINA, filas: [{ antes: 'Cortar cuatro hectáreas', topes: ['acaba la ciénaga', 'no la afecta', 'la parte en dos'], va: 2 }, { antes: 'La consulta previa es', topes: ['un favor', 'una orden de la ley', 'ilegal'], va: 1 }, { antes: 'Con el plano nuevo,', topes: ['nadie está feliz del todo', 'todos están felices', 'nadie cede'], va: 0 }], mira: ['Relee lo que dijo la bióloga.', 'Relee por qué se hace.', 'Relee el final del párrafo 6.'], luz: [[2, 'la parte en dos'], [4, 'la ley ordena'], [6, 'Nadie está feliz del todo']], bien: 'Parte, ordena y reparte.' },
      'La parte en dos, la ley la ordena y nadie quedó feliz del todo.', 'Busca la oración exacta que corresponde a cada perilla.'),
    x('comprueba-apuesta', 'Subraya en el párrafo 5 la oración que dice **cómo es** el conflicto.', { doc: MINA, nums: [5], apuesta: 'Chocan dimensiones, no buenos y malos.', ...S(['5.1'], { '5.0': 'Dice lo que descubrieron, no cómo es el choque.', '5.2': 'Da un caso dentro de una dimensión.' }), bien: '«No… sino» define el conflicto.' },
      'La segunda oración lo define: el choque es entre dimensiones, no entre buenos y malos.', 'Busca la oración que descarta una idea y pone otra.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: MINA, lineas: ['Un hotel promete empleo e impuestos.', 'El cuaderno se llenó.', 'También afecta el ambiente, la cultura y la ley.', 'El choque es entre dimensiones.', 'El hotel tiene habitaciones.', 'Se busca un plan en que cada uno ceda.'], ...S([1, 4], { 0: 'Es la dimensión económica.', 2: 'Son las otras dimensiones.', 3: 'Es la idea central.', 5: 'Es la salida.' }), bien: 'Propuesta, dimensiones, choque y salida.' },
      'El cuaderno y las habitaciones son detalles; lo demás explica el conflicto.', 'Deja lo que necesitas para entender el desacuerdo.'),
  ]);

  const PICO = {
    id: 'icf-pico', title: 'La buena idea que hizo trancón',
    ficha: { autor: 'Semillero de políticas públicas', fuente: 'Cuaderno de casos', fecha: 'Mayo de 2026' },
    paras: [
      'En la ciudad de Altamira el tráfico era insoportable. El concejo aprobó una medida sencilla: cada carro debía quedarse en casa un día a la semana, según el último número de la placa. El primer mes las calles se vaciaron. El alcalde salió en televisión con una bicicleta.',
      'Al año, el trancón era peor que antes. ¿Qué pasó? Quienes podían pagarlo compraron un segundo carro, casi siempre viejo y barato, con una placa que terminara en otro número. Una medida contra los carros había aumentado los carros. Y como eran viejos, contaminaban más.',
      'Nadie en el concejo quería ese resultado. A eso se le llama efecto no deseado: lo que produce una intervención sin que nadie lo busque. Aparece porque las personas no se quedan quietas cuando cambia una regla: se acomodan. Quien diseña una política debe preguntarse qué hará la gente al día siguiente.',
      'También hubo efectos desiguales. Quien tenía dinero compró otro carro; quien no, empezó a salir a las cuatro y media de la mañana para alcanzar un bus repleto. Los repartidores que usaban su moto perdían un día de ingreso por semana. La misma regla pesaba distinto según quién la cargara. Sin embargo, en las cifras que publicaba el concejo aparecía un solo promedio para toda la ciudad, y ese promedio escondía la diferencia.',
      'Y hubo un efecto bueno que nadie anunció: como el bus iba lleno, los pasajeros se organizaron y lograron un carril exclusivo. El carril, y no la placa, redujo los tiempos de viaje en veinte minutos para quienes usan el transporte público.',
      'El concejo corrigió. Mantuvo el carril, cambió la medida por un cobro a quien entra solo en carro al centro y usó ese dinero para más buses. Esta vez publicó de antemano qué iba a medir: tiempos de viaje, calidad del aire y gasto de las familias más pobres. Si en un año no mejora, la regla se cae sola. Una buena intervención no es la que suena bien, sino la que se deja corregir.',
    ],
  };
  const l3 = leccion('icf-sc-sistemico-3', 'Efectos de una intervención', guion(
    ['Lo que se busca', 'Toda medida tiene un propósito.'],
    ['Lo que no se busca', 'La gente se acomoda y aparecen efectos no deseados.'],
    ['Para quién', 'La misma regla pesa distinto según quién la cargue.'],
    ['Medir y corregir', 'Conviene decir de antemano qué se va a medir.']), [
    x('genero-o-cita', '¿Es un efecto **buscado** o **no buscado** por el concejo?', { doc: PICO, rot: ['buscado', 'no buscado'],
      ...F(['Menos carros en la calle el primer mes', 0, '¿Para eso se aprobó?'], ['Se compran segundos carros', 1, '¿Para eso se aprobó?'], ['Más contaminación por carros viejos', 1, '¿Para eso se aprobó?'], ['Los pasajeros logran un carril', 1, '¿Para eso se aprobó?']), bien: 'También hay efectos buenos no buscados.' },
      'Solo vaciar las calles era el propósito; los carros, la contaminación y el carril no estaban previstos.', 'Compara cada efecto con lo que quería la medida.'),
    x('pasos-del-proceso', 'Ordena lo que pasó. El primer paso está en su puesto.', { doc: PICO, que: 'el caso', de: 'La medida de Altamira', fija: 1, ini: [0, 2, 4, 1, 3], tiras: ['Se aprueba la medida de la placa.', 'Las calles se vacían.', 'Se compran segundos carros.', 'El trancón empeora.', 'El concejo corrige.'], mira: ['', 'Ocurre el primer mes.', 'Es lo que hace la gente para acomodarse.', 'Es lo que se ve al año.', 'Es lo último que cuenta el texto.'], bien: 'Aprobar, vaciar, acomodarse, empeorar y corregir.' },
      'Se aprueba, funciona un mes, la gente compra carros, empeora y se corrige.', 'Fíjate en las palabras que dicen cuándo ocurrió cada cosa.'),
    x('mapa-margen', 'Lleva al margen qué hace cada párrafo. Sobra una nota.', { doc: PICO,
      ...F(['presenta la medida y su éxito', 0, 'Busca el primer mes.'], ['cuenta el resultado contrario', 1, 'Busca el segundo carro.'], ['define el efecto no deseado', 2, 'Busca «se le llama».'], ['muestra a quién le pesó más', 3, 'Busca los repartidores.'], ['cuenta un efecto bueno', 4, 'Busca el carril.'], ['explica la corrección', 5, 'Busca lo que se va a medir.'], ['explica cómo se fabrica un bus', null, 'Nadie fabrica buses aquí.']),
      luz: [[1, 'El primer mes'], [2, 'un segundo carro'], [3, 'efecto no deseado'], [4, 'efectos desiguales'], [5, 'un carril exclusivo'], [6, 'El concejo corrigió']], bien: 'Medida, resultado, concepto, desigualdad, carril y corrección.' },
      'Presenta la medida, su mal resultado, el concepto, la desigualdad, un efecto bueno y la corrección.', 'Mira de qué efecto habla cada párrafo del caso.'),
    x('pista-tipo', 'Ata cada grupo a cómo le pesó la medida.', { doc: PICO, lineas: ['Compró otro carro.', 'Salía a las cuatro y media.', 'Perdía un día de ingreso.', 'Ganó un viaje más corto, al final.'],
      ...T(['quien tenía dinero', 0, '¿Quién podía evitarla pagando?'], ['quien dependía del bus lleno', 1, '¿Quién madrugaba más?'], ['el repartidor en moto', 2, '¿Quién trabaja con su vehículo?'], ['el pasajero, tras el carril', 3, '¿A quién ayudó lo no previsto?']), bien: 'La misma regla, pesos distintos.' },
      'Con dinero se evitaba; el del bus madrugaba, el repartidor perdía ingreso y el carril ayudó al pasajero.', 'Busca qué hizo, ganó o perdió cada grupo de personas.'),
    x('cambia-palabra', 'Pon en cada hueco lo que dice lo mismo. Sobran dos.', { doc: PICO, frases: [[3, 'lo que produce una ', 'intervención', ' sin que nadie lo busque'], [3, 'cuando cambia una regla: se ', 'acomodan', ''], [6, 'publicó ', 'de antemano', ' qué iba a medir']],
      ...F(['medida', 0, '¿Cómo llama el texto a lo que hizo el concejo?'], ['adaptan', 1, '¿Qué hizo la gente con la placa?'], ['desde antes', 2, '¿Cuándo avisó qué mediría?'], ['cirugía', null, 'Aquí nadie opera a nadie.'], ['sientan', null, 'No se trata de sillas.']), bien: 'El contexto decide el sentido.' },
      'La intervención es la medida, acomodarse es adaptarse y de antemano es desde antes.', 'Reemplaza y mira si la oración dice lo mismo.'),
    x('balanza-tesis', 'Afirmación: «la placa redujo los tiempos de viaje». ¿Qué hace cada dato?', { doc: PICO, tesis: 'La placa redujo los tiempos de viaje',
      ...F(['Al año el trancón era peor.', 1, '¿Se viajaba más rápido?'], ['Los tiempos bajaron solo donde hay carril.', 1, '¿Qué otra cosa los explica?'], ['El primer mes las calles se vaciaron.', 0, '¿Apoya al menos por un tiempo?'], ['La bicicleta del alcalde es verde.', 2, '¿Mide tiempos?']), bien: 'Otra causa explica mejor.' },
      'El trancón y el carril la debilitan; el primer mes la apoya; la bicicleta no pesa.', 'Pregunta si el dato señala a la placa o a otra causa.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: PICO, nums: [2, 6], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['Los segundos carros contaminaban más.', 0, 'Léela junto al párrafo 2.'], ['El concejo aprendió de su primera medida.', 1, '¿Qué hace distinto esta vez?'], ['Al concejo le importa no cargar a los más pobres.', 1, '¿Qué va a medir esta vez?'], ['El alcalde fue reelegido.', 2, '¿Se habla de elecciones?']),
      luz: [[2, 'contaminaban más'], [6, 'Esta vez publicó'], [6, 'gasto de las familias más pobres']], bien: 'Lo que se mide muestra lo que importa.' },
      'La contaminación está escrita; que aprendió y que cuida a los pobres se deducen; la reelección no aparece.', 'Mira qué anunció que mediría y qué pasa si no mejora.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: PICO, lineas: ['Una medida contra el tráfico lo empeoró.', 'El alcalde usó una bicicleta.', 'La gente se acomodó y surgieron efectos no deseados.', 'La regla pesó distinto según el dinero.', 'Algunos salían a las cuatro y media.', 'Se corrigió anunciando qué se mediría.'], ...S([1, 4], { 0: 'Es el problema.', 2: 'Es el concepto.', 3: 'Es la desigualdad.', 5: 'Es la lección.' }), bien: 'Problema, concepto, desigualdad y corrección.' },
      'La bicicleta y la hora son detalles; lo demás sirve para evaluar otra medida.', 'Deja lo que usarías para analizar otra política.'),
  ]);

  const ESCUELA = {
    id: 'icf-celulares', title: 'El colegio sin celulares',
    paras: [
      'El colegio San Isidro prohibió los celulares desde enero. La rectora explicó el motivo: en un año, las peleas grabadas y publicadas habían pasado de tres a diecinueve. «El celular tiene la culpa», afirmó una madre en la asamblea. Otra recordó que ese mismo año el colegio recibió, de un día para otro, a los estudiantes de una sede que cerró por grietas, y que los cursos pasaron de treinta a cuarenta y cinco alumnos.',
      'A los tres meses los videos bajaron a uno. Las peleas, según el registro de enfermería, siguieron iguales: solo dejaron de grabarse. Los profesores notaron más conversación en el recreo y más atención en clase. Al mismo tiempo aparecieron problemas que nadie previó. Varios estudiantes que trabajan por la tarde perdieron turnos porque no veían los mensajes de sus jefes. Dos niñas con diabetes, que medían su glucosa con una aplicación, tuvieron que pedir permiso cada vez.',
      'Los que tenían dinero compraron relojes que reciben mensajes. Los demás se quedaron sin nada. Además surgió, detrás de la cancha, un pequeño negocio: un alumno de once alquilaba su teléfono a quinientos pesos el minuto.',
      'El consejo directivo se reunió en abril. Los profesores pedían mantener la prohibición por la atención; los padres que trabajan, poder comunicarse; los estudiantes, confianza; y la orientadora, que se hablara de las peleas y no solo de los videos. La secretaría de educación recordó que cualquier regla debe respetar el derecho a la salud.',
      'La decisión fue intermedia. Los celulares se guardan en clase y se pueden usar en el primer recreo; quienes los necesiten por salud los llevan siempre. Se crearon tres grupos de mediación para los cursos que crecieron, y la secretaría se comprometió a abrir dos cursos más. En noviembre se revisará con cuatro datos: atención en clase, peleas en enfermería, quejas de acoso y opinión de los estudiantes. «Si solo miramos los videos», dijo la orientadora, «vamos a creer que todo se arregló».',
    ],
  };
  const Q = preg(ESCUELA, 'sociales');
  return mundo('icf-sc-sistemico', 'Problemas Complejos', 'sociales', [l1, l2, l3], [
    ['icf-sc-sistemico-1', 'Busca qué más cambió al mismo tiempo.', Q('El dato de los cursos de cuarenta y cinco alumnos sirve para:', ['Probar que el celular causa las peleas', 'Señalar otra posible causa del aumento de peleas', 'Mostrar que la sede cerró por error', 'Negar que hubo peleas'], 1, 'Ese año también cambió el tamaño de los cursos: puede ser otra causa.', 'Pregunta qué más pasó ese mismo año.')],
    ['icf-sc-sistemico-1', 'Que algo deje de verse no significa que deje de ocurrir.', Q('Según el registro de enfermería, la prohibición:', ['Acabó con las peleas', 'Aumentó las peleas', 'Redujo las grabaciones, pero no las peleas', 'No cambió nada en el colegio'], 2, 'Las peleas siguieron iguales: solo dejaron de grabarse.', 'Compara el número de videos con el registro de enfermería.')],
    ['icf-sc-sistemico-2', 'Cada actor enfatiza una dimensión distinta.', Q('El caso de las niñas con diabetes muestra un choque entre:', ['La disciplina y el derecho a la salud', 'La moda y el estudio', 'El deporte y la economía', 'Los profesores y los bomberos'], 0, 'La regla de disciplina dificultaba cuidar su salud.', 'Nombra lo que buscaba la regla y lo que ellas necesitaban.')],
    ['icf-sc-sistemico-2', 'Una salida puede atender varias dimensiones.', Q('La decisión de abril atiende sobre todo a:', ['Solo los profesores', 'Solo los padres', 'Nadie, porque mantiene la regla', 'Varios intereses, con concesiones de cada grupo'], 3, 'Guarda en clase, permite un recreo, exceptúa la salud y crea mediación.', 'Compara cada parte de la decisión con lo que pedía cada grupo.')],
    ['icf-sc-sistemico-3', 'La gente se acomoda a las reglas.', Q('El alquiler del teléfono detrás de la cancha es un ejemplo de:', ['Efecto buscado por la rectora', 'Efecto no deseado de la medida', 'Causa de la prohibición', 'Dimensión ambiental'], 1, 'Nadie quería ese negocio: apareció cuando los estudiantes se acomodaron a la regla.', 'Pregunta si la prohibición se hizo para eso.')],
    ['icf-sc-sistemico-3', 'Medir una sola cosa puede engañar.', Q('La frase final de la orientadora advierte que:', ['Los videos deben volver', 'Hay que prohibir las cámaras', 'Un solo indicador puede hacer creer que el problema se resolvió', 'Las peleas ya se acabaron'], 2, 'Si solo se cuentan videos, parece resuelto aunque las peleas sigan.', 'Une la frase con el dato de enfermería.')],
  ]);
})());
;
//#archivo js/courses/preicfes-sc-historia.js
// Preicfes · Sociales y Ciudadanas · mundo 6 «Historia de Colombia» (spec 2026-11-25-preicfes-estructura). Textos escritos para Zuka.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, F, T, P, S, preg, guion } = ICF;

  const COLONIA = {
    id: 'icf-colonia', title: 'De súbditos a ciudadanos',
    ficha: { autor: 'Cuaderno de historia', fuente: 'Colección «Pasado presente»', fecha: 'Febrero de 2026' },
    paras: [
      'Durante casi tres siglos, lo que hoy es Colombia fue parte del imperio español. La Corona nombraba a quienes gobernaban, cobraba impuestos y controlaba el comercio: solo se podía vender y comprar, legalmente, con la metrópoli. La sociedad estaba ordenada por origen. Arriba, los españoles nacidos en Europa; luego sus descendientes americanos, los criollos; después mestizos, indígenas y, en la base, los africanos esclavizados.',
      'Ese orden nunca fue tranquilo. Hubo indígenas que pleitearon por sus resguardos y esclavizados que huyeron y fundaron palenques, como el de San Basilio, reconocido por la Corona a comienzos del siglo XVIII. Resistir no era siempre pelear: también era conservar una lengua, una fiesta o una forma de sembrar.',
      'En el siglo XVIII, los reyes de la casa de Borbón quisieron sacar más provecho de sus colonias. Subieron los impuestos, crearon monopolios como el del tabaco y prefirieron a los peninsulares para los cargos. En 1781, en El Socorro, Manuela Beltrán rompió el edicto de un nuevo impuesto, y miles de personas marcharon hacia Santafé. Los comuneros pactaron unas capitulaciones que el gobierno incumplió. José Antonio Galán, que siguió en rebeldía, fue ejecutado en 1782.',
      'Los criollos tenían dinero y estudios, pero no el poder. Leían a los ilustrados franceses y conocían la independencia de Estados Unidos. A fines de 1793, Antonio Nariño tradujo e imprimió los Derechos del Hombre; al año siguiente, eso le costó la cárcel. Cuando en 1808 Napoleón invadió España y puso preso al rey, surgió una pregunta incómoda: si no hay rey, ¿quién manda?',
      'El 20 de julio de 1810, en Santafé, una disputa por un florero fue la chispa de un cabildo abierto que formó una junta de gobierno. No fue todavía la independencia total: la junta decía gobernar en nombre del rey. Vinieron años de división entre centralistas y federalistas, la reconquista española de 1816 y, por fin, la campaña libertadora, que triunfó en Boyacá el 7 de agosto de 1819.',
      'La nueva república cambió muchas cosas y dejó otras. Ya no había súbditos, sino ciudadanos; pero solo votaban los hombres libres con propiedades o renta. La esclavitud duró hasta 1851. Los indígenas perdieron, poco a poco, sus tierras comunales. La independencia cambió quién gobernaba antes de cambiar cómo se vivía.',
    ],
  };
  const l1 = leccion('icf-sc-historia-1', 'De la Colonia a la República', guion(
    ['El orden colonial', 'Un imperio que controla cargos, comercio e impuestos, y una sociedad ordenada por origen.'],
    ['Resistencias', 'Palenques, pleitos, comuneros: el orden nunca fue tranquilo.'],
    ['Causas y detonantes', 'Reformas, ideas y crisis del rey; el florero fue la chispa.'],
    ['Cambios y permanencias', 'Hubo república, pero siguieron la esclavitud y el voto de pocos.']), [
    x('linea-vida', 'Lleva cada hecho a su época.', { doc: COLONIA, rot: ['antes de 1800', 'de 1800 a 1819', 'después de 1819'],
      ...F(['La marcha de los comuneros', 0, 'Busca el año de El Socorro.'], ['La junta de Santafé', 1, 'Busca el año del florero.'], ['El fin legal de la esclavitud', 2, 'Busca hasta cuándo duró.'], ['La batalla de Boyacá', 1, 'Busca el triunfo de la campaña.']), luz: [[3, 'En 1781'], [5, '20 de julio de 1810'], [6, 'hasta 1851']], bien: '1781, 1810, 1819 y 1851.' },
      'Los comuneros son de 1781; la junta, de 1810; Boyacá, de 1819; la esclavitud terminó en 1851.', 'Busca la fecha de cada hecho en el texto.'),
    x('genero-o-cita', '¿Es una **causa de fondo** o el **detonante** del 20 de julio?', { doc: COLONIA, rot: ['de fondo', 'detonante'],
      ...F(['La disputa por el florero', 1, '¿Venía de tiempo atrás?'], ['Los cargos para los peninsulares', 0, '¿Venía de tiempo atrás?'], ['Las ideas ilustradas', 0, '¿Venía de tiempo atrás?'], ['Los impuestos y monopolios', 0, '¿Venía de tiempo atrás?']), bien: 'La chispa y la leña.' },
      'El florero fue la chispa; cargos, ideas e impuestos venían acumulándose.', 'Pregunta si ocurrió ese día o desde antes.'),
    x('pista-tipo', 'Ata cada grupo a lo que lo caracteriza en el texto.', { doc: COLONIA, lineas: ['peninsulares', 'criollos', 'africanos esclavizados', 'indígenas'],
      ...T(['preferidos para los cargos', 0, '¿A quiénes prefirieron los Borbones?'], ['con dinero y estudios, sin el poder', 1, '¿Quiénes leían a los ilustrados?'], ['algunos huyeron y fundaron palenques', 2, '¿Quiénes hicieron San Basilio?'], ['pleitearon por sus resguardos', 3, '¿Quiénes defendían tierras comunales?']), bien: 'Cada grupo, su lugar y su lucha.' },
      'Peninsulares con cargos, criollos sin poder, palenques de esclavizados y resguardos indígenas.', 'Busca en el texto qué se dice de cada grupo.'),
    x('descarta-prueba', 'Estas tres opciones son falsas. Ata cada una a la oración que la desmiente.', { doc: COLONIA, nums: [3, 5, 6], pregunta: 'Queda en pie', queda: 'La independencia fue un proceso con varias etapas.',
      ...T(['El gobierno cumplió lo pactado con los comuneros.', 3, 'Busca qué pasó con las capitulaciones.'], ['El 20 de julio fue la independencia total.', 6, 'Busca en nombre de quién gobernaba la junta.'], ['Desde 1819 votaron todos.', 9, 'Busca quiénes votaban.']), bien: 'Incumplió, todavía no y solo algunos.' },
      'Las capitulaciones se incumplieron, la junta gobernaba en nombre del rey y votaban pocos.', 'Busca la palabra clave: comuneros, independencia, votar.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: COLONIA, nums: [4, 6], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['Nariño fue preso por imprimir los Derechos del Hombre.', 0, 'Búscala junto al nombre de Nariño.'], ['Al gobierno le inquietaban esas ideas.', 1, '¿Por qué castigaría una traducción?'], ['Un hombre sin propiedades podía ser ciudadano y no votar.', 1, '¿Quiénes votaban?'], ['Nariño viajó con Napoleón.', 2, '¿El texto los une?']),
      luz: [[4, 'eso le costó la cárcel'], [6, 'solo votaban']], bien: 'El castigo muestra el miedo.' },
      'La cárcel está escrita; la inquietud y el ciudadano sin voto se deducen; el viaje se inventa.', 'Pregunta por qué un gobierno castigaría eso.'),
    x('balanza-tesis', 'Tesis: «la independencia cambió quién gobernaba antes de cambiar cómo se vivía». ¿Qué hace cada dato?', { doc: COLONIA, tesis: 'Cambió quién gobernaba antes de cómo se vivía',
      ...F(['La esclavitud siguió más de treinta años.', 0, '¿Siguió algo de la vida de antes?'], ['Solo votaban hombres con propiedades o renta.', 0, '¿Cambió para la mayoría?'], ['En 1820 se repartió la tierra entre todos.', 1, 'Si fuera cierto, ¿qué diría de la tesis?'], ['El florero era de porcelana.', 2, '¿Habla de la vida o del gobierno?']), bien: 'Cambios y permanencias.' },
      'La esclavitud y el voto restringido la apoyan; un reparto general la debilitaría; el florero no pesa.', 'Supón cierto cada dato y pregunta si la vida cambió pronto.'),
    x('cambia-palabra', 'Pon en cada hueco lo que dice lo mismo. Sobran dos.', { doc: COLONIA, frases: [[1, 'legalmente, con la ', 'metrópoli', ''], [3, 'crearon ', 'monopolios', ' como el del tabaco'], [2, 'indígenas que ', 'pleitearon', ' por sus resguardos']],
      ...F(['España', 0, '¿Quién dominaba la colonia?'], ['negocios de un solo vendedor', 1, '¿Quién podía vender el tabaco?'], ['reclamaron ante la ley', 2, '¿Cómo defendieron sus tierras?'], ['ciudad grande', null, 'Aquí se habla de un imperio.'], ['bailaron', null, 'Se trata de defender tierras.']), bien: 'Cada palabra en su época.' },
      'La metrópoli es el país que domina, el monopolio es un solo vendedor y pleitear es reclamar ante la ley.', 'Lee la oración completa y piensa quién manda.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: COLONIA, lineas: ['La sociedad colonial estaba ordenada por origen.', 'La campaña triunfó en agosto.', 'Hubo resistencias y reformas que molestaron.', 'La crisis del rey abrió el camino a la independencia.', 'Galán siguió en rebeldía.', 'La república dejó muchas desigualdades.'], ...S([1, 4], { 0: 'Es el punto de partida.', 2: 'Son causas de fondo.', 3: 'Es el momento clave.', 5: 'Es lo que permaneció.' }), bien: 'Orden, resistencia, crisis y permanencias.' },
      'El mes y la rebeldía de Galán son detalles; lo demás explica el proceso.', 'Deja lo que ayuda a entender por qué y qué cambió.'),
  ]);

  const SIGLO = {
    id: 'icf-siglo19', title: 'Un país que se escribía y se borraba',
    ficha: { autor: 'Cuaderno de historia', fuente: 'Colección «Pasado presente»', fecha: 'Marzo de 2026' },
    paras: [
      'Pocos países estrenaron tantas constituciones en un siglo. Entre 1821 y 1886 hubo, por lo menos, ocho textos nacionales. Varios cambiaban el nombre del país y casi todos, la respuesta a tres preguntas: ¿cuánto poder tiene el gobierno central?, ¿qué lugar ocupa la Iglesia?, ¿quién puede votar?',
      'La primera república unió a la Nueva Granada, Venezuela y Ecuador. Los historiadores la llaman Gran Colombia. Era enorme y sus regiones estaban mal comunicadas; además, Bolívar y Santander tenían ideas distintas sobre cuánto debía mandar el centro. En 1830 se separaron Venezuela y Ecuador, y ese mismo año murió Bolívar en Santa Marta.',
      'A mitad de siglo aparecieron los dos partidos que marcarían la historia. Los conservadores defendían, en general, un Estado central fuerte y a la Iglesia católica como base del orden. Los liberales pedían más libertades, más poder para las regiones y separar a la Iglesia del Estado. Dentro de cada partido había ricos y pobres; muchas veces se era liberal o conservador por la familia o por el pueblo.',
      'Las reformas liberales de mitad de siglo abolieron la esclavitud, expropiaron tierras de la Iglesia y, en 1863, consolidaron con la Constitución de Rionegro un país federal, los Estados Unidos de Colombia, con nueve estados que tenían ejército propio. Hubo muchas libertades y también muchas guerras locales.',
      'En 1886, con Rafael Núñez y Miguel Antonio Caro, la Regeneración hizo lo contrario: un país unitario, con un presidente fuerte, y un acuerdo con la Iglesia que le entregó la educación. Los liberales quedaron casi por fuera del gobierno. El siglo terminó con la guerra de los Mil Días, entre 1899 y 1902, que dejó unos cien mil muertos según los cálculos más citados. Al año siguiente, con apoyo de Estados Unidos, se separó Panamá.',
      'Mientras los partidos peleaban, el café crecía en las laderas. A fines de siglo ya era el principal producto que se exportaba. Con él llegaron caminos, pequeños propietarios en unas regiones y grandes haciendas en otras. La política se escribía en constituciones; la vida, en recibos de café.',
    ],
  };
  const l2 = leccion('icf-sc-historia-2', 'Siglo XIX', guion(
    ['Tres preguntas', 'Centro o regiones, Iglesia y Estado, y quién vota.'],
    ['Dos partidos', 'Conservadores y liberales, a mitad de siglo.'],
    ['Péndulo', '1863, federal y liberal; 1886, central y conservadora.'],
    ['Economía', 'El café cambió el país mientras los partidos peleaban.']), [
    x('pinta-tipos', 'Pinta cada idea con el partido que, en general, la defendía.', { doc: SIGLO, plumas: ['conservador', 'liberal'],
      ...P(['Un Estado central fuerte.', 0, '¿Quién quería un centro fuerte?'], ['Separar a la Iglesia del Estado.', 1, '¿Quién quería separarla?'], ['Más poder para las regiones.', 1, '¿Quién quería repartir el poder?'], ['La Iglesia como base del orden.', 0, '¿Quién veía así a la Iglesia?']), bien: 'Centro e Iglesia; regiones y libertades.' },
      'Los conservadores, centro e Iglesia; los liberales, regiones y separación.', 'Relee el párrafo que presenta a los dos partidos.'),
    x('linea-vida', 'Lleva cada rasgo a su constitución.', { doc: SIGLO, rot: ['Rionegro, 1863', 'Regeneración, 1886'],
      ...F(['Nueve estados con ejército', 0, 'Busca el nombre «Estados Unidos de Colombia».'], ['Un presidente fuerte', 1, 'Busca a Núñez y Caro.'], ['La Iglesia recibe la educación', 1, 'Busca el acuerdo con la Iglesia.'], ['Un país federal', 0, 'Busca la palabra en el párrafo 4.']), luz: [[4, 'un país federal'], [5, 'un país unitario']], bien: 'De un extremo al otro.' },
      'Rionegro fue federal, con ejércitos regionales; la de 1886, unitaria, presidencial y con la Iglesia.', 'Compara lo que hizo cada reforma: párrafos 4 y 5.'),
    x('donde-mirar', 'Lleva cada pregunta al párrafo donde la buscarías.', { doc: SIGLO,
      ...F(['¿Por qué se separó la Gran Colombia?', 1, 'Busca el comienzo que nombra la primera república.'], ['¿Qué producto se exportaba más?', 5, 'Busca el comienzo que nombra un cultivo.'], ['¿Qué tres preguntas cambiaban?', 0, 'Busca el comienzo sobre constituciones.']),
      luz: [[2, 'mal comunicadas'], [6, 'el principal producto'], [1, 'tres preguntas']], bien: 'Comienzo, segundo y último.' },
      'La separación está en el 2, el café en el 6 y las preguntas en el 1.', 'Lee solo la primera oración de cada párrafo.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: SIGLO, nums: [3, 5], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['En cada partido había ricos y pobres.', 0, 'Léela junto al párrafo 3.'], ['Dejar por fuera a un partido ayudó a que hubiera guerra.', 1, '¿Qué pasó después de que los liberales quedaran por fuera?'], ['Dos vecinos con ideas parecidas podían ser de partidos opuestos.', 1, '¿Por qué se era liberal o conservador muchas veces?'], ['Panamá se separó por una guerra de religión.', 2, '¿El texto da esa causa?']),
      luz: [[3, 'había ricos y pobres'], [5, 'casi por fuera del gobierno'], [3, 'por la familia o por el pueblo']], bien: 'La familia y el pueblo pesaban.' },
      'Ricos y pobres está escrito; la exclusión y la herencia del partido se deducen; la religión no.', 'Une lo que pasa antes con lo que pasa después.'),
    x('ajusta-alcance', 'Mueve cada perilla hasta que diga lo mismo que el texto.', { doc: SIGLO, filas: [{ antes: 'Los conservadores defendían el centro', topes: ['nunca', 'siempre y todos', 'en general'], va: 2 }, { antes: 'Con Rionegro hubo', topes: ['solo paz', 'libertades y guerras locales', 'solo guerra'], va: 1 }, { antes: 'La cifra de muertos de los Mil Días es', topes: ['un cálculo', 'exacta', 'falsa'], va: 0 }], mira: ['Busca las dos palabras que limitan la idea.', 'Relee el final del párrafo 4.', 'Busca «unos» y «según».'], luz: [[3, 'en general'], [4, 'muchas guerras locales'], [5, 'según los cálculos']], bien: 'En general, las dos cosas y un cálculo.' },
      'En general, libertades con guerras locales y una cifra calculada.', 'Busca en el texto la palabra que pone el límite.'),
    x('pasos-del-proceso', 'Ordena el siglo. El primer paso está en su puesto.', { doc: SIGLO, que: 'el siglo', de: 'De la Gran Colombia a Panamá', fija: 1, ini: [0, 3, 1, 4, 2], tiras: ['Se une la Gran Colombia.', 'Venezuela y Ecuador se separan.', 'Se escribe la de Rionegro.', 'Llega la Regeneración.', 'Guerra de los Mil Días.'], mira: ['', 'Ocurre en 1830.', 'Ocurre en 1863.', 'Ocurre en 1886.', 'Cierra el siglo.'], bien: 'Unión, separación, federal, central y guerra.' },
      'Primero la unión, en 1830 la separación, luego 1863, 1886 y la guerra.', 'Busca los años en el texto y ponlos en fila.'),
    x('comprueba-apuesta', 'Subraya en el párrafo 6 la oración que opone las **leyes** y los **recibos**.', { doc: SIGLO, nums: [6], apuesta: 'Una se escribía en leyes; la otra, en café.', ...S(['6.3'], { '6.0': 'Dice que las dos cosas pasaban a la vez.', '6.1': 'Da un dato de exportación.', '6.2': 'Dice qué llegó con el café.' }), bien: 'La imagen final resume la idea.' },
      'La última oración opone las constituciones a los recibos de café.', 'Busca la oración que cierra el texto con una imagen.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: SIGLO, lineas: ['El siglo discutió centro, Iglesia y voto.', 'Bolívar murió en Santa Marta.', 'Dos partidos nacieron a mitad de siglo.', 'Se pasó de un país federal a uno central.', 'La guerra empezó en 1899.', 'El café transformó la economía.'], ...S([1, 4], { 0: 'Es la idea que organiza el texto.', 2: 'Son los actores.', 3: 'Es el péndulo.', 5: 'Es el cambio económico.' }), bien: 'Preguntas, partidos, péndulo y café.' },
      'El lugar y el año son detalles; lo demás organiza el siglo.', 'Deja lo que explica los cambios del país.'),
  ]);

  const SIGLO20 = {
    id: 'icf-siglo20', title: 'La paz y sus intentos',
    ficha: { autor: 'Cuaderno de historia', fuente: 'Colección «Pasado presente»', fecha: 'Abril de 2026' },
    paras: [
      'Las primeras décadas del siglo XX trajeron ferrocarriles, café y la indemnización por Panamá. En las plantaciones y los pozos petroleros nacieron los sindicatos. En diciembre de 1928, en Ciénaga, el ejército disparó contra trabajadores en huelga de una bananera extranjera. Aún se discute cuántos murieron; nadie discute que marcó al país.',
      'En 1930 los liberales volvieron al poder y, pocos años después, hicieron reformas: derecho a la huelga, función social de la propiedad, más educación pública. Parte del país sintió que por fin avanzaba; otra parte, que se perdía el orden. Jorge Eliécer Gaitán, que hablaba del «país político» y del «país nacional», reunió multitudes. El 9 de abril de 1948 lo asesinaron en Bogotá.',
      'Su muerte no creó la violencia entre liberales y conservadores, que ya venía, pero la multiplicó. A los años que siguieron se les llama «La Violencia», con mayúscula: unos doscientos mil muertos y cientos de miles de personas que huyeron del campo. Entre 1953 y 1957 gobernó el general Rojas Pinilla. Para salir de la dictadura y de la guerra, los dos partidos crearon el Frente Nacional: se turnaron la presidencia durante dieciséis años.',
      'El Frente Nacional redujo la guerra entre partidos, pero cerró la puerta a los demás. Quien no era liberal ni conservador tenía muy difícil participar. En los años sesenta, en un mundo partido por la Guerra Fría, nacieron guerrillas como las FARC y el ELN, que decían luchar por la tierra y la igualdad. Más tarde aparecieron grupos paramilitares, que decían defenderse de ellas, y el narcotráfico, que financió a unos y a otros.',
      'La población civil puso la mayoría de las víctimas. Hubo desplazamiento, secuestros, masacres, reclutamiento de niños y ejecuciones de inocentes presentados como combatientes. Todos los grupos armados y también agentes del Estado cometieron crímenes. Decir esto no es repartir culpas por igual: es reconocer que ninguna víctima vale menos por quién la mató.',
      'Los intentos de paz también hacen parte de la historia. En 1990 el M-19 dejó las armas; un año después, una asamblea plural escribió una nueva Constitución. En 2016 el Estado y las FARC firmaron un acuerdo, rechazado por poca diferencia en un plebiscito y luego modificado. Creó una comisión de la verdad y una justicia especial. El conflicto no terminó del todo, pero miles de personas siguen vivas porque algo cambió.',
    ],
  };
  const l3 = leccion('icf-sc-historia-3', 'Siglo XX y conflicto armado', guion(
    ['De la huelga al 9 de abril', 'Sindicatos, reformas y la muerte de Gaitán.'],
    ['La Violencia y el Frente Nacional', 'Guerra entre partidos y un pacto que cerró la puerta a otros.'],
    ['El conflicto armado', 'Guerrillas, paramilitares, narcotráfico y Estado; las víctimas, sobre todo civiles.'],
    ['Intentos de paz', '1990, la Constitución de 1991, el acuerdo de 2016.']), [
    x('mapa-margen', 'Lleva al margen qué hace cada párrafo. Sobra una nota.', { doc: SIGLO20,
      ...F(['el comienzo del siglo y las huelgas', 0, 'Busca los sindicatos.'], ['reformas y Gaitán', 1, 'Busca el regreso de los liberales.'], ['La Violencia y el pacto', 2, 'Busca el turno en la presidencia.'], ['el origen del conflicto armado', 3, 'Busca los años sesenta.'], ['las víctimas', 4, 'Busca a la población civil.'], ['los intentos de paz', 5, 'Busca el año 1990.'], ['la llegada de los españoles', null, 'Eso fue siglos antes.']),
      luz: [[1, 'nacieron los sindicatos'], [2, 'hicieron reformas'], [3, 'el Frente Nacional'], [4, 'nacieron guerrillas'], [5, 'La población civil'], [6, 'Los intentos de paz']], bien: 'Huelgas, reformas, violencia, conflicto, víctimas y paz.' },
      'El texto recorre huelgas, reformas, La Violencia, el conflicto, las víctimas y la paz.', 'Lee el comienzo de cada párrafo y dale un nombre.'),
    x('linea-vida', 'Lleva cada hecho a su momento.', { doc: SIGLO20, rot: ['antes de 1950', 'de 1950 a 1989', 'desde 1990'],
      ...F(['La masacre de las bananeras', 0, 'Busca el año de Ciénaga.'], ['El Frente Nacional', 1, 'Busca qué vino después de Rojas.'], ['Nacen las FARC y el ELN', 1, 'Busca los años sesenta.'], ['La nueva Constitución', 2, 'Busca un año después de 1990.']), luz: [[1, '1928'], [4, 'años sesenta'], [6, 'En 1990']], bien: '1928, los cincuenta, los sesenta y 1991.' },
      'Bananeras 1928, Frente Nacional tras 1957, guerrillas en los sesenta y Constitución en 1991.', 'Busca la fecha o la década de cada hecho.'),
    x('genero-o-cita', 'Del Frente Nacional, ¿es un efecto **buscado** o **no buscado**?', { doc: SIGLO20, rot: ['buscado', 'no buscado'],
      ...F(['Salir de la dictadura', 0, '¿Para eso se creó?'], ['Reducir la guerra entre partidos', 0, '¿Para eso se creó?'], ['Cerrar la puerta a otros grupos', 1, '¿El texto lo da como meta o como resultado?'], ['Alimentar que algunos buscaran las armas', 1, '¿Para eso se creó?']), bien: 'Un pacto con efectos inesperados.' },
      'Salir de la dictadura y de la guerra era la meta; la exclusión y lo que siguió, no.', 'Mira para qué se creó y qué pasó después.'),
    x('descarta-prueba', 'Estas tres opciones son falsas. Ata cada una a la oración que la desmiente.', { doc: SIGLO20, nums: [1, 3, 5], pregunta: 'Queda en pie', queda: 'La mayoría de las víctimas fueron civiles.',
      ...T(['Se sabe exactamente cuántos murieron en Ciénaga.', 3, 'Busca lo que aún se discute.'], ['La violencia empezó con la muerte de Gaitán.', 4, 'Busca si ya venía.'], ['Solo un grupo cometió crímenes.', 10, 'Busca quiénes los cometieron.']), bien: 'Se discute, ya venía y todos.' },
      'La cifra se discute, la violencia ya venía y los crímenes fueron de todos los grupos y de agentes del Estado.', 'Saca la palabra clave: cuántos, empezó, solo.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: SIGLO20, nums: [4, 6], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['El narcotráfico financió a grupos enfrentados.', 0, 'Léela junto al final del párrafo 4.'], ['El país estaba dividido frente al acuerdo.', 1, '¿Cómo fue el resultado del plebiscito?'], ['Un contexto mundial influyó en el conflicto.', 1, '¿Qué pasaba en el mundo en los sesenta?'], ['El M-19 ganó la presidencia en 1990.', 2, '¿Se habla de esa elección?']),
      luz: [[4, 'financió a unos y a otros'], [6, 'por poca diferencia'], [4, 'la Guerra Fría']], bien: 'Poca diferencia: un país dividido.' },
      'El narcotráfico está escrito; la división y el contexto se deducen; la presidencia no aparece.', 'Piensa qué muestra un resultado tan cerrado.'),
    x('comprueba-apuesta', 'Subraya en el párrafo 5 la oración que **aclara** cómo se debe entender lo anterior.', { doc: SIGLO20, nums: [5], apuesta: 'Ninguna víctima vale menos.', ...S(['5.3'], { '5.0': 'Dice quiénes fueron la mayoría.', '5.1': 'Da ejemplos de lo que ocurrió.', '5.2': 'Dice quiénes cometieron crímenes.' }), bien: '«No es… es…» aclara.' },
      'La última oración aclara: no se trata de repartir culpas por igual, sino de reconocer a las víctimas.', 'Busca la oración que dice qué no es y qué sí es.'),
    x('balanza-tesis', 'Tesis: «el Frente Nacional trajo una paz incompleta». ¿Qué hace cada dato?', { doc: SIGLO20, tesis: 'El Frente Nacional trajo una paz incompleta',
      ...F(['Redujo la guerra entre liberales y conservadores.', 0, '¿Trajo algo de paz?'], ['Nacieron guerrillas en esos años.', 0, '¿Fue completa?'], ['Durante el pacto no hubo ningún grupo armado.', 1, 'Si fuera cierto, ¿sería incompleta?'], ['Duró un número par de años.', 2, '¿Habla de la paz?']), bien: 'Algo de paz y algo de guerra.' },
      'Reducir una guerra y ver nacer otra apoyan «incompleta»; no haber armados la debilitaría; el número par no pesa.', 'La tesis tiene dos partes: hubo paz y no fue completa.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: SIGLO20, lineas: ['Las huelgas y las reformas abrieron el siglo.', 'Rojas era general.', 'La Violencia llevó a un pacto que excluyó a otros.', 'El conflicto armado golpeó sobre todo a civiles.', 'La huelga fue en diciembre.', 'Hubo varios intentos de paz.'], ...S([1, 4], { 0: 'Es el comienzo.', 2: 'Es el puente entre dos guerras.', 3: 'Es el centro del texto.', 5: 'Es el cierre.' }), bien: 'Comienzo, pacto, conflicto y paz.' },
      'El grado y el mes son detalles; lo demás es el hilo del siglo.', 'Deja lo que explica cómo se llegó hasta hoy.'),
  ]);

  const CAJA = {
    id: 'icf-caja', title: 'Tres papeles en una caja de galletas',
    paras: [
      'Al morir doña Carmen Arango, su nieta, que estudia historia, abrió la caja de galletas donde guardaba «lo importante». Había tres papeles, envueltos en el mismo pañuelo.',
      'El primero era la copia de una carta de 1782. Un antepasado, tejedor de El Socorro, le contaba a un compadre: «Volvimos con las manos llenas de papeles firmados y ya no valen nada. Subieron otra vez el tabaco. A Galán lo mataron para que los demás aprendamos. Yo no aprendí a callarme; aprendí a leer lo que se firma».',
      'El segundo era un billete de 1886, con un mensaje en el reverso. Lo escribió un bisabuelo que había sido soldado del Estado Soberano de Santander: «Me licenciaron. Ya no hay Estado, ni ejército, ni bandera: todo se manda desde Bogotá. Dicen que así habrá orden. El cura abrió la escuela y echó al maestro liberal. Mi hermano está contento; yo no. En la mesa ya no hablamos».',
      'El tercero era la cédula de Carmen, con la fecha en que votó por primera vez: primero de diciembre de 1957. Ese día se decidía en un plebiscito si liberales y conservadores se turnarían el poder para salir de la dictadura y de la guerra entre ellos. Ninguna colombiana había votado antes en una elección nacional, aunque el derecho se había aprobado en 1954. Votaron más de un millón ochocientas mil mujeres. El mismo texto que confirmaba sus derechos reservaba los cargos a los dos partidos.',
      'Junto a la cédula había un recorte con una caricatura: una señora entra a votar y, detrás, el marido carga al niño y la olla. El dibujante quiso burlarse. La abuela había escrito encima, con esfero azul: «Ojalá».',
      'La nieta puso los tres papeles en fila. Uno hablaba de promesas incumplidas; otro, de un país que cambiaba de dueño; el último, de una puerta que se abría mientras otra quedaba cerrada. Comprendió por qué su abuela no los había guardado con las fotos, sino con las escrituras de la casa.',
    ],
  };
  const Q = preg(CAJA, 'sociales');
  return mundo('icf-sc-historia', 'Historia de Colombia', 'sociales', [l1, l2, l3], [
    ['icf-sc-historia-1', 'Los comuneros pactaron y el gobierno incumplió.', Q('«Papeles firmados que ya no valen nada» se refiere a:', ['Las cédulas de 1957', 'Las capitulaciones pactadas con los comuneros', 'La Constitución de 1886', 'Los Derechos del Hombre'], 1, 'La carta es de 1782 y nombra El Socorro, el tabaco y a Galán: habla de lo pactado con los comuneros.', 'Mira la fecha, el lugar y a quién nombra la carta.')],
    ['icf-sc-historia-1', 'El monopolio y los impuestos: causas de fondo.', Q('La frase «Subieron otra vez el tabaco» muestra una de las causas del descontento colonial:', ['La falta de escuelas', 'La guerra entre partidos', 'El voto femenino', 'Las cargas y monopolios de la Corona'], 3, 'El tabaco era un monopolio de la Corona, que subía sus cobros.', 'Recuerda qué reformas hicieron los Borbones.')],
    ['icf-sc-historia-2', '1886: del federalismo al centralismo.', Q('El cambio que cuenta el soldado es el paso de:', ['Un país federal a uno central', 'Una colonia a una república', 'Una dictadura a un pacto', 'Un reino a un imperio'], 0, '«Ya no hay Estado, ni ejército: todo se manda desde Bogotá».', 'Compara dónde se mandaba antes y dónde después.')],
    ['icf-sc-historia-2', 'La Iglesia recibió la educación en la Regeneración.', Q('«El cura abrió la escuela y echó al maestro liberal» ilustra:', ['La abolición de la esclavitud', 'La independencia', 'El papel de la Iglesia en la educación desde 1886', 'El origen de los sindicatos'], 2, 'La Regeneración acordó con la Iglesia que dirigiera la educación.', 'Piensa qué decidió la Constitución de ese año sobre la escuela.')],
    ['icf-sc-historia-3', 'Mira qué abre y qué cierra una reforma.', Q('«Una puerta que se abría mientras otra quedaba cerrada» quiere decir que el plebiscito:', ['Abrió escuelas y cerró iglesias', 'Permitió votar solo a los hombres', 'Confirmó derechos a las mujeres, pero reservó los cargos a dos partidos', 'Separó a Panamá'], 2, 'El mismo texto hizo las dos cosas.', 'Busca las dos cosas que hizo el mismo texto.')],
    ['icf-sc-historia-3', 'Una caricatura también es una fuente de su época.', Q('La palabra «Ojalá», escrita sobre la caricatura, muestra que la abuela:', ['Convirtió la burla en un deseo de mayor igualdad', 'Admiraba al dibujante', 'Quería que nadie votara', 'No entendió el dibujo'], 0, 'El dibujante se burlaba de que el hombre cuidara; ella lo desea.', 'Compara lo que quería el dibujante con lo que escribe ella.')],
  ]);
})());
;
//#archivo js/courses/preicfes-sc-mundo.js
// Preicfes · Sociales y Ciudadanas · mundo 7 «Historia del Mundo» (spec 2026-11-25-preicfes-estructura). Textos escritos para Zuka.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, F, T, P, S, preg, guion } = ICF;

  const REVO = {
    id: 'icf-revoluciones', title: 'Cuando el mundo cambió de máquinas y de dueño',
    ficha: { autor: 'Cuaderno de historia', fuente: 'Colección «Pasado presente»', fecha: 'Febrero de 2026' },
    paras: [
      'A finales del siglo XVIII ocurrieron, casi a la vez, dos clases de revolución. Unas cambiaron quién mandaba; otra cambió cómo se producía. Ninguna fue cosa de un día, y entre todas fabricaron buena parte del mundo en que vivimos.',
      'En 1776, trece colonias inglesas de América del Norte declararon su independencia. Su argumento era nuevo: todos los hombres nacen iguales, los gobiernos existen para proteger derechos y obtienen su poder del consentimiento de los gobernados. En la práctica, ese «todos» no incluía a las mujeres, a los pueblos indígenas ni a las personas esclavizadas.',
      'En Francia, el rey gobernaba con poder absoluto y la sociedad estaba dividida en estamentos. El clero y la nobleza casi no pagaban impuestos; el resto, la inmensa mayoría, sí. En 1789, con las cuentas en quiebra y el pan cada vez más caro, los representantes del pueblo se declararon Asamblea Nacional. En agosto proclamaron los Derechos del Hombre y del Ciudadano. Después vinieron la república, el Terror y, en 1799, Napoleón.',
      'La revolución que más lejos llevó la palabra «libertad» ocurrió en Haití. Allí, en 1791, se rebelaron miles de personas esclavizadas en las plantaciones de azúcar. En 1804 fundaron un país sin esclavos. Francia les cobró después una enorme suma por reconocerlo. Muchas historias olvidan mencionarlo; los dueños de esclavos de toda América, en cambio, no lo olvidaron un solo día.',
      'Mientras tanto, en Inglaterra, la máquina de vapor movía telares y, pronto, trenes y barcos. La Revolución Industrial multiplicó lo que se producía y llenó las ciudades de obreros, entre ellos niños, con jornadas de doce o más horas. Surgieron dos grupos con intereses opuestos: quienes tenían las fábricas y quienes solo tenían su trabajo.',
      'Del choque nacieron los sindicatos, las leyes laborales y nuevas ideas. El liberalismo defendía la propiedad y las libertades individuales; el socialismo, que la riqueza se repartiera. El voto se fue ampliando, despacio: primero algunos propietarios, luego los hombres, mucho más tarde las mujeres. La democracia no fue un regalo de las revoluciones, sino una pelea que ellas dejaron abierta.',
    ],
  };
  const l1 = leccion('icf-sc-mundo-1', 'Revoluciones y democracia', guion(
    ['Dos clases', 'Políticas: quién manda. Industrial: cómo se produce.'],
    ['Derechos para ¿todos?', 'La palabra era universal; la práctica, no.'],
    ['Haití', 'La revolución hecha por personas esclavizadas.'],
    ['Después', 'Sindicatos, leyes, liberalismo, socialismo y un voto que se amplía despacio.']), [
    x('linea-vida', 'Lleva cada hecho a su revolución.', { doc: REVO, rot: ['Estados Unidos', 'Francia', 'Haití'],
      ...F(['Trece colonias se independizan', 0, 'Busca el año 1776.'], ['Se proclaman los Derechos del Hombre', 1, 'Busca el año 1789.'], ['Se funda un país sin esclavos', 2, 'Busca el año 1804.'], ['Gobierna Napoleón', 1, 'Busca el año 1799.']), luz: [[2, 'trece colonias'], [3, 'En agosto proclamaron'], [4, 'un país sin esclavos']], bien: '1776, 1789 y 1804.' },
      'Las colonias en 1776; Derechos y Napoleón en Francia; un país sin esclavos en Haití.', 'Busca en qué párrafo del texto aparece cada hecho.'),
    x('genero-o-cita', '¿Es un cambio **político** o **de la producción**?', { doc: REVO, rot: ['político', 'de la producción'],
      ...F(['El pueblo se declara Asamblea Nacional', 0, '¿Cambia quién manda o cómo se produce?'], ['La máquina de vapor mueve telares', 1, '¿Cambia quién manda o cómo se produce?'], ['Se reconocen derechos del ciudadano', 0, '¿Cambia quién manda o cómo se produce?'], ['Las ciudades se llenan de obreros', 1, '¿Cambia quién manda o cómo se produce?']), bien: 'Mandar y producir.' },
      'La asamblea y los derechos cambian el poder; el vapor y los obreros, la producción.', 'Pregunta si habla de gobierno o de fábricas.'),
    x('pista-tipo', 'Ata cada idea a quien la defendía o la vivía.', { doc: REVO, lineas: ['El gobierno nace del consentimiento.', 'Libertades individuales y propiedad.', 'Que la riqueza se reparta.', 'Un país fundado sin esclavos.'],
      ...T(['colonias de América del Norte', 0, '¿Quién explicó para qué existen los gobiernos?'], ['liberalismo', 1, '¿Cuál defiende al individuo?'], ['socialismo', 2, '¿Cuál defiende repartir?'], ['revolución haitiana', 3, '¿Quiénes eran antes esclavizados?']), bien: 'Cada idea, su origen.' },
      'Consentimiento en Norteamérica, libertades en el liberalismo, reparto en el socialismo y Haití sin esclavos.', 'Relee los párrafos 2, 4 y 6: ahí está cada idea.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: REVO, nums: [2, 4], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['Las colonias se independizaron en 1776.', 0, 'Léela junto al párrafo 2.'], ['Haití asustó a los dueños de esclavos.', 1, '¿Por qué no lo olvidaron un solo día?'], ['La declaración prometía más de lo que cumplió.', 1, '¿A quiénes dejaba por fuera?'], ['Haití le declaró la guerra a Inglaterra.', 2, '¿El texto las une?']),
      luz: [[2, 'En 1776'], [4, 'no lo olvidaron'], [2, 'no incluía']], bien: 'No olvidar puede ser temer.' },
      'El año está escrito; el temor y la promesa incumplida se deducen; la guerra no aparece.', 'Piensa por qué a alguien le importaría tanto Haití.'),
    x('descarta-prueba', 'Estas tres opciones son falsas. Ata cada una a la oración que la desmiente.', { doc: REVO, nums: [3, 5, 6], pregunta: 'Queda en pie', queda: 'El voto se amplió poco a poco.',
      ...T(['En Francia todos pagaban impuestos por igual.', 1, 'Busca quiénes casi no pagaban.'], ['En las fábricas no había niños.', 6, 'Busca quiénes llenaron las ciudades.'], ['La democracia llegó completa con las revoluciones.', [10, 11], 'Busca qué dejaron las revoluciones.']), bien: 'Casi no, entre ellos, pelea abierta.' },
      'El clero y la nobleza casi no pagaban, había niños y la democracia quedó como pelea abierta.', 'Saca la palabra clave: impuestos, niños, completa.'),
    x('balanza-tesis', 'Tesis: «la Revolución francesa tuvo causas económicas». ¿Qué hace cada dato?', { doc: REVO, tesis: 'Tuvo causas económicas',
      ...F(['Las cuentas estaban en quiebra.', 0, '¿Habla de dinero?'], ['El pan estaba cada vez más caro.', 0, '¿Habla de dinero?'], ['Ese año la cosecha fue abundante y barata.', 1, 'Si fuera cierto, ¿quedaría la causa del pan?'], ['El rey usaba peluca.', 2, '¿Cambia la economía?']), bien: 'Quiebra y pan.' },
      'La quiebra y el pan la apoyan; una cosecha barata la debilitaría; la peluca no pesa.', 'Pregunta si el dato tiene que ver con precios o cuentas.'),
    x('bisagras', 'Pon en cada hueco la palabra que une. Sobran dos.', { doc: REVO, pares: [['La palabra era «todos»,', 'muchos quedaban por fuera.'], ['Las jornadas eran larguísimas;', 'nacieron los sindicatos.'], ['El pueblo protestó', 'el pan era muy caro.']],
      ...F(['pero', 0, 'Contrasta: ¿dónde lo segundo no es lo prometido?'], ['por eso', 1, 'Trae el resultado: ¿dónde lo segundo sale de lo primero?'], ['porque', 2, 'Trae la causa: ¿dónde lo segundo explica lo primero?'], ['es decir,', null, 'Repetiría lo mismo: ninguna pareja repite.'], ['para que', null, 'Anunciaría un propósito: aquí nadie lo busca.']), bien: 'Contraste, resultado y causa.' },
      'La promesa contrasta, las jornadas traen sindicatos y el pan explica la protesta.', 'Di qué hace la segunda idea con la primera.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: REVO, lineas: ['Hubo revoluciones políticas y una de la producción.', 'Las colonias eran trece.', 'Proclamaron derechos que no alcanzaban a todos.', 'Haití fundó un país sin esclavos.', 'Los Derechos se proclamaron en agosto.', 'El voto y las leyes laborales llegaron por luchas.'], ...S([1, 4], { 0: 'Es la idea del comienzo.', 2: 'Es la tensión central.', 3: 'Es el caso más radical.', 5: 'Es el cierre.' }), bien: 'Dos clases, límites, Haití y luchas.' },
      'El número y el mes son detalles; lo demás es el hilo.', 'Deja lo que explica qué cambió y para quién.'),
  ]);

  const GUERRA = {
    id: 'icf-guerras', title: 'Treinta años de guerra y cuarenta de miedo',
    ficha: { autor: 'Cuaderno de historia', fuente: 'Colección «Pasado presente»', fecha: 'Marzo de 2026' },
    paras: [
      'A comienzos del siglo XX las potencias europeas competían por colonias, mercados y prestigio, y se habían repartido en dos alianzas. El 28 de junio de 1914 un nacionalista mató en Sarajevo al heredero de Austria-Hungría. En pocas semanas, por el juego de las alianzas, media Europa estaba en guerra. El disparo fue la chispa; la pólvora llevaba años guardada.',
      'La Primera Guerra Mundial duró hasta 1918 y dejó alrededor de diez millones de soldados muertos. En plena guerra, en 1917, una revolución llevó al poder en Rusia a los bolcheviques, que se proponían construir el socialismo. El Tratado de Versalles, en 1919, culpó a Alemania y le impuso pagos enormes. Muchos alemanes lo vivieron como una humillación.',
      'En 1929 quebró la bolsa de Nueva York y la crisis se regó por el mundo. Sin trabajo y con miedo, mucha gente escuchó a quienes ofrecían orden y culpables. En Italia ya gobernaba el fascismo; en 1933 Hitler llegó al poder en Alemania por vías legales y acabó con la democracia. El nazismo convirtió el racismo en política de Estado.',
      'La Segunda Guerra Mundial comenzó en 1939 con la invasión de Polonia. Murieron entre sesenta y ochenta millones de personas, la mayoría civiles. En el Holocausto, el régimen nazi asesinó a unos seis millones de judíos, y también a gitanos, personas con discapacidad, opositores y otros grupos. La guerra terminó en 1945, después de que Estados Unidos lanzara bombas atómicas sobre Hiroshima y Nagasaki.',
      'Ese mismo año se fundó la Organización de las Naciones Unidas y, en 1948, se proclamó la Declaración Universal de los Derechos Humanos. Pero los vencedores se separaron. Estados Unidos, capitalista, y la Unión Soviética, comunista, armaron bloques rivales. Como las dos tenían bombas capaces de destruirlo todo, no se atacaron de frente: fue una guerra «fría».',
      'Fría para ellas. En Corea, Vietnam, Angola o Centroamérica, los bloques apoyaron a bandos distintos y la guerra fue muy caliente. En América Latina, el miedo al comunismo sirvió para justificar golpes militares. El Muro de Berlín, levantado en 1961 para que nadie se fuera del lado oriental, cayó en 1989; dos años después dejó de existir la Unión Soviética.',
    ],
  };
  const l2 = leccion('icf-sc-mundo-2', 'Guerras y Guerra Fría', guion(
    ['1914', 'Alianzas, colonias y nacionalismo: un disparo fue la chispa.'],
    ['Entre guerras', 'Versalles, la crisis del 29, fascismo y nazismo.'],
    ['1939–1945', 'La mayoría de las víctimas, civiles; el Holocausto; las bombas atómicas.'],
    ['Guerra Fría', 'Dos bloques que no se atacan de frente y pelean en otros países.']), [
    x('pasos-del-proceso', 'Ordena los hechos. El primero está en su puesto.', { doc: GUERRA, que: 'los hechos', de: 'De Sarajevo al Muro', fija: 1, ini: [0, 3, 1, 4, 2], tiras: ['Atentado de Sarajevo.', 'Tratado de Versalles.', 'Crisis de la bolsa.', 'Invasión de Polonia.', 'Cae el Muro de Berlín.'], mira: ['', 'Se firma un año después de la guerra.', 'Ocurre en 1929.', 'Empieza la segunda guerra.', 'Ocurre en 1989.'], bien: '1914, 1919, 1929, 1939 y 1989.' },
      'Sarajevo 1914, Versalles 1919, crisis 1929, Polonia 1939 y el Muro 1989.', 'Busca el año de cada uno y ponlos en fila.'),
    x('genero-o-cita', 'De la Primera Guerra, ¿es **causa de fondo** o **detonante**?', { doc: GUERRA, rot: ['de fondo', 'detonante'],
      ...F(['La competencia por colonias', 0, '¿Venía de años?'], ['El atentado de Sarajevo', 1, '¿Fue lo que disparó todo?'], ['Las dos alianzas', 0, '¿Venía de años?'], ['El afán de prestigio de las potencias', 0, '¿Venía de años?']), bien: 'La pólvora y la chispa.' },
      'Colonias, alianzas y prestigio venían de años; el atentado la disparó.', 'Pregunta si ocurrió ese día o se venía guardando.'),
    x('pista-tipo', 'Ata cada hecho a su consecuencia en el texto.', { doc: GUERRA, lineas: ['El Tratado de Versalles', 'La crisis de 1929', 'La Segunda Guerra', 'El miedo al comunismo'],
      ...T(['humillación en Alemania', 0, '¿Cuál le impuso pagos?'], ['gente que busca orden y culpables', 1, '¿Cuál dejó sin trabajo?'], ['fundación de la ONU', 2, '¿Cuál terminó en 1945?'], ['golpes militares justificados', 3, '¿Cuál se usó en América Latina?']), bien: 'Cada hecho, su efecto.' },
      'Versalles humilló, la crisis dio miedo, la guerra llevó a la ONU y el miedo justificó golpes.', 'Busca qué cuenta el texto justo después de cada hecho.'),
    x('descarta-prueba', 'Estas tres opciones son falsas. Ata cada una a la oración que la desmiente.', { doc: GUERRA, nums: [3, 4, 6], pregunta: 'Queda en pie', queda: 'La Guerra Fría fue violenta en varios países.',
      ...T(['Hitler llegó al poder con un golpe militar.', 2, 'Busca por qué vías llegó.'], ['La mayoría de los muertos fueron soldados.', 5, 'Busca quiénes fueron la mayoría.'], ['El Muro se hizo para que no entraran extranjeros.', 11, 'Busca para qué se levantó.']), bien: 'Legales, civiles y salir.' },
      'Llegó por vías legales, la mayoría fueron civiles y el Muro evitaba que se fueran.', 'Saca la palabra clave: Hitler, muertos, Muro.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: GUERRA, nums: [5, 6], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['La Declaración Universal es de 1948.', 0, 'Léela junto al párrafo 5.'], ['Las armas atómicas no impidieron otras guerras.', 1, '¿Dónde fue caliente la guerra?'], ['Los derechos humanos fueron en parte una respuesta a la guerra.', 1, '¿Qué había pasado justo antes?'], ['La ONU fue idea de Rusia.', 2, '¿Se dice de quién fue la idea?']),
      luz: [[5, 'en 1948'], [6, 'muy caliente'], [5, 'Ese mismo año']], bien: 'El orden de los hechos ayuda a deducir.' },
      'El año está escrito; las otras guerras y la respuesta al horror se deducen; el autor de la idea no.', 'Une lo que pasó antes con lo que pasó después.'),
    x('ajusta-alcance', 'Mueve cada perilla hasta que diga lo mismo que el texto.', { doc: GUERRA, filas: [{ antes: 'La Guerra Fría fue «fría»', topes: ['en todo el mundo', 'en ninguna parte', 'entre las dos potencias'], va: 2 }, { antes: 'El Holocausto asesinó a', topes: ['solo judíos', 'judíos y también otros grupos', 'solo opositores'], va: 1 }, { antes: 'La Unión Soviética dejó de existir', topes: ['en 1991', 'en 1989', 'en 1961'], va: 0 }], mira: ['Relee dónde fue caliente.', 'Relee a quiénes asesinó.', 'Suma dos años a la caída del Muro.'], luz: [[6, 'Fría para ellas'], [4, 'y también a gitanos'], [6, 'dos años después']], bien: 'Ellas, varios y 1991.' },
      'Fría entre potencias, víctimas de varios grupos y fin en 1991.', 'Busca en el texto la oración exacta de cada perilla.'),
    x('balanza-tesis', 'Tesis: «la crisis económica ayudó al ascenso del nazismo». ¿Qué hace cada dato?', { doc: GUERRA, tesis: 'La crisis ayudó al nazismo',
      ...F(['El voto nazi creció cuando creció el desempleo.', 0, '¿Crecieron a la vez?'], ['El voto nazi ya era mayoría antes de la crisis.', 1, 'Si fuera cierto, ¿habría ayudado la crisis?'], ['Hitler había nacido en Austria.', 2, '¿Habla de la crisis?']), bien: 'El orden en el tiempo importa.' },
      'Crecer con el desempleo la apoya; ser mayoría antes la debilitaría; el lugar de nacimiento no pesa.', 'Pregunta qué ocurrió primero y qué vino después.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: GUERRA, lineas: ['Las alianzas convirtieron un atentado en guerra mundial.', 'El atentado fue en junio.', 'Versalles y la crisis abonaron el nazismo.', 'La segunda guerra mató sobre todo a civiles.', 'La bolsa estaba en Nueva York.', 'Dos bloques se enfrentaron sin atacarse de frente.'], ...S([4, 1], { 0: 'Es el comienzo.', 2: 'Es el puente entre guerras.', 3: 'Es el centro del texto.', 5: 'Es la Guerra Fría.' }), bien: 'Alianzas, nazismo, civiles y bloques.' },
      'El mes y la ciudad son detalles; lo demás une los hechos.', 'Deja lo que explica por qué pasó lo siguiente.'),
  ]);

  const LIBRES = {
    id: 'icf-descolonizacion', title: 'Los que no esperaron permiso',
    ficha: { autor: 'Cuaderno de historia', fuente: 'Colección «Pasado presente»', fecha: 'Abril de 2026' },
    paras: [
      'En 1945, cerca de un tercio de la población del mundo vivía en territorios gobernados por otro país. Treinta años después, casi todas esas colonias eran Estados independientes. A ese proceso se le llama descolonización. Las potencias europeas habían quedado debilitadas por la guerra, pero eso no basta para explicarlo: había, sobre todo, millones de personas que no pensaban seguir esperando.',
      'La India mostró un camino. Mohandas Gandhi propuso la desobediencia civil no violenta: no pagar impuestos injustos, no comprar telas inglesas, caminar cientos de kilómetros para fabricar sal, cosa que estaba prohibida. En 1947 se logró la independencia. El país nació partido en dos, la India, de mayoría hindú, y Pakistán, de mayoría musulmana; en la partición murieron cientos de miles de personas.',
      'Otros caminos fueron armados. Argelia peleó casi ocho años contra Francia, hasta 1962. En muchos lugares de África, las fronteras que heredaron los nuevos países habían sido trazadas en Europa, con regla, sin preguntar quién vivía a cada lado. Parte de las guerras que vinieron después nació en esas rayas.',
      'En Sudáfrica el problema era otro: una minoría blanca gobernaba el país y, desde 1948, había convertido la segregación en ley. El apartheid decía dónde podía vivir, estudiar o sentarse cada persona según su color. Nelson Mandela pasó veintisiete años preso. En 1994, en las primeras elecciones en que todos pudieron votar, fue elegido presidente.',
      'También dentro de países independientes hubo quienes exigieron que la palabra «todos» se cumpliera. En 1955, en Estados Unidos, Rosa Parks se negó a ceder su puesto en un bus; el boicot que siguió dio a conocer a Martin Luther King. En 1964 y 1965 se aprobaron leyes contra la segregación y a favor del voto. Las mujeres, los estudiantes, los pueblos indígenas y, más tarde, las personas LGBT organizaron sus propios movimientos.',
      'Un movimiento social no es un partido ni un ejército: es gente que se organiza, fuera de las instituciones, para cambiar algo que considera injusto. Sus herramientas son la marcha, el boicot, la huelga, el arte, la ley. Casi nunca gana todo lo que pide. Pero, cuando gana algo, lo que antes parecía imposible empieza a parecer de sentido común.',
    ],
  };
  const l3 = leccion('icf-sc-mundo-3', 'Descolonización y movimientos sociales', guion(
    ['Descolonización', 'En treinta años casi todas las colonias fueron Estados.'],
    ['Dos caminos', 'La no violencia de la India y la guerra de Argelia.'],
    ['Fronteras y apartheid', 'Rayas trazadas en Europa y segregación hecha ley.'],
    ['Movimientos sociales', 'Gente organizada, fuera de las instituciones, para cambiar algo injusto.']), [
    x('pinta-tipos', 'Pinta cada hecho con su lugar.', { doc: LIBRES, plumas: ['India', 'Sudáfrica', 'Estados Unidos'],
      ...P(['Caminar para fabricar sal.', 0, 'Busca quién propuso la no violencia.'], ['Apartheid desde 1948.', 1, 'Busca dónde la segregación fue ley así.'], ['Rosa Parks no cede su puesto.', 2, 'Busca el boicot del bus.'], ['No comprar telas inglesas.', 0, 'Busca quién propuso la no violencia.'], ['Mandela, presidente en 1994.', 1, 'Busca las primeras elecciones de todos.']), bien: 'Sal, apartheid y bus.' },
      'La sal y las telas son de la India; apartheid y Mandela, de Sudáfrica; Parks, de Estados Unidos.', 'Busca el nombre propio que aparece en cada párrafo.'),
    x('genero-o-cita', '¿Es una acción **no violenta** o **armada**?', { doc: LIBRES, rot: ['no violenta', 'armada'],
      ...F(['Boicot a los buses', 0, '¿Se usan armas ahí?'], ['La guerra de Argelia', 1, '¿Se usan armas ahí?'], ['No pagar impuestos injustos', 0, '¿Se usan armas ahí?'], ['Negarse a ceder un puesto', 0, '¿Se usan armas ahí?']), bien: 'Desobedecer también es luchar.' },
      'Boicot, impuestos y el puesto son desobediencia; Argelia fue una guerra.', 'Pregunta si alguien usa la fuerza contra otros.'),
    x('mapa-margen', 'Lleva al margen qué hace cada párrafo. Sobra una nota.', { doc: LIBRES,
      ...F(['define la descolonización', 0, 'Busca «se le llama».'], ['un camino sin violencia y su costo', 1, 'Busca a Gandhi.'], ['caminos armados y fronteras', 2, 'Busca la regla.'], ['segregación hecha ley', 3, 'Busca el apartheid.'], ['luchas dentro de países independientes', 4, 'Busca el bus.'], ['define movimiento social', 5, 'Busca «no es un partido».'], ['la vida de un rey', null, 'No aparece ningún rey.']),
      luz: [[1, 'se le llama descolonización'], [2, 'no violenta'], [3, 'con regla'], [4, 'El apartheid'], [5, 'Rosa Parks'], [6, 'Un movimiento social']], bien: 'Definir, dos caminos, apartheid, luchas y definir.' },
      'Abre con una definición, recorre casos y cierra con otra definición.', 'Mira de qué caso o idea habla cada párrafo.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: LIBRES, nums: [2, 3], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['La India se independizó en 1947.', 0, 'Léela junto al párrafo 2.'], ['Una independencia sin guerra puede traer violencia.', 1, '¿Qué pasó en la partición?'], ['Algunas fronteras separaron a un mismo pueblo.', 1, '¿A quién no se le preguntó?'], ['Francia ganó la guerra de Argelia.', 2, '¿Hasta cuándo peleó Argelia y qué logró?']),
      luz: [[2, 'En 1947'], [2, 'en la partición'], [3, 'sin preguntar']], bien: 'Una raya puede partir un pueblo.' },
      'El año está escrito; la violencia de la partición y los pueblos divididos se deducen; que ganara Francia no.', 'Une lo que hicieron con lo que pasó después.'),
    x('cambia-palabra', 'Pon en cada hueco lo que dice lo mismo. Sobran dos.', { doc: LIBRES, frases: [[2, 'propuso la ', 'desobediencia civil', ' no violenta'], [4, 'había convertido la ', 'segregación', ' en ley'], [5, 'el ', 'boicot', ' que siguió']],
      ...F(['negativa a cumplir normas injustas', 0, '¿Qué hacían con los impuestos y la sal?'], ['separación por el color', 1, '¿Qué decidía dónde vivir o sentarse?'], ['acuerdo de no usar el servicio', 2, '¿Qué hizo la gente con los buses?'], ['unión de todos', null, 'Es lo contrario de una de ellas.'], ['desfile militar', null, 'Aquí no hay ejércitos.']), bien: 'Palabras de la ciudadanía.' },
      'Desobedecer es no cumplir lo injusto, segregar es separar y boicotear es dejar de usar.', 'Mira los ejemplos que da el texto alrededor.'),
    x('comprueba-apuesta', 'Subraya en el párrafo 1 la oración que dice que **una causa no basta**.', { doc: LIBRES, nums: [1], apuesta: 'Europa débil no explica todo.', ...S(['1.3'], { '1.0': 'Da la situación del comienzo.', '1.1': 'Da la situación treinta años después.', '1.2': 'Le pone nombre al proceso.' }), bien: '«Pero eso no basta» suma otra causa.' },
      'La última oración reconoce la debilidad de Europa y dice que no basta para explicarlo.', 'Busca la oración que reconoce una causa y agrega otra.'),
    x('balanza-tesis', 'Tesis: «un movimiento social puede cambiar las leyes». ¿Qué hace cada dato?', { doc: LIBRES, tesis: 'Un movimiento social puede cambiar las leyes',
      ...F(['Después del boicot y las marchas se aprobaron leyes.', 0, '¿Hubo un cambio legal?'], ['Las leyes ya estaban aprobadas antes de las marchas.', 1, 'Si fuera cierto, ¿habrían cambiado por ellas?'], ['El bus era amarillo.', 2, '¿Habla de leyes?']), bien: 'El orden de los hechos decide.' },
      'Leyes después de las marchas la apoyan; si fueran de antes, la debilitarían; el color no pesa.', 'Mira en cada dato qué pasó primero: ¿las marchas o las leyes?'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: LIBRES, lineas: ['En treinta años casi todas las colonias se independizaron.', 'Fabricar sal estaba prohibido.', 'Hubo caminos pacíficos y armados, con costos.', 'Se luchó también contra la segregación.', 'Mandela estuvo veintisiete años preso.', 'Los movimientos cambian lo que parece posible.'], ...S([1, 4], { 0: 'Es el proceso.', 2: 'Son los caminos.', 3: 'Es la otra lucha.', 5: 'Es la conclusión.' }), bien: 'Proceso, caminos, segregación y conclusión.' },
      'La sal y los años de cárcel son detalles; lo demás es el hilo.', 'Deja lo que explica el proceso, no un solo caso.'),
  ]);

  const SOPA = {
    id: 'icf-carta-berlin', title: 'La mesa de los abuelos',
    paras: [
      'En una residencia para mayores de una ciudad europea, cuatro personas comparten la mesa del almuerzo. La directora les pidió que contaran, para un libro, qué día cambió su vida. Estas son sus respuestas.',
      'Greta, de noventa y un años, habló de su padre. «En 1932 era obrero y se quedó sin trabajo. Tenía hambre y vergüenza. Un partido le ofreció un plato de sopa, un uniforme y alguien a quien culpar. Nunca le perdoné el uniforme. La sopa, sí. Cuando oigo hoy que todo se arreglaría si se fueran los de afuera, vuelvo a oler esa sopa».',
      'Samuel, de ochenta y ocho, nació en una colonia africana. «El mapa de mi país lo dibujaron en una oficina, a cinco mil kilómetros. La raya pasaba por el patio de mi abuela: la cocina quedó de un lado y la letrina del otro. En 1960 nos dieron bandera. La raya la dejaron. He vivido dos guerras y en las dos se peleaba por el patio de mi abuela».',
      'Irina, de ochenta y cuatro, vivía en Berlín oriental. «Una mañana de agosto de 1961 amaneció el alambre. Mi novio trabajaba al otro lado. Nos hacíamos señas desde una ventana con un espejo. Cuando cayó el muro, veintiocho años después, fui a buscarlo. Tenía nietos. Me mostró un cajón: adentro estaba el espejo».',
      'Marie, de ochenta y seis, nació en Haití. «En la escuela, el primer día, nos hacían decir una fecha: 1804. Mi abuela contaba que una mujer de la familia cortó caña encadenada y murió siendo dueña de un pedazo de tierra y de su nombre. También contaba que la libertad nos la cobraron: Francia exigió una fortuna por perder a sus esclavos y el país pagó durante más de un siglo».',
      'La directora publicó las cuatro historias sin cambiar una palabra. En el prólogo escribió: «Los libros de historia cuentan que hubo una revolución, una crisis, un reparto y un muro. Aquí se ve qué se siente cuando la historia entra a la casa sin tocar la puerta».',
      'Un lector le escribió para quejarse: cuatro recuerdos, dijo, no son pruebas de nada. Ella le contestó que tenía razón: no prueban lo que pasó en el mundo. Prueban que pasó en alguien, y que todavía duele cuando se sirve la sopa.',
    ],
  };
  const Q = preg(SOPA, 'sociales');
  return mundo('icf-sc-mundo', 'Historia del Mundo', 'sociales', [l1, l2, l3], [
    ['icf-sc-mundo-1', 'Haití: la revolución de los esclavizados, en 1804.', Q('La fecha que Marie repetía en la escuela recuerda:', ['La caída de Napoleón', 'La fundación de un país por quienes habían sido esclavizados', 'La llegada de los españoles', 'El fin de la Guerra Fría'], 1, 'En 1804 nació Haití, fundado por personas que habían sido esclavizadas.', 'Recuerda qué pasó en Haití ese año.')],
    ['icf-sc-mundo-1', 'La palabra «libertad» y su costo.', Q('«La libertad nos la cobraron» muestra una contradicción con los ideales de 1789 porque:', ['Francia proclamó la libertad y exigió dinero por la de otros', 'Haití no quería ser libre', 'Los ideales eran solo económicos', 'Haití era más rico que Francia'], 0, 'El país que proclamó los Derechos del Hombre cobró por perder a sus esclavos.', 'Une lo que Francia proclamó con lo que exigió.')],
    ['icf-sc-mundo-2', 'Las condiciones económicas influyen en la política.', Q('La historia del padre de Greta ayuda a entender por qué algunas personas apoyaron un régimen autoritario:', ['Por amor a la democracia', 'Por el desempleo, el hambre y un culpable que les ofrecieron', 'Porque odiaban la sopa', 'Por orden de un juez'], 1, 'Sin trabajo y con vergüenza, le ofrecieron comida, uniforme y alguien a quien culpar.', 'Mira qué le faltaba y qué le ofrecieron.')],
    ['icf-sc-mundo-2', 'Culpar a un grupo simplifica un problema.', Q('Cuando Greta dice «vuelvo a oler esa sopa», advierte que:', ['La comida de hoy es mala', 'Extraña a su padre', 'El discurso que culpa a los de afuera se parece al de entonces', 'Le gusta cocinar'], 2, 'Compara el discurso actual con el que sedujo a su padre.', 'Lee la frase que va justo antes de la sopa.')],
    ['icf-sc-mundo-2', 'El Muro dividió Berlín desde 1961 hasta 1989.', Q('El relato de Irina ilustra una consecuencia de la Guerra Fría:', ['La división de familias y personas por la separación en bloques', 'El reparto de África', 'La crisis de la bolsa', 'La Revolución Industrial'], 0, 'El muro separó a quienes vivían a cada lado.', 'Piensa qué separó a Irina de su novio.')],
    ['icf-sc-mundo-2', 'Un testimonio prueba lo vivido, no lo general.', Q('La respuesta de la directora al lector reconoce que los testimonios:', ['Son falsos', 'Sirven para conocer cómo se vivió, no para probar lo general', 'Reemplazan los libros de historia', 'No sirven para nada'], 1, 'No prueban lo que pasó en el mundo; prueban que pasó en alguien.', 'Compara lo que dice que no prueban y lo que sí.')],
    ['icf-sc-mundo-3', 'Muchas fronteras africanas se trazaron en Europa.', Q('La imagen de la raya en el patio de la abuela muestra que:', ['La casa era muy grande', 'La abuela construyó mal', 'Las fronteras coloniales ignoraron a quienes vivían allí', 'El mapa era pequeño'], 2, 'El mapa se dibujó lejos, sin tener en cuenta a la gente.', 'Mira dónde dibujaron el mapa.')],
    ['icf-sc-mundo-3', 'La independencia no siempre cambió las fronteras.', Q('La frase «nos dieron bandera. La raya la dejaron» sugiere que la independencia:', ['No ocurrió', 'Resolvió todos los problemas', 'Fue pagada con dinero', 'Dejó sin resolver problemas heredados de la Colonia'], 3, 'Hubo país nuevo, pero con la frontera que causó guerras.', 'Compara lo que cambió con lo que quedó igual.')],
  ]);
})());
;
//#archivo js/courses/preicfes-sc-geografia.js
// Preicfes · Sociales y Ciudadanas · mundo 8 «Territorio y Ambiente» (spec 2026-11-25-preicfes-estructura). Textos escritos para Zuka.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, F, T, P, S, preg, guion } = ICF;

  const REGIONES = {
    id: 'icf-regiones', title: 'Un país en seis pedazos que se tocan',
    ficha: { autor: 'Cuaderno de geografía', fuente: 'Colección «Territorios»', fecha: 'Febrero de 2026' },
    paras: [
      'Colombia suele dividirse en seis regiones naturales: Caribe, Pacífica, Andina, Orinoquía, Amazonía e Insular. La división mira el relieve, el clima y la vegetación. No es una reja: hay municipios con un pie en cada lado, y la gente, los ríos y las mercancías las cruzan todos los días.',
      'La cordillera de los Andes entra por el sur y se abre en tres ramales. Por eso, cerca de la línea del ecuador, el clima depende sobre todo de la altura: cada mil metros que se suben, la temperatura baja unos seis grados. En un viaje de dos horas se pasa del plátano al frailejón. En la Andina vive la mayor parte de la población, aunque ocupa cerca de la cuarta parte del territorio.',
      'La Amazonía y la Orinoquía, juntas, son más de la mitad del país y tienen menos de una décima parte de sus habitantes. El Pacífico es uno de los lugares más lluviosos del mundo; La Guajira, en el Caribe, es casi un desierto. La densidad de población, que es el número de habitantes por kilómetro cuadrado, cambia muchísimo de un lugar a otro.',
      'Un mapa no muestra todo: escoge. El mapa político muestra límites; el físico, montañas y ríos; el temático, un solo asunto, como las lluvias o el desempleo. La escala dice cuánto se redujo la realidad. En un mapa 1 : 1 000 000, un centímetro son diez kilómetros. Con una escala más grande, por ejemplo 1 : 10 000, cabe menos territorio y se ven más detalles.',
      'La población también se mueve. A mediados del siglo XX, la mayoría de los colombianos vivía en el campo; hoy, unas tres de cada cuatro personas viven en ciudades. Unos migraron buscando trabajo o estudio; muchos otros huyeron de la violencia. Las ciudades crecieron rápido y sin plan, y en sus bordes surgieron barrios levantados por sus propios habitantes.',
      'Además, la población envejece. Las familias tienen menos hijos y la gente vive más años. En las pirámides de población, la base se encoge y la parte alta se ensancha. Eso obliga a pensar en más cuidados y pensiones, y en menos salones de primaria. Un dibujo de barras puede anunciar, con veinte años de ventaja, lo que una sociedad va a necesitar.',
    ],
  };
  const l1 = leccion('icf-sc-geografia-1', 'Regiones, mapas y población', guion(
    ['Seis regiones', 'Caribe, Pacífica, Andina, Orinoquía, Amazonía e Insular.'],
    ['Altura y clima', 'Cerca del ecuador, la temperatura depende de la altura.'],
    ['Mapas', 'Político, físico, temático; y la escala.'],
    ['Población', 'Densidad, migración del campo a la ciudad y envejecimiento.']), [
    x('pinta-tipos', 'Pinta cada dato con su región.', { doc: REGIONES, plumas: ['Andina', 'Caribe', 'Pacífica'],
      ...P(['Vive la mayor parte de la población.', 0, 'Busca qué región concentra la gente.'], ['Tiene un lugar casi desértico.', 1, 'Busca dónde está La Guajira.'], ['Es de los lugares más lluviosos.', 2, 'Busca el que casi siempre se moja.'], ['La cruzan tres ramales de cordillera.', 0, 'Busca dónde se abren los Andes.']), bien: 'Gente, desierto y lluvia.' },
      'La Andina concentra gente y cordilleras, el Caribe tiene La Guajira y el Pacífico, la lluvia.', 'Busca el nombre de la región junto a cada dato.'),
    x('pista-tipo', 'Ata cada necesidad al mapa que la resuelve.', { doc: REGIONES, lineas: ['mapa político', 'mapa físico', 'mapa temático', 'mapa a escala 1 : 10 000'],
      ...T(['ver los límites de un departamento', 0, '¿Cuál muestra límites?'], ['ver montañas y ríos', 1, '¿Cuál muestra el relieve?'], ['ver dónde llueve más', 2, '¿Cuál muestra un solo asunto?'], ['ver las calles de un barrio', 3, '¿Cuál deja ver más detalles?']), bien: 'Cada mapa escoge.' },
      'Límites en el político, relieve en el físico, lluvias en el temático y detalle en la escala grande.', 'Piensa qué elige mostrar cada uno de esos mapas.'),
    x('ajusta-alcance', 'Mueve cada perilla hasta que diga lo mismo que el texto.', { doc: REGIONES, filas: [{ antes: 'Al subir mil metros, la temperatura', topes: ['sube seis grados', 'no cambia', 'baja unos seis grados'], va: 2 }, { antes: 'En 1 : 1 000 000, un centímetro son', topes: ['un kilómetro', 'diez kilómetros', 'mil kilómetros'], va: 1 }, { antes: 'Hoy viven en ciudades', topes: ['tres de cada cuatro', 'uno de cada cuatro', 'todos'], va: 0 }], mira: ['Relee lo que pasa con la altura.', 'Relee el ejemplo de la escala.', 'Relee cómo se movió la población.'], luz: [[2, 'baja unos seis grados'], [4, 'diez kilómetros'], [5, 'tres de cada cuatro']], bien: 'Baja, diez y tres de cuatro.' },
      'Baja unos seis grados, un centímetro son diez kilómetros y tres de cada cuatro viven en ciudades.', 'Busca en el texto la oración exacta de cada perilla.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: REGIONES, nums: [2, 3], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['La Andina ocupa cerca de la cuarta parte del territorio.', 0, 'Léela junto al párrafo 2.'], ['La densidad de la Amazonía es baja.', 1, 'Compara su tamaño con sus habitantes.'], ['A 2 000 metros hace unos doce grados menos que al nivel del mar.', 1, 'Multiplica lo que baja por cada mil metros.'], ['En la Amazonía no hay ciudades.', 2, '¿Tener poca gente es no tener ciudades?']),
      luz: [[2, 'la cuarta parte'], [3, 'menos de una décima parte'], [2, 'unos seis grados']], bien: 'Comparar y multiplicar.' },
      'La cuarta parte está escrita; la densidad y los doce grados se deducen; lo de las ciudades no.', 'Haz la comparación o la cuenta con los datos.'),
    x('descarta-prueba', 'Estas tres opciones son falsas. Ata cada una a la oración que la desmiente.', { doc: REGIONES, nums: [1, 4, 6], pregunta: 'Queda en pie', queda: 'La población del país envejece.',
      ...T(['Las regiones son fronteras que nadie cruza.', 2, 'Busca qué dice que no es.'], ['Un buen mapa muestra todo.', 3, 'Busca qué hace un mapa.'], ['Las familias tienen cada vez más hijos.', [9, 10], 'Busca qué pasa con los hijos.']), bien: 'No es reja, escoge y menos hijos.' },
      'La división no es una reja, un mapa escoge y las familias tienen menos hijos.', 'Saca la palabra clave: fronteras, todo, hijos.'),
    x('genero-o-cita', '¿Es una migración **por decisión** o **forzada**?', { doc: REGIONES, rot: ['por decisión', 'forzada'],
      ...F(['Se fue a estudiar a Cali', 0, '¿Podía quedarse?'], ['Huyó de un grupo armado', 1, '¿Podía quedarse?'], ['Buscó un mejor empleo', 0, '¿Podía quedarse?'], ['Una amenaza la sacó de su finca', 1, '¿Podía quedarse?']), bien: 'Elegir o huir.' },
      'Estudio y empleo son decisiones; el grupo armado y la amenaza obligan.', 'Pregunta si la persona podía quedarse sin peligro.'),
    x('balanza-tesis', 'Idea: «esta ciudad necesitará más cuidado para mayores». ¿Qué hace cada dato?', { doc: REGIONES, tesis: 'Necesitará más cuidado para mayores',
      ...F(['La parte alta de su pirámide se ensancha.', 0, '¿Qué edades están arriba?'], ['Llegan miles de familias jóvenes con bebés.', 1, '¿Hacia qué edades crece?'], ['Su escudo tiene un cóndor.', 2, '¿Habla de edades?']), bien: 'La pirámide anuncia.' },
      'Ensancharse arriba la apoya; familias jóvenes la debilitan; el escudo no pesa.', 'Piensa qué edades de la población crecen con cada dato.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: REGIONES, lineas: ['El país se divide en seis regiones que se cruzan.', 'El frailejón crece arriba.', 'La altura y la lluvia cambian mucho entre lugares.', 'Los mapas escogen qué mostrar.', 'Hay barrios en los bordes.', 'La población se concentra, se mueve y envejece.'], ...S([1, 4], { 0: 'Es la idea del comienzo.', 2: 'Es el contraste natural.', 3: 'Es la idea sobre los mapas.', 5: 'Es la idea sobre la población.' }), bien: 'Regiones, contrastes, mapas y población.' },
      'El frailejón y los bordes son detalles; lo demás resume.', 'Deja lo que sirve para explicar el país en general.'),
  ]);

  const PARAMO = {
    id: 'icf-paramo-agua', title: 'El agua que nace en la neblina',
    ficha: { autor: 'Cuaderno de geografía', fuente: 'Colección «Territorios»', fecha: 'Marzo de 2026' },
    paras: [
      'Los recursos naturales se dividen en renovables, como el agua, el bosque o el viento, que pueden recuperarse si se usan con medida, y no renovables, como el petróleo o el carbón, que tardan millones de años en formarse. Que algo sea renovable no quiere decir que sea infinito: un bosque talado más rápido de lo que crece se acaba igual.',
      'Los páramos son un buen ejemplo. Están por encima de los tres mil metros, más o menos, y casi la mitad de los que hay en el mundo está en Colombia. Sus plantas atrapan la neblina y sus suelos la guardan como una esponja. De allí viene buena parte del agua que toman las ciudades. Un frailejón crece alrededor de un centímetro al año: si se arranca uno de dos metros, se arrancan dos siglos.',
      'En los páramos también vive gente, muchas veces desde antes de que existieran las leyes que los protegen. Siembran papa, tienen vacas, abren caminos. Prohibirles todo de un día para otro los deja sin sustento; permitirles todo seca el agua de millones. Por eso la ley habla de reconversión: ayudarlos a cambiar, poco a poco, a actividades que no dañen el suelo.',
      'El desarrollo sostenible busca satisfacer las necesidades de hoy sin quitarles a las generaciones futuras la posibilidad de satisfacer las suyas. Tiene tres patas: la económica, la social y la ambiental. Si una falla, la mesa se cae. Una mina que da empleo y envenena un río cojea; una reserva que protege un río y expulsa a sus habitantes, también.',
      'El cambio climático lo complica todo. La quema de combustibles y la tala aumentan los gases que retienen calor en la atmósfera. Colombia emite una parte pequeña del total mundial, pero es muy vulnerable: hay glaciares que se derriten, costas que se inundan, sequías y lluvias más fuertes. En el país, la mayor fuente de esas emisiones no son las fábricas: es la deforestación y el uso de la tierra.',
      'Las decisiones sobre el territorio nunca son solo técnicas. Alguien gana y alguien pierde, y no siempre quien pierde está sentado a la mesa. La consulta previa, las audiencias públicas y los planes de ordenamiento existen para que se oiga a los que viven allí. Un mapa con todos los recursos marcados y ninguna casa dibujada es un mapa peligroso.',
    ],
  };
  const l2 = leccion('icf-sc-geografia-2', 'Recursos, ambiente y desarrollo', guion(
    ['Renovables y no', 'Renovable no es infinito: depende de la velocidad a la que se use.'],
    ['Páramos', 'Fábricas de agua donde también vive gente.'],
    ['Sostenible', 'Tres patas: económica, social y ambiental.'],
    ['Clima y decisiones', 'Emitimos poco, somos vulnerables y la deforestación pesa mucho.']), [
    x('genero-o-cita', '¿Es un recurso **renovable** o **no renovable**?', { doc: PARAMO, rot: ['renovable', 'no renovable'],
      ...F(['El viento', 0, '¿Se recupera pronto?'], ['El carbón', 1, '¿Se recupera pronto?'], ['Un bosque', 0, '¿Se recupera pronto?'], ['El petróleo', 1, '¿Se recupera pronto?'], ['El agua', 0, '¿Se recupera pronto?']), bien: 'Años o millones de años.' },
      'Viento, bosque y agua se recuperan; carbón y petróleo tardan millones de años.', 'Pregunta cuánto tarda en volver a formarse.'),
    x('pinta-tipos', 'Pinta cada efecto con la pata del desarrollo que toca.', { doc: PARAMO, plumas: ['económica', 'social', 'ambiental'],
      ...P(['Se crean empleos.', 0, '¿Habla de dinero, de la gente o de la naturaleza?'], ['Se envenena un río.', 2, '¿Habla de dinero, de la gente o de la naturaleza?'], ['Se expulsa a una comunidad.', 1, '¿Habla de dinero, de la gente o de la naturaleza?'], ['Aumentan las ventas.', 0, '¿Habla de dinero, de la gente o de la naturaleza?'], ['Se recupera el suelo.', 2, '¿Habla de dinero, de la gente o de la naturaleza?']), bien: 'Dinero, gente y naturaleza.' },
      'Empleos y ventas son económicos; la comunidad, social; río y suelo, ambientales.', 'Di quién o qué gana o pierde con cada efecto.'),
    x('descarta-prueba', 'Estas tres opciones son falsas. Ata cada una a la oración que la desmiente.', { doc: PARAMO, nums: [1, 3, 5], pregunta: 'Queda en pie', queda: 'El páramo se puede proteger sin expulsar a su gente.',
      ...T(['Lo renovable nunca se acaba.', 1, 'Busca qué pasa si se usa muy rápido.'], ['En los páramos no vive nadie.', 2, 'Busca quién vive allí.'], ['Lo que más emite el país son las fábricas.', 9, 'Busca la mayor fuente.']), bien: 'Se acaba, vive gente y deforestación.' },
      'Un bosque talado muy rápido se acaba, en los páramos vive gente y la mayor fuente es la deforestación.', 'Saca la palabra clave: nunca, nadie, fábricas.'),
    x('voz-de-la-fuente', 'Ata cada preocupación a quien la tendría.', { ayuda: 'Tira un hilo desde cada preocupación hasta quien la tendría.', doc: PARAMO, portadas: [['Campesina del páramo', 'actor'], ['Acueducto de la ciudad', 'actor'], ['Empresa minera', 'actor'], ['Comunidad consultada', 'actor']],
      ...T(['perder su siembra de papa', 0, '¿Quién vive de la tierra?'], ['que disminuya el agua', 1, '¿Quién la lleva a las casas?'], ['no poder extraer', 2, '¿Quién busca minerales?'], ['que no se oiga su voz', 3, '¿Para quién existe la consulta?']), bien: 'Cada actor, su interés.' },
      'La campesina teme por su siembra, el acueducto por el agua, la empresa por extraer y la comunidad por ser oída.', 'Piensa qué perdería cada uno si se decide sin él.'),
    x('cambia-palabra', 'Pon en cada hueco lo que dice lo mismo. Sobran dos.', { doc: PARAMO, frases: [[3, 'la ley habla de ', 'reconversión', ''], [5, 'es muy ', 'vulnerable', ''], [4, 'envenena un río ', 'cojea', '']],
      ...F(['cambio gradual de actividad', 0, '¿Qué busca la ley con los campesinos?'], ['fácil de afectar', 1, '¿Qué le pasa al país con el clima?'], ['está incompleta', 2, '¿Qué le falta a esa mesa?'], ['expulsión', null, 'Es lo contrario de lo que busca la ley.'], ['muy fuerte', null, 'Es lo contrario de lo que le pasa.']), bien: 'El contexto las explica.' },
      'Reconversión es cambiar poco a poco, vulnerable es fácil de afectar y cojear es estar incompleta.', 'Lee el ejemplo que da el texto alrededor.'),
    x('balanza-tesis', 'Propuesta: «prohibir toda siembra en el páramo desde mañana». ¿Qué hace cada dato?', { doc: PARAMO, tesis: 'Prohibir toda siembra desde mañana',
      ...F(['El ganado y la siembra secan el suelo que guarda agua.', 0, '¿Es una razón a favor?'], ['Trescientas familias viven solo de esa siembra.', 1, '¿A quién deja sin sustento?'], ['Donde se ayudó a cambiar, el agua se recuperó sin expulsar a nadie.', 1, '¿Hacía falta prohibir de golpe?'], ['Las papas son amarillas.', 2, '¿Cambia la decisión?']), bien: 'Proteger sí, ¿de golpe?' },
      'El suelo la apoya; las familias y el cambio gradual la debilitan; el color no pesa.', 'Pregunta si el dato hace más o menos conveniente prohibir ya.'),
    x('comprueba-apuesta', 'Subraya en el párrafo 4 la oración que **define** el desarrollo sostenible.', { doc: PARAMO, nums: [4], apuesta: 'Hoy sí, sin quitarle a mañana.', ...S(['4.0'], { '4.1': 'Dice cuáles son sus partes.', '4.2': 'Dice qué pasa si falta una.', '4.3': 'Da ejemplos que cojean.' }), bien: 'Necesidades de hoy y de mañana.' },
      'La primera oración lo define: satisfacer lo de hoy sin quitarles a las generaciones futuras.', 'Busca la oración que dice qué es lo que busca.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: PARAMO, lineas: ['Renovable no significa infinito.', 'La neblina es blanca.', 'Los páramos dan agua y allí vive gente.', 'Lo sostenible cuida economía, sociedad y ambiente.', 'Hay vacas.', 'Las decisiones deben oír a quienes viven en el territorio.'], ...S([1, 4], { 0: 'Es la primera idea.', 2: 'Es el ejemplo central.', 3: 'Es el concepto.', 5: 'Es el cierre.' }), bien: 'Recursos, páramo, sostenible y voces.' },
      'La neblina blanca y las vacas son detalles; lo demás resume.', 'Deja lo que usarías para evaluar otro proyecto.'),
  ]);

  const PUERTO = {
    id: 'icf-puerto', title: 'El puerto de Bahía Mangle',
    paras: [
      'Bahía Mangle es un municipio de ocho mil habitantes en una costa de manglares. Dos de cada tres adultos viven de la pesca o de sacar piangua, un molusco que crece entre las raíces. Un mapa físico muestra allí una entrada honda y tranquila, ideal para barcos grandes. Un mapa de biodiversidad muestra, en el mismo punto, el criadero de peces más importante de la zona.',
      'En 2023 una empresa propuso construir un puerto. Ofreció seiscientos empleos durante la obra y noventa después. El gobierno nacional apoyó la idea: las mercancías del interior ahorrarían once horas de camino. El alcalde también, porque los impuestos alcanzarían para el hospital que el pueblo pide desde hace veinte años.',
      'El consejo comunitario pidió la consulta previa a la que tiene derecho. En las reuniones, los jóvenes se dividieron. «Yo no quiero sacar piangua toda la vida», dijo uno. «Y yo no quiero pedirle permiso a una empresa para entrar a mi playa», contestó otra. Las mujeres piangueras llevaron un mapa hecho por ellas, con los sitios donde trabajan, los caminos de agua y los nombres que les dieron sus abuelas. Ninguno aparecía en los planos de la empresa.',
      'Los estudios ambientales calcularon que se perdería un tercio del manglar. La empresa ofreció sembrar el doble en otra bahía, a sesenta kilómetros. Una bióloga advirtió que un manglar tarda unos quince años en volver a ser criadero y que, además, frena las olas en las tormentas, cada vez más fuertes.',
      'Después de un año acordaron un muelle más pequeño, en una punta sin manglar, aunque menos honda. Entrarán barcos medianos. Serán menos empleos, pero con cupos y formación para gente del municipio. El mapa de las piangueras quedó pegado al acuerdo como documento oficial: es el primero de la región en el que los lugares llevan los nombres que usa quien los camina.',
    ],
  };
  const Q = preg(PUERTO, 'sociales');
  return mundo('icf-sc-geografia', 'Territorio y Ambiente', 'sociales', [l1, l2], [
    ['icf-sc-geografia-1', 'Un mapa temático muestra un solo asunto.', Q('El mapa de biodiversidad y el físico muestran cosas distintas del mismo punto porque:', ['Uno está equivocado', 'Cada mapa escoge qué representar', 'Son de países distintos', 'Tienen el mismo tema'], 1, 'Uno muestra la profundidad y otro, el criadero: cada uno escoge.', 'Relee qué se ve en cada mapa en el párrafo 1.')],
    ['icf-sc-geografia-1', 'Un mapa puede dejar por fuera a la gente.', Q('El mapa de las piangueras es importante porque:', ['Es más bonito', 'Está a una escala menor', 'Muestra usos y nombres que los planos de la empresa no incluían', 'Fue hecho por el gobierno'], 2, 'Ninguno de esos sitios aparecía en los planos de la empresa.', 'Relee el final del párrafo 3 del texto.')],
    ['icf-sc-geografia-1', 'La población y su trabajo dependen del territorio.', Q('El dato de que dos de cada tres adultos viven de la pesca o la piangua permite deducir que:', ['El puerto afectaría el sustento de la mayoría', 'Nadie quiere el puerto', 'El municipio es muy rico', 'Todos son pescadores'], 0, 'Si el manglar se pierde, se afecta la actividad de la mayoría.', 'Une ese dato con lo que pasaría con el manglar.')],
    ['icf-sc-geografia-2', 'Sostenible: tres patas.', Q('El acuerdo final se acerca al desarrollo sostenible porque:', ['Elimina el puerto', 'Da el máximo de empleos', 'Busca equilibrar empleo, comunidad y manglar', 'Siembra en otra bahía'], 2, 'Menos empleos pero con formación, sin talar el manglar y con la comunidad.', 'Revisa qué pasa con cada pata.')],
    ['icf-sc-geografia-2', 'Compensar en otro lugar puede no reemplazar.', Q('La advertencia de la bióloga cuestiona la compensación porque:', ['Sembrar es ilegal', 'La otra bahía es más grande', 'Los manglares no existen', 'El daño es aquí y ahora; la recuperación, lejos y en quince años'], 3, 'El manglar nuevo estaría a sesenta kilómetros y tardaría años.', 'Compara dónde y cuándo se pierde y dónde y cuándo se recupera.')],
    ['icf-sc-geografia-2', 'La consulta previa busca oír a quienes viven en el territorio.', Q('La consulta previa permitió en este caso:', ['Que el gobierno decidiera solo', 'Que se prohibiera pescar', 'Que la empresa se fuera del país', 'Que la comunidad aportara información y cambiara el proyecto'], 3, 'Las piangueras llevaron su mapa y el proyecto cambió.', 'Compara el proyecto del comienzo con el acuerdo.')],
  ]);
})());
;
//#archivo js/courses/preicfes-sc-economia.js
// Preicfes · Sociales y Ciudadanas · mundo 9 «Economía y Globalización» (spec 2026-11-25-preicfes-estructura). Textos escritos para Zuka.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, F, T, P, S, preg, guion } = ICF;

  const MERCADO = {
    id: 'icf-mercado-papa', title: 'Lo que dice un precio',
    ficha: { autor: 'Cuaderno de economía', fuente: 'Colección «Cuentas claras»', fecha: 'Febrero de 2026' },
    paras: [
      'Un precio es un mensaje. Cuando mucha gente quiere algo y hay poco, sube; cuando sobra, baja. La cantidad que los compradores quieren a cada precio se llama demanda; la que los vendedores ofrecen, oferta. El precio en que las dos coinciden es el de equilibrio.',
      'En el mercado de Villa Rica, una helada dañó la mitad de la papa. El bulto pasó de 80 mil a 140 mil pesos. Nadie se puso de acuerdo para subirlo: había menos papa y las mismas ganas de comerla. Algunas familias se pasaron a la yuca, que también subió un poco. Cuando un producto puede reemplazar a otro, se llaman sustitutos.',
      'No todos los mercados se parecen. Si hay muchos vendedores, compiten y ninguno manda. Si hay uno solo, es un monopolio: puede cobrar caro y atender mal. Si unos pocos se ponen de acuerdo en secreto para fijar el precio, forman un cartel, y en Colombia eso es ilegal.',
      'El Estado interviene por varias razones. Regula los monopolios, protege al consumidor y paga lo que el mercado no paga, como un faro o una campaña de vacunas. También pone límites: si una fábrica ensucia el río, el daño lo pagan otros, y a eso los economistas le dicen externalidad. Puede incluso fijar un precio máximo, pero si lo pone muy bajo los vendedores ofrecen menos y aparecen la escasez y la reventa.',
      'Para hacer todo eso cobra impuestos. Los directos, como el de renta, dependen de lo que cada quien gana o tiene. Los indirectos, como el IVA, se pagan al comprar: el mismo peso de impuesto sale del bolsillo de un rico y del de un pobre, aunque al pobre le duele más. Un impuesto es progresivo cuando cobra una proporción mayor a quien más tiene; es regresivo cuando termina pesando más sobre quien menos tiene.',
      'El dinero recogido va al presupuesto. En él se ve qué le importa a un gobierno: cuánto pone en escuelas, en carreteras o en pagar deudas. Si gasta más de lo que recibe hay déficit, y debe pedir prestado, recortar o cobrar más. Cada salida tiene quien la aplauda y quien la pague.',
    ],
  };
  const l1 = leccion('icf-sc-economia-1', 'Mercado, precios e impuestos', guion(
    ['Oferta y demanda', 'El precio sube si hay poco y muchos lo quieren; baja si sobra.'],
    ['Competencia, monopolio y cartel', 'Muchos compiten; uno solo manda; unos pocos se ponen de acuerdo.'],
    ['El papel del Estado', 'Regula, protege y paga lo que el mercado no paga.'],
    ['Impuestos', 'Directos e indirectos; progresivos y regresivos.']), [
    x('pinta-tipos', 'Pinta cada noticia con lo que cambió en el mercado.', { doc: MERCADO, plumas: ['baja la oferta', 'sube la oferta', 'sube la demanda'],
      ...P(['Una plaga acabó con los limones.', 0, '¿Cambió lo que se ofrece o lo que se quiere?'], ['Hubo cosecha récord de tomate.', 1, '¿Cambió lo que se ofrece o lo que se quiere?'], ['Llegó la temporada escolar y todos buscan cuadernos.', 2, '¿Cambió lo que se ofrece o lo que se quiere?'], ['Cerró la mitad de las panaderías.', 0, '¿Cambió lo que se ofrece o lo que se quiere?']), bien: 'Vendedores o compradores.' },
      'La plaga y los cierres bajan la oferta, la cosecha la sube y la temporada sube la demanda.', 'Pregunta si el cambio les ocurrió a los que venden o a los que compran.'),
    x('genero-o-cita', '¿El impuesto es **directo** o **indirecto**?', { doc: MERCADO, rot: ['directo', 'indirecto'],
      ...F(['El de renta, según lo que se gana', 0, '¿Depende de lo que se tiene o de comprar?'], ['El IVA de un jabón', 1, '¿Depende de lo que se tiene o de comprar?'], ['El predial de una casa', 0, '¿Depende de lo que se tiene o de comprar?'], ['El que va en el precio de una gaseosa', 1, '¿Depende de lo que se tiene o de comprar?']), bien: 'Tener o comprar.' },
      'Renta y predial dependen de lo que se gana o se tiene; IVA y gaseosa, de comprar.', 'Mira si se paga por ganar o tener, o al momento de comprar.'),
    x('pista-tipo', 'Ata cada nombre a su caso.', { doc: MERCADO, lineas: ['una sola empresa vende el agua del pueblo', 'tres fábricas acuerdan en secreto el precio del pañal', 'cuarenta puestos venden arepas', 'el humo de un horno enferma a los vecinos'],
      ...T(['monopolio', 0, '¿Dónde hay un solo vendedor?'], ['cartel', 1, '¿Dónde hay un acuerdo secreto?'], ['competencia', 2, '¿Dónde hay muchos vendedores?'], ['externalidad', 3, '¿Dónde el daño lo pagan otros?']), bien: 'Uno, pocos, muchos y terceros.' },
      'Uno solo es monopolio, el acuerdo es cartel, muchos compiten y el humo es externalidad.', 'Cuenta los vendedores y mira quién paga el daño.'),
    x('ajusta-alcance', 'Mueve cada perilla hasta que diga lo mismo que el texto.', { doc: MERCADO, filas: [{ antes: 'La papa subió porque', topes: ['los vendedores se pusieron de acuerdo', 'el gobierno lo ordenó', 'había menos papa y la misma demanda'], va: 2 }, { antes: 'Un precio máximo muy bajo puede traer', topes: ['más producción', 'escasez y reventa', 'nada'], va: 1 }, { antes: 'Los carteles en Colombia son', topes: ['ilegales', 'legales', 'obligatorios'], va: 0 }], mira: ['Relee qué pasó después de la helada.', 'Relee el final del párrafo 4.', 'Relee el final del párrafo 3.'], luz: [[2, 'había menos papa'], [4, 'la escasez y la reventa'], [3, 'eso es ilegal']], bien: 'Menos papa, escasez e ilegales.' },
      'Había menos papa, el precio muy bajo trae escasez y los carteles son ilegales.', 'Busca en el texto la oración exacta de cada perilla.'),
    x('descarta-prueba', 'Estas tres opciones son falsas. Ata cada una a la oración que la desmiente.', { doc: MERCADO, nums: [2, 3, 5], pregunta: 'Queda en pie', queda: 'El IVA se paga al comprar.',
      ...T(['Los vendedores de papa hicieron un acuerdo.', 2, 'Busca qué no hizo nadie.'], ['Todos los mercados funcionan igual.', 5, 'Busca la oración más corta del párrafo 3.'], ['El IVA depende de cuánto gana cada quien.', 11, 'Busca qué se dice de los indirectos.']), bien: 'Nadie, no todos y al comprar.' },
      'Nadie se puso de acuerdo, no todos los mercados se parecen y el IVA se paga al comprar.', 'Saca la palabra clave: acuerdo, igual, gana.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: MERCADO, nums: [2, 5], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['El bulto llegó a 140 mil pesos.', 0, 'Léela junto a la helada.'], ['Para esas familias, la yuca es un sustituto de la papa.', 1, '¿Qué hicieron algunas familias?'], ['El mismo IVA quita una proporción mayor del ingreso de un pobre.', 1, 'Compara el mismo peso en dos bolsillos.'], ['La helada duró tres días.', 2, '¿Se dice cuánto duró?']),
      luz: [[2, '140 mil'], [2, 'se pasaron a la yuca'], [5, 'al pobre le duele más']], bien: 'Sustitutos y proporciones.' },
      'Los 140 mil están escritos; la yuca y la proporción se deducen; los días no aparecen.', 'Piensa qué significa en la práctica cada ejemplo del texto.'),
    x('balanza-tesis', 'Propuesta: «fijar un precio máximo a los arriendos». ¿Qué hace cada dato?', { doc: MERCADO, tesis: 'Fijar un precio máximo a los arriendos',
      ...F(['Miles de familias gastan en arriendo más de la mitad del sueldo.', 0, '¿A quién ayudaría?'], ['Donde se hizo, muchos dueños dejaron de arrendar.', 1, '¿Qué pasó con la oferta?'], ['Las casas tienen ventanas.', 2, '¿Cambia la decisión?']), bien: 'Ayuda a unos, reduce la oferta.' },
      'El gasto de las familias la apoya; la oferta que bajó la debilita; las ventanas no pesan.', 'Pregunta si el dato hace más o menos conveniente la medida.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: MERCADO, lineas: ['El precio depende de la oferta y la demanda.', 'El bulto es de papa.', 'Hay competencia, monopolios y carteles.', 'El Estado interviene y cobra impuestos.', 'Hay un faro.', 'El presupuesto muestra las prioridades de un gobierno.'], ...S([1, 4], { 0: 'Es la idea del comienzo.', 2: 'Son las clases de mercado.', 3: 'Es el papel del Estado.', 5: 'Es el cierre.' }), bien: 'Precio, mercados, Estado y presupuesto.' },
      'El bulto y el faro son detalles; lo demás resume.', 'Deja lo que usarías para explicar otro mercado.'),
  ]);

  const CANASTA = {
    id: 'icf-canasta-rosa', title: 'La canasta de Rosa',
    ficha: { autor: 'Cuaderno de economía', fuente: 'Colección «Cuentas claras»', fecha: 'Marzo de 2026' },
    paras: [
      'En enero, Rosa llenaba su canasta con 100 mil pesos. En diciembre, la misma canasta le costó 110 mil. Esa subida general de los precios se llama inflación: en su caso fue del 10 %. Que suba solo el tomate no es inflación; que suba casi todo, sí.',
      'Rosa gana lo mismo que en enero. Su salario nominal, el que dice el recibo, no cambió; su salario real, que es lo que alcanza a comprar, bajó. Si se lo hubieran subido el 10 %, estaría igual. Quien guarda billetes debajo del colchón también pierde, y quien debe plata a una tasa fija a veces gana.',
      'El banco central de un país, que en Colombia es el Banco de la República, intenta mantener la inflación baja. Su herramienta principal es la tasa de interés. Si la sube, los préstamos salen caros, la gente gasta menos y los precios se frenan. El costo es que también se frenan las ventas y el empleo.',
      'La tasa de desempleo mide qué parte de la fuerza laboral busca trabajo y no lo encuentra. Quien no busca no cuenta: ni el estudiante de tiempo completo, ni quien se cansó de buscar. Por eso la tasa puede bajar por dos razones muy distintas. Además, muchos de los que trabajan lo hacen en la informalidad: sin contrato, ni salud, ni pensión.',
      'La pobreza se mide de más de una forma. La monetaria compara el ingreso con lo que cuesta una canasta básica. La multidimensional mira también la escuela, la salud, el agua y la vivienda. Una familia puede pasar la línea del ingreso y seguir sin acueducto. También hay hogares que salen de la pobreza y vuelven a entrar varias veces en pocos años.',
      'La desigualdad es otra cosa: mira cómo se reparte. El índice de Gini va de 0, cuando todos tienen lo mismo, a 1, cuando uno solo lo tiene todo. Un país puede volverse más rico y más desigual a la vez. El producto interno bruto por persona divide la torta por igual en el papel, no en la mesa.',
    ],
  };
  const l2 = leccion('icf-sc-economia-2', 'Inflación, desempleo y pobreza', guion(
    ['Inflación', 'Subida general de los precios; baja lo que alcanza el salario.'],
    ['Tasa de interés', 'Si sube, se gasta menos y los precios se frenan; también el empleo.'],
    ['Desempleo', 'Solo cuenta a quien busca trabajo y no lo encuentra.'],
    ['Pobreza y desigualdad', 'Cuánto falta y cómo se reparte son preguntas distintas.']), [
    x('genero-o-cita', '¿La medida habla de **pobreza** o de **desigualdad**?', { doc: CANASTA, rot: ['pobreza', 'desigualdad'],
      ...F(['Hogares que no alcanzan la canasta básica', 0, '¿Mira lo que falta o cómo se reparte?'], ['Índice de Gini', 1, '¿Mira lo que falta o cómo se reparte?'], ['Viviendas sin agua potable', 0, '¿Mira lo que falta o cómo se reparte?'], ['Parte del ingreso que recibe el 10 % más rico', 1, '¿Mira lo que falta o cómo se reparte?']), bien: 'Lo que falta o el reparto.' },
      'La canasta y el agua miran lo que falta; el Gini y la parte del más rico, el reparto.', 'Pregunta si se compara con una línea o entre personas.'),
    x('pasos-del-proceso', 'Ordena lo que ocurre cuando el banco central frena la inflación. El primero está en su puesto.', { doc: CANASTA, que: 'el freno', de: 'La canasta de Rosa', fija: 1, ini: [0, 2, 4, 1, 3], tiras: ['Los precios suben mucho.', 'El banco sube la tasa de interés.', 'Los préstamos salen caros.', 'La gente gasta menos.', 'Los precios se frenan.'], mira: ['', 'Es la herramienta del banco.', 'Es lo primero que cambia con la tasa.', 'Es lo que hace la gente con créditos caros.', 'Es el resultado buscado.'], bien: 'Tasa, préstamos, gasto y precios.' },
      'Sube la tasa, se encarecen los préstamos, se gasta menos y los precios se frenan.', 'Pregunta qué tuvo que pasar antes de cada paso.'),
    x('pinta-tipos', 'Pinta cada persona según cómo cuenta en la tasa de desempleo.', { doc: CANASTA, plumas: ['desempleada', 'ocupada', 'no está en la fuerza laboral'],
      ...P(['Busca trabajo hace tres meses y no encuentra.', 0, '¿Trabaja? ¿Busca?'], ['Vende tintos sin contrato.', 1, '¿Trabaja? ¿Busca?'], ['Estudia todo el día y no busca trabajo.', 2, '¿Trabaja? ¿Busca?'], ['Se cansó de buscar y ya no busca.', 2, '¿Trabaja? ¿Busca?']), bien: 'Trabajar, buscar o ninguna.' },
      'La que busca es desempleada, la que vende está ocupada y quienes no buscan no cuentan.', 'Haz dos preguntas: si trabaja y, si no, si está buscando.'),
    x('ajusta-alcance', 'Mueve cada perilla hasta que diga lo mismo que el texto.', { doc: CANASTA, filas: [{ antes: 'El salario nominal de Rosa', topes: ['subió', 'bajó', 'no cambió'], va: 2 }, { antes: 'Su salario real', topes: ['subió', 'bajó', 'no cambió'], va: 1 }, { antes: 'Un Gini de 0 significa', topes: ['que todos tienen lo mismo', 'que uno lo tiene todo', 'que nadie trabaja'], va: 0 }], mira: ['Relee qué dice el recibo.', 'Relee lo que alcanza a comprar.', 'Relee entre qué números va el índice.'], luz: [[2, 'no cambió'], [2, 'lo que alcanza a comprar, bajó'], [6, 'cuando todos tienen lo mismo']], bien: 'Igual, menos y todos igual.' },
      'El nominal no cambió, el real bajó y un Gini de 0 es que todos tienen lo mismo.', 'Busca en el texto la oración exacta de cada perilla.'),
    x('descarta-prueba', 'Estas tres opciones son falsas. Ata cada una a la oración que la desmiente.', { doc: CANASTA, nums: [1, 4, 6], pregunta: 'Queda en pie', queda: 'Un país puede crecer y volverse más desigual.',
      ...T(['Si sube el tomate, hay inflación.', 3, 'Busca el ejemplo del tomate.'], ['Todo el que no trabaja cuenta como desempleado.', 5, 'Busca quién no cuenta.'], ['El PIB por persona muestra lo que recibe cada quien.', 11, 'Busca la torta.']), bien: 'Casi todo, quien busca y el papel.' },
      'Que suba solo el tomate no es inflación, quien no busca no cuenta y la torta se reparte igual solo en el papel.', 'Saca la palabra clave: tomate, no trabaja, por persona.'),
    x('voz-de-la-fuente', 'Con inflación alta, ata cada efecto a quien lo vive.', { ayuda: 'Tira un hilo desde cada efecto hasta quien lo vive.', doc: CANASTA, portadas: [['Empleada con sueldo fijo', 'actor'], ['Quien guarda billetes', 'actor'], ['Quien debe a tasa fija', 'actor'], ['Banco central', 'actor']],
      ...T(['compra menos con lo mismo que gana', 0, '¿Quién recibe igual cada mes?'], ['sus ahorros alcanzan para menos', 1, '¿Quién tiene la plata quieta?'], ['lo que paga vale cada vez menos', 2, '¿Quién puede ganar?'], ['debe subir la tasa', 3, '¿Quién tiene esa herramienta?']), bien: 'No todos la viven igual.' },
      'El sueldo alcanza menos, los billetes pierden, la deuda fija pesa menos y el banco sube la tasa.', 'Piensa qué tiene cada uno y si ese valor cambia.'),
    x('balanza-tesis', 'Afirmación: «bajó el desempleo, así que hay más gente trabajando». ¿Qué hace cada dato?', { doc: CANASTA, tesis: 'Hay más gente trabajando',
      ...F(['Aumentó en 200 mil el número de ocupados.', 0, '¿Creció el número que importa?'], ['Muchos dejaron de buscar y hay los mismos ocupados.', 1, '¿Por qué bajó la tasa?'], ['La encuesta se imprimió en papel azul.', 2, '¿Dice algo del empleo?']), bien: 'La tasa baja por dos razones.' },
      'Más ocupados la apoya; dejar de buscar la debilita; el papel no pesa.', 'Recuerda que la tasa puede bajar por dos razones.'),
    x('cambia-palabra', 'Pon en cada hueco lo que dice lo mismo. Sobran dos.', { doc: CANASTA, frases: [[2, 'Su salario ', 'nominal', ', el que dice el recibo'], [4, 'lo hacen en la ', 'informalidad', ''], [1, 'Esa subida ', 'general', ' de los precios']],
      ...F(['en pesos', 0, '¿Qué mira el recibo?'], ['falta de protección', 1, '¿Qué no tienen: contrato, salud?'], ['de casi todos', 2, '¿Sube uno o muchos?'], ['de uno solo', null, 'Es lo contrario de general.'], ['en compras', null, 'Eso sería el salario real.']), bien: 'El contexto las explica.' },
      'Nominal es en pesos, informalidad es falta de protección y general es de casi todos.', 'Lee el ejemplo que da el texto alrededor.'),
  ]);

  const CAMISETA = {
    id: 'icf-camiseta', title: 'La camiseta que dio la vuelta al mundo',
    ficha: { autor: 'Cuaderno de economía', fuente: 'Colección «Cuentas claras»', fecha: 'Abril de 2026' },
    paras: [
      'La camiseta que lleva puesta Nico dice «Hecho en Vietnam». El algodón creció en la India, la tela se tejió en China, el diseño se dibujó en España y el barco que la trajo navega con bandera de Panamá. A esa red de países conectados por el comercio, el dinero, la información y las personas se le llama globalización.',
      'No es nueva. Hace siglos, la seda y la plata ya cruzaban el mundo. Lo nuevo es la velocidad: los contenedores abarataron el transporte, internet acercó las oficinas y los tratados bajaron los aranceles, que son los impuestos a lo que entra de otro país.',
      'Un tratado de libre comercio abre la puerta en los dos sentidos. Quien exporta flores o café encuentra más compradores; quien produce arroz o leche debe competir con fincas gigantes que a veces reciben subsidios de sus gobiernos. El consumidor suele pagar menos. El pequeño productor, si nadie lo ayuda a prepararse, puede quebrar.',
      'Las multinacionales llevan empleo y tecnología a los países donde se instalan. También buscan dónde los salarios y las exigencias ambientales son menores. Si un país sube sus reglas, pueden amenazar con irse. Por eso algunos proponen reglas comunes: un impuesto mínimo y derechos laborales que valgan en todas partes.',
      'La cultura también viaja. Millones de migrantes envían dinero a sus casas y llevan consigo recetas, palabras, canciones y fiestas de su tierra. Nico oye música coreana y, en Seúl, una muchacha baila salsa caleña. Unos temen que todo termine pareciéndose; otros ven mezclas nuevas. A lo local que se cruza con lo global algunos le dicen «glocal»: una hamburguesa con patacón.',
      'Estar conectados también contagia los problemas. Una crisis en los bancos de un país deja sin empleo a gente de otro; un virus da la vuelta al mundo en semanas; una guerra lejana encarece el pan. Organismos como la ONU, el Fondo Monetario Internacional o la Organización Mundial del Comercio intentan coordinar respuestas. No todos los países pesan lo mismo en ellos.',
    ],
  };
  const l3 = leccion('icf-sc-economia-3', 'Globalización', guion(
    ['Una red', 'Países conectados por comercio, dinero, información y personas.'],
    ['Libre comercio', 'Bajan los aranceles: unos ganan mercados y otros pierden el suyo.'],
    ['Empresas y reglas', 'Las multinacionales llevan empleo y buscan costos bajos.'],
    ['Cultura y crisis', 'También viajan las costumbres y los problemas.']), [
    x('pinta-tipos', 'Pinta cada ejemplo con la dimensión de la globalización que muestra.', { doc: CAMISETA, plumas: ['económica', 'cultural', 'política'],
      ...P(['Se exportan flores a otro continente.', 0, '¿Comercio, costumbres o gobierno?'], ['Se baila salsa en Seúl.', 1, '¿Comercio, costumbres o gobierno?'], ['Varios países firman un acuerdo en la ONU.', 2, '¿Comercio, costumbres o gobierno?'], ['Una hamburguesa lleva patacón.', 1, '¿Comercio, costumbres o gobierno?']), bien: 'Comercio, costumbres y acuerdos.' },
      'Las flores son economía, la salsa y la hamburguesa cultura, y el acuerdo política.', 'Pregunta qué cruza la frontera: cosas, costumbres o decisiones.'),
    x('genero-o-cita', 'Con un tratado de libre comercio, ¿más bien **gana** o **arriesga**?', { doc: CAMISETA, rot: ['gana', 'arriesga'],
      ...F(['Quien exporta café', 0, '¿Encuentra compradores o competidores?'], ['Quien siembra arroz en una finca pequeña', 1, '¿Encuentra compradores o competidores?'], ['Quien compra más barato', 0, '¿Paga menos o más?'], ['Quien vende leche sin ayuda para prepararse', 1, '¿Encuentra compradores o competidores?']), bien: 'La puerta se abre en los dos sentidos.' },
      'Exportador y consumidor ganan; arroz y leche de pequeños productores arriesgan.', 'Piensa a quién se le abre un mercado y a quién le llega un competidor.'),
    x('pista-tipo', 'Ata cada término a su ejemplo.', { doc: CAMISETA, lineas: ['impuesto a lo que entra de otro país', 'fábrica con sedes en nueve países', 'ayuda de un gobierno a sus fincas', 'arepa rellena de sushi'],
      ...T(['arancel', 0, '¿Cuál se cobra en la frontera?'], ['multinacional', 1, '¿Cuál está en muchos países?'], ['subsidio', 2, '¿Cuál es una ayuda?'], ['glocal', 3, '¿Cuál mezcla lo local y lo global?']), bien: 'Impuesto, empresa, ayuda y mezcla.' },
      'El arancel se cobra al entrar, la multinacional está en varios países, el subsidio ayuda y lo glocal mezcla.', 'Busca en el texto la explicación que acompaña cada término.'),
    x('ajusta-alcance', 'Mueve cada perilla hasta que diga lo mismo que el texto.', { doc: CAMISETA, filas: [{ antes: 'La globalización', topes: ['empezó con internet', 'ya terminó', 'no es nueva'], va: 2 }, { antes: 'En los organismos internacionales los países', topes: ['pesan todos igual', 'no pesan todos lo mismo', 'no participan'], va: 1 }, { antes: 'Los tratados', topes: ['bajaron los aranceles', 'subieron los aranceles', 'crearon la seda'], va: 0 }], mira: ['Relee el comienzo del párrafo 2.', 'Relee el final del texto.', 'Relee lo nuevo del párrafo 2.'], luz: [[2, 'No es nueva'], [6, 'No todos los países pesan lo mismo'], [2, 'bajaron los aranceles']], bien: 'No es nueva, no pesan igual y bajaron.' },
      'No es nueva, los países no pesan lo mismo y los tratados bajaron los aranceles.', 'Busca en el texto la oración exacta de cada perilla.'),
    x('descarta-prueba', 'Estas tres opciones son falsas. Ata cada una a la oración que la desmiente.', { doc: CAMISETA, nums: [2, 4, 6], pregunta: 'Queda en pie', queda: 'Un problema lejano puede afectar lo que se paga aquí.',
      ...T(['El comercio entre continentes es un invento reciente.', [0, 1], 'Busca la seda y la plata.'], ['Las multinacionales solo buscan donde hay más exigencias.', 4, 'Busca qué buscan también.'], ['Una crisis se queda siempre en el país donde nace.', [7, 8], 'Busca el ejemplo de los bancos.']), bien: 'Seda, menores y otro país.' },
      'La seda cruzaba hace siglos, las multinacionales buscan exigencias menores y la crisis pasa a otro país.', 'Saca la palabra clave: reciente, exigencias, crisis.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: CAMISETA, nums: [1, 3], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['El algodón creció en la India.', 0, 'Léela junto a la camiseta.'], ['La etiqueta no cuenta todos los países que participaron.', 1, 'Compara lo que dice con los países que nombra el texto.'], ['Al arrocero le convendría ayuda antes de firmar el tratado.', 1, '¿Qué le puede pasar si nadie lo prepara?'], ['Nico pagó veinte mil por la camiseta.', 2, '¿Se dice cuánto pagó?']),
      luz: [[1, 'El algodón creció en la India'], [1, '«Hecho en Vietnam»'], [3, 'si nadie lo ayuda a prepararse']], bien: 'Comparar y prever.' },
      'La India está escrita; la etiqueta y la ayuda se deducen; el precio no aparece.', 'Compara lo que muestra la etiqueta con lo que cuenta el texto.'),
    x('voz-de-la-fuente', 'Ata cada opinión sobre un tratado a quien la diría.', { ayuda: 'Tira un hilo desde cada opinión hasta quien la diría.', doc: CAMISETA, portadas: [['Exportadora de flores', 'actor'], ['Arrocero pequeño', 'actor'], ['Sindicato', 'actor'], ['Comprador', 'actor']],
      ...T(['«por fin entro a ese mercado»', 0, '¿A quién se le abre una puerta?'], ['«no puedo competir con sus subsidios»', 1, '¿Quién enfrenta fincas gigantes?'], ['«que los derechos valgan aquí y allá»', 2, '¿Quién defiende a los trabajadores?'], ['«ahora me sale más barato»', 3, '¿Quién paga menos?']), bien: 'Cada quien desde su lugar.' },
      'La exportadora gana mercado, el arrocero compite, el sindicato pide derechos y el comprador ahorra.', 'Pregunta qué le cambia el tratado a cada uno.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: CAMISETA, lineas: ['La globalización conecta países.', 'El barco lleva bandera.', 'El libre comercio beneficia a unos y golpea a otros.', 'La cultura también viaja y se mezcla.', 'El patacón va con hamburguesa.', 'Las crisis se contagian y piden coordinación.'], ...S([1, 4], { 0: 'Es la definición.', 2: 'Es la idea sobre el comercio.', 3: 'Es la idea sobre la cultura.', 5: 'Es el cierre.' }), bien: 'Red, comercio, cultura y crisis.' },
      'La bandera y el patacón son detalles; lo demás resume.', 'Deja lo que sirve para entender otro producto o país.'),
  ]);

  const CAFE = {
    id: 'icf-cooperativa-cafe', title: 'La taza y la montaña',
    paras: [
      'En Alto Brisas, trescientas familias siembran café. Durante años se lo vendieron al único comprador que subía con camión. Pagaba lo que quería: no había otro. En 2023 las familias formaron una cooperativa, compraron su propio camión y empezaron a vender directo a tostadores de Japón y Alemania. El precio que reciben por carga subió un 40 %.',
      'No todo fue ganancia. El precio del café se decide en una bolsa, a miles de kilómetros. Cuando en Brasil hay buena cosecha, baja en Alto Brisas, aunque allí no haya cambiado nada. En la última caída, la carga pasó de un millón a setecientos mil pesos en cuatro meses. Ese mismo año, los fertilizantes importados se encarecieron por una guerra en otro continente.',
      'Con los ingresos de los primeros años, la cooperativa pagó mejor a los recolectores. Pero en el pueblo los precios subieron 12 % y el jornal, solo 8 %. «Gano más pesos y compro menos mercado», resumió doña Elvira, recolectora. La mayoría trabaja sin contrato, y fuera de la cosecha muchos dejan de buscar empleo porque saben que no hay. Las cifras oficiales dicen que el desempleo del municipio es bajo.',
      'El alcalde propuso un impuesto igual para todas las familias: cien mil pesos al año para arreglar la carretera. La cooperativa respondió con otra idea: que cada quien pague un porcentaje de lo que vende. «Cien mil pesos es un almuerzo para el hotel y un mes de mercado para un recolector», dijo su gerente. Después de varias asambleas se aprobó el porcentaje.',
      'Un estudiante calculó que el ingreso promedio por persona del municipio se había duplicado en seis años. También que casi todo el aumento había quedado en el 10 % de las familias, las dueñas de más tierra. En la plaza hay ahora un café con letrero en inglés donde una taza cuesta lo que un recolector gana en media mañana. Los turistas le toman fotos a la montaña. «Yo a esa montaña la conozco por debajo», dice doña Elvira, «que es por donde se recoge».',
    ],
  };
  const Q = preg(CAFE, 'sociales');
  return mundo('icf-sc-economia', 'Economía y Globalización', 'sociales', [l1, l2, l3], [
    ['icf-sc-economia-1', 'Un solo comprador tiene mucho poder.', Q('Antes de la cooperativa, el comprador podía pagar lo que quería porque:', ['Era el único que compraba', 'El café era malo', 'Lo ordenaba la ley', 'Había muchos compradores'], 0, 'Sin otros compradores, las familias no tenían a quién más vender.', 'Relee qué dice el texto del único camión.')],
    ['icf-sc-economia-1', 'Progresivo: paga más quien más tiene.', Q('El argumento del gerente contra los cien mil pesos iguales es que esa cuota:', ['Es ilegal', 'No alcanza para la carretera', 'Pesa más sobre quien menos tiene', 'La cobran en dólares'], 2, 'Es un almuerzo para el hotel y un mes de mercado para un recolector.', 'Compara qué significa esa suma para cada uno.')],
    ['icf-sc-economia-2', 'El salario real es lo que se alcanza a comprar.', Q('La frase «gano más pesos y compro menos mercado» significa que doña Elvira:', ['Perdió su empleo', 'Tiene más salario real', 'Tiene el mismo salario nominal', 'Tiene más salario nominal y menos salario real'], 3, 'El jornal subió 8 % y los precios, 12 %.', 'Compara la subida del jornal con la de los precios.')],
    ['icf-sc-economia-2', 'Quien no busca no cuenta como desempleado.', Q('El desempleo oficial puede ser bajo aunque fuera de la cosecha falte trabajo porque:', ['Todos tienen contrato', 'Quienes dejan de buscar no se cuentan', 'La cooperativa miente', 'Los turistas cuentan como empleados'], 1, 'Muchos dejan de buscar y salen de la cuenta.', 'Recuerda a quién cuenta la tasa de desempleo.')],
    ['icf-sc-economia-2', 'Promedio alto y reparto desigual.', Q('Los cálculos del estudiante muestran que el municipio:', ['Es más rico y más desigual', 'Es más pobre', 'Reparte todo por igual', 'No ha cambiado'], 0, 'El promedio se duplicó y casi todo quedó en el 10 % de las familias.', 'Une los dos datos del estudiante.')],
    ['icf-sc-economia-3', 'Lo que pasa lejos llega hasta aquí.', Q('Un ejemplo de que la globalización contagia problemas en Alto Brisas es:', ['La compra del camión', 'El letrero en inglés', 'Las asambleas', 'El alza de los fertilizantes por una guerra lejana'], 3, 'Una guerra en otro continente encareció un insumo local.', 'Busca un hecho lejano con efecto en el pueblo.')],
    ['icf-sc-economia-3', 'La puerta se abre en los dos sentidos.', Q('La relación de la cooperativa con el mercado mundial se describe mejor como:', ['Solo beneficios', 'Una oportunidad que también trae riesgos', 'Solo pérdidas', 'Un asunto que no la afecta'], 1, 'Subió el precio que reciben, pero dependen de la bolsa y de los insumos.', 'Compara el final del párrafo 1 con el párrafo 2.')],
  ]);
})());
;
//#archivo js/courses/preicfes-sc-modelos.js
// Preicfes · Sociales y Ciudadanas · mundo 10 «Modelos para Decidir» (spec 2026-11-25-preicfes-estructura). Textos escritos para Zuka.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, F, T, P, S, preg, guion } = ICF;

  const CONCEPTOS = {
    id: 'icf-conceptos', title: 'Las palabras que ordenan el mundo',
    ficha: { autor: 'Cuaderno de ciencias sociales', fuente: 'Colección «Ideas»', fecha: 'Febrero de 2026' },
    paras: [
      'En una clase, Samir preguntó si Colombia es un Estado, una nación o un país. La profesora contestó que depende de qué se quiera mirar. Un concepto es una herramienta: sirve para ver una parte de la realidad y deja otra en la sombra. Usar uno por otro hace que dos personas discutan sin hablar de lo mismo.',
      'El Estado es una organización que gobierna un territorio y una población, y que tiene la autoridad para hacer leyes y hacerlas cumplir. Tiene soberanía cuando ningún otro manda sobre él. El gobierno es apenas el grupo de personas que lo dirige por un tiempo: los gobiernos cambian y el Estado continúa.',
      'La nación es otra cosa: un grupo que se reconoce unido por una historia, una lengua o unas costumbres. Un Estado puede reunir varias naciones, como ocurre en Bolivia, que se define como plurinacional. Y hay naciones sin Estado propio, como el pueblo kurdo, repartido entre varios países.',
      'Poder es la capacidad de influir en lo que hacen otros. A veces se ejerce por la fuerza; a veces, porque la gente reconoce que quien manda tiene derecho a hacerlo. A eso último se le llama legitimidad. Algo puede ser legal y perder legitimidad: una norma aprobada según las reglas, pero que casi todos consideran injusta.',
      'La sociedad también se mira por capas. La clase social agrupa según los ingresos, el trabajo o la propiedad; la etnia, según una cultura y un origen compartidos; el género, según lo que una sociedad espera de hombres y mujeres. Una misma persona está en todas a la vez. Cuando es posible subir o bajar de posición, se habla de movilidad social.',
      'La cultura no es solo arte ni folclor: son los modos de vivir, creer y hacer que se aprenden. Juzgar otra cultura con la medida de la propia es etnocentrismo; tratar de entenderla desde sus propias razones es relativismo cultural. Entender, aclaró la profesora, no obliga a aprobarlo todo: los derechos humanos ponen un límite.',
    ],
  };
  const l1 = leccion('icf-sc-modelos-1', 'Conceptos básicos', guion(
    ['Para qué un concepto', 'Deja ver una parte de la realidad.'],
    ['Estado, gobierno y nación', 'Una organización, quienes la dirigen y un grupo que se siente unido.'],
    ['Poder y legitimidad', 'Influir en otros; y que reconozcan el derecho a mandar.'],
    ['Sociedad y cultura', 'Clase, etnia, género; y modos de vivir que se aprenden.']), [
    x('pinta-tipos', 'Pinta cada ejemplo con el concepto que le corresponde.', { doc: CONCEPTOS, plumas: ['Estado', 'gobierno', 'nación'],
      ...P(['El presidente y sus ministros de este periodo.', 1, '¿Organización, personas o grupo unido?'], ['Un pueblo que comparte lengua e historia, sin país propio.', 2, '¿Organización, personas o grupo unido?'], ['La organización que hace leyes en un territorio.', 0, '¿Organización, personas o grupo unido?'], ['Lo que continúa cuando cambian los gobernantes.', 0, '¿Organización, personas o grupo unido?']), bien: 'Organización, personas y grupo.' },
      'Los ministros son gobierno, el pueblo es nación y la organización que continúa, Estado.', 'Pregunta si cambia con las elecciones y si depende de sentirse unidos.'),
    x('genero-o-cita', '¿Es poder por la **fuerza** o por **legitimidad**?', { doc: CONCEPTOS, rot: ['fuerza', 'legitimidad'],
      ...F(['Obedecen porque los amenazan con armas', 0, '¿Reconocen el derecho a mandar?'], ['Aceptan al alcalde porque lo eligieron', 1, '¿Reconocen el derecho a mandar?'], ['Siguen a la mayora por respeto a su sabiduría', 1, '¿Reconocen el derecho a mandar?'], ['Pagan una «vacuna» por miedo', 0, '¿Reconocen el derecho a mandar?']), bien: 'Miedo o reconocimiento.' },
      'Armas y miedo son fuerza; la elección y el respeto, legitimidad.', 'Piensa si obedecerían aunque nadie los amenazara.'),
    x('pista-tipo', 'Ata cada concepto a su caso.', { doc: CONCEPTOS, lineas: ['la hija de un obrero llega a ser jueza', '«qué raro comen ellos, lo normal es lo nuestro»', 'estudiar por qué otro pueblo entierra así a sus muertos', 'ningún otro país decide por este'],
      ...T(['movilidad social', 0, '¿Dónde cambia la posición?'], ['etnocentrismo', 1, '¿Dónde se juzga con la medida propia?'], ['relativismo cultural', 2, '¿Dónde se intenta entender?'], ['soberanía', 3, '¿Dónde nadie manda de afuera?']), bien: 'Cada caso, su palabra.' },
      'Subir es movilidad, juzgar es etnocentrismo, entender es relativismo y no recibir órdenes, soberanía.', 'Busca en el texto la explicación que acompaña cada palabra.'),
    x('ajusta-alcance', 'Mueve cada perilla hasta que diga lo mismo que el texto.', { doc: CONCEPTOS, filas: [{ antes: 'Un Estado', topes: ['tiene una sola nación', 'no tiene naciones', 'puede reunir varias naciones'], va: 2 }, { antes: 'Algo legal', topes: ['siempre es legítimo', 'puede perder legitimidad', 'nunca es legítimo'], va: 1 }, { antes: 'Entender otra cultura', topes: ['no obliga a aprobarlo todo', 'obliga a aprobarlo todo', 'es imposible'], va: 0 }], mira: ['Relee el ejemplo de Bolivia.', 'Relee el final del párrafo 4.', 'Relee lo que aclaró la profesora.'], luz: [[3, 'puede reunir varias naciones'], [4, 'puede ser legal y perder legitimidad'], [6, 'no obliga a aprobarlo todo']], bien: 'Varias, puede y no obliga.' },
      'Puede reunir varias naciones, lo legal puede perder legitimidad y entender no obliga a aprobar.', 'Busca en el texto la oración exacta de cada perilla.'),
    x('descarta-prueba', 'Estas tres opciones son falsas. Ata cada una a la oración que la desmiente.', { doc: CONCEPTOS, nums: [2, 3, 6], pregunta: 'Queda en pie', queda: 'El gobierno dirige el Estado por un tiempo.',
      ...T(['Cuando cambia el gobierno, el Estado termina.', 2, 'Busca qué cambia y qué continúa.'], ['Toda nación tiene su propio Estado.', 5, 'Busca el pueblo kurdo.'], ['La cultura es solo el arte y el folclor.', 6, 'Busca qué no es la cultura solamente.']), bien: 'Continúa, sin Estado y no solo.' },
      'El Estado continúa, hay naciones sin Estado y la cultura no es solo arte.', 'Saca la palabra clave: termina, toda, solo.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: CONCEPTOS, nums: [3, 5], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['Bolivia se define como plurinacional.', 0, 'Léela junto al ejemplo.'], ['Estado y nación no siempre coinciden.', 1, 'Compara los dos ejemplos del párrafo 3.'], ['Dos personas de la misma clase pueden ser de distinta etnia.', 1, '¿Por qué cosas agrupa cada capa?'], ['El pueblo kurdo tiene treinta lenguas.', 2, '¿Se dice cuántas tiene?']),
      luz: [[3, 'se define como plurinacional'], [3, 'naciones sin Estado propio'], [5, 'Una misma persona está en todas a la vez']], bien: 'Comparar ejemplos.' },
      'Lo plurinacional está escrito; que no coinciden y las capas se deducen; las lenguas no aparecen.', 'Une los ejemplos con las definiciones del texto.'),
    x('balanza-tesis', 'Idea: «en este municipio hay poca movilidad social». ¿Qué hace cada dato?', { doc: CONCEPTOS, tesis: 'Hay poca movilidad social',
      ...F(['Nueve de cada diez hijos de jornaleros son jornaleros.', 0, '¿Cambian de posición?'], ['La mitad de los hijos de jornaleros terminó la universidad y cambió de oficio.', 1, '¿Cambian de posición?'], ['El municipio tiene un río.', 2, '¿Habla de posiciones?']), bien: 'Subir o quedarse.' },
      'Que repitan el oficio la apoya; que cambien la debilita; el río no pesa.', 'Recuerda qué significa movilidad social y compara padres e hijos.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: CONCEPTOS, lineas: ['Un concepto deja ver una parte de la realidad.', 'Samir hizo una pregunta en clase.', 'Estado, gobierno y nación son cosas distintas.', 'El poder puede apoyarse en la fuerza o en la legitimidad.', 'Los kurdos viven en varios países.', 'Clase, etnia, género y cultura ayudan a mirar la sociedad.'], ...S([1, 4], { 0: 'Es la idea del comienzo.', 2: 'Es la primera distinción.', 3: 'Es la idea sobre el poder.', 5: 'Son las otras herramientas.' }), bien: 'Herramientas y distinciones.' },
      'La pregunta de Samir y los kurdos son ejemplos; lo demás resume.', 'Deja lo que serviría para analizar otro país.'),
  ]);

  const MODELOS = {
    id: 'icf-rio-manso', title: 'Cuatro maneras de arreglar un pueblo',
    ficha: { autor: 'Cuaderno de ciencias sociales', fuente: 'Colección «Ideas»', fecha: 'Marzo de 2026' },
    paras: [
      'Río Manso tiene un hospital viejo, una escuela llena y poco dinero. El concejo pidió propuestas. Llegaron cuatro, y detrás de cada una había una idea distinta de lo que debe hacer un Estado. A esas ideas simplificadas, que ayudan a comparar, las ciencias sociales les dicen modelos.',
      'La primera propone bajar impuestos y dejar que empresas privadas compitan por atender a la gente. Confía en la libertad de cada quien y en el mercado: el Estado debe ser pequeño y cuidar las reglas. Es la lógica liberal en lo económico. Sus críticos preguntan qué pasa con quien no puede pagar.',
      'La segunda propone cobrar más a quienes más tienen y ofrecer salud y escuela gratuitas para todos. Es la lógica del Estado de bienestar, que mantiene el mercado y reparte una parte de lo que produce. Sus críticos preguntan cuánto puede cobrarse antes de que las empresas se vayan.',
      'La tercera propone que el municipio sea dueño de las principales empresas y decida qué producir. Es la lógica socialista: lo que es de todos debe servir a todos. Sus críticos señalan que, sin competencia ni controles, quien administra puede volverse ineficiente o abusar del poder.',
      'La cuarta viene de la vereda: que las comunidades decidan en asamblea, según sus costumbres, y que el bienestar no se mida solo en dinero, sino en agua limpia, tiempo y vida en común. Es la lógica comunitaria, cercana a lo que varios pueblos andinos llaman buen vivir. Sus críticos preguntan si funciona para una ciudad de un millón de personas.',
      'El concejo terminó mezclando: salud pública, un parque industrial privado y presupuesto votado en las veredas. Casi ningún país usa un modelo puro. Reconocerlos sirve para otra cosa: ante una decisión, preguntar qué valor pone primero, si la libertad, la igualdad, la propiedad común o la comunidad; a quién beneficia, y qué deja por fuera. Ningún modelo es neutral; tampoco lo es quien lo critica. Por eso conviene comparar las respuestas que da cada uno y no solo su nombre.',
    ],
  };
  const l2 = leccion('icf-sc-modelos-2', 'Modelos y decisiones públicas', guion(
    ['Modelo', 'Una idea simplificada que ayuda a comparar.'],
    ['Cuatro lógicas', 'Liberal, de bienestar, socialista y comunitaria.'],
    ['Valores', 'Cada una pone primero un valor y recibe críticas.'],
    ['Mezclas', 'Casi ningún país usa un modelo puro.']), [
    x('pista-tipo', 'Ata cada medida a la lógica que tiene detrás.', { doc: MODELOS, lineas: ['menos impuestos y más competencia', 'impuesto progresivo para salud gratuita', 'el municipio compra la fábrica de leche', 'la asamblea decide el turno del agua'],
      ...T(['liberal', 0, '¿Cuál confía en el mercado?'], ['de bienestar', 1, '¿Cuál mantiene el mercado y reparte?'], ['socialista', 2, '¿Cuál vuelve pública la empresa?'], ['comunitaria', 3, '¿Cuál decide en asamblea?']), bien: 'Mercado, reparto, propiedad y asamblea.' },
      'Competir es liberal, repartir es de bienestar, ser dueños es socialista y la asamblea, comunitaria.', 'Pregunta quién decide y quién es dueño en cada medida.'),
    x('pinta-tipos', 'Pinta cada frase con el valor que pone primero.', { doc: MODELOS, plumas: ['libertad', 'igualdad', 'comunidad'],
      ...P(['«Que cada quien escoja su médico y lo pague».', 0, '¿Escoger, repartir o vivir juntos?'], ['«Que nadie se quede sin escuela por ser pobre».', 1, '¿Escoger, repartir o vivir juntos?'], ['«Decidamos juntos, como nos enseñaron los mayores».', 2, '¿Escoger, repartir o vivir juntos?'], ['«El Estado no debe decirme qué vender».', 0, '¿Escoger, repartir o vivir juntos?']), bien: 'Escoger, repartir y juntos.' },
      'Escoger y vender sin permiso es libertad, la escuela para todos igualdad y decidir juntos, comunidad.', 'Busca la palabra que delata lo que más le importa a quien habla.'),
    x('voz-de-la-fuente', 'Ata cada crítica a la propuesta que la recibe.', { ayuda: 'Tira un hilo desde cada crítica hasta la propuesta.', doc: MODELOS, portadas: [['Primera: mercado', 'propuesta'], ['Segunda: bienestar', 'propuesta'], ['Tercera: socialista', 'propuesta'], ['Cuarta: comunitaria', 'propuesta']],
      ...T(['deja por fuera a quien no puede pagar', 0, '¿Cuál depende de pagar?'], ['las empresas podrían irse', 1, '¿Cuál cobra más?'], ['quien administra puede abusar', 2, '¿Cuál concentra la propiedad?'], ['quizás no sirve en una gran ciudad', 3, '¿Cuál se piensa para comunidades?']), bien: 'Cada modelo, su crítica.' },
      'El mercado excluye a quien no paga, cobrar espanta empresas, concentrar permite abusos y la asamblea es difícil en grande.', 'Busca la última oración del párrafo de cada propuesta.'),
    x('ajusta-alcance', 'Mueve cada perilla hasta que diga lo mismo que el texto.', { doc: MODELOS, filas: [{ antes: 'Los modelos son', topes: ['copias exactas de un país', 'leyes', 'ideas simplificadas'], va: 2 }, { antes: 'El Estado de bienestar', topes: ['elimina el mercado', 'mantiene el mercado', 'no cobra impuestos'], va: 1 }, { antes: 'Un modelo puro lo usa', topes: ['casi ningún país', 'la mitad de los países', 'todo país'], va: 0 }], mira: ['Relee el final del párrafo 1.', 'Relee la segunda propuesta.', 'Relee el párrafo 6.'], luz: [[1, 'ideas simplificadas'], [3, 'mantiene el mercado'], [6, 'Casi ningún país usa un modelo puro']], bien: 'Simplificadas, mantiene y casi ninguno.' },
      'Son ideas simplificadas, el de bienestar mantiene el mercado y casi ningún país usa uno puro.', 'Busca en el texto la oración exacta de cada perilla.'),
    x('descarta-prueba', 'Estas tres opciones son falsas. Ata cada una a la oración que la desmiente.', { doc: MODELOS, nums: [2, 5, 6], pregunta: 'Queda en pie', queda: 'Conviene preguntar a quién beneficia una decisión.',
      ...T(['Para la lógica liberal, el Estado debe ser grande.', 1, 'Busca cómo debe ser el Estado.'], ['El buen vivir mide el bienestar solo en dinero.', 4, 'Busca en qué más se mide.'], ['El concejo escogió una sola propuesta.', 7, 'Busca qué terminó haciendo.']), bien: 'Pequeño, no solo y mezclando.' },
      'El Estado debe ser pequeño, el bienestar no se mide solo en dinero y el concejo mezcló.', 'Saca la palabra clave: grande, solo, una sola.'),
    x('comprueba-apuesta', 'Subraya en el párrafo 1 la oración que **define** qué es un modelo.', { doc: MODELOS, nums: [1], apuesta: 'Una idea simplificada para comparar.', ...S(['1.3'], { '1.0': 'Describe los problemas del pueblo.', '1.1': 'Cuenta lo que hizo el concejo.', '1.2': 'Dice qué había detrás, pero no lo define.' }), bien: 'Ideas simplificadas que ayudan a comparar.' },
      'La última oración lo define: ideas simplificadas, que ayudan a comparar.', 'Busca la oración que pone el nombre y dice para qué sirve.'),
    x('balanza-tesis', 'Propuesta: «que una empresa privada maneje el hospital de Río Manso». ¿Qué hace cada dato?', { doc: MODELOS, tesis: 'Que una empresa privada maneje el hospital',
      ...F(['En un pueblo parecido, la empresa redujo a la mitad las filas sin cobrar más.', 0, '¿Mejoró la atención?'], ['Seis de cada diez habitantes no podrían pagar las tarifas previstas.', 1, '¿A quién deja por fuera?'], ['El hospital está pintado de blanco.', 2, '¿Cambia la decisión?']), bien: 'Eficiencia y acceso.' },
      'Las filas la apoyan; las tarifas la debilitan; el color no pesa.', 'Pregunta si el dato hace más o menos conveniente la medida para la gente.'),
    x('tacha-resumen', 'Tacha las dos oraciones que sobran en el resumen.', { doc: MODELOS, lineas: ['Los modelos son ideas simplificadas sobre lo que debe hacer un Estado.', 'La escuela está llena.', 'Hay lógicas liberal, de bienestar, socialista y comunitaria.', 'Cada una pone primero un valor y recibe críticas.', 'Habrá un parque industrial.', 'Casi siempre se mezclan.'], ...S([1, 4], { 0: 'Es la definición.', 2: 'Son los modelos.', 3: 'Es lo que permite compararlos.', 5: 'Es la conclusión.' }), bien: 'Definición, modelos, valores y mezcla.' },
      'La escuela y el parque son detalles; lo demás resume.', 'Deja lo que usarías para analizar otra decisión.'),
  ]);

  const AGUA = {
    id: 'icf-acueducto-alto', title: 'El agua de Cerro Alto',
    paras: [
      'Cerro Alto tiene cuatro mil habitantes y un acueducto construido a mano por sus abuelos. Lo maneja una junta de vecinos elegida cada dos años. Cobra una tarifa baja e igual para todos y, cuando falta plata, se llama a convite: un día de trabajo por familia. «Aquí el agua no es de nadie, por eso la cuidamos todos», dice la fundadora.',
      'En 2023 la sequía bajó el caudal y los nuevos conjuntos de casas aumentaron el consumo. Hubo semanas con agua un día sí y otro no. La alcaldía, elegida el año anterior con una votación alta, propuso entregar el servicio a una empresa privada por veinte años. La empresa prometió arreglar las tuberías, poner contadores y cobrar según lo que gaste cada casa. «El que gasta más debe pagar más; así nadie desperdicia», explicó su representante.',
      'El contrato era legal: cumplía todas las normas. Pero en la audiencia casi nadie lo apoyó. «Ustedes fueron elegidos para dirigir, no para entregar lo que hicimos nosotros», dijo un vecino. Una concejala propuso otra salida: que el municipio fuera el dueño y que las casas de mayor valor pagaran una tarifa más alta para subsidiar a las de menor valor. Un grupo de jóvenes recordó que en la vereda de abajo vive una comunidad indígena que considera sagrado el nacimiento y que nadie la había consultado.',
      'Un profesor hizo un cuadro en el tablero. En cada columna puso una propuesta; en cada fila, una pregunta: quién decide, quién es dueño, quién paga y quién queda por fuera. «No les voy a decir cuál es mejor», advirtió. «Les pido que no comparen los nombres, sino las respuestas».',
      'Después de cinco meses acordaron que la junta siguiera administrando, con contadores y cobro según el consumo, una tarifa menor para los hogares de menos ingresos y apoyo técnico del municipio. La comunidad indígena quedó con un puesto y con derecho a opinar sobre el nacimiento. El profesor borró el tablero y dejó solo las preguntas. «Esas sirven para el próximo problema», dijo.',
    ],
  };
  const Q = preg(AGUA, 'sociales');
  return mundo('icf-sc-modelos', 'Modelos para Decidir', 'sociales', [l1, l2], [
    ['icf-sc-modelos-1', 'Legal y legítimo no son lo mismo.', Q('El contrato con la empresa era legal, pero en la audiencia se mostró que le faltaba:', ['Soberanía', 'Legitimidad', 'Movilidad social', 'Territorio'], 1, 'Cumplía las normas, pero casi nadie lo reconocía como aceptable.', 'Compara lo que dice la norma con lo que aceptó la gente.')],
    ['icf-sc-modelos-1', 'El gobierno dirige por un tiempo.', Q('La frase «fueron elegidos para dirigir, no para entregar lo que hicimos nosotros» distingue entre:', ['Etnia y género', 'Nación y cultura', 'El gobierno de turno y lo que pertenece a la comunidad', 'La clase alta y la clase baja'], 2, 'El vecino reconoce que pueden dirigir, pero no disponer de lo construido por todos.', 'Pregunta qué les reconoce y qué les niega.')],
    ['icf-sc-modelos-1', 'La cultura son modos de vivir y creer.', Q('Que la comunidad indígena considere sagrado el nacimiento muestra que:', ['El agua es también un asunto cultural', 'El agua no sirve para beber', 'El acueducto es ilegal', 'La alcaldía es indígena'], 0, 'Un mismo lugar tiene un sentido que viene de los modos de creer de un grupo.', 'Relee qué significa el nacimiento para esa comunidad.')],
    ['icf-sc-modelos-2', 'Cada lógica responde distinto quién decide y quién paga.', Q('La forma en que la junta manejaba el acueducto al comienzo corresponde sobre todo a una lógica:', ['Liberal', 'De bienestar', 'Colonial', 'Comunitaria'], 3, 'Decisión de vecinos, convite y cuidado común.', 'Mira quién decide y cómo se trabaja.')],
    ['icf-sc-modelos-2', 'Propiedad pública y subsidio.', Q('La propuesta de la concejala pone primero:', ['La igualdad, porque quien más tiene ayuda a quien menos tiene', 'La libertad de escoger empresa', 'La competencia', 'El lucro del municipio'], 0, 'Las casas de mayor valor subsidian a las de menor valor.', 'Relee quién pagaría más y para qué.')],
    ['icf-sc-modelos-2', 'Comparar respuestas, no nombres.', Q('El cuadro del profesor sirve para:', ['Mostrar que todas son iguales', 'Escoger la más barata', 'Comparar propuestas con los mismos criterios', 'Defender a la empresa'], 2, 'Las mismas preguntas se aplican a cada propuesta.', 'Mira qué puso en las filas y qué pidió.')],
  ]);
})());
;
//#archivo js/courses/preicfes-cn-indaga.js
// Preicfes · Ciencias Naturales · mundo 1 «Indagación Científica» (spec 2026-11-20-curso-preicfes): la competencia que más
// pregunta la prueba de ciencias: la pregunta de un experimento, sus variables, el control, los datos y qué se puede concluir.
// Estándar de diez: el experimento se lee con juegos LEC y sus datos se manejan con juegos de lienzo; un juego en movimiento y la
// zona de examen al final. Experimentos escritos para Zuka (los resultados siguen lo que pasa de verdad).
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, F, T, P, S, sol, err, opc } = ICF;

  const FRIJOL = {
    id: 'icf-frijol', title: 'Frijoles a oscuras',
    ficha: { autor: 'Grupo de ciencias de un colegio público', fuente: 'Informe de laboratorio de grado once', fecha: 'Abril de 2026' },
    paras: [
      'Un grupo de grado once se preguntó si la cantidad de luz que recibe una planta de frijol cambia lo que crece en sus primeras dos semanas de vida.',
      'Antes de empezar escribieron su hipótesis: «Las plantas que reciben más horas de luz crecerán más altas». Les parecía evidente, porque las plantas necesitan luz para fabricar su alimento.',
      'Sembraron 40 semillas del mismo paquete en 40 vasos con la misma tierra y las repartieron en cuatro grupos de diez. Cada grupo recibió 0, 4, 8 o 12 horas diarias de luz de una lámpara, dentro de cajas que se mantuvieron a la misma temperatura. Todas recibieron 20 mililitros de agua al día. Lo único que cambiaba de un grupo a otro era la luz.',
      'A los 14 días midieron la altura de cada plántula y contaron sus hojas. Germinaron casi todas las semillas en los cuatro grupos. La altura promedio fue de 12 cm en el grupo sin luz, 10 cm con 4 horas, 8 cm con 8 horas y 7 cm con 12 horas. Las plántulas que crecieron a oscuras eran amarillas, delgadas y casi no tenían hojas; las de 12 horas eran verdes, gruesas y tenían en promedio seis hojas.',
      'El resultado contradijo la hipótesis. La profesora les explicó que una plántula a oscuras se estira buscando la luz, con la energía que tenía guardada en la semilla: es más alta, pero no más sana. El grupo concluyó que la altura no era una buena medida de lo que querían saber.',
      'Para mejorar el estudio propusieron medir también la masa de las plantas secas y repetir el experimento con otra variedad de frijol, para saber si el resultado se mantiene.',
    ],
  };

  const PENDULO = {
    id: 'icf-pendulo', title: 'El péndulo de la clase',
    ficha: { autor: 'Profesora de física', fuente: 'Bitácora de laboratorio', fecha: 'Mayo de 2026' },
    paras: [
      'En una clase de física, dos equipos se preguntaron de qué depende el tiempo que tarda un péndulo en ir y volver, lo que se llama su período. El equipo de Samuel pensaba que dependía de la masa: una pesa más pesada debería oscilar más rápido. El equipo de Lucía creía que dependía de la longitud de la cuerda.',
      'Para probar la primera idea, ataron a una cuerda de un metro pesas de 50, 100 y 200 gramos. Soltaron cada una desde el mismo ángulo pequeño y midieron con un cronómetro el tiempo de diez oscilaciones completas, para dividirlo después entre diez. El período fue de 2.0 segundos en los tres casos.',
      'Para probar la segunda, usaron siempre la pesa de 100 gramos y cambiaron la longitud: 25, 50, 100 y 200 centímetros. Los períodos fueron 1.0, 1.4, 2.0 y 2.8 segundos. Al cuadruplicar la longitud, de 25 a 100 centímetros, el período se duplicó.',
      'Samuel propuso una conclusión: «Ninguna variable importa mucho, porque el período casi no cambió». Lucía le mostró la tabla: con la masa el período no cambió nada, pero con la longitud sí, y siempre en la misma dirección: a mayor longitud, mayor período. Además, la relación no es proporcional, porque duplicar la longitud no duplica el período.',
      'La profesora agregó dos advertencias. Primero, medir diez oscilaciones y dividir reduce el error del cronómetro, que depende de los reflejos de quien lo maneja. Segundo, los resultados valen para ángulos pequeños; con oscilaciones muy amplias el período cambia un poco.',
      'Al final, los dos equipos escribieron una conclusión común: en sus mediciones, el período depende de la longitud de la cuerda y no de la masa de la pesa.',
    ],
  };

  const l1 = leccion('icf-cn-indaga-1', 'Preguntas, variables y control', [
    sc(6, 'Casi un tercio de la prueba de Ciencias es **indagación**: no pregunta un dato de memoria, sino cómo se averigua algo con un experimento.', { title: 'Cómo se averigua' }),
    sc(7, 'Todo experimento empieza con una **pregunta** y una **hipótesis**, una respuesta posible que se puede poner a prueba.', { title: 'Pregunta e hipótesis' }),
    sc(7, 'La **variable independiente** es la que el investigador cambia; la **dependiente**, la que mide para ver el efecto; las **controladas** se mantienen iguales para que no confundan el resultado.', { title: 'Tres clases de variables' }),
    sc(7, 'Ejemplo: para saber si el abono hace crecer más el pasto, se abonan unas macetas y otras no, con la misma semilla, la misma agua y la misma luz. Si se riega más a las abonadas, ya no se sabe qué causó la diferencia.', { title: 'Cambiar una sola cosa' }),
    sc(6, 'Un resultado que contradice la hipótesis no es un fracaso: es información. La hipótesis se corrige y el experimento se mejora.', { title: 'Cuando la hipótesis falla' }),
  ], [
    x('descarta-prueba', 'Estas tres afirmaciones son falsas. Ata cada una a la oración que la desmiente.', { doc: FRIJOL, nums: [3, 4, 5], pregunta: 'Queda en pie', queda: 'La única diferencia entre los grupos fue la luz.',
      ...T(['Cada grupo recibió distinta agua.', [2, 3], 'Busca qué recibieron todas o qué cambiaba entre los grupos.'], ['Sin luz, las semillas no germinan.', 5, 'Busca la oración que dice cuántas germinaron.'], ['Los datos confirmaron la hipótesis.', 8, 'Busca la oración que compara resultado e hipótesis.']), bien: 'Los datos mandan sobre lo que uno esperaba.' },
      'Todas recibieron 20 mililitros, germinaron casi todas y el resultado contradijo la hipótesis.', 'Busca la palabra clave de cada afirmación: agua, germinar, hipótesis.'),
    x('genero-o-cita', 'En el experimento de los frijoles, ¿qué **cambió** a propósito el grupo y qué no?', { doc: FRIJOL, rot: ['lo que cambiaron', 'lo que midieron o dejaron igual'],
      ...F(['Las horas de luz', 0, '¿Los cuatro grupos recibieron lo mismo?'], ['La altura a los 14 días', 1, '¿La escogieron ellos o la leyeron con la regla?'], ['El agua diaria', 1, '¿Los cuatro grupos recibieron cantidades distintas?'], ['La tierra de los vasos', 1, '¿Los cuatro grupos tenían tierras distintas?'], ['El número de hojas', 1, '¿Lo decidieron antes o lo contaron al final?']), luz: [[3, 'Lo único que cambiaba de un grupo a otro era la luz']], bien: 'Se cambia una sola cosa; lo demás se mide o se controla.' },
      'La luz es la variable independiente; la altura y las hojas se miden; el agua y la tierra se controlan.', 'Pregunta por cada una: ¿la decidieron distinta para cada grupo?'),
    x('pista-tipo', 'Ata cada parte de la investigación a su oración.', { doc: FRIJOL, lineas: ['¿Cambia la luz lo que crece una planta de frijol?', 'Con más luz crecerán más altas.', 'La altura promedio sin luz fue de 12 cm.', 'La altura no era una buena medida.'],
      ...T(['la pregunta', 0, 'Busca la oración que no afirma nada todavía.'], ['la hipótesis', 1, 'Busca lo que se espera antes de medir.'], ['un resultado', 2, 'Busca un dato leído con un instrumento.'], ['una conclusión', 3, 'Busca lo que se piensa después de ver los datos.']), bien: 'Pregunta, hipótesis, resultado y conclusión.' },
      'La pregunta abre, la hipótesis predice, el resultado es un dato medido y la conclusión interpreta.', 'Piensa cuándo se escribe cada cosa: antes de medir, al medir o después.'),
    x('balanza-tesis', 'Conclusión: «a oscuras el frijol se estira, pero no crece más sano». ¿Qué hace cada dato?', { doc: FRIJOL, tesis: 'A oscuras se estira, pero no crece más sano',
      ...F(['Sin luz eran altas, amarillas y sin hojas.', 0, '¿Muestra altura y mala salud a la vez?'], ['Con 12 horas tenían más masa seca.', 0, 'Más masa, ¿habla de mejor o de peor crecimiento?'], ['A oscuras, otra variedad tuvo más hojas y masa.', 1, '¿Crecieron mejor o peor sin luz?'], ['Los vasos eran blancos.', 2, '¿Tiene que ver con la luz o con la salud?']), bien: 'Un dato pesa si cambia lo que se puede concluir.' },
      'Altas y amarillas, y más masa con luz, apoyan; una variedad más sana a oscuras debilita; el color del vaso no pesa.', 'Supón que cada dato es cierto: ¿creerías más o menos en la conclusión?'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: FRIJOL, nums: [4, 5], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['Con 12 horas tuvieron unas seis hojas.', 0, 'Léela junto a la última oración del párrafo 4.'], ['A más luz, menos altura.', 1, 'No está escrita: mira las cuatro alturas en orden.'], ['Con 24 horas no crecerían.', 2, '¿Probaron ese número de horas?'], ['La plántula a oscuras es más alta, pero no más sana.', 0, 'Léela junto a la explicación de la profesora.']),
      luz: [[4, '12 cm en el grupo sin luz, 10 cm con 4 horas'], [5, 'es más alta, pero no más sana']], bien: 'Lo que no se probó no se puede afirmar.' },
      'Las hojas y la salud están escritas; la tendencia sale de los cuatro datos; 24 horas no se probaron.', 'Mira hasta dónde llegan los datos: más allá de ellos solo se puede suponer.'),
    x('lee-escala', 'La gráfica muestra la altura promedio de tres grupos. Pon la altura de **cada uno** y cuánto suman.', { vals: [12, 10, 7], rot: ['0 h', '4 h', '12 h'], hi: 16, st: 4, et: ['0 h', '4 h', '12 h', 'suma'], ops: ['+', '+', '='], metas: ['12', '10', '7', '29'], fichas: ['12', '10', '7', '29', '9', '8', '3'],
      mira: ['Mira en qué línea termina la barra.', 'Está a mitad de camino entre 8 y 12.', 'Está un poco abajo de la línea del 8.', 'Suma las tres barras.'], trampas: { '1:9': 'Entre 8 y 12 hay 4: la mitad son 2 más que 8.', '2:8': 'No alcanza la línea del 8.', '2:3': 'Cada línea vale 4: cuenta desde abajo.' }, ok: 'La escala manda: aquí va de 4 en 4.' },
      'Las líneas van de 4 en 4: 12 cae en una línea, 10 está a la mitad entre 8 y 12, y 7 un poco abajo de 8.', 'Antes de leer, mira cuánto vale cada línea del eje y cuánto es la mitad de ese espacio.'),
    sol('Una estudiante quiere saber si la temperatura del agua cambia el tiempo que tarda en disolverse una pastilla efervescente. ¿Cómo debe organizar su experimento?',
      ['La variable que ella cambia es [[la temperatura del agua]]', 'La variable que mide es [[el tiempo de disolución]]', 'Debe mantener igual [[la cantidad de agua]] y el tipo de pastilla', 'Para confiar en el resultado, cada temperatura se prueba [[varias veces]]'],
      ['una sola vez', 'la opinión de sus compañeros', 'el color de la pastilla al final'],
      'La temperatura es la independiente y el tiempo la dependiente. Si cambiara también la cantidad de agua, no sabría qué causó la diferencia; y repetir cada prueba reduce el efecto de los errores al medir.',
      'Pregúntate qué cambia ella a propósito, qué mide con el cronómetro y qué podría confundir el resultado si no lo deja igual.'),
    err('Para saber si un fertilizante hace crecer más el maíz, un agricultor diseña este experimento.',
      ['Siembra dos parcelas iguales con la misma semilla', 'A la parcela A le pone fertilizante y a la B no', 'Riega la parcela A todos los días y la B una vez por semana', 'Al mes compara la altura de las plantas de las dos parcelas'], 2,
      ['Riega las dos parcelas con la misma cantidad y frecuencia', 'Riega la parcela B todos los días y la A una vez por semana', 'Riega más la parcela que vaya creciendo menos'],
      'El riego distinto agrega una segunda diferencia: si A crece más, no se sabría si fue el fertilizante o el agua. El agua debe ser una variable controlada, igual en las dos parcelas.',
      'Busca el paso en que las dos parcelas dejan de ser iguales en algo distinto del fertilizante.'),
    opc('Una investigadora quiere saber si la cantidad de sal en el agua afecta la germinación de semillas de rábano. Pone 20 semillas en cada uno de cuatro platos con agua que tiene 0, 1, 2 y 4 gramos de sal por litro. ¿Cuál de las siguientes condiciones debe ser igual en los cuatro platos?',
      ['La cantidad de sal del agua', 'El número de semillas que germinan', 'La temperatura y la luz que reciben', 'El tiempo que tarda cada semilla en germinar'], 2,
      'La sal es la variable que ella cambia y las semillas que germinan (y cuándo) son lo que mide. La temperatura y la luz deben ser iguales para que no confundan el resultado.',
      'Separa lo que se cambia a propósito, lo que se mide y lo que hay que dejar fijo.'),
  ]);

  const l2 = leccion('icf-cn-indaga-2', 'Datos y conclusiones', [
    sc(6, 'Una conclusión vale si los datos la respaldan. La prueba pregunta mucho: «¿cuál conclusión es válida según la tabla?».', { title: 'Lo que dicen los datos' }),
    sc(7, 'Una variable **no influye** si al cambiarla el resultado no cambia; **influye** si el resultado cambia siempre en la misma dirección.', { title: 'Influye o no influye' }),
    sc(7, 'Ejemplo: si al duplicar la carga de una bicicleta el frenado pasa de 4 a 8 metros, la relación parece **proporcional**. Si pasa de 4 a 6, aumenta, pero no es proporcional.', { title: 'Proporcional o solo creciente' }),
    sc(7, 'Repetir una medición y promediar reduce el error. Y una conclusión solo vale para las condiciones medidas: no se puede extender a lo que nadie probó.', { title: 'Errores y límites' }),
    sc(6, 'Muchos fenómenos crecen o decrecen por multiplicación: las bacterias se duplican y los medicamentos se reducen a la mitad. Se reconocen porque cada paso multiplica por lo mismo.', { title: 'Patrones que multiplican' }),
  ], [
    x('ajusta-alcance', 'Mueve cada perilla hasta que la conclusión diga lo que muestran los datos del péndulo.', { doc: PENDULO, filas: [{ antes: 'Al cambiar la masa, el período', topes: ['aumenta', 'no cambia', 'disminuye'], va: 1 }, { antes: 'Al alargar la cuerda, el período', topes: ['disminuye', 'no cambia', 'aumenta'], va: 2 }, { antes: 'Si la longitud se cuadruplica, el período', topes: ['se duplica', 'se triplica', 'se cuadruplica'], va: 0 }], mira: ['Relee los tres casos del párrafo 2.', 'Mira los cuatro períodos del párrafo 3 en orden.', 'Compara el período de 25 con el de 100 centímetros.'], luz: [[2, '2.0 segundos en los tres casos'], [3, '1.0, 1.4, 2.0 y 2.8 segundos'], [3, 'el período se duplicó']], bien: 'Cada conclusión, con su dato.' },
      'Con la masa dio 2.0 s siempre; con la longitud subió de 1.0 a 2.8 s; de 25 a 100 cm pasó de 1.0 a 2.0 s.', 'Lleva cada frase a su serie de datos y compara el primero con el último.'),
    x('pinta-tipos', 'Pinta cada oración: ¿es un **dato**, una **hipótesis** o una **conclusión**?', { doc: PENDULO, plumas: ['dato', 'hipótesis', 'conclusión'],
      ...P(['Una pesa más pesada debería oscilar más rápido.', 1, '¿Se midió ya o se espera que pase?'], ['El período fue de 2.0 segundos.', 0, '¿Se leyó en un instrumento o se pensó después?'], ['El período depende de la longitud y no de la masa.', 2, '¿Es una medida o una idea que las junta?'], ['Con 200 cm tardó 2.8 segundos.', 0, '¿Se leyó en un instrumento o se pensó después?']), bien: 'Se espera, se mide y se concluye.' },
      'La hipótesis se dice antes de medir, el dato se lee en el cronómetro y la conclusión junta los datos.', 'Pregúntate si la oración sale del cronómetro, de antes de usarlo o de mirar toda la tabla.'),
    x('pasos-del-proceso', 'Ordena cómo se prueba una idea. El primer paso está en su puesto.', { que: 'el método', de: 'La prueba de la longitud', fija: 1, ini: [0, 3, 1, 4, 2], tiras: ['Preguntarse de qué depende el período.', 'Proponer que depende de la longitud.', 'Fijar la masa y el ángulo y cambiar la cuerda.', 'Medir diez oscilaciones con cada cuerda.', 'Comparar los períodos y concluir.'], mira: ['', 'La propuesta responde una pregunta que ya se hizo.', 'El diseño prueba una propuesta que ya se tiene.', 'Se mide cuando ya se sabe qué se cambia.', 'Se compara lo que ya se midió.'], bien: 'Pregunta, hipótesis, diseño, medida y conclusión.' },
      'Se pregunta, se propone, se diseña cambiando una sola cosa, se mide y solo al final se concluye.', 'Cada paso usa lo que dejó el anterior: ¿qué hace falta tener antes?'),
    x('comprueba-apuesta', 'Subraya la oración del párrafo 4 que muestra por qué Samuel se **equivoca**.', { doc: PENDULO, nums: [4], apuesta: 'Ninguna variable importa mucho.', ...S(['4.1'], { '4.0': 'Es lo que dijo Samuel, no lo que lo desmiente.', '4.2': 'Agrega cómo es la relación; que sí exista ya se dijo antes.' }), bien: 'Con la longitud sí cambia, y siempre en la misma dirección.' },
      'Lucía separa las dos series: con la masa no cambia nada, pero con la longitud crece siempre.', 'Busca la oración que compara las dos variables con la tabla en la mano.'),
    x('genero-o-cita', 'Para probar **solo** la longitud, ¿sirve esta prueba?', { doc: PENDULO, rot: ['sí sirve', 'mezcla variables'],
      ...F(['Misma pesa y ángulo, cuerdas de 40 y 80 cm', 0, '¿Cuántas cosas cambian entre las dos?'], ['Pesa grande en cuerda larga, chica en corta', 1, '¿Cuántas cosas cambian entre las dos?'], ['Misma pesa y ángulo, cinco cuerdas distintas', 0, '¿Cuántas cosas cambian entre las cinco?'], ['Cuerda larga con ángulo grande, corta con chico', 1, 'Además de la cuerda, ¿cambia algo más?']), bien: 'Si cambian dos cosas, no se sabe cuál fue.' },
      'Solo sirven las pruebas en las que la cuerda es lo único distinto; en las otras no se sabe a qué se debe el cambio.', 'Cuenta cuántas cosas cambian de una medida a la otra: solo puede ser una.'),
    x('mayor-tramo', 'La gráfica muestra el período (en décimas de segundo) con 25, 50, 100 y 200 cm. Toca el tramo que más creció **en porcentaje**.', { v: [10, 14, 20, 28] },
      'De 10 a 14 y de 20 a 28 sube el 40 %; de 14 a 20 sube 6 de 14, cerca del 43 %: ese es el mayor, aunque el último suba más décimas.', 'Divide lo que subió cada tramo entre el valor con que empezó ese tramo.'),
    sol('Una estudiante calienta agua y registra la temperatura cada minuto: 20, 26, 32, 38 y 44 °C en los minutos 0 a 4. Si la tendencia sigue igual, ¿qué temperatura tendrá a los 7 minutos y hasta cuándo vale la predicción?',
      ['Cada minuto la temperatura sube [[6]] °C', 'A los 7 minutos: 20 °C más 7 veces lo que sube por minuto, [[62]] °C', 'La temperatura cambia de forma [[constante]] mientras se calienta', 'La predicción vale solo hasta que el agua llegue a unos [[100]] °C, donde hierve'],
      ['44', 'variable', '50'],
      'Los datos suben 6 °C por minuto, así que a los 7 minutos el agua estaría a 62 °C. La tendencia no sigue para siempre: al hervir, la temperatura deja de subir aunque se siga calentando.',
      'Halla cuánto sube por minuto restando dos datos seguidos, y piensa qué le pasa al agua cuando hierve.'),
    err('Un estudiante cuelga masas de un resorte y mide cuánto se estira: 100 g, 2 cm; 200 g, 4 cm; 300 g, 6 cm. Este es su análisis.',
      ['Cada 100 g, el resorte se estira 2 cm más', 'El estiramiento es directamente proporcional a la masa', 'Con 500 g el resorte se estirará 8 cm', 'Con 50 g se estirará 1 cm'], 2,
      ['Con 500 g el resorte se estirará 10 cm', 'Con 500 g el resorte se estirará 5 cm', 'Con 500 g el resorte ya no se estirará más'],
      'Si son proporcionales, 500 g son 5 veces 100 g: $5 \\cdot 2 = 10$ cm. El 8 sale de sumar 2 cm a los 6 que había con 300 g, como si 500 g fueran solo 100 g más.',
      'Revisa la predicción con 500 g: ¿cuántas veces cabe 100 g en 500 g?'),
    opc('Una investigadora mide el oxígeno disuelto en un río en cinco puntos, desde su nacimiento hasta la salida de una ciudad: 9, 9, 8, 5 y 3 mg/L. Los dos últimos puntos están después de una descarga de aguas residuales. La conclusión mejor respaldada por estos datos es:',
      ['Las aguas residuales son la única causa de la falta de oxígeno en todos los ríos', 'El oxígeno del río aumenta a medida que se acerca a la ciudad', 'En el nacimiento del río no hay peces', 'En este río hay menos oxígeno después de la descarga de aguas residuales'], 3,
      'Los datos muestran que el oxígeno baja a 5 y 3 mg/L justo después de la descarga. No permiten hablar de todos los ríos ni de los peces, y el oxígeno disminuye, no aumenta.',
      'Descarta las conclusiones que hablan de algo que no se midió o que van más allá de este río.'),
  ]);

  return mundo('icf-cn-indaga', 'Indagación Científica', 'ciencias', [l1, l2], [
    ['icf-cn-indaga-1', 'Dos variables son inversamente proporcionales cuando su producto se mantiene.',
      play('grafica-relacion', 'A temperatura constante, un gas ocupa 6 L con una presión de 2 atm. Si presión y volumen son inversamente proporcionales, mueve los puntos', { kind: 'inversa', k: 12, given: [[2, 6]], xs: [3, 4, 6], tol: 0.25, xmax: 8, ymax: 8 },
        'El producto presión por volumen se mantiene en 12: con 3 atm, 4 L; con 4 atm, 3 L; con 6 atm, 2 L.', { hint: 'Multiplica las coordenadas del punto dado: ese producto debe ser igual en todos los puntos.' })],
    ['icf-cn-indaga-1', 'Antes de leer una barra, mira cuánto vale cada raya de la escala.',
      play('lee-barras', 'Plantas de tomate con distintas dosis de abono: altura a las tres semanas, en cm. ¿Cuánto mide el grupo C?', { rounds: [{ bars: [['A', 18], ['B', 24], ['C', 27], ['D', 21]], hi: 30, step: 6, q: 'val', a: 2, max: 30, tstep: 1 }] },
        'Las rayas van de 6 en 6: la barra C llega a la mitad entre 24 y 30, es decir, 27 cm.', { hint: 'Calcula cuánto vale cada raya del eje y ubica la barra entre dos de ellas.' })],
    ['icf-cn-indaga-1', 'La variable dependiente es la que se mide para ver el efecto de la que se cambia.',
      opc('Un estudiante quiere saber si la cantidad de sal disuelta cambia la temperatura a la que se congela el agua. Prepara vasos con 0, 5, 10 y 15 g de sal en 100 mL de agua y los pone en el mismo congelador. La variable dependiente de su experimento es:',
        ['La cantidad de sal de cada vaso', 'La cantidad de agua de cada vaso', 'La temperatura a la que se congela el agua', 'El congelador que usa'], 2,
        'Él cambia la sal (independiente) y mide la temperatura de congelación (dependiente). El agua y el congelador son iguales en todos los vasos: son variables controladas.', 'Pregúntate qué mide el estudiante al final para saber si la sal tuvo efecto.')],
    ['icf-cn-indaga-2', 'Cuando una cantidad se reduce a la mitad cada cierto tiempo, se cuentan las mitades.',
      play('media-vida', 'Una muestra de 160 g de una sustancia radiactiva se reduce a la mitad cada 5 horas. ¿Cuándo quedan 20 g?', { rounds: [{ A0: 160, T: 5, target: 20, thing: 'sustancia', unit: 'g' }] },
        '160, 80, 40 y 20 g: tres medias vidas, 15 horas.', { hint: 'Parte 160 por la mitad hasta llegar a 20 y cuenta cuántas veces lo hiciste.' })],
    ['icf-cn-indaga-2', 'En una mezcla, el porcentaje compara una parte con el total.',
      play('mezcla', 'Hay 40 g de alcohol. Añade agua hasta que la solución tenga 25 % de alcohol', { solute: 40, target: 25, step: 10, max: 300 },
        'Si 40 g son el 25 %, la mezcla pesa 160 g: se añaden 120 g de agua.', { hint: 'El alcohol tiene que ser la cuarta parte de toda la mezcla.' })],
    ['icf-cn-indaga-2', 'Una conclusión válida describe lo que muestran los datos medidos, sin ir más allá.',
      opc('En el experimento de la sal, los vasos con 0, 5, 10 y 15 g de sal se congelaron a 0, −3, −6 y −9 °C. La conclusión que mejor se apoya en estos datos es:',
        ['La sal hace que el agua hierva a menor temperatura', 'A más sal disuelta, más baja es la temperatura a la que se congela el agua', 'Con 20 g de sal el agua ya no se congela nunca', 'La sal no tiene ningún efecto sobre el agua'], 1,
        'Cada 5 g de sal bajan 3 °C la temperatura de congelación. Nadie midió la ebullición ni 20 g de sal, y los datos sí muestran un efecto.', 'Quédate con la opción que describe la tendencia de la tabla sin hablar de lo que no se midió.')],
  ]);
})());
;
//#archivo js/courses/preicfes-cn-celula.js
// Preicfes · Ciencias Naturales · mundo 2 «Célula y Organismos» (spec 2026-11-25-preicfes-estructura). Experimentos y datos escritos para Zuka.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, F, T, P, S, sol, err, opc, guion } = ICF;

  const PAPA = {
    id: 'icf-papa', title: 'La papa que pesó distinto',
    ficha: { autor: 'Grupo de biología de grado once', fuente: 'Informe de laboratorio', fecha: 'Febrero de 2026' },
    paras: [
      'Toda célula está rodeada por una membrana que deja pasar unas sustancias y otras no. El agua la atraviesa con facilidad; la sal, muy poco. Un grupo quiso ver qué ocurre con las células de una papa en agua con distinta cantidad de sal.',
      'Cortaron doce cilindros iguales de una misma papa, los pesaron y los repartieron en cuatro vasos: agua destilada y soluciones con 1 %, 3 % y 5 % de sal. A la media hora los secaron con papel y volvieron a pesarlos.',
      'En agua destilada los cilindros aumentaron su masa 8 %; con 1 % de sal casi no cambiaron; con 3 % perdieron 6 % y con 5 %, 11 %. Los del agua destilada quedaron rígidos; los de 5 %, blandos.',
      'La explicación es la ósmosis: el agua pasa por la membrana hacia donde hay más sal disuelta. En agua destilada hay más sal dentro de la célula, así que el agua entra. En la solución de 5 % hay más sal afuera, y el agua sale.',
      'Con 1 % la cantidad de sal era parecida adentro y afuera; por eso entraba tanta agua como salía. Las células vegetales, además, tienen una pared rígida que impide que se revienten cuando se llenan de agua. Un glóbulo rojo, que no la tiene, sí se rompe en agua destilada.',
      'La ósmosis no gasta energía de la célula. Para mover sustancias en sentido contrario, de donde hay menos a donde hay más, la célula debe usar energía: es el transporte activo.',
    ],
  };
  const l1 = leccion('icf-cn-celula-1', 'Célula y transporte', guion(
    ['La puerta', 'La membrana decide qué entra y qué sale: el agua pasa fácil; la sal, muy poco.'],
    ['Ósmosis', 'El agua va hacia donde hay más sal disuelta.'],
    ['Sin gasto o con gasto', 'Ir a favor no gasta energía; ir en contra, de menos a más, sí: transporte activo.'],
    ['La pared', 'Las células vegetales tienen pared: se ponen rígidas en vez de reventar.']), [
    x('comprueba-apuesta', 'Subraya en el párrafo 4 la oración que da la **regla** de la ósmosis.', { doc: PAPA, nums: [4], apuesta: 'El agua se mueve hacia donde hay más sal.', ...S(['4.0'], { '4.1': 'Aplica la regla al agua destilada.', '4.2': 'Aplica la regla a la solución de 5 %.' }), bien: 'Lo demás son casos de la regla.' },
      'La primera oración enuncia la regla; las otras dos la aplican a cada vaso.', 'Busca la oración que vale para cualquier vaso.'),
    x('genero-o-cita', '¿Hacia dónde va el agua: **entra** a la célula o **sale**?', { doc: PAPA, rot: ['entra', 'sale'],
      ...F(['Papa en agua destilada', 0, '¿Dónde hay más sal: adentro o afuera?'], ['Papa en sal al 5 %', 1, '¿Dónde hay más sal: adentro o afuera?'], ['Lechuga salada en la ensalada', 1, '¿Dónde quedó la sal?'], ['Uva pasa en agua pura', 0, '¿Dónde hay más azúcar disuelto?']), bien: 'El agua va hacia donde hay más disuelto.' },
      'En agua pura hay más soluto dentro y el agua entra; con sal afuera, sale.', 'Compara dónde hay más sustancia disuelta: hacia allá va el agua.'),
    x('descarta-prueba', 'Estas tres opciones son falsas. Ata cada una a la oración que la desmiente.', { doc: PAPA, nums: [3, 5, 6], pregunta: 'Queda en pie', queda: 'Con 1 % entraba tanta agua como salía.',
      ...T(['Con 3 % de sal la masa aumentó.', 0, 'Busca los cambios de masa.'], ['Un glóbulo rojo resiste en agua destilada.', 4, 'Busca qué pasa con los glóbulos.'], ['La ósmosis gasta energía.', 5, 'Busca lo que no gasta la célula.']), bien: 'Los datos y la explicación coinciden.' },
      'Con 3 % perdieron masa, el glóbulo se rompe y la ósmosis no gasta energía.', 'Busca la palabra clave de cada afirmación en el texto.'),
    x('ajusta-alcance', 'Mueve cada perilla hasta que diga lo que muestran los datos.', { doc: PAPA, filas: [{ antes: 'Al aumentar la sal de 1 % a 5 %, la masa', topes: ['sube', 'baja', 'no cambia'], va: 1 }, { antes: 'Con 1 % de sal, la masa', topes: ['casi no cambia', 'se duplica', 'se pierde toda'], va: 0 }, { antes: 'La variable que cambió el grupo fue', topes: ['la papa', 'el tiempo', 'la sal'], va: 2 }], mira: ['Compara 1 %, 3 % y 5 % en orden.', 'Relee la primera oración del párrafo 3.', 'Relee en qué se diferenciaban los vasos.'], luz: [[3, 'perdieron 6 %'], [3, 'casi no cambiaron'], [2, '1 %, 3 % y 5 % de sal']], bien: 'Cada frase, con su dato.' },
      'De 1 % a 5 % la masa baja cada vez más; con 1 % casi no cambia, y lo único distinto era la sal.', 'Lee los datos en orden, de menos sal a más sal.'),
    x('pista-tipo', 'Ata cada papel a lo que le corresponde en el experimento.', { doc: PAPA, lineas: ['La cantidad de sal del agua', 'El cambio de masa', 'El tamaño de los cilindros', 'El agua pasa hacia donde hay más sal'],
      ...T(['variable independiente', 0, '¿Qué cambió el grupo a propósito?'], ['variable dependiente', 1, '¿Qué midieron para ver el efecto?'], ['variable controlada', 2, '¿Qué dejaron igual?'], ['explicación', 3, '¿Qué dice por qué ocurre?']), bien: 'Tres papeles y una explicación.' },
      'La sal se cambia, la masa se mide, el tamaño se controla y la ósmosis explica.', 'Pregunta qué se cambió, qué se midió y qué se dejó igual.'),
    x('lee-escala', 'En otro experimento, la gráfica muestra cuánta masa **perdieron** unos cilindros (en décimas de %). Pon cada valor y la diferencia entre 5 % y 3 %.', { vals: [60, 110, 80], rot: ['3 %', '5 %', '4 %'], hi: 120, st: 40, et: ['3 %', '5 %', '4 %', '5 % menos 3 %'], ops: ['', '', ''], metas: ['60', '110', '80', '50'], fichas: ['60', '110', '80', '50', '45', '85', '170'],
      mira: ['Está a mitad de camino entre 40 y 80.', 'Está a tres cuartos del camino entre 80 y 120.', 'Mira en qué línea termina.', 'Resta la de 3 % a la de 5 %.'], trampas: { '0:45': 'Cada línea vale 40: la mitad son 20, no 5.', '1:85': 'Cada línea vale 40: tres cuartos son 30, no 5.', '3:170': 'Eso es la suma.' }, ok: 'La escala manda.' },
      'Las líneas van de 40 en 40: 60 y 110 no caen en una línea, 80 sí. La diferencia es $110 - 60 = 50$.', 'Mira cuánto vale cada línea y qué parte del espacio alcanza la barra.'),
    sol('En un vaso con 2 % de sal, un cilindro de papa de 25 g queda en 24 g. ¿Qué porcentaje de su masa perdió y qué ocurrió con el agua?', ['Perdió $25 - 24 =$ [[1]] gramo', 'Es $1 \\div 25 =$ [[0.04]], es decir, el [[4]] %', 'El agua [[salió]] de las células'], ['25', '0.25', 'entró'], 'El cambio se compara con la masa inicial: 4 %. Si perdió masa, salió agua.', 'Divide lo que cambió entre la masa del comienzo.'),
    err('Un estudiante explica por qué se marchita una lechuga con sal.', ['La sal queda afuera de las células', 'Hay más sal afuera que adentro', 'El agua entra a las células', 'Las células pierden rigidez'], 2, ['El agua sale de las células', 'La sal entra rápido a las células', 'La pared de las células se rompe'], 'El agua va hacia donde hay más sal, que es afuera: sale y la hoja se ablanda.', 'Aplica la regla: ¿hacia dónde va el agua si hay más sal afuera?'),
    opc('A una persona deshidratada no se le inyecta agua destilada en la sangre, sino suero con una cantidad de sal parecida a la de la sangre. Esto se hace porque con agua destilada:', ['Los glóbulos rojos perderían agua y se arrugarían', 'El agua entraría a los glóbulos rojos y podrían romperse', 'La sal de los glóbulos gastaría energía', 'La membrana de los glóbulos dejaría de existir'], 1, 'Dentro del glóbulo habría más sal que afuera: el agua entra y, como no tiene pared, puede reventar.', 'Decide dónde habría más sal y recuerda que el glóbulo no tiene pared.'),
  ]);

  const AZUCAR = {
    id: 'icf-glucosa', title: 'El termostato del azúcar',
    ficha: { autor: 'Equipo de un hospital universitario', fuente: 'Boletín de salud', fecha: 'Marzo de 2026' },
    paras: [
      'Nuestro cuerpo trabaja para que su interior cambie poco aunque afuera cambie mucho. A ese equilibrio se le llama homeostasis. La temperatura, el agua y el azúcar de la sangre se mantienen dentro de ciertos límites gracias a varios sistemas que se avisan unos a otros.',
      'Después de comer, el sistema digestivo rompe los alimentos en moléculas pequeñas. La glucosa pasa del intestino delgado a la sangre y el sistema circulatorio la reparte. El páncreas, que pertenece al sistema endocrino, detecta que la glucosa subió y libera insulina, una hormona que ayuda a las células a tomarla.',
      'Para comprobarlo, se midió la glucosa de dos voluntarios antes de un desayuno y cada hora después. En la persona A los valores fueron 90, 130, 105 y 90 miligramos por decilitro. En la persona B, 140, 240, 230 y 210.',
      'En A la glucosa subió y volvió a su valor inicial: su cuerpo respondió. En B subió mucho más y a las tres horas seguía alta. Los médicos sospecharon que su cuerpo produce poca insulina o no responde bien a ella, como ocurre en la diabetes; para confirmarlo pidieron más exámenes.',
      'El ejercicio también participa. Al moverse, los músculos gastan glucosa y piden más oxígeno; entonces el corazón late más rápido y la respiración se acelera. El dióxido de carbono que producen las células sale por los pulmones, y el calor sobrante, con el sudor.',
      'Ningún sistema trabaja solo. Si los riñones fallan, los desechos se acumulan en la sangre aunque el corazón esté sano; si los pulmones fallan, al músculo le falta oxígeno aunque haya glucosa de sobra.',
    ],
  };
  const l2 = leccion('icf-cn-celula-2', 'Sistemas del cuerpo y homeostasis', guion(
    ['Equilibrio', 'Homeostasis: mantener el interior estable aunque afuera cambie.'],
    ['El aviso', 'Sube la glucosa, el páncreas libera insulina y las células la toman: la glucosa baja.'],
    ['Trabajo en equipo', 'Digestivo, circulatorio, respiratorio, excretor y endocrino dependen unos de otros.'],
    ['Leer la curva', 'Lo importante es si el valor vuelve al punto de partida.']), [
    x('donde-mirar', 'Lleva cada pregunta al párrafo donde la buscarías.', { doc: AZUCAR,
      ...F(['¿Qué es la homeostasis?', 0, 'Busca el comienzo que habla de que el interior cambie poco.'], ['¿Quién libera la insulina?', 1, 'Busca el comienzo que habla de comer.'], ['¿Qué hace el cuerpo al moverse?', 4, 'Busca el comienzo que nombra el ejercicio.']),
      luz: [[1, 'homeostasis'], [2, 'libera insulina'], [5, 'el corazón late más rápido']], bien: 'Equilibrio, comida y ejercicio.' },
      'El primer párrafo define el equilibrio, el segundo explica la comida y el quinto, el ejercicio.', 'Busca en los comienzos la idea más cercana a la pregunta.'),
    x('pasos-del-proceso', 'Ordena lo que pasa después de comer. El primer paso está en su puesto.', { que: 'el aviso', de: 'De la comida a la célula', fija: 1, ini: [0, 3, 1, 4, 2], tiras: ['Los alimentos se rompen en moléculas.', 'La glucosa pasa a la sangre.', 'El páncreas detecta que subió.', 'Libera insulina.', 'Las células toman la glucosa.'], mira: ['', 'Pasa a la sangre lo que ya se rompió.', 'Se detecta algo que ya está en la sangre.', 'La hormona responde a un aviso.', 'Las células la toman con ayuda de la hormona.'], bien: 'Digestión, sangre, aviso, hormona y célula.' },
      'Se digiere, pasa a la sangre, el páncreas lo detecta, libera insulina y las células la toman.', 'Cada paso necesita lo que dejó el anterior.'),
    x('voz-de-la-fuente', 'Ata cada tarea a su sistema.', { ayuda: 'Tira un hilo desde cada tarea hasta su sistema.', doc: AZUCAR, portadas: [['Digestivo', 'sistema'], ['Circulatorio', 'sistema'], ['Respiratorio', 'sistema'], ['Excretor', 'sistema']],
      ...T(['Rompe los alimentos', 0, '¿Dónde se vuelve pequeña la comida?'], ['Reparte la glucosa por el cuerpo', 1, '¿Quién lleva cosas a todas partes?'], ['Saca el dióxido de carbono', 2, '¿Por dónde sale ese gas?'], ['Filtra desechos de la sangre', 3, '¿Qué hacen los riñones?']), bien: 'Cada sistema, su tarea.' },
      'Romper es del digestivo, repartir del circulatorio, sacar el gas del respiratorio y filtrar del excretor.', 'Piensa en el órgano que hace cada tarea y a qué sistema pertenece.'),
    x('dice-deduce', 'Lleva cada afirmación a su escalón.', { doc: AZUCAR, nums: [3, 4], rot: ['lo dice', 'se deduce', 'ni lo dice ni se deduce'],
      ...F(['A volvió a su valor inicial.', 0, 'Léela junto a la primera oración del párrafo 4.'], ['A las tres horas B tenía más que A en su punto más alto.', 1, 'Compara 210 con los valores de A.'], ['Hacen falta más exámenes para confirmar.', 0, 'Léela junto al final del párrafo 4.'], ['B come demasiado dulce.', 2, '¿Se midió lo que come?']),
      luz: [[4, 'volvió a su valor inicial'], [3, '140, 240, 230 y 210'], [4, 'pidieron más exámenes']], bien: 'Sospechar no es confirmar.' },
      'El regreso y los exámenes están escritos; comparar 210 con 130 se deduce; la dieta de B no se midió.', 'Revisa los números de las dos personas antes de decidir.'),
    x('balanza-tesis', 'Hipótesis: el cuerpo de B no regula bien la glucosa. ¿Qué hace cada dato?', { doc: AZUCAR, tesis: 'El cuerpo de B no regula bien la glucosa',
      ...F(['Tres horas después seguía en 210.', 0, '¿Volvió a su valor inicial?'], ['Otro día, en ayunas, también dio alta.', 0, '¿Apoya que el problema se repite?'], ['El medidor de B estaba dañado.', 1, '¿Se puede confiar en sus valores?'], ['B es más alto que A.', 2, '¿La estatura mide la glucosa?']), bien: 'Un aparato dañado cambia todo.' },
      'Seguir alta y repetirse apoyan; un medidor dañado debilita; la estatura no pesa.', 'Supón cierto cada dato y mira si creerías más o menos.'),
    x('mayor-tramo', 'La gráfica muestra las pulsaciones (en decenas) de un corredor: reposo, trote, carrera y pique. Toca el tramo que más creció **en porcentaje**.', { v: [6, 9, 12, 16] },
      'De 6 a 9 sube 50 %; de 9 a 12 y de 12 a 16, cerca de 33 %. El último sube más pulsaciones, pero no más porcentaje.', 'Divide lo que subió cada tramo entre el valor con que empezó.'),
    sol('La persona A tenía 90 mg/dL en ayunas y 135 una hora después de una fruta. ¿En qué porcentaje subió?', ['Subió $135 - 90 =$ [[45]]', 'Se compara con el valor de [[antes]]: 90', '$45 \\div 90 = 0.5$: subió el [[50]] %'], ['después', '33', '135'], 'El aumento se compara con el valor inicial: la mitad de 90 es 45, un 50 %.', '¿Con cuál de los dos valores se compara el cambio?'),
    err('Un estudiante describe qué ocurre cuando alguien corre.', ['Los músculos gastan más glucosa', 'Necesitan más oxígeno', 'El corazón late más despacio para ahorrar energía', 'Sale más dióxido de carbono por los pulmones'], 2, ['El corazón late más rápido para llevar oxígeno', 'El corazón se detiene un momento', 'El corazón deja de llevar glucosa'], 'Si los músculos piden más oxígeno y glucosa, la sangre debe circular más rápido.', 'Piensa cómo llega el oxígeno a los músculos.'),
    opc('En un día muy caluroso una persona suda y orina menos que en un día fresco, aunque beba lo mismo. La explicación más adecuada es que:', ['Los riñones dejan de funcionar con el calor', 'El sudor se convierte en orina', 'El cuerpo conserva agua por los riñones porque pierde más por la piel', 'La sangre se evapora'], 2, 'Para mantener estable el agua, si se pierde más con el sudor se elimina menos por la orina: homeostasis.', 'Piensa cómo mantiene el cuerpo la misma cantidad de agua.'),
  ]);

  const ADN = {
    id: 'icf-proteina', title: 'Una receta copiada con errores',
    ficha: { autor: 'Profesora de biología molecular', fuente: 'Guía para docentes', fecha: 'Abril de 2026' },
    paras: [
      'El ADN guarda las instrucciones para fabricar proteínas. Está escrito con cuatro letras, las bases A, T, C y G, y en las células de las plantas y los animales casi todo permanece en el núcleo. Las proteínas, en cambio, se fabrican fuera de él, en los ribosomas. ¿Cómo llega la receta de un lugar a otro?',
      'El primer paso se llama transcripción: se abre una parte del ADN y se copia en una molécula más corta, el ARN mensajero. En el ARN no hay T; en su lugar aparece U. Donde el ADN tiene A, el ARN lleva U; donde tiene T, lleva A; donde tiene C, lleva G, y donde tiene G, lleva C.',
      'El segundo paso es la traducción. El ribosoma lee el ARN mensajero de tres en tres letras. Cada grupo de tres, llamado codón, indica un aminoácido. Los ARN de transferencia traen los aminoácidos y el ribosoma los une en fila: esa fila es la proteína.',
      'Con cuatro letras se pueden formar 64 codones, pero solo hay unos veinte aminoácidos comunes. Por eso varios codones indican el mismo. Por ejemplo, GAA y GAG indican ácido glutámico, mientras que GUA indica valina.',
      'Un cambio en una letra del ADN es una mutación. Si el codón nuevo indica el mismo aminoácido, la proteína no cambia. Si indica otro, puede cambiar. Es lo que ocurre en la anemia falciforme: una sola letra distinta pone valina donde iba ácido glutámico, y la hemoglobina se deforma.',
      'Agregar o quitar una letra suele ser peor, porque desde ese punto todos los grupos de tres se corren. Es como leer una frase con los espacios en el lugar equivocado: las letras son casi las mismas, pero ya no dicen nada.',
    ],
  };
  const l3 = leccion('icf-cn-celula-3', 'Del ADN a la proteína', guion(
    ['La receta', 'El ADN guarda instrucciones en el núcleo; las proteínas se hacen en los ribosomas.'],
    ['Transcripción', 'ADN → ARN mensajero: A con U, T con A, C con G, G con C.'],
    ['Traducción', 'El ribosoma lee de tres en tres: cada codón indica un aminoácido.'],
    ['Mutación', 'Cambiar una letra puede no cambiar nada; agregar o quitar una corre todos los grupos.']), [
    x('pasos-del-proceso', 'Ordena el camino del ADN a la proteína. El primer paso está en su puesto.', { doc: ADN, que: 'el proceso', de: 'Del ADN a la proteína', fija: 1, ini: [0, 3, 1, 4, 2], tiras: ['Se abre una parte del ADN.', 'Se copia en ARN mensajero.', 'El ARN llega al ribosoma.', 'El ribosoma lee de tres en tres.', 'Los aminoácidos se unen en fila.'], mira: ['', 'Se copia lo que ya está a la vista.', 'Llega al ribosoma lo que ya se copió.', 'Se lee lo que ya llegó.', 'Se unen según lo que se leyó.'], bien: 'Abrir, copiar, llevar, leer y unir.' },
      'El ADN se abre y se copia; el ARN llega al ribosoma, que lee codones y une aminoácidos.', 'Distingue lo que pasa en el núcleo de lo que pasa en el ribosoma.'),
    x('genero-o-cita', '¿Pasa en la **transcripción** o en la **traducción**?', { doc: ADN, rot: ['transcripción', 'traducción'],
      ...F(['Se forma ARN mensajero', 0, '¿Se copia o se lee?'], ['Se leen codones', 1, '¿Se copia o se lee?'], ['A del ADN se vuelve U', 0, '¿Se copia o se lee?'], ['Se unen aminoácidos', 1, '¿Se copia o se arma la proteína?'], ['Trabaja el ribosoma', 1, '¿Dónde está: en el núcleo o fuera?']), bien: 'Copiar y leer.' },
      'Copiar el ADN en ARN es transcripción; leer codones y unir aminoácidos, traducción.', 'Pregunta si se está copiando la receta o si ya se está cocinando.'),
    x('descarta-prueba', 'Estas tres opciones son falsas. Ata cada una a la oración que la desmiente.', { doc: ADN, nums: [1, 2, 5], pregunta: 'Queda en pie', queda: 'Una letra puede cambiar una proteína.',
      ...T(['Las proteínas se fabrican en el núcleo.', 2, 'Busca dónde se fabrican.'], ['El ARN usa la letra T.', [5, 6], 'Busca qué aparece en lugar de T.'], ['Toda mutación cambia la proteína.', 8, 'Busca cuándo la proteína no cambia.']), bien: 'Lugar, letra y excepción.' },
      'Se fabrican en los ribosomas, el ARN lleva U y hay mutaciones que no cambian la proteína.', 'Busca en cada opción la palabra que el texto corrige.'),
    x('ajusta-alcance', 'Mueve cada perilla hasta que diga lo mismo que el texto.', { doc: ADN, filas: [{ antes: 'El ribosoma lee las letras de', topes: ['dos en dos', 'tres en tres', 'cuatro en cuatro'], va: 1 }, { antes: 'Un mismo aminoácido puede tener', topes: ['varios codones', 'ningún codón', 'solo un codón'], va: 0 }, { antes: 'Quitar una letra suele', topes: ['no hacer nada', 'mejorar la proteína', 'correr los grupos'], va: 2 }], mira: ['Relee el párrafo 3: ¿cómo lee?', 'Relee el párrafo 4: GAA y GAG.', 'Relee el párrafo 6: ¿qué pasa desde ese punto?'], luz: [[3, 'de tres en tres letras'], [4, 'varios codones indican el mismo'], [6, 'todos los grupos de tres se corren']], bien: 'Tres reglas del código.' },
      'Se lee de tres en tres, varios codones indican lo mismo y quitar una letra corre todo.', 'Cada regla está en un párrafo distinto: 3, 4 y 6.'),
    x('pilares', 'El techo es una afirmación. ¿Qué la sostiene y qué no?', { doc: ADN, idea: 'Una mutación puede no cambiar la proteína',
      ...F(['GAA y GAG indican lo mismo.', 0, '¿Muestra un cambio de letra sin efecto?'], ['Hay 64 codones y unos 20 aminoácidos.', 0, '¿Explica que sobren codones?'], ['El ADN está en el núcleo.', 1, '¿Dice algo de cambiar letras?'], ['El ARN usa U.', 1, '¿Dice algo de cambiar letras?']), bien: 'Sobran codones: por eso caben cambios sin efecto.' },
      'Que varios codones indiquen lo mismo sostiene la idea; el lugar del ADN y la U son ciertos, pero no la apoyan.', 'Una oración puede ser cierta y no sostener la idea.'),
    x('lee-escala', 'La gráfica cuenta proteínas normales en tres muestras. Pon cada valor y cuántas **menos** tiene C que A.', { vals: [80, 60, 30], rot: ['A', 'B', 'C'], hi: 80, st: 20, et: ['A', 'B', 'C', 'A menos C'], ops: ['', '', ''], metas: ['80', '60', '30', '50'], fichas: ['80', '60', '30', '50', '25', '110', '21'],
      mira: ['Mira en qué línea termina.', 'Mira en qué línea termina.', 'Está a mitad de camino entre 20 y 40.', 'Resta la de C a la de A.'], trampas: { '2:25': 'Cada línea vale 20: la mitad son 10.', '2:21': 'Cada línea vale 20: la mitad son 10.', '3:110': 'Eso es la suma.' }, ok: 'La muestra C es la que menos tiene.' },
      'Las líneas van de 20 en 20; C queda a mitad entre 20 y 40. La diferencia es $80 - 30 = 50$.', 'Mira cuánto vale cada línea antes de leer la barra de C.'),
    sol('Un trozo de ADN dice TAC. ¿Cuál es su ARN mensajero?', ['Donde el ADN tiene T, el ARN lleva [[A]]', 'Donde tiene A, lleva [[U]]', 'Donde tiene C, lleva [[G]]', 'El ARN mensajero es [[AUG]]'], ['T', 'ATG', 'C'], 'T con A, A con U y C con G: AUG. El ARN no usa T.', 'Copia letra por letra con la regla y recuerda que el ARN no tiene T.'),
    err('Alguien traduce un ARN mensajero de 12 letras.', ['El ribosoma lee de tres en tres', 'Son $12 \\div 3 = 4$ codones', 'Cada codón indica un aminoácido', 'La fila tiene 12 aminoácidos'], 3, ['La fila tiene 4 aminoácidos', 'La fila tiene 3 aminoácidos', 'La fila tiene 36 aminoácidos'], 'Un aminoácido por codón: 4 codones, 4 aminoácidos.', '¿Cuántos codones se contaron en el segundo paso?'),
    opc('En un gen se cambia una letra y el codón pasa de GAA a GAG. Según el texto, la proteína:', ['No cambia, porque los dos codones indican ácido glutámico', 'Pierde todos sus aminoácidos', 'Cambia ácido glutámico por valina', 'Se fabrica en el núcleo'], 0, 'GAA y GAG indican el mismo aminoácido; el cambio a valina ocurre con GUA.', 'Busca en el párrafo 4 qué indica cada codón.'),
  ]);

  const AGUA = {
    id: 'icf-pez', title: 'El pez de dos aguas',
    paras: [
      'El salmón nace en ríos de agua dulce, vive en el mar y vuelve al río a reproducirse. En cada lugar su cuerpo enfrenta un problema distinto: conservar la misma cantidad de sal y de agua por dentro.',
      'En el río, el agua de afuera tiene menos sal que su sangre. Por ósmosis entra agua a su cuerpo; el pez casi no bebe y produce mucha orina muy diluida.',
      'En el mar ocurre lo contrario: afuera hay más sal y el agua tiende a salir. El pez bebe agua de mar, orina poco y elimina el exceso de sal por células de las branquias, que gastan energía para sacarla.',
      'Un grupo midió la sal en la sangre de salmones pasados del río al mar. El primer día subió de 150 a 190 unidades; al quinto día había bajado a 160 y se mantuvo así. En peces de otra especie, que solo viven en ríos, subió a 260 y murieron.',
      'Los investigadores encontraron que, antes de salir al mar, los salmones fabrican más de una proteína de las branquias que bombea sal. Esa proteína se produce a partir de un gen que los peces de río también tienen, pero que en ellos se usa poco.',
    ],
  };
  const pl = (g, q, p, e, h) => play(g, q, { doc: AGUA, ...p }, e, { hint: h });
  return mundo('icf-cn-celula', 'Célula y Organismos', 'ciencias', [l1, l2, l3], [
    ['icf-cn-celula-1', 'El agua va hacia donde hay más sal disuelta.', pl('donde-buscar', '¿A qué párrafo vuelves para responder?', { cards: [['¿Por qué entra agua en el río?', [2]], ['¿Cuánto bebe y orina en el mar?', [3]], ['¿Qué pasó con los peces de río?', [4]]] }, 'El río está en el 2, el mar en el 3 y el experimento en el 4.', 'Busca la palabra clave de cada pregunta: río, beber, experimento.')],
    ['icf-cn-celula-1', 'Ir en contra, de menos a más, gasta energía.', pl('caso-nuevo', 'La idea del texto, en otros casos', { principle: 'Sacar una sustancia hacia donde ya hay más de ella exige gastar energía.', cards: [['Una célula que mete potasio aunque adentro ya hay más.', true], ['Una raíz que absorbe un mineral del que ya tiene más que el suelo.', true], ['Agua que entra a una pasa en un vaso.', false], ['Oxígeno que pasa de donde hay mucho a donde hay poco.', false]] }, 'Meter potasio o un mineral que ya abunda adentro va en contra y gasta; la pasa y el oxígeno van a favor.', 'Pregunta si va de más a menos (gratis) o de menos a más (con gasto).')],
    ['icf-cn-celula-1', 'Compara dónde hay más sal antes de decir hacia dónde va el agua.', opc('Si un pez de río se pone en agua de mar, lo primero que ocurre es que:', ['Entra agua a su cuerpo y se hincha', 'Deja de tener membranas', 'Gana agua por la orina', 'Sale agua de su cuerpo por ósmosis'], 3, 'Afuera hay más sal: el agua sale del pez.', 'Decide dónde hay más sal: en su sangre o en el mar.')],
    ['icf-cn-celula-2', 'Homeostasis: volver a un valor estable después de un cambio.', pl('lupa-evidencia', '¿Lo dice, se deduce o no lo dice?', { cards: [['Al quinto día la sal bajó a 160.', 0], ['El salmón recuperó el equilibrio; el pez de río, no.', 1], ['Los salmones beben agua en el mar.', 0], ['El salmón vive más de diez años.', 2]] }, 'Los 160 y el agua que bebe están escritos; el equilibrio se deduce al comparar; la edad no aparece.', 'Compara lo que pasó con los dos grupos de peces.')],
    ['icf-cn-celula-2', 'Un sistema puede ajustar lo que entra y lo que sale.', pl('intruso-excepto', 'Pregunta EXCEPTO', { ask: 'En el mar, el salmón hace todo esto, EXCEPTO:', cards: [['Beber agua', [3]], ['Orinar poco', [3]], ['Sacar sal por las branquias', [3, 5]], ['Producir mucha orina diluida', null]] }, 'La orina abundante y diluida es del río, no del mar.', 'Revisa en qué lugar ocurre cada cosa.')],
    ['icf-cn-celula-2', 'Lo importante de una curva es si vuelve al punto de partida.', opc('Los datos de los salmones muestran que su cuerpo:', ['No reaccionó al cambio', 'Reguló la sal hasta un valor cercano al inicial', 'Aumentó la sal sin límite', 'Cambió de especie'], 1, 'Subió a 190 y volvió a 160, cerca de los 150 iniciales.', 'Compara el primer valor, el más alto y el último.')],
    ['icf-cn-celula-3', 'Tener un gen no significa usarlo: puede estar casi apagado.', pl('resume-parrafo', 'Cada párrafo en una frase', { paras: [3, 5], options: ['En el mar el pez bebe y gasta energía para sacar sal.', 'Los salmones usan más un gen que otros peces también tienen.', 'Los peces de río no tienen genes para la sal.', 'En el mar el pez no necesita agua.'], key: [0, 1] }, 'El 3 explica qué hace en el mar; el 5, que el gen existe en ambos y se usa distinto.', 'El resumen no puede contradecir el párrafo: mira «también tienen».')],
    ['icf-cn-celula-3', 'Del gen a la proteína: transcripción y traducción.', pl('mapa-del-texto', 'Ponle a cada párrafo lo que hace', { labels: ['plantea el problema', 'explica lo que pasa en el río', 'explica lo que pasa en el mar', 'da los datos de un experimento', 'explica la causa en las proteínas', 'cuenta una leyenda'], key: [0, 1, 2, 3, 4] }, 'Problema, río, mar, datos y explicación; no hay leyenda.', 'Busca las palabras río, mar, midió y proteína.')],
    ['icf-cn-celula-3', 'Para fabricar más proteína hay que copiar más el gen.', opc('Que los salmones fabriquen más de la proteína que bombea sal implica que en sus branquias:', ['El ADN se convirtió en sal', 'Apareció un gen que no existía', 'Se transcribe y traduce más ese gen', 'Los ribosomas entraron al núcleo'], 2, 'Para tener más proteína, el gen se copia más en ARN y se traduce más. El gen ya existía.', 'Recuerda los dos pasos que llevan del gen a la proteína.')],
  ]);
})());
