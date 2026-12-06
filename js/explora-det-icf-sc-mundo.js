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
