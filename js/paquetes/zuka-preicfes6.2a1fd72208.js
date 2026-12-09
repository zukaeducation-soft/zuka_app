// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/explora-det-icf-lc-bases.js
// Lecciones muy detalladas del mundo «icf-lc-bases» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para quien
// casi no sabe nada: cada palabra se explica antes de usarse, antes de cada ejercicio hay un ejemplo resuelto despacio y los
// «tu turno» se hacen sobre textos cortos propios, distintos de los de los ejercicios.
{
  // «Tu turno» sobre el texto: subrayar (toca), tachar o poner rótulos al margen.
  const toca = (texto, paras, meta, pista, idea, extra = {}) => xpHaz('hoja', texto, { modo: 'toca', meta, paras, pista, ...extra }, idea);
  const tacha = (texto, paras, meta, pista, idea) => xpHaz('hoja', texto, { modo: 'tacha', meta, paras, pista }, idea);
  const margen = (texto, paras, rotulos, meta, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras, pista }, idea);
  const mira = (texto, en, momentos, idea) => xpMira('hoja', texto, en, momentos, idea);
  const suelto = l => l.map(t => [t]);   // un párrafo por frase

  // ------------------------------------------------------------------------------------------- 1 · tema e idea principal
  xpDetalla('icf-lc-bases-1', {
    antes: [
      ['Desde cero: texto, oración y párrafo',
        mira('Antes de buscar ideas, tres palabras que vamos a usar todo el tiempo: **texto**, **oración** y **párrafo**.',
          { cab: ['El pan de la esquina', 'Rosa Pérez', 'Cartelera del barrio', 'Marzo'], paras: [['Don Evaristo abre su panadería a las cinco.', 'A esa hora ya huele a pan caliente.'], ['Los niños pasan por allí antes de ir al colegio.', 'Compran un pan y siguen su camino.']] }, [
            ['Un texto es un grupo de palabras escritas que juntas cuentan o explican algo.', { luz: [0, 1, 2, 3] }],
            ['Arriba está el título: el nombre que le ponen al texto.', { luz: ['t'] }],
            ['Una oración dice una idea completa. Empieza con mayúscula y termina en punto.', { luz: [0] }],
            ['Esta es otra oración, la segunda del mismo bloque.', { luz: [1] }],
            ['Un párrafo es un bloque de oraciones. Este es el párrafo 1.', { luz: [0, 1], nota: { 0: 'párrafo 1' } }],
            ['Debajo empieza otro bloque: el párrafo 2. Se cuentan de arriba abajo.', { luz: [2, 3], nota: { 1: 'párrafo 2' } }],
            ['Leer por partes es esto: un párrafo, una oración, sin afán.', {}],
          ], 'Texto: palabras que dicen algo. Oración: una idea que termina en punto. Párrafo: un bloque de oraciones.'),
        toca('Subraya **todas las oraciones del párrafo 1**.', [['Mi abuela cultiva flores.', 'Las vende los sábados.'], ['Yo la ayudo a cargar los baldes.']], [0, 1],
          'Un párrafo es un bloque. Mira el número 1 y toca cada oración de ese bloque.', 'El párrafo 1 tiene dos oraciones: cada una termina en su propio punto.'),
        toca('Ahora subraya el **título** de este texto.', [['En agosto el viento sopla fuerte.', 'El potrero se llena de cometas.']], ['t'],
          'Eso es una oración del texto o un dato. El título es el nombre, arriba y en letra grande.', 'El título es el nombre del texto: aparece arriba, antes de los párrafos.',
          { cab: ['Una tarde de cometas', 'Luis Cano', 'Revista del colegio', 'Agosto'] })],
      // Leer rápido sin mecanizar (spec 2026-12-05-lectura-creativa, sección 2): lo practica «Lee a tu ritmo».
      ['Leer rápido sin perderte',
        mira('Leer rápido no es saltarse palabras: es leer por **grupos de palabras** y frenar donde el texto se pone difícil.',
          { cab: ['Las tortugas vuelven a la playa', 'Ana Gómez', 'Revista Órbita', 'Mayo'], paras: [['Cada año, unas mil tortugas llegan de noche a una playa de La Guajira.', 'Allí ponen sus huevos en la arena.'], ['Los vecinos cuidan los nidos durante sesenta días, hasta que nacen las crías.']] }, [
            ['Antes de leer todo, mira el título: ya dice de qué va a hablar.', { luz: ['t'] }],
            ['Luego, la primera oración: casi siempre presenta el tema.', { luz: [0] }],
            ['Lee por grupos: «Cada año» · «unas mil tortugas» · «llegan de noche» · «a una playa de La Guajira».', { luz: [0], nota: { 0: 'por grupos' } }],
            ['No vuelvas atrás sin motivo: si entendiste el grupo, sigue con el siguiente.', { luz: [1] }],
            ['Frena donde hay cifras o palabras nuevas: «sesenta días» pide ir más despacio.', { luz: [2], nota: { 1: 'más despacio' } }],
            ['Al final, pregúntate de qué habló todo: tortugas que vuelven y vecinos que las cuidan.', { luz: [0, 1, 2] }],
          ], 'Título y primera oración primero; luego grupos de palabras, sin volver atrás sin motivo, y más despacio donde se pone difícil.'),
        toca('Vas a leer rápido. ¿Qué miras **primero**? Toca el **título** y la **primera oración**.',
          [['En Bogotá, un grupo de jóvenes limpia los muros llenos de rayones.', 'Después los convierte en murales de colores.'], ['Los vecinos eligen qué se pinta.']], ['t', 0],
          'Eso no es lo primero que se mira. Arriba está el título, y la primera oración abre el párrafo 1.', 'El título y la primera oración anuncian el tema antes de leer el resto.',
          { cab: ['Muros que cambian de cara', 'Pablo Ruiz', 'Revista Órbita', 'Mayo'] }),
        margen('Pon al margen a qué ritmo leerías cada frase.',
          suelto(['El 38 % de los encuestados prefiere leer en papel.', 'Juan sale de su casa y camina al colegio.', 'La fotosíntesis transforma la luz en energía química.']),
          ['a buen ritmo', 'más despacio: una cifra', 'más despacio: una palabra nueva'], [1, 0, 2],
          'Esa frase pide otro ritmo. ¿Trae un número, una palabra técnica o se sigue fácil?', 'La cifra y la palabra técnica piden frenar; la frase sencilla se lee de corrido.')],
    ],
    luego: {
      'Desde cero: de qué habla un texto': [
        ['Paso a paso: el tema en pocas palabras',
          mira('El tema se dice en **pocas palabras**. Hay que darle la medida: ni demasiado grande ni demasiado pequeño.', { paras: [['La tortuga marina sale a la playa de noche.'], ['Cava un hueco en la arena.'], ['Allí deja sus huevos y los tapa.']] }, [
            ['Primero lee las tres oraciones, una por una.', { luz: [0, 1, 2] }],
            ['Pregunta: ¿qué se repite? Todas cuentan lo que hace la tortuga para poner huevos.', { luz: [0, 1, 2] }],
            ['«Los animales» es demasiado amplio: ahí caben perros, vacas y mil más.', { nota: { 0: '«los animales»: muy amplio' } }],
            ['«La arena» es demasiado pequeño: solo aparece en una parte.', { luz: [1], nota: { 1: '«la arena»: muy pequeño' } }],
            ['«Los huevos de la tortuga marina» cabe justo: cubre las tres.', { luz: [0, 1, 2], nota: { 2: 'tema justo' } }],
          ], 'El tema se nombra en pocas palabras: ni tan amplio que quepa de todo ni tan pequeño que sea una sola parte.'),
          margen('«Los bomberos apagan incendios, rescatan gatos y enseñan a evitar accidentes.» Pon al margen cómo nombra el tema cada frase.',
            suelto(['Las profesiones', 'El rescate de gatos', 'El trabajo de los bomberos']), ['justo', 'muy amplio', 'muy pequeño'], [1, 2, 0],
            'Una de las frases no tiene esa medida. Mira cuál abarca las tres acciones.', '«Las profesiones» abarca de más, el rescate de gatos es una sola cosa y el trabajo de los bomberos es justo.')],
        ['Paso a paso: apostar antes de leer',
          mira('Antes de leer se puede **apostar**: adivinar con pistas de qué va a hablar el texto. Las pistas son el título y la ficha.',
            { cab: ['Del silencio al aplauso: el coro del pueblo', 'Marta Ruiz', 'Boletín del pueblo', 'Octubre'], paras: [['Hace un año, cinco niños empezaron a cantar en la caseta.'], ['Hoy son treinta y cantan en las fiestas del pueblo.']], tapa: true }, [
              ['El texto está tapado. Solo vemos el título y la ficha.', { luz: ['t', 'a', 'f', 'd'] }],
              ['La ficha dice el autor (quién escribe), la fuente (dónde salió) y la fecha.', { luz: ['a', 'f', 'd'] }],
              ['El título nombra el tema: un coro de un pueblo.', { luz: ['t'] }],
              ['«Del silencio al aplauso» anuncia un cambio: cómo era y cómo quedó.', { luz: ['t'] }],
              ['Apuesta: habla de un coro y cuenta cómo creció hasta ser aplaudido.', {}],
              ['Ahora se destapa y se comprueba: la apuesta se cumplió.', { tapa: false, luz: [0, 1] }],
            ], 'Con el título y la ficha se apuesta de qué habla el texto y qué va a contar; al leer, se comprueba.'),
          toca('El texto aún no se lee. Toca la apuesta que **sí tiene apoyo** en el título.', suelto(['Una receta para hacer arepas en casa', 'La historia de un puesto de arepas que lleva muchos años', 'La vida de las gallinas en una granja']), [1],
            'Esa apuesta nombra algo que el título no anuncia. Lee otra vez el título palabra por palabra.', '«Cincuenta años» y «el puesto» anuncian la historia de un puesto antiguo.',
            { cab: ['Cincuenta años de arepas: el puesto de la plaza', 'Jairo Soto', 'Periódico local', 'Junio'], quietos: ['t', 'a', 'f', 'd'] })],
      ],
      'Tema e idea principal': [
        ['Paso a paso: un título que diga la idea',
          mira('Un buen título puede decir la **idea principal** en pocas palabras. Para armarlo se responden tres preguntas.', { paras: [['Una banda de vientos toca en la plaza cada domingo.'], ['Sus músicos mayores enseñan a los niños del pueblo.'], ['Gracias a eso, la música de siempre se sigue oyendo.']] }, [
            ['Primera pregunta: ¿quién? De quién se habla en todo el texto.', { luz: [0, 1, 2] }],
            ['Respuesta: una banda de vientos del pueblo.', { luz: [0], nota: { 0: '¿quién?' } }],
            ['Segunda: ¿qué hace? Toca y enseña a los niños.', { luz: [1], nota: { 1: '¿qué hace?' } }],
            ['Tercera: ¿con qué efecto? La música del pueblo se mantiene viva.', { luz: [2], nota: { 2: '¿efecto?' } }],
            ['Título: «Una banda de vientos mantiene viva la música del pueblo».', { luz: [0, 1, 2] }],
            ['«Los domingos» no sirve de título: es solo un detalle.', {}],
          ], 'Un título con la idea principal responde: ¿quién?, ¿qué hace? y ¿con qué efecto?'),
          margen('Idea: una bibliotecaria lleva libros en mula y ahora más niños leen. Pon al margen qué responde cada pieza.',
            suelto(['y ahora más niños leen', 'Una bibliotecaria', 'lleva libros en mula']), ['¿quién?', '¿qué hace?', '¿con qué efecto?'], [2, 0, 1],
            'Esa pieza responde otra pregunta. ¿Nombra a alguien, cuenta lo que hace o dice lo que se logra?', 'La bibliotecaria es el quién, llevar libros es lo que hace y que lean más es el efecto.'),
          toca('«No había puente sobre el río. Los vecinos se turnan una canoa y nadie se queda sin cruzar. Un día la pintaron.» Toca el mejor título.',
            suelto(['El día en que pintaron una canoa', 'Un pueblo sin puente aprendió a cruzar el río en equipo', 'Los puentes de todo el país se están cayendo']), [1],
            'Ese título cuenta un detalle o algo que el texto no dice. Busca el que vale para todo.', 'El título del medio recoge el problema, lo que hicieron y el resultado.')],
      ],
      'Dónde se esconde la idea': [
        ['Paso a paso: la oración que recoge todo',
          mira('Para hallar la oración de la idea principal, pregúntale a cada una: **¿sirves para todo el texto?**', { paras: [['Mariana no sabía nadar y le daba miedo el agua.', 'Se inscribió en la escuela de natación del municipio.'], ['Las primeras semanas tragó mucha agua.', 'Luego aprendió a flotar.', 'Su historia muestra que un miedo se vence con paciencia.']] }, [
            ['El texto empieza contando un miedo. Guarda ese dato.', { luz: [0, 1] }],
            ['«Tragó mucha agua» cuenta un momento difícil: es un detalle.', { luz: [2], sello: { 2: 'detalle' } }],
            ['«Aprendió a flotar» es un avance, pero es un solo paso.', { luz: [3], sello: { 3: 'un paso' } }],
            ['La última habla del miedo del comienzo y de cómo se venció.', { luz: [4] }],
            ['Sirve para el párrafo 1 y para el 2: es la idea principal.', { luz: [0, 4], sello: { 4: 'la idea' } }],
            ['Suelen anunciarla palabras como «por eso» o frases como «esto muestra que».', { luz: [4] }],
          ], 'La oración de la idea principal sirve para el primer y el último párrafo; las que cuentan un solo hecho son detalles.'),
          toca('En el párrafo 2, subraya la oración que dice la idea de **todo** el texto.',
            [['En el cerro la tierra se resbalaba con las lluvias.', 'Los vecinos sembraron árboles en las partes peladas.'], ['El primer verano muchos se secaron.', 'Entonces volvieron a sembrar.', 'El cerro enseña que cuidar la tierra pide tiempo y trabajo de todos.']], [4],
            'Esa cuenta un solo momento. Busca la que sirve también para el primer párrafo.', 'La última recoge el problema, la siembra y la insistencia: cuidar la tierra pide tiempo y trabajo de todos.', { quietos: [0, 1] })],
      ],
      'Ni detalle ni exageración': [
        ['Paso a paso: medir la talla de un resumen',
          mira('Un **resumen** dice con pocas palabras lo de un párrafo. Su talla puede quedar corta, justa o demasiado grande.', { letras: ['·', '1', '2', '3'], paras: [['El coro ensaya tres tardes por semana.', 'Allí aprenden a respirar, a escuchar y a leer notas.', 'Julián, de séptimo, ya canta solo.'], ['Julián canta solo.'], ['En el coro se aprenden varias cosas de música.'], ['El coro enseña todo lo que se puede saber de música.']] }, [
            ['Primero di de qué habla todo el párrafo: lo que se aprende en el coro.', { luz: [0, 1, 2] }],
            ['Resumen 1: Julián canta solo. Es cierto, pero es una sola persona.', { luz: [3], nota: { 1: 'detalle' } }],
            ['Resumen 3: «todo lo que se puede saber». El párrafo nombra pocas cosas.', { luz: [5], nota: { 3: 'dice de más' } }],
            ['Resumen 2: «varias cosas de música». Cubre el párrafo y no agrega nada.', { luz: [4], nota: { 2: 'justa' } }],
            ['Prueba final: ¿el justo sirve para casi todas las oraciones? Sí.', { luz: [0, 1, 4] }],
          ], 'Para la talla: primero di de qué trata el párrafo entero y luego compara cada resumen con eso.'),
          margen('«En la finca sacan leche, hacen queso y venden en la plaza. El domingo gustó mucho.» Pon al margen la talla de cada resumen.',
            suelto(['La finca alimenta a todo el país.', 'El domingo el queso gustó mucho.', 'En la finca producen y venden alimentos de leche.']), ['justa', 'dice de más', 'se queda en un detalle'], [1, 2, 0],
            'Ese resumen tiene otra talla. Compara cuánto del texto cubre cada uno.', '«Todo el país» agranda, el domingo es un solo momento y producir y vender cubre todo.')],
        ['Paso a paso: columnas y adornos',
          mira('Imagina una casa: el **techo** es la idea principal. Unas oraciones la **sostienen** como columnas; otras solo **adornan**.', { letras: ['·', 'a', 'b', 'c', 'd'], paras: [['El nuevo comedor ayudó a los niños de la escuela.'], ['Ahora todos los inscritos almuerzan antes de las clases de la tarde.'], ['Las sillas del comedor son azules.'], ['Las faltas a clase bajaron.'], ['La cocinera se llama Nidia.']] }, [
            ['Arriba está el techo: el comedor ayudó a los niños.', { luz: [0], nota: { 0: 'techo' } }],
            ['La oración a muestra una ayuda concreta: sostiene el techo.', { luz: [1], nota: { 1: 'columna' } }],
            ['La b: si las sillas fueran verdes, la idea quedaría igual. Adorna.', { luz: [2], nota: { 2: 'adorno' } }],
            ['La c muestra otra ayuda: los niños faltan menos. Columna.', { luz: [3], nota: { 3: 'columna' } }],
            ['La d no prueba que el comedor ayude: el nombre es un adorno.', { luz: [4], nota: { 4: 'adorno' } }],
            ['Sostener es dar una prueba de que la idea es cierta.', { luz: [1, 3] }],
          ], 'Sostiene lo que demuestra la idea; adorna lo que se puede cambiar sin que la idea cambie.'),
          toca('Idea: «El andén nuevo hizo más seguro ir a la escuela». Subraya las **dos columnas** que la sostienen.',
            suelto(['Ya nadie camina entre los carros.', 'El andén es de color gris.', 'Una baranda separa a los niños de la calle.', 'Lo construyó una empresa de otra ciudad.']), [0, 2],
            'Esa oración se puede cambiar sin tocar la idea. Busca las que prueban que hay más seguridad.', 'No caminar entre carros y tener baranda prueban la seguridad; el color y la empresa adornan.')],
        ['Paso a paso: ¿escrito o solo suena cierto?',
          mira('Una frase puede **sonar cierta** y no estar en el texto. Regla: está solo si puedes **señalar** dónde lo dice.', { letras: ['·', 'a', 'b', 'c', 'd'], paras: [['En el barrio La Loma pusieron canecas de colores.', 'Desde entonces las calles están más limpias.', 'Los niños aprendieron a separar el vidrio.'], ['Las calles mejoraron su limpieza.'], ['Las canecas ahorran mucho dinero.'], ['Todos los barrios deberían hacer lo mismo.'], ['Los niños saben separar el vidrio.']] }, [
            ['Arriba el texto y abajo cuatro frases que suenan bien.', { luz: [0, 1, 2] }],
            ['La a es «están más limpias» dicho con otras palabras. Sí está.', { luz: [1, 3], nota: { 1: 'sí está' } }],
            ['La b habla de dinero. En ninguna oración aparece el dinero.', { luz: [4], nota: { 2: 'no está' } }],
            ['La c dice «deberían»: es un consejo que el texto no da.', { luz: [5], nota: { 3: 'no está' } }],
            ['La d: puedo señalar «aprendieron a separar el vidrio». Sí está.', { luz: [2, 6], nota: { 4: 'sí está' } }],
            ['Si solo lo apoya lo que tú piensas, no lo dice el texto.', {}],
          ], 'Está en el texto lo que puedes señalar, aunque cambien las palabras. Lo demás solo suena bien.'),
          toca('«El museo del pueblo abre los sábados. Presta audífonos con la historia de cada sala.» Toca las **dos** frases que el texto dice.',
            suelto(['El museo presta audífonos.', 'Es el mejor museo del país.', 'El museo abre los sábados.', 'Todos deberían visitarlo.']), [0, 2],
            'Una de tus frases no se puede señalar en el texto. Vuelve a las dos oraciones.', 'Los audífonos y los sábados están escritos; «el mejor» y «deberían» son opiniones que no aparecen.')],
        ['Paso a paso: un resumen sin sobras',
          mira('Resumir un texto es contarlo corto. Se guarda **lo que no puede faltar** y se quita lo que sobra.', { paras: [['Unas niñas del colegio armaron un equipo de microfútbol.'], ['Sus camisetas son moradas.'], ['Al comienzo no tenían cancha.'], ['Con ayuda de las familias la consiguieron.'], ['La arquera tiene un perro.'], ['Hoy juegan el torneo municipal.']] }, [
            ['No puede faltar: qué pasó, el problema, la solución y en qué quedó.', {}],
            ['La primera cuenta qué pasó: armaron un equipo. Se queda.', { luz: [0] }],
            ['Quita las camisetas moradas: se entiende igual. Se tacha.', { tacha: [1] }],
            ['La falta de cancha es el problema y las familias traen la solución.', { luz: [2, 3] }],
            ['El perro de la arquera no cambia la historia. Se tacha.', { tacha: [4] }],
            ['Quedan cuatro oraciones: una historia completa y corta.', { luz: [0, 2, 3, 5] }],
          ], 'Un resumen guarda qué pasó, el problema, la solución y el resultado; lo que se quita sin perder nada, sobra.'),
          tacha('Este resumen salió largo. **Tacha** las dos oraciones que no hacen falta.',
            suelto(['Un pueblo se quedó sin médico.', 'El puesto de salud tiene la puerta azul.', 'Los vecinos pidieron ayuda a la alcaldía.', 'El alcalde viaja en camioneta.', 'Hoy atiende una doctora tres días por semana.']), [1, 3],
            'Esa oración cuenta una parte necesaria. Busca las que se pueden quitar sin perder la historia.', 'El problema, el pedido y la doctora hacen falta; la puerta y la camioneta son detalles.')],
      ],
    },
    previo: {
      'Más difícil: la idea que no está escrita': [['Paso a paso: juntar lo que se repite',
        mira('Cuando varias oraciones cuentan cosas distintas, busca lo que tienen **en común**: aquello que comparten.', { paras: [['Rosa aprendió a arreglar celulares.'], ['Pedro aprendió a cortar pelo.'], ['Luz aprendió a hacer tortas.']] }, [
          ['Tres personas y tres cosas distintas.', { luz: [0, 1, 2] }],
          ['«Arreglar celulares» solo está en la primera: no es lo común.', { luz: [0], nota: { 0: 'solo Rosa' } }],
          ['¿Qué se repite en las tres? La palabra «aprendió».', { luz: [0, 1, 2] }],
          ['Y las tres cosas aprendidas son oficios: trabajos que alguien sabe hacer.', { luz: [0, 1, 2] }],
          ['Idea armada: varias personas aprendieron un oficio.', {}],
          ['No agregues que ya ganan dinero: ninguna oración lo dice.', {}],
        ], 'La idea armada junta lo que comparten todas las oraciones, sin agregar nada que ninguna diga.'),
        toca('«Ana recogió papeles. Beto barrió el andén. Carla lavó las paredes.» Toca la idea que **junta las tres**.',
          suelto(['Carla lavó unas paredes sucias.', 'Tres personas ayudaron a limpiar.', 'La ciudad es la más limpia de todas.']), [1],
          'Esa frase se queda en una persona o inventa algo. Busca lo que comparten las tres.', 'Recoger, barrer y lavar son formas de limpiar: las tres personas ayudaron a limpiar.')]],
      'Así lo pregunta el examen': [['Errores comunes con la idea principal',
        mira('Antes de ver las preguntas, mira las **trampas** en las que cae mucha gente.', { letras: ['·', '1', '2', '3', '4'], paras: [['En la plaza instalaron bancas con sombra.', 'Ahora los abuelos pasan allí la mañana y los jóvenes estudian por la tarde.'], ['Las bancas tienen sombra.'], ['La plaza es el mejor lugar del mundo.'], ['Con las mejoras, más gente usa la plaza.'], ['Los jóvenes deberían estudiar más.']] }, [
          ['Arriba el texto; abajo, cuatro frases que quieren ser la idea principal.', { luz: [0, 1] }],
          ['Trampa 1: elegir un detalle solo porque está escrito igual.', { luz: [2], nota: { 1: 'detalle' } }],
          ['Trampa 2: elegir la frase más grande y bonita, aunque exagere.', { luz: [3], nota: { 2: 'exagera' } }],
          ['Trampa 3: meter una opinión. El texto no aconseja estudiar más.', { luz: [5], nota: { 4: 'opinión' } }],
          ['La 3 no copia las palabras, pero dice lo que muestran las dos oraciones.', { luz: [0, 1, 4], nota: { 3: 'la justa' } }],
          ['Trampa 4: creer que la correcta tiene que repetir el texto.', {}],
        ], 'No elijas por copiar palabras ni por sonar grande: elige la frase que cubre todo y no agrega nada.'),
        margen('«El vivero regala árboles y enseña a sembrarlos. Ya hay sombra en tres calles.» Pon al margen qué es cada frase.',
          suelto(['Todo el país tiene sombra gracias al vivero.', 'Hay sombra en tres calles.', 'Cada persona debe sembrar un árbol.', 'El vivero ayuda a llenar de árboles las calles.']), ['justa', 'detalle', 'exagera', 'consejo que no está'], [2, 1, 3, 0],
          'Esa frase es otra cosa. ¿Cubre todo, es una parte, agranda o aconseja?', 'La justa cubre el regalo, la enseñanza y la sombra; las otras agrandan, recortan o aconsejan.')]],
    },
    practica: {
      'Leer rápido sin perderte': ['lc-ritmo'],
      'Paso a paso: un título que diga la idea': ['lc-titular'],
      'Paso a paso: la oración que recoge todo': ['lc-esquema'],
      'Paso a paso: medir la talla de un resumen': ['lc-vineta'],
      'Paso a paso: columnas y adornos': ['lc-evidencia'],
      'Paso a paso: un resumen sin sobras': ['lc-tijera'],
      'Paso a paso: juntar lo que se repite': ['lc-detective'],
    },
    cierre: 'Tema: de qué se habla. Idea principal: qué se dice de él, con la talla justa y apoyada en lo que se puede señalar.',
  });

  // ------------------------------------------------------------------------------------- 2 · palabras que no conozco
  xpDetalla('icf-lc-bases-2', {
    antes: [
      ['Desde cero: qué quiere decir una palabra',
        mira('Cada palabra nombra o dice algo: eso es su **significado**. Cuando no lo sabes, las palabras de alrededor ayudan.', { paras: [['Mi vecina compró una', 'totuma', 'en la plaza.'], ['La usa para', 'echarle agua', 'a su bebé cuando lo baña.']] }, [
          ['El significado de una palabra es lo que quiere decir.', { luz: [1] }],
          ['Si no conoces «totuma», no sabes todavía qué compró la vecina.', { luz: [0, 1, 2] }],
          ['El contexto son las palabras que la rodean, antes y después.', { luz: [0, 2, 3, 4, 5] }],
          ['El contexto cuenta que sirve para echar agua al bañar a un bebé.', { luz: [3, 4, 5] }],
          ['Entonces es un recipiente: una cosa donde se pone o con la que se echa un líquido.', { luz: [1], sello: { 1: 'recipiente' } }],
          ['No hace falta saberlo todo: basta lo que el texto necesita.', {}],
        ], 'El significado es lo que una palabra quiere decir; el contexto, las palabras de alrededor, ayuda a descubrirlo.'),
        toca('Subraya el trozo que dice **qué clase de cosa** es un zarzo.', [['En la finca guardan el maíz en el', 'zarzo,', 'un cuartico bajo, justo debajo del techo,', 'donde no entra la lluvia.']], [2],
          'Ese trozo no dice qué cosa es. Busca el que podrías poner en lugar de la palabra «zarzo».', 'Un zarzo es un cuartico bajo el techo: lo dice el trozo que sigue a la palabra.')],
    ],
    luego: {
      'Desde cero: no te detengas': [['Paso a paso: la oración que explica',
        mira('En un párrafo, ¿**cuál oración** explica la palabra rara? Se busca en dos pasos.', { paras: [['El humedal de la ciudad guarda sorpresas.', 'En sus orillas crecen plantas altas y delgadas.', 'Algunas forman juncales, es decir, grupos apretados de juncos.', 'Los patos hacen allí sus nidos.']] }, [
          ['Pregunta: ¿qué es un juncal? Paso 1: busca dónde aparece la palabra.', { luz: [2] }],
          ['Paso 2: mira lo que viene justo después. Dice «es decir».', { luz: [2] }],
          ['«Es decir» significa: ahora te lo digo con otras palabras.', { luz: [2] }],
          ['Un juncal es un grupo apretado de juncos, unas plantas largas y delgadas.', { luz: [2] }],
          ['La oración de las plantas altas da una idea, pero no nombra el juncal.', { luz: [1] }],
          ['La de los patos cuenta otra cosa: no explica la palabra.', { luz: [3] }],
        ], 'Busca la oración donde aparece la palabra: la explicación suele venir justo después, a veces tras «es decir».'),
        toca('No sabes qué es un **telar**. Subraya la oración que lo explica.', [['Las mujeres del pueblo tejen en las tardes.', 'Usan un telar, es decir, un marco de madera donde cruzan los hilos.', 'Los turistas compran sus mantas.', 'El de doña Rufina es muy viejo.']], [1],
          'Esa oración no dice qué cosa es un telar. Busca la que trae «es decir».', 'Tras «es decir» viene la explicación: un marco de madera donde se cruzan los hilos.')]],
      'Las pistas alrededor': [
        ['Paso a paso: cuatro pistas, una por una',
          mira('Vamos despacio con **cuatro pistas**: explicar, comparar, contrastar y dar un ejemplo.', { paras: [['La papa es un tubérculo, es decir, un tallo grueso que crece bajo tierra.'], ['El zancudo zumba como un motor diminuto.'], ['El caracol, en apariencia torpe, sube paredes sin caerse.'], ['El armadillo es precavido. Antes de salir, olfatea la entrada varios minutos.']] }, [
            ['Pista 1, explica: «es decir» cuenta con otras palabras qué es un tubérculo.', { luz: [0], nota: { 0: 'explica' } }],
            ['Pista 2, compara: «como» pone al lado una cosa de otra clase, un motor.', { luz: [1], nota: { 1: 'compara' } }],
            ['Pista 3: «en apariencia» quiere decir que parece algo, pero no es del todo así.', { luz: [2], nota: { 2: 'contrasta' } }],
            ['Contrastar es oponer dos cosas: parece torpe y, sin embargo, hace algo difícil.', { luz: [2] }],
            ['Pista 4, ejemplo: un caso concreto muestra qué es ser precavido.', { luz: [3], nota: { 3: 'ejemplo' } }],
            ['Precavido es el que se cuida antes de que pase algo malo.', { luz: [3] }],
          ], 'Explica («es decir»), compara («como»), contrasta («en apariencia») o muestra un caso: así se reconoce cada pista.'),
          margen('Pon al margen qué tipo de pista trae cada oración.',
            suelto(['El viento cortaba como un cuchillo.', 'El cactus, en apariencia seco, guarda agua por dentro.', 'Es un ave granívora, es decir, que come granos.', 'Mi gato es dormilón. Ayer durmió casi veinte horas.']), ['explica', 'compara', 'contrasta', 'da un ejemplo'], [1, 2, 0, 3],
            'Esa pista es de otro tipo. Busca «es decir», «como», «en apariencia» o un caso concreto.', 'El cuchillo compara, «en apariencia» contrasta, «es decir» explica y las horas de sueño son un ejemplo.')],
        ['Paso a paso: los signos que explican',
          mira('Los **signos de puntuación** también ayudan a entender. Mira el paréntesis, los dos puntos y las comillas.', { paras: [['El chigüiro', '(el roedor más grande del mundo)', 'vive cerca del agua.'], ['La abuela tiene un secreto:', 'tuesta el comino antes de molerlo.'], ['En mi casa, el gallo', '«prende»', 'el día.']] }, [
            ['El paréntesis ( ) encierra una aclaración: un dato que explica algo.', { luz: [1], sello: { 1: 'aclara' } }],
            ['Sin lo del paréntesis, la oración sigue completa.', { luz: [0, 2] }],
            ['Los dos puntos : anuncian que ahora se dirá qué es lo anterior.', { luz: [3] }],
            ['¿Cuál es el secreto? Lo que va después de los dos puntos.', { luz: [3, 4], sello: { 4: 'el secreto' } }],
            ['Las comillas « » avisan que la palabra va en un sentido especial.', { luz: [6] }],
            ['El gallo no prende nada: canta cuando empieza el día.', { luz: [5, 6, 7] }],
          ], 'El paréntesis aclara, los dos puntos anuncian una explicación y las comillas avisan un sentido especial.'),
          toca('Subraya la parte que **aclara** qué es el chócolo.', [['Mi tía vende arepas de chócolo', '(maíz tierno)', 'en la esquina del parque.']], [1],
            'Esa parte cuenta quién vende o dónde. Busca la aclaración encerrada.', 'El paréntesis encierra la aclaración: chócolo es maíz tierno.'),
          toca('Subraya lo que los **dos puntos** anuncian.', [['El profesor puso una sola regla:', 'escuchar antes de hablar.', 'Todos la aceptaron.']], [1],
            'Ese trozo no responde cuál es la regla. Mira lo que viene justo después del signo.', 'Los dos puntos anuncian la regla: escuchar antes de hablar.')],
      ],
      'Palabras que apuntan': [['Paso a paso: seguir el hilo hacia atrás',
        mira('Vamos a seguir el hilo de dos palabras que apuntan, **con calma** y comprobando al final.', { paras: [['Las hormigas', 'encontraron', 'un terrón de azúcar.'], ['Ellas', 'lo', 'llevaron al nido.']] }, [
          ['¿Quiénes son «ellas»? Femenino y plural: hay que buscar varias.', { luz: [3] }],
          ['Atrás están «las hormigas»: femenino y plural. Coinciden.', { luz: [0, 3], sello: { 3: 'las hormigas' } }],
          ['¿Qué es «lo»? Masculino y singular: una sola cosa.', { luz: [4] }],
          ['Atrás está «un terrón de azúcar»: es masculino y es uno.', { luz: [2, 4], sello: { 4: 'el terrón' } }],
          ['Comprueba: las hormigas llevaron el terrón al nido. Tiene sentido.', { luz: [0, 2, 5] }],
        ], 'Mira el género y el número de la palabra, busca atrás lo que coincida y prueba la oración completa.'),
        margen('«Camila lavó los platos con su hermano. Ella los secó y él barrió.» Pon al margen a qué apunta cada palabra.',
          suelto(['«los», en «los secó»', '«Ella»', '«él»']), ['Camila', 'el hermano', 'los platos'], [2, 0, 1],
          'Ahí no coinciden el género o el número. Cambia la palabra y lee la oración.', '«Los» son los platos, «ella» es Camila y «él» es el hermano.')]],
      'Probar el significado': [['Paso a paso: la palabra que encaja',
        mira('Dos palabras nuevas: **sinónimo** dice casi lo mismo que otra; **antónimo** dice lo contrario.', { letras: ['·', '1', '2', '3'], paras: [['En la reunión, la junta aprobó la idea de sembrar árboles.'], ['rechazó'], ['aceptó'], ['pasó la materia']] }, [
          ['Queremos otra palabra para «aprobó». Probamos las tres, una por una.', { luz: [0] }],
          ['«La junta rechazó la idea» dice lo contrario: es un antónimo.', { luz: [1], nota: { 1: 'lo contrario' } }],
          ['«Pasó la materia» es otro sentido de aprobar, el del colegio.', { luz: [3], nota: { 3: 'otro sentido' } }],
          ['«La junta aceptó la idea» mantiene lo que se quería decir.', { luz: [2], nota: { 2: 'encaja' } }],
          ['«Aceptó» es sinónimo aquí: se puede cambiar sin dañar la oración.', { luz: [0, 2] }],
          ['Siempre lee la oración entera con la palabra nueva adentro.', {}],
        ], 'Pon cada opción en lugar de la palabra y lee todo: sirve la que no cambia el sentido.'),
        margen('La palabra «cargó» cambia de sentido. Pon al margen cuál puede reemplazarla en cada oración.',
          suelto(['El niño cargó el balde hasta la casa.', 'El celular cargó toda la noche.', 'El hombre cargó su camión de arroz.']), ['recibió energía', 'llevó con las manos', 'llenó'], [1, 0, 2],
          'Pon esa palabra en lugar de «cargó» y lee la oración: algo no tiene sentido.', 'El niño llevó el balde, el celular recibió energía y el hombre llenó el camión.')]],
      'Más difícil: palabras que no se dicen en serio': [
        ['Paso a paso: la frase que explica el texto',
          mira('Para saber qué quiere decir una frase rara, usa **lo que el mismo texto explica**, no lo que significa en otra parte.', { letras: ['·', 'a', 'b', 'c'], paras: [['El mangle «respira» por sus raíces:', 'algunas salen del barro', 'y toman aire.'], ['hace ruido al soplar'], ['toma aire por raíces que asoman'], ['tiene pulmones bajo el barro']] }, [
            ['«Respira por sus raíces» suena raro. No adivines: sigue leyendo.', { luz: [0] }],
            ['Los dos puntos anuncian la explicación: salen del barro y toman aire.', { luz: [1, 2] }],
            ['La a piensa en el ruido de una persona al respirar. El texto no habla de ruido.', { luz: [3], nota: { 1: 'otra cosa' } }],
            ['La c lo toma al pie de la letra, palabra por palabra: un árbol con pulmones.', { luz: [5], nota: { 3: 'al pie de la letra' } }],
            ['La b dice justo lo que explica el texto. Esa se queda.', { luz: [1, 2, 4], nota: { 2: 'la del texto' } }],
          ], 'El significado correcto es el que el mismo texto explica cerca de la frase.'),
          margen('«La plaza era un hormiguero: había tanta gente que no se podía caminar.» Pon al margen qué clase de lectura es cada una.',
            suelto(['En la plaza había muchas hormigas.', 'La plaza cerraba temprano.', 'La plaza estaba repleta de personas.']), ['la que explica el texto', 'al pie de la letra', 'inventada'], [1, 2, 0],
            'Mira lo que viene después de los dos puntos y compara con esa frase.', '«Hormiguero» quiere decir aquí un lugar lleno de gente; no habla de insectos ni de horarios.')],
        ['Paso a paso: comprobar lo que entendiste',
          mira('Cuando crees saber una palabra, **compruébalo**: busca en el texto algo que te dé la razón o te la quite.', { paras: [['El ciclista salió ileso de la caída.', 'Se levantó enseguida.', 'No tenía ni un raspón.', 'La bicicleta quedó con un golpe.']] }, [
            ['Alguien apuesta: «ileso» quiere decir que quedó muy herido.', { luz: [0] }],
            ['Desmentir es mostrar con el texto que una idea es falsa.', {}],
            ['«Se levantó enseguida» hace dudar, pero no habla de heridas.', { luz: [1] }],
            ['«La bicicleta quedó con un golpe» habla de la bicicleta, no de él.', { luz: [3] }],
            ['«No tenía ni un raspón» choca de frente con la apuesta.', { luz: [2], sello: { 2: 'desmiente' } }],
            ['Se corrige: ileso quiere decir sin heridas.', { luz: [0, 2] }],
          ], 'Busca la oración que choca de frente con tu apuesta; si existe, cambia el significado.'),
          toca('Alguien cree que **escasa** quiere decir «que sobra». Subraya la oración que lo **desmiente**.', [['En verano el agua es escasa en el pueblo.', 'La gente usa tanques.', 'Muchos días no alcanza ni para lavar la ropa.', 'Los tanques son de plástico.']], [2],
            'Esa oración no muestra si el agua sobra o falta. Busca la que lo dice sin duda.', 'Si el agua no alcanza ni para lavar, no sobra: escasa quiere decir que hay muy poca.', { quietos: [0] })],
      ],
    },
    previo: {
      'Palabras que apuntan': [['Antes de apuntar: género y número',
        mira('Para saber a qué apunta una palabra hay que conocer dos datos: el **género** y el **número**.', { paras: [['el perro', 'la gata'], ['el niño', 'los niños'], ['la flor', 'las flores']] }, [
          ['Género: masculino, como «el perro», o femenino, como «la gata».', { luz: [0, 1], nota: { 0: 'género' } }],
          ['Número: singular es uno solo, como «el niño».', { luz: [2], nota: { 1: 'número' } }],
          ['Plural es más de uno, como «los niños».', { luz: [3] }],
          ['«La flor» es femenino y singular.', { luz: [4] }],
          ['«Las flores» es femenino y plural.', { luz: [5] }],
          ['Palabras como «él», «ella», «ellos» o «estas» también tienen género y número.', {}],
        ], 'Género: masculino o femenino. Número: singular (uno) o plural (varios).'),
        toca('Subraya **todo** lo que sea **femenino y plural**.', [['los árboles', 'las nubes', 'la piedra', 'unas sillas', 'un camino']], [1, 3],
          'Revisa cada marca: ¿es femenino?, ¿son varias? Tiene que cumplir las dos cosas.', '«Las nubes» y «unas sillas» son femeninas y son varias.')]],
      'Así lo pregunta el examen': [['Errores comunes con las palabras',
        mira('Tres **errores** que hacen elegir mal el significado. Míralos con un ejemplo.', { letras: ['·', '1', '2', '3'], paras: [['El enfermo seguía estable: su temperatura no subía ni bajaba.'], ['Estaba en un establo.'], ['Estaba a punto de morir.'], ['Seguía sin cambios.']] }, [
          ['La palabra es «estable». Mira tres maneras de leerla.', { luz: [0] }],
          ['Error 1: guiarse por el sonido y pensar en un establo.', { luz: [1], nota: { 1: 'por el sonido' } }],
          ['Error 2: suponer que, si está enfermo, está muy grave.', { luz: [2], nota: { 2: 'suposición' } }],
          ['Error 3: dejar de leer antes de los dos puntos.', { luz: [0] }],
          ['La pista dice «no subía ni bajaba»: estable es sin cambios.', { luz: [0, 3], nota: { 3: 'correcta' } }],
        ], 'No te guíes por el sonido ni por lo que supones: lee la pista completa y prueba la opción en la oración.'),
        tacha('«El pan estaba **añejo**: tenía varios días y estaba duro.» **Tacha** los dos significados que no salen del texto.',
          suelto(['Recién salido del horno.', 'Viejo, de varios días.', 'Con sabor a anís.']), [0, 2],
          'Uno de los que tachaste sí encaja con la pista. Lee lo que sigue a los dos puntos.', 'Añejo es viejo: lo explica «tenía varios días»; ni recién hecho ni con anís.')]],
    },
    practica: {
      'Desde cero: no te detengas': ['lc-ritmo'],
      'Paso a paso: la oración que explica': ['lc-evidencia'],
      'Paso a paso: cuatro pistas, una por una': ['lc-esquema'],
      'Paso a paso: seguir el hilo hacia atrás': ['lc-voces'],
      'Paso a paso: la palabra que encaja': ['lc-lupa'],
      'Más difícil: palabras que no se dicen en serio': ['lc-vineta'],
      'Paso a paso: la frase que explica el texto': ['lc-detective'],
    },
    cierre: 'Sigue leyendo, busca la pista y los signos, tira el hilo hacia atrás, prueba la palabra y comprueba con el texto.',
  });

  // ------------------------------------------------------------------------------------------ 3 · conectores básicos
  xpDetalla('icf-lc-bases-3', {
    antes: [
      ['Desde cero: dos ideas y un puente',
        mira('Una **idea** es algo que se dice. Un texto está lleno de ideas, y entre ellas hay **puentes**.', { paras: [['Sonó la alarma.', 'Todos salieron al patio.'], ['Sonó la alarma,', 'así que', 'todos salieron al patio.']] }, [
          ['Aquí hay dos ideas: sonó la alarma y todos salieron.', { luz: [0, 1] }],
          ['Sueltas, no se dice qué tiene que ver una con la otra.', { luz: [0, 1] }],
          ['Abajo van unidas por un puente: «así que».', { luz: [3] }],
          ['El puente dice que salir fue el resultado de la alarma.', { luz: [2, 3, 4], nota: { 1: 'resultado' } }],
          ['Eso es una relación: la manera en que una idea se une con otra.', {}],
          ['Hay varias relaciones. Las vamos a ver una por una.', {}],
        ], 'Un texto une ideas; entre dos ideas puede haber una palabra puente que dice qué tienen que ver.'),
        toca('Subraya las **dos ideas**, sin la palabra que las une.', [['El bus no pasó,', 'entonces', 'caminamos hasta el colegio.']], [0, 2],
          'Una de tus marcas es el puente. Busca los dos trozos que cuentan algo que pasó.', 'Las ideas son «el bus no pasó» y «caminamos»; «entonces» es el puente.')],
    ],
    luego: {
      'Por qué y entonces: causa y consecuencia': [['Paso a paso: cuál es la causa',
        mira('**Causa** es lo que hace que algo pase. **Consecuencia** es lo que pasa por eso. Vamos a distinguirlas sin enredos.', { paras: [['Se mojaron los cuadernos', 'porque', 'dejaron la ventana abierta.'], ['Dejaron la ventana abierta;', 'por lo tanto,', 'se mojaron los cuadernos.']] }, [
          ['Pregunta: ¿qué pasó primero? Dejaron la ventana abierta.', { luz: [2, 3] }],
          ['Eso es la causa: responde a «¿por qué se mojaron?».', { luz: [2], sello: { 2: 'causa' } }],
          ['Los cuadernos mojados son la consecuencia: el resultado.', { luz: [0], sello: { 0: 'resultado' } }],
          ['«Porque», «pues» y «ya que» van justo antes de la causa.', { luz: [1, 2] }],
          ['«Por lo tanto», «así que» y «por eso» van justo antes del resultado.', { luz: [4, 5] }],
          ['El orden en la oración puede cambiar; la causa sigue siendo la misma.', { luz: [2, 3] }],
        ], 'La causa responde «¿por qué?» y la consecuencia «¿y entonces qué pasó?»; el conector anuncia cuál de las dos viene.'),
        toca('Subraya la **causa**: lo que hizo que pasara lo otro.', [['La vía se llenó de barro,', 'así que', 'el camión no pudo subir.']], [0],
          'Eso no es lo que provocó el problema. Pregunta: ¿por qué no pudo subir?', 'El barro es la causa; que el camión no subiera es la consecuencia.')]],
      'Sumar y oponer': [
        ['Paso a paso: las cuatro familias',
          mira('Los conectores se pueden guardar en **cuatro familias**, según el trabajo que hacen.', { paras: [['y, además, también'], ['pero, sin embargo, en cambio'], ['porque, pues, ya que'], ['por eso, así que, por lo tanto']] }, [
            ['Guarda estas cuatro familias. Cada una hace un trabajo distinto.', {}],
            ['La primera suma: agrega una idea que va en la misma dirección.', { luz: [0], nota: { 0: 'suman' } }],
            ['La segunda opone: lo que sigue choca o es distinto de lo anterior.', { luz: [1], nota: { 1: 'oponen' } }],
            ['La tercera da la causa: trae la razón y responde «¿por qué?».', { luz: [2], nota: { 2: 'dan la causa' } }],
            ['La cuarta saca la consecuencia: trae lo que resultó.', { luz: [3], nota: { 3: 'dan el resultado' } }],
            ['«En cambio» compara dos cosas distintas: va en la familia que opone.', { luz: [1] }],
          ], 'Cuatro trabajos: sumar, oponer, dar la causa y sacar la consecuencia.'),
          margen('Pon al margen el trabajo del conector de cada oración.',
            suelto(['No fui, pues estaba enfermo.', 'El mango estaba dulce y también jugoso.', 'Mi hermano madruga; en cambio, yo no.', 'Llovió, así que no regamos.']), ['suma', 'opone', 'da la causa', 'saca la consecuencia'], [2, 0, 1, 3],
            'Ese conector hace otro trabajo. Mira qué le pasa a la segunda idea frente a la primera.', '«Pues» da la causa, «también» suma, «en cambio» opone y «así que» saca la consecuencia.')],
        ['Paso a paso: llenar el hueco',
          mira('A veces falta el conector y hay que ponerlo. Se halla en **cuatro pasos**, sin adivinar.', { letras: ['·', '1', '2', '3'], paras: [['El equipo entrenó muy poco; ___, ganó el torneo.'], ['por eso'], ['además'], ['sin embargo']] }, [
            ['Paso 1: la raya ___ es el hueco. Lee las dos ideas sin él: entrenó poco; ganó.', { luz: [0] }],
            ['Paso 2: ¿qué se esperaba? Que perdiera. Pasó otra cosa: chocan.', { luz: [0] }],
            ['«Por eso» diría que ganó gracias a entrenar poco. No sirve.', { luz: [1], nota: { 1: 'no resulta' } }],
            ['«Además» solo suma, y aquí hay una sorpresa. No sirve.', { luz: [2], nota: { 2: 'no suma' } }],
            ['Paso 3: «sin embargo» marca la sorpresa. Sirve.', { luz: [3], nota: { 3: 'sirve' } }],
            ['Paso 4: lee la oración completa con él y comprueba que tenga lógica.', { luz: [0, 3] }],
            ['Otros dos: «por ejemplo» trae un caso y «primero» ordena pasos. Aquí no sirven.', {}],
          ], 'Di primero qué relación hay entre las dos ideas y solo después escoge el conector.'),
          margen('Pon al margen el conector que va en el hueco de cada oración. Sobra uno.',
            suelto(['Tenía sed; ___, tomé agua.', 'Tomé agua ___ tenía sed.', 'Abrí la llave, ___ no salió ni una gota.']), ['porque', 'pero', 'por eso', 'por ejemplo'], [2, 0, 1],
            'Lee la oración con ese conector adentro: la relación entre las ideas no tiene sentido.', 'Tomar agua resulta de la sed (por eso), la sed es la causa (porque) y la llave seca choca (pero).')],
        ['Paso a paso: causa, consecuencia o contraste',
          mira('Ahora al revés: la oración ya está completa y hay que decir **qué marca** su conector.', { paras: [['El vecino pintó su casa ya que tenía la pintura caída.'], ['Subió el pasaje del bus; por eso muchos caminan.'], ['En la costa hace calor; en cambio, en Pasto hace frío.']] }, [
            ['En cada oración, primero se busca el conector.', {}],
            ['«Ya que» trae la razón de pintar la casa: marca causa.', { luz: [0], nota: { 0: 'causa' } }],
            ['«Por eso» trae lo que resultó de la subida: consecuencia.', { luz: [1], nota: { 1: 'consecuencia' } }],
            ['«En cambio» pone lado a lado dos lugares distintos: contraste.', { luz: [2], nota: { 2: 'contraste' } }],
            ['Contraste es una diferencia o un choque. «Pero» también lo marca.', { luz: [2] }],
            ['Para saberlo, pregunta: ¿por qué?, ¿y entonces?, ¿en qué se diferencian?', {}],
          ], 'Causa: responde por qué. Consecuencia: lo que resultó. Contraste: dos ideas que chocan o se diferencian.'),
          margen('Pon al margen qué marca el conector de cada oración.',
            suelto(['Me puse un saco, pero seguí con frío.', 'Cerraron la escuela, así que no hubo clase.', 'La planta murió, pues nadie la regaba.']), ['causa', 'consecuencia', 'contraste'], [2, 1, 0],
            'Haz las preguntas: ¿esa parte dice por qué, qué resultó o algo que choca?', '«Pero» marca contraste, «así que» consecuencia y «pues» causa.')],
      ],
      'Ejemplo y orden': [
        ['Paso a paso: la línea del tiempo',
          mira('Unas palabras ponen los hechos en una **línea del tiempo**: qué fue antes, qué siguió y cómo está hoy.', { paras: [['Hace veinte años, el barrio tenía una sola calle pavimentada.'], ['Luego, los vecinos pidieron más obras.'], ['Hoy casi todas las calles tienen pavimento.']] }, [
            ['Pavimento es la capa dura que cubre una calle para que no haya barro.', {}],
            ['«Hace veinte años» o «al principio» marcan el comienzo.', { luz: [0], nota: { 0: 'al principio' } }],
            ['«Luego», «después» y «más tarde» marcan el paso siguiente.', { luz: [1], nota: { 1: 'luego' } }],
            ['«Finalmente» y «hoy» marcan el final de la historia.', { luz: [2], nota: { 2: 'al final y hoy' } }],
            ['Si un texto cuenta primero lo de hoy, estas palabras muestran el orden real.', {}],
          ], 'Las palabras de tiempo dicen qué pasó al principio, qué siguió y cómo terminó.'),
          margen('Pon al margen cuándo pasó cada cosa.',
            suelto(['Hoy el equipo juega en el estadio.', 'Al principio entrenaban en un potrero.', 'Después les prestaron una cancha.']), ['al principio', 'luego', 'al final y hoy'], [2, 0, 1],
            'Mira la primera palabra de esa oración: ¿marca el comienzo, la mitad o el final?', '«Al principio» abre, «después» sigue y «hoy» cierra la historia.')],
        ['Paso a paso: ordenar un texto',
          mira('Los conectores de **orden** arman el camino de un texto: presentar, dar razones, mostrar una crítica y cerrar.', { paras: [['En el barrio abrieron un club de ajedrez.'], ['En primer lugar, ayuda a concentrarse.'], ['En segundo lugar, junta a niños y adultos.'], ['Aunque algunos lo ven aburrido, el club sigue creciendo.'], ['En resumen, un tablero puede unir a un barrio.']] }, [
            ['Primero va la presentación: nombra de qué se va a hablar.', { luz: [0], nota: { 0: 'presenta' } }],
            ['«En primer lugar» abre una lista de razones.', { luz: [1], nota: { 1: 'razón 1' } }],
            ['«En segundo lugar» solo puede ir después de la primera.', { luz: [2], nota: { 2: 'razón 2' } }],
            ['Una crítica es lo que algunos ven mal. Aquí llega con «aunque».', { luz: [3], nota: { 3: 'crítica' } }],
            ['«En resumen» o «finalmente» recogen todo: van al final.', { luz: [4], nota: { 4: 'cierre' } }],
            ['Ojo: un cierre puede repasar toda la historia con «primero… finalmente».', {}],
          ], 'Presentación, «en primer lugar», «en segundo lugar», las críticas y el cierre: ese es un orden muy común.'),
          margen('Este texto está revuelto. Pon al margen el puesto de cada oración.',
            suelto(['En segundo lugar, es gratis.', 'En resumen, vale la pena ir.', 'El gimnasio del parque abre todo el día.', 'En primer lugar, queda cerca.']), ['va 1.º', 'va 2.º', 'va 3.º', 'va 4.º'], [2, 3, 0, 1],
            'Fíjate en las señales: la presentación no trae conector y el resumen cierra.', 'Presentación, primera razón, segunda razón y resumen.')],
      ],
      'Más difícil: «aunque» y lo que de verdad importa': [
        ['Paso a paso: «aunque» ayuda a descartar',
          mira('**Descartar** es sacar una opción porque es falsa. Se hace mostrando la oración que la **desmiente**.', { letras: ['·', '1', '2'], paras: [['Aunque a muchos les gusta la feria, a otros les molesta el ruido.', 'La mayoría de los vendedores dice que vende más.', 'Algunos vecinos también se quejan de la basura.'], ['Nadie se molesta con la feria.'], ['Los vecinos solo se quejan del ruido.']] }, [
            ['Abajo hay dos frases falsas. Vamos a probar que lo son.', { luz: [3, 4] }],
            ['«Nadie se molesta»: busca a alguien que sí se moleste.', { luz: [3] }],
            ['«Aunque» abre dos caras: a muchos les gusta y a otros les molesta.', { luz: [0, 3], nota: { 1: 'desmentida' } }],
            ['«Solo se quejan del ruido»: busca otra queja distinta.', { luz: [4] }],
            ['La basura es otra queja, y la palabra «también» lo muestra.', { luz: [2, 4], nota: { 2: 'desmentida' } }],
            ['«Nadie» y «solo» caen con un solo caso en contra.', {}],
          ], 'Una frase con «nadie», «todos» o «solo» se desmiente con una oración que muestre un caso distinto.'),
          margen('Pon al margen la frase falsa que cada oración desmiente.',
            suelto(['Aunque el cine es barato, queda lejos.', 'A las funciones también van adultos.']), ['«Solo van niños»', '«El cine queda cerca»'], [1, 0],
            'Esa oración no contradice esa frase. Mira de qué habla cada una: de la distancia o del público.', 'Que quede lejos desmiente que esté cerca; que vayan adultos, que solo vayan niños.')],
        ['Paso a paso: qué hace cada párrafo',
          mira('Aquí cada oración es un párrafo corto. Al **margen** se anota qué hace, y su conector ayuda mucho.', { paras: [['Cada noviembre, el pueblo celebra su feria del maíz.'], ['La feria nació porque un año la cosecha fue enorme.'], ['Además, hoy da trabajo a cocineras y artesanos.'], ['Sin embargo, la basura que deja es un problema.'], ['Por eso, la junta quiere poner canecas en cada puesto.']] }, [
            ['El primero presenta el asunto: la feria.', { luz: [0], nota: { 0: 'presenta' } }],
            ['El segundo, con «porque», explica cómo nació.', { luz: [1], nota: { 1: 'explica el origen' } }],
            ['El tercero, con «además», suma un beneficio: algo bueno.', { luz: [2], nota: { 2: 'suma un beneficio' } }],
            ['El cuarto, con «sin embargo», muestra el lado malo.', { luz: [3], nota: { 3: 'muestra un problema' } }],
            ['El quinto, con «por eso», trae lo que resulta: una propuesta.', { luz: [4], nota: { 4: 'propone' } }],
            ['La nota dice qué hace el párrafo; no lo copia.', {}],
          ], 'Mira el conector de cada párrafo: ayuda a saber si explica, suma, muestra un problema o saca un resultado.'),
          margen('Estos párrafos son de otro texto. Pon al margen qué hace cada uno.',
            suelto(['Por eso, la escuela planea abrir otra sala.', 'La escuela abrió una sala de música.', 'Sin embargo, faltan instrumentos.', 'Además, allí hay clases de baile.']), ['presenta', 'suma algo', 'muestra un problema', 'saca un resultado'], [3, 0, 2, 1],
            'Mira el conector con que empieza ese párrafo y di cuál es su trabajo.', '«Por eso» saca un resultado, «sin embargo» muestra un problema, «además» suma y el que no lleva conector presenta.')],
      ],
    },
    previo: {
      'Así lo pregunta el examen': [['Errores comunes con los conectores',
        mira('Cambiar un conector **cambia lo que se entiende**. Mira los errores más comunes.', { paras: [['Estudió toda la noche, pero se durmió en clase.'], ['Estudió toda la noche, por eso se durmió en clase.']] }, [
          ['Las dos oraciones tienen las mismas ideas y distinto puente.', { luz: [0, 1] }],
          ['Con «pero», dormirse choca con el esfuerzo de estudiar.', { luz: [0], nota: { 0: 'choque' } }],
          ['Con «por eso», el sueño es resultado de pasar la noche estudiando.', { luz: [1], nota: { 1: 'resultado' } }],
          ['Error 1: leer todos los conectores como si dijeran «y».', {}],
          ['Error 2: cambiar la causa por la consecuencia. Pregunta «¿por qué?».', {}],
          ['Error 3: quedarse con lo que sigue a «aunque» y no leer lo demás.', {}],
        ], 'El conector decide la relación: léelo con cuidado y no lo cambies por otro.'),
        tacha('«Hacía mucho sol; ___, llevamos sombrero.» **Tacha** los dos conectores que no sirven.',
          suelto(['sin embargo', 'por eso', 'porque']), [0, 2],
          'Pon cada uno en el hueco: llevar sombrero, ¿choca con el sol, resulta de él o lo causa?', 'Llevar sombrero resulta del sol: solo sirve «por eso». Con «porque» el sombrero causaría el sol.')]],
    },
    practica: {
      'Desde cero: dos ideas y un puente': ['lc-ritmo'],
      'Paso a paso: las cuatro familias': ['lc-lupa'],
      'Paso a paso: llenar el hueco': ['lc-puente'],
      'Paso a paso: cuál es la causa': ['lc-evidencia'],
      'Paso a paso: la línea del tiempo': ['lc-vineta'],
      'Paso a paso: ordenar un texto': ['lc-ordena'],
      'Paso a paso: «aunque» ayuda a descartar': ['lc-detective'],
    },
    cierre: 'Cada conector tiene un trabajo: sumar, oponer, explicar, concluir, dar un ejemplo u ordenar. Con él se siguen las ideas.',
  });

  // ---------------------------------------------------------------------------- 4 · un texto largo, párrafo a párrafo
  xpDetalla('icf-lc-bases-4', {
    antes: [
      ['Desde cero: texto largo y preguntas',
        mira('Un texto largo tiene **varios párrafos**, y después vienen **preguntas** sobre él. Veamos cómo van juntos.', { paras: [['La abeja angelita es pequeña y no tiene aguijón.'], ['Suele hacer su nido en huecos de troncos y paredes.'], ['Según el párrafo 2, ¿dónde suele hacer su nido?']] }, [
          ['Los párrafos se cuentan de arriba abajo: primero el 1, luego el 2.', { luz: [0, 1], nota: { 0: 'párrafo 1', 1: 'párrafo 2' } }],
          ['Debajo hay una pregunta: pide algo que está en el texto.', { luz: [2], nota: { 2: 'pregunta' } }],
          ['«Según» quiere decir: de acuerdo con lo que dice esa parte.', { luz: [2] }],
          ['La pregunta pide el párrafo 2: se va derecho a él.', { luz: [1] }],
          ['La respuesta: en huecos de troncos y paredes.', { luz: [1] }],
          ['No hubo que releer todo. Eso vamos a aprender a hacer.', {}],
        ], 'Una pregunta de lectura pide algo del texto; muchas veces dice en qué párrafo buscar.'),
        toca('Pregunta: ¿qué comen los titís? Toca el párrafo que lo **responde**.', suelto(['Los titís son monos muy pequeños.', 'Se alimentan de frutas, insectos y savia de árboles.', 'Viven en grupos y se cuidan entre ellos.']), [1],
          'Ese párrafo habla de otra cosa. Busca el que nombra alimentos.', 'Comer es alimentarse: la respuesta está en el párrafo 2.')],
    ],
    luego: {
      'Desde cero: un párrafo a la vez': [['Paso a paso: armar el mapa',
        mira('El **mapa** de un texto es una etiqueta corta al lado de cada párrafo. Armemos uno completo.', { paras: [['Abrir la llave toma un segundo, pero el agua hace un largo viaje.'], ['Primero, el agua se toma de un río o de una represa.'], ['Luego, en una planta, le quitan la tierra y los microbios.'], ['Más tarde viaja por tubos hasta las casas.'], ['La próxima vez que llenes un vaso, piensa en ese camino.']] }, [
          ['El 1 presenta el tema: el viaje del agua.', { luz: [0], nota: { 0: 'presenta' } }],
          ['El 2 cuenta de dónde se toma. Una represa guarda mucha agua de un río.', { luz: [1], nota: { 1: 'la toma' } }],
          ['El 3 explica la limpieza. Los microbios son seres diminutos.', { luz: [2], nota: { 2: 'la limpieza' } }],
          ['El 4 cuenta cómo llega a las casas.', { luz: [3], nota: { 3: 'el reparto' } }],
          ['El 5 cierra: invita a pensar en el camino.', { luz: [4], nota: { 4: 'el cierre' } }],
          ['Cinco etiquetas cortas: ese es el mapa del texto.', { luz: [0, 1, 2, 3, 4] }],
        ], 'Una etiqueta dice en pocas palabras qué hace el párrafo: presenta, cuenta, explica o cierra.'),
        margen('Pon al margen qué hace cada párrafo de este texto revuelto.',
          suelto(['Visita una chocolatería de tu pueblo y pruébalo con calma.', 'Detrás de cada barra de chocolate hay un largo camino.', 'Las semillas de cacao se secan al sol y se tuestan.']), ['presenta el tema', 'explica unos pasos', 'cierra invitando'], [2, 0, 1],
          'Esa etiqueta no va ahí. ¿El párrafo anuncia el asunto, cuenta cómo se hace o invita a algo?', 'La barra y su camino presentan; secar y tostar son pasos; la visita es la invitación del final.')]],
      'Primero la pregunta': [['Paso a paso: las tres partes de la orden',
        mira('La **orden** es lo que pide la pregunta. Muchas veces trae tres partes: **dónde**, **de qué** y **cuál**.', { paras: [['De acuerdo con', 'la lectura,', 'en', 'el párrafo 4', 'se nombran', 'los animales de la finca.', 'Están todos,', 'EXCEPTO:']] }, [
          ['Dónde: «el párrafo 4». Decir «la lectura» no ayuda: es todo.', { luz: [3], sello: { 3: 'dónde' } }],
          ['De qué: «los animales de la finca». Es lo que hay que buscar.', { luz: [5], sello: { 5: 'de qué' } }],
          ['«EXCEPTO» quiere decir «menos»: se pide el que no está.', { luz: [7], sello: { 7: 'cuál' } }],
          ['«Están todos» anuncia una lista, pero lo que se pide lo dice EXCEPTO.', { luz: [6, 7] }],
          ['En palabras sencillas: en el párrafo 4, ¿qué animal no se nombra?', { luz: [3, 5, 7] }],
          ['Las palabras en mayúsculas cambian la pregunta: no las saltes.', { luz: [7] }],
        ], 'Antes de las opciones, halla dónde buscar, de qué se habla y cuál opción se pide.'),
        toca('Subraya las **tres** partes: dónde buscar, de qué y cuál se pide.', [['De', 'todo el escrito,', 'mira solo', 'el párrafo 5:', 'entre', 'los gastos del paseo,', '¿cuál NO', 'se nombra?']], [3, 5, 6],
          'Una marca no dice un lugar preciso, un tema ni qué opción se pide. Revisa las tres.', 'Dónde: el párrafo 5. De qué: los gastos del paseo. Cuál: el que NO se nombra.')]],
      'Resumir cada parte': [
        ['Paso a paso: la talla de un resumen',
          mira('Resumir un párrafo es decir en una frase **de qué trata entero**. Hay resúmenes cortos, justos y exagerados.', { letras: ['·', '1', '2', '3'], paras: [['Mover el banano exige cuidado.', 'Se corta verde para que aguante.', 'Luego viaja en cajas y en cuartos fríos.'], ['Hay cuartos fríos para el banano.'], ['El banano se cuida mucho durante el viaje.'], ['Ningún banano se daña en el camino.']] }, [
            ['Primero el párrafo entero: habla del cuidado al transportar el banano.', { luz: [0, 1, 2] }],
            ['La primera oración suele anunciarlo: «exige cuidado».', { luz: [0] }],
            ['El 1 habla solo de los cuartos fríos, una parte: detalle.', { luz: [3], nota: { 1: 'detalle' } }],
            ['El 3 dice «ningún banano»: el párrafo no promete eso. Exagera.', { luz: [5], nota: { 3: 'dice de más' } }],
            ['El 2 sirve para las tres oraciones sin agregar nada: justo.', { luz: [4], nota: { 2: 'justa' } }],
          ], 'El resumen justo sirve para la primera y la última oración y no promete nada que no esté.'),
          margen('«El pescador remienda su red, sale de madrugada y vende en el muelle.» Pon al margen la talla de cada resumen.',
            suelto(['El pescador es quien más trabaja en el país.', 'El pescador remienda su red.', 'El pescador prepara, pesca y vende.']), ['justa', 'dice de más', 'se queda en un detalle'], [1, 2, 0],
            'Compara ese resumen con las tres acciones: ¿cubre una, las tres o promete más?', '«El que más trabaja» exagera, la red es una sola acción y preparar, pescar y vender cubre todo.')],
        ['Paso a paso: resumir el texto entero',
          mira('Para resumir **todo** un texto se junta **una idea por cada parte** del mapa. Lo demás se tacha.', { paras: [['La sal hace un camino hasta la cocina.'], ['En La Guajira, el agua del mar entra a grandes charcas.'], ['Un trabajador usa botas negras.'], ['El sol evapora el agua y queda la sal.'], ['Los camiones tienen llantas grandes.'], ['Después la sal se empaca y se vende.']] }, [
            ['El mapa tiene partes: presenta, entra el agua, se seca y se vende.', { luz: [0, 1, 3, 5] }],
            ['Las botas negras no son un paso del viaje: se tachan.', { tacha: [2] }],
            ['Evaporar es que el agua se vuelve vapor y se va al aire.', { luz: [3] }],
            ['Por eso queda la sal: ese paso no puede faltar.', { luz: [3] }],
            ['Las llantas tampoco cambian la historia: se tachan.', { tacha: [4] }],
            ['Quedan cuatro líneas: el viaje completo y corto.', { luz: [0, 1, 3, 5] }],
          ], 'Un resumen del texto guarda una idea por cada parte, en orden; los detalles se tachan.'),
          tacha('**Tacha** las dos oraciones que sobran en este resumen.',
            suelto(['La lana va de la oveja a la ruana.', 'Primero se corta la lana de la oveja.', 'La tienda queda frente a la iglesia.', 'Luego se lava y se hila.', 'El perro del pastor se llama Rayo.', 'Con el hilo se teje la ruana.']), [2, 4],
            'Una de esas es un paso del camino de la lana. Busca las que no cambian nada si se quitan.', 'La tienda y el perro son detalles; las otras cuatro cuentan el camino de la lana.')],
      ],
      'El mapa lleva a la respuesta': [
        ['Paso a paso: la palabra clave',
          mira('La **palabra clave** es la más importante de la pregunta. Con ella se busca el comienzo que promete la respuesta.', { paras: [['El tren llegó al pueblo hace cien años…'], ['Para arreglar los vagones viejos, los vecinos…'], ['Hoy el mayor problema del museo del tren es…'], ['Los sábados, unos jóvenes guían a quienes…']] }, [
            ['Solo vemos cómo empieza cada párrafo. Eso orienta.', { luz: [0, 1, 2, 3] }],
            ['Pregunta: «¿Qué dificultad tiene el museo?». Clave: dificultad.', {}],
            ['Ningún comienzo dice «dificultad», pero «problema» significa casi lo mismo.', { luz: [2] }],
            ['La respuesta se busca en el párrafo 3.', { luz: [2], nota: { 2: 'dificultad' } }],
            ['Otra: «¿Quiénes muestran el museo?». Clave: muestran, o sea, guían.', {}],
            ['Los jóvenes que guían aparecen en el comienzo del párrafo 4.', { luz: [3], nota: { 3: 'quiénes guían' } }],
          ], 'Halla la palabra clave y busca el comienzo que dice lo mismo, aunque use otra palabra.'),
          margen('Solo ves cómo empieza cada párrafo. Pon al margen la pregunta que se busca en cada uno.',
            suelto(['La fiesta del pueblo nació cuando…', 'El dinero para la fiesta sale de…', 'Este año habrá una novedad:…']), ['¿Quién la paga?', '¿Qué cambia ahora?', '¿Cómo empezó?'], [2, 0, 1],
            'Esa pregunta busca otra cosa. Compara su palabra clave con el comienzo.', 'Nacer es empezar, el dinero responde quién paga y la novedad es lo que cambia.')],
        ['Paso a paso: ordenar un proceso',
          mira('Un **proceso** es una serie de pasos, en orden, para lograr algo. Los conectores de tiempo lo ordenan.', { paras: [['Para hacer queso, primero se calienta un poco la leche.'], ['Luego se le echa cuajo, que la espesa.'], ['Después se saca el suero, el líquido que sobra.'], ['Finalmente, la parte espesa se pone en un molde.']] }, [
            ['«Primero» abre el proceso: se calienta la leche.', { luz: [0], nota: { 0: 'paso 1' } }],
            ['«Luego»: se le echa cuajo y la leche se vuelve espesa.', { luz: [1], nota: { 1: 'paso 2' } }],
            ['«Después»: se saca el líquido que quedó, llamado suero.', { luz: [2], nota: { 2: 'paso 3' } }],
            ['«Finalmente» cierra: la parte espesa va al molde.', { luz: [3], nota: { 3: 'paso 4' } }],
            ['«Luego» y «después» significan lo mismo: entre ellos manda la lógica.', { luz: [1, 2] }],
            ['La lógica ayuda: no se puede llenar el molde antes de que la leche espese.', { luz: [1, 3] }],
          ], 'Ordena un proceso con «primero», «luego», «después» y «finalmente», y comprueba que tenga lógica.'),
          margen('La receta está revuelta. Pon al margen el número de cada paso.',
            suelto(['Finalmente, se sirve con limón.', 'Primero, se lava el pescado.', 'Ya salado, se fríe en aceite.', 'Luego, se le pone sal y ajo.']), ['paso 1', 'paso 2', 'paso 3', 'paso 4'], [3, 0, 2, 1],
            'Mira la palabra de tiempo con que empieza ese paso y piensa qué se hace antes de qué.', 'Primero se lava, luego se le pone sal y ajo, ya salado se fríe y finalmente se sirve.')],
      ],
      'Más difícil: las preguntas EXCEPTO': [['Paso a paso: sellar cada opción',
        mira('**Sellar** una opción es ponerle al lado el número del párrafo que la dice. La que queda sin párrafo es la respuesta.', { letras: ['1', '2', '3', 'a', 'b', 'c'], paras: [['El taller del barrio presta herramientas.'], ['Los sábados enseña a arreglar frenos.'], ['Desde este año también repara patines.'], ['Prestar herramientas'], ['Vender bicicletas nuevas'], ['Enseñar sobre frenos']] }, [
          ['La pregunta: el taller hace todo esto, EXCEPTO. Se sella cada opción.', { luz: [3, 4, 5] }],
          ['«Prestar herramientas» está en el párrafo 1.', { luz: [0, 3], sello: { 3: '1' } }],
          ['«Vender bicicletas nuevas»: búscalo en el 1, en el 2 y en el 3.', { luz: [0, 1, 2, 4] }],
          ['No aparece en ninguno. Que un taller pudiera venderlas no basta.', { luz: [4], sello: { 4: 'ninguno' } }],
          ['«Enseñar sobre frenos» está en el 2.', { luz: [1, 5], sello: { 5: '2' } }],
          ['La que quedó sin párrafo es la respuesta de la pregunta EXCEPTO.', { luz: [4] }],
        ], 'En un EXCEPTO, sella cada opción con su párrafo: la que no tiene dónde ir es la respuesta.'),
        margen('Texto: «(1) La feria vende frutas. (2) Tiene música en vivo. (3) Cierra a las dos.» Pon al margen dónde está cada opción.',
          suelto(['Se oye música en vivo', 'Hay juegos mecánicos', 'Se venden frutas', 'Termina temprano en la tarde']), ['párrafo 1', 'párrafo 2', 'párrafo 3', 'ninguno'], [1, 3, 0, 2],
          'Vuelve al texto y busca esa opción en los tres números.', 'La música está en el 2, las frutas en el 1 y el cierre en el 3; los juegos no aparecen.')]],
    },
    previo: {
      'Así lo pregunta el examen': [['Errores comunes en textos largos',
        mira('En un texto largo se falla mucho por **afán**. Mira cuatro errores y cómo evitarlos.', { paras: [['El festival de cometas empezó con cinco familias en un potrero.'], ['Hoy llegan visitantes de todo el departamento.']] }, [
          ['Error 1: leer las opciones sin saber qué pide la orden.', {}],
          ['Error 2: contestar con lo que uno cree, sin volver al párrafo.', { luz: [0] }],
          ['Error 3: si piden el 1, responder con un dato del 2.', { luz: [1], nota: { 1: 'otro párrafo' } }],
          ['Error 4: saltarse un NO o un EXCEPTO y marcar algo que sí está.', {}],
          ['Remedio: halla dónde, de qué y cuál, y vuelve a ese párrafo.', { luz: [0], nota: { 0: 'volver aquí' } }],
        ], 'Lee la orden completa, vuelve al párrafo que pide y no respondas de memoria.'),
        tacha('**Tacha** los **dos** malos hábitos al leer un texto largo.',
          suelto(['Poner una etiqueta a cada párrafo.', 'Responder de memoria sin volver al texto.', 'Fijarse en qué párrafo pide la orden.', 'Pasar por alto la palabra EXCEPTO.']), [1, 3],
          'Una de las que tachaste sí ayuda a responder bien. Busca las que hacen fallar.', 'Responder de memoria y saltarse EXCEPTO llevan al error; las otras dos ayudan.')]],
    },
    practica: {
      'Desde cero: texto largo y preguntas': ['lc-ritmo'],
      'Paso a paso: armar el mapa': ['lc-esquema'],
      'Paso a paso: la talla de un resumen': ['lc-titular'],
      'Paso a paso: resumir el texto entero': ['lc-tijera'],
      'Paso a paso: la palabra clave': ['lc-evidencia'],
      'Paso a paso: ordenar un proceso': ['lc-ordena'],
      'Paso a paso: sellar cada opción': ['lc-detective'],
    },
    cierre: 'Halla dónde, de qué y cuál; arma el mapa párrafo a párrafo, resume, sigue los pasos y sella cada opción en su lugar.',
  });
}
;
//#archivo js/explora-det-icf-lc-estructura.js
// Lecciones muy detalladas del mundo «icf-lc-estructura» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Va
// encima de «icf-lc-bases» y «icf-lc-literal»: aquí cada parte del texto se mira por el trabajo que hace, por cómo se une con
// las demás y por quién la dice, con un ejemplo resuelto despacio antes de cada ejercicio.
{
  const toca = (texto, paras, meta, pista, idea, extra = {}) => xpHaz('hoja', texto, { modo: 'toca', meta, paras, pista, ...extra }, idea);
  const tacha = (texto, paras, meta, pista, idea) => xpHaz('hoja', texto, { modo: 'tacha', meta, paras, pista }, idea);
  const margen = (texto, paras, rotulos, meta, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras, pista }, idea);
  const mira = (texto, en, momentos, idea) => xpMira('hoja', texto, en, momentos, idea);
  const suelto = l => l.map(t => [t]);   // un párrafo por frase

  // ------------------------------------------------------------------------------------------ 1 · función de cada párrafo
  xpDetalla('icf-lc-estructura-1', {
    antes: [
      ['Desde cero: tema y función',
        mira('Dos preguntas distintas: **de qué habla** una parte y **para qué está** ahí. La segunda es su función.',
          { paras: suelto(['Una llave sirve para abrir.', 'Anoche cayó un árbol sobre la vía.', 'La causa fue un viento muy fuerte.']) }, [
            ['Función es el trabajo que hace algo: para qué está.', {}],
            ['Una llave abre puertas: esa es su función.', { luz: [0] }],
            ['En un texto, cada parte también cumple un trabajo.', {}],
            ['«Cayó un árbol» cuenta un hecho.', { luz: [1], nota: { 1: 'cuenta' } }],
            ['La oración siguiente dice por qué pasó: da la causa.', { luz: [2], nota: { 2: 'da la causa' } }],
            ['Las dos tratan del mismo tema, pero hacen trabajos distintos.', { luz: [1, 2] }],
          ], 'Tema: de qué habla. Función: qué trabajo hace esa parte dentro del texto.'),
        margen('Pon al margen la función de cada oración.',
          suelto(['El parque estuvo cerrado todo el sábado.', 'La razón fue una tubería rota.', 'Ojalá no vuelva a ocurrir.']), ['expresa un deseo', 'cuenta un hecho', 'da la causa'], [1, 2, 0],
          'Una función no corresponde. ¿Narra algo, explica por qué o pide que algo pase o no pase?', 'El cierre es un hecho, la tubería rota es la causa y «ojalá» expresa un deseo.')],
    ],
    luego: {
      'El oficio de un párrafo': [
        ['Desde cero: los oficios más usados',
          mira('Hay oficios que aparecen **muy seguido**. Míralos uno por uno, cada uno con un ejemplo suelto.',
            { paras: suelto(['Propongo sembrar una huerta detrás del colegio.', 'Hay otra razón que no se ve: la pared está húmeda por dentro.', 'Antes se lavaba en el río; hoy casi todas las casas tienen lavadero.', 'Hay quien pide multas, pero sin vigilancia nadie las cobra.', 'El tapabocas sirve para frenar las gotas que salen al toser.', 'La razón más visible de la gotera es la teja rota.']) }, [
              ['Proponer es decir qué se debería hacer.', { luz: [0], nota: { 0: 'propone' } }],
              ['Una causa puede estar escondida: actúa sin que nadie la note.', { luz: [1], nota: { 1: 'causa escondida' } }],
              ['Contrastar es poner juntas dos situaciones para ver la diferencia.', { luz: [2], nota: { 2: 'contrasta' } }],
              ['Responder a otra solución es nombrarla y decir por qué no basta.', { luz: [3], nota: { 3: 'responde' } }],
              ['Explicar para qué sirve algo es decir su utilidad.', { luz: [4], nota: { 4: 'explica para qué' } }],
              ['Otras causas, en cambio, se ven a simple vista.', { luz: [5], nota: { 5: 'causa visible' } }],
              ['Un texto escoge los oficios que necesita y los pone en el orden que quiera.', {}],
            ], 'Proponer, dar causas, contrastar, responder a otro o explicar para qué: oficios muy usados.'),
          margen('Pon al margen el oficio de cada oración.',
            suelto(['Mi plan es abrir la biblioteca hasta las nueve.', 'En mi niñez llegaban cartas; hoy llegan mensajes.', 'El casco protege la cabeza en una caída.', 'Dicen que basta prohibir, pero prohibir no enseña.']),
            ['contrasta', 'explica para qué sirve', 'responde a otra idea', 'propone'], [3, 0, 1, 2],
            'Una oración hace otro trabajo. ¿Compara tiempos, dice una utilidad, contesta o plantea qué hacer?', 'El plan propone, cartas y mensajes contrastan, el casco tiene utilidad y la última responde.')],
        ['Paso a paso: un texto, párrafo por párrafo',
          mira('Ahora un texto entero sobre las cartas. En cada párrafo pregunta: **¿qué hace** frente al anterior?',
            { paras: suelto(['¿Por qué ya casi nadie escribe cartas?', 'Una carta es un mensaje en papel que viaja hasta alguien.', 'Mi tío guarda en una caja las cartas de su novia.', 'El celular entrega mensajes en segundos, y eso pesó mucho.', 'Con todo, una carta escrita a mano sigue siendo un regalo.']) }, [
              ['El primero abre con una pregunta: pone el asunto sobre la mesa.', { luz: [0], nota: { 0: 'pregunta' } }],
              ['El segundo define qué es una carta.', { luz: [1], nota: { 1: 'define' } }],
              ['El tercero muestra un caso: el tío y su caja. Da un ejemplo.', { luz: [2], nota: { 2: 'da un ejemplo' } }],
              ['El cuarto da una razón del cambio por el que preguntó el primero.', { luz: [3], nota: { 3: 'da una razón' } }],
              ['«Con todo» quiere decir «a pesar de lo anterior».', { luz: [4] }],
              ['El quinto recoge el asunto y cierra con una idea.', { luz: [4], nota: { 4: 'concluye' } }],
              ['Las primeras palabras suelen delatar el oficio.', { luz: [0, 4] }],
            ], 'Un párrafo puede preguntar, definir, dar un ejemplo, dar una razón o concluir: míralo frente al anterior.'),
          margen('Pon al margen qué hace cada párrafo sobre los murciélagos.',
            suelto(['Conviene no espantar a los murciélagos.', 'Muchos de ellos comen insectos, como zancudos.', 'Así, una noche con murciélagos puede dejar menos picaduras.']), ['da una razón', 'muestra un resultado', 'aconseja'], [2, 0, 1],
            'Mira las primeras palabras: «conviene», «así»… ¿Cuál recomienda y cuál explica por qué?', 'Primero aconseja, después da la razón y «así» muestra lo que resulta.')],
      ],
      'Las primeras palabras': [
        ['Paso a paso: ordenar con las palabras que enlazan',
          mira('Cuatro comienzos **desordenados**. Algunas palabras apuntan a algo ya dicho y por eso no pueden ir primero.',
            { letras: ['a', 'b', 'c', 'd'], paras: suelto(['Luego, la botella se lleva a un punto de recolección.', 'En muchas casas, el aceite usado se bota por el lavaplatos.', 'Para evitarlo, basta guardarlo en una botella.', 'Ese hábito termina tapando las tuberías.']) }, [
              ['«Ese hábito» apunta a algo ya contado: la d no puede abrir.', { luz: [3] }],
              ['La b no apunta a nada anterior: puede ir primero.', { luz: [1], sello: { 1: '1.º' } }],
              ['Después va la d: el hábito es botar el aceite.', { luz: [1, 3], sello: { 3: '2.º' } }],
              ['«Para evitarlo» pide un problema ya contado: tapar tuberías. La c es tercera.', { luz: [2, 3], sello: { 2: '3.º' } }],
              ['«Luego, la botella» necesita que antes se hable de una botella: va de último.', { luz: [0, 2], sello: { 0: '4.º' } }],
              ['También ordenan palabras como «primero», «segundo» y «al final».', {}],
            ], 'Lo que dice «ese», «para evitarlo» o «luego» va después de aquello a lo que apunta.'),
          toca('¿Cuál de estos comienzos **puede abrir** un texto? Los otros apuntan a algo anterior.', suelto(['Por esa razón, cerraron la vía.', 'En el pueblo de mi madre hay un puente colgante.', 'Sin embargo, nadie lo repara.']), [1],
            'Esa oración necesita algo antes: mira sus primeras palabras.', '«Por esa razón» y «sin embargo» piden algo anterior; el puente se puede presentar de una.')],
        ['Paso a paso: evocar, definir, comparar y recomendar',
          mira('También cada **oración** tiene su oficio. Cuatro muy usados: evocar, definir, comparar y recomendar.',
            { paras: suelto(['Todavía recuerdo las calles llenas de timbres de bicicleta.', 'Un timbre es una campanita que avisa que alguien llega.', 'Un timbre oxidado suena igual que una rana ronca.', 'Antes de salir, hay que probar que suene.']) }, [
              ['Evocar es traer un recuerdo: «todavía recuerdo».', { luz: [0], nota: { 0: 'evoca' } }],
              ['Definir es decir qué es algo: «es un…», «es una…».', { luz: [1], nota: { 1: 'define' } }],
              ['Comparar pone una cosa al lado de otra: «igual que», «como».', { luz: [2], nota: { 2: 'compara' } }],
              ['Recomendar dice qué conviene hacer: «hay que», «es mejor».', { luz: [3], nota: { 3: 'recomienda' } }],
              ['Para evocar sirven mucho los verbos en pasado, como «sonaba» o «jugábamos».', { luz: [0] }],
              ['La pista suele estar en una o dos palabras de la oración.', {}],
            ], 'Evocar: recordar. Definir: decir qué es. Comparar: poner al lado. Recomendar: qué conviene.'),
          margen('Pon al margen el oficio de cada oración.',
            suelto(['Un bastón es un palo que ayuda a caminar.', 'Es mejor llevar capa si el cielo se oscurece.', 'Cuando yo era niña, la lluvia olía a tierra recién regada.', 'Esa nube pesa en el cielo como una cobija mojada.']),
            ['evoca', 'define', 'compara', 'recomienda'], [1, 3, 0, 2],
            'Busca «es un», «es mejor», un recuerdo y la palabra «como».', 'El bastón se define, la capa se recomienda, la niñez se evoca y la nube se compara.')],
      ],
      'Sostener o adornar': [
        ['Paso a paso: pruebas, explicaciones y adornos',
          mira('Una idea se **sostiene** con pruebas y explicaciones. Lo que solo pinta la escena **adorna**.',
            { letras: ['·', 'a', 'b', 'c', 'd'], paras: suelto(['Leer en voz alta ayuda a los niños pequeños a aprender palabras.', 'En un salón donde leían a diario, usaban más palabras nuevas.', 'Al oír cuentos escuchan palabras que en casa casi no se dicen.', 'El libro preferido tenía la tapa roja.', 'La maestra leía sentada en un cojín.']) }, [
              ['Arriba, la idea; debajo, cuatro oraciones que la acompañan.', { luz: [0] }],
              ['La a es una prueba: un caso que muestra que la idea se cumple.', { luz: [1], nota: { 1: 'sostiene' } }],
              ['La b explica por qué leer ayuda: también sostiene.', { luz: [2], nota: { 2: 'sostiene' } }],
              ['La c: si el libro fuera azul, la idea seguiría igual. Adorna.', { luz: [3], nota: { 3: 'adorna' } }],
              ['La d cuenta dónde se sentaba: ambienta, pero no prueba nada.', { luz: [4], nota: { 4: 'adorna' } }],
              ['Ambientar es pintar la escena: colores, objetos o lugares.', { luz: [3, 4] }],
              ['Otra palabra útil: una larva es la cría de un insecto antes de ser adulta.', {}],
            ], 'Sostiene la prueba o la explicación; adorna el color, el objeto o el dato que solo ambienta.'),
          tacha('Idea: «La olla a presión ahorra gas». **Tacha** las dos oraciones que solo adornan.',
            suelto(['Esa olla cocina los fríjoles en menos tiempo.', 'La olla es de mi tía Nelly.', 'Con menos tiempo en el fogón se gasta menos gas.', 'La estufa es de color blanco.']), [1, 3],
            'Una de las que tachaste sí ayuda a probar el ahorro. Quítala y mira si la idea queda igual.', 'Cocinar rápido y gastar menos gas sostienen; la dueña y el color adornan.')],
        ['Paso a paso: la idea y su prueba',
          mira('Un párrafo suele traer una **idea** y una **prueba**. La prueba apoya, pero sola no es la idea.',
            { letras: ['·', 'a', 'b', 'c'], paras: [['El ruido que no para dificulta el estudio.', 'En un salón junto a una obra terminaron menos ejercicios que en uno callado.'], ['Un salón quedaba al lado de una obra.'], ['Con ruido es imposible aprender cualquier cosa.'], ['El ruido continuo le quita fuerza al estudio.']] }, [
              ['La primera oración afirma algo; la segunda cuenta un caso que lo demuestra.', { luz: [0, 1] }],
              ['Pregunta: ¿para qué se cuenta lo de la obra? Para probar la idea.', { luz: [1] }],
              ['La a es cierta, pero solo cuenta la escena de la prueba: detalle.', { luz: [2], nota: { 1: 'detalle' } }],
              ['La b dice «imposible» y «cualquier cosa»: promete mucho más.', { luz: [3], nota: { 2: 'dice de más' } }],
              ['La c recoge la idea que la prueba apoya, sin pasarse: es justa.', { luz: [0, 4], nota: { 3: 'justa' } }],
              ['Compara siempre cada resumen con las dos oraciones.', { luz: [0, 1] }],
            ], 'La prueba sola es un detalle; la idea justa es la que esa prueba demuestra, sin agrandarla.'),
          margen('«Las plantas necesitan luz. Una mata guardada en un clóset se puso amarilla». Pon la talla.',
            suelto(['Cualquier planta muere en un solo día sin luz.', 'La falta de luz hace daño a las plantas.', 'Una mata estuvo metida en un clóset.']), ['justa', 'se queda en un detalle', 'dice de más'], [2, 0, 1],
            'Compara cada resumen con las dos oraciones: ¿se pasa, cubre lo dicho o cuenta solo la escena?', 'El primero exagera, el segundo cubre idea y prueba y el tercero solo cuenta la escena.')],
      ],
      'Más difícil: función no es tema': [
        ['Paso a paso: la idea de otro y su respuesta',
          mira('Muchos textos presentan lo que **otros piensan** y luego le **contestan**. Hay que distinguir los movimientos.',
            { paras: suelto(['Hay quien pide cerrar de noche la cancha del barrio.', 'No obstante, cerrarla solo mudaría los partidos a la calle.', 'Mejor sería apagar los reflectores a las diez.']) }, [
              ['«Hay quien pide» presenta una idea ajena: no es la del autor.', { luz: [0], nota: { 0: 'idea de otros' } }],
              ['«No obstante» quiere decir «pero»: abre la respuesta.', { luz: [1] }],
              ['La respuesta muestra por qué esa idea no sirve.', { luz: [1], nota: { 1: 'respuesta' } }],
              ['La tercera propone qué hacer en su lugar: es la salida.', { luz: [2], nota: { 2: 'salida' } }],
              ['La respuesta contradice; la salida propone. No son lo mismo.', { luz: [1, 2] }],
              ['Si piden la respuesta, busca la oración que choca con la idea ajena.', { luz: [0, 1] }],
            ], 'Idea ajena, respuesta y salida: la respuesta contradice y suele abrirse con «pero» o «no obstante».'),
          toca('Subraya la oración que **responde** a quienes quieren talar el samán, un árbol enorme.',
            suelto(['Unos vecinos quieren talar el samán de la plaza.', 'Dicen que sus ramas tocan los cables.', 'Olvidan que ese árbol da la única sombra del mercado.', 'Bastaría podar esas ramas.']), [2],
            'Esa oración presenta el pedido, su motivo o la salida. Busca la que les contradice.', '«Olvidan que» contesta el pedido: el árbol hace falta. La poda es la salida.')],
        ['Paso a paso: escrito, deducido o inventado',
          mira('Ya conoces los **tres escalones**. Ahora con una palabra que ayuda a deducir: **«solo»**.',
            { letras: ['1', '2', 'a', 'b', 'c'], paras: suelto(['Solo los socios reciben libros prestados.', 'Ayer a Yenny le prestaron una novela.', 'Para recibir un préstamo hay que ser socio.', 'Yenny es socia.', 'A Yenny le encantó la novela.']) }, [
              ['«Solo los socios» cierra la puerta a los demás.', { luz: [0] }],
              ['La a repite la oración 1 con otras palabras: lo dice.', { luz: [0, 2], sello: { 2: 'lo dice' } }],
              ['La b junta las dos: si le prestaron un libro, tiene que ser socia.', { luz: [0, 1, 3], sello: { 3: 'se deduce' } }],
              ['La c habla de gustos: ninguna oración cuenta qué sintió.', { luz: [4], sello: { 4: 'inventada' } }],
              ['Pregunta: si lo escrito es cierto, ¿esto tiene que serlo?', {}],
            ], 'Lo dice: está escrito. Se deduce: lo escrito obliga a aceptarlo. Lo demás se inventa.'),
          margen('«Todos los buses de la ruta 3 son verdes. El de las seis es de la ruta 3». Pon el escalón.',
            suelto(['El bus de las seis lleva mucha gente.', 'El bus de las seis es verde.', 'Los buses de la ruta 3 son verdes.']), ['lo dice', 'se deduce', 'inventada'], [2, 1, 0],
            'Una frase está en otro escalón. ¿Se puede señalar, sale de juntar las dos o nada la apoya?', 'Lo de la gente no aparece, el color del de las seis se deduce y el de la ruta está escrito.')],
      ],
    },
    previo: {
      'Así lo pregunta el examen': [['Errores comunes con las funciones',
        mira('Tres **errores**: decir el tema en vez de la función, fiarse de una palabra o guiarse solo por el puesto.',
          { paras: suelto(['Como llovió, el partido se aplazó.', 'El campo quedó como una laguna.', 'La entrada cuesta dos mil pesos.']) }, [
            ['Error 1: contestar de qué habla («el partido») en lugar de qué hace.', { luz: [0] }],
            ['Error 2: fiarse de una palabra. Aquí «como» da la causa.', { luz: [0], nota: { 0: 'causa' } }],
            ['Aquí la misma palabra compara el campo con una laguna.', { luz: [1], nota: { 1: 'compara' } }],
            ['Error 3: creer que la última siempre concluye. Esta solo da un dato.', { luz: [2], nota: { 2: 'dato' } }],
            ['Mira qué hace cada oración frente a las otras.', { luz: [0, 1, 2] }],
          ], 'No confundas función con tema, ni te guíes por una sola palabra o por el puesto de la oración.'),
        toca('Subraya la oración en la que «como» **compara**. Un turpial es un pájaro cantor.',
          suelto(['Como no había bus, fuimos a pie.', 'La abuela canta como un turpial.', 'Como es festivo, no hay clase.']), [1],
          'En esa, «como» se puede cambiar por «porque». Busca la que pone dos cosas lado a lado.', 'La abuela y el turpial se ponen lado a lado; en las otras «como» da la causa.')]],
    },
    practica: {
      'Desde cero: tema y función': ['lc-ritmo'],
      'Paso a paso: un texto, párrafo por párrafo': ['lc-esquema'],
      'Paso a paso: ordenar con las palabras que enlazan': ['lc-ordena'],
      'Paso a paso: pruebas, explicaciones y adornos': ['lc-tijera'],
      'Paso a paso: la idea y su prueba': ['lc-evidencia'],
      'Más difícil: función no es tema': ['lc-detective'],
      'Paso a paso: la idea de otro y su respuesta': ['lc-voces'],
    },
    cierre: 'Pregunta qué hace cada parte: si presenta, explica, prueba, adorna, responde o propone, y mira sus primeras palabras.',
  });

  // ------------------------------------------------------------------------------------------ 2 · conectores y relaciones
  xpDetalla('icf-lc-estructura-2', {
    antes: [
      ['Desde cero: dos ideas y su relación',
        mira('Una **relación** es la forma en que se juntan dos ideas. La palabra que las junta se llama **conector**.',
          { paras: [['Compré pan', 'y', 'compré leche.'], ['No compré huevos', 'porque', 'no había.'], ['Había arepas,', 'así que', 'desayuné bien.'], ['Quería café,', 'pero', 'se acabó.']] }, [
            ['«Y» suma: hubo una compra y también otra.', { luz: [0, 1, 2], nota: { 0: 'suma' } }],
            ['«Porque» trae la causa: la razón de no comprar.', { luz: [3, 4, 5], nota: { 1: 'causa' } }],
            ['«Así que» trae el resultado de que hubiera arepas.', { luz: [6, 7, 8], nota: { 2: 'resultado' } }],
            ['«Pero» opone: lo que quería no se pudo.', { luz: [9, 10, 11], nota: { 3: 'oposición' } }],
            ['«Pues» y «ya que» hacen el mismo trabajo que «porque».', { luz: [4] }],
            ['Si cambias el conector, cambias la relación entre las ideas.', {}],
          ], 'Dos ideas pueden sumarse, oponerse o ser causa y resultado; el conector muestra cuál es.'),
        margen('Pon al margen la relación que hay en cada oración.',
          suelto(['Quiso nadar, pero el agua estaba helada.', 'Barrió la sala y regó las matas.', 'Madrugó, pues tenía cita.', 'Olvidó la llave; por eso esperó afuera.']), ['suma', 'causa', 'resultado', 'oposición'], [3, 0, 1, 2],
          'Busca el conector de cada una y piensa qué parte explica, resulta, se agrega o choca.', '«Pero» opone, «y» suma, «pues» da la causa y «por eso» trae el resultado.')],
    ],
    luego: {
      'Oponer y limitar': [
        ['Paso a paso: chocar no es borrar',
          mira('No toda oposición **borra** lo anterior. A veces solo le pone un **límite**: sí, pero hasta cierto punto.',
            { paras: suelto(['La nueva ruta es más rápida.', 'Ahora bien, solo pasa dos veces al día.', 'No obstante, muchos la prefieren.', 'Aunque queda lejos, vamos a pie.']) }, [
              ['Primera idea: la ruta nueva es rápida.', { luz: [0] }],
              ['«Ahora bien» lo acepta y agrega un tope: pasa poco.', { luz: [1], nota: { 1: 'limita' } }],
              ['«No obstante» quiere decir «pero»: a pesar del tope, la prefieren.', { luz: [2], nota: { 2: 'opone' } }],
              ['«Aunque» trae un obstáculo que no alcanza a detener la acción.', { luz: [3], nota: { 3: 'obstáculo' } }],
              ['La distancia estorba, pero igual van caminando.', { luz: [3] }],
              ['Limitar no es negar: la ruta sigue siendo rápida.', { luz: [0, 1] }],
            ], '«Ahora bien» limita; «no obstante» y «pero» oponen; «aunque» trae un obstáculo que no detiene.'),
          toca('Subraya la opción que **acepta** lo primero y le pone un **límite**.',
            suelto(['La aplicación es gratis. Por eso muchos la usan.', 'La aplicación es gratis. Ahora bien, gasta muchos datos.', 'La aplicación es gratis. Además, es fácil.']), [1],
            'Ese conector trae un resultado o suma una ventaja. Busca el que pone un «pero» suave.', '«Ahora bien» acepta que es gratis y pone un tope: gasta datos.')],
      ],
      'Causa y consecuencia': [
        ['Paso a paso: primero la relación, luego la ficha',
          mira('Para llenar un hueco, primero **nombra la relación** y solo después busca el conector que la haga.',
            { letras: ['1', '2', '3'], paras: [['Llevaba paraguas;', '___', 'llegó empapado.'], ['No fue a la fiesta,', '___', 'tenía fiebre.'], ['Se acabó el arroz,', '___', 'hicimos pasta.']] }, [
              ['Llevar paraguas y llegar empapado chocan: va «aun así», que opone.', { luz: [0, 2], sello: { 1: 'aun así' } }],
              ['La fiebre explica por qué no fue: va «pues», que da la razón.', { luz: [3, 5], sello: { 4: 'pues' } }],
              ['Sin arroz, el resultado fue pasta: va «así que».', { luz: [6, 8], sello: { 7: 'así que' } }],
              ['«Es decir» solo sirve si lo segundo repite lo primero con otras palabras.', {}],
              ['«Por ejemplo» solo sirve si lo segundo es un caso de lo primero.', {}],
              ['Lee la oración completa con el conector puesto y mira si tiene lógica.', { luz: [0, 1, 2] }],
              ['Palabra para lo que viene: el trueque es cambiar unas cosas por otras, sin dinero.', {}],
            ], 'Nombra la relación (choque, razón o resultado) y solo después busca el conector de esa familia.'),
          margen('Pon al margen el conector que completa cada oración.',
            suelto(['La olla estaba rota; ___, compramos otra.', 'No salimos, ___ el sol quemaba demasiado.', 'Tenía sueño; ___, siguió leyendo.']), ['aun así', 'por lo tanto', 'ya que'], [1, 2, 0],
            'Tapa los conectores y di qué pasa entre las dos partes: choque, razón o resultado.', 'Comprar otra resulta de la rotura, el sol es la razón y seguir leyendo choca con el sueño.')],
      ],
      'Sumar, ejemplificar, recoger': [
        ['Paso a paso: las familias, con más palabras',
          mira('Tres **familias**: los que **oponen o limitan**, los que **suman** y los de **causa o resultado**.',
            { paras: suelto(['Asimismo, abrieron un comedor.', 'Debido a la lluvia, se aplazó el desfile.', 'En cambio, mi hermana prefiere el té.', 'De modo que todos volvieron temprano.', 'Aunque era caro, lo compró.']) }, [
              ['«Asimismo» quiere decir «también»: suma.', { luz: [0], nota: { 0: 'suma' } }],
              ['«Debido a» presenta la causa: la lluvia.', { luz: [1], nota: { 1: 'causa' } }],
              ['«En cambio» marca una diferencia: opone.', { luz: [2], nota: { 2: 'opone' } }],
              ['«De modo que» trae un resultado.', { luz: [3], nota: { 3: 'resultado' } }],
              ['«Aunque» pone un tope que no impidió la compra.', { luz: [4], nota: { 4: 'limita' } }],
              ['Causa y resultado van en la misma familia: son las dos caras de un hecho.', { luz: [1, 3] }],
              ['Prueba: cambia el conector por otro de su familia; si todo sigue igual, acertaste.', {}],
            ], 'Opone o limita: pero, aunque, en cambio. Suma: además, asimismo. Causa o resultado: porque, así que.'),
          margen('Pon al margen la familia del conector de cada oración.',
            suelto(['Aunque llovía, nadie se fue.', 'Además, trajeron música.', 'Debido a eso, la fiesta duró más.']), ['suma', 'opone o limita', 'causa o resultado'], [1, 0, 2],
            'Busca el conector de cada una y recuerda a qué familia pertenece.', '«Aunque» limita, «además» suma y «debido a eso» une causa y resultado.')],
        ['Paso a paso: la cadena de causas',
          mira('En una **cadena de causas** cada hecho empuja al siguiente. Pregunta: ¿qué tuvo que pasar antes?',
            { letras: ['a', 'b', 'c', 'd'], paras: suelto(['La tienda no tuvo queso fresco.', 'La nevera dejó de enfriar.', 'Se fue la luz en la vereda.', 'La leche se dañó.']) }, [
              ['Cuatro hechos en desorden. Se arma la cadena preguntando por el antes.', { luz: [0, 1, 2, 3] }],
              ['Que se fuera la luz no resulta de otro hecho de la lista: va primero.', { luz: [2], sello: { 2: '1.º' } }],
              ['Sin luz, la nevera no enfría: segundo.', { luz: [1], sello: { 1: '2.º' } }],
              ['Sin frío, la leche se daña: tercero.', { luz: [3], sello: { 3: '3.º' } }],
              ['Sin leche buena, no hay queso fresco: cuarto.', { luz: [0], sello: { 0: '4.º' } }],
              ['Que algo pase antes no basta: tiene que haber provocado lo que sigue.', {}],
            ], 'Pregunta a cada hecho qué lo provocó: la causa va siempre antes de su resultado.'),
          margen('Pon el puesto de cada hecho en la cadena.',
            suelto(['El río creció mucho.', 'Los niños no pudieron ir a la escuela.', 'Llovió toda la noche en la montaña.', 'El agua tapó el puente.']), ['1.º', '2.º', '3.º', '4.º'], [1, 3, 0, 2],
            'Busca el hecho que no necesita a ningún otro y sigue desde ahí.', 'Lluvia, río crecido, puente tapado y niños sin escuela: cada uno empuja al siguiente.')],
        ['Paso a paso: seguir a las palabras cortas',
          mira('Un **pronombre** es una palabra corta que reemplaza un nombre: **lo, la, las, les**. Hay que saber a quién apunta.',
            { paras: [['Los pescadores', 'remiendan', 'las redes', 'y después las cuelgan.', 'Un turista', 'les compra', 'un sombrero', 'y lo guarda.']] }, [
              ['«Las cuelgan»: femenino y plural. Se cuelgan las redes.', { luz: [2, 3], sello: { 3: 'las redes' } }],
              ['«Les compra»: ¿a quiénes? A los pescadores.', { luz: [0, 5], sello: { 5: 'pescadores' } }],
              ['«Lo guarda»: masculino y uno solo. ¿Qué cosa? El sombrero.', { luz: [6, 7], sello: { 7: 'el sombrero' } }],
              ['«Lo» no es el turista: él es quien guarda.', { luz: [4, 7] }],
              ['Prueba: «el turista guarda el sombrero». Tiene sentido.', { luz: [4, 6] }],
              ['Mira género, número y sentido, en ese orden.', {}],
            ], 'Para hallar a qué apunta lo, la, las o les: género, número y probar el nombre en su lugar.'),
          toca('«Mi tía sembró cilantro junto a las flores. Ella lo riega cada tarde». Subraya a qué apunta **«lo»**.',
            [['Mi tía', 'sembró', 'cilantro', 'junto a las flores.', 'Ella lo riega', 'cada tarde.']], [2],
            '«Lo» es masculino y uno solo. Mira cuál de los nombres es así.', '«Lo» es masculino y singular: apunta al cilantro, no a las flores.', { quietos: [1, 4, 5] })],
      ],
      'Más difícil: mismas palabras, otra relación': [
        ['Paso a paso: los signos que ordenan ideas',
          mira('Los signos también **relacionan**: el punto y coma, los dos puntos, la coma y el punto.',
            { paras: suelto(['En la mañana cocina mi papá; en la noche cocina mi mamá.', 'El bolso lleva tres cosas: llaves, agua y un libro.']) }, [
              ['El punto y coma ; separa dos ideas completas y emparentadas.', { luz: [0] }],
              ['Aquí van lado a lado: quién cocina en la mañana y quién en la noche.', { luz: [0], nota: { 0: 'ideas paralelas' } }],
              ['Ideas paralelas: dos partes que se parecen en su forma.', { luz: [0] }],
              ['Los dos puntos : anuncian lo que viene.', { luz: [1], nota: { 1: 'anuncia' } }],
              ['«Tres cosas» promete algo y, tras los dos puntos, aparece.', { luz: [1] }],
              ['La coma separa cada cosa de la lista y el punto cierra.', { luz: [1] }],
            ], 'Punto y coma: separa ideas paralelas. Dos puntos: anuncian. Coma: separa elementos. Punto: cierra.'),
          margen('Pon al margen qué hace el signo principal de cada oración.',
            suelto(['Traigan una sola cosa: pegante.', 'Compré arroz, panela y sal.', 'Ana estudia música; Beto practica danza.']), ['separa ideas paralelas', 'anuncia algo', 'separa una lista'], [1, 2, 0],
            'Mira cuál signo tiene cada una: dos puntos, comas o punto y coma.', 'Los dos puntos anuncian, las comas separan la lista y el punto y coma separa dos ideas.')],
        ['Paso a paso: EXCEPTO cuando el texto lo niega',
          mira('En una pregunta **EXCEPTO**, a veces la palabra sí aparece, pero el texto dice que **eso no pasa**.',
            { letras: ['1', '2', '3', 'a', 'b', 'c'], paras: suelto(['El nuevo salón sirve para entrenar después de clase.', 'Allí también se reúne el grupo de danza.', 'Antes prestaban bicicletas, pero ese servicio se suspendió.', 'Hacer ejercicio al salir de clase', 'Juntar a los bailarines', 'Pedir una bicicleta prestada']) }, [
              ['El salón sirve hoy para todo esto, excepto una cosa.', { luz: [3, 4, 5] }],
              ['La a está en el 1 con otras palabras: se ata.', { luz: [0, 3], sello: { 3: '1' } }],
              ['La b está en el 2: bailarines es el grupo de danza.', { luz: [1, 4], sello: { 4: '2' } }],
              ['Las bicicletas aparecen en el 3, pero el servicio se suspendió.', { luz: [2, 5] }],
              ['Suspender es dejar de hacer: hoy ya no las prestan.', { luz: [2] }],
              ['La c es la respuesta: se nombra, pero el texto la niega.', { luz: [5], sello: { 5: 'respuesta' } }],
            ], 'Que la palabra aparezca no basta: revisa si el texto la afirma, la niega o dice que ya no pasa.'),
          toca('«El puesto de salud vacuna y atiende urgencias leves. Ya no hace exámenes de sangre». Hoy hace todo, **EXCEPTO**…',
            suelto(['Vacunar', 'Hacer exámenes de sangre', 'Atender urgencias leves']), [1],
            'Esa sí la hace hoy. Busca la que el texto da por terminada.', '«Ya no hace exámenes»: aparece en el texto, pero negada.')],
        ['Paso a paso: ni más ni menos',
          mira('El **alcance** es hasta dónde llega una afirmación. Hay que ajustarlo a lo que el texto dice.',
            { paras: suelto(['El comité cambia las reglas del torneo cada año.', 'El torneo comenzó hace sesenta años.', 'Las inscripciones ayudan con los gastos, pero no los cubren todos.']) }, [
              ['«Cambia cada año» no es «nunca cambia» ni «cambia cada día».', { luz: [0] }],
              ['«Hace sesenta años» es viejo, pero no milenario, o sea, de miles de años.', { luz: [1] }],
              ['Reciente es de hace poco; la Colonia fue hace siglos, cuando mandaba España.', { luz: [1] }],
              ['«Ayudan, pero no cubren todos» no es «pagan todo» ni «no sirven».', { luz: [2] }],
              ['Reemplazar es quitar algo y poner otra cosa en su lugar.', {}],
              ['Complementar es sumar lo que falta, sin quitar lo que había.', {}],
              ['Compara siempre el verbo y las palabras de medida con las del texto.', { luz: [0, 1, 2] }],
            ], 'Ajusta fuerza, tiempo y medida a lo que dice el texto: ni lo agrandes ni lo achiques.'),
          toca('«Casi todos los puestos abren el domingo». Subraya la frase que dice **lo mismo**.',
            suelto(['Todos los puestos abren el domingo, sin excepción.', 'Solo uno que otro puesto deja de abrir el domingo.', 'Ningún puesto abre el domingo.', 'Muy pocos puestos abren el domingo.']), [1],
            'Esa frase agranda o achica lo dicho. «Casi todos» deja algunos por fuera.', '«Casi todos» quiere decir que apenas unos pocos no abren.')],
      ],
    },
    previo: {
      'Así lo pregunta el examen': [['Errores comunes con los conectores',
        mira('Tres **tropiezos**: elegir por parecido, voltear la causa con el resultado y no leer la oración completa.',
          { paras: suelto(['Perdió el bus; por el contrario, llegó tarde.', 'Perdió el bus; por lo tanto, llegó tarde.', 'Las calles se mojaron porque llovió.', 'Llovió porque las calles se mojaron.']) }, [
            ['«Por el contrario» y «por lo tanto» se parecen, pero hacen otra cosa.', { luz: [0, 1] }],
            ['La primera está mal: llegar tarde no es lo contrario de perder el bus.', { luz: [0], nota: { 0: 'mal' } }],
            ['La segunda sí sirve: llegar tarde resulta de perderlo.', { luz: [1], nota: { 1: 'bien' } }],
            ['Después de «porque» va la causa: la lluvia moja las calles.', { luz: [2], nota: { 2: 'bien' } }],
            ['Al voltearlo, diría que las calles hicieron llover: absurdo.', { luz: [3], nota: { 3: 'volteada' } }],
            ['Di en voz baja qué provocó qué antes de elegir.', {}],
          ], 'No elijas por parecido: nombra la relación y comprueba cuál hecho causó cuál.'),
        tacha('**Tacha** las dos oraciones que usan mal el conector.',
          suelto(['Hacía calor; por lo tanto, abrimos las ventanas.', 'Abrimos las ventanas; por eso hacía calor.', 'Hacía calor, pues el sol pegaba fuerte.', 'Hacía calor; es decir, nos fuimos a dormir.']), [1, 3],
          'Una de las que tachaste tiene sentido. Pregunta en cada una qué causó qué.', 'Abrir ventanas no calienta, y acostarse no repite que hacía calor.')]],
    },
    practica: {
      'Desde cero: qué es un conector': ['lc-ritmo'],
      'Oponer y limitar': ['lc-lupa'],
      'Paso a paso: chocar no es borrar': ['lc-evidencia'],
      'Causa y consecuencia': ['lc-vineta'],
      'Paso a paso: primero la relación, luego la ficha': ['lc-puente'],
      'Paso a paso: la cadena de causas': ['lc-ordena'],
      'Paso a paso: EXCEPTO cuando el texto lo niega': ['lc-detective'],
    },
    cierre: 'Nombra la relación, ordena causa y resultado, sigue cada pronombre y no dejes que una frase crezca ni se encoja.',
  });

  // ----------------------------------------------------------------------------------------------------- 3 · voces del texto
  xpDetalla('icf-lc-estructura-3', {
    antes: [
      ['Desde cero: quién cuenta y quién habla',
        mira('Una **crónica** es el relato de hechos reales contado por alguien que suele haberlos visto: el **cronista**.',
          { paras: suelto(['Llegué a la feria cuando apenas abrían.', '«Hoy vendemos desde temprano», dijo un artesano.', 'Los turistas aparecieron hacia las once.']) }, [
            ['La voz que va contando el relato se llama narrador.', { luz: [0, 2] }],
            ['«Llegué» está en primera persona: quien cuenta habla de sí.', { luz: [0], nota: { 0: 'primera persona' } }],
            ['Palabras como yo, me, mi o llegué son marcas de primera persona.', { luz: [0] }],
            ['Entre comillas suena otra voz: la del artesano.', { luz: [1], nota: { 1: 'otra voz' } }],
            ['«Los turistas aparecieron» habla de otros, pero lo cuenta el narrador.', { luz: [2], nota: { 2: 'narrador' } }],
            ['Una emisora es una estación de radio, y el locutor es quien habla al aire.', {}],
          ], 'El cronista cuenta; la primera persona lo delata; las comillas dejan oír a otros.'),
        toca('Subraya la oración escrita en **primera persona**.', suelto(['El mercado abre a las seis.', 'Caminé entre los puestos con hambre.', 'Un niño vendía limones.']), [1],
          'En esa oración quien cuenta no habla de sí. Busca un verbo hecho por «yo».', '«Caminé» es algo que hace quien cuenta: primera persona.')],
    ],
    luego: {
      '¿Quién habla?': [
        ['Paso a paso: pintar cada voz',
          mira('Para saber de quién es una idea, busca su **marca**: comillas, «según», un verbo de decir o la primera persona.',
            { paras: suelto(['Volví al pueblo en plena fiesta.', '«Aquí bailamos hasta el amanecer», cuenta Yesid.', 'Algunos visitantes la llaman un ruido sin fin.', 'Según la policía, no hubo peleas.', 'Creo que la gente se acuesta feliz.']) }, [
              ['«Volví» es primera persona: habla quien cuenta.', { luz: [0], nota: { 0: 'cronista' } }],
              ['Las comillas y «cuenta Yesid» le dan la frase a Yesid.', { luz: [1], nota: { 1: 'Yesid' } }],
              ['«Algunos visitantes la llaman»: esa opinión es de ellos.', { luz: [2], nota: { 2: 'visitantes' } }],
              ['«Según la policía» le entrega la idea a la policía.', { luz: [3], nota: { 3: 'policía' } }],
              ['«Creo que» devuelve la voz a quien escribe.', { luz: [4], nota: { 4: 'cronista' } }],
              ['Una pregunta puede repetir la idea con otras palabras.', {}],
              ['Entonces busca la oración original y mira qué marca tiene.', {}],
            ], 'Comillas, «según», «llaman», «cuenta» o «creo» dicen quién sostiene cada idea.'),
          margen('Pon al margen quién sostiene cada idea.',
            suelto(['Los comerciantes consideran la fiesta una bendición.', '«Yo toco el tambor desde niña», dice Mayra.', 'Salí antes de que acabara el baile.']), ['quien escribe', 'Mayra', 'los comerciantes'], [2, 1, 0],
            'Busca quiénes «consideran», quién habla entre comillas y quién usa la primera persona.', 'La bendición es de los comerciantes, el tambor lo dice Mayra y «salí» es de quien escribe.')],
      ],
      'Directa o indirecta': [
        ['Paso a paso: comillas o palabras contadas',
          mira('**Citar** es traer lo que otro dijo. Se puede copiar **tal cual** o **contarlo** con palabras propias.',
            { paras: suelto(['El portero avisó: «Cerramos a las nueve».', 'El portero avisó que cerraban a las nueve.', 'Según el portero, ya no hay boletas.', '«No queda ni una», repitió.']) }, [
              ['Primera: sus palabras exactas, entre comillas. Cita directa.', { luz: [0], nota: { 0: 'directa' } }],
              ['Segunda: lo cuenta quien escribe, con «que». Indirecta.', { luz: [1], nota: { 1: 'indirecta' } }],
              ['Fíjate: «cerramos» se volvió «cerraban».', { luz: [0, 1] }],
              ['Tercera: «según» también cuenta sin copiar. Indirecta.', { luz: [2], nota: { 2: 'indirecta' } }],
              ['Cuarta: hay comillas y palabras tal cual. Directa.', { luz: [3], nota: { 3: 'directa' } }],
              ['No mires quién habla: mira si copian sus palabras.', {}],
            ], 'Directa: comillas y palabras exactas. Indirecta: «que» o «según», contado sin copiar.'),
          toca('Subraya **las dos** citas directas.',
            suelto(['La vendedora aseguró que el queso era del día.', '«Llévelo, está fresco», insistió.', 'Según un cliente, el precio subió.', '«Mañana traigo más», prometió ella.']), [1, 3],
            'Una de las marcadas cuenta lo dicho sin copiarlo. Busca las comillas.', 'Solo las que van entre comillas copian las palabras exactas.')],
      ],
      'Voces que no coinciden': [
        ['Paso a paso: traducir una imagen',
          mira('A veces una voz opina con una **imagen**. Hay que traducirla a una frase sencilla.',
            { paras: suelto(['Los tenderos llaman al parque nuevo un imán de clientes.', 'Una vecina dice que es el pulmón del barrio.', 'El constructor asegura que fue su obra más difícil.', 'Un niño dice que ese parque es su segunda casa.']) }, [
              ['Cuatro personas miran el mismo parque y escogen palabras distintas.', { luz: [0, 1, 2, 3] }],
              ['Un imán atrae: los tenderos creen que traerá gente a comprar.', { luz: [0], nota: { 0: 'atrae gente' } }],
              ['Con el pulmón se respira: para la vecina, el parque da aire limpio.', { luz: [1], nota: { 1: 'da aire' } }],
              ['El constructor habla de su esfuerzo.', { luz: [2], nota: { 2: 'costó mucho' } }],
              ['El niño habla de cariño: allí se siente a gusto y vuelve mucho.', { luz: [3], nota: { 3: 'le tiene cariño' } }],
              ['Para atar una frase, busca quién usó palabras que digan lo mismo.', {}],
            ], 'Traduce cada imagen a una frase sencilla y busca en el texto quién la usó.'),
          margen('Tres voces hablan del puente nuevo. Pon al margen qué quiere decir cada una.',
            suelto(['El alcalde lo llama la puerta del progreso.', 'Un lanchero dice que le quitó el pan.', 'Una maestra dice que acortó las distancias.']), ['perdió su trabajo', 'ahora se llega antes', 'traerá mejoras'], [2, 0, 1],
            'Traduce cada imagen: ¿qué se abre con una puerta?, ¿qué es quedarse sin pan?', 'La puerta anuncia mejoras, quitar el pan es dejar sin trabajo y acortar es llegar antes.')],
        ['Paso a paso: buscar en una crónica',
          mira('Para saber **dónde buscar**, une la palabra clave de la pregunta con un comienzo que diga **lo mismo**.',
            { paras: suelto(['Llegué al taller de tambores antes de que abriera…', 'Eusebio aprendió el oficio de su abuelo…', 'El cuero se pone al sol durante varios días…', 'Le pregunto por las fábricas de la ciudad y frunce el ceño…']) }, [
              ['Son comienzos de una crónica sobre un hombre que hace tambores.', { luz: [0, 1, 2, 3] }],
              ['¿Quién le enseñó? «Aprendió de su abuelo» lo promete.', { luz: [1], sello: { 1: '¿quién enseñó?' } }],
              ['¿Cómo se prepara el material? El material es el cuero.', { luz: [2], sello: { 2: '¿cómo?' } }],
              ['¿Qué piensa de la competencia? Competencia son otros que venden lo mismo.', { luz: [3] }],
              ['Aquí la competencia son las fábricas: el cuarto lo promete.', { luz: [3], sello: { 3: '¿qué piensa?' } }],
              ['Fruncir el ceño es arrugar la frente: una señal de molestia.', { luz: [3] }],
            ], 'La pregunta y el comienzo pueden usar palabras distintas: busca la pareja que significa lo mismo.'),
          toca('¿Dónde buscarías **cuánto cuesta** un tambor?', suelto(['El primer tambor lo hizo a los doce…', 'Los precios dependen del tamaño…', 'Su hija toca en una banda…']), [1],
            'Ese comienzo promete otra cosa. Busca el que habla de dinero.', '«Los precios» es lo que cuesta: ahí está la respuesta.')],
      ],
      'Más difícil: para qué se cita a alguien': [
        ['Paso a paso: a quién apunta cada palabra',
          mira('En una crónica, **él, ella, lo** y **la** evitan repetir nombres. Hay que seguirlos con cuidado.',
            { paras: [['Un periodista', 'entrevistó', 'a las cocineras.', 'Ellas', 'le mostraron', 'el fogón.', 'Entonces', 'él', 'lo fotografió.']] }, [
              ['«Ellas» es femenino y plural: las cocineras.', { luz: [2, 3], sello: { 3: 'cocineras' } }],
              ['«Él» es masculino y uno solo. Candidatos: el periodista y el fogón.', { luz: [0, 5, 7] }],
              ['Un fogón no toma fotos: «él» es el periodista.', { luz: [0, 7], sello: { 7: 'periodista' } }],
              ['«Lo fotografió»: ¿qué cosa? El fogón que acaban de mostrarle.', { luz: [5, 8], sello: { 8: 'el fogón' } }],
              ['Lee con los nombres puestos: el periodista fotografió el fogón.', { luz: [0, 5] }],
              ['Si dos nombres coinciden, manda el sentido.', {}],
            ], 'Si dos nombres coinciden en género y número, decide el sentido: ¿quién puede hacer eso?'),
          toca('«La alcaldesa visitó el vivero con su perro. Este olfateó cada maceta». Subraya a quién apunta **«Este»**.',
            [['La alcaldesa', 'visitó', 'el vivero', 'con su perro.', 'Este olfateó', 'cada maceta.']], [3],
            'Piensa cuál de los nombres masculinos puede olfatear.', 'El vivero no huele nada: quien olfatea es el perro.', { quietos: [1, 4, 5] })],
        ['Paso a paso: deducir cómo es alguien',
          mira('A veces el texto no dice **cómo es** una persona, pero lo **muestra** con lo que hace.',
            { letras: ['1', '2', 'a', 'b', 'c'], paras: suelto(['Hernán, el frutero, devuelve el cambio completo aunque nadie lo cuente.', 'Una vez corrió dos cuadras para entregar una billetera olvidada.', 'Hernán entregó una billetera.', 'Hernán es honrado.', 'Hernán tiene mucho dinero.']) }, [
              ['Dos oraciones cuentan acciones; ninguna lo califica.', { luz: [0, 1] }],
              ['La a repite una acción escrita: lo dice.', { luz: [1, 2], sello: { 2: 'lo dice' } }],
              ['Honrado es quien no se queda con lo ajeno.', { luz: [3] }],
              ['Sus dos acciones muestran eso: la b se deduce.', { luz: [0, 1, 3], sello: { 3: 'se deduce' } }],
              ['La c habla de su dinero: ninguna acción lo muestra.', { luz: [4], sello: { 4: 'inventada' } }],
              ['Presumir es darse aires: contar lo propio para lucirse.', {}],
            ], 'Una actitud se deduce de lo que la persona hace o dice; sin acciones que la apoyen, se inventa.'),
          margen('«Leo casi nunca habla en clase. Si le preguntan, se pone rojo». Pon a cada frase su escalón.',
            suelto(['Leo tiene un perro.', 'Leo casi no habla en clase.', 'A Leo le da pena hablar.']), ['lo dice', 'se deduce', 'inventada'], [2, 0, 1],
            'Una frase está en otro escalón. ¿Está escrita, la muestran sus gestos o nada la apoya?', 'El silencio está escrito, la pena se deduce del rubor y el perro no aparece.')],
        ['Paso a paso: la línea del tiempo de una crónica',
          mira('Una crónica avanza en el tiempo. Las **marcas de hora y de momento** dicen cuándo ocurre cada cosa.',
            { paras: suelto(['Entré al colegio cuando aún barrían el patio.', 'Un profesor me saludó mientras abría su salón.', 'A las diez sonó el timbre del recreo.', 'Me fui cuando ya apagaban las luces.']) }, [
              ['«Cuando aún barrían» es al comienzo, apenas llega.', { luz: [0], sello: { 0: 'antes' } }],
              ['El saludo pasa al abrir el salón: todavía es temprano.', { luz: [1], sello: { 1: 'antes' } }],
              ['«A las diez» es una hora exacta: el momento del recreo.', { luz: [2], sello: { 2: 'recreo' } }],
              ['«Me fui» y las luces apagadas marcan el final.', { luz: [3], sello: { 3: 'salida' } }],
              ['Si un hecho no tiene hora, mira entre cuáles aparece contado.', { luz: [1] }],
              ['Palabras útiles: antes, mientras, luego, al salir.', {}],
            ], 'Las horas, la luz y palabras como antes, mientras o al salir ubican cada hecho.'),
          margen('Pon al margen en qué momento de la tarde ocurre cada hecho.',
            suelto(['Al despedirme, ya había oscurecido.', 'Apenas llegué, el entrenador me saludó.', 'En punto de las tres comenzó el partido.']), ['al llegar', 'a las tres', 'al irse'], [2, 0, 1],
            'Busca las marcas: «apenas llegué», una hora o «al despedirme».', 'Despedirse es al irse, el saludo es al llegar y el partido empieza a las tres.')],
      ],
    },
    previo: {
      'Así lo pregunta el examen': [['Errores comunes con las voces',
        mira('Tres **errores**: darle al autor la idea de otro, creer que citar es apoyar y tomar un «según» como verdad probada.',
          { paras: suelto(['«Los jóvenes ya no leen», se queja un librero.', 'Sin embargo, esta semana vi fila para el club de lectura.', 'Según una encuesta del colegio, la mitad pide más libros.']) }, [
            ['Error 1: creer que la queja es del autor. Es del librero.', { luz: [0], nota: { 0: 'librero' } }],
            ['Error 2: pensar que citar es estar de acuerdo.', { luz: [0] }],
            ['«Sin embargo» muestra que el autor le contesta con lo que vio.', { luz: [1], nota: { 1: 'autor' } }],
            ['Error 3: tomar «según» como verdad probada: es lo que dice esa encuesta.', { luz: [2], nota: { 2: 'encuesta' } }],
            ['Pregunta dos cosas: ¿quién lo dice? y ¿qué piensa de eso el autor?', { luz: [0, 1, 2] }],
          ], 'Citar no es apoyar: separa lo que dice cada voz de lo que piensa quien escribe.'),
        toca('Subraya **las dos** ideas que sostiene quien escribe.',
          suelto(['Según el conductor, el bus nunca se atrasa.', 'Yo esperé cuarenta minutos.', '«Fue un caso raro», responde él.', 'Me parece que deben revisar el horario.']), [1, 3],
          'Una de las marcadas es del conductor. Busca la primera persona: «yo», «me».', 'La espera y el parecer están en primera persona; las otras dos son del conductor.')]],
    },
    practica: {
      'Desde cero: qué es una voz': ['lc-ritmo'],
      'Paso a paso: pintar cada voz': ['lc-voces'],
      'Paso a paso: comillas o palabras contadas': ['lc-vineta'],
      'Paso a paso: traducir una imagen': ['lc-lupa'],
      'Paso a paso: buscar en una crónica': ['lc-evidencia'],
      'Paso a paso: deducir cómo es alguien': ['lc-detective'],
      'Paso a paso: la línea del tiempo de una crónica': ['lc-ordena'],
    },
    cierre: 'Cada idea tiene dueño: mira sus marcas, traduce sus imágenes y no le des al autor lo que dijo otro.',
  });
}
;
//#archivo js/explora-det-icf-lc-literal.js
// Lecciones muy detalladas del mundo «icf-lc-literal» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Va
// encima de «icf-lc-bases» (texto, ficha, tema, talla, conectores y referentes ya se vieron allí): aquí se va un paso más allá,
// con un ejemplo resuelto despacio antes de cada ejercicio y textos propios, distintos de los de los ejercicios.
{
  const toca = (texto, paras, meta, pista, idea, extra = {}) => xpHaz('hoja', texto, { modo: 'toca', meta, paras, pista, ...extra }, idea);
  const tacha = (texto, paras, meta, pista, idea) => xpHaz('hoja', texto, { modo: 'tacha', meta, paras, pista }, idea);
  const margen = (texto, paras, rotulos, meta, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras, pista }, idea);
  const mira = (texto, en, momentos, idea) => xpMira('hoja', texto, en, momentos, idea);
  const suelto = l => l.map(t => [t]);   // un párrafo por frase

  // ------------------------------------------------------------------------------------------- 1 · datos e ideas del texto
  xpDetalla('icf-lc-literal-1', {
    antes: [
      ['Desde cero: para qué se escribe un texto',
        mira('Antes de buscar datos, algo muy simple: todo texto se escribe **para algo**. Saberlo ayuda a leerlo.',
          { paras: suelto(['Mezcle la harina con agua y amase diez minutos.', 'Había una vez un loro que no quería hablar.', 'Desde el lunes, el colegio abre media hora más tarde.', 'Creo que todos deberíamos caminar más.']) }, [
            ['Para qué se escribe algo se llama propósito.', {}],
            ['Esta frase enseña a hacer algo paso a paso: es de una receta.', { luz: [0], nota: { 0: 'enseña' } }],
            ['Esta cuenta una historia inventada: es de un cuento.', { luz: [1], nota: { 1: 'cuenta' } }],
            ['Esta informa: hace saber algo que pasa o va a pasar.', { luz: [2], nota: { 2: 'informa' } }],
            ['Esta quiere que pienses como quien escribe: busca convencer. Es una opinión.', { luz: [3], nota: { 3: 'convence' } }],
            ['La clase de texto se llama género: receta, cuento, noticia u opinión.', {}],
            ['Un artículo es un escrito de periódico o revista sobre un tema.', {}],
          ], 'Propósito: para qué se escribe (enseñar, contar, informar o convencer). Género: la clase de texto.'),
        margen('Pon al margen para qué está escrita cada frase.',
          suelto(['Corte la cartulina en cuatro partes iguales.', 'Una noche, la luna bajó a beber al río.', 'El museo cerrará el primer lunes de cada mes.', 'A mi parecer, el parque necesita más árboles.']),
          ['informa', 'enseña a hacer', 'quiere convencer', 'cuenta un cuento'], [1, 3, 0, 2],
          'Una frase tiene otro propósito. ¿Dice cómo hacer algo, avisa, opina o inventa?', 'Cortar es una instrucción, la luna que bebe es cuento, el cierre informa y «a mi parecer» opina.')],
    ],
    luego: {
      'Desde cero: oración y párrafo': [
        ['Paso a paso: apostar con el título y la ficha',
          mira('Con el texto tapado, tres preguntas: **¿de qué tema?**, **¿para qué?** y **¿qué clase de texto?**',
            { cab: ['Cilantro en el balcón, sin complicaciones', 'Marta, del vivero La Mata', 'Folleto del vivero', 'Julio'], paras: [['Primero llene la matera con tierra suelta.'], ['Luego riegue poco, cada mañana.']], tapa: true }, [
              ['El texto no se ve. Solo están el título, el autor, la fuente y la fecha.', { luz: ['t', 'a', 'f', 'd'] }],
              ['El tema lo da el título: sembrar cilantro en un balcón.', { luz: ['t'] }],
              ['El propósito lo sugieren autor y fuente: un vivero suele enseñar a cuidar plantas.', { luz: ['a', 'f'] }],
              ['La clase de texto sale de las pistas: un folleto con instrucciones.', { luz: ['f'] }],
              ['Cada respuesta tiene su pista; ninguna se saca del aire.', { luz: ['t', 'a', 'f'] }],
              ['Se destapa y se comprueba: hay pasos, uno detrás de otro.', { tapa: false, luz: [0, 1] }],
            ], 'El título responde el tema; el autor y la fuente, para qué; juntos dicen qué clase de texto esperar.'),
          toca('El texto está tapado. Toca la apuesta que **sí tiene apoyo** en sus bordes.', suelto(['Un cuento sobre un gallo que un día no pudo cantar', 'Un manual para criar gallinas ponedoras', 'Una noticia sobre el precio del huevo']), [0],
            'Mira la fuente y el título: ¿dónde salió esto y qué le pasó al gallo?', '«Quedó mudo» y «libro de cuentos» apoyan una historia sobre un gallo sin canto.',
            { cab: ['La tarde en que el gallo quedó mudo', 'Rosalba Mina', 'Libro de cuentos del Pacífico', 'Abril'], quietos: ['t', 'a', 'f', 'd'] })],
      ],
      'Qué hace cada párrafo': [
        ['Desde cero: las palabras del margen',
          mira('Para decir qué hace un párrafo hacen falta unas palabras. Míralas una por una, cada una con su ejemplo.',
            { paras: suelto(['La junta mandó pintar un paso peatonal frente a la escuela.', 'Los carros corren porque la calle es larga y recta.', 'En fin, una obra pequeña puede cuidar muchas vidas.', 'Por esa esquina pasan trescientos carros cada hora.', 'Para muchos abuelos, esa calle los separa de sus amigos.', 'Desde entonces no ha habido ningún accidente.']) }, [
              ['Medida: algo que alguien hace para arreglar un problema, algo que está mal.', { luz: [0], nota: { 0: 'medida' } }],
              ['Causa: la razón por la que algo pasa.', { luz: [1], nota: { 1: 'causa' } }],
              ['Concluir: cerrar con una idea que recoge lo dicho.', { luz: [2], nota: { 2: 'conclusión' } }],
              ['Dato: algo preciso, muchas veces con un número.', { luz: [3], nota: { 3: 'dato' } }],
              ['Lado social: cómo toca el asunto la vida de las personas.', { luz: [4], nota: { 4: 'lado social' } }],
              ['Resultado: lo que pasó después de la medida.', { luz: [5], nota: { 5: 'resultado' } }],
            ], 'Dato: algo preciso. Medida: lo que se hace. Resultado: lo que pasó. Lado social: cómo toca a la gente.'),
          margen('Pon al margen la palabra que le toca a cada oración.',
            suelto(['La orilla ya no se derrumba.', 'Para los pescadores, esa orilla es su lugar de trabajo.', 'La comunidad sembró árboles junto al agua.', 'El río se desborda porque en abril llueve mucho.']),
            ['medida', 'causa', 'resultado', 'lado social'], [2, 3, 0, 1],
            'Esa oración hace otra cosa. ¿Alguien actúa, algo explica, algo cambió o toca a la gente?', 'Dejar de derrumbarse es resultado, los pescadores son el lado social, sembrar es medida y llover, causa.')],
        ['Paso a paso: ponerle verbo al párrafo',
          mira('Para el margen no preguntes de qué habla, sino **qué hace**. La respuesta empieza con un **verbo**.',
            { paras: suelto(['De niña me despertaba el olor del trapiche de mi abuela.', 'Un trapiche es un molino que exprime caña de azúcar.', 'Adentro giran tres rodillos y el jugo cae a una olla.', 'El molino aprieta la caña como unas manos un trapo mojado.', '¿Y lo que sobra? Se seca y alimenta el fogón.', 'Si pasa por una vereda panelera, deténgase a mirar.']) }, [
              ['El primero nombra un olor, pero lo que hace es contar un recuerdo.', { luz: [0], nota: { 0: 'cuenta' } }],
              ['El segundo define: dice qué cosa es un trapiche.', { luz: [1], nota: { 1: 'define' } }],
              ['El tercero describe: cuenta cómo es y cómo funciona por dentro.', { luz: [2], nota: { 2: 'describe' } }],
              ['El cuarto compara: pone el molino al lado de unas manos.', { luz: [3], nota: { 3: 'compara' } }],
              ['El quinto hace una pregunta sobre lo que sobra y la contesta.', { luz: [4], nota: { 4: 'responde' } }],
              ['El sexto le pide algo al lector: lo invita.', { luz: [5], nota: { 5: 'invita' } }],
              ['Todos hablan del trapiche; lo que cambia es el trabajo de cada uno.', {}],
            ], 'Al margen va lo que hace el párrafo: contar, definir, describir, comparar, responder o invitar.'),
          margen('Pon al margen qué hace cada párrafo sobre la plaza de mercado.',
            suelto(['Venga un sábado y pregunte por las frutas raras.', 'Una plaza de mercado es un lugar con muchos vendedores de comida.', 'La primera vez que fui, casi me pierdo entre los bultos.']),
            ['define', 'invita', 'cuenta lo que le pasó'], [1, 0, 2],
            'Uno de los verbos no corresponde. ¿Pide algo, dice qué es o narra un momento vivido?', 'Pedir que venga es invitar, decir qué es la plaza es definir y el casi perderse es contar.')],
        ['Paso a paso: adivinar dónde está la respuesta',
          mira('Si solo ves **cómo empieza** cada párrafo, igual puedes saber dónde buscar. Los puntos «…» dicen que sigue.',
            { paras: suelto(['Guardar semillas es una costumbre muy antigua…', 'El cuidado comienza al secarlas a la sombra…', 'Las encargadas son tres vecinas de la loma…', 'El costo de sostener el banco no es poco…']) }, [
              ['Son los comienzos de un texto sobre un banco de semillas, un lugar donde se guardan.', { luz: [0, 1, 2, 3] }],
              ['Pregunta: ¿cuánto vale mantenerlo? La palabra clave es «vale».', {}],
              ['«El costo» es lo que algo vale: el cuarto comienzo lo promete.', { luz: [3], sello: { 3: '¿cuánto vale?' } }],
              ['¿Quiénes lo atienden? Hay que buscar personas: el tercero anuncia tres vecinas.', { luz: [2], sello: { 2: '¿quiénes?' } }],
              ['¿Cómo se preparan las semillas? El segundo habla de secarlas.', { luz: [1], sello: { 1: '¿cómo?' } }],
              ['La pista puede venir con otra palabra que dice casi lo mismo.', { luz: [3] }],
            ], 'Toma la palabra clave de la pregunta y busca el comienzo que la promete, aunque use otra parecida.'),
          toca('¿**Cuándo** se celebra la feria? Toca el comienzo donde lo buscarías.', suelto(['La feria nació por idea de una maestra…', 'Cada octubre la plaza se llena de toldos…', 'Para participar basta anotarse en la casa comunal…']), [1],
            'Ese comienzo anuncia otra cosa. La pregunta pide un momento del año.', '«Cada octubre» responde cuándo: ahí buscarías la fecha.')],
      ],
      'Dice, se deduce o no está': [
        ['Paso a paso: los tres escalones',
          mira('Una afirmación está en uno de **tres escalones**: el texto la dice, se deduce, o no pasa ninguna de las dos.',
            { letras: ['1', '2', '3', 'a', 'b', 'c'], paras: suelto(['Don Rubén abre su taller a las siete.', 'Los lunes el taller permanece cerrado.', 'Hoy es lunes.', 'El taller abre a las siete.', 'Hoy no atienden en el taller.', 'Don Rubén descansa viendo fútbol.']) }, [
              ['Arriba, lo que cuenta el texto; abajo, tres afirmaciones para ubicar.', { luz: [0, 1, 2] }],
              ['Deducir es sacar algo que obligatoriamente resulta de juntar lo escrito.', {}],
              ['La a repite la oración 1 casi con las mismas palabras: lo dice.', { luz: [0, 3], sello: { 3: 'lo dice' } }],
              ['La b no está escrita, pero sale de juntar la 2 y la 3: se deduce.', { luz: [1, 2, 4], sello: { 4: 'se deduce' } }],
              ['La c habla de fútbol y ninguna oración da pista alguna: es inventada.', { luz: [5], sello: { 5: 'inventada' } }],
              ['Si algo pudiera ser falso aunque lo escrito sea cierto, no se deduce.', {}],
              ['Ojo con palabras nuevas: «racionar», por ejemplo, es repartir poco a poco lo que escasea.', {}],
            ], 'Lo dice: puedes señalarlo. Se deduce: sale obligatoriamente de unir frases. Lo demás se inventa.'),
          margen('«Toda la familia de Lucho es de Tumaco. Rita es hermana de Lucho». Pon a cada frase su escalón.',
            suelto(['Rita es de Tumaco.', 'Rita es hermana de Lucho.', 'Rita vende pescado.']), ['lo dice', 'se deduce', 'inventada'], [1, 0, 2],
            'Una frase está en otro escalón. ¿La puedes señalar, sale de juntar las dos o nada la apoya?', 'La hermandad está escrita, que sea de Tumaco sale de las dos y la venta de pescado no aparece.')],
      ],
      'Más difícil: cierto, pero no está': [
        ['Paso a paso: la talla sin promesas de más',
          mira('Un resumen se mide por su **talla**. Ojo con palabras que **prometen de más**, como «garantiza» o «ningún».',
            { letras: ['·', 'a', 'b', 'c'], paras: [['Desde que cierran la avenida los domingos, salen más familias en bicicleta.', 'Allí los niños practican lejos de los carros.', 'En una esquina, un señor alquila triciclos.'], ['En una esquina de la avenida alquilan triciclos.'], ['La avenida cerrada garantiza que ningún niño volverá a caerse.'], ['Sin carros los domingos, la avenida sirve de pista a las familias.']] }, [
              ['Primero resume tú: el cierre del domingo pone a montar a familias y niños.', { luz: [0, 1] }],
              ['La a solo mira la última oración: es cierta, pero se queda en un detalle.', { luz: [2, 3], nota: { 1: 'detalle' } }],
              ['«Garantiza» es asegurar sin falta. El párrafo no asegura nada así.', { luz: [4], nota: { 2: 'dice de más' } }],
              ['Además, la b habla de caídas: agrega algo que nadie escribió.', { luz: [4] }],
              ['La c cubre las dos primeras oraciones sin agregar nada: es la justa.', { luz: [0, 1, 5], nota: { 3: 'justa' } }],
              ['Siempre, nunca, todo o ningún piden una prueba igual de grande en el texto.', {}],
            ], 'Detalle: una sola parte. De más: promete lo que no está. Justa: cubre el párrafo sin agregar.'),
          margen('«El comedor del barrio sirve almuerzos baratos. Muchos abuelos comen allí acompañados». Pon la talla.',
            suelto(['Gracias al comedor, nadie en la ciudad está solo.', 'Al comedor se va a comer barato y a estar acompañado.', 'Hay abuelos que van al comedor.']), ['justa', 'se queda en un detalle', 'dice de más'], [2, 0, 1],
            'Compara cada resumen con las dos oraciones: uno se pasa y otro se queda corto.', '«Nadie en la ciudad» exagera; comida y compañía cubre todo; los abuelos son solo una parte.')],
        ['Paso a paso: EXCEPTO y la palabra trampa',
          mira('**EXCEPTO** significa «menos». Buscas la opción que el texto **no** prueba. Se ata cada una a su párrafo.',
            { letras: ['1', '2', '3', 'a', 'b', 'c'], paras: suelto(['La biblioteca lleva libros a las casas.', 'Los jueves hay cuentos en voz alta para niños.', 'Junto a la biblioteca venden helados.', 'Llevar libros a domicilio', 'Leer a los pequeños', 'Vender helados']) }, [
              ['La pregunta: la biblioteca hace todo esto, excepto una cosa.', { luz: [3, 4, 5] }],
              ['«Llevar libros» está probado en el párrafo 1: se ata.', { luz: [0, 3], sello: { 3: '1' } }],
              ['«Leer a los pequeños» está en el 2 con otras palabras: se ata.', { luz: [1, 4], sello: { 4: '2' } }],
              ['Los helados aparecen en el 3, pero se venden junto a la biblioteca.', { luz: [2, 5] }],
              ['Se nombra la palabra, pero no es algo que haga la biblioteca.', { luz: [2, 5] }],
              ['La opción sin párrafo que la pruebe es la respuesta.', { luz: [5], sello: { 5: 'respuesta' } }],
            ], 'Ata cada opción a su prueba; la que solo comparte una palabra, y no el hecho, es la respuesta.'),
          toca('«El polideportivo abre temprano y presta balones. Afuera, un vecino repara bicicletas». Hace todo, **EXCEPTO**…', suelto(['Abrir temprano', 'Reparar bicicletas', 'Prestar balones']), [1],
            'Esa sí la hace el polideportivo. Busca la que hace otra persona.', 'Las bicicletas las repara un vecino afuera: no es cosa del polideportivo.')],
        ['Paso a paso: quién sostiene cada frase',
          mira('Cada frase tiene un **dueño**: quien la afirma. Unas son del **autor** y otras de personas que él cita.',
            { paras: suelto(['El puesto de salud vacunó hoy a cuarenta niños.', '«El pinchazo dura un segundo y cuida por años», explica la enfermera Luz.', 'Los padres piden que la jornada se repita en junio.', 'Fue una mañana larga.']) }, [
              ['Sin comillas ni nombre: la afirma quien escribe, o sea, el autor.', { luz: [0], nota: { 0: 'el autor' } }],
              ['Las comillas y «explica la enfermera» muestran que habla Luz.', { luz: [1], nota: { 1: 'la enfermera' } }],
              ['«Los padres piden»: esa petición es de ellos, no del autor.', { luz: [2], nota: { 2: 'los padres' } }],
              ['«Fue una mañana larga» no tiene otro dueño: es del autor.', { luz: [3], nota: { 3: 'el autor' } }],
              ['Verbos como explica, cuenta, pide o concluye presentan una voz.', { luz: [1, 2] }],
              ['Si la idea llega con otras palabras, sigue siendo de la misma persona.', {}],
            ], 'Las comillas y los verbos de decir muestran quién habla; sin esas marcas, habla el autor.'),
          margen('Pon al margen quién sostiene cada frase.',
            suelto(['El parque cumple veinte años este mes.', 'Los niños aseguran que allí está el mejor columpio.', '«Yo sembré ese árbol grande», recuerda don Efraín.']), ['el autor', 'don Efraín', 'los niños'], [0, 2, 1],
            'Busca las comillas y los verbos como «recuerda» o «aseguran».', 'Sin marcas habla el autor; «aseguran» es de los niños y «recuerda», de don Efraín.')],
      ],
    },
    previo: {
      'Así lo pregunta el examen': [['Errores comunes al buscar datos',
        mira('Antes de ver la pregunta, mira las **trampas** en las que cae mucha gente al buscar un dato.',
          { letras: ['1', '2', 'a', 'b', 'c', 'd'], paras: suelto(['La piscina del barrio abre de martes a domingo.', 'Los menores de ocho años solo entran con un adulto.', 'La piscina abre todos los días.', 'Nadar es un buen ejercicio.', 'Los menores de ocho años entran solos.', 'Un niño de seis años debe ir acompañado.']) }, [
            ['Dos oraciones del texto y cuatro opciones que quieren engañar.', { luz: [0, 1] }],
            ['Trampa 1: leer rápido. «De martes a domingo» deja por fuera el lunes.', { luz: [0, 2], nota: { 2: 'olvida un dato' } }],
            ['Trampa 2: es verdad en la vida, pero el texto no habla de ejercicio.', { luz: [3], nota: { 3: 'no está' } }],
            ['Trampa 3: usa las mismas palabras y dice justo lo contrario.', { luz: [1, 4], nota: { 4: 'al revés' } }],
            ['La d: seis es menos de ocho, así que necesita un adulto. Esa se queda.', { luz: [1, 5], nota: { 5: 'correcta' } }],
            ['Antes de elegir, señala con el dedo la oración que la respalda.', {}],
          ], 'Vuelve al texto: cuidado con leer a medias, con lo cierto que no está y con las frases al revés.'),
        tacha('«La ruta escolar pasa a las seis. Quien llegue después debe ir a pie». **Tacha** las dos sin respaldo.',
          suelto(['La ruta pasa a las seis.', 'Caminar es más sano que ir en la ruta.', 'Quien llega después espera otra ruta.']), [1, 2],
          'Una de las que tachaste sí está escrita. Compara cada frase con las dos oraciones.', 'La hora está escrita; la salud no aparece y el texto dice que se va a pie, no que se espera.')]],
    },
    practica: {
      'Paso a paso: apostar con el título y la ficha': ['lc-ritmo'],
      'Paso a paso: ponerle verbo al párrafo': ['lc-esquema'],
      'Paso a paso: adivinar dónde está la respuesta': ['lc-evidencia'],
      'Paso a paso: los tres escalones': ['lc-detective'],
      'Paso a paso: la talla sin promesas de más': ['lc-titular'],
      'Paso a paso: EXCEPTO y la palabra trampa': ['lc-tijera'],
      'Paso a paso: quién sostiene cada frase': ['lc-voces'],
    },
    cierre: 'Apuesta, haz el mapa y busca la prueba: lo que no puedas señalar ni deducir, el texto no lo dice.',
  });

  // -------------------------------------------------------------------------------------------- 2 · palabras y referencias
  xpDetalla('icf-lc-literal-2', {
    antes: [
      ['Desde cero: palabras que nombran, apuntan y unen',
        mira('En una oración hay palabras con **trabajos distintos**: unas nombran, otras apuntan y otras unen ideas.',
          { paras: [['El panadero', 'madruga.'], ['Él', 'amasa', 'temprano.'], ['Trabaja mucho,', 'pero', 'canta.']] }, [
            ['«El panadero» y «madruga» nombran una persona y lo que hace.', { luz: [0, 1] }],
            ['«Él» no nombra a nadie nuevo: apunta al panadero.', { luz: [0, 2], sello: { 2: 'apunta' } }],
            ['Aquello a lo que apunta una palabra se llama referente.', { luz: [0, 2] }],
            ['«Pero» une dos ideas y avisa que la segunda choca con la primera.', { luz: [5, 6, 7], sello: { 6: 'une' } }],
            ['A las palabras que unen se les llama conectores.', { luz: [6] }],
            ['El sentido de cada palabra se mira dentro de su oración.', {}],
          ], 'Unas palabras nombran, otras apuntan a su referente y los conectores unen ideas.'),
        margen('Pon al margen qué trabajo hace lo escrito en cada renglón.',
          [['sin embargo'], ['ventana'], ['ella']], ['apunta', 'une ideas', 'nombra una cosa'], [1, 2, 0],
          'Piensa: ¿dice qué cosa es, señala a alguien ya dicho o enlaza dos ideas?', '«Sin embargo» une ideas, «ventana» nombra una cosa y «ella» apunta a alguien.')],
    ],
    luego: {
      'La palabra en su lugar': [
        ['Paso a paso: cambiar sin romper',
          mira('Para **reemplazar** una palabra, pon la opción en su sitio y lee la oración entera. A veces es una frase.',
            { letras: ['·', 'a', 'b', 'c'], paras: suelto(['Nuestro equipo encabeza la tabla del torneo.', 'dibuja', 'va de primero en', 'tapa']) }, [
              ['Piden otra forma de decir «encabeza» sin cambiar lo que se cuenta.', { luz: [0] }],
              ['La respuesta puede ser una sola palabra o un grupo de palabras.', { luz: [1, 2, 3] }],
              ['«Dibuja la tabla» se puede decir, pero cuenta algo distinto.', { luz: [0, 1], nota: { 1: 'otra idea' } }],
              ['«Tapar» la tabla es cubrirla: cambia por completo la idea.', { luz: [0, 3], nota: { 3: 'otra idea' } }],
              ['«Va de primero en la tabla» dice justo lo que se quería decir.', { luz: [0, 2], nota: { 2: 'encaja' } }],
              ['Tacha la palabra, pon la opción y lee la oración en voz baja.', {}],
            ], 'La buena puede ser una frase: se prueba dentro de la oración y no cambia lo que cuenta.'),
          margen('El verbo «sacar» cambia de sentido. Pon al margen qué significa en cada oración.',
            suelto(['Mi hermano saca la basura en la noche.', 'La turista sacó una foto del río.', 'Daniel sacó buena nota en música.']), ['obtuvo', 'lleva afuera', 'tomó'], [1, 2, 0],
            'Prueba cada opción en la oración y léela completa: alguna no tiene sentido ahí.', 'La basura se lleva afuera, la foto se toma y la nota se obtiene.')],
      ],
      'Hilos hacia atrás': [
        ['Paso a paso: descartar candidatos',
          mira('Cuando hay **varios candidatos**, primero se descarta por género y número y después se prueba el sentido.',
            { paras: [['Los pescadores', 'dejaron', 'las redes', 'junto', 'al bote.'], ['Estas', 'estaban rotas.', 'Ellos', 'las remendaron.']] }, [
              ['Hay tres candidatos: los pescadores, las redes y el bote.', { luz: [0, 2, 4] }],
              ['«Estas» es femenino y plural. Solo «las redes» coincide.', { luz: [2, 5], sello: { 5: 'las redes' } }],
              ['«Ellos» es masculino y plural: son los pescadores.', { luz: [0, 7], sello: { 7: 'pescadores' } }],
              ['El bote es masculino, pero es uno solo: queda descartado.', { luz: [4] }],
              ['Prueba: «las redes estaban rotas». La oración tiene sentido.', { luz: [2, 6] }],
              ['Si dos candidatos coinciden, decide el sentido: ¿quién puede hacer eso?', {}],
            ], 'Descarta por género y número; si quedan dos, pregunta cuál puede hacer lo que se dice.'),
          toca('«Julián le mostró el dibujo a su bebé. Este, que apenas gatea, quiso comérselo». Subraya a quién apunta **«Este»**.',
            [['Julián', 'le mostró', 'el dibujo', 'a su bebé.', 'Este, que apenas gatea,', 'quiso comérselo.']], [3],
            'Ese candidato no encaja. Piensa en quién apenas gatea.', 'Quien apenas gatea es el bebé: «Este» apunta a él.', { quietos: [1, 4, 5] })],
      ],
      'Bisagras y signos': [
        ['Paso a paso: qué hace la segunda idea',
          mira('Antes de buscar el conector, di qué hace la **segunda idea**: ¿choca, resulta o se suma a la primera?',
            { letras: ['1', '2', '3'], paras: [['Entrenó todo el mes;', '___', 'llegó de último.'], ['Llovió toda la noche,', '___', 'la cancha amaneció encharcada.'], ['Para dormir bien, apague el radio.', '___', 'cene temprano.']] }, [
              ['Entrenar mucho y llegar de último chocan: va una palabra que opone.', { luz: [0, 2], sello: { 1: 'pero' } }],
              ['La cancha mojada resulta de la lluvia: va «así que», que trae el resultado.', { luz: [3, 5], sello: { 4: 'así que' } }],
              ['Cenar temprano es otro consejo del mismo lado: va «además».', { luz: [6, 8], sello: { 7: 'además' } }],
              ['Cuidado: «porque» trae la causa y «así que», el resultado.', { luz: [3, 5] }],
              ['«La cancha se encharcó porque llovió»: ahora la causa va detrás.', { luz: [3, 5] }],
              ['«Por ejemplo» solo sirve si lo segundo es un caso de lo primero.', {}],
            ], 'Choca: pero, sin embargo. Resulta: así que, por eso. Suma: además. La causa va tras «porque».'),
          margen('Pon al margen el conector que une las dos ideas de cada renglón.',
            suelto(['Hubo trancón; ___, llegamos tarde.', 'Compre arroz; ___, traiga sal.', 'Hacía mucho frío; ___, salió sin saco.']), ['sin embargo', 'por eso', 'además'], [1, 2, 0],
            'Di primero si las dos ideas chocan, si una resulta de la otra o si se suman.', 'Llegar tarde resulta del trancón, la sal se suma y salir sin saco choca con el frío.')],
        ['Paso a paso: signos con oficio',
          mira('Cada **signo** hace un trabajo. Por ejemplo, el paréntesis agrega un dato y las comillas marcan palabras.',
            { paras: suelto(['La junta (elegida en enero) pidió más luz.', 'La empresa llamó «mejora» a subir el precio.', '«Volveré en diciembre», prometió Ana.']) }, [
              ['Los signos son marcas que organizan lo escrito.', {}],
              ['El paréntesis encierra una aclaración: un dato extra sobre la junta.', { luz: [0], nota: { 0: 'aclara' } }],
              ['Sin el paréntesis, la oración sigue completa.', { luz: [0] }],
              ['En «mejora», el autor repite la palabra de otro y duda de ella.', { luz: [1], nota: { 1: 'toma distancia' } }],
              ['Aquí las comillas citan: son las palabras exactas de Ana.', { luz: [2], nota: { 2: 'cita' } }],
              ['Ante unas comillas pregunta: ¿diría eso el autor con su propia voz?', { luz: [1, 2] }],
              ['Además, el punto cierra la idea y la coma marca una pausa corta.', {}],
            ], 'El paréntesis aclara; las comillas citan o toman distancia; el punto cierra la idea.'),
          margen('Pon al margen qué hacen el paréntesis o las comillas de cada oración.',
            suelto(['Don Beto vendió su «tesoro»: una olla abollada.', 'El pozo (que antes daba agua) está seco.', '«Nos vemos el lunes», dijo el profesor.']), ['aclara', 'toma distancia', 'cita palabras'], [1, 0, 2],
            'Mira si el signo agrega un dato, copia lo que alguien dijo o marca una palabra dudosa.', 'Una olla abollada es un dudoso tesoro; el paréntesis aclara y la tercera cita.')],
      ],
      'Más difícil: el sinónimo que no encaja': [
        ['Paso a paso: para qué está cada oración',
          mira('Ahora cada oración se mira por su **oficio**: ¿presenta un caso, dice para qué sirve algo, compara o aconseja?',
            { paras: suelto(['Rosalba, la tendera de la esquina, vende hielo.', 'Un termómetro sirve para saber si hay fiebre.', 'Desde que arreglaron la nevera, el queso no se daña.', 'Es mejor cerrar bien la puerta de la nevera.']) }, [
              ['Una persona precisa, con nombre y lugar: es un caso concreto.', { luz: [0], nota: { 0: 'un caso' } }],
              ['Concreto significa preciso: se puede señalar quién, dónde o cuándo.', { luz: [0] }],
              ['«Sirve para» dice la utilidad de una cosa.', { luz: [1], nota: { 1: 'para qué sirve' } }],
              ['«Desde que arreglaron» marca antes y ahora: es el resultado de un cambio.', { luz: [2], nota: { 2: 'resultado' } }],
              ['«Es mejor» recomienda qué hacer: es un consejo.', { luz: [3], nota: { 3: 'consejo' } }],
              ['Los verbos y las primeras palabras delatan el trabajo de cada oración.', {}],
            ], 'Caso: alguien preciso. Utilidad: para qué sirve. Resultado: antes y ahora. Consejo: qué hacer.'),
          margen('Pon al margen el oficio de cada oración.',
            suelto(['Lo recomendable es lavarse las manos antes de cocinar.', 'En la tienda de Joel, el lunes se agotó el hielo.', 'La brújula ayuda a encontrar el norte.', 'Tras la poda del árbol, entra más luz al salón.']),
            ['un caso preciso', 'para qué sirve', 'resultado de un cambio', 'un consejo'], [3, 0, 1, 2],
            'Una oración tiene otro oficio. Busca quién y cuándo, la utilidad, el antes y después o la recomendación.', 'Lavarse es consejo, la tienda es caso, la brújula tiene utilidad y la poda trae un resultado.')],
        ['Paso a paso: poner a prueba una apuesta',
          mira('Una **apuesta** es una idea que alguien supone. Se busca en el texto la oración que la **desmiente**.',
            { paras: suelto(['El municipio instaló un semáforo en la esquina.', 'El primer día algunos choferes se quejaron.', 'Un mes después, la fila de carros era más corta que antes.', 'Los peatones cruzan con más calma.']) }, [
              ['Alguien apuesta: «Con el semáforo, las filas serán más largas».', {}],
              ['Desmentir es mostrar con el texto que una idea es falsa.', {}],
              ['La queja de los choferes no mide las filas: no desmiente nada.', { luz: [1] }],
              ['La calma de los peatones es otro asunto: no habla de filas.', { luz: [3] }],
              ['La tercera habla de la fila misma y dice lo contrario: desmiente.', { luz: [2], sello: { 2: 'desmiente' } }],
              ['Busca la oración que trata exactamente de lo mismo que la apuesta.', { luz: [2] }],
            ], 'Desmiente la oración que habla justo de lo que la apuesta supone y afirma lo contrario.'),
          toca('Apuesta: «Sin tareas los viernes, los niños leerán menos». Subraya la oración que la **desmiente**.',
            suelto(['Los maestros dejaron de poner tareas los viernes.', 'Al principio, algunas familias dudaban.', 'Ahora los niños dedican más rato a leer que antes.', 'El viernes se celebra el día del deporte.']), [2],
            'Esa oración no dice cuánto leen. Busca la que habla de lectura.', 'La apuesta decía que leerían menos y el texto cuenta que ahora leen más.')],
        ['Paso a paso: tumbar opciones falsas',
          mira('Una opción falsa se tumba con **la oración que la desmiente**. Las trampas cambian un dato, un dueño o la fuerza.',
            { letras: ['1', '2', '3', 'a', 'b', 'c'], paras: suelto(['La banda del colegio ensaya los sábados.', 'La junta de padres compró los tambores nuevos.', 'A veces la banda toca en el parque.', 'La banda ensaya los domingos.', 'La rectora compró los tambores.', 'La banda siempre toca en el parque.']) }, [
              ['Toma la palabra clave de la opción y busca qué dice el texto sobre ella.', { luz: [3, 4, 5] }],
              ['La a cambia un dato: el texto dice sábados, no domingos.', { luz: [0, 3], nota: { 3: 'cambia el dato' } }],
              ['La b cambia de dueño: compró la junta, no la rectora.', { luz: [1, 4], nota: { 4: 'cambia quién' } }],
              ['La c cambia «a veces» por «siempre»: agranda lo dicho.', { luz: [2, 5], nota: { 5: 'agranda' } }],
              ['Cada opción cayó con una oración distinta del texto.', { luz: [0, 1, 2] }],
              ['Cuando haya cuatro, la que quede en pie es la que el texto sostiene.', {}],
            ], 'Cada opción falsa cae con una oración: mira si cambió el dato, el dueño o la fuerza.'),
          margen('«El parque tiene dos canchas. El alcalde prometió arreglar una en julio». Pon a cada opción su trampa.',
            suelto(['El alcalde prometió arreglar todas las canchas.', 'El parque tiene cinco canchas.', 'La junta prometió el arreglo.']), ['cambia el dato', 'cambia quién', 'agranda'], [2, 0, 1],
            'Compara cada opción con las dos oraciones: ¿cambió un número, una persona o la medida?', '«Todas» agranda, «cinco» cambia el dato y «la junta» cambia quién prometió.')],
      ],
    },
    previo: {
      'Así lo pregunta el examen': [['Errores comunes con palabras y referencias',
        mira('Tres **errores** que se repiten: el nombre más cercano, el sentido más conocido y adivinar por el sonido.',
          { paras: [['Las tías trajeron un pastel con velas.', 'Todos lo probaron.'], ['El juez falló a favor de la vecina.'], ['Quiso ir; sin embargo, no pudo.']] }, [
            ['Error 1: tomar el nombre más cercano. «Lo» no son las velas: es el pastel.', { luz: [0, 1] }],
            ['Velas es femenino y plural; «lo» es masculino y singular.', { luz: [0, 1] }],
            ['Error 2: usar el sentido más conocido. Aquí «falló» es decidió, no se equivocó.', { luz: [2] }],
            ['Error 3: adivinar un conector por cómo suena.', { luz: [3] }],
            ['«Sin embargo» no habla de embargar o quitar bienes: significa «pero».', { luz: [3] }],
            ['El remedio es el mismo: probar la palabra dentro de su oración.', {}],
          ], 'No elijas por cercanía, por costumbre ni por sonido: prueba cada palabra en su oración.'),
        toca('«Los alumnos pusieron las sillas junto a los pupitres y después las barnizaron». Subraya a qué apunta **«las»**.',
          [['Los alumnos', 'pusieron', 'las sillas', 'junto a los pupitres', 'y después las barnizaron.']], [2],
          'No tomes lo más cercano: mira género y número.', '«Las» es femenino y plural: apunta a las sillas, no a los pupitres.', { quietos: [1, 4] })]],
    },
    practica: {
      'Desde cero: contexto y referente': ['lc-ritmo'],
      'Paso a paso: cambiar sin romper': ['lc-lupa'],
      'Paso a paso: descartar candidatos': ['lc-voces'],
      'Paso a paso: qué hace la segunda idea': ['lc-puente'],
      'Paso a paso: signos con oficio': ['lc-esquema'],
      'Errores comunes con palabras y referencias': ['lc-vineta'],
      'Paso a paso: poner a prueba una apuesta': ['lc-detective'],
    },
    cierre: 'La palabra se prueba en su oración, el referente por género, número y sentido, y toda opción falsa cae con el texto.',
  });
}
;
//#archivo js/explora-det-icf-sc-bases.js
// Lecciones muy detalladas del mundo «icf-sc-bases» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección, para quien
// casi no sabe nada. Antes de cada ejercicio hay un ejemplo despacio con otros datos, cada capítulo termina en «tu turno» y los
// ejercicios van intercalados (`practica`).
{
  // ------------------------------------------------------------------------------------------------ dibujos comunes
  // Tabla o proceso: v.f filas [izquierda, derecha?, clase]; v.k cuántas se ven; v.on fila resaltada (1, 2…); v.fl con flechas.
  const tabla = (v, K) => {
    const paso = v.fl ? 44 : v.al || 38;
    let h = K.t(170, 22, v.t || '', 'ta');
    v.f.forEach(([a, b, cls], i) => {
      const y = 36 + i * paso, c = Math.round(v.on) === i + 1 ? 'fo' : cls || 'fa';
      let s = b === undefined ? K.r(18, y, 304, 28, c, 7) + K.t(170, y + 19, a, 's')
        : K.r(10, y, 136, 30, c, 7) + K.t(78, y + 20, a, 's') + K.r(150, y, 182, 30, 'fn', 7) + K.t(241, y + 20, b, 's');
      if (v.fl && i) s += K.ar(170, y - 15, 170, y - 2, 'la');
      h += K.f(Math.min(1, v.k - i), s);
    });
    return h + K.t(170, 36 + v.f.length * paso + 16, v.r || '', 'tg');
  };
  const TA = (f, o = {}) => ({ dib: tabla, v: { t: '', r: '', k: 0, on: 0, fl: 0, al: 0, f, ...o }, alto: 36 + f.length * (o.fl ? 44 : o.al || 38) + 26 });
  // Casilleros uno debajo del otro, con su rótulo a la izquierda.
  const lista = (...et) => et.map((e, i) => ({ x: 248, y: 28 + i * 50, w: 170, h: 40, et: e, ex: -167, ey: 5 }));
  const ficha = (et, meta, fichas, pista) => ({ slots: lista(...et), meta, fichas, alto: et.length * 50 + 6, pista });

  // ------------------------------------------------------------------------------------------------ lección 1: el tiempo
  // Raya del tiempo: v.m marcas [año, rótulo, 1 si va arriba]; v.k cuántas se ven; llave del año v.a al v.b con su rótulo v.d.
  const raya = (v, K) => {
    const X = a => 28 + (a - v.lo) / (v.hi - v.lo) * 284, Y = 112;
    let h = K.t(170, 20, v.t || '', 'ta') + K.l(16, Y, 324, Y, 'lm');
    for (let a = Math.ceil(v.lo / v.cada) * v.cada; a <= v.hi; a += v.cada) h += K.l(X(a), Y - 5, X(a), Y + 5, 'lm') + K.t(X(a), Y + 22, a, 's tm');
    if (v.d) h += K.l(X(v.a), 58, X(v.b), 58, 'lg') + K.l(X(v.a), 58, X(v.a), 68, 'lg') + K.l(X(v.b), 58, X(v.b), 68, 'lg') + K.t((X(v.a) + X(v.b)) / 2, 48, v.d, 's tg');
    v.m.slice(0, Math.round(v.k)).forEach(([a, r, arriba]) => { h += K.c(X(a), Y, 6, 'ff') + K.t(X(a), arriba ? Y - 20 : Y + 46, r, 's'); });
    return h;
  };
  const RA = o => ({ dib: raya, v: { t: '', m: [], k: 0, a: o.lo, b: o.lo, d: '', ...o }, alto: 176 });
  // Letras romanas en baldosas: v.l [letra, valor, clase].
  const romano = (v, K) => {
    const w = 60, x0 = 170 - v.l.length * w / 2;
    let h = K.t(170, 24, v.t || '', 'ta');
    v.l.forEach(([letra, val, cls], i) => { const x = x0 + i * w; h += K.f(Math.min(1, v.k - i), K.r(x + 4, 42, w - 8, 50, cls || 'fa', 8) + K.t(x + w / 2, 76, letra, 'B') + K.t(x + w / 2, 114, val, 's')); });
    return h + K.t(170, 150, v.r || '', 'b tg');
  };

  xpDetalla('icf-sc-bases-1', {
    antes: [
      ['Desde cero: hechos y fechas',
        xpMira('dibujo', 'Empecemos desde cero. La historia cuenta **hechos**, cosas que pasaron, y para ordenarlos mira su **fecha**.', TA([['hecho', 'algo que ya pasó'], ['año', 'doce meses seguidos'], ['fecha', 'cuándo pasó algo'], ['Constitución', 'ley principal de un país']]), [
          ['Un hecho es algo que ya pasó: tu nacimiento, una fiesta del barrio o una batalla.', { k: 1, on: 1 }],
          ['Un año son doce meses, de enero a diciembre. Cuando acaba, empieza otro.', { k: 2, on: 2 }],
          ['La fecha de un hecho dice cuándo ocurrió. En historia, muchas veces basta el año.', { k: 3, on: 3 }],
          ['Los años se numeran en fila a partir del año 1. En esta cuenta no hay año 0.', { on: 0, r: 'año 1, 2, 3… hasta hoy' }],
          ['Un hecho importante puede ser estrenar una Constitución: la ley principal de un país.', { k: 4, on: 4, r: '' }],
          ['Con las fechas podemos decir qué pasó primero y qué pasó después.', { on: 0, r: 'primero y después' }],
        ], 'Un hecho es algo que pasó y su fecha dice cuándo. Los años se cuentan en fila desde el año 1.'),
        xpHaz('fichas', 'Pon cada palabra junto a lo que significa.', ficha(['se estrenó un puente', '«fue en 1944»', 'manda sobre las leyes'], ['un hecho', 'la fecha', 'la Constitución'], ['la fecha', 'la Constitución', 'un mapa', 'un hecho'], 'Una cosa es lo que ocurrió y otra, el momento en que ocurrió.'),
          'Hecho: lo que pasó. Fecha: cuándo. Constitución: la ley principal.')],
      ['Desde cero: antiguo y reciente',
        xpMira('dibujo', 'Dos palabras clave: algo **antiguo** pasó hace mucho; algo **reciente** pasó hace poco. El número del año lo delata.', RA({ lo: 1900, hi: 2000, cada: 20, m: [[1912, 'tienda', 1], [1968, 'colegio', 1]] }), [
          ['Esta raya representa el paso del tiempo: avanza de izquierda a derecha.', { t: 'el tiempo avanza' }],
          ['En 1912 abrió la primera tienda de un pueblo.', { k: 1, t: 'tienda: 1912' }],
          ['En 1968 abrió el colegio. El número 1968 es más grande que 1912.', { k: 2, t: 'colegio: 1968' }],
          ['Lo más antiguo es lo que tiene el número de año más pequeño.', { t: 'antiguo: número menor' }],
          ['Lo más reciente es lo que tiene el número de año más grande.', { t: 'reciente: número mayor' }],
          ['Entonces la tienda es más antigua y el colegio, más reciente.', { t: 'tienda antes que colegio' }],
        ], 'Año menor: más antiguo, a la izquierda. Año mayor: más reciente, a la derecha.'),
        xpHaz('fichas', 'Tres casas se construyeron en años distintos. Pon cada año donde va.', ficha(['la más antigua', 'la del medio', 'la más reciente'], ['1790', '1874', '1952'], ['1874', '1952', '1790'], 'Compara los números: el menor es el más antiguo.'),
          '1790 es el número menor y 1952, el mayor.')],
      ['Desde cero: leer números romanos',
        xpMira('dibujo', 'Los siglos se escriben con **números romanos**: letras que valen cantidades. Aquí bastan tres: **I**, **V** y **X**.', { dib: romano, v: { t: '', l: [['I', '1'], ['V', '5'], ['X', '10']], k: 0, r: '' }, alto: 170 }, [
          ['La I vale uno, la V vale cinco y la X vale diez.', { k: 3, t: 'tres letras' }],
          ['Si la letra menor va después, se suma: VII es 5 y 1 y 1.', { l: [['V', '5'], ['I', '1'], ['I', '1']], r: 'VII = 7', t: 'sumar' }],
          ['Si la I va antes de la V, se resta: IV es 5 menos 1.', { l: [['I', '−1', 'ff'], ['V', '5']], r: 'IV = 4', t: 'restar' }],
          ['Lo mismo con la X: IX es 10 menos 1, o sea 9.', { l: [['I', '−1', 'ff'], ['X', '10']], r: 'IX = 9' }],
          ['Para el 13 se pone una X y después tres I.', { l: [['X', '10'], ['I', '1'], ['I', '1'], ['I', '1']], k: 4, r: 'XIII = 13', t: 'sumar' }],
          ['Y XIX es una X seguida de IX: 10 más 9, o sea 19.', { l: [['X', '10'], ['I', '−1', 'ff'], ['X', '10']], k: 3, r: 'XIX = 19', t: 'sumar y restar' }],
        ], 'I es 1, V es 5 y X es 10. Una letra menor detrás suma; una I delante de V o X resta.'),
        xpHaz('fichas', 'Pon a cada número romano su valor.', ficha(['XIV', 'XVI', 'XII'], ['14', '16', '12'], ['16', '15', '12', '14', '17'], 'Mira dónde está la I: delante de la V resta; detrás, suma.'),
          'XIV es 10 más 4; XVI, 10 más 6; XII, 10 más 2.')],
    ],
    previo: {
      'El siglo de un año': [['Paso a paso: por qué se suma uno',
        xpMira('dibujo', 'Antes del truco, entendamos **de dónde sale**. Contemos los siglos desde el primero, de cien en cien.', TA([['años 1 a 100', 'siglo I'], ['101 a 200', 'siglo II'], ['201 a 300', 'siglo III'], ['301 a 400', 'siglo IV']]), [
          ['Los primeros cien años, del 1 al 100, forman el siglo I.', { k: 1, on: 1 }],
          ['En el año 150 ya pasó un siglo completo y vas en el segundo, el II.', { k: 2, on: 2, r: '150: pasó 1, vas en el 2' }],
          ['En el año 250 pasaron dos siglos completos: vas en el III.', { k: 3, on: 3, r: '250: pasaron 2, vas en el 3' }],
          ['En el año 350 pasaron tres completos: vas en el IV. Siempre uno más.', { k: 4, on: 4, r: '350: pasaron 3, vas en el 4' }],
          ['Es como la edad: con 15 años cumplidos estás viviendo tu año número 16.', { on: 0, r: 'completos + 1' }],
          ['En un año de tres cifras, la primera dice los siglos completos: 850 es del IX.', { r: '850: 8 + 1 = 9, siglo IX' }],
        ], 'Las primeras cifras cuentan los siglos completos y tú vas en el siguiente: por eso se suma uno.'),
        xpHaz('fichas', 'Pon a cada año de tres cifras su siglo.', ficha(['año 450', 'año 720', 'año 130'], ['V', 'VIII', 'II'], ['VIII', 'IV', 'II', 'V', 'VII', 'I'], 'La primera cifra son los siglos que ya pasaron. ¿En cuál vas?'),
          '4 + 1 = V, 7 + 1 = VIII y 1 + 1 = II.')]],
    },
    luego: {
      'Desde cero: año, década y siglo': [['Paso a paso: dónde empieza y dónde termina',
        xpMira('dibujo', 'Un siglo y una década son tramos con **primer año** y **último año**, y no empiezan igual. Veamos despacio.', RA({ lo: 1200, hi: 1300, cada: 20, m: [[1201, 'empieza', 1], [1300, 'termina', 1]] }), [
          ['El siglo I empezó en el año 1 y terminó en el 100.', { t: 'siglo I: del 1 al 100' }],
          ['El siglo XIII empieza en 1201: un año que termina en 01.', { k: 1, t: 'siglo XIII' }],
          ['Y termina cien años después, en 1300: un año que termina en 00.', { k: 2, a: 1201, b: 1300, d: 'cien años' }],
          ['La década va distinto: la de 1240 empieza en 1240 y termina en 1249.', { a: 1240, b: 1249, d: 'década de 1240', t: 'década de 1240' }],
          ['Cuenta con los dedos desde 1240 hasta 1249: son diez años justos.', { t: '1240 a 1249: diez años' }],
          ['El año 1250 ya abre la década siguiente.', { a: 1250, b: 1259, d: 'década de 1250', t: 'la siguiente' }],
        ], 'Siglo: del año terminado en 01 al terminado en 00. Década: del terminado en 0 al terminado en 9.'),
        xpHaz('fichas', 'Completa cada tramo de tiempo.', ficha(['el siglo XII', 'la década de 1780', 'duración de un siglo'], ['1101 a 1200', '1780 a 1789', '100 años'], ['1780 a 1789', '1100 a 1199', '100 años', '1101 a 1200', '1780 a 1790'], 'El siglo empieza en 01; la década empieza en 0 y acaba en 9.'),
          'Siglo XII: 1101 a 1200. Década de 1780: 1780 a 1789.')]],
      'El siglo de un año': [['Paso a paso: tres años, tres siglos',
        xpMira('dibujo', 'Hagamos el truco con **tres años**, sin prisa: tapa las dos últimas cifras, suma uno y escribe en romanos.', TA([['1273', '?'], ['1645', '?'], ['1688', '?']], { k: 3 }), [
          ['Año 1273. Primero tapa las dos últimas cifras: queda 12.', { on: 1, f: [['1273', 'queda 12'], ['1645', '?'], ['1688', '?']] }],
          ['A 12 se le suma 1 y da 13. En romanos: siglo XIII.', { f: [['1273', '12 + 1: siglo XIII'], ['1645', '?'], ['1688', '?']] }],
          ['Año 1645: quedan 16; más 1 son 17. Es del siglo XVII.', { on: 2, f: [['1273', '12 + 1: siglo XIII'], ['1645', '16 + 1: siglo XVII'], ['1688', '?']] }],
          ['Año 1688: también quedan 16. Cae en el mismo siglo que 1645.', { on: 3, f: [['1273', '12 + 1: siglo XIII'], ['1645', '16 + 1: siglo XVII'], ['1688', '16 + 1: siglo XVII']] }],
          ['Dos años distintos pueden compartir siglo: cada siglo guarda cien años.', { on: 0, r: 'varios años, un mismo siglo' }],
        ], 'Dos primeras cifras, más uno, en romanos. Años distintos pueden caer en el mismo siglo.'),
        xpHaz('fichas', 'Pon a cada año su siglo.', ficha(['año 1362', 'año 1534', 'año 1127'], ['XIV', 'XVI', 'XII'], ['XVI', 'XI', 'XII', 'XIII', 'XIV', 'XV'], 'Tapa las dos últimas cifras y suma uno a lo que queda.'),
          '13 + 1 = XIV, 15 + 1 = XVI y 11 + 1 = XII.')]],
      'Cuánto tiempo pasó': [['Paso a paso: restar años sin enredarse',
        xpMira('dibujo', 'Restar es hallar **cuánto falta** para ir de un número a otro. Con años se puede hacer por **saltos**.', RA({ lo: 1860, hi: 1940, cada: 20, m: [[1876, 'puente', 0], [1913, 'tren', 0]] }), [
          ['Un puente se hizo en 1876 y el tren llegó en 1913.', { k: 2, t: '¿cuántos años pasaron?' }],
          ['Primer salto: de 1876 hasta 1900. Son 24 años.', { a: 1876, b: 1900, d: '24 años', t: 'primer salto' }],
          ['Segundo salto: de 1900 hasta 1913. Son 13 años.', { a: 1900, b: 1913, d: '13 años', t: 'segundo salto' }],
          ['Sumamos los dos saltos: 24 más 13 son 37 años.', { a: 1876, b: 1913, d: '37 años', t: '24 + 13 = 37' }],
          ['Es lo mismo que restar 1913 menos 1876: el año reciente va primero.', { t: '1913 − 1876 = 37' }],
          ['Si solo te dan una década, la de 1910, el resultado es aproximado: unos 40 años.', { b: 1915, d: 'unos 40 años', t: 'con una década: aproximado' }],
        ], 'Resta el año antiguo al reciente. Si te enredas, salta hasta el año redondo y suma los saltos.'),
        xpHaz('fichas', 'Haz los saltos y pon cuántos años pasaron.', ficha(['de 1887 a 1904', 'de 1790 a 1806', 'de 1668 a 1700'], ['17 años', '16 años', '32 años'], ['16 años', '27 años', '32 años', '17 años', '42 años'], 'Salta primero hasta el año terminado en 00 y luego lo que falte.'),
          '13 + 4 = 17, 10 + 6 = 16 y de 1668 a 1700 hay 32.')]],
      'La línea de tiempo': [['Paso a paso: ordenar años y décadas',
        xpMira('dibujo', 'Un texto no siempre cuenta los hechos en orden. Para armar la línea, busca la **fecha** de cada uno y ubícalo.', RA({ lo: 1800, hi: 1900, cada: 20, m: [[1847, 'imprenta', 1], [1825, 'escuela', 0], [1862, 'molino', 0], [1884, 'puerto', 1]] }), [
          ['La imprenta llegó en 1847. La marcamos en la raya.', { k: 1, t: 'imprenta: 1847' }],
          ['La escuela es «de la década de 1820»: va entre 1820 y 1829.', { k: 2, a: 1820, b: 1829, d: 'años 20', t: 'va antes de la imprenta' }],
          ['«Los años 20» es otra forma de nombrar la década, aquí la de 1820.', { t: 'años 20 = década de 1820' }],
          ['El molino es de 1862: queda después de la imprenta.', { k: 3, d: '', t: 'molino: 1862' }],
          ['El puerto es de la década de 1880: queda de último.', { k: 4, a: 1880, b: 1889, d: 'años 80', t: 'puerto: década de 1880' }],
          ['Orden final, de izquierda a derecha: escuela, imprenta, molino y puerto.', { d: '', t: 'del más antiguo al más reciente' }],
        ], 'Anota la fecha de cada hecho; una década ocupa su tramo. Luego ordena de menor a mayor.'),
        xpHaz('fichas', 'Ordena: la fuente es de 1858, el estadio de la década de 1870 y el hospital de 1834.', ficha(['primero', 'segundo', 'tercero'], ['el hospital', 'la fuente', 'el estadio'], ['la fuente', 'el estadio', 'el hospital'], 'Ubica cada fecha: el número menor va primero.'),
          '1834, luego 1858 y al final la década de 1870.')],
      ['Las épocas de la historia de Colombia',
        xpMira('dibujo', 'Los historiadores parten el tiempo en **épocas** o **periodos**: tramos largos que tienen algo en común y un nombre.', TA([['antes de 1500', 'pueblos originarios'], ['hacia 1500 a 1550', 'la Conquista'], ['hacia 1550 a 1810', 'la Colonia'], ['1810 a 1819', 'la Independencia'], ['después de 1819', 'la República']], { al: 34 }), [
          ['Antes de 1500 aquí vivían pueblos originarios, como los muiscas y los taironas.', { k: 1, on: 1 }],
          ['Al llegar los españoles vino la Conquista: se tomaron estas tierras por la fuerza.', { k: 2, on: 2 }],
          ['Después vino la Colonia: España gobernó estas tierras hasta comienzos del siglo XIX.', { k: 3, on: 3 }],
          ['La Independencia fue la lucha para dejar de depender de España.', { k: 4, on: 4 }],
          ['Luego el país empezó a gobernarse por sí mismo: la República, que llega hasta hoy.', { k: 5, on: 5 }],
          ['«Hacia» avisa que el año es aproximado: las épocas no cambian en un solo día.', { on: 0, r: 'hacia = más o menos' }],
          ['Un hecho también se ubica por su siglo: algo de 1946 es del siglo XX.', { r: '1946: siglo XX' }],
        ], 'Conquista, Colonia, Independencia y República. El año de un hecho dice en qué época cae.'),
        xpHaz('fichas', '¿De qué periodo es cada hecho? Un virreinato era una gran región que España gobernaba por medio de un virrey.', ficha(['virreinato, 1717', 'Pantano de Vargas, 1819', 'voto femenino, 1957'], ['la Colonia', 'la Independencia', 'el siglo XX'], ['el siglo XX', 'la Colonia', 'la Conquista', 'la Independencia'], 'Busca en qué tramo de años cae cada fecha.'),
          '1717 es de la Colonia, la batalla de 1819 de la Independencia y 1957 del siglo XX.')]],
      'Más difícil: los años que terminan en 00': [['Paso a paso: desmentir una fecha',
        xpMira('hoja', '**Desmentir** es mostrar con una prueba que una afirmación es falsa. La prueba es una oración que choca con ella.', { paras: [['«El siglo XX empezó en 1900».'], ['El año 1900 fue el último del siglo XIX.', 'Una escuela del pueblo abrió ese año.', 'El calendario siguió su marcha.']] }, [
          ['Alguien apuesta esto. Primero entiende bien qué está afirmando.', { luz: [0], nota: { 0: 'afirmación' } }],
          ['Asegura que 1900 fue el primer año del siglo XX.', { luz: [0] }],
          ['La primera oración de abajo dice que 1900 fue el último año del siglo XIX.', { luz: [1] }],
          ['Un año no puede cerrar el XIX y abrir el XX a la vez: esa es la prueba.', { luz: [1], nota: { 1: 'la prueba' } }],
          ['La de la escuela habla de 1900, pero no dice cuándo empieza el siglo.', { luz: [2] }],
          ['Repetir el mismo año no basta: la prueba tiene que contradecir la apuesta.', { luz: [1] }],
        ], 'Para desmentir, busca la oración que no puede ser cierta al mismo tiempo que la afirmación.'),
        xpHaz('hoja', 'Alguien dice: «la década de 1850 terminó en 1860». Toca la oración que lo **desmiente**.', { modo: 'toca', meta: [1], paras: [['La década de 1850 trajo un camino nuevo.'], ['Esa década va de 1850 a 1859.'], ['En 1860 se abrió una droguería.']], pista: 'Busca la oración que dice cuál fue el último año de la década.' },
          'Si la década va hasta 1859, no pudo terminar en 1860.')],
      ['Lo dice, se deduce o no está',
        xpMira('hoja', 'Sobre un texto, una frase puede estar **escrita**, **deducirse** de lo escrito o no tener de dónde salir.', { letras: ['T', 'T', 'a', 'b', 'c'], paras: [['El teatro del pueblo abrió en 1904.'], ['El mercado cubierto abrió en 1932.'], ['El teatro abrió en 1904.'], ['El teatro es más antiguo que el mercado.'], ['El teatro es más bonito que el mercado.']] }, [
          ['Arriba está el texto, marcado con T. Abajo hay tres frases para revisar.', { luz: [0, 1] }],
          ['La a repite lo que está escrito: el texto lo dice.', { luz: [0, 2], nota: { 2: 'lo dice' } }],
          ['La b no está escrita, pero sale de comparar 1904 con 1932.', { luz: [0, 1, 3], nota: { 3: 'se deduce' } }],
          ['Deducir es sacar algo seguro a partir de lo escrito: comparando o restando.', { luz: [3] }],
          ['La c habla de belleza y el texto no dice nada de eso.', { luz: [4], nota: { 4: 'no está' } }],
          ['Restar también es deducir: entre las dos aperturas pasaron 28 años.', { luz: [0, 1] }],
        ], 'Lo dice: está escrito. Se deduce: sale de comparar o restar. No está: no hay de dónde sacarlo.'),
        xpHaz('hoja', 'Texto: «El faro se encendió en 1866 y el muelle se terminó en 1890». Pon al margen cómo sabemos cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no está'], meta: [1, 2, 0], paras: [['El faro es más antiguo que el muelle.'], ['El faro era el más alto de la costa.'], ['El muelle se terminó en 1890.']], pista: 'Primero busca la frase que está escrita tal cual; luego, la que sale de comparar.' },
          'Comparar los años permite deducir; la altura no aparece; lo del muelle está escrito.')],
      ['La pregunta con EXCEPTO',
        xpMira('hoja', '**Excepto** quiere decir «menos». La pregunta trae varias opciones que cumplen y una sola que **no**: esa se elige.', { letras: ['?', 'a', 'b', 'c', 'd'], paras: [['En el siglo XIX pasó todo esto, EXCEPTO:'], ['La Constitución de Cúcuta, en 1821.'], ['La ley que acabó con la esclavitud, en 1851.'], ['La fundación de Santa Marta, en 1525.'], ['El ferrocarril de Panamá, en 1855.']] }, [
          ['Lee la pregunta: pide lo que NO ocurrió en el siglo XIX.', { luz: [0] }],
          ['La a es de 1821: 18 más 1, siglo XIX. Esta sí cumple.', { luz: [1], nota: { 1: 'sí' } }],
          ['La b es de 1851 y la d de 1855: también son del XIX.', { luz: [2, 4], nota: { 2: 'sí', 4: 'sí' } }],
          ['La c es de 1525: 15 más 1, siglo XVI. No es del XIX.', { luz: [3], nota: { 3: 'intrusa' } }],
          ['La respuesta es la que no cumple, la c. La llamamos la intrusa.', { luz: [3] }],
          ['Antes de marcar, relee: ¿piden la que cumple o la que no?', { luz: [0] }],
        ], 'Con EXCEPTO, revisa cada opción con su año y elige la única que no cumple.'),
        xpHaz('hoja', 'En la década de 1840 pasó todo esto, **excepto** una cosa. Toca la intrusa.', { modo: 'toca', meta: [2], paras: [['Abrió una droguería en 1842.'], ['Se pintó el puente en 1847.'], ['Nació la banda de música en 1852.'], ['Se sembró una ceiba en 1840.']], pista: 'La década va de un año terminado en 0 a uno terminado en 9.' },
          '1852 ya es de la década de 1850.')],
      ['Errores que quitan puntos',
        xpMira('dibujo', 'Antes de la pregunta final, mira los **cuatro errores** más comunes. A la izquierda, el error; a la derecha, lo correcto.', TA([['1750: siglo XVII', '1750: siglo XVIII', 'ff'], ['1800: siglo XIX', '1800: siglo XVIII', 'ff'], ['década 1870 a 1880', 'década 1870 a 1879', 'ff'], ['1840 − 1905', '1905 − 1840 = 65', 'ff']], { t: 'error y corrección' }), [
          ['Error uno: quedarse con las dos primeras cifras. A 17 le falta sumar uno.', { k: 1 }],
          ['Error dos: sumar uno a un año terminado en 00. El 1800 cierra el XVIII.', { k: 2 }],
          ['Error tres: alargar la década. La de 1870 acaba en 1879.', { k: 3 }],
          ['Error cuatro: restar al revés. El año reciente va primero.', { k: 4 }],
          ['Antes de marcar, revisa las cifras, el 00, la década y la resta.', { r: 'revisa antes de marcar' }],
        ], 'Suma uno, cuida los años en 00, cierra la década en 9 y resta el antiguo al reciente.'),
        xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [2], paras: [['1620 es del siglo XVI.'], ['La década de 1710 llega hasta 1720.'], ['1600 es del siglo XVI.'], ['De 1855 a 1870 pasaron 25 años.']], pista: 'Revisa una por una: la suma, la década, el año en 00 y la resta.' },
          '1600 termina en 00: es el último año del siglo XVI.')]],
    },
    practica: {
      'Paso a paso: dónde empieza y dónde termina': ['sc-camino'],
      'Paso a paso: tres años, tres siglos': ['sc-pinta'],
      'Paso a paso: ordenar años y décadas': ['sc-linea'],
      'Las épocas de la historia de Colombia': ['sc-ruta'],
      'Paso a paso: desmentir una fecha': ['sc-fuente'],
      'Lo dice, se deduce o no está': ['sc-grafica'],
      'La pregunta con EXCEPTO': ['sc-causa'],
    },
    cierre: 'Fechas, números romanos, décadas, siglos, restas, líneas de tiempo, épocas de Colombia y cómo comprobarlo en un texto.',
  });

  // ------------------------------------------------------------------------------------------------ lección 2: el mapa
  // El salón visto desde arriba (v.c = 0) o una costa (v.c = 1).
  const salon = (v, K) => {
    let h = '';
    const k = Math.round(v.k);
    if (v.c < 0.5) {
      if (k >= 1) h += K.r(60, 14, 220, 150, 'fn', 4) + K.r(272, 106, 10, 34, 'ff', 2) + K.t(310, 128, 'puerta', 's');
      if (k >= 2) h += K.r(110, 22, 120, 9, 'fa', 2) + K.t(170, 50, 'tablero', 's');
      if (k >= 3) { for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) h += K.r(92 + i * 62, 66 + j * 34, 32, 20, 'fg', 4); h += K.t(170, 146, 'pupitres', 's'); }
    } else h = K.r(30, 14, 140, 140, 'fa', 4) + K.r(170, 14, 140, 140, 'fo', 4) + K.l(170, 14, 170, 154, 'lg gr') + K.t(100, 88, 'mar') + K.t(240, 88, 'tierra') + K.t(170, 172, 'la costa', 'tg');
    return h + K.t(170, 194, v.r || '', 'ta');
  };
  // Plano de un pueblo: v.p cuántos lugares se ven; v.on lugar resaltado.
  const LUGARES = [[150, 100, 'plaza'], [150, 36, 'escuela'], [252, 100, 'mercado'], [56, 100, 'parque'], [150, 156, 'hospital'], [252, 40, 'biblioteca']];
  const plano = (v, K) => {
    let h = K.r(8, 6, 324, 190, 'fn', 10);
    LUGARES.forEach(([x, y, t], i) => { h += K.f(Math.min(1, v.p - i), K.c(x, y, 9, Math.round(v.on) === i + 1 ? 'fo' : 'fa') + K.t(x, y + 25, t, 's')); });
    return h + K.l(300, 142, 300, 170, 'lg') + K.l(286, 156, 314, 156, 'lg') + K.t(300, 138, 'N', 's tg') + K.t(300, 186, 'S', 's tm') + K.t(321, 161, 'E', 's tm') + K.t(278, 161, 'O', 's tm');
  };
  // Cuadro de convenciones: v.k cuántas filas; v.on la resaltada.
  const leyenda = (v, K) => {
    let h = K.t(170, 22, 'Convenciones', 'ta');
    ['ciudad', 'capital', 'río', 'carretera', 'frontera'].forEach((t, i) => {
      const y = 46 + i * 32;
      const s = [K.c(80, y, 7, 'fg'),
        K.p([[80, y - 11], [83, y - 3], [91, y - 3], [85, y + 2], [87, y + 10], [80, y + 5], [73, y + 10], [75, y + 2], [69, y - 3], [77, y - 3]], 'ff'),
        K.pl([[56, y + 3], [68, y - 5], [82, y + 4], [94, y - 4], [106, y + 2]], 'la gr'),
        K.l(56, y, 106, y, 'lf gr'),
        K.l(56, y, 70, y, 'lg gr') + K.l(76, y, 90, y, 'lg gr') + K.l(96, y, 106, y, 'lg gr')][i];
      h += K.f(Math.min(1, v.k - i), K.r(40, y - 14, 260, 28, Math.round(v.on) === i + 1 ? 'fo' : 'fn', 7) + s + K.t(140, y + 5, t, '', 'start'));
    });
    return h + K.t(170, 212, v.r || '', 'tg');
  };
  // Regla sobre el mapa: v.cm centímetros medidos con la escala 1 cm = 40 km.
  const medida = (v, K) => {
    const X = i => 26 + i * 36, cm = Math.round(v.cm);
    let h = K.t(170, 20, v.t || '', 'ta') + K.c(X(0), 54, 7, 'ff') + K.t(X(0), 40, 'A', 's');
    if (v.cm > 0.05) h += K.l(X(0), 54, X(v.cm), 54, 'la gr') + K.c(X(v.cm), 54, 7, 'ff') + K.t(X(v.cm), 40, 'B', 's');
    h += K.r(18, 70, 304, 28, 'fg', 4);
    for (let i = 0; i <= 8; i++) h += K.l(X(i), 70, X(i), 78, 'lm') + K.t(X(i), 93, i, 's');
    for (let i = 1; i <= cm; i++) h += K.t(X(i), 118, i * 40, 's ta');
    return h + K.t(170, 138, 'arriba: cm · abajo: km', 's tm') + K.t(170, 166, v.r || '', 'b tg');
  };
  // Esquema de vecinos de Colombia, sin escala: v.m muestra los mares; v.k cuántos países.
  const vecinos = (v, K) => {
    const caja = (x, y, w, t, c) => K.r(x - w / 2, y - 13, w, 26, c, 8) + K.t(x, y + 5, t, 's');
    let h = caja(170, 104, 104, 'Colombia', 'fo');
    h += K.f(v.m, caja(172, 28, 104, 'mar Caribe', 'fa') + caja(52, 104, 90, 'o. Pacífico', 'fa'));
    [[56, 52, 76, 'Panamá'], [284, 76, 88, 'Venezuela'], [280, 146, 72, 'Brasil'], [172, 176, 64, 'Perú'], [62, 156, 78, 'Ecuador']].forEach(([x, y, w, t], i) => { h += K.f(Math.min(1, v.k - i), caja(x, y, w, t, 'fg')); });
    return h + K.t(170, 212, v.r || '', 'ta');
  };

  xpDetalla('icf-sc-bases-2', {
    antes: [
      ['Desde cero: mirar desde arriba',
        xpMira('dibujo', 'Empecemos desde cero. Para entender un mapa, primero aprende a **mirar un lugar desde arriba**.', { dib: salon, v: { k: 0, c: 0, r: '' }, alto: 204 }, [
          ['Imagina tu salón visto desde el techo, como lo vería una mosca.', { k: 1, r: 'visto desde arriba' }],
          ['El tablero se ve como una raya delgada junto a una pared.', { k: 2 }],
          ['Cada pupitre se ve como un cuadrito. El orden de las cosas se conserva.', { k: 3, r: 'pequeño, pero en orden' }],
          ['Un territorio es una porción de tierra con sus aguas: un barrio o un país.', { r: 'territorio' }],
          ['La costa es la orilla donde la tierra se encuentra con el mar.', { c: 1, r: '' }],
          ['Dibujar un territorio desde arriba y en pequeño es hacer un mapa.', { r: 'eso es un mapa' }],
        ], 'Un mapa es un territorio visto desde arriba y dibujado más pequeño, sin perder el orden de las cosas.'),
        xpHaz('fichas', 'Pon cada palabra junto a lo que significa.', ficha(['el suelo de tu barrio', 'donde llegan las olas', 'tu barrio en un papel'], ['territorio', 'costa', 'mapa'], ['costa', 'mapa', 'tablero', 'territorio'], 'Una palabra es el lugar real, otra su orilla y otra el dibujo.'),
          'Territorio: la tierra real. Costa: su orilla con el mar. Mapa: el dibujo.')],
    ],
    luego: {
      'Desde cero: qué es un mapa': [['Paso a paso: el título del mapa',
        xpMira('dibujo', 'El **título** es la frase que dice de qué trata el mapa. El mismo país puede tener muchos mapas distintos.', TA([['Ríos', 'por dónde corre el agua'], ['Vías', 'carreteras para viajar'], ['Población', 'dónde vive la gente'], ['Relieve', 'montañas y llanuras']], { t: 'título y para qué sirve' }), [
          ['Un mapa de ríos muestra por dónde corre el agua.', { k: 1, on: 1 }],
          ['Un mapa de vías muestra las carreteras: sirve para planear un viaje.', { k: 2, on: 2 }],
          ['Un mapa de población muestra dónde vive mucha gente y dónde poca.', { k: 3, on: 3 }],
          ['Un mapa de relieve muestra la forma del suelo: montañas y llanuras.', { k: 4, on: 4 }],
          ['Si buscas carreteras en un mapa de ríos, no las vas a encontrar.', { on: 0, r: 'cada mapa escoge qué mostrar' }],
          ['Por eso el título se lee antes que cualquier otra cosa.', { r: 'primero, el título' }],
        ], 'El título avisa qué muestra el mapa: así sabes si te sirve para tu pregunta.'),
        xpHaz('fichas', 'Pon el mapa que escogerías para cada pregunta.', ficha(['quieres ir a pescar', 'vas a viajar en bus', 'cuentas habitantes'], ['Ríos', 'Vías', 'Población'], ['Vías', 'Relieve', 'Población', 'Ríos'], 'Piensa qué dibuja cada mapa. Uno de los cuatro no se usa.'),
          'Para pescar, ríos; para el bus, vías; para los habitantes, población.')]],
      'Los puntos cardinales': [['Paso a paso: orientarse en un pueblo',
        xpMira('dibujo', 'Probemos la rosa en un **plano**, el mapa de un lugar pequeño. Hay que decir **desde dónde** se mira: aquí, desde la plaza.', { dib: plano, v: { p: 0, on: 0 }, alto: 200 }, [
          ['La plaza está en el centro. La rosa dice que el norte está arriba.', { p: 1, on: 1 }],
          ['La escuela está arriba de la plaza: queda al norte.', { p: 2, on: 2 }],
          ['El mercado está a la derecha: al oriente, el lado por donde sale el Sol.', { p: 3, on: 3 }],
          ['El parque está a la izquierda: al occidente, por donde el Sol se oculta.', { p: 4, on: 4 }],
          ['El hospital está abajo de la plaza: queda al sur.', { p: 5, on: 5 }],
          ['La biblioteca está arriba y a la derecha: queda al nororiente.', { p: 6, on: 6 }],
        ], 'Fija desde dónde miras: arriba norte, abajo sur, derecha oriente e izquierda occidente.'),
        xpHaz('dibujo', 'Mirando desde la plaza, arrastra el punto a un lugar que quede al **suroccidente**.', { dib: plano, v: { p: 6, on: 0, x: 200, y: 72 }, alto: 200,
          cumple: v => v.x <= 120 && v.y >= 128, sol: { x: 80, y: 160 },
          manijas: [{ k: ['x', 'y'], min: [20, 18], max: [320, 184], paso: [2, 2], r: 12, en: v => [v.x, v.y], de: (a, b) => [a, b] }],
          dice: v => (v.x <= 120 && v.y >= 128 ? 'Está al suroccidente.' : 'Sur y occidente a la vez: combina las dos direcciones.'), pista: 'El sur está abajo y el occidente, a la izquierda.' },
          'Suroccidente es abajo y a la izquierda de la plaza.')]],
      'Colombia en el mapa': [['Paso a paso: costas y fronteras',
        terrHaz({ texto: 'Un país **limita** con lo que lo toca: con el mar tiene **costa** y con otro país, **frontera**. Veamos uno por uno.',
          idea: 'Dos mares dan las costas; Panamá, Venezuela, Brasil, Perú y Ecuador, las fronteras de tierra.', base: 'mundo', caja: 'suramerica',
          momentos: [
            { dice: 'Este es el mapa real de Suramérica. Colombia queda en la esquina del noroccidente.', enciende: ['COL'] },
            { dice: 'Al norte, el mar Caribe; al occidente, el océano Pacífico: dos costas.', capas: { mares: true } },
            { dice: 'Fronteras de tierra: Panamá al noroccidente y Venezuela al oriente.', pinta: { PAN: 'k2', VEN: 'k2' }, nombres: ['PAN', 'VEN'] },
            { dice: 'Siguen Brasil al suroriente y Perú al sur.', pinta: { BRA: 'k3', PER: 'k3' }, nombres: ['BRA', 'PER'] },
            { dice: 'Y Ecuador al suroccidente. Por tierra son cinco vecinos en total.', pinta: { ECU: 'k4' }, nombres: ['ECU'] },
            { dice: 'Bolivia, Chile o Argentina quedan lejos: no tocan a Colombia.', nombres: ['BOL', 'CHL', 'ARG'] },
            { dice: 'Una pregunta con EXCEPTO pide la intrusa: el país que no está en la lista.' },
          ] }),
        xpHaz('hoja', 'Todos estos limitan por tierra con Colombia, **excepto** uno. Toca la intrusa.', { modo: 'toca', meta: [2], paras: [['Perú'], ['Ecuador'], ['Argentina'], ['Venezuela']], pista: 'Repasa los cinco vecinos, empezando por el noroccidente.' },
          'Argentina está lejos, en el sur del continente.')]],
      'Regiones y departamentos': [['Lo dice, se deduce o no está',
        xpMira('hoja', 'Con un texto sobre lugares, revisa cada frase: ¿está **escrita**, se **deduce** o no hay de dónde sacarla?', { letras: ['T', 'T', 'a', 'b', 'c'], paras: [['La Loma queda a la orilla de un río.'], ['Por ese río pasan lanchas todo el año.'], ['A La Loma se puede llegar en lancha.'], ['La Loma está junto a un río.'], ['La Loma es un pueblo muy grande.']] }, [
          ['Leemos el texto, marcado con T, y luego revisamos tres frases.', { luz: [0, 1] }],
          ['La b está escrita casi igual: el texto lo dice.', { luz: [0, 3], nota: { 3: 'lo dice' } }],
          ['La a no está escrita, pero sale de juntar dos datos: río y lanchas.', { luz: [0, 1, 2], nota: { 2: 'se deduce' } }],
          ['Deducir es llegar a algo seguro uniendo lo escrito, sin inventar datos.', { luz: [2] }],
          ['La c habla del tamaño y nadie lo menciona: no está.', { luz: [4], nota: { 4: 'no está' } }],
          ['Que algo pueda ser verdad en la vida real no significa que el texto lo diga.', { luz: [4] }],
        ], 'Lo dice: está escrito. Se deduce: sale de unir datos del texto. No está: habría que inventarlo.'),
        xpHaz('hoja', 'Texto: «Sol Alto está en la montaña, a 2 900 metros de altura, y allí hace frío». Pon al margen cómo sabemos cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no está'], meta: [2, 0, 1], paras: [['Sol Alto tiene mil habitantes.'], ['En Sol Alto hace frío.'], ['Para ir de la playa a Sol Alto hay que subir.']], pista: 'Busca primero la frase escrita; luego, la que sale de pensar en la altura.' },
          'El frío está escrito, la subida se deduce de la altura y de los habitantes no se dice nada.')],
      ['Casi siempre no es siempre',
        xpMira('hoja', 'Una frase puede sonar igual al texto y decir **otra cosa**. Vigila palabras como «todos», «siempre», «casi» y «algunos».', { letras: ['T', 'T', 'a', 'b', 'c'], paras: [['En la costa casi siempre hace calor.'], ['Algunas ciudades del país tienen puerto.'], ['En la costa siempre hace calor.'], ['Todas las ciudades del país tienen puerto.'], ['Hay ciudades del país con puerto.']] }, [
          ['«Siempre» no deja excepciones; «casi siempre» sí deja algunas.', { luz: [0] }],
          ['La a borró el «casi»: dice más de lo que dice el texto.', { luz: [0, 2], nota: { 2: 'no lo dice' } }],
          ['«Algunas» es una parte. La b la cambió por «todas»: exagera.', { luz: [1, 3], nota: { 3: 'exagera' } }],
          ['La c usa otras palabras, pero dice lo mismo que el texto.', { luz: [1, 4], nota: { 4: 'lo dice' } }],
          ['Hay frases que suenan ciertas y el texto ni las menciona: tampoco cuentan.', { luz: [] }],
          ['La prueba es señalar con el dedo la oración del texto que respalda la frase.', { luz: [1] }],
        ], 'Compara palabra por palabra: «todos» y «siempre» dicen más que «algunos» y «casi siempre».'),
        xpHaz('hoja', 'El texto dice: «Muchos pueblos del Llano crían ganado». Toca la frase que **sí** dice lo mismo.', { modo: 'toca', meta: [1], paras: [['Todos los pueblos del Llano crían ganado.'], ['Bastantes pueblos llaneros crían ganado.'], ['Solo en el Llano se cría ganado.'], ['El mejor ganado es el del Llano.']], pista: '«Muchos» no es «todos» ni «solo», y tampoco compara calidades.' },
          '«Bastantes» conserva la idea de «muchos».')]],
      'Más difícil: dónde queda una cosa respecto a otra': [['Errores que quitan puntos',
        xpMira('dibujo', 'Antes de la pregunta final, mira **cuatro errores** frecuentes. A la izquierda, el error; a la derecha, lo correcto.', TA([['sumar la escala', 'se multiplica', 'ff'], ['derecha: occidente', 'derecha: oriente', 'ff'], ['región = depto.', 'son divisiones distintas', 'ff'], ['adivinar símbolos', 'leer las convenciones', 'ff']], { t: 'error y corrección' }), [
          ['Error uno: sumar centímetros y kilómetros. Con la escala se multiplica.', { k: 1 }],
          ['Error dos: cruzar los lados. Con el norte arriba, la derecha es oriente.', { k: 2 }],
          ['Error tres: confundir región natural con departamento, que se abrevia «depto.».', { k: 3 }],
          ['Error cuatro: adivinar un símbolo sin mirar las convenciones.', { k: 4 }],
          ['Y recuerda mirar desde qué lugar te preguntan la dirección.', { r: '¿desde dónde miras?' }],
        ], 'Multiplica con la escala, cuida oriente y occidente, distingue las divisiones y lee las convenciones.'),
        xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [3], paras: [['Con 1 cm = 60 km, 2 cm son 62 km.'], ['Con el norte arriba, la izquierda es el oriente.'], ['El Meta es una región natural, no un departamento.'], ['Con el norte arriba, abajo queda el sur.']], pista: 'Revisa la escala, los lados y las dos clases de división.' },
          'Abajo es el sur. Las otras suman la escala, cruzan los lados o confunden las divisiones.')]],
    },
    previo: {
      'Colombia en el mapa': [['Las convenciones, el idioma del mapa',
        xpMira('dibujo', 'Un **símbolo** es un dibujito que representa algo. Las **convenciones** son el cuadro que dice qué es cada símbolo.', { dib: leyenda, v: { k: 0, on: 0, r: '' }, alto: 222 }, [
          ['En este mapa, un punto representa una ciudad.', { k: 1, on: 1 }],
          ['Una estrella marca la capital, la ciudad donde está el gobierno.', { k: 2, on: 2 }],
          ['Una línea azul que serpentea es un río.', { k: 3, on: 3 }],
          ['Una línea naranja es una carretera.', { k: 4, on: 4 }],
          ['La raya cortada es una frontera: donde termina un país y empieza otro.', { k: 5, on: 5 }],
          ['Cada mapa escoge sus símbolos: por eso se lee su cuadro antes de adivinar.', { on: 0, r: 'lee el cuadro de ese mapa' }],
        ], 'Las convenciones explican los símbolos de ese mapa. Léelas antes de interpretar un dibujo.'),
        xpHaz('fichas', 'Otro mapa usa: ▲ montaña, ✚ hospital, ■ colegio y ● pueblo. Pon el símbolo que buscarías.', ficha(['necesitas un médico', 'vas a clase', 'quieres escalar'], ['✚', '■', '▲'], ['■', '▲', '●', '✚'], 'Relee la lista de símbolos que usa este mapa.'),
          'Hospital ✚, colegio ■ y montaña ▲.')],
      ['Paso a paso: medir con la escala',
        xpMira('dibujo', 'La **escala** dice cuánto mide de verdad cada **centímetro** (cm) del mapa. La distancia real se da en **kilómetros** (km).', { dib: medida, v: { cm: 0, t: '', r: '' }, alto: 178 }, [
          ['Un kilómetro son mil metros. En este mapa, un centímetro vale 40.', { t: 'escala: 1 cm = 40 km' }],
          ['De A hasta B hay un centímetro: 40 kilómetros reales. El punto · se lee «por».', { cm: 1, r: '1 · 40 = 40 km' }],
          ['Con dos centímetros hay dos tramos de 40: 80 kilómetros.', { cm: 2, r: '2 · 40 = 80 km' }],
          ['Con siete centímetros hay siete tramos de 40: 280 kilómetros.', { cm: 7, r: '7 · 40 = 280 km' }],
          ['Multiplicar es eso: repetir el 40 tantas veces como centímetros midas.', { t: 'centímetros · kilómetros' }],
          ['Sumar no sirve: 7 más 40 da 47, y esa no es la distancia.', { r: 'no es 7 + 40' }],
          ['La escala mide en línea recta; por carretera el camino suele ser más largo.', { r: '280 km en línea recta' }],
        ], 'Distancia real = centímetros del mapa por los kilómetros que vale cada uno. Se multiplica.'),
        xpHaz('fichas', 'Ahora la escala es **1 cm = 30 km**. Pon la distancia real de cada medida.', ficha(['2 cm en el mapa', '7 cm en el mapa', '9 cm en el mapa'], ['60 km', '210 km', '270 km'], ['39 km', '210 km', '270 km', '32 km', '60 km'], 'Repite el 30 tantas veces como centímetros haya.'),
          '2 · 30 = 60, 7 · 30 = 210 y 9 · 30 = 270.')],
      ['Cuatro pasos para leer un mapa',
        xpMira('dibujo', 'Ya conoces las cuatro ayudas. Úsalas **en este orden** antes de responder cualquier pregunta sobre un mapa.', TA([['1. título: ¿qué muestra?'], ['2. orientación: ¿dónde está el norte?'], ['3. convenciones: ¿qué es cada símbolo?'], ['4. escala: ¿cuánto mide de verdad?']], { fl: 1 }), [
          ['Primero el título: así sabes si este mapa trata de lo que te preguntan.', { k: 1, on: 1 }],
          ['Segundo, ubica el norte: sin él no sabes hacia dónde queda nada.', { k: 2, on: 2 }],
          ['Tercero, las convenciones: así entiendes cada dibujito.', { k: 3, on: 3 }],
          ['Cuarto, la escala: con ella calculas distancias reales.', { k: 4, on: 4 }],
          ['Cada pregunta se responde con una ayuda: «¿qué tan lejos?» pide la escala.', { on: 4, r: '¿qué tan lejos? escala' }],
          ['Y «¿qué es esta marca?» pide las convenciones.', { on: 3, r: '¿qué marca? convenciones' }],
        ], 'Título, norte, convenciones y escala: en ese orden, y cada pregunta tiene su ayuda.'),
        xpHaz('fichas', 'Pon la ayuda del mapa que resuelve cada duda.', ficha(['¿es de ríos o de vías?', 'ves un cuadrito raro', 'vas a medir un viaje', 'buscas el occidente'], ['el título', 'las convenciones', 'la escala', 'la orientación'], ['la escala', 'la orientación', 'el título', 'las convenciones'], 'Piensa: ¿la duda es sobre el tema, un símbolo, una distancia o una dirección?'),
          'Tema: título. Símbolo: convenciones. Distancia: escala. Dirección: orientación.')]],
      'Regiones y departamentos': [['Paso a paso: dos maneras de dividir',
        xpMira('dibujo', 'Un país grande se parte en trozos para entenderlo y para gobernarlo. Son **dos maneras distintas** de partirlo.', TA([['región natural', 'paisaje y clima parecidos'], ['departamento', 'tiene gobernador'], ['ejemplo: Meta', 'capital: Villavicencio'], ['Distrito Capital', 'Bogotá, aparte']]), [
          ['Una región natural agrupa lugares con paisajes y climas parecidos.', { k: 1, on: 1 }],
          ['La selva forma una región y las montañas, otra: las marca la naturaleza.', { r: 'la marca la naturaleza' }],
          ['Un departamento es una división para gobernar: tiene gobernador y capital.', { k: 2, on: 2, r: '' }],
          ['El Meta es un departamento de los Llanos; su capital es Villavicencio.', { k: 3, on: 3 }],
          ['Bogotá es el Distrito Capital: se organiza aparte y allí está el gobierno nacional.', { k: 4, on: 4 }],
          ['Una misma región natural puede abarcar varios departamentos.', { on: 0, r: 'dos divisiones, un mismo país' }],
        ], 'Regiones: las marca la naturaleza. Departamentos y Distrito Capital: organizan el gobierno.'),
        xpHaz('hoja', 'Toca la única frase que describe una **región natural**.', { modo: 'toca', meta: [1], paras: [['Nariño, con su gobernador y su capital, Pasto.'], ['La Amazonía, tierras de selva y mucha lluvia.'], ['Boyacá, que se gobierna desde Tunja.'], ['El Distrito Capital, sede del gobierno nacional.']], pista: 'Una región natural se reconoce por su paisaje y su clima, no por quién la gobierna.' },
          'La Amazonía se describe por su paisaje y su clima; las demás, por su gobierno.')]],
    },
    practica: {
      'Paso a paso: medir con la escala': ['sc-grafica'],
      'Cuatro pasos para leer un mapa': ['sc-camino', 'sc-pinta'],
      'Paso a paso: costas y fronteras': ['sc-ruta', 'sc-ubica'],
      'Lo dice, se deduce o no está': ['sc-fuente'],
      'Casi siempre no es siempre': ['sc-tematico'],
    },
    cierre: 'Título, norte, convenciones y escala; dos mares, cinco vecinos, regiones y departamentos, y leer sin inventar.',
  });

  // ------------------------------------------------------------------------------------------------ lección 3: norma y Estado
  // Un techo (la idea) con sus columnas (v.c, se ven v.k) y, en el patio, lo que no la sostiene (v.q, se ven v.p).
  const pilar = (v, K) => {
    let h = K.p([[24, 46], [170, 10], [316, 46]], 'fa') + K.r(24, 48, 292, 28, 'fa', 4) + K.t(170, 67, v.i, 's');
    v.c.forEach(([a, b], i) => { const x = 46 + i * 138; h += K.f(Math.min(1, v.k - i), K.r(x, 80, 110, 58, 'fo', 4) + K.t(x + 55, 104, a, 's') + K.t(x + 55, 123, b, 's')); });
    h += K.l(16, 142, 324, 142, 'lg gr') + K.t(170, 160, 'al patio: no sostiene', 's tm');
    v.q.forEach((t, i) => { const x = 24 + i * 152; h += K.f(Math.min(1, v.p - i), K.r(x, 168, 140, 28, 'ff', 7) + K.t(x + 70, 187, t, 's')); });
    return h + K.t(170, 216, v.r || '', 'tg');
  };
  // Los tres elementos del Estado: v.k cuántos se ven.
  const estado = (v, K) => {
    const caja = (i, cuerpo, t) => { const x = 60 + i * 110; return K.f(Math.min(1, v.k - i), K.r(x - 50, 32, 100, 104, 'fn', 8) + cuerpo(x) + K.t(x, 156, t, 's')); };
    return K.t(170, 20, 'el Estado', 'ta') +
      caja(0, x => K.p([[x - 36, 100], [x - 12, 54], [x + 12, 100]], 'fo') + K.p([[x - 4, 100], [x + 18, 66], [x + 38, 100]], 'fo') + K.pl([[x - 38, 120], [x - 14, 110], [x + 10, 122], [x + 38, 112]], 'la gr'), 'territorio') +
      caja(1, x => [-28, 0, 28].map(d => K.c(x + d, 66, 10, 'fg') + K.r(x + d - 11, 80, 22, 36, 'fg', 8)).join(''), 'población') +
      caja(2, x => K.p([[x - 38, 66], [x, 44], [x + 38, 66]], 'ff') + [-28, -6, 16].map(d => K.r(x + d, 72, 12, 40, 'ff', 2)).join('') + K.r(x - 38, 114, 76, 9, 'ff', 2), 'poder político') +
      K.t(170, 184, v.r || '', 'tg');
  };

  xpDetalla('icf-sc-bases-3', {
    antes: [
      ['Desde cero: vivir con otros',
        xpMira('dibujo', 'Empecemos desde cero. Antes de hablar de leyes, pensemos en algo diario: **vivir con otras personas**.', TA([['convivir', 'compartir con otros'], ['conflicto', 'deseos que chocan'], ['acordar', 'decidir juntos'], ['regla', 'dice qué se puede hacer']]), [
          ['Vives con otros en tu casa, en el salón y en el barrio: eso es convivir.', { k: 1, on: 1 }],
          ['A veces dos quieren cosas que chocan: ambos piden el único computador.', { k: 2, on: 2, r: 'los dos lo quieren ya' }],
          ['Ese choque se llama conflicto. Es normal; importa cómo se resuelve.', { r: 'conflicto no es golpearse' }],
          ['Se puede acordar: hablar hasta decidir algo que ambos acepten.', { k: 3, on: 3, r: '' }],
          ['Y dejar una regla, «media hora cada uno», para no discutir cada día.', { k: 4, on: 4, r: 'media hora cada uno' }],
        ], 'Convivir trae conflictos. Un acuerdo convertido en regla evita discutir cada día.'),
        xpHaz('fichas', 'Dos hermanos y un solo televisor. Pon el nombre de cada momento.', ficha(['se arrebatan el control', 'conversan y deciden', '«turnos por noche»'], ['un conflicto', 'un acuerdo', 'una regla'], ['una regla', 'un conflicto', 'un castigo', 'un acuerdo'], 'Primero chocan, luego conversan y al final queda algo que dice qué hacer.'),
          'El choque es el conflicto, la conversación lleva al acuerdo y de él queda la regla.')],
    ],
    previo: {
      'Tres clases de normas': [['Tres palabras antes de seguir',
        xpMira('dibujo', 'Para distinguir las normas necesitas tres palabras: **conciencia**, **costumbre** y **sanción**. Vamos despacio.', TA([['conciencia', 'tu idea del bien y el mal'], ['costumbre', 'lo que el grupo suele hacer'], ['sanción', 'castigo por no cumplir'], ['multa', 'sanción que se paga']]), [
          ['La conciencia es esa voz interior que te dice si algo está bien o mal.', { k: 1, on: 1 }],
          ['Una costumbre es lo que un grupo suele hacer y espera que tú hagas.', { k: 2, on: 2 }],
          ['Una sanción es el castigo que recibe quien no cumple una norma.', { k: 3, on: 3 }],
          ['Una multa es una clase de sanción: se paga con dinero.', { k: 4, on: 4 }],
          ['Cumplir es hacer lo que la norma pide; incumplir es no hacerlo.', { on: 0, r: 'cumplir o incumplir' }],
        ], 'Conciencia: tu voz interior. Costumbre: lo que el grupo espera. Sanción: el castigo por incumplir.'),
        xpHaz('fichas', 'Pon la palabra que corresponde a cada situación.', ficha(['algo te pesa por dentro', 'pagas por parquear mal', 'todos suelen hacer fila'], ['conciencia', 'multa', 'costumbre'], ['costumbre', 'conciencia', 'territorio', 'multa'], 'Pregunta si ocurre dentro de ti, si se paga o si es algo que el grupo suele hacer.'),
          'Lo de adentro es la conciencia, lo que se paga es multa y la fila es costumbre.')]],
      'La autoridad legítima': [['Fuerza y autoridad',
        xpMira('dibujo', 'Para que una regla se cumpla, alguien debe decidir en los casos concretos. Pero **mandar a la fuerza** no es tener autoridad.', TA([['fuerza', 'obliga por miedo'], ['autoridad', 'su cargo se reconoce'], ['legítima', 'aceptada según las reglas']]), [
          ['Si alguien obliga a otros por ser más fuerte, usa la fuerza.', { k: 1, on: 1 }],
          ['Quien obedece a la fuerza lo hace por miedo, no porque le parezca justo.', { r: 'miedo no es respeto' }],
          ['Una autoridad decide porque ocupa un cargo reconocido: le toca hacerlo.', { k: 2, on: 2, r: '' }],
          ['Un cargo es un puesto con tareas, como árbitro o monitor del curso.', { r: 'cargo: puesto con tareas' }],
          ['Legítima quiere decir aceptada y justificada según las reglas.', { k: 3, on: 3, r: '' }],
          ['El árbitro pita porque lo nombraron para eso, no por ser el más grande.', { on: 0, r: 'el árbitro tiene un cargo' }],
        ], 'La fuerza obliga por miedo; la autoridad decide porque ocupa un cargo reconocido.'),
        xpHaz('hoja', 'Toca el caso en el que alguien actúa como **autoridad** y no por la fuerza.', { modo: 'toca', meta: [1], paras: [['Un muchacho se queda el balón porque es el más grande.'], ['La tesorera, escogida por el curso, recoge los aportes.'], ['Alguien amenaza para entrar primero.']], pista: 'Busca quién tiene un cargo que el grupo reconoce.' },
          'La tesorera fue escogida por el curso y cumple una tarea de su cargo.')]],
    },
    luego: {
      'Desde cero: para qué sirven las reglas': [['Paso a paso: del problema al acuerdo',
        xpMira('dibujo', 'Veamos **cómo se hace algo en orden**, paso a paso: elegir representante del curso.', TA([['1. candidatos: quién se postula'], ['2. campaña: qué proponen'], ['3. votación: cada uno elige'], ['4. conteo: se suman los votos'], ['5. posesión: asume el cargo']], { fl: 1, al: 34 }), [
          ['Primero se inscriben los candidatos: quienes quieren representar al curso.', { k: 1, on: 1 }],
          ['Segundo, la campaña: cada candidato cuenta qué propone.', { k: 2, on: 2 }],
          ['Tercero, la votación: cada estudiante marca su elección en secreto.', { k: 3, on: 3 }],
          ['Cuarto, el conteo: se suman los votos delante de todos.', { k: 4, on: 4 }],
          ['Quinto, quien ganó asume el cargo: eso se llama posesión.', { k: 5, on: 5 }],
          ['El orden importa: no se puede contar lo que aún no se ha votado.', { on: 0, r: 'primero se vota, luego se cuenta' }],
        ], 'En un proceso cada paso necesita el anterior: se ordena preguntando qué debe pasar primero.'),
        xpHaz('fichas', 'En la rifa del curso hubo estos pasos. Ponlos en orden.', ficha(['primero', 'segundo', 'tercero', 'cuarto'], ['las boletas', 'la venta', 'el sorteo', 'la entrega'], ['la entrega', 'la venta', 'las boletas', 'el sorteo'], 'Piensa qué tiene que existir antes de que se pueda hacer lo siguiente.'),
          'Sin boletas no hay venta; sin venta, no hay sorteo; sin sorteo, no hay a quién entregar.')]],
      'Tres clases de normas': [['Paso a paso: quién hace cada norma',
        xpMira('dibujo', 'Las **normas jurídicas** tienen autor oficial: una autoridad del Estado, que es la organización de todo el país.', TA([['Constitución', 'la ley principal'], ['ley', 'la hace el Congreso'], ['decreto', 'lo firma quien gobierna'], ['acuerdo', 'lo aprueba el concejo']]), [
          ['La Constitución es la ley principal: ninguna otra norma puede ir en su contra.', { k: 1, on: 1 }],
          ['Las leyes las hace el Congreso, formado por personas elegidas con votos.', { k: 2, on: 2 }],
          ['Un decreto lo firma quien gobierna: el presidente, un gobernador o un alcalde.', { k: 3, on: 3, r: 'alcalde: gobierna un municipio' }],
          ['El concejo municipal, elegido con votos, aprueba normas llamadas acuerdos.', { k: 4, on: 4, r: 'concejo: del municipio' }],
          ['Un acuerdo del concejo obliga en el municipio; uno entre amigos no es ley.', { r: 'ojo: dos clases de «acuerdo»' }],
          ['Las normas morales y sociales no tienen autor oficial: salen de la conciencia o la costumbre.', { on: 0, r: 'sin autor oficial' }],
        ], 'Ley, decreto y acuerdo del concejo son normas jurídicas: las dicta una autoridad y obligan.'),
        xpHaz('hoja', 'Pon al margen qué clase de norma es cada una.', { modo: 'margen', rotulos: ['norma moral', 'norma social', 'norma jurídica'], meta: [1, 2, 0], paras: [['No interrumpir a quien está hablando.'], ['Usar casco al manejar moto.'], ['Cumplir lo que le prometiste en secreto a un amigo.']], pista: '¿Qué pasa si alguien la rompe: mala cara, sanción del Estado o le pesa la conciencia?' },
          'Interrumpir trae mala cara, el casco lo exige la ley y la promesa depende de tu conciencia.')],
      ['Paso a paso: desmentir una afirmación',
        xpMira('hoja', '**Desmentir** es mostrar con una prueba del texto que una afirmación es falsa. Busca la oración que choca con ella.', { paras: [['«Andar en moto sin casco solo trae una mala mirada».'], ['Una norma de tránsito exige el casco.', 'Hay cascos de muchos colores.', 'Quien no lo usa puede recibir una multa.']] }, [
          ['Alguien afirma esto. Primero entiende bien qué asegura.', { luz: [0], nota: { 0: 'afirmación' } }],
          ['Dice que lo único que puede pasar es que te miren mal.', { luz: [0] }],
          ['La primera oración de abajo habla de la norma, pero no dice qué pasa si se rompe.', { luz: [1] }],
          ['La de los colores no tiene nada que ver con el castigo.', { luz: [2] }],
          ['La última choca de frente: puede haber multa. Esa es la prueba.', { luz: [3], nota: { 1: 'la prueba' } }],
          ['La mejor prueba habla justo de lo afirmado y dice lo contrario.', { luz: [0, 3] }],
        ], 'Para desmentir, busca la oración sobre lo mismo que no puede ser cierta junto con la afirmación.'),
        xpHaz('hoja', 'Alguien dice: «a quien mastica con la boca abierta lo pueden meter preso». Toca lo que lo **desmiente**.', { modo: 'toca', meta: [1], paras: [['Comer con la boca cerrada es una costumbre.'], ['Quien no lo hace cae mal, pero ninguna autoridad lo castiga.'], ['Los niños lo aprenden en casa.']], pista: 'Busca la oración que habla del castigo.' },
          'Si ninguna autoridad lo castiga, no lo pueden meter preso.')]],
      'La autoridad legítima': [['Paso a paso: razones que sostienen una idea',
        xpMira('dibujo', 'Una idea es como un **techo**: necesita **razones** que la sostengan. Lo que no la apoya se queda en el patio.', { dib: pilar, v: { i: 'La capitana es autoridad legítima', c: [['la eligió', 'el equipo'], ['sigue el', 'reglamento']], q: ['es la más alta', 'buen celular'], k: 0, p: 0, r: '' }, alto: 224 }, [
          ['La idea: la capitana de un equipo tiene autoridad legítima.', { r: '¿qué la sostiene?' }],
          ['Primera columna: la eligió el equipo. Llegó por un camino aceptado.', { k: 1, r: 'cómo llegó' }],
          ['Segunda columna: sigue el reglamento. Actúa dentro de sus límites.', { k: 2, r: 'cómo actúa' }],
          ['«Es la más alta» no sostiene nada: la estatura no da autoridad.', { p: 1, r: '' }],
          ['«Tiene buen celular» tampoco: no dice cómo llegó ni cómo actúa.', { p: 2 }],
          ['Pregunta siempre: ¿esto dice cómo llegó o si respeta las reglas?', { r: '¿cómo llegó? ¿respeta límites?' }],
        ], 'Sostienen la legitimidad las razones sobre cómo llegó al cargo y si respeta sus límites.'),
        xpHaz('fichas', 'El monitor de la biblioteca es autoridad legítima. Pon las **dos** razones que sostienen esa idea.', { slots: [{ x: 170, y: 52, w: 316, h: 84, n: 2, et: 'razones que sostienen la idea' }], meta: [['lo nombró el colegio', 'respeta sus límites']], fichas: ['es muy popular', 'respeta sus límites', 'estrena zapatos', 'lo nombró el colegio'], alto: 122, pista: 'Una razón dice cómo llegó al cargo y la otra, cómo actúa.' },
          'Lo nombró el colegio y respeta sus límites. La fama y los zapatos no dan autoridad.')]],
      'El Estado': [['Paso a paso: los tres elementos del Estado',
        xpMira('dibujo', 'El **Estado** es la organización de todo un país. Tiene **tres elementos**. Veamos cada uno con calma.', { dib: estado, v: { k: 0, r: '' }, alto: 196 }, [
          ['Territorio: suelo y subsuelo, mares y cielo del país, hasta sus fronteras.', { k: 1, r: 'el lugar' }],
          ['Población: toda la gente que vive allí, desde un bebé hasta un anciano.', { k: 2, r: 'las personas' }],
          ['Poder político: quienes deciden para todos, como el Congreso, el presidente o los jueces.', { k: 3, r: 'quienes deciden' }],
          ['Truco: pregunta si te hablan de un lugar, de personas o de quien decide.', { r: '¿lugar, gente o decisión?' }],
          ['Una laguna es lugar; una familia, personas; un alcalde, alguien que decide.', { r: 'laguna, familia, alcalde' }],
        ], 'Territorio es el lugar, población es la gente y poder político son las autoridades que deciden.'),
        xpHaz('hoja', 'Pon al margen a qué elemento del Estado pertenece cada cosa.', { modo: 'margen', rotulos: ['territorio', 'población', 'poder político'], meta: [2, 0, 1], paras: [['Las gobernadoras y los gobernadores.'], ['Las islas, los ríos y las llanuras de Colombia.'], ['Los pescadores que viven en la costa.']], pista: 'Separa lo que es lugar, lo que son habitantes y lo que decide para todos.' },
          'Quienes gobiernan son poder político; islas y ríos, territorio; los pescadores, población.')],
      ['Estado, gobierno y Constitución',
        xpMira('dibujo', 'Tres cosas que se confunden: **Estado**, **gobierno** y **Constitución**. Y una organización que no es del Estado.', TA([['Estado', 'la organización entera'], ['gobierno', 'dirige por un tiempo'], ['Constitución', 'reglas y límites al poder'], ['junta comunal', 'vecinos, no es el Estado']]), [
          ['El Estado es el conjunto completo: territorio, población y poder. Permanece.', { k: 1, on: 1 }],
          ['El gobierno lo forman quienes dirigen un tiempo, como el presidente y sus ministros.', { k: 2, on: 2 }],
          ['Hay elecciones y cambia el gobierno, pero el Estado sigue siendo el mismo.', { r: 'cambia uno, sigue el otro' }],
          ['La Constitución dice cómo se ejerce el poder en Colombia y hasta dónde llega.', { k: 3, on: 3, r: '' }],
          ['La junta de acción comunal organiza vecinos, pero no impone multas como el Estado.', { k: 4, on: 4 }],
          ['Cuando un conflicto la supera, se acude a una autoridad, como la inspección de policía.', { on: 0, r: 'se acude al Estado' }],
        ], 'El Estado permanece, los gobiernos cambian y la Constitución pone reglas y límites al poder.'),
        xpHaz('hoja', 'Pon al margen de qué habla cada oración.', { modo: 'margen', rotulos: ['la Constitución', 'el Estado', 'el gobierno'], meta: [1, 2, 0], paras: [['Colombia, con su tierra, su gente y su poder, sigue ahí tras cada elección.'], ['Una gobernadora nueva y su equipo empiezan a dirigir.'], ['Un texto manda que ninguna autoridad se salga de sus funciones.']], pista: 'Una cosa permanece, otra cambia con los votos y otra pone los límites.' },
          'Lo que permanece es el Estado, quien empieza a dirigir es gobierno y el texto es la Constitución.')],
      ['Lo dice, se deduce o no está',
        xpMira('hoja', 'Con un texto sobre reglas, revisa cada frase: ¿está **escrita**, se **deduce** o no hay de dónde sacarla?', { letras: ['T', 'T', 'a', 'b', 'c'], paras: [['En la biblioteca, quien entrega tarde un libro no puede sacar otro en una semana.'], ['Julián entregó tarde el suyo este lunes.'], ['Julián entregó tarde un libro.'], ['El martes Julián no puede sacar otro libro.'], ['Julián pidió disculpas.']] }, [
          ['El texto, marcado con T, trae una regla y un hecho.', { luz: [0, 1] }],
          ['La a ya está escrita: el texto lo dice.', { luz: [1, 2], nota: { 2: 'lo dice' } }],
          ['La b no está escrita, pero sale de aplicar la regla al caso de Julián.', { luz: [0, 1, 3], nota: { 3: 'se deduce' } }],
          ['El martes cae dentro de la semana de espera: la conclusión es segura.', { luz: [3] }],
          ['La c puede haber pasado, pero el texto no cuenta nada de eso.', { luz: [4], nota: { 4: 'no está' } }],
          ['No completes la historia con tu imaginación: usa solo lo escrito.', { luz: [0, 1] }],
        ], 'Lo dice: está escrito. Se deduce: sale de unir la regla y el hecho. No está: habría que inventarlo.'),
        xpHaz('hoja', 'Texto: «A la piscina honda solo entran mayores de 15 años. Nico tiene 12». Pon al margen cómo sabemos cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no está'], meta: [1, 2, 0], paras: [['Nico no puede entrar a la piscina honda.'], ['Nico quiere ser nadador.'], ['Nico tiene 12 años.']], pista: 'Una está escrita, otra junta la regla con la edad y otra habla de algo que no aparece.' },
          'La edad está escrita, la prohibición se deduce y sus sueños no aparecen.')],
      ['La pregunta con EXCEPTO',
        xpMira('hoja', '**Excepto** quiere decir «menos». Varias opciones sí están en el texto y **una no**: esa es la respuesta.', { letras: ['T', 'a', 'b', 'c', 'd'], paras: [['Reglas: guardar silencio, devolver en ocho días y no comer junto a los libros.'], ['Guardar silencio.'], ['Devolver en ocho días.'], ['Pagar por entrar.'], ['No comer junto a los libros.']] }, [
          ['La pregunta sería: las reglas incluyen todo esto, EXCEPTO una cosa.', { luz: [0] }],
          ['La a está en el texto: guardar silencio.', { luz: [0, 1], nota: { 1: 'está' } }],
          ['La b y la d también aparecen entre las reglas.', { luz: [2, 4], nota: { 2: 'está', 4: 'está' } }],
          ['La c no aparece por ningún lado: el texto no habla de pagos.', { luz: [3], nota: { 3: 'intrusa' } }],
          ['La respuesta es la que falta en el texto, aunque suene posible.', { luz: [3] }],
        ], 'Con EXCEPTO, busca cada opción en el texto y elige la única que no está.'),
        xpHaz('hoja', 'El aviso dice: «respetar turnos, apagar el motor y no botar basura». Todo está, **excepto** una cosa. Tócala.', { modo: 'toca', meta: [2], paras: [['Respetar los turnos'], ['Apagar el motor'], ['Lavar los carros'], ['No botar basura']], pista: 'Compara cada opción con las palabras del aviso.' },
          'El aviso no habla de lavar carros.')]],
      'Más difícil: cuando una autoridad se pasa': [['Errores que quitan puntos',
        xpMira('dibujo', 'Antes de la pregunta final, mira **cuatro errores** frecuentes. A la izquierda, el error; a la derecha, lo correcto.', TA([['gana el fuerte', 'falta un camino aceptado', 'ff'], ['toda falta: multa', 'la social no trae multa', 'ff'], ['Estado = gobierno', 'el gobierno es una parte', 'ff'], ['elegido: todo vale', 'también tiene límites', 'ff']], { t: 'error y corrección' }), [
          ['Error uno: creer que el más fuerte ya es autoridad.', { k: 1 }],
          ['Error dos: creer que romper cualquier norma trae multa.', { k: 2 }],
          ['Error tres: decir que Estado y gobierno son lo mismo.', { k: 3 }],
          ['Error cuatro: pensar que quien fue elegido puede hacer lo que quiera.', { k: 4 }],
          ['La Constitución impide que una autoridad ejerza funciones que las normas no le dan.', { r: 'toda autoridad tiene límites' }],
          ['Y una misma conducta puede ser de dos clases: no robar es moral y es ley.', { r: 'no robar: moral y jurídica' }],
        ], 'La fuerza no da autoridad, no todo trae multa, el gobierno es parte del Estado y todos tienen límites.'),
        xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [2], paras: [['Quien gana a gritos ya es autoridad.'], ['Una persona elegida puede decidir lo que quiera.'], ['Llegar sin peinarse llama la atención, pero no trae multa.'], ['Romper una costumbre siempre trae multa.']], pista: 'Descarta las que se equivocan sobre la fuerza, los límites o las multas.' },
          'Peinarse es una costumbre: quien no lo hace recibe comentarios, no una multa.')]],
    },
    practica: {
      'Paso a paso: del problema al acuerdo': ['sc-camino'],
      'Paso a paso: quién hace cada norma': ['sc-poder'],
      'Paso a paso: desmentir una afirmación': ['sc-grafica'],
      'Paso a paso: razones que sostienen una idea': ['sc-fuente'],
      'Paso a paso: los tres elementos del Estado': ['sc-puerta'],
      'Lo dice, se deduce o no está': ['sc-causa'],
      'La pregunta con EXCEPTO': ['sc-actores'],
    },
    cierre: 'Reglas para convivir, tres clases de normas, autoridad con límites y un Estado con territorio, población y poder político.',
  });
}
;
//#archivo js/explora-det-icf-sc-ciudadania.js
// Lecciones muy detalladas del mundo «icf-sc-ciudadania» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección, para
// quien casi no sabe nada. Se apoya en los mundos anteriores (derechos, mecanismos, desmentir, EXCEPTO) y antes de cada
// ejercicio hay un ejemplo despacio con otros casos. Los ejercicios van intercalados (`practica`); los «tu turno» van sobre la
// escena, sin opciones con letras.
{
  // ------------------------------------------------------------------------------------------------ dibujos comunes
  // Tabla o proceso: v.f filas [izquierda, derecha?, clase]; v.k cuántas se ven; v.on fila resaltada (1, 2…); v.fl con flechas.
  const tabla = (v, K) => {
    const paso = v.fl ? 44 : v.al || 38;
    let h = K.t(170, 22, v.t || '', 'ta');
    v.f.forEach(([a, b, cls], i) => {
      const y = 36 + i * paso, c = Math.round(v.on) === i + 1 ? 'fo' : cls || 'fa';
      let s = b === undefined ? K.r(18, y, 304, 28, c, 7) + K.t(170, y + 19, a, 's')
        : K.r(10, y, 136, 28, c, 7) + K.t(78, y + 19, a, 's') + K.r(150, y, 182, 28, 'fn', 7) + K.t(241, y + 19, b, 's');
      if (v.fl && i) s += K.ar(170, y - 15, 170, y - 2, 'la');
      h += K.f(Math.min(1, v.k - i), s);
    });
    return h + K.t(170, 36 + v.f.length * paso + 16, v.r || '', 'tg');
  };
  const TA = (f, o = {}) => ({ dib: tabla, v: { t: '', r: '', k: 0, on: 0, fl: 0, al: 0, f, ...o }, alto: 36 + f.length * (o.fl ? 44 : o.al || 38) + 26 });
  // Casilleros uno debajo del otro, con su rótulo a la izquierda.
  const lista = (...et) => et.map((e, i) => ({ x: 248, y: 28 + i * 50, w: 170, h: 40, et: e, ex: -167, ey: 5 }));
  const ficha = (et, meta, fichas, pista) => ({ slots: lista(...et), meta, fichas, alto: et.length * 50 + 6, pista });
  // Una sola zona ancha para dos razones.
  const zona = (et, meta, fichas, pista) => ({ slots: [{ x: 170, y: 52, w: 316, h: 84, n: 2, et }], meta: [meta], fichas, alto: 122, pista });
  // Un techo (la idea) con tres columnas (v.c, se ven v.k) y, en el patio, lo que no la sostiene (v.q, se ven v.p).
  const pilar = (v, K) => {
    let h = K.p([[24, 46], [170, 10], [316, 46]], 'fa') + K.r(24, 48, 292, 28, 'fa', 4) + K.t(170, 67, v.i, 's');
    v.c.forEach(([a, b], i) => { const x = 8 + i * 110; h += K.f(Math.min(1, v.k - i), K.r(x, 80, 104, 58, 'fo', 4) + K.t(x + 52, 104, a, 's') + K.t(x + 52, 123, b, 's')); });
    h += K.l(16, 142, 324, 142, 'lg gr') + K.t(170, 160, 'al patio: no sostiene', 's tm');
    v.q.forEach((t, i) => { const x = 18 + i * 156; h += K.f(Math.min(1, v.p - i), K.r(x, 168, 148, 28, 'ff', 7) + K.t(x + 74, 187, t, 's')); });
    return h + K.t(170, 216, v.r || '', 's tg');
  };
  const PI = (i, c, q) => ({ dib: pilar, v: { i, c, q, k: 0, p: 0, r: '' }, alto: 224 });
  // Dos preguntas en árbol: v.k cuántas partes se ven; v.on resalta 1 favor, 2 derecho, 3 deber.
  const arbol = (v, K) => {
    const on = Math.round(v.on), hoja = (n, x, y, w, a, b, c) => K.r(x, y, w, 40, on === n ? 'fo' : c, 8) + K.t(x + w / 2, y + 17, a, 's') + K.t(x + w / 2, y + 33, b, 's tm');
    return K.f(Math.min(1, v.k), K.r(60, 8, 220, 30, 'fa', 8) + K.t(170, 28, '¿alguien está obligado?', 's')) +
      K.f(Math.min(1, v.k - 1), K.ar(110, 38, 62, 78, 'lg') + K.t(66, 56, 'no', 's tg') + hoja(1, 10, 80, 104, 'favor', 'se agradece', 'fg')) +
      K.f(Math.min(1, v.k - 2), K.ar(230, 38, 240, 78, 'la') + K.t(256, 60, 'sí', 's ta') + K.r(150, 80, 180, 40, 'fa', 8) + K.t(240, 105, '¿a quién le toca?', 's')) +
      K.f(Math.min(1, v.k - 3), K.ar(200, 120, 160, 146, 'la') + hoja(2, 100, 148, 108, 'derecho', 'me lo deben', 'fn')) +
      K.f(Math.min(1, v.k - 4), K.ar(280, 120, 280, 146, 'la') + hoja(3, 224, 148, 108, 'deber', 'me toca a mí', 'fn')) +
      K.t(170, 214, v.r || '', 's tg');
  };
  // Cajas una dentro de otra: país, departamento, municipio y barrio. v.k cuántas se ven.
  const cajas = (v, K) => {
    const c = [[10, 8, 320, 188, 'fn', 'Colombia: el país'], [34, 38, 272, 150, 'fa', 'un departamento'], [62, 68, 216, 112, 'fg', 'un municipio'], [96, 104, 148, 66, 'fo', 'barrio o vereda']];
    return c.map(([x, y, w, h, cls, t], i) => K.f(Math.min(1, v.k - i), K.r(x, y, w, h, cls, 10) + K.t(170, i < 3 ? y + 20 : y + 38, t, 's'))).join('') + K.t(170, 216, v.r || '', 's tg');
  };

  // ------------------------------------------------------------------------------------------------ lección 1: derecho, deber o favor
  xpDetalla('icf-sc-ciudadania-1', {
    antes: [
      ['Desde cero: obligado o porque quiere',
        xpMira('dibujo', 'Empecemos desde cero. Todo en esta lección depende de saber si alguien **está obligado** o lo hace porque quiere.', TA([['norma', 'regla: se puede o no'], ['obligado', 'no puede negarse'], ['voluntario', 'lo hace si quiere'], ['exigir', 'pedir lo que te deben']]), [
          ['Una norma es una regla que dice qué se puede, qué se debe o qué no se puede hacer.', { k: 1, on: 1 }],
          ['Estar obligado es no poder negarse: hay una razón que manda hacerlo.', { k: 2, on: 2 }],
          ['Algo voluntario se hace porque uno quiere: nadie puede forzarlo.', { k: 3, on: 3 }],
          ['Exigir es pedir algo con razón, porque alguien tiene que cumplirlo.', { k: 4, on: 4 }],
          ['No puedes exigirle un regalo a tu tía. Sí puedes exigir que en la tienda te den el vuelto.', { on: 0, r: 'regalo no, vuelto sí' }],
        ], 'La pregunta de fondo: ¿alguien está obligado a hacerlo o lo hace porque quiere?'),
        xpHaz('hoja', 'Pon al margen si cada persona está obligada o lo hace por voluntad.', { modo: 'margen', rotulos: ['por voluntad', 'obligado'], meta: [1, 0], paras: [['Don Iván paga el salario a quien trabaja en su tienda.'], ['Doña Rosa reparte mangos de su patio entre los vecinos.']], pista: 'Pregunta si alguien podría reclamarle en caso de que no lo hiciera.' },
          'El salario se le debe al trabajador; los mangos son un gesto.')],
    ],
    luego: {
      'Derecho, deber o favor': [
        ['Paso a paso: las dos preguntas',
          xpMira('dibujo', 'Con **dos preguntas** puedes ordenar cualquier caso. Sigue las flechas del dibujo.', { dib: arbol, v: { k: 0, on: 0, r: '' }, alto: 224 }, [
            ['La primera pregunta es: ¿alguien está obligado a hacer esto?', { k: 1 }],
            ['Si nadie lo está, es un favor y se agradece.', { k: 2, on: 1 }],
            ['Si alguien sí lo está, viene la segunda: ¿a quién le toca?', { k: 3, on: 0 }],
            ['Si otro te lo debe a ti, es tu derecho: puedes exigirlo.', { k: 4, on: 2 }],
            ['Si te toca a ti hacerlo, es tu deber.', { k: 5, on: 3 }],
            ['Tu primo te enseña a cocinar porque quiere: nadie lo obliga. Favor.', { on: 1, r: 'primo que enseña: favor' }],
            ['Tú pagas el pasaje del bus: te toca a ti. Deber.', { on: 3, r: 'pagar el pasaje: deber' }],
          ], '¿Nadie está obligado? Favor. ¿Te lo deben? Derecho. ¿Te toca a ti? Deber.'),
          xpHaz('fichas', 'Eres tú quien vive cada caso. Pon la palabra que le toca.', ficha(['vacuna del plan público', 'no rayar los pupitres', 'te cargan la maleta'], ['derecho', 'deber', 'favor'], ['favor', 'derecho', 'impuesto', 'deber'], 'Haz las dos preguntas: primero si alguien está obligado y luego a quién le toca.'),
            'La vacuna del plan público se te debe, cuidar el pupitre te toca y cargar la maleta es un gesto.')],
        ['Algunos derechos escritos',
          xpMira('dibujo', 'La **Constitución**, la ley principal, escribe muchos derechos. Conoce algunos, uno por uno.', TA([['vida', 'nadie puede quitarla'], ['igualdad', 'sin discriminación'], ['educación', 'poder estudiar'], ['expresión', 'decir lo que piensas'], ['petición', 'pedir y que respondan']], { al: 34 }), [
            ['La vida: nadie puede quitártela. En Colombia no hay pena de muerte.', { k: 1, on: 1 }],
            ['La igualdad: todos reciben la misma protección de la ley, sin discriminación.', { k: 2, on: 2 }],
            ['La educación: poder estudiar y aprender.', { k: 3, on: 3 }],
            ['La libertad de expresión: decir y difundir lo que piensas.', { k: 4, on: 4 }],
            ['La petición: hacer solicitudes respetuosas a las autoridades, que deben responder.', { k: 5, on: 5 }],
            ['Un derecho escrito no depende del ánimo de quien te atiende.', { on: 0, r: 'no depende del ánimo' }],
          ], 'Vida, igualdad, educación, expresión y petición están escritos en la Constitución.'),
          xpHaz('hoja', 'Pon al margen qué derecho se está usando en cada caso.', { modo: 'margen', rotulos: ['igualdad', 'expresión', 'educación'], meta: [1, 2, 0], paras: [['Una joven escribe en un blog lo que opina de las canchas.'], ['Un niño consigue un puesto en la escuela para aprender a leer.'], ['En una oficina atienden por turno, sin preferir a nadie por su apellido.']], pista: 'Pregunta si el caso habla de opinar, de aprender o de recibir el mismo trato.' },
            'Opinar es expresión, aprender a leer es educación y el mismo trato es igualdad.')],
        ['Los deberes de todos',
          xpMira('dibujo', 'La Constitución dice que tener derechos trae **responsabilidades**. Estos son algunos deberes.', TA([['respetar', 'derechos de los demás'], ['participar', 'en la vida del país'], ['proteger', 'la naturaleza'], ['contribuir', 'pagar impuestos'], ['paz', 'ayudar a lograrla']], { al: 34 }), [
            ['Respetar los derechos de los demás y no abusar de los propios.', { k: 1, on: 1 }],
            ['Participar en la vida política y comunitaria, como ir a la reunión del barrio.', { k: 2, on: 2 }],
            ['Proteger los recursos naturales y culturales: ríos, bosques, monumentos.', { k: 3, on: 3 }],
            ['Contribuir es aportar a los gastos del Estado, por ejemplo con impuestos.', { k: 4, on: 4 }],
            ['Y colaborar para lograr y mantener la paz.', { k: 5, on: 5 }],
            ['Un deber no depende de las ganas: se cumple.', { on: 0, r: 'un deber se cumple' }],
          ], 'Tener derechos trae responsabilidades con los demás, con el país y con la naturaleza.'),
          xpHaz('hoja', 'Toca los **dos** deberes.', { modo: 'toca', meta: [1, 3], paras: [['Recibir atención en una urgencia.'], ['No usar tu libertad para molestar al vecino.'], ['Que un compañero te regale un lápiz.'], ['Aportar dinero para los gastos del país.']], pista: 'Busca lo que te toca hacer a ti, no lo que otro te debe ni los gestos.' },
            'No abusar de la libertad y aportar a los gastos te tocan a ti.')],
      ],
      'Un derecho se exige': [
        ['Paso a paso: contar una historia en orden',
          xpMira('dibujo', 'Para ordenar una historia, pregunta **qué tenía que pasar primero** para que lo demás ocurriera.', TA([['1. se pincha la rueda de Leo'], ['2. un vecino ofrece ayudarle'], ['3. entre los dos la arreglan'], ['4. Leo le da las gracias']], { fl: 1 }), [
            ['Primero aparece la necesidad: a Leo se le pincha la rueda.', { k: 1, on: 1 }],
            ['Después alguien responde: un vecino ofrece su ayuda.', { k: 2, on: 2 }],
            ['Luego se hace lo que se ofreció: la arreglan entre los dos.', { k: 3, on: 3 }],
            ['Las gracias van al final: se agradece lo que ya se hizo.', { k: 4, on: 4 }],
            ['Y como el vecino no estaba obligado, fue un favor.', { on: 2, r: 'nadie lo obligaba: favor' }],
          ], 'Cada paso necesita el anterior: primero la necesidad y al final lo que cierra la historia.'),
          xpHaz('fichas', 'Hubo votación para escoger monitor. Pon cada momento en orden.', ficha(['primero', 'segundo', 'tercero', 'cuarto'], ['abren la votación', 'Mara marca su voto', 'cuentan los votos', 'dicen quién ganó'], ['cuentan los votos', 'dicen quién ganó', 'abren la votación', 'Mara marca su voto'], 'No se puede contar lo que aún no se ha votado.'),
            'Se abre, se vota, se cuenta y al final se anuncia.')],
        ['Paso a paso: desmentir una obligación',
          xpMira('hoja', '**Desmentir** es mostrar con el texto que algo es falso. Aquí alguien confunde un gesto con una obligación.', { letras: ['?', '1', '2', '3'], paras: [['«Andrés está obligado a prestar sus apuntes».'], ['Andrés suele sacar buenas notas.'], ['Él decide si presta o no su cuaderno.'], ['El cuaderno es de pasta verde.']] }, [
            ['La apuesta dice que prestar es obligatorio. Hay que buscar lo que choca con eso.', { luz: [0], nota: { 0: 'apuesta' } }],
            ['La 1 habla de Andrés, pero no dice si debe prestar algo.', { luz: [1] }],
            ['La 2 dice que él decide. Quien puede decir que no, no está obligado.', { luz: [2], nota: { 2: 'desmiente' } }],
            ['La 3 es un detalle del cuaderno: no prueba nada.', { luz: [3] }],
            ['Desmentir una obligación es mostrar que hay libertad de negarse.', { luz: [0, 2] }],
            ['La prueba habla de lo mismo que la apuesta y no puede ser cierta junto con ella.', { luz: [0, 2] }],
          ], 'Busca la oración sobre lo mismo que muestre si hay o no hay obligación.'),
          xpHaz('hoja', 'Alguien dice: «los vecinos pueden exigirle sal a Nubia». Toca lo que lo **desmiente**.', { modo: 'toca', meta: [1], paras: [['Nubia vive en la casa de la esquina.'], ['Ella comparte su sal cuando quiere: nadie puede forzarla.'], ['Su cocina es muy grande.']], pista: 'Busca la oración que habla de si ella tiene que dar la sal.' },
            'Si nadie puede forzarla, nadie puede exigírsela.')],
      ],
      'Derechos y deberes van juntos': [
        ['Paso a paso: razones que sostienen una idea',
          xpMira('dibujo', 'Una idea es como un **techo**: la sostienen razones. Mira cómo se sostiene que algo es un **deber**.', PI('Pagar impuestos es deber de Lucía', [['lo manda la', 'Constitución'], ['si no paga', 'hay sanción'], ['sirve a los', 'gastos comunes']], ['paga en el banco', 'le gusta madrugar']), [
            ['El techo es la idea: pagar impuestos es un deber de Lucía.', { r: '¿qué la sostiene?' }],
            ['Primera columna: la Constitución lo pone entre los deberes.', { k: 1, r: 'hay una norma' }],
            ['Segunda: si no cumple, le pueden poner una sanción, un castigo.', { k: 2, r: 'incumplir tiene costo' }],
            ['Tercera: con esa plata se pagan gastos de todos.', { k: 3, r: 'para qué sirve' }],
            ['Que pague en un banco es un detalle: pagando en otra parte seguiría siendo deber.', { p: 1, r: '' }],
            ['Que le guste madrugar tampoco sostiene nada.', { p: 2 }],
          ], 'Sostiene lo que muestra por qué algo es derecho, deber o favor; los detalles de la historia no.'),
          xpHaz('fichas', 'Cuidar el gato de una vecina fue un **favor**. Pon las **dos** razones que sostienen esa idea.', zona('razones que sostienen la idea', ['nadie lo obligaba', 'ella no podía exigirlo'], ['el gato es negro', 'ella no podía exigirlo', 'fue un martes', 'nadie lo obligaba'], 'Busca lo que habla de obligación y de reclamo; lo demás describe la escena.'),
            'La falta de obligación y de reclamo sostienen; el color y el día adornan.')],
      ],
      'Más difícil: los derechos tienen límites': [
        ['Paso a paso: leer sin inventar',
          xpMira('hoja', 'Con un texto, revisa cada frase: ¿está **escrita**, se **deduce** o habría que inventarla?', { letras: ['T', 'T', 'a', 'b', 'c'], paras: [['Nadie puede usar su libertad para dañar lo que es de otros.'], ['Pedro pintó un letrero en la pared del vecino, sin permiso.'], ['Pedro pintó en una pared ajena sin que lo autorizaran.'], ['Pedro abusó de su libertad.'], ['A Pedro le encanta dibujar paisajes.']] }, [
            ['Arriba, con T, hay una regla y un hecho. Abajo, tres frases.', { luz: [0, 1] }],
            ['La a está escrita casi igual: el texto lo dice.', { luz: [1, 2], nota: { 2: 'lo dice' } }],
            ['La b no está escrita, pero sale de unir la regla con lo que hizo Pedro.', { luz: [0, 1, 3], nota: { 3: 'se deduce' } }],
            ['La c habla de sus gustos y el texto no cuenta nada de eso.', { luz: [4], nota: { 4: 'no está' } }],
            ['Deducir es juntar piezas del texto; inventar es agregar piezas que no están.', { luz: [] }],
          ], 'Lo dice: está escrito. Se deduce: sale de unir la regla y el hecho. No está: habría que inventarlo.'),
          xpHaz('hoja', 'Texto: «El conductor debe parar en los paraderos. Hoy pasó de largo frente a uno». Marca cómo sabemos cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no está'], meta: [1, 2, 0], paras: [['Hoy el conductor no cumplió con lo que le tocaba.'], ['El conductor estaba de mal genio.'], ['El conductor tiene que parar en los paraderos.']], pista: 'Una repite la regla, otra la junta con el hecho y otra cuenta algo que nadie dijo.' },
            'La regla está escrita, el incumplimiento se deduce y el mal genio no aparece.')],
        ['Paso a paso: la intrusa de una lista',
          xpMira('hoja', 'En un **EXCEPTO** con dos listas, la intrusa puede estar en el texto, pero en **la otra lista**.', { letras: ['T', 'T', 'a', 'b', 'c', 'd'], paras: [['Derechos del aviso: estudiar, opinar y hacer peticiones.'], ['Deberes del aviso: cuidar el agua y respetar turnos.'], ['Estudiar'], ['Opinar'], ['Cuidar el agua'], ['Hacer peticiones']] }, [
            ['La pregunta: según el aviso, son derechos todos estos, EXCEPTO uno.', { luz: [0] }],
            ['Primero ubica la lista que preguntan: la de derechos es la primera.', { luz: [0] }],
            ['La a, la b y la d están en esa lista.', { luz: [0, 2, 3, 5], nota: { 2: 'derecho', 3: 'derecho', 5: 'derecho' } }],
            ['La c también aparece en el texto, pero en la lista de deberes.', { luz: [1, 4], nota: { 4: 'intrusa' } }],
            ['No basta con que esté en el texto: debe estar en el grupo que preguntan.', { luz: [0, 1] }],
          ], 'Con EXCEPTO, revisa en qué grupo pone el texto cada opción.'),
          xpHaz('hoja', 'Texto: «Favores: regar las matas de un vecino o regalar un dulce. Deber: hacer la fila». Todo es favor, **excepto**:', { modo: 'toca', meta: [1], paras: [['Regar las matas del vecino'], ['Hacer la fila'], ['Regalar un dulce']], pista: 'Mira en cuál grupo puso el texto cada una.' },
            'Hacer la fila aparece como deber.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Antes de la pregunta final, mira **cuatro errores** comunes. A la izquierda, el error; a la derecha, lo correcto.', TA([['favor obligado', 'un favor es voluntario', 'ff'], ['derecho sin deber', 'alguien debe cumplirlo', 'ff'], ['libertad sin límite', 'respeta a los demás', 'ff'], ['rogar un derecho', 'se reclama', 'ff']], { t: 'error y corrección' }), [
            ['Error uno: creer que un favor es una obligación. Quien lo hace podía negarse.', { k: 1, on: 1 }],
            ['Error dos: pensar en un derecho sin nadie que deba cumplirlo.', { k: 2, on: 2 }],
            ['Error tres: creer que tener un derecho permite molestar a los demás.', { k: 3, on: 3 }],
            ['Error cuatro: pedir como limosna lo que se puede reclamar.', { k: 4, on: 4 }],
            ['Y mira el caso desde cada lado: lo que uno recibe, a otro le toca hacerlo.', { on: 0, r: 'mira los dos lados' }],
          ], 'Un favor es libre, cada derecho obliga a alguien y toda libertad respeta a los demás.'),
          xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [2], paras: [['Un favor se puede reclamar ante un juez.'], ['Tener un derecho permite pisar los de otros.'], ['Cuando una oficina debe contestarte, no te está regalando nada.'], ['Un deber se cumple solo cuando provoca.']], pista: 'Revisa cada una: quién está obligado y hasta dónde llega la libertad.' },
            'Lo que alguien debe hacer no es un regalo; las otras confunden favor, límite y deber.')],
      ],
    },
    practica: {
      'Los deberes de todos': ['sc-puerta', 'sc-fuente'],
      'Paso a paso: contar una historia en orden': ['sc-camino'],
      'Paso a paso: desmentir una obligación': ['sc-grafica'],
      'Paso a paso: razones que sostienen una idea': ['sc-causa'],
      'Paso a paso: leer sin inventar': ['sc-actores'],
      'Paso a paso: la intrusa de una lista': ['sc-linea'],
    },
    cierre: 'Dos preguntas separan derecho, deber y favor; derechos y deberes van juntos, y cada libertad respeta la de los demás.',
  });

  // ------------------------------------------------------------------------------------------------ lección 2: el Estado completo
  xpDetalla('icf-sc-ciudadania-2', {
    antes: [
      ['Desde cero: del país a tu calle',
        xpMira('dibujo', 'Empecemos desde cero. El país se divide en partes, **una dentro de otra**, como cajas.', { dib: cajas, v: { k: 0, r: '' }, alto: 224 }, [
          ['Colombia es el país entero: lo que vale para todos se llama nacional.', { k: 1, r: 'nivel nacional' }],
          ['Se divide en 32 departamentos, como Boyacá o Nariño, y además está Bogotá, Distrito Capital.', { k: 2, r: 'nivel departamental' }],
          ['Cada departamento se divide en municipios: Ipiales es un municipio de Nariño.', { k: 3, r: 'nivel municipal' }],
          ['Dentro de un municipio hay barrios en la zona urbana y veredas en el campo.', { k: 4, r: 'barrios y veredas' }],
          ['Los barrios y las veredas pertenecen a su municipio y a sus autoridades.', { r: 'país, departamento, municipio' }],
        ], 'País, departamento y municipio: cada uno está dentro del anterior.'),
        xpHaz('fichas', 'Pon a cada nombre qué parte del territorio es.', ficha(['Cauca', 'Sogamoso, en Boyacá', 'Colombia'], ['departamento', 'municipio', 'país'], ['país', 'vereda', 'departamento', 'municipio'], 'Piensa cuál caja es la más grande y cuál está dentro de un departamento.'),
          'Cauca es departamento, Sogamoso es municipio y Colombia, el país.')],
      ['Desde cero: gobernar, decidir y votar',
        xpMira('dibujo', 'Cuatro palabras que vas a necesitar. Ninguna es difícil si se mira con un ejemplo.', TA([['gobernar', 'dirigir y hacer cumplir'], ['corporación', 'grupo que decide'], ['voto popular', 'la gente escoge'], ['periodo', 'tiempo en el cargo']]), [
          ['Gobernar es dirigir un territorio y poner en marcha lo que se decidió.', { k: 1, on: 1 }],
          ['Una corporación es un grupo de personas que discuten y deciden juntas.', { k: 2, on: 2 }],
          ['Voto popular: los ciudadanos escogen con su voto quién ocupa un cargo.', { k: 3, on: 3 }],
          ['Periodo es el tiempo que alguien dura en un cargo antes de una nueva elección.', { k: 4, on: 4 }],
          ['En cada nivel hay una persona que gobierna y un grupo que decide normas.', { on: 0, r: 'una gobierna, un grupo decide' }],
        ], 'Quien gobierna dirige, la corporación decide en grupo y el voto escoge por un periodo.'),
        xpHaz('hoja', 'Pon al margen la palabra que se ve en cada situación.', { modo: 'margen', rotulos: ['periodo', 'corporación', 'voto popular'], meta: [2, 1, 0], paras: [['Los ciudadanos marcan en secreto a quién prefieren.'], ['Once personas debaten y deciden juntas.'], ['En diciembre se acaba el tiempo de la alcaldesa y llega otro.']], pista: 'Pregunta si se habla de escoger, de un grupo o de un tiempo.' },
          'Marcar es votar, el grupo es corporación y el tiempo en el cargo es el periodo.')],
    ],
    previo: {
      'Las altas cortes': [['Desde cero: jueces, cortes y temas',
        xpMira('dibujo', 'Antes de las cortes, las palabras de la **justicia**: quién decide y qué clases de casos hay.', TA([['juez', 'decide un caso'], ['alta corte', 'lo más alto'], ['penal', 'delitos'], ['civil', 'bienes y contratos'], ['laboral', 'asuntos de trabajo']], { al: 34 }), [
          ['Un juez escucha un caso y decide según la ley. Un tribunal reúne a varios jueces.', { k: 1, on: 1 }],
          ['Las altas cortes están por encima: son lo más alto de la justicia en su tema.', { k: 2, on: 2 }],
          ['Un asunto penal trata de delitos, como un robo.', { k: 3, on: 3 }],
          ['Un asunto civil es un pleito entre personas por bienes, deudas o contratos.', { k: 4, on: 4 }],
          ['Un asunto laboral es un pleito entre quien trabaja y quien lo contrató.', { k: 5, on: 5 }],
        ], 'Penal: delitos. Civil: bienes y contratos. Laboral: trabajo. Las altas cortes están arriba.'),
        xpHaz('hoja', 'Pon al margen qué clase de asunto es cada caso.', { modo: 'margen', rotulos: ['civil', 'laboral', 'penal'], meta: [2, 1, 0], paras: [['Un asalto a una tienda.'], ['Una empleada pide que le paguen sus horas extra.'], ['Dos hermanos discuten por una casa que heredaron.']], pista: 'Pregunta si hay un delito, un trabajo o un pleito por bienes.' },
          'El asalto es penal, las horas extra son laborales y la herencia es civil.')]],
    },
    luego: {
      'Quién manda en cada nivel': [
        ['Paso a paso: ¿de qué nivel es?',
          xpMira('dibujo', 'El truco para el nivel: pregunta **qué territorio** le toca a esa autoridad.', TA([['alcaldesa de Tunja', 'municipal'], ['gobernador del Meta', 'departamental'], ['ministra de Salud', 'nacional'], ['concejo de Ipiales', 'municipal'], ['asamblea del Huila', 'departamental']], { al: 34 }), [
            ['La alcaldesa de Tunja dirige un solo municipio: nivel municipal.', { k: 1, on: 1 }],
            ['El gobernador del Meta dirige todo un departamento: nivel departamental.', { k: 2, on: 2 }],
            ['Una ministra ayuda al presidente con un tema de todo el país: nivel nacional.', { k: 3, on: 3 }],
            ['El concejo de Ipiales decide para ese municipio: nivel municipal.', { k: 4, on: 4 }],
            ['La asamblea del Huila decide para su departamento: nivel departamental.', { k: 5, on: 5 }],
            ['Estar en una ciudad no basta: importa sobre cuánto territorio manda.', { on: 0, r: '¿sobre qué territorio manda?' }],
          ], 'El nivel lo da el territorio: todo el país, un departamento o un municipio.'),
          xpHaz('hoja', 'Toca las **dos** autoridades del nivel departamental.', { modo: 'toca', meta: [1, 3], paras: [['El concejo de Girón'], ['La gobernadora del Valle del Cauca'], ['La ministra de Educación'], ['La asamblea del Tolima']], pista: 'Busca quienes mandan sobre un departamento entero.' },
            'La gobernadora y la asamblea actúan en un departamento.')],
        ['Paso a paso: qué norma y por cuánto tiempo',
          xpMira('dibujo', 'Cada decisión tiene **su nombre**. Aprende las parejas y cuánto duran los cargos.', TA([['Congreso', 'leyes'], ['asamblea', 'ordenanzas'], ['concejo', 'acuerdos'], ['juez', 'sentencias'], ['cargos elegidos', 'periodo de cuatro años']], { al: 34 }), [
            ['Un congresista es miembro del Congreso, que hace leyes para todo el país.', { k: 1, on: 1 }],
            ['Un diputado es miembro de una asamblea, que aprueba ordenanzas para su departamento.', { k: 2, on: 2 }],
            ['Un concejal es miembro de un concejo, que aprueba acuerdos para su municipio.', { k: 3, on: 3 }],
            ['Un juez no aprueba normas para todos: dicta sentencias, que resuelven un caso.', { k: 4, on: 4 }],
            ['Presidente, gobernadores y alcaldes se eligen por voto popular para cuatro años.', { k: 5, on: 5 }],
            ['Congresistas, diputados y concejales también se eligen para cuatro años.', { on: 5 }],
          ], 'Cada corporación tiene su norma, un juez dicta sentencias y los cargos elegidos duran cuatro años.'),
          xpHaz('fichas', 'Pon el nombre que tendría cada decisión.', ficha(['regla para Girón', 'regla para el Huila', 'regla para el país'], ['acuerdo', 'ordenanza', 'ley'], ['sentencia', 'ordenanza', 'ley', 'acuerdo'], 'Mira el territorio de cada regla y recuerda qué corporación decide allí.'),
            'Municipio: acuerdo. Departamento: ordenanza. Todo el país: ley.')],
      ],
      'Las altas cortes': [
        ['Paso a paso: elegir la corte',
          xpMira('hoja', 'Para escoger la corte, pregunta **de qué trata el caso** y contra quién va. Vamos con cuatro.', { paras: [['Alguien cree que una ley de pensiones choca con la Constitución.'], ['Un obrero pelea su indemnización hasta lo más alto.'], ['Una empresa demanda una multa que le puso un ministerio.'], ['Se revisa un fallo de tutela sobre salud.']] }, [
            ['Una ley contra la Constitución: la decide la Corte Constitucional.', { luz: [0], nota: { 0: 'Constitucional' } }],
            ['La indemnización, un pago por un daño en el trabajo, es asunto laboral: Corte Suprema.', { luz: [1], nota: { 1: 'Suprema' } }],
            ['La multa la puso una autoridad: la demanda puede llegar al Consejo de Estado.', { luz: [2], nota: { 2: 'Consejo de Estado' } }],
            ['Revisar fallos de tutela también es de la Corte Constitucional.', { luz: [3], nota: { 3: 'Constitucional' } }],
            ['Tres preguntas: ¿toca la Constitución?, ¿es penal, civil o laboral?, ¿va contra una autoridad?', { luz: [] }],
          ], 'Constitución y tutelas: Constitucional. Penal, civil y laboral: Suprema. Contra autoridades: hasta el Consejo de Estado.'),
          xpHaz('hoja', 'Pon al margen a qué corte puede llegar cada caso.', { modo: 'margen', rotulos: ['Corte Suprema', 'Consejo de Estado', 'Corte Constitucional'], meta: [0, 2, 1], paras: [['Un condenado por fraude pide revisar su sentencia penal.'], ['Alguien dice que una ley rompe la igualdad que ordena la Constitución.'], ['Una familia demanda al Estado porque un carro oficial le dañó la casa.']], pista: 'Busca el delito, la ley frente a la Constitución y el reclamo contra el Estado.' },
            'El delito va a la Suprema, la ley a la Constitucional y el reclamo contra el Estado puede llegar al Consejo de Estado.')],
      ],
      'Las elecciones y los documentos': [
        ['Paso a paso: las dos entidades electorales',
          xpMira('hoja', 'Dos entidades cuidan las elecciones. Veamos cómo **desmentir** algo que se diga de una de ellas.', { letras: ['?', '1', '2', '3'], paras: [['«La Registraduría solo trabaja el día de las elecciones».'], ['Muchas personas votan en un colegio.'], ['También entrega documentos de identidad durante todo el año.'], ['Las campañas ponen avisos en las calles.']] }, [
            ['La apuesta usa «solo»: asegura que no hace nada más.', { luz: [0], nota: { 0: 'apuesta' } }],
            ['La 1 habla de dónde se vota, no del trabajo de la entidad.', { luz: [1] }],
            ['La 2 muestra un trabajo de todo el año: choca con «solo». La desmiente.', { luz: [2], nota: { 2: 'desmiente' } }],
            ['La 3 habla de las campañas: no toca el tema.', { luz: [3] }],
            ['El Consejo Nacional Electoral es otra entidad: revisa, por ejemplo, las cuentas de las campañas.', { luz: [] }],
            ['Ninguna depende del gobierno de turno, para que nadie arregle las elecciones a su favor.', { luz: [] }],
          ], 'Para desmentir, busca la oración sobre la misma entidad que no pueda ser cierta junto con la apuesta.'),
          xpHaz('hoja', 'Alguien dice: «un adulto puede votar con el carné del gimnasio». Toca lo que lo **desmiente**.', { modo: 'toca', meta: [1], paras: [['Muchas personas tienen carné de un gimnasio.'], ['Para votar, un adulto presenta su cédula de ciudadanía.'], ['Las mesas de votación abren temprano.']], pista: 'Busca la oración que dice qué documento se necesita.' },
            'Si se vota con la cédula, el carné del gimnasio no sirve.')],
      ],
      'Más difícil: cada nivel en su asunto': [
        ['Paso a paso: buscar por los comienzos',
          xpMira('hoja', 'Si solo ves el **comienzo** de cada párrafo, úsalo como un letrero para saber dónde buscar.', { paras: [['En un colegio hay varias personas a cargo…'], ['En cuanto a las clases, cada profesor…'], ['Cuando dos estudiantes pelean, un comité…'], ['Para escoger personero, cada salón…']] }, [
            ['El primer comienzo solo presenta el tema: habrá varias personas a cargo.', { luz: [0], nota: { 0: 'presenta' } }],
            ['«En cuanto a las clases» anuncia que allí se habla de enseñar.', { luz: [1], nota: { 1: 'clases' } }],
            ['¿Quién atiende una pelea? Se busca donde se nombra el comité.', { luz: [2], nota: { 2: 'peleas' } }],
            ['¿Cómo se vota por personero? En el que habla de escogerlo.', { luz: [3], nota: { 3: 'elección' } }],
            ['La pregunta puede decir «votar» y el comienzo «escoger»: es la misma idea.', { luz: [3] }],
          ], 'Une cada pregunta con el tema que anuncia el comienzo, aunque use otras palabras.'),
          xpHaz('hoja', 'Toca el comienzo donde buscarías **quién tapa los huecos de las calles**.', { modo: 'toca', meta: [1], paras: [['Sobre las escuelas, cada municipio…'], ['En materia de vías, las del barrio…'], ['Para votar, cada persona…']], pista: 'Huecos y calles: ¿qué comienzo habla de ese tema?' },
            'Las calles son vías.')],
        ['Paso a paso: deducir una consecuencia',
          xpMira('hoja', 'Deducir también es sacar **lo que se sigue** de una tarea: si alguien revisa algo, puede mirar un caso.', { letras: ['T', 'T', 'a', 'b', 'c'], paras: [['El Consejo Nacional Electoral vigila las cuentas de las campañas.'], ['Una candidata hizo campaña para una alcaldía.'], ['Esa entidad vigila las cuentas de campaña.'], ['Esa entidad puede revisar lo que gastó la candidata.'], ['La candidata ganó las elecciones.']] }, [
            ['Arriba, con T, está el texto. Abajo hay tres frases.', { luz: [0, 1] }],
            ['La a repite lo escrito: el texto lo dice.', { luz: [0, 2], nota: { 2: 'lo dice' } }],
            ['La b no está escrita, pero si vigila las cuentas, puede revisar las de ella.', { luz: [0, 1, 3], nota: { 3: 'se deduce' } }],
            ['La c cuenta un resultado que el texto nunca menciona.', { luz: [4], nota: { 4: 'no está' } }],
            ['Deducir lleva a algo seguro. «Seguro ganó» es adivinar.', { luz: [3, 4] }],
          ], 'Se deduce lo que se sigue sin falta de lo escrito; lo que habría que adivinar, no está.'),
          xpHaz('hoja', 'Texto: «Las asambleas aprueban ordenanzas. La del Cauca aprobó hoy una norma». Marca cómo sabemos cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no está'], meta: [1, 0, 2], paras: [['La norma aprobada hoy es una ordenanza.'], ['Las asambleas aprueban ordenanzas.'], ['Todos los diputados votaron a favor.']], pista: 'Una está escrita, otra junta las dos oraciones y otra no aparece.' },
            'La regla está escrita, el nombre de la norma se deduce y el resultado de la votación no aparece.')],
        ['Paso a paso: el que no está en el grupo',
          xpMira('hoja', 'En un **EXCEPTO**, una opción puede tener un verbo parecido y no ser del grupo. Mira.', { letras: ['T', 'T', 'a', 'b', 'c', 'd'], paras: [['Aprueban normas el Congreso, las asambleas y los concejos.'], ['La Registraduría expide documentos y organiza votaciones.'], ['El Congreso'], ['Una asamblea'], ['La Registraduría'], ['Un concejo']] }, [
            ['La pregunta: según el texto, todos estos aprueban normas, EXCEPTO uno.', { luz: [0] }],
            ['La a, la b y la d están en la primera oración.', { luz: [0, 2, 3, 5], nota: { 2: 'sí', 3: 'sí', 5: 'sí' } }],
            ['La Registraduría aparece, pero en otra oración y con otra tarea.', { luz: [1, 4] }],
            ['«Expide documentos» no es aprobar normas: es la intrusa.', { luz: [4], nota: { 4: 'intrusa' } }],
            ['Lleva cada opción a su oración y mira qué se dice de ella.', { luz: [0, 1] }],
          ], 'Cada opción se prueba en su oración: que se nombre no significa que cumpla.'),
          xpHaz('hoja', 'Texto: «Lo electoral: Registraduría y Consejo Nacional Electoral. Lo municipal: concejo». Toca lo que **no** es electoral.', { modo: 'toca', meta: [2], paras: [['La Registraduría'], ['El Consejo Nacional Electoral'], ['El concejo']], pista: 'Mira en qué grupo pone el texto cada una.' },
            'El concejo es del municipio.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Antes de la pregunta final, mira **cuatro errores** comunes. A la izquierda, el error; a la derecha, lo correcto.', TA([['concejo = consejo', 'no son lo mismo', 'ff'], ['asamblea: acuerdos', 'aprueba ordenanzas', 'ff'], ['una sola gran corte', 'cada una, su tema', 'ff'], ['alcaldía: cédulas', 'las da la Registraduría', 'ff']], { t: 'error y corrección' }), [
            ['Error uno: confundir concejo, con c, que es del municipio, con un Consejo nacional.', { k: 1, on: 1 }],
            ['Error dos: cruzar las normas. La asamblea hace ordenanzas; el concejo, acuerdos.', { k: 2, on: 2 }],
            ['Error tres: creer que una sola corte decide todo.', { k: 3, on: 3 }],
            ['Error cuatro: pedir la cédula en la alcaldía.', { k: 4, on: 4 }],
            ['Antes de marcar, pregunta el territorio, el tema y la tarea.', { on: 0, r: 'territorio, tema y tarea' }],
          ], 'Lee bien cada nombre y une cada institución con su territorio y su tarea.'),
          xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [3], paras: [['El concejo municipal aprueba ordenanzas.'], ['La asamblea departamental gobierna un municipio.'], ['El Consejo de Estado expide cédulas.'], ['La norma sobre un parque de Girón se discute en su concejo.']], pista: 'Revisa la norma, el territorio y la tarea de cada una.' },
            'Un asunto de un municipio lo discute su concejo.')],
      ],
    },
    practica: {
      'Paso a paso: ¿de qué nivel es?': ['sc-poder'],
      'Paso a paso: qué norma y por cuánto tiempo': ['sc-urna'],
      'Paso a paso: elegir la corte': ['sc-puerta'],
      'Paso a paso: las dos entidades electorales': ['sc-fuente'],
      'Paso a paso: buscar por los comienzos': ['sc-camino'],
      'Paso a paso: deducir una consecuencia': ['sc-causa'],
      'Paso a paso: el que no está en el grupo': ['sc-actores'],
    },
    cierre: 'Tres niveles con sus autoridades y normas, tres altas cortes, dos entidades electorales y cada afirmación probada en el texto.',
  });

  // ------------------------------------------------------------------------------------------------ lección 3: un país diverso
  xpDetalla('icf-sc-ciudadania-3', {
    antes: [
      ['Desde cero: pueblo, lengua y costumbre',
        xpMira('dibujo', 'Empecemos desde cero con cinco palabras que sirven para hablar de **lo distinta** que es la gente.', TA([['pueblo', 'gente con historia común'], ['lengua', 'idioma que se habla'], ['costumbre', 'lo que se suele hacer'], ['creencia', 'lo que se cree'], ['cultura', 'todo eso junto']], { al: 34 }), [
          ['Un pueblo es un grupo que comparte una historia y se siente parte de ella.', { k: 1, on: 1 }],
          ['Una lengua es un idioma, como el castellano en el que estás leyendo.', { k: 2, on: 2 }],
          ['Una costumbre es lo que un grupo suele hacer, como sus fiestas o sus comidas.', { k: 3, on: 3 }],
          ['Una creencia es lo que alguien tiene por cierto sobre el mundo o sobre lo sagrado.', { k: 4, on: 4 }],
          ['La cultura junta lengua, costumbres, creencias y saberes de un grupo.', { k: 5, on: 5 }],
          ['Dos personas del mismo país pueden tener culturas distintas.', { on: 0, r: 'un país, varias culturas' }],
        ], 'Lengua, costumbres y creencias forman la cultura de un pueblo.'),
        xpHaz('hoja', 'Pon al margen de qué se habla en cada oración.', { modo: 'margen', rotulos: ['una costumbre', 'una lengua', 'una creencia'], meta: [1, 0, 2], paras: [['Las abuelas conversan en un idioma propio.'], ['Cada diciembre la familia prepara natilla.'], ['Muchos tienen por sagrada esa montaña.']], pista: 'Pregunta si se habla de un idioma, de algo que se hace o de algo que se cree.' },
          'El idioma es una lengua, la natilla de diciembre una costumbre y lo sagrado una creencia.')],
    ],
    previo: {
      'Derechos de los grupos étnicos': [['Desde cero: tierra de uno y de todos',
        xpMira('dibujo', 'Antes de los derechos sobre la tierra, mira la diferencia entre lo **de una persona** y lo **de una comunidad**.', TA([['propiedad privada', 'de una persona'], ['propiedad colectiva', 'de toda la comunidad'], ['título', 'papel que lo prueba'], ['consultar', 'preguntar y escuchar']]), [
          ['Propiedad privada: una cosa tiene dueño propio, como un lote a nombre de alguien.', { k: 1, on: 1 }],
          ['Propiedad colectiva: la tierra es de todo el grupo junto, no de uno solo.', { k: 2, on: 2 }],
          ['Un título es el documento oficial que prueba de quién es una tierra.', { k: 3, on: 3 }],
          ['Consultar es preguntar la opinión y escuchar antes de decidir.', { k: 4, on: 4 }],
          ['Proteger la tierra común ayuda a que un pueblo conserve su forma de vivir.', { on: 0, r: 'tierra y forma de vivir' }],
        ], 'La propiedad colectiva es del grupo; el título la prueba y consultar es escuchar antes.'),
        xpHaz('hoja', 'Pon al margen de quién es cada tierra.', { modo: 'margen', rotulos: ['de una persona', 'de la comunidad'], meta: [1, 0], paras: [['Un bosque que poseen y cuidan juntas todas las familias.'], ['Un lote que don Jairo compró a su nombre.']], pista: 'Pregunta cuántos son los dueños.' },
          'El bosque es de todas las familias; el lote, de don Jairo.')]],
    },
    luego: {
      'Los grupos étnicos': [
        ['Paso a paso: conocer cada grupo',
          xpMira('dibujo', 'Un **grupo étnico** es un pueblo con historia y rasgos propios dentro del país. Conoce cada uno.', TA([['indígenas', 'pueblos originarios'], ['afrocolombianos', 'raíces africanas'], ['raizales', 'San Andrés y Providencia'], ['palenqueros', 'San Basilio, Bolívar'], ['Rrom', 'pueblo gitano']], { al: 34 }), [
            ['Los pueblos indígenas ya vivían aquí antes de la llegada de los europeos, como el arhuaco.', { k: 1, on: 1 }],
            ['Las comunidades negras descienden de africanos; muchas viven en el Pacífico y el Caribe.', { k: 2, on: 2 }],
            ['Los raizales son el pueblo nativo del archipiélago de San Andrés, Providencia y Santa Catalina.', { k: 3, on: 3 }],
            ['Los palenqueros descienden de africanos esclavizados que huyeron y fundaron pueblos libres.', { k: 4, on: 4 }],
            ['San Basilio de Palenque, en Bolívar, conserva esa historia y su propia lengua.', { on: 4, r: 'palenque: pueblo de los que huyeron' }],
            ['El pueblo Rrom, o gitano, tiene tradiciones propias y su lengua es el romaní.', { k: 5, on: 5, r: '' }],
          ], 'Indígenas, comunidades negras, raizales, palenqueros y pueblo Rrom: cada uno con su historia.'),
          xpHaz('hoja', 'Pon al margen qué grupo es cada uno.', { modo: 'margen', rotulos: ['palenquero', 'indígena', 'raizal'], meta: [2, 0, 1], paras: [['Una familia isleña con antiguas raíces en Providencia.'], ['Unos tamboreros cuyo pueblo fundaron africanos que escaparon.'], ['El pueblo ticuna, que habita la Amazonía desde antes de la Colonia.']], pista: 'Fíjate en el lugar y en la historia que cuenta cada oración.' },
            'La isla es raizal, la huida a la libertad es palenquera y los ticuna son indígenas.')],
        ['Paso a paso: partir las palabras grandes',
          xpMira('dibujo', 'Una palabra larga se entiende si la **partes en pedazos**. Hagámoslo con las dos de esta lección.', TA([['pluri', 'varios'], ['étnico', 'de pueblos'], ['multi', 'muchos'], ['cultural', 'de formas de vivir']]), [
            ['«Pluri» quiere decir varios, como en «plural».', { k: 1, on: 1 }],
            ['«Étnico» habla de pueblos con identidad propia.', { k: 2, on: 2 }],
            ['Juntas: pluriétnico es que en un mismo país conviven distintos pueblos.', { on: 0, r: 'pluri + étnico' }],
            ['«Multi» quiere decir muchos.', { k: 3, on: 3, r: '' }],
            ['«Cultural» habla de formas de vivir: idiomas, creencias y costumbres.', { k: 4, on: 4 }],
            ['Ninguna de las dos cuenta cuánta gente hay: hablan de lo distinta que es.', { on: 0, r: 'multi + cultural' }],
            ['Y un archipiélago es un grupo de islas cercanas, como el de San Andrés.', { r: 'archipiélago: grupo de islas' }],
          ], 'Pluri y multi hablan de varios o muchos; étnico, de pueblos; cultural, de formas de vivir.'),
          xpHaz('hoja', 'Con esos pedazos, pon al margen la palabra que describe cada cosa.', { modo: 'margen', rotulos: ['multicolor', 'plurilingüe'], meta: [1, 0], paras: [['Un salón donde se usan varios idiomas.'], ['Una mochila tejida con muchos tonos.']], pista: 'Busca en cada palabra el pedazo que dice cuántos y el que dice de qué cosa se habla.' },
            'Varios idiomas: plurilingüe. Muchos tonos: multicolor.')],
      ],
      'Las lenguas': [
        ['Paso a paso: más lenguas y su territorio',
          xpMira('dibujo', 'Cada lengua étnica se une a **un pueblo** y a **un lugar**, donde es oficial. Mira más ejemplos.', TA([['ikun', 'pueblo arhuaco'], ['namtrik', 'pueblo misak'], ['creole', 'pueblo raizal'], ['palenquera', 'San Basilio'], ['castellano', 'todo el país']], { al: 34 }), [
            ['El ikun lo habla el pueblo arhuaco, en la Sierra Nevada de Santa Marta.', { k: 1, on: 1 }],
            ['El namtrik lo habla el pueblo misak, en el Cauca.', { k: 2, on: 2 }],
            ['El creole del archipiélago tiene base en el inglés.', { k: 3, on: 3 }],
            ['La lengua palenquera toma palabras del castellano y guarda raíces africanas.', { k: 4, on: 4 }],
            ['El castellano es oficial en todo el país; en sus territorios lo acompañan las otras.', { k: 5, on: 5 }],
            ['Oficial quiere decir que el Estado la reconoce: sirve ante las autoridades y en la escuela.', { on: 0, r: 'oficial: la reconoce el Estado' }],
          ], 'Una lengua étnica es oficial en el territorio de su pueblo, junto con el castellano.'),
          xpHaz('fichas', 'Pon la lengua que escucharías en cada lugar.', ficha(['en la Sierra Nevada', 'en Providencia', 'en un palenque de Bolívar'], ['ikun', 'creole', 'palenquera'], ['creole', 'palenquera', 'portugués', 'ikun'], 'Piensa qué pueblo vive en cada lugar y qué lengua habla. Una ficha sobra.'),
            'Sierra Nevada: ikun; Providencia: creole; palenque: lengua palenquera.')],
      ],
      'Derechos de los grupos étnicos': [
        ['Paso a paso: tres derechos, tres pistas',
          xpMira('hoja', 'Cada derecho deja una **pista**: quién es el dueño de la tierra o en qué momento se pregunta.', { paras: [['El pueblo misak siembra en tierras que son de todos sus miembros.'], ['Familias negras del Atrato comparten un título sobre sus tierras.'], ['Antes de hacer un puerto, se escucha al pueblo raizal.']] }, [
            ['Pueblo indígena y tierra de toda la comunidad: es un resguardo.', { luz: [0], nota: { 0: 'resguardo' } }],
            ['Comunidad negra y un solo título para sus familias: título colectivo.', { luz: [1], nota: { 1: 'título colectivo' } }],
            ['«Antes de» un proyecto se escucha al grupo: consulta previa.', { luz: [2], nota: { 2: 'consulta previa' } }],
            ['«Previa» quiere decir que va antes: avisar cuando ya está hecho no sirve.', { luz: [2] }],
            ['Las dos clases de tierra tienen algo en común: son de la comunidad, no de una persona.', { luz: [0, 1] }],
          ], 'Resguardo: tierra indígena común. Título colectivo: tierra común de comunidades negras. Consulta: antes.'),
          xpHaz('hoja', 'Pon al margen el derecho de cada caso.', { modo: 'margen', rotulos: ['consulta previa', 'resguardo', 'título colectivo'], meta: [0, 2, 1], paras: [['Los wayuu piden que los oigan antes de instalar molinos de viento en su tierra.'], ['En el Pacífico, cuarenta familias negras figuran juntas como dueñas de un terreno.'], ['Las tierras de los nasa en el Cauca son de toda la comunidad, no de cada familia.']], pista: 'Busca el «antes», y luego mira de qué pueblo es cada tierra.' },
            'Escuchar antes es consulta; la tierra negra común es título colectivo; la nasa, resguardo.')],
        ['Paso a paso: desmentir sobre la consulta',
          xpMira('hoja', 'Para **desmentir**, busca la oración que habla de lo mismo y no puede ser cierta junto a la apuesta.', { letras: ['?', '1', '2', '3'], paras: [['«La consulta previa se hace cuando la obra ya terminó».'], ['La obra del puerto duraría varios años.'], ['Al grupo se le pregunta antes de decidir el proyecto.'], ['Muchas comunidades viven cerca del mar.']] }, [
            ['La apuesta pone la pregunta al final de la obra.', { luz: [0], nota: { 0: 'apuesta' } }],
            ['La 1 habla de cuánto duraría, no de cuándo se pregunta.', { luz: [1] }],
            ['La 2 dice que se pregunta antes de decidir: choca de frente.', { luz: [2], nota: { 2: 'desmiente' } }],
            ['La 3 habla de dónde viven: no toca el momento de preguntar.', { luz: [3] }],
            ['La prueba trata del mismo asunto y dice algo que no cabe con la apuesta.', { luz: [0, 2] }],
          ], 'Contra una apuesta sobre el momento, busca la oración que dice cuándo ocurre de verdad.'),
          xpHaz('hoja', 'Alguien dice: «solo el castellano puede ser oficial». Toca lo que lo **desmiente**.', { modo: 'toca', meta: [1], paras: [['En el país se habla mucho castellano.'], ['En sus territorios, las lenguas étnicas también son oficiales.'], ['Muchos jóvenes estudian inglés.']], pista: 'Busca la oración que nombra otra lengua con carácter oficial.' },
            'Si otras lenguas son oficiales en sus territorios, el castellano no es el único.')],
        ['Paso a paso: pistas para saber el grupo',
          xpMira('dibujo', 'Para saber de qué grupo habla un dato, busca la **pista**: una lengua, un lugar o un derecho.', TA([['el namtrik', 'indígenas misak'], ['Santa Catalina', 'raizales'], ['río Atrato', 'comunidades negras'], ['título colectivo', 'comunidades negras'], ['justicia propia', 'pueblos indígenas']], { al: 34 }), [
            ['Pista de lengua: el namtrik señala a los misak, un pueblo indígena.', { k: 1, on: 1 }],
            ['Pista de lugar: Santa Catalina es una isla del archipiélago, tierra de los raizales.', { k: 2, on: 2 }],
            ['A orillas del Atrato, en el Chocó, hay muchas comunidades negras.', { k: 3, on: 3 }],
            ['Pista de derecho: el título colectivo de la tierra se asocia a comunidades negras.', { k: 4, on: 4 }],
            ['Las autoridades indígenas pueden juzgar en su territorio con sus normas, respetando la Constitución.', { k: 5, on: 5 }],
            ['Usa también lo ya visto: el nombre del pueblo, su lugar y su idioma.', { on: 0, r: 'lengua, lugar o derecho' }],
          ], 'Una lengua, un lugar o un derecho te dicen de qué grupo habla cada dato.'),
          xpHaz('hoja', 'Pon al margen de qué grupo habla cada pista.', { modo: 'margen', rotulos: ['palenqueros', 'pueblo Rrom', 'raizales'], meta: [2, 0, 1], paras: [['Rezan y cantan en creole.'], ['Enseñan a los niños la lengua nacida en su palenque.'], ['Familias que se reconocen como gitanas.']], pista: 'Una pista es el creole, otra una lengua de palenque y otra el nombre del pueblo.' },
            'El creole señala a los raizales, el palenque a los palenqueros y «gitanas» al pueblo Rrom.')],
      ],
      'Más difícil: igualdad sin discriminación': [
        ['Paso a paso: razones que sostienen una idea',
          xpMira('dibujo', 'Una idea se sostiene con **razones**. Los adornos de la historia, aunque ciertos, van al patio.', PI('Nadie vale menos por su religión', [['todos somos', 'iguales'], ['la fe no quita', 'derechos'], ['se puede pedir', 'protección']], ['el templo es azul', 'cantan el domingo']), [
            ['El techo es la idea: nadie vale menos por su religión.', { r: '¿qué la sostiene?' }],
            ['Primera columna: la Constitución dice que todos nacen libres e iguales.', { k: 1, r: 'una norma' }],
            ['Segunda: prohíbe discriminar por la religión, así que la fe no quita derechos.', { k: 2, r: 'una prohibición' }],
            ['Tercera: quien es discriminado puede pedir protección, por ejemplo con una tutela.', { k: 3, r: 'un camino para reclamar' }],
            ['El color del templo no dice nada sobre el trato que merecen las personas.', { p: 1, r: '' }],
            ['Tampoco el día en que cantan: es parte de la escena.', { p: 2 }],
          ], 'Sostienen las normas, derechos y protecciones; los detalles de la escena solo adornan.'),
          xpHaz('fichas', '«El colegio respeta las creencias». Pon las **dos** razones que sostienen esa idea.', zona('razones que sostienen la idea', ['no obliga a nadie a rezar', 'nadie pierde cupo por su fe'], ['tiene un patio grande', 'nadie pierde cupo por su fe', 'las paredes son verdes', 'no obliga a nadie a rezar'], 'Busca lo que tiene que ver con creer o no creer; el edificio no cuenta.'),
            'No obligar a rezar y no negar cupos sostienen; el patio y las paredes adornan.')],
        ['Paso a paso: leer sin inventar',
          xpMira('hoja', 'Con un texto sobre derechos, revisa: ¿está **escrito**, se **deduce** o habría que inventarlo?', { letras: ['T', 'T', 'a', 'b', 'c'], paras: [['La consulta previa se hace antes de un proyecto que afecte a un grupo étnico.'], ['Una mina cambiaría la vida en el territorio de un pueblo indígena.'], ['La consulta va antes del proyecto.'], ['Antes de abrir la mina hay que consultar a ese pueblo.'], ['La mina daría muchos empleos.']] }, [
            ['Arriba, con T, hay una regla y un caso. Abajo, tres frases.', { luz: [0, 1] }],
            ['La a repite la regla con otras palabras: el texto lo dice.', { luz: [0, 2], nota: { 2: 'lo dice' } }],
            ['La b sale de aplicar la regla al caso de la mina: se deduce.', { luz: [0, 1, 3], nota: { 3: 'se deduce' } }],
            ['La c puede discutirse en la vida real, pero el texto no habla de empleos.', { luz: [4], nota: { 4: 'no está' } }],
            ['Una frase con «todos» o «siempre» pide aún más cuidado: ¿el texto llega tan lejos?', { luz: [] }],
          ], 'Escrito: lo señalas. Deducido: unes regla y caso. Inventado: no tiene dónde apoyarse.'),
          xpHaz('hoja', 'Texto: «En ese resguardo las escuelas usan la lengua propia. Irene estudia en una de ellas». Marca cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no está'], meta: [1, 0, 2], paras: [['En la escuela de Irene se usa la lengua propia.'], ['Las escuelas de ese resguardo usan la lengua propia.'], ['Irene es la mejor alumna de su curso.']], pista: 'Una repite el texto, otra junta las dos oraciones y otra cuenta algo que nadie dijo.' },
            'La regla está escrita, lo de Irene se deduce y sus notas no aparecen.')],
        ['Paso a paso: la intrusa que no está',
          xpMira('hoja', 'En un **EXCEPTO**, busca cada opción en el texto. La que **ningún renglón** respalda es la intrusa.', { letras: ['T', 'a', 'b', 'c', 'd'], paras: [['La ley protege tierras colectivas, la consulta previa y las lenguas propias.'], ['Tierras colectivas'], ['Consulta previa'], ['Viajar gratis en avión'], ['Lenguas propias']] }, [
            ['La pregunta: según el texto, la ley protege todo esto, EXCEPTO:', { luz: [0] }],
            ['La a y la b están nombradas tal cual en el texto.', { luz: [0, 1, 2], nota: { 1: 'está', 2: 'está' } }],
            ['La d también aparece, al final de la oración.', { luz: [0, 4], nota: { 4: 'está' } }],
            ['La c no sale por ningún lado: el texto no habla de aviones.', { luz: [3], nota: { 3: 'intrusa' } }],
            ['No uses lo que supones: usa solo lo que el texto respalda.', { luz: [0] }],
          ], 'La intrusa es la opción que no encuentra ningún apoyo en el texto.'),
          xpHaz('hoja', 'Texto: «En la fiesta del puerto se canta, se baila y se pesca». Todo está, **excepto** una cosa. Tócala.', { modo: 'toca', meta: [2], paras: [['Cantar'], ['Bailar'], ['Esquiar'], ['Pescar']], pista: 'Compara cada opción con las palabras del texto.' },
            'El texto no habla de esquiar.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Antes de la pregunta final, mira **cuatro errores** comunes. A la izquierda, el error; a la derecha, lo correcto.', TA([['diversidad: estorbo', 'es riqueza protegida', 'ff'], ['una sola oficial', 'hay lenguas en su zona', 'ff'], ['avisar después', 'consultar antes', 'ff'], ['tierra común: mía', 'es de la comunidad', 'ff']], { t: 'error y corrección' }), [
            ['Error uno: ver la diversidad como un estorbo. La Constitución la reconoce y la protege.', { k: 1, on: 1 }],
            ['Error dos: olvidar que las lenguas étnicas son oficiales en sus territorios.', { k: 2, on: 2 }],
            ['Error tres: creer que basta con avisar cuando la obra ya está hecha.', { k: 3, on: 3 }],
            ['Error cuatro: pensar que una persona puede vender sola la tierra de todos.', { k: 4, on: 4 }],
            ['Antes de marcar, pregunta de qué grupo se habla y qué derecho está en juego.', { on: 0, r: '¿qué grupo? ¿qué derecho?' }],
          ], 'La diversidad se protege: lenguas, tierras comunes, consulta antes y el mismo valor para todos.'),
          xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [0], paras: [['Un indígena tiene los derechos de todo colombiano y otros de su pueblo.'], ['Basta contarle el proyecto a la comunidad cuando termine.'], ['Un solo habitante puede vender el resguardo.'], ['Hablar con otro acento permite pagar menos salario.']], pista: 'Descarta las que se equivocan sobre la consulta, la tierra o la igualdad.' },
            'Los derechos de los grupos étnicos se suman a los de todos.')],
      ],
    },
    practica: {
      'Paso a paso: partir las palabras grandes': ['sc-grafica'],
      'Paso a paso: tres derechos, tres pistas': ['sc-camino'],
      'Paso a paso: desmentir sobre la consulta': ['sc-red'],
      'Paso a paso: pistas para saber el grupo': ['sc-ubica'],
      'Paso a paso: razones que sostienen una idea': ['sc-fuente'],
      'Paso a paso: leer sin inventar': ['sc-causa'],
      'Paso a paso: la intrusa que no está': ['sc-actores'],
    },
    cierre: 'Un país de varios pueblos y lenguas, con tierras comunes, consulta previa e igualdad, y cada afirmación probada en el texto.',
  });
}
;
//#archivo js/explora-det-icf-sc-constitucion.js
// Lecciones muy detalladas del mundo «icf-sc-constitucion» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección, para
// quien casi no sabe nada. Se apoya en lo que ya enseña el mundo base (normas, Estado, desmentir, EXCEPTO) y antes de cada
// ejercicio hay un ejemplo despacio con otros casos. Los ejercicios van intercalados (`practica`).
{
  // ------------------------------------------------------------------------------------------------ dibujos comunes
  // Tabla o proceso: v.f filas [izquierda, derecha?, clase]; v.k cuántas se ven; v.on fila resaltada (1, 2…); v.fl con flechas.
  const tabla = (v, K) => {
    const paso = v.fl ? 44 : v.al || 38;
    let h = K.t(170, 22, v.t || '', 'ta');
    v.f.forEach(([a, b, cls], i) => {
      const y = 36 + i * paso, c = Math.round(v.on) === i + 1 ? 'fo' : cls || 'fa';
      let s = b === undefined ? K.r(18, y, 304, 28, c, 7) + K.t(170, y + 19, a, 's')
        : K.r(10, y, 136, 28, c, 7) + K.t(78, y + 19, a, 's') + K.r(150, y, 182, 28, 'fn', 7) + K.t(241, y + 19, b, 's');
      if (v.fl && i) s += K.ar(170, y - 15, 170, y - 2, 'la');
      h += K.f(Math.min(1, v.k - i), s);
    });
    return h + K.t(170, 36 + v.f.length * paso + 16, v.r || '', 'tg');
  };
  const TA = (f, o = {}) => ({ dib: tabla, v: { t: '', r: '', k: 0, on: 0, fl: 0, al: 0, f, ...o }, alto: 36 + f.length * (o.fl ? 44 : o.al || 38) + 26 });
  // Casilleros uno debajo del otro, con su rótulo a la izquierda.
  const lista = (...et) => et.map((e, i) => ({ x: 248, y: 28 + i * 50, w: 170, h: 40, et: e, ex: -167, ey: 5 }));
  const ficha = (et, meta, fichas, pista) => ({ slots: lista(...et), meta, fichas, alto: et.length * 50 + 6, pista });
  // Una sola zona ancha para dos razones.
  const zona = (et, meta, fichas, pista) => ({ slots: [{ x: 170, y: 52, w: 316, h: 84, n: 2, et }], meta: [meta], fichas, alto: 122, pista });

  // Las tres ramas en columnas: v.k cuántas partes se ven (1 legislativa, 2 y 3 ejecutiva, 4 judicial, 5 concejo, 6 colaboran).
  const ramas = (v, K) => {
    const col = (i, t, filas, c) => {
      const x = 8 + i * 110;
      return K.r(x, 24, 104, 28, c, 7) + K.t(x + 52, 43, t, 's') + filas.map(([f, desde], j) => K.f(Math.min(1, v.k - desde + 1), K.r(x, 58 + j * 26, 104, 22, 'fn', 6) + K.t(x + 52, 73 + j * 26, f, 's'))).join('');
    };
    return K.t(170, 15, 'tres ramas', 's ta') +
      K.f(Math.min(1, v.k), col(0, 'legislativa', [['Congreso', 1], ['Senado', 1], ['Cámara', 1]], 'fa')) +
      K.f(Math.min(1, v.k - 1), col(1, 'ejecutiva', [['presidente', 2], ['ministros', 2], ['gobernadores', 3], ['alcaldes', 3]], 'fg')) +
      K.f(Math.min(1, v.k - 3), col(2, 'judicial', [['jueces', 4], ['tribunales', 4], ['altas cortes', 4]], 'ff')) +
      K.f(Math.min(1, v.k - 4), K.r(40, 170, 260, 26, 'fo', 7) + K.t(170, 188, 'concejo: normas del municipio', 's')) +
      K.f(Math.min(1, v.k - 5), K.t(170, 216, 'separadas, pero colaboran', 's tg'));
  };
  // Balanza de una tesis: v.a datos que apoyan, v.d que debilitan, v.n que no pesan; v.g inclinación (positiva: gana «apoya»).
  const balanza = (v, K) => {
    const g = v.g, carta = (x, y, s, c) => K.r(x, y, 150, 24, c, 6) + K.t(x + 75, y + 16, s, 's');
    let h = K.t(170, 18, v.t1, 's ta') + K.t(170, 35, v.t2, 's ta') + K.p([[158, 164], [182, 164], [170, 64]], 'fn') + K.l(85, 62 + g, 255, 62 - g, 'lg gr') +
      K.l(85, 62 + g, 85, 78 + g, 'lm') + K.l(255, 62 - g, 255, 78 - g, 'lm') + K.l(10, 78 + g, 160, 78 + g, 'la') + K.l(180, 78 - g, 330, 78 - g, 'lf');
    v.si.forEach((s, i) => { h += K.f(Math.min(1, v.a - i), carta(10, 82 + g + i * 28, s, 'fa')); });
    v.no.forEach((s, i) => { h += K.f(Math.min(1, v.d - i), carta(180, 82 - g + i * 28, s, 'ff')); });
    return h + K.t(78, 178, 'apoya', 'ta') + K.t(262, 178, 'debilita', 'tf') + K.f(v.n, K.r(60, 188, 220, 26, 'fn', 7) + K.t(170, 206, v.nada, 's tm')) + K.t(170, 232, v.r || '', 's tg');
  };
  const BAL = o => ({ dib: balanza, v: { a: 0, d: 0, n: 0, g: 0, r: '', ...o }, alto: 240 });
  // Un techo (la idea) con sus columnas (v.c, se ven v.k) y, en el patio, lo que no la sostiene (v.q, se ven v.p).
  const pilar = (v, K) => {
    const n = v.c.length, w = n > 2 ? 104 : 130, x0 = 170 - (n * w + (n - 1) * 6) / 2;
    let h = K.p([[24, 46], [170, 10], [316, 46]], 'fa') + K.r(24, 48, 292, 28, 'fa', 4) + K.t(170, 67, v.i, 's');
    v.c.forEach(([a, b], i) => { const x = x0 + i * (w + 6); h += K.f(Math.min(1, v.k - i), K.r(x, 80, w, 58, 'fo', 4) + K.t(x + w / 2, 104, a, 's') + K.t(x + w / 2, 123, b, 's')); });
    h += K.l(16, 142, 324, 142, 'lg gr') + K.t(170, 160, 'al patio: no sostiene', 's tm');
    v.q.forEach((t, i) => { const x = 18 + i * 156; h += K.f(Math.min(1, v.p - i), K.r(x, 168, 148, 28, 'ff', 7) + K.t(x + 74, 187, t, 's')); });
    return h + K.t(170, 216, v.r || '', 's tg');
  };

  // ------------------------------------------------------------------------------------------------ lección 1: Estado y ramas
  xpDetalla('icf-sc-constitucion-1', {
    antes: [
      ['Desde cero: poder, autoridad y dinero público',
        xpMira('dibujo', 'Empecemos desde cero. Esta lección habla del **poder** del Estado. Primero, cuatro palabras que vas a oír mucho.', TA([['poder', 'decidir por otros'], ['autoridad', 'decide por su cargo'], ['funcionario', 'trabaja para el Estado'], ['dinero público', 'es de todos']]), [
          ['Tener poder es poder decidir cosas que afectan a otras personas.', { k: 1, on: 1 }],
          ['Una autoridad decide porque ocupa un cargo reconocido, como una alcaldesa o un juez.', { k: 2, on: 2 }],
          ['Un funcionario es una persona que trabaja para el Estado y cumple tareas oficiales.', { k: 3, on: 3 }],
          ['El dinero público es la plata que se reúne para cosas de todos. No es de quien gobierna.', { k: 4, on: 4 }],
          ['Cuando alguien decide por muchos, conviene preguntar quién lo puede frenar.', { on: 0, r: '¿quién lo frena?' }],
        ], 'Quien decide por muchos necesita reglas, límites y alguien que mire lo que hace.'),
        xpHaz('fichas', 'Pon a cada caso la palabra que le corresponde.', ficha(['empleada de un juzgado', 'la caja del municipio', 'ordenar cerrar calles'], ['funcionaria', 'dinero público', 'poder'], ['poder', 'dinero público', 'contrato', 'funcionaria'], 'Pregunta si es una persona que trabaja, una plata o la capacidad de decidir.'),
          'La empleada es funcionaria, la caja guarda dinero público y ordenar es usar el poder.')],
      ['Desde cero: impuesto, presupuesto y contrato',
        xpMira('dibujo', 'Para seguir el camino de una obra necesitas las palabras de la **plata pública**. Vamos una por una.', TA([['impuesto', 'pago para todos'], ['presupuesto', 'plan del gasto'], ['proyecto', 'propuesta sin aprobar'], ['contrato', 'acuerdo que obliga'], ['obra pública', 'se hace para la gente']], { al: 34 }), [
          ['Un impuesto es un pago obligatorio que sirve para los gastos de todos.', { k: 1, on: 1 }],
          ['El presupuesto dice cuánto dinero habrá en el año y en qué se va a gastar.', { k: 2, on: 2 }],
          ['Un proyecto es una propuesta: todavía no vale hasta que quien decide la apruebe.', { k: 3, on: 3 }],
          ['Un contrato es un acuerdo escrito: una empresa hace un trabajo y le pagan por él.', { k: 4, on: 4 }],
          ['Una obra pública es una construcción para la gente, como un acueducto o una calle.', { k: 5, on: 5 }],
          ['Aprobar es decir oficialmente que sí. Sin ese sí, el proyecto se queda en papel.', { on: 0, r: 'aprobar = dar el sí oficial' }],
        ], 'Cada palabra nombra una pieza distinta del manejo del dinero público: no las mezcles.'),
        xpHaz('fichas', 'Pon el nombre que le toca a cada papel o pago.', ficha(['pago por tener casa', 'cuánto irá a salud', 'firman pintor y colegio'], ['un impuesto', 'el presupuesto', 'un contrato'], ['un contrato', 'una ley', 'un impuesto', 'el presupuesto'], 'Uno se paga por obligación, otro reparte la plata del año y otro lo firman dos partes.'),
          'Lo que se paga es impuesto, el reparto del gasto es presupuesto y lo firmado, contrato.')],
    ],
    luego: {
      'Estado social de derecho': [['Paso a paso: las otras palabras del artículo 1',
        xpMira('dibujo', 'El artículo 1 dice más: Colombia es una **República** y tiene otras características. Vamos palabra por palabra.', TA([['República', 'gobernantes sin rey'], ['descentralizada', 'lo local decide'], ['participativa', 'la gente interviene'], ['pluralista', 'caben ideas distintas'], ['dignidad humana', 'nadie es una cosa']], { al: 34 }), [
          ['República: no hay rey; quienes gobiernan ocupan su cargo por un tiempo.', { k: 1, on: 1 }],
          ['Descentralizada: no todo se decide en la capital; departamentos y municipios deciden lo suyo.', { k: 2, on: 2 }],
          ['Democrática y participativa: la gente elige a quien gobierna y puede intervenir en decisiones.', { k: 3, on: 3 }],
          ['Pluralista: caben personas con ideas, creencias y formas de vivir distintas.', { k: 4, on: 4 }],
          ['Respeta la dignidad humana: cada persona vale por sí misma y merece buen trato.', { k: 5, on: 5 }],
          ['Y pone por delante el interés general: lo que conviene a todos pesa más que un capricho.', { on: 0, r: 'primero, el interés general' }],
        ], 'Además de social y de derecho: República descentralizada, participativa y pluralista.'),
        xpHaz('hoja', 'Pon al margen qué palabra del artículo 1 se ve en cada caso.', { modo: 'margen', rotulos: ['pluralista', 'descentralizada', 'participativa'], meta: [2, 0, 1], paras: [['Los vecinos votan en qué gastar una parte del dinero.'], ['En la misma plaza se reúnen iglesias distintas sin prohibirse.'], ['Un municipio fija el horario de su plaza de mercado.']], pista: 'Pregunta si la gente interviene, si caben creencias distintas o si decide lo local.' },
          'Votar el gasto es participar, las iglesias son pluralismo y el horario local, descentralización.')]],
      'Tres ramas': [['Paso a paso: quién es quién en cada rama',
        xpMira('dibujo', 'Cada rama tiene **sus propias personas**. Pongamos nombres en cada una, sin afán.', { dib: ramas, v: { k: 0 }, alto: 224 }, [
          ['La rama legislativa es el Congreso, con dos grupos elegidos por voto: Senado y Cámara.', { k: 1 }],
          ['En la ejecutiva están el presidente y sus ministros, que le ayudan a gobernar cada tema.', { k: 2 }],
          ['También son de la ejecutiva los gobernadores de departamento y los alcaldes de municipio.', { k: 3 }],
          ['En la judicial están los jueces, los tribunales de varios jueces y las altas cortes.', { k: 4 }],
          ['El concejo aprueba normas de un municipio, pero no es el Congreso: es otra corporación.', { k: 5 }],
          ['Las ramas tienen tareas separadas, pero deben colaborar para cumplir los fines del Estado.', { k: 6 }],
        ], 'Cada rama tiene sus integrantes y su tarea: están separadas, pero colaboran.'),
        xpHaz('fichas', 'Pon quién cumple cada papel.', ficha(['parte del Congreso', 'dirige la salud del país', 'resuelve en un juzgado'], ['la Cámara', 'un ministro', 'un juez'], ['un juez', 'la Cámara', 'un concejal', 'un ministro'], 'Recuerda las columnas: una es de leyes, otra de gobierno y otra de pleitos.'),
          'La Cámara es del Congreso, el ministro ayuda a gobernar y el juez resuelve pleitos.')],
      ['Paso a paso: la rama se reconoce por el verbo',
        xpMira('hoja', 'Para saber la rama, mira **qué se está haciendo**: el verbo. Practiquemos con casos nuevos.', { paras: [['La Cámara aprueba una ley de turismo.'], ['Un alcalde organiza la recolección de basuras.'], ['Un juez decide a quién le toca una herencia.'], ['Una ministra pone en marcha un plan de vacunas.']] }, [
          ['«Aprueba una ley»: crea una regla para todos. Eso es legislar.', { luz: [0], nota: { 0: 'legislativa' } }],
          ['«Organiza las basuras»: pone a funcionar un servicio. Eso es gobernar.', { luz: [1], nota: { 1: 'ejecutiva' } }],
          ['«Decide a quién le toca»: hay un pleito y alguien lo resuelve según la ley. Es juzgar.', { luz: [2], nota: { 2: 'judicial' } }],
          ['«Pone en marcha un plan»: hace que algo se cumpla. También es gobernar.', { luz: [3], nota: { 3: 'ejecutiva' } }],
          ['Tres preguntas: ¿crea la regla, la pone en marcha o resuelve un pleito?', { luz: [0, 1, 2] }],
        ], 'Crear la ley es legislativa; ponerla en marcha, ejecutiva; resolver un pleito con la ley, judicial.'),
        xpHaz('hoja', 'Pon al margen la rama que actúa en cada oración.', { modo: 'margen', rotulos: ['judicial', 'ejecutiva', 'legislativa'], meta: [2, 0, 1], paras: [['El Congreso cambia las reglas sobre arriendos.'], ['Un tribunal resuelve un pleito entre dos vecinos.'], ['Una alcaldesa pone a funcionar comedores escolares.']], pista: 'Fíjate en el verbo: cambia reglas, resuelve un pleito o pone a funcionar.' },
          'Cambiar reglas es legislar, resolver el pleito es juzgar y abrir comedores es gobernar.')]],
      'Los que vigilan': [['Paso a paso: ¿hace el trabajo o lo vigila?',
        xpMira('dibujo', 'Hay entidades que **hacen** y otras que **vigilan**. Una sola pregunta las separa.', TA([['gobernación', 'rama: gobierna'], ['juzgado', 'rama: juzga'], ['personería', 'control: acompaña'], ['Defensoría', 'control: derechos']]), [
          ['La pregunta es esta: ¿hace el trabajo del Estado o revisa a quienes lo hacen?', { r: '¿hace o vigila?' }],
          ['Una gobernación dirige un departamento: hace el trabajo. Es parte de una rama.', { k: 1, on: 1, r: '' }],
          ['Un juzgado es la oficina de un juez: resuelve pleitos. También es parte de una rama.', { k: 2, on: 2 }],
          ['La personería, en cada municipio, ayuda a la gente y mira que se respeten sus derechos.', { k: 3, on: 3 }],
          ['La Defensoría del Pueblo defiende los derechos en todo el país: es órgano de control.', { k: 4, on: 4 }],
          ['Las cortes juzgan: aunque revisen normas, son parte de la rama judicial.', { on: 0, r: 'quien juzga está en una rama' }],
        ], 'Gobernar, legislar y juzgar son tareas de las ramas; vigilar y pedir cuentas, de los órganos de control.'),
        xpHaz('hoja', 'Toca las **dos** tareas que son de **control**.', { modo: 'toca', meta: [1, 3], paras: [['Repartir los mercados de un programa.'], ['Averiguar si un funcionario maltrató a un usuario.'], ['Dictar la decisión en un pleito de familia.'], ['Revisar en qué se gastó la plata de un comedor.']], pista: 'Controlar es mirar lo que otro hizo y pedirle cuentas.' },
          'Averiguar la conducta y revisar el gasto es vigilar; repartir y decidir pleitos es hacer.')],
      ['Paso a paso: buscar por los comienzos',
        xpMira('hoja', 'A veces solo ves el **comienzo** de cada párrafo. Igual puedes saber dónde buscar cada respuesta.', { paras: [['La biblioteca del pueblo abrió en una casa vieja…'], ['Para prestar un libro se pide un carné…'], ['Cuando un libro se pierde, quien lo tenía…'], ['Los sábados, además, hay talleres de lectura…']] }, [
          ['Cada comienzo anuncia un tema, como el letrero de una caja guardada.', { luz: [] }],
          ['¿Dónde busco qué pasa si pierdo un libro? En el que habla de un libro perdido.', { luz: [2], nota: { 2: 'si se pierde' } }],
          ['¿Y qué necesito para llevarme uno? En el que habla de prestar.', { luz: [1], nota: { 1: 'prestar' } }],
          ['La pregunta puede usar otras palabras: «llevarme uno» quiere decir «prestar».', { luz: [1] }],
          ['No hace falta saber la respuesta: solo en cuál párrafo va a estar.', { luz: [] }],
          ['«Además» avisa que el párrafo suma algo nuevo a lo que ya se contó.', { luz: [3] }],
        ], 'El comienzo dice el tema del párrafo: une cada pregunta con la idea, no solo con una palabra copiada.'),
        xpHaz('hoja', 'Toca el comienzo donde buscarías **cuánto cuesta tener un puesto**.', { modo: 'toca', meta: [1], paras: [['La plaza de mercado se construyó hace muchos años…'], ['Cada mes, los comerciantes pagan por su local…'], ['Para mantenerla limpia, cada mañana…'], ['En diciembre los pasillos se llenan…']], pista: 'La pregunta habla de plata: ¿qué comienzo habla de pagar?' },
          'El párrafo que habla de pagar por el local es el que responde cuánto cuesta.')]],
      'Más difícil: ramas y control en un mismo caso': [
        ['Paso a paso: el camino de una decisión',
          xpMira('dibujo', 'Muchas decisiones del Estado van **en cadena**: cada paso necesita el anterior. Mira el camino de una ley.', TA([['1. el Congreso la aprueba'], ['2. el presidente la firma'], ['3. un ciudadano la demanda'], ['4. la Corte Constitucional decide']], { fl: 1 }), [
            ['Primero, el Congreso discute el proyecto de ley y lo aprueba.', { k: 1, on: 1 }],
            ['Después, el presidente la sanciona: la firma, y la ley se publica para que se conozca.', { k: 2, on: 2 }],
            ['Luego, alguien que la cree contraria a la Constitución puede demandarla.', { k: 3, on: 3 }],
            ['Para una ley, esa demanda la estudia y la decide la Corte Constitucional.', { k: 4, on: 4 }],
            ['Palabras como «primero», «antes» y «solo entonces» muestran el orden.', { on: 0, r: 'palabras que dan el orden' }],
            ['Pregunta siempre: ¿qué tuvo que pasar antes para que esto fuera posible?', { r: '¿qué tuvo que pasar antes?' }],
          ], 'Ordena preguntando qué necesita cada paso para poder ocurrir.'),
          xpHaz('fichas', 'Un **pleito** (desacuerdo) llega a un juez, cuya decisión se llama **sentencia**. Ordena.', ficha(['primero', 'segundo', 'tercero', 'cuarto'], ['llega la demanda', 'oye a las partes', 'dicta sentencia', 'se cumple'], ['dicta sentencia', 'se cumple', 'llega la demanda', 'oye a las partes'], 'El juez no puede decidir sobre algo que no ha llegado ni sin haber escuchado.'),
            'Primero llega el pedido, luego se escucha, después se decide y al final se cumple.')],
        ['Paso a paso: escrito, deducido o inventado',
          xpMira('hoja', 'Con un caso del Estado, revisa cada frase: ¿está **escrita**, se **deduce** o habría que inventarla?', { letras: ['T', 'T', 'T', 'a', 'b', 'c'], paras: [['La personería atiende quejas solo los lunes y los jueves.'], ['Rosa únicamente puede ir un jueves.'], ['El personero pidió a un funcionario explicar una demora.'], ['Esa oficina recibe quejas dos días por semana.'], ['Si Rosa va a poner su queja, será un jueves.'], ['El funcionario es nuevo en el cargo.']] }, [
            ['Las oraciones con T son el texto. Abajo hay tres frases para revisar.', { luz: [0, 1, 2] }],
            ['La a dice con otras palabras la primera oración: el texto lo dice.', { luz: [0, 3], nota: { 3: 'lo dice' } }],
            ['La b no está escrita, pero sale de juntar los días de atención con los de Rosa.', { luz: [0, 1, 4], nota: { 4: 'se deduce' } }],
            ['La c puede ser cierta o falsa: nada en el texto lo cuenta. No está.', { luz: [5], nota: { 5: 'no está' } }],
            ['Ojo: pedir explicaciones es preguntar. Con eso solo no se sabe si alguien obró mal.', { luz: [2] }],
            ['«Solo» y «únicamente» cierran posibilidades: con ellas se puede deducir.', { luz: [0, 1] }],
          ], 'Dice: está escrito. Se deduce: se sigue de lo escrito. No está: habría que inventarlo.'),
          xpHaz('hoja', 'Texto: «El inspector no puede multar sin oír antes al dueño de la tienda». Pon al margen cómo sabemos cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no está'], meta: [2, 1, 0], paras: [['El dueño de la tienda dijo mentiras.'], ['Si lo multó sin oírlo, el inspector se saltó una regla.'], ['Antes de multar, el inspector tiene que oír al dueño.']], pista: 'Una repite el texto, otra aplica la regla a un caso y otra cuenta algo que nadie dijo.' },
            'La última repite la regla, la del medio la aplica y las mentiras no aparecen.')],
        ['Paso a paso: una tesis en la balanza',
          xpMira('dibujo', 'Una **tesis** es una idea que alguien defiende. Cada dato puede **apoyarla**, **debilitarla** o no pesar.', BAL({ t1: 'Tesis: el mercado campesino ocupa', t2: 'la plaza, pero abarata la comida', si: ['no se puede jugar'], no: ['la comida subió', 'la plaza sigue libre'], nada: 'la plaza es redonda' }), [
            ['Esta tesis tiene dos partes: ocupa la plaza y abarata la comida.', { r: 'dos partes' }],
            ['Los sábados no se puede jugar allí: eso apoya que el mercado ocupa la plaza.', { a: 1, g: 8, r: 'apoya: ocupa la plaza' }],
            ['Si la comida subió desde que hay mercado, choca con «abarata»: la debilita.', { d: 1, g: 0, r: 'choca con «abarata»' }],
            ['Si la plaza sigue libre los sábados, choca con «ocupa»: también la debilita.', { d: 2, g: -8, r: 'choca con «ocupa»' }],
            ['La plaza es redonda: aunque sea cierto, no cambia nada. No pesa.', { n: 1, r: 'no toca la idea' }],
            ['Pregunta: si este dato es cierto, ¿creo más, creo menos o me da igual?', { r: '¿creo más, menos o igual?' }],
          ], 'Apoya lo que hace creíble alguna parte; debilita lo que choca con ella; lo ajeno no pesa.'),
          xpHaz('hoja', '**Tesis:** reunir al barrio toma tiempo, pero calma las peleas. Pon qué hace cada dato.', { modo: 'margen', rotulos: ['apoya', 'debilita', 'no pesa'], meta: [2, 0, 1], paras: [['El salón comunal está pintado de amarillo.'], ['Después de reunirse, hubo menos quejas entre vecinos.'], ['Se reunieron muchas veces y las peleas aumentaron.']], pista: 'Imagina que cada dato es cierto: ¿crees más en la tesis, menos o te da igual?' },
            'Menos quejas apoya, más peleas debilita y el color del salón no pesa.')],
        ['Paso a paso: la opción que cambia de actor',
          xpMira('hoja', 'En un **EXCEPTO**, la intrusa a veces usa palabras del texto pero cambia **quién** hizo la acción.', { letras: ['T', 'T', 'T', 'a', 'b', 'c', 'd'], paras: [['La personería recibió las quejas de las familias.'], ['La alcaldesa mandó reparar el acueducto.'], ['Un juez ordenó entregar agua mientras tanto.'], ['Las quejas llegaron a la personería.'], ['La alcaldesa dio la orden de reparar.'], ['Un juez decidió algo sobre el agua.'], ['La personería ordenó entregar agua.']] }, [
            ['La pregunta sería: según el texto, todo esto pasó, EXCEPTO una cosa.', { luz: [0, 1, 2] }],
            ['La a se prueba con la primera oración.', { luz: [0, 3], nota: { 3: 'está' } }],
            ['La b se prueba con la segunda, y la c, con la tercera.', { luz: [1, 2, 4, 5], nota: { 4: 'está', 5: 'está' } }],
            ['La d suena bien: habla de la personería y de entregar agua.', { luz: [6] }],
            ['Pero quien ordenó entregar agua fue un juez: cambió el actor. Es la intrusa.', { luz: [2, 6], nota: { 6: 'intrusa' } }],
            ['Revisa siempre dos cosas: qué se hizo y quién lo hizo.', { luz: [] }],
          ], 'Una opción puede usar palabras del texto y ser falsa: comprueba quién hace cada acción.'),
          xpHaz('hoja', 'Texto: «El Senado aprobó la ley y la alcaldía la aplicó». Todo es cierto, **excepto** una frase. Tócala.', { modo: 'toca', meta: [2], paras: [['El Senado le dio el sí a una norma.'], ['La alcaldía puso en marcha la ley.'], ['La alcaldía fue la que aprobó la ley.'], ['Hubo una ley.']], pista: 'Para cada frase, pregunta quién hizo esa acción según el texto.' },
            'La alcaldía aplicó la ley; quien la aprobó fue el Senado.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Antes de la pregunta final, mira **cuatro errores** comunes. A la izquierda, el error; a la derecha, lo correcto.', TA([['concejo = Congreso', 'son corporaciones distintas', 'ff'], ['Contraloría condena', 'condena un juez', 'ff'], ['ramas sin trato', 'colaboran entre sí', 'ff'], ['social = fiesta', 'vida digna para todos', 'ff']], { t: 'error y corrección' }), [
            ['Error uno: creer que el concejo del municipio es el Congreso.', { k: 1, on: 1 }],
            ['Error dos: creer que la Contraloría mete presos. Ella cuida la plata; los delitos los juzga un juez.', { k: 2, on: 2 }],
            ['Error tres: pensar que separar el poder es que las ramas no se hablen.', { k: 3, on: 3 }],
            ['Error cuatro: leer «social» como reunión o fiesta. Habla de garantizar una vida digna.', { k: 4, on: 4 }],
            ['Y recuerda: abrir una investigación no es lo mismo que condenar.', { on: 0, r: 'investigar no es condenar' }],
          ], 'Cada autoridad tiene su tarea: no mezcles al concejo con el Congreso ni a quien vigila con quien condena.'),
          xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [3], paras: [['El concejo municipal es una parte del Senado.'], ['La Contraloría manda a la cárcel a quien roba.'], ['Las tres ramas tienen prohibido colaborar.'], ['En un pueblo sin agua, un Estado social tiene una tarea pendiente.']], pista: 'Descarta las que mezclan cargos o exageran lo que significa separar.' },
            'La última es la correcta: «social» obliga a atender necesidades básicas.')],
      ],
    },
    practica: {
      'Paso a paso: la rama se reconoce por el verbo': ['sc-poder'],
      'Paso a paso: ¿hace el trabajo o lo vigila?': ['sc-actores'],
      'Paso a paso: buscar por los comienzos': ['sc-fuente'],
      'Paso a paso: el camino de una decisión': ['sc-camino'],
      'Paso a paso: escrito, deducido o inventado': ['sc-puerta'],
      'Paso a paso: una tesis en la balanza': ['sc-causa'],
      'Paso a paso: la opción que cambia de actor': ['sc-ubica'],
    },
    cierre: 'Poder con límites, Estado social de derecho, tres ramas, órganos de control y cómo comprobar cada cosa en un texto.',
  });

  // ------------------------------------------------------------------------------------------------ lección 2: mecanismos
  xpDetalla('icf-sc-constitucion-2', {
    antes: [
      ['Desde cero: reclamar ante alguien',
        xpMira('dibujo', 'Empecemos desde cero. Antes de las herramientas, entiende **a quién** se le puede reclamar y quién decide.', TA([['reclamar', 'pedir lo que te deben'], ['autoridad', 'tiene cargo del Estado'], ['particular', 'no es autoridad'], ['juez', 'decide según la ley'], ['fallo', 'decisión del juez']], { al: 34 }), [
          ['Reclamar es pedir, con razones, algo que te deben o que te están quitando.', { k: 1, on: 1 }],
          ['A veces se reclama a una autoridad: una oficina o una persona con un cargo del Estado.', { k: 2, on: 2 }],
          ['Un particular es quien no es autoridad: una empresa, un vecino o un colegio privado.', { k: 3, on: 3 }],
          ['Un juez escucha el caso y decide según la ley.', { k: 4, on: 4 }],
          ['Su decisión se llama fallo, y cumplirlo es obligatorio.', { k: 5, on: 5 }],
        ], 'Se reclama a autoridades o a particulares; si hace falta, un juez decide con un fallo.'),
        xpHaz('hoja', 'Toca los **dos** que son particulares.', { modo: 'toca', meta: [0, 2], paras: [['Una tienda de celulares'], ['Una secretaría de gobierno'], ['El dueño de un edificio de apartamentos'], ['Una gobernación']], pista: 'Descarta las oficinas que son parte del Estado.' },
          'La tienda y el dueño del edificio no son autoridades.')],
      ['Desde cero: lo básico de cada persona',
        xpMira('dibujo', 'Hay derechos tan básicos que se llaman **fundamentales**: son de cada persona. Mira algunos.', TA([['vida', 'seguir viviendo'], ['igualdad', 'sin discriminación'], ['libertad', 'moverte y opinar'], ['salud', 'recibir atención'], ['educación', 'sobre todo de niños']], { al: 34 }), [
          ['La vida es el primero: sin ella no se puede disfrutar ningún otro.', { k: 1, on: 1 }],
          ['La igualdad: nadie puede ser tratado peor por quién es.', { k: 2, on: 2 }],
          ['La libertad: moverte, pensar y decir lo que opinas.', { k: 3, on: 3 }],
          ['La salud y la educación, en especial la de niñas y niños, también se protegen así.', { k: 5, on: 0 }],
          ['Un derecho se vulnera cuando ya se está dañando.', { r: 'vulnerar: ya hay daño' }],
          ['Se amenaza cuando está en peligro de dañarse. En ambos casos se puede reclamar.', { r: 'amenazar: viene el daño' }],
        ], 'Fundamentales: vida, igualdad, libertad, salud y educación. Vulnerar es dañar; amenazar, poner en peligro.'),
        xpHaz('hoja', 'Pon al margen si el derecho ya está vulnerado o solo amenazado.', { modo: 'margen', rotulos: ['ya vulnerado', 'amenazado'], meta: [1, 0], paras: [['Un joven recibe mensajes que anuncian que lo van a golpear.'], ['A una niña ya la sacaron del colegio sin razón.']], pista: 'Pregunta si el daño ya ocurrió o todavía puede ocurrir.' },
          'Los mensajes anuncian un daño; la salida del colegio ya es un daño.')],
    ],
    luego: {
      'Las herramientas': [
        ['Paso a paso: ¿de una persona o de todos?',
          xpMira('hoja', 'Entre **tutela** y **acción popular** decide una pregunta: ¿de quién es el derecho que se afecta?', { paras: [['A Nora le publican sus fotos privadas sin permiso.'], ['Se está malgastando la plata de toda la alcaldía.'], ['A un joven lo echan del trabajo por su religión.'], ['Un teatro público no tiene salidas de emergencia.']] }, [
            ['Publicar sus fotos daña la intimidad de Nora, un derecho fundamental: tutela.', { luz: [0], nota: { 0: 'tutela' } }],
            ['La plata de la alcaldía es de todos: cuidarla es colectivo. Camino: acción popular.', { luz: [1], nota: { 1: 'popular' } }],
            ['Echar a alguien por su religión daña la igualdad de esa persona: tutela.', { luz: [2], nota: { 2: 'tutela' } }],
            ['Las salidas protegen a cualquiera que entre: seguridad de todos. Acción popular.', { luz: [3], nota: { 3: 'popular' } }],
            ['Que sean varios no basta: tres alumnos golpeados tienen cada uno su propio derecho.', { luz: [] }],
            ['Pregunta: ¿el daño cae sobre alguien con nombre o sobre un bien que todos comparten?', { luz: [] }],
          ], 'Derecho fundamental de alguien: tutela. Bien que comparten todos: acción popular.'),
          xpHaz('hoja', 'Toca los **dos** casos que afectan un derecho **fundamental** de alguien.', { modo: 'toca', meta: [1, 3], paras: [['Un puente público sin barandas pone en riesgo a cualquiera.'], ['A Leo le leen sus cartas privadas sin permiso.'], ['El humo de una ladrillera ensucia el aire de todo el pueblo.'], ['A dos hermanas las encierran contra su voluntad.']], pista: 'Busca los casos donde el daño cae sobre personas concretas y no sobre un bien de todos.' },
            'Leo y las hermanas sufren un daño propio; el puente y el aire son asunto de todos.')],
        ['Paso a paso: la petición por dentro',
          xpMira('dibujo', 'El **derecho de petición** es la herramienta más usada. Veamos sus piezas, una por una.', TA([['quién', 'cualquier persona'], ['cómo', 'escrita o de palabra'], ['tono', 'con respeto'], ['respuesta', 'de fondo'], ['plazo general', '15 días hábiles']], { al: 34 }), [
            ['Cualquier persona puede presentar una petición, y no necesita abogado.', { k: 1, on: 1 }],
            ['Se puede hacer por escrito o de palabra.', { k: 2, on: 2 }],
            ['Tiene que ser respetuosa: se pide sin insultar a nadie.', { k: 3, on: 3 }],
            ['La respuesta debe ser de fondo: contestar justo lo que se preguntó.', { k: 4, on: 4 }],
            ['Por regla general hay quince días hábiles: no cuentan fines de semana ni festivos.', { k: 5, on: 5 }],
            ['De fondo no significa decir que sí: pueden negar, pero explicando por qué.', { on: 4, r: 'pueden negar, con razones' }],
          ], 'Petición: respetuosa, escrita o de palabra, con respuesta de fondo y dentro del plazo.'),
          xpHaz('hoja', 'Pon al margen si cada respuesta contesta de fondo.', { modo: 'margen', rotulos: ['sí es de fondo', 'no es de fondo'], meta: [1, 0], paras: [['Preguntan cuándo arreglan un techo y responden: «Gracias por escribirnos».'], ['Piden un cupo y responden: «No es posible: todos los grupos están llenos».']], pista: 'Pregunta si, después de leer, la persona ya sabe lo que preguntó.' },
            'El agradecimiento no contesta; la negativa explicada sí resuelve lo pedido.')],
        ['Paso a paso: las otras tres herramientas',
          xpMira('dibujo', 'Quedan tres herramientas que van ante un **juez**. Mira para qué sirve cada una.', TA([['acción popular', 'bienes de todos'], ['de cumplimiento', 'norma ignorada'], ['habeas corpus', 'libertad personal'], ['plazo del habeas', '36 horas']]), [
            ['La acción popular defiende lo de todos: ambiente, espacio público, salud de todos y plata pública.', { k: 1, on: 1 }],
            ['La de cumplimiento sirve cuando una ley o una decisión oficial existe y no se obedece.', { k: 2, on: 2 }],
            ['El habeas corpus protege a quien está privado de su libertad de manera ilegal.', { k: 3, on: 3 }],
            ['Es muy urgente: un juez debe resolverlo en treinta y seis horas como máximo.', { k: 4, on: 4 }],
            ['Otra persona puede pedirlo en nombre de quien está encerrado.', { on: 3, r: 'lo puede pedir un familiar' }],
          ], 'Popular: lo de todos. Cumplimiento: norma ignorada. Habeas corpus: libertad, en 36 horas.'),
          xpHaz('hoja', 'Toca el caso que pide una **acción de cumplimiento**.', { modo: 'toca', meta: [1], paras: [['Un señor quiere saber a qué hora atiende la alcaldía.'], ['Una ordenanza, norma del departamento, manda atender primero a los mayores y no la obedecen.'], ['Un joven sigue encerrado sin ninguna razón legal.']], pista: 'Busca el caso donde ya hay una norma y alguien no la obedece.' },
            'La ordenanza existe y la ignoran: se exige que se cumpla.')],
        ['Paso a paso: atar cada caso a su herramienta',
          xpMira('hoja', 'Ahora todo junto. En cada caso, pregunta **qué está pasando de verdad** antes de escoger.', { paras: [['Una vecina quiere que le den una constancia en la alcaldía.'], ['Una resolución manda abrir los sábados y la oficina no lo hace.'], ['A un estudiante le prohíben publicar su opinión.'], ['Un preso cumplió su pena y no lo dejan salir.']] }, [
            ['Solo necesita que le entreguen un papel: derecho de petición.', { luz: [0], nota: { 0: 'petición' } }],
            ['Ya hay una resolución, que es una decisión escrita, y la ignoran: cumplimiento.', { luz: [1], nota: { 1: 'cumplimiento' } }],
            ['Le quitan la libertad de expresarse, un derecho fundamental suyo: tutela.', { luz: [2], nota: { 2: 'tutela' } }],
            ['Está encerrado sin razón legal: habeas corpus.', { luz: [3], nota: { 3: 'habeas corpus' } }],
            ['Cuatro pistas: pedir algo, una norma ignorada, un derecho fundamental o estar encerrado.', { luz: [] }],
          ], 'Pedir: petición. Norma ignorada: cumplimiento. Derecho fundamental: tutela. Encierro ilegal: habeas corpus.'),
          xpHaz('hoja', 'Pon al margen la herramienta de cada caso.', { modo: 'margen', rotulos: ['petición', 'tutela', 'cumplimiento'], meta: [2, 0, 1], paras: [['Un acuerdo, norma que aprueba el concejo, fija horas sin ruido y nadie lo hace cumplir.'], ['Un egresado pide a la universidad pública copia de sus notas.'], ['A una trabajadora la maltratan por venir de otra región.']], pista: 'Identifica primero el que ya tiene una norma; luego, el que solo pide algo.' },
            'Norma ignorada: cumplimiento; una copia: petición; igualdad atacada: tutela.')],
      ],
      'La tutela y su condición': [
        ['Paso a paso: la tutela de principio a fin',
          xpMira('dibujo', 'Sigamos una **tutela** desde que se presenta hasta que se revisa. Un paso a la vez.', TA([['1. se presenta ante un juez'], ['2. el juez decide: máximo 10 días'], ['3. quien no acepta, impugna'], ['4. la Corte puede revisarla']], { fl: 1 }), [
            ['La presenta la persona afectada, o alguien en su nombre, ante un juez.', { k: 1, on: 1 }],
            ['No hace falta abogado ni palabras difíciles: basta contar lo que pasa.', { on: 1, r: 'sin abogado' }],
            ['El juez tiene máximo diez días para decidir. Ese plazo es el de la tutela.', { k: 2, on: 2, r: '' }],
            ['Impugnar es pedir que un juez superior revise el fallo.', { k: 3, on: 3 }],
            ['La Corte Constitucional puede escoger algunos fallos de tutela para revisarlos.', { k: 4, on: 4 }],
            ['La orden del juez se cumple de inmediato, aunque alguien la impugne.', { on: 2, r: 'se cumple de una vez' }],
            ['No confundas plazos: la petición, la tutela y las órdenes tienen tiempos distintos.', { on: 0, r: 'cada cosa, su plazo' }],
          ], 'Ante un juez y sin abogado; se decide en diez días como máximo y la orden se cumple de una vez.'),
          xpHaz('hoja', 'Pon al margen en qué momento de la tutela ocurre cada cosa.', { modo: 'margen', rotulos: ['antes del fallo', 'es el fallo', 'después del fallo'], meta: [2, 0, 1], paras: [['La entidad pide a otro juez que estudie lo decidido.'], ['Una madre cuenta al juez lo que le pasa a su hijo.'], ['El juez ordena proteger el derecho del niño.']], pista: 'Primero se cuenta el problema, luego se ordena algo y solo entonces se puede discutir.' },
            'Contar el caso va antes, la orden es el fallo y pedir revisión viene después.')],
        ['Paso a paso: palabras que ponen límites',
          xpMira('hoja', 'Algunas palabras **ponen un límite**. Sirven para desmentir a quien dice que algo vale «siempre».', { letras: ['?', '1', '2', '3'], paras: [['«Se puede pedir copia de cualquier documento».'], ['Toda persona puede pedir copias de documentos públicos.'], ['Pero la ley mantiene en reserva algunos de ellos.'], ['La respuesta llega dentro de un plazo.']] }, [
            ['Alguien apuesta esto. «Cualquier» no deja ninguna excepción.', { luz: [0], nota: { 0: 'apuesta' } }],
            ['La oración 1 parece darle la razón: habla de pedir documentos.', { luz: [1] }],
            ['La 2 empieza con «Pero»: la ley guarda en secreto algunos de ellos.', { luz: [2] }],
            ['Si algunos documentos son secretos, no se pueden pedir todos. La desmiente.', { luz: [2], nota: { 2: 'desmiente' } }],
            ['La 3 habla del plazo, no de cuáles documentos: no sirve.', { luz: [3] }],
            ['«Solo», «salvo», «excepto» y «sin embargo» también ponen límites.', { luz: [] }],
          ], 'Contra un «siempre» o un «cualquiera», busca la oración que pone el límite.'),
          xpHaz('hoja', 'Alguien dice: «el parque abre a toda hora». Toca la oración que lo **desmiente**.', { modo: 'toca', meta: [2], paras: [['El parque es de todos los vecinos.'], ['Tiene una cancha y juegos infantiles.'], ['Pero cierra sus puertas a las nueve de la noche.']], pista: 'Busca la oración que pone un límite al horario.' },
            'Si cierra a las nueve, no abre a toda hora.')],
      ],
      'Más difícil: una herramienta lleva a otra': [
        ['Paso a paso: ordenar un caso hasta el fallo',
          xpMira('dibujo', 'Ordenar un caso es preguntar **qué tuvo que pasar antes**. Mira un caso de habeas corpus.', TA([['1. detienen a alguien sin razón'], ['2. su familia pide habeas corpus'], ['3. un juez revisa en pocas horas'], ['4. el juez ordena soltarlo']], { fl: 1 }), [
            ['Primero está el problema: sin problema, nadie reclama nada.', { k: 1, on: 1 }],
            ['Luego alguien pide ayuda: aquí, la familia pide un habeas corpus.', { k: 2, on: 2 }],
            ['Después el juez estudia el pedido: no puede estudiar lo que nadie le llevó.', { k: 3, on: 3 }],
            ['Al final decide: la orden llega después de revisar.', { k: 4, on: 4 }],
            ['«Entonces», «después» y «al final» son pistas del orden.', { on: 0, r: 'palabras que dan el orden' }],
          ], 'Problema, pedido, estudio y decisión: cada paso se apoya en el anterior.'),
          xpHaz('fichas', 'Un caso de acción de cumplimiento. Pon cada hecho en su puesto.', ficha(['primero', 'segundo', 'tercero', 'cuarto'], ['sale la norma', 'la piden y nada', 'se acude al juez', 'el juez ordena'], ['se acude al juez', 'sale la norma', 'el juez ordena', 'la piden y nada'], 'No se puede ir al juez sin haberle pedido antes a la autoridad que cumpla.'),
            'Primero la norma, luego el reclamo sin respuesta, después el juez y al final la orden.')],
        ['Paso a paso: las razones de un fallo',
          xpMira('dibujo', 'Un fallo es como un **techo**: se sostiene con razones. Los detalles del cuento se quedan en el patio.', { dib: pilar, v: { i: 'El juez ordena limpiar la quebrada', c: [['el ambiente', 'es de todos'], ['hay pruebas', 'del daño'], ['la empresa', 'lo causó']], q: ['cruza una finca', 'fue un martes'], k: 0, p: 0, r: '' }, alto: 224 }, [
            ['El techo es la decisión: el juez ordena a una empresa limpiar una quebrada.', { r: '¿qué la sostiene?' }],
            ['Primera columna: el ambiente sano es de todos. Por eso cabe la acción popular.', { k: 1, r: 'el derecho' }],
            ['Segunda: hay pruebas de que el agua está dañada.', { k: 2, r: 'el daño probado' }],
            ['Tercera: fue esa empresa la que causó el daño, así que le toca repararlo.', { k: 3, r: 'quién responde' }],
            ['Que la quebrada cruce una finca es parte del cuento: no sostiene nada.', { p: 1, r: '' }],
            ['Prueba: si cambias el día de la queja, ¿cambia la decisión? No. Va al patio.', { p: 2, r: 'cambiarlo no cambia nada' }],
          ], 'Sostiene lo que, si faltara, tumbaría la decisión; los detalles de la historia no.'),
          xpHaz('fichas', 'Un juez ordena soltar a un detenido. Pon las **dos** razones que sostienen el fallo.', zona('razones que sostienen la decisión', ['no había orden legal', 'la libertad es un derecho'], ['tenía puesta una gorra', 'la libertad es un derecho', 'ocurrió de noche', 'no había orden legal'], 'Quita cada dato: ¿sin cuáles el juez ya no podría ordenar lo mismo?'),
            'La falta de orden y el derecho a la libertad sostienen; la gorra y la hora son detalles.')],
        ['Paso a paso: a qué apunta cada palabra',
          xpMira('hoja', 'Hay palabras que no repiten un nombre, sino que **apuntan** a él: «este», «aquel». Veamos cómo.', { paras: [['El abogado llamó al alcalde.'], ['Este contestó enseguida.'], ['Aquel quedó con dudas.'], ['La rectora llamó a la enfermera: esta llegó pronto.']] }, [
            ['Primero se nombra al abogado y, después, al alcalde.', { luz: [0] }],
            ['«Este» señala lo nombrado más cerca: el último, el alcalde.', { luz: [0, 1], nota: { 1: 'el alcalde' } }],
            ['«Aquel» señala lo más lejano: el primero que apareció, el abogado.', { luz: [0, 2], nota: { 2: 'el abogado' } }],
            ['Comprueba poniendo el nombre: «el alcalde contestó» tiene sentido.', { luz: [1] }],
            ['En femenino pasa igual: «esta» es la última nombrada, la enfermera.', { luz: [3], nota: { 3: 'la enfermera' } }],
            ['Y «aquella» sería la primera nombrada, la rectora.', { luz: [3] }],
          ], '«Este» y «esta» apuntan a lo nombrado más cerca; «aquel» y «aquella», a lo más lejano.'),
          xpHaz('hoja', 'Texto: «Julián le escribió al personero. Aquel esperó; este respondió». Toca las **dos** frases ciertas.', { modo: 'toca', meta: [0, 3], paras: [['Quien esperó fue Julián.'], ['Quien esperó fue el personero.'], ['Quien respondió fue Julián.'], ['Quien respondió fue el personero.']], pista: 'Mira cuál nombre quedó más cerca y cuál más lejos de las dos palabras.' },
            '«Aquel» es Julián, el más lejano; «este», el personero, el más cercano.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Antes de la pregunta final, mira **cuatro errores** comunes. A la izquierda, el error; a la derecha, lo correcto.', TA([['tutela para todo', 'derechos fundamentales', 'ff'], ['pedir es obligar', 'la petición pide respuesta', 'ff'], ['popular: solo mía', 'protege a todos', 'ff'], ['habeas: papeles', 'cuida la libertad', 'ff']], { t: 'error y corrección' }), [
            ['Error uno: usar la tutela para cualquier cosa, como cobrar una deuda.', { k: 1, on: 1 }],
            ['Error dos: creer que una petición obliga a decir que sí. Obliga a responder.', { k: 2, on: 2 }],
            ['Error tres: pensar que la acción popular defiende solo a quien la pone.', { k: 3, on: 3 }],
            ['Error cuatro: usar el habeas corpus para pedir documentos. Es para la libertad.', { k: 4, on: 4 }],
            ['Antes de escoger, pregunta de quién es el derecho y si hay otro camino.', { on: 0, r: '¿de quién? ¿hay otro camino?' }],
          ], 'Cada herramienta tiene su problema: no uses una para lo que resuelve otra.'),
          xpHaz('hoja', 'Solo una de estas frases está bien. Tócala.', { modo: 'toca', meta: [3], paras: [['La tutela sirve para cobrar cualquier deuda.'], ['El habeas corpus sirve para pedir copias.'], ['La acción popular protege solo a quien la presenta.'], ['Un «no» bien explicado sí contesta una petición.']], pista: 'Revisa para qué sirve cada herramienta.' },
            'La petición exige respuesta de fondo, no un sí; las demás usan mal una herramienta.')],
      ],
    },
    practica: {
      'Paso a paso: ¿de una persona o de todos?': ['sc-puerta'],
      'Paso a paso: atar cada caso a su herramienta': ['sc-red'],
      'Paso a paso: la tutela de principio a fin': ['sc-camino'],
      'Paso a paso: palabras que ponen límites': ['sc-linea'],
      'Paso a paso: ordenar un caso hasta el fallo': ['sc-causa'],
      'Paso a paso: las razones de un fallo': ['sc-fuente'],
      'Paso a paso: a qué apunta cada palabra': ['sc-actores'],
    },
    cierre: 'Mira de quién es el derecho, escoge la herramienta, respeta sus plazos y comprueba cada afirmación en el texto.',
  });
}
;
//#archivo js/explora-det-icf-sc-economia.js
// Lecciones muy detalladas del mundo «icf-sc-economia» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Con los juegos de mapas, gráficas y escenas (spec 2026-12-06-sociales-mapas), `practica` pone los siete ejercicios entre los
// capítulos de la explicación. Cada capítulo nuevo es una explicación sobre una hoja (frases que se encienden) y un «tu turno».
{
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: paras.map(p => [p]) }, momentos, idea);
  const toca = (texto, ops, meta, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', letras: ['A', 'B', 'C', 'D'].slice(0, ops.length), meta: [meta], paras: ops.map(o => [o]), pista }, idea);
  const L = (i, nota) => ({ luz: [i], nota: { [i]: nota } });

  // ------------------------------------------------------------------------------------------------ lección 1: el mercado
  xpDetalla('icf-sc-economia-1', {
    luego: {
      'Oferta y demanda': [['Paso a paso: correr una curva',
        mira('Paso a paso: cuando algo cambia, primero pregunta **quién cambió**: los que compran o los que venden.', [
          'Una helada daña los cultivos de papa en Boyacá.', 'Sale un estudio que dice que la papa es muy sana.', 'Baja el precio de la papa porque hay cosecha grande.', 'Moverse sobre la curva no es correr la curva.'], [
          ['La helada no cambia las ganas de comprar: cambia cuánta papa hay para vender. Se mueve la oferta.', L(0, 'oferta')],
          ['Con menos papa a cada precio, la oferta se corre a la izquierda: el precio sube y se vende menos.', L(0, 'a la izquierda')],
          ['El estudio no cambia la cosecha: hace que más gente quiera papa. Se corre la demanda a la derecha.', L(1, 'demanda')],
          ['Con más compradores a cada precio, el precio sube y además se vende más cantidad.', L(1, 'precio y cantidad suben')],
          ['Ojo: que el precio cambie no corre ninguna curva. Es el resultado, no la causa.', L(2, 'resultado')],
          ['Trampa común: decir «bajó el precio, entonces bajó la demanda». Primero busca qué cambió en el mundo.', L(3, 'trampa')],
        ], 'Primero quién cambió: si cambian los que venden se corre la oferta; si cambian los que compran, la demanda.'),
        toca('Una plaga ataca los cultivos de cacao en todo el país. Subraya qué **curva** se mueve y hacia dónde.', [
          'La demanda, a la derecha.', 'La demanda, a la izquierda.', 'La oferta, a la izquierda.', 'Ninguna: solo cambia el precio.'], 2,
          'La plaga no cambia las ganas de comer chocolate. ¿Qué cambia entonces?', 'Menos cacao para vender: la oferta se corre a la izquierda.')]],
      'Quién manda': [['Paso a paso: el cartel que se descubre',
        mira('Paso a paso: en un **cartel**, pocas empresas se ponen de acuerdo a escondidas para cobrar más. Mira cómo se nota.', [
          'Tres empresas venden casi todo el papel higiénico del país.', 'Durante años suben el precio el mismo día y en la misma cantidad.', 'Una entidad del Estado investiga y las multa.', 'El que paga el pacto es el comprador.'], [
          ['Cuando pocas empresas dominan un producto, es fácil que se pongan de acuerdo.', L(0, 'pocas')],
          ['Si compitieran, una bajaría el precio para quitarle clientes a las otras.', L(0, 'competir')],
          ['Subir igual y a la vez es una señal de pacto: nadie trata de ganar clientes con mejor precio.', L(1, 'señal')],
          ['En Colombia, la Superintendencia de Industria y Comercio investiga estos pactos y pone multas.', L(2, 'es ilegal')],
          ['El daño lo pagan los hogares: pagan más por lo mismo, sin poder elegir otra marca más barata.', L(3, 'quién pierde')],
          ['Diferencia clave: el monopolio es uno solo; el cartel son varios que actúan como si fueran uno.', {}],
        ], 'Cartel: varias empresas pactan precios a escondidas. Es ilegal y lo paga el comprador.'),
        toca('Cinco empresas de cemento suben el precio el mismo día y en el mismo valor. Subraya la lectura **más prudente**.', [
          'Es una prueba de que hay competencia fuerte.', 'Es una señal de posible pacto que conviene investigar.', 'Es un monopolio, porque hay una sola empresa.', 'Muestra que la demanda de cemento desapareció.'], 1,
          'Si compitieran, ¿subirían todas igual y a la vez? ¿Cuántas empresas hay?', 'Subir todas igual y a la vez es señal de un posible cartel.')]],
      'Impuestos': [['Leer una gráfica de impuestos',
        mira('Una gráfica dice **cuánto**, no siempre **por qué**. Mira esta: cuánto de su ingreso paga en IVA cada grupo de hogares.', [
          'Los hogares que menos ganan pagan en IVA cerca del 10 % de su ingreso.', 'Los que más ganan pagan cerca del 5 % de su ingreso.', 'Los que más ganan pagan más pesos en total.', 'La gráfica no dice si el impuesto es justo.'], [
          ['Primero lee el título y las unidades: aquí son porcentajes del ingreso, no pesos.', L(0, 'porcentaje')],
          ['Los hogares de menos ingreso entregan una parte más grande de lo que ganan.', L(0, 'parte mayor')],
          ['Los de más ingreso entregan una parte más pequeña, aunque compren más cosas.', L(1, 'parte menor')],
          ['Puede que paguen más pesos en total. Eso no contradice la gráfica: son medidas distintas.', L(2, 'pesos ≠ %')],
          ['Si la parte pesa más a quien gana menos, el impuesto se llama regresivo.', {}],
          ['Lo que la gráfica no dice es si eso es justo: esa es una opinión, no un dato.', L(3, 'opinión')],
        ], 'Lee unidades primero. Un impuesto que se lleva más parte de quien gana menos es regresivo.'),
        toca('Una gráfica muestra que los hogares de menos ingreso gastan el 40 % de su plata en comida. Subraya lo que la gráfica **sí dice**.', [
          'La comida es muy cara por culpa de los supermercados.', 'Esos hogares deberían ganar más.', 'En esos hogares, la comida se lleva una parte grande del ingreso.', 'Todos los hogares gastan igual en comida.'], 2,
          'Separa lo que dice el dato de las causas y de las opiniones.', 'La gráfica dice cuánto pesa la comida, no por qué ni qué debería pasar.')],
        ['Cómo nace un impuesto',
          mira('Un impuesto no lo decide una sola persona. En Colombia sigue un **camino** con varias paradas.', [
            'El gobierno presenta el proyecto.', 'La Cámara y el Senado lo debaten y lo votan.', 'El presidente lo firma: eso se llama sancionar.', 'La Corte Constitucional puede revisarlo si alguien lo demanda.'], [
            ['El gobierno, por medio del Ministerio de Hacienda, escribe el proyecto y lo lleva al Congreso.', L(0, 'propone')],
            ['Los proyectos sobre impuestos empiezan por la Cámara de Representantes. Luego pasan al Senado.', L(1, 'Cámara primero')],
            ['Una ley necesita cuatro debates: dos en cada cámara. En cualquiera se puede hundir.', L(1, 'cuatro debates')],
            ['Si se aprueba, el presidente la firma y se publica. Desde ahí empieza a regir.', L(2, 'sanción')],
            ['Cualquier ciudadano puede demandarla. La Corte decide si respeta la Constitución.', L(3, 'control')],
            ['Por eso el gobierno no puede cobrar un impuesto nuevo sin que lo apruebe el Congreso.', {}],
          ], 'Gobierno propone, el Congreso debate y vota, el presidente sanciona y la Corte puede revisar.'),
          toca('Un ministro anuncia en televisión que desde mañana habrá un impuesto nuevo a los celulares. Subraya lo **correcto**.', [
            'Rige desde mañana, porque lo dijo el ministro.', 'Antes tiene que aprobarlo el Congreso con una ley.', 'Lo aprueban los alcaldes de las capitales.', 'Basta con que lo acepte la Corte.'], 1,
            '¿Quién vota las leyes en Colombia? ¿Puede un ministro saltarse ese paso?', 'Sin ley del Congreso no hay impuesto nacional nuevo.')]],
      'Más difícil: dos cambios a la vez': [['Errores que quitan puntos',
        mira('Antes de responder, revisa estos **errores comunes** en las preguntas de economía.', [
          'Confundir el precio con la cantidad.', 'Creer que un precio alto «sube la oferta» de un día para otro.', 'Tomar una gráfica como prueba de una causa.', 'Pensar que un impuesto lo paga quien lo cobra.'], [
          ['Precio es cuánto se paga; cantidad es cuánto se compra y se vende. Pueden ir en sentidos opuestos.', L(0, 'dos cosas')],
          ['Con menos oferta, el precio sube y la cantidad baja. Responder «todo sube» es un error.', L(0, 'opuestos')],
          ['Un precio alto no corre la curva de oferta: hace que te muevas sobre ella.', L(1, 'sobre la curva')],
          ['Que dos líneas suban juntas no prueba que una cause la otra. Pide otra evidencia.', L(2, 'juntas ≠ causa')],
          ['La tienda cobra el IVA, pero quien lo paga es el comprador, dentro del precio.', L(3, 'paga el comprador')],
          ['Antes de marcar, pregúntate: ¿qué cambió, qué curva se movió y quién paga al final?', {}],
        ], 'Precio y cantidad son distintos, juntas no es causa y el IVA lo paga quien compra.'),
        toca('Sube el precio del arroz y se compra menos arroz. Un estudiante dice: «subió la demanda». Subraya por qué **se equivoca**.', [
          'Porque con más demanda se compraría más, no menos.', 'Porque el arroz no tiene demanda.', 'Porque el precio nunca cambia.', 'No se equivoca: tiene toda la razón.'], 0,
          'Si de verdad más gente quisiera arroz, ¿qué pasaría con la cantidad que se compra?', 'Precio arriba y cantidad abajo: eso es menos oferta, no más demanda.')]],
    },
    practica: {
      'Desde cero: mercado, oferta y demanda': ['sc-mercado'],
      'Oferta y demanda': ['sc-causa'],
      'Paso a paso: el cartel que se descubre': ['sc-puerta'],
      'Leer una gráfica de impuestos': ['sc-grafica'],
      'Impuestos': ['sc-fuente'],
      'Cómo nace un impuesto': ['sc-camino'],
      'Más difícil: dos cambios a la vez': ['sc-actores'],
    },
  });

  // ------------------------------------------------------------------------------------------------ lección 2: inflación y empleo
  xpDetalla('icf-sc-economia-2', {
    luego: {
      'Inflación': [['Paso a paso: cuánto subió',
        mira('Paso a paso: la inflación se dice en **porcentaje**. Así se calcula cuánto subió un precio.', [
          'Un almuerzo costaba $ 10 000 y ahora cuesta $ 12 000.', 'Lo que subió: $ 2 000.', 'Se divide entre el precio de antes: 2 000 ÷ 10 000 = 0,2.', 'Por cien: subió un 20 %.'], [
          ['Primero, cuánto subió en pesos: de 10 000 a 12 000 son 2 000 pesos más.', L(1, '2 000')],
          ['Luego se compara con el precio de antes, no con el de ahora. Esa es la clave.', L(2, 'entre el de antes')],
          ['2 000 entre 10 000 da 0,2. Multiplicado por cien, es un 20 %.', L(3, '20 %')],
          ['Si se dividiera entre 12 000, saldría casi 17 %: ese es el error más común.', L(2, 'trampa')],
          ['La inflación del país hace esta cuenta con una canasta de cientos de productos, no con uno solo.', {}],
          ['Inflación del 5 % quiere decir que, en promedio, lo que costaba 100 ahora cuesta 105.', {}],
        ], 'Cuánto subió entre el precio de antes, por cien. La inflación usa una canasta, no un producto.'),
        toca('Un pasaje de bus pasó de $ 2 000 a $ 2 500. Subraya **cuánto subió**.', [
          'Un 5 %.', 'Un 20 %.', 'Un 25 %.', 'Un 50 %.'], 2,
          'Calcula lo que subió en pesos y compáralo con el precio de antes.', '500 de 2 000 es la cuarta parte: 25 %.')],
        ['El Banco de la República y la tasa de interés',
          mira('Cuando los precios suben mucho, el **Banco de la República** usa una herramienta: la tasa de interés. Sigue la cadena.', [
            'El Banco sube la tasa de interés.', 'Los préstamos y las tarjetas se vuelven más caros.', 'Las familias y las empresas compran y piden prestado menos.', 'Con menos compras, los precios suben más despacio.'], [
            ['El Banco de la República es independiente del gobierno y su tarea es cuidar el valor del peso.', {}],
            ['Su meta es una inflación cercana al 3 % al año. Si se pasa mucho, actúa.', {}],
            ['Sube la tasa de interés: lo que cobran los bancos por prestar plata se encarece.', L(0, 'sube la tasa')],
            ['Con créditos caros, la gente aplaza la moto, la casa o el viaje.', L(1, 'crédito caro')],
            ['Con menos compras, la demanda se enfría y los precios suben más despacio.', L(3, 'se calma')],
            ['Costo: también se frenan el empleo y los negocios. Por eso es una decisión difícil.', L(2, 'costo')],
          ], 'Tasa alta: crédito caro, menos compras, precios más quietos, pero también menos empleo.'),
          toca('El Banco de la República sube la tasa de interés. Subraya qué se **espera** que pase después.', [
            'Que la gente pida más préstamos.', 'Que las compras bajen y los precios suban más despacio.', 'Que los precios suban más rápido.', 'Que los bancos regalen plata.'], 1,
            'Si prestar plata sale más caro, ¿la gente compra más o menos a crédito?', 'Crédito caro enfría las compras y calma los precios.')]],
      'Quién es desempleado': [['Informal no es desempleado',
        mira('Mucha gente trabaja sin contrato. Eso se llama **informalidad**, y en Colombia es más de la mitad de los ocupados.', [
          'Un vendedor de jugos en la calle trabaja todos los días.', 'No tiene contrato, ni salud por su empresa, ni ahorro para pensión.', 'Si se enferma, ese día no gana nada.', 'Cuenta como ocupado, no como desempleado.'], [
          ['Informal es quien trabaja sin contrato ni seguridad social. Trabaja, pero sin protección.', L(0, 'trabaja')],
          ['No aporta a pensión: cuando sea viejo puede quedar sin ingreso.', L(1, 'sin pensión')],
          ['Sin incapacidad pagada, un día enfermo es un día sin comida.', L(2, 'riesgo')],
          ['Para la encuesta de empleo, quien trabaja aunque sea una hora a la semana está ocupado.', L(3, 'ocupado')],
          ['El Estado también pierde: recibe menos aportes para pagar pensiones y salud.', {}],
          ['Por eso la informalidad es un problema económico, social y también político.', {}],
        ], 'Informal: trabaja sin contrato ni protección. Está ocupado, pero en riesgo.'),
        toca('Doña Rosa vende arepas en su casa todos los días, sin contrato. Subraya cómo la **cuenta** la encuesta de empleo.', [
          'Desempleada, porque no tiene contrato.', 'Ocupada, aunque es informal.', 'Fuera de la fuerza laboral, porque trabaja en su casa.', 'No la cuenta de ninguna forma.'], 1,
          'Pregunta primero si trabaja, sin importar si tiene contrato.', 'Trabaja: está ocupada, en la informalidad.')]],
      'Pobreza y reparto': [['Pobreza que no es solo plata',
        mira('Un hogar puede tener algo de ingreso y aun así ser pobre. Por eso Colombia mide también la **pobreza multidimensional**.', [
          'Educación de los adultos del hogar.', 'Niños que estudian y no trabajan.', 'Trabajo formal y salud.', 'Vivienda, agua y servicios.'], [
          ['La pobreza monetaria mira solo si el ingreso alcanza para una canasta básica.', {}],
          ['La multidimensional mira cinco cosas de la vida del hogar, no solo la plata.', {}],
          ['¿Los adultos estudiaron? ¿Los niños van a la escuela en vez de trabajar?', L(1, 'educación')],
          ['¿Hay empleo formal? ¿Tienen salud cuando la necesitan?', L(2, 'trabajo y salud')],
          ['¿La casa tiene piso firme, agua potable y alcantarillado?', L(3, 'vivienda')],
          ['En el campo esta pobreza es varias veces mayor que en las ciudades. Un mapa lo muestra.', {}],
        ], 'Pobreza multidimensional: educación, niñez, trabajo, salud y vivienda, no solo ingreso.'),
        toca('Un hogar rural tiene ingreso suficiente para comer, pero no tiene agua potable y los niños no van a la escuela. Subraya lo **correcto**.', [
          'No es pobre de ninguna forma, porque come bien.', 'Puede ser pobre en la medida multidimensional.', 'Es pobre solo porque vive en el campo.', 'La pobreza solo se mide con plata.'], 1,
          '¿Qué miran las cinco dimensiones además del ingreso?', 'Sin agua y sin escuela, el hogar tiene privaciones aunque coma.')]],
      'Más difícil: el promedio que esconde': [['Ganadores y perdedores de la inflación',
        mira('La inflación no le quita a todos por igual: a algunos los **perjudica** y a otros hasta los **beneficia**.', [
          'Una pensionada recibe cada mes el mismo valor.', 'Un joven guarda billetes en una alcancía.', 'Una familia debe un crédito con cuota fija.', 'Un comerciante sube sus precios cada semana.'], [
          ['A quien recibe un ingreso fijo, cada mes le alcanza para menos. Pierde.', L(0, 'pierde')],
          ['La plata guardada en efectivo pierde valor: compra menos que cuando se guardó.', L(1, 'pierde')],
          ['Quien debe una cuota fija gana un poco: la deuda pesa menos frente a los precios que suben.', L(2, 'gana')],
          ['Quien puede subir sus precios rápido se protege mejor que quien no puede.', L(3, 'se protege')],
          ['Por eso los más pobres, con menos ahorro y menos forma de defenderse, suelen perder más.', {}],
          ['Trampa común: creer que la inflación es mala o buena para todos por igual.', {}],
        ], 'Pierden quienes tienen ingresos fijos o efectivo; ganan algo quienes deben con cuota fija.'),
        toca('Con una inflación alta, ¿quién **pierde** más poder de compra?', [
          'Quien tiene una deuda con cuota fija.', 'Quien vive de un ingreso fijo que no se ajusta.', 'Quien sube sus precios cada semana.', 'Nadie pierde nada.'], 1,
          'Piensa en quién recibe lo mismo mientras todo lo demás sube.', 'Un ingreso que no cambia compra cada vez menos.')]],
    },
    practica: {
      'Inflación': ['sc-grafica'],
      'El Banco de la República y la tasa de interés': ['sc-causa'],
      'Quién es desempleado': ['sc-puerta', 'sc-fuente'],
      'Informal no es desempleado': ['sc-red'],
      'Pobreza que no es solo plata': ['sc-tematico'],
      'Ganadores y perdedores de la inflación': ['sc-actores'],
    },
  });

  // ------------------------------------------------------------------------------------------------ lección 3: comercio entre países
  xpDetalla('icf-sc-economia-3', {
    luego: {
      'Una red': [['Paso a paso: un celular de muchos países',
        mira('Paso a paso: un celular no se hace en un solo país. Cada parte viene de un lugar distinto: eso es una **cadena global**.', [
          'El diseño y la marca: una empresa en un país rico.', 'Los chips: fábricas muy avanzadas en Asia.', 'Los minerales: minas en África y América del Sur.', 'El armado: fábricas con muchos trabajadores.'], [
          ['La marca diseña el teléfono y se queda con buena parte de la ganancia.', L(0, 'diseño')],
          ['Los chips se fabrican en pocos lugares del mundo, con máquinas carísimas.', L(1, 'chips')],
          ['Las baterías necesitan minerales como el cobalto y el litio, que salen de minas lejanas.', L(2, 'minerales')],
          ['El armado se hace donde hay muchos trabajadores y salarios más bajos.', L(3, 'armado')],
          ['Al final, el celular viaja en barco o avión hasta la tienda donde lo compras.', {}],
          ['Si una parada de la cadena falla, el teléfono se retrasa en todo el mundo.', {}],
          ['Por eso se dice que el celular está hecho en el mundo, aunque la caja nombre un solo país.', {}],
        ], 'Cadena global: diseño, chips, minerales y armado en países distintos. Si una parada falla, todo se retrasa.'),
        toca('Una fábrica de chips en Asia se inunda y para tres meses. Subraya lo que **más probablemente** pase.', [
          'Solo faltarán celulares en ese país.', 'Se retrasan celulares y carros en muchos países.', 'Bajan los precios de los celulares en el mundo.', 'Nada, porque cada país hace sus chips.'], 1,
          'Recuerda cuántos lugares del mundo fabrican chips y a quiénes se los venden.', 'Una parada de la cadena frena a muchos países.')],
        ['Rutas de antes y de ahora',
          mira('Comerciar entre lugares lejanos no es nuevo. Hace más de dos mil años ya existía la **Ruta de la Seda**.', [
            'Caravanas unían China con el mar Mediterráneo.', 'Llevaban seda, especias, papel y porcelana.', 'También viajaban ideas, religiones y enfermedades.', 'Hoy la mayoría de las mercancías viaja en barcos de contenedores.'], [
            ['La Ruta de la Seda no era un solo camino: era una red de caminos por desiertos y montañas.', L(0, 'red de caminos')],
            ['La seda de China era tan valiosa en Roma que se pagaba con oro.', L(1, 'seda')],
            ['Por esas rutas llegaron a Europa el papel y la pólvora, y también la peste.', L(2, 'ideas y males')],
            ['Hoy un barco carga miles de contenedores y cruza el océano en pocas semanas.', L(3, 'contenedores')],
            ['El canal de Panamá acorta el viaje entre el Atlántico y el Pacífico en miles de kilómetros.', {}],
            ['Colombia mueve casi todo su comercio por puertos como Buenaventura, Cartagena y Barranquilla.', {}],
          ], 'La Ruta de la Seda llevaba productos, ideas y enfermedades. Hoy se comercia en contenedores.'),
          toca('Subraya algo que viajó por la Ruta de la Seda y **no era una mercancía**.', [
            'La seda.', 'Las especias.', 'Las ideas y las religiones.', 'La porcelana.'], 2,
            'Busca lo que no se compra ni se vende, pero igual se lleva de un lugar a otro.', 'Por las rutas también viajaban ideas y creencias.')]],
      'Abrir la puerta': [['Qué es un tratado de libre comercio',
        mira('Un **tratado de libre comercio** es un acuerdo entre países para quitar o bajar los aranceles: los impuestos a lo que se importa.', [
          'Colombia y otro país firman el tratado.', 'Los dos bajan los aranceles a lo que compran del otro.', 'Exportadores y consumidores suelen ganar.', 'Productores que compiten con lo importado pueden perder.'], [
          ['Un arancel encarece lo que viene de afuera. Protege a quien produce lo mismo adentro.', {}],
          ['El tratado obliga a los dos lados: Colombia baja aranceles, pero el otro país también.', L(1, 'los dos')],
          ['Los exportadores ganan: pueden vender más barato en el otro país.', L(2, 'ganan')],
          ['Los consumidores pueden comprar productos importados a menor precio.', L(2, 'ganan')],
          ['Quien produce algo que ahora llega más barato de afuera puede perder ventas.', L(3, 'pierden')],
          ['Por eso un tratado tiene ganadores y perdedores: la respuesta depende de quién eres.', {}],
          ['Colombia tiene tratados con Estados Unidos, la Unión Europea y varios países vecinos.', {}],
        ], 'Un TLC baja aranceles a los dos lados: ganan exportadores y consumidores; pueden perder los que compiten con lo importado.'),
        toca('Con un tratado, llega leche en polvo extranjera más barata. Subraya quién puede **perder**.', [
          'Las familias que compran leche.', 'Los ganaderos que producen leche en Colombia.', 'Los que exportan flores.', 'Nadie, todos ganan.'], 1,
          'Piensa en quién vendía ese mismo producto antes y ahora tiene un competidor más barato.', 'Quien compite con lo importado puede perder.')]],
      'También viajan': [['Lo que vende cada región',
        mira('Cada región de Colombia aporta algo distinto a lo que el país **exporta**. Mira el mapa en palabras.', [
          'Petróleo: sobre todo en los Llanos, en el Meta y en Casanare.', 'Carbón: en La Guajira y el Cesar.', 'Café: en las montañas andinas, como el Eje Cafetero y el Huila.', 'Flores: en la sabana de Bogotá y en Antioquia.'], [
          ['El petróleo y el carbón son lo que más plata trae de afuera, pero se acaban.', L(0, 'petróleo')],
          ['El carbón sale de minas a cielo abierto en el Caribe y se embarca en sus puertos.', L(1, 'carbón')],
          ['El café se cultiva en ladera, en las tres cordilleras, en miles de fincas pequeñas.', L(2, 'café')],
          ['Colombia es de los mayores vendedores de flores del mundo, en especial en San Valentín.', L(3, 'flores')],
          ['El banano sale de Urabá y del Magdalena, cerca de los puertos del Caribe.', {}],
          ['Depender del petróleo es riesgoso: si su precio cae, el país recibe mucha menos plata.', {}],
          ['Un mapa de exportaciones por departamento muestra en qué regiones pesa más cada producto.', {}],
        ], 'Petróleo en los Llanos, carbón en el Caribe, café en los Andes y flores en la sabana.'),
        toca('El precio mundial del petróleo cae a la mitad. Subraya el departamento que **más** lo sentiría.', [
          'Meta.', 'Quindío.', 'Nariño.', 'San Andrés.'], 0,
          'Busca el departamento de los Llanos donde más petróleo se saca.', 'El Meta es uno de los grandes productores de petróleo.')]],
      'Más difícil: la cadena se rompe lejos': [['Errores que quitan puntos',
        mira('Antes de responder, revisa estos **errores comunes** en las preguntas de comercio.', [
          'Confundir exportar con importar.', 'Creer que un tratado solo trae ganancias o solo pérdidas.', 'Pensar que el arancel lo paga el país que vende.', 'Buscar una sola causa para un problema global.'], [
          ['Exportar es vender afuera; importar es comprar afuera. Leer al revés cambia toda la respuesta.', L(0, 'al revés')],
          ['Un tratado tiene ganadores y perdedores. Las opciones que dicen «todos» suelen ser trampa.', L(1, 'todos')],
          ['El arancel se cobra al entrar el producto: lo termina pagando sobre todo el comprador de aquí.', L(2, 'quién paga')],
          ['Una guerra, una sequía y una pandemia pueden encadenarse: casi nunca hay una sola causa.', L(3, 'varias causas')],
          ['Y que dos cifras crezcan juntas no prueba que una cause la otra: pide más evidencia.', {}],
          ['Antes de marcar, pregúntate: ¿quién vende, quién compra y quién gana o pierde?', {}],
        ], 'Exportar es vender, importar es comprar; un tratado reparte ganancias y pérdidas.'),
        toca('Colombia compra más celulares de afuera que antes. Subraya cómo se **llama** eso.', [
          'Exportar más.', 'Importar más.', 'Subir los aranceles.', 'Producir más celulares.'], 1,
          'Si el producto entra al país, ¿Colombia lo vende o lo compra?', 'Comprar afuera es importar.')]],
    },
    practica: {
      'Paso a paso: un celular de muchos países': ['sc-ubica'],
      'Rutas de antes y de ahora': ['sc-ruta'],
      'Qué es un tratado de libre comercio': ['sc-actores', 'sc-causa'],
      'Lo que vende cada región': ['sc-pinta', 'sc-grafica'],
      'Más difícil: la cadena se rompe lejos': ['sc-red'],
    },
  });
}
;
//#archivo js/explora-det-icf-sc-fuentes.js
// Lecciones muy detalladas del mundo «icf-sc-fuentes» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Con los juegos sc- (spec 2026-12-06-sociales-mapas), qué ejercicio va después de cada capítulo de la explicación ampliada.
{
  const practica = {
    'icf-sc-fuentes-1': { 'Desde cero: qué es una fuente': ['sc-ubica'], 'Primaria o secundaria': ['sc-fuente', 'sc-linea'], 'Quién, para quién, para qué': ['sc-actores'],
      'El contexto y el silencio': ['sc-causa'], 'Más difícil: la misma fuente, dos usos': ['sc-camino'], 'Así lo pregunta el examen': ['sc-grafica'] },
    'icf-sc-fuentes-2': { 'Desde cero: qué es una prueba': ['sc-fuente'], 'Qué mide cada una': ['sc-grafica'], 'Los límites': ['sc-linea'],
      'Comparar y medir las palabras': ['sc-actores'], 'Más difícil: apoya, debilita o no pesa': ['sc-camino', 'sc-causa'], 'Así lo pregunta el examen': ['sc-tematico'] },
    'icf-sc-fuentes-3': { 'Desde cero: un dibujo que opina': ['sc-linea'], 'Leer una caricatura': ['sc-fuente', 'sc-camino'], 'La ironía': ['sc-actores'],
      'Leer un discurso': ['sc-causa', 'sc-ruta'], 'Más difícil: qué sostiene un discurso': ['sc-grafica'] },
  };
  for (const [id, p] of Object.entries(practica)) if (typeof EXPLORA !== 'undefined' && EXPLORA[id]) EXPLORA[id].practica = p;
}
;
//#archivo js/explora-det-icf-sc-geografia.js
// Mundo «icf-sc-geografia» (spec 2026-12-06-sociales-mapas): las regiones, la densidad y el agua de Bogotá se cuentan sobre el mapa
// real (pasos `territorio`, js/explora-territorio.js) y `practica` dice qué ejercicio sc- va después de cada capítulo. La explicación
// misma está en explora-icf-sc-8.js y explora-icf-sc-8-pasos.js; aquí solo se le añaden pasos con xpCambia.
{
  const practica = (id, p) => { if (EXPLORA[id]) EXPLORA[id].practica = p; };
  const REG = {
    Caribe: ['CO-ATL', 'CO-BOL', 'CO-CES', 'CO-COR', 'CO-LAG', 'CO-MAG', 'CO-SUC'],
    Andina: ['CO-ANT', 'CO-BOY', 'CO-CAL', 'CO-CAU', 'CO-CUN', 'CO-DC', 'CO-HUI', 'CO-NAR', 'CO-NSA', 'CO-QUI', 'CO-RIS', 'CO-SAN', 'CO-TOL', 'CO-VAC'],
    Orinoquia: ['CO-ARA', 'CO-CAS', 'CO-MET', 'CO-VID'],
    Amazonia: ['CO-AMA', 'CO-CAQ', 'CO-GUA', 'CO-GUV', 'CO-PUT', 'CO-VAU'],
  };
  const pinta = (ids, k) => Object.fromEntries(ids.map(id => [id, k]));
  // Densidad aproximada (habitantes por km², proyecciones del DANE redondeadas): 1 menos de 5 … 5 más de 500.
  const DENS = {
    'CO-DC': 5, 'CO-ATL': 5, 'CO-SAP': 5, 'CO-QUI': 4, 'CO-RIS': 4, 'CO-VAC': 4, 'CO-ANT': 4, 'CO-CUN': 4, 'CO-CAL': 4,
    'CO-SAN': 3, 'CO-BOL': 3, 'CO-SUC': 3, 'CO-COR': 3, 'CO-MAG': 3, 'CO-CES': 3, 'CO-LAG': 3, 'CO-NSA': 3, 'CO-BOY': 3, 'CO-TOL': 3, 'CO-HUI': 3, 'CO-NAR': 3, 'CO-CAU': 3,
    'CO-CHO': 2, 'CO-MET': 2, 'CO-CAS': 2, 'CO-ARA': 2, 'CO-PUT': 2, 'CO-VID': 1, 'CO-CAQ': 1, 'CO-GUV': 1, 'CO-GUA': 1, 'CO-VAU': 1, 'CO-AMA': 1,
  };
  const deClase = (...ks) => Object.fromEntries(Object.entries(DENS).filter(([, k]) => ks.includes(k)).map(([id, k]) => [id, `q${k}`]));

  if (EXPLORA['icf-sc-geografia-1']) xpCambia('icf-sc-geografia-1', {
    '^': [
      terrHaz({ texto: 'Colombia tiene **seis regiones naturales**. Míralas encenderse una por una sobre el mapa real.',
        idea: 'Seis regiones: Caribe, Pacífica, Andina, Orinoquía, Amazonía e Insular; la Andina reúne las tres cordilleras.',
        base: 'colombia', capas: { rios: true }, momentos: [
          { dice: 'Al norte, la región Caribe: llanuras calientes, ciénagas y la Sierra Nevada de Santa Marta.', pinta: pinta(REG.Caribe, 'k1') },
          { dice: 'Al occidente, la Pacífica. El Chocó es su corazón: una de las zonas más lluviosas del planeta.', pinta: { 'CO-CHO': 'k2' } },
          { dice: 'En el centro, la Andina: tres cordilleras, valles y la mayor parte de la gente del país.', pinta: pinta(REG.Andina, 'k3') },
          { dice: 'Al oriente, la Orinoquía: los Llanos, sabanas planas que bajan hacia el río Orinoco.', pinta: pinta(REG.Orinoquia, 'k4') },
          { dice: 'Al sur, la Amazonía: selva húmeda, la región más grande y la menos poblada.', pinta: pinta(REG.Amazonia, 'k5') },
          { dice: 'Y en el mar Caribe, la Insular: San Andrés, Providencia y Santa Catalina.', pinta: { 'CO-SAP': 'k6' }, nombres: ['CO-SAP'] },
        ] }),
      terrHaz({ texto: '**Tu turno.** Toca el único departamento que tiene costa en el mar Caribe y en el océano Pacífico.',
        idea: 'El Chocó es el único con costa en los dos mares: al norte toca el golfo de Urabá y al occidente, el Pacífico.',
        base: 'colombia', caja: ['CO-CHO', 'CO-ANT', 'CO-VAC', 'CO-COR', 'CO-RIS'], meta: ['CO-CHO'], pide: 'Busca en el noroccidente, donde Colombia toca a Panamá.',
        notas: { 'CO-ANT': 'Antioquia toca el Caribe en Urabá, pero no llega al Pacífico.', 'CO-VAC': 'El Valle tiene costa en el Pacífico, con Buenaventura, pero no en el Caribe.',
          'CO-COR': 'Córdoba solo tiene costa en el Caribe.', 'CO-RIS': 'Risaralda no tiene costa: está en la cordillera.' } }),
    ],
    'Tercera idea: la población se **concentra**': viejo => [viejo,
      terrHaz({ texto: '¿Dónde vive la gente? Un mapa de **densidad** cuenta cuántos habitantes hay por kilómetro cuadrado.',
        idea: 'La gente se concentra en los Andes y el Caribe; la Orinoquía y la Amazonía tienen mucho territorio y poca población.',
        base: 'colombia', momentos: [
          { dice: 'Bogotá tiene más de 4 000 personas por kilómetro cuadrado: es la mancha más oscura del país.', pinta: { 'CO-DC': 'q5' }, nombres: ['CO-DC'] },
          { dice: 'Atlántico y el archipiélago también pasan de 500: poco territorio y mucha gente.', pinta: deClase(5) },
          { dice: 'En los Andes y el Caribe se apiña casi toda la población: allí están las grandes ciudades.', pinta: deClase(4, 3),
            marcas: [{ en: 'Medellín', t: 'Medellín', icono: 'ciudad' }, { en: 'Cali', t: 'Cali', icono: 'ciudad' }, { en: 'Barranquilla', t: 'Barranquilla', icono: 'ciudad' }] },
          { dice: 'Los Llanos y la Amazonía son enormes, pero en Vaupés o Guainía hay menos de una persona por km².', pinta: deClase(2, 1) },
          { dice: 'Por eso la densidad no dice cuánta gente hay en total: dice qué tan apretada vive.', caja: ['CO-GUA', 'CO-VAU', 'CO-VID', 'CO-GUV'] },
        ] }),
    ],
  });
  practica('icf-sc-geografia-1', {
    'Desde cero: región, clima y altura': ['sc-pinta'],
    'Regiones y altura': ['sc-ruta'],
    'Mapas que escogen': ['sc-ubica'],
    'La población se mueve': ['sc-causa', 'sc-red'],
    'Más difícil: escala y densidad juntas': ['sc-grafica', 'sc-tematico'],
  });

  if (EXPLORA['icf-sc-geografia-2']) xpCambia('icf-sc-geografia-2', {
    'Un paso más: en un territorio, quien gana y quien paga': viejo => [viejo,
      terrHaz({ texto: 'Un caso real: el agua que sale por los grifos de Bogotá nace lejos de la ciudad, en un páramo.',
        idea: 'Quien usa un recurso y quien lo cuida pueden vivir lejos: por eso se buscan acuerdos para repartir los costos.',
        base: 'colombia', caja: ['CO-CUN', 'CO-MET', 'CO-DC', 'CO-BOY'], momentos: [
          { dice: 'Este es el páramo de Chingaza, en la cordillera Oriental, entre Cundinamarca y el Meta.', marcas: [{ lon: -73.75, lat: 4.53, t: 'Chingaza', icono: 'estrella' }] },
          { dice: 'De allí sale la mayor parte del agua que llega a las casas de Bogotá, por túneles y tubos.', ruta: { por: [{ lon: -73.75, lat: 4.53 }, 'Bogotá'], k: 2 }, enciende: ['CO-DC'] },
          { dice: 'Quien bebe esa agua vive en la ciudad; quien cuida el páramo vive en las veredas de la montaña.', enciende: ['CO-CUN', 'CO-MET'] },
          { dice: 'Si en el páramo se siembra papa o se mete ganado, el agua baja; si se cuida, la ciudad gana.', marcas: [{ en: 'Bogotá', t: 'Bogotá', icono: 'ciudad' }] },
          { dice: 'Por eso existen los pagos por servicios ambientales: la ciudad ayuda a pagar ese cuidado.' },
        ] }),
    ],
  });
  practica('icf-sc-geografia-2', {
    'Desde cero: recursos que se reponen y que se acaban': ['sc-ubica'],
    'Renovable no es infinito': ['sc-ruta', 'sc-causa'],
    'Tres patas': ['sc-grafica'],
    'Quién está en la mesa': ['sc-actores'],
    'Más difícil: gana uno aquí, paga otro allá': ['sc-mercado', 'sc-red'],
  });
}
;
//#archivo js/explora-det-icf-sc-historia.js
// Lecciones muy detalladas del mundo «icf-sc-historia» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Con la spec 2026-12-06-sociales-mapas, cada lección cuenta una historia sobre el mapa real (pasos «territorio»: un personaje, un
// lugar, una fecha, una sorpresa y una consecuencia) y `practica` pone los siete ejercicios entre los capítulos.
{
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: paras.map(p => [p]) }, momentos, idea);
  const toca = (texto, ops, meta, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', letras: ['A', 'B', 'C', 'D'].slice(0, ops.length), meta: [meta], paras: ops.map(o => [o]), pista }, idea);
  const L = (i, nota) => ({ luz: [i], nota: { [i]: nota } });

  // ------------------------------------------------------------------------------------------------ lección 1: los comuneros
  const SOCORRO = { lon: -73.26, lat: 6.47 }, PUENTE = { lon: -73.68, lat: 5.88 }, ZIPA = { lon: -74.0, lat: 5.03 };
  xpDetalla('icf-sc-historia-1', {
    luego: {
      'El orden colonial': [['Paso a paso: la pirámide colonial',
        mira('Paso a paso: en la Colonia, **dónde nacías y de quién eras hijo** decidía qué podías hacer. Mira los escalones.', [
          'Peninsulares: nacidos en España.', 'Criollos: hijos de españoles nacidos en América.', 'Mestizos: hijos de españoles e indígenas.', 'Indígenas y africanos esclavizados.'], [
          ['Arriba, los peninsulares: nacidos en España, ocupaban los cargos más altos del gobierno y de la Iglesia.', L(0, 'mandan')],
          ['Los criollos tenían tierras, minas y comercio, pero casi nunca llegaban a los cargos más altos.', L(1, 'ricos sin poder')],
          ['Ese reclamo de los criollos, tener plata pero no mando, pesará mucho en 1810.', L(1, 'reclamo')],
          ['Los mestizos eran cada vez más: artesanos, campesinos, pequeños comerciantes.', L(2, 'muchos')],
          ['Los indígenas pagaban tributo y vivían en resguardos; muchos trabajaban por obligación.', L(3, 'tributo')],
          ['Abajo, los africanos esclavizados: sin libertad, trabajaban en minas, haciendas y casas.', L(3, 'sin libertad')],
        ], 'Peninsulares mandaban, criollos tenían riqueza sin poder, y abajo indígenas con tributo y esclavizados.'),
        toca('Un hijo de españoles nacido en Popayán tiene minas y haciendas, pero no lo nombran virrey. Subraya qué **grupo** era.', [
          'Peninsular.', 'Criollo.', 'Indígena.', 'Esclavizado.'], 1,
          'Fíjate dónde nació y de quién era hijo.', 'Hijo de españoles nacido en América: criollo.')]],
      'Resistir': [['Palenques, pleitos y rebeliones',
        mira('Resistir no era solo pelear con armas. En la Colonia hubo **varias formas** de decir no.', [
          'Huir y fundar un palenque.', 'Ir a la justicia del rey con un pleito.', 'Levantarse en una rebelión.', 'Guardar la lengua, la música y las creencias.'], [
          ['Algunos esclavizados huían, los cimarrones, y fundaban pueblos libres llamados palenques.', L(0, 'palenque')],
          ['San Basilio de Palenque, cerca de Cartagena, logró ser reconocido como pueblo libre.', L(0, 'San Basilio')],
          ['Otros usaban la ley: cabildos indígenas ponían pleitos para defender sus tierras de resguardo.', L(1, 'pleito')],
          ['La rebelión era la forma más arriesgada: la de los comuneros reunió a miles en 1781.', L(2, 'rebelión')],
          ['Conservar la lengua, los tambores y los rituales también era resistir: la cultura no se dejó borrar.', L(3, 'cultura')],
          ['En el examen, la pista está en el verbo: huir, demandar, levantarse o conservar.', {}],
        ], 'Se resistía huyendo a palenques, con pleitos, con rebeliones y guardando la cultura.'),
        toca('Un cabildo indígena va ante la Real Audiencia para que le devuelvan tierras de su resguardo. Subraya la **forma** de resistir.', [
          'Un palenque.', 'Un pleito ante la justicia.', 'Una rebelión armada.', 'Una huida.'], 1,
          'Fíjate a dónde fueron y con qué armas: ¿fusiles o papeles?', 'Pedirle a la justicia es resistir con un pleito.')],
        ['Los comuneros en el mapa',
        terrHaz({ texto: 'Marzo de 1781. En la plaza de **El Socorro**, una vendedora, Manuela Beltrán, arranca el edicto de un impuesto nuevo. Sigamos la marcha.',
          idea: 'Los comuneros marcharon de El Socorro a Zipaquirá; el gobierno firmó para frenarlos y luego incumplió.',
          base: 'colombia', caja: ['CO-SAN', 'CO-BOY', 'CO-CUN'], capas: { rios: true },
          momentos: [
            { dice: '16 de marzo de 1781: Manuela Beltrán rompe el edicto en la plaza de El Socorro, en tierra de tejedores.', enciende: ['CO-SAN'], marcas: [{ ...SOCORRO, t: 'El Socorro', fecha: 'mar 1781', icono: 'pueblo' }] },
            { dice: 'Se suman los pueblos vecinos: tejedores, campesinos y comerciantes. Ya son miles.', marcas: [{ lon: -73.13, lat: 6.55, t: 'San Gil', icono: 'pueblo' }] },
            { dice: 'Mayo: vencen a una pequeña tropa del gobierno en Puente Real, cerca de Vélez.', ruta: { por: [SOCORRO, PUENTE] }, marcas: [{ ...PUENTE, t: 'Puente Real', fecha: 'may 1781', icono: 'batalla' }] },
            { dice: 'Bajan por Boyacá hacia la capital. En Santafé casi no hay soldados para detenerlos.', enciende: ['CO-BOY'], ruta: { por: [PUENTE, ZIPA] } },
            { dice: 'Junio, Zipaquirá: el gobierno firma las capitulaciones, baja impuestos y los comuneros vuelven a casa.', enciende: ['CO-CUN'], marcas: [{ ...ZIPA, t: 'Zipaquirá', fecha: 'jun 1781', icono: 'bandera' }] },
            { dice: 'La sorpresa: lo firmado se anula. José Antonio Galán sigue rebelde y es ejecutado en Santafé en 1782.', marcas: [{ en: 'Bogotá', t: 'Santafé', fecha: '1782', icono: 'ciudad' }] },
          ] }),
        terrHaz({ texto: 'Toca el departamento donde empezó la rebelión de los comuneros.', idea: 'Todo empezó en El Socorro, en Santander: una región de tejedores golpeada por los impuestos.',
          base: 'colombia', caja: ['CO-SAN', 'CO-BOY', 'CO-CUN', 'CO-NSA'], meta: ['CO-SAN'], pide: 'Busca la tierra de tejedores, al norte del altiplano.',
          notas: { 'CO-CUN': 'En Cundinamarca terminó la marcha, en Zipaquirá: allí no empezó.', 'CO-BOY': 'Por Boyacá pasaron camino a la capital.', 'CO-NSA': 'Norte de Santander es el vecino de más al norte: la rebelión empezó un poco más al sur.' } })]],
      'Cambios y permanencias': [['Paso a paso: leer una línea de tiempo',
        mira('Paso a paso: una **línea de tiempo** ordena los hechos y deja ver cuánto pasó entre uno y otro.', [
          '1781: rebelión de los comuneros.', '1810: junta de gobierno en Santafé, el 20 de julio.', '1819: batalla de Boyacá, el 7 de agosto.', '1851: ley que abolió la esclavitud.'], [
          ['Primero se ordenan los años de menor a mayor: el más antiguo va a la izquierda.', {}],
          ['De los comuneros a la junta de Santafé pasaron 29 años: casi una generación.', L(1, '29 años')],
          ['El 20 de julio de 1810 no fue la independencia final: empezó un proceso largo y con guerras.', L(1, 'empieza')],
          ['En Boyacá, en 1819, el ejército de Bolívar venció a las tropas del rey.', L(2, 'Boyacá')],
          ['Pero la esclavitud siguió: se abolió por ley en 1851, más de treinta años después.', L(3, 'permanencia')],
          ['Eso es una permanencia: algo que no cambió aunque cambiara el gobierno.', {}],
        ], 'Ordena de menor a mayor, cuenta los años entre hechos y busca lo que cambia y lo que permanece.'),
        toca('Subraya el hecho que **muestra una permanencia** después de la independencia.', [
          'En 1810 se forma una junta en Santafé.', 'En 1819 se gana la batalla de Boyacá.', 'La esclavitud siguió hasta 1851.', 'En 1781 se rebelan los comuneros.'], 2,
          'Una permanencia es algo que siguió igual aunque cambió el gobierno.', 'La esclavitud continuó tras la independencia: es una permanencia.')]],
      'Más difícil: razones de afuera y de adentro': [['Errores que quitan puntos',
        mira('Antes de responder, revisa estos **errores comunes** en las preguntas sobre la Colonia y la independencia.', [
          'Creer que los comuneros querían la independencia.', 'Confundir criollo con español.', 'Pensar que el 20 de julio de 1810 acabó todo.', 'Buscar una sola causa.'], [
          ['Los comuneros gritaban «viva el rey y muera el mal gobierno»: pedían menos impuestos, no otro país.', L(0, 'no independencia')],
          ['Criollo es nacido en América, aunque sus padres fueran españoles. Peninsular es nacido en España.', L(1, 'dónde nació')],
          ['Después de 1810 hubo guerras entre los mismos patriotas y una reconquista española en 1816.', L(2, 'proceso largo')],
          ['La independencia tuvo causas de adentro, como el reclamo criollo, y de afuera, como la invasión de España.', L(3, 'varias causas')],
          ['Una opción con un solo motivo y la palabra «únicamente» suele ser trampa.', {}],
          ['Antes de marcar, ubica la fecha y pregunta quién quería qué en ese momento.', {}],
        ], 'Comuneros: contra impuestos, no por independencia. Criollo nació en América. 1810 inicia un proceso con varias causas.'),
        toca('Una opción dice: «Los comuneros de 1781 lucharon para separarse de España». Subraya por qué **es falsa**.', [
          'Porque los comuneros nunca existieron.', 'Porque pedían bajar impuestos y decían obedecer al rey.', 'Porque la rebelión fue en 1810.', 'Porque los comuneros eran peninsulares.'], 1,
          'Recuerda qué gritaban los comuneros y qué firmaron en Zipaquirá.', 'Pedían bajar impuestos sin romper con el rey.')]],
    },
    practica: {
      'El orden colonial': ['sc-ubica'],
      'Paso a paso: la pirámide colonial': ['sc-actores'],
      'Palenques, pleitos y rebeliones': ['sc-puerta'],
      'Los comuneros en el mapa': ['sc-ruta', 'sc-fuente'],
      'Paso a paso: leer una línea de tiempo': ['sc-linea'],
      'Más difícil: razones de afuera y de adentro': ['sc-causa'],
    },
  });

  // ------------------------------------------------------------------------------------------------ lección 2: un país que se encoge
  xpDetalla('icf-sc-historia-2', {
    luego: {
      'Tres preguntas': [['Paso a paso: federal o central',
        mira('Paso a paso: la gran pelea del siglo XIX era **quién manda**: cada región o un gobierno en la capital.', [
          'Federal: cada estado hace sus leyes y maneja su plata.', 'Central: el gobierno nacional decide casi todo.', '1863, Rionegro: país federal, los Estados Unidos de Colombia.', '1886: país central, la República de Colombia.'], [
          ['En un país federal, cada estado tiene su propio gobierno, sus leyes y hasta su ejército.', L(0, 'federal')],
          ['En un país central, el gobierno de la capital manda y las regiones obedecen sus leyes.', L(1, 'central')],
          ['En 1863, en Rionegro, los liberales crearon nueve estados soberanos: el país más federal de su historia.', L(2, 'Rionegro')],
          ['Con tantos gobiernos, hubo decenas de guerras locales y poca unidad.', L(2, 'desorden')],
          ['En 1886 se dio el giro: los estados pasaron a ser departamentos, gobernados desde Bogotá.', L(3, '1886')],
          ['Como un péndulo: el país fue de un extremo al otro en solo veintitrés años.', {}],
        ], 'Federal: las regiones mandan. Central: manda la capital. Rionegro 1863 fue federal; 1886, central.'),
        toca('Una constitución dice que cada estado tiene su propio ejército y sus propias leyes. Subraya qué **modelo** es.', [
          'Central, como la de 1886.', 'Federal, como la de 1863.', 'Monarquía, como en la Colonia.', 'Ninguno: eso no puede pasar.'], 1,
          '¿Quién tiene el poder en ese texto: la capital o cada región?', 'Estados con ejército y leyes propias: modelo federal.')]],
      'Dos partidos': [['Liberales y conservadores, punto por punto',
        mira('A mediados del siglo XIX nacieron los dos **partidos** que dominaron la política por más de cien años. Compáralos punto por punto.', [
          'La Iglesia y la educación.', 'El comercio.', 'Cómo organizar el país.', 'Lo que defendía cada uno.'], [
          ['Los liberales querían separar la Iglesia del Estado y una educación que no dependiera de ella.', L(0, 'liberales')],
          ['Los conservadores defendían a la Iglesia católica como guía de la sociedad y de la escuela.', L(0, 'conservadores')],
          ['Los liberales pedían comercio libre, sin muchos impuestos a lo importado.', L(1, 'libre')],
          ['Esa idea molestaba a los artesanos, que perdían ventas frente a lo que llegaba de Europa.', L(1, 'artesanos')],
          ['Los liberales preferían el federalismo; los conservadores, un gobierno central fuerte y el orden.', L(2, 'federal o central')],
          ['Pero no eran bloques perfectos: dentro de cada partido había grupos que pensaban distinto.', L(3, 'matices')],
          ['Esas diferencias no se resolvían votando: muchas veces terminaban en guerras civiles.', {}],
        ], 'Liberales: Estado sin Iglesia, comercio libre y federalismo. Conservadores: Iglesia, orden y centralismo.'),
        toca('Un político del siglo XIX quiere que la escuela pública no dependa de la Iglesia. Subraya a qué **partido** se parece más.', [
          'Al conservador.', 'Al liberal.', 'A ninguno: nadie lo proponía.', 'A los dos por igual.'], 1,
          'Recuerda qué pensaba cada partido sobre la Iglesia y la educación.', 'Separar la escuela de la Iglesia era una idea liberal.')]],
      'El péndulo': [['Cómo se cambiaba una constitución',
        mira('En el siglo XIX, una constitución nueva casi siempre llegaba **después de una guerra**: la escribía el bando ganador.', [
          '1885: los conservadores y los liberales moderados ganan una guerra civil.', 'Un consejo de delegados, dos por estado, escribe la nueva constitución.', '1886: nace la República de Colombia, central y católica.', 'Esa constitución dura hasta 1991.'], [
          ['En 1885 Rafael Núñez, apoyado por conservadores, ganó la guerra contra los liberales radicales.', L(0, 'guerra')],
          ['Núñez anunció que la constitución de Rionegro había dejado de existir.', L(0, 'fin de Rionegro')],
          ['No hubo elecciones para escribir la nueva: lo hizo un consejo de delegados elegido por los ganadores.', L(1, 'consejo')],
          ['La de 1886 dio más poder al presidente, un periodo de seis años y un papel central a la Iglesia.', L(2, '1886')],
          ['Los liberales quedaron casi sin participación. Eso alimentó nuevas guerras.', {}],
          ['La sorpresa: duró 105 años, hasta la Constitución de 1991, con muchas reformas.', L(3, '105 años')],
        ], 'En el siglo XIX, el ganador de la guerra escribía la constitución. La de 1886 duró hasta 1991.'),
        toca('Subraya por qué la Constitución de 1886 **no** dejó en paz al país.', [
          'Porque los liberales quedaron casi sin participación.', 'Porque era federal, como la de Rionegro.', 'Porque la escribieron todos los partidos juntos.', 'Porque solo duró un año.'], 0,
          'Piensa en quién la escribió y en quién quedó por fuera.', 'Dejar por fuera a un partido alimentó nuevas guerras.')]],
      'Más difícil: guerras civiles y un país que se parte': [['Un país que se encoge en el mapa',
        terrHaz({ texto: 'En 1821 el país era enorme. En menos de un siglo perdió casi todo su mapa. Mira cómo, sobre el mapa real.',
          idea: 'La Gran Colombia se partió en 1830 y Panamá se separó en 1903, tras una guerra y un tratado rechazado.',
          base: 'mundo', caja: ['COL', 'VEN', 'ECU', 'PAN'],
          momentos: [
            { dice: '1821, Villa del Rosario: el Congreso da su constitución a la Gran Colombia. Hoy serían cuatro países.', pinta: { COL: 'k1', VEN: 'k1', ECU: 'k1', PAN: 'k1' }, marcas: [{ lon: -72.47, lat: 7.83, t: 'Villa del Rosario', fecha: '1821', icono: 'bandera' }] },
            { dice: '1830: Venezuela y Ecuador se separan. Bolívar muere ese diciembre en Santa Marta, enfermo y derrotado.', pinta: { VEN: 'k2', ECU: 'k2' }, marcas: [{ lon: -74.2, lat: 11.24, t: 'Santa Marta', fecha: 'dic 1830', icono: 'estrella' }] },
            { dice: 'Queda la Nueva Granada, con Panamá. En el siglo XIX cambia de nombre y de constitución varias veces.' },
            { dice: '1899 a 1902: la Guerra de los Mil Días deja decenas de miles de muertos y un Estado quebrado.', marcas: [{ lon: -73.2, lat: 7.12, t: 'Palonegro', fecha: '1900', icono: 'batalla' }] },
            { dice: '1903: el Senado rechaza el tratado del canal. El 3 de noviembre, Panamá se separa con apoyo de Estados Unidos.', pinta: { PAN: 'k3' }, marcas: [{ lon: -79.52, lat: 8.98, t: 'Panamá', fecha: '3 nov 1903', icono: 'bandera' }] },
            { dice: 'La consecuencia: el canal abre en 1914 y Colombia recibe 25 millones de dólares por un tratado ratificado en 1921.', marcas: [{ lon: -79.92, lat: 9.25, t: 'canal', fecha: '1914', icono: 'barco' }] },
          ] }),
        terrHaz({ texto: 'Toca el territorio que Colombia perdió en 1903.', idea: 'Panamá se separó en 1903; Venezuela y Ecuador ya se habían ido en 1830.',
          base: 'mundo', caja: ['COL', 'VEN', 'ECU', 'PAN'], meta: ['PAN'], pide: 'Busca el istmo por donde hoy pasan los barcos de un océano al otro.',
          notas: { VEN: 'Venezuela se separó en 1830, mucho antes.', ECU: 'Ecuador también se fue en 1830, con Venezuela.' } }),
        ],
        ['Errores que quitan puntos',
          mira('Antes de responder, revisa estos **errores comunes** sobre el siglo XIX.', [
            'Creer que la Gran Colombia era la Colombia de hoy.', 'Confundir 1830 con 1903.', 'Pensar que los partidos eran idénticos por dentro.', 'Dar una sola causa a la pérdida de Panamá.'], [
            ['La Gran Colombia incluía lo que hoy son Colombia, Venezuela, Ecuador y Panamá.', L(0, 'cuatro países')],
            ['Venezuela y Ecuador se fueron en 1830; Panamá se separó en 1903. Son dos momentos distintos.', L(1, 'dos fechas')],
            ['Liberales y conservadores tenían alas moderadas y radicales que a veces pactaban entre sí.', L(2, 'matices')],
            ['Panamá se fue por varias razones: el abandono de Bogotá, la guerra y el interés de Estados Unidos en el canal.', L(3, 'varias causas')],
            ['Una opción que culpa a un solo actor, con «solo» o «únicamente», suele ser trampa.', {}],
            ['Antes de marcar, ubica el año en la línea de tiempo y pregunta qué país existía entonces.', {}],
          ], 'La Gran Colombia eran cuatro países; Panamá se fue en 1903 y por varias causas.'),
          toca('Una opción dice: «Panamá se separó solo porque Estados Unidos lo quiso». Subraya por qué es **incompleta**.', [
            'Porque Panamá nunca fue parte de Colombia.', 'Porque también pesaron el abandono del gobierno y la Guerra de los Mil Días.', 'Porque Panamá se separó en 1830.', 'Porque Estados Unidos no tenía interés en el canal.'], 1,
            'Recuerda qué pasaba en Colombia en esos años y cómo veían los panameños al gobierno de Bogotá.', 'Hubo causas de adentro y de afuera.')]],
    },
    practica: {
      'Tres preguntas': ['sc-ubica'],
      'Paso a paso: federal o central': ['sc-puerta'],
      'Liberales y conservadores, punto por punto': ['sc-actores'],
      'Cómo se cambiaba una constitución': ['sc-camino'],
      'Más difícil: guerras civiles y un país que se parte': ['sc-linea'],
      'Un país que se encoge en el mapa': ['sc-causa', 'sc-fuente'],
    },
  });

  // ------------------------------------------------------------------------------------------------ lección 3: el siglo XX
  xpDetalla('icf-sc-historia-3', {
    luego: {
      'De la huelga al 9 de abril': [['El siglo XX en el mapa',
        terrHaz({ texto: 'Cinco lugares cuentan el siglo XX colombiano. Cada uno tiene una fecha que todavía se recuerda.',
          idea: 'Ciénaga, Bogotá, Marquetalia, Bojayá y otra vez Bogotá: de la huelga reprimida al acuerdo de paz.',
          base: 'colombia', capas: { rios: true },
          momentos: [
            { dice: 'Diciembre de 1928, Ciénaga: el ejército dispara contra los huelguistas de las bananeras.', caja: ['CO-MAG', 'CO-ATL', 'CO-CES'], enciende: ['CO-MAG'], marcas: [{ lon: -74.25, lat: 11.0, t: 'Ciénaga', fecha: 'dic 1928', icono: 'fabrica' }] },
            { dice: '9 de abril de 1948, Bogotá: asesinan a Gaitán. La ciudad arde y la violencia se riega por el campo.', caja: 'Andina', enciende: ['CO-DC'], marcas: [{ en: 'Bogotá', t: 'Bogotá', fecha: '9 abr 1948', icono: 'ciudad' }] },
            { dice: '1964, Marquetalia, en el sur del Tolima: un ataque del ejército a un grupo campesino armado da origen a las FARC.', enciende: ['CO-TOL'], marcas: [{ lon: -75.8, lat: 3.1, t: 'Marquetalia', fecha: '1964', icono: 'pueblo' }] },
            { dice: '2 de mayo de 2002, Bojayá: un cilindro bomba cae en la iglesia donde se refugiaban familias.', caja: 'Pacífica', enciende: ['CO-CHO'], marcas: [{ lon: -76.89, lat: 6.56, t: 'Bojayá', fecha: '2002', icono: 'pueblo' }] },
            { dice: 'Mueren casi ochenta civiles. La mayoría de las víctimas del conflicto no llevaba armas.' },
            { dice: 'La sorpresa: noviembre de 2016, Bogotá. Tras cuatro años de diálogo en La Habana, se firma la paz con las FARC.', caja: ['CO-DC', 'CO-CUN', 'CO-TOL'], marcas: [{ en: 'Bogotá', t: 'acuerdo', fecha: 'nov 2016', icono: 'estrella' }] },
          ] }),
        terrHaz({ texto: 'Toca el departamento donde ocurrió la masacre de las bananeras.', idea: 'La zona bananera quedaba en el Magdalena, entre la Sierra Nevada y la Ciénaga Grande.',
          base: 'colombia', caja: 'Caribe', meta: ['CO-MAG'], pide: 'Busca la tierra entre la Sierra Nevada y la Ciénaga Grande.',
          notas: { 'CO-ATL': 'El Atlántico está al otro lado del río Magdalena.', 'CO-CES': 'El Cesar es vecino, pero las bananeras estaban junto a la Ciénaga Grande.', 'CO-LAG': 'La Guajira queda más al norte, pasando la Sierra.' } })],
        ['Paso a paso: la Violencia',
          mira('Paso a paso: entre 1946 y 1958, liberales y conservadores se mataron en el campo. Ese tiempo se llama **la Violencia**, con mayúscula.', [
            'Empieza antes del 9 de abril y estalla después.', 'Se pelea sobre todo en el campo, vereda contra vereda.', 'Miles de familias huyen a las ciudades.', '1953: un general toma el poder para frenarla.'], [
            ['La rivalidad entre los dos partidos ya traía muertos desde 1946, en pueblos y veredas.', L(0, 'antes')],
            ['El asesinato de Gaitán en 1948 la volvió una ola: la ciudad ardió y el campo se llenó de odio.', L(0, '9 de abril')],
            ['Vecinos se atacaban solo por ser del otro partido. Se hablaba de «pájaros» y «chusmas».', L(1, 'campo')],
            ['Muchas familias perdieron sus tierras y huyeron a las ciudades, que crecieron muy rápido.', L(2, 'desplazados')],
            ['En 1953 el general Rojas Pinilla dio un golpe y prometió paz. Gobernó hasta 1957.', L(3, 'Rojas Pinilla')],
            ['Se calcula que murieron unas doscientas mil personas, la mayoría campesinos.', {}],
          ], 'La Violencia (1946-1958): guerra entre partidos en el campo, con muchos desplazados y un golpe militar en 1953.'),
          toca('Subraya una **consecuencia** de la Violencia en Colombia.', [
            'Las ciudades crecieron porque llegaron familias que huían del campo.', 'Se firmó la paz con las FARC.', 'Se escribió la Constitución de 1886.', 'Panamá se separó del país.'], 0,
            'Piensa en qué hicieron las familias del campo que perdieron sus tierras.', 'La huida del campo hizo crecer las ciudades.')]],
      'Un pacto con puerta cerrada': [['El Frente Nacional: ventajas y costos',
        mira('Para acabar la Violencia, los dos partidos pactaron **turnarse el poder** de 1958 a 1974. Ese pacto tuvo ventajas y costos.', [
          'Los dos partidos se alternan la presidencia cada cuatro años.', 'Los cargos públicos se reparten mitad y mitad.', 'Baja la violencia entre liberales y conservadores.', 'Otros grupos quedan sin forma legal de llegar al poder.'], [
          ['El pacto se aprobó con un plebiscito en 1957: lo apoyó la gran mayoría de los votantes.', {}],
          ['Un presidente liberal, luego uno conservador, y así durante dieciséis años.', L(0, 'alternarse')],
          ['Ministerios, gobernaciones y hasta jueces se repartían por mitades entre los dos partidos.', L(1, 'mitad y mitad')],
          ['Ventaja: la guerra entre los dos partidos casi se acabó.', L(2, 'ventaja')],
          ['Costo: quien no era liberal ni conservador no podía ganar el gobierno por las urnas.', L(3, 'costo')],
          ['Algunos de esos excluidos tomaron las armas: en los años sesenta nacieron varias guerrillas.', L(3, 'consecuencia')],
        ], 'El Frente Nacional calmó la guerra entre partidos, pero cerró la puerta a otros y eso alimentó nuevas guerrillas.'),
        toca('Subraya un **costo** del Frente Nacional.', [
          'Bajó la violencia entre liberales y conservadores.', 'Otros grupos políticos no podían ganar el poder por elecciones.', 'Los dos partidos dejaron de existir.', 'Se perdió Panamá.'], 1,
          'Un costo es algo negativo que trajo el pacto. ¿Quién quedó por fuera?', 'Cerrar la puerta a otros grupos fue su gran costo.')],
        ['La Constitución de 1991',
          mira('A finales de los ochenta, con violencia y desconfianza, unos estudiantes propusieron algo nuevo: **cambiar la Constitución**.', [
            '1990: en las elecciones se cuenta una «séptima papeleta» que pide una Asamblea.', 'La Asamblea reúne a partidos, exguerrilleros, indígenas y cristianos.', '1991: nueva Constitución, que reemplaza a la de 1886.', 'Trae la tutela y reconoce un país pluriétnico.'], [
            ['Los estudiantes pidieron votar una papeleta extra, la séptima, para convocar una Asamblea Constituyente.', L(0, 'séptima papeleta')],
            ['A diferencia de 1886, la Asamblea la integraron muchos grupos, incluido el M-19, que había dejado las armas.', L(1, 'pluralista')],
            ['La Constitución de 1991 dice que Colombia es un Estado social de derecho.', L(2, '1991')],
            ['La tutela permite a cualquier persona pedirle a un juez que proteja un derecho fundamental, rápido.', L(3, 'tutela')],
            ['También reconoce que el país es pluriétnico y multicultural, con derechos para indígenas y afrocolombianos.', L(3, 'diversidad')],
            ['Pero una constitución no termina sola un conflicto: la guerra siguió muchos años más.', {}],
          ], 'La Constitución de 1991 nació de la séptima papeleta, la escribieron muchos grupos y trajo la tutela.'),
          toca('Subraya en qué se **diferencia** la Constitución de 1991 de la de 1886.', [
            'La escribió solo el partido que ganó una guerra.', 'La escribieron muchos grupos, incluso exguerrilleros e indígenas.', 'Volvió al país federal con nueve estados.', 'Le quitó todos los derechos a las regiones.'], 1,
            'Recuerda quién escribió la de 1886 y quiénes estuvieron en la Asamblea de 1991.', 'En 1991 participaron muchos grupos, no solo un ganador.')]],
      'Víctimas y paz': [['Paso a paso: el plebiscito sobre el acuerdo',
        mira('Paso a paso: en 2016, el gobierno le preguntó a la gente si apoyaba el acuerdo con las FARC. Mira cómo se lee ese **resultado**.', [
          'Votó cerca del 37 % de las personas habilitadas.', 'Ganó el No con el 50,2 %; el Sí sacó el 49,8 %.', 'La diferencia fue de unos 54 000 votos.', 'El acuerdo se cambió y lo aprobó el Congreso.'], [
          ['Primero mira cuánta gente votó: menos de cuatro de cada diez personas habilitadas.', L(0, 'participación')],
          ['La mayoría no votó. Eso no quiere decir que apoyara a un lado ni al otro.', L(0, 'trampa')],
          ['El No ganó por menos de medio punto: el país quedó partido casi en dos mitades.', L(1, 'casi empate')],
          ['Fueron unos 54 000 votos de diferencia, entre más de trece millones.', L(2, 'diferencia')],
          ['El gobierno y las FARC cambiaron partes del acuerdo, y el Congreso aprobó el nuevo texto.', L(3, 'después')],
          ['Una votación muestra lo que piensan quienes votan, no siempre lo que piensa todo el país.', {}],
        ], 'Lee primero la participación; luego quién ganó y por cuánto. El No ganó por muy poco y el acuerdo se renegoció.'),
        toca('Una opción dice: «La mayoría de los colombianos votó No en el plebiscito de 2016». Subraya por qué es **falsa**.', [
          'Porque ganó el Sí por mucho.', 'Porque la mayoría de las personas habilitadas no votó.', 'Porque el plebiscito nunca se hizo.', 'Porque solo votaron los de Bogotá.'], 1,
          'Antes de mirar quién ganó, mira cuánta gente votó.', 'Votó menos de la mitad: el No fue mayoría de los votantes, no del país.')]],
    },
    practica: {
      'De la huelga al 9 de abril': ['sc-fuente'],
      'El siglo XX en el mapa': ['sc-ubica', 'sc-linea'],
      'Un pacto con puerta cerrada': ['sc-causa'],
      'Víctimas y paz': ['sc-puerta'],
      'Paso a paso: el plebiscito sobre el acuerdo': ['sc-urna'],
      'Más difícil: lo que origina y lo que alimenta': ['sc-red'],
    },
  });
}
;
//#archivo js/explora-det-icf-sc-modelos.js
// Mundo «icf-sc-modelos» (spec 2026-12-06-sociales-mapas): qué ejercicio sc- va después de cada capítulo de la explicación
// (`practica`, la usa xpRuta). La explicación misma está en explora-icf-sc-10.js y explora-icf-sc-10-pasos.js.
{
  const practica = (id, p) => { if (EXPLORA[id]) EXPLORA[id].practica = p; };
  practica('icf-sc-modelos-1', {
    'Tres que se confunden': ['sc-poder'],
    'Poder y legitimidad': ['sc-puerta'],
    'Mirar a la gente': ['sc-ubica', 'sc-red'],
    'Más difícil: legal, legítimo, los dos o ninguno': ['sc-fuente', 'sc-grafica'],
    'Ahora sí, un problema': ['sc-actores'],
  });
  practica('icf-sc-modelos-2', {
    'Un modelo': ['sc-ubica'],
    'Cuatro lógicas': ['sc-puerta', 'sc-mercado'],
    'Evaluar una decisión': ['sc-grafica', 'sc-camino'],
    'Más difícil: la misma palabra, dos propuestas': ['sc-causa'],
    'Ahora sí, un problema': ['sc-actores'],
  });
}
;
//#archivo js/explora-det-icf-sc-mundo.js
// Lecciones muy detalladas del mundo «icf-sc-mundo» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Con la spec 2026-12-06-sociales-mapas, cada lección cuenta una historia sobre el mapa real (pasos «territorio») y `practica` pone
// los siete ejercicios entre los capítulos. El mapa de «Desde cero» de la lección 2, dibujado a mano, pasa al mapa real.
{
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: paras.map(p => [p]) }, momentos, idea);
  const toca = (texto, ops, meta, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', letras: ['A', 'B', 'C', 'D'].slice(0, ops.length), meta: [meta], paras: ops.map(o => [o]), pista }, idea);
  const L = (i, nota) => ({ luz: [i], nota: { [i]: nota } });

  // ------------------------------------------------------------------------------------------------ lección 1: el Atlántico
  const FILA = { lon: -75.16, lat: 39.95 }, PARIS = { lon: 2.35, lat: 48.86 }, CABO = { lon: -72.2, lat: 19.76 };
  xpDetalla('icf-sc-mundo-1', {
    luego: {
      'Dos clases de revolución': [['Paso a paso: trece colonias dicen no',
        mira('Paso a paso: la primera revolución de esta historia empezó por **impuestos**. Sigue los pasos de las trece colonias británicas.', [
          'El rey cobra impuestos nuevos a las colonias.', 'Los colonos no tienen representantes en el Parlamento de Londres.', '1776: declaran la independencia.', '1787: una constitución con separación de poderes.'], [
          ['Tras una guerra muy cara, el rey británico cobró impuestos nuevos al papel, al vidrio y al té.', L(0, 'impuestos')],
          ['Los colonos protestaron: «no a los impuestos sin representación». Nadie los había elegido para votarlos.', L(1, 'sin voz')],
          ['En 1773, en Boston, colonos disfrazados echaron al mar un cargamento de té.', L(1, 'protesta')],
          ['El 4 de julio de 1776 declararon que las colonias eran libres. Siguió una guerra que ganaron.', L(2, '1776')],
          ['En 1787 escribieron una constitución: presidente, Congreso y jueces separados, para que nadie mandara solo.', L(3, 'poderes separados')],
          ['La contradicción: hablaban de libertad, pero la esclavitud siguió en el sur hasta 1865.', {}],
          ['Aun así, fue la primera república grande de América y su ejemplo cruzó el océano.', {}],
        ], 'Las trece colonias rechazaron impuestos sin representación, se independizaron en 1776 y separaron los poderes.'),
        toca('Subraya la idea que resume la protesta de las trece colonias.', [
          'Querían un rey propio.', 'No aceptaban impuestos votados sin sus representantes.', 'Querían ser parte de Francia.', 'Pedían más esclavitud.'], 1,
          'Recuerda el lema de los colonos sobre impuestos y representación.', 'Sin representación, no aceptaban los impuestos.')],
        ['Las ideas cruzan el Atlántico',
        terrHaz({ texto: 'Las revoluciones no estallaron solas: las ideas viajaron en barco de un lado al otro del océano. Síguelas en el mapa.',
          idea: 'Filadelfia, París, Haití y Santafé: cada revolución inspiró a la siguiente, y Haití fue la más radical.',
          base: 'mundo', caja: ['USA', 'FRA', 'HTI', 'COL', 'GBR'],
          momentos: [
            { dice: '1776, Filadelfia: trece colonias le dicen al rey británico que ya no le obedecen.', pinta: { USA: 'k1' }, marcas: [{ ...FILA, t: 'Filadelfia', fecha: '1776', icono: 'bandera' }] },
            { dice: 'Un joven noble francés, Lafayette, cruza el mar para pelear con ellos. Vuelve a casa con ideas nuevas.', ruta: { por: [FILA, PARIS], k: 1 } },
            { dice: '1789, París: el pueblo toma la Bastilla y se proclama que los hombres nacen libres e iguales.', pinta: { FRA: 'k2' }, marcas: [{ ...PARIS, t: 'París', fecha: '1789', icono: 'ciudad' }] },
            { dice: '1791, colonia francesa de Haití: los esclavizados preguntan si esa libertad es también para ellos.', ruta: { por: [PARIS, CABO], k: 2 }, pinta: { HTI: 'k3' } },
            { dice: 'Se levantan y en 1804 fundan Haití, la primera república creada por antiguos esclavizados.', marcas: [{ ...CABO, t: 'Haití', fecha: '1804', icono: 'estrella' }] },
            { dice: 'La sorpresa: en 1816 Haití le da barcos y armas a Bolívar, si él promete liberar a los esclavizados.', ruta: { por: [CABO, { lon: -66.9, lat: 10.5 }], k: 3 } },
            { dice: 'La consecuencia: las ideas llegan a la Nueva Granada, pero aquí la esclavitud dura hasta 1851.', pinta: { COL: 'k4' }, marcas: [{ lon: -74.07, lat: 4.6, t: 'Santafé', fecha: '1810', icono: 'ciudad' }] },
          ] }),
        terrHaz({ texto: 'Toca el país donde la revolución la hicieron las personas esclavizadas.', idea: 'En Haití los esclavizados se liberaron solos y fundaron un país en 1804.',
          base: 'mundo', caja: 'caribe', meta: ['HTI'], pide: 'Busca una antigua colonia francesa en el oeste de una isla grande del Caribe.',
          notas: { DOM: 'La República Dominicana comparte la isla, pero allí no ocurrió esa revolución.', CUB: 'Cuba siguió siendo colonia española, con esclavitud, hasta finales del siglo XIX.', JAM: 'Jamaica era británica y siguió siendo colonia.' } })]],
      '¿Derechos para todos?': [['Paso a paso: leer la Declaración de 1789',
        mira('Paso a paso: un documento de época se lee **frase por frase**. Mira qué dice y qué calla la Declaración francesa de 1789.', [
          'Artículo 1: los hombres nacen y permanecen libres e iguales en derechos.', 'Artículo 3: el poder viene de la nación, no del rey.', 'Artículo 17: la propiedad es un derecho sagrado.', 'No nombra a las mujeres ni a los esclavizados.'], [
          ['El artículo 1 rompe con la sociedad de nobles y plebeyos: todos iguales ante la ley.', L(0, 'iguales')],
          ['El artículo 3 dice de dónde sale el poder: de la nación, del pueblo, ya no de Dios ni del rey.', L(1, 'soberanía')],
          ['El artículo 17 protege la propiedad: eso les interesaba mucho a los burgueses que la escribieron.', L(2, 'propiedad')],
          ['Lo que calla también dice: dice «hombres» y no habla de las mujeres.', L(3, 'silencio')],
          ['En 1791 Olympe de Gouges escribió una declaración de los derechos de la mujer. Fue ejecutada dos años después.', {}],
          ['Para responder, distingue lo que el texto afirma de lo que tú supones.', {}],
        ], 'Lee artículo por artículo: igualdad, poder de la nación y propiedad, pero sin nombrar a las mujeres.'),
        toca('Subraya la frase que **sí se puede sostener** con el artículo 3 de la Declaración.', [
          'El rey sigue mandando por voluntad de Dios.', 'El poder viene de la nación.', 'Las mujeres votarán desde 1789.', 'La esclavitud queda prohibida en el mundo.'], 1,
          'Quédate con lo que el artículo dice, no con lo que suena bonito.', 'El artículo 3 pone el poder en la nación.')]],
      'Fábricas y nuevas ideas': [['La vida en la fábrica',
        mira('La **Revolución Industrial** cambió dónde y cómo trabajaba la gente. Mira un día en una fábrica inglesa hacia 1840.', [
          'Máquinas de vapor mueven telares enormes.', 'Jornadas de catorce horas, también para niños.', 'Las ciudades crecen sin agua limpia ni alcantarillado.', 'Los obreros se organizan en sindicatos.'], [
          ['La máquina de vapor permitió hilar y tejer mucho más rápido que a mano.', L(0, 'vapor')],
          ['Los dueños ganaban mucho; los obreros trabajaban hasta catorce horas por un salario bajo.', L(1, 'jornadas')],
          ['Niños de ocho o nueve años trabajaban en las fábricas y en las minas.', L(1, 'niños')],
          ['La gente dejó el campo por la ciudad. Barrios llenos, humo y enfermedades.', L(2, 'ciudades')],
          ['Los obreros se unieron en sindicatos para pedir menos horas y mejores salarios.', L(3, 'sindicatos')],
          ['De esas quejas nacieron ideas nuevas, como el socialismo, que pedía repartir mejor la riqueza.', {}],
          ['Con los años llegaron leyes que limitaron las horas de trabajo y prohibieron el trabajo de los niños pequeños.', {}],
        ], 'Vapor y fábricas: más producción, jornadas largas, niños obreros, ciudades llenas y sindicatos.'),
        toca('Subraya una **consecuencia social** de la Revolución Industrial.', [
          'Se inventó la máquina de vapor.', 'Las ciudades crecieron y se llenaron de obreros pobres.', 'Se firmó la Declaración de 1789.', 'Las colonias británicas se independizaron.'], 1,
          'Una consecuencia social habla de cómo vivía la gente, no de una máquina.', 'La migración a las ciudades fue una consecuencia social.')]],
      'Más difícil: revoluciones en cadena': [['Errores que quitan puntos',
        mira('Antes de responder, revisa estos **errores comunes** sobre las revoluciones.', [
          'Creer que la Revolución Industrial pasó en un día.', 'Pensar que la Revolución Francesa dio derechos a todos.', 'Confundir revolución política con revolución económica.', 'Dar una sola causa.'], [
          ['La Revolución Industrial duró décadas: no tiene un día de inicio como la toma de la Bastilla.', L(0, 'proceso')],
          ['La Declaración de 1789 dejó por fuera a las mujeres y, al principio, a los esclavizados de las colonias.', L(1, 'no a todos')],
          ['Una revolución política cambia quién manda; una económica cambia cómo se produce.', L(2, 'dos clases')],
          ['La Revolución Francesa tuvo varias causas: deudas del rey, hambre, impuestos e ideas nuevas.', L(3, 'varias causas')],
          ['Una opción con «solo» o «únicamente» suele ser la trampa.', {}],
          ['Antes de marcar, pregúntate: ¿cambió quién manda o cambió cómo se produce?', {}],
        ], 'La industrial fue un proceso económico; la francesa, política y con exclusiones. Casi nunca hay una sola causa.'),
        toca('Subraya cuál es una revolución **económica** y no política.', [
          'La independencia de las trece colonias.', 'La toma de la Bastilla.', 'La Revolución Industrial.', 'La independencia de Haití.'], 2,
          'Pregúntate si cambió quién manda o cómo se fabrican las cosas.', 'La industrial cambió la forma de producir.')]],
    },
    practica: {
      'Dos clases de revolución': ['sc-linea'],
      'Las ideas cruzan el Atlántico': ['sc-ubica', 'sc-ruta'],
      '¿Derechos para todos?': ['sc-causa'],
      'Paso a paso: leer la Declaración de 1789': ['sc-fuente'],
      'Fábricas y nuevas ideas': ['sc-red'],
      'La vida en la fábrica': ['sc-actores'],
    },
  });

  // ------------------------------------------------------------------------------------------------ lección 2: guerras y bloques
  const BERLIN = { lon: 13.4, lat: 52.52 };
  xpCambia('icf-sc-mundo-2', {
    'Desde el principio: para entender las guerras del siglo XX hacen falta tres palabras.': terrHaz({
      texto: 'Desde el principio: para entender las guerras del siglo XX hacen falta tres palabras. Míralas en el mapa real.',
      idea: 'Potencia: país con mucho poder. Alianza: pacto de defensa. Tras 1945, dos bloques enfrentados.',
      base: 'mundo', caja: 'europa',
      momentos: [
        { dice: 'En la lección de las revoluciones viste cómo las ideas cruzaban fronteras.' },
        { dice: 'Una potencia es un país con mucho poder militar y económico, como Alemania o el Reino Unido en 1914.', enciende: ['DEU', 'GBR'] },
        { dice: 'Una alianza es un pacto: si atacan a uno, los demás lo defienden. Así quedaron dos bandos.', apaga: true, pinta: { FRA: 'k1', GBR: 'k1', RUS: 'k1', DEU: 'k2', AUT: 'k2', HUN: 'k2' } },
        { dice: 'Como un pleito de colegio: un disparo en Sarajevo y entraron los amigos de cada lado.', marcas: [{ lon: 18.41, lat: 43.86, t: 'Sarajevo', fecha: 'jun 1914', icono: 'batalla' }] },
        { dice: 'Después de 1945 quedaron dos bloques: Estados Unidos y la Unión Soviética.', caja: ['USA', 'RUS'], apaga: true, quita: 'marcas', pinta: { USA: 'k1', RUS: 'k2' } },
      ] }),
  });
  xpDetalla('icf-sc-mundo-2', {
    luego: {
      'La chispa y la pólvora': [['Paso a paso: causas de fondo y chispa',
        mira('Paso a paso: una guerra tiene **causas de fondo**, que se acumulan durante años, y una **chispa**, que la hace estallar.', [
          'Nacionalismo: cada país se cree superior y quiere más territorio.', 'Imperialismo: las potencias pelean por colonias en África y Asia.', 'Carrera de armas: ejércitos y barcos cada vez más grandes.', 'Chispa: el asesinato en Sarajevo, en junio de 1914.'], [
          ['La pólvora se juntó durante años; la chispa solo la encendió. Las dos cosas son distintas.', {}],
          ['El nacionalismo hacía que cada pueblo se sintiera superior y desconfiara del vecino.', L(0, 'fondo')],
          ['Las potencias competían por colonias: cada choque en África dejaba rencores en Europa.', L(1, 'fondo')],
          ['Alemania y el Reino Unido construían barcos de guerra como en una carrera.', L(2, 'fondo')],
          ['Un joven nacionalista mató en Sarajevo al heredero de Austria. Las alianzas hicieron el resto.', L(3, 'chispa')],
          ['Trampa: decir que la guerra pasó solo por un disparo. Sin la pólvora, la chispa no prende.', {}],
        ], 'Causas de fondo: nacionalismo, imperialismo y carrera de armas. La chispa fue Sarajevo.'),
        toca('Subraya cuál fue la **chispa** de la Primera Guerra Mundial y no una causa de fondo.', [
          'La carrera de armas entre potencias.', 'La competencia por colonias.', 'El asesinato del heredero de Austria en Sarajevo.', 'El nacionalismo de cada país.'], 2,
          'La chispa es un hecho puntual, con fecha y lugar. Las causas de fondo duran años.', 'Sarajevo fue la chispa; lo demás, la pólvora.')]],
      'De una guerra a otra': [['La crisis de 1929',
        mira('Entre las dos guerras hubo una **crisis económica** enorme. Empezó en Nueva York y se regó por el mundo.', [
          'Octubre de 1929: se desploma la bolsa de Nueva York.', 'Quiebran bancos y fábricas; millones quedan sin trabajo.', 'Bajan los precios del café y de otros productos en el mundo.', 'En Alemania, la crisis le abre paso a Hitler.'], [
          ['Mucha gente había comprado acciones con plata prestada, creyendo que siempre subirían.', L(0, 'burbuja')],
          ['Cuando todos quisieron vender a la vez, los precios se hundieron en pocos días.', L(0, 'desplome')],
          ['Los bancos quebraron y las fábricas cerraron: en Estados Unidos, uno de cada cuatro quedó sin trabajo.', L(1, 'desempleo')],
          ['Como compraban menos, cayó el precio del café: Colombia también sintió la crisis.', L(2, 'contagio')],
          ['En Alemania, el hambre y la rabia ayudaron a Hitler a llegar al poder en 1933.', L(3, 'consecuencia')],
          ['Así, una crisis económica se volvió una de las causas de la Segunda Guerra Mundial.', {}],
        ], 'La crisis de 1929 trajo quiebras y desempleo en el mundo y ayudó al ascenso de Hitler.'),
        toca('Subraya cómo llegó a Colombia la crisis de 1929.', [
          'Con la caída del precio del café que vendía al mundo.', 'Con una guerra en su territorio.', 'Con la separación de Panamá.', 'No llegó: Colombia no comerciaba con nadie.'], 0,
          'Piensa en qué le vendía Colombia al mundo y qué pasa si los compradores tienen menos plata.', 'Al caer las compras, cayó el precio del café.')]],
      'Una guerra fría… para ellas': [['Paso a paso: dos modelos',
        mira('Paso a paso: en la Guerra Fría se enfrentaron **dos formas de organizar un país**. Compáralas punto por punto.', [
          'Estados Unidos: capitalismo, empresas privadas y mercado.', 'Unión Soviética: comunismo, el Estado dueño de casi todo.', 'Elecciones con varios partidos, frente a un partido único.', 'Países que no quisieron elegir bando.'], [
          ['En el capitalismo, las empresas son de particulares y los precios salen del mercado.', L(0, 'capitalismo')],
          ['En el comunismo soviético, el Estado era dueño de fábricas y tierras y planeaba qué producir.', L(1, 'comunismo')],
          ['En Estados Unidos había elecciones con varios partidos; en la Unión Soviética mandaba un solo partido.', L(2, 'política')],
          ['Cada bloque decía que su modelo traía libertad y progreso; cada uno criticaba los fallos del otro.', {}],
          ['Países como la India no quisieron alinearse con ninguno: se llamaron no alineados.', L(3, 'no alineados')],
          ['La competencia llegó a todo: armas, deportes, la carrera al espacio y la Luna.', {}],
        ], 'Capitalismo y varios partidos frente a comunismo y partido único. Algunos países no se alinearon.'),
        toca('En un país, el Estado es dueño de casi todas las fábricas y hay un solo partido. Subraya a qué **bloque** se parece.', [
          'Al de Estados Unidos.', 'Al de la Unión Soviética.', 'A los no alineados.', 'A ninguno.'], 1,
          'Fíjate quién es dueño de las fábricas y cuántos partidos hay.', 'Estado dueño y partido único: modelo soviético.')],
        ['La Guerra Fría en el mapa',
        terrHaz({ texto: 'La Guerra Fría duró más de cuarenta años. Las dos potencias nunca se atacaron de frente, pero el mapa se llenó de puntos calientes.',
          idea: 'Corea, Berlín, Cuba y Vietnam: los bloques se enfrentaron en países ajenos, y allí murió la gente.',
          base: 'mundo',
          momentos: [
            { dice: '1950: Corea, partida en dos, entra en guerra. Colombia envía un batallón, el único de América Latina.', caja: ['KOR', 'PRK', 'JPN'], pinta: { KOR: 'k1', PRK: 'k2' }, nombres: ['KOR', 'PRK'] },
            { dice: 'Agosto de 1961: en Berlín amanece un muro que parte la ciudad durante 28 años.', caja: 'europa', marcas: [{ ...BERLIN, t: 'Berlín', fecha: '1961', icono: 'ciudad' }] },
            { dice: 'Octubre de 1962: descubren misiles soviéticos en Cuba. El mundo queda a un paso de una guerra nuclear.', caja: 'caribe', enciende: ['CUB'] },
            { dice: 'Vietnam: Estados Unidos pelea años en la selva y se retira. En 1975 el país se une bajo un gobierno comunista.', caja: ['VNM'], enciende: ['VNM'] },
            { dice: 'La sorpresa: nunca se dispararon entre ellas. Pelearon en países ajenos, y allí murieron millones.' },
            { dice: '9 de noviembre de 1989: cae el muro. Dos años después, la Unión Soviética se disuelve.', caja: 'europa', marcas: [{ ...BERLIN, t: 'cae el muro', fecha: '1989', icono: 'estrella' }] },
          ] }),
        terrHaz({ texto: 'Toca la isla donde estuvieron los misiles de 1962.', idea: 'Los misiles soviéticos estaban en Cuba, a unos 150 km de la Florida.',
          base: 'mundo', caja: 'caribe', meta: ['CUB'], pide: 'Busca la isla más grande del Caribe, muy cerca de Estados Unidos.',
          notas: { HTI: 'Haití está en otra isla, más al oriente.', DOM: 'La República Dominicana está en otra isla, más al oriente.', JAM: 'Jamaica es una isla pequeña, al sur.' } })],
        ['El fin de la Guerra Fría',
          mira('La Guerra Fría no terminó con una batalla. Terminó cuando uno de los bloques **se deshizo** por dentro.', [
            'Años ochenta: la economía soviética se estanca.', '9 de noviembre de 1989: cae el muro de Berlín.', '1990: Alemania vuelve a ser un solo país.', '1991: la Unión Soviética se divide en quince países.'], [
            ['La economía soviética producía poco y mal; faltaban comida y productos en las tiendas.', L(0, 'crisis')],
            ['El líder soviético Gorbachov abrió espacios de libertad y no envió tanques a frenar las protestas.', {}],
            ['En noviembre de 1989, los berlineses cruzaron el muro y empezaron a derribarlo con martillos.', L(1, 'cae el muro')],
            ['En octubre de 1990, las dos Alemanias se unieron de nuevo.', L(2, 'reunificación')],
            ['En diciembre de 1991, la Unión Soviética desapareció y nacieron quince países, entre ellos Rusia y Ucrania.', L(3, 'fin')],
            ['Un periódico de esos días es una fuente: sirve para saber qué se sabía y se sentía en ese momento.', {}],
          ], 'Cae el muro en 1989, Alemania se une en 1990 y la Unión Soviética se divide en 1991.'),
          toca('Subraya el **orden correcto** del fin de la Guerra Fría.', [
            'Se disuelve la Unión Soviética, cae el muro, se une Alemania.', 'Cae el muro, se une Alemania, se disuelve la Unión Soviética.', 'Se une Alemania, se disuelve la Unión Soviética, cae el muro.', 'Los tres hechos pasaron el mismo día.'], 1,
            'Ubica cada hecho en su año: 1989, 1990 y 1991.', 'Muro en 1989, Alemania en 1990, Unión Soviética en 1991.')]],
    },
    practica: {
      'La chispa y la pólvora': ['sc-pinta'],
      'Paso a paso: causas de fondo y chispa': ['sc-causa'],
      'De una guerra a otra': ['sc-linea'],
      'La crisis de 1929': ['sc-red'],
      'Paso a paso: dos modelos': ['sc-actores'],
      'La Guerra Fría en el mapa': ['sc-ubica'],
      'El fin de la Guerra Fría': ['sc-fuente'],
    },
  });

  // ------------------------------------------------------------------------------------------------ lección 3: África
  const SESENTA = ['CMR', 'TGO', 'MDG', 'COD', 'SOM', 'BEN', 'NER', 'BFA', 'CIV', 'TCD', 'CAF', 'COG', 'GAB', 'SEN', 'MLI', 'NGA', 'MRT'];
  xpDetalla('icf-sc-mundo-3', {
    luego: {
      'Dejar de ser colonia': [['Paso a paso: la India y la no violencia',
        mira('Paso a paso: la India era la colonia más grande del Reino Unido. Se liberó con una idea poco común: **resistir sin violencia**.', [
          'Gandhi propone no obedecer leyes injustas, pero sin armas.', '1930: la marcha de la sal, unos 385 kilómetros a pie hasta el mar.', 'Boicot a la tela británica: la gente teje la suya.', '1947: independencia, y el país se parte en India y Pakistán.'], [
          ['Gandhi decía que se podía vencer a un imperio sin disparar, desobedeciendo leyes injustas.', L(0, 'no violencia')],
          ['Los británicos tenían el monopolio de la sal y le cobraban impuesto. Hasta los más pobres la pagaban.', L(1, 'la sal')],
          ['En 1930 Gandhi caminó con miles de personas hasta el mar y tomó sal sin pagar. Miles fueron presos.', L(1, 'desobedecer')],
          ['También dejaron de comprar tela británica y tejieron la suya en ruecas caseras.', L(2, 'boicot')],
          ['En 1947 la India se independizó, pero se partió en dos países, India y Pakistán.', L(3, '1947')],
          ['La sorpresa amarga: la partición desplazó a más de diez millones y dejó cientos de miles de muertos.', L(3, 'partición')],
          ['Su método inspiró después a otros movimientos, como el de los derechos civiles en Estados Unidos.', {}],
        ], 'Gandhi resistió sin violencia: la marcha de la sal y el boicot. La India se independizó en 1947 y se partió.'),
        toca('Subraya qué tenían en común la marcha de la sal y el boicot a la tela británica.', [
          'Los dos usaban armas.', 'Los dos desobedecían o presionaban sin violencia.', 'Los dos los organizó el gobierno británico.', 'Los dos pasaron en África.'], 1,
          'Piensa en el método de Gandhi: ¿cómo presionaba al imperio?', 'Las dos eran formas de resistir sin violencia.')],
        ['África se independiza',
        terrHaz({ texto: 'En 1950 casi toda África era colonia de países europeos. Treinta años después, el mapa estaba lleno de países nuevos.',
          idea: 'Ghana en 1957, diecisiete países en 1960, Argelia en 1962 y las colonias portuguesas en 1975.',
          base: 'mundo', caja: 'africa',
          momentos: [
            { dice: 'Hacia 1950, casi todo el continente lo gobernaban Francia, el Reino Unido, Portugal y Bélgica.' },
            { dice: '1957: Ghana es la primera colonia al sur del Sahara en ser libre. En Acra la fiesta dura días.', pinta: { GHA: 'k1' }, marcas: [{ lon: -0.19, lat: 5.6, t: 'Acra', fecha: '1957', icono: 'bandera' }] },
            { dice: '1960, el «año de África»: diecisiete países se independizan en un solo año.', pinta: Object.fromEntries(SESENTA.map(id => [id, 'k2'])) },
            { dice: '1962: Argelia gana su independencia tras ocho años de guerra contra Francia.', pinta: { DZA: 'k3' }, marcas: [{ lon: 3.06, lat: 36.75, t: 'Argel', fecha: '1962', icono: 'batalla' }] },
            { dice: '1975: Angola y Mozambique se liberan de Portugal, el último imperio en soltar sus colonias.', pinta: { AGO: 'k3', MOZ: 'k3' } },
            { dice: 'La sorpresa: ser independiente no fue ser iguales. En Sudáfrica, el apartheid siguió hasta 1994.', pinta: { ZAF: 'k4' }, marcas: [{ lon: 18.42, lat: -33.92, t: 'Ciudad del Cabo', fecha: '1994', icono: 'estrella' }] },
          ] }),
        terrHaz({ texto: 'Toca el país que se independizó de Francia en 1962, después de una larga guerra.', idea: 'Argelia se independizó en 1962 tras ocho años de guerra contra Francia.',
          base: 'mundo', caja: 'africa', meta: ['DZA'], pide: 'Busca el país más grande del norte de África, frente al Mediterráneo.',
          notas: { MAR: 'Marruecos se independizó en 1956.', TUN: 'Túnez fue independiente en 1956.', LBY: 'Libia era colonia italiana, no francesa.', EGY: 'Egipto fue británico y se independizó mucho antes.' } })]],
      'Rayas y leyes': [['Paso a paso: fronteras trazadas con regla',
        mira('Paso a paso: muchas fronteras de África son **rayas rectas**. No las trazaron los africanos, sino los europeos en una mesa.', [
          '1884 y 1885: las potencias europeas se reúnen en Berlín.', 'Se reparten África sobre un mapa, sin un solo africano en la mesa.', 'Las rayas parten pueblos y juntan a pueblos rivales.', 'Al independizarse, los países conservan esas fronteras.'], [
          ['En la Conferencia de Berlín, catorce países decidieron las reglas para repartirse África.', L(0, 'Berlín')],
          ['Ningún pueblo africano fue invitado a opinar sobre su propia tierra.', L(1, 'sin africanos')],
          ['Las rayas siguieron ríos, paralelos o intereses europeos, no a los pueblos que vivían allí.', L(2, 'rayas')],
          ['Un mismo pueblo quedó partido entre dos colonias; pueblos rivales quedaron en un solo país.', L(2, 'consecuencia')],
          ['Al independizarse, los nuevos países aceptaron esas fronteras para no desatar más guerras.', L(3, 'herencia')],
          ['Muchos conflictos de África después de la independencia tienen raíz en esas rayas.', {}],
          ['Por eso, en un mapa político de África, las líneas rectas cuentan una historia colonial.', {}],
        ], 'Las fronteras africanas se trazaron en Berlín sin africanos y partieron pueblos; los países nuevos las heredaron.'),
        toca('Subraya por qué hay tantas fronteras **rectas** en África.', [
          'Porque los ríos de África son todos rectos.', 'Porque las trazaron potencias europeas sobre un mapa.', 'Porque los pueblos africanos vivían en cuadrados.', 'Porque se trazaron después de 1990.'], 1,
          'Recuerda quién se sentó a repartir el continente y dónde.', 'Las trazaron los europeos con regla, sin mirar a los pueblos.')]],
      'Movimientos sociales': [['Paso a paso: el boicot de Montgomery',
        mira('Paso a paso: en el sur de Estados Unidos, las leyes **separaban** a blancos y negros en buses, escuelas y restaurantes. Mira cómo se rompió una.', [
          'Diciembre de 1955: Rosa Parks no cede su puesto en un bus.', 'La arrestan, y la comunidad negra deja de usar los buses.', 'El boicot dura 381 días; la gente camina o comparte carros.', '1956: la Corte Suprema declara ilegal separar en los buses.'], [
          ['En Montgomery, los asientos de adelante eran para blancos. Rosa Parks se negó a levantarse.', L(0, 'el gesto')],
          ['La arrestaron. Esa misma semana, miles de personas negras dejaron de subirse a los buses.', L(1, 'boicot')],
          ['La empresa de buses perdió casi todos sus pasajeros: el boicot golpeaba donde dolía.', L(2, 'presión')],
          ['Un joven pastor, Martin Luther King, se volvió el líder del movimiento.', L(2, 'líder')],
          ['La Corte Suprema dijo que separar en los buses violaba la Constitución.', L(3, 'cambio')],
          ['La ley de derechos civiles de 1964 prohibió la separación en todo el país.', {}],
          ['Pero la ley llegó antes que la práctica: la discriminación siguió en muchos lugares.', {}],
        ], 'Rosa Parks, un boicot de 381 días y un fallo de la Corte: así cayó la separación en los buses.'),
        toca('Subraya por qué el boicot de Montgomery **presionó** tanto.', [
          'Porque los manifestantes usaron armas.', 'Porque la empresa de buses perdió casi todos sus pasajeros.', 'Porque duró solo un día.', 'Porque lo organizó el gobierno.'], 1,
          'Piensa en qué le pasa a una empresa de buses si casi nadie se sube.', 'Sin pasajeros, la empresa perdía plata cada día.')]],
      'Más difícil: la ley llega antes que la práctica': [['Errores que quitan puntos',
        mira('Antes de responder, revisa estos **errores comunes** sobre descolonización y movimientos sociales.', [
          'Creer que independencia es lo mismo que democracia.', 'Pensar que una ley cambia todo de inmediato.', 'Confundir movimiento social con partido político.', 'Dar una sola causa.'], [
          ['Un país independiente puede tener un dictador. Ser libre de afuera no es tener democracia adentro.', L(0, 'no es igual')],
          ['La ley contra la separación llegó en 1964, pero la discriminación siguió en la práctica.', L(1, 'ley y práctica')],
          ['Un movimiento social reúne gente por una causa; un partido busca ganar elecciones para gobernar.', L(2, 'distintos')],
          ['Hubo causas de adentro, como los movimientos, y de afuera, como una Europa agotada tras la Segunda Guerra.', L(3, 'varias causas')],
          ['Las opciones con «siempre», «nunca» o «solo» suelen ser trampa.', {}],
          ['Antes de marcar, pregúntate: ¿qué cambió en la ley y qué siguió igual en la vida diaria?', {}],
        ], 'Independencia no es democracia, la ley no cambia todo de inmediato y un movimiento no es un partido.'),
        toca('Una opción dice: «Al independizarse, todos los países de África se volvieron democracias». Subraya por qué es **falsa**.', [
          'Porque ningún país de África se independizó.', 'Porque ser independiente no garantiza tener democracia.', 'Porque todos siguieron siendo colonias.', 'Porque la democracia está prohibida en África.'], 1,
          'Separa dos ideas: quién manda desde afuera y cómo se gobierna adentro.', 'Independencia y democracia son cosas distintas.')]],
    },
    practica: {
      'Dejar de ser colonia': ['sc-ubica'],
      'Paso a paso: la India y la no violencia': ['sc-actores'],
      'África se independiza': ['sc-tematico', 'sc-linea'],
      'Movimientos sociales': ['sc-puerta'],
      'Paso a paso: el boicot de Montgomery': ['sc-causa'],
      'Más difícil: la ley llega antes que la práctica': ['sc-fuente'],
    },
  });
}
;
//#archivo js/explora-det-icf-sc-participacion.js
// Mundo «icf-sc-participacion» (spec 2026-12-06-sociales-mapas): qué ejercicio sc- va después de cada capítulo de la explicación
// (`practica`, la usa xpRuta). La explicación misma está en explora-icf-sc-2.js y explora-icf-sc-2-pasos.js.
{
  const practica = (id, p) => { if (EXPLORA[id]) EXPLORA[id].practica = p; };
  practica('icf-sc-participacion-1', {
    'Desde cero: qué es participar': ['sc-linea'],
    'Elegir y decidir': ['sc-grafica'],
    'Cada mecanismo, su uso': ['sc-puerta', 'sc-ubica'],
    'Retirar del cargo': ['sc-camino'],
    'Más difícil: ganar no siempre basta': ['sc-urna'],
    'Ahora sí, un problema': ['sc-actores'],
  });
  practica('icf-sc-participacion-2', {
    'Dinero, conducta, delito': ['sc-puerta', 'sc-actores'],
    '¿Dónde están?': ['sc-poder'],
    'Los ojos de la gente': ['sc-camino'],
    'Más difícil: una falta, tres sanciones': ['sc-fuente', 'sc-causa'],
    'Ahora sí, un problema': ['sc-red'],
  });
  practica('icf-sc-participacion-3', {
    'La regla mayor': ['sc-linea'],
    'Tres caminos': ['sc-puerta', 'sc-poder'],
    '¿Por qué tan difícil?': ['sc-causa'],
    'Más difícil: los pasos y el límite': ['sc-camino', 'sc-urna'],
    'Ahora sí, un problema': ['sc-fuente'],
  });
}
;
//#archivo js/explora-det-icf-sc-perspectivas.js
// Lecciones muy detalladas del mundo «icf-sc-perspectivas» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Con los juegos sc- (spec 2026-12-06-sociales-mapas), qué ejercicio va después de cada capítulo de la explicación ampliada.
{
  const practica = {
    'icf-sc-perspectivas-1': { 'Desde cero: conflicto y actores': ['sc-actores'], 'Posición e interés': ['sc-fuente'], 'Muchos actores': ['sc-ubica', 'sc-ruta'],
      'Mismo lado, distinta razón': ['sc-grafica'], 'Más difícil: la tabla con un actor escondido': ['sc-causa'], 'Así lo pregunta el examen': ['sc-red'] },
    'icf-sc-perspectivas-2': { 'Desde cero: el lente de cada uno': ['sc-ubica'], 'El lente': ['sc-actores', 'sc-linea'], 'La misma acción': ['sc-fuente'],
      'Prejuicio': ['sc-grafica'], 'Más difícil: el prejuicio disfrazado de dato': ['sc-causa'], 'Así lo pregunta el examen': ['sc-tematico'] },
    'icf-sc-perspectivas-3': { 'Desde cero: qué es una salida': ['sc-actores'], '¿Se puede hacer?': ['sc-causa', 'sc-grafica'], '¿La van a cumplir?': ['sc-urna', 'sc-fuente'],
      'Más difícil: lo que no se negocia': ['sc-camino'], 'Así lo pregunta el examen': ['sc-tematico'] },
  };
  for (const [id, p] of Object.entries(practica)) if (typeof EXPLORA !== 'undefined' && EXPLORA[id]) EXPLORA[id].practica = p;
}
;
//#archivo js/explora-det-icf-sc-sistemico.js
// Lecciones muy detalladas del mundo «icf-sc-sistemico» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Con los juegos sc- (spec 2026-12-06-sociales-mapas), qué ejercicio va después de cada capítulo de la explicación ampliada.
{
  const practica = {
    'icf-sc-sistemico-1': { 'Desde cero: causa y consecuencia': ['sc-mercado'], 'Detonante y fondo': ['sc-linea'], 'En cadena y en círculo': ['sc-causa', 'sc-red'],
      'Juntas no es por': ['sc-grafica'], 'Más difícil: consecuencia cercana y lejana': ['sc-ubica'], 'Así lo pregunta el examen': ['sc-ruta'] },
    'icf-sc-sistemico-2': { 'Desde cero: un problema con varias caras': ['sc-ubica'], 'Las dimensiones': ['sc-mercado', 'sc-red'], 'Chocan': ['sc-causa'],
      'Ceder en cada una': ['sc-actores'], 'Más difícil: el choque cambia con el tiempo': ['sc-grafica'], 'Así lo pregunta el examen': ['sc-tematico'] },
    'icf-sc-sistemico-3': { 'Desde cero: qué es intervenir': ['sc-linea', 'sc-mercado'], 'Lo que no se busca': ['sc-causa'], 'Para quién': ['sc-actores'],
      'Medir y corregir': ['sc-camino', 'sc-grafica'], 'Más difícil: cuando sale al revés': ['sc-red'] },
  };
  for (const [id, p] of Object.entries(practica)) if (typeof EXPLORA !== 'undefined' && EXPLORA[id]) EXPLORA[id].practica = p;
}
;
//#archivo js/explora-det-icf-cn-organelos.js
// Lecciones muy detalladas del mundo «icf-cn-organelos» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Dentro de la Célula», para quien casi no sabe nada: cada palabra se explica antes de usarse, hay un ejemplo
// resuelto despacio antes de cada ejercicio y los ejercicios van entre un concepto y otro (`practica`). Ejemplos propios.
{
  const { celula, vegetal, bacteria, pasos, malBien, mito, cloro, nucleo, el, aro, via } = OGX;
  const fila = (...et) => et.map((e, i) => ({ x: Math.round(340 * (i + 0.5) / et.length), y: 46, w: Math.min(150, Math.floor(340 / et.length) - 6), et: e }));

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Dos columnas «parte → oficio» que van apareciendo: v.k cuántos renglones.
  const oficios = (filas, t1, t2) => (v, K) => K.t(86, 18, t1, 's tm') + K.t(254, 18, t2, 's tm') + filas.map(([a, b, tono], i) => {
    const y = 44 + i * 38;
    return K.f((v.k || 0) - i, K.r(12, y - 15, 148, 30, tono || 'fa', 9) + K.t(86, y + 5, a, 's') + K.ar(164, y, 176, y, 'lm') + K.r(180, y - 15, 148, 30, 'fc', 9) + K.t(254, y + 5, b, 's'));
  }).join('') + (v.t ? K.t(170, 44 + filas.length * 38, v.t, 's ta') : '');
  // Escala de tamaños: barras cada vez más cortas, con su medida en micrómetros.
  const escala = (v, K) => [['célula de hoja', '50 µm', 176, 'fo'], ['glóbulo rojo', '7 µm', 80, 'ff'], ['bacteria', '2 µm', 38, 'fg'], ['virus de gripa', '0.1 µm', 8, 'fv']].map(([n, m, w, c], i) => {
    const y = 36 + i * 36;
    return K.f((v.k || 0) - i, K.t(98, y + 5, n, 's', 'end') + K.r(106, y - 9, w, 18, c, 6) + K.t(112 + w, y + 5, m, 's tm', 'start'));
  }).join('') + (v.t ? K.t(170, 184, v.t, 's ta') : '');
  // Cuántos caben en fila: v.n trozos dentro de una barra de 240 que representa `grande` micrómetros.
  const enFila = (grande, chico) => (v, K) => {
    const W = 240, u = W * chico / grande;
    let h = K.r(50, 44, W, 40, 'fa', 20) + K.t(170, 30, `célula grande: ${grande} µm`, 's ta') + K.l(50, 96, 290, 96, 'lm') + K.l(50, 90, 50, 102, 'lm') + K.l(290, 90, 290, 102, 'lm');
    for (let i = 0; i < Math.round(v.n || 0); i++) h += K.r(50 + i * u + 1, 54, u - 2, 20, 'fg', 8) + K.t(50 + i * u + u / 2, 69, i + 1, 's');
    return h + K.t(170, 122, `cada bacteria: ${chico} µm`, 's tg') + (v.t ? K.t(170, 154, v.t, 'ta') : '');
  };
  // Una mitocondria pequeña por célula, para comparar cuántas tiene cada una.
  const cuantas = (v, K) => [['músculo', 12, 'ff', 62], ['piel', 4, 'fg', 170], ['glóbulo rojo', 0, 'fc', 278]].map(([n, k, c, x], i) => {
    let h = K.r(x - 48, 28, 96, 112, 'fn', 22) + K.t(x, 160, n, 's');
    for (let j = 0; j < k; j++) h += mito(K, x - 24 + (j % 2) * 48, 40 + Math.floor(j / 2) * 18, 0.7);
    return K.f((v.k || 0) - i, h + K.t(x, 178, k > 8 ? 'muchas' : k ? 'algunas' : 'ninguna', 's ta'));
  }).join('') + (v.t ? K.t(170, 196, v.t, 's tm') : '');
  // Barras del oxígeno gastado en cada actividad.
  const gasto = (v, K) => [['quieto', 2], ['barrer', 4], ['bailar', 8]].map(([n, q], i) => {
    const x = 70 + i * 100, h = q * 14;
    return K.f((v.k || 0) - i, K.r(x - 26, 136 - h, 52, h, ['fa', 'fg', 'ff'][i], 6) + K.t(x, 128 - h, `${q} por min`, 's') + K.t(x, 156, n, 's'));
  }).join('') + K.l(20, 138, 320, 138, 'lm') + (v.t ? K.t(170, 182, v.t, 's ta') : '');
  // Una planta con luz y burbujas dibujada en plano: tres vasos con distinta cantidad.
  const vasos = (v, K) => [['A', 22, 'cerca'], ['B', 11, 'media'], ['C', 4, 'lejos']].map(([n, q, d], i) => {
    const x = 60 + i * 110;
    let h = K.r(x - 36, 52, 72, 84, 'fa', 9) + K.pl([[x, 134], [x - 6, 110], [x + 6, 90], [x, 70]], 'lo gr');
    for (let j = 0; j < q; j++) h += K.c(x - 26 + (j * 19) % 52, 60 + (j * 13) % 66, 2.8, 'fc');
    return K.f((v.k || 0) - i, h + K.t(x, 28, `vaso ${n}`, 's tm') + K.t(x, 156, `${q} burbujas`, 's') + K.f(v.d, K.t(x, 176, `lámpara ${d}`, 's tg')));
  }).join('') + (v.t ? K.t(170, 200, v.t, 's ta') : '');
  // La hoja con las flechas de los dos gases, de día o de noche.
  const gases = (v, K) => {
    const noche = v.noche > 0.5;
    let h = noche ? K.c(170, 22, 13, 'fc') + K.t(212, 27, 'noche', 's tm') : K.c(170, 22, 12, 'fG') + K.t(212, 27, 'sol', 's tg');
    h += via('M90 98 C130 56 210 56 250 98 C210 140 130 140 90 98 Z', 'xf fo') + K.l(96, 98, 244, 98, 'lo');
    h += K.f(v.o, (noche ? K.ar(30, 78, 88, 92, 'la gr') : K.ar(88, 92, 30, 78, 'la gr')) + K.t(44, 66, 'oxígeno', 's ta') + K.t(44, 120, noche ? 'entra' : 'sale', 's'));
    h += K.f(v.c, (noche ? K.ar(252, 92, 310, 78, 'lg gr') : K.ar(310, 78, 252, 92, 'lg gr')) + K.t(296, 66, 'CO₂', 's tg') + K.t(296, 120, noche ? 'sale' : 'entra', 's'));
    return h + (v.t ? K.t(170, 158, v.t, 's ta') : '');
  };
  // Tijeras sobre un collar de piezas: v.c cortes.
  const collar = (v, K) => {
    let h = K.t(170, 24, 'cadena de 8 piezas', 's tm');
    const c = Math.round(v.c || 0), cortes = [3, 1, 5, 0, 2, 4, 6].slice(0, c);
    for (let i = 0; i < 7; i++) if (!cortes.includes(i)) h += K.l(40 + i * 37 + 12, 66, 40 + (i + 1) * 37 - 12, 66, 'gr');
    for (let i = 0; i < 8; i++) h += K.c(40 + i * 37, 66, 12, 'fg');
    for (const i of cortes) h += K.l(40 + i * 37 + 18.5, 44, 40 + i * 37 + 18.5, 88, 'lf d');
    return h + (v.t ? K.t(170, 124, v.t, 'ta') : '');
  };

  // ================================================================================================== 1 · las partes
  xpDetalla('icf-cn-organelos-1', {
    antes: [
      ['Desde cero: ¿de qué está hecho un ser vivo?',
        xpMira('dibujo', 'Empecemos muy abajo. Un ser vivo grande, como tú, está armado de piezas **cada vez más pequeñas**.', { dib: pasos([
          [170, 24, 200, 'una persona', 'fa', 1], [170, 68, 200, 'un órgano: el corazón', 'fa', 2], [170, 112, 200, 'un tejido: el músculo', 'fa', 3], [170, 156, 200, 'una célula', 'fo', 4]],
          [[170, 40, 170, 52, 'lm', 2], [170, 84, 170, 96, 'lm', 3], [170, 128, 170, 140, 'lm', 4]]), v: { k: 0, t: '', ty: 192 }, alto: 204 }, [
          ['Tu cuerpo tiene partes con trabajos distintos.', { k: 1 }],
          ['Un órgano es una de esas partes, como el corazón, que bombea la sangre.', { k: 2 }],
          ['El órgano está hecho de tejidos: grupos de células que trabajan juntas.', { k: 3 }],
          ['Y cada tejido está hecho de células, tan pequeñas que no se ven a simple vista.', { k: 4 }],
          ['Una bacteria es distinta: todo su cuerpo es una sola célula.', { t: 'hay seres de una sola célula' }],
        ], 'Los seres vivos están hechos de células: algunos de una, otros de muchísimas.'),
        xpHaz('fichas', 'Pon de menor a mayor: célula, órgano y tejido.', { slots: fila('menor', 'en medio', 'mayor'), fichas: ['célula', 'tejido', 'órgano', 'planeta'], meta: ['célula', 'tejido', 'órgano'], alto: 96, pista: 'El órgano reúne tejidos y el tejido reúne células.' }, 'Célula, tejido y órgano: cada nivel junta varios del anterior.')],
    ],
    luego: {
      'Organelos con oficio': [['Paso a paso: ponerle nombre a cada parte',
        xpMira('dibujo', 'Para nombrar una célula dibujada, **mira la forma y el lugar** de cada parte.', { dib: celula, v: { cit: 1, mem: 1, nuc: 1, mit: 1, rib: 1, l: '', t: '' }, alto: 210 }, [
          ['Primero el borde: esa línea que encierra todo es la membrana.', { l: 'mem' }],
          ['La esfera grande de adentro suele ser el núcleo.', { l: 'mem nuc' }],
          ['Las formas alargadas con pliegues por dentro son mitocondrias.', { l: 'mem nuc mit' }],
          ['Los puntitos negros representan los ribosomas, mucho más pequeños.', { l: 'mem nuc mit rib' }],
          ['Y todo el relleno donde está lo demás es el citoplasma.', { l: 'mem nuc mit rib cit' }],
        ], 'Borde: membrana. Esfera: núcleo. Pliegues: mitocondria. Relleno: citoplasma.'),
        xpHaz('hoja', 'Pon el nombre según la **forma** que se describe.', { modo: 'margen', rotulos: ['mitocondria', 'membrana', 'ribosoma'], meta: [1, 2, 0], paras: [['Línea que encierra toda la célula'], ['Puntito diminuto que arma proteínas'], ['Cápsula con pliegues por dentro']], pista: 'Una es el borde, otra un punto y otra tiene pliegues.' }, 'El borde es la membrana, el punto un ribosoma y la cápsula plegada una mitocondria.')],
        ['Paso a paso: cada tarea con su parte',
        xpMira('dibujo', 'Piensa en la célula como un **taller**: cada tarea tiene su encargado.', { dib: oficios([['membrana', 'portería', 'fa'], ['núcleo', 'archivo de planos', 'fv'], ['mitocondria', 'planta de energía', 'ff'], ['ribosoma', 'armador', 'fg']], 'parte', 'en el taller'), v: { k: 0, t: '' }, alto: 202 }, [
          ['La membrana decide qué entra y qué sale, como una portería.', { k: 1 }],
          ['El núcleo guarda casi todo el ADN, como un archivo de planos.', { k: 2 }],
          ['La mitocondria saca energía utilizable del alimento.', { k: 3 }],
          ['El ribosoma arma proteínas, uniendo aminoácidos en fila.', { k: 4 }],
          ['Ojo: la mitocondria también tiene un poquito de ADN propio. Casi todo está en el núcleo.', { t: 'casi todo el ADN: en el núcleo' }],
        ], 'Membrana controla, núcleo guarda, mitocondria da energía y ribosoma arma proteínas.'),
        xpHaz('hoja', 'Una célula necesita **dejar entrar** agua. Toca la parte que se encarga.', { modo: 'toca', meta: [2], paras: [['El núcleo'], ['El ribosoma'], ['La membrana'], ['La mitocondria']], pista: 'El agua tiene que atravesar lo que rodea la célula.' }, 'El paso de sustancias lo controla la membrana.')]],
      'Animal y vegetal': [['Paso a paso: de animal a vegetal',
        xpMira('dibujo', 'Vamos a **construir** una célula de hoja agregando piezas a lo que ya conoces.', { dib: vegetal, v: { cit: 1, mem: 1, nuc: 1, mit: 1, rib: 1, par: 0, vac: 0, clo: 0, l: '', t: '' }, alto: 212 }, [
          ['Empieza con lo común: membrana, citoplasma, núcleo y mitocondrias.', { l: 'mem nuc mit', t: 'lo que comparten' }],
          ['Agrega por fuera una pared hecha de celulosa, una fibra firme.', { par: 1, l: 'par mem', t: 'pared' }],
          ['Agrega una vacuola grande: guarda agua y empuja hacia la pared.', { vac: 1, l: 'par vac', t: 'vacuola' }],
          ['Agrega cloroplastos, porque esta célula está en una hoja y recibe luz.', { clo: 1, l: 'par vac clo', t: 'cloroplastos' }],
          ['No le pongas flagelo, que es una cola para nadar, ni otro núcleo: no los necesita.', { t: 'solo lo que le sirve' }],
        ], 'Una célula de hoja = lo común + pared + vacuola grande + cloroplastos.'),
        xpHaz('fichas', 'La vacuola está llena de agua. ¿Qué pasa si la mata se seca?', { slots: fila('vacuola', 'la mata'), fichas: ['pierde agua', 'se marchita', 'crece', 'brilla'], meta: ['pierde agua', 'se marchita'], alto: 96, pista: 'Si la bolsa de agua se vacía, deja de empujar la pared.' }, 'Sin agua la vacuola no empuja la pared y la planta se marchita.')]],
      'La bacteria: sin núcleo': [['Paso a paso: qué tan pequeño es',
        xpMira('dibujo', 'Las células se miden en **micrómetros**, µm: en 1 milímetro caben **1 000**.', { dib: escala, v: { k: 0, t: '' }, alto: 196 }, [
          ['Una célula de hoja mide unas 50 micrómetros de ancho.', { k: 1 }],
          ['Un glóbulo rojo mide unas 7.', { k: 2 }],
          ['Una bacteria típica mide unas 2.', { k: 3 }],
          ['Un virus de la gripa mide cerca de 0.1: veinte veces menos que la bacteria.', { k: 4 }],
          ['Ningún virus es una célula, y para verlos hace falta un microscopio electrónico.', { t: 'virus: no es célula' }],
        ], 'Célula vegetal > glóbulo rojo > bacteria > virus.'),
        xpMira('dibujo', '¿Cuántas cosas pequeñas caben en fila a lo ancho de una grande? Se **divide**.', { dib: enFila(30, 5), v: { n: 0, t: '' }, alto: 170 }, [
          ['Una célula grande mide 30 micrómetros y una bacteria grande, 5.', {}],
          ['Se ponen bacterias una al lado de la otra.', { n: 3 }],
          ['Con tres van 15 micrómetros: falta la mitad.', { n: 3, t: '3 × 5 = 15' }],
          ['Con seis se llena justo el ancho.', { n: 6, t: '30 ÷ 5 = 6' }],
        ], 'Cuántos caben: el ancho grande entre el ancho pequeño, en la misma unidad.'),
        xpHaz('casillas', 'Divide el ancho grande entre el pequeño.', { filas: [{ tex: '$40 \\div 8$', r: '5' }, { tex: '$45 \\div 3$', r: '15' }], fichas: ['5', '15', '32', '48', '8'], pista: 'Piensa cuántas veces cabe el segundo número en el primero.' }, '$40 \\div 8 = 5$ y $45 \\div 3 = 15$.')],
      ['Paso a paso: si una parte falla',
        xpMira('dibujo', 'Si una parte **deja de funcionar**, se detiene justo su tarea. Así se descubre quién hace qué.', { dib: oficios([['sin cloroplastos', 'no hay azúcar de luz', 'fo'], ['sin mitocondrias', 'casi sin energía', 'ff'], ['sin ribosomas', 'no hay proteínas', 'fg'], ['sin vacuola', 'se ablanda', 'fa']], 'falla', 'efecto'), v: { k: 0, t: '' }, alto: 202 }, [
          ['Si fallan los cloroplastos, la célula ya no fabrica azúcar con la luz.', { k: 1 }],
          ['Si fallan las mitocondrias, se queda con muy poca energía utilizable.', { k: 2 }],
          ['Sin ribosomas no se arman proteínas nuevas.', { k: 3 }],
          ['Sin vacuola, la célula de una planta guarda mal el agua y pierde firmeza.', { k: 4 }],
          ['Pregunta siempre: ¿cuál es el efecto? Luego busca quién hacía esa tarea.', { t: 'del efecto a la parte' }],
        ], 'Del efecto que se observa se deduce qué parte dejó de funcionar.'),
        xpHaz('fichas', 'Una célula ya **no controla** lo que entra y otra no fabrica **proteínas**. ¿Qué falló en cada una?', { slots: fila('no controla', 'sin proteínas'), fichas: ['membrana', 'ribosomas', 'vacuola', 'pared'], meta: ['membrana', 'ribosomas'], alto: 96, pista: 'Una es la portería y la otra el armador.' }, 'Falló la membrana en la primera y los ribosomas en la segunda.')]],
      'Más difícil: células que se salen de la regla': [['Errores que quitan puntos',
        xpMira('dibujo', 'Antes del examen, los **cuatro errores** más comunes sobre la célula.', { dib: malBien([['solo plantas: ADN', 'casi todas: ADN'], ['bacteria con núcleo', 'bacteria sin núcleo'], ['plantas sin mitocondrias', 'plantas con ambas'], ['un virus es célula', 'no es una célula']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
          ['Error 1: pensar que solo las plantas tienen ADN.', { f1: 1 }],
          ['Error 2: ponerle núcleo a una bacteria. Su ADN está suelto en el citoplasma.', { f2: 1 }],
          ['Error 3: creer que las plantas no tienen mitocondrias. Tienen cloroplastos y mitocondrias.', { f3: 1 }],
          ['Error 4: llamar célula a un virus: no tiene ribosomas ni se multiplica solo.', { f4: 1 }],
          ['Revisa cada afirmación contra las partes de cada clase de célula.', {}],
        ], 'Bacteria: sin núcleo. Planta: mitocondrias y cloroplastos. Virus: no es célula.'),
        xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [1, 2], paras: [['La bacteria guarda su ADN en el núcleo'], ['Las plantas tienen mitocondrias'], ['La bacteria tiene ribosomas'], ['Los animales tienen pared']], pista: 'Recuerda qué falta en la bacteria y en la célula animal.' }, 'Las plantas tienen mitocondrias y las bacterias, ribosomas.')]],
    },
    practica: {
      'Paso a paso: ponerle nombre a cada parte': ['organelos-rotulos-cruzados'],
      'Paso a paso: cada tarea con su parte': ['organelos-ruta-proteina'],
      'Paso a paso: de animal a vegetal': ['organelos-arma-vegetal'],
      'Paso a paso: qué tan pequeño es': ['organelos-escala-micras'],
      'Paso a paso: si una parte falla': ['organelos-apagon'],
      'Más difícil: células que se salen de la regla': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
  });

  // ============================================================================================= 2 · respiración celular
  xpDetalla('icf-cn-organelos-2', {
    antes: [
      ['Desde cero: ¿por qué comemos y respiramos?',
        xpMira('dibujo', '**Energía** es lo que permite hacer cosas. Tus células la gastan **todo el tiempo**.', { dib: pasos([
          [90, 34, 140, 'moverte', 'fa', 1], [250, 34, 140, 'pensar', 'fa', 2], [90, 82, 140, 'crecer y sanar', 'fa', 3], [250, 82, 140, 'darte calor', 'fa', 3], [170, 140, 200, 'comida + aire', 'fg', 4]],
          [[170, 124, 120, 102, 'lg gr', 5], [170, 124, 220, 102, 'lg gr', 5]]), v: { k: 0, t: '', ty: 180 }, alto: 192 }, [
          ['Cuando caminas, tus músculos gastan energía.', { k: 1 }],
          ['Cuando piensas, tu cerebro también la gasta.', { k: 2 }],
          ['Crecer, curar una herida y mantener el calor cuesta energía.', { k: 3 }],
          ['Esa energía sale de la comida, y para sacarla casi siempre se usa aire.', { k: 4 }],
          ['El proceso que une las dos cosas dentro de cada célula es lo que vas a aprender.', { k: 5 }],
        ], 'Las células gastan energía y la sacan del alimento, casi siempre con oxígeno.'),
        xpHaz('hoja', 'Toca lo que **gasta energía** en el cuerpo.', { modo: 'toca', meta: [0, 1, 3], paras: [['Latir el corazón'], ['Reparar una herida'], ['Una uña ya cortada'], ['Soñar mientras duermes']], pista: 'Piensa en lo que está vivo y trabajando.' }, 'El corazón, la reparación y el cerebro que sueña gastan energía.')],
    ],
    luego: {
      'La respiración celular': [['Paso a paso: armar la reacción',
        xpMira('dibujo', 'Una **reacción** se escribe con lo que **entra** a un lado y lo que **sale** al otro.', { dib: pasos([
          [60, 40, 96, 'glucosa', 'fg', 1], [180, 40, 96, 'oxígeno', 'fa', 2], [60, 128, 96, 'CO₂', 'fc', 3], [180, 128, 96, 'agua', 'fv', 4], [290, 128, 84, 'energía', 'fo', 5]],
          [[120, 66, 120, 100, 'la gr', 3]]), v: { k: 0, t: '', ty: 176 }, alto: 188 }, [
          ['Arriba, lo que la célula gasta. Primero, su azúcar: la glucosa.', { k: 1 }],
          ['Junto a ella, el oxígeno que llega con la sangre.', { k: 2 }],
          ['La flecha quiere decir «se convierte en». Abajo sale dióxido de carbono.', { k: 3 }],
          ['De la misma reacción sale también agua.', { k: 4 }],
          ['Y queda libre energía. Ojo: la luz no participa en la respiración.', { k: 5, t: 'la luz no participa' }],
        ], 'Entra: glucosa y oxígeno. Sale: CO₂, agua y energía.'),
        xpHaz('hoja', 'Toca los **productos** de la respiración.', { modo: 'toca', meta: [1, 3], paras: [['Glucosa'], ['Dióxido de carbono'], ['Oxígeno'], ['Agua']], pista: 'Los productos son lo que queda al final, no lo que se gasta.' }, 'Los productos son CO₂ y agua, además de la energía.')]],
      'La mitocondria y el ATP': [['Paso a paso: la moneda de energía',
        xpMira('dibujo', 'El **ATP** es una molécula pequeña que **entrega energía** cuando la célula la usa y después se vuelve a cargar.', { dib: pasos([
          [80, 44, 130, 'ATP cargado', 'fo', 1, 'tres fosfatos'], [260, 44, 130, 'un trabajo', 'fg', 2, 'moverse, armar'], [170, 134, 150, 'ATP gastado', 'fc', 3, 'quedan dos']],
          [[148, 44, 192, 44, 'lg gr', 2], [250, 70, 214, 110, 'lm', 3], [126, 110, 90, 70, 'la gr', 4]]), v: { k: 0, t: '', ty: 180 }, alto: 192 }, [
          ['Su nombre completo es adenosín trifosfato: lleva tres grupos llamados fosfatos.', { k: 1 }],
          ['Cuando suelta el último fosfato, entrega energía para un trabajo.', { k: 2 }],
          ['Queda una molécula gastada, con dos fosfatos.', { k: 3 }],
          ['La respiración vuelve a pegarle el fosfato usando la energía de la glucosa.', { k: 4, t: 'se recarga una y otra vez' }],
          ['Funciona como una pila recargable que la célula carga y gasta sin parar.', { k: 4, t: 'como una pila recargable' }],
        ], 'ATP: se gasta para trabajar y se recarga con la energía de la respiración.'),
        xpHaz('fichas', 'Pon cómo está la molécula en cada momento.', { slots: fila('antes del trabajo', 'después'), fichas: ['cargada', 'gastada', 'hecha luz'], meta: ['cargada', 'gastada'], alto: 96, pista: 'Antes de trabajar guarda energía; después ya la entregó.' }, 'Antes está cargada; después queda gastada y se vuelve a cargar.')],
      ['Paso a paso: el viaje del oxígeno',
        xpMira('dibujo', 'El oxígeno hace un **viaje** desde el aire hasta el organelo que lo usa.', { dib: pasos([
          [80, 36, 120, 'nariz y boca', 'fa', 1], [260, 36, 120, 'pulmones', 'fa', 2, 'bolsitas de aire'], [260, 112, 120, 'sangre', 'ff', 3, 'glóbulos rojos'], [80, 112, 120, 'célula', 'fo', 4, 'y su mitocondria']],
          [[142, 36, 198, 36, 'la gr', 2], [260, 62, 260, 86, 'la gr', 3], [198, 112, 142, 112, 'lf gr', 4]]), v: { k: 0, t: '', ty: 166 }, alto: 178 }, [
          ['El aire entra por la nariz o la boca.', { k: 1 }],
          ['En los pulmones el oxígeno pasa a la sangre a través de bolsitas muy delgadas.', { k: 2 }],
          ['Los glóbulos rojos lo llevan por todo el cuerpo.', { k: 3 }],
          ['El oxígeno atraviesa la membrana y entra a la célula.', { k: 4 }],
          ['Dentro, la mitocondria lo usa. El CO₂ hace el camino de vuelta.', { t: 'el CO₂ regresa y se exhala' }],
        ], 'Aire, pulmones, sangre, célula y mitocondria; el CO₂ vuelve al revés.'),
        xpHaz('fichas', 'Pon el viaje de **regreso** del CO₂.', { slots: fila('sale de', 'viaja por', 'se exhala por'), fichas: ['célula', 'sangre', 'pulmones', 'estómago'], meta: ['célula', 'sangre', 'pulmones'], alto: 96, pista: 'Es el camino del oxígeno recorrido al contrario.' }, 'Sale de la célula, viaja por la sangre y sale por los pulmones.')],
      ['Paso a paso: quién necesita más',
        xpMira('dibujo', 'Las células que **trabajan más** tienen **más mitocondrias**.', { dib: cuantas, v: { k: 0, t: '' }, alto: 212 }, [
          ['Una célula del músculo se contrae muchas veces: tiene muchas mitocondrias.', { k: 1 }],
          ['Una célula de la piel gasta menos y tiene menos.', { k: 2 }],
          ['El glóbulo rojo maduro no tiene ninguna: ni siquiera gasta el oxígeno que carga.', { k: 3 }],
          ['Antes de decidir, pregunta: ¿cuánto trabaja esta célula y cada cuánto descansa?', { t: 'mide el trabajo' }],
          ['Una que se mueve sin parar necesita muchas; una que casi solo guarda cosas, pocas.', { t: 'guardar gasta poco' }],
        ], 'Más trabajo, más mitocondrias; el glóbulo rojo maduro no tiene.'),
        xpHaz('fichas', 'Un ala de colibrí bate muy rápido. Pon cuántas mitocondrias tienen sus músculos y cuántas una célula de uña muerta.', { slots: fila('ala de colibrí', 'uña muerta'), fichas: ['muchísimas', 'ninguna', 'dos'], meta: ['muchísimas', 'ninguna'], alto: 96, pista: 'Compara el trabajo: lo muerto no gasta nada.' }, 'El músculo del ala, muchísimas; la uña muerta no respira.')]],
      'Más esfuerzo, más respiración': [['Paso a paso: leer el gasto de un corredor',
        xpMira('dibujo', 'Si sabes cuánto se gasta **en un minuto**, puedes saber **qué se estaba haciendo**.', { dib: gasto, v: { k: 0, t: '' }, alto: 194 }, [
          ['Una tabla dice cuánto oxígeno se gasta cada minuto: quieto, 2 porciones.', { k: 1 }],
          ['Barriendo, 4 porciones por minuto.', { k: 2 }],
          ['Bailando, 8 porciones por minuto.', { k: 3 }],
          ['Una persona gastó 40 en 10 minutos: primero se reparte entre los minutos.', { t: '40 ÷ 10 = 4 por minuto' }],
          ['Cuatro por minuto es lo de barrer.', { t: '4 por minuto: barría' }],
        ], 'Divide lo gastado entre los minutos y busca ese valor en la tabla.'),
        xpHaz('fichas', 'Con la misma tabla, alguien gastó **48** en **6** minutos. Pon lo de un minuto y la actividad.', { slots: fila('por minuto', 'actividad'), fichas: ['8', 'bailaba', '42', 'barría', 'estaba quieto'], meta: ['8', 'bailaba'], alto: 96, pista: 'Reparte las porciones entre los minutos.' }, '$48 \\div 6 = 8$: bailaba.')]],
      'Más difícil: contar moléculas': [['Plantas, hongos y sin oxígeno',
        xpMira('dibujo', 'No solo respiran los animales. Y cuando **falta oxígeno**, algunas células **fermentan**.', { dib: pasos([
          [70, 34, 112, 'plantas', 'fo', 1, 'día y noche'], [200, 34, 112, 'hongos', 'fg', 2, 'como la levadura'], [70, 110, 112, 'músculo', 'ff', 4, 'ácido láctico'], [200, 110, 112, 'levadura', 'fg', 5, 'alcohol y CO₂']], []),
          v: { k: 0, t: '', ty: 164 }, alto: 176 }, [
          ['Las plantas respiran todo el día y toda la noche: sus células también gastan energía.', { k: 1 }],
          ['Los hongos, como la levadura, también respiran.', { k: 2 }],
          ['Fermentar es sacar un poco de energía de la glucosa sin usar oxígeno.', { k: 3 }],
          ['En un esfuerzo fuerte, el músculo suma fermentación y produce ácido láctico.', { k: 4 }],
          ['La levadura sin oxígeno produce alcohol y CO₂: el gas infla la masa del pan.', { k: 5 }],
          ['Fermentar rinde mucho menos energía que respirar con oxígeno.', { t: 'con oxígeno rinde mucho más' }],
        ], 'Plantas, animales y hongos respiran; sin oxígeno suficiente, algunas células fermentan.'),
        xpHaz('hoja', 'Pon al margen qué proceso ocurre.', { modo: 'margen', rotulos: ['fermentación', 'respiración con oxígeno'], meta: [1, 0], paras: [['Una mata de cacao por la noche, con aire'], ['Granos de cacao amontonados y sin aire, con levaduras']], pista: 'Mira en cuál de los dos hay oxígeno disponible.' }, 'Con aire respira; sin aire las levaduras fermentan.')],
      ['Errores que quitan puntos',
        xpMira('dibujo', 'Antes del examen, los errores más comunes sobre **respirar**.', { dib: malBien([['respirar = inhalar', 'pasa en las células'], ['planta: solo de noche', 'planta: siempre'], ['sale oxígeno', 'sale CO₂'], ['crea energía', 'la transforma']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
          ['Error 1: confundir inhalar aire con la respiración celular.', { f1: 1 }],
          ['Inhalar trae el oxígeno; la reacción ocurre dentro de cada célula.', {}],
          ['Error 2: creer que las plantas respiran solo de noche.', { f2: 1 }],
          ['Error 3: decir que respirando se produce oxígeno: se gasta, y sale CO₂.', { f3: 1 }],
          ['Error 4: la energía no se crea; estaba guardada en la glucosa y se pasa al ATP.', { f4: 1 }],
        ], 'Respiración celular: en la célula, siempre, gasta oxígeno y suelta CO₂.'),
        xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 3], paras: [['La energía venía guardada en la glucosa'], ['La respiración celular ocurre en los pulmones solamente'], ['Al respirar la célula suelta oxígeno'], ['Una mata respira también al mediodía']], pista: 'Recuerda dónde pasa, cuándo pasa y qué se suelta.' }, 'La energía venía en la glucosa y la planta respira a toda hora.')]],
    },
    practica: {
      'Paso a paso: armar la reacción': ['organelos-entra-sale'],
      'Paso a paso: el viaje del oxígeno': ['organelos-gases-viaje'],
      'Paso a paso: quién necesita más': ['organelos-cuantas-mitos'],
      'Paso a paso: leer el gasto de un corredor': ['organelos-pista-oxigeno'],
      'Más difícil: contar moléculas': ['organelos-regla-seis'],
      'Plantas, hongos y sin oxígeno': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
  });

  // ===================================================================================================== 3 · fotosíntesis
  xpDetalla('icf-cn-organelos-3', {
    antes: [
      ['Desde cero: ¿qué come una planta?',
        xpMira('dibujo', 'Una planta crece sin comer arroz ni carne. ¿De **dónde** saca lo que la hace crecer?', { dib: pasos([
          [90, 40, 150, 'árbol joven', 'fo', 1, 'pesaba 2 kg'], [250, 40, 150, '5 años después', 'fo', 2, 'pesaba 76 kg'], [90, 120, 150, 'la tierra', 'fg', 3, 'casi igual'], [250, 120, 150, 'se le dio', 'fa', 4, 'solo agua']],
          [[168, 40, 172, 40, 'lm', 2]]), v: { k: 0, t: '', ty: 174 }, alto: 186 }, [
          ['Un científico sembró un arbolito de sauce que pesaba unos 2 kilos.', { k: 1 }],
          ['Después de cinco años pesaba más de 70 kilos.', { k: 2 }],
          ['La tierra de la matera casi no había perdido peso.', { k: 3 }],
          ['Él solo la había regado. Pensó que todo venía del agua.', { k: 4 }],
          ['Hoy sabemos que casi toda la materia viene del agua y de un gas del aire.', { t: 'del agua y del aire' }],
        ], 'La planta no come tierra: fabrica su materia con agua y con gas del aire.'),
        xpHaz('hoja', 'Toca de dónde sale **casi toda** la materia de un árbol.', { modo: 'toca', meta: [1, 2], paras: [['De la tierra que se come'], ['Del dióxido de carbono del aire'], ['Del agua que absorbe'], ['De la luz, que es materia']], pista: 'La luz aporta energía, no peso. Piensa en los dos ingredientes materiales.' }, 'La materia viene sobre todo del CO₂ y del agua.')],
    ],
    luego: {
      'La receta de la fotosíntesis': [['Paso a paso: cada entrada por su puerta',
        xpMira('dibujo', 'Cada cosa que la planta toma tiene **su puerta**.', { dib: oficios([['agua', 'por la raíz', 'fa'], ['sales minerales', 'por la raíz', 'fg'], ['CO₂', 'por la hoja', 'fc'], ['luz', 'la capta la hoja', 'fg']], 'qué', 'por dónde'), v: { k: 0, t: '' }, alto: 202 }, [
          ['El agua del suelo entra por los pelitos de la raíz.', { k: 1 }],
          ['Con ella llegan sales minerales: no van en la receta; sirven para hacer proteínas.', { k: 2 }],
          ['El CO₂ del aire entra por los estomas de las hojas.', { k: 3 }],
          ['La luz no es materia: la hoja la capta para usar su energía.', { k: 4 }],
          ['La glucosa no entra: la fabrica la planta. El oxígeno no entra por este proceso: sale.', { t: 'glucosa y oxígeno: salidas' }],
        ], 'Raíz: agua y sales. Hoja: CO₂ y luz.'),
        xpHaz('fichas', 'Si se tapan los estomas de una hoja, pon qué **deja de entrar** por ella y qué **entra por la raíz**.', { slots: fila('ya no entra', 'entra por la raíz'), fichas: ['CO₂', 'agua', 'glucosa'], meta: ['CO₂', 'agua'], alto: 96, pista: 'Los estomas son poros del aire; la raíz sigue en el suelo.' }, 'Sin estomas abiertos no entra CO₂. El agua entra por la raíz, aunque sube más despacio.')]],
      'El cloroplasto y la clorofila': [['Paso a paso: qué células son verdes',
        xpMira('dibujo', 'No todas las células de una planta hacen fotosíntesis: solo las que tienen **cloroplastos**.', { dib: oficios([['hoja', 'sí, muchísimos', 'fo'], ['tallo verde', 'sí', 'fo'], ['raíz', 'no: sin luz', 'fg'], ['semilla seca', 'no está activa', 'fg']], 'parte', '¿fotosíntesis?'), v: { k: 0, t: '' }, alto: 202 }, [
          ['Las hojas son las campeonas: sus células tienen muchos cloroplastos.', { k: 1 }],
          ['Un tallo verde también los tiene.', { k: 2 }],
          ['La raíz crece a oscuras y no es verde: no hace fotosíntesis.', { k: 3 }],
          ['Una semilla guardada vive de sus reservas, sin hacer fotosíntesis.', { k: 4 }],
          ['La pista: si es verde y recibe luz, casi seguro tiene cloroplastos.', { t: 'verde y con luz' }],
        ], 'Fotosíntesis: en las partes verdes que reciben luz.'),
        xpHaz('hoja', 'Toca las partes de un cactus y un nabo que hacen fotosíntesis.', { modo: 'toca', meta: [0, 2], paras: [['El tallo verde del cactus'], ['La raíz blanca del nabo'], ['La hoja verde del nabo'], ['Una raíz del cactus']], pista: 'Busca lo verde que está al sol.' }, 'El tallo del cactus y la hoja del nabo.')]],
      'La luz marca el ritmo': [['Paso a paso: contar burbujas',
        xpMira('dibujo', 'Contar **burbujas** de oxígeno es una forma de medir qué tan rápido va la fotosíntesis.', { dib: vasos, v: { k: 0, d: 0, t: '' }, alto: 212 }, [
          ['En el vaso A se cuentan 22 burbujas por minuto.', { k: 1 }],
          ['En el B, 11.', { k: 2 }],
          ['En el C, apenas 4.', { k: 3 }],
          ['Los vasos son iguales; solo cambió la distancia de la lámpara.', { t: 'una sola variable' }],
          ['Más burbujas: más luz, o sea, la lámpara más cerca.', { d: 1, t: 'más burbujas: más cerca' }],
        ], 'Cuando solo cambia la luz, el vaso con más burbujas es el más iluminado.'),
        xpHaz('fichas', 'Tres vasos dieron 5, 19 y 12 burbujas. Pon la distancia de cada lámpara.', { slots: fila('el de 5', 'el de 19', 'el de 12'), fichas: ['lejos', 'cerca', 'media', 'apagada'], meta: ['lejos', 'cerca', 'media'], alto: 96, pista: 'Ordena las cuentas: la mayor va con la lámpara más cercana.' }, '19 cerca, 12 media y 5 lejos.')]],
      'De día y de noche': [['Paso a paso: las flechas de los gases',
        xpMira('dibujo', 'Dibuja la hoja y apunta los **gases**: depende de si hay **luz**.', { dib: gases, v: { noche: 0, o: 0, c: 0, t: '' }, alto: 176 }, [
          ['Con mucho sol, la fotosíntesis gasta CO₂ más rápido que la respiración lo produce.', { c: 1, t: 'de día: entra CO₂' }],
          ['Por eso, en total, entra CO₂ y sale oxígeno.', { o: 1, t: 'de día: sale oxígeno' }],
          ['Ahora es de noche: la fotosíntesis se apaga.', { noche: 1, o: 0, c: 0, t: 'de noche' }],
          ['Solo queda la respiración, que toma oxígeno.', { noche: 1, o: 1, t: 'entra oxígeno' }],
          ['Y suelta dióxido de carbono.', { noche: 1, o: 1, c: 1, t: 'sale CO₂' }],
        ], 'De día con sol: entra CO₂ y sale O₂. De noche: al revés.'),
        xpHaz('hoja', 'Una planta se mete a un armario cerrado. Toca lo que pasa **en el aire** del armario.', { modo: 'toca', meta: [1, 2], paras: [['Sube el oxígeno'], ['Sube el CO₂'], ['Baja el oxígeno'], ['Nada cambia']], pista: 'A oscuras solo respira: piensa qué gas gasta y cuál suelta.' }, 'A oscuras gasta oxígeno y suelta CO₂.')]],
      'Más difícil: un ciclo con la respiración': [['Qué hace la planta con el azúcar',
        xpMira('dibujo', 'La **glucosa** fabricada no se queda quieta: la planta la usa de **varias formas**.', { dib: pasos([
          [170, 28, 120, 'glucosa', 'fg', 1], [62, 112, 112, 'respiración', 'ff', 2, 'energía'], [170, 112, 100, 'almidón', 'fa', 3, 'reserva'], [282, 112, 108, 'celulosa', 'fo', 4, 'paredes']],
          [[140, 46, 72, 86, 'lg gr', 2], [170, 46, 170, 86, 'lg gr', 3], [200, 46, 272, 86, 'lg gr', 4]]), v: { k: 0, t: '', ty: 166 }, alto: 178 }, [
          ['Primero, la hoja tiene glucosa recién hecha.', { k: 1 }],
          ['Una parte la gasta en respiración para tener energía.', { k: 2 }],
          ['Otra la une en almidón y la guarda, como en la papa o la yuca.', { k: 3 }],
          ['Otra forma celulosa, con la que se construyen las paredes: la madera tiene mucha.', { k: 4 }],
          ['Para fabricar proteínas usa además las sales minerales del suelo.', { t: 'las sales ayudan a construir' }],
        ], 'La glucosa sirve para energía, reserva (almidón) y construcción (celulosa).'),
        xpHaz('fichas', 'Una yuca **guarda** alimento y un tronco **crece** firme. Pon qué molécula forma cada cosa.', { slots: fila('reserva', 'pared'), fichas: ['almidón', 'celulosa', 'oxígeno'], meta: ['almidón', 'celulosa'], alto: 96, pista: 'Una es alimento guardado; la otra, material de construcción.' }, 'La reserva es almidón y las paredes son de celulosa.')],
      ['Errores que quitan puntos',
        xpMira('dibujo', 'Antes del examen, los errores más comunes sobre la **fotosíntesis**.', { dib: malBien([['come tierra', 'fabrica su alimento'], ['no respira', 'respira siempre'], ['la raíz hace azúcar', 'lo hace lo verde'], ['libera CO₂ al sol', 'libera oxígeno']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
          ['Error 1: decir que la planta come tierra.', { f1: 1 }],
          ['Error 2: pensar que una planta que hace fotosíntesis ya no respira.', { f2: 1 }],
          ['Error 3: poner la fotosíntesis en una raíz enterrada.', { f3: 1 }],
          ['Error 4: cambiar los gases: la fotosíntesis gasta CO₂ y libera oxígeno.', { f4: 1 }],
          ['Escribe la receta antes de responder: así no confundes entradas y salidas.', {}],
        ], 'Escribe la receta: CO₂ + agua + luz → glucosa + oxígeno.'),
        xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['La glucosa se fabrica a partir de CO₂ y agua'], ['La planta saca azúcar del suelo'], ['De noche una mata sigue respirando'], ['La luz sale como producto']], pista: 'Revisa qué entra, qué sale y qué pasa de noche.' }, 'La glucosa se hace con CO₂ y agua, y de noche respira.')]],
    },
    practica: {
      'Paso a paso: cada entrada por su puerta': ['organelos-puertas'],
      'Paso a paso: qué células son verdes': ['organelos-donde-azucar'],
      'Paso a paso: contar burbujas': ['organelos-comparacion-justa'],
      'Paso a paso: las flechas de los gases': ['organelos-oxigeno-dia'],
      'Más difícil: un ciclo con la respiración': ['organelos-frasco-equilibrio'],
      'Qué hace la planta con el azúcar': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
  });

  // ================================================================================================== 4 · alimento y enzimas
  xpDetalla('icf-cn-organelos-4', {
    antes: [
      ['Desde cero: ¿qué trae un plato?',
        xpMira('dibujo', 'Un **nutriente** es una sustancia de la comida que el cuerpo **usa**. Mira un almuerzo.', { dib: oficios([['arroz y papa', 'carbohidratos', 'fg'], ['fríjol y pollo', 'proteínas', 'ff'], ['aguacate', 'grasas', 'fa'], ['ensalada', 'vitaminas y fibra', 'fo']], 'alimento', 'aporta sobre todo'), v: { k: 0, t: '' }, alto: 202 }, [
          ['El arroz y la papa aportan sobre todo carbohidratos.', { k: 1 }],
          ['El fríjol y el pollo, mucha proteína.', { k: 2 }],
          ['El aguacate, sobre todo grasas.', { k: 3 }],
          ['La ensalada trae vitaminas, minerales y fibra, que ayuda al intestino.', { k: 4 }],
          ['Casi todo alimento mezcla varios nutrientes, y el agua también cuenta.', { t: 'y no olvides el agua' }],
        ], 'Cada alimento mezcla nutrientes, pero uno suele destacar.'),
        xpHaz('hoja', 'Pon al margen el nutriente que **más** aporta cada uno.', { modo: 'margen', rotulos: ['grasas', 'carbohidratos', 'proteínas'], meta: [1, 2, 0], paras: [['Pan'], ['Garbanzos con atún'], ['Aceite de oliva']], pista: 'Piensa cuál es harina, cuál construye y cuál es aceitoso.' }, 'Pan: carbohidratos. Garbanzos con atún: proteínas. Aceite: grasas.')],
    ],
    luego: {
      'Tres grupos de alimentos': [['Paso a paso: armar las cadenas',
        xpMira('dibujo', 'Cada nutriente grande se arma con **sus propias piezas**.', { dib: oficios([['almidón', 'glucosas', 'fg'], ['proteína', 'aminoácidos', 'ff'], ['grasa', 'glicerol y ácidos', 'fa']], 'molécula grande', 'piezas'), v: { k: 0, t: '' }, alto: 164 }, [
          ['El almidón es una cadena muy larga de glucosas.', { k: 1 }],
          ['Una proteína es una cadena de aminoácidos en un orden preciso.', { k: 2 }],
          ['Una grasa une glicerol, una molécula pequeña de base, con tres ácidos grasos.', { k: 3 }],
          ['Las piezas no se mezclan: en el almidón no hay aminoácidos.', { t: 'cada cadena, su pieza' }],
        ], 'Almidón: glucosas. Proteína: aminoácidos. Grasa: glicerol y ácidos grasos.'),
        xpHaz('fichas', 'Al cortar del todo cada molécula, pon qué piezas aparecen.', { slots: fila('del almidón', 'de la grasa'), fichas: ['glucosas', 'ácidos grasos', 'aminoácidos'], meta: ['glucosas', 'ácidos grasos'], alto: 96, pista: 'Los aminoácidos solo salen de una clase de molécula que aquí no está.' }, 'Del almidón salen glucosas; de la grasa, ácidos grasos y glicerol.')],
      ['Paso a paso: servir un plato',
        xpMira('dibujo', 'Para armar un plato, **suma** lo que aporta cada porción.', { dib: pasos([
          [62, 36, 112, '2 de yuca', 'fg', 1, 'C: 2 × 5 = 10'], [200, 36, 112, '1 de atún', 'ff', 2, 'P: 6'], [62, 110, 112, '1 de maní', 'fa', 3, 'C 1 · P 2 · G 4'], [226, 110, 130, 'total', 'fo', 4, 'C 11 · P 8 · G 4']], []),
          v: { k: 0, t: '', ty: 166 }, alto: 178 }, [
          ['En este juego, una porción de yuca da 5 de carbohidratos: dos dan 10.', { k: 1 }],
          ['Una de atún da 6 de proteína.', { k: 2 }],
          ['Una de maní da 1 de carbohidratos, 2 de proteína y 4 de grasa.', { k: 3 }],
          ['Se suma cada columna por separado: 11, 8 y 4.', { k: 4 }],
          ['Si te piden un total, empieza por el nutriente que solo viene de un alimento.', { t: 'empieza por el más fácil' }],
        ], 'Suma cada nutriente por separado; empieza por el que viene de un solo alimento.'),
        xpHaz('casillas', 'Con esas porciones, calcula los totales de **3 de atún** y **2 de maní**.', { filas: [{ tex: 'Proteína', r: '22' }, { tex: 'Grasa', r: '8' }], fichas: ['22', '8', '18', '12', '4'], pista: 'Atún: 6 de proteína y 0 de grasa. Maní: 2 de proteína y 4 de grasa.' }, '$3 \\cdot 6 + 2 \\cdot 2 = 22$ y $2 \\cdot 4 = 8$.')]],
      'Cortar para absorber': [['Paso a paso: el viaje de una proteína',
        xpMira('dibujo', 'Sigamos una proteína de la carne desde el plato hasta **tu músculo**.', { dib: pasos([
          [62, 36, 112, 'en la boca', 'fa', 1, 'se mastica'], [188, 36, 112, 'estómago', 'ff', 2, 'pepsina corta'], [188, 110, 112, 'intestino', 'fg', 3, 'aminoácidos'], [62, 110, 112, 'sangre', 'ff', 4, 'los lleva'], [292, 110, 80, 'célula', 'fo', 5, 'arma']],
          [[120, 36, 130, 36, 'la gr', 2], [188, 62, 188, 84, 'la gr', 3], [130, 110, 120, 110, 'lf gr', 4]]), v: { k: 0, t: '', ty: 166 }, alto: 178 }, [
          ['En la boca solo se tritura: la proteína sigue entera.', { k: 1 }],
          ['En el estómago, que es ácido, una sustancia llamada pepsina empieza a cortarla.', { k: 2 }],
          ['En el intestino delgado quedan aminoácidos sueltos.', { k: 3 }],
          ['Los aminoácidos atraviesan la pared y viajan por la sangre.', { k: 4 }],
          ['En la célula, los ribosomas los unen en proteínas tuyas.', { k: 5 }],
        ], 'Cortar en el estómago e intestino, absorber y volver a armar en la célula.'),
        xpMira('dibujo', 'Para cortar una cadena se necesitan **tantos cortes como trozos, menos uno**.', { dib: collar, v: { c: 0, t: '' }, alto: 140 }, [
          ['Esta cadena de ocho piezas es un solo trozo.', {}],
          ['Un corte la deja en dos trozos.', { c: 1, t: '1 corte: 2 trozos' }],
          ['Tres cortes bien puestos dan cuatro parejas.', { c: 3, t: '3 cortes: 4 trozos' }],
          ['Siete cortes dejan las ocho piezas sueltas.', { c: 7, t: '7 cortes: 8 piezas' }],
        ], 'Cortes = trozos que quieres − 1.'),
        xpHaz('casillas', 'Calcula los cortes de una cadena.', { filas: [{ tex: 'Cadena de 10 en piezas sueltas', r: '9' }, { tex: 'Cadena de 20 en trozos de 4', r: '4' }], fichas: ['9', '4', '10', '5', '16'], pista: 'Primero cuenta cuántos trozos quedan y luego resta uno.' }, '10 trozos piden 9 cortes; 5 trozos piden 4.')]],
      'Las enzimas y su forma': [['Paso a paso: cada enzima, su molécula',
        xpMira('dibujo', 'Muchas enzimas se llaman por la molécula que cortan y terminan en **-asa**.', { dib: oficios([['amilasa', 'almidón', 'fg'], ['pepsina', 'proteínas', 'ff'], ['lipasa', 'grasas', 'fa'], ['lactasa', 'lactosa', 'fo']], 'enzima', 'corta'), v: { k: 0, t: '' }, alto: 202 }, [
          ['La amilasa, en la saliva, corta almidón. Amilo quiere decir almidón.', { k: 1 }],
          ['La pepsina, del estómago, corta proteínas. Su nombre es una excepción.', { k: 2 }],
          ['La lipasa corta grasas, que son un tipo de lípidos.', { k: 3 }],
          ['La lactasa corta lactosa, el azúcar de la leche.', { k: 4 }],
          ['Cada una encaja solo con su molécula, por la forma de su hueco.', { t: 'forma contra forma' }],
        ], 'Amilasa: almidón. Pepsina: proteína. Lipasa: grasa. Lactasa: lactosa.'),
        xpHaz('fichas', 'Una enzima llamada **sacarasa** y otra **proteasa**. ¿Qué cortará cada una?', { slots: fila('sacarasa', 'proteasa'), fichas: ['sacarosa', 'proteínas', 'grasas', 'agua'], meta: ['sacarosa', 'proteínas'], alto: 96, pista: 'El comienzo del nombre se parece al de la molécula.' }, 'La sacarasa corta sacarosa y la proteasa, proteínas.')]],
      'El calor y la acidez': [['Paso a paso: frío, calor y hervor',
        xpMira('dibujo', 'El frío **frena** una enzima; el calor fuerte la **daña**. No es lo mismo.', { dib: oficios([['en la nevera', 'lenta', 'fa'], ['vuelve a 37 °C', 'normal', 'fo'], ['se hierve', 'pierde la forma', 'ff'], ['se enfría después', 'sigue dañada', 'ff']], 'historia', 'actividad'), v: { k: 0, t: '' }, alto: 202 }, [
          ['En la nevera, las moléculas se mueven poco: la enzima trabaja despacio.', { k: 1 }],
          ['Si vuelve a 37 grados, recupera su ritmo: su forma no cambió.', { k: 2 }],
          ['Al hervir, la proteína se desenrolla y pierde su hueco.', { k: 3 }],
          ['Enfriarla ya no la arregla, como la clara cocida no vuelve a ser líquida.', { k: 4 }],
          ['Por eso la fiebre muy alta es peligrosa: puede afectar tus proteínas.', { t: 'calor fuerte: peligro' }],
        ], 'Frío: se recupera. Hervor: casi nunca se recupera.'),
        xpHaz('hoja', 'Pon al margen cómo queda la enzima al volver a 37 °C.', { modo: 'margen', rotulos: ['trabaja', 'ya no trabaja'], meta: [1, 0], paras: [['Pasó diez minutos en agua hirviendo'], ['Pasó la noche en el congelador']], pista: 'Una de las dos historias daña la forma.' }, 'Hervida no trabaja; la congelada vuelve a trabajar.')],
      ['Paso a paso: la acidez también manda',
        xpMira('dibujo', 'Un medio puede ser **ácido**, **neutro** o **básico**. Se mide con un número llamado **pH**.', { dib: oficios([['pH menor que 7', 'ácido', 'ff'], ['pH igual a 7', 'neutro', 'fc'], ['pH mayor que 7', 'básico', 'fa'], ['estómago: pH 2', 'muy ácido', 'ff']], 'número', 'medio'), v: { k: 0, t: '' }, alto: 202 }, [
          ['Un pH menor que 7 quiere decir ácido, como el jugo de limón.', { k: 1 }],
          ['El 7 es neutro, como el agua pura.', { k: 2 }],
          ['Mayor que 7 es básico, como el agua con bicarbonato.', { k: 3 }],
          ['El estómago es muy ácido, y allí trabaja la pepsina.', { k: 4 }],
          ['La amilasa de la saliva prefiere un medio casi neutro y el ácido la frena.', { t: 'cada enzima, su pH' }],
        ], 'Cada enzima trabaja mejor a cierta temperatura y cierto pH.'),
        xpHaz('fichas', 'La saliva con amilasa llega al estómago. Pon el pH de allí y qué le pasa a la enzima.', { slots: fila('pH', 'amilasa'), fichas: ['muy ácido', 'se frena', 'neutro', 'mejora'], meta: ['muy ácido', 'se frena'], alto: 96, pista: 'Recuerda en qué medio prefiere trabajar la amilasa.' }, 'En el medio muy ácido del estómago la amilasa se frena.')]],
      'Más difícil: leer un experimento': [['Errores que quitan puntos',
        xpMira('dibujo', 'Antes del examen, los errores más comunes sobre **enzimas**.', { dib: malBien([['se gasta al usarse', 'queda igual'], ['corta cualquier cosa', 'corta la suya'], ['hervida: se recupera', 'casi nunca vuelve'], ['grasa de aminoácidos', 'proteína de ellos']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
          ['Error 1: pensar que la enzima se gasta en la reacción.', { f1: 1 }],
          ['Error 2: creer que cualquier enzima corta cualquier molécula.', { f2: 1 }],
          ['Error 3: suponer que una enzima hervida se arregla al enfriar.', { f3: 1 }],
          ['Error 4: confundir las piezas de grasas y proteínas.', { f4: 1 }],
          ['Ante un experimento, mira qué cambió y qué se midió.', {}],
        ], 'La enzima no se gasta, es específica y el calor fuerte la daña.'),
        xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [1, 3], paras: [['La lipasa corta almidón'], ['Una enzima puede actuar muchas veces'], ['Las enzimas se hacen más rápidas al hervir'], ['La proteína se arma con aminoácidos']], pista: 'Revisa la molécula de cada enzima y lo que le hace el calor.' }, 'La enzima actúa muchas veces y las proteínas son de aminoácidos.')]],
    },
    practica: {
      'Paso a paso: armar las cadenas': ['organelos-piezas-cadena'],
      'Paso a paso: servir un plato': ['organelos-sirve-plato'],
      'Paso a paso: el viaje de una proteína': ['organelos-viaje-digestion'],
      'Paso a paso: cada enzima, su molécula': ['organelos-enzima-encaja'],
      'Paso a paso: frío, calor y hervor': ['organelos-tubos-yodo'],
      'Más difícil: leer un experimento': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
  });
}
;
//#archivo js/explora-det-icf-en-palabras.js
// Lecciones muy detalladas del mundo «icf-en-palabras» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien no sabe nada de inglés: la explicación va en español, cada palabra en inglés se presenta con su sentido y cómo suena,
// los ejercicios van intercalados (`practica`) y los ejemplos son distintos de los de los ejercicios. Ningún ejercicio sale
// antes de que sus palabras se hayan enseñado.
{
  const filas = ps => ps.map(p => [].concat(p));
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: filas(paras) },
    momentos.map(([dice, luz = [], nota, tacha]) => [dice, { luz, ...(nota ? { nota } : {}), ...(tacha ? { tacha } : {}) }]), idea);
  const margen = (texto, rotulos, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras: filas(paras), pista }, idea);
  const toca = (texto, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', meta, paras: filas(paras), pista }, idea);
  const mDib = (dib, texto, v, momentos, idea, alto) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);

  // ------------------------------------------------------------------------------------------------ dibujos
  // El reloj de las tomas: v.n pastillas ya puestas, cada v.c horas desde las v.i.
  const tomas = (v, K) => {
    const X = h => 24 + h / 24 * 292;
    let h = K.r(24, 76, 292, 14, 'fc', 7);
    for (let t = 0; t <= 24; t += 4) h += K.l(X(t), 72, X(t), 94, 'lm') + K.t(X(t), 112, t, 's tm');
    for (let k = 0; k < Math.round(v.n); k++) { const x = X(v.i + k * v.c); h += K.l(x, 52, x, 76, 'lm') + K.c(x, 40, 12, k ? 'fg' : 'fo') + K.t(x, 45, k + 1, 's'); }
    return h + K.t(170, 20, v.t || '', 's tm') + K.t(170, 146, v.r || '', 'b ta');
  };
  // El tiquete: v.n renglones llenos.
  const TIQ = [['Day', 'Monday'], ['Leaves', 'quarter past three'], ['Arrives', 'nine o\'clock'], ['Price', 'fifteen thousand'], ['Seat', 'thirty']];
  const boleta = (v, K) => {
    let h = K.r(14, 8, 312, 178, 'fc', 14) + K.t(170, 30, v.t || 'Bus ticket', 'b ta');
    TIQ.forEach(([a, b], i) => { const y = 58 + i * 27; h += K.t(34, y, a, 's tm', 'start') + K.l(120, y + 5, 306, y + 5, 'ls') + (i < v.n ? K.t(212, y, b, 's tg') : ''); });
    return h;
  };
  // La calle de los edificios: v.n edificios ya nombrados.
  const CALLE = [['bank'], ['church'], ['restaurant']];
  const calle = (v, K) => {
    let h = K.l(12, 118, 328, 118, 'lm gr');
    CALLE.forEach(([t], i) => { const x = 28 + i * 102; h += K.r(x, 46 - (i % 2) * 12, 80, 72 + (i % 2) * 12, i < v.n ? 'fa' : 'fc', 6) + K.r(x + 32, 94, 16, 24, 'fc', 2) + K.t(x + 40, 140, i < v.n ? t : '?', 'b'); });
    return h + K.t(170, 18, v.r || '', 's ta');
  };

  // El cielo con termómetro: v.c 0 sol, 1 nubes, 2 lluvia, 3 viento; v.t 0 frío … 3 mucho calor.
  const nube = (K, x, y) => K.c(x - 22, y + 4, 15, 'fz sn') + K.c(x, y - 8, 21, 'fz sn') + K.c(x + 23, y + 4, 15, 'fz sn') + K.r(x - 24, y + 2, 48, 17, 'fz sn', 8);
  const cielo2 = (v, K) => {
    const c = Math.round(v.c), t = Math.max(0, Math.min(3, v.t));
    let h = K.r(12, 8, 248, 132, 'fc', 14);
    if (c === 0) h += K.c(136, 72, 28, 'fG') + [0, 60, 120, 180, 240, 300].map(g => K.l(...K.at(136, 72, 36, g), ...K.at(136, 72, 50, g), 'lg gr')).join('');
    if (c === 1) h += nube(K, 100, 62) + nube(K, 180, 88);
    if (c === 3) h += [46, 74, 102].map((y, i) => K.pl([[40 + i * 14, y], [180, y], [200, y - 10], [186, y - 20]], 'la gr')).join('');
    h += K.r(292, 12, 18, 112, 'fc', 9) + K.r(296, 118 - (t + 1) * 25, 10, (t + 1) * 25, 'fF', 4) + K.c(301, 128, 13, 'fF');
    return h + K.t(170, 168, v.r || '', 'b tg');
  };
  // Un recorrido en cuadras: v.x (columna 0..2) y v.y (fila 0..2) donde va la persona.
  const cuadras = (v, K) => {
    const X = x => 80 + x * 90, Y = y => 170 - y * 66;
    let h = '';
    for (let x = 0; x < 3; x++) h += K.l(X(x), Y(0), X(x), Y(2), 'ls gr');
    for (let y = 0; y < 3; y++) h += K.l(X(0), Y(y), X(2), Y(y), 'ls gr');
    h += K.c(X(1), Y(0), 6, 'fo') + K.c(X(v.x), Y(v.y), 12, 'fg');
    return h + K.t(170, 200, v.r || '', 'b tg') + K.t(X(1) + 18, Y(0) + 4, 'salida', 's tm', 'start');
  };

  // ====================================================================================================== 1 · food
  xpDetalla('icf-en-palabras-1', {
    antes: [
      ['Desde cero: ir de compras',
        mira('Empecemos desde cero. **Hacer mercado** es comprar la comida. Estas son las palabras del lugar.', [['market', 'shop'], ['food', 'week'], ['shopping list']], [
          ['«Market», que suena «márket», es el mercado. «Shop», «shop», es tienda.', [0, 1]],
          ['«Food», «fud», es la comida, y «week», «uik», la semana.', [2, 3]],
          ['«Shopping list», «shóping list», es la lista del mercado.', [4]],
          ['«Today» ya la conoces: es hoy.', []],
          ['Con estas cinco ya sabes dónde, qué y para cuándo.', [0, 2, 4]],
        ], 'market mercado, shop tienda, food comida, week semana, shopping list lista de compras.'),
        mira('Lo que **hace** la gente en el mercado se dice con estos verbos.', [['We need food.'], ['She buys bread.'], ['The list says:', 'two onions.'], ['We do not need', 'sugar.']], [
          ['«Need», «nid», es necesitar: necesitamos comida.', [0]],
          ['«Buy», «bai», es comprar. Con «she» lleva «s»: ella compra pan.', [1]],
          ['«The list says» es: la lista dice. «Says», «ses».', [2, 3]],
          ['«Do not need» es: no necesitamos. «Sugar», «shúgar», es azúcar.', [4, 5]],
          ['«Do not» niega el verbo; lo que viene después no se compra.', [4]],
        ], 'need necesitar, buy comprar, says dice, do not need no necesitar.'),
        mira('Tres palabras para **describir** el mercado y la comida.', [['big', 'busy'], ['fresh', 'sweet'], ['The market is busy.']], [
          ['«Big», «big», es grande, y «busy», «bízi», lleno de gente.', [0, 1]],
          ['«Fresh», «fresh», es fresco: recién cogido.', [2]],
          ['«Sweet», «suit», es dulce, como una fruta madura.', [3]],
          ['«The market is busy»: el mercado está lleno de gente.', [4]],
        ], 'big grande, busy con mucha gente, fresh fresco, sweet dulce.'),
        margen('Pon al margen qué quiere decir cada una.', ['necesitamos', 'la semana', 'comprar'], [1, 2, 0], ['week', 'buy', 'we need'], 'Una es de tiempo y dos son de lo que se hace.', 'Week semana, buy comprar y we need necesitamos.')],
    ],
    luego: {
      'Frutas y verduras': [
        ['Paso a paso: leer una lista',
          mira('Una lista dice **cuántos** y **qué**. Primero va el número y después la cosa.', [['The list:'], ['two mangoes,', 'five onions,'], ['a bottle of water,', 'a bag of beans']], [
            ['Los números ya los viste: one, two, three, four, five.', []],
            ['«Two mangoes» son dos mangos; «five onions», cinco cebollas.', [1, 2]],
            ['«A bottle of», «a bótel ov», es una botella de: agua, leche o jugo.', [3]],
            ['«A bag of», «a bag ov», es una bolsa de: fríjoles, arroz o papas.', [4]],
            ['«A bottle» es una sola botella, aunque tenga mucha agua.', [3]],
            ['Lo que la lista no nombra, no se compra.', [1, 2, 3, 4]],
          ], 'El número va antes de la cosa; a bottle of y a bag of cuentan una botella o una bolsa.'),
          mira('Más cosas para beber y algunas que van en **recipientes**.', [['juice', 'water', 'coffee'], ['orange juice'], ['a cup of tea', 'a glass of water'], ['a box of eggs']], [
            ['«Juice», «yus», es jugo; «water», «uóter», agua; «coffee», «cófi», café.', [0, 1, 2]],
            ['«Orange juice» es jugo de naranja: primero la fruta.', [3]],
            ['«A cup of», una taza de; «tea», «ti», es té.', [4]],
            ['«A glass of», un vaso de. «Glass» suena «glas».', [5]],
            ['«A box of», una caja de: una caja de huevos.', [6]],
          ], 'juice jugo, water agua, coffee café, tea té; cup taza, glass vaso, box caja.'),
          margen('Pon al margen lo que pide cada renglón.', ['un vaso de leche', 'seis zanahorias', 'una bolsa de azúcar'], [1, 2, 0], ['six carrots', 'a bag of sugar', 'a glass of milk'], 'Mira el primer pedazo: número, bolsa o vaso.', 'Seis zanahorias, una bolsa de azúcar y un vaso de leche.'),
          toca('«three oranges and a bottle of juice». Toca **lo que compras**.', [1, 2], ['one orange', 'three oranges', 'a bottle of juice', 'a bag of juice'], 'Revisa el número y el recipiente.', 'Tres naranjas y una botella de jugo.')],
      ],
      'Contar la comida': [
        ['Paso a paso: elegir a, an o some',
          mira('Para escoger **a**, **an** o **some** haz dos preguntas.', [['___ egg', '___ carrot'], ['___ lemons', '___ sugar']], [
            ['Primera pregunta: ¿es una sola cosa o varias?', []],
            ['«Egg» es una y empieza con sonido de vocal: «an egg».', [0], { 0: 'an' }],
            ['«Carrot» es una y empieza con consonante: «a carrot».', [1], { 0: 'a' }],
            ['«Lemons», limones, son varios: «some lemons».', [2], { 1: 'some' }],
            ['«Sugar» no se cuenta: «some sugar», un poco de azúcar.', [3], { 1: 'some' }],
          ], 'Una con vocal: an. Una con consonante: a. Varias o sin contar: some.'),
          mira('Cuidado: a veces la **palabra del medio** decide.', [['a bag of onions'], ['an apple pie'], ['some cheese'], ['a big egg']], [
            ['«A bag of onions»: se cuenta la bolsa, una sola, así que «a».', [0]],
            ['«An apple pie», un pastel de manzana: sigue «apple», vocal, y va «an».', [1]],
            ['«Cheese», queso, no se cuenta: «some cheese».', [2]],
            ['«A big egg»: lo que sigue es «big», que empieza con b: «a».', [3]],
          ], 'Mira la palabra que va justo después de a o an.'),
          margen('Escoge a, an o some para cada una.', ['some', 'an', 'a'], [1, 2, 0], ['___ orange', '___ mango', '___ carrots'], 'Cuenta y escucha el primer sonido.', 'An orange, a mango y some carrots.'),
          toca('Toca las que están **bien** escritas.', [0, 3], ['some water', 'a onion', 'an carrots', 'an egg'], 'Revisa el número y el sonido con que empieza.', '«Some water» y «an egg» están bien.')],
      ],
      'En la tienda: precios': [
        ['Paso a paso: leer un precio',
          mira('En Colombia los precios van en **miles**. En inglés: **thousand**.', [['one thousand', 'six thousand'], ['seven thousand pesos'], ['The bread costs', 'nine thousand pesos.']], [
            ['«Thousand», «záusand», es mil. «One thousand» es mil.', [0]],
            ['El número va antes: «six thousand» es seis mil.', [1]],
            ['«Seven thousand pesos»: siete mil pesos.', [2]],
            ['«Costs», «costs», es cuesta. El pan cuesta nueve mil.', [3, 4]],
            ['Para leer un precio, busca la palabra antes de «thousand».', [1, 2, 4]],
          ], 'thousand es mil; el número de antes dice cuántos miles.'),
          mira('Después se **paga** y se agradece.', [['The mangoes are', 'one thousand pesos.'], ['They are cheap.'], ['He pays.'], ['Thank you!']], [
            ['«Are» va con varios: los mangos valen mil pesos.', [0, 1]],
            ['«They are cheap»: son baratos.', [2]],
            ['«Pay», «péi», es pagar: él paga.', [3]],
            ['«Thank you», «zenk yu», es gracias.', [4]],
            ['«Then», luego, une lo que pasa después: paga y luego da las gracias.', [3, 4]],
          ], 'pay pagar, thank you gracias, are + cosas en plural.'),
          margen('Pon al margen cuánto vale cada cosa.', ['$7 000', '$6 000', '$1 000'], [1, 0, 2], ['The cheese is six thousand pesos.', 'The coffee is seven thousand pesos.', 'The lemon is one thousand pesos.'], 'Busca la palabra del número antes de «thousand».', 'Six es 6, seven es 7 y one es 1 mil.'),
          toca('«The juice is eight thousand pesos.» Toca cuánto vale.', [2], ['$18 000', '$800', '$8 000'], '«Eight» es ocho.', '«Eight thousand» son ocho mil.')],
        ['Paso a paso: pedir en la mesa',
          mira('En un restaurante se **pide** con cortesía.', [['restaurant', 'waiter'], ['table', 'hungry'], ['I would like', 'a salad, please.'], ["I'd like a salad."]], [
            ['«Restaurant» es restaurante y «waiter», «uéiter», mesero.', [0, 1]],
            ['«Table», «téibol», es mesa, y «hungry», con hambre.', [2, 3]],
            ['«I would like», «ai ud laik», es quisiera.', [4, 5]],
            ['Corto: «I\'d like», «aid laik». Es lo mismo.', [6]],
            ['«Please», «plis», es por favor, y va al final.', [5]],
          ], 'restaurant, waiter mesero, table mesa, hungry con hambre; I would like es quisiera.'),
          mira('Antes de pedir, hay que **sentarse**.', [['They sit', 'at a small table.'], ['At home,', 'she helps.'], ['This week']], [
            ['«Sit», «sit», es sentarse: «they sit», ellos se sientan.', [0]],
            ['«A small table», una mesa pequeña: «small», «smol».', [1]],
            ['«At home» es en casa.', [2]],
            ['«Helps», «jelps», ayuda: ella ayuda.', [3]],
            ['«This week», «dis uik», es esta semana.', [4]],
          ], 'sit sentarse, small pequeña, at home en casa, helps ayuda, this week esta semana.'),
          mira('Los **platos** y cómo decir lo que **no** quieres.', [['chicken', 'fish', 'meat'], ['soup', 'salad', 'rice'], ['rice with chicken'], ['No meat,', 'thank you.']], [
            ['«Chicken», «chíken», es pollo; «fish», «fish», pescado; «meat», «mit», carne.', [0, 1, 2]],
            ['«Soup», «sup», sopa; «salad», «sálad», ensalada.', [3, 4, 5]],
            ['«With», «uiz», es con: «rice with chicken», arroz con pollo.', [6]],
            ['«No meat» quiere decir sin carne: no la traigan.', [7, 8]],
            ['«His mother» es la mamá de él; «Andrés and his mother», dos pedidos.', []],
          ], 'chicken pollo, fish pescado, meat carne, soup sopa, salad ensalada, with con, no sin.'),
          margen('«I\'d like meat with potatoes. No soup, thank you.» Pon al margen si se sirve.', ['sí, la pide', 'no la quiere', 'sí, con la carne'], [2, 0, 1], ['potatoes', 'meat', 'soup'], 'La palabra «No» quita una comida; «with» la acompaña.', 'La carne con papas se sirve; la sopa no.'),
          toca('Toca la forma **más cortés** de pedir un té.', [2], [['Tea!'], ['I want tea.'], ["I'd like a cup of tea, please."]], 'Busca «please» y la expresión que quiere decir quisiera.', '«I\'d like…, please» es la forma cortés.')],
      ],
      'Más difícil: dónde se guarda': [
        ['Paso a paso: preguntar al comprar',
          mira('Dos preguntas útiles al comprar: el **precio** y **pedir** algo.', [['How much', 'is', 'the cheese?'], ['How much', 'are', 'the mangoes?']], [
            ['Primero «How much», cuánto.', [0, 3]],
            ['Después el verbo: «is» para una sola cosa.', [1]],
            ['«Are» para varias cosas: los mangos.', [4]],
            ['Al final la cosa por la que preguntas.', [2, 5]],
            ['El orden es siempre: How much, is o are, la cosa.', [0, 1, 2]],
          ], 'How much + is (una) o are (varias) + la cosa.'),
          mira('Para **pedir**: **Can I have…?** quiere decir «¿me da…?».', [['Can I', 'have', 'a bottle of water,', 'please?']], [
            ['«Can I», «ken ai», es ¿puedo?', [0]],
            ['«Have», «jav», aquí es llevar o tomar.', [1]],
            ['Después, lo que quieres: una botella de agua.', [2]],
            ['Al final se pone «please», por favor.', [3]],
            ['Después de «can» el verbo va sin «s»: «have».', [1]],
          ], 'Can I have + lo que quieres + please.'),
          xpHaz('fichas', 'Arma la pregunta del precio de **las zanahorias**.', { slots: [{ x: 62, y: 50, w: 110 }, { x: 160, y: 50, w: 64 }, { x: 268, y: 50, w: 128 }], fichas: ['How much', 'are', 'the carrots?', 'is'], meta: ['How much', 'are', 'the carrots?'], alto: 100, pista: 'Las zanahorias son varias.' }, '«How much are the carrots?»'),
          toca('Toca la petición **bien** armada.', [1], [['I can have a tea?'], ['Can I have a tea, please?'], ['Can I has a tea?']], 'Empieza con «Can I» y el verbo va sin «s».', '«Can I have a tea, please?»')],
        ['Errores comunes',
          mira('Tres errores que se repiten. Mira bien cada **par**.', [['How much', 'How many'], ['an apple', 'a apple'], ['two mango', 'two mangoes']], [
            ['Para el precio se usa «How much», no «How many» (cuántos).', [0], { 0: 'precio: much' }],
            ['Antes de sonido de vocal va «an», no «a».', [2], { 1: 'an' }],
            ['Con dos o más la palabra lleva «s» o «es»: «two mangoes».', [5], { 2: 'plural' }],
            ['«I like» es me gusta; «I would like» es quisiera.', []],
            ['«I do not like carrots»: no me gustan las zanahorias. «Favourite», favorito.', []],
          ], 'How much para precio, an antes de vocal, plural con s; like gustar y would like quisiera.'),
          margen('Pon al margen qué quiere decir.', ['mi favorita', 'no me gusta', 'quisiera'], [2, 0, 1], ['I would like soup.', 'My favourite fruit is the mango.', 'I do not like fish.'], 'Busca «would», «favourite» y «not».', 'Would like quisiera, favourite favorita, do not like no me gusta.')],
      ],
    },
    practica: {
      'Desde cero: la comida': ['en-imagen'],
      'Paso a paso: leer una lista': ['en-parejas', 'en-arma'],
      'Paso a paso: elegir a, an o some': ['en-hueco', 'en-arma'],
      'Paso a paso: leer un precio': ['en-arma'],
      'Paso a paso: pedir en la mesa': ['en-hueco', 'en-arma'],
      'Más difícil: dónde se guarda': ['en-lee'],
      'Paso a paso: preguntar al comprar': ['en-dialogo', 'en-arma'],
      'Errores comunes': ['en-habla'],
    },
    cierre: 'Ya sabes hacer mercado en inglés: listas, cantidades, precios, pedidos y preguntas.',
  });

  // ====================================================================================================== 2 · body
  xpDetalla('icf-en-palabras-2', {
    antes: [
      ['Desde cero: sentirse mal',
        mira('Empecemos desde cero. A veces el cuerpo **no está bien**. Estas palabras lo cuentan.', [['sick', 'healthy'], ['Monday morning'], ['school nurse'], ['busy']], [
          ['«Sick», «sik», es enfermo. Lo contrario es «healthy», «jélzi», sano.', [0, 1]],
          ['«Monday morning» es el lunes por la mañana.', [2]],
          ['«School nurse», la enfermera del colegio. «Nurse», «ners», ya la conoces.', [3]],
          ['«Busy», ocupada: tiene mucho que hacer.', [4]],
          ['«Mrs. Lara» es la señora Lara.', []],
        ], 'sick enfermo, healthy sano, school nurse enfermera del colegio, busy ocupada.'),
        mira('Lo que **pasa** en la enfermería.', [['Many students', 'wait.'], ['They sit', 'on the chairs.'], ['near her door'], ['She asks.', 'He says.']], [
          ['«Many», «méni», es muchos; «wait», «uéit», esperar.', [0, 1]],
          ['«Sit», «sit», es sentarse: se sientan en las sillas.', [2, 3]],
          ['«Near her door», «nir», cerca de su puerta.', [4]],
          ['«Ask», «ask», es preguntar, y «say», decir: ella pregunta, él dice.', [5, 6]],
          ['«Her» es de ella y «his», de él.', [4]],
        ], 'many muchos, wait esperar, sit sentarse, near cerca, ask preguntar, say decir.'),
        mira('La pregunta de la enfermera y las **respuestas** típicas.', [['What is the matter?'], ['I am sick.'], ['I am very hot.'], ['I cannot walk well.', 'because…']], [
          ['«What is the matter?», «uót is de máter», es ¿qué te pasa?', [0]],
          ['«I am sick»: estoy enfermo.', [1]],
          ['«I am very hot»: tengo mucho calor. «Hot» también es caliente.', [2]],
          ['«Cannot walk well»: no puedo caminar bien. «Because», «bicós», es porque.', [3, 4]],
          ['«Comes in» es entra: «Luis comes in», Luis entra.', []],
        ], 'What is the matter? ¿qué te pasa?; hot caliente; cannot no poder; because porque.'),
        margen('Pon al margen qué quiere decir.', ['porque', 'sano', 'esperar'], [2, 0, 1], ['wait', 'because', 'healthy'], 'Una es una acción, otra une dos ideas y otra es lo contrario de enfermo.', 'Wait esperar, because porque y healthy sano.')],
    ],
    luego: {
      'Las partes del cuerpo': [
        ['Paso a paso: nombrar cada parte',
          mira('Del **cuello** a las **manos**, parte por parte.', [['neck', 'shoulder', 'back'], ['arm', 'hand', 'finger'], ['stomach'], ['leg', 'knee', 'foot']], [
            ['«Shoulder», «shóulder», es hombro, y «back», «bak», la espalda.', [1, 2]],
            ['«Finger», «fínguer», es un dedo de la mano.', [5]],
            ['«Knee», «ni», es la rodilla: la «k» no suena.', [8]],
            ['«Arm» y «hand» van juntos: la mano termina el brazo.', [3, 4]],
            ['Abajo: «leg», pierna; «knee», rodilla; «foot», pie.', [7, 8, 9]],
          ], 'neck cuello, shoulder hombro, back espalda, finger dedo, knee rodilla (la k no suena).'),
          mira('Truco: aprende cada parte con **algo que hace**.', [['I see', 'with my eyes.'], ['I hear', 'with my ears.'], ['I write', 'with my hand.'], ['I walk', 'with my legs.']], [
            ['«I see», «ai si», veo: con los ojos, «eyes».', [0, 1]],
            ['«I hear», «ai jir», oigo: con las orejas, «ears».', [2, 3]],
            ['«I write», «ai ráit», escribo: con la mano, «hand».', [4, 5]],
            ['«I walk», camino: con las piernas, «legs».', [6, 7]],
            ['Haz el movimiento y di la palabra en voz alta.', []],
          ], 'Une cada parte con su acción: ver, oír, escribir y caminar.'),
          margen('Pon al margen qué parte es.', ['rodilla', 'hombro', 'dedo'], [1, 2, 0], ['shoulder', 'finger', 'knee'], 'Una dobla la pierna, otra une el brazo y otra está en la mano.', 'Shoulder hombro, finger dedo y knee rodilla.'),
          toca('Toca las partes que **no** están en la pierna.', [1, 3], ['knee', 'neck', 'foot', 'back'], 'Dos de estas quedan arriba de la cintura.', '«Neck», cuello, y «back», espalda, no son de la pierna.')],
      ],
      'Me duele': [
        ['Paso a paso: hurt o hurts',
          mira('Escoger **hurt** o **hurts**: cuenta cuántas partes duelen.', [['My back', '___.'], ['Her legs', '___.'], ['His eye', '___.']], [
            ['«My back» es una espalda: «My back hurts».', [0, 1], { 0: 'hurts' }],
            ['«Her legs», sus piernas, son dos: «Her legs hurt».', [2, 3], { 1: 'hurt' }],
            ['«His eye», un ojo: «His eye hurts».', [4, 5], { 2: 'hurts' }],
            ['«Teeth» y «feet» son plurales, aunque no lleven «s».', []],
            ['Entonces con ellos va «hurt».', []],
          ], 'Una parte: hurts. Varias (también teeth y feet): hurt.'),
          mira('Los **nombres de los males** van con **I have a**.', [['a headache', 'a toothache'], ['a stomach ache'], ['a cough', 'a cold'], ['He has', 'a cold.']], [
            ['«Headache» es dolor de cabeza; «toothache», «túzeik», dolor de muela.', [0, 1]],
            ['«Stomach ache», dolor de estómago. «Ache», «éik», es dolor.', [2]],
            ['«Cough», «cof», es tos; «cold», «cóuld», gripa o resfriado.', [3, 4]],
            ['«Fever», «fíver», es fiebre: también va con «I have a».', []],
            ['Con he o she se dice «has»: «He has a cold».', [5, 6]],
          ], 'I have a headache, a toothache, a cough, a cold o a fever; he y she: has.'),
          margen('Pon al margen qué siente.', ['dolor de muela', 'tos', 'gripa'], [1, 2, 0], ['I have a cough.', 'I have a cold.', 'I have a toothache.'], '«Tooth» es muela o diente.', 'Cough tos, cold gripa y toothache dolor de muela.'),
          toca('Toca la oración correcta: duelen **los dedos**.', [2], [['My finger hurt.'], ['My fingers hurts.'], ['My fingers hurt.']], 'Son varios dedos.', '«My fingers hurt».')],
      ],
      'Quién atiende': [
        ['Paso a paso: ¿a quién voy?',
          mira('Haz una pregunta: ¿son los **dientes**, estoy **enfermo** o quiero **comprar**?', [['teeth', '→ dentist'], ['I am ill.', '→ doctor'], ['I want to buy…', '→ pharmacist']], [
            ['Dientes y muelas van donde el «dentist».', [0, 1]],
            ['Si te sientes mal en todo el cuerpo, va el «doctor».', [2, 3]],
            ['«Ill» es otra palabra para enfermo.', [2]],
            ['«I want to buy» es quiero comprar: va donde el «pharmacist».', [4, 5]],
            ['«Everybody», «évribodi», es todos: la enfermera ayuda a todos.', []],
          ], 'Dientes: dentist. Enfermo: doctor. Comprar remedios: pharmacist.'),
          mira('Los **remedios** que se compran.', [['medicine', 'pill'], ['syrup', 'a box of pills'], ['ice']], [
            ['«Medicine», «médisin», es remedio.', [0]],
            ['«Pill», «pil», es pastilla, y «syrup», «sírop», jarabe.', [1, 2]],
            ['«A box of pills», una caja de pastillas.', [3]],
            ['«Ice», «áis», es hielo: baja la hinchazón de un golpe.', [4]],
            ['«Help», ayudar, «give», dar y «put», poner: lo que hace la enfermera.', []],
          ], 'medicine remedio, pill pastilla, syrup jarabe, ice hielo.'),
          margen('Pon al margen a quién vas.', ['pharmacist', 'dentist', 'doctor'], [1, 2, 0], ['My teeth are bad.', 'I feel very ill.', 'I need to buy pills.'], 'Dientes, todo el cuerpo o comprar.', 'Dientes: dentist; mal: doctor; comprar: pharmacist.'),
          toca('Toca lo que se **toma con cuchara**.', [1], ['pill', 'syrup', 'ice'], 'Es un líquido para la tos.', '«Syrup», jarabe.')],
        ['Paso a paso: la receta y la hora',
          mira('La receta dice **cada cuánto** se toma el remedio.', [['Take one pill', 'every three hours.'], ['once a day'], ['twice a day'], ['after lunch', 'before dinner']], [
            ['«Take» es toma; «every», «évri», es cada: cada tres horas.', [0, 1]],
            ['«Once», «uáns», es una vez: una vez al día.', [2]],
            ['«Twice», «tuáis», dos veces.', [3]],
            ['«After», «áfter», después; «before», «bifór», antes.', [4, 5]],
            ['Tres veces es «three times».', []],
          ], 'every cada; once una vez, twice dos veces; after después, before antes.'),
          mDib(tomas, 'Se **cuenta** desde la primera toma, sumando el mismo número de horas.', { n: 0, i: 8, c: 4, t: '', r: '' }, [
            ['«Every four hours», cada cuatro horas, empezando a las 8:00.', { t: 'every four hours', n: 0 }],
            ['La primera pastilla es a las 8:00.', { n: 1, r: '8:00' }],
            ['Cuatro horas más: 12:00.', { n: 2, r: '8:00 + 4 = 12:00' }],
            ['Se suman otras cuatro horas y salen las 16:00.', { n: 3, r: '12:00 + 4 = 16:00' }],
            ['Para saber la siguiente, suma las horas otra vez.', { r: '8:00 · 12:00 · 16:00' }],
          ], 'Suma el número de horas desde cada toma para hallar la siguiente.', 160),
          mira('Otras palabras de la receta del médico.', [['Tomorrow', 'sees'], ['first pill', 'rest'], ['Drink water.'], ['in bed', 'breakfast and dinner']], [
            ['«Tomorrow», «tumórou», es mañana (el día que sigue).', [0]],
            ['«The doctor sees Luis»: el médico atiende a Luis.', [1]],
            ['«First», primera; «rest», descansar.', [2, 3]],
            ['«Drink», tomar un líquido: «Drink water».', [4]],
            ['«In bed», en cama; «breakfast», desayuno, y «dinner», comida de la noche.', [5, 6]],
          ], 'tomorrow mañana, sees atiende, rest descansar, drink tomar, breakfast desayuno, dinner cena.'),
          margen('Pon al margen cuántas veces.', ['2 veces al día', '3 veces al día', '1 vez al día'], [2, 0, 1], ['Take it once a day.', 'Take it twice a day.', 'Take it three times a day.'], 'Once, twice y three times.', 'Once 1, twice 2 y three times 3.')],
      ],
      'Más difícil: las órdenes del cuerpo': [
        ['Paso a paso: obedecer una orden',
          mira('Tres verbos de **movimiento** y los dos **lados**.', [['raise', 'bend', 'put'], ['left', 'right'], ['Raise your left hand.']], [
            ['«Raise», «réis», es levantar.', [0]],
            ['«Bend», «bend», es doblar.', [1]],
            ['«Put», poner: «put your hand on your back».', [2]],
            ['«Left», «left», izquierda, y «right», «ráit», derecha.', [3, 4]],
            ['«Raise your left hand»: levanta tu mano izquierda.', [5]],
          ], 'raise levanta, bend dobla, put pon; left izquierda, right derecha.'),
          mira('Lee la orden en **tres pasos**: verbo, lado y parte.', [['Put', 'your right', 'hand', 'on your stomach.']], [
            ['Primero el verbo: «Put», pon.', [0]],
            ['Luego el lado: «your right», tu derecha.', [1]],
            ['Después la parte: «hand», mano.', [2]],
            ['Y dónde: «on your stomach», sobre el estómago.', [3]],
            ['Junto: pon tu mano derecha en el estómago.', [0, 1, 2, 3]],
          ], 'Verbo, lado, parte y lugar: así se lee una orden.'),
          mira('En el gimnasio, la orden se da al **grupo** y después se lavan las manos.', [['gym', 'other students'], ['The teacher says:'], ['Then', 'they wash', 'their hands.']], [
            ['«Gym», «yim», es el gimnasio; «other», «áder», los otros.', [0, 1]],
            ['«The teacher says»: el profesor dice.', [2]],
            ['«Then», luego; «wash», «uósh», lavar.', [3, 4]],
            ['«Their hands», las manos de ellos.', [5]],
            ['«Some water» es un poco de agua: «drink some water».', []],
          ], 'gym gimnasio, other otros, wash lavar, their de ellos.'),
          margen('Pon al margen qué pide cada orden.', ['dobla el brazo derecho', 'levanta el pie izquierdo', 'toca tu espalda'], [1, 0, 2], ['Raise your left foot.', 'Bend your right arm.', 'Touch your back.'], 'Mira el verbo y luego el lado.', 'Raise levanta, bend dobla y touch toca.'),
          toca('Toca la orden: **dobla la rodilla derecha**.', [1], [['Raise your right knee.'], ['Bend your right knee.'], ['Bend your left arm.']], 'Doblar es «bend»; derecha, «right».', '«Bend your right knee».')],
        ['Errores comunes',
          mira('Tres confusiones muy comunes. Compara cada **par**.', [['left', 'right'], ['hand', 'head'], ['tooth', 'teeth']], [
            ['«Left» es izquierda y «right», derecha. Míralas bien antes de moverte.', [0, 1]],
            ['«Hand» es mano y «head», cabeza: se parecen pero no son iguales.', [2, 3]],
            ['Un diente es «tooth»; varios, «teeth».', [4, 5]],
            ['En inglés se dice «my», «your» o «his» antes de la parte.', []],
            ['No digas «The head hurts me»: di «My head hurts».', []],
          ], 'left/right, hand/head, tooth/teeth: míralas con cuidado.'),
          margen('Pon al margen qué es cada palabra.', ['cabeza', 'dientes', 'mano'], [2, 0, 1], ['hand', 'head', 'teeth'], 'Dos se parecen: mira las letras del medio.', 'Hand mano, head cabeza y teeth dientes.')],
      ],
    },
    practica: {
      'Las partes del cuerpo': ['en-parejas'],
      'Paso a paso: nombrar cada parte': ['en-parejas'],
      'Me duele': ['en-arma'],
      'Paso a paso: hurt o hurts': ['en-hueco', 'en-arma'],
      'Quién atiende': ['en-dialogo'],
      'Paso a paso: ¿a quién voy?': ['en-arma'],
      'Paso a paso: la receta y la hora': ['en-hueco', 'en-lee'],
      'Más difícil: las órdenes del cuerpo': ['en-arma'],
      'Paso a paso: obedecer una orden': ['en-arma'],
      'Errores comunes': ['en-habla'],
    },
    cierre: 'Ya puedes decir qué te duele, buscar ayuda, leer una receta y seguir órdenes.',
  });

  // ====================================================================================================== 3 · clothes
  xpDetalla('icf-en-palabras-3', {
    antes: [
      ['Desde cero: el cielo y la ropa',
        mira('Empecemos desde cero. La ropa depende del **clima**: del calor o del frío.', [['It is hot.'], ['It is cold.'], ['The weather', 'is different.'], ['trip']], [
          ['«It is hot», «it is jot»: hace calor.', [0]],
          ['«It is cold», «cóuld»: hace frío.', [1]],
          ['«Weather», «uéder», es el clima; «different», diferente.', [2, 3]],
          ['«Trip», «trip», es un viaje corto o paseo.', [4]],
          ['Cuando viajas a otra ciudad, el clima cambia y la ropa también.', [4]],
        ], 'hot calor, cold frío, weather clima, different diferente, trip viaje.'),
        mira('Estas palabras cuentan un **viaje**.', [['My family', 'is on a trip.'], ['On Friday', 'we are in Neiva.'], ['because', 'I need']], [
          ['«My family», mi familia; «is on a trip», está de viaje.', [0, 1]],
          ['«On Friday», el viernes, estamos en Neiva.', [2, 3]],
          ['«We» ya lo viste: es nosotros.', [3]],
          ['«Because», porque, da la razón.', [4]],
          ['«I need», necesito: lo que hace falta llevar.', [5]],
        ], 'family familia, because porque, I need necesito, on + día.'),
        toca('Toca la frase que dice que hace **frío**.', [1], [['It is hot.'], ['It is cold.'], ['It is a trip.']], 'La palabra del frío empieza con «c».', '«It is cold».')],
    ],
    luego: {
      'La ropa': [
        ['Paso a paso: vestir a alguien',
          mira('Cada prenda va en una **parte** del cuerpo.', [['head:', 'cap, hat'], ['top:', 'shirt, sweater'], ['legs:', 'trousers, skirt'], ['feet:', 'socks, shoes']], [
            ['En la cabeza: «cap», gorra, o «hat», «jat», sombrero.', [0, 1]],
            ['Arriba: camiseta, camisa, saco o chaqueta.', [2, 3]],
            ['En las piernas: pantalón, pantaloneta o falda.', [4, 5]],
            ['En los pies: medias, zapatos, botas o sandalias.', [6, 7]],
            ['«Sandals», «sándals», son sandalias; «dress», «dres», un vestido.', []],
          ], 'Cabeza: cap, hat. Arriba: shirt, sweater. Piernas: trousers, skirt. Pies: shoes, sandals.'),
          mira('Algunas prendas del **frío** y de la **lluvia**.', [['gloves', 'scarf'], ['raincoat', 'umbrella'], ['sunglasses', 'swimsuit']], [
            ['«Gloves», «glavs», son guantes, y «scarf», «scarf», bufanda.', [0, 1]],
            ['«Raincoat», «réinkout», impermeable; «umbrella», «ambréla», paraguas.', [2, 3]],
            ['«Sunglasses», gafas de sol, y «swimsuit», «suímsut», vestido de baño.', [4, 5]],
            ['«Rain» es lluvia y «coat» abrigo: abrigo para la lluvia.', [2]],
          ], 'gloves guantes, scarf bufanda, raincoat impermeable, umbrella paraguas, sunglasses gafas de sol.'),
          margen('Pon al margen dónde se pone.', ['en las manos', 'en los pies', 'en el cuello'], [1, 2, 0], ['boots', 'scarf', 'gloves'], 'Una es para los dedos, otra para caminar y otra para el cuello.', 'Boots pies, scarf cuello y gloves manos.'),
          mira('Algunas prendas van en **pareja** y siempre se escriben en plural.', [['shoes', 'socks', 'boots'], ['gloves', 'sunglasses'], ['two pairs of socks'], ['trousers', 'shorts']], [
            ['«Shoes», «socks» y «boots» llegan de a dos: llevan «s».', [0, 1, 2]],
            ['«Gloves» y «sunglasses» también.', [3, 4]],
            ['Para contar parejas se usa «pairs of», «pérs ov», pares de.', [5]],
            ['«Two pairs of socks» son dos pares de medias.', [5]],
            ['«Trousers» y «shorts» son una sola prenda, pero se dicen en plural.', [6, 7]],
          ], 'Zapatos, medias y guantes van en pares; trousers y shorts se dicen en plural.'),
          toca('Toca las prendas de las **piernas**.', [0, 2], ['skirt', 'hat', 'trousers', 'scarf'], 'Van de la cintura hacia abajo.', 'Skirt y trousers van en las piernas.')],
      ],
      'Los colores': [
        ['Paso a paso: color y prenda',
          mira('Para entender un pedido, primero la **prenda** y después su **color**.', [['a grey skirt'], ['red boots'], ['a blue sweater'], ['a long dress']], [
            ['«A grey skirt»: la cosa es falda; el color, gris.', [0]],
            ['«Red boots»: botas rojas. Con plural no lleva «a».', [1]],
            ['«A blue sweater»: un saco azul.', [2]],
            ['«A long dress»: un vestido largo; «long», largo, va igual que un color.', [3]],
            ['La última palabra es la cosa; las de antes la describen.', [0, 1, 2, 3]],
          ], 'La cosa va al final: primero color o forma, después la prenda.'),
          mira('Con «she» o «he», también se usa **takes**: lleva consigo.', [['She takes', 'a white scarf.'], ['He takes', 'a black umbrella.'], ['the jacket']], [
            ['«Takes», «téiks», es lleva: ella lleva consigo.', [0]],
            ['«A white scarf» es una bufanda blanca.', [1]],
            ['«He takes a black umbrella»: él lleva un paraguas negro.', [2, 3]],
            ['«The» es el o la: «the jacket», la chaqueta.', [4]],
          ], 'takes quiere decir lleva consigo: el color va antes de la cosa.'),
          mira('A veces hay **varias** prendas en una sola oración.', [['She wears', 'a white shirt,', 'pink shorts', 'and brown shoes.']], [
            ['«She wears»: ella lleva puesto. Con «she», «wears» con «s».', [0]],
            ['«A white shirt» es una camisa blanca.', [1]],
            ['«Pink shorts» es una pantaloneta rosada.', [2]],
            ['«And», y, antes del último: zapatos café.', [3]],
            ['Cada color pertenece solo a la prenda que sigue.', [1, 2, 3]],
          ], 'Cada color describe solo la prenda que viene justo después.'),
          margen('¿De qué color es cada prenda? «a black hat, green socks and a yellow jacket»', ['amarilla', 'negro', 'verdes'], [1, 2, 0], ['the hat', 'the socks', 'the jacket'], 'El color está justo antes de la prenda.', 'Hat negro, socks verdes y jacket amarilla.'),
          xpHaz('fichas', 'Arma: **unos zapatos negros**.', { slots: [{ x: 110, y: 50, w: 110 }, { x: 230, y: 50, w: 110 }], fichas: ['black', 'shoes', 'brown'], meta: ['black', 'shoes'], alto: 100, pista: 'Primero va el color.' }, '«Black shoes»: color y después cosa.')],
      ],
      'El clima': [
        ['Paso a paso: leer el clima',
          mira('Dos palabras juntas: cómo se **siente** y qué pasa en el **cielo**.', [['warm', 'cool'], ['It is warm', 'and cloudy.'], ['It is cool', 'and windy.']], [
            ['«Warm», «uorm», tibio o cálido; «cool», «cul», fresco.', [0, 1]],
            ['«It is warm and cloudy»: está cálido y nublado.', [2, 3]],
            ['La primera palabra habla del aire; la segunda, del cielo.', [2, 3]],
            ['«It is cool and windy»: está fresco y ventoso.', [4, 5]],
            ['«And», y, une las dos.', [3, 5]],
          ], 'warm cálido, cool fresco; la frase dice temperatura y cielo.'),
          mDib(cielo2, 'La misma frase se puede **ver** en un dibujo.', { c: 0, t: 0, r: '' }, [
            ['«Warm and sunny»: calor suave y sol.', { c: 0, t: 2, r: 'warm and sunny' }],
            ['«Cool and cloudy»: fresco y con nubes.', { c: 1, t: 1, r: 'cool and cloudy' }],
            ['«Hot and windy»: mucho calor y viento.', { c: 3, t: 3, r: 'hot and windy' }],
            ['El termómetro sube con «hot» y baja con «cold».', { c: 1, t: 1, r: 'cold < cool < warm < hot' }],
          ], 'De menos a más calor: cold, cool, warm, hot.', 180),
          margen('Pon al margen qué clima es.', ['frío y con viento', 'cálido y con sol', 'fresco y con nubes'], [1, 2, 0], ['It is warm and sunny.', 'It is cool and cloudy.', 'It is cold and windy.'], 'Mira las dos palabras de cada frase.', 'Warm cálido, cool fresco y cold frío.'),
          toca('Toca la palabra **más caliente**.', [3], ['cold', 'cool', 'warm', 'hot'], 'Ordénalas de frío a calor.', '«Hot» es la más caliente.')],
        ['Paso a paso: empacar la maleta',
          mira('**Pack** es empacar: meter la ropa en la **maleta**.', [['suitcase', 'small', 'full'], ['I pack', 'my scarf.'], ['I do not pack', 'my skirt,'], ['because', 'it is big.']], [
            ['«Suitcase», «sútkeis», maleta; «small», pequeña; «full», llena.', [0, 1, 2]],
            ['«I pack my scarf»: empaco mi bufanda.', [3, 4]],
            ['«I do not pack my skirt»: no empaco mi falda.', [5, 6]],
            ['Lo que va después de «do not pack» se queda en casa.', [5, 6]],
            ['«Two pairs of», dos pares de: «two pairs of gloves».', []],
          ], 'pack empacar, suitcase maleta, small pequeña, full llena; do not pack no empaco.'),
          mira('Una lista larga con **comas** y «**or**».', [['I pack', 'a hat, gloves and a scarf.'], ['I do not pack', 'my shorts', 'or my sandals.']], [
            ['Las comas separan las cosas que sí van.', [0, 1]],
            ['«And» agrega la última.', [1]],
            ['Con «do not», la «or» suma otra cosa que tampoco va.', [2, 4]],
            ['Ni pantaloneta ni sandalias se empacan.', [3, 4]],
          ], 'Con do not, or quiere decir que tampoco va esa otra cosa.'),
          margen('«I pack my boots. I do not pack my cap.» ¿Dónde va cada cosa?', ['en casa', 'en la maleta'], [1, 0], ['boots', 'cap'], 'Busca «do not» antes de cada una.', 'Las botas van; la gorra se queda.')],
      ],
      'Más difícil: vestirse paso a paso': [
        ['Paso a paso: las preguntas y órdenes',
          mira('Así se **pregunta** por el clima y así se **manda** a vestirse.', [['What is', 'the weather like?'], ['It is', 'rainy.'], ['Put on', 'your raincoat.'], ['Do not take off', 'your gloves.']], [
            ['«What is the weather like?»: ¿cómo está el clima?', [0, 1]],
            ['La respuesta: «It is rainy».', [2, 3]],
            ['«Put on your raincoat»: ponte el impermeable.', [4, 5]],
            ['«Do not take off your gloves»: no te quites los guantes.', [6, 7]],
            ['«Mum», mamá, y «airport», «érport», aeropuerto.', []],
          ], 'What is the weather like? pregunta el clima; put on ponte; do not take off no te quites.'),
          mira('Verbos de la mañana: **gets dressed** y **puts on**.', [['My sister', 'gets dressed', 'quickly.'], ['She puts on', 'her skirt.'], ['little', 'slowly']], [
            ['«Gets dressed»: se viste. Con ella o él lleva «s».', [0, 1, 2]],
            ['«Puts on her skirt»: se pone la falda.', [3, 4]],
            ['«Little», pequeño o menor: «little brother».', [5]],
            ['«Slowly», «slóuli», despacio; «quickly», rápido.', [6, 2]],
            ['«Your town», tu pueblo; «here», aquí.', []],
          ], 'gets dressed se viste, puts on se pone, little pequeño, slowly despacio.'),
          margen('Pon al margen qué quiere decir.', ['ponte los zapatos', 'no te quites el saco', '¿cómo está el clima?'], [2, 1, 0], ['What is the weather like?', 'Do not take off your sweater.', 'Put on your shoes.'], 'Mira cuál es pregunta y cuál lleva «Do not».', 'Pregunta por el clima, prohíbe quitar y pide ponerse.')],
        ['Errores comunes',
          mira('Tres errores que se repiten con la ropa.', [['a shirt blue', 'a blue shirt'], ['a trousers', 'trousers'], ['I wear', 'She wears']], [
            ['El color va antes: «a blue shirt».', [1], { 0: 'bien' }],
            ['«Trousers» ya es plural: sin «a».', [3], { 1: 'bien' }],
            ['Con «I», «wear»; con «she», «wears».', [4, 5]],
            ['«It is» sirve para el clima: «It is sunny», no «Is sunny».', []],
          ], 'Color antes de la cosa; trousers sin a; she wears con s.'),
          toca('Toca la frase **bien** escrita.', [2], [['She wear a dress.'], ['She wears a dress green.'], ['She wears a green dress.']], 'Revisa la «s» y el orden del color.', '«She wears a green dress».')],
      ],
    },
    practica: {
      'La ropa': ['en-parejas'],
      'Los colores': ['en-arma'],
      'Paso a paso: color y prenda': ['en-arma'],
      'El clima': ['en-imagen'],
      'Paso a paso: leer el clima': ['en-hueco', 'en-arma'],
      'Paso a paso: empacar la maleta': ['en-dialogo'],
      'Más difícil: vestirse paso a paso': ['en-hueco'],
      'Paso a paso: las preguntas y órdenes': ['en-arma', 'en-arma'],
      'Errores comunes': ['en-lee', 'en-habla'],
    },
    cierre: 'Ya puedes nombrar la ropa y los colores, hablar del clima y vestirte en orden.',
  });

  // ====================================================================================================== 4 · town
  xpDetalla('icf-en-palabras-4', {
    antes: [
      ['Desde cero: salir de la casa',
        mira('Empecemos desde cero. Salir al **pueblo** trae palabras nuevas.', [['Welcome!'], ['visit'], ['holiday'], ['to find', 'To find the bank…']], [
          ['«Welcome», «uélcom», es bienvenidos.', [0]],
          ['«Visit», «vísit», visitar: ir a conocer.', [1]],
          ['«Holiday», «jólidei», vacaciones o día de fiesta.', [2]],
          ['«To find» es para encontrar: «To find the bank», para encontrar el banco.', [3, 4]],
          ['«On holiday», de vacaciones.', [2]],
        ], 'welcome bienvenidos, visit visitar, holiday vacaciones, to find para encontrar.'),
        mira('Para contar y **ordenar** cosas en la calle.', [['four places'], ['first', 'second'], ['next', 'on the left'], ['weekend', 'fun']], [
          ['«Places», «pléises», son lugares.', [0]],
          ['«First», primero; «second», «sécond», segundo.', [1, 2]],
          ['«Next», siguiente; «on the left», a la izquierda.', [3, 4]],
          ['«Weekend», «uíkend», fin de semana, y «fun», «fan», divertido.', [5, 6]],
          ['«Today», hoy, ya la conoces.', []],
        ], 'places lugares, first primero, second segundo, next siguiente, weekend fin de semana, fun divertido.'),
        toca('Toca la palabra que quiere decir **fin de semana**.', [2], ['holiday', 'place', 'weekend'], 'Tiene la palabra «week».', '«Weekend» es fin de semana.')],
    ],
    luego: {
      'Los lugares del pueblo': [
        ['Paso a paso: quién está al lado',
          mira('Los lugares se **ubican** con tres expresiones.', [['next to'], ['between'], ['opposite'], ['The park is', 'next to the bank.']], [
            ['«Next to», «nekst tu», es al lado de.', [0]],
            ['«Between», «bituín», es entre: en medio de dos.', [1]],
            ['«Opposite», «óposit», al frente.', [2]],
            ['«The park is next to the bank»: el parque está al lado del banco.', [3, 4]],
            ['«On the square», en la plaza.', []],
          ], 'next to al lado de, between entre, opposite al frente, on the square en la plaza.'),
          mDib(calle, 'Para saber el orden de una calle, **empieza por el primero**.', { n: 0, r: '' }, [
            ['«The bank is the first building on the left»: el primero es el banco.', { n: 1, r: 'first building: el primer edificio' }],
            ['«The church is next to the bank»: sigue la iglesia.', { n: 2, r: 'next to: al lado' }],
            ['El restaurante queda al otro lado de la iglesia.', { n: 3 }],
            ['Entonces la iglesia está «between» el banco y el restaurante.', { r: 'between: en medio' }],
          ], 'Pon primero el que da la posición y luego los que se ubican respecto a él.', 156),
          mira('Cómo leer una oración de **lugar**: qué se ubica, la expresión y la referencia.', [['The church', 'is', 'opposite', 'the bank.'], ['The cinema', 'is', 'next to', 'the park.']], [
            ['Primero, lo que quieres ubicar: «The church», la iglesia.', [0]],
            ['Luego «is», que aquí quiere decir está o queda.', [1]],
            ['Después la expresión de lugar: «opposite», al frente de.', [2]],
            ['Al final, el sitio que sirve de guía: «the bank», el banco.', [3]],
            ['Igual con «The cinema is next to the park»: el cine queda junto al parque.', [4, 5, 6, 7]],
          ], 'Qué se ubica + is + expresión de lugar + referencia.'),
          mira('Dos lugares más que ya conoces: **bakery** y **drugstore**.', [['bakery', 'drugstore'], ['cinema', 'library'], ['Green Street']], [
            ['«Bakery», «béikeri», panadería; «drugstore», droguería.', [0, 1]],
            ['«Cinema», cine, y «library», biblioteca.', [2, 3]],
            ['«Green Street» es el nombre de una calle: calle Verde.', [4]],
            ['«Building» es edificio: «the first building», el primer edificio.', []],
          ], 'bakery panadería, drugstore droguería, cinema cine, library biblioteca.'),
          margen('«The museum is between the park and the square.» ¿Quién es quién?', ['en medio', 'a un lado', 'al otro lado'], [1, 0, 2], ['the park', 'the museum', 'the square'], '«Between» marca al que queda en medio.', 'El museo queda en medio del parque y la plaza.')],
      ],
      'Cómo llegar': [
        ['Paso a paso: seguir un recorrido',
          mira('Un recorrido tiene **pasos**. Lee uno a la vez.', [['Start at', 'the school.'], ['Pass', 'the first corner.'], ['At the second corner,'], ['Walk to', 'the next corner.']], [
            ['«Start at the school»: empieza en el colegio.', [0, 1]],
            ['«Pass», «pas», es pasar de largo: no gires ahí.', [2, 3]],
            ['«At the second corner»: en la segunda esquina.', [4]],
            ['«Walk to the next corner»: camina hasta la esquina siguiente.', [5, 6]],
            ['«Bus station», «bas stéishon», el terminal de buses.', []],
          ], 'start empieza, pass pasa de largo, at en, walk camina, next la siguiente.'),
          mDib(cuadras, 'Sigue este ejemplo **paso a paso** en el mapa.', { x: 1, y: 0, r: '' }, [
            ['«Go straight on»: avanza hasta la primera esquina.', { y: 1, r: 'first corner' }],
            ['«Turn right»: en esa esquina, a la derecha.', { x: 2, r: 'turn right' }],
            ['«Turn left» y camina: ahora subes otra cuadra.', { y: 2, r: 'turn left' }],
            ['Cada instrucción te mueve una vez.', { r: 'una orden, un movimiento' }],
          ], 'Haz una instrucción a la vez y mira hacia dónde vas.', 210),
          mira('Cuidado con la derecha y la izquierda al **subir** por el mapa.', [['go up ↑'], ['left ←'], ['right →']], [
            ['Si caminas hacia arriba, tu izquierda es la del mapa.', [0, 1]],
            ['Y tu derecha es la derecha del mapa.', [2]],
            ['Gira primero en tu mente y después mueve al viajero.', []],
            ['«The museum is there»: el museo está ahí, donde terminas.', []],
          ], 'Subiendo por el mapa, left es la izquierda y right la derecha de la pantalla.'),
          mira('Las mismas órdenes en una **conversación** para pedir ayuda en la calle.', [['Excuse me,', 'where is the park?'], ['Go straight on', 'and turn left.'], ['It is on your right.'], ['Thank you!']], [
            ['«Excuse me», «ecskiús mi», es disculpe: así empiezas a preguntar.', [0]],
            ['«Where is the park?» pregunta dónde queda el parque.', [1]],
            ['La respuesta junta dos órdenes con «and».', [2, 3]],
            ['«It is on your right»: queda a tu derecha.', [4]],
            ['Y se agradece: «Thank you».', [5]],
          ], 'Excuse me, where is…? para preguntar; on your left o right dice a qué lado queda.'),
          toca('«Pass the first corner.» ¿Qué haces ahí? Tócalo.', [1], [['Giro a la izquierda.'], ['Sigo derecho sin girar.'], ['Me detengo ahí.']], '«Pass» es pasar de largo.', 'En esa esquina sigues derecho.')],
      ],
      'El viaje en bus': [
        ['Paso a paso: leer un tiquete',
          mDib(boleta, 'Un tiquete tiene **renglones**. Cada uno responde una pregunta.', { n: 0, t: '' }, [
            ['«Day» es el día: Monday, lunes.', { n: 1 }],
            ['«Leaves» es la hora de salida: las 3:15.', { n: 2 }],
            ['«Arrives» es la llegada: las 9:00.', { n: 3 }],
            ['«Price», «práis», es el precio: quince mil.', { n: 4 }],
            ['«Seat» es el puesto: el treinta.', { n: 5 }],
          ], 'Day día, Leaves salida, Arrives llegada, Price precio, Seat puesto.', 196),
          mira('La hora y los números del tiquete: **repaso**.', [['quarter past', 'half past'], ['thirteen 13', 'thirty 30'], ['to the city', 'number']], [
            ['«Quarter past»: y cuarto. «Half past»: y media.', [0, 1]],
            ['«Thirteen» es 13 y «thirty», 30. Escucha el final.', [2, 3]],
            ['«City», «síti», ciudad: «the bus to the city», el bus a la ciudad.', [4]],
            ['«Number», número: «seat number three», puesto número tres.', [5]],
            ['Los miles: «twenty thousand» es veinte mil.', []],
          ], '-teen son del 13 al 19; -ty son las decenas; city ciudad.'),
          margen('Pon al margen qué dato es.', ['precio', 'hora de salida', 'puesto'], [1, 0, 2], ['It leaves at one.', 'It costs two thousand pesos.', 'Your seat is six.'], 'Leaves, costs y seat dan la pista.', 'Leaves salida, costs precio y seat puesto.')],
      ],
      'Más difícil: ratos libres y oficios': [
        ['Paso a paso: la agenda del fin de semana',
          mira('El tiempo libre se cuenta con **el momento** y la **actividad**.', [['On Monday morning'], ['she swims.'], ['In the evening'], ['she watches TV.']], [
            ['Primero el momento: «On Monday morning».', [0]],
            ['Después la persona y la acción, con «s».', [1]],
            ['«In the evening», al anochecer.', [2]],
            ['«Watch TV», «uóch tiví», ver televisión.', [3]],
            ['«Morning», mañana; «afternoon», tarde.', []],
          ], 'Momento y actividad: con he o she el verbo lleva s.'),
          mira('Más **actividades** del fin de semana.', [['play football', 'play the drums'], ['ride a bike', 'visit grandma'], ['go to the cinema', 'listen to music']], [
            ['«Play football», jugar fútbol; «play the drums», tocar batería.', [0, 1]],
            ['«Ride a bike», «raid a baik», montar en bici.', [2]],
            ['«Visit grandma», visitar a la abuela.', [3]],
            ['«Go to the cinema», ir a cine.', [4]],
            ['«Listen to music», «lísen», escuchar música.', [5]],
          ], 'play jugar o tocar, ride montar, go to the cinema ir a cine, listen to escuchar.'),
          margen('Pon al margen cuándo lo hace Rosa. «Saturday morning: she dances. Sunday evening: she reads.»', ['el domingo al anochecer', 'el sábado en la mañana'], [1, 0], ['she dances', 'she reads'], 'Mira qué momento va antes de cada verbo.', 'Baila el sábado y lee el domingo.')],
        ['Paso a paso: oficios y herramientas',
          mira('Primero las **cosas** con las que se trabaja.', [['tray', 'books'], ['tractor', 'bus'], ['pan']], [
            ['«Tray», «tréi», es la bandeja.', [0]],
            ['«Books», que suena «bucs», son los libros.', [1]],
            ['«Tractor», «tráctor», es el tractor, y «bus», «bas», el bus.', [2, 3]],
            ['«Pan», «pen», es una olla o sartén: no es el pan de comer.', [4]],
            ['El pan de comer es «bread».', [4]],
          ], 'tray bandeja, books libros, tractor, bus, pan olla (bread es pan de comer).'),
          mira('Y ahora los **verbos** del trabajo y dos oficios más.', [['carry', 'drive'], ['love', 'work'], ['cook', 'police officer']], [
            ['«Carry», «kéri», es llevar en las manos.', [0]],
            ['«Drive», que suena «dráiv», es manejar un vehículo.', [1]],
            ['«Love», amar o encantar, y «work», trabajar.', [2, 3]],
            ['«Cook», «cuk», es cocinar y también cocinero.', [4]],
            ['«Police officer», que suena «polís ófiser», es policía.', [5]],
          ], 'carry llevar, drive manejar, love encantar, work trabajar, cook cocinero, police officer policía.'),
          margen('Pon al margen qué oficio es.', ['campesina', 'mesero', 'cocinero'], [1, 2, 0], ['a waiter', 'a cook', 'a farmer'], 'Uno sirve mesas, otro cocina y otra trabaja la tierra.', 'Waiter mesero, cook cocinero y farmer campesina.')],
        ['Errores comunes',
          mira('Tres confusiones del pueblo y del viaje.', [['library', 'bookshop'], ['leave', 'arrive'], ['turn left', 'turn right']], [
            ['«Library» presta libros; «bookshop» los vende.', [0, 1]],
            ['«Leave» es salir y «arrive», llegar: son contrarios.', [2, 3]],
            ['«Left» y «right» cambian todo el camino.', [4, 5]],
            ['Con una sola persona los verbos llevan «s»: «He plays».', []],
            ['«The bus leaves», «it arrives»: con «s».', [2, 3]],
          ], 'library presta, bookshop vende; leave salir, arrive llegar.'),
          toca('Toca la frase **bien** escrita.', [1], [['He play the drums.'], ['He plays the drums.'], ['He playing the drums.']], 'Con «he» el verbo lleva una letra más.', '«He plays the drums».')],
      ],
    },
    practica: {
      'Los lugares del pueblo': ['en-parejas'],
      'Paso a paso: quién está al lado': ['en-hueco', 'en-arma'],
      'Cómo llegar': ['en-parejas'],
      'Paso a paso: seguir un recorrido': ['en-arma'],
      'El viaje en bus': ['en-lee'],
      'Paso a paso: leer un tiquete': ['en-arma', 'en-dialogo'],
      'Más difícil: ratos libres y oficios': ['en-arma'],
      'Paso a paso: la agenda del fin de semana': ['en-hueco'],
      'Paso a paso: oficios y herramientas': ['en-arma'],
      'Errores comunes': ['en-habla'],
    },
    cierre: 'Ya puedes ubicarte en un pueblo, viajar en bus, contar tu fin de semana y hablar de oficios.',
  });
}
;
//#archivo js/explora-det-icf-en-modales.js
// Lecciones muy detalladas del mundo «icf-en-modales» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien casi no sabe inglés: cada palabra se presenta con su sentido y cómo suena, antes de cada ejercicio hay un ejemplo
// resuelto despacio, los ejercicios van intercalados (`practica`) y los ejemplos son distintos de los de los ejercicios.
{
  const filas = ps => ps.map(p => [].concat(p));
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: filas(paras) },
    momentos.map(([dice, luz = [], nota, tacha]) => [dice, { luz, ...(nota ? { nota } : {}), ...(tacha ? { tacha } : {}) }]), idea);
  const margen = (texto, rotulos, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras: filas(paras), pista }, idea);
  const toca = (texto, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', meta, paras: filas(paras), pista }, idea);
  const mDib = (dib, texto, v, momentos, idea, alto) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);

  // ------------------------------------------------------------------------------------------------ dibujos
  // La escala de obligación: v.p es el renglón encendido (−1 ninguno) y v.r el ejemplo.
  const OBLIGA = [["mustn't", 'está prohibido'], ["don't have to", 'no hace falta'], ['should', 'conviene'], ['have to', 'es obligatorio']];
  const escala = (v, K) => {
    const p = Math.round(v.p);
    let h = '';
    OBLIGA.forEach(([en, es], i) => { const y = 8 + i * 38; h += K.r(16, y, 308, 32, i === p ? 'fa' : 'fc', 8) + K.t(30, y + 21, en, i === p ? 'b ta' : 's', 'start') + K.t(310, y + 21, es, 's tm', 'end'); });
    return h + K.t(170, 180, v.r || '', 's ta');
  };
  // La causa que enciende su efecto: v.on, v.c (causa), v.e (efecto) y v.r.
  const causa = (v, K) => {
    const on = v.on >= 0.5;
    let h = K.r(20, 10, 300, 40, on ? 'fg' : 'fc', 10) + K.t(170, 35, v.c || '', 'b');
    h += K.ar(170, 56, 170, 94, on ? 'lg' : 'lm') + K.r(20, 100, 300, 40, on ? 'fo' : 'fc', 10) + K.t(170, 125, v.e || '', on ? 'b' : 'b tm');
    return h + K.t(170, 166, v.r || '', 's ta');
  };
  // La oración que se vuelve pasiva.
  const giro = (v, K) => {
    const k = Math.max(0, Math.min(1, v.k || 0)), n = Math.round(v.n || 0), X = [62, 170, 278];
    const caja = (x, y, t, cls) => K.r(x - 50, y, 100, 34, cls, 8) + K.t(x, y + 22, t, 's');
    let h = K.t(170, 16, 'activa', 's tm') + caja(X[0], 24, v.q, 'fa') + caja(X[1], 24, v.h, 'fg') + caja(X[2], 24, v.o, 'ff') + K.t(170, 144, 'pasiva', 's tm');
    if (k > 0.02) h += caja(X[2] + (X[0] - X[2]) * k, k < 0.8 ? 76 : 76 + (k - 0.8) * 380, k < 0.5 ? v.o : v.O, 'ff');
    if (n >= 1) h += caja(X[1], 152, v.p, 'fg');
    if (n >= 2) h += caja(X[2], 152, v.b, 'fa');
    return h + K.t(170, 212, v.r || '', 's ta');
  };

  // ====================================================================================================== 1 · should and have to
  xpDetalla('icf-en-modales-1', {
    antes: [
      ['Desde cero: el club deportivo',
        mira('Empecemos desde cero. Un **club** es un grupo de gente que hace deporte. Estas son sus palabras.', [['sports club'], ['swimming pool', 'gym', 'café'], ['member', 'card'], ['coach', 'young people']], [
          ['«Sports club», «sports clab», es un club deportivo.', [0]],
          ['«Swimming pool», o «pool», «pul», es la piscina.', [1]],
          ['«Gym», «yim», es gimnasio, y «café», «caféi», la cafetería.', [2, 3]],
          ['«Member», «mémber», es socio, quien pertenece al club, y «card», «card», su carné.', [4, 5]],
          ['«Coach», «cóuch», es el entrenador. «Young people», «yang pípol», gente joven.', [6, 7]],
          ['«Welcome», «uélcam», es bienvenido: lo primero que le dicen a un socio nuevo.', []],
        ], 'sports club club deportivo, pool piscina, gym gimnasio, member socio, card carné, coach entrenador.'),
        mira('Las **cosas** que se usan en el club y sus lugares.', [['the door', 'the floor'], ['shower', 'towel'], ['cap', 'sandals'], ['glass', 'bottle', 'wet']], [
          ['«Door», «dor», es la puerta, y «floor», «flor», el piso.', [0, 1]],
          ['«Shower», «sháuer», es la ducha: «take a shower» es bañarse. «Towel», «táuel», toalla.', [2, 3]],
          ['«Cap», «kep», aquí es gorro; «swimming cap», gorro de natación.', [4]],
          ['«Sandals», «sándals», son las chanclas o sandalias.', [5]],
          ['«Glass», «glas», es vidrio, y «bottle», «bótel», botella. «Wet», «uet», mojado.', [6, 7, 8]],
        ], 'door puerta, floor piso, shower ducha, towel toalla, cap gorro, sandals chanclas, glass vidrio, wet mojado.'),
        margen('Pon al margen qué cosa es.', ['la toalla', 'el piso mojado', 'el carné'], [2, 0, 1], [['a card'], ['a towel'], ['a wet floor']], 'Una te identifica, otra te seca y otra es donde pisas.', 'Card carné, towel toalla y wet floor piso mojado.')],
      ['Desde cero: lo que se hace en el club',
        mira('Los **verbos** son las acciones. Conoce estos antes de leer las reglas.', [['show', 'bring', 'give'], ['run', 'swim', 'watch'], ['pay', 'stay', 'meet'], ['near', 'before', 'often']], [
          ['«Show», «shóu», es mostrar; «bring», «bring», traer; «give», «guiv», dar.', [0, 1, 2]],
          ['«Run», «ran», es correr; «swim», «suim», nadar; «watch», «uóch», mirar.', [3, 4, 5]],
          ['«Pay», «péi», es pagar; «stay», «stéi», quedarse; «meet», «mit», conocer o reunirse.', [6, 7, 8]],
          ['«Near», «nir», es cerca de; «before», «bifór», antes de; «often», «ófen», a menudo.', [9, 10, 11]],
          ['Como ya viste, con «the club» el verbo lleva -s: «the club gives».', [2]],
        ], 'show mostrar, bring traer, give dar, run correr, pay pagar, stay quedarse, meet reunirse, near cerca.'),
        mira('También hacen falta **everybody** y **because**.', [['Everybody', 'can use the café.'], ['Take a towel', 'because', 'the pool is cold.'], ['Enjoy', 'your first day.']], [
          ['«Everybody», «évribodi», es todo el mundo, todos.', [0]],
          ['«Can use», «ken yus», puede usar: todos pueden usar la cafetería.', [1]],
          ['«Because», «bicós», es porque: da la razón.', [3]],
          ['«Enjoy», «enyói», es disfruta; «first day», «ferst déi», primer día.', [5, 6]],
          ['«These», «díis», es estos o estas, y «message», «mésich», mensaje.', []],
        ], 'everybody todos, can use puede usar, because porque, enjoy disfruta, first day primer día.'),
        toca('Toca el verbo que quiere decir **quedarse**.', [1], [['show'], ['stay'], ['swim']], 'No es mostrar ni nadar.', '«Stay» es quedarse.')],
    ],
    luego: {
      'Should: un consejo': [
        ['Paso a paso: medir cuánto obliga',
          mDib(escala, 'Pon las cuatro expresiones en una **escala**, de lo prohibido a lo obligatorio.', { p: -1, r: '' }, [
            ["Arriba, «mustn't»: está prohibido; «You mustn't shout», no grites.", { p: 0, r: "You mustn't shout." }],
            ["Luego, «don't have to»: no hace falta; tú escoges si lo haces.", { p: 1, r: "You don't have to come." }],
            ['Después, «should»: conviene; te lo recomiendan, no te obligan.', { p: 2, r: 'You should read more.' }],
            ['Abajo, «have to»: es obligatorio, hay que hacerlo.', { p: 3, r: 'You have to wear shoes.' }],
            ['Para medir una oración, busca la expresión que va antes del verbo.', { p: -1, r: 'busca antes del verbo' }],
          ], "Mustn't prohíbe, don't have to libera, should aconseja y have to obliga.", 192),
          mira('Palabras para **medir** otras oraciones.', [['sleep well', 'smoke'], ['player', 'on time'], ['uniform', 'wear'], ['Nurses', 'have to', 'wash their hands.']], [
            ['«Sleep well», «slip uel», dormir bien; «smoke», «smóuk», fumar.', [0, 1]],
            ['«Player», «pléier», es jugador, y «on time», «on táim», puntual, a la hora.', [2, 3]],
            ['«Uniform», «yúniform», uniforme; «wear», «uer», llevar puesto.', [4, 5]],
            ['«Nurses have to wash their hands»: las enfermeras tienen que lavarse las manos.', [6, 7, 8]],
            ['Las palabras de la acción cambian; la fuerza la pone lo que va antes.', [7]],
          ], 'sleep well dormir bien, smoke fumar, player jugador, on time puntual, uniform uniforme.'),
          margen('Pon al margen la fuerza de cada una.', ['prohíbe', 'libera', 'obliga'], [2, 0, 1], [['Visitors have to pay.'], ["Visitors mustn't swim."], ["Visitors don't have to stay."]], "Busca «have to», «mustn't» y «don't».", 'Have to obliga, mustn\'t prohíbe y don\'t have to libera.')],
        ['Paso a paso: leer un letrero',
          mira('Un letrero dice **a quién** le habla, qué **fuerza** tiene y qué **acción**.', [['At the cinema:'], ['Visitors', 'have to', 'be quiet.'], ['Babies', "don't have to", 'buy tickets.'], ['You', "mustn't", 'use phones.']], [
            ['«Cinema», «sínema», es cine; «visitor», «vísitor», visitante.', [0, 1]],
            ['«Visitors have to be quiet»: los visitantes tienen que estar en silencio.', [1, 2, 3]],
            ["«Babies don't have to buy tickets»: los bebés no tienen que comprar boleta.", [4, 5, 6]],
            ["«You mustn't use phones»: está prohibido usar el teléfono.", [7, 8, 9]],
            ['Con «I», «you» o varios va «have to»; con he, she o un solo nombre, «has to».', [2]],
          ], 'Lee quién, luego la fuerza y al final la acción.'),
          mira('Más palabras de **letreros**: cansancio, ser nuevo y llegar temprano.', [['tired', 'rest'], ['new', 'first day'], ['group', 'arrive early'], ['borrow', 'adult', 'under ten']], [
            ['«Tired», «táierd», es cansado, y «rest», «rest», descansar.', [0, 1]],
            ['«New», «niu», nuevo; «first», «ferst», primero.', [2, 3]],
            ['«Group», «grup», es grupo; «arrive early», «aráiv érli», llegar temprano.', [4, 5]],
            ['«Borrow», «bórou», pedir prestado; «adult», «ádalt», adulto.', [6, 7]],
            ['«Under ten», «ánder ten», menor de diez años.', [8]],
          ], 'tired cansado, rest descansar, new nuevo, arrive early llegar temprano, borrow pedir prestado.'),
          margen('A cada letrero, ¿qué fuerza le pones?', ['conviene', 'está prohibido', 'es obligatorio'], [2, 0, 1], [['Members have to sign here.'], ['You should bring water.'], ["You mustn't take photos."]], 'Fíjate en lo que va antes del verbo; «sign» es firmar.', "Have to sign obliga, should bring aconseja y mustn't prohíbe.")],
        ['Paso a paso: dar el consejo justo',
          mira('Primero entiende **qué le pasa** a la persona.', [['I am thirsty.', 'I am hungry.'], ['I have a fever.', 'I am tired.'], ['Where is my group?', 'soon'], ['something light', 'today']], [
            ['«Thirsty», «zérsti», es tener sed, y «hungry», «jángri», tener hambre.', [0, 1]],
            ['«I have a fever», «ai jav a fíver», tengo fiebre; «tired», cansado.', [2, 3]],
            ['«Where is my group?» pregunta dónde está mi grupo; «soon», «sun», pronto.', [4, 5]],
            ['«Something light», «sámzin láit», algo ligero; «today», «tudéi», hoy.', [6, 7]],
            ['«I am new» es: soy nuevo. Un nuevo todavía no conoce a su grupo.', []],
          ], 'thirsty con sed, hungry con hambre, fever fiebre, something light algo ligero, soon pronto.'),
          mira('Después busca el consejo que lo **resuelve**.', [['I have a cold.'], ['You should stay home.'], ["You shouldn't go swimming."], ['My eyes hurt.'], ['You should close them.']], [
            ['«I have a cold», «ai jav a cóuld», estoy resfriado.', [0]],
            ['Conviene quedarse en casa: «You should stay home».', [1]],
            ['Y no conviene nadar: «You shouldn\'t go swimming».', [2]],
            ['Si duelen los ojos, conviene cerrarlos: «You should close them».', [3, 4]],
            ['Un buen consejo responde al problema, no a otra cosa.', [1, 4]],
          ], 'Entiende el problema y escoge el consejo con should o shouldn\'t que lo arregla.'),
          toca('«My feet hurt.» Toca el mejor consejo.', [1], [['You should run all day.'], ['You should sit down.'], ["You shouldn't rest."]], 'Si duelen los pies, conviene que no caminen más; «sit down» es sentarse.', '«You should sit down»: conviene sentarse.')],
        ['Paso a paso: ¿se puede pasar?',
          mira('Para saber si alguien **puede pasar**, compara sus datos con las reglas.', [['Rule:', 'You have to', 'wash your hands.'], ['Rule:', "You mustn't", 'take food in.'], ["You don't have to", 'wear a hat.'], ["Pedro didn't wash his hands."]], [
            ['Primero lo obligatorio: lavarse las manos. ¿Lo cumplió?', [1, 2]],
            ['Después lo prohibido: ¿lleva comida?', [4, 5]],
            ['Lo que «no hace falta» no le cierra la puerta a nadie.', [6, 7]],
            ["«Pedro didn't wash»: Pedro no se lavó. No cumple: no pasa.", [8]],
            ["«Didn't», «dídent», niega algo del pasado.", [8]],
          ], 'Pasa quien cumple lo obligatorio y no hace nada prohibido; lo opcional no cuenta.'),
          mira('Palabras para leer los **casos**.', [['Rosa took a shower.'], ['Luis wears a cap.'], ['His parents are at home.'], ['He has a glass bottle.'], ['She has no towel.']], [
            ['«Took», «tuk», es el pasado de «take»: Rosa se bañó.', [0]],
            ['«Wears», «uers», lleva puesto: con él o ella termina en -s.', [1]],
            ['«Parents», «pérents», son los papás; «at home», en casa.', [2]],
            ['Tiene una botella de vidrio: «glass bottle».', [3]],
            ['«She has no towel»: ella no tiene toalla.', [4]],
          ], 'took se bañó (take a shower), wears lleva puesto, parents papás, has no no tiene.'),
          toca('Reglas: «You have to bring your ID. You mustn\'t bring dogs.» Toca quién entra.', [2], [['Rita has her ID and her dog.'], ['Omar has no ID.'], ['Luz has her ID and no dog.']], '«ID», «ái di», es el documento. Revisa las dos reglas.', 'Entra Luz: trae el documento y no lleva perro.')],
      ],
      'Más difícil: preguntas con have to': [
        ['Paso a paso: armar preguntas y negaciones',
          mira('Las preguntas y las negaciones se arman por **pedazos**, en orden.', [['Do I', 'have to', 'wait here?'], ['My cousin', "doesn't", 'have to run.'], ['You', 'have to be', 'kind.']], [
            ['Pregunta: primero «Do I», luego «have to» y al final la acción.', [0, 1, 2]],
            ['«Do I have to wait here?»: ¿tengo que esperar aquí? «Wait», esperar.', [0, 1, 2]],
            ["Negación: la persona, «doesn't» y «have to»: mi primo no tiene que correr.", [3, 4, 5]],
            ['Para «ser», se dice «have to be»: «have to be kind», tienes que ser amable.', [7, 8]],
            ["Después de «doesn't» va «have», nunca «has».", [4, 5]],
          ], 'Pregunta: Do + persona + have to + acción. Negación: persona + doesn\'t + have to.'),
          xpHaz('fichas', 'Arma: **Nuestro profe no tiene que esperar.**', { slots: [{ x: 60, y: 46, w: 92 }, { x: 160, y: 46, w: 84 }, { x: 272, y: 46, w: 126 }], fichas: ['Our teacher', "doesn't", 'have to wait.', "don't"], meta: ['Our teacher', "doesn't", 'have to wait.'], alto: 90, pista: 'El profe es una sola persona.' }, "«Our teacher doesn't have to wait.»")],
        ['Paso a paso: escoger la forma',
          mira('Primero mira **de quién** se habla: así se escoge la forma.', [['I · you · we · they'], ['have to', 'Do', "don't"], ['he · she · it'], ['has to', 'Does', "doesn't"]], [
            ['Para «I», «you», «we», «they» y varios: «have to», «Do» y «don\'t».', [0, 1, 2, 3]],
            ['Para una sola persona (he, she, it): «has to», «Does» y «doesn\'t».', [4, 5, 6, 7]],
            ['«My friend has to practise»: mi amigo es uno solo.', [5]],
            ['«Do my cousins have to come?»: los primos son varios.', [2]],
            ['Respuesta corta: «Yes, they do», sí, sí tienen que hacerlo.', [2]],
            ["Después de «Do», «Does», «don't» y «doesn't» siempre va «have to».", [2, 6]],
          ], "Varios: have to, Do, don't. Uno solo: has to, Does, doesn't."),
          margen('Pon al margen la palabra que va.', ['has to', 'Do', "doesn't"], [1, 2, 0], [['___ the boys have to run?'], ["Julia ___ have to wait."], ['My dad ___ get up early.']], 'Cuenta de quién se habla en cada oración.', "Do the boys, Julia doesn't y my dad has to.")],
        ['Errores comunes',
          mira('Cuatro errores que se repiten mucho. Mira la forma **correcta**.', [['She have to', 'She has to'], ["don't have to", "mustn't"], ['You should to sleep', 'You should sleep'], ['Does he has to', 'Does he have to']], [
            ['Con «she» no va «have to»: se dice «She has to».', [1], { 0: 'she: has' }],
            ["«Don't have to» no prohíbe; para prohibir está «mustn't».", [2, 3], { 1: 'no es igual' }],
            ['Después de «should» no va «to»: «You should sleep».', [5], { 2: 'sin to' }],
            ['Con «Does» va «have to», no «has to».', [7], { 3: 'have' }],
            ["Después de «mustn't» tampoco va «to»: «You mustn't shout».", [3]],
          ], "Con she, has to; mustn't prohíbe; should y mustn't van sin to; con Does, have to."),
          toca('Toca las **dos** oraciones bien escritas.', [0, 2], [['He has to work.'], ['She should to read.'], ["You mustn't shout."], ['Does she has to go?']], 'Busca un «to» de más o una -s mal puesta.', '«He has to work» y «You mustn\'t shout».')],
        ['Paso a paso: lo dice o se deduce',
          mira('Hay tres casos: el texto **lo dice**, **se deduce** o **no aparece**.', [['Welcome to the school, Tom!'], ['The school has a library.'], ['Students can watch films there.'], ["The teacher's father…"]], [
            ['«Lo dice»: la idea está escrita, quizá con las mismas palabras.', [1]],
            ['«Se deduce»: no está escrito, pero las pistas lo muestran.', [0]],
            ['Si a Tom le dan la bienvenida, se deduce que acaba de llegar.', [0]],
            ['«No aparece»: el texto no habla de eso ni con pistas.', [3]],
            ['«Father», «fáder», es papá; «the teacher\'s father», el papá del profesor.', [3]],
          ], 'Lo dice: está escrito. Se deduce: lo muestran pistas. No aparece: ni una cosa ni la otra.'),
          toca('«Rosa has a card. Only members have cards.» Toca lo que **se deduce**.', [1], [['Rosa has a card.'], ['Rosa is a member.'], ['Rosa has a dog.']], 'Junta las dos oraciones: «only» es solo.', 'Que Rosa es socia se deduce de las dos pistas.')],
      ],
    },
    practica: {
      'Desde cero: el club deportivo': ['en-imagen'],
      'Desde cero: lo que se hace en el club': ['en-parejas'],
      'Have to: tener que': ['en-arma', 'en-hueco'],
      "Don't have to y mustn't": ['en-arma', 'en-arma'],
      'Paso a paso: dar el consejo justo': ['en-dialogo', 'en-arma'],
      'Paso a paso: ¿se puede pasar?': ['en-lee'],
      'Paso a paso: armar preguntas y negaciones': ['en-arma'],
      'Paso a paso: escoger la forma': ['en-hueco'],
      'Errores comunes': ['en-habla'],
    },
    cierre: "Ya mides la fuerza de una oración, lees letreros y aconsejas: have to, don't have to, mustn't y should.",
  });

  // ====================================================================================================== 2 · if and will
  xpDetalla('icf-en-modales-2', {
    antes: [
      ['Desde cero: el paseo al lago',
        mira('Empecemos desde cero: una clase planea un **paseo**. Estas son las palabras del viaje.', [['trip', 'lake'], ['bus', 'leave', 'seven'], ['Dear students,', 'plan'], ['wait', 'arrive']], [
          ['«Trip», «trip», es paseo o viaje, y «lake», «léik», lago.', [0, 1]],
          ['«Leave», «liv», es salir: el bus sale a las «seven», las siete.', [2, 3, 4]],
          ['«Dear students», «dir stiúdents», queridos estudiantes.', [5]],
          ['«Plan», «plan», es el plan del paseo.', [6]],
          ['«Wait», «uéit», es esperar, y «arrive», «aráiv», llegar.', [7, 8]],
          ["«At seven o'clock» es a las siete en punto, como ya viste con la hora.", [4]],
        ], 'trip paseo, lake lago, leave salir, seven siete, wait esperar, arrive llegar.'),
        mira('Un paseo depende del **clima** y de la naturaleza.', [['weather', 'sunny', 'rain'], ['windy', 'cold', 'afternoon'], ['turtle', 'birds', 'trees'], ['shy', 'quiet', 'shout']], [
          ['«Weather», «uéder», es el clima; «sunny», soleado; «it rains», «it réins», llueve.', [0, 1, 2]],
          ['«Windy», «uíndi», ventoso; «cold», frío; «afternoon», «áfternun», la tarde.', [3, 4, 5]],
          ['«Turtle», «tértel», tortuga; «birds», «berds», aves; «trees», «tris», árboles.', [6, 7, 8]],
          ['«Shy», «shái», tímido, y «quiet», «cuáiet», callado, en silencio.', [9, 10]],
          ['«Shout», «sháut», es gritar.', [11]],
        ], 'weather clima, rain llover, windy ventoso, turtle tortuga, shy tímido, quiet callado, shout gritar.'),
        margen('Pon al margen qué quiere decir.', ['tímido', 'el clima', 'gritar'], [1, 2, 0], [['the weather'], ['to shout'], ['shy']], 'Una es el cielo, otra la voz fuerte y otra cómo es una tortuga.', 'Weather clima, shout gritar y shy tímido.')],
      ['Desde cero: comer, contar y volver',
        mira('Durante el paseo se **come**, se escuchan historias y se vuelve.', [['noon', 'lunch'], ['food', 'fruit', 'jacket', 'cap'], ['tell stories', 'sing', 'ask'], ['come back', 'question', 'call']], [
          ['«Noon», «nun», es mediodía, y «lunch», «lanch», almuerzo.', [0, 1]],
          ['«Food», comida; «fruit», fruta; «jacket», chaqueta; «cap», gorra.', [2, 3, 4, 5]],
          ['«Tell stories», «tel stóris», contar historias; «sing», cantar; «ask», pedir.', [6, 7, 8]],
          ['«Come back», «cam bak», es volver.', [9]],
          ['«Question», «cuéschon», es pregunta, y «call», «col», llamar.', [10, 11]],
          ['«Old», «óuld», viejo o antiguo; «nobody knows», «nóubodi nóus», nadie sabe.', []],
        ], 'noon mediodía, tell stories contar historias, come back volver, call llamar, nobody knows nadie sabe.'),
        mira('Y lo que le pasa a la gente: **hambre**, **más tarde**, **también**.', [['hungry', 'later', 'too'], ['family', 'school', 'museum'], ['next to', 'under', 'near'], ['fly away', 'someone']], [
          ['«Hungry», «jángri», con hambre; «later», «léiter», más tarde; «too», también.', [0, 1, 2]],
          ['«Family», familia; «school», colegio; «museum», «miusíam», museo.', [3, 4, 5]],
          ['«Next to», al lado de; «under», debajo de; «near», cerca de.', [6, 7, 8]],
          ['«Fly away», «flái auéi», irse volando, y «someone», «sámuan», alguien.', [9, 10]],
          ['«Visit», «vísit», es visitar, y «swim», nadar.', []],
        ], 'hungry con hambre, later más tarde, too también, fly away irse volando, someone alguien.'),
        toca('Toca la palabra que quiere decir **volver**.', [2], [['call'], ['sing'], ['come back']], 'No es llamar ni cantar.', '«Come back» es volver.')],
    ],
    luego: {
      'Might: quizá': [
        ['Paso a paso: encender la causa',
          mDib(causa, 'Si quieres un **resultado**, busca la **causa** que lo trae.', { on: 0, c: '', e: '', r: '' }, [
            ['Imagina que quieres prender la luz: ese es el resultado.', { e: 'I will turn on the light.', r: 'el resultado que quiero' }],
            ['¿Qué causa lo trae? «If it is dark», si está oscuro.', { c: 'If it is dark,', r: 'la causa' }],
            ['Cuando la causa pasa, el resultado se cumple.', { on: 1, r: 'It is dark, so I turn it on.' }],
            ['Otra causa trae otro resultado: si tengo frío, cerraré la puerta.', { c: 'If I am cold,', e: 'I will close the door.', r: 'otra causa, otro resultado' }],
            ['No actives causas que traen cosas que nadie pidió.', { on: 0, r: 'solo las causas necesarias' }],
          ], 'Para lograr un resultado, activa solo la condición que lo trae.', 178),
          toca('«If you push the button, the bell will ring.» Quieres que suene. Toca qué haces.', [1], [['Abro la ventana.'], ['Oprimo el botón.']], '«Push the button» es oprimir el botón y «bell», timbre.', 'La causa es oprimir el botón.')],
        ['Paso a paso: unir las mitades',
          mira('Una oración con **if** tiene **dos mitades** que encajan.', [['If you are late,', 'you will miss the class.'], ['If my sister asks,', 'I will help.'], ['If we have time,', 'we can play.']], [
            ['La primera mitad empieza con «If» y termina en coma: la condición.', [0, 2, 4]],
            ['La segunda es el resultado y cierra con punto.', [1, 3, 5]],
            ['El resultado puede llevar «will», «might» o «can».', [1, 3, 5]],
            ['«Can», «ken», es poder: «we can play», podemos jugar.', [5]],
            ['Lee la condición y pregunta: ¿qué se sigue de esto?', [0]],
          ], 'Condición con if y coma; resultado con will, might o can y punto.'),
          margen('Pon el resultado de cada condición.', ['I will close the window.', 'we will eat.'], [1, 0], [['If we are hungry,'], ['If it is cold,']], 'Piensa qué se hace en cada caso.', 'Con hambre se come; con frío se cierra la ventana.')],
        ['Paso a paso: escoger el camino',
          mira('Para armar bien la oración, revisa **cada pedazo**.', [['If', 'he works,', 'he will win.'], ['If', 'he will work,', 'he win.'], ["If you don't eat,", 'you will be weak.']], [
            ['Junto al «if» va el presente: «he works», con -s porque es él.', [0, 1]],
            ['En el resultado va «will» y el verbo sin cambios: «he will win».', [2]],
            ['«He will work» no sirve junto al «if» en esta oración.', [4], { 1: 'mal' }, [4, 5]],
            ["Para negar junto al «if»: «if you don't eat», si no comes.", [6]],
            ['Con «be», el verbo ser o estar: «will be weak», estarás débil.', [7]],
          ], "Junto al if: presente (don't para negar). En el resultado: will y el verbo."),
          mira('Palabras para las oraciones con **if**.', [['study', 'pass'], ['hurry', 'late'], ['win', 'lose']], [
            ['«Study», «stádi», estudiar; «pass», «pas», aprobar.', [0, 1]],
            ['«Hurry», «jári», apurarse; «late», «léit», tarde.', [2, 3]],
            ['«Win», «uin», ganar, y «lose», «lus», perder.', [4, 5]],
            ['Con «she» y «he» el presente lleva -s o -es: «he watches».', [0]],
          ], 'study estudiar, pass aprobar, hurry apurarse, late tarde, win ganar, lose perder.'),
          toca('Toca la oración **bien** armada.', [1], [['If you will sleep, you rest.'], ["If you don't sleep, you will be sleepy."], ['If you not sleep, you will sleepy.']], 'Mira la negación y busca el «be».', "«If you don't sleep, you will be sleepy.»")],
        ['Paso a paso: will, might o won\'t',
          mira('Las **pistas** dicen cuánto de seguro es algo.', [['The sky is black.', 'It might rain.'], ['The class starts at two.', 'It will start soon.'], ['The shop is closed on Mondays.', "It won't open on Monday."]], [
            ['Cielo negro: puede llover, pero no es seguro: «might».', [0, 1]],
            ['Si hay un horario o un plan, es seguro: «will».', [2, 3]],
            ['Si un dato lo hace imposible: «won\'t».', [4, 5]],
            ['«Tonight», «tunáit», esta noche; «soon», pronto; «sleep», dormir.', []],
            ['«Nobody knows», nadie sabe: es una pista de duda, de «might».', []],
          ], 'Plan u horario: will. Duda: might. Imposible: won\'t.'),
          margen('Pon al margen la palabra que va.', ['might', 'will', "won't"], [1, 2, 0], [['It is on the plan: we ___ eat there.'], ['The museum is closed: we ___ go in.'], ['Nobody knows: she ___ come.']], 'Busca si hay plan, imposibilidad o duda.', "Will eat, won't go y might come.")],
        ['Paso a paso: la cadena',
          mira('En una **cadena**, el resultado de una oración es la condición de la otra.', [['If I plant a seed, a tree will grow.'], ['If a tree grows, birds will come.'], ['If birds come, we will hear songs.']], [
            ['Primera: si siembro una semilla, crecerá un árbol.', [0]],
            ['La segunda empieza con lo que terminó la primera: el árbol crece.', [1]],
            ['La tercera empieza con las aves que llegaron.', [2]],
            ['Para ordenar, mira el final de una y el comienzo de otra.', [0, 1]],
            ['«Seed», «sid», semilla; «hear», «jir», oír; «song», canción.', []],
          ], 'Busca la oración cuyo if repite el resultado de la anterior.'),
          mira('Palabras de la **mañana** para armar cadenas.', [['go to bed', 'get up'], ['miss the bus', 'walk'], ['class', 'start', 'after']], [
            ['«Go to bed», «gou tu bed», acostarse; «get up», «guet ap», levantarse.', [0, 1]],
            ['«Miss», «mis», es perder el bus; «walk», «uók», caminar.', [2, 3]],
            ['«Class», «clas», clase; «start», empezar.', [4, 5]],
            ['«After», «áfter», después de: «after class starts», tras empezar la clase.', [6]],
          ], 'go to bed acostarse, get up levantarse, miss perder, walk caminar, after después de.'),
          toca('Si primero dices «If I run, I will be tired», toca la que **sigue**.', [0], [['If I am tired, I will sit down.'], ['If I sit down, I will run.']], 'El resultado de la primera es estar cansado.', 'La que sigue empieza con «If I am tired».')],
      ],
      'Más difícil: el orden y la negación': [
        ['Paso a paso: completar con if',
          mira('Antes de completar, mira **en qué mitad** está el hueco.', [['If the phone ___,', 'I will answer.'], ['If she ___ not eat,', 'she will be weak.'], ['If we take the bus, we ___ arrive early.']], [
            ['Hueco junto al «if» y una sola cosa: presente con -s: «rings».', [0]],
            ['Una sola persona se niega con «does not eat», no come; «weak», «uik», débil.', [2]],
            ['Hueco en el resultado: «will» si pasa y «won\'t» si no pasa.', [4]],
            ['Si tomamos el bus, llegaremos temprano: «we will arrive early».', [4]],
            ['Siempre revisa si la oración completa tiene sentido.', [1, 3]],
          ], "Junto al if: presente (do o does + not). En el resultado: will o won't."),
          mira('Palabras para estas **oraciones**.', [['shine', 'practise'], ['play better', 'worry'], ['outside', 'tomorrow', 'every day']], [
            ['«Shine», «sháin», brillar; «practise», «práctis», practicar.', [0, 1]],
            ['«Play better», «pléi béter», jugar mejor; «worry», «uári», preocuparse.', [2, 3]],
            ['«Outside», «áutsaid», afuera; «tomorrow», «tumórou», mañana.', [4, 5]],
            ['«Every day» es todos los días; «now», ahora.', [6]],
          ], 'shine brillar, practise practicar, better mejor, worry preocuparse, tomorrow mañana.'),
          margen('Pon al margen la palabra que va.', ['rains', 'will', "won't"], [1, 0, 2], [['If you sleep now, you ___ feel better.'], ['If it ___, I will take an umbrella.'], ['If he is ill, he ___ go to school.']], 'Mira si el hueco está junto al «if» y si la cosa pasa o no. «Ill» es enfermo.', "Will feel better, it rains y he won't go.")],
        ['Errores comunes',
          mira('Errores que se repiten con **if**. Mira la forma buena.', [['If it will rain', 'If it rains'], ['we will goes', 'we will go'], ['She might goes', 'She might go'], ['will not', "won't"]], [
            ['Junto al «if» va el presente: «If it rains», no «will rain».', [1], { 0: 'sin will' }],
            ['Después de «will» el verbo no lleva -s: «we will go».', [3], { 1: 'sin -es' }],
            ['Después de «might» tampoco: «She might go».', [5], { 2: 'sin -es' }],
            ["«Won't» y «will not» son lo mismo: no pasará.", [6, 7]],
            ["Ojo: «won't» no es «want», que es querer.", [7]],
          ], "En estas frases el if no lleva will; tras will y might no hay -s; won't = will not."),
          toca('Toca las **dos** bien escritas.', [1, 3], [['If I will see her, I tell her.'], ['If I see her, I will tell her.'], ['He might comes.'], ["We won't forget."]], 'Revisa el verbo junto al «if» y la -s después de «might».', '«If I see her, I will tell her» y «We won\'t forget».')],
        ['Paso a paso: lo dice o se deduce',
          mira('Con **if** muchas veces se puede **deducir** algo que no está escrito.', [['If you come late, the film will start without you.'], ['The film is about a dog.']], [
            ['El texto: si llegas tarde, la película empezará sin ti.', [0]],
            ['Se deduce que conviene llegar a tiempo, aunque no lo diga.', [0]],
            ['«Without», «uidáut», es sin; «without you», sin ti.', [0]],
            ['Que la película trata de un perro está escrito: se dice.', [1]],
            ['Quién actúa en la película no aparece: no se puede saber.', []],
          ], 'Una condición puede esconder una recomendación: eso se deduce.'),
          toca('«If it rains, the match will be in the gym.» ¿Qué **se deduce**?', [1], [['The match is on Monday.'], ['The gym has a roof.'], ['Nobody likes rain.']], '«Roof», «ruf», es techo: ¿por qué llevar el partido allí si llueve?', 'Allí no se mojan: se deduce que el gimnasio tiene techo.')],
      ],
    },
    practica: {
      'Desde cero: el paseo al lago': ['en-imagen'],
      'Desde cero: comer, contar y volver': ['en-parejas'],
      'If: la condición': ['en-arma', 'en-hueco'],
      "Will y won't: lo que pasará": ['en-arma'],
      'Might: quizá': ['en-arma', 'en-hueco'],
      'Paso a paso: unir las mitades': ['en-lee'],
      'Paso a paso: escoger el camino': ['en-dialogo'],
      'Paso a paso: completar con if': ['en-arma'],
      'Errores comunes': ['en-arma'],
      'Paso a paso: lo dice o se deduce': ['en-habla'],
    },
    cierre: "Ya unes causas con resultados, encadenas condiciones y mides la seguridad con will, might y won't.",
  });

  // ====================================================================================================== 3 · it is made
  xpDetalla('icf-en-modales-3', {
    antes: [
      ['Desde cero: la fábrica de chocolate',
        mira('Empecemos desde cero: vamos a una **fábrica de chocolate**. Estas son sus palabras.', [['chocolate', 'cocoa', 'factory'], ['guide', 'room', 'visit'], ['farm', 'river', 'farmer'], ['tree', 'pod', 'bean']], [
          ['«Chocolate», «chócolet»; «cocoa», «cóucou», cacao; «factory», «fáctori», fábrica.', [0, 1, 2]],
          ['«Guide», «gáid», guía; «room», «rum», salón; «visit», visitar.', [3, 4, 5]],
          ['«Farm», «farm», finca; «river», «ríver», río; «farmer», campesino.', [6, 7, 8]],
          ['El cacao crece en un árbol: «tree». Su fruto es una mazorca: «pod».', [9, 10]],
          ['Adentro del «pod» hay granos: «beans», «bins».', [11]],
        ], 'cocoa cacao, factory fábrica, guide guía, farm finca, pod mazorca, bean grano.'),
        mira('Dentro de la fábrica hay **cosas** para transformar los granos.', [['oven', 'machine'], ['shell', 'paste'], ['sugar', 'milk'], ['mould', 'bar', 'wooden box']], [
          ['«Oven», «áven», es horno, donde se hornea: «baked», «béikt». «Machine», máquina.', [0, 1]],
          ['«Shell», «shel», cáscara; «paste», «péist», pasta.', [2, 3]],
          ['«Sugar», «shúgar», azúcar; «milk», leche; «mixing», «míksing», mezclando.', [4, 5]],
          ['«Mould», «móuld», molde; «bar», «bar», barra de chocolate.', [6, 7]],
          ['«Wooden box», «úden boks», caja de madera.', [8]],
          ['Además: «thick», «zik», espeso; «brown», café; «warm», «uorm», tibio.', []],
        ], 'oven horno, shell cáscara, paste pasta, mould molde, bar barra, thick espeso, warm tibio.'),
        margen('Pon al margen qué es.', ['el horno', 'la cáscara', 'el molde'], [2, 0, 1], [['a mould'], ['an oven'], ['a shell']], 'Uno da forma, otro calienta y otra cubre el grano.', 'Mould molde, oven horno y shell cáscara.')],
      ['Desde cero: lo que se le hace al cacao',
        mira('En la fábrica a los granos **les pasan** cosas. Cada acción tiene su participio.', [['grind → ground', 'take out → taken out'], ['dry → dried', 'remove → removed'], ['cut → cut', 'roast → roasted'], ['leave → left', 'grow → grown']], [
          ['«Grind», «gráind», moler, da «ground»; «take out», sacar, da «taken out».', [0, 1]],
          ['«Dry», «drái», secar, da «dried»; «remove», «rimúv», quitar, da «removed».', [2, 3]],
          ['«Cut», cortar, se queda «cut»; «roast», «róust», tostar, da «roasted».', [4, 5]],
          ['«Leave», dejar, da «left»; «grow», «gróu», cultivar, da «grown».', [6, 7]],
          ['La segunda forma de cada par es el participio: lo ya hecho.', [0, 2, 4, 6]],
        ], 'grown cultivado, cut cortado, taken out sacado, left dejado, roasted tostado, ground molido.'),
        mira('Sigue el chocolate hasta la **caja**.', [['wrap → wrapped', 'add → added'], ['cool → cooled', 'keep → kept'], ['mix → mixed', 'pour → poured']], [
          ['«Wrap», «rap», envolver, dobla la p: «wrapped». «Add», agregar: «added».', [0, 1]],
          ['«Cool», «cul», enfriar: «cooled». «Keep», «kip», guardar, es especial: «kept».', [2, 3]],
          ['«Mix», «miks», mezclar, da «mixed».', [4]],
          ['«Pour», «por», verter, da «poured».', [5]],
          ['«Become», «bicám», volverse; «everything», «évrizing», todo; «then», luego.', []],
        ], 'added agregado, mixed mezclado, poured vertido, cooled enfriado, wrapped envuelto, kept guardado.'),
        toca('Toca el participio que quiere decir **molido**.', [2], [['grown'], ['kept'], ['ground']], 'Viene de «grind».', '«Ground» es molido.')],
      ['Desde cero: la tienda y los visitantes',
        mira('Al final de la visita hay una **tienda** y reglas para los visitantes.', [['sell → sold', 'open → opened'], ['allow → allowed', 'give → given'], ['serve → served', 'wash → washed'], ['visitor', 'white hat', 'photo']], [
          ['«Sell», vender, da «sold», «sóuld»; «open», abrir, da «opened».', [0, 1]],
          ['«Allow», «aláu», permitir: «allowed»; «give», dar: «given».', [2, 3]],
          ['«Serve», «serv», servir: «served»; «wash», «uósh», lavar: «washed».', [4, 5]],
          ['«Visitor», «vísitor», visitante; «white hat», gorro blanco; «photo», foto.', [6, 7, 8]],
          ['«So», por eso; «inside», dentro; «drew», dibujé; «visited», visitó; «at the end», al final.', []],
        ], 'sold vendido, allowed permitido, given dado, served servido, visitor visitante, photo foto.'),
        mira('Y palabras de **cantidad** y de tiempo.', [['thirty thousand'], ['five hundred'], ['hours', 'some days'], ['next month', 'ready']], [
          ['«Thirty thousand», «zérti záusand», treinta mil.', [0]],
          ['«Five hundred», «fáiv jándred», quinientos.', [1]],
          ['«Hour», «áuer», hora; «some days», unos días.', [2, 3]],
          ['«Next month» es el mes que viene; «ready», «rédi», listo.', [4, 5]],
          ['«Loved», «lavd», me encantó; «smell», «smel», olor; «pictures», «píkchers», dibujos.', []],
        ], 'thousand mil, hundred cientos, hours horas, next month el mes que viene, ready listo.'),
        margen('Pon al margen qué quiere decir.', ['permitido', 'vendido', 'servido'], [1, 2, 0], [['sold'], ['served'], ['allowed']], 'Piensa de qué verbo viene cada una.', 'Sold vendido, served servido y allowed permitido.'),
        mira('Unas palabras más que vas a encontrar al **final** de la lección.', [['another', 'families'], ['minutes', 'sure'], ['not sure yet'], ['been', 'ice cream']], [
          ['«Another», «anáder», otro, y «families», «fámilis», familias.', [0, 1]],
          ['«Minutes», «mínits», minutos, y «sure», «shur», seguro.', [2, 3]],
          ['«We are not sure yet»: todavía no estamos seguros. «Yet», «iet», todavía.', [4]],
          ['«Been», «bin», es «sido»: aparece después de «have» o «has».', [5]],
          ['«Ice cream», «áis crim», es helado.', [6]],
        ], 'another otro, families familias, sure seguro, yet todavía, been sido, ice cream helado.')],
    ],
    luego: {
      'By: quién lo hace': [
        ['Paso a paso: pasar al frente',
          mDib(giro, 'Mira cómo una oración **activa** se vuelve **pasiva**, caja por caja.', { k: 0, n: 0, q: 'My uncle', h: 'fixes', o: 'the radio', O: 'The radio', p: 'is fixed', b: 'by my uncle', r: '' }, [
            ['«My uncle fixes the radio»: mi tío arregla el radio.', { r: 'activa: quién primero' }],
            ['Paso 1: lo que recibe, «the radio», pasa al frente.', { k: 1, r: 'lo que recibe va primero' }],
            ['Paso 2: «is» más el participio, porque es una sola cosa.', { n: 1, r: 'is + fixed' }],
            ['Paso 3: quien actúa va al final con «by».', { n: 2, r: 'by + quien actúa' }],
            ['Con dos radios cambia a «are fixed»: se cuenta lo que va al frente.', { r: 'una: is · varias: are' }],
          ], 'Pasiva: 1) lo que recibe, 2) is o are + participio, 3) by + quien actúa.', 224),
          mira('Practica con **my aunt** y otras palabras.', [['aunt', 'boys', 'girls'], ['makes → made', 'carries → carried'], ['paint → painted'], ['bread', 'boxes', 'walls']], [
            ['«Aunt», «ant», tía; «boys», «bóis», niños; «girls», «guerls», niñas.', [0, 1, 2]],
            ['«Carry», «kéri», cargar: «he carries», y el participio «carried».', [4]],
            ['«Make», hacer, da «made»; «paint», pintar, da «painted».', [3, 5]],
            ['«Bread», pan; «boxes», cajas; «walls», «uols», paredes.', [6, 7, 8]],
            ['Fíjate en cuántas cosas pasan al frente: eso pide «is» o «are».', [6, 7]],
          ], 'aunt tía, boys niños, carry cargar, paint pintar, walls paredes; made, carried, painted.'),
          xpHaz('fichas', 'Pasa a pasiva: **Girls paint the doors.**', { slots: [{ x: 64, y: 46, w: 100 }, { x: 170, y: 46, w: 100 }, { x: 277, y: 46, w: 106 }], fichas: ['The doors', 'are painted', 'by girls.', 'is painted'], meta: ['The doors', 'are painted', 'by girls.'], alto: 90, pista: '«Doors» son puertas: son varias.' }, '«The doors are painted by girls.»')],
        ['Paso a paso: tapar a quien actúa',
          mira('Para hallar **quién actúa**, pregunta después de «by».', [['The room is painted', 'by my father.'], ['The cake is cut', 'by hand.'], ['The bikes are kept', 'by the tree.'], ['The trees are planted', 'by the neighbours.']], [
            ['«By my father», por mi papá: es una persona, quien actúa.', [1]],
            ['«By hand», a mano: dice cómo, no quién.', [3]],
            ['«By the tree», junto al árbol: dice dónde.', [5]],
            ['«By the neighbours», por los vecinos: quien actúa.', [7]],
            ['Para taparlo, toca solo el pedazo que nombra personas que actúan.', [1, 7]],
          ], 'Tapa lo que dice quién: una persona tras by. Ni cómo ni dónde.'),
          mira('Palabras de las **oraciones** de la fábrica.', [['floor', 'women'], ['closed', 'sacks'], ['hot milk', 'brought'], ['cleaned', 'door']], [
            ['«Floor», piso; «women», «uímen», mujeres.', [0, 1]],
            ['«Closed», «clóusd», cerrado; «sacks», «saks», bultos.', [2, 3]],
            ['«Hot milk», leche caliente; «brought», «brot», traído, de «bring».', [4, 5]],
            ['«Cleaned», «clind», limpiado; «door», puerta.', [6, 7]],
          ], 'floor piso, women mujeres, sacks bultos, brought traído, cleaned limpiado.'),
          toca('«The windows are washed by Carlos.» Toca quién actúa.', [2], [['The windows'], ['are washed'], ['by Carlos.']], 'Busca la persona.', '«By Carlos» dice quién lava.')],
        ['Paso a paso: seguir la fábrica',
          mira('Un proceso se cuenta **en orden**, con palabras de tiempo.', [['First,', 'the oranges are washed.'], ['Next,', 'they are cut.'], ['Then', 'the juice is poured into glasses.'], ['Finally,', 'it is served.']], [
            ['«First», primero: se lavan las naranjas.', [0, 1]],
            ['«Next», después: se cortan.', [2, 3]],
            ['«Then», luego: el jugo se vierte en vasos. «Into», dentro de.', [4, 5]],
            ['«Finally», por último: se sirve.', [6, 7]],
            ['Cada paso es una pasiva: la cosa, «is» o «are» y el participio.', [1, 3, 5, 7]],
          ], 'First, next, then y finally ordenan los pasos; cada paso dice qué se le hace a algo.'),
          margen('Ordena la receta del jugo.', ['1.º', '2.º', '3.º'], [2, 0, 1], [['The juice is served.'], ['The oranges are washed.'], ['The oranges are cut.']], 'No se puede servir lo que todavía no está cortado.', 'Se lavan, se cortan y al final se sirve.')],
      ],
      'Más difícil: ayer y mañana': [
        ['Paso a paso: escoger is, was o will be',
          mira('Dos preguntas: **¿cuándo?** y **¿cuántas cosas?**', [['today · every day', 'is · are'], ['yesterday · last month', 'was · were'], ['tomorrow · next week', 'will be']], [
            ['Hoy y todos los días: «is» (una) o «are» (varias).', [0, 1]],
            ['Ayer o el mes pasado: «was» (una) o «were» (varias).', [2, 3]],
            ['Mañana o la semana que viene: «will be», una o varias.', [4, 5]],
            ['«Last month», el mes pasado; «tomorrow», mañana.', [2, 4]],
            ['«Will» pide «be»: «will» solo no alcanza.', [5]],
          ], 'Presente: is, are. Pasado: was, were. Futuro: will be.'),
          mira('Palabras para completar **oraciones**.', [['pot', 'filled'], ['machine', 'oven'], ['painted', 'cleaned'], ['shop', 'bars']], [
            ['«Pot», «pot», olla; «filled», «fild», llenado.', [0, 1]],
            ['«Machine», máquina, y «oven», horno: ya las viste.', [2, 3]],
            ['«Painted», pintado, y «cleaned», limpiado.', [4, 5]],
            ['«Shop», tienda; «bars», barras de chocolate.', [6, 7]],
            ['«Here», aquí: «brought here», traído aquí.', []],
          ], 'pot olla, filled llenado, painted pintado, cleaned limpiado, here aquí.'),
          margen('Pon al margen la palabra que va.', ['were', 'will be', 'is'], [2, 1, 0], [['Now the soup ___ made.'], ['Tomorrow the cake ___ made.'], ['Yesterday the cakes ___ made.']], 'Mira la palabra de tiempo y cuántas cosas son.', 'Now is, tomorrow will be y yesterday were.')],
        ['Paso a paso: completar un aviso',
          mira('En un **aviso** la pasiva dice qué se hace con algo.', [['Bags are checked', 'at the door.'], ['Shoes are left', 'outside.'], ['The garden is opened', 'at nine.'], ['Lunch is served', 'to every student.']], [
            ['«Bags are checked», «bags ar chekt»: las maletas se revisan en la puerta.', [0, 1]],
            ['«Shoes are left outside»: los zapatos se dejan afuera. «Left», dejado.', [2, 3]],
            ['«Opened», «óupend», abierto: el jardín se abre a las nueve.', [4, 5]],
            ['«Served», «sérvd», servido: el almuerzo se sirve a cada estudiante.', [6, 7]],
            ['Siempre «is» o «are» más participio: una cosa pide «is» y varias, «are».', [0, 6]],
          ], 'Is o are + participio: checked, left, opened, served.'),
          mira('Algunas palabras para **avisos** de la fábrica.', [['pay', 'desk'], ['dogs', 'map'], ['night', 'room'], ['sell', 'sold']], [
            ['«Pay», pagar; «desk», «desk», mostrador.', [0, 1]],
            ['«Dogs», perros; «map», «map», mapa.', [2, 3]],
            ['«Night», «náit», noche; «this room», este salón.', [4, 5]],
            ['«Sell» es la acción de vender; «sold», lo vendido.', [6, 7]],
          ], 'pay pagar, desk mostrador, map mapa, night noche, sell vender, sold vendido.'),
          toca('«El almuerzo se **sirve** aquí.» Toca la pasiva.', [1], [['Lunch serves here.'], ['Lunch is served here.'], ['Lunch is serve here.']], 'Busca «is» más participio.', '«Lunch is served here.»')],
        ['Errores comunes',
          mira('Cuatro errores de la **pasiva**.', [['The cake is make', 'The cake is made'], ['The doors is closed', 'The doors are closed'], ['by the table', '≠ quién'], ['I am washing the car.', 'activa']], [
            ['Después de «is» va el participio: «made», no «make».', [1], { 0: 'participio' }],
            ['Varias cosas piden «are»: «The doors are closed».', [3], { 1: 'varias' }],
            ['«By the table» es junto a la mesa: no dice quién.', [4, 5], { 2: 'lugar' }],
            ['En «I am washing» yo hago la acción: es activa.', [6, 7], { 3: 'yo hago' }],
            ['Pasiva solo si algo recibe la acción: be más participio.', [1, 3]],
          ], 'Participio tras be; are con varias; by + lugar no dice quién; I am washing es activa.'),
          toca('Toca las **dos** pasivas bien escritas.', [0, 3], [['The soup was served.'], ['The soup is serve.'], ['We are serving soup.'], ['The chairs are cleaned.']], 'Busca be más participio.', '«The soup was served» y «The chairs are cleaned».')],
        ['Paso a paso: activa o pasiva',
          mira('Para saberlo, pregunta: ¿el de adelante **hace** o **le hacen**?', [['Pedro grows carrots.'], ['Carrots are grown here.'], ['We are cooking lunch.'], ['Lunch will be cooked.'], ['A girl sold the cake.'], ['The cake was sold.']], [
            ['«Pedro grows»: Pedro hace. Es activa.', [0]],
            ['«Carrots are grown»: las zanahorias reciben. Pasiva.', [1]],
            ['«We are cooking»: cocinamos, con -ing: activa.', [2]],
            ['«Lunch will be cooked»: el almuerzo recibe la acción. Pasiva.', [3]],
            ['«A girl sold»: la niña hace. «The cake was sold»: al pastel le hacen.', [4, 5]],
          ], 'Activa: quien va adelante hace. Pasiva: le hacen, con be + participio.'),
          margen('Pon al margen activa o pasiva.', ['activa', 'pasiva'], [1, 0], [['The rooms were cleaned.'], ['Marta cleans the rooms.']], 'Pregunta quién hace la acción.', 'Were cleaned es pasiva; Marta cleans, activa.')],
        ['Paso a paso: lo dice o se deduce',
          mira('Una **regla** puede dejar pistas de lo que pasó.', [['Food is not allowed in the room,'], ['so we ate in the garden.'], ['The garden was green.']], [
            ['La regla: no se permite comida en el salón.', [0]],
            ['«So», por eso: comimos en el jardín. «Ate», comimos.', [1]],
            ['Se deduce que no comieron en el salón, aunque no se diga.', [0, 1]],
            ['El color del jardín está escrito: se dice.', [2]],
            ['Qué comieron no aparece en el texto.', []],
          ], 'Junta la regla con lo que hicieron: así se deduce.'),
          toca('«Dogs are not allowed, so Rex waited outside.» ¿Qué **se deduce**?', [1], [['Rex is a big animal.'], ['Rex is a dog.'], ['Rex likes chocolate.']], '¿Por qué una regla sobre perros dejó a Rex afuera?', 'Se deduce que Rex es un perro.')],
      ],
    },
    practica: {
      'Desde cero: la fábrica de chocolate': ['en-imagen'],
      'Desde cero: lo que se le hace al cacao': ['en-parejas'],
      'Lo que le pasa a algo': ['en-arma'],
      'Is, are y el participio': ['en-hueco', 'en-arma'],
      'Paso a paso: pasar al frente': ['en-arma'],
      'Paso a paso: seguir la fábrica': ['en-lee'],
      'Paso a paso: escoger is, was o will be': ['en-hueco'],
      'Paso a paso: completar un aviso': ['en-arma'],
      'Errores comunes': ['en-arma'],
      'Paso a paso: activa o pasiva': ['en-dialogo'],
      'Paso a paso: lo dice o se deduce': ['en-habla'],
    },
    cierre: 'Ya pasas oraciones a la pasiva, sigues procesos y sabes quién actúa y cuándo pasa.',
  });
}
;
//#archivo js/explora-sim-icf-cn.js
// Preicfes · Ciencias Naturales: simulaciones dentro de la explicación (spec 2026-12-01-preicfes-mejoras-aprendizaje).
// Cada idea que antes solo se leía ahora se prueba: se mueve una variable y se ve el efecto. Va después de las lecciones
// detalladas (explora-det-icf-cn-*.js): xpSuma añade la práctica al final del capítulo que explica esa idea.

// ---------------------------------------------------------------------------------------------- Electricidad: circuitos
xpSuma('icf-cn-electrico-1', {
  Ohm: [
    simHaz('circuito', 'La pila es de 6 V. Mueve la **resistencia** hasta que por el bombillo pasen exactamente **3 A**.',
      { v: { V: 6, R: 6 }, mueve: ['R'], hasta: c => simCasi(c.I, 3), sol: { R: 2 } },
      'Con el mismo voltaje, menos resistencia deja pasar más corriente.'),
    simHaz('circuito', 'La resistencia se queda en 4 Ω. Sube el **voltaje** de 4 V a 12 V y mira la corriente.',
      { v: { V: 4, R: 4 }, mueve: ['V'], hasta: (c, v) => v.V === 12, sol: { V: 12 },
        predice: { q: 'Si el voltaje se triplica, la corriente…', ops: ['se triplica', 'no cambia', 'baja a la tercera parte'], bien: 0,
          porque: 'Con la misma resistencia, la corriente crece en la misma proporción que el voltaje.' } },
      'Con la resistencia fija, corriente y voltaje son directamente proporcionales.'),
  ],
  Potencia: [
    simHaz('circuito', 'La resistencia es de 3 Ω. Busca el **voltaje** con que el bombillo gasta **12 W**.',
      { v: { V: 3, R: 3 }, mueve: ['V'], hasta: c => simCasi(c.P, 12), sol: { V: 6 } },
      'Potencia es voltaje por corriente: al doblar el voltaje, la potencia se multiplica por cuatro.'),
  ],
});

// ------------------------------------------------------------------------------------------------ Ondas: medir una onda
xpSuma('icf-cn-ondas-1', {
  'Medir una onda': [
    simHaz('onda', 'Arma una onda con **4 m** de longitud de onda y **3 cuadros** de amplitud.',
      { v: { f: 1, A: 1 }, hasta: (c, v) => simCasi(c.lam, 4) && v.A === 3, sol: { f: 2, A: 3 } },
      'La longitud de onda va de cresta a cresta; la amplitud, del centro a la cresta.'),
  ],
  'La rapidez': [
    simHaz('onda', 'La cuerda es la misma. Sube la **frecuencia** de 2 a 4 ondas por segundo y mira la longitud de onda.',
      { v: { f: 2, A: 2 }, mueve: ['f'], hasta: (c, v) => v.f === 4, sol: { f: 4 },
        predice: { q: 'En la misma cuerda, si la frecuencia se duplica, la longitud de onda…', ops: ['baja a la mitad', 'se duplica', 'queda igual'], bien: 0,
          porque: 'La rapidez la pone la cuerda: más ondas por segundo tienen que ser más cortas.' } },
      'En un mismo medio la rapidez no cambia: si sube la frecuencia, baja la longitud de onda.'),
  ],
});

// ---------------------------------------------------------------------------------- Materia: el tramo plano y la densidad
xpSuma('icf-cn-materia-1', {
  'El tramo plano': [
    simHaz('calienta', 'Sacas hielo a −40 °C y lo pones en la estufa. Avanza el **tiempo** hasta que todo el hielo se haya derretido.',
      { v: { t: 0 }, hasta: (c, v) => v.t >= 5, sol: { t: 5 },
        predice: { q: 'Mientras el hielo se derrite, la temperatura…', ops: ['se queda en 0 °C', 'sube poco a poco', 'baja'], bien: 0,
          porque: 'El calor que entra se gasta en soltar las partículas, no en subir la temperatura.' } },
      'Durante un cambio de estado la temperatura no cambia: la energía separa las partículas.'),
  ],
  Densidad: [
    simHaz('flota', 'El bloque pesa 100 g. Cambia su **volumen** hasta que flote con justo la **mitad** bajo el agua.',
      { v: { m: 100, vol: 50 }, mueve: ['vol'], hasta: c => simCasi(c.d, 0.5), sol: { vol: 200 } },
      'Lo que se hunde de un cuerpo que flota es su densidad comparada con la del agua.'),
    simHaz('flota', 'El volumen queda en 100 cm³. Sube la **masa** de 80 g a 160 g y mira qué hace el bloque.',
      { v: { m: 80, vol: 100 }, mueve: ['m'], hasta: (c, v) => v.m === 160, sol: { m: 160 },
        predice: { q: 'Mismo tamaño y el doble de masa. El bloque…', ops: ['se hunde', 'flota igual', 'flota más alto'], bien: 0,
          porque: 'El doble de masa en el mismo espacio es el doble de densidad: de 0.8 pasa a 1.6.' } },
      'No se hunde lo pesado sino lo denso: mucha masa en poco espacio.'),
  ],
});

// ------------------------------------------------------------------------------------------- Reacciones: ácidos, bases y pH
xpSuma('icf-cn-reacciones-3', {
  'Por diez': [
    simHaz('ph', 'El agua pura tiene pH 7. Busca el **pH** de una sustancia **1 000 veces más ácida**.',
      { v: { pH: 7 }, hasta: (c, v) => v.pH === 4, sol: { pH: 4 } },
      'Cada unidad de pH es un factor de 10: tres unidades son 10 · 10 · 10 = 1 000.'),
  ],
  'Neutralizar y diluir': [
    simHaz('neutraliza', 'En el vaso hay 6 gotas de ácido. Agrega **base** hasta que la mezcla quede **neutra**.',
      { v: { ac: 6, ba: 0 }, mueve: ['ba'], hasta: c => c.sobra === 0, sol: { ba: 6 } },
      'Neutralizar es emparejar: cada H⁺ con un OH⁻. Si sobra de alguno, ese manda.'),
  ],
});

// ------------------------------------------------------------------------------------------------ Herencia: genes y cruces
xpSuma('icf-cn-herencia-1', {
  'El cuadro': [
    simHaz('punnett', 'Cambia a los **dos progenitores** hasta que 1 de cada 4 hijos muestre el rasgo recesivo.',
      { v: { a: 0, b: 0 }, hasta: c => c.dom === 3, sol: { a: 1, b: 1 } },
      'Tres dominantes por cada recesivo solo sale de dos progenitores Aa.'),
  ],
  'Más difícil: el cruce de prueba': [
    simHaz('punnett', 'El progenitor 2 es **aa**. Mueve el **progenitor 1** hasta que salgan hijos de los dos rasgos.',
      { v: { a: 0, b: 2 }, mueve: ['a'], hasta: c => c.dom === 2, sol: { a: 1 },
        predice: { q: 'Si el progenitor 1 es Aa y el otro aa, los hijos con el rasgo recesivo serán…', ops: ['la mitad', 'ninguno', 'todos'], bien: 0,
          porque: 'El aa siempre da una a; el Aa da una A la mitad de las veces y una a la otra mitad.' } },
      'Cruzar con un aa delata al dominante: si aparece un recesivo, era Aa.'),
  ],
});

// ------------------------------------------------------------------------------------------ Ecosistemas: pirámide de energía
xpSuma('icf-cn-ecosistemas-1', {
  'La décima parte': [
    simHaz('piramide', 'Los productores captan 10 000 kJ. Busca el **nivel** al que solo llegan **10 kJ**.',
      { v: { E: 10000, n: 1 }, mueve: ['n'], hasta: c => simCasi(c.llega, 10), sol: { n: 4 } },
      'Tres pasos de la cadena dividen la energía entre 1 000: por eso hay pocos depredadores.'),
    simHaz('piramide', 'Una sequía deja a los productores con la mitad. Baja su **energía** de 10 000 a 5 000 kJ y mira a los carnívoros.',
      { v: { E: 10000, n: 3 }, mueve: ['E'], hasta: (c, v) => v.E === 5000, sol: { E: 5000 },
        predice: { q: 'Si los productores captan la mitad, a los carnívoros les llega…', ops: ['la mitad', 'lo mismo', 'la décima parte'], bien: 0,
          porque: 'Cada nivel recibe la décima parte del anterior: la mitad abajo es la mitad arriba.' } },
      'Lo que pasa en la base de la pirámide se siente, en la misma proporción, en todos los niveles.'),
  ],
});

// ------------------------------------------------------------------------------------------------------ Gases: las leyes
xpSuma('icf-cn-gases-1', {
  Boyle: [
    simHaz('gas', 'El gas está a 2 atm. Empuja el pistón: cambia el **volumen** hasta que la presión sea de **8 atm**.',
      { v: { V: 4, T: 300 }, mueve: ['V'], hasta: c => simCasi(c.P, 8), sol: { V: 1 },
        predice: { q: 'Si el volumen baja a la mitad (sin calentar), la presión…', ops: ['se duplica', 'baja a la mitad', 'no cambia'], bien: 0,
          porque: 'En la mitad del espacio, las partículas chocan el doble contra las paredes.' } },
      'A temperatura fija, presión por volumen no cambia: si uno se divide, la otra se multiplica.'),
  ],
  'Recipiente rígido': [
    simHaz('gas', 'El recipiente no cambia de tamaño. Sube la **temperatura** hasta que la presión sea el **doble**.',
      { v: { V: 4, T: 300 }, mueve: ['T'], hasta: c => simCasi(c.P, 4), sol: { T: 600 } },
      'A volumen fijo, la presión crece en la misma proporción que la temperatura en kelvin.'),
  ],
});

// ------------------------------------------------------------------------------------------- Movimiento: fuerzas y equilibrio
xpSuma('icf-cn-movimiento-2', {
  'Juntar las fuerzas': [
    ilHaz('empuje', 'Alguien empuja a la derecha con 8 N. Ajusta el **empuje a la izquierda** hasta dejar el carrito en equilibrio.',
      { v: { F1: 8, F2: 2, m: 2 }, mueve: ['F2'], hasta: c => c.neta === 0, sol: { F2: 8 } },
      'Equilibrio no es que no haya fuerzas: es que se anulan y la neta vale cero.'),
  ],
  'Fuerza, masa y aceleración': [
    ilHaz('empuje', 'La fuerza neta es de 8 N. Sube la **masa** de 2 kg a 4 kg con más pesas y mira la aceleración.',
      { v: { F1: 8, F2: 0, m: 2 }, mueve: ['m'], hasta: (c, v) => v.m === 4, sol: { m: 4 },
        predice: { q: 'Con la misma fuerza neta, si la masa se duplica, la aceleración…', ops: ['baja a la mitad', 'se duplica', 'no cambia'], bien: 0,
          porque: 'La misma fuerza repartida en el doble de masa acelera la mitad.' } },
      'La aceleración es la fuerza neta entre la masa: más masa, más cuesta cambiar el movimiento.'),
  ],
});

// ------------------------------------------------------------------------------------------------- Energía mecánica
xpSuma('icf-cn-energia-1', {
  'Dos formas': [
    simHaz('energia', 'El carro está quieto a 10 m. Baja su **altura** hasta que la energía cinética iguale a la potencial.',
      { v: { h: 10 }, hasta: c => simCasi(c.Ep, c.Ec), sol: { h: 5 } },
      'Sin roce, lo que baja la energía potencial es exactamente lo que sube la cinética.'),
  ],
  'El cuadrado': [
    simHaz('energia', 'Abajo el carro va a 14.1 m/s. Súbelo de 0 m hasta la **altura** donde va a la mitad: 7.1 m/s.',
      { v: { h: 0 }, hasta: c => simCasi(c.Ec, 50), sol: { h: 7.5 },
        predice: { q: 'Para ir a la mitad de la rapidez máxima, el carro necesita…', ops: ['un cuarto de la energía cinética', 'la mitad de la energía cinética', 'la misma energía cinética'], bien: 0,
          porque: 'La energía cinética va con el cuadrado de la rapidez: la mitad de rapidez es un cuarto.' } },
      'La energía cinética depende del cuadrado de la rapidez: doble rapidez, cuatro veces la energía.'),
  ],
});
;
//#archivo js/explora-sim-icf-sc.js
// Preicfes · Sociales y Ciudadanas: modelos manipulables dentro de la explicación (spec 2026-12-01-preicfes-mejoras-aprendizaje).
// Tres clases de ilustración para el componente: el modelo que se mueve (mercado), la línea de tiempo que se arma por causas
// y la fuente que se desarma en su argumento. Va después de las lecciones detalladas (explora-det-icf-sc-*.js).

// ------------------------------------------------------------------------------------------ Economía: oferta y demanda
xpSuma('icf-sc-economia-1', {
  'Oferta y demanda': [
    simHaz('mercado', 'La libra de fresa está a 9 mil pesos y sobra en los puestos. Mueve el **precio** hasta que no sobre ni falte.',
      { v: { p: 9, dem: 0, ofe: 0 }, mueve: ['p'], hasta: c => c.dif === 0, sol: { p: 6 } },
      'El precio de equilibrio es aquel donde lo que se ofrece iguala lo que se pide.'),
    simHaz('mercado', 'Llega una cosecha enorme. Sube la **cosecha** al máximo y busca el **precio** donde otra vez no sobra ni falta.',
      { v: { p: 6, dem: 0, ofe: 0 }, mueve: ['ofe', 'p'], hasta: (c, v) => v.ofe === 2 && c.dif === 0, sol: { ofe: 2, p: 4 },
        predice: { q: 'Hay mucha más fresa y las mismas ganas de comprarla. El precio de equilibrio…', ops: ['baja', 'sube', 'queda igual'], bien: 0,
          porque: 'Con más producto y la misma demanda, sobra: solo se vende todo a menor precio.' } },
      'Cuando la oferta crece y la demanda no, el precio de equilibrio baja y se vende más.'),
  ],
  'Más difícil: dos cambios a la vez': [
    simHaz('mercado', 'Mejora la cosecha y la fresa se pone de moda. Sube al máximo la **cosecha** y las **ganas**, y busca el equilibrio.',
      { v: { p: 9, dem: 0, ofe: 0 }, hasta: (c, v) => v.ofe === 2 && v.dem === 2 && c.dif === 0, sol: { ofe: 2, dem: 2, p: 6 },
        predice: { q: 'Suben a la vez la oferta y la demanda. Lo único seguro es que sube…', ops: ['la cantidad que se vende', 'el precio', 'nada: todo queda igual'], bien: 0,
          porque: 'La cosecha empuja el precio abajo y la moda arriba; las dos hacen vender más.' } },
      'Con dos cambios a la vez, mira hacia dónde empuja cada uno: pueden sumarse o anularse.'),
  ],
});

// ------------------------------------------------------------------------------- Historia: la independencia en una línea
xpSuma('icf-sc-historia-1', {
  'Más difícil: razones de afuera y de adentro': [
    xpLinea('Arma la cadena en la línea: el malestar que venía **de fondo**, el **detonante**, la respuesta criolla y la batalla que la decidió.',
      { hitos: [[1781, 'Comuneros'], [1808, 'Rey preso'], [1810, 'Juntas'], [1819, 'Boyacá']],
        pista: 'Primero la protesta comunera por los impuestos; luego España queda sin rey; después, las juntas.' },
      'El malestar venía de lejos; el rey preso en 1808 fue el detonante de las juntas de 1810.'),
  ],
});

// ---------------------------------------------------------------------------------- Fuentes: qué sostiene un discurso
xpSuma('icf-sc-fuentes-3', {
  'Más difícil: qué sostiene un discurso': [
    xpHaz('mapa', 'Un concejal habla en la plaza. Arma el **esqueleto** de su discurso: qué pide y con qué lo sostiene.', { oraciones: [
      { t: 'Vecinos, hoy cumplimos cien años como municipio.', nota: 'Es el saludo y la ocasión: ambienta el discurso, pero no pide ni sostiene nada.' },
      { t: 'Este municipio debe arreglar la vía al río antes que la plaza.', rol: 'tesis' },
      { t: 'Por esa vía sale toda la cosecha.', rol: 'razon' },
      { t: 'Cada invierno deja incomunicadas a tres veredas.', rol: 'razon' },
      { t: 'Dirán que la plaza es la cara del pueblo.', rol: 'objecion' },
      { t: 'Pero una cara bonita no llena los camiones.', rol: 'respuesta' },
    ] }, 'En un discurso, separa lo que emociona de lo que sostiene: la petición, sus razones y a quién contesta.'),
  ],
});
;
//#archivo js/explora-sim-icf-lc.js
// Preicfes · Lectura Crítica: el mapa de argumento (spec 2026-12-01-preicfes-mejoras-aprendizaje). El texto sigue siendo la
// escena, y ahora se le arma el esqueleto: tesis, razones, contraargumento y respuesta. Las oraciones que no entran (el tema,
// un recuerdo, un adorno) son las trampas de siempre y dicen por qué no sostienen nada.
// Va después de las lecciones detalladas (explora-det-icf-lc-*.js).
xpSuma('icf-lc-argumento-1', {
  'El otro lado': [
    xpHaz('mapa', 'Arma el **mapa** de este texto: qué defiende, con qué razones, qué le objetan y qué responde.', { oraciones: [
      { t: 'Muchos colegios prohíben el celular en clase.', nota: 'Eso dice de qué se habla: es el tema. Todavía no defiende nada.' },
      { t: 'El celular debería poder usarse en algunas clases.', rol: 'tesis' },
      { t: 'Con él se consulta un dato en segundos.', rol: 'razon' },
      { t: 'Además, casi todos los trabajos de hoy lo exigen.', rol: 'razon' },
      { t: 'Es cierto que distrae.', rol: 'objecion' },
      { t: 'Pero el profesor puede fijar los momentos de uso.', rol: 'respuesta' },
    ] }, 'Un argumento completo: tesis, razones que responden «¿por qué?», lo que diría el otro y su respuesta.'),
  ],
  'Más difícil: la tesis que llega al final': [
    xpHaz('mapa', 'Aquí la tesis **no** va de primera. Arma el mapa: busca la oración que todas las demás sostienen.', { oraciones: [
      { t: 'Mi abuela recuerda el barrio lleno de guayabos.', nota: 'Es un recuerdo que ambienta: no responde por qué hace falta la sombra.' },
      { t: 'A mediodía el cemento del parque quema y nadie sale.', rol: 'razon' },
      { t: 'Los niños terminan jugando en la calle, entre los carros.', rol: 'razon' },
      { t: 'Algunos dirán que sembrar árboles cuesta mucho.', rol: 'objecion' },
      { t: 'Pero más cuesta un parque que nadie puede usar.', rol: 'respuesta' },
      { t: 'Por eso el parque nuevo debe tener sombra antes que otra cancha.', rol: 'tesis' },
    ] }, 'La tesis no se reconoce por su lugar sino por su papel: es lo que las demás oraciones sostienen.'),
  ],
});

xpSuma('icf-lc-argumento-2', {
  'Más firme o más débil': [
    xpHaz('mapa', 'Antes de pesar un argumento hay que verlo armado. Pon cada oración en su casilla.', { oraciones: [
      { t: 'La ciclovía de los domingos debería extenderse al sábado.', rol: 'tesis' },
      { t: 'El domingo pasado la usaron doce mil personas.', rol: 'razon' },
      { t: 'A mí me encanta montar en bicicleta.', nota: 'Es un gusto de quien escribe: no le da a nadie más un motivo para aceptar la tesis.' },
      { t: 'Quienes la usan visitan menos al médico, según el hospital.', rol: 'razon' },
      { t: 'Los comerciantes temen perder clientes.', rol: 'objecion' },
    ] }, 'Un gusto personal no es una razón: una razón tiene que servirle también a quien no piensa igual.'),
  ],
});
;
//#archivo js/explora-sim-icf-en.js
// Preicfes · Inglés en situación (spec 2026-12-01-preicfes-mejoras-aprendizaje, segunda entrega): la conversación que se arma y
// el aviso que se cuelga en su lugar. Cada respuesta que suena parecida y no contesta dice por qué: son las trampas del examen
// (repetir una palabra, cambiar el auxiliar, contestar otra pregunta). Va después de las lecciones detalladas.
const enCharla = (texto, lugar, quien, turnos, fichas, idea) => xpHaz('charla', texto, { escena: lugar[2], lugar: { en: lugar[0], es: lugar[1] }, quien, turnos, fichas }, idea);
const enDice = (de, t, es) => ({ de, t, es });
const enHueco = (de, hueco) => ({ de, hueco });
// Pistas de los pasos de una lección, en su orden: salen cuando se falla por segunda vez.
const enPistas = t => { for (const [id, l] of Object.entries(t)) EXPLORA[id].pasos.filter(p => p.tipo === 'charla' || p.tipo === 'letrero').forEach((p, k) => { p.pista = l[k]; }); };

// ------------------------------------------------------------------------------------------- Conversaciones: preguntar
xpSuma('icf-en-dialogos-1', {
  'La palabra que pregunta': [
    enCharla('Clara pregunta en el paradero. Pon la **respuesta** que trae el dato que pide cada pregunta.', ['At the bus stop', 'en el paradero', 'paradero'], ['Clara', 'Driver'], [
      enDice(0, 'Excuse me, where does this bus go?', 'Disculpe, ¿adónde va este bus?'), enHueco(1, 0),
      enDice(0, 'And how long does it take?', '¿Y cuánto se demora?'), enHueco(1, 1),
      enDice(0, 'Great, thank you!', '¡Qué bien, gracias!'),
    ], [
      { t: 'About twenty minutes.', es: 'Unos veinte minutos.', ok: 1 },
      { t: 'To the city centre.', es: 'Al centro de la ciudad.', ok: 0 },
      { t: 'Yes, it does.', es: 'Sí, lo hace.', nota: '«Where» y «How long» piden un dato. «Yes, it does» solo contesta una pregunta de sí o no.' },
      { t: 'At seven o’clock.', es: 'A las siete en punto.', nota: 'Eso es una hora: contestaría «What time…?», no «Where» ni «How long».' },
    ], '«Where» pide un lugar y «How long» una duración: la primera palabra dice qué dato esperar.'),
  ],
  'El auxiliar se repite': [
    enCharla('Dos compañeros se conocen. Pon la **respuesta corta** que usa el mismo verbo pequeño de la pregunta.', ['At school', 'en el colegio', 'colegio'], ['Luis', 'Emma'], [
      enDice(0, 'Hi! Do you live near here?', '¡Hola! ¿Vives cerca de aquí?'), enHueco(1, 0),
      enDice(0, 'Is your house far from school?', '¿Tu casa queda lejos del colegio?'), enHueco(1, 1),
    ], [
      { t: 'Yes, I am.', es: 'Sí, lo soy.', nota: 'La pregunta empieza con «Do», así que la respuesta corta lleva «do», no «am».' },
      { t: 'No, it isn’t.', es: 'No, no queda.', ok: 1 },
      { t: 'Yes, I do.', es: 'Sí, vivo.', ok: 0 },
      { t: 'No, it doesn’t.', es: 'No, no lo hace.', nota: 'La pregunta empieza con «Is»: la respuesta corta lleva «isn’t», no «doesn’t».' },
    ], 'La respuesta corta repite el auxiliar de la pregunta: «Do you…?» → «I do»; «Is it…?» → «it isn’t».'),
  ],
  'La trampa de la palabra repetida': [
    enCharla('En la tienda preguntan por un precio. Cuidado: una respuesta **repite una palabra** y no contesta.', ['In a shop', 'en una tienda', 'tienda'], ['Customer', 'Seller'], [
      enDice(0, 'How much is this umbrella?', '¿Cuánto cuesta esta sombrilla?'), enHueco(1, 0),
      enDice(0, 'OK, I’ll take it.', 'Bueno, la llevo.'),
    ], [
      { t: 'It’s a big umbrella.', es: 'Es una sombrilla grande.', nota: 'Repite «umbrella», pero no dice el precio. «How much» pide cuánto cuesta.' },
      { t: 'It’s ten dollars.', es: 'Cuesta diez dólares.', ok: 0 },
      { t: 'Yes, it’s mine.', es: 'Sí, es mía.', nota: 'Dice de quién es la sombrilla. Nadie preguntó eso: preguntaron el precio.' },
    ], 'Repetir una palabra de la pregunta no es responderla: mira qué dato pide.'),
  ],
});

// ----------------------------------------------------------------------------------------------- Conversaciones: cortesía
xpSuma('icf-en-dialogos-2', {
  'Pedir y ofrecer': [
    enCharla('Una vendedora ofrece ayuda. Pon lo que diría un cliente **amable** en cada momento.', ['In a clothes shop', 'en una tienda de ropa', 'ropa'], ['Assistant', 'Customer'], [
      enDice(0, 'Good morning. Can I help you?', 'Buenos días. ¿Le puedo ayudar?'), enHueco(1, 0),
      enDice(0, 'Would you like to try this one on?', '¿Le gustaría medirse esta?'), enHueco(1, 1),
    ], [
      { t: 'Yes, I can.', es: 'Sí, yo puedo.', nota: '«Can I help you?» ofrece ayuda. No pregunta qué sabes hacer: se acepta o se rechaza.' },
      { t: 'Yes, I’d love to.', es: 'Sí, me encantaría.', ok: 1 },
      { t: 'Yes, please. I’m looking for a jacket.', es: 'Sí, por favor. Busco una chaqueta.', ok: 0 },
      { t: 'Yes, I like.', es: '(mal dicho)', nota: '«Would you like to…?» invita a hacer algo: se contesta «I’d love to», no «I like».' },
    ], 'Una oferta se acepta con «Yes, please» o «I’d love to», y se rechaza con «No, thanks».'),
  ],
  'Quejas, gracias y disculpas': [
    enCharla('Alguien se disculpa y alguien agradece. Pon la **respuesta de cortesía** que corresponde a cada una.', ['At a café', 'en una cafetería', 'cafe'], ['Waiter', 'Sara'], [
      enDice(0, 'I’m so sorry, your coffee is late.', 'Qué pena, su café se demoró.'), enHueco(1, 0),
      enDice(0, 'Here you are. Thank you for waiting.', 'Aquí tiene. Gracias por esperar.'), enHueco(1, 1),
    ], [
      { t: 'You’re welcome.', es: 'Con gusto.', ok: 1 },
      { t: 'Me too.', es: 'Yo también.', nota: '«Me too» es para decir que a ti te pasa lo mismo. Aquí alguien se disculpa o da las gracias.' },
      { t: 'Don’t worry about it.', es: 'No se preocupe.', ok: 0 },
    ], 'A una disculpa: «Don’t worry about it». A un «thank you»: «You’re welcome».'),
  ],
});

// --------------------------------------------------------------------------------------------- Conversaciones: reaccionar
xpSuma('icf-en-dialogos-3', {
  'Cómo se siente': [
    enCharla('Un amigo te cuenta una noticia buena y una mala. Pon la **reacción** que le corresponde a cada una.', ['After class', 'después de clase', 'colegio'], ['Tom', 'You'], [
      enDice(0, 'Guess what! I passed my driving test.', '¡Adivina! Pasé el examen de conducción.'), enHueco(1, 0),
      enDice(0, 'But my grandmother is in hospital.', 'Pero mi abuela está en el hospital.'), enHueco(1, 1),
    ], [
      { t: 'I’m sorry to hear that.', es: 'Lamento oír eso.', ok: 1 },
      { t: 'You’re welcome.', es: 'Con gusto.', nota: '«You’re welcome» solo responde a «thank you». Aquí nadie dio las gracias.' },
      { t: 'Well done!', es: '¡Bien hecho!', ok: 0 },
      { t: 'Never mind.', es: 'No importa.', nota: '«Never mind» le quita importancia a algo. Ante una noticia triste suena frío.' },
    ], 'La reacción sigue a la noticia: «Well done!» para lo bueno, «I’m sorry to hear that» para lo malo.'),
  ],
  'Planes y promesas': [
    enCharla('Están armando un plan para el sábado. Pon la respuesta que **acepta** y la que **cambia** el plan.', ['On the phone', 'por teléfono', 'casa'], ['Nina', 'Paul'], [
      enDice(0, 'Shall we go to the lake on Saturday?', '¿Vamos al lago el sábado?'), enHueco(1, 0),
      enDice(0, 'Let’s meet at six in the morning.', 'Encontrémonos a las seis de la mañana.'), enHueco(1, 1),
    ], [
      { t: 'That’s too early. How about eight?', es: 'Es muy temprano. ¿Qué tal a las ocho?', ok: 1 },
      { t: 'Yes, I do.', es: 'Sí, lo hago.', nota: '«Shall we…?» propone un plan. No es una pregunta con «do»: se contesta «Good idea» o «I’d rather not».' },
      { t: 'Good idea!', es: '¡Buena idea!', ok: 0 },
    ], 'A una propuesta («Shall we…?», «Let’s…») se responde aceptando, rechazando o proponiendo otra cosa.'),
  ],
});

// ------------------------------------------------------------------------------------------------- Avisos en su lugar
xpSuma('icf-en-avisos-1', {
  '¿Dónde está el aviso?': [
    xpHaz('letrero', 'Cuelga cada **aviso** en el lugar donde lo verías. Busca la palabra que delata el lugar.', { lugares: ['library', 'pool', 'restaurant'], avisos: [
      { t: 'No diving in the shallow end', es: 'Prohibido lanzarse en la parte baja', ok: 1, clave: 'diving', nota: '«Diving» es lanzarse al agua: eso solo pasa en una piscina.' },
      { t: 'Please wait here to be seated', es: 'Espere aquí a que le den mesa', ok: 2, clave: 'seated', nota: 'Que te sienten en una mesa («be seated») pasa en un restaurante.' },
      { t: 'Return books by Friday', es: 'Devuelva los libros antes del viernes', ok: 0, clave: 'books', nota: 'Devolver libros («return books») delata una biblioteca.' },
    ] }, 'Un aviso casi nunca dice dónde está: lo delata una palabra que solo cabe en ese lugar.'),
  ],
  'Más difícil: el lugar que comparte una palabra': [
    xpHaz('letrero', 'Los tres avisos hablan de **fish**. Cuélgalos donde se verían: la palabra repetida no ayuda, busca la otra.', { lugares: ['market', 'aquarium', 'restaurant'], avisos: [
      { t: 'Please do not feed the fish', es: 'Por favor no alimente a los peces', ok: 1, clave: 'feed', nota: 'Solo se alimenta («feed») a peces vivos: están en un acuario.' },
      { t: 'Fish of the day: ask your waiter', es: 'Pescado del día: pregunte al mesero', ok: 2, clave: 'waiter', nota: 'El mesero («waiter») atiende en un restaurante.' },
      { t: 'Fresh fish: two kilos for the price of one', es: 'Pescado fresco: dos kilos por el precio de uno', ok: 0, clave: 'kilos', nota: 'Se vende por kilos y con oferta: es un puesto de la plaza de mercado.' },
    ] }, 'Si varios lugares comparten una palabra, esa no decide: decide la que solo cabe en uno.'),
  ],
});

enPistas({
  'icf-en-dialogos-1': ['Mira la primera palabra de cada pregunta: una pide un lugar y la otra, cuánto tiempo.',
    'Fíjate con qué verbo pequeño empieza cada pregunta: ese mismo va en la respuesta.',
    'La pregunta empieza con «How much»: busca la respuesta que trae una cantidad de dinero.'],
  'icf-en-dialogos-2': ['Primero te ofrecen ayuda y luego te invitan a medirte algo: acepta las dos con cortesía.',
    'Una frase le quita importancia a la demora; la otra contesta a las gracias.'],
  'icf-en-dialogos-3': ['Una noticia es alegre y la otra triste: cada una pide un tono distinto.', 'Primero dile que sí al plan; después, pídele cambiar la hora.'],
  'icf-en-avisos-1': ['Busca en cada aviso la cosa o la acción que solo existe en uno de los tres lugares.', 'No mires «fish»: mira qué se hace con el pescado en cada aviso.'],
});
;
//#archivo js/explora-sim-icf-en-2.js
// Preicfes · Inglés en situación, mundos de base (spec 2026-12-01-preicfes-mejoras-aprendizaje, segunda entrega): una
// conversación ilustrada por lección, en el lugar donde esas palabras se usan. Va después de explora-sim-icf-en.js.

// ------------------------------------------------------------------------------------------------ Primeros pasos: to be
xpSuma('icf-en-base-1', {
  'Preguntar y contestar': [
    enCharla('Primer día de clase. Pon la respuesta que usa bien **am**, **is** o **are**.', ['At school', 'en el colegio', 'colegio'], ['Teacher', 'Student'], [
      enDice(0, 'Hello! Are you a new student?', '¡Hola! ¿Eres un estudiante nuevo?'), enHueco(1, 0),
      enDice(0, 'Is your sister at this school too?', '¿Tu hermana también está en este colegio?'), enHueco(1, 1),
    ], [
      { t: 'Yes, I is.', es: '(mal dicho)', nota: 'Con «I» siempre va «am»: «Yes, I am». «Is» es para he, she o it.' },
      { t: 'No, she isn’t.', es: 'No, ella no.', ok: 1 },
      { t: 'Yes, I am.', es: 'Sí, lo soy.', ok: 0 },
      { t: 'No, you aren’t.', es: 'No, tú no.', nota: 'Preguntan por «your sister» (ella): la respuesta habla de «she», no de «you».' },
    ], 'La respuesta cambia la persona: «Are you…?» → «I am»; «Is your sister…?» → «she is».'),
  ],
});

// ----------------------------------------------------------------------------------------------- Everyday words: tienda
xpSuma('icf-en-palabras-1', {
  'En la tienda: precios': [
    enCharla('Vas por fruta. Pon lo que dice la **vendedora** en cada momento.', ['At the market', 'en la plaza', 'mercado'], ['You', 'Seller'], [
      enDice(0, 'Good morning. How much are the apples?', 'Buenos días. ¿A cómo las manzanas?'), enHueco(1, 0),
      enDice(0, 'Can I have six, please?', '¿Me da seis, por favor?'), enHueco(1, 1),
    ], [
      { t: 'Here you are.', es: 'Aquí tiene.', ok: 1 },
      { t: 'They are red.', es: 'Son rojas.', nota: 'Dice el color. «How much» pregunta el precio, no cómo son.' },
      { t: 'They’re two dollars a kilo.', es: 'A dos dólares el kilo.', ok: 0 },
      { t: 'There are six.', es: 'Hay seis.', nota: '«How much are…?» pide un precio; «There are six» dice cuántas hay.' },
    ], '«How much…?» pide el precio; al entregar algo se dice «Here you are».'),
  ],
});

// ------------------------------------------------------------------------------------------------ Everyday words: salud
xpSuma('icf-en-palabras-2', {
  'Me duele': [
    enCharla('Estás en el consultorio. Pon lo que le contestas a la **doctora**.', ['At the doctor’s', 'en el consultorio', 'medico'], ['Doctor', 'You'], [
      enDice(0, 'Good afternoon. What’s the matter?', 'Buenas tardes. ¿Qué te pasa?'), enHueco(1, 0),
      enDice(0, 'How long have you had it?', '¿Hace cuánto lo tienes?'), enHueco(1, 1),
      enDice(0, 'Take this and drink a lot of water.', 'Toma esto y bebe mucha agua.'),
    ], [
      { t: 'Since yesterday.', es: 'Desde ayer.', ok: 1 },
      { t: 'I’m a student.', es: 'Soy estudiante.', nota: '«What’s the matter?» pregunta qué te duele o qué te pasa, no a qué te dedicas.' },
      { t: 'My head hurts.', es: 'Me duele la cabeza.', ok: 0 },
      { t: 'It’s long.', es: 'Es largo.', nota: '«How long» aquí pregunta por tiempo: desde cuándo. No pide una medida.' },
    ], '«What’s the matter?» pregunta qué te pasa; «How long…?» pide desde cuándo.'),
  ],
});

// ------------------------------------------------------------------------------------------- Everyday words: en la calle
xpSuma('icf-en-palabras-4', {
  'Cómo llegar': [
    enCharla('Un turista está perdido. Pon lo que le **contestas** en cada momento.', ['In the street', 'en la calle', 'calle'], ['Tourist', 'You'], [
      enDice(0, 'Excuse me, where is the bank?', 'Disculpe, ¿dónde queda el banco?'), enHueco(1, 0),
      enDice(0, 'Is it far?', '¿Queda lejos?'), enHueco(1, 1),
      enDice(0, 'Thanks a lot!', '¡Muchas gracias!'),
    ], [
      { t: 'No, it’s five minutes on foot.', es: 'No, queda a cinco minutos a pie.', ok: 1 },
      { t: 'It opens at nine.', es: 'Abre a las nueve.', nota: 'Dice a qué hora abre. Preguntaron dónde queda y si está lejos.' },
      { t: 'Go straight and turn left.', es: 'Siga derecho y voltee a la izquierda.', ok: 0 },
    ], 'A «Where is…?» se contesta con el camino; a «Is it far?», con la distancia o el tiempo.'),
  ],
});

// -------------------------------------------------------------------------------------------- El verbo: todos los días
xpSuma('icf-en-verbos-1', {
  'Do y does': [
    enCharla('Hablan de la rutina. Pon la respuesta con **do** o **does** según de quién se hable.', ['At home', 'en la casa', 'casa'], ['Ana', 'Ben'], [
      enDice(0, 'Do you get up early?', '¿Te levantas temprano?'), enHueco(1, 0),
      enDice(0, 'Does your brother walk to school?', '¿Tu hermano va a pie al colegio?'), enHueco(1, 1),
    ], [
      { t: 'No, he doesn’t. He takes the bus.', es: 'No. Él coge el bus.', ok: 1 },
      { t: 'Yes, I does.', es: '(mal dicho)', nota: '«Does» es solo para he, she o it. Con «I» se dice «Yes, I do».' },
      { t: 'Yes, I do. At six.', es: 'Sí. A las seis.', ok: 0 },
      { t: 'No, he don’t.', es: '(mal dicho)', nota: 'Con «he» el auxiliar es «does»: «he doesn’t», no «he don’t».' },
    ], '«Do» va con I, you, we, they; «does», con he, she, it. La respuesta corta usa el mismo.'),
  ],
});

// ---------------------------------------------------------------------------------------------- Advice, rules and if
xpSuma('icf-en-modales-1', {
  'Should: un consejo': [
    enCharla('En el club, un amigo pide un consejo y pregunta por una regla. Pon **should** y **have to** donde van.', ['At the sports club', 'en el club deportivo', 'club'], ['Leo', 'Coach'], [
      enDice(0, 'My legs hurt after every game.', 'Me duelen las piernas después de cada partido.'), enHueco(1, 0),
      enDice(0, 'Do I have to wear a cap in the pool?', '¿Tengo que usar gorro en la piscina?'), enHueco(1, 1),
    ], [
      { t: 'Yes, you do. It’s a club rule.', es: 'Sí. Es una regla del club.', ok: 1 },
      { t: 'You should drink water.', es: 'Deberías tomar agua.', nota: 'Es un buen consejo, pero no contesta: preguntaron por una regla, y esa se responde con «have to».' },
      { t: 'You should stretch before you play.', es: 'Deberías estirar antes de jugar.', ok: 0 },
    ], '«Should» aconseja (puedes no hacerlo); «have to» obliga (es la regla).'),
  ],
});

enPistas({
  'icf-en-base-1': ['Mira de quién habla cada pregunta: de ti («you») o de tu hermana («she»).'],
  'icf-en-palabras-1': ['La primera pregunta pide un precio; en la segunda te piden que entregues algo.'],
  'icf-en-palabras-2': ['Primero cuenta qué te duele; después, desde cuándo.'],
  'icf-en-palabras-4': ['Primero el camino para llegar; después, qué tan lejos queda.'],
  'icf-en-verbos-1': ['Una pregunta habla de ti («you») y la otra de tu hermano («he»): cambia el auxiliar.'],
  'icf-en-modales-1': ['El dolor de piernas pide un consejo; el gorro de la piscina es una regla del club.'],
});
;
//#archivo js/explora-sim-icf-cn-2.js
// Preicfes · Ciencias Naturales: segunda tanda de simulaciones dentro de la explicación (spec
// 2026-12-01-preicfes-mejoras-aprendizaje). Va después de explora-sim-icf-cn.js.

// ------------------------------------------------------------------------------------------------ Calor: mezclar agua
xpSuma('icf-cn-energia-2', {
  'Más difícil: mezclar cantidades distintas': [
    simHaz('mezcla', 'Hay agua a 80 °C y a 20 °C. Cambia los **vasos** de cada una hasta que la mezcla quede a **35 °C**.',
      { v: { a: 2, b: 2 }, hasta: c => simCasi(c.T, 35), sol: { a: 1, b: 3 },
        predice: { q: 'Un vaso a 80 °C y tres a 20 °C. La mezcla queda…', ops: ['en 50 °C', 'más cerca de 20 °C', 'más cerca de 80 °C'], bien: 1,
          porque: 'Hay tres veces más agua fría: su temperatura pesa tres veces más en la mezcla.' } },
      'La temperatura final no es el promedio simple: pesa más la que tiene más cantidad.'),
  ],
});

// --------------------------------------------------------------------------------------------------- Célula: ósmosis
xpSuma('icf-cn-celula-1', {
  'El agua busca lo salado': [
    simHaz('osmosis', 'La célula está en agua casi sin sal y se hincha. Sube la **sal de afuera** hasta que ni entre ni salga agua de más.',
      { v: { fuera: 1 }, hasta: c => c.neto === 0, sol: { fuera: 5 } },
      'El agua pasa hacia el lado más salado hasta que los dos lados quedan iguales.'),
    simHaz('osmosis', 'Ahora pásala a agua de mar: sube la **sal de afuera** hasta 10 y mira qué le pasa.',
      { v: { fuera: 5 }, hasta: (c, v) => v.fuera === 10, sol: { fuera: 10 },
        predice: { q: 'En agua mucho más salada que ella, la célula…', ops: ['se hincha', 'se arruga', 'queda igual'], bien: 1,
          porque: 'El agua sale hacia donde hay más sal, y la célula pierde volumen.' } },
      'En un medio más salado la célula pierde agua; en uno menos salado, la gana.'),
  ],
});

// ------------------------------------------------------------------------------------------------- Luz: rebotar y doblarse
xpSuma('icf-cn-ondas-2', {
  Rebotar: [
    simHaz('rayo', 'El rayo llega a 70° de la normal. Cambia el **ángulo con que llega** hasta que rebote a **40°**.',
      { v: { i: 70, n: 1.5 }, mueve: ['i'], hasta: c => c.refl === 40, sol: { i: 40 } },
      'La luz rebota con el mismo ángulo con que llega, medido desde la normal.'),
  ],
  Doblarse: [
    simHaz('rayo', 'Abajo hay aire y la luz sigue derecho. Cambia el **material de abajo** por el que más la frena.',
      { v: { i: 40, n: 1 }, mueve: ['n'], hasta: (c, v) => v.n === 2, sol: { n: 2 },
        predice: { q: 'Al pasar del aire a un material que la frena, el rayo…', ops: ['se aleja de la normal', 'se acerca a la normal', 'sigue derecho'], bien: 1,
          porque: 'El lado del rayo que entra primero se frena antes, y el rayo gira hacia la normal.' } },
      'Al entrar a un medio donde viaja más lento, la luz se acerca a la normal; al salir, se aleja.'),
  ],
});

// ------------------------------------------------------------------------------------------------------- El átomo
xpSuma('icf-cn-atomo-1', {
  'Tres partículas': [
    simHaz('atomo', 'Empiezas con hidrógeno. Arma un átomo de **carbono** neutro con masa **14**.',
      { v: { p: 1, n: 0, e: 1 }, hasta: c => c.sim === 'C' && c.masa === 14 && c.carga === 0, sol: { p: 6, n: 8, e: 6 } },
      'Protones: qué elemento es. Protones más neutrones: su masa. Electrones iguales a protones: neutro.'),
  ],
  'Isótopos e iones': [
    simHaz('atomo', 'Este es oxígeno neutro. Conviértelo en un **ion de carga 2−** sin que deje de ser oxígeno.',
      { v: { p: 8, n: 8, e: 8 }, hasta: (c, v) => v.p === 8 && c.carga === -2, sol: { e: 10 },
        predice: { q: 'Para volverlo un ion sin cambiar de elemento hay que mover…', ops: ['los protones', 'los neutrones', 'los electrones'], bien: 2,
          porque: 'Los protones definen el elemento; la carga cambia al ganar o perder electrones.' } },
      'Un ion cambia sus electrones; un isótopo, sus neutrones. Si cambian los protones, es otro elemento.'),
  ],
});

// ---------------------------------------------------------------------------------------------- Disoluciones: diluir
xpSuma('icf-cn-gases-2', {
  Diluir: [
    simHaz('diluye', 'Hay 40 g de soluto en 2 L. Agrega agua: sube el **volumen** hasta que la concentración baje a la **mitad**.',
      { v: { g: 40, V: 2 }, mueve: ['V'], hasta: c => simCasi(c.conc, 10), sol: { V: 4 },
        predice: { q: 'Al agregar agua, los gramos de soluto que hay en el vaso…', ops: ['bajan a la mitad', 'no cambian', 'suben'], bien: 1,
          porque: 'Solo se agregó agua: el mismo soluto queda repartido en más volumen.' } },
      'Diluir no quita soluto: lo reparte en más volumen. El doble de volumen da la mitad de concentración.'),
  ],
});
;
//#archivo js/explora-sim-icf-sc-2.js
// Preicfes · Sociales y Ciudadanas: segunda tanda (spec 2026-12-01-preicfes-mejoras-aprendizaje): inflación y tres líneas de
// tiempo que se arman por causas. Va después de explora-sim-icf-sc.js.

// ------------------------------------------------------------------------------------------------ Economía: inflación
xpSuma('icf-sc-economia-2', {
  Inflación: [
    simHaz('precios', 'Los precios subieron 10 %. Sube el **salario** hasta que alcance para las mismas 10 canastas.',
      { v: { s: 0, i: 10 }, mueve: ['s'], hasta: c => c.alcanza === 10, sol: { s: 10 } },
      'Si el salario sube lo mismo que los precios, se compra lo mismo: el salario real no cambió.'),
    simHaz('precios', 'Este año los precios subieron 15 %. Sube el **salario** solo 5 % y mira cuántas canastas alcanzas.',
      { v: { s: 0, i: 15 }, mueve: ['s'], hasta: (c, v) => v.s === 5, sol: { s: 5 },
        predice: { q: 'El salario sube 5 % y los precios 15 %. Con ese salario se compra…', ops: ['más que antes', 'lo mismo', 'menos que antes'], bien: 2,
          porque: 'Hay más plata en el bolsillo, pero cada cosa subió más: el salario real bajó.' } },
      'Un aumento de salario menor que la inflación es, en la práctica, una pérdida de poder de compra.'),
  ],
});

// ---------------------------------------------------------------------------------------- Historia: el siglo XIX
xpSuma('icf-sc-historia-2', {
  'Más difícil: guerras civiles y un país que se parte': [
    xpLinea('Arma la línea: del país de **estados casi sueltos** al país que **pierde un pedazo**.',
      { hitos: [[1863, 'Federalismo'], [1886, 'Centralismo'], [1899, 'Mil Días'], [1903, 'Sin Panamá']],
        pista: 'Primero los estados con mucho poder; luego el poder vuelve al centro; después la guerra y la separación.' },
      'El péndulo entre federalismo y centralismo terminó en guerra, y la guerra dejó al país sin Panamá.'),
  ],
});

// ----------------------------------------------------------------------------------------- Historia: el siglo XX
xpSuma('icf-sc-historia-3', {
  'Un pacto con puerta cerrada': [
    xpLinea('Arma la línea del siglo XX: de la **huelga reprimida** al pacto de dos partidos y a la **nueva Constitución**.',
      { hitos: [[1928, 'Bananeras'], [1948, '9 de abril'], [1958, 'Frente Nacional'], [1991, 'Constitución']],
        pista: 'Primero la huelga; veinte años después, el asesinato de un líder; luego el pacto, y al final la apertura.' },
      'La violencia llevó al pacto de dos partidos, y la exclusión de ese pacto, a pedir una Constitución más abierta.'),
  ],
});

// -------------------------------------------------------------------------------------- El mundo: de una guerra a otra
xpSuma('icf-sc-mundo-2', {
  'De una guerra a otra': [
    xpLinea('Arma la cadena que va de una guerra mundial a la otra: la paz que **humilla** y la **crisis** van en medio.',
      { hitos: [[1914, 'Gran Guerra'], [1919, 'Versalles'], [1929, 'Crisis del 29'], [1939, 'Segunda Guerra']],
        pista: 'La guerra termina con un tratado; diez años después llega la crisis; con ella crecen los extremismos.' },
      'Una paz que castiga y una crisis económica prepararon el terreno de la Segunda Guerra.'),
  ],
});
;
//#archivo js/explora-cn-medir.js
// Ciencias del Preicfes, mundo medir: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  const r2 = x => Math.round(x * 100) / 100;
  const fmt = x => String(r2(x));
  // Columna con escala: probeta, báscula, dinamómetro o jeringa. o = { x, w, y0 (abajo), h, min, max, marca, et, uni, cls }.
  const Yv = (o, x) => o.y0 - (x - o.min) / (o.max - o.min) * o.h;
  const columna = (K, o, val) => {
    const w = o.w || 56, top = o.y0 - o.h, yv = Yv(o, val);
    let s = val > o.min ? K.r(o.x + 2, yv, w - 4, o.y0 - yv - 2, o.cls || 'fa', 3) : '';
    s += K.pl([[o.x, top - 6], [o.x, o.y0], [o.x + w, o.y0], [o.x + w, top - 6]], 'gr');
    for (let k = o.min; k <= o.max + 1e-9; k += o.marca) {
      const y = Yv(o, k), big = Math.abs((k - o.min) / o.et - Math.round((k - o.min) / o.et)) < 1e-9;
      s += K.l(o.x + w, y, o.x + w + (big ? 10 : 5), y, 'lm') + (big ? K.t(o.x + w + 14, y + 4, fmt(k), 's tm', 'start') : '');
    }
    return s + (o.uni ? K.t(o.x + w + 14, top - 12, o.uni, 's tm', 'start') : '');
  };
  const sube = (k, o) => ({ k, min: o.min, max: o.max, paso: o.paso, cara: 'v', en: v => [o.x + (o.w || 56) / 2, Yv(o, v[k])], de: (x, y) => o.min + (o.y0 - y) / o.h * (o.max - o.min) });
  // Plano de una gráfica: abajo de 0 a xm (marcas cada sx), a la izquierda de 0 a ym (rayas cada sy, número cada et).
  const G = { x0: 56, y0: 160, W: 250, H: 120 };
  const px = (o, a) => G.x0 + a / o.xm * G.W, py = (o, b) => G.y0 - b / o.ym * G.H;
  const plano = (K, o) => {
    let s = '';
    for (let a = 0; a <= o.xm + 1e-9; a += o.sx) s += K.l(px(o, a), G.y0, px(o, a), G.y0 - G.H, 'ls') + K.t(px(o, a), G.y0 + 22, fmt(a), 's tm');
    for (let b = 0; b <= o.ym + 1e-9; b += o.sy) s += K.l(G.x0, py(o, b), G.x0 + G.W, py(o, b), 'ls') + (Math.abs(b / o.et - Math.round(b / o.et)) < 1e-9 ? K.t(G.x0 - 8, py(o, b) + 4, fmt(b), 's tm', 'end') : '');
    s += K.l(G.x0, G.y0, G.x0 + G.W + 6, G.y0, 'lm') + K.l(G.x0, G.y0, G.x0, G.y0 - G.H - 6, 'lm');
    return s + K.t(G.x0 + G.W, G.y0 + 38, o.ex, 's ta', 'end') + K.t(12, 22, o.ey, 's tg', 'start');
  };

  // ───────────────────────────────── medir-1: (primera de la ruta, sin conecta) prepara medir-2 con la báscula en gramos
  const BAS = { x: 150, w: 50, y0: 176, h: 140, min: 0, max: 2000, marca: 100, et: 500, paso: 100, uni: 'gramos' };
  const bascula = (v, K) => K.r(30, 120, 86, 56, 'fg', 10) + K.t(73, 144, 'arroz', 's') + K.t(73, 162, '1.5 kg', 's tg')
    + columna(K, BAS, v.g) + K.ar(126, 148, 144, 148, 'lm');
  xpCambia('icf-cn-medir-1', {
    '$': { ...xpHaz('dibujo', 'Una bolsa de arroz dice **1.5 kg**, pero la báscula marca en **gramos**. Arrastra la aguja hasta esa masa: en la lección que sigue medirás masas así, en gramos y kilos.', {
      dib: bascula, v: { g: 0 }, metas: { g: 1500 }, alto: 204,
      manijas: [sube('g', BAS)],
      lee: v => `$${v.g} \\div 1\\,000 = ${r2(v.g / 1000)} \\text{ kg}$`, dice: () => 'Kilo quiere decir mil: cuenta cuántos gramos hay en un kilo y medio.',
    }, 'Kilo es mil: $1.5 \\cdot 1\\,000 = 1\\,500$ g. De kilos a gramos, el punto corre tres lugares a la derecha.'), prepara: 'icf-cn-medir-2' },
  });

  // ───────────────────────────────── medir-2: conecta medir-1 (mili) y prepara movimiento-3 (el peso en la Luna)
  const JAR = { x: 140, w: 64, y0: 180, h: 144, min: 0, max: 500, marca: 25, et: 100, paso: 25, uni: 'mL', cls: 'fa' };
  const jarra = (v, K) => columna(K, JAR, v.m) + K.t(70, 100, 'leche', 's tm') + K.t(70, 120, '0.35 L', 's tg');
  const DIN = { x: 196, w: 40, y0: 176, h: 140, min: 0, max: 20, marca: 1, et: 5, paso: 1, uni: 'newtons', cls: 'fg' };
  const dinamo = (v, K) => {
    const y = Math.min(Yv(DIN, v.p), 156);
    return K.t(80, 22, 'en la Luna', 's tg') + columna(K, DIN, v.p) + K.l(150, 30, 150, y, 'lm d') + K.l(150, y, 196, y, 'lm')
      + K.r(110, y + 4, 80, 40, 'ff', 10) + K.t(150, y + 22, 'mochila', 's') + K.t(150, y + 38, '5 kg', 's tm');
  };
  xpCambia('icf-cn-medir-2', {
    '^': { ...xpHaz('dibujo', 'Ya sabes de prefijos: **mili** es la milésima parte. Una receta pide **0.35 L** de leche. Arrastra el nivel de la jarra, marcada en **mL**, hasta esa cantidad.', {
      dib: jarra, v: { m: 0 }, metas: { m: 350 }, alto: 204,
      manijas: [sube('m', JAR)],
      lee: v => `$${v.m} \\div 1\\,000 = ${r2(v.m / 1000)} \\text{ L}$`, dice: () => 'Un litro tiene mil mililitros: pasa de litros a mililitros corriendo el punto.',
    }, '$0.35 \\cdot 1\\,000 = 350$ mL: de litros a mililitros el punto corre tres lugares a la derecha.'), conecta: 'icf-cn-medir-1' },
    '$': { ...xpHaz('dibujo', 'En la Luna cada kilo pesa **1.6 N**. Arrastra el dinamómetro hasta el peso de una mochila de **5 kg** allá. En Gravedad verás por qué la masa no cambia y el peso sí.', {
      dib: dinamo, v: { p: 0 }, metas: { p: 8 }, alto: 204,
      manijas: [sube('p', DIN)],
      lee: v => `$${v.p} \\div 5 = ${r2(v.p / 5)} \\text{ N por kilo}$`, dice: () => 'El peso es la masa por lo que jala cada kilo en ese lugar.',
    }, 'Peso = masa · g: $5 \\cdot 1.6 = 8$ N. La masa, 5 kg, es la misma en la Tierra y en la Luna; el peso cambia con g.'), prepara: 'icf-cn-movimiento-3' },
  });

  // ───────────────────────────────── medir-3: conecta medir-2 (cada raya vale) y prepara medir-4 (los puntos del grifo)
  const PRO = { x: 140, w: 46, y0: 180, h: 150, min: 0, max: 50, marca: 2, et: 10, paso: 2, uni: 'mL', cls: 'fa' };
  const probeta = (v, K) => columna(K, PRO, v.n) + K.t(64, 96, 'cada raya', 's tm') + K.t(64, 114, 'vale lo mismo', 's tm');
  const GR = { xm: 6, ym: 24, sx: 1, sy: 4, et: 8, ex: 'minutos', ey: 'litros' };
  const grifo = (v, K) => {
    let s = plano(K, GR);
    [1, 2, 3].forEach(a => { s += K.c(px(GR, a), py(GR, 4 * a), 5, 'fG'); });
    return s + K.l(px(GR, 5), G.y0, px(GR, 5), py(GR, v.y), 'la d') + K.c(px(GR, 5), py(GR, v.y), 6, 'fa');
  };
  xpCambia('icf-cn-medir-3', {
    '^': { ...xpHaz('dibujo', 'Ya sabes leer una escala: entre dos números hay **5 rayas**, y cada raya vale lo mismo. Arrastra el nivel hasta **26 mL**: así se leen también los ejes de una gráfica.', {
      dib: probeta, v: { n: 0 }, metas: { n: 26 }, alto: 204,
      manijas: [sube('n', PRO)],
      lee: v => `$${v.n / 2}$ rayas desde el 0`, dice: () => 'Mira cuánto hay entre dos números y repártelo entre los saltos de raya a raya.',
    }, 'Entre 20 y 30 hay 5 saltos: $10 \\div 5 = 2$ mL por raya. 26 mL son tres rayas sobre el 20.'), conecta: 'icf-cn-medir-2' },
    '$': { ...xpHaz('dibujo', 'Un grifo echa **4 litros cada minuto**; ya están los minutos 1, 2 y 3. Arrastra el punto del minuto **5** a su altura. En la lección que sigue verás qué dice esa fila.', {
      dib: grifo, v: { y: 0 }, metas: { y: 20 }, alto: 204,
      manijas: [{ k: 'y', min: 0, max: 24, paso: 1, cara: 'v', en: v => [px(GR, 5), py(GR, v.y)], de: (x, y) => (G.y0 - y) / G.H * GR.ym }],
      lee: v => `$${v.y} \\div 5 = ${r2(v.y / 5)} \\text{ L por minuto}$`, dice: () => 'Cada minuto suma lo mismo: cuenta cuánto llevan cinco minutos.',
    }, '$5 \\cdot 4 = 20$ litros. Los puntos quedan en una recta que sale del 0: eso es una relación directa.'), prepara: 'icf-cn-medir-4' },
  });

  // ───────────────────────────────── medir-4: conecta medir-3 (leer un punto) y prepara gases-1 (la jeringa de Boyle)
  const BUS = { xm: 5, ym: 250, sx: 1, sy: 50, et: 100, ex: 'horas', ey: 'km' };
  const bus = (v, K) => plano(K, BUS) + K.c(px(BUS, 3), py(BUS, 150), 6, 'fG') + K.t(px(BUS, 3) + 10, py(BUS, 150) - 8, 'el bus', 's tg', 'start')
    + K.l(G.x0, py(BUS, v.y), G.x0 + G.W, py(BUS, v.y), 'la d');
  const JER = { x: 150, w: 52, y0: 180, h: 144, min: 0, max: 120, marca: 5, et: 20, paso: 5, uni: 'mL', cls: 'fa' };
  const jeringa = (v, K) => {
    const y = Yv(JER, v.V);
    return columna(K, JER, v.V) + K.r(146, y - 6, 60, 8, 'fk', 3) + K.l(176, y - 6, 176, 26, 'lm') + K.r(156, 18, 40, 8, 'fk', 3)
      + K.t(72, 70, 'antes: 1 atm', 's tm') + K.t(72, 88, '60 mL', 's tm') + K.t(72, 130, 'ahora: 3 atm', 's tg') + K.t(176, 196, 'tapada', 's tm');
  };
  xpCambia('icf-cn-medir-4', {
    '^': { ...xpHaz('dibujo', 'Ya sabes leer una gráfica: abajo van las **horas** y a la izquierda los **km**. Arrastra la raya hasta la altura del punto de las **3 horas** para saber cuántos km lleva el bus.', {
      dib: bus, v: { y: 0 }, metas: { y: 150 }, alto: 204,
      manijas: [{ k: 'y', min: 0, max: 250, paso: 10, cara: 'v', en: v => [G.x0 + 20, py(BUS, v.y)], de: (x, y) => (G.y0 - y) / G.H * BUS.ym }],
      lee: v => `$${v.y}$ km`, dice: () => 'La raya tiene que tocar el punto; las líneas sin número también valen 50.',
    }, 'El punto es (3, 150): en 3 horas, 150 km. Leer los dos ejes es lo primero para ver una relación: $150 \\div 3 = 50$ km por hora.'), conecta: 'icf-cn-medir-3' },
    '$': { ...xpHaz('dibujo', 'En una jeringa tapada, **presión · volumen** no cambia: a **1 atm** el aire ocupa **60 mL**. Arrastra el émbolo hasta **3 atm**. Es la ley de Boyle, de Leyes de los gases.', {
      dib: jeringa, v: { V: 120 }, metas: { V: 20 }, alto: 204,
      manijas: [sube('V', JER)],
      lee: v => `$3 \\cdot ${v.V} = ${3 * v.V}$`, dice: () => 'Con el triple de presión, el producto tiene que seguir dando lo mismo que antes.',
    }, 'Inversa: $1 \\cdot 60 = 3 \\cdot V$, así que $V = 60 \\div 3 = 20$ mL. Triple de presión, un tercio del volumen.'), prepara: 'icf-cn-gases-1' },
  });
}
;
//#archivo js/explora-cn-indaga.js
// Ciencias del Preicfes, mundo indaga: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  const r2 = x => Math.round(x * 100) / 100;
  const fmt = x => String(r2(x));
  // Columna con escala (regla o resorte). o = { x, w, y0 (abajo), h, min, max, marca, et, uni, cls }.
  const Yv = (o, x) => o.y0 - (x - o.min) / (o.max - o.min) * o.h;
  const columna = (K, o, val) => {
    const w = o.w || 56, top = o.y0 - o.h, yv = Yv(o, val);
    let s = val > o.min ? K.r(o.x + 2, yv, w - 4, o.y0 - yv - 2, o.cls || 'fa', 3) : '';
    s += K.pl([[o.x, top - 6], [o.x, o.y0], [o.x + w, o.y0], [o.x + w, top - 6]], 'gr');
    for (let k = o.min; k <= o.max + 1e-9; k += o.marca) {
      const y = Yv(o, k), big = Math.abs((k - o.min) / o.et - Math.round((k - o.min) / o.et)) < 1e-9;
      s += K.l(o.x + w, y, o.x + w + (big ? 10 : 5), y, 'lm') + (big ? K.t(o.x + w + 14, y + 4, fmt(k), 's tm', 'start') : '');
    }
    return s + (o.uni ? K.t(o.x + w + 14, top - 12, o.uni, 's tm', 'start') : '');
  };
  const sube = (k, o) => ({ k, min: o.min, max: o.max, paso: o.paso, cara: 'v', en: v => [o.x + (o.w || 56) / 2, Yv(o, v[k])], de: (x, y) => o.min + (o.y0 - y) / o.h * (o.max - o.min) });
  // Plano de una gráfica: abajo de 0 a xm (marcas cada sx), a la izquierda de 0 a ym (rayas cada sy, número cada et).
  const G = { x0: 56, y0: 160, W: 250, H: 120 };
  const px = (o, a) => G.x0 + a / o.xm * G.W, py = (o, b) => G.y0 - b / o.ym * G.H;
  const plano = (K, o) => {
    let s = '';
    for (let a = 0; a <= o.xm + 1e-9; a += o.sx) s += K.l(px(o, a), G.y0, px(o, a), G.y0 - G.H, 'ls') + K.t(px(o, a), G.y0 + 22, fmt(a), 's tm');
    for (let b = 0; b <= o.ym + 1e-9; b += o.sy) s += K.l(G.x0, py(o, b), G.x0 + G.W, py(o, b), 'ls') + (Math.abs(b / o.et - Math.round(b / o.et)) < 1e-9 ? K.t(G.x0 - 8, py(o, b) + 4, fmt(b), 's tm', 'end') : '');
    s += K.l(G.x0, G.y0, G.x0 + G.W + 6, G.y0, 'lm') + K.l(G.x0, G.y0, G.x0, G.y0 - G.H - 6, 'lm');
    return s + K.t(G.x0 + G.W, G.y0 + 38, o.ex, 's ta', 'end') + K.t(12, 22, o.ey, 's tg', 'start');
  };

  // ───────────────────────────────── indaga-1: conecta medir-4 (el resorte, relación directa) y prepara indaga-2 (el promedio)
  const RES = { x: 196, w: 40, y0: 30, h: -150, min: 0, max: 20, marca: 1, et: 5, paso: 1, cls: 'fg' };
  // La regla del resorte crece hacia abajo: y0 arriba y h negativa.
  const resorte = (v, K) => {
    const y = Yv(RES, v.e);
    let s = K.r(110, 14, 120, 10, 'fk', 3) + K.t(100, 22, 'soporte', 's tm', 'end');
    for (let i = 0; i <= 10; i++) s += K.l(150 + (i % 2 ? 10 : -10), 24 + (y - 24) * i / 10, 150 + ((i + 1) % 2 ? 10 : -10), 24 + (y - 24) * (i + 1) / 10, 'lm');
    s += [0, 1, 2, 3].map(i => K.r(132, y + 2 + i * 9, 36, 8, 'ff', 3)).join('') + K.t(176, y + 22, '4 pesas', 's tm', 'start');
    for (let k = 0; k <= 20; k++) { const yy = Yv(RES, k), big = k % 5 === 0; s += K.l(236, yy, 236 + (big ? 10 : 5), yy, 'lm') + (big ? K.t(250, yy + 4, k, 's tm', 'start') : ''); }
    return s + K.l(232, 30, 232, 180, 'lm') + K.t(250, 196, 'cm', 's tm', 'start') + K.t(60, 70, 'con 2 pesas:', 's tm') + K.t(60, 88, '6 cm', 's tg');
  };
  const REG = { x: 160, w: 40, y0: 180, h: 150, min: 30, max: 50, marca: 1, et: 5, paso: 1, uni: 'cm', cls: 'fa' };
  const promedio = (v, K) => {
    let s = columna(K, REG, v.m);
    [[40, '1', 120], [47, '2', 120], [42, '3', 62]].forEach(([c, n, x]) => { const y = Yv(REG, c); s += K.l(x, y, 158, y, 'lf d') + K.t(x - 6, y + 4, `ensayo ${n}`, 's tf', 'end'); });
    return s + K.t(60, 22, 'altura del rebote', 's tm');
  };
  xpCambia('icf-cn-indaga-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes de la relación directa: con **2 pesas** el resorte se estira **6 cm**. Arrastra el final del resorte hasta lo que se estira con **4 pesas** iguales.', {
      dib: resorte, v: { e: 2 }, metas: { e: 12 }, alto: 224,
      manijas: [{ k: 'e', min: 0, max: 20, paso: 1, cara: 'v', en: v => [150, Yv(RES, v.e)], de: (x, y) => (y - 30) / 150 * 20 }],
      lee: v => `$${v.e} \\div 4 = ${r2(v.e / 4)} \\text{ cm por pesa}$`, dice: () => 'Si las pesas se duplican, el estiramiento también.',
    }, 'Doble de pesas, doble de estiramiento: $6 \\cdot 2 = 12$ cm. Las pesas son la variable independiente; el estiramiento, la dependiente.'), conecta: 'icf-cn-medir-4' },
    '$': { ...xpHaz('dibujo', 'Repetiste el ensayo **tres veces**: la pelota rebotó **40**, **47** y **42 cm**. Arrastra la marca hasta el promedio. En Datos y conclusiones resumirás así cada grupo de ensayos.', {
      dib: promedio, v: { m: 30 }, metas: { m: 43 }, alto: 204,
      manijas: [sube('m', REG)],
      lee: v => `$3 \\cdot ${v.m} = ${3 * v.m}$`, dice: () => 'El promedio, tres veces, tiene que dar lo mismo que la suma de los tres ensayos.',
    }, 'Se suman y se reparten: $40 + 47 + 42 = 129$ y $129 \\div 3 = 43$ cm. Repetir y promediar quita el azar de un solo ensayo.'), prepara: 'icf-cn-indaga-2' },
  });

  // ───────────────────────────────── indaga-2: conecta medir-3 (armar barras) y prepara materia-3 (seguir la tendencia)
  const BA = { xm: 8, ym: 12, sx: 2, sy: 1, et: 3, ex: 'horas de luz', ey: 'cm que creció' };
  const barras = (v, K) => {
    let s = plano(K, BA);
    [[2, 3], [4, 6]].forEach(([h, c]) => { s += K.r(px(BA, h) - 14, py(BA, c), 28, G.y0 - py(BA, c), 'fG', 4); });
    return s + K.r(px(BA, 6) - 14, py(BA, v.c), 28, G.y0 - py(BA, v.c), 'fa', 4);
  };
  const SO = { xm: 80, ym: 80, sx: 20, sy: 5, et: 20, ex: 'temperatura (°C)', ey: 'g que se disuelven' };
  const tendencia = (v, K) => {
    let s = plano(K, SO);
    [[20, 30], [40, 40]].forEach(([t, g]) => { s += K.c(px(SO, t), py(SO, g), 5, 'fG'); });
    return s + K.l(px(SO, 60), G.y0, px(SO, 60), py(SO, v.g), 'la d') + K.c(px(SO, 60), py(SO, v.g), 6, 'fa');
  };
  xpCambia('icf-cn-indaga-2', {
    '^': { ...xpHaz('dibujo', 'Ya sabes armar una gráfica de barras: la tabla dice que con **6 horas** de luz la planta creció **9 cm**. Arrastra la barra de las 6 horas hasta su altura.', {
      dib: barras, v: { c: 0 }, metas: { c: 9 }, alto: 204,
      manijas: [{ k: 'c', min: 0, max: 12, paso: 1, cara: 'v', en: v => [px(BA, 6), py(BA, v.c)], de: (x, y) => (G.y0 - y) / G.H * BA.ym }],
      lee: v => `$${v.c}$ cm`, dice: () => 'Busca el 9 en el eje de la izquierda: hay un número cada tres rayas.',
    }, 'La barra llega al 9 de la izquierda: 2 h → 3 cm, 4 h → 6 cm, 6 h → 9 cm. Con la gráfica armada, la tendencia salta a la vista.'), conecta: 'icf-cn-medir-3' },
    '$': { ...xpHaz('dibujo', 'Un polvo se disuelve **30 g** a 20 °C y **40 g** a 40 °C: sube lo mismo cada 20 °C. Arrastra el punto de **60 °C** siguiendo la tendencia. Así leerás las curvas de Solubilidad.', {
      dib: tendencia, v: { g: 0 }, metas: { g: 50 }, alto: 204,
      manijas: [{ k: 'g', min: 0, max: 80, paso: 5, cara: 'v', en: v => [px(SO, 60), py(SO, v.g)], de: (x, y) => (G.y0 - y) / G.H * SO.ym }],
      lee: v => `$${v.g} - 40 = ${v.g - 40} \\text{ g más}$`, dice: () => 'De 40 a 60 °C hay otro salto de 20 °C: suma lo mismo que en el salto anterior.',
    }, 'Cada 20 °C, 10 g más: $40 + 10 = 50$ g a 60 °C. Seguir la tendencia de los datos es predecir; una curva de solubilidad se lee igual.'), prepara: 'icf-cn-materia-3' },
  });
}
;
//#archivo js/explora-cn-particulas.js
// Ciencias del Preicfes, mundo particulas: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  const r2 = x => Math.round(x * 100) / 100;
  const fmt = x => String(r2(x));
  // Columna con escala (contador, balanza o termómetro). o = { x, w, y0 (abajo), h, min, max, marca, et, uni, cls }.
  const Yv = (o, x) => o.y0 - (x - o.min) / (o.max - o.min) * o.h;
  const columna = (K, o, val) => {
    const w = o.w || 56, top = o.y0 - o.h, yv = Yv(o, val);
    let s = val > o.min ? K.r(o.x + 2, yv, w - 4, o.y0 - yv - 2, o.cls || 'fa', 3) : '';
    s += K.pl([[o.x, top - 6], [o.x, o.y0], [o.x + w, o.y0], [o.x + w, top - 6]], 'gr');
    for (let k = o.min; k <= o.max + 1e-9; k += o.marca) {
      const y = Yv(o, k), big = Math.abs((k - o.min) / o.et - Math.round((k - o.min) / o.et)) < 1e-9;
      s += K.l(o.x + w, y, o.x + w + (big ? 10 : 5), y, 'lm') + (big ? K.t(o.x + w + 14, y + 4, fmt(k), 's tm', 'start') : '');
    }
    return s + (o.uni ? K.t(o.x + w + 14, top - 12, o.uni, 's tm', 'start') : '');
  };
  const sube = (k, o) => ({ k, min: o.min, max: o.max, paso: o.paso, cara: 'v', en: v => [o.x + (o.w || 56) / 2, Yv(o, v[k])], de: (x, y) => o.min + (o.y0 - y) / o.h * (o.max - o.min) });
  // Átomo: bolita con su símbolo.
  const at = (K, x, y, el, r = 11) => K.c(x, y, r, el === 'H' ? 'fc' : el === 'O' ? 'ff' : el === 'S' ? 'fa' : 'fg') + K.t(x, y + 4, el, 's');

  // ───────────────────────────────── particulas-1: conecta medir-4 (directa) y prepara reacciones-1 (contar a cada lado)
  const CON = { x: 210, w: 40, y0: 180, h: 150, min: 0, max: 24, marca: 1, et: 6, paso: 1, uni: 'átomos', cls: 'fg' };
  const agua = (v, K) => at(K, 90, 96, 'O', 15) + at(K, 66, 116, 'H') + at(K, 114, 116, 'H') + K.t(90, 150, 'una molécula H₂O', 's tm')
    + K.t(160, 106, '× 6', 'ta') + columna(K, CON, v.a);
  const CH = { x: 240, w: 36, y0: 180, h: 140, min: 0, max: 8, marca: 1, et: 2, paso: 1, uni: 'H', cls: 'fa' };
  const reaccion = (v, K) => {
    let s = K.t(112, 26, '2 H₂ + O₂ → 2 H₂O', 'ta');
    s += at(K, 40, 70, 'H', 9) + at(K, 58, 70, 'H', 9) + at(K, 40, 100, 'H', 9) + at(K, 58, 100, 'H', 9) + at(K, 100, 86, 'O', 10) + at(K, 120, 86, 'O', 10);
    s += K.ar(140, 86, 170, 86, 'lm') + K.r(180, 54, 44, 70, 'fz', 8) + K.t(202, 94, '?', 'b tm');
    return s + K.t(112, 150, 'izquierda', 's tm') + K.t(202, 150, 'derecha', 's tm') + columna(K, CH, v.h);
  };
  xpCambia('icf-cn-particulas-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes de la relación directa: una molécula de agua, **H₂O**, tiene **3 átomos**. Arrastra el contador hasta los átomos que hay en **6 moléculas**.', {
      dib: agua, v: { a: 0 }, metas: { a: 18 }, alto: 204,
      manijas: [sube('a', CON)],
      lee: v => `$${v.a} \\div 6 = ${r2(v.a / 6)} \\text{ por molécula}$`, dice: () => 'Cada molécula aporta los mismos átomos: seis veces lo de una.',
    }, 'Cada molécula aporta lo mismo: $6 \\cdot 3 = 18$ átomos, 12 de hidrógeno y 6 de oxígeno. Doble de moléculas, doble de átomos.'), conecta: 'icf-cn-medir-4' },
    '$': { ...xpHaz('dibujo', 'En **2 H₂ + O₂ → 2 H₂O** ningún átomo se crea ni se pierde. Arrastra el contador hasta los **H** de la derecha. En Reacciones y conservación contarás así cada lado.', {
      dib: reaccion, v: { h: 0 }, metas: { h: 4 }, alto: 204,
      manijas: [sube('h', CH)],
      lee: v => `$${v.h} \\div 2 = ${r2(v.h / 2)} \\text{ H por molécula de agua}$`, dice: () => 'El 2 de adelante cuenta moléculas; el 2 pequeño, los H de cada una.',
    }, '$2 \\cdot 2 = 4$ H a la derecha, y a la izquierda también hay 4 en 2 H₂: los átomos se reacomodan, pero ninguno se pierde.'), prepara: 'icf-cn-reacciones-1' },
  });

  // ───────────────────────────────── particulas-2: conecta particulas-1 (leer fórmulas) y prepara materia-2 (las partes de una mezcla)
  const OX = { x: 230, w: 40, y0: 180, h: 150, min: 0, max: 12, marca: 1, et: 3, paso: 1, uni: 'O', cls: 'ff' };
  const sulfurico = (v, K) => {
    let s = K.t(110, 26, '2 H₂SO₄', 'ta');
    [[58, 0], [162, 1]].forEach(([x]) => { s += at(K, x, 96, 'S', 12) + at(K, x - 22, 80, 'O', 9) + at(K, x + 22, 80, 'O', 9) + at(K, x - 22, 112, 'O', 9) + at(K, x + 22, 112, 'O', 9) + at(K, x - 34, 134, 'H', 7) + at(K, x + 34, 134, 'H', 7); });
    return s + K.t(110, 170, 'dos moléculas', 's tm') + columna(K, OX, v.o);
  };
  const MZ = { x: 220, w: 44, y0: 180, h: 150, min: 0, max: 30, marca: 1, et: 5, paso: 1, uni: 'g de arena', cls: 'fa' };
  const mezcla = (v, K) => K.r(30, 40, 110, 50, 'fz', 10) + K.t(85, 62, 'arena + sal', 's') + K.t(85, 80, '30 g', 's tg')
    + K.ar(85, 96, 60, 120, 'lm') + K.ar(85, 96, 150, 120, 'lm') + K.r(24, 126, 72, 36, 'fc', 8) + K.t(60, 149, 'sal: 12 g', 's')
    + K.r(114, 126, 72, 36, 'fa', 8) + K.t(150, 149, 'arena: ?', 's') + columna(K, MZ, v.g);
  xpCambia('icf-cn-particulas-2', {
    '^': { ...xpHaz('dibujo', 'Ya sabes leer fórmulas: el número pequeño cuenta átomos y el de adelante, moléculas. Arrastra el contador hasta los átomos de **oxígeno** que hay en **2 H₂SO₄**.', {
      dib: sulfurico, v: { o: 0 }, metas: { o: 8 }, alto: 204,
      manijas: [sube('o', OX)],
      lee: v => `$${v.o} \\div 2 = ${r2(v.o / 2)} \\text{ O por molécula}$`, dice: () => 'Mira el número pequeño de la O y repítelo por cada molécula.',
    }, 'En H₂SO₄ hay 4 O; dos moléculas: $2 \\cdot 4 = 8$ O. Saber qué clases de átomo hay dice si algo es elemento o compuesto: este une tres.'), conecta: 'icf-cn-particulas-1' },
    '$': { ...xpHaz('dibujo', 'Una mezcla de **arena y sal** pesa **30 g**; al separarla salen **12 g** de sal. Arrastra la marca hasta la arena. En Mezclas y separación verás que cada parte sale sin cambiar.', {
      dib: mezcla, v: { g: 0 }, metas: { g: 18 }, alto: 204,
      manijas: [sube('g', MZ)],
      lee: v => `$12 + ${v.g} = ${12 + v.g} \\text{ g}$`, dice: () => 'Las dos partes juntas tienen que volver a dar la masa de la mezcla.',
    }, 'En una mezcla nada se transforma: $30 - 12 = 18$ g de arena. La masa de las partes suma la del todo.'), prepara: 'icf-cn-materia-2' },
  });

  // ───────────────────────────────── particulas-3: conecta medir-3 (leer una curva) y prepara energia-2 (el equilibrio)
  const G = { x0: 56, y0: 164, W: 250, H: 124, xm: 20, ym: 80 };
  const px = a => G.x0 + a / G.xm * G.W, py = b => G.y0 - b / G.ym * G.H;
  const TE = [[0, 80], [5, 60], [10, 48], [15, 40], [20, 35]];
  const te = (v, K) => {
    let s = '';
    for (let a = 0; a <= 20; a += 5) s += K.l(px(a), G.y0, px(a), G.y0 - G.H, 'ls') + K.t(px(a), G.y0 + 16, a, 's tm');
    for (let b = 0; b <= 80; b += 20) s += K.l(G.x0, py(b), G.x0 + G.W, py(b), 'ls') + K.t(G.x0 - 14, py(b) + 4, b, 's tm', 'end');
    s += K.l(G.x0, G.y0, G.x0 + G.W + 6, G.y0, 'lm') + K.l(G.x0, G.y0, G.x0, G.y0 - G.H - 6, 'lm');
    s += K.pl(TE.map(([a, b]) => [px(a), py(b)]), 'lf gr') + K.t(G.x0 + G.W, G.y0 + 34, 'minutos', 's ta', 'end') + K.t(12, 22, '°C del té', 's tg', 'start');
    return s + K.l(px(v.t), G.y0, px(v.t), G.y0 - G.H, 'la d');
  };
  const TER = { x: 214, w: 30, y0: 176, h: 146, min: 0, max: 100, marca: 5, et: 20, paso: 5, uni: '°C', cls: 'ff' };
  const mezclaT = (v, K) => K.r(30, 50, 56, 60, 'fa', 8) + K.t(58, 86, '20 °C', 's') + K.r(110, 50, 56, 60, 'ff', 8) + K.t(138, 86, '60 °C', 's')
    + K.t(98, 30, 'misma cantidad', 's tm') + K.ar(98, 118, 98, 140, 'lm') + K.r(60, 146, 76, 40, 'fz', 8) + K.t(98, 171, 'juntas: ?', 's')
    + columna(K, TER, v.T);
  xpCambia('icf-cn-particulas-3', {
    '^': { ...xpHaz('dibujo', 'Ya sabes leer una gráfica de dos ejes: esta muestra un té que se enfría. Arrastra la raya hasta el minuto en que el té llega a **40 °C**.', {
      dib: te, v: { t: 0 }, metas: { t: 15 }, alto: 204,
      manijas: [{ k: 't', min: 0, max: 20, paso: 1, cara: 'h', en: v => [px(v.t), 44], de: x => (x - G.x0) / G.W * G.xm }],
      lee: v => `minuto $${v.t}$`, dice: () => 'Entra por el 40 de la izquierda, ve hasta la curva y baja.',
    }, 'Se entra por los 40 °C, se va hasta la curva y se baja: minuto 15. Al enfriarse, las partículas del té se mueven cada vez más despacio.'), conecta: 'icf-cn-medir-3' },
    '$': { ...xpHaz('dibujo', 'Juntas **la misma cantidad** de agua a **20 °C** y a **60 °C**, sin perder calor. Arrastra el termómetro hasta donde quedan. En Calor y temperatura lo harás con cantidades distintas.', {
      dib: mezclaT, v: { T: 0 }, metas: { T: 40 }, alto: 204,
      manijas: [sube('T', TER)],
      lee: v => `$${v.T} - 20 = ${v.T - 20}$ y $60 - ${v.T} = ${60 - v.T}$`, dice: () => 'Lo que sube la fría tiene que ser lo que baja la caliente.',
    }, 'Lo que pierde la caliente lo gana la fría: con cantidades iguales quedan en la mitad, $(20 + 60) \\div 2 = 40$ °C.'), prepara: 'icf-cn-energia-2' },
  });
}
;
//#archivo js/explora-cn-materia.js
// Ciencias del Preicfes, mundo materia: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  const r2 = x => Math.round(x * 100) / 100;
  const fmt = x => String(r2(x));
  // Columna con escala (probeta, balanza, regla de densidad). o = { x, w, y0 (abajo), h, min, max, marca, et, uni, cls }.
  const Yv = (o, x) => o.y0 - (x - o.min) / (o.max - o.min) * o.h;
  const columna = (K, o, val) => {
    const w = o.w || 56, top = o.y0 - o.h, yv = Yv(o, val);
    let s = val > o.min ? K.r(o.x + 2, yv, w - 4, o.y0 - yv - 2, o.cls || 'fa', 3) : '';
    s += K.pl([[o.x, top - 6], [o.x, o.y0], [o.x + w, o.y0], [o.x + w, top - 6]], 'gr');
    for (let k = o.min; k <= o.max + 1e-9; k += o.marca) {
      const y = Yv(o, k), big = Math.abs((k - o.min) / o.et - Math.round((k - o.min) / o.et)) < 1e-9;
      s += K.l(o.x + w, y, o.x + w + (big ? 10 : 5), y, 'lm') + (big ? K.t(o.x + w + 14, y + 4, fmt(k), 's tm', 'start') : '');
    }
    return s + (o.uni ? K.t(o.x + w + 14, top - 12, o.uni, 's tm', 'start') : '');
  };
  const sube = (k, o) => ({ k, min: o.min, max: o.max, paso: o.paso, cara: 'v', en: v => [o.x + (o.w || 56) / 2, Yv(o, v[k])], de: (x, y) => o.min + (o.y0 - y) / o.h * (o.max - o.min) });

  // ───────────────────────────────── materia-1: conecta medir-2 (volumen por lo que sube el agua) y prepara materia-2 (capas)
  const PR = { x: 140, w: 56, y0: 180, h: 150, min: 0, max: 100, marca: 5, et: 20, paso: 5, uni: 'mL', cls: 'fa' };
  const piedra = (v, K) => columna(K, PR, v.n) + K.p([[46, 160], [56, 142], [74, 138], [84, 150], [80, 161]], 'fk') + K.ar(92, 148, 132, 148, 'lm d')
    + K.t(66, 90, 'antes: 40 mL', 's tm') + K.t(66, 110, 'piedra: 25 cm³', 's tg');
  const DE = { x: 150, w: 44, y0: 180, h: 150, min: 0, max: 2, marca: 0.1, et: 0.5, paso: 0.1, uni: 'g/mL', cls: 'fa' };
  const densidad = (v, K) => {
    const yA = Yv(DE, 1);
    return columna(K, DE, v.d) + K.l(110, yA, 150, yA, 'lg d') + K.t(104, yA + 4, 'agua', 's tg', 'end')
      + K.r(30, 40, 70, 44, 'fz', 8) + K.t(65, 60, '50 mL', 's') + K.t(65, 76, '40 g', 's tm');
  };
  xpCambia('icf-cn-materia-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes medir volumen por lo que sube el agua: la probeta tiene **40 mL** y entra una piedra de **25 cm³**. Arrastra el nivel hasta donde sube.', {
      dib: piedra, v: { n: 40 }, metas: { n: 65 }, alto: 204,
      manijas: [sube('n', PR)],
      lee: v => `$${v.n} - 40 = ${v.n - 40} \\text{ mL}$`, dice: () => 'La piedra empuja el agua hacia arriba tanto como espacio ocupa.',
    }, 'Un cm³ ocupa lo mismo que un mL: $40 + 25 = 65$ mL. Con ese volumen y la masa se calcula la densidad.'), conecta: 'icf-cn-medir-2' },
    '$': { ...xpHaz('dibujo', 'Un líquido: **50 mL** tienen **40 g**. Arrastra la marca hasta su densidad, en g/mL. En Mezclas y separación verás que con el agua queda en capas y se separa con un embudo.', {
      dib: densidad, v: { d: 0 }, metas: { d: 0.8 }, alto: 204,
      manijas: [sube('d', DE)],
      lee: v => `$${r2(v.d)} \\cdot 50 = ${r2(v.d * 50)} \\text{ g}$`, dice: () => 'La densidad es lo que pesa cada mililitro: reparte la masa entre el volumen.',
    }, '$40 \\div 50 = 0.8$ g/mL, menos que el agua (1 g/mL): ese líquido no se mezcla con ella y flota encima.'), prepara: 'icf-cn-materia-2' },
  });

  // ───────────────────────────────── materia-2: conecta particulas-2 (la mezcla conserva sus partes) y prepara gases-2 (% en masa)
  const BAL = { x: 200, w: 44, y0: 180, h: 150, min: 0, max: 150, marca: 5, et: 25, paso: 5, uni: 'g', cls: 'fg' };
  const balanza = (v, K) => K.r(30, 60, 60, 46, 'fa', 8) + K.t(60, 82, 'agua', 's') + K.t(60, 98, '80 g', 's tm')
    + K.t(108, 86, '+', 'ta') + K.r(124, 66, 50, 34, 'fa', 8) + K.t(149, 82, 'sal', 's') + K.t(149, 96, '20 g', 's tm')
    + K.r(40, 140, 130, 30, 'fz', 8) + K.t(105, 160, 'mezcla en la balanza', 's tm') + columna(K, BAL, v.m);
  const POR = { x: 210, w: 40, y0: 180, h: 150, min: 0, max: 50, marca: 1, et: 10, paso: 1, uni: '%', cls: 'fa' };
  const porcentaje = (v, K) => {
    // Un gramo, un píxel: la mezcla entera mide 150; abajo, la parte que dice tu porcentaje.
    let s = K.r(24, 50, 150, 26, 'fz', 4) + K.t(99, 68, 'mezcla: 150 g', 's') + K.t(24, 40, 'azúcar disuelta: 15 g', 's tg', 'start');
    s += K.pl([[24, 96], [24, 126], [174, 126], [174, 96]], 'gr') + K.r(25, 98, v.p * 1.5, 26, 'fa', 3);
    return s + K.t(99, 146, 'tu porcentaje de la mezcla', 's tm') + columna(K, POR, v.p);
  };
  xpCambia('icf-cn-materia-2', {
    '^': { ...xpHaz('dibujo', 'Ya sabes que en una mezcla cada sustancia sigue siendo ella: echas **20 g** de sal en **80 g** de agua. Arrastra la aguja de la balanza hasta la masa de la mezcla.', {
      dib: balanza, v: { m: 0 }, metas: { m: 100 }, alto: 204,
      manijas: [sube('m', BAL)],
      lee: v => `$${v.m} - 80 = ${v.m - 80} \\text{ g de sal}$`, dice: () => 'Al mezclar no se pierde nada: la sal sigue ahí aunque no se vea.',
    }, 'Nada se crea ni se pierde al mezclar: $80 + 20 = 100$ g. La sal sigue ahí y se puede recuperar evaporando el agua.'), conecta: 'icf-cn-particulas-2' },
    '$': { ...xpHaz('dibujo', 'Disuelves **15 g** de azúcar y la mezcla pesa **150 g** en total. Arrastra la marca hasta el porcentaje de azúcar. En Concentración lo llamarás **% en masa**.', {
      dib: porcentaje, v: { p: 0 }, metas: { p: 10 }, alto: 204,
      manijas: [sube('p', POR)],
      lee: v => `$${v.p}\\,\\% \\text{ de } 150 = ${r2(v.p * 1.5)} \\text{ g}$`, dice: () => 'El porcentaje dice cuántos gramos de azúcar hay en cada 100 g de mezcla.',
    }, '$15 \\div 150 = 0.1$, o sea 10 %: de cada 100 g de mezcla, 10 son azúcar.'), prepara: 'icf-cn-gases-2' },
  });

  // ───────────────────────────────── materia-3: conecta medir-4 (directa) y prepara gases-2 (concentración en g/L)
  const SAL = { x: 210, w: 40, y0: 180, h: 150, min: 0, max: 40, marca: 1, et: 10, paso: 1, uni: 'g de sal', cls: 'fa' };
  const vaso = (v, K) => K.r(30, 70, 70, 80, 'fa', 8) + K.t(65, 104, '100 g', 's') + K.t(65, 122, 'agua', 's tm') + K.t(65, 168, 'caben 36 g', 's tg')
    + K.r(124, 100, 52, 50, 'fa', 8) + K.t(150, 124, '50 g', 's') + K.t(150, 168, 'caben ?', 's tm') + columna(K, SAL, v.s);
  const GL = { x: 210, w: 40, y0: 180, h: 150, min: 0, max: 40, marca: 1, et: 10, paso: 1, uni: 'g/L', cls: 'fa' };
  const litro = (v, K) => {
    let s = K.r(42, 106, 76, 68, 'fa', 6) + K.pl([[40, 30], [40, 176], [120, 176], [120, 30]], 'gr') + K.l(120, 106, 132, 106, 'lm') + K.t(136, 110, '0.5 L', 's tm', 'start');
    s += K.l(120, 38, 132, 38, 'lm') + K.t(136, 42, '1 L', 's tm', 'start');
    return s + K.t(80, 196, 'con 12 g de sal', 's tg') + columna(K, GL, v.c);
  };
  xpCambia('icf-cn-materia-3', {
    '^': { ...xpHaz('dibujo', 'Ya sabes de la relación directa: **100 g** de agua disuelven a lo sumo **36 g** de sal. Arrastra la marca hasta la sal que cabe en **50 g** de agua.', {
      dib: vaso, v: { s: 0 }, metas: { s: 18 }, alto: 204,
      manijas: [sube('s', SAL)],
      lee: v => `$2 \\cdot ${v.s} = ${2 * v.s} \\text{ g}$`, dice: () => 'Con la mitad del agua cabe la mitad de la sal.',
    }, 'La mitad del agua, la mitad de la sal: $36 \\div 2 = 18$ g. Lo que cabe depende de cuánta agua hay y de la temperatura.'), conecta: 'icf-cn-medir-4' },
    '$': { ...xpHaz('dibujo', 'Disuelves **12 g** de sal en agua hasta tener **0.5 L** de mezcla. Arrastra la marca hasta su concentración en **g/L**. En Concentración la usarás para comparar mezclas.', {
      dib: litro, v: { c: 0 }, metas: { c: 24 }, alto: 204,
      manijas: [sube('c', GL)],
      lee: v => `$${v.c} \\cdot 0.5 = ${r2(v.c * 0.5)} \\text{ g}$`, dice: () => 'Gramos por litro: cuánta sal habría si la mezcla llenara un litro entero.',
    }, 'Gramos por cada litro: $12 \\div 0.5 = 24$ g/L. Un litro de esa misma mezcla tendría el doble de sal, 24 g.'), prepara: 'icf-cn-gases-2' },
  });
}
;
//#archivo js/explora-cn-movimiento.js
// Ciencias del Preicfes, mundo movimiento: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  const d1 = x => String(Math.round(x * 10) / 10);

  // ─────────────────────────────────────────────── movimiento-1: un patinador en la gráfica y una piedra que cae
  // Plano posición–tiempo: 0 a 6 s y 0 a 30 m. Solo se ven los dos datos y el punto que se arrastra (sin recta que lo delate).
  const PX = t => 44 + t * 44, PY = m => 170 - m * 5;
  const patinador = (v, K) => {
    let s = K.l(PX(0), PY(0), PX(6), PY(0), 'lm') + K.l(PX(0), PY(0), PX(0), PY(30), 'lm');
    for (let t = 1; t <= 6; t++) s += K.l(PX(t), PY(0) - 4, PX(t), PY(0) + 4, 'lm') + K.t(PX(t), 192, t, 's tm');
    for (let m = 10; m <= 30; m += 10) s += K.l(PX(0), PY(m), PX(6), PY(m), 'ls') + K.t(PX(0) - 8, PY(m) + 4, m, 's tm', 'end');
    s += K.t(PX(6), 208, 'segundos', 's tm', 'end') + K.t(PX(0) + 6, 14, 'metros', 's tm', 'start');
    s += K.c(PX(0), PY(0), 5, 'fG') + K.c(PX(2), PY(10), 5, 'fG') + K.t(PX(2) + 8, PY(10) - 8, '(2, 10)', 's tg', 'start');
    return s + K.l(PX(5), PY(0), PX(5), PY(v.y), 'lm d') + K.c(PX(5), PY(v.y), 6, 'fA');
  };
  const PIEDRA = v => 46 + v * 2.4;
  const piedra = (v, K) => {
    let s = K.r(150, 20, 40, 14, 'fz', 4) + K.c(170, 40, 11, 'fg') + K.t(118, 44, 'a los 3 s', 's tm', 'end');
    for (let k = 0; k <= 50; k += 10) s += K.l(236, PIEDRA(k), 246, PIEDRA(k), 'lm') + K.t(252, PIEDRA(k) + 4, `${k} m/s`, 's tm', 'start');
    s += K.l(241, PIEDRA(0), 241, PIEDRA(50), 'lm');
    return s + (v.v > 0 ? K.ar(170, 52, 170, PIEDRA(v.v), 'la gr') : '') + K.t(118, 64, 'velocidad', 's tm', 'end');
  };

  xpCambia('icf-cn-movimiento-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes **ubicar un punto** en una gráfica. Un patinador avanza parejo: en el segundo **2** iba en **10 m**. Arrastra su punto del segundo **5**.', {
      dib: patinador, v: { y: 0 }, metas: { y: 25 }, alto: 216,
      manijas: [{ k: 'y', min: 0, max: 30, paso: 1, cara: 'v', en: v => [PX(5), PY(v.y)], de: (x, y) => (170 - y) / 5 }],
      lee: v => `$${v.y} \\div 5 = ${d1(v.y / 5)}$ metros por segundo`, dice: () => 'Parejo quiere decir lo mismo en cada segundo, también del 2 al 5.',
    }, 'Parejo: $10 \\div 2 = 5$ m cada segundo, y en 5 s, $5 \\times 5 = 25$ m. Esa inclinación de la gráfica es la velocidad.'), conecta: 'icf-cn-medir-3' },
    '$': { ...xpHaz('dibujo', 'Una piedra se suelta quieta y gana **10 m/s cada segundo**. Arrastra la flecha de su velocidad a los **3 s**: lo vas a usar en la lección de gravedad.', {
      dib: piedra, v: { v: 0 }, metas: { v: 30 }, alto: 180,
      manijas: [{ k: 'v', min: 0, max: 50, paso: 5, cara: 'v', en: v => [170, PIEDRA(v.v)], de: (x, y) => (y - 46) / 2.4 }],
      lee: v => `$${v.v} \\div 3 = ${d1(v.v / 3)}$ m/s cada segundo`, dice: () => 'Parte de 0 y cada segundo suma lo mismo.',
    }, 'Parte de 0 y suma 10 cada segundo: $3 \\times 10 = 30$ m/s. En la lección de gravedad verás que así cae todo sin aire.'), prepara: 'icf-cn-movimiento-3' },
  });

  // ─────────────────────────────────────────────── movimiento-2: el carrito que acelera y el peso de una caja
  // Barras de velocidad cada segundo: se ven la del segundo 0 y la del 4; la del 2 se arrastra.
  const BX = t => 64 + t * 56, BY = v => 172 - v * 9;
  const carrito = (v, K) => {
    let s = K.l(30, BY(0), 320, BY(0), 'lm');
    for (let k = 4; k <= 16; k += 4) s += K.l(30, BY(k), 320, BY(k), 'ls') + K.t(24, BY(k) + 4, k, 's tm', 'end');
    for (let t = 0; t <= 4; t++) s += K.t(BX(t), 190, `${t} s`, 's tm');
    s += K.r(BX(0) - 14, BY(2), 28, BY(0) - BY(2), 'fg', 4) + K.t(BX(0), BY(2) - 6, '2 m/s', 's tg');
    s += K.r(BX(4) - 14, BY(14), 28, BY(0) - BY(14), 'fg', 4) + K.t(BX(4), BY(14) - 6, '14 m/s', 's tg');
    s += K.r(BX(2) - 14, BY(v.v), 28, BY(0) - BY(v.v), 'fa', 4);
    return s + K.t(30, 12, 'velocidad (m/s)', 's tm', 'start');
  };
  const CAJA = p => 84 + p * 2;
  const caja = (v, K) => {
    let s = K.l(120, 10, 220, 10, 'lm') + K.l(170, 10, 170, 28, 'lm') + VV.bloque(170, 84, 64, 56, '3 kg', 'fa');
    for (let k = 0; k <= 50; k += 10) s += K.l(244, CAJA(k), 254, CAJA(k), 'lm') + K.t(260, CAJA(k) + 4, `${k} N`, 's tm', 'start');
    s += K.l(249, CAJA(0), 249, CAJA(50), 'lm') + K.t(100, 160, 'peso', 's tm', 'end');
    return s + (v.p > 0 ? K.ar(170, 84, 170, CAJA(v.p), 'lf gr') : '');
  };

  xpCambia('icf-cn-movimiento-2', {
    '^': { ...xpHaz('dibujo', 'Ya sabes **calcular una aceleración**. Un carrito pasa parejo de **2 m/s** a **14 m/s** en **4 s**. Sube la barra de su velocidad a los **2 s**.', {
      dib: carrito, v: { v: 2 }, metas: { v: 8 }, alto: 200,
      manijas: [{ k: 'v', min: 0, max: 16, paso: 1, cara: 'v', en: v => [BX(2), BY(v.v)], de: (x, y) => (172 - y) / 9 }],
      lee: v => `$${v.v} - 2 = ${v.v - 2}$ m/s ganados en 2 s`, dice: () => 'Primero halla cuánto gana en cada segundo; después cuenta dos segundos.',
    }, 'Gana $(14 - 2) \\div 4 = 3$ m/s cada segundo: a los 2 s, $2 + 2 \\times 3 = 8$ m/s. Ese cambio lo causa una fuerza neta.'), conecta: 'icf-cn-movimiento-1' },
    '$': { ...xpHaz('dibujo', 'En la Tierra cada kilo **pesa unos 10 N**. Arrastra la flecha del **peso** de esta caja de **3 kg**: en la lección de gravedad separarás masa y peso.', {
      dib: caja, v: { p: 0 }, metas: { p: 30 }, alto: 196,
      manijas: [{ k: 'p', min: 0, max: 50, paso: 5, cara: 'v', en: v => [170, CAJA(v.p)], de: (x, y) => (y - 84) / 2 }],
      lee: v => `$${v.p} \\div 3 = ${d1(v.p / 3)}$ N por cada kilo`, dice: () => 'Cada kilo de la caja aporta lo mismo al peso.',
    }, 'Peso = masa × 10: $3 \\times 10 = 30$ N. En la Luna la masa seguiría en 3 kg; el peso no, porque allá la gravedad hala menos.'), prepara: 'icf-cn-movimiento-3' },
  });

  // ─────────────────────────────────────────────── movimiento-3: la fuerza neta y la energía que se guarda en lo alto
  const MY = h => 178 - 28 * h;
  const maleta = (v, K) => {
    let s = K.l(52, 178, 200, 178, 'lm');
    for (let k = 1; k <= 5; k++) s += K.l(52, MY(k), 200, MY(k), 'ls') + K.t(44, MY(k) + 4, `${k} m`, 's tm', 'end');
    s += VV.bloque(116, MY(v.h), 52, 30, '', 'fa') + K.t(150, MY(v.h) - 10, '20 N', 's', 'start');
    return s + K.t(266, 70, 'peso × altura', 's tm') + K.t(266, 96, `${d1(20 * v.h)} J`, 'b ta') + K.t(266, 120, 'se buscan 60 J', 's tg');
  };

  xpCambia('icf-cn-movimiento-3', {
    '^': { ...simHaz('fuerzas', 'Ya sabes que la aceleración es la **fuerza neta entre la masa**. El bloque de **3 kg** recibe **9 N** a la derecha: ajusta el **empuje a la izquierda** para que acelere **1 m/s²**.',
      { v: { F1: 9, F2: 0, m: 3 }, mueve: ['F2'], hasta: c => Math.abs(c.a - 1) < 1e-9, sol: { F2: 6 } },
      'Neta $= 3 \\times 1 = 3$ N, y $9 - 6 = 3$. Al caer sin aire la neta es el peso, $m \\times 10$: entre la masa da 10 m/s² para todos.'), conecta: 'icf-cn-movimiento-2' },
    '$': { ...xpHaz('dibujo', 'Una maleta pesa **20 N**. Súbela hasta que **peso × altura** dé **60 J**: así contarás la energía que guarda en lo alto, en la lección de energía mecánica.', {
      dib: maleta, v: { h: 0 }, metas: { h: 3 }, alto: 190,
      manijas: [{ k: 'h', min: 0, max: 5, paso: 0.5, cara: 'v', en: v => [116, MY(v.h) - 15], de: (x, y) => (163 - y) / 28 }],
      lee: v => `$20 \\times ${d1(v.h)} = ${d1(20 * v.h)}$ J`, dice: () => 'Cada metro que la subes guarda lo que pesa.',
    }, '$20 \\times 3 = 60$ J. Peso por altura es la energía potencial, $m \\cdot g \\cdot h$: $m \\cdot g$ es el peso de esta lección.'), prepara: 'icf-cn-energia-1' },
  });
}
;
//#archivo js/explora-cn-atomo.js
// Ciencias del Preicfes, mundo atomo: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  // Un modelo de SIM dibujado como `dibujo`: la escena del modelo y, debajo, su mando como una vía con manija que se arrastra.
  // (En las lecciones con práctica de XP_SUMA no se añaden pasos `simula`: la prueba los cuenta.)
  const simDib = (n, texto, o, idea) => {
    const M = SIM.modelos[n], k = o.mueve[0], m = M.mandos[k], y = M.alto + 30, X = x => 34 + (x - m.min) / (m.max - m.min) * 272;
    return xpHaz('dibujo', texto, {
      alto: M.alto + 58, v: { ...M.v, ...o.v }, metas: o.sol, cumple: v => !!o.hasta(M.calc(v), v),
      dib: (v, K) => {
        let s = M.dib(v, K, M.calc(v)) + K.l(34, y, 306, y, 'lm') + K.t(34, y - 12, m.et, 's tm', 'start');
        for (let x = m.min; x <= m.max + 1e-9; x += m.paso) s += K.l(X(x), y - 4, X(x), y + 4, 'lm') + K.t(X(x), y + 22, m.rot ? m.rot({ ...v, [k]: x }) : String(x).replace('-', '−'), 's tm');
        return s;
      },
      manijas: [{ k, min: m.min, max: m.max, paso: m.paso, cara: 'h', en: v => [X(v[k]), y], de: x => m.min + (x - 34) / 272 * (m.max - m.min) }],
      lee: v => M.lee(v, M.calc(v)), dice: v => M.dice(v, M.calc(v)),
    }, idea);
  };

  // ─────────────────────────────────────────────── atomo-1: contar átomos en una fórmula (de Átomo y molécula)
  // Un contador de diez puestos: los encendidos son los átomos que el estudiante cuenta. La fórmula no se dibuja bolita a bolita.
  const CX = k => 44 + k * 28;
  const contador = (v, K) => {
    let s = K.r(110, 14, 120, 50, 'fc', 10) + K.t(170, 48, '2 H₂O', 'b') + K.t(170, 82, 'dos moléculas de agua', 's tm');
    for (let k = 1; k <= 10; k++) s += K.c(CX(k), 130, 10, k <= v.n ? 'fA' : 'fc') + K.t(CX(k), 160, k, 's tm');
    return s + K.l(CX(1) - 14, 130, CX(10) + 14, 130, 'ls') + K.t(CX(1) - 14, 184, 'átomos contados', 's tm', 'start');
  };

  xpCambia('icf-cn-atomo-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes leer una fórmula: el número grande cuenta **moléculas**; el pequeño, **átomos**. Arrastra el contador al **total de átomos** de **2 H₂O**.', {
      dib: contador, v: { n: 0 }, metas: { n: 6 }, alto: 192,
      manijas: [{ k: 'n', min: 0, max: 10, paso: 1, cara: 'h', en: v => [CX(v.n), 104], de: x => (x - 44) / 28 }],
      lee: v => `$${v.n}$ átomos contados`, dice: () => 'Cuenta los átomos de una molécula y después repite por cada molécula.',
    }, 'Cada H₂O trae 3 átomos (2 H y 1 O); con 2 moléculas, $2 \\times 3 = 6$. Ahora verás qué hay dentro de cada átomo.'), conecta: 'icf-cn-particulas-1' },
    '$': { ...simDib('cargas-cero', 'Un metal pierde **2 electrones** y cada no metal gana **1**. Pon cuántos átomos del **no metal** dejan todo neutro: así se arma el enlace iónico que sigue.',
      { v: { a: 1, b: 1, m: 2, x: 1 }, mueve: ['b'], hasta: c => c.total === 0, sol: { b: 2 } },
      'Salen 2 electrones y cada no metal recibe 1: hacen falta 2. $1 \\times (+2) + 2 \\times (-1) = 0$, como en el MgCl₂.'), prepara: 'icf-cn-atomo-2' },
  });

  // ─────────────────────────────────────────────── atomo-2: el octeto del cloro y los átomos que no se pierden
  xpCambia('icf-cn-atomo-2', {
    '^': { ...simHaz('atomo-ion', 'Ya sabes la **regla del octeto**: se ganan o pierden electrones para completar la última capa. Este es **cloro** neutro: complétala por el camino **más corto**.',
      { v: { p: 17, e: 17 }, mueve: ['e'], hasta: c => c.completa && Math.abs(c.carga) <= 3, sol: { e: 18 } },
      'El cloro tiene 2, 8 y 7: le falta 1. Con 18 queda Cl⁻, como el argón. Ese electrón se lo entrega el sodio en la sal.'), conecta: 'icf-cn-atomo-1' },
    '$': { ...simHaz('reacciones-balanza-nh3', 'Se rompen los **enlaces** de **2 NH₃** y salen N₂ y H₂. Pon el coeficiente del **H₂** para que no sobre ni falte hidrógeno: lo usarás en Reacciones.',
      { v: { a: 2, b: 1, c: 1 }, mueve: ['c'], hasta: c => c.ok && c.min, sol: { c: 3 } },
      'Hay $2 \\times 3 = 6$ hidrógenos y cada H₂ lleva 2: hacen falta 3. Cambian los enlaces; los átomos no se crean ni se destruyen.'), prepara: 'icf-cn-reacciones-1' },
  });
}
;
//#archivo js/explora-cn-energia.js
// Ciencias del Preicfes, mundo energia: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  // Un modelo de SIM dibujado como `dibujo`: la escena del modelo y, debajo, su mando como una vía con manija que se arrastra.
  // (En las lecciones con práctica de XP_SUMA no se añaden pasos `simula`: la prueba los cuenta.)
  const simDib = (n, texto, o, idea) => {
    const M = SIM.modelos[n], k = o.mueve[0], m = M.mandos[k], y = M.alto + 30, X = x => 34 + (x - m.min) / (m.max - m.min) * 272;
    return xpHaz('dibujo', texto, {
      alto: M.alto + 58, v: { ...M.v, ...o.v }, metas: o.sol, cumple: v => !!o.hasta(M.calc(v), v),
      dib: (v, K) => {
        let s = M.dib(v, K, M.calc(v)) + K.l(34, y, 306, y, 'lm') + K.t(34, y - 12, m.et, 's tm', 'start');
        for (let x = m.min; x <= m.max + 1e-9; x += m.paso) s += K.l(X(x), y - 4, X(x), y + 4, 'lm') + K.t(X(x), y + 22, m.rot ? m.rot({ ...v, [k]: x }) : String(x).replace('-', '−'), 's tm');
        return s;
      },
      manijas: [{ k, min: m.min, max: m.max, paso: m.paso, cara: 'h', en: v => [X(v[k]), y], de: x => m.min + (x - 34) / 272 * (m.max - m.min) }],
      lee: v => M.lee(v, M.calc(v)), dice: v => M.dice(v, M.calc(v)),
    }, idea);
  };

  // ─────────────────────────────────────────────── energia-1: el dinamómetro (de Gravedad) y la mezcla (para Calor)
  // Un dinamómetro: el resorte se estira con el peso y la aguja baja por la escala en newtons. La sandía cuelga del gancho.
  const DY = n => 40 + n * 2.2;
  const dinamometro = (v, K) => {
    let s = K.l(150, 8, 190, 8, 'lm') + K.r(150, 16, 40, 162, 'fc', 8) + K.l(170, 8, 170, 16, 'lm');
    for (let n = 0; n <= 60; n += 10) s += K.l(190, DY(n), 200, DY(n), 'lm') + K.t(206, DY(n) + 4, `${n} N`, 's tm', 'start');
    const y = DY(v.n), vueltas = 7, paso = (y - 30) / vueltas;
    let res = [[170, 26]];
    for (let k = 0; k < vueltas; k++) res.push([k % 2 ? 160 : 180, 30 + paso * (k + 0.5)]);
    res.push([170, y]);
    s += K.pl(res, 'lm') + K.r(156, y - 2, 28, 4, 'fz', 2) + K.l(170, y + 2, 170, 182, 'lm');
    return s + K.c(170, 194, 13, 'fg') + K.t(150, 198, '4 kg', 's', 'end');
  };

  xpCambia('icf-cn-energia-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes que en la Tierra cada kilo **pesa unos 10 N**. Cuelgas una sandía de **4 kg** del dinamómetro: baja la aguja hasta lo que marca.', {
      dib: dinamometro, v: { n: 0 }, metas: { n: 40 }, alto: 212,
      manijas: [{ k: 'n', min: 0, max: 60, paso: 5, cara: 'v', en: v => [170, DY(v.n)], de: (x, y) => (y - 40) / 2.2 }],
      lee: v => `$${v.n} \\div 4 = ${Math.round(v.n / 4 * 10) / 10}$ N por kilo`, dice: () => 'El resorte se estira con el peso, no con la masa sola.',
    }, 'Peso = $4 \\times 10 = 40$ N. Ese $m \\cdot g$ es la primera parte de la energía potencial: $m \\cdot g \\cdot h$.'), conecta: 'icf-cn-movimiento-3' },
    '$': { ...simDib('mezcla', 'Con roce la energía pasa a **calor**, que va de lo caliente a lo frío. Hay **2 vasos** a 80 °C: pon los fríos que dejan la mezcla en **60 °C**. Lo verás en Calor.',
      { v: { a: 2, b: 3 }, mueve: ['b'], hasta: c => Math.abs(c.T - 60) < 1e-9, sol: { b: 1 } },
      'Con 1 vaso frío: $\\dfrac{2 \\cdot 80 + 1 \\cdot 20}{3} = 60$ °C. La caliente cede el calor que gana la fría.'), prepara: 'icf-cn-energia-2' },
  });

  // ─────────────────────────────────────────────── energia-2: el hielo en la estufa (de Estados) y el gas (para Gases)
  xpCambia('icf-cn-energia-2', {
    '^': { ...simDib('calienta', 'Ya sabes que al **cambiar de estado** el termómetro se queda quieto. Avanza al **primer minuto** en que el agua ya hierve: la estufa nunca deja de dar calor.',
      { v: { t: 6 }, mueve: ['t'], hasta: (c, v) => c.estado === 'hierve' && v.t === 10, sol: { t: 10 } },
      'Desde el minuto 9 marca 100 °C aunque entra calor: esa energía separa partículas en vez de subir la temperatura.'), conecta: 'icf-cn-materia-1' },
    '$': { ...simDib('gas', 'Más temperatura, más **agitación**: los choques son más fuertes. Sin cambiar el cilindro, sube la **temperatura** hasta **3 atm** de presión. Lo usarás en Gases.',
      { v: { V: 4, T: 300 }, mueve: ['T'], hasta: c => Math.abs(c.P - 3) < 1e-9, sol: { T: 450 } },
      'A volumen fijo la presión va con la temperatura absoluta: de 300 K a 450 K es 1.5 veces, y $2 \\times 1.5 = 3$ atm.'), prepara: 'icf-cn-gases-1' },
  });
}
;
//#archivo js/explora-cn-celula.js
// Ciencias del Preicfes, mundo celula: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  // Un modelo de SIM dibujado como `dibujo`: la escena del modelo y, debajo, su mando como una vía con manija que se arrastra.
  // (En las lecciones con práctica de XP_SUMA no se añaden pasos `simula`: la prueba los cuenta.)
  const simDib = (n, texto, o, idea) => {
    const M = SIM.modelos[n], k = o.mueve[0], m = M.mandos[k], y = M.alto + 30, X = x => 34 + (x - m.min) / (m.max - m.min) * 272;
    return xpHaz('dibujo', texto, {
      alto: M.alto + 58, v: { ...M.v, ...o.v }, metas: o.sol, cumple: v => !!o.hasta(M.calc(v), v),
      dib: (v, K) => {
        let s = M.dib(v, K, M.calc(v)) + K.l(34, y, 306, y, 'lm') + K.t(34, y - 12, m.et, 's tm', 'start');
        for (let x = m.min; x <= m.max + 1e-9; x += m.paso) s += K.l(X(x), y - 4, X(x), y + 4, 'lm') + K.t(X(x), y + 22, m.rot ? m.rot({ ...v, [k]: x }) : String(x).replace('-', '−'), 's tm');
        return s;
      },
      manijas: [{ k, min: m.min, max: m.max, paso: m.paso, cara: 'h', en: v => [X(v[k]), y], de: x => m.min + (x - 34) / 272 * (m.max - m.min) }],
      lee: v => M.lee(v, M.calc(v)), dice: v => M.dice(v, M.calc(v)),
    }, idea);
  };

  // ─────────────────────────────────────────────── celula-1: dos vasos de agua con sal (de Solubilidad)
  // Cada punto es 2 g de sal en 100 g de agua. El vaso B se llena con la regla de la derecha.
  const SY = g => 162 - g * 3;
  const sal = (K, x, g, sem) => {
    let s = '';
    for (let i = 0; i < Math.round(g / 2); i++) s += K.c(x + 12 + (i * 29 + sem) % 76, 92 + (i * 17 + sem * 3) % 64, 2.8, 'fk');
    return s;
  };
  const vasos = (v, K) => {
    let s = K.pl([[40, 40], [40, 166], [140, 166], [140, 40]]) + K.r(42, 84, 96, 80, 'fa sn', 0) + sal(K, 42, 10, 5) + K.t(90, 186, 'A: 10 g de sal', 's');
    s += K.pl([[170, 40], [170, 166], [270, 166], [270, 40]]) + K.r(172, 84, 96, 80, 'fa sn', 0) + sal(K, 172, v.g, 11) + K.t(220, 186, 'B', 's');
    s += K.t(90, 30, '100 g de agua', 's tm') + K.t(220, 30, '100 g de agua', 's tm') + K.l(296, SY(0), 296, SY(40), 'lm');
    for (let g = 0; g <= 40; g += 10) s += K.l(291, SY(g), 301, SY(g), 'lm') + K.t(306, SY(g) + 4, `${g} g`, 's tm', 'start');
    return s;
  };

  xpCambia('icf-cn-celula-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes que más **soluto** en la misma agua es más **concentrado**. El vaso A tiene **10 g** de sal: echa en B la que lo deja **3 veces** más concentrado.', {
      dib: vasos, v: { g: 0 }, metas: { g: 30 }, alto: 194,
      manijas: [{ k: 'g', min: 0, max: 40, paso: 5, cara: 'v', en: v => [296, SY(v.g)], de: (x, y) => (162 - y) / 3 }],
      lee: v => `$${v.g} \\div 10 = ${Math.round(v.g / 10 * 10) / 10}$ veces la sal de A`, dice: () => 'Las dos tienen la misma agua: compara solo la sal.',
    }, 'Misma agua, triple de soluto: $3 \\times 10 = 30$ g. Así se compara el adentro y el afuera de una célula.'), conecta: 'icf-cn-materia-3' },
    '$': { ...simDib('celula-calor', 'Como la célula, el cuerpo cuida su interior: su **temperatura**. Hace **calor**: escoge la **respuesta** que lo devuelve a **37 °C**. Lo verás en Sistemas del cuerpo.',
      { v: { amb: 1, resp: 0 }, mueve: ['resp'], hasta: c => c.T === 37, sol: { resp: -1 } },
      'El calor sube medio grado y sudar lo baja medio grado: $37 + 0.5 - 0.5 = 37$ °C. Ir en contra del cambio es homeostasis.'), prepara: 'icf-cn-celula-2' },
  });

  // ─────────────────────────────────────────────── celula-2: el glóbulo rojo (de Célula y transporte) y el CO₂ (para Respiración)
  xpCambia('icf-cn-celula-2', {
    '^': { ...simDib('osmosis', 'Ya sabes que el agua va hacia donde hay **más sal**. Un glóbulo rojo tiene **5** de sal. Sube la **sal de afuera** hasta que la sangre quede **3 más salada**.',
      { v: { fuera: 5 }, mueve: ['fuera'], hasta: c => c.neto === -3, sol: { fuera: 8 } },
      'Afuera $5 + 3 = 8$ y adentro 5: el agua sale y el glóbulo se arruga. Por eso el riñón cuida que la sangre no se concentre.'), conecta: 'icf-cn-celula-1' },
    '$': { ...simDib('celula-co2', 'Al trotar, las células queman más glucosa y sueltan más **CO₂**. Ajusta las **respiraciones** para sacarlo todo. En Respiración celular verás de dónde sale.',
      { v: { es: 3, r: 12 }, mueve: ['r'], hasta: c => c.neto === 0, sol: { r: 36 } },
      'Producen 3 porciones y 12 respiraciones sacan 1: $3 \\times 12 = 36$ por minuto. El CO₂ sale de la respiración en las mitocondrias.'), prepara: 'icf-cn-organelos-2' },
  });

  // ─────────────────────────────────────────────── celula-3: la insulina (de Sistemas del cuerpo) y los cruces (para Genes)
  xpCambia('icf-cn-celula-3', {
    '^': { ...simDib('celula-glucosa', 'Ya sabes que la **insulina** avisa a las células que tomen glucosa. Van **3 horas** después de comer: pon un **páncreas** que no la produce y mira la glucosa.',
      { v: { c: 1, h: 3, p: 1 }, mueve: ['p'], hasta: c => c.G > 100, sol: { p: 0 } },
      'Sin insulina la glucosa sigue alta: 116 y no 93 mg/dL. La insulina es una proteína: si su receta en el ADN falla, no sale bien.'), conecta: 'icf-cn-celula-2' },
    '$': { ...simDib('punnett', 'Un **gen** es un tramo de ADN y cada quien trae **dos copias**. Con un progenitor **Aa**, mueve el **otro** hasta que la **mitad** de los hijos sea recesiva. Lo verás en Genes.',
      { v: { a: 1, b: 0 }, mueve: ['b'], hasta: c => c.dom === 2, sol: { b: 2 } },
      'Aa por aa da Aa, Aa, aa y aa: 2 de 4 con el rasgo recesivo. Cada hijo recibe una copia del gen de cada progenitor.'), prepara: 'icf-cn-herencia-1' },
  });
}
;
//#archivo js/explora-cn-organelos.js
// Ciencias del Preicfes, mundo organelos: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  // Una regla horizontal con sus marcas; la manija es el valor que se arrastra sobre ella.
  const eje = (min, max, cada, y, x0 = 40, x1 = 300) => {
    const X = x => x0 + (x - min) / (max - min) * (x1 - x0);
    return {
      X,
      dib: (K, ud = '') => {
        let s = K.l(x0, y, x1, y, 'lm');
        for (let x = min; x <= max + 1e-9; x += cada) s += K.l(X(x), y - 5, X(x), y + 5, 'lm') + K.t(X(x), y + 25, simV(x), 's tm');
        return s + (ud ? K.t(x1, y + 40, ud, 's tm', 'end') : '');
      },
      asa: (k, paso) => ({ k, min, max, paso, cara: 'h', en: v => [X(v[k]), y], de: x => min + (x - x0) / (x1 - x0) * (max - min) }),
    };
  };
  // Un cromosoma: dos brazos unidos por el centro.
  const cromo = (K, x, y, cls) => K.r(x - 1.6, y - 5, 3.2, 10, cls, 1.5);

  // ───────────────────────────────────────────────────────────── organelos-1: las partes de la célula
  // El gameto: lleva la mitad de los cromosomas del núcleo. v.n los que se ponen en él.
  const G1 = eje(0, 50, 10, 168);
  const gameto = (v, K) => {
    let s = K.c(90, 70, 58, 'fc') + K.c(90, 70, 36, 'fa') + K.t(90, 146, 'núcleo: 46', 's ta');
    for (let i = 0; i < 46; i++) s += cromo(K, 90 + (i % 8 - 3.5) * 7, 70 + (Math.floor(i / 8) - 2.5) * 11, 'fz');
    s += K.ar(156, 70, 190, 70, 'lm') + K.c(256, 70, 50, 'fc') + K.t(256, 146, 'gameto', 's tg');
    for (let i = 0; i < Math.min(v.n, 50); i++) s += cromo(K, 256 + (i % 8 - 3.5) * 7, 70 + (Math.floor(i / 8) - 3) * 10, 'fg');
    return s + G1.dib(K, 'cromosomas en el gameto');
  };

  xpCambia('icf-cn-organelos-1', {
    '^': { ...simHaz('celula-gen', 'Ya sabes copiar ADN en ARN. En el **núcleo**, el ADN dice **A C C**. Arma con los mandos el **ARN** que saldrá a buscar un **ribosoma**.',
      { v: { adn: 0, d: 3, r1: 2, r2: 2, r3: 2 }, hasta: c => c.listo, sol: { r1: 0, r2: 3, r3: 3 } },
      'A pasa a U y C pasa a G: ACC da UGG, el codón del triptófano. El núcleo guarda el mensaje; el ribosoma arma la proteína.'), conecta: 'icf-cn-celula-3' },
    '$': { ...xpHaz('dibujo', 'El **núcleo** de una célula de tu piel guarda **46 cromosomas**. Un **gameto** lleva solo la mitad: arrástralos hasta el número justo. Lo usarás al estudiar la reproducción.', {
      dib: gameto, v: { n: 46 }, metas: { n: 23 }, alto: 216, manijas: [G1.asa('n', 1)],
      lee: v => `$${v.n} + ${v.n} = ${2 * v.n}$ al juntarse dos gametos`,
      dice: v => (v.n === 46 ? 'Con 46, al unirse dos gametos el hijo tendría 92: demasiados.' : 'Dos gametos se juntan para formar al hijo, que debe volver a tener 46.'),
    }, 'Un gameto lleva la mitad: $46 \\div 2 = 23$. Al unirse dos gametos, el hijo vuelve a tener 46 cromosomas en cada núcleo.'), prepara: 'icf-cn-herencia-2' },
  });

  // ───────────────────────────────────────────────────────────── organelos-2: respiración celular
  // La regla del seis al revés: 18 CO₂ y las glucosas que se arman con ellos. v.g glucosas.
  const G2 = eje(0, 6, 1, 170);
  const alReves = (v, K) => {
    const usa = 6 * v.g;
    let s = K.t(170, 16, '18 CO₂ que entraron a la hoja', 's tm');
    for (let i = 0; i < 18; i++) {
      const x = 46 + (i % 9) * 31, y = 36 + Math.floor(i / 9) * 26, cls = i < usa ? 'fo' : 'fc';
      s += K.c(x - 8, y, 4, 'ff') + K.c(x, y, 5, cls) + K.c(x + 8, y, 4, 'ff');
    }
    for (let k = 0; k < Math.min(v.g, 6); k++) {
      const cx = 46 + k * 50, cy = 112, r = 14;
      s += K.p([0, 1, 2, 3, 4, 5].map(j => [cx + r * Math.cos(Math.PI / 3 * j), cy + r * Math.sin(Math.PI / 3 * j)]), 'fg');
    }
    s += usa > 18 ? K.t(320, 140, `faltan ${usa - 18} CO₂`, 's tf', 'end') : K.t(320, 140, `sobran ${18 - usa} CO₂`, 's tm', 'end');
    return s + G2.dib(K, 'glucosas armadas');
  };

  xpCambia('icf-cn-organelos-2', {
    '^': { ...simHaz('celula-co2', 'Ya sabes que los pulmones sacan el **CO₂** que dejan las células. Trotando, sus células producen **3 porciones** por minuto: ajusta las **respiraciones** para que no se acumule.',
      { v: { es: 3, r: 12 }, mueve: ['r'], hasta: c => c.neto === 0, sol: { r: 36 } },
      'Cada 12 respiraciones por minuto sacan 1 porción: $3 \\times 12 = 36$. Ese CO₂ sale de la respiración celular, en las mitocondrias.'), conecta: 'icf-cn-celula-2' },
    '$': { ...xpHaz('dibujo', 'La fotosíntesis es la respiración **al revés**: con **6 CO₂** se arma **1 glucosa**. Una hoja tomó **18 CO₂**: arrastra cuántas glucosas arma. Así empieza la próxima lección.', {
      dib: alReves, v: { g: 1 }, metas: { g: 3 }, alto: 218, manijas: [G2.asa('g', 1)],
      lee: v => `$${v.g} \\times 6 = ${6 * v.g}$ CO₂`,
      dice: v => (6 * v.g > 18 ? 'No alcanzan los CO₂ para tantas glucosas.' : 'Cada glucosa se lleva seis CO₂; mira cuántos quedan sin usar.'),
    }, 'La regla del seis al revés: $18 \\div 6 = 3$ glucosas. Lo que la respiración suelta, la fotosíntesis lo vuelve a tomar.'), prepara: 'icf-cn-organelos-3' },
  });

  // ───────────────────────────────────────────────────────────── organelos-3: fotosíntesis
  // Cloroplastos en fila a lo ancho de una célula de hoja de 50 µm: cada uno mide 5 µm, 26 unidades del dibujo.
  const fila = (v, K) => {
    let s = K.r(40, 52, 260, 50, 'fc', 22) + K.t(170, 36, 'célula de hoja: 50 µm', 's ta') + K.l(40, 118, 300, 118, 'lm') + K.l(40, 112, 40, 124, 'lm') + K.l(300, 112, 300, 124, 'lm');
    for (let i = 0; i < v.n; i++) s += K.r(42 + i * 26, 64, 22, 26, 40 + (i + 1) * 26 > 300.5 ? 'ff' : 'fo', 11);
    return s + K.t(170, 150, 'cada cloroplasto: 5 µm', 's tg') + (40 + v.n * 26 > 300.5 ? K.t(170, 176, 'se salen de la célula', 's tf') : '');
  };

  xpCambia('icf-cn-organelos-3', {
    '^': { ...xpHaz('dibujo', 'Ya sabes que para saber cuántos caben en fila se **divide**. Una célula de hoja mide **50 µm** y un cloroplasto **5 µm**: arrastra la fila hasta llenar el ancho.', {
      dib: fila, v: { n: 2 }, metas: { n: 10 }, alto: 190,
      manijas: [{ k: 'n', min: 1, max: 11, paso: 1, cara: 'h', en: v => [40 + v.n * 26, 77], de: x => (x - 40) / 26 }],
      lee: v => `$${v.n} \\times 5 = ${5 * v.n}$ µm`,
      dice: v => (5 * v.n > 50 ? 'Ya no caben: la fila es más ancha que la célula.' : 'Llena el ancho sin pasarte del borde.'),
    }, '$50 \\div 5 = 10$ cloroplastos en fila. Con tantos, cada célula de hoja es una fábrica de fotosíntesis.'), conecta: 'icf-cn-organelos-1' },
    '$': { ...simHaz('piramide', 'La glucosa de las plantas alimenta a todos, pero en cada paso solo pasa el **10 %**. Ajusta la energía de los productores para que a los **carnívoros** lleguen **50 kJ**.',
      { v: { E: 10000, n: 3 }, mueve: ['E'], hasta: c => c.niv[2] === 50, sol: { E: 5000 } },
      '$5\\,000 \\div 10 \\div 10 = 50$ kJ. En la lección de cadenas y pirámides verás a dónde se va el resto de cada paso.'), prepara: 'icf-cn-ecosistemas-1' },
  });

  // ───────────────────────────────────────────────────────────── organelos-4: alimento y enzimas
  xpCambia('icf-cn-organelos-4', {
    '^': { ...simHaz('celula-difusion', 'Ya sabes que las partículas pasan solas de donde hay muchas a donde hay pocas. Así cruzan los trozos de la digestión: avanza el **tiempo** hasta que al otro lado haya **6**.',
      { hasta: c => c.der === 6, sol: { t: 2 } },
      'Sin gastar energía, a los 2 minutos van $16 - 10 = 6$. Por eso la digestión corta todo en trozos: solo los pequeños cruzan.'), conecta: 'icf-cn-celula-1' },
    '$': { ...simHaz('ph', 'El jugo del estómago, donde trabaja la pepsina, es **100 000** veces más ácido que el agua pura. Busca su **pH**: así se mide lo ácido en la lección de ácidos y bases.',
      { v: { pH: 7 }, hasta: (c, v) => v.pH === 2, sol: { pH: 2 } },
      '$100\\,000 = 10^5$: cinco pasos por debajo de 7 dan pH 2. Cada paso del pH multiplica la acidez por 10.'), prepara: 'icf-cn-reacciones-3' },
  });
}
;
//#archivo js/explora-cn-reacciones.js
// Ciencias del Preicfes, mundo reacciones: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  // Una regla horizontal con sus marcas; la manija es el valor que se arrastra sobre ella.
  const eje = (min, max, cada, y, x0 = 40, x1 = 300) => {
    const X = x => x0 + (x - min) / (max - min) * (x1 - x0);
    return {
      X,
      dib: (K, ud = '') => {
        let s = K.l(x0, y, x1, y, 'lm');
        for (let k = 0; min + k * cada <= max + 1e-9; k++) { const x = min + k * cada; s += K.l(X(x), y - 5, X(x), y + 5, 'lm') + K.t(X(x), y + 25, simV(x), 's tm'); }
        return s + (ud ? K.t(x1, y + 40, ud, 's tm', 'end') : '');
      },
      asa: (k, paso) => ({ k, min, max, paso, cara: 'h', en: v => [X(v[k]), y], de: x => min + (x - x0) / (x1 - x0) * (max - min) }),
    };
  };
  const bola = (K, x, y, el, r, cls) => K.c(x, y, r, cls) + K.t(x, y + 4, el, 's');

  // ───────────────────────────────────────────────────────────── reacciones-1: reacciones y conservación
  // Cuatro moléculas de agua arriba; abajo, la bandeja con los hidrógenos que se cuentan. v.h hidrógenos.
  const aguas = (v, K) => {
    let s = K.t(170, 16, '4 moléculas de H₂O', 's tm');
    for (let i = 0; i < 4; i++) { const x = 58 + i * 75; s += bola(K, x, 52, 'O', 13, 'ff') + bola(K, x - 17, 70, 'H', 8, 'fc') + bola(K, x + 17, 70, 'H', 8, 'fc'); }
    s += K.r(18, 130, 312, 40, 'fz', 10) + K.t(24, 122, 'átomos de hidrógeno contados', 's tm', 'start');
    for (let i = 0; i < v.h; i++) s += bola(K, 42 + i * 24, 150, 'H', 8, 'fc');
    return s;
  };

  xpCambia('icf-cn-reacciones-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes multiplicar los átomos de una fórmula. Hay **4 moléculas de H₂O**: arrastra la fila hasta tener todos los átomos de **hidrógeno** que suman.', {
      dib: aguas, v: { h: 4 }, metas: { h: 8 }, alto: 190,
      manijas: [{ k: 'h', min: 0, max: 12, paso: 1, cara: 'h', en: v => [42 + v.h * 24, 150], de: x => (x - 42) / 24 }],
      lee: v => `$${v.h}$ átomos de H en la bandeja`,
      dice: v => (v.h === 4 ? 'Cuatro es el número de moléculas, no de hidrógenos.' : 'Mira el subíndice: cada molécula de agua trae su propia pareja de H.'),
    }, '$4 \\times 2 = 8$ átomos de H, y 4 de O. Balancear una reacción es esto mismo: contar los átomos a cada lado de la flecha.'), conecta: 'icf-cn-particulas-1' },
    '$': { ...simHaz('reacciones-balanza-fe', 'El hierro arde en cloro: Fe + Cl₂ → FeCl₃. Mueve los **coeficientes** hasta balancearla con los números más pequeños: con ellos se calculan los gramos después.',
      { hasta: c => c.ok && c.min, sol: { a: 2, b: 3, c: 2 } },
      '$2\\,\\text{Fe} + 3\\,\\text{Cl}_2 \\to 2\\,\\text{FeCl}_3$: 6 cloros a cada lado. Esos números dicen en qué proporción de moles reaccionan.'), prepara: 'icf-cn-reacciones-2' },
  });

  // ───────────────────────────────────────────────────────────── reacciones-2: estequiometría
  // El cloro natural: de cada 4 átomos, 3 son cloro 35 y 1 es cloro 37. v.m la masa promedio que se propone.
  const M2 = eje(34, 38, 1, 160);
  const cloros = (v, K) => {
    let s = K.t(170, 16, 'de cada 4 átomos de cloro', 's tm');
    [35, 35, 35, 37].forEach((a, i) => { const x = 62 + i * 72; s += K.c(x, 58, a === 37 ? 22 : 20, a === 37 ? 'fg' : 'fa') + K.t(x, 63, 'Cl', 's') + K.t(x, 98, `cloro ${a}`, 's tm'); });
    return s + K.t(170, 128, 'masa promedio', 's ta') + M2.dib(K, 'masa de un átomo promedio');
  };
  // Un litro de agua por cada marca: 117 g de sal disueltos hasta completar 2 L. v.c los moles por litro.
  const C2 = eje(0, 3, 0.5, 168);
  const molar = (v, K) => {
    let s = K.pl([[110, 24], [110, 130], [230, 130], [230, 24]], 'lm') + K.r(112, 50, 116, 78, 'fa sn', 0) + K.l(104, 50, 116, 50, 'lm') + K.t(100, 54, '2 L', 's tm', 'end');
    s += K.r(250, 30, 82, 46, 'fc', 8) + K.t(291, 50, '117 g', 's') + K.t(291, 68, 'de NaCl', 's tm');
    s += K.t(24, 40, '1 mol', 's tm', 'start') + K.t(24, 56, 'de NaCl', 's tm', 'start') + K.t(24, 74, '= 58.5 g', 's tg', 'start');
    return s + C2.dib(K, 'moles por litro (mol/L)');
  };

  xpCambia('icf-cn-reacciones-2', {
    '^': { ...xpHaz('dibujo', 'Ya sabes que la masa de la tabla es un **promedio**. De cada **4** átomos de cloro, **3** son cloro 35 y **1** es cloro 37. Arrastra la masa promedio: con ella se pesa un mol.', {
      dib: cloros, v: { m: 36 }, metas: { m: 35.5 }, alto: 214, manijas: [M2.asa('m', 0.5)],
      lee: v => `$4 \\times ${v.m} = ${4 * v.m}$`,
      dice: v => (v.m === 36 ? 'Con 36 los dos tipos pesarían lo mismo, pero el cloro 35 es mucho más común.' : 'Los cuatro átomos juntos deben pesar lo mismo que tres de 35 y uno de 37.'),
    }, '$(3 \\cdot 35 + 37) \\div 4 = 142 \\div 4 = 35.5$. La tabla dice 35.45: por eso un mol de cloro pesa unos 35.5 g.'), conecta: 'icf-cn-atomo-1' },
    '$': { ...xpHaz('dibujo', 'Se disuelven **117 g** de sal, NaCl, que pesa **58.5 g por mol**, hasta completar **2 L**. Arrastra los **moles por litro**: así se mide la concentración, más adelante.', {
      dib: molar, v: { c: 0.5 }, metas: { c: 1 }, alto: 222, manijas: [C2.asa('c', 0.25)],
      lee: v => `$${v.c} \\times 2 = ${2 * v.c}$ mol en el vaso`,
      dice: () => 'Primero pasa los gramos a moles; después reparte esos moles entre los litros.',
    }, '$117 \\div 58.5 = 2$ mol, y $2 \\div 2 = 1$ mol/L. Primero gramos a moles, después moles entre litros: eso es la molaridad.'), prepara: 'icf-cn-gases-2' },
  });

  // ───────────────────────────────────────────────────────────── reacciones-3: ácidos, bases y pH
  // El átomo del mundo del átomo (js/explora-det-icf-cn-atomo.js), con una vía abajo para poner los electrones.
  const ION = SIM.modelos['atomo-ion'], E3 = eje(8, 12, 1, 196);
  // La tira del pH: la manija se lleva sobre la casilla. Solo dice cuántas veces bajó la acidez frente al limpiador.
  const tiraPH = (v, K) => {
    let s = K.r(110, 14, 120, 44, 'fc', 8) + K.t(170, 32, 'limpiador: pH 1', 's') + K.t(170, 50, '+ agua', 's tm');
    for (let k = 0; k <= 14; k++) s += K.r(20 + k * 20, 98, 19, 18, k < 7 ? 'fF' : k > 7 ? 'fA' : 'fo', 3) + K.t(29.5 + k * 20, 140, k, 's tm');
    return s + K.t(20, 164, 'muy ácido', 's tm', 'start') + K.t(320, 164, 'muy básico', 's tm', 'end');
  };

  xpCambia('icf-cn-reacciones-3', {
    '^': { ...xpHaz('dibujo', 'Ya sabes que en un enlace iónico un átomo entrega electrones. El HCl y el NaOH dejan **sal**: Na⁺ y Cl⁻. Ajusta los **electrones** del sodio hasta que sea el ion **Na⁺**.',
      { dib: (v, K) => ION.dib(v, K, ION.calc(v)) + E3.dib(K, 'electrones del sodio'), v: { p: 11, e: 11 }, metas: { e: 10 }, alto: 240, manijas: [E3.asa('e', 1)],
        lee: v => `Carga: $11 - ${v.e} = ${11 - v.e}$`, dice: v => (v.e === 11 ? 'Neutro, con un solo electrón afuera: el sodio tiende a soltarlo.' : 'Mira la carga y la última capa.') },
      'Con 11 protones y 10 electrones, el sodio queda $11 - 10 = +1$ y con su capa completa: así está en la sal de una neutralización.'), conecta: 'icf-cn-atomo-2' },
    '$': { ...xpHaz('dibujo', 'Un limpiador ácido tiene **pH 1**. Al diluirlo con agua, su acidez queda **1 000** veces más baja. Busca su **pH** nuevo: diluir lo verás en la lección de concentración.',
      { dib: tiraPH, v: { pH: 1 }, metas: { pH: 4 }, alto: 176,
        manijas: [{ k: 'pH', min: 0, max: 14, paso: 1, cara: 'h', en: v => [29.5 + v.pH * 20, 107], de: x => (x - 29.5) / 20 }],
        lee: v => `$10^{${v.pH - 1}}$ veces menos ácido que el limpiador`, dice: () => 'Cada paso del pH hacia el 7 divide la acidez entre 10.' },
      'Diluir 1 000 veces es $10^3$: tres pasos hacia el 7, de pH 1 a pH 4. Sigue siendo ácido, pero mucho menos.'), prepara: 'icf-cn-gases-2' },
  });
}
;
//#archivo js/explora-cn-ecosistemas.js
// Ciencias del Preicfes, mundo ecosistemas: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  // Una regla horizontal con sus marcas; la manija es el valor que se arrastra sobre ella.
  const eje = (min, max, cada, y, x0 = 40, x1 = 300) => {
    const X = x => x0 + (x - min) / (max - min) * (x1 - x0);
    return {
      X,
      dib: (K, ud = '', rot = simV) => {
        let s = K.l(x0, y, x1, y, 'lm');
        for (let k = 0; min + k * cada <= max + 1e-9; k++) { const x = min + k * cada; s += K.l(X(x), y - 5, X(x), y + 5, 'lm') + K.t(X(x), y + 25, rot(x), 's tm'); }
        return s + (ud ? K.t(x1, y + 40, ud, 's tm', 'end') : '');
      },
      asa: (k, paso) => ({ k, min, max, paso, cara: 'h', en: v => [X(v[k]), y], de: x => min + (x - x0) / (x1 - x0) * (max - min) }),
    };
  };
  const co2 = (K, x, y, cls = 'fc') => K.c(x - 6, y, 3.5, 'ff') + K.c(x, y, 4.5, cls) + K.c(x + 6, y, 3.5, 'ff');
  const hexa = (K, cx, cy, r, cls) => K.p([0, 1, 2, 3, 4, 5].map(j => [cx + r * Math.cos(Math.PI / 3 * j), cy + r * Math.sin(Math.PI / 3 * j)]), cls);
  const arbolito = (K, x, y, cls = 'fo') => K.r(x - 1.5, y, 3, 7, 'fz', 1) + K.p([[x - 7, y + 1], [x + 7, y + 1], [x, y - 13]], cls);

  // ───────────────────────────────────────────────────────────── ecosistemas-1: cadenas y pirámides tróficas
  // Lo que fija la hoja, lo que respira y lo que le queda guardado. v.q la barra de lo guardado; 12 unidades por porción.
  const BASE = 170, U = 12;
  const guarda = (v, K) => {
    const barra = (x, q, cls, nom) => K.r(x - 26, BASE - q * U, 52, q * U, cls, 5) + K.t(x, BASE + 16, nom, 's tm');
    let s = K.l(20, BASE, 320, BASE, 'lm');
    s += barra(70, 10, 'fo', 'fija con luz') + K.t(70, BASE - 10 * U - 6, '10', 's') + barra(170, 4, 'ff', 'respira') + K.t(170, BASE - 4 * U - 6, '4', 's');
    s += barra(270, v.q, 'fg', 'queda guardado');
    for (let k = 0; k <= 12; k += 2) s += K.l(312, BASE - k * U, 318, BASE - k * U, 'lm') + K.t(324, BASE - k * U + 4, k, 's tm', 'start');
    return s;
  };

  // El ciclo del carbono del mundo (js/explora-det-icf-cn-ecosistemas.js), con una vía abajo para llevar el átomo.
  const CARB = SIM.modelos['ecosistemas-carbono'], L1 = eje(0, 3, 1, 214, 70, 270);

  xpCambia('icf-cn-ecosistemas-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes que de día la hoja hace fotosíntesis y a la vez **respira**. Fija **10** porciones de carbono y respira **4**: sube la barra de lo que **le queda guardado**.', {
      dib: guarda, v: { q: 10 }, metas: { q: 6 }, alto: 196,
      manijas: [{ k: 'q', min: 0, max: 12, paso: 1, cara: 'v', en: v => [270, BASE - v.q * U], de: (x, y) => (BASE - y) / U }],
      lee: v => `$${v.q} + 4 = ${v.q + 4}$ porciones`,
      dice: v => (v.q === 10 ? 'La planta también gasta: lo que respira no se queda en su cuerpo.' : 'Lo guardado más lo respirado tiene que dar lo que fijó.'),
    }, '$10 - 4 = 6$ porciones quedan en el cuerpo de la planta. Solo eso puede pasar al herbívoro: es la base de la pirámide.'), conecta: 'icf-cn-organelos-3' },
    '$': { ...xpHaz('dibujo', 'El carbono del cuy no se queda en él. Lleva el **átomo** al lugar al que vuelve cuando el cuy **respira**: así empieza la lección de los ciclos.', {
      dib: (v, K) => CARB.dib(v, K, CARB.calc(v)) + L1.dib(K, '', l => ['aire', 'pasto', 'cuy', 'suelo'][l]), v: { l: 2 }, metas: { l: 0 }, alto: 250, manijas: [L1.asa('l', 1)],
      dice: v => (v.l === 2 ? 'Mira los caminos que salen del cuy: uno es su respiración.' : 'Busca a dónde lleva la respiración del cuy.'),
    }, 'Al respirar, el cuy suelta CO₂ y el carbono vuelve al aire. La energía se pierde en la cadena; la materia da la vuelta.'), prepara: 'icf-cn-ecosistemas-2' },
  });

  // ───────────────────────────────────────────────────────────── ecosistemas-2: ciclos de la materia
  // Dos glucosas que se respiran y la fila de CO₂ que sale al aire. v.c moléculas de CO₂.
  const respira = (v, K) => {
    let s = K.t(80, 18, '2 glucosas respiradas', 's tm') + hexa(K, 56, 54, 20, 'fg') + hexa(K, 106, 54, 20, 'fg') + K.ar(140, 54, 186, 54, 'lm');
    s += K.r(196, 26, 132, 56, 'fc', 26) + K.t(262, 58, 'aire', 's tm');
    s += K.r(14, 126, 312, 40, 'fz', 10) + K.t(20, 118, 'CO₂ que vuelve al aire', 's tm', 'start');
    for (let i = 0; i < v.c; i++) s += co2(K, 30 + i * 16, 146);
    return s;
  };
  // Un carro, lo que suelta al año y los árboles que lo compensan. v.a árboles.
  const A2 = eje(0, 200, 50, 160);
  const compensa = (v, K) => {
    let s = K.r(20, 36, 70, 26, 'fa', 8) + K.r(34, 22, 40, 18, 'fa', 6) + K.c(36, 64, 8, 'fz') + K.c(74, 64, 8, 'fz') + K.t(55, 92, '2 000 kg de CO₂', 's') + K.t(55, 108, 'al año', 's tm');
    s += K.t(220, 22, 'cada árbol toma unos 20 kg al año', 's tg');
    for (let i = 0; i < Math.round(v.a / 10); i++) s += arbolito(K, 120 + (i % 10) * 20, 56 + Math.floor(i / 10) * 30);
    s += K.t(220, 124, 'cada árbol dibujado vale por 10', 's tm');
    return s + A2.dib(K, 'árboles');
  };

  xpCambia('icf-cn-ecosistemas-2', {
    '^': { ...xpHaz('dibujo', 'Ya sabes la regla del seis: cada **glucosa** que se respira suelta **6 CO₂**. Un cuy respiró **2 glucosas**: arrastra la fila hasta las moléculas de CO₂ que devolvió al aire.', {
      dib: respira, v: { c: 6 }, metas: { c: 12 }, alto: 182,
      manijas: [{ k: 'c', min: 0, max: 18, paso: 1, cara: 'h', en: v => [22 + v.c * 16, 146], de: x => (x - 22) / 16 }],
      lee: v => `$${v.c}$ CO₂ en el aire`,
      dice: v => (v.c === 6 ? 'Seis es lo que suelta una sola glucosa.' : 'Cuenta seis CO₂ por cada glucosa respirada.'),
    }, '$2 \\times 6 = 12$ CO₂. Ese carbono vuelve al aire y la fotosíntesis lo puede tomar otra vez: así gira el ciclo.'), conecta: 'icf-cn-organelos-2' },
    '$': { ...xpHaz('dibujo', 'Un carro suelta **2 000 kg** de CO₂ al año y un árbol toma unos **20 kg** al año. Arrastra cuántos **árboles** compensan ese carro: lo usarás en recursos y ambiente.', {
      dib: compensa, v: { a: 20 }, metas: { a: 100 }, alto: 214, manijas: [A2.asa('a', 10)],
      lee: v => `$${v.a} \\times 20 = ${simMil(v.a * 20).replace(/ /g, '\\,')}$ kg al año`,
      dice: () => 'Los árboles deben tomar del aire lo mismo que suelta el carro.',
    }, '$2\\,000 \\div 20 = 100$ árboles. Compensar es tomar del aire lo mismo que se suelta.'), prepara: 'icf-cn-cts-2' },
  });

  // ───────────────────────────────────────────────────────────── ecosistemas-3: relaciones entre especies
  // Las polillas que sobreviven en troncos oscuros: 10 claras y 40 oscuras. v.p el porcentaje de oscuras que se propone.
  const P3 = eje(0, 100, 20, 166);
  const polillas = (v, K) => {
    const pol = (x, y, cls) => K.p([[x, y], [x - 9, y - 6], [x - 8, y + 5]], cls) + K.p([[x, y], [x + 9, y - 6], [x + 8, y + 5]], cls);
    let s = K.r(14, 22, 312, 84, 'fz', 10) + K.t(170, 16, 'sobreviven en los troncos oscuros', 's tm');
    for (let i = 0; i < 10; i++) s += pol(36 + i * 28, 42, 'fc');
    for (let i = 0; i < 40; i++) s += pol(30 + (i % 14) * 22, 64 + Math.floor(i / 14) * 14, 'fk');
    s += K.t(24, 124, 'claras: 10', 's', 'start') + K.t(316, 124, 'oscuras: 40', 's', 'end');
    return s + P3.dib(K, '% de oscuras entre las que sobreviven');
  };

  // La red trófica del potrero (js/explora-det-icf-cn-ecosistemas.js), con una vía abajo para escoger la especie que falta.
  const RED = SIM.modelos['ecosistemas-red'], Q3 = eje(0, 5, 1, 210);

  xpCambia('icf-cn-ecosistemas-3', {
    '^': { ...xpHaz('dibujo', 'Ya sabes leer una red trófica. Quita la **especie** cuya falta deja **más ranas y más ratones**, y con **menos comida al gavilán**.', {
      dib: (v, K) => RED.dib(v, K, RED.calc(v)) + Q3.dib(K, 'especie que desaparece (0: ninguna)'), v: { q: 0 }, metas: { q: 4 }, alto: 256, manijas: [Q3.asa('q', 1)],
      dice: v => (v.q ? RED.dice(v, RED.calc(v)) : 'Mueve la vía para quitar una especie y mira quién sube y quién baja.'),
    }, 'Sin culebra suben sus presas, la rana y el ratón, y el gavilán pierde una de las suyas: cada relación toca a varias especies.'), conecta: 'icf-cn-ecosistemas-1' },
    '$': { ...xpHaz('dibujo', 'En un bosque de troncos oscuros había **50** polillas claras y **50** oscuras. Las aves se comieron **40 claras** y **10 oscuras**. Arrastra el **porcentaje** de oscuras que quedan.', {
      dib: polillas, v: { p: 50 }, metas: { p: 80 }, alto: 222, manijas: [P3.asa('p', 10)],
      lee: v => `$${v.p}\\ \\%$ de las 50 que quedan`,
      dice: v => (v.p === 50 ? 'Antes eran mitad y mitad; mira cuántas de cada color quedaron.' : 'Compara las oscuras con el total de las que sobrevivieron.'),
    }, 'Quedan 10 claras y 40 oscuras: $40 \\div 50 = 80\\ \\%$. Si el depredador escoge, la población cambia: es la selección natural.'), prepara: 'icf-cn-herencia-3' },
  });
}
;
//#archivo js/explora-cn-gases.js
// Ciencias del Preicfes, mundo gases: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  // Un modelo de SIM dibujado como `dibujo`: la escena del modelo y, debajo, cada mando como una vía con manija que se arrastra.
  // (En las lecciones con práctica de XP_SUMA no se añaden pasos `simula`: la prueba los cuenta.)
  const simDib = (n, texto, o, idea) => {
    const M = SIM.modelos[n], ks = o.mueve, Y = i => M.alto + 30 + i * 46;
    const via = ks.map((k, i) => { const m = M.mandos[k]; return { k, m, y: Y(i), X: x => 34 + (x - m.min) / (m.max - m.min) * 272 }; });
    return xpHaz('dibujo', texto, {
      alto: M.alto + 12 + 46 * ks.length, v: { ...M.v, ...o.v }, metas: o.sol, cumple: v => !!o.hasta(M.calc(v), v),
      dib: (v, K) => {
        let s = M.dib(v, K, M.calc(v));
        for (const { k, m, y, X } of via) {
          s += K.l(34, y, 306, y, 'lm') + K.t(34, y - 12, m.et, 's tm', 'start');
          const n = Math.round((m.max - m.min) / m.paso), cada = n > 12 ? Math.ceil(n / 10) : 1;
          for (let i = 0; i <= n; i++) {
            const x = m.min + i * m.paso;
            s += K.l(X(x), y - 4, X(x), y + 4, 'lm') + (i % cada ? '' : K.t(X(x), y + 22, m.rot ? m.rot({ ...v, [k]: x }) : String(x).replace('-', '−'), 's tm'));
          }
        }
        return s;
      },
      manijas: via.map(({ k, m, y, X }) => ({ k, min: m.min, max: m.max, paso: m.paso, cara: 'h', en: v => [X(v[k]), y], de: x => m.min + (x - 34) / 272 * (m.max - m.min) })),
      lee: v => M.lee(v, M.calc(v)), dice: v => M.dice(v, M.calc(v)),
    }, idea);
  };
  // ───────────────────────────────────────────── gases-1: lo inverso de «Directa, inversa y al cuadrado» (medir-4)
  // El trabajo como columnas: cada bomba es una columna y su alto son las horas. Bombas por horas siempre da 24.
  const bombas = (v, K) => {
    const a = Math.max(1, Math.round(v.a)), h = 24 / a * 6;
    let s = K.l(30, 170, 322, 170, 'lm') + K.t(18, 16, `${a} ${a === 1 ? 'bomba' : 'bombas'}`, 's ta', 'start');
    for (let c = 0; c < a; c++) s += K.r(38 + c * 22, 170 - h, 18, h, 'fa', 3);
    for (let k = 0; k <= 24; k += 6) s += K.l(30, 170 - k * 6, 36, 170 - k * 6, 'lm') + (k % 12 ? '' : K.t(26, 174 - k * 6, k, 's tm', 'end'));
    return s + K.t(322, 16, 'el tanque pide 4 · 6 horas de bomba', 's tm', 'end') + K.t(170, 214, 'alto de cada columna: horas', 's tm');
  };

  xpCambia('icf-cn-gases-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes de relaciones **inversas**: **4** bombas vacían un tanque en **6** horas. Arrastra la última columna hasta las bombas que lo vacían en **3** horas.', {
      dib: bombas, v: { a: 4 }, metas: { a: 8 }, alto: 222,
      manijas: [{ k: 'a', min: 1, max: 12, paso: 1, cara: 'h', en: v => [25 + v.a * 22, 184], de: x => (x - 25) / 22 }],
      lee: v => `$${v.a} \\cdot h = 24 \\;\\Rightarrow\\; h = ${Math.round(24 / v.a * 100) / 100}$ horas`,
      dice: () => 'Bombas por horas tiene que dar siempre lo mismo: 24.',
    }, 'Lo fijo es el producto: $4 \\cdot 6 = 24$ y $24 \\div 3 = 8$. Boyle es igual: con la mitad del volumen, el doble de presión.'), conecta: 'icf-cn-medir-4' },
    '$': { ...simDib('diluye', 'Un gas apretado tiene más partículas por litro; lo disuelto, igual. Hay **30 g** de azúcar: cambia el **volumen** hasta dejar **10 g por litro**. Es la lección que sigue.',
      { v: { g: 30, V: 1 }, mueve: ['V'], hasta: c => Math.abs(c.conc - 10) < 1e-9, sol: { V: 3 } },
      'Concentración es soluto entre volumen: $30 \\div 3 = 10$ g/L. Con más volumen queda más repartido, como el gas.'), prepara: 'icf-cn-gases-2' },
  });

  // ───────────────────────────────────────────── gases-2: lo que cabe, de «Solubilidad» (materia-3)
  // Un vaso con 250 g de agua y, en la balanza, la sal que se va a echar (columna que sube).
  const salero = (v, K) => {
    const s = Math.round(v.s), hs = s * 1.2;
    let h = K.r(36, 56, 118, 118, 'fn', 8) + K.r(40, 78, 110, 92, 'fa', 6) + K.t(95, 194, '250 g de agua', 's');
    h += K.r(214, 172, 72, 6, 'fz', 3) + K.l(250, 178, 250, 190, 'lm') + K.l(226, 190, 274, 190, 'lm');
    if (s > 0) h += K.r(228, 170 - hs, 44, hs, 'fg', 4);
    for (let k = 0; k <= 120; k += 30) h += K.l(292, 170 - k * 1.2, 300, 170 - k * 1.2, 'lm') + K.t(304, 174 - k * 1.2, `${k} g`, 's tm', 'start');
    return h + K.t(250, 206, `${s} g de sal`, 's tg');
  };

  xpCambia('icf-cn-gases-2', {
    '^': { ...xpHaz('dibujo', 'Ya sabes que en **100 g** de agua caben **36 g** de sal. Tienes **250 g** de agua: sube la sal de la balanza hasta dejar el vaso justo **saturado**.', {
      dib: salero, v: { s: 0 }, metas: { s: 90 }, alto: 212,
      manijas: [{ k: 's', min: 0, max: 120, paso: 6, cara: 'v', en: v => [250, 170 - v.s * 1.2], de: (x, y) => (170 - y) / 1.2 }],
      lee: v => `$\\dfrac{${Math.round(v.s)}}{250} = \\dfrac{${Math.round(v.s * 40) / 100}}{100}$ · sal por cada 100 g de agua`,
      dice: () => 'Lo que cabe crece con el agua: ¿cuántas veces 100 g hay en 250 g?',
    }, '250 g son 2.5 veces 100 g: caben $2.5 \\cdot 36 = 90$ g. La concentración dice cuánto soluto hay por cada cantidad.'), conecta: 'icf-cn-materia-3' },
    '$': { ...simDib('cts-riesgo', 'Contar **por cada 100**, como el % en masa, deja comparar grupos distintos. B tiene **150** personas: sube sus **casos** hasta igualar el riesgo de A. Va en Salud y tecnología.',
      { v: { n2: 150, c2: 0 }, mueve: ['c2'], hasta: c => c.igual, sol: { c2: 36 } },
      'A: $12 \\div 50 \\cdot 100 = 24$ por cada 100. B igual: $24 \\cdot 1.5 = 36$ casos de 150.'), prepara: 'icf-cn-cts-1' },
  });
}
;
//#archivo js/explora-cn-herencia.js
// Ciencias del Preicfes, mundo herencia: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  // Un modelo de SIM dibujado como `dibujo`: la escena del modelo y, debajo, cada mando como una vía con manija que se arrastra.
  // (En las lecciones con práctica de XP_SUMA no se añaden pasos `simula`: la prueba los cuenta.)
  const simDib = (n, texto, o, idea) => {
    const M = SIM.modelos[n], ks = o.mueve, Y = i => M.alto + 30 + i * 46;
    const via = ks.map((k, i) => { const m = M.mandos[k]; return { k, m, y: Y(i), X: x => 34 + (x - m.min) / (m.max - m.min) * 272 }; });
    return xpHaz('dibujo', texto, {
      alto: M.alto + 12 + 46 * ks.length, v: { ...M.v, ...o.v }, metas: o.sol, cumple: v => !!o.hasta(M.calc(v), v),
      dib: (v, K) => {
        let s = M.dib(v, K, M.calc(v));
        for (const { k, m, y, X } of via) {
          s += K.l(34, y, 306, y, 'lm') + K.t(34, y - 12, m.et, 's tm', 'start');
          const n = Math.round((m.max - m.min) / m.paso), cada = n > 12 ? Math.ceil(n / 10) : 1;
          for (let i = 0; i <= n; i++) {
            const x = m.min + i * m.paso;
            s += K.l(X(x), y - 4, X(x), y + 4, 'lm') + (i % cada ? '' : K.t(X(x), y + 22, m.rot ? m.rot({ ...v, [k]: x }) : String(x).replace('-', '−'), 's tm'));
          }
        }
        return s;
      },
      manijas: via.map(({ k, m, y, X }) => ({ k, min: m.min, max: m.max, paso: m.paso, cara: 'h', en: v => [X(v[k]), y], de: x => m.min + (x - 34) / 272 * (m.max - m.min) })),
      lee: v => M.lee(v, M.calc(v)), dice: v => M.dice(v, M.calc(v)),
    }, idea);
  };
  // herencia-1: el gen como tramo de ADN que se copia (celula-3), y la mitad que llevan los gametos (herencia-2).
  xpCambia('icf-cn-herencia-1', {
    '^': { ...simDib('celula-gen', 'Ya sabes que un **gen** es ADN que se copia en ARN; un **alelo** es una versión del gen con alguna letra distinta. Un alelo dice **G A T**: arma su ARN.',
      { v: { adn: 0, d: 1, r1: 0, r2: 0, r3: 0 }, mueve: ['r1', 'r2', 'r3'], hasta: c => c.bien === 3, sol: { r1: 1, r2: 0, r3: 2 } },
      'G da C, A da U y T da A: CUA, leucina. Otro alelo, con otra letra, puede dar otra proteína y otro rasgo.'), conecta: 'icf-cn-celula-3' },
    '$': { ...simDib('herencia-divide', 'Cada progenitor da **un** alelo de cada par: sus gametos llevan la **mitad**. Avanza la **etapa** de una célula de **8** cromosomas hasta tener gametos. Es la lección que sigue.',
      { v: { n: 8, e: 0 }, mueve: ['e'], hasta: c => c.mei.cel === 4, sol: { e: 3 } },
      'La meiosis deja 4 gametos de $8 \\div 2 = 4$: uno de cada par. Al unirse dos gametos se vuelve a 8.'), prepara: 'icf-cn-herencia-2' },
  });

  // herencia-2: el cuadro de Punnett (herencia-1) y la variación que luego escoge el ambiente (herencia-3).
  xpCambia('icf-cn-herencia-2', {
    '^': { ...simDib('punnett', 'Ya sabes que cada hijo recibe **un** alelo de cada progenitor. El progenitor 2 es **aa**: cambia el **progenitor 1** hasta que **todos** los hijos salgan **Aa**.',
      { v: { a: 1, b: 2 }, mueve: ['a'], hasta: c => c.hijos.every(g => g === 'Aa'), sol: { a: 0 } },
      'Con AA × aa uno solo da A y el otro solo a: los 4 hijos son Aa. La reproducción sexual junta una mitad de cada uno.'), conecta: 'icf-cn-herencia-1' },
    '$': { ...simDib('herencia-poblacion', 'Los hijos salen **distintos** y el ambiente escoge. En pasto **seco** y con aves, avanza las **generaciones** hasta que los **pardos** sean la **mitad**. Lo verás en Selección natural.',
      { v: { f: 1, d: 1, g: 0 }, mueve: ['g'], hasta: c => c.par === 10, sol: { g: 2 } },
      'En pasto seco los pardos se esconden y dejan más crías: de 4 a 10 de 20. Sin variación no habría qué escoger.'), prepara: 'icf-cn-herencia-3' },
  });

  // herencia-3: el depredador que decide quién sobrevive (ecosistemas-3) y la resistencia a los antibióticos (cts-1).
  xpCambia('icf-cn-herencia-3', {
    '^': { ...simDib('ecosistemas-presa', 'Ya sabes que un **depredador** controla a su presa. Llegaron **4** gavilanes: mueve el **año** hasta el momento en que quedan **menos ratones**.',
      { v: { d: 4, a: 0 }, mueve: ['a'], hasta: c => c.n === Math.min(...c.N), sol: { a: 10 } },
      'En el año 10 quedan 22 ratones. Los que se libran dejan las crías: así el depredador escoge qué rasgos siguen.'), conecta: 'icf-cn-ecosistemas-3' },
    '$': { ...simDib('cts-resiste', 'Un antibiótico escoge como las aves. Úsalo varias **veces** hasta que las **resistentes** sean **más de la mitad** de la colonia. Lo usarás en Salud y tecnología.',
      { v: { n: 0 }, mueve: ['n'], hasta: c => c.k > 50, sol: { n: 2 } },
      'Cada uso mata 9 de cada 10 sensibles y ninguna resistente: con dos usos ya son 67 de 100.'), prepara: 'icf-cn-cts-1' },
  });
}
;
//#archivo js/explora-cn-ondas.js
// Ciencias del Preicfes, mundo ondas: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  // Un modelo de SIM dibujado como `dibujo`: la escena del modelo y, debajo, cada mando como una vía con manija que se arrastra.
  // (En las lecciones con práctica de XP_SUMA no se añaden pasos `simula`: la prueba los cuenta.)
  const simDib = (n, texto, o, idea) => {
    const M = SIM.modelos[n], ks = o.mueve, Y = i => M.alto + 30 + i * 46;
    const via = ks.map((k, i) => { const m = M.mandos[k]; return { k, m, y: Y(i), X: x => 34 + (x - m.min) / (m.max - m.min) * 272 }; });
    return xpHaz('dibujo', texto, {
      alto: M.alto + 12 + 46 * ks.length, v: { ...M.v, ...o.v }, metas: o.sol, cumple: v => !!o.hasta(M.calc(v), v),
      dib: (v, K) => {
        let s = M.dib(v, K, M.calc(v));
        for (const { k, m, y, X } of via) {
          s += K.l(34, y, 306, y, 'lm') + K.t(34, y - 12, m.et, 's tm', 'start');
          const n = Math.round((m.max - m.min) / m.paso), cada = n > 12 ? Math.ceil(n / 10) : 1;
          for (let i = 0; i <= n; i++) {
            const x = m.min + i * m.paso;
            s += K.l(X(x), y - 4, X(x), y + 4, 'lm') + (i % cada ? '' : K.t(X(x), y + 22, m.rot ? m.rot({ ...v, [k]: x }) : String(x).replace('-', '−'), 's tm'));
          }
        }
        return s;
      },
      manijas: via.map(({ k, m, y, X }) => ({ k, min: m.min, max: m.max, paso: m.paso, cara: 'h', en: v => [X(v[k]), y], de: x => m.min + (x - 34) / 272 * (m.max - m.min) })),
      lee: v => M.lee(v, M.calc(v)), dice: v => M.dice(v, M.calc(v)),
    }, idea);
  };
  // ───────────────────────────────────────────── ondas-1: la rapidez de «Posición, velocidad y aceleración» (movimiento-1)
  // Una regla de 0 a 600 m: a la izquierda cae el rayo y el frente del trueno se arrastra.
  const X = d => 20 + d * 0.5;
  const regla = (v, K) => {
    const d = Math.round(v.d);
    let s = K.l(X(0), 120, X(600), 120, 'lm');
    for (let m = 0; m <= 600; m += 100) s += K.l(X(m), 114, X(m), 126, 'lm') + K.t(X(m), 144, m, 's tm');
    s += K.t(X(600), 162, 'metros', 's tm', 'end') + K.c(X(0), 84, 7, 'fG') + K.t(X(0) + 14, 70, 'rayo', 's tm', 'start');
    for (let r = 14; r <= Math.max(14, d * 0.5); r += 22) s += K.arc(X(0), 84, r, -15, 15, 'la');
    s += K.l(X(d), 52, X(d), 120, 'la gr') + K.t(X(d), 46, 'en 1 s', 's ta');
    return s + K.t(170, 186, 'el trueno recorre 1 020 m en 3 s', 's tm');
  };

  xpCambia('icf-cn-ondas-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes que la **rapidez** es distancia entre tiempo. El trueno recorre **1 020 m** en **3 s**. Arrastra el frente del sonido hasta donde llega en **1 s**.', {
      dib: regla, v: { d: 0 }, metas: { d: 340 }, alto: 196,
      manijas: [{ k: 'd', min: 0, max: 600, paso: 20, cara: 'h', en: v => [X(v.d), 86], de: x => (x - 20) / 0.5 }],
      lee: v => `$${Math.round(v.d)} \\cdot 3 = ${Math.round(v.d) * 3}\\ \\text{m}$`,
      dice: () => 'Lo de un segundo, tres veces, tiene que dar lo de tres segundos.',
    }, 'Rapidez: $1020 \\div 3 = 340$ m/s. En una onda, esa rapidez es longitud de onda por frecuencia.'), conecta: 'icf-cn-movimiento-1' },
    '$': { ...simDib('rayo', 'En la lección que sigue: lo que rebota sale con el **mismo ángulo** con que llega, medido desde la **normal**. Haz que el rayo que rebota forme **50°** con la **superficie**.',
      { v: { i: 30, n: 1.5 }, mueve: ['i'], hasta: c => c.refl === 40, sol: { i: 40 } },
      'La normal es perpendicular a la superficie: $90 - 50 = 40°$ desde la normal, y llega con esos mismos 40°.'), prepara: 'icf-cn-ondas-2' },
  });

  // ondas-2: λ = 340 ÷ f (ondas-1) y la luz como onda electromagnética que nace de campos que cambian (electrico-2).
  xpCambia('icf-cn-ondas-2', {
    '^': { ...simDib('ondas-sonido', 'Ya sabes que en el aire la longitud de onda es **340 ÷ frecuencia**. Pon el parlante en la frecuencia cuya longitud de onda mide **0.5 m**.',
      { v: { f: 340, A: 2 }, mueve: ['f'], hasta: c => Math.abs(c.lam - 0.5) < 1e-9, sol: { f: 680 } },
      '$340 \\div 680 = 0.5$ m. En otro material cambia la rapidez y con ella λ; la frecuencia la pone la fuente.'), conecta: 'icf-cn-ondas-1' },
    '$': { ...simDib('electrico-induce', 'La luz es una onda **electromagnética**: nace de campos que cambian. Mueve el imán de fuerza **2** hasta que el brillo llegue a **6**: es la inducción de Cargas e imanes.',
      { v: { vel: 0, im: 2 }, mueve: ['vel'], hasta: c => c.luz === 6, sol: { vel: 3 } },
      'Rapidez por fuerza: $3 \\cdot 2 = 6$. Un campo magnético que cambia mueve cargas; cargas que vibran hacen luz.'), prepara: 'icf-cn-electrico-2' },
  });
}
;
//#archivo js/explora-cn-electrico.js
// Ciencias del Preicfes, mundo electrico: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  // Un modelo de SIM dibujado como `dibujo`: la escena del modelo y, debajo, cada mando como una vía con manija que se arrastra.
  // (En las lecciones con práctica de XP_SUMA no se añaden pasos `simula`: la prueba los cuenta.)
  const simDib = (n, texto, o, idea) => {
    const M = SIM.modelos[n], ks = o.mueve, Y = i => M.alto + 30 + i * 46;
    const via = ks.map((k, i) => { const m = M.mandos[k]; return { k, m, y: Y(i), X: x => 34 + (x - m.min) / (m.max - m.min) * 272 }; });
    return xpHaz('dibujo', texto, {
      alto: M.alto + 12 + 46 * ks.length, v: { ...M.v, ...o.v }, metas: o.sol, cumple: v => !!o.hasta(M.calc(v), v),
      dib: (v, K) => {
        let s = M.dib(v, K, M.calc(v));
        for (const { k, m, y, X } of via) {
          s += K.l(34, y, 306, y, 'lm') + K.t(34, y - 12, m.et, 's tm', 'start');
          const n = Math.round((m.max - m.min) / m.paso), cada = n > 12 ? Math.ceil(n / 10) : 1;
          for (let i = 0; i <= n; i++) {
            const x = m.min + i * m.paso;
            s += K.l(X(x), y - 4, X(x), y + 4, 'lm') + (i % cada ? '' : K.t(X(x), y + 22, m.rot ? m.rot({ ...v, [k]: x }) : String(x).replace('-', '−'), 's tm'));
          }
        }
        return s;
      },
      manijas: via.map(({ k, m, y, X }) => ({ k, min: m.min, max: m.max, paso: m.paso, cara: 'h', en: v => [X(v[k]), y], de: x => m.min + (x - 34) / 272 * (m.max - m.min) })),
      lee: v => M.lee(v, M.calc(v)), dice: v => M.dice(v, M.calc(v)),
    }, idea);
  };
  // electrico-1: el probador de «Tipos de enlace» (atomo-2) y la potencia que luego se cuenta en kWh (cts-2).
  xpCambia('icf-cn-electrico-1', {
    '^': { ...simDib('probador', 'Ya sabes que conduce lo que tiene cargas **libres**. Un cable debe conducir estando **sólido**: cambia la **muestra** hasta dar con el material para hacer cables.',
      { v: { m: 0 }, mueve: ['m'], hasta: c => c.i === 3, sol: { m: 3 } },
      'En el cobre los electrones andan sueltos aun en el sólido: con una pila todos avanzan, y eso es la corriente.'), conecta: 'icf-cn-atomo-2' },
    '$': { ...simDib('circuito', 'La **potencia** es la energía que gasta un aparato cada segundo. Con **6 Ω**, sube el **voltaje** hasta gastar **24 W**: con vatios y horas contarás kWh en Recursos y ambiente.',
      { v: { V: 6, R: 6 }, mueve: ['V'], hasta: c => Math.abs(c.P - 24) < 1e-9, sol: { V: 12 } },
      'Con 12 V pasan $12 \\div 6 = 2$ A y $12 \\cdot 2 = 24$ W. Encendido 10 horas gasta 0.24 kWh.'), prepara: 'icf-cn-cts-2' },
  });

  // electrico-2: la carga del átomo (atomo-1) y la electricidad de los generadores y su CO₂ (cts-2).
  xpCambia('icf-cn-electrico-2', {
    '^': { ...simDib('atomo-ion', 'Ya sabes que la carga de un átomo es **protones menos electrones**. Este sodio tiene **11** protones y es neutro: cambia sus **electrones** hasta dejarlo con carga **1+**.',
      { v: { p: 11, e: 11 }, mueve: ['e'], hasta: (c, v) => Math.round(v.p) === 11 && Math.round(v.e) === 10, sol: { e: 10 } },
      '$11 - 10 = 1+$: le falta un electrón. Cargar algo es quitar o poner electrones; las cargas distintas se atraen.'), conecta: 'icf-cn-atomo-1' },
    '$': { ...simDib('cts-casa', 'Los generadores giran imanes en bobinas; a carbón, cada kWh suelta **1 kg** de CO₂. Sube la **ducha** hasta que la casa suelte **60 kg** al mes. Lo verás en Recursos y ambiente.',
      { v: { d: 0, t: 2, b: 6 }, mueve: ['d'], hasta: c => Math.abs(c.mes - 60) < 1e-9, sol: { d: 30 } },
      'La ducha gasta 1.5 kWh al mes por minuto diario: $1.5 \\cdot 30 + 6 + 9 = 60$ kWh, 60 kg de CO₂.'), prepara: 'icf-cn-cts-2' },
  });
}
;
//#archivo js/explora-cn-cts.js
// Ciencias del Preicfes, mundo cts: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  // Un modelo de SIM dibujado como `dibujo`: la escena del modelo y, debajo, cada mando como una vía con manija que se arrastra.
  // (En las lecciones con práctica de XP_SUMA no se añaden pasos `simula`: la prueba los cuenta.)
  const simDib = (n, texto, o, idea) => {
    const M = SIM.modelos[n], ks = o.mueve, Y = i => M.alto + 30 + i * 46;
    const via = ks.map((k, i) => { const m = M.mandos[k]; return { k, m, y: Y(i), X: x => 34 + (x - m.min) / (m.max - m.min) * 272 }; });
    return xpHaz('dibujo', texto, {
      alto: M.alto + 12 + 46 * ks.length, v: { ...M.v, ...o.v }, metas: o.sol, cumple: v => !!o.hasta(M.calc(v), v),
      dib: (v, K) => {
        let s = M.dib(v, K, M.calc(v));
        for (const { k, m, y, X } of via) {
          s += K.l(34, y, 306, y, 'lm') + K.t(34, y - 12, m.et, 's tm', 'start');
          const n = Math.round((m.max - m.min) / m.paso), cada = n > 12 ? Math.ceil(n / 10) : 1;
          for (let i = 0; i <= n; i++) {
            const x = m.min + i * m.paso;
            s += K.l(X(x), y - 4, X(x), y + 4, 'lm') + (i % cada ? '' : K.t(X(x), y + 22, m.rot ? m.rot({ ...v, [k]: x }) : String(x).replace('-', '−'), 's tm'));
          }
        }
        return s;
      },
      manijas: via.map(({ k, m, y, X }) => ({ k, min: m.min, max: m.max, paso: m.paso, cara: 'h', en: v => [X(v[k]), y], de: x => m.min + (x - 34) / 272 * (m.max - m.min) })),
      lee: v => M.lee(v, M.calc(v)), dice: v => M.dice(v, M.calc(v)),
    }, idea);
  };
  // cts-1: la selección natural (herencia-3) y la muestra al azar de «Decisiones con evidencia» (cts-3).
  xpCambia('icf-cn-cts-1', {
    '^': { ...simDib('herencia-poblacion', 'Ya sabes que el ambiente escoge qué variantes sobreviven. En pasto **verde** y con aves, avanza las **generaciones** hasta que queden **menos de 2** pardos.',
      { v: { f: 0, d: 1, g: 0 }, mueve: ['g'], hasta: c => c.par < 2, sol: { g: 2 } },
      'Sobre el verde las aves ven a los pardos: de 4 queda 1. Con un antibiótico, quedan las bacterias que lo resisten.'), conecta: 'icf-cn-herencia-3' },
    '$': { ...simDib('cts-muestra', 'Para saber si algo funciona se mira una **muestra** bien escogida. Preguntas a **30**: cambia **cómo se escogen** hasta que se parezca al pueblo. Va en Decisiones con evidencia.',
      { v: { n: 30, m: 0 }, mueve: ['m'], hasta: c => c.m === 1 && c.err <= 5, sol: { m: 1 } },
      'En la fila del gimnasio sale 80 %; al azar, 40 %, como el pueblo. Un ensayo reparte el remedio al azar.'), prepara: 'icf-cn-cts-3' },
  });

  // cts-2: el ciclo del carbono (ecosistemas-2) e ir juntos no es causar (cts-3).
  xpCambia('icf-cn-cts-2', {
    '^': { ...simDib('ecosistemas-carbono', 'Ya sabes que el carbono gira entre aire, seres vivos y suelo. Quemar carbón suma CO₂ al aire: lleva el **carbono** del aire al único **lugar** que lo saca de ahí.',
      { v: { l: 0 }, mueve: ['l'], hasta: (c, v) => Math.round(v.l) === 1, sol: { l: 1 } },
      'Solo la fotosíntesis saca CO₂ del aire: bosques y cultivos compensan parte de lo que sueltan los combustibles.'), conecta: 'icf-cn-ecosistemas-2' },
    '$': { ...simDib('cts-juntos', 'Dos datos que suben juntos parecen causa y efecto. Helados y quemaduras suben con el sol: **prohíbe** los helados y mira las **quemaduras**. Va en Decisiones con evidencia.',
      { v: { s: 8, p: 1 }, mueve: ['p'], hasta: (c, v) => Math.round(v.p) === 0, sol: { p: 0 } },
      'Las quemaduras siguen en $3 \\cdot 8 = 24$: el helado no las causaba. Las causa el sol, que mueve a los dos.'), prepara: 'icf-cn-cts-3' },
  });

  // cts-3: el riesgo «por cada 100» de Salud y tecnología (cts-1). Es la última lección de la ruta: no prepara nada.
  xpCambia('icf-cn-cts-3', {
    '^': { ...simDib('cts-riesgo', 'Ya sabes comparar riesgos **por cada 100**. El grupo B tiene **200** personas: sube sus **casos** hasta que su riesgo sea la **mitad** del de A.',
      { v: { n2: 200, c2: 0 }, mueve: ['c2'], hasta: c => Math.abs(c.r2 - c.r1 / 2) < 1e-9, sol: { c2: 24 } },
      'A: $12 \\div 50 \\cdot 100 = 24$; la mitad, 12 por cada 100: en 200 personas, 24 casos.'), conecta: 'icf-cn-cts-1' },
  });
}
;
//#archivo js/tutor.js
// Clase con tutor (spec 2026-12-09-clase-con-tutor): la explicación de una lección como conversación socrática.
// Arriba, la figura (las mismas escenas de Explora: XPD); abajo, un tutor que escribe, pregunta antes de explicar, deja
// comprobar con las manos y solo entonces nombra la idea. Se detiene solo cuando el estudiante tiene que hacer algo.
//
//   TUTOR['<id de lección>'] = {
//     saludo: 'frase con que abre la clase',
//     pasos: { <índice del paso de Explora>: { antes: [actos], despues: [actos] } },
//     salta: { repaso: [índices que no ve quien viene a repasar] },
//     final: { elige, opciones, bien },        // la pregunta que conecta todo
//     nota: 'qué está simplificado',
//   }
//   Actos:  { di: 'texto' }
//           { elige: 'pregunta', opciones: [{ t, ok: true } | { t, pista }], bien: 'lo que añade al acertar' }
//           { vamos: <índice de un paso «muestra»> }      «¿cómo vamos?»: deja verla otra vez
//   Un acto con `solo: 'cero' | 'medio' | 'repaso'` sale solo para ese nivel.
// Va después de explora.js y antes de player.js (makePlayer prueba primero tutorPlayer). Sin guion, la lección sigue con Explora.

const TUTOR = {};
const TUTOR_NIVELES = [['cero', 'Empiezo de cero'], ['medio', 'Algo recuerdo'], ['repaso', 'Vengo a repasar']];

// ---- lo puro ----
const tuPlano = t => String(t ?? '').replace(/\\[a-zA-Z]+/g, ' ').replace(/[$*{}¿?¡!.,;:()«»]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
const tuActo = a => ({ ...a, tipo: a.elige ? 'elige' : a.vamos != null ? 'vamos' : 'di' });

// Los actos de los pasos lo…hi para un nivel: lo que el guion pone antes y después de cada paso de Explora, y el paso mismo.
function tutorActos(def, guion, nivel, lo, hi) {
  const va = a => !a.solo || a.solo === nivel, salta = new Set(guion.salta?.[nivel] || []), out = [];
  const ultimo = def.pasos.length - 1, conFinal = hi === ultimo && guion.final;
  for (let k = lo; k <= hi; k++) {
    if (conFinal && k === ultimo) out.push({ ...tuActo(guion.final), final: true });   // la pregunta que conecta todo, antes del resumen
    if (salta.has(k)) { out.push({ tipo: 'salta', k }); continue; }
    const g = guion.pasos?.[k] || {};
    let q = 0;   // las preguntas de `antes` se numeran sin contar el nivel: la clave del diario no cambia si cambia el nivel
    (g.antes || []).forEach(a => { const c = a.elige ? tutorClave(k, q++) : null; if (va(a)) out.push(c ? { ...tuActo(a), clave: c } : tuActo(a)); });
    out.push({ tipo: 'paso', k });
    (g.despues || []).filter(va).forEach(a => out.push(tuActo(a)));
  }
  return out;
}

const tutorResponde = (acto, i) => { const o = acto.opciones[i]; return o.ok ? { ok: true } : { ok: false, pista: o.pista }; };

// El ánimo cambia: no es lo mismo acertar de una que corregirse. De vez en cuando lleva el nombre.
const TU_ANIMO = {
  primera: ['Eso es, a la primera.', 'Exacto. Lo viste rápido.', 'Así es. Buen ojo.', 'Justo eso.'],
  tras: ['Ahora sí. Y lo corregiste tú, que es lo que cuenta.', 'Eso. Equivocarse y ajustar también es aprender.', 'Ya lo tienes. Ese cambio de idea vale mucho.', 'Bien resuelto. Te costó y lo sacaste.'],
};
function tutorAnimo(aLaPrimera, n, nombre, racha = 0) {
  const l = TU_ANIMO[aLaPrimera ? 'primera' : 'tras'], t = l[n % l.length];
  const base = nombre && n % 3 === 0 ? `${nombre}, ${t[0].toLowerCase()}${t.slice(1)}` : t;
  return aLaPrimera && racha >= 3 && racha % 3 === 0 ? `${base} Llevas ${racha} seguidas a la primera.` : base;
}

// Pistas que crecen: cada vez que se pide una, sale la siguiente (un empujón algo mayor); nunca la respuesta. Son las del
// guion (`pistas` del paso). Sin ellas, la `pista` del paso de Explora, salvo si es la reacción a un error («Esa…», «Eso…»):
// en Explora sale después de una elección equivocada y, pedida antes de intentar, no tendría sentido. Se acaban: la última
// avisa que ya no hay más.
function tutorPistas(guion, def, k) {
  const g = guion.pasos?.[k]?.pistas || [], p = def.pasos[k]?.pista;
  if (g.length) return [...g];
  return p && !/^((es[aeo]s?|aquel\w*)\b|así no|no:)/i.test(p.trim()) ? [p] : [];
}
const tutorPista = (lista, n) => (n < lista.length ? lista[n] : 'Ya te di todas las pistas que tengo. Prueba en la figura: mover y mirar también es pensar.');

// Diario de errores: las preguntas del guion que se fallaron (clave «paso:orden»). Al empezar una parte posterior, hasta dos
// vuelven como calentamiento; la que se acierta a la primera sale del diario.
const tutorClave = (k, j) => `${k}:${j}`;

// Ritmo de la conversación (pedido del 2026-12-09: «las explicaciones pasan muy rápido»). El tutor escribe palabra a palabra a
// TU_PALABRA ms y después deja leer: 0.6 s más 0.15 s por palabra, hasta 4.5 s. Un toque en la conversación adelanta.
const TU_PALABRA = 70;
const tutorLectura = txt => Math.min(4500, 600 + 150 * String(txt).split(/\s+/).filter(Boolean).length);
function tutorRepaso(guion, errores, lo, max = 2) {
  const out = [];
  for (const c of errores || []) {
    const [k, j] = c.split(':').map(Number), a = (guion.pasos?.[k]?.antes || []).filter(x => x.elige)[j];
    if (a && k < lo && out.length < max) out.push({ ...tuActo(a), repaso: c, bien: '' });
  }
  return out;
}

// Los problemas de un guion (lista vacía = bien). Es lo que hace cumplir el enfoque: una sola correcta, una pista propia y
// distinta para cada error, ninguna pista trae la respuesta, se pregunta antes de explicar y nada es un párrafo.
function tutorRevisa(id, guion, def) {
  const mal = [], n = def.pasos.length, emoji = /\p{Extended_Pictographic}/u;
  const texto = (t, donde) => {
    if (!t || typeof t !== 'string') return mal.push(`${donde}: sin texto`);
    if (emoji.test(t)) mal.push(`${donde}: lleva emoji`);
    if (t.replace(/[$*\\]/g, '').length > 220) mal.push(`${donde}: muy largo`);
  };
  const pregunta = (a, donde) => {
    texto(a.elige, donde);
    const ops = a.opciones || [], buenas = ops.filter(o => o.ok), malas = ops.filter(o => !o.ok);
    if (buenas.length !== 1) mal.push(`${donde}: debe tener una sola correcta`);
    if (malas.length < 2) mal.push(`${donde}: al menos dos errores típicos`);
    const clave = tuPlano(buenas[0]?.t), vistas = new Set();
    for (const o of ops) {
      texto(o.t, `${donde} «${o.t}»`);
      if (o.ok) continue;
      if (!o.pista || o.pista.length < 20) { mal.push(`${donde} «${o.t}»: sin pista propia`); continue; }
      texto(o.pista, `${donde} «${o.t}»`);
      if (vistas.has(tuPlano(o.pista))) mal.push(`${donde} «${o.t}»: pista repetida`);
      vistas.add(tuPlano(o.pista));
      if (clave.length >= 3 && ` ${tuPlano(o.pista)} `.includes(` ${clave} `)) mal.push(`${donde} «${o.t}»: la pista delata la respuesta`);
    }
    if (a.bien) texto(a.bien, donde);
  };
  const acto = (a, donde) => {
    if (a.solo && !TUTOR_NIVELES.some(([v]) => v === a.solo)) mal.push(`${donde}: nivel «${a.solo}» no existe`);
    if (a.elige) return pregunta(a, donde);
    if (a.vamos != null) { if (def.pasos[a.vamos]?.tipo !== 'muestra') mal.push(`${donde}: «¿cómo vamos?» debe apuntar a una explicación`); if (a.otra) texto(a.otra, donde); else mal.push(`${donde}: «¿cómo vamos?» necesita otra forma de explicarlo (otra)`); return; }
    texto(a.di, donde);
  };
  texto(guion.saludo, 'saludo');
  for (const [k, g] of Object.entries(guion.pasos || {})) {
    if (!(+k >= 0 && +k < n)) { mal.push(`paso ${k}: no existe en la explicación`); continue; }
    (g.antes || []).forEach((a, j) => acto(a, `paso ${k}, antes ${j + 1}`));
    (g.despues || []).forEach((a, j) => acto(a, `paso ${k}, después ${j + 1}`));
    (g.pistas || []).forEach((t, j) => texto(t, `paso ${k}, pista ${j + 1}`));
    if (g.pistas && def.pasos[k].tipo === 'muestra') mal.push(`paso ${k}: las pistas son para un «tu turno»`);
  }
  for (const [nivel, l] of Object.entries(guion.salta || {})) {
    if (nivel === 'cero') mal.push('quien empieza de cero no se salta nada');
    for (const k of l) if (!def.pasos[k] || def.pasos[k].tipo === 'cierre') mal.push(`salta ${k}: no se puede saltar`);
  }
  def.pasos.forEach((p, k) => { if (p.tipo === 'muestra' && !(guion.pasos?.[k]?.antes || []).some(x => x.elige)) mal.push(`paso ${k}: explicación sin pregunta antes`); });
  const todos = Object.values(guion.pasos || {}).flatMap(g => [...(g.antes || []), ...(g.despues || [])]);
  if (!todos.some(x => x.solo === 'cero')) mal.push('nada solo para quien empieza de cero');
  if (!(guion.salta?.repaso || []).length) mal.push('quien repasa no se salta nada');
  if (todos.filter(x => x.vamos != null).length < 2) mal.push('al menos dos pausas «¿cómo vamos?»');
  if (!guion.final?.elige) mal.push('falta la pregunta final que conecta todo');
  else pregunta(guion.final, 'final');
  if (guion.nota) texto(guion.nota, 'nota');
  return mal;
}

// ---- la pantalla ----
function tutorPlayer(host, lesson, course, opts) {
  const def = EXPLORA[lesson.id], guion = TUTOR[lesson.id];
  const tramo = (opts.clip || lesson.clip).xp;
  if (!def || !guion || opts.feed || (typeof S !== 'undefined' && S.tutor === false)) return null;
  if (opts.clip && opts.clip !== lesson.clip && tramo == null) return null;
  if (def.pasos.some(p => !XP[p.tipo] || !XPD[p.tipo])) return null;
  const [lo, hi] = xpTramo(def, tramo);
  const mem = XP_MEM[lesson.id] ||= { memo: {}, estados: [], hechos: [], i: 0 };
  const { memo, estados, hechos } = mem;
  const st = typeof S !== 'undefined' ? S : {};
  const guarda = () => { if (typeof save === 'function') save(); };
  const ALTO = {};
  let run = 0, muerto = false, clean = null, i = lo, otro = null, soltar = null, animos = 0, racha = 0, timers = [], ahora = null;   // ahora: lo que se espera del estudiante (para el robot)

  const lesEl = host.closest('.lesson');
  lesEl?.classList.add('has-explora');
  const keys = e => {
    if (!['Enter', ' ', 'ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'].includes(e.key)) return;
    e.stopPropagation();   // la lección no avanza con estas teclas; la escena sí las recibe
    if (e.target.closest?.('.xp-stage') && e.target.onkeydown) e.target.onkeydown(e);
  };
  document.addEventListener('keydown', keys, true);
  const suelta = () => { document.removeEventListener('keydown', keys, true); lesEl?.classList.remove('has-explora'); };

  host.innerHTML = `<div class="explora tutor">
    <header class="xp-top">
      <div class="xp-segs">${def.caps.map(() => '<i><b></b></i>').join('')}</div>
      <div class="xp-meta tu-barra"><span class="tu-av" aria-hidden="true"><img src="brand/robot/hola.webp" alt=""></span>
        <span class="tu-quien"><b>Tu tutor</b><span class="xp-cap"></span></span>
        <button type="button" class="tu-btn tu-otra" aria-label="Empezar de nuevo esta parte" title="Empezar de nuevo esta parte"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v5h5"/></svg></button></div>
    </header>
    <div class="tu-cuerpo">
      <section class="tu-fig" aria-label="Figura de la clase"><div class="xp-stage"></div><div class="xp-read"></div><p class="xp-nota" role="status"></p></section>
      <section class="tu-chat" aria-label="Conversación con el tutor"><div class="tu-ajustes"><button type="button" class="tu-btn tu-nivel" hidden></button><button type="button" class="tu-btn tu-clasica">Ver la explicación clásica</button></div><div class="tu-msgs" role="log" aria-live="polite"></div></section>
    </div>
    <footer class="xp-foot"><button type="button" class="btn xp-next" hidden></button></footer>
  </div>`;
  const $x = q => host.querySelector(q);
  const root = $x('.tutor'), stage = $x('.xp-stage'), read = $x('.xp-read'), nota = $x('.xp-nota'), chat = $x('.tu-chat'), msgs = $x('.tu-msgs'), next = $x('.xp-next');
  root.addEventListener('touchstart', e => e.stopPropagation(), { passive: true });
  if (typeof ATM !== 'undefined') ATM.pon(root, lesson.id);

  // El robot acompaña con el gesto: piensa mientras pregunta, duda con un error y celebra un acierto.
  const gesto = pose => { const im = $x('.tu-av img'); if (im && !im.src.endsWith(`${pose}.webp`)) im.src = `brand/robot/${pose}.webp`; };
  const diario = () => ((st.tutorErr ||= {})[lesson.id] ||= []);
  const ideas = () => def.pasos.filter((p, k) => hechos[k] && p.tipo === 'muestra').map(p => p.idea);
  function chrome() {
    const p = def.pasos[i];
    host.querySelectorAll('.xp-segs i').forEach((seg, c) => {
      const mine = def.pasos.map((q, k) => (q.cap === c ? k : -1)).filter(k => k >= 0);
      seg.firstChild.style.width = mine.filter(k => hechos[k]).length / mine.length * 100 + '%';
      seg.classList.toggle('now', c === p.cap);
    });
    $x('.xp-cap').textContent = def.caps[p.cap];
    const niv = TUTOR_NIVELES.find(([v]) => v === st.tutorNivel), b = $x('.tu-nivel');
    b.hidden = !niv; if (niv) b.textContent = `Nivel: ${niv[1]} · cambiar`;
  }

  // --- conversación ---
  const baja = () => { chat.scrollTo({ top: chat.scrollHeight, behavior: xpStill() ? 'auto' : 'smooth' }); };
  function burbuja(quien, html, cls = '') {
    const d = document.createElement('div');
    d.className = `tu-b tu-${quien}${cls ? ' ' + cls : ''}`;
    d.innerHTML = html;
    msgs.appendChild(d); baja();
    return d;
  }
  const chk = r => { if (r !== run || muerto) throw ALTO; };
  // Espera que se puede adelantar con un toque en la conversación.
  const espera = (ms, r) => new Promise(res => {
    if (ms <= 0) return res();
    const fin = () => { clearTimeout(id); soltar = null; res(); }, id = setTimeout(fin, ms);
    timers.push(id); soltar = fin;
  }).then(() => chk(r));
  chat.addEventListener('click', e => { if (!e.target.closest('button, input, a')) { root.classList.add('tu-prisa'); soltar?.(); } });
  // El tutor escribe: primero los tres puntos, después el texto palabra a palabra.
  async function di(txt, r, cls = '', lee = true) {   // lee: deja tiempo de lectura (sin él, cuando después viene «Sigue»)
    chk(r); txt = String(txt ?? '');
    const still = xpStill(), b = burbuja('t', '<span class="tu-dots" aria-label="Escribiendo"><i></i><i></i><i></i></span>', cls);
    root.classList.remove('tu-prisa');
    await espera(still ? 0 : Math.min(1200, 380 + txt.length * 6), r);
    b.innerHTML = xpPalabras(txt, TU_PALABRA); baja();
    await espera(still ? 0 : b.querySelectorAll('.xp-w').length * TU_PALABRA + (lee ? tutorLectura(txt) : 300), r);
    b.classList.add('tu-ya'); baja();
    return b;
  }
  const yo = txt => burbuja('yo', tex(txt));
  // «Sigue»: el estudiante decide cuándo pasar a lo siguiente (cada momento de una explicación y después de cada idea).
  let pendiente = null;
  const sigue = (r, t = 'Sigue') => new Promise((res, rej) => {
    chk(r);
    const caja = burbuja('ops', `<button type="button" class="tu-op tu-sigue">${t}</button>`, 'tu-ayuda tu-avanza');
    const b = caja.firstChild;
    pendiente = () => { caja.remove(); pendiente = null; rej(ALTO); };
    b.onclick = () => { xpTick(); caja.remove(); pendiente = null; if (r !== run || muerto) return rej(ALTO); res(); };
    foco(caja);
  });
  // El foco sigue a lo que hay que responder (teclado y lector de pantalla); en pantallas táctiles no se abre el teclado solo.
  const foco = caja => { const fino = typeof matchMedia === 'function' && matchMedia('(hover: hover)').matches; (fino && caja.querySelector('input') || caja.querySelector('.tu-op:not(:disabled)'))?.focus({ preventScroll: true }); };
  // Pregunta con opciones: la equivocada recibe su pista y se vuelve a intentar; nunca se muestra la respuesta.
  async function elige(a, r) {
    await di(a.elige, r, a.final ? 'tu-final' : '');
    const caja = burbuja('ops', a.opciones.map((o, k) => `<button type="button" class="tu-op" data-k="${k}">${tex(o.t)}</button>`).join(''));
    caja.setAttribute('role', 'group'); caja.setAttribute('aria-label', 'Elige una respuesta'); foco(caja);
    let fallos = 0;
    ahora = { pregunta: a }; gesto('think');
    for (;;) {
      const k = await new Promise(res => { caja.onclick = e => { const b = e.target.closest('.tu-op:not(:disabled)'); if (b) res(+b.dataset.k); }; });
      chk(r); xpTick();
      caja.onclick = null;
      const resp = tutorResponde(a, k);
      yo(a.opciones[k].t);
      if (resp.ok) {
        XS.idea(); caja.remove(); ahora = null; gesto(fallos ? 'bien' : 'cheer');
        racha = fallos ? 0 : racha + 1;
        const c = a.repaso || a.clave, d = diario(), ya = d.indexOf(c);
        if (c && fallos && ya < 0) d.push(c);                 // lo que costó vuelve después como calentamiento
        if (a.repaso && !fallos && ya >= 0) d.splice(ya, 1);  // y sale del diario cuando ya sale a la primera
        if (c) guarda();
        await di(`${tutorAnimo(!fallos, animos++, st.tutorNombre, racha)}${a.bien ? ' ' + a.bien : ''}`, r);
        return;
      }
      fallos++; XS.nope(); gesto('duda');
      const b = caja.querySelector(`[data-k="${k}"]`); b.disabled = true; b.classList.add('no');
      caja.classList.add('tu-espera');
      await di(resp.pista, r, 'tu-pista');
      caja.classList.remove('tu-espera'); msgs.appendChild(caja); baja(); foco(caja);   // las opciones quedan de últimas, para intentar otra vez
    }
  }
  // Un paso de Explora dentro de la conversación: la escena arriba, el tutor lo plantea y espera a que se cumpla.
  async function paso(k, r) {
    chk(r);
    const p = def.pasos[k], t = XP[p.tipo], sola = p.tipo === 'muestra';
    clean?.(); clean = null;
    i = mem.i = k; chrome();
    if (typeof ATM !== 'undefined') ATM.mueve(root, k);
    let s = estados[k] ?? t.ini(p), fallos = 0, dicho = null, hecho;
    const fin = new Promise(res => { hecho = res; });
    const leer = () => {
      read.innerHTML = tex(t.lee(s, p));
      const d = t.dice?.(s, p) || '';
      nota.classList.remove('aviso');
      if (!sola) nota.innerHTML = tex(d);   // en una explicación, cada momento lo dice el tutor (decir) y espera «Sigue»
    };
    const api = {
      memo, ideas,
      // La explicación le pide al tutor que diga cada frase; el momento siguiente no empieza hasta que el estudiante toca «Sigue».
      decir(txt, listo) {
        if (!sola || r !== run || k !== i || hechos[k]) return false;
        if (txt === p.texto) { timers.push(setTimeout(() => listo(true), 0)); return true; }   // la frase de entrada ya la dijo el tutor
        if (txt === dicho) return false;
        dicho = txt;
        (async () => { await di(txt, r, 'tu-mom', false); await sigue(r); listo(true); })().catch(x => { if (x !== ALTO) throw x; });
        return true;
      },
      nota: m => { if (r !== run || k !== i) return; if (!m) return leer(); fallos++; nota.classList.add('aviso'); nota.textContent = m; },
      set(ns, vivo) { if (r !== run || k !== i || (sola && hechos[k])) return; s = estados[k] = ns; leer(); if (!vivo && !hechos[k] && t.ok(s, p)) { hechos[k] = true; chrome(); hecho(); } },
    };
    const monta = () => {
      stage.onclick = null; stage.className = `xp-stage t-${p.tipo}`; nota.textContent = ''; read.innerHTML = '';
      root.classList.toggle('tu-mira', sola);
      clean = XPD[p.tipo](stage, p, s, api) || null;
      if (!sola) leer();
      XS.whoosh(1);
    };
    if (sola) { await di(p.texto, r); monta(); }   // primero la frase, después corre la figura
    else { monta(); const b = await di(p.texto, r, p.tipo === 'cierre' ? '' : 'tu-turno'); if (p.tipo !== 'cierre') b.insertAdjacentHTML('afterbegin', '<small>Tu turno, arriba en la figura</small>'); }
    if (p.tipo === 'cierre') { hechos[k] = true; chrome(); return; }
    let ayuda = null;
    if (!hechos[k] && !sola) {
      const lista = tutorPistas(guion, def, k); let n = 0;
      if (lista.length) {
        ayuda = burbuja('ops', '<button type="button" class="tu-op tu-pide">Dame una pista</button>', 'tu-ayuda');
        ayuda.onclick = async e => {
          if (!e.target.closest('.tu-pide') || ayuda.classList.contains('tu-espera')) return;
          fallos++; ayuda.classList.add('tu-espera'); gesto('think');
          try { await di(tutorPista(lista, n++), r, 'tu-pista'); } catch (x) { if (x !== ALTO) throw x; return; }
          if (!ayuda.isConnected) return;
          if (n > lista.length) return ayuda.remove();
          ayuda.querySelector('.tu-pide').textContent = n < lista.length ? 'Otra pista, un poco más' : 'Sigo sin verlo';
          ayuda.classList.remove('tu-espera'); msgs.appendChild(ayuda); baja();
        };
      }
    }
    if (!hechos[k]) { ahora = { paso: k, sola, resuelve: () => api.set(t.sol(p)), falla: () => api.nota('…'), pista: () => ayuda?.querySelector('.tu-pide')?.click() }; gesto(sola ? 'hola' : 'think'); await fin; }
    ahora = null; ayuda?.remove(); pendiente?.(); chk(r);
    if (!sola) {
      XS.idea(); xpChispas(stage); gesto(fallos ? 'bien' : 'cheer');
      racha = fallos ? 0 : racha + 1;
      if (p.tipo !== 'apuesta') await di(tutorAnimo(!fallos, animos++, st.tutorNombre, racha), r);
    } else await espera(xpStill() ? 0 : 500, r);
    if (p.idea && p.tipo !== 'apuesta') {
      burbuja('t', `<span>Idea</span><p>${tex(p.idea)}</p>`, 'tu-idea');
      if (sola) await espera(xpStill() ? 0 : tutorLectura(p.idea), r);
      else await sigue(r);   // tras construir algo, la idea queda a la vista hasta que el estudiante quiera seguir
    }
  }
  // «¿Cómo vamos?»: una pausa para respirar. Quien no lo tiene claro ve otra vez la explicación.
  async function vamos(a, r) {
    await di('¿Cómo vamos hasta aquí?', r);
    const caja = burbuja('ops', '<button type="button" class="tu-op" data-k="1">Voy bien, sigamos</button><button type="button" class="tu-op" data-k="0">Muéstramelo otra vez</button>');
    foco(caja);
    const k = await new Promise(res => { caja.onclick = e => { const b = e.target.closest('.tu-op'); if (b) res(+b.dataset.k); }; });
    chk(r); caja.remove();
    yo(k ? 'Voy bien, sigamos' : 'Muéstramelo otra vez');
    if (k) return;
    if (a.otra) await di(`Te lo digo de otra manera. ${a.otra}`, r);   // otro ángulo, no la misma frase
    await di(a.otra ? 'Ahora míralo de nuevo en la figura, sin afán.' : 'Claro. Míralo de nuevo, sin afán.', r);
    estados[a.vamos] = undefined; hechos[a.vamos] = false;
    await paso(a.vamos, r);
  }
  // Nombre (opcional) y nivel: se preguntan una vez y quedan en el dispositivo.
  async function presenta(r) {
    await di('Hola. Voy a acompañarte en esta clase. ¿Cómo te llamo?', r);
    const f = burbuja('ops', `<form class="tu-nombre"><input type="text" maxlength="18" autocomplete="given-name" aria-label="Tu nombre" placeholder="Tu nombre"><button type="submit" class="tu-op">Listo</button><button type="button" class="tu-op" data-sin>Prefiero no decirlo</button></form>`);
    foco(f);
    const nombre = await new Promise(res => {
      f.querySelector('form').onsubmit = e => { e.preventDefault(); res(f.querySelector('input').value.trim().replace(/[<>&"']/g, '').slice(0, 18)); };
      f.querySelector('[data-sin]').onclick = () => res('');
    });
    chk(r); f.remove();
    st.tutorNombre = nombre;
    if (nombre) yo(nombre);
    await di(`${nombre ? `Mucho gusto, ${nombre}. ` : 'Listo, sin nombre. '}¿Cómo llegas a este tema?`, r);
    const caja = burbuja('ops', TUTOR_NIVELES.map(([v, l]) => `<button type="button" class="tu-op" data-v="${v}">${l}</button>`).join(''));
    foco(caja);
    const nivel = await new Promise(res => { caja.onclick = e => { const b = e.target.closest('.tu-op'); if (b) res(b.dataset.v); }; });
    chk(r); caja.remove();
    st.tutorNivel = nivel; guarda(); chrome();
    yo(TUTOR_NIVELES.find(([v]) => v === nivel)[1]);
    await di(nivel === 'cero' ? 'Perfecto, vamos desde el principio y sin afán.' : nivel === 'repaso' ? 'Bien. Entonces me salto el calentamiento y voy a lo que importa.' : 'Bien. Lo vamos armando y tú me dices si algo no cuadra.', r);
  }
  const fin = () => {
    next.textContent = hi !== def.pasos.length - 1 ? 'A practicar' : opts.clip?.fin ? 'Terminar' : 'A practicar';
    next.hidden = false;
    if (!xpStill()) next.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' });
  };
  async function clase(r, preguntaNivel) {
    try {
      msgs.innerHTML = ''; next.hidden = true; chrome();
      if (!stage.firstChild) { stage.className = 'xp-stage'; stage.innerHTML = `<div class="tu-portada"><img src="brand/robot/think.webp" alt=""><b>${esc(lesson.title || '')}</b><span>Aquí arriba va la figura. Abajo conversamos.</span></div>`; }
      if (preguntaNivel || !st.tutorNivel) await presenta(r);
      if (lo === 0) await di(guion.saludo, r);
      const repaso = tutorRepaso(guion, diario(), lo);
      if (repaso.length) {
        await di(repaso.length > 1 ? 'Antes de seguir, dos rápidas de lo que ya vimos. Es solo para calentar.' : 'Antes de seguir, una rápida de lo que ya vimos. Es solo para calentar.', r);
        for (const a of repaso) await elige(a, r);
      }
      const actos = tutorActos(def, guion, st.tutorNivel, lo, hi);
      let saltado = false;
      for (const a of actos) {
        chk(r);
        if (a.tipo === 'salta') { hechos[a.k] = true; if (!saltado) { saltado = true; await di('Esto ya lo conoces, así que lo paso de largo.', r); } continue; }
        saltado = false;
        if (a.tipo === 'paso') await paso(a.k, r);
        else if (a.tipo === 'elige') await elige(a, r);
        else if (a.tipo === 'vamos') await vamos(a, r);
        else await di(a.di, r);
      }
      chk(r);
      if (hi === def.pasos.length - 1 && guion.nota) burbuja('t', tex(guion.nota), 'tu-honesto');
      chrome(); fin();
    } catch (e) { if (e !== ALTO) throw e; }
  }
  const para = () => { run++; pendiente?.(); timers.forEach(clearTimeout); timers = []; soltar = null; clean?.(); clean = null; };
  function reinicia(preguntaNivel) {
    para();
    for (let k = lo; k <= hi; k++) { estados[k] = undefined; hechos[k] = false; }
    racha = 0;
    stage.innerHTML = ''; read.innerHTML = ''; nota.textContent = '';
    clase(run, preguntaNivel);
  }
  $x('.tu-otra').onclick = () => { XS.pop(); reinicia(false); };
  $x('.tu-nivel').onclick = () => { XS.pop(); reinicia(true); };
  next.onclick = () => opts.onEnd?.();
  // Volver a la explicación de siempre: Explora toma el mismo lugar, con la misma memoria de lo ya hecho.
  $x('.tu-clasica').onclick = () => {
    para(); suelta(); st.tutor = false; guarda();
    host.innerHTML = '';
    otro = exploraPlayer(host, lesson, course, opts);
    otro?.play();
    if (typeof toast === 'function') toast('Puedes volver a la clase con tutor en Ajustes.');
  };

  return {
    play() {
      if (otro) return otro.play();
      const listo = st.tutorNivel && def.pasos.slice(lo, hi + 1).every((_, k) => hechos[lo + k]);
      if (!listo) { for (let k = lo; k <= hi; k++) { estados[k] = undefined; hechos[k] = false; } return clase(run, false); }
      // Esta parte ya se hizo (se volvió desde un ejercicio): queda su última figura y se puede seguir o repasar.
      i = hi; chrome();
      const p = def.pasos[hi];
      stage.className = `xp-stage t-${p.tipo}`;
      clean = XPD[p.tipo](stage, p, estados[hi] ?? XP[p.tipo].sol(p), { memo, ideas, decir: () => false, nota() {}, set() {} }) || null;
      burbuja('t', xpPalabras('Esta parte ya la hicimos. Puedes seguir o repasarla desde el comienzo con la flecha de arriba.'), 'tu-ya');
      fin();
    },
    peek: () => ({ i, ahora, fin: !next.hidden, hechos: hechos.slice(lo, hi + 1) }),
    destroy() { muerto = true; para(); suelta(); otro?.destroy(); host.innerHTML = ''; },
  };
}
;
//#archivo js/tutor-icf-ma-lineal-1.js
// Clase con tutor de icf-ma-lineal-1 (la pendiente). Guion socrático sobre los pasos de la explicación de Explora:
// antes de cada explicación va una predicción; las ayudas `solo: 'cero'` son para quien empieza; quien repasa se salta el plano.
TUTOR['icf-ma-lineal-1'] = {
  saludo: 'Hoy vamos a entender qué dice la **inclinación** de una recta. Yo pregunto, tú pruebas en la figura y al final le ponemos nombre.',
  salta: { repaso: [0, 1, 2] },
  pasos: {
    0: { antes: [
      { solo: 'cero', di: 'Una idea antes de empezar: una gráfica es solo una forma de guardar **parejas de datos**, como «minuto 2, 10 litros».' },
      { elige: 'Un tanque tiene 10 litros a los 2 minutos. Para guardar ese dato en una gráfica, ¿cuántos números necesita el punto?', opciones: [
        { t: 'Uno: los 10 litros', pista: 'Con solo los litros no sabrías en qué momento los había. ¿Qué otro dato trae la frase?' },
        { t: 'Dos: el minuto y los litros', ok: true },
        { t: 'Tres: minuto, litros y tanque', pista: 'El tanque es de qué hablamos, no una medida. Cuenta solo las cantidades que cambian.' },
      ], bien: 'Mira cómo los junta el plano.' },
    ] },
    3: {
      antes: [
        { elige: 'Un tanque pasa de 6 a 10 litros entre el minuto 1 y el 3. Antes de mostrártelo: ¿cuánto crees que sube **por cada minuto**?', opciones: [
          { t: '4 litros', pista: 'Eso es lo que subió en todo el tramo. ¿En cuántos minutos se repartió esa subida?' },
          { t: '10 litros', pista: 'Ese es el nivel al final, no lo que cambió. Fíjate en la diferencia entre el antes y el después.' },
          { t: '2 litros', ok: true },
          { t: '3 litros', pista: 'Ese número viene del reloj, no del agua. Separa lo que avanza el tiempo de lo que sube el nivel.' },
        ], bien: 'Ahora míralo en la gráfica, a ver si coincide.' },
      ],
      despues: [{ vamos: 3, otra: 'Piensa en una escalera: la pendiente es cuánto sube cada escalón. Si todos los escalones son iguales, da lo mismo en cuál la midas.' }],
    },
    4: { pistas: ['Mira cuánto creció la planta entre los dos puntos y cuántas semanas pasaron.', 'Reparte ese crecimiento en partes iguales, una por semana: eso sube cada escalón.'], antes: [{ solo: 'cero', di: 'Una pista para lo que viene: primero mira cuánto creció **en total** y entre cuántas semanas se reparte.' }] },
    5: { antes: [
      { elige: 'La batería de un celular se va gastando. Si dibujas su carga contra las horas, ¿cómo va la recta hacia la derecha?', opciones: [
        { t: 'Sube', pista: 'Subir sería tener más carga cada hora. ¿Eso le pasa a una batería mientras la usas?' },
        { t: 'Baja', ok: true },
        { t: 'Queda horizontal', pista: 'Horizontal quiere decir que nada cambia con las horas. ¿La carga se queda quieta?' },
      ], bien: 'Y eso se nota en el **signo** de la pendiente. Mira.' },
    ] },
    6: { antes: [{ solo: 'cero', di: 'Pista: si pierde 2 en cada paso, en varios pasos pierde varias veces 2. Cuenta los pasos hasta el 8.' }] },
    7: { antes: [
      { elige: 'Un carro recorre 180 kilómetros en 3 horas. Si divides 180 entre 3, ¿qué significa el 60 que sale?', opciones: [
        { t: '60 kilómetros en total', pista: 'El total ya lo tenías: eran 180. Al dividir entre las horas, ¿qué le toca a cada una?' },
        { t: '60 horas de viaje', pista: 'Las horas eran 3 y no cambiaron. Piensa cuál fue la cantidad que repartiste.' },
        { t: '60 kilómetros por cada hora', ok: true },
      ], bien: 'Dos unidades juntas: lo que cambia y por cada cuánto.' },
    ] },
    9: {
      antes: [
        { elige: 'Dos rectas se ven igual de inclinadas y sus ejes horizontales van de 0 a 8. En una, el eje vertical llega a 24; en la otra, a 240. ¿Tienen la misma pendiente?', opciones: [
          { t: 'Sí, porque se ven iguales', pista: 'Verse igual depende de cómo se dibujó el eje. ¿Cuánto sube de verdad cada una según sus números?' },
          { t: 'No: la del eje hasta 240 sube mucho más', ok: true },
          { t: 'No se puede saber', pista: 'Sí se puede: los ejes traen números. Con ellos se mide cuánto sube cada recta.' },
        ], bien: 'Lo empinado engaña. Compruébalo.' },
      ],
      despues: [{ vamos: 9, otra: 'Es como un mapa: dos ciudades pueden verse a un dedo de distancia en dos mapas distintos. Los kilómetros los dice la escala, no el dedo.' }],
    },
    11: { antes: [
      { elige: 'Un tanque tiene 50 litros y pierde 5 por minuto. Antes de ver las tablas: ¿qué debe decir la tabla en el minuto 2?', opciones: [
        { t: '55 litros', pista: 'Eso sería ganar agua. La frase dice que pierde: ¿hacia dónde van los números?' },
        { t: '45 litros', pista: 'Eso es después de un solo minuto. ¿Cuántos minutos han pasado en el minuto 2?' },
        { t: '40 litros', ok: true },
      ], bien: 'Con eso en mente, mira cómo se descartan las tablas una por una.' },
    ] },
    13: { antes: [{ solo: 'cero', di: 'Ve por partes: con los dos datos saca cuánto baja **por hora**. Después úsalo para devolverte y para avanzar.' }] },
  },
  final: { elige: 'Para cerrar, júntalo todo: una recta pasa por (1, 30) y por (3, 20). ¿Qué te dice su pendiente?', opciones: [
    { t: 'Sube 5 por cada 1', pista: 'Mira los valores de izquierda a derecha: pasan de 30 a 20. ¿Eso es crecer?' },
    { t: 'Baja 10 por cada 1', pista: 'Diez es todo lo que cambió. ¿Entre cuántos pasos se reparte ese cambio?' },
    { t: 'Baja 5 por cada 1', ok: true },
    { t: 'Baja 2 por cada 1', pista: 'Dos es lo que avanzó hacia la derecha, no lo que cambió la altura. El cambio de altura va arriba en la división.' },
  ], bien: 'Signo, reparto y unidades: ya lees una pendiente completa.' },
  nota: 'Los datos de esta clase son inventados para practicar. Cada gráfica está a escala con los números de sus ejes.',
};
;
//#archivo js/tutor-icf-cn-electrico-1.js
// Clase con tutor de icf-cn-electrico-1 (circuitos, ley de Ohm, serie y paralelo, potencia). Antes de cada explicación va una
// predicción sacada de la vida diaria (mangueras, luces de Navidad, el recibo de la luz); quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-electrico-1'] = {
    saludo: 'Hoy vas a entender por qué prende un bombillo y por qué en casa «se va la luz» cuando conectas todo a la vez. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Una bomba empuja agua por una tubería cerrada. Si aprietas la manguera en un punto, ¿qué pasa con el agua que pasa cada segundo?', [
        no('Pasa más', 'Piensa en un pasillo que se angosta: ¿cabe más gente o menos por segundo?'),
        si('Pasa menos'),
        no('Pasa igual', 'Si nada cambiara, pisar una manguera no haría nada. ¿Qué notas cuando la pisas?'),
      ], 'Ese estorbo tiene nombre en electricidad. Mira.'),
      3: q('Tienes una pila, un bombillo y un solo cable que va de la pila al bombillo. ¿Prende?', [
        no('Sí, la pila ya le manda energía', 'Lo que entra al bombillo tiene que poder salir y seguir. ¿Por dónde volvería a la pila?'),
        no('Sí, pero muy poquito', 'No es cuestión de cantidad. Mira si las cargas tienen por dónde dar la vuelta completa.'),
        si('No, falta el camino de regreso'),
      ], 'Sin vuelta completa no pasa nada. Mira.'),
      5: q('Un cable es cobre por dentro y plástico por fuera. ¿Para qué crees que sirve el plástico?', [
        no('Para que la corriente pase más rápido', 'Si el plástico ayudara a pasar la carga, el cable entero sería de plástico. ¿Por qué va solo por fuera?'),
        si('Para que la carga no pase a quien lo toca'),
        no('Solo para que se vea bien', 'Un cable pelado funciona igual, pero nadie quiere tocarlo. ¿Qué cambia al quitarle el forro?'),
      ], 'Hay materiales que dejan pasar la carga y otros que no.'),
      7: q('Una pila empuja carga por una resistencia. Si la cambias por una del doble, con la misma pila, ¿qué pasa con la corriente?', [
        no('Se duplica', 'Más resistencia es más estorbo. ¿Con más estorbo pasa más o pasa menos?'),
        no('Queda igual', 'La pila empuja igual, sí, pero el camino cambió. Recuerda la manguera apretada.'),
        si('Baja a la mitad'),
      ], 'Eso mismo lo dice una ley con nombre propio.'),
      8: { antes: [{ solo: 'cero', di: 'Un truco: mira cuál dato falta. Si falta la corriente o la resistencia, se **divide**; si falta el voltaje, se **multiplica**.' }] },
      9: {
        antes: [{ elige: 'Una pila de 9 voltios empuja carga por una resistencia de 3 ohmios. ¿Cuántos amperios crees que pasan?', opciones: [
          no('27 amperios', 'Multiplicar haría que más estorbo diera más corriente. ¿El estorbo ayuda o frena?'),
          no('12 amperios', 'Sumar mezcla voltios con ohmios, que miden cosas distintas. Aquí el empuje se reparte entre el estorbo.'),
          si('3 amperios'),
          no('6 amperios', 'Restar tampoco sirve. Prueba cuántas veces cabe el estorbo en el empuje.'),
        ], bien: 'Míralo en el circuito.' }],
        despues: [{ vamos: 9, otra: 'Piensa en un tobogán de agua: el voltaje es qué tan alto está, la resistencia qué tan angosto es el tubo y la corriente cuánta agua baja cada segundo.' }],
      },
      11: { pistas: ['Fíjate en la cuenta que se escribe sola mientras mueves la resistencia.', 'Con 6 voltios, ¿entre qué número hay que repartir para que salga lo que te piden?'] },
      13: q('Dos alambres del mismo metal y el mismo grosor. Uno mide el doble de largo. ¿Cuál resiste más?', [
        no('El corto', 'Piensa en un pasillo lleno de gente: ¿chocas más veces si tiene pocos pasos o si tiene muchos?'),
        si('El largo'),
        no('Resisten igual', 'Mismo metal no basta. Los electrones chocan a lo largo de todo el camino: ¿da igual cuánto camino hay?'),
      ]),
      15: q('Dos bombillos van uno tras otro en un solo camino. La corriente del primero, comparada con la del segundo, es…', [
        no('Mayor: el primero la recibe antes', 'La carga no se queda en el bombillo: sigue. ¿A dónde más podría irse si hay un solo camino?'),
        si('Igual'),
        no('Menor: al segundo le llega lo acumulado', 'Nada se acumula en el cable. Piensa en una fila de carros en una vía de un solo carril.'),
      ], 'Ahora mira qué cambia si cada bombillo tiene su propio camino.'),
      17: q('Luces de Navidad antiguas: se daña un bombillito y se apaga toda la tira. ¿Cómo crees que estaban conectados?', [
        no('Cada uno con su propio camino', 'Con caminos propios, uno dañado no afectaría a los demás. ¿Qué tuvo que cortarse para apagarlos a todos?'),
        si('Todos en un mismo camino'),
        no('No importa: siempre se apagan todos', 'En tu casa se funde un bombillo y los demás siguen. Entonces la conexión sí importa.'),
      ]),
      19: q('Dos resistencias en serie, de 3 y 7 ohmios. Para la pila, ¿cuánto estorba el camino completo?', [
        no('3 ohmios: manda la menor', 'La carga tiene que cruzar las dos, no escoge. ¿Dos tramos estrechos seguidos estorban como uno solo?'),
        no('7 ohmios: manda la mayor', 'La mayor estorba mucho, pero después todavía falta cruzar la otra.'),
        si('10 ohmios'),
      ], 'Y con ese total sale la corriente. Mira cómo se reparte el voltaje.'),
      20: {
        antes: [{ solo: 'cero', di: 'Ve por partes: suma las resistencias, saca la corriente y al final multiplícala por la resistencia del bombillo 2.' }],
        pistas: ['Los 12 voltios se reparten según cuánto estorba cada bombillo.', 'Para llevarse tres cuartas partes del voltaje, el bombillo 2 tiene que estorbar el triple que el 1.'],
      },
      21: {
        antes: [{ elige: 'Una pila de 20 voltios alimenta dos ramas en paralelo. Cada rama va directo de un polo al otro. ¿Qué voltaje recibe cada rama?', opciones: [
          no('10 voltios: se reparte', 'Repartirse pasa cuando van una tras otra. Aquí cada rama toca los dos polos de la pila por su cuenta.'),
          si('20 voltios cada una'),
          no('40 voltios entre las dos', 'La pila no fabrica más empuje por tener más ramas. Mira a qué está conectada cada una.'),
        ], bien: 'Y cada rama se calcula sola.' }],
        despues: [{ vamos: 21, otra: 'Imagina dos cajas de supermercado abiertas a la vez: cada fila avanza por su cuenta y la tienda atiende la suma de las dos.' }],
      },
      23: q('Dos bombillos en paralelo. Desenroscas uno. ¿Qué le pasa al otro?', [
        no('Se apaga', 'Eso pasaría si compartieran camino. Aquí, ¿el camino del otro quedó abierto o sigue cerrado?'),
        no('Brilla más: recibe lo del otro', 'Cada rama recibe el voltaje de la pila, no lo que le sobra a la vecina. ¿Cambió el voltaje de la pila?'),
        si('Sigue igual'),
      ], 'Así funciona tu casa. Mira por qué.'),
      25: q('Una nevera queda prendida todo el día y una estufa se usa una hora. ¿De qué depende cuál gasta más energía?', [
        no('Solo de cuál es más potente', 'Un aparato potente que casi no se usa gasta poco. ¿Qué otro dato falta?'),
        no('Solo del tiempo encendido', 'Un cargador conectado todo el día gasta poco. ¿Qué tiene el aparato que también cuenta?'),
        si('De la potencia y del tiempo, juntos'),
      ], 'Eso es lo que cobra el recibo.'),
      27: q('Un horno de 1 000 vatios funciona 2 horas. ¿Cuánta energía gasta?', [
        no('500 vatios hora', 'Dividir diría que entre más tiempo, menos gasto. ¿Cuadra eso con el recibo de la luz?'),
        si('2 000 vatios hora'),
        no('1 002 vatios hora', 'Sumar mezcla vatios con horas. Piensa cuánto gasta en una hora y cuántas horas van.'),
      ]),
      30: q('A un bombillo con su pila le agregas otro igual en serie. ¿Cómo brillan ahora?', [
        no('Igual que antes', 'Ahora el camino tiene el doble de estorbo. ¿Pasa la misma corriente?'),
        no('Más, porque son dos', 'Dos bombillos no traen más empuje: la pila es la misma. ¿Qué le pasa a la corriente con más resistencia?'),
        si('Menos cada uno'),
      ], 'Y en paralelo la historia es otra. Mira.'),
      32: q('Enchufas plancha, horno y secador a la vez y «se va la luz» en ese cuarto. ¿Qué crees que pasó?', [
        no('Se acabó la electricidad de la casa', 'El resto de la casa sigue con luz. Algo cortó solo ese circuito: ¿para proteger qué?'),
        no('Un aparato dañó a los otros', 'Al subir el interruptor, todos funcionan otra vez. No se dañaron: ¿qué se sumó al conectarlos juntos?'),
        si('Pasó demasiada corriente y un interruptor cortó'),
      ], 'Ese corte te cuida el cable. Mira cómo.'),
      34: q('La corriente sale de la pila, pasa por el bombillo y regresa. ¿Cuánta corriente vuelve a la pila?', [
        no('Menos: el bombillo gasta una parte', 'El bombillo gasta algo, sí, pero ¿qué? El agua que mueve un molino, ¿sale en menor cantidad?'),
        no('Nada: se consume toda', 'Si no volviera nada, el camino no sería cerrado. ¿Qué necesitaba un circuito para funcionar?'),
        si('La misma'),
      ], 'Es una de las ideas que más engañan. Hay otras dos.'),
      36: q('En un problema de dos bombillos, antes de mirar las opciones, ¿qué es lo primero que conviene identificar?', [
        no('Cuál bombillo es más grande', 'El tamaño no dice por dónde pasa la carga. ¿Qué decide si lo que le pasa a uno afecta al otro?'),
        si('Si están en serie o en paralelo'),
        no('Cuántos voltios tiene la pila', 'El voltaje importa después. Antes hay que saber cuántos caminos tiene la carga.'),
      ], 'Con eso se caen casi todas las opciones falsas.'),
    },
    final: { elige: 'Para cerrar: en casa hay un televisor y una lámpara enchufados. Apagas la lámpara y el televisor sigue igual. ¿Qué te dice eso del circuito?', opciones: [
      no('Que están en serie', 'En serie, apagar uno corta el único camino. ¿Eso fue lo que le pasó al televisor?'),
      no('Que el televisor trae su propia pila', 'Los dos toman de la misma toma. Piensa cuántos caminos cerrados hay hacia ella.'),
      si('Que están en paralelo: cada uno con su camino'),
    ], bien: 'Camino cerrado, ley de Ohm, serie y paralelo: ya lees un circuito.' },
    nota: 'El agua en la tubería es una comparación: ayuda a pensar, pero los electrones no son agua. Los circuitos de las figuras son ideales: cables sin resistencia y pilas que no se gastan.',
  };
})();
;
//#archivo js/tutor-icf-cn-atomo-1.js
// Clase con tutor de icf-cn-atomo-1 (partículas del átomo, modelos, capas, niveles y luz, isótopos e iones, octeto,
// tabla periódica). Los errores son ideas previas reales: «el átomo es una bolita maciza», «el ion es otro elemento».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-atomo-1'] = {
    saludo: 'Hoy vas a mirar dentro del átomo: qué lo hace ser carbono o hierro, por qué casi todo es vacío y de dónde sale el color de los fuegos artificiales. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('El núcleo del átomo es positivo y alrededor giran unas partículas. ¿Qué carga tienen esas de afuera?', [
        no('Positiva, como el núcleo', 'Las cargas iguales se rechazan. Si fueran positivas, ¿se quedarían cerca del núcleo?'),
        si('Negativa'),
        no('Ninguna: son neutras', 'Algo tiene que mantenerlas amarradas al núcleo. Piensa en un imán: ¿qué se atrae?'),
      ], 'Mira de qué está hecho todo.'),
      3: q('Si un átomo fuera del tamaño de un estadio de fútbol, ¿qué tan grande sería su núcleo?', [
        no('Como medio estadio', 'Casi todo el átomo es vacío. ¿Cabría eso con un núcleo tan gordo?'),
        no('Como la cancha completa', 'Si el núcleo llenara la cancha, no habría espacio para que los electrones anden lejos.'),
        si('Como una canica en el centro'),
      ], 'Mira cuánto hay que partir el milímetro.'),
      4: { pistas: ['Ubica las dos líneas entre las que cae el 100.'] },
      5: q('Un átomo tiene 6 protones. Si le agregas un protón más, ¿qué pasa?', [
        no('Sigue siendo el mismo, solo más pesado', 'Más pesado sí, pero los protones dicen algo más importante. ¿Qué identifican?'),
        si('Se vuelve otro elemento'),
        no('Queda con carga, como un ion', 'Los iones cambian sus electrones, no su núcleo. Aquí cambió algo dentro del núcleo.'),
      ], 'Mira qué decide cada partícula.'),
      6: { pistas: ['La masa cuenta protones y neutrones juntos.', 'Neutro quiere decir tantas cargas negativas como positivas.'] },
      7: { antes: [{ solo: 'cero', di: 'Tres preguntas en orden: ¿cuántos protones tiene el carbono? ¿Cuántos neutrones faltan para llegar a 14? ¿Cuántos electrones lo dejan neutro?' }] },
      8: {
        antes: [{ elige: 'Disparas balas diminutas contra una lámina de oro muy delgada. ¿Qué crees que pasa con casi todas?', opciones: [
          no('Rebotan, porque el oro es macizo', 'Si los átomos fueran bolitas macizas pegadas, rebotarían. Pero el experimento mostró otra cosa.'),
          si('Pasan derecho'),
          no('Se quedan pegadas en el oro', 'Van muy rápido. ¿Qué tendría que haber adentro para atraparlas a todas?'),
        ], bien: 'Mira cómo cambió la idea del átomo.' }],
        despues: [{ vamos: 8, otra: 'Es como armar un rompecabezas sin ver la caja: cada pieza nueva obliga a corregir el dibujo, sin que el anterior fuera tonto.' }],
      },
      9: { pistas: ['Busca en los dibujos un punto pequeño en el centro.'] },
      10: q('El litio tiene 3 electrones. La primera capa se llena con 2. ¿Dónde va el tercero?', [
        no('En la primera capa, apretado', 'Si cupiera, la capa no se llenaría con 2. ¿Qué pasa cuando un bus se llena?'),
        si('En una segunda capa'),
        no('En el núcleo', 'En el núcleo viven protones y neutrones. Los electrones andan afuera.'),
      ], 'Mira cómo se acomodan.'),
      11: { antes: [{ solo: 'cero', di: 'Las capas de adentro se llenan primero: 2 en la primera y 8 en la segunda. Lo que sobre va en la tercera.' }] },
      12: {
        antes: [{ elige: 'Un electrón recibe calor y salta a un nivel más alto. ¿Qué pasa cuando vuelve a bajar?', opciones: [
          no('Absorbe más energía', 'Para subir necesitó energía. Al bajar ya no la necesita: ¿qué hace con ella?'),
          si('Suelta la energía como luz'),
          no('Nada: solo cambia de lugar', 'Si no soltara nada, la energía que recibió desaparecería. ¿Puede?'),
        ], bien: 'Mira de dónde sale la luz.' }],
        despues: [{ vamos: 12, otra: 'Piensa en una pelota que subes por una escalera: al soltarla rebota escalón por escalón y en cada golpe suelta lo que le diste. Cada escalón suena distinto.' }],
      },
      13: { pistas: ['Para soltar luz el electrón tiene que bajar.', 'El salto más grande va del nivel más alto al más bajo.'] },
      14: q('Un átomo de litio pierde un electrón. ¿Sigue siendo litio?', [
        no('No: ahora es otro elemento', 'El elemento lo deciden los protones. ¿Perdió alguno?'),
        si('Sí, pero con carga'),
        no('Sí, y sigue neutro', 'Perdió una carga negativa. ¿Las cargas quedaron iguales?'),
      ], 'Dos maneras de cambiar sin dejar de ser litio.'),
      16: { pistas: ['Para que siga siendo oxígeno, los protones no se tocan.', 'Carga negativa quiere decir que sobran electrones.'] },
      17: q('El sodio tiene un solo electrón en su última capa. ¿Qué le resulta más fácil para quedar como un gas noble?', [
        no('Ganar siete electrones', 'Le faltan muchísimos. ¿Hay un camino más corto?'),
        si('Perder ese electrón'),
        no('Quedarse como está', 'Con un solo electrón afuera, no está completo como un gas noble.'),
      ], 'Mira la regla del octeto.'),
      18: { antes: [{ solo: 'cero', di: 'Cuenta sus electrones externos: si son pocos, los suelta; si le faltan pocos para ocho, los gana; si ya tiene ocho, se queda.' }] },
      21: q('Litio, sodio y potasio están en la misma columna, de arriba abajo. ¿Qué tienen en común?', [
        no('La misma masa', 'Al bajar, cada uno tiene más partículas. ¿Pueden pesar igual?'),
        si('Los mismos electrones externos'),
        no('El mismo número de capas', 'Al bajar en la columna se agrega una capa. Lo que se repite es otra cosa.'),
      ], 'La tabla los ordena así.'),
      23: q('El sodio está a la izquierda de la tabla y el cloro a la derecha. ¿Qué tiende a hacer cada uno?', [
        no('Los dos ganan electrones', 'El sodio tiene muy pocos afuera. ¿Le conviene conseguir siete más?'),
        si('El sodio pierde y el cloro gana'),
        no('El sodio gana y el cloro pierde', 'Al cloro le falta uno para ocho. ¿Le conviene soltar siete?'),
      ], 'Mira las tres zonas de la tabla.'),
      24: { pistas: ['Si gana 2 para llegar a 8, ¿cuántos tenía antes?'] },
      25: q('Una casilla dice: K, número atómico 19, masa 39. ¿Cuántos neutrones tiene?', [
        no('19', 'Ese número son los protones. La masa los suma con otra partícula.'),
        no('39', 'Esa es la masa: protones y neutrones juntos. Hay que quitar una parte.'),
        si('20'),
      ], 'Cada número dice algo distinto.'),
      26: { pistas: ['Primero la masa menos los protones.', 'Carga 2+ quiere decir que se fueron dos electrones.'] },
      27: {
        antes: [{ elige: 'La casilla del cloro dice masa 35.5. ¿Hay átomos de cloro con esa masa?', opciones: [
          no('Sí, todos pesan 35.5', 'Protones y neutrones se cuentan enteros. ¿Se puede tener medio neutrón?'),
          si('No: es un promedio de varios'),
          no('Sí, la mitad de ellos', 'Ningún átomo tiene medio neutrón. Ese decimal sale de mezclar átomos distintos.'),
        ], bien: 'Mira de dónde sale el decimal.' }],
        despues: [{ vamos: 27, otra: 'Como la nota de un curso: nadie sacó 3.7 en un examen, pero el promedio de todos da 3.7.' }],
      },
      28: { pistas: ['10.8 queda mucho más cerca de 11.', 'Prueba con cuántos de cada 10 pesan 11 y haz el promedio.'] },
      29: q('Un átomo gana un electrón. ¿Qué carga queda?', [
        no('Positiva: ganó algo', 'Ganar suena a sumar, pero lo que ganó es negativo. ¿Qué carga tiene un electrón?'),
        si('Negativa'),
        no('Ninguna: sigue neutro', 'Antes tenía cargas iguales. Ahora hay una partícula más afuera: ¿siguen parejas?'),
      ], 'Hay cuatro errores muy comunes. Mira.'),
      30: { pistas: ['La carga es protones menos electrones.', 'Los neutrones salen de restar los protones a la masa.'] },
      31: q('W tiene 10 protones y 10 neutrones, X tiene 10 y 12, Y tiene 11 y 11. ¿Cuáles son del mismo elemento?', [
        no('W y Y, porque tienen iguales protones y neutrones', 'Que cada uno tenga sus números parejos no dice nada. ¿Qué número decide el elemento?'),
        no('X y Y, porque pesan 22', 'Misma masa no es mismo elemento. Compara el dato que identifica.'),
        si('W y X'),
      ], 'Mira cómo se caen las trampas.'),
      32: { pistas: ['Compara protones y electrones.', 'Pregúntate qué partícula cambió de verdad y cuál no.'] },
    },
    final: { elige: 'Para cerrar: un átomo tiene 12 protones, 12 neutrones y 10 electrones. ¿Qué es?', opciones: [
      no('Un átomo neutro de otro elemento', 'Compara protones y electrones: ¿son iguales?'),
      no('Un isótopo, porque cambió algo', 'Un isótopo cambia neutrones. Aquí lo que no cuadra son otras partículas.'),
      si('Un ion positivo del mismo elemento de 12 protones'),
    ], bien: 'Protones para el elemento, neutrones para la masa y electrones para la carga: ya lees un átomo.' },
    nota: 'El dibujo de capas es el modelo de Bohr: ayuda mucho, pero los electrones no giran en órbitas como planetas. La regla del octeto tiene excepciones.',
  };
})();
;
//#archivo js/tutor-icf-cn-atomo-2.js
// Clase con tutor de icf-cn-atomo-2 (enlaces iónico, covalente y metálico; electronegatividad; pruebas de fundir,
// disolver y conducir; cargas que suman cero). Errores previos reales: «todo lo que se disuelve conduce», «la sal sólida no tiene iones».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-atomo-2'] = {
    saludo: 'Hoy vas a entender por qué la sal se parte, el cobre se dobla y el agua con azúcar no prende un bombillo. Todo depende de cómo se pegan los átomos. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Dos átomos de hidrógeno y uno de oxígeno forman agua. ¿Qué crees que hacen con sus electrones para quedar unidos?', [
        no('Nada: se pegan como con goma', 'Los átomos no traen pegante. Lo único que pueden mover entre ellos son sus electrones.'),
        si('Los comparten'),
        no('El oxígeno se los roba del todo', 'Si se los robara, quedarían iones sueltos y el agua pura conduciría muy bien. ¿Lo hace?'),
      ], 'Hay tres maneras de unirse. Mira.'),
      3: q('Le acercas un bombillo con pila a un poco de sal en grano. ¿Prende?', [
        no('Sí, la sal tiene cargas', 'Tener cargas no basta: tienen que poder moverse. ¿Se mueven en un grano duro?'),
        si('No prende'),
        no('Sí, pero muy poquito', 'No es cuestión de cantidad: pregúntate si algo puede correr dentro del grano.'),
      ], 'Tres pruebas delatan el enlace.'),
      4: { pistas: ['Mira los tres puntos de fusión.', 'Busca una temperatura que pase dos de ellos y no el tercero.'] },
      5: q('El cloro tiene 7 electrones externos. ¿Qué le resulta más fácil para llegar a ocho?', [
        no('Soltar los siete', 'Quedaría con la capa de abajo, sí, pero son siete. ¿Hay un camino más corto?'),
        si('Conseguir uno'),
        no('Quedarse así: siete ya es estable', 'La regla pide ocho en la última capa. Con siete, ¿está completo?'),
      ], 'Ninguno lo logra solo.'),
      7: q('El sodio le entrega un electrón al cloro. ¿Qué los mantiene juntos después?', [
        no('Que comparten el electrón', 'Aquí el electrón pasó del todo al cloro. Ya no es de los dos.'),
        si('Que quedan con cargas opuestas y se atraen'),
        no('Nada: se separan', 'Uno quedó positivo y el otro negativo. ¿Qué pasa con cargas opuestas?'),
      ], 'Mira cómo forman una red.'),
      9: q('Dos átomos de cloro comparten un par de electrones. ¿Dónde queda el par?', [
        no('Más cerca de uno de los dos', 'Son el mismo átomo: jalan con la misma fuerza. ¿Por qué ganaría uno?'),
        si('Justo en el medio'),
        no('Se va con uno de ellos', 'Eso pasaría si uno jalara muchísimo más. Aquí son iguales.'),
      ], 'Y si uno jala más, cambia la historia.'),
      11: {
        antes: [{ elige: 'El cloro jala los electrones con 3.2 y el sodio con 0.9. ¿Qué pasa con el electrón que los une?', opciones: [
          no('Queda en el medio', 'El medio es para quienes jalan igual. Aquí la diferencia es enorme.'),
          no('Se corre un poco hacia el cloro', 'Eso pasa con una diferencia mediana, como hidrógeno y cloro. Esta es mucho mayor.'),
          si('Pasa completo al cloro'),
        ], bien: 'Mira las tres parejas.' }],
        despues: [{ vamos: 11, otra: 'Es como jugar a la cuerda: entre iguales queda en el centro; si uno es más fuerte, se corre hacia él; y si es mucho más fuerte, se la lleva.' }],
      },
      12: { antes: [{ solo: 'cero', di: 'Compara los dos números de electronegatividad: no son iguales, pero tampoco tan distintos como sodio y cloro.' }] },
      14: q('Un cable de cobre conduce aunque esté sólido. ¿Qué crees que lleva la corriente adentro?', [
        no('Iones que se mueven por el cable', 'Los átomos del metal están fijos en su lugar. Algo más pequeño es lo que corre.'),
        si('Electrones sueltos'),
        no('El cobre derretido por dentro', 'El cable está frío y sólido, y aun así conduce. Algo corre sin fundirlo.'),
      ], 'Por eso también se dobla.'),
      16: q('Agua con azúcar: el azúcar se disolvió del todo. ¿Prende el bombillo?', [
        no('Sí, todo lo disuelto conduce', 'Disolverse es repartirse. Pero ¿las partículas del azúcar tienen carga?'),
        si('No'),
        no('Sí, porque el agua siempre conduce', 'El agua pura casi no conduce. Lo que hace la diferencia es lo que tiene disuelto.'),
      ], 'Mira los tres por dentro.'),
      18: { pistas: ['Disolverse no basta: hace falta que haya cargas.', 'Busca lo que se disuelve en moléculas sin carga.'] },
      20: q('Una sustancia funde a 900 °C. ¿Con eso ya sabes su enlace?', [
        no('Sí: es iónica', 'Muchas iónicas funden alto, pero ¿solo ellas?'),
        si('No: hace falta otra pista'),
        no('Sí: es metálica', 'Algunos metales funden alto, pero no son los únicos.'),
      ], 'Mira cómo se combinan las pistas.'),
      21: { antes: [{ solo: 'cero', di: 'Recuerda el bombillo: el metal conduce sólido, lo iónico solo cuando sus iones se sueltan y lo covalente casi nunca.' }] },
      22: {
        antes: [{ elige: 'Una planta pasa de 20 a 30 cm y luego de 30 a 42. ¿En qué tramo creció más en porcentaje?', opciones: [
          no('En el segundo: creció 12', 'Doce es más centímetros, sí. Pero 12 frente a 30, ¿es más que 10 frente a 20?'),
          si('En el primero'),
          no('Igual en los dos', 'Compara lo que creció con lo que medía al empezar cada tramo. ¿Da lo mismo?'),
        ], bien: 'Hazlo paso a paso.' }],
        despues: [{ vamos: 22, otra: 'Es como subir el precio de un dulce y el de un carro en mil pesos: es lo mismo en plata, pero para el dulce es muchísimo.' }],
      },
      23: { pistas: ['El 10 % de 25 es 2.5.', 'Repítelo cuatro veces y súmalo a la barra.'] },
      24: q('El bario queda con carga 2+ y cada yodo con 1−. ¿Cuántos yodos hacen falta?', [
        no('Uno', 'Con un yodo, la cuenta queda en 2 − 1. ¿Da cero?'),
        si('Dos'),
        no('Tres', 'Con tres, sobran cargas negativas. ¿Cuántos reciben justo lo que el bario entrega?'),
      ], 'Mira cómo se cuadran las cargas.'),
      25: { pistas: ['El oxígeno necesita dos electrones y cada sodio da uno.'] },
      26: q('La sal disuelta en agua prende el bombillo. ¿Qué lleva la corriente ahí?', [
        no('Electrones libres, como en un metal', 'Los electrones libres son de los metales. En la sal, ¿qué partículas quedaron sueltas?'),
        si('Iones sueltos'),
        no('El agua misma', 'El agua pura casi no conduce. Algo de la sal es lo que se mueve.'),
      ], 'Hay cuatro errores muy comunes. Mira.'),
      27: { pistas: ['En cada frase busca si hay cargas.', 'Y luego si esas cargas se pueden mover.'] },
      28: q('Agua con bicarbonato prende el bombillo; agua con alcohol y aceite no. ¿Qué se puede concluir con esos datos?', [
        no('Que el bicarbonato es un metal', 'Conducir disuelto no es ser metal. ¿Un metal se disuelve así en agua?'),
        si('Que el bicarbonato suelta iones en el agua'),
        no('Que el agua sola conduce', 'Nadie probó el agua sola. Una conclusión solo puede salir de lo que se midió.'),
      ], 'Mira cómo caen las demás.'),
      29: { pistas: ['El color no dice nada del enlace.', 'Mira quién conduce sólido y quién se parte.'] },
    },
    final: { elige: 'Para cerrar: un sólido blanco no conduce, pero fundido sí. ¿Qué tipo de enlace tiene?', opciones: [
      no('Metálico', 'Un metal conduce también sólido. ¿Qué pasó aquí con el sólido?'),
      no('Covalente', 'Lo covalente casi nunca conduce, ni sólido ni fundido. Aquí fundido sí conduce.'),
      si('Iónico'),
    ], bien: 'Entregar, compartir o soltar electrones, y preguntar si hay cargas que se mueven: ya deduces un enlace.' },
    nota: 'Los límites entre polar e iónico no son tajantes: son una escala. Las cifras de electronegatividad están redondeadas.',
  };
})();
;
//#archivo js/tutor-icf-cn-celula-1.js
// Clase con tutor de icf-cn-celula-1 (la célula, la membrana, difusión, ósmosis y transporte activo). Las preguntas parten de
// ideas previas reales: «la sal entra y la infla», «en equilibrio el agua se queda quieta», «la célula chupa el agua gastando».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-celula-1'] = {
    saludo: 'Hoy vas a entender por qué la lechuga con sal se marchita y por qué los dedos se arrugan en la piscina. Todo pasa en una capa finísima: la membrana.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('¿Cuál de estas cosas crees que está hecha de células?', [
        no('Una piedra de río', 'Una piedra no crece, no se alimenta ni se reproduce. ¿Está viva?'),
        si('Una hoja de mata'),
        no('Un vaso de agua', 'El agua es necesaria para la vida, pero ¿el agua sola crece o se reproduce?'),
      ], 'Lo vivo comparte algo. Míralo.'),
      2: { pistas: ['Primero: ¿está viva? Después: ¿se ve a simple vista o hace falta microscopio?'] },
      3: q('La célula tiene una bolsa fina que la envuelve. ¿Qué crees que hace esa bolsa?', [
        no('Deja pasar todo, como una malla rota', 'Si dejara pasar todo, la célula se vaciaría. ¿Cómo guardaría lo suyo?'),
        no('No deja pasar nada', 'Una célula sellada no podría recibir comida ni oxígeno. ¿Cómo viviría?'),
        si('Escoge qué entra y qué sale'),
      ]),
      5: q('Una bacteria no tiene núcleo. ¿Dónde crees que están sus instrucciones, su ADN?', [
        no('No tiene ADN', 'Sin instrucciones no podría hacer copias de sí misma. ¿Las bacterias se reproducen?'),
        si('Sueltas en el interior'),
        no('En la pared de afuera', 'La pared es protección, como una caja. Las instrucciones van adentro.'),
      ], 'Esa diferencia separa dos grandes grupos. Mira.'),
      6: { pistas: ['Mira dos cosas: ¿tiene núcleo? ¿tiene pared?'] },
      7: {
        antes: [{ elige: 'La membrana está hecha de capas de grasa. ¿Qué crees que la cruza más fácil?', opciones: [
          no('La sal, porque se disuelve fácil', 'Disolverse en agua no es lo mismo que cruzar grasa. ¿La sal se mezcla con el aceite?'),
          si('Una molécula pequeñita como el oxígeno'),
          no('Una proteína grande', 'Piensa en un colador: ¿qué pasa primero, un grano de arena o una piedra?'),
        ], bien: 'Mira cómo escoge.' }],
        despues: [{ vamos: 7, otra: 'Es como la portería de un edificio: los visitantes pequeños entran sin anunciarse, los que traen carga pasan por un torniquete, y un camión no entra.' }],
      },
      8: { pistas: ['Fíjate en el tamaño y en si tiene carga eléctrica.'] },
      9: q('Dos vasos con la misma cucharada de sal: uno con un litro de agua y otro con medio litro. ¿Cuál sabe más salado?', [
        no('Los dos igual: tienen la misma sal', 'La sal es igual, pero ¿en cuánta agua se reparte? Piensa en un jugo con más o menos agua.'),
        si('El de medio litro'),
        no('El de un litro: tiene más líquido', 'Más agua diluye. ¿Un jugo con mucha agua sabe más o menos?'),
      ]),
      10: { pistas: ['Compara cuánta sal le toca a cada porción de agua, no el total.'] },
      11: {
        antes: [{ elige: 'Echas una gota de tinta en un vaso de agua quieta. ¿Qué crees que pasa?', opciones: [
          no('Se queda en su sitio si nadie revuelve', 'Las partículas nunca están quietas. ¿El olor de una arepa se queda en la cocina?'),
          si('Se riega sola hasta teñir todo igual'),
          no('Se va al fondo y se queda ahí', 'Algo puede bajar, pero la tinta termina coloreando todo. ¿Por qué se mueve a donde no hay?'),
        ], bien: 'Mira por qué.' }],
        despues: [{ vamos: 11, otra: 'Piensa en un salón lleno y otro vacío con la puerta abierta: la gente camina sin rumbo y, solo por azar, más pasan hacia el vacío.' }],
      },
      12: { pistas: ['Al final, ¿a cada lado le quedan las mismas partículas?'] },
      13: q('Una célula tiene más sal adentro que afuera. La membrana deja pasar el agua, no la sal. ¿Qué crees que hace el agua?', [
        no('Sale, para llevarse la sal', 'La sal casi no cruza. Lo que se mueve es el agua. ¿Hacia dónde?'),
        si('Entra'),
        no('No se mueve', 'Hay una diferencia entre adentro y afuera. ¿Algo tiende a igualarla?'),
      ], 'El agua busca lo salado. Mira.'),
      14: { pistas: ['Busca los casos en que adentro hay más soluto que afuera.'] },
      15: { pistas: ['La célula deja de hincharse cuando afuera y adentro quedan igual de salados.'] },
      16: { antes: [{ solo: 'cero', di: 'Antes de mover: si afuera queda más salado que adentro, ¿hacia dónde irá el agua?' }] },
      17: q('El agua destilada no tiene nada disuelto. ¿Crees que es más o menos concentrada que el interior de una célula?', [
        no('Más concentrada, porque es agua pura', 'Concentración es cuánto soluto hay. ¿Cuánto tiene el agua destilada?'),
        si('Menos concentrada'),
        no('Igual de concentrada', 'Adentro la célula lleva sales. ¿El agua destilada también?'),
      ]),
      18: { pistas: ['Con 0 afuera y 5 adentro, ¿dónde hay más soluto? Hacia allá va el agua.'] },
      19: q('Llevar una sustancia de donde hay poca a donde ya hay mucha. ¿Crees que eso le cuesta a la célula?', [
        no('No, todo movimiento es gratis', 'Subir agua a un tanque en la azotea, ¿es gratis?'),
        si('Sí, gasta energía'),
        no('Solo si la sustancia es grande', 'El tamaño no es lo que cobra aquí. Fíjate en la dirección: ¿a favor o en contra?'),
      ]),
      20: { pistas: ['Busca el caso que va de menos a más.'] },
      21: {
        antes: [{ elige: 'La célula necesita mucho potasio adentro, más que afuera. Si apagas su energía, ¿qué crees que pasa?', opciones: [
          no('Lo conserva igual', 'Sin nada que lo sostenga, ¿qué hace la difusión con las diferencias?'),
          si('El potasio se reparte hasta quedar igual'),
          no('Entra todavía más', 'Meter más donde ya hay mucho va en contra. ¿Puede pasar sin energía?'),
        ], bien: 'Por eso hay una bomba. Mira.' }],
        despues: [{ vamos: 21, otra: 'Es como sacar agua de un bote que tiene un hueco: mientras echas baldes, el bote se sostiene; si paras, el agua vuelve a igualarse.' }],
      },
      22: { antes: [{ solo: 'cero', di: 'Recuerda: acumular donde ya hay más es ir en contra. Necesitas más energía mientras más diferencia quieras.' }] },
      23: q('Un glóbulo rojo y una célula de tomate se meten en agua pura. Entra agua a los dos. ¿Cuál crees que puede reventar?', [
        no('El de tomate, porque es más grande', 'El tamaño no lo decide. ¿Cuál tiene una caja dura por fuera?'),
        si('El glóbulo rojo'),
        no('Ninguno: el agua no rompe nada', 'Infla un globo con agua sin parar. ¿Qué pasa al final?'),
      ]),
      24: { pistas: ['¿Cuál de las dos tiene pared?'] },
      25: q('Una célula está en un líquido igual de concentrado que su interior. ¿Qué crees que hace el agua?', [
        no('Se queda quieta: no cruza', 'Las moléculas de agua nunca paran de moverse. ¿Dejan de chocar con la membrana?'),
        si('Entra tanta como sale'),
        no('Entra, porque la célula la necesita', 'La célula no chupa el agua. Mira si hay diferencia de concentración.'),
      ], 'Esa es una idea que engaña mucho. Mira.'),
      26: { pistas: ['¿Dónde quedó más soluto: dentro de la fresa o en el azúcar de afuera?'] },
      27: q('Una rodaja de pepino pasa de 20 a 23 gramos. ¿Qué crees que es su cambio en porcentaje?', [
        no('3 %', 'Ganó 3 gramos, sí, pero ¿3 de cuántos? Compara con lo que pesaba al comienzo.'),
        si('15 %'),
        no('23 %', 'Eso es lo que pesa ahora, no lo que cambió. Primero resta.'),
      ]),
      28: {
        antes: [{ solo: 'cero', di: 'El truco: resta para saber cuánto cambió y divide entre la masa del comienzo, no la del final.' }],
        pistas: ['Perdió 50 − 44 gramos.', 'Ahora divide eso entre 50 y pásalo a porcentaje.'],
      },
      29: q('Le echas sal a una tajada de berenjena y se ablanda. ¿Qué crees que pasó?', [
        no('La sal entró a las células y las infló', 'Si se inflaran, se pondría firme, no blanda. ¿La sal cruza fácil la membrana?'),
        si('Salió agua de sus células'),
        no('La sal gastó energía de la berenjena', 'La ósmosis no cobra energía. Mira hacia dónde quedó más soluto.'),
      ], 'Es el primer error de la lista. Hay otros dos.'),
      30: { pistas: ['Revisa qué cruza la membrana, si el agua se detiene alguna vez y si la ósmosis cuesta.'] },
      31: q('Alguien dice que una tajada de zanahoria en agua muy salada gana masa. ¿Qué decides tú primero?', [
        no('Gana masa: la sal pesa', 'La sal casi no cruza. ¿Hacia dónde va el agua si afuera está más salado?'),
        si('Pierde masa: el agua sale'),
        no('No cambia: la zanahoria es dura', 'La pared aguanta, pero el agua sí cruza. Mira dónde hay más soluto.'),
      ], 'Decidido eso, solo queda revisar el «porque».'),
      32: { pistas: ['El mango seco está muy concentrado por dentro.', 'Revisa también que la razón no diga algo falso, como que gasta energía.'] },
      34: { antes: [{ solo: 'cero', di: 'Escoge la respuesta que va en contra del cambio: si sube la temperatura, lo que la baje.' }] },
    },
    final: { elige: 'Para cerrar: después de un rato en la piscina, tus dedos se arrugan. Tu piel guarda más sales que el agua de la piscina. ¿Qué crees que pasó?', opciones: [
      no('Salió agua de la piel', 'Afuera hay menos soluto que adentro. ¿Hacia dónde va el agua?'),
      no('Entró cloro y gastó energía', 'La ósmosis es pasiva, sin gasto. Mira solo dónde hay más soluto.'),
      si('Entró agua a la piel'),
    ], bien: 'Membrana que escoge, agua que va a lo más concentrado y energía solo para ir en contra.' },
    nota: 'Lo de los dedos es una forma sencilla de verlo: también influye el sistema nervioso. La membrana real tiene muchas más puertas que las dibujadas.',
  };
})();
;
//#archivo js/tutor-icf-cn-celula-2.js
// Clase con tutor de icf-cn-celula-2 (niveles de organización, sistemas, homeostasis, insulina, CO₂ y riñón). Las preguntas
// parten de ideas previas reales: «homeostasis es que nada cambie», «la insulina sube el azúcar», «el CO₂ es aire que sobró».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-celula-2'] = {
    saludo: 'Hoy vas a entender cómo tu cuerpo se mantiene a 37 grados aunque afuera haga frío o calor, y cómo baja el azúcar después del almuerzo.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Muchas células de músculo juntas, todas parecidas. ¿Qué crees que forman?', [
        no('Un órgano', 'Un órgano junta varias clases de tejido, como el corazón. ¿Aquí hay varias clases o una sola?'),
        si('Un tejido'),
        no('Un sistema', 'Un sistema es un equipo de órganos. Estamos todavía en un nivel más pequeño.'),
      ], 'Mira cómo se arman los niveles.'),
      2: { pistas: ['Pregunta de cada cosa: ¿es una capa de células, una pieza o un equipo de piezas?'] },
      3: q('¿A qué sistema crees que pertenecen los riñones?', [
        no('Al digestivo, porque tienen que ver con la orina', 'El digestivo rompe la comida. Los riñones trabajan con la sangre. ¿Qué le hacen?'),
        si('Al excretor: filtran la sangre'),
        no('Al circulatorio, porque reciben sangre', 'Casi todo órgano recibe sangre. Piensa en su tarea propia.'),
      ]),
      4: { pistas: ['Piensa qué hace cada órgano: romper comida, filtrar sangre o tomar aire.'] },
      5: q('Comes una arepa. ¿Cómo crees que llega a tus células el azúcar que trae?', [
        no('La arepa entera pasa a la sangre', 'Una arepa no cabe por un vaso sanguíneo. ¿Qué tiene que pasarle antes?'),
        si('Se corta en glucosas que la sangre reparte'),
        no('Se queda en el estómago y desde ahí da energía', 'El estómago no alimenta directamente a tus pies. ¿Quién lleva las cosas a todo el cuerpo?'),
      ]),
      6: { pistas: ['Recuerda de dónde viene la glucosa y quién la lleva por el cuerpo.'] },
      7: q('Después de almorzar, tu azúcar en la sangre sube. ¿Crees que eso es un problema?', [
        no('Sí: el cuerpo debe mantenerlo siempre igual', 'Ni respirando lo mantienes todo quieto. ¿Qué importa más: que no suba o que vuelva?'),
        si('No, si después vuelve a su valor'),
        no('No: el azúcar puede quedarse alto sin pasar nada', 'Demasiada glucosa por mucho tiempo daña vasos y nervios. Algo tiene que regresarla.'),
      ], 'Esa es la clave de esta lección.'),
      8: { pistas: ['Busca la persona cuya temperatura de una hora después no es la del comienzo.'] },
      9: {
        antes: [{ elige: 'Abres la nevera y entra calor. ¿Qué crees que hace el termostato?', opciones: [
          no('Calienta más, para seguir el cambio', 'Si siguiera el cambio, la nevera se calentaría sin parar. ¿Para qué tendría motor?'),
          si('Enciende el motor hasta volver a la meta'),
          no('Nada, espera a que se enfríe sola', 'Con la puerta abierta muchas veces, ¿se enfriaría sola? Algo tiene que responder.'),
        ], bien: 'Tu cuerpo funciona igual.' }],
        despues: [{ vamos: 9, otra: 'Piensa en un conductor en una carretera: si el carro se va a la derecha, gira a la izquierda; cuando vuelve al centro, deja el timón quieto.' }],
      },
      10: { pistas: ['La respuesta que corrige va en contra del cambio. Subió: ¿qué lo baja?'] },
      11: q('Hace frío y empiezas a tiritar. ¿Qué crees que es el tiritar?', [
        no('El cambio que causa el frío', 'El cambio fue la temperatura que bajó. Tiritar vino después. ¿Qué papel cumple?'),
        si('La respuesta del cuerpo'),
        no('La señal de que algo está dañado', 'Tiritar es útil: los músculos que tiemblan producen calor. ¿Para qué lo haría?'),
      ]),
      12: { pistas: ['Ordénalo: algo detecta, algo actúa y algo corrige.'] },
      13: {
        antes: [{ elige: 'Una hormona viaja por la sangre a todo el cuerpo. ¿Qué células crees que le responden?', opciones: [
          no('Todas, porque les llega a todas', 'Una carta pasa por todo el barrio, pero ¿quién la abre?'),
          si('Solo las que tienen su receptor'),
          no('Solo las de la glándula que la hizo', 'La glándula la suelta para que viaje lejos. ¿Para qué la mandaría por la sangre?'),
        ], bien: 'Mira el recorrido.' }],
        despues: [{ vamos: 13, otra: 'Es como una emisora de radio: todos los hogares reciben la señal, pero solo la escucha quien tiene el radio encendido en esa estación.' }],
      },
      14: { pistas: ['Empieza en el órgano que la suelta y termina en la cerradura de la célula.'] },
      15: {
        antes: [{ elige: 'Comes y la glucosa sube. El páncreas suelta insulina. ¿Qué crees que hace la insulina?', opciones: [
          no('Sube todavía más la glucosa', 'Se oye junto a la diabetes, pero piensa en el termostato: ¿la respuesta sigue el cambio o va en contra?'),
          si('Hace que las células tomen la glucosa'),
          no('Destruye la glucosa en la sangre', 'La glucosa es combustible: botarla sería un desperdicio. ¿A dónde le conviene llevarla?'),
        ], bien: 'Mira el ciclo completo.' }],
        despues: [{ vamos: 15, otra: 'Piensa en un portero: cuando llega mucha gente a la calle, abre las puertas del edificio. Cuando la calle se vacía, las cierra.' }],
      },
      16: { pistas: ['Avanza con calma: mira cuándo la curva vuelve cerca de su valor de ayunas.'] },
      17: { antes: [{ solo: 'cero', di: 'Antes de mover: si la llave que abre las células no está, ¿qué le pasa a la glucosa que queda en la sangre?' }] },
      18: q('Los pulmones toman oxígeno del aire. ¿Cómo crees que llega a un músculo de tu pierna?', [
        no('Baja solo por dentro del cuerpo', 'El aire no se cuela entre los músculos. ¿Qué viaja por todo el cuerpo?'),
        si('Lo lleva la sangre'),
        no('Por el sistema digestivo', 'El digestivo maneja comida, no aire. ¿Qué sistema reparte?'),
      ]),
      19: { pistas: ['Uno toma el oxígeno del aire; ¿quién lo lleva al resto?'] },
      20: {
        antes: [{ elige: 'Empiezas a trotar y respiras más rápido. ¿Por qué crees que pasa?', opciones: [
          no('Porque el CO₂ es aire que no alcanzaste a usar', 'El CO₂ no es aire sobrante: lo fabrican tus células. ¿Qué hacen más cuando corres?'),
          si('Porque tus células producen más CO₂ y hay que sacarlo'),
          no('Porque los pulmones se cansan', 'Un pulmón cansado respiraría más lento, no más rápido. Busca qué cambió en las células.'),
        ], bien: 'Mira de dónde sale.' }],
        despues: [{ vamos: 20, otra: 'Es como una cocina: entre más ollas se prenden, más humo sale y más rápido hay que encender el extractor.' }],
      },
      21: { pistas: ['Cada respiración saca una cantidad fija. ¿Cuántas hacen falta para sacar 4 porciones?'] },
      22: q('Pasas un día de calor sin beber. ¿Cómo crees que sale tu orina?', [
        no('Abundante, para limpiar más', 'Si tu sangre perdió agua, ¿conviene botar mucha más?'),
        si('Poca y oscura'),
        no('Igual que siempre', 'El riñón no es un tubo fijo: responde. Recuerda el termostato.'),
      ]),
      23: { pistas: ['Al sudar, la sangre perdió agua. ¿Conviene soltar más o guardar?'] },
      24: q('El corazón pasa de 80 a 100 latidos por minuto. ¿En qué porcentaje crees que subió?', [
        no('20 %', 'Subió 20, pero ¿20 de cuántos? El porcentaje compara con el valor de antes.'),
        si('25 %'),
        no('80 %', 'Eso era el valor de antes, no lo que cambió. Primero resta.'),
      ]),
      25: {
        antes: [{ solo: 'cero', di: 'Resta para saber cuánto subió y divide entre el valor de antes, 80, no entre el de después.' }],
        pistas: ['Subió 104 − 80.', 'Ahora divide eso entre 80 y pásalo a porcentaje.'],
      },
      26: q('Una amiga dice: «homeostasis es que nada cambie dentro del cuerpo». ¿Qué le responderías?', [
        no('Tiene razón: todo se mantiene fijo', 'Recuerda la glucosa después del almuerzo: subió. ¿Eso rompió la homeostasis?'),
        si('Los valores cambian, pero el cuerpo los devuelve'),
        no('Tiene razón, salvo cuando hay fiebre', 'No es solo la fiebre: cada comida y cada carrera mueven algo. Piensa en lo que importa.'),
      ], 'Es la primera confusión. Mira las otras dos.'),
      27: { pistas: ['Revisa qué hace la insulina, de dónde sale el CO₂ y por dónde viaja una hormona.'] },
      28: q('Una persona pasa de un cuarto frío a uno caliente. ¿Cómo crees que se ve en su temperatura que mantiene el equilibrio?', [
        no('Sube y baja igual que la del cuarto', 'Eso sería seguir al ambiente, como un termómetro de pared. ¿Para qué regularía?'),
        si('Cambia muy poco, cerca de su valor'),
        no('Se queda en un valor nuevo más alto', 'Si sube y no vuelve, ¿se corrigió el cambio?'),
      ]),
      29: { pistas: ['¿Cuál de los dos animales se mantiene estable aunque cambie el sol?'] },
      30: { antes: [{ solo: 'cero', di: 'En la montaña cada vuelta de sangre trae menos oxígeno. Piensa qué se gana si da más vueltas.' }] },
      31: { pistas: ['Las células producen 3 porciones por cada 12 respiraciones que sacan 1.'] },
    },
    final: { elige: 'Para cerrar: un niño corre mucho al sol. Suda, respira rápido y orina poco. ¿Qué tienen en común esas tres cosas?', opciones: [
      no('Son señales de que está enfermo', 'Son respuestas normales y útiles. ¿Hacia dónde llevan su cuerpo?'),
      si('Son respuestas que devuelven su interior a la meta'),
      no('Las hace el sistema digestivo', 'Las hacen la piel, los pulmones y el riñón. Lo común no es el órgano: es para qué sirven.'),
    ], bien: 'Niveles, sistemas en equipo y un cuerpo que corrige cada cambio: eso es homeostasis.' },
    nota: 'Los números de glucosa, latidos y respiraciones son ejemplos redondos. La regulación real usa varias hormonas y nervios a la vez.',
  };
})();
;
//#archivo js/tutor-icf-cn-celula-3.js
// Clase con tutor de icf-cn-celula-3 (ADN, transcripción, código genético y mutaciones). Las preguntas parten de ideas
// previas reales: «el ADN sale al ribosoma», «toda mutación daña», «cada letra es un aminoácido», «cada célula tiene otro ADN».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-celula-3'] = {
    saludo: 'Hoy vas a ver cómo cuatro letras guardadas en el núcleo terminan siendo tu pelo, tu sangre y tus enzimas. Yo pregunto y tú predices.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Una proteína es una cadena de aminoácidos. ¿Qué crees que decide el trabajo que hace?', [
        no('Su tamaño: las grandes hacen más', 'Una llave enorme no abre una puerta si sus dientes no encajan. ¿Qué importa más que el tamaño?'),
        si('Su forma, que sale del orden de la cadena'),
        no('El color que tiene', 'Las proteínas no trabajan por su color. Piensa en por qué una llave abre una cerradura y otra no.'),
      ], 'Mira la cadena.'),
      2: { pistas: ['Piensa en una llave: primero cómo quedó hecha, después qué abre.'] },
      3: q('Tu ADN está escrito con letras. ¿Cuántas letras distintas crees que usa?', [
        no('Las 27 del alfabeto', 'Es un código mucho más sencillo que el idioma. ¿Te sorprendería que fueran muy pocas?'),
        si('Solo cuatro'),
        no('Veinte, una por aminoácido', 'Veinte son los aminoácidos, pero el ADN los escribe combinando unas pocas letras.'),
      ]),
      4: { pistas: ['La A siempre va con la T. ¿Cuál queda para la G?'] },
      5: q('Una tira del ADN tiene una G en un punto. ¿Qué crees que hay enfrente, en la otra tira?', [
        no('Otra G', 'Los peldaños son parejas que encajan como piezas distintas. ¿Dos piezas iguales encajan?'),
        si('Una C'),
        no('Cualquier letra', 'Si fuera cualquiera, no se podría copiar el ADN sin errores. Las parejas son fijas.'),
      ], 'Por eso una tira dice cómo es la otra.'),
      6: { pistas: ['Ve de a una letra: ¿qué va frente a C? ¿y frente a A?'] },
      7: {
        antes: [{ elige: 'El ADN está en el núcleo y las proteínas se fabrican afuera. ¿Qué crees que sale del núcleo?', opciones: [
          no('El ADN entero', 'Sacar el recetario original lo expone a dañarse. ¿Qué harías con un libro valioso de la biblioteca?'),
          si('Una copia de una receta'),
          no('La proteína ya hecha', 'El núcleo guarda instrucciones; no es una fábrica de proteínas. ¿Quién lleva la instrucción afuera?'),
        ], bien: 'Mira cómo se copia.' }],
        despues: [{ vamos: 7, otra: 'Es como fotocopiar una página de un libro que no se presta: el libro se queda y tú te llevas la hoja a la cocina.' }],
      },
      8: { pistas: ['Ojo: la A del ADN no se copia como T.'] },
      9: q('El ADN dice A. ¿Qué letra crees que pone el ARN enfrente?', [
        no('T, como en el ADN', 'El ARN tiene una diferencia en sus letras. Una de las cuatro la cambia por otra.'),
        si('U'),
        no('A, la misma', 'La copia no repite la letra: pone su pareja. ¿Cuál es la pareja de la A en el ARN?'),
      ]),
      10: { antes: [{ solo: 'cero', di: 'Ve letra por letra: C da G, A da U, T da A y G da C. En el ARN nunca queda una T.' }] },
      11: q('El ribosoma lee la copia y arma la proteína. ¿Quién crees que le trae los aminoácidos?', [
        no('El ADN', 'El ADN se quedó en el núcleo. ¿Puede estar en dos sitios a la vez?'),
        si('Otro ARN, el de transferencia'),
        no('Llegan solos y se pegan', 'Si llegaran al azar, la proteína saldría revuelta. Alguien tiene que reconocer cada trío.'),
      ]),
      12: { pistas: ['Uno es la copia, otro la máquina y otro el que trae piezas.'] },
      13: {
        antes: [{ elige: 'Un ARN tiene 9 letras. ¿Cuántos aminoácidos crees que indica?', opciones: [
          no('9: uno por letra', 'Con 4 letras solo saldrían 4 aminoácidos distintos, y hay 20. ¿Cómo se forman más?'),
          si('3'),
          no('4: uno por tipo de letra', 'El tipo de letra no cuenta: se cuentan grupos. ¿De a cuántas letras?'),
        ], bien: 'Mira la lectura.' }],
        despues: [{ vamos: 13, otra: 'Piensa en un mensaje donde cada palabra tiene tres letras exactas: «SOL ARO PAN». Lees palabra por palabra, no letra por letra.' }],
      },
      14: { pistas: ['Divide las letras entre 3.'] },
      15: q('Hay 64 codones y solo 20 aminoácidos. ¿Qué crees que pasa?', [
        no('Sobran codones que no sirven', 'Casi ninguno sobra. Si hay más palabras que cosas, ¿qué puede pasar con algunas palabras?'),
        si('Varios codones indican el mismo aminoácido'),
        no('Cada codón da un aminoácido distinto', 'Con 64 codones y 20 aminoácidos no alcanza para uno distinto cada uno.'),
      ], 'Y algunos tienen otro oficio.'),
      16: { pistas: ['Prueba cambiando la letra del medio.'] },
      17: { pistas: ['Cambia solo la tercera y mira el nombre que aparece.'] },
      18: q('En un gen, el codón GAA cambia a GAG, que indica el mismo aminoácido. ¿Qué le pasa a la proteína?', [
        no('Se daña: toda mutación daña', 'Si el aminoácido es el mismo, ¿cambió algo en la cadena?'),
        si('Queda igual'),
        no('Se corta en ese punto', 'Cortarse pasa con una señal de pare. ¿GAG lo es?'),
      ]),
      19: { pistas: ['Un cambio afecta un solo codón; el otro corre todos los que siguen.'] },
      20: {
        antes: [{ elige: 'En un mensaje se quita la cuarta letra. ¿Qué crees que pasa con los aminoácidos?', opciones: [
          no('Cambia solo uno', 'Si quitas una letra, ¿cómo quedan armados los grupos de tres que siguen?'),
          si('Cambian todos desde ese punto'),
          no('Nada: falta una letra, no importa', 'Lee «SOL ARO PAN» quitando la O: «SLA ROP AN». ¿Dice lo mismo?'),
        ], bien: 'Míralo en el mensaje.' }],
        despues: [{ vamos: 20, otra: 'Es como abotonar una camisa: si te saltas un ojal arriba, todos los botones de abajo quedan corridos.' }],
      },
      21: { pistas: ['Cuenta los aminoácidos distintos desde la letra 4 hasta el final.'] },
      22: q('En la anemia falciforme cambia una sola letra del gen de la hemoglobina. ¿Qué crees que pasa?', [
        no('Nada, una letra es muy poco', 'A veces una letra sí basta: depende del codón nuevo. ¿Indica el mismo aminoácido?'),
        si('Cambia un aminoácido y el glóbulo se deforma'),
        no('Desaparece toda la sangre', 'Los glóbulos siguen ahí, pero con algo distinto. Piensa en la forma de la proteína.'),
      ]),
      23: { antes: [{ solo: 'cero', di: 'Primero copia el ADN a ARN letra por letra. Después busca qué aminoácido indica ese trío.' }] },
      24: q('Una neurona y una célula de tu piel. ¿Crees que tienen el mismo ADN?', [
        no('No, cada órgano tiene su ADN', 'Todas tus células vienen de una sola. ¿De dónde sacarían otro libro?'),
        si('Sí, pero leen recetas distintas'),
        no('Sí, y por eso hacen lo mismo', 'Una neurona no fabrica uñas. Si el libro es el mismo, ¿qué cambia?'),
      ]),
      25: { pistas: ['Las dos vienen de la misma primera célula. ¿Qué es distinto entonces?'] },
      26: q('Un compañero dice: «el ADN viaja hasta el ribosoma». ¿Qué le dirías?', [
        no('Tiene razón: el ribosoma lo lee', 'El ribosoma lee algo, sí. ¿Es el original o la copia?'),
        si('No: el ADN se queda y viaja su copia'),
        no('Tiene razón, pero solo en bacterias', 'Aquí hablamos de células con núcleo. Recuerda la fotocopia.'),
      ], 'Es la primera confusión. Mira las otras.'),
      27: { pistas: ['Revisa qué sale del núcleo, qué letra usa el ARN en vez de T y cómo se cuentan los aminoácidos.'] },
      28: q('El ADN dice TAC. ¿Qué crees que dice su ARN?', [
        no('TAC', 'Copiar no es repetir: cada letra pone su pareja.'),
        no('ATG', 'Vas bien con las parejas, pero revisa: ¿el ARN usa T?'),
        si('AUG'),
      ]),
      29: { pistas: ['Revisa tres cosas: parejas, nada de T y contar de tres en tres.'] },
      31: { antes: [{ solo: 'cero', di: 'Cada hijo recibe una copia de cada progenitor. Haz el cuadro con las dos copias de uno arriba y las del otro al lado.' }] },
    },
    final: { elige: 'Para cerrar: en un gen se quita una sola letra al comienzo. ¿Qué es lo más probable para su proteína?', opciones: [
      no('Cambia un solo aminoácido', 'Quitar no es cambiar. ¿Cómo quedan los tríos que siguen?'),
      si('Cambian casi todos sus aminoácidos'),
      no('Queda igual: hay codones de repuesto', 'Los codones repetidos ayudan cuando una letra cambia, no cuando se corre toda la lectura.'),
    ], bien: 'ADN, copia en ARN, lectura de tres en tres y mutaciones que pesan distinto: ya lees un gen.' },
    nota: 'Se simplificó: el ADN real tiene partes que no son recetas y la célula corrige muchos errores. El ribosoma empieza a leer en un codón de inicio.',
  };
})();
;
//#archivo js/tutor-icf-cn-cts-1.js
// Clase con tutor de icf-cn-cts-1 (microbios, vacunas y antibióticos, resistencia, riesgo por cada cien, protección de grupo y
// placebo). Las predicciones salen de la droguería y del barrio; los errores son las ideas previas típicas: «el antibiótico sirve
// para la gripa», «el remedio crea la resistencia», «más enfermos vacunados = la vacuna falla».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-cts-1'] = {
    saludo: 'Hoy vas a saber cuándo sirve un antibiótico, por qué una vacuna te protege aunque no te la pongan a ti y cómo leer un dato de salud sin que te engañen.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Tienes gripa y alguien te ofrece un antibiótico. ¿Te sirve?', [
        no('Sí: el antibiótico cura cualquier infección', 'Los microbios no son todos iguales. ¿Qué causa la gripa: una bacteria o un virus?'),
        si('No: la gripa es de virus'),
        no('Sí, pero solo si es fuerte', 'No es cuestión de dosis. El antibiótico ataca algo que el virus no tiene.'),
      ], 'Conocer al microbio dice qué remedio sirve.'),
      1: { antes: [{ solo: 'cero', di: 'Los pájaros comen al que más se nota. En pasto verde, ¿cuál se nota más: el pardo o el verde?' }] },
      3: q('¿Cuál de estos se puede multiplicar solo, sin meterse en una célula?', [
        no('Un virus', 'Un virus es apenas un paquete de instrucciones: necesita una fábrica ajena para copiarse.'),
        si('Una bacteria'),
        no('Los dos', 'Uno de ellos no es una célula completa. ¿Puede algo así crecer por su cuenta?'),
      ]),
      4: { pistas: ['La tuberculosis y la infección de una herida tienen algo en común.'] },
      5: q('Una vacuna, ¿cuándo te sirve?', [
        no('Cuando ya estás enfermo, para curarte', 'Una vacuna entrena a las defensas. ¿Sirve entrenar cuando el partido ya empezó?'),
        si('Antes de que llegue el microbio'),
        no('Solo contra bacterias', 'Las hay contra virus, como la del sarampión. Lo que solo sirve contra bacterias es otra cosa.'),
      ]),
      6: { pistas: ['La varicela es de virus: ¿qué remedio no le hace nada?'] },
      7: {
        antes: [{ elige: 'Usas un antibiótico muchas veces y deja de servir. ¿Qué pasó?', opciones: [
          no('El antibiótico volvió fuertes a las bacterias', 'El remedio no les enseña nada. Piensa en las pocas que ya aguantaban desde antes.'),
          si('Sobrevivieron las que ya resistían y se multiplicaron'),
          no('El cuerpo se acostumbró al remedio', 'El que cambió no fue tu cuerpo sino la población de bacterias. ¿Cuáles quedaron?'),
        ], bien: 'Mira cómo pasa, uso tras uso.' }],
        despues: [{ vamos: 7, otra: 'Es como fumigar un jardín: las pocas plagas que aguantan el veneno quedan solas y llenan el jardín. El veneno no las creó, las escogió.' }],
      },
      8: { pistas: ['Cada uso deja vivas a las resistentes, que vuelven a crecer.'] },
      9: q('Con cinturón hubo 5 heridos de 500 personas; sin cinturón, 3 de 20. ¿Dónde fue mayor el riesgo?', [
        no('Con cinturón: hubo 5 y no 3', 'Los grupos no son del mismo tamaño. ¿Qué parte de cada grupo se hirió?'),
        si('Sin cinturón'),
        no('Igual: la diferencia es pequeña', 'Divide cada número entre su grupo y compara.'),
      ]),
      10: { antes: [{ solo: 'cero', di: 'Riesgo es casos entre personas del grupo. Haz las dos divisiones antes de comparar.' }] },
      11: {
        antes: [{ elige: 'Con toldillo, 6 de 200 enfermaron de dengue; sin toldillo, 9 de 50. ¿Cuántas veces mayor fue el riesgo sin toldillo?', opciones: [
          no('1.5 veces: 9 contra 6', 'Comparaste los casos sin mirar el tamaño de los grupos. Pasa cada uno a «por cada cien».'),
          si('6 veces'),
          no('4 veces: 200 contra 50', 'Comparaste el tamaño de los grupos, no el riesgo. ¿Cuántos de cada cien se enfermaron?'),
        ], bien: 'Mira la cuenta por cada cien.' }],
        despues: [{ vamos: 11, otra: 'Es como comparar dos equipos por goles por partido: uno metió 30 en 30 partidos y otro 20 en 10. El segundo mete el doble, aunque tenga menos goles.' }],
      },
      12: { pistas: ['Saca el riesgo de A por cada cien.', 'Un cuarto de ese riesgo, en 300 personas, ¿cuántos casos son?'] },
      13: q('Te cae una pelota en la mano y quieren ver si se fracturó un hueso. ¿Qué se usa?', [
        no('Una ecografía', 'La ecografía sirve para tejidos blandos, como ver a un bebé. ¿Qué atraviesa la carne y se frena en el hueso?'),
        si('Rayos X'),
        no('Un termómetro', 'El termómetro mide la temperatura, no muestra por dentro.'),
      ], 'Cada técnica ve algo y tiene su cuidado.'),
      15: q('En un barrio casi todos están vacunados. Llega un enfermo. ¿Qué pasa con los pocos sin vacuna?', [
        no('Se enferman todos', 'Para llegar a ellos, el virus tiene que pasar por otros primero. ¿Por quién pasa?'),
        si('Quedan más protegidos de lo que estarían solos'),
        no('No les pasa nada nunca', 'Protegidos no es lo mismo que invencibles: si el enfermo los toca directo, pueden enfermarse.'),
      ]),
      16: { antes: [{ solo: 'cero', di: 'El enfermo contagia a quien tenga cerca. Si casi todos a su alrededor están vacunados, ¿a quién le pasa el virus?' }] },
      17: q('Un microbio A contagia a 4 por enfermo y el sarampión a unas 15. ¿Cuál necesita más gente vacunada para apagarse?', [
        no('A, porque es más común', 'Lo que cuenta es a cuántos contagia cada enfermo. ¿Cuál pasa a más gente?'),
        si('El sarampión'),
        no('Los dos lo mismo: el 80 %', 'Con 80 % vacunado, uno que contagia a 15 todavía encuentra a 3 sin vacuna. ¿Basta?'),
      ]),
      18: { pistas: ['Para que se apague, cada enfermo debe contagiar a menos de uno.', 'Si contagia a 5, ¿qué parte de esos 5 debe estar vacunada para que quede menos de 1?'] },
      19: {
        antes: [{ elige: 'Con un remedio mejoraron 70 de cada 100. ¿Puedes decir que el remedio sirvió en esos 70?', opciones: [
          no('Sí: todos mejoraron por el remedio', 'Mucha gente mejora sola o por confiar en la pastilla. ¿Cómo lo sabrías sin comparar?'),
          si('No sin un grupo con placebo'),
          no('No: el remedio no sirve', 'Tampoco se puede decir eso sin comparar. Falta un dato.'),
        ], bien: 'Mira cómo se mide con placebo.' }],
        despues: [{ vamos: 19, otra: 'Es como saber si un abono funciona: siembras dos matas iguales, a una le echas abono y a la otra no. La diferencia es el abono.' }],
      },
      20: { pistas: ['300 de 400 y 220 de 400: pásalos a porcentaje.'] },
      21: q('Hubo 12 enfermos entre 600 vacunados y 8 entre 40 sin vacunar. Alguien dice: «la vacuna falla». ¿Qué le respondes?', [
        no('Tiene razón: hubo más enfermos vacunados', 'Eran muchos más vacunados. Mira qué parte de cada grupo se enfermó.'),
        si('El riesgo fue mucho mayor sin vacuna'),
        no('Ninguna vacuna protege', 'Proteger no es garantizar cero casos. Compara por cada cien.'),
      ], 'Esa y otras dos trampas.'),
      23: q('De 200 que se lavaban las manos se enfermaron 6; de 50 que no, 8. ¿Qué concluyes?', [
        no('Lavarse no sirve: hubo enfermos', 'Proteger no es garantizar cero enfermos. Compara la parte de cada grupo.'),
        no('Los que no se lavaban se enfermaron más en total', 'En total fueron 8 contra 6, cierto, pero los grupos son distintos. ¿Y por cada cien?'),
        si('Sin lavarse, el riesgo fue más de cinco veces mayor'),
      ]),
      24: { pistas: ['Si los dos grupos duraron lo mismo, ¿qué aportó el jarabe?'] },
    },
    final: { elige: 'Para cerrar: un anuncio dice «con nuestra pastilla se curó el 80 %». ¿Qué te falta saber para creerle?', opciones: [
      no('Nada: 80 % es mucho', 'Mucha gente mejora sola. ¿Contra qué se comparó?'),
      si('Cuántos mejoraron con un placebo'),
      no('Si la pastilla es cara', 'El precio no dice si funciona. Lo que dice es una comparación.'),
    ], bien: 'Saber quién causa la enfermedad, comparar por cada cien y medir contra un placebo: eso es leer salud con evidencia.' },
    nota: 'Las cifras de contagio (4, 15) y el 95 % del sarampión son aproximados y varían según la población. La protección de grupo baja el riesgo, no lo vuelve cero.',
  };
})();
;
//#archivo js/tutor-icf-cn-cts-2.js
// Clase con tutor de icf-cn-cts-2 (recursos renovables, kWh, CO₂ en toneladas, efecto invernadero, residuos, huella de una casa y
// costo-beneficio). Las predicciones salen del recibo de la luz, el bus y la basura del colegio; los errores son las ideas previas
// típicas: «el efecto invernadero es puro daño», «el hueco de ozono calienta la Tierra», «kW y kWh son lo mismo», «renovable es gratis».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-cts-2'] = {
    saludo: 'Hoy vas a leer el recibo de la luz, contar el CO₂ de una casa y pesar en una balanza lo bueno y lo malo de una tecnología. Yo pregunto, tú pruebas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('En una hidroeléctrica, ¿qué hace que se produzca la electricidad?', [
        no('El agua tiene electricidad guardada', 'El agua del río no te da corriente al tocarla. Algo tiene que moverse para que aparezca.'),
        si('El agua cae y hace girar una turbina'),
        no('Se quema el agua', 'El agua no arde. Piensa en la fuerza con que baja desde la represa.'),
      ]),
      1: { antes: [{ solo: 'cero', di: 'Del aire, el carbono pasa a los seres vivos cuando las plantas hacen fotosíntesis. Ese es el único lugar que lo saca del aire.' }] },
      3: q('¿Por qué el petróleo es un recurso no renovable?', [
        no('Porque contamina', 'Contaminar es otro problema. Lo que decide si es renovable es cuánto tarda en volver a formarse.'),
        si('Porque tardó millones de años en formarse'),
        no('Porque es caro', 'El precio sube y baja. La pregunta es si la naturaleza lo repone a tiempo.'),
      ]),
      4: { pistas: ['Si crecen 40 al año, ¿cuántos puedes talar sin bajar de 500?'] },
      5: q('Los paneles solares no echan humo. ¿Tienen algún costo para el ambiente?', [
        no('Ninguno: son limpios', 'No echan humo al funcionar, pero algo hay que hacer para fabricarlos y guardar la energía de noche.'),
        si('Sí: fabricarlos y sus baterías exigen minerales'),
        no('Sí: sueltan gases al calentarse', 'Un panel no quema nada. Mira más bien de dónde salen sus materiales.'),
      ], 'Toda fuente tiene ventajas y costos.'),
      7: {
        antes: [{ elige: 'Una plancha de 1 000 W funciona 2 horas. ¿Cuánta energía gasta?', opciones: [
          no('1 000 W', 'Eso es qué tan rápido gasta, no cuánto gastó. Falta tener en cuenta las horas.'),
          si('2 kWh'),
          no('0.5 kWh', 'Dividir diría que más tiempo prendida gasta menos. ¿Cuadra eso con el recibo?'),
        ], bien: 'Potencia por tiempo. Mira.' }],
        despues: [{ vamos: 7, otra: 'Los kW son como la velocidad de un carro y los kWh como los kilómetros recorridos: el recibo cobra el recorrido, no la velocidad.' }],
      },
      8: { pistas: ['En 30 días tiene que gastar 12 kWh: ¿cuánto por día?', 'A 0.1 kW, ¿cuántas horas dan esos kWh de cada día?'] },
      9: q('Un bus suelta 4 500 kg de CO₂. ¿Cuántas toneladas son?', [
        no('4 500 toneladas', 'Una tonelada son 1 000 kg. ¿Puede haber más toneladas que kilos?'),
        si('4.5 toneladas'),
        no('45 toneladas', 'Corriste la coma de más. ¿Cuántos grupos de mil caben en 4 500?'),
      ]),
      10: { antes: [{ solo: 'cero', di: 'Cada bloque es una tonelada, 1 000 kg. Mira cuántos miles hay en 7 500 y qué parte de bloque sobra.' }] },
      11: {
        antes: [{ elige: 'Sin gases de efecto invernadero, ¿cómo estaría la Tierra?', opciones: [
          no('Más fresca y mejor', 'Esos gases guardan parte del calor del suelo. Sin ellos, ¿cuánto calor se quedaría?'),
          si('Helada'),
          no('Igual', 'Si no hicieran nada, nadie hablaría de ellos. ¿Qué hacen con el calor que devuelve el suelo?'),
        ], bien: 'El problema no es que exista. Mira.' }],
        despues: [{ vamos: 11, otra: 'Es como una cobija: una te abriga bien en la noche; cinco cobijas encima te hacen sudar. El problema es echarle cobijas de más.' }],
      },
      12: { pistas: ['¿Cuántos tramos de 10 km hay en 150 km?'] },
      13: q('En una gráfica de barras, las líneas van de 40 en 40. Una barra queda justo en la mitad entre 80 y 120. ¿Cuánto vale?', [
        no('90', 'La mitad de un tramo de 40 no es 10. ¿Cuánto es la mitad de 40?'),
        si('100'),
        no('80', 'Eso sería si la barra llegara a la línea de abajo. Está en la mitad.'),
      ]),
      14: { pistas: ['175 queda entre 150 y 200.'] },
      15: q('¿Qué ayuda más al ambiente con las bolsas plásticas?', [
        no('Reciclarlas', 'Reciclar ayuda, pero también gasta energía y agua. ¿Hay algo que evite la bolsa desde antes?'),
        si('No pedirlas: llevar tu propia bolsa'),
        no('Quemarlas', 'Quemarlas suelta humo y gases. Eso empeora las cosas.'),
      ]),
      16: { pistas: ['Reducir es que el residuo ni siquiera aparezca.'] },
      17: q('Una cáscara de plátano, ¿a dónde va?', [
        no('Al reciclaje con el plástico', 'El reciclaje es para materiales que se funden o se rehacen. La cáscara viene de un ser vivo.'),
        si('Al compost'),
        no('Con las pilas', 'Las pilas van aparte por sus sustancias peligrosas. Una cáscara no tiene eso.'),
      ]),
      19: q('Con la tabla de emisiones por kWh, ¿qué fuente sale en cero si se cuenta su fabricación?', [
        no('La solar', 'No echa humo al funcionar, pero fabricar los paneles sí suelta gases. ¿Queda en cero?'),
        no('La represa', 'Suelta poco gas, pero inunda tierra y su construcción gasta cemento.'),
        si('Ninguna'),
      ], 'Por eso «nada» es una trampa.'),
      20: { antes: [{ solo: 'cero', di: 'kWh por gramos de cada kWh da gramos. Para pasar a kilos, divide entre 1 000.' }] },
      21: {
        antes: [{ elige: 'Una casa con bombillos LED, un televisor y una ducha eléctrica de 20 minutos al día. ¿Qué gasta más kWh al mes?', opciones: [
          no('Los bombillos: están prendidos más horas', 'Muchas horas, pero de muy poca potencia. Multiplica potencia por horas antes de decidir.'),
          no('El televisor', 'Gasta más que los bombillos, pero hay un aparato de 3 000 W en la lista.'),
          si('La ducha, aunque se use poco'),
        ], bien: 'Mira la cuenta de cada uno.' }],
        despues: [{ vamos: 21, otra: 'Es como el gasto de un mes: un café diario parece poco, pero un almuerzo caro a la semana puede pesar más. Cuenta precio por veces.' }],
      },
      22: { pistas: ['Busca el aparato que más kWh gasta: ahí un pequeño cambio rinde más.', 'Hay que bajar 30 kWh al mes: prueba primero con el aparato más gastón y mira cuánto baja.'] },
      23: q('Un bus eléctrico no echa humo en la calle. Para decidir si conviene, ¿qué haces?', [
        no('Comprarlo: es eléctrico', 'Mirar solo lo bueno es mirar una columna. ¿Cuánto cuesta y qué pide su batería?'),
        si('Poner beneficios y costos en una balanza'),
        no('Descartarlo: es caro', 'Mirar solo lo malo también es mirar una columna. ¿Qué se gana con él?'),
      ]),
      24: { antes: [{ solo: 'cero', di: 'Beneficio es lo que se gana; costo, lo que se paga en plata o ambiente; corrección, lo que se hace después para bajar un costo.' }] },
      25: q('¿Qué tiene que ver el hueco de la capa de ozono con el calentamiento global?', [
        no('Es su causa principal', 'El ozono filtra los rayos ultravioleta, los que queman la piel. ¿Eso es lo mismo que guardar calor?'),
        si('Muy poco: es otro problema'),
        no('Por el hueco entra el calor', 'El calor lo guardan otros gases. El hueco deja pasar más ultravioleta, no más calor.'),
      ], 'Esa y otras dos confusiones.'),
      27: q('Se construye una represa y se inunda un bosque. ¿Cuál es la consecuencia más directa?', [
        no('El río desaparece', 'El río sigue: solo se represa. Busca lo que pasa de inmediato.'),
        no('Se acaba el oxígeno del planeta', 'Eso es exagerado y lejano. ¿Qué le pasa al bosque mismo?'),
        si('El bosque queda bajo el agua y se pierde'),
      ]),
      28: { pistas: ['Reducir es que la botella ni siquiera llegue al colegio.'] },
    },
    final: { elige: 'Para cerrar: tu familia quiere bajar la huella de carbono de la casa. ¿Qué tiene más efecto?', opciones: [
      no('Desconectar los bombillos LED', 'Gastan muy poquitos kWh. Busca el aparato de mayor potencia por horas.'),
      si('Acortar la ducha eléctrica'),
      no('Apagar el televisor un día al mes', 'Un día al mes es muy poco tiempo. Piensa en lo que gasta más cada día.'),
    ], bien: 'Potencia por horas, la fuente que la produce y la balanza de costos: ya decides con datos.' },
    nota: 'Las emisiones por kWh y por kilómetro van redondeadas. El «18 bajo cero» sin efecto invernadero es un promedio del planeta.',
  };
})();
;
//#archivo js/tutor-icf-cn-cts-3.js
// Clase con tutor de icf-cn-cts-3 (evidencia, placebo y grupo control, buen experimento, muestras, correlación y causa, azar y
// conflicto de interés). Las predicciones salen de anuncios, cadenas de WhatsApp y la playa; los errores son las ideas previas
// típicas: «a mí me sirvió, luego sirve», «si van juntos, uno causa al otro» y «9 de cada 10 es prueba suficiente».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-cts-3'] = {
    saludo: 'Hoy vas a aprender a no tragarte cualquier dato: qué es una prueba de verdad, para qué sirve un placebo y por qué ir juntos no es lo mismo que causar.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Tu vecina dice: «ese jarabe a mí me curó la tos». ¿Eso prueba que el jarabe sirve?', [
        no('Sí: ella lo vivió', 'Ella puede decir la verdad, pero la tos también se quita sola. ¿Cómo sabrías qué la curó?'),
        si('No: es un caso suelto, sin comparar'),
        no('Sí, si lo dicen muchas personas', 'Mil casos sin compararse con nadie siguen sin decir qué habría pasado sin el jarabe.'),
      ], 'Una evidencia es otra cosa. Mira.'),
      1: { antes: [{ solo: 'cero', di: 'Saca el riesgo de A por cada cien; la mitad de eso es el de B. Luego busca cuántos casos dan ese riesgo en 200 personas.' }] },
      3: q('¿Cuál de estas frases se puede poner a prueba midiendo?', [
        no('«El reguetón es la mejor música»', 'Eso es un gusto: no hay aparato que mida «lo mejor». Busca una que se pueda contar.'),
        si('«Dormir poco baja las notas»'),
        no('«Es injusto cobrar por el agua»', 'Eso es un juicio de valor. Se puede discutir, pero no se mide con una regla.'),
      ], 'Y no toda prueba pesa igual.'),
      4: { pistas: ['¿Hay números que alguien midió y comparó?'] },
      5: q('Un anuncio muestra a cinco personas felices que bajaron de peso con un té. ¿Qué falla?', [
        no('Nada: se ven los resultados', 'Solo se muestran los casos que salieron bien. ¿Y los que no bajaron?'),
        si('Se escogieron solo los casos buenos y no se comparó'),
        no('Que son pocas personas, nada más', 'Aun con cincuenta, si nadie las compara con quien no tomó el té, faltaría algo.'),
      ]),
      6: { pistas: ['La más sólida compara dos grupos.'] },
      7: {
        antes: [{ elige: 'Con un remedio mejoran 70 de 100; con placebo, 45 de 100. ¿Cuánto aporta de verdad el remedio?', opciones: [
          no('70 puntos', 'Muchos de esos 70 habrían mejorado igual. ¿Cuántos mejoraron sin medicina?'),
          si('25 puntos'),
          no('115 puntos', 'Sumar los dos grupos no tiene sentido: son personas distintas comparadas.'),
        ], bien: 'Mira qué muestra el grupo control.' }],
        despues: [{ vamos: 7, otra: 'Es como pesar una fruta en una canasta: primero pesas la canasta vacía y la restas. El placebo es la canasta.' }],
      },
      8: { pistas: ['¿Qué número, restado de 64, deja 12?'] },
      9: q('En un experimento, ¿por qué se reparten las personas al azar?', [
        no('Para que sea más rápido', 'Repartir al azar no ahorra tiempo. Piensa en qué pasaría si escogieras tú a quién le das el remedio.'),
        si('Para que los grupos queden parecidos'),
        no('Para que nadie sepa nada', 'Que nadie sepa es otra regla, el doble ciego. El azar resuelve otro problema.'),
      ]),
      10: { antes: [{ solo: 'cero', di: 'Tres reglas: repartir al azar, comparar con un control y que ni el paciente ni quien mide sepa quién recibió qué.' }] },
      11: {
        antes: [{ elige: 'Quieres saber cuánta gente del pueblo hace ejercicio. Preguntas a la salida del gimnasio. ¿Qué pasa?', opciones: [
          no('Sale bien: es gente del pueblo', 'Son del pueblo, sí, pero solo un tipo de gente. ¿A quién dejaste por fuera?'),
          si('Sale mucho más alto de lo real'),
          no('Sale más bajo de lo real', 'A la salida del gimnasio, ¿qué tipo de persona te encuentras casi siempre?'),
        ], bien: 'Eso se llama muestra sesgada.' }],
        despues: [{ vamos: 11, otra: 'Es como probar si la sopa quedó salada: revuelves y pruebas una cucharada. Si solo pruebas de arriba, donde cayó la sal, te engañas.' }],
      },
      12: { pistas: ['Primero arregla cómo se escogen: al azar.', 'Con pocas personas manda la suerte: sube cuántos.'] },
      13: q('¿Cuál pregunta puede responder la ciencia sola, midiendo?', [
        no('¿Vale la pena gastar en una vacuna?', 'Medir dice cuánto sirve, pero «vale la pena» también pesa lo que la gente valora.'),
        si('¿Cuántos se enferman con y sin vacuna?'),
        no('¿Es justo obligar a vacunarse?', 'Eso mezcla datos con valores: la sociedad decide, con los datos en la mano.'),
      ]),
      15: q('En una playa, los días que se venden más helados hay más quemaduras de sol. ¿Qué concluyes?', [
        no('Los helados causan quemaduras', 'Un helado no le hace nada a la piel. ¿Qué podría traer las dos cosas a la vez?'),
        si('Hay algo detrás de las dos: el sol'),
        no('Las quemaduras hacen que la gente compre helados', 'La flecha al revés tampoco está probada. Busca una tercera cosa.'),
      ]),
      16: { pistas: ['Puede haber algo detrás de los libros y de las notas, como el estudio de los papás.'] },
      17: q('Entre niños de primaria, los de pie más grande leen mejor. ¿Por qué?', [
        no('El pie grande ayuda a leer', 'Pensemos en un niño de 6 años y otro de 10. ¿En qué más se diferencian?'),
        si('Los mayores tienen pie más grande y más práctica'),
        no('Es un error de medición', 'El dato es real. Lo que falla es la conclusión, no la medida.'),
      ]),
      18: { antes: [{ solo: 'cero', di: 'Prohibir los helados no cambia el sol. Busca en los mandos lo que de verdad causa las quemaduras.' }] },
      19: {
        antes: [{ elige: 'Con un remedio mejoran 11 de 20; con placebo, 10 de 20. ¿El remedio sirve?', opciones: [
          no('Sí: 5 puntos más', 'Esos 5 puntos son una sola persona. ¿Eso no puede pasar por pura suerte?'),
          si('No se sabe: puede ser azar'),
          no('No: el placebo es igual de bueno', 'Tampoco se puede decir eso con tan pocos. Falta un dato.'),
        ], bien: 'El tamaño del grupo ayuda a decidir.' }],
        despues: [{ vamos: 19, otra: 'Lanza 10 monedas y puede salir 6 caras sin trampa. Lanza 2 000 y que salgan 1 100 caras ya huele a moneda cargada.' }],
      },
      20: { pistas: ['Saca el riesgo de A por cada cien.', 'Ese mismo riesgo, en 200 personas, ¿cuántos casos da?'] },
      21: q('Un estudio dice que una bebida mejora la memoria, y lo pagó la marca. ¿Qué haces?', [
        no('Descartarlo: seguro es falso', 'Que lo pagara la marca no lo vuelve falso. Obliga a mirarlo con más cuidado.'),
        no('Creerlo: es un estudio', 'Un estudio solo, pagado por quien gana, no cierra el tema. ¿Qué más pedirías?'),
        si('Mirarlo con cuidado y buscar si otros lo repitieron'),
      ]),
      22: { pistas: ['¿Quién mide gana algo si sale de cierta manera?'] },
      23: q('Una cadena dice: «a mi tío le funcionó, así que funciona». ¿Cuál es la trampa?', [
        no('Que el tío miente', 'Puede decir la verdad. El problema está en sacar una regla de un solo caso.'),
        si('Tomar un caso suelto como prueba'),
        no('Ninguna: un caso real es prueba', 'Un caso no dice qué les pasó a los demás ni qué habría pasado sin eso.'),
      ], 'Esa y otras dos trampas.'),
      25: q('«9 de cada 10 dentistas recomiendan la crema X». ¿Qué haría falta para confiar?', [
        no('Nada: los dentistas saben', 'Que sean expertos no dice cuántos eran ni cómo se escogieron. ¿Fueron 10 en total?'),
        si('Saber cuántos se encuestaron y quién pagó'),
        no('Saber si la crema es la más cara', 'El precio no dice si funciona ni si la encuesta fue limpia.'),
      ]),
      26: { pistas: ['Busca la que se responde con un conteo y una comparación.'] },
    },
    final: { elige: 'Para cerrar: un video dice que un batido «quema grasa» y muestra a 3 personas que bajaron de peso. ¿Qué pides antes de creer?', opciones: [
      no('Más videos de gente feliz', 'Más testimonios sin comparar siguen subiendo poco en la escalera. ¿Contra quién se comparan?'),
      si('Un experimento con grupo control, al azar y con muchos casos'),
      no('Que lo recomiende alguien famoso', 'La fama no es evidencia. Lo que pesa es una comparación bien hecha.'),
    ], bien: 'Comparar, escoger al azar, contar suficientes y preguntar quién paga: así se lee la evidencia.' },
    nota: 'El ejemplo del pie y la lectura es un caso clásico de causa común. En estudios reales, para decidir si algo es azar se usan pruebas estadísticas que aquí no se calculan.',
  };
})();
;
//#archivo js/tutor-icf-cn-ecosistemas-1.js
// Clase con tutor de icf-cn-ecosistemas-1 (niveles de organización, cadenas y redes tróficas, la regla del 10 %,
// bioacumulación). Cada explicación arranca con una predicción de la vida diaria (la charca, el potrero, el río).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-ecosistemas-1'] = {
    saludo: 'Hoy vas a entender por qué hay muchísimo pasto y muy pocas águilas, y a dónde se va la energía de la comida. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8] },
    pasos: {
      0: q('En una charca hay muchas ranas de la misma clase. ¿Cómo se llama ese grupo de ranas?', [
        no('Un ecosistema', 'Un ecosistema incluye también el agua, la luz y las otras especies. ¿Solo hay ranas en la charca?'),
        si('Una población'),
        no('Una comunidad', 'Comunidad suena a muchos, pero junta a ranas, peces, garzas y matas. Aquí hablamos de una sola clase.'),
      ], 'Mira cómo cada palabra encierra a la anterior.'),
      3: q('En un potrero hay una vaca, el pasto, la lluvia y el sol. ¿Cuáles de esos están vivos?', [
        no('Todos, porque el sol y la lluvia hacen crecer', 'Ayudar a que algo viva no es estar vivo. ¿La lluvia nace, crece y muere?'),
        si('La vaca y el pasto'),
        no('Solo la vaca', 'El pasto no se mueve, pero ¿crece, se reproduce y se seca? Eso también es estar vivo.'),
      ], 'Esa diferencia tiene un nombre técnico. Mira.'),
      5: q('Una mata fabrica azúcar con la luz. Cuando una oruga se la come y se mueve, ¿qué pasa con esa energía al final?', [
        no('Se queda para siempre en la oruga', 'Tu cuerpo se calienta al hacer ejercicio. ¿De dónde sale ese calor?'),
        si('Buena parte sale como calor'),
        no('Vuelve a la planta por el suelo', 'Lo que vuelve al suelo es materia, como el abono. La energía, ¿se puede volver a usar como luz?'),
      ], 'Recuerda cómo entra y cómo sale.'),
      7: q('Las plantas no comen a nadie. ¿De dónde sacan la energía para vivir?', [
        no('Del suelo, por las raíces', 'Del suelo toman agua y minerales, que no traen energía. Una mata en un cuarto oscuro, ¿crece?'),
        si('De la luz del Sol'),
        no('Del agua que absorben', 'El agua es una materia prima, no combustible. ¿Qué le falta a una mata regada pero sin luz?'),
      ], 'Con eso ya sabes quién fabrica la comida. Mira los tres papeles.'),
      9: q('Pasto → saltamontes → sapo. ¿Qué quiere decir la flecha entre el saltamontes y el sapo?', [
        no('Que el saltamontes ataca al sapo', 'Un saltamontes no caza sapos. La flecha no es una lanza: ¿qué viaja del uno al otro?'),
        si('Que el sapo se come al saltamontes'),
        no('Que los dos comen lo mismo', 'Si comieran lo mismo, las flechas saldrían del pasto hacia cada uno. Mira de dónde sale esta.'),
      ], 'La flecha sigue el camino de la comida.'),
      10: { antes: [{ solo: 'cero', di: 'Empieza siempre por quien usa la luz: ese es el productor. Luego cuenta: el que se lo come es primario, y el siguiente, secundario.' }] },
      11: q('Algas → bocachico → bagre. ¿Qué nivel ocupa el bagre?', [
        no('Consumidor primario', 'Primario es quien come productores. ¿El bagre come algas o come peces que comieron algas?'),
        si('Consumidor secundario'),
        no('Productor', 'Productor es quien fabrica su comida con luz. ¿El bagre hace eso?'),
      ], 'Cuenta las flechas desde el productor.'),
      13: {
        antes: [{ elige: 'Las plantas de un potrero guardan 20 000 unidades de energía. ¿Cuánto crees que pasa a los animales que se las comen?', opciones: [
          no('Las 20 000 completas', 'Si pasara todo, arriba habría tanta energía como abajo. ¿Hay tantas águilas como matas de pasto?'),
          no('La mitad, 10 000', 'Es menos de lo que imaginas: los animales gastan muchísimo en vivir. Piensa en una porción mucho más chica.'),
          si('Cerca de 2 000'),
        ], bien: 'Míralo nivel por nivel.' }],
        despues: [{ vamos: 13, otra: 'Es como pasar agua con las manos de persona a persona en una fila: en cada mano se riega casi toda, y al final llegan unas gotas.' }],
      },
      14: { pistas: ['Quitar un cero es dividir entre 10.', 'Hazlo dos veces seguidas: una para cada paso.'] },
      17: {
        antes: [{ elige: 'Un grillo come 100 kJ de pasto. ¿A dónde se va la mayor parte de esa energía?', opciones: [
          no('Se vuelve carne nueva del grillo', 'Si casi todo fuera carne, el grillo crecería como un globo con cada comida. ¿Qué hace todo el día?'),
          si('Sale como calor al vivir y moverse'),
          no('Se la pasa entera a la rana', 'La rana solo se come lo que quedó en el cuerpo del grillo. ¿Qué gastó él antes?'),
        ], bien: 'Sigue los 100 kJ en la figura.' }],
        despues: [{ vamos: 17, otra: 'Piensa en tu sueldo: la mayor parte se va en gastos del mes, otra parte se pierde, y solo un poquito queda ahorrado. Eso ahorrado es lo que hereda el siguiente.' }],
      },
      18: { pistas: ['Lo que comió tiene que repartirse completo entre las tres partes.', 'Resta del total lo que se fue como calor y lo que botó.'] },
      19: q('El carbono de una hoja seca y la energía de su azúcar, ¿se portan igual en la cadena?', [
        no('Sí, los dos se pierden como calor', 'El carbono es materia: no se convierte en calor y desaparece. ¿Qué hacen los hongos con la hoja seca?'),
        no('Sí, los dos dan vueltas sin parar', 'El calor que sale de un animal no vuelve a ser luz para la planta. Una de las dos no regresa.'),
        si('No: la materia vuelve y la energía se va'),
      ], 'Mira el camino de cada una.'),
      21: q('Pasto → saltamontes → sapo → culebra. Una enfermedad acaba con los sapos. ¿Qué pasa con los saltamontes?', [
        no('Bajan, porque la cadena se daña', 'Piensa en quién se los comía. Si ese cazador desaparece, ¿hay más o menos saltamontes?'),
        si('Aumentan'),
        no('No cambian: no les tocaron nada', 'No les tocaron a ellos, pero sí a quien los comía. En una cadena todo está amarrado.'),
      ], 'Mira cómo se mueve toda la fila.'),
      23: q('Un ratón come pasto y también come grillos. ¿Cuántos niveles de la cadena ocupa?', [
        no('Uno solo: cada animal tiene su nivel', 'El nivel depende de lo que come. ¿Comer pasto y comer grillos lo pone en el mismo escalón?'),
        si('Dos'),
        no('Ninguno: rompe la cadena', 'No rompe nada: solo cruza cadenas. Piensa en qué escalón queda con cada comida.'),
      ], 'Cuando se cruzan las cadenas, sale una red.'),
      24: { antes: [{ solo: 'cero', di: 'Mira cada comida por separado: ¿el pasto es productor o consumidor? ¿Y el grillo? El ratón queda un escalón arriba de cada una.' }] },
      25: { pistas: ['Busca quién se come a los grillos.', 'Ese cazador también es comida de la culebra, pero no del gavilán.'] },
      27: {
        antes: [{ elige: 'Un hato pasa de 20 a 30 venados y otro de 60 a 75. ¿Cuál creció más en porcentaje?', opciones: [
          no('El de 60 a 75, porque subió 15', 'Subir 15 es más cantidad, sí. Pero 15 frente a 60, ¿es mucho o poco comparado con 10 frente a 20?'),
          si('El de 20 a 30'),
          no('Crecieron igual: los dos subieron', 'Los dos subieron, pero no lo mismo comparado con lo que tenían. Mira qué fracción de lo inicial subió cada uno.'),
        ], bien: 'Haz la cuenta con la figura.' }],
        despues: [{ vamos: 27, otra: 'Si tienes 2 000 pesos y te regalan 1 000, creciste mucho; si tienes un millón y te regalan 1 000, casi nada. Lo que importa es con cuánto empezaste.' }],
      },
      28: { pistas: ['El 25 % es la cuarta parte.', 'Calcula la cuarta parte de lo que había al empezar y súmasela.'] },
      29: q('Con el mismo terreno, ¿qué alimenta a más personas: sembrar papa o criar cerdos con esa papa?', [
        no('Los cerdos: la carne alimenta más', 'La carne llena, pero el cerdo gastó casi toda la energía de la papa en vivir. ¿Cuánta llega a ti?'),
        si('Comer la papa directamente'),
        no('Da igual: la energía es la misma', 'Recuerda la regla de cada paso. ¿Cuántos pasos hay en cada camino hasta ti?'),
      ], 'Mira cómo cambia de nivel la misma persona.'),
      31: q('El mercurio de la minería llega al río. ¿Dónde crees que habrá más mercurio en cada kilo?', [
        no('En las algas, porque están en el agua', 'Las algas toman un poquito. Pero una sardina come miles de algas: ¿con cuánto se queda?'),
        no('Igual en todos: está en el mismo río', 'Cada uno come a muchos del nivel de abajo. ¿Qué pasa si el mercurio no se bota del cuerpo?'),
        si('En el águila que come peces'),
      ], 'La energía se pierde, pero esta sustancia no. Mira.'),
      32: { antes: [{ solo: 'cero', di: 'Aquí sube al revés que la energía: en cada nivel la sustancia se multiplica en vez de dividirse.' }] },
      34: q('Los productores guardan 4 000 kJ. ¿Cuánto le llega al consumidor terciario?', [
        no('400 kJ', 'Esa es la parte del primero. Al terciario hay que llegar dando más pasos.'),
        no('40 kJ', 'Ese es el secundario. Cuenta otra vez cuántos pasos hay hasta el terciario.'),
        si('4 kJ'),
      ], 'Tres pasos, tres divisiones. Mira.'),
      35: { pistas: ['Cada casilla es la anterior dividida entre 10.'] },
      36: q('¿Por qué casi no hay águilas y en cambio hay muchísimo pasto?', [
        no('Porque las águilas se cazan entre ellas', 'Aun sin cazarse, serían pocas. Piensa en cuánta energía alcanza a llegar hasta arriba.'),
        si('Porque arriba llega muy poca energía'),
        no('Porque el pasto se reproduce más rápido', 'Es cierto que crece rápido, pero eso no explica por qué arriba alcanza para tan pocos. Recuerda la décima parte.'),
      ], 'Es un error muy repetido. Mira.'),
      37: q('En «grillo → rana», ¿hacia dónde va la energía?', [
        no('De la rana al grillo', 'La rana no le da nada al grillo. ¿Quién termina con la comida en la barriga?'),
        si('Del grillo a la rana'),
        no('Va y vuelve entre los dos', 'Al comer, la energía pasa en un solo sentido. ¿El grillo recupera algo?'),
      ], 'Léela como «es comido por».'),
      39: q('Pasto → grillo → rana → garza. Una fumigación mata casi todos los grillos. ¿Qué pasa primero?', [
        no('Las ranas aumentan', 'Los grillos eran la comida de las ranas. Sin comida, ¿una población crece?'),
        no('El pasto se acaba', 'Sin grillos, ¿quién se está comiendo el pasto ahora?'),
        si('Las ranas pierden su comida y bajan'),
        no('La garza aumenta', 'La garza está dos eslabones lejos. Busca primero el efecto directo, junto a los grillos.'),
      ], 'Mira cómo se descartan las demás.'),
      40: { pistas: ['Cuenta los pasos desde el fitoplancton hasta los secundarios.', 'Son dos pasos: divide entre 10 dos veces.'] },
      41: { antes: [{ solo: 'cero', di: 'Aquí vas al revés: de arriba hacia abajo. Si arriba llega la décima parte, abajo había diez veces más.' }] },
    },
    final: { elige: 'Para cerrar: en un lago, los peces grandes tienen mucho mercurio y son pocos. ¿Qué explica las dos cosas?', opciones: [
      no('Que los peces grandes viven más años', 'Vivir más ayuda a juntar, pero no explica por qué son pocos. Piensa en su lugar en la cadena.'),
      si('Que están arriba de la cadena: llega poca energía y el mercurio se concentra'),
      no('Que el mercurio los mata y por eso son pocos', 'Aun sin mercurio serían pocos. ¿Qué pasa con la energía en cada paso?'),
    ], bien: 'Energía que se pierde, materia que circula y lo que no se degrada se acumula: ya lees un ecosistema.' },
    nota: 'El 10 % por nivel es un promedio: en la realidad varía entre más o menos 5 % y 20 %. Las cadenas de las figuras son simplificadas.',
  };
})();
;
//#archivo js/tutor-icf-cn-ecosistemas-2.js
// Clase con tutor de icf-cn-ecosistemas-2 (la materia circula: ciclos del agua, el carbono y el nitrógeno, eutrofización y
// prueba justa). Las preguntas parten de ideas previas reales: «la planta come tierra», «lo podrido desaparece».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-ecosistemas-2'] = {
    saludo: 'Hoy vas a seguir a los átomos: de dónde salen, a dónde van y por qué nunca se acaban. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Te comes una arepa. ¿Qué pasa con los átomos de la arepa?', [
        no('Se gastan y desaparecen', 'Si los átomos se gastaran, ¿de qué estaría hecho tu cuerpo, que creció comiendo?'),
        si('Siguen existiendo: cambian de lugar'),
        no('Se convierten en energía pura', 'La energía sale del azúcar, pero los átomos que la formaban, ¿a dónde van al respirar?'),
      ], 'Mira de qué estamos hechos.'),
      3: q('Un charco se seca al sol de la tarde. ¿Qué pasó con esa agua?', [
        no('Se acabó: dejó de existir', 'Piensa en la ropa que se seca en la cuerda: el agua no se destruye, ¿a dónde se fue?'),
        no('Se la tragó el suelo', 'Pasa también en un piso de cemento, que no traga nada. ¿Hacia dónde se fue?'),
        si('Subió al aire como vapor'),
      ], 'Sigue la vuelta completa del agua.'),
      5: q('¿Un árbol suelta agua al aire?', [
        no('No, solo la toma por la raíz', 'Si solo tomara, ¿a dónde iría toda el agua que sube por el tronco cada día?'),
        si('Sí, por las hojas, como vapor'),
        no('Solo cuando llueve encima', 'Bajo una carpa de plástico sobre una rama, aun sin lluvia, se forman gotas. ¿De dónde salen?'),
      ], 'Y eso tiene que ver con la lluvia. Mira.'),
      6: { antes: [{ solo: 'cero', di: 'Recuerda: cada árbol soltaba mucha agua como vapor por sus hojas. Piensa qué pasa con ese aporte si quedan solo matas cortas.' }] },
      7: q('El CO₂ del aire, ¿cómo entra a los seres vivos?', [
        no('Por la respiración de los animales', 'Al respirar, los animales sueltan ese gas, no lo guardan. ¿Quién lo usa para fabricar algo?'),
        si('Por la fotosíntesis de las plantas'),
        no('Por la lluvia que lo baja al suelo', 'La lluvia lleva agua, no fabrica nada con ese gas. ¿Qué proceso lo vuelve azúcar?'),
      ], 'Mira cómo va y vuelve.'),
      9: q('¿Las plantas respiran?', [
        no('No: las plantas hacen fotosíntesis en vez de respirar', 'Las células de la raíz están a oscuras y aun así viven. ¿De dónde sacan energía?'),
        no('Solo de noche', 'De día también gastan energía para vivir. ¿Por qué se detendría eso con la luz?'),
        si('Sí, siempre, como todo ser vivo'),
      ], 'Ponlos frente a frente.'),
      11: q('Un átomo de carbono está en el aire. ¿Cuál es la única forma de que entre a un ser vivo?', [
        no('Que un animal lo respire', 'El animal inhala oxígeno y suelta ese gas: no lo guarda en su cuerpo. ¿Quién sí lo atrapa?'),
        si('Que una planta lo use en la fotosíntesis'),
        no('Que caiga al suelo con la lluvia', 'Del suelo vuelve al aire, pero esa no es la puerta para entrar a lo vivo. ¿Quién fabrica con él?'),
      ], 'Síguelo en su viaje.'),
      12: { pistas: ['Mira qué flechas salen del aire.', 'Solo un ser lo atrapa directo desde ahí, con luz.'] },
      14: {
        antes: [{ elige: 'Se quema un bosque viejo. ¿Qué pasa con el carbono que guardaba en su madera?', opciones: [
          no('Se destruye con el fuego', 'El fuego cambia las cosas de forma, pero los átomos no desaparecen. ¿Qué sale del fuego?'),
          si('Vuelve al aire en muy poco tiempo'),
          no('Se queda en la ceniza', 'La ceniza pesa muchísimo menos que el bosque. ¿Dónde está el resto?'),
        ], bien: 'Mira dónde se guarda y qué tan rápido sale.' }],
        despues: [{ vamos: 14, otra: 'Es como una alcancía: el bosque ahorró moneda a moneda durante años, y quemarlo es romperla y gastar todo en una tarde.' }],
      },
      16: q('El aire tiene muchísimo nitrógeno. ¿Puede una mata tomarlo directo de ahí?', [
        no('Sí, por las hojas, como el CO₂', 'Con el CO₂ sí funciona. Pero entonces ninguna mata necesitaría abono con nitrógeno, ¿no?'),
        si('No, necesita ayuda de bacterias'),
        no('Sí, por la raíz, del aire del suelo', 'Rodeada de nitrógeno y aun así le falta. Algo tiene que convertirlo antes.'),
      ], 'Mira quién hace el trabajo.'),
      18: q('En las raíces del fríjol hay bolitas. ¿Qué crees que son?', [
        no('Una enfermedad de la raíz', 'Si fuera una plaga, la mata sufriría. Pero las que tienen bolitas crecen mejor. ¿Por qué?'),
        no('Reservas de agua de la planta', 'El agua no se guarda así en la raíz. Lo que hay adentro está vivo y trabaja.'),
        si('Casas de bacterias que le ayudan'),
      ], 'Mira lo que pasa adentro.'),
      20: {
        antes: [{ elige: 'Al río le llega mucho abono de los cultivos. ¿Qué crees que les pasa a los peces?', opciones: [
          no('Crecen más, porque hay más alimento', 'El abono alimenta a las algas, no a los peces. ¿Qué pasa cuando las algas se disparan y mueren?'),
          si('Mueren porque les falta oxígeno'),
          no('Mueren envenenados por el abono', 'El abono en esa cantidad no los envenena. Sigue la cadena: algas, descomposición y… ¿qué se gasta?'),
        ], bien: 'Mira la cadena completa.' }],
        despues: [{ vamos: 20, otra: 'Piensa en un cuarto cerrado lleno de gente: no es que la gente sea tóxica, es que todos gastan el mismo aire y al final falta.' }],
      },
      21: { pistas: ['Las algas no mataron a los peces de una vez: hubo pasos en medio.', 'Pregúntate qué gastan las bacterias cuando descomponen.'] },
      22: q('Una planta acuática a oscuras en un tubo con indicador. ¿Qué hace con el CO₂?', [
        no('Lo toma, porque es planta', 'Para tomarlo necesita fotosíntesis. ¿Hay luz en ese tubo?'),
        si('Lo suelta, porque solo respira'),
        no('Nada: a oscuras se detiene', 'Una planta a oscuras sigue viva. ¿Qué hace todo ser vivo, de día y de noche?'),
      ], 'Compara los tres tubos.'),
      23: { antes: [{ solo: 'cero', di: 'Recuerda el código: amarillo es mucho CO₂ y azul es poco. Primero decide si el caracol suelta o toma ese gas.' }] },
      24: q('Quieres saber si el compost hace crecer más una mata. ¿Qué tiene que cambiar entre las materas?', [
        no('Todo, para ver muchas diferencias', 'Si cambias abono, agua y luz a la vez, ¿cómo sabes cuál de ellos fue la causa?'),
        si('Solo el abono'),
        no('El abono y el agua, porque van juntos', 'Si la del compost recibe más agua, quizás creció por el agua. ¿Cómo lo separarías?'),
      ], 'Así se arma una prueba justa.'),
      25: { pistas: ['Mira cuánta agua recibieron las otras dos materas.'] },
      26: {
        antes: [{ elige: 'Una mata midió 80 cm y otra 100. ¿Cuánto más alta es la de 100, en porcentaje?', opciones: [
          no('20 %', 'Veinte es la diferencia en centímetros, no el porcentaje. ¿Veinte de cuántos?'),
          no('20 de 100, o sea un quinto', 'Dividiste entre la más alta. La comparación se hace contra la de referencia, la de 80.'),
          si('25 %'),
        ], bien: 'Hazlo despacio.' }],
        despues: [{ vamos: 26, otra: 'Es como una nota que sube de 80 a 100 puntos: la pregunta es qué parte de los 80 de antes ganaste.' }],
      },
      27: { pistas: ['50 % más es sumar la mitad.', 'Saca la mitad de la altura de A y agrégasela.'] },
      28: q('Un árbol pesa toneladas. ¿De dónde sacó casi toda esa masa?', [
        no('De la tierra donde está sembrado', 'Si fuera así, al pie de cada árbol grande habría un hueco enorme. ¿Lo hay?'),
        no('Del abono que le echaron', 'Los árboles del monte nadie los abona, y crecen igual. Algo más les da la materia.'),
        si('Del aire y del agua'),
      ], 'Hace siglos alguien lo midió. Mira.'),
      29: q('Una pila de compost pesa 25 kg y semanas después 16. ¿Qué pasó con los 9 kg?', [
        no('Se destruyeron al pudrirse', 'Recuerda: los átomos no desaparecen. ¿Qué hacen hongos y bacterias al comer?'),
        si('Salieron al aire como gas y vapor'),
        no('Se hundieron en el suelo', 'Aunque la pila esté sobre cemento, igual pierde peso. ¿Hacia dónde más puede ir?'),
      ], 'Sigue los kilos que faltan.'),
      30: { pistas: ['Lo que quedó más lo que salió debe dar lo del comienzo.'] },
      31: q('Para saber si la luz hace que una planta acuática tome CO₂, ¿qué par de tubos sirve?', [
        no('Planta a la luz y caracol a oscuras', 'Ahí cambian dos cosas a la vez: la luz y el ser vivo. ¿Cuál fue la causa?'),
        no('Un solo tubo con planta a la luz', 'Sin otro tubo, ¿con qué comparas el color?'),
        si('Misma planta, uno a la luz y otro a oscuras'),
      ], 'Mira cómo caen las demás.'),
      32: { antes: [{ solo: 'cero', di: 'Fíjate qué tienen de especial las raíces de la arveja. Ya lo viste con el fríjol.' }] },
    },
    final: { elige: 'Para cerrar: un tronco caído en la selva desaparece en unos años. ¿Qué pasó con su carbono?', opciones: [
      no('Se destruyó con el tiempo', 'Ya viste que la materia no se destruye. ¿Quién se alimentó del tronco?'),
      si('Los descomponedores lo devolvieron al aire y al suelo'),
      no('Se volvió energía y se fue como calor', 'La energía sí se va como calor, pero los átomos de carbono no. ¿Dónde quedan?'),
    ], bien: 'Agua, carbono y nitrógeno dan la vuelta: la materia circula y no se pierde.' },
    nota: 'El experimento del sauce es real y se simplificó. El indicador de los tubos es como el azul de bromotimol; los colores varían según el indicador.',
  };
})();
;
//#archivo js/tutor-icf-cn-ecosistemas-3.js
// Clase con tutor de icf-cn-ecosistemas-3 (relaciones entre especies, presa y depredador, capacidad de carga, invasoras).
// Las predicciones salen del parque, la finca y el río; los errores son ideas previas reales («todo el que vive encima es parásito»).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-ecosistemas-3'] = {
    saludo: 'Hoy vas a entender cómo se ayudan, se estorban y se comen las especies, y por qué ninguna población crece para siempre. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Un ave hace su nido en un árbol. Para entender esa relación, ¿qué conviene preguntar?', [
        no('Cuál de los dos es más grande', 'El tamaño no dice si se ayudan o se estorban. ¿Qué le cambia a cada uno vivir así?'),
        si('Qué gana o pierde cada uno'),
        no('Cuál llegó primero al lugar', 'El orden de llegada no cambia la relación. Piensa en lo que le pasa a cada uno.'),
      ], 'Mira cómo se anota.'),
      3: q('Todas las vacas de una finca, juntas, ¿qué forman?', [
        no('Una especie', 'La especie es el tipo de ser, esté donde esté. Aquí hablamos de las vacas de un lugar.'),
        si('Una población'),
        no('Una comunidad', 'La comunidad junta a vacas, pasto, garzas y todo lo vivo. ¿Aquí hay más de una clase?'),
      ], 'Tres palabras que el examen usa sin explicar.'),
      5: q('Las abejas toman néctar de las flores y les llevan el polen. ¿A quién le va mejor?', [
        no('Solo a la abeja: ella se lleva el néctar', 'La flor también necesita algo que ella sola no puede hacer. ¿Quién mueve su polen?'),
        no('Solo a la flor: le regalan el viaje del polen', 'La abeja no trabaja gratis. ¿Qué se lleva a cambio?'),
        si('A las dos'),
      ], 'Hay cinco combinaciones. Mira.'),
      7: {
        antes: [{ elige: 'La garrapata chupa sangre de una res. ¿Por qué casi nunca la mata?', opciones: [
          no('Porque es muy pequeña para hacerle daño', 'Sí le hace daño: le quita sangre. Piensa en qué le pasaría a la garrapata si la res muriera.'),
          si('Porque necesita a la res viva'),
          no('Porque la res se defiende', 'Una res no se quita las garrapatas sola. ¿A quién le conviene que siga viva?'),
        ], bien: 'Mira tres relaciones de cerca.' }],
        despues: [{ vamos: 7, otra: 'Piensa en un inquilino: si te ayuda con la casa, ganan los dos; si no molesta, te da igual; si no paga y se come tu mercado, pierdes tú.' }],
      },
      8: { antes: [{ solo: 'cero', di: 'Pregunta por separado: ¿qué gana la rémora? ¿Y al tiburón le quitan algo o no se entera?' }] },
      10: q('El gavilán caza de día y la lechuza de noche, pero comen los mismos ratones. ¿Les afecta convivir?', [
        no('No: nunca se encuentran', 'No se ven, pero el ratón que atrapa uno ya no lo come el otro. ¿Eso no les afecta?'),
        si('Sí, los dos pierden comida'),
        no('Sí, se ayudan a controlar los ratones', 'Los dos cazan, sí, pero entre más caza uno, menos le queda al otro.'),
      ], 'Competir no es pelear. Mira.'),
      12: q('Un año hay muchísimos conejos. ¿Qué crees que pasa con los zorros después?', [
        no('Bajan, porque los conejos los superan', 'Los conejos no atacan zorros. ¿Qué significan tantos conejos para quien se los come?'),
        si('Suben, un tiempo después'),
        no('No cambian', 'Con tanta comida, ¿crían igual que en un año de escasez?'),
      ], 'Mira el vaivén.'),
      14: {
        antes: [{ elige: 'En la gráfica, los ratones llegan a su punto más alto en el año 3. ¿Cuándo crees que llegan los gavilanes al suyo?', opciones: [
          no('También en el año 3', 'Los gavilanes necesitan tiempo para criar con esa comida. ¿Crecen al mismo tiempo?'),
          no('Antes, en el año 1', 'Sin muchos ratones todavía, ¿con qué comida subirían los gavilanes?'),
          si('Varios años después'),
        ], bien: 'Léela año por año.' }],
        despues: [{ vamos: 14, otra: 'Es como un restaurante nuevo y la clientela: primero hay comida de sobra, después llega la gente, se acaba la comida y la gente se va.' }],
      },
      15: { pistas: ['Mira la curva de los gavilanes, no la de los ratones.', 'Avanza año por año y busca el momento en que deja de subir.'] },
      17: q('Un bosque sostiene 3 monos por hectárea y tiene 20 hectáreas. ¿Cuántos monos puede mantener?', [
        no('23', 'Sumar mezcla monos con hectáreas. Si cada hectárea da para 3, ¿cuántos grupos de 3 hay?'),
        si('60'),
        no('Los que nazcan: no hay límite', 'Cada hectárea tiene comida para unos pocos. Con más monos, ¿alcanza?'),
      ], 'Mira qué pasa si se pasan.'),
      19: q('Sueltas 10 chigüiros en una sabana. ¿Cómo crees que crece la población con los años?', [
        no('Sube sin parar', 'El pasto y el agua del lugar no aumentan. ¿Qué pasa cuando ya no alcanzan para todos?'),
        si('Sube y luego se queda cerca de un tope'),
        no('Se queda siempre en 10', 'Si hay comida de sobra, nacen más de los que mueren. ¿Se quedan quietos?'),
      ], 'Cuéntalos año por año.'),
      20: { pistas: ['Fíjate en la línea punteada: es el tope.'] },
      21: {
        antes: [{ elige: 'Alguien suelta el pez león en el Caribe, donde nadie lo come. ¿Qué pasa con los peces de aquí?', opciones: [
          no('Nada: hay espacio para todos', 'El pez león come peces pequeños sin parar. ¿Los de aquí saben huir de él?'),
          si('Bajan, mientras el pez león se multiplica'),
          no('Aprenden a comérselo pronto', 'Eso tarda muchísimo. Mientras tanto, ¿quién frena al recién llegado?'),
        ], bien: 'Mira qué hace a una especie invasora.' }],
        despues: [{ vamos: 21, otra: 'Es como un jugador que entra a un partido donde nadie lo puede marcar: hace todos los goles y los demás quedan por fuera.' }],
      },
      22: { pistas: ['Compara los dos números de abajo, año por año.'] },
      23: q('Desaparecen las abejas de una región de cultivos de fruta. ¿A quién afecta?', [
        no('Solo a las abejas', 'Las flores necesitaban a alguien que les llevara el polen. Sin él, ¿hay frutos?'),
        no('A nadie más: el viento poliniza', 'Algunas plantas sí usan el viento, pero muchas frutas dependen de animales. ¿Qué les pasa?'),
        si('A las plantas, sus frutos y a quien los cosecha'),
      ], 'Una relación sostiene a otras.'),
      25: q('En una red, desaparece el gavilán, que comía ratones y culebras. ¿Qué pasa primero?', [
        no('Bajan los ratones y las culebras', 'El gavilán los cazaba. Sin cazador, ¿tienen más o menos peligro?'),
        si('Suben los ratones y las culebras'),
        no('Nada cambia: hay otras especies', 'Mira sus vecinos directos: quiénes eran su comida. Algo les cambió.'),
      ], 'Empieza siempre por los vecinos.'),
      27: { antes: [{ solo: 'cero', di: 'Busca qué come la rana. Si tiene una sola comida, quitarla la deja sin nada.' }] },
      28: q('Una sabana de 12 hectáreas tiene pasto para 3 chigüiros por hectárea. Hay 44. ¿Cuántos sobran?', [
        no('Ninguno: cabe uno por hectárea de más', 'Primero calcula cuántos caben en total y compáralos con los 44.'),
        no('32', 'Restaste 12 de 44, pero 12 son hectáreas, no chigüiros. ¿Cuántos caben en todas?'),
        si('8'),
      ], 'Hazlo paso a paso.'),
      29: { pistas: ['Cada hectárea da para un grupo de 3.'] },
      30: q('Las barbas de viejo cuelgan de las ramas de un árbol. ¿Qué relación crees que tienen con él?', [
        no('Parasitismo: le chupan la savia', 'Mira si tienen raíces metidas en el árbol. ¿De dónde toman el agua?'),
        si('Comensalismo: solo lo usan de apoyo'),
        no('Mutualismo: le dan sombra al árbol', 'El árbol no necesita sombra en sus ramas. ¿Qué gana el árbol realmente?'),
      ], 'Antes de decir parásito, pregunta qué pierde el otro.'),
      31: q('Se quitan todos los gavilanes de una reserva. ¿Qué crees que les pasa a los ratones a la larga?', [
        no('Les va bien para siempre', 'Crecen, sí. Pero el pasto del lugar es el mismo. ¿Hasta dónde pueden llegar?'),
        no('Desaparecen', 'Sin cazador, ¿por qué desaparecerían? Piensa en qué los frena ahora.'),
        si('Llegan al tope y los frena el hambre'),
      ], 'El depredador no es el malo. Mira.'),
      33: q('Dos escarabajos comen semillas. Solos, cada uno llega a 300. Juntos, uno llega a 250 y el otro a 40. ¿Qué relación es?', [
        no('Mutualismo: viven juntos', 'Vivir en el mismo lugar no es ayudarse. ¿Les fue mejor o peor que solos?'),
        no('Depredación: uno se come al otro', 'Los dos comen semillas. Nada dice que uno coma escarabajos.'),
        si('Competencia'),
        no('Comensalismo: a uno le da igual', 'Compara a cada uno solo y acompañado: ¿a alguno le dio igual?'),
      ], 'Mira cómo caen las demás.'),
    },
    final: { elige: 'Para cerrar: llegan unos caracoles de otro país a un humedal. Comen las mismas plantas que los locales y nadie se los come. ¿Qué es lo más probable?', opciones: [
      no('Conviven sin problema', 'Comen lo mismo y la comida es limitada. ¿Quién tiene la ventaja si a uno nadie lo frena?'),
      si('Los forasteros crecen y desplazan a los locales'),
      no('Los locales se los comen', 'Los locales comen plantas, no caracoles. ¿Quién frena al recién llegado?'),
    ], bien: 'Quién gana y quién pierde, el tope del lugar y los vecinos en la red: ya lees un ecosistema vivo.' },
    nota: 'Las curvas de presa y depredador son un modelo: en la naturaleza los ciclos son menos regulares. La capacidad de carga también cambia con las lluvias y las estaciones.',
  };
})();
;
//#archivo js/tutor-icf-cn-electrico-2.js
// Clase con tutor de icf-cn-electrico-2 (carga eléctrica, frotamiento, Coulomb, imanes, electroimán, inducción y generador). Las
// predicciones salen de la peinilla, el globo, la brújula y la represa; los errores son las ideas previas típicas: «frotar crea
// carga», «al doble de distancia, la mitad», «un imán quieto da corriente» y «el imán atrae todo metal».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-electrico-2'] = {
    saludo: 'Hoy vas a entender por qué una peinilla levanta papelitos, cómo una grúa levanta chatarra y de dónde sale la luz de tu casa. Yo pregunto, tú pruebas.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Un átomo neutro pierde un electrón. ¿Con qué carga queda?', [
        no('Negativa: perdió algo', 'Perdió un negativo, no un positivo. Si te quitan una deuda, ¿quedas debiendo más o menos?'),
        si('Positiva'),
        no('Sigue neutro', 'Antes estaban empatados positivos y negativos. Si se va uno de un solo lado, ¿sigue el empate?'),
      ]),
      2: { antes: [{ solo: 'cero', di: 'Carga es protones menos electrones. Para −2, tiene que haber dos electrones más que protones.' }] },
      3: q('Frotas una peinilla en tu pelo y la acercas a unos papelitos sueltos. ¿Qué pasa?', [
        no('Nada: el papel no tiene carga', 'El papel es neutro, pero tiene cargas adentro que pueden moverse un poquito. ¿Qué harían?'),
        si('Los papelitos saltan hacia la peinilla'),
        no('Los papelitos se alejan', 'Seguro lo has visto: se pegan a la peinilla. Piensa por qué.'),
      ]),
      4: { pistas: ['Las dos quedaron con el mismo signo.'] },
      5: q('Frotas un globo con un paño de lana y el globo queda negativo. ¿Y la lana?', [
        no('Queda neutra', 'Los electrones que llegaron al globo salieron de algún lado. ¿De dónde?'),
        no('También negativa', 'Si las dos ganaran electrones, ¿de dónde salieron? La carga no se fabrica.'),
        si('Positiva, en la misma cantidad'),
      ], 'No se crea carga: cambia de dueño.'),
      6: { pistas: ['Al trapo le faltan los 5 electrones que se fueron.'] },
      7: {
        antes: [{ elige: 'Un globo negativo atrae un papelito neutro. ¿Cómo puede atraer algo que no tiene carga?', opciones: [
          no('Le pasa electrones desde lejos', 'Si le pasara electrones, el papel quedaría negativo y se repelerían. ¿Qué otra cosa puede pasar?'),
          si('Las cargas del papel se acomodan'),
          no('Es magnetismo, no electricidad', 'Un globo de caucho no es imán. Lo que hizo fue frotarse.'),
        ], bien: 'Mira cómo se acomodan.' }],
        despues: [{ vamos: 7, otra: 'Es como un salón donde entra alguien famoso: nadie entra ni sale, pero los fans se corren hacia la puerta y los que no lo quieren ver, al fondo.' }],
      },
      8: { pistas: ['Lo negativo busca a lo positivo.'] },
      9: q('Dos cargas se atraen. Las alejas. ¿Qué pasa con la fuerza?', [
        no('Crece, porque tienen más espacio', 'Piensa en dos imanes: ¿se sienten más cuando los acercas o cuando los alejas?'),
        si('Baja'),
        no('No cambia: las cargas son las mismas', 'Las cargas son las mismas, sí, pero la distancia también cuenta.'),
      ]),
      10: { antes: [{ solo: 'cero', di: 'Dos cambios, uno a la vez: la distancia al doble divide entre 2 por 2; la carga al triple multiplica por 3, sin cuadrado.' }] },
      11: {
        antes: [{ elige: 'Dos cargas se atraen con fuerza 720. Las pones al doble de distancia. ¿Qué fuerza queda?', opciones: [
          no('360: la mitad', 'Con la distancia no basta dividir entre 2. La fuerza cae más rápido: ¿entre cuánto?'),
          si('180'),
          no('1 440: el doble', 'Alejarlas no puede aumentar la fuerza. Revisa hacia dónde va la cuenta.'),
        ], bien: 'Mira cómo cae con 3 y con 4 veces la distancia.' }],
        despues: [{ vamos: 11, otra: 'Es como la luz de una linterna en la pared: al doble de distancia, la mancha cubre cuatro veces más área y cada parte queda cuatro veces más oscura.' }],
      },
      12: { pistas: ['La novena parte es dividir entre 3 por 3.'] },
      13: q('Una carga se triplica y la distancia queda igual. ¿Qué le pasa a la fuerza de 720?', [
        no('Se multiplica por 9', 'El cuadrado es solo para la distancia. La carga cuenta tal cual.'),
        si('Se triplica'),
        no('No cambia', 'Más carga es más empuje. Si una de las dos crece, ¿la fuerza se queda quieta?'),
      ], 'Y con dos cambios, uno a la vez.'),
      14: { pistas: ['Al doble de distancia la fuerza queda en la cuarta parte.', '360 es la mitad de 720: combina un cambio de carga con uno de distancia.'] },
      15: q('Partes un imán de barra por la mitad. ¿Qué te queda?', [
        no('Un polo norte suelto y un polo sur suelto', 'Si así fuera, podrías tener un imán de un solo polo. Nadie ha logrado eso. ¿Qué tendría cada trozo?'),
        si('Dos imanes completos, cada uno con dos polos'),
        no('Dos pedazos que ya no son imanes', 'El magnetismo está en todo el material, no en las puntas. ¿Por qué se perdería al partirlo?'),
      ]),
      16: { pistas: ['Las latas de aluminio y las monedas de cobre no se pegan.'] },
      17: q('Pones una brújula cerca de un imán. ¿Qué hace la aguja?', [
        no('Sigue apuntando al norte de la Tierra', 'El imán está mucho más cerca que el polo de la Tierra. ¿A cuál le hará caso?'),
        si('Gira y se alinea con el campo del imán'),
        no('Se queda quieta', 'La aguja también es un imán. ¿Dos imanes cerca se ignoran?'),
      ]),
      18: { pistas: ['Afuera del imán el campo va de N a S: sigue esa dirección por encima del centro.'] },
      19: q('Enrollas un cable en un clavo y le pasas corriente. ¿Qué le pasa al clavo?', [
        no('Se calienta y nada más', 'Algo se calienta, sí, pero acércale unos clips. ¿Qué crees que hacen?'),
        si('Se vuelve imán'),
        no('Nada: el clavo no está en el circuito', 'La corriente no pasa por el clavo, pero el clavo está dentro de algo que la corriente produce.'),
      ]),
      21: q('Un electroimán levanta clips. Abres el interruptor. ¿Qué pasa?', [
        no('Sigue levantándolos: ya quedó imantado', 'El clavo de hierro dulce casi no guarda el magnetismo. ¿Qué lo mantenía como imán?'),
        si('Los clips caen'),
        no('Los lanza lejos', 'Sin corriente no hay fuerza que empuje. Solo deja de atraer.'),
      ], 'Un imán con interruptor. Mira.'),
      22: { antes: [{ solo: 'cero', di: 'Dos cosas: el interruptor cerrado, para que haya corriente, y el número de vueltas, que decide cuántos clips levanta.' }] },
      23: {
        antes: [{ elige: 'Dentro de una bobina con un bombillo, sin pila, dejas un imán muy fuerte quieto. ¿Prende?', opciones: [
          no('Sí, porque el imán es fuerte', 'La fuerza del imán ayuda solo cuando hay algo más. ¿Qué tiene que pasar con el campo?'),
          si('No: hace falta que algo cambie'),
          no('Sí, pero solo un ratico', 'Quieto, el campo no cambia nunca. ¿Por qué empezaría a prender?'),
        ], bien: 'Mira qué pasa al moverlo.' }],
        despues: [{ vamos: 23, otra: 'Es como un columpio: tenerlo quieto en alto no lo mueve; hay que empujarlo una y otra vez. La corriente aparece solo mientras el campo se mueve.' }],
      },
      24: { pistas: ['Fuerte o no, quieto no sirve.'] },
      25: q('En una hidroeléctrica, ¿qué mueve al imán del generador?', [
        no('La electricidad de la represa', 'La electricidad es lo que sale, no lo que entra. ¿Qué se mueve antes?'),
        si('Una turbina que gira con el agua'),
        no('Un motor con pilas gigantes', 'Si usara pilas, gastaría más energía de la que da. ¿Qué tiene de sobra una represa?'),
      ]),
      26: { pistas: ['Más rápido y más fuerte: los dos mandos al tope.'] },
      27: q('El polo norte de una brújula apunta al norte de la Tierra. ¿Qué polo magnético hay cerca del norte geográfico?', [
        no('Un polo norte', 'Polos iguales se rechazan. Si allá hubiera un norte, ¿la aguja se acercaría?'),
        si('Un polo sur'),
        no('Ninguno: la Tierra no es imán', 'Entonces la brújula no tendría por qué apuntar siempre igual. Algo la orienta.'),
      ]),
      28: { pistas: ['N con N se rechazan.'] },
      29: q('Una lata de aluminio, ¿se pega a un imán?', [
        no('Sí: es de metal', 'No todos los metales se comportan igual frente a un imán. ¿Has visto una lata pegada a la nevera?'),
        si('No'),
        no('Solo si el imán es muy fuerte', 'Un imán común ni se inmuta con el aluminio. El asunto no es la fuerza sino el material.'),
      ], 'Esa y otras dos ideas engañan.'),
      31: q('Una peinilla levanta 2 papelitos con 5 frotes, 4 con 10 y 8 con 20. ¿Qué conclusión tiene evidencia?', [
        no('La electricidad de la peinilla nunca se acaba', 'Eso va mucho más allá de lo medido. ¿Se midió cuánto dura?'),
        si('Con más frotes levanta más papelitos'),
        no('Con plástico pasaría igual', 'Solo se probó una peinilla. ¿Se puede hablar de otros materiales?'),
      ]),
      32: { pistas: ['Cambia solo la humedad y deja igual los frotes, la peinilla y el papel.'] },
    },
    final: { elige: 'Para cerrar: el dinamo de una bicicleta prende la luz solo mientras pedaleas. ¿Por qué?', opciones: [
      no('Porque guarda la carga del pedaleo', 'Si la guardara, la luz seguiría prendida al parar. ¿Pasa eso?'),
      no('Porque frota la rueda y la carga', 'Frotar da cargas quietas, no una corriente que siga. Aquí gira un imán.'),
      si('Porque el imán gira y el campo cambia'),
    ], bien: 'Cargas que se mudan, fuerzas que caen con la distancia y campos que cambian: así funciona la electricidad.' },
    nota: 'En la figura las fuerzas van en números sin unidades para ver la proporción. En la Tierra, el polo magnético no coincide exactamente con el polo geográfico.',
  };
})();
;
//#archivo js/tutor-icf-cn-energia-1.js
// Clase con tutor de icf-cn-energia-1 (energía potencial y cinética, conservación, roce y calor, el cuadrado de la rapidez).
// Predicciones con cosas de la casa y de la calle: la matera que cae, el columpio que se frena, el carro que necesita frenar.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-energia-1'] = {
    saludo: 'Hoy vas a entender a dónde va la energía cuando algo cae, rueda o se frena, y por qué ir el doble de rápido es mucho más peligroso. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Una pila prende un bombillo hasta que se agota. ¿Qué pasó con la energía de la pila?', [
        no('Se acabó: dejó de existir', 'El bombillo alumbró y se calentó. ¿De dónde salieron esa luz y ese calor?'),
        si('Se volvió luz y calor'),
        no('Se quedó guardada en el bombillo', 'Si se quedara ahí, podrías usar el bombillo como pila. ¿Puedes?'),
      ], 'Mira qué hace la energía en la casa.'),
      3: q('Subir una manzana de unos 100 gramos un metro pide 1 julio. ¿Cuántos milijulios son medio julio?', [
        no('5 milijulios', '«Mili» es la milésima parte. ¿Cuántas milésimas caben en un julio entero?'),
        no('50 milijulios', 'Si un julio fueran 100 milijulios, sería «centi». Mili divide entre mil.'),
        si('500 milijulios'),
      ], 'Mira las unidades antes de comparar datos.'),
      5: q('Una bola quieta arriba de una pista sin roce empieza a bajar. ¿Qué pasa con su energía total?', [
        no('Aumenta, porque va cada vez más rápido', 'Gana rapidez, sí, pero también pierde algo. ¿Qué le pasa a su altura?'),
        no('Disminuye, porque baja de altura', 'Pierde altura, sí, pero gana algo a cambio. ¿Qué le pasa a su rapidez?'),
        si('Se queda igual'),
      ], 'Mira cómo se pasa de una forma a otra.'),
      7: { pistas: ['Las dos barras tienen que quedar del mismo tamaño.', 'Si se reparten mitad y mitad, ¿a qué altura le queda la mitad de la potencial?'] },
      8: q('Una caja de 4 kg está a 2 m del piso. ¿Cuánta energía potencial guarda?', [
        no('6 julios', 'Sumaste masa y altura. La energía crece multiplicando: más masa y más altura juntas.'),
        si('80 julios'),
        no('8 julios', 'Te faltó la jalada de la Tierra sobre cada kilo. ¿Cuántos newtons por kilo eran?'),
      ], 'Mira cada letra de la fórmula.'),
      9: { pistas: ['Cada metro de altura le da a la maleta 5 por 10 julios.'] },
      11: {
        antes: [{ elige: 'Un balón de 0.4 kg va a 10 m/s. ¿Cuánta energía cinética lleva?', opciones: [
          no('4 julios', 'Multiplicaste masa por rapidez una sola vez. La rapidez entra dos veces en la cuenta.'),
          no('40 julios', 'Vas bien con la rapidez, pero falta el último paso de la fórmula: ¿qué parte se toma?'),
          si('20 julios'),
        ], bien: 'Hazlo paso a paso.' }],
        despues: [{ vamos: 11, otra: 'Piensa en recibir un balonazo: uno lento casi no duele, pero uno rápido duele muchísimo más que el doble. La rapidez pesa más que la masa.' }],
      },
      12: { antes: [{ solo: 'cero', di: 'Primero la mitad de la masa: la mitad de 4 es 2. Luego busca qué número por sí mismo, multiplicado por 2, da 50.' }] },
      13: q('Un columpio se va frenando solo. ¿A dónde se va su energía?', [
        no('Desaparece poco a poco', 'La energía no desaparece. Toca la cadena del columpio después de un rato: ¿está igual?'),
        si('Pasa a calor por el roce'),
        no('Se queda en el columpio para después', 'Si estuviera guardada, el columpio volvería a moverse solo. ¿Lo hace?'),
      ], 'Mira qué hace el roce.'),
      15: {
        antes: [{ elige: 'Un carro con 200 J baja por una pista áspera. ¿Con cuánta cinética llega abajo?', opciones: [
          no('Con los 200 J completos', 'Eso pasaría sin roce. Aquí la pista y las ruedas se calientan: ¿de dónde sale ese calor?'),
          si('Con menos de 200 J'),
          no('Con más de 200 J, porque bajó rápido', 'Nada le dio energía extra en el camino. ¿De dónde saldría?'),
        ], bien: 'Mira las tres barras.' }],
        despues: [{ vamos: 15, otra: 'Es como pagar con un billete y recibir vueltas: la plata no desaparece, se reparte. Una parte queda en tu bolsillo y otra se fue al calor.' }],
      },
      16: { pistas: ['Lo que no llega como cinética se volvió calor.', 'Calcula cuánto calor hace falta y mira cómo cambia con el roce.'] },
      17: {
        antes: [{ elige: 'Un carro va al doble de velocidad. ¿Cuánta energía cinética lleva comparada con antes?', opciones: [
          no('El doble', 'Así funciona con la masa. Pero la rapidez entra dos veces en la cuenta.'),
          si('Cuatro veces'),
          no('La misma: es el mismo carro', 'Si el carro no cambió, la masa es igual, pero la rapidez sí cambió. ¿Pesa en la energía?'),
        ], bien: 'Mira cómo crece.' }],
        despues: [{ vamos: 17, otra: 'Piensa en un cuadrado de baldosas: si cada lado mide el doble, el piso no tiene el doble de baldosas sino cuatro veces más.' }],
      },
      18: { pistas: ['Primero mira cuántas veces cabe 20 en 80.', 'Ese número, por sí mismo, da cuánto crece la energía.'] },
      20: q('Una matera de 4 kg cae desde 1.8 m y guarda 72 J arriba. Abajo, sin roce, ¿cuánta cinética tiene?', [
        no('Menos, porque perdió altura', 'Perdió altura, sí. Pero sin roce, ¿a dónde se fue esa energía potencial?'),
        si('Los mismos 72 J'),
        no('Nada, porque ya llegó al piso', 'Justo antes de tocar el piso va a toda velocidad. ¿Eso es tener cero?'),
      ], 'Con eso se despeja la rapidez.'),
      21: { pistas: ['Primero calcula la energía arriba.', 'Con la mitad de la masa igual a 1, v por v es igual a esa energía.'] },
      22: q('Una patinadora baja por una rampa en U sin roce. ¿Dónde va más rápido?', [
        no('Arriba, donde empezó', 'Arriba está quieta. Su energía allí, ¿es de movimiento o de altura?'),
        si('Abajo, en el punto más bajo'),
        no('Igual en todas partes', 'Sube y baja, y su altura cambia. Si su potencial cambia, ¿su cinética se queda quieta?'),
      ], 'Mira cómo se reparte.'),
      24: {
        antes: [{ elige: 'Una bola de 1 kg y una de 2 kg se sueltan desde la misma altura, sin roce. ¿Cuál llega más rápido?', opciones: [
          no('La de 2 kg, porque pesa más', 'Guarda el doble de energía, sí, pero también tiene el doble de masa que mover.'),
          no('La de 1 kg, porque es más liviana', 'Lo liviano no la acelera más en el vacío. Piensa en la cuenta de las dos energías.'),
          si('Llegan igual de rápido'),
        ], bien: 'Míralo con tres bolas.' }],
        despues: [{ vamos: 24, otra: 'Dos niños bajan por el mismo rodadero sin roce: uno pesado y uno liviano. El pesado trae más energía, pero también tiene más que mover. Llegan a la par.' }],
      },
      25: { antes: [{ solo: 'cero', di: 'Recuerda las dos primeras bolas: misma altura y distinta masa. ¿Qué pasó con su rapidez al llegar?' }] },
      26: q('Un balón rebota cada vez más bajito. ¿Su energía se gastó?', [
        no('Sí, se gastó y desapareció', 'En cada golpe se oye un ruido y el piso se calienta un poquito. ¿De dónde salió eso?'),
        si('No: se volvió calor y sonido'),
        no('No: sigue toda en el balón', 'Si siguiera toda en el balón, rebotaría igual de alto. ¿Lo hace?'),
      ], 'Hay tres errores muy comunes. Mira.'),
      27: { pistas: ['La rapidez se duplicó. ¿Por cuánto se multiplica la energía?', 'Los frenos tienen que volver calor esa energía: la distancia crece igual.'] },
      28: q('Una pelota se suelta desde 4 m sin roce y arriba tiene 20 J. A la mitad del camino, ¿cuánto suman potencial y cinética?', [
        no('10 J: ya gastó la mitad', 'Perdió la mitad de su altura, sí. Pero sin roce, esa energía no se gastó: ¿en qué se volvió?'),
        si('20 J'),
        no('40 J: se suman las dos de arriba', 'Arriba la cinética era cero. Lo que una gana, la otra lo pierde.'),
      ], 'Mira cómo se descartan las tablas.'),
      30: { antes: [{ solo: 'cero', di: 'Primero la potencial con masa por 10 por altura. Lo que no llegó como cinética se volvió calor.' }] },
    },
    final: { elige: 'Para cerrar: dejas caer un huevo desde un segundo piso y otro desde el doble de altura. ¿Qué pasa con el segundo?', opciones: [
      no('Llega al doble de rapidez', 'Doble altura da doble energía, pero la rapidez entra dos veces. ¿Crece igual?'),
      si('Llega con el doble de energía, y algo más rápido'),
      no('Llega igual, porque es el mismo huevo', 'Mismo huevo, pero distinta altura. ¿Cambia la energía que guarda arriba?'),
    ], bien: 'Potencial, cinética, roce y el cuadrado de la rapidez: ya sigues la energía de punta a punta.' },
    nota: 'Se usa g = 10 en vez de 9.8 para que las cuentas salgan limpias. Las pistas sin roce son un ideal: en la vida real siempre algo pasa a calor.',
  };
})();
;
//#archivo js/tutor-icf-cn-energia-2.js
// Clase con tutor de icf-cn-energia-2 (temperatura y calor, equilibrio térmico, conducción, convección y radiación,
// aislantes, calor específico, mezclas). Los errores son ideas previas reales: «el frío entra», «la lana da calor».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-energia-2'] = {
    saludo: 'Hoy vas a entender por qué el tinto se enfría, por qué una reja de metal se siente fría y por qué el termo sirve para frío y para caliente. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Un tinto caliente se deja en la mesa. ¿Por qué se enfría?', [
        no('Porque el frío del aire le entra', 'El frío no es algo que viaje. ¿Qué tiene de más el tinto que el aire no tiene?'),
        si('Porque le entrega calor al aire'),
        no('Porque su calor se destruye solo', 'La energía no se destruye. Si se fue del tinto, ¿a dónde llegó?'),
      ], 'Mira primero las partículas.'),
      3: q('Una taza y una olla con agua están a 60 °C. ¿Cuál guarda más energía?', [
        no('Las dos igual, porque marcan lo mismo', 'Marcan igual porque sus partículas se agitan igual. Pero ¿tienen el mismo número de partículas?'),
        si('La olla'),
        no('La taza, porque se siente más caliente', 'Las dos están a la misma temperatura. Piensa cuál tiene más agua para entregar energía.'),
      ], 'Por eso temperatura y calor no son lo mismo.'),
      5: q('Juntas un bloque a 80 °C con uno igual a 20 °C. ¿Hasta cuándo pasa calor?', [
        no('Hasta que el caliente queda en 20', 'El frío también cambia mientras recibe. ¿Se queda en 20 recibiendo energía?'),
        si('Hasta que los dos marcan lo mismo'),
        no('Para siempre, sin parar', 'El calor pasa por una diferencia. ¿Qué pasa cuando esa diferencia se acaba?'),
      ], 'Mira cómo se igualan.'),
      7: q('Una sopa a 70 °C queda en un cuarto a 22 °C. ¿Hasta qué temperatura baja sola?', [
        no('Hasta 0 °C', 'Para bajar de 22 tendría que entregar calor a algo más frío. ¿Hay algo así en el cuarto?'),
        si('Hasta 22 °C'),
        no('Hasta el punto medio, 46 °C', 'El punto medio sale con dos cosas iguales. El cuarto es enorme frente a la sopa: ¿cambia mucho?'),
      ], 'Eso tiene un nombre.'),
      8: { pistas: ['Con cantidades iguales, la mezcla queda en el punto medio.', 'Pregúntate a qué temperatura está el agua fría y cuántos vasos equilibran los calientes.'] },
      9: q('El Sol calienta la Tierra a través del espacio vacío. ¿Cómo llega ese calor?', [
        no('Por contacto, partícula a partícula', 'En el vacío no hay partículas que se toquen. ¿Cómo pasaría de una a otra?'),
        no('Por el aire, que sube y baja', 'Entre el Sol y la Tierra no hay aire. Algo viaja sin necesitar nada en medio.'),
        si('En ondas, sin nada en medio'),
      ], 'Hay tres caminos. Mira.'),
      11: {
        antes: [{ elige: 'Calientas agua en una olla solo por abajo, pero se calienta toda. ¿Cómo llega el calor arriba?', opciones: [
          no('Pasa de partícula en partícula sin moverse', 'Eso pasa en un sólido. En el agua, el agua misma puede moverse: ¿qué hace la caliente?'),
          si('El agua caliente sube y la fría baja'),
          no('Llega en ondas desde la llama', 'Las ondas calientan un poco, pero mira las burbujitas y los remolinos: el agua da vueltas.'),
        ], bien: 'Cada camino tiene su señal.' }],
        despues: [{ vamos: 11, otra: 'Piensa en pasar un balde: conducción es pasarlo de mano en mano en una fila; convección es que una persona corra con él; radiación es lanzarlo por el aire.' }],
      },
      12: { antes: [{ solo: 'cero', di: 'Tres preguntas: ¿el calor recorre un sólido? ¿Algo caliente sube? ¿Llega sin tocar? Cada respuesta es un camino.' }] },
      13: {
        antes: [{ elige: 'Una varilla de metal y una de madera tienen la punta en la llama. ¿En cuál se quema primero la mano?', opciones: [
          no('En la de madera, porque se prende', 'La punta de madera puede encenderse, pero lejos de la llama, ¿llega el calor a tu mano?'),
          si('En la de metal'),
          no('Igual en las dos: es la misma llama', 'La llama es la misma, pero el material cambia qué tan rápido viaja el calor.'),
        ], bien: 'Mira por qué.' }],
        despues: [{ vamos: 13, otra: 'Un conductor es una autopista para el calor; un aislante es una trocha llena de huecos. El calor llega igual, pero por la trocha tarda muchísimo.' }],
      },
      14: { pistas: ['Busca el material que frena más el calor.', 'El que atrapa aire quieto es el que mejor guarda.'] },
      15: q('Un chocolate a 90 °C se enfría en un cuarto a 20 °C. ¿Cuándo baja más rápido?', [
        no('Al final, cuando ya está tibio', 'Al final se parece mucho al cuarto. ¿Hay mucha diferencia que empuje el calor?'),
        si('Al comienzo'),
        no('Igual todo el tiempo', 'El calor pasa más rápido con más diferencia de temperatura. ¿La diferencia es igual con el chocolate hirviendo y ya tibio?'),
      ], 'Mira cómo se acuesta la curva.'),
      17: q('Una caja negra y una blanca quedan al sol. ¿Cuál se calienta más?', [
        no('La blanca, porque brilla más', 'Brilla porque devuelve la luz. Lo que se devuelve, ¿calienta la caja?'),
        si('La negra'),
        no('Igual, porque reciben el mismo sol', 'Reciben lo mismo, pero no todas se quedan con lo mismo. ¿Cuál absorbe más?'),
      ], 'Mira las dos curvas.'),
      19: q('Al mediodía en la playa, la arena quema y el mar está fresco. ¿Por qué?', [
        no('Porque el mar recibe menos sol', 'El sol les da a los dos por igual. Lo distinto es cuánto cuesta calentar cada uno.'),
        si('Porque al agua le cuesta más subir un grado'),
        no('Porque el agua está fría por dentro', 'Es cierto que es grande, pero aun en un balde al sol el agua tarda más. ¿Qué tiene de especial?'),
      ], 'Eso tiene un nombre.'),
      20: { pistas: ['Divide el calor entre lo que pide cada grado.', 'Con el triple de agua, el mismo calor se reparte entre el triple.'] },
      21: {
        antes: [{ elige: 'Mezclas 1 kg de agua a 70 °C con 3 kg a 10 °C. ¿La mezcla queda más cerca de cuál?', opciones: [
          no('Justo en el medio, 40 °C', 'El medio sale si las cantidades son iguales. ¿Lo son aquí?'),
          si('Más cerca de 10 °C'),
          no('Más cerca de 70 °C, porque el calor manda', 'El caliente entrega calor, pero hay tres kilos fríos para calentar. ¿Quién tira más?'),
        ], bien: 'Mira cómo cuenta cada kilo.' }],
        despues: [{ vamos: 21, otra: 'Es como un promedio de notas donde un examen vale triple: la nota final se acerca a ese examen.' }],
      },
      22: { antes: [{ solo: 'cero', di: 'Cuenta cada kilo como un voto: dos votos para 76 y uno para 16. El resultado se corre hacia los dos votos.' }] },
      23: { pistas: ['35 está mucho más cerca de 20 que de 80.', 'Necesitas más vasos fríos que calientes.'] },
      24: q('Envuelves un hielo en lana. ¿Qué pasa?', [
        no('Se derrite más rápido: la lana da calor', 'La lana te calienta porque guarda tu calor. Ella sola, ¿produce algo?'),
        si('Se derrite más despacio'),
        no('Se derrite igual: la lana no hace nada', 'La lana sí hace algo con el calor que intenta pasar. ¿Lo deja pasar fácil?'),
      ], 'Hay tres ideas equivocadas. Mira.'),
      25: { pistas: ['Piensa en el equilibrio, no en lo que sientes al pisarlas.'] },
      26: q('Una lata fría de la nevera en tu mano. ¿Qué pasa entre la mano y la lata?', [
        no('La lata le pasa frío a la mano', 'El frío no viaja. ¿Qué es lo único que pasa de un cuerpo al otro?'),
        si('La mano le pasa calor a la lata'),
        no('No pasa nada: no hay energía', 'Tu mano se enfría y la lata se calienta. Algo tuvo que pasar.'),
      ], 'Mira cómo se descartan las opciones.'),
    },
    final: { elige: 'Para cerrar: en una noche fría, ¿por qué te cubres con una cobija?', opciones: [
      no('Porque la cobija produce calor', 'Una cobija sola en la cama sigue fría. ¿De dónde sale el calor que sientes?'),
      si('Porque frena el calor que sale de tu cuerpo'),
      no('Porque impide que entre el frío', 'El frío no entra. ¿Qué es lo que en realidad se escapa sin cobija?'),
    ], bien: 'Calor que va de lo caliente a lo frío, equilibrio, caminos y aislantes: ya explicas lo que sientes.' },
    nota: 'Las curvas de enfriamiento de las figuras son modelos. En la vida real también influyen el viento, la tapa del vaso y la evaporación.',
  };
})();
;
//#archivo js/tutor-icf-cn-gases-1.js
// Clase con tutor de icf-cn-gases-1 (presión, Boyle, kelvin, Charles y Gay-Lussac). Las predicciones salen del balón, la jeringa,
// el buzo y la lata de aerosol; los errores son las ideas previas típicas: «la botella vacía no tiene nada», «al calentar las
// partículas se inflan», «de 10 °C a 20 °C es el doble» y «al apretar aparece más gas».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-gases-1'] = {
    saludo: 'Hoy vas a entender por qué un balón se pone duro al inflarlo, por qué una lata de aerosol no va al fuego y qué le pasa al aire de un buzo.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Una botella de plástico «vacía» y bien tapada. ¿Qué hay adentro?', [
        no('Nada: está vacía', 'Intenta aplastarla tapada: algo la empuja desde adentro. ¿Qué es?'),
        si('Aire: partículas que no se ven'),
        no('Solo un poco de humedad', 'Aunque estuviera seca, la botella tapada no se aplasta fácil. ¿Qué la llena?'),
      ], 'El aire ocupa espacio aunque no lo veas.'),
      1: { antes: [{ solo: 'cero', di: 'En lo inverso, multiplicar da siempre lo mismo: 4 bombas por 6 horas son 24. ¿Cuántas bombas por 3 horas dan 24?' }] },
      3: q('Le metes más aire a un balón con el inflador. ¿Por qué se pone más duro?', [
        no('Porque cada partícula se agranda', 'Las partículas no crecen al entrar. Piensa más bien en cuántas hay ahora.'),
        si('Porque hay más partículas chocando contra la pared'),
        no('Porque el aire de adentro se calienta mucho', 'Se calienta un poquito, pero el balón sigue duro cuando se enfría. ¿Qué cambió de verdad?'),
      ]),
      5: q('Un balón rígido marca 1 atm. Le metes el triple de partículas. ¿Qué presión marca?', [
        no('1 atm: el balón es el mismo', 'Más partículas en la misma caja chocan más seguido. ¿Eso no cambia el empuje?'),
        no('4 atm: se suman', 'No se suma un número fijo: los choques crecen en la misma medida que las partículas.'),
        si('3 atm'),
      ], 'Ese empuje tiene unidad propia: la atmósfera.'),
      6: { pistas: ['Para el triple de choques necesitas el triple de partículas.'] },
      7: {
        antes: [{ elige: 'Una llave llena un tanque en 12 minutos. ¿Cuánto tardan dos llaves iguales?', opciones: [
          no('24 minutos', 'Con más llaves entra más agua por minuto. ¿Eso alarga o acorta la espera?'),
          si('6 minutos'),
          no('10 minutos', 'No se resta un número fijo. Si se duplica el chorro, ¿qué le pasa al tiempo?'),
        ], bien: 'Esa es una relación inversa. Mírala junto a una proporcional.' }],
        despues: [{ vamos: 7, otra: 'Proporcional es como comprar empanadas: más empanadas, más plata. Inversa es como repartir una pizza: más amigos, menos para cada uno.' }],
      },
      9: q('Un gas ocupa 12 litros. Sin cambiar la temperatura, lo aprietas a 6 litros. ¿Qué pasa con la presión?', [
        no('Baja a la mitad', 'Las mismas partículas en menos espacio: ¿chocan más o menos seguido con las paredes?'),
        si('Se duplica'),
        no('No cambia', 'Tapa una jeringa y empuja el émbolo: ¿sientes que se resiste más o igual?'),
      ]),
      10: { antes: [{ solo: 'cero', di: 'Boyle: presión por volumen da siempre lo mismo. Saca ese producto y luego divídelo entre la presión nueva.' }] },
      11: { pistas: ['La presión debe multiplicarse por 4. ¿Qué le pasa al volumen?'] },
      12: q('Un gas está a 2 atm y ocupa 9 litros. Lo aprietas hasta 6 atm. ¿Qué volumen ocupa?', [
        no('27 litros', 'Si apretaste, el volumen no puede crecer. Revisa si multiplicaste donde era dividir.'),
        si('3 litros'),
        no('5 litros', 'No se resta: presión por volumen debe dar lo mismo que antes. ¿Cuánto daba?'),
      ]),
      13: { pistas: ['El producto del comienzo es 15 por 2.'] },
      14: {
        antes: [{ elige: 'Un buzo baja a 20 metros con un globo de aire. Cada 10 metros de agua suman 1 atm. ¿Qué le pasa al globo?', opciones: [
          no('Se infla: el agua lo calienta', 'Bajo el agua hace más frío, no más calor. ¿Qué cambia al bajar?'),
          no('Queda igual: el aire es el mismo', 'El aire es el mismo, sí, pero ahora lo aprieta más agua encima.'),
          si('Se encoge a la tercera parte'),
        ], bien: 'Es Boyle, bajo el agua.' }],
        despues: [{ vamos: 14, otra: 'Piensa en una pila de colchones: el de abajo queda más aplastado porque carga a todos los de arriba. El globo hondo carga más agua.' }],
      },
      15: { pistas: ['Para quedar en la cuarta parte, la presión debe ser 4 veces la de arriba.', 'La superficie ya aporta 1 atm; ¿cuántos metros de agua faltan para 3 más?'] },
      16: q('Pasas de 10 °C a 20 °C. ¿Se duplicó la temperatura del gas?', [
        no('Sí: 20 es el doble de 10', 'El 0 °C no es la ausencia de calor: el hielo derretido aún tiene movimiento. ¿Desde dónde habría que contar?'),
        si('No: hay que contar desde el cero absoluto'),
        no('Sí, si el gas es aire', 'El tipo de gas no cambia la escala. El problema está en dónde empieza el cero.'),
      ], 'Por eso existe otra escala.'),
      17: { pistas: ['Para pasar a Celsius se quitan 273.'] },
      18: q('Un globo a presión fija pasa de 200 K a 400 K. ¿Qué le pasa a su volumen?', [
        no('Queda igual: la presión es fija', 'Fija la presión, pero las partículas van más rápido y empujan más. ¿Qué hace la goma?'),
        si('Se duplica'),
        no('Se cuadruplica', 'Aquí no hay cuadrados: el volumen sigue a los kelvin tal cual.'),
      ]),
      19: { pistas: ['Suma 273 y mira por cuánto se multiplican los kelvin.'] },
      20: {
        antes: [
          { solo: 'cero', di: 'Primero todo a kelvin, sumando 273. Después busca por cuánto se multiplicaron los kelvin y multiplica el volumen por lo mismo.' },
          { elige: 'Un émbolo libre encierra 5 litros de gas a −23 °C. ¿Qué es lo primero que haces antes de calcular?', opciones: [
            no('Sumar los grados al volumen', 'Grados y litros miden cosas distintas: no se suman entre sí. ¿En qué escala deben ir los grados?'),
            si('Pasar la temperatura a kelvin'),
            no('Nada: con −23 °C se trabaja directo', 'Con Celsius negativo saldría un volumen negativo. ¿Existe un gas que ocupe menos que nada?'),
          ], bien: 'Mira la cuenta en tres pasos.' },
        ],
        despues: [{ vamos: 20, otra: 'Es como una crispeta en la olla: con más calor el grano empuja más y ocupa más. A presión fija, el gas se estira hasta que el empuje de adentro iguala al de afuera.' }],
      },
      21: { pistas: ['De 8 L a 6 L el volumen queda en tres cuartos.', 'Los kelvin deben quedar también en tres cuartos de 400.'] },
      22: q('Una lata de aerosol cerrada se calienta. No puede crecer. ¿Qué pasa adentro?', [
        no('Nada, porque no se expande', 'Las partículas van más rápido aunque no tengan espacio. ¿Qué hacen contra la pared?'),
        si('Sube la presión'),
        no('Baja la presión', 'Calentar hace que choquen más fuerte, no más suave.'),
      ], 'Por eso dicen «no arrojar al fuego».'),
      24: { pistas: ['La presión sigue a los kelvin: para el doble, ¿cuántos kelvin necesitas?'] },
      25: q('Un tanque de acero marca 3 atm a 250 K y se calienta a 300 K. ¿Qué presión marca?', [
        no('53 atm', 'Subir 50 kelvin no suma 50 atmósferas. ¿Por cuánto se multiplicaron los kelvin?'),
        no('3 atm: es rígido', 'Rígido quiere decir que no cambia el volumen. La presión sí puede subir.'),
        si('3.6 atm'),
      ]),
      26: { antes: [{ solo: 'cero', di: 'Rígido: la presión sigue a los kelvin. Para que la presión quede en la cuarta parte, ¿cómo deben quedar los kelvin?' }] },
      27: q('A temperatura fija mides la presión para varios volúmenes. ¿Qué forma tiene la gráfica?', [
        no('Una recta que baja', 'Si fuera recta, al doble de volumen se restaría un número fijo. Pero la presión se va a la mitad.'),
        si('Una curva que baja cada vez más despacio'),
        no('Una recta que sube', 'Más volumen, menos choques. ¿La presión sube o baja?'),
      ]),
      29: q('Calientas un gas y ocupa más espacio. ¿Por qué?', [
        no('Cada partícula se infla', 'Las partículas no son globos: su tamaño no cambia. Fíjate en cómo se mueven.'),
        si('Las partículas van más rápido y se separan'),
        no('Aparecen partículas nuevas', 'El recipiente está cerrado: nadie metió nada. ¿De dónde saldrían?'),
      ], 'Esa y otras dos ideas engañan mucho.'),
      31: q('Una lata cerrada está a 27 °C y 3 atm. Se calienta a 54 °C. ¿Se duplica su presión?', [
        no('Sí: 54 es el doble de 27', 'Ese doble está en Celsius. Pasa los dos a kelvin y compáralos otra vez.'),
        si('No: sube apenas un poco'),
        no('No: la presión no cambia en una lata', 'La lata no crece, pero la presión sí sigue a los kelvin.'),
      ]),
      32: { pistas: ['De 300 mL a 75 mL, ¿cuántas veces más pequeño?'] },
    },
    final: { elige: 'Para cerrar: dejas una llanta inflada al sol del mediodía. ¿Qué le pasa a su presión?', opciones: [
      no('Baja, porque el aire se expande', 'La llanta casi no puede crecer. Si el aire no cabe en más espacio, ¿qué hacen sus choques?'),
      si('Sube un poco, porque suben los kelvin'),
      no('Se duplica si pasa de 20 °C a 40 °C', 'Ese doble está en Celsius. En kelvin, de 293 a 313 sube muy poco.'),
    ], bien: 'Choques, kelvin y qué queda fijo: con eso lees cualquier gas.' },
    nota: 'Se usa el gas ideal: partículas sin tamaño que no se atraen. Los gases reales se parecen mucho a eso a presiones bajas. El cero absoluto es −273.15 °C; aquí va redondeado.',
  };
})();
