// Preuniversitario · Comprensión lectora · mundo 1 «La Oración y sus Signos» (spec 2026-12-01-vacios-preuda): lo que hay que
// saber antes de leer un texto largo. Cada lección trabaja un texto original, que empieza con oraciones cortas y va creciendo,
// en 8 ejercicios sobre la hoja y sobre dibujos (js/games/lectura-oracion-escena.js). La evaluación usa otro texto.
PU_LEC_JUEGOS.push(({ setLesson, setExam }) => {
  const PLAZA = {
    id: 'lec-os-plaza', title: 'El sábado de doña Amparo',
    ficha: { autor: 'Crónica de un estudiante', fuente: 'Periódico de un colegio', fecha: 'Abril de 2026' },
    paras: [
      'Doña Amparo vende frutas. Llega a la plaza antes de las cinco. Abre su puesto. Acomoda los mangos en filas. Cuelga un racimo de bananos. Después prende el radio. La plaza todavía duerme. Solo se oyen las escobas y algún camión.',
      'A las seis aparece don Ramiro, el carretillero. Él trae los bultos de naranja desde el camión. Su carretilla chirría en cada vuelta. Amparo le paga y le sirve un tinto. Don Ramiro se lo toma de pie. Mientras sopla el vaso, mira las nubes. Dice que hoy no va a llover. La vendedora no le cree y estira la carpa azul.',
      'Las naranjas más dulces las escoge una niña. Se llama Salomé y es nieta de la vendedora. Aprieta cada fruta con los dedos, la huele y la pone en un canasto de mimbre. Si una está golpeada, la aparta para el jugo. A los compradores los atiende su abuela, que conoce el nombre de casi todos y sabe qué busca cada uno.',
      'A media mañana llegan los clientes de siempre. Un profesor compra mangos para sus hijos. Una enfermera pide limones, porque en su casa preparan limonada todos los domingos. El perro del carnicero también visita el puesto. Se sienta junto a las cajas y mira con paciencia, pero a ese visitante nadie le vende nada.',
      'Cerca del mediodía se cae una torre de guayabas. Las frutas ruedan por el pasillo. Salomé las persigue entre las piernas de la gente, el carretillero frena su carreta de golpe y un señor de sombrero recoge tres. La abuela no se enoja. Dice, muerta de la risa, que el piso también tiene derecho a probar.',
      'A las dos de la tarde, la abuela y la nieta cierran el puesto. Guardan las cajas, cuentan las monedas y barren las cáscaras. Antes de salir, doña Amparo le regala a Salomé la guayaba más grande. La niña la muerde en el bus y, con la fruta todavía en la mano, se queda dormida sobre el hombro de su abuela. El próximo sábado volverán a empezar.',
    ],
  };

  const PUENTE = {
    id: 'lec-os-puente', title: 'El puente de la quebrada',
    ficha: { autor: 'Redacción regional', fuente: 'Boletín de las veredas', fecha: 'Noviembre de 2025' },
    paras: [
      'La quebrada La Honda parte la vereda en dos. De un lado están las casas. Del otro está la escuela. En invierno el agua sube. Los niños no pueden pasar. La maestra espera sola en la otra orilla. Algunas familias mandan a sus hijos por el camino largo, que dura una hora.',
      'Don Evelio, un albañil jubilado, reunió a los vecinos una tarde de domingo. Llevaba un cuaderno, un lápiz mordido y una idea. Quería hacer un puente de guadua. Unos se rieron, otros se quedaron callados y la señora Blanca, que vende huevos, pidió ver el dibujo. El papel tenía manchas de café, pero se entendía. Al final de la tarde, doce familias ya se habían apuntado.',
      'La guadua, que crece en abundancia en la finca de los Ríos, sería el material principal. Las mujeres del comité, cansadas de cruzar con los zapatos en la mano, consiguieron los tornillos. El señor Ríos puso las cañas. Los jóvenes cargaron piedra. Cada sábado alguien prendía el fogón y hacía un sancocho. Nadie cobró un peso.',
      'Aunque nadie tenía planos firmados y varios dudaban de que unos palos aguantaran la corriente, el grupo levantó el primer tramo en tres fines de semana. Una ingeniera de la alcaldía, que llegó para frenar la obra, terminó midiendo los apoyos y corrigiendo la altura de las barandas. Corregir tomó un sábado entero, y nadie protestó, porque el puente quedó más firme.',
      'Cuando llegó la creciente de octubre, el puente, que muchos habían mirado con desconfianza, tembló bajo el golpe del agua, pero resistió sin perder un solo travesaño. Esa mañana los niños cruzaron en fila, saltando para oír cómo sonaba la madera.',
      'Hoy el puente tiene techo, una baranda pintada de verde y un letrero torcido. El letrero no dice quién lo construyó. Dice, con la letra grande de la señora Blanca, que lo cuide quien lo use. Don Evelio, desde su silla en el andén, revisa cada tarde si alguien dejó una piedra suelta o un clavo salido. Cuando encuentra algo, lo anota en su cuaderno.',
    ],
  };

  const CANCHA = {
    id: 'lec-os-cancha', title: 'El reglamento de la cancha',
    ficha: { autor: 'Junta de vecinos del barrio El Mirador', fuente: 'Cartelera comunitaria', fecha: 'Febrero de 2026' },
    paras: [
      'La cancha del barrio El Mirador tiene reglas nuevas. Las escribió la junta de vecinos. Están pegadas en la reja, junto a la puerta. No son muchas. Aun así, conviene leerlas con calma, porque una sola palabra puede cambiar lo que permiten. Quien las lea de afán puede creer que dicen lo contrario.',
      'La cancha abre todos los días, salvo los lunes. Ese día se barre y se repara la malla. Nadie puede entrar con bicicleta. Solo los entrenadores tienen llave. Ellos abren a las siete de la mañana y cierran a las nueve de la noche. Si la reja está cerrada, hay que esperar a uno de ellos.',
      'Los niños menores de diez años no juegan de noche, a menos que los acompañe un adulto. Ningún equipo puede usar la cancha más de dos horas seguidas. Los perros nunca entran, ni siquiera con correa. Tampoco se permite vender comida dentro de la reja. Si un balón cae en un patio, se toca el timbre y se pide con respeto.',
      'La junta aclaró algunas dudas. No es cierto que los adultos no puedan jugar los sábados: sí pueden, desde las dos de la tarde. Tampoco es verdad que ninguna niña esté inscrita, pues ya hay dos equipos femeninos. Los sábados por la mañana, en cambio, juegan únicamente los niños del colegio.',
      'Quien rompa una regla no será expulsado de inmediato. Primero recibirá un aviso. Solo si repite la falta perderá su turno de la semana. La junta insiste en que las normas no son un castigo, sino un acuerdo para que todos puedan jugar. Nadie queda por fuera para siempre.',
      'Algunos vecinos no están del todo de acuerdo. Dicen que dos horas no bastan para un torneo. La presidenta les respondió que ningún reglamento es perfecto y que, a menos que surja un problema grave, las reglas se revisarán en seis meses. Mientras tanto, nadie puede cambiarlas por su cuenta, ni siquiera quien las escribió. Don Abel, que vive enfrente, ya sacó su silla para ver si se cumplen.',
    ],
  };

  // ---------------- Lección 1 · Quién hace qué ----------------
  // Las palabras con * son los verbos; las que llevan ^ nombran a quien hace la acción.
  const lupa = marcadas => {
    const renglones = [], va = [], mira = {};
    marcadas.forEach((f, i) => {
      renglones.push(f.replace(/[*^]/g, ''));
      f.split(' ').forEach((w, k) => {
        if (w[0] === '*') va.push(`${i}.${k}`);
        else mira[`${i}.${k}`] = w[0] === '^' ? 'Esa palabra ayuda a nombrar quién lo hace. El verbo dice qué hace y cambia si dices «ayer».'
          : 'Esa palabra se queda igual si dices «ayer» o «mañana». Busca la que sí cambia: ahí está la acción.';
      });
    });
    return { renglones, va, n: va.length, mira };
  };
  setLesson('pu-os-1', [
    play('lupa-verbo', 'Pon la lupa sobre el **verbo** de cada oración: la palabra que dice lo que pasa.', { doc: PLAZA, ...lupa(['^Su ^carretilla *chirría en cada vuelta.', 'A media mañana *llegan ^los ^clientes.', '^El ^carretillero *frena su carreta.']), bien: 'Los tres verbos cambian si dices «ayer»: chirrió, llegaron, frenó.' },
      'Los verbos son chirría, llegan y frena: dicen lo que pasa y cambian con el tiempo (chirrió, llegaron, frenó). Las demás palabras nombran cosas, personas o momentos.',
      { hint: 'Di cada oración empezando con «ayer». La palabra que se ve obligada a cambiar es la que buscas.' }),
    play('quien-lo-hace', '¿Quién hace cada cosa? Ata cada acción a quien la hace. Un personaje se queda sin hilo.', { doc: PLAZA, actores: [{ n: 'don Ramiro', pic: 'carreta' }, { n: 'el profesor', pic: 'persona' }, { n: 'la enfermera', pic: 'persona' }, { n: 'doña Amparo', pic: 'mayor' }, { n: 'Salomé', pic: 'nina' }],
      tarjetas: ['trae los bultos desde el camión', 'compra mangos para sus hijos', 'pide limones', 'regala la guayaba más grande'], va: [0, 1, 2, 3],
      mira: ['Busca en el párrafo 2 la oración de los bultos y pregunta quién los trae.', 'Busca los mangos en el párrafo 4 y pregunta quién los compra.', 'Busca los limones en el párrafo 4 y pregunta quién los pide.', 'En el párrafo 6, una persona da la guayaba y otra la recibe. Pregunta quién la da.'],
      luz: [[2, 'Él trae los bultos de naranja desde el camión'], [4, 'Un profesor compra mangos'], [4, 'Una enfermera pide limones'], [6, 'doña Amparo le regala a Salomé la guayaba más grande']], bien: 'Cada verbo tiene quien lo haga.' },
      '«Él» es don Ramiro, que trae los bultos; el profesor compra mangos; la enfermera pide limones; y doña Amparo regala la guayaba. Salomé la recibe: no es quien regala.',
      { hint: 'Arma la pregunta «¿quién…?» con cada acción y búscala en el texto. Quien recibe algo no es quien lo hace.' }),
    play('pinta-oracion', 'Pinta cada pedazo: **quién lo hace**, **lo que hace** o **a qué le pasa**.', { doc: PLAZA, oraciones: ['Un profesor compra mangos.', 'El carretillero frena su carreta.'], plumas: ['quién lo hace', 'lo que hace', 'a qué le pasa'],
      lineas: ['Un profesor', 'su carreta', 'compra', 'El carretillero', 'frena', 'mangos'], va: [0, 2, 1, 0, 1, 2],
      mira: ['Pregunta quién compra: la respuesta hace la acción.', 'Pregunta qué cosa frena el carretillero: eso recibe la acción.', 'Cambia con «ayer»: es la acción.', 'Pregunta quién frena: la respuesta hace la acción.', 'Cambia con «ayer»: es la acción.', 'Pregunta qué cosa compra: eso recibe la acción.'], bien: 'Quién, qué hace y qué recibe.' },
      'El profesor y el carretillero hacen la acción; «compra» y «frena» son los verbos; los mangos y la carreta reciben lo que se hace.',
      { hint: 'Primero halla lo que se hace. Después pregunta «¿quién?» y, aparte, «¿qué cosa recibe eso?».' }),
    play('voltea-escena', 'Estas oraciones vienen al revés. Pon en cada escena **quién lo hace** y **a quién le pasa**.', { doc: PLAZA, escenas: [{ t: 'A los compradores los atiende la abuela.', verbo: ['atiende', 'atienden'] }, { t: 'Al perro del carnicero lo acaricia Salomé.', verbo: ['acaricia', 'acarician'] }],
      fichas: ['la abuela', 'los compradores', 'Salomé', 'el perro', 'el profesor'], va: [0, 1, 2, 3, null],
      mira: ['Pregunta quién atiende. La respuesta no lleva una «a» delante.', 'Llevan una «a» delante: reciben la acción, no la hacen.', 'Pregunta quién acaricia: está al final de la oración.', 'Lleva «al» delante, que es «a el»: recibe la caricia.', 'El profesor no aparece en ninguna de las dos oraciones.'], bien: 'La «a» marca a quien recibe.' },
      'La abuela atiende a los compradores y Salomé acaricia al perro. Quien recibe la acción lleva «a» delante y se repite con «los» o «lo», aunque vaya primero.',
      { hint: 'Fíjate cuál de los dos lleva «a» o «al» delante: a esa persona o animal le pasa la cosa.' }),
    play('misma-escena', 'La escena es una sola. ¿Cuáles cuentan **lo mismo** y cuáles **cambian quién abraza**?', { doc: PLAZA, base: 'Salomé abraza a su abuela.', rot: ['cuenta lo mismo', 'cambia quién abraza'],
      fichas: ['A su abuela la abraza Salomé.', 'A Salomé la abraza su abuela.', 'La abuela recibe un abrazo de Salomé.', 'La abuela abraza a Salomé.'], va: [0, 1, 0, 1],
      mira: ['La «a» está en la abuela: ¿ella da el abrazo o lo recibe?', 'La «a» está en Salomé: ¿quién queda abrazando?', 'Fíjate de quién viene el abrazo.', 'Mira cuál de las dos lleva la «a» delante.'], bien: 'Se puede cambiar el orden sin cambiar la historia, si la «a» se queda en su sitio.' },
      'Cuentan lo mismo las dos en que el abrazo sale de Salomé y llega a la abuela. En las otras, la «a» pasó a Salomé o desapareció de la abuela: ahora abraza la abuela.',
      { hint: 'En cada frase busca de quién sale el abrazo y a quién le llega. No te guíes por cuál nombre va primero.' }),
    play('sujeto-margen', 'En estas oraciones **no se nombra** a quien actúa. Ponlo al margen. Sobra un nombre.', { doc: PLAZA, lineas: [['Abre su puesto.', 1], ['Mientras sopla el vaso, mira las nubes.', 2], ['Aprieta cada fruta con los dedos.', 3], ['Guardan las cajas y cuentan las monedas.', 6]],
      fichas: ['doña Amparo', 'don Ramiro', 'Salomé', 'la abuela y la nieta', 'los clientes'], va: [0, 1, 2, 3, null],
      mira: ['Vuelve al párrafo 1: ¿de quién venían hablando las oraciones anteriores?', 'En el párrafo 2, ¿quién tiene un vaso en la mano?', 'En el párrafo 3, ¿quién escoge la fruta?', 'El verbo termina en -an: son varias personas. ¿Quiénes acaban de cerrar?', 'Los clientes compran, pero no guardan ni abren el puesto.'],
      luz: [[1, 'Doña Amparo vende frutas'], [2, 'Don Ramiro se lo toma de pie'], [3, 'Las naranjas más dulces las escoge una niña'], [6, 'la abuela y la nieta cierran el puesto']], bien: 'El sujeto callado se nombró antes.' },
      'Abre doña Amparo, de quien venía hablando el párrafo; sopla el vaso don Ramiro; aprieta la fruta Salomé; y guardan, en plural, la abuela y la nieta.',
      { hint: 'Lee la oración de antes en el mismo párrafo: ahí quedó nombrado quien actúa. Y mira si el verbo habla de uno o de varios.' }),
    play('perilla-quien', 'Mueve cada perilla hasta que la oración diga la verdad.', { doc: PLAZA, filas: [{ antes: 'En «A los compradores los atiende su abuela», quien atiende es', topes: ['los compradores', 'la abuela', 'nadie'], va: 1 }, { antes: 'En «Se sienta junto a las cajas», quien se sienta es', topes: ['el perro', 'Salomé', 'el carnicero'], va: 0 }, { antes: 'En «Las naranjas más dulces las escoge una niña», la fruta que se escoge es', topes: ['la guayaba', 'el limón', 'la naranja'], va: 2 }],
      mira: ['«A los compradores» recibe la atención. ¿Quién la da?', 'La oración no lo nombra: mira de quién se hablaba justo antes, en el párrafo 4.', 'Mira con qué fruta comienza la oración: esa es la que alguien escoge.'], bien: 'Quién hace, quién calla y qué recibe.' },
      'La abuela atiende; el que se sienta es el perro del carnicero, nombrado en la oración anterior; y lo que se escoge es la naranja, aunque vaya de primera en la oración.',
      { hint: 'Responde cada una volviendo al párrafo: quién actúa no siempre está en la misma oración ni al comienzo.' }),
    play('arma-dibujo', 'Mira el dibujo y arma la oración: **quién**, **qué hace** y **a qué**.', { doc: PLAZA, dibujo: 'persigue', rot: ['¿quién?', '¿qué hace?', '¿a qué?'],
      fichas: ['La niña', 'persigue', 'las guayabas', 'Las guayabas', 'persiguen', 'a la niña'], va: [0, 1, 2, null, null, null],
      mira: ['Mira quién corre detrás: esa abre la oración.', 'Corre una sola persona: el verbo va en singular.', 'Pregunta qué va persiguiendo.', 'En el dibujo las frutas ruedan; no van detrás de nadie.', '«Persiguen» habla de varios, y quien corre es una sola.', 'La niña es quien corre, no a quien persiguen.'], luz: [[5, 'Salomé las persigue']], bien: 'El dibujo y la oración cuentan lo mismo.' },
      'La niña persigue las guayabas: ella hace la acción, el verbo va en singular porque es una sola y las guayabas son lo perseguido.',
      { hint: 'Señala en el dibujo quién se mueve detrás y qué va delante. Luego revisa si el verbo habla de uno o de varios.' }),
  ]);

  // ---------------- Lección 2 · Dónde termina una idea ----------------
  const chorro = 'en invierno el agua sube los niños no pueden pasar la maestra espera en la otra orilla algunas familias usan el camino largo';
  const cortes = ['4', '9', '16'];
  const miraChorro = Object.fromEntries(chorro.split(' ').slice(0, -1).map((w, i) => [i, `Después de «${w}» la idea sigue: prueba a decirla hasta ahí y mira si queda completa.`]).filter(([i]) => !cortes.includes(String(i))));
  setLesson('pu-os-2', [
    play('corta-ideas', 'A este pedazo se le borraron los puntos. Toca la **última palabra de cada idea**; la final ya tiene su punto.', { doc: PUENTE, chorro, va: cortes, n: 3, mira: miraChorro, bien: 'Cuatro ideas, cada una con su acción.' },
      'Son cuatro ideas: el agua sube; los niños no pueden pasar; la maestra espera en la otra orilla; algunas familias usan el camino largo. Cada una tiene su propio verbo.',
      { hint: 'Cuenta las palabras que dicen una acción. Cada idea trae la suya: corta justo antes de que empiece a hablarse de otra cosa.' }),
    play('mueve-coma', 'Una coma cambia lo que se entiende. Pon cada coma donde el letrero diga **lo que se quiere**.', { doc: PUENTE, filas: [
      { pide: 'El puente está dañado: el letrero debe pedir que la persona se quede quieta.', palabras: ['Espere', 'no', 'cruce'], va: 0, vistas: { sin: [['persona', 'duda', 'no se entiende']], 0: [['persona', '', 'se queda quieta'], ['puente', '', 'no pasa']], 1: [['persona', '', 'sigue andando'], ['puente', 'foco', 'cruza']] } },
      { pide: 'La maestra quiere avisar a los niños que van a pintar. Que se entienda que les habla a ellos.', palabras: ['Vamos', 'a', 'pintar', 'niños'], va: 2, vistas: { sin: [['brocha', '', 'pintan'], ['nina', 'fuera', '¡a los niños!']], 0: [['brocha', 'duda', 'vamos…'], ['nina', 'fuera', '¡pintar niños!']], 1: [['brocha', 'duda', 'a…'], ['nina', 'fuera', '¡pintar niños!']], 2: [['nina', 'foco', 'los llaman'], ['brocha', '', 'a pintar']] } }],
      mira: ['Lee en voz alta haciendo una pausa en la coma: ¿la persona se queda o se va?', 'Sin una pausa antes de «niños», los niños parecen lo que se va a pintar.'], bien: 'Una coma separa la orden y llama a quien se le habla.' },
      '«Espere, no cruce» pide quedarse; con la coma tras «no» diría que cruce. En «Vamos a pintar, niños» la coma deja claro que a los niños se les habla; sin ella, parecería que los van a pintar.',
      { hint: 'Haz una pausa corta donde pongas la coma y escucha: lo que queda antes de la pausa se entiende junto, como un solo mensaje.' }),
    play('pliega-incisos', 'En cada oración hay un **dato añadido** entre comas. Tócalo para plegarlo y mira lo que queda.', { doc: PUENTE, cortadas: [['Don Evelio,', 'un albañil jubilado,', 'reunió a los vecinos.'], ['La guadua,', 'que crece en la finca de los Ríos,', 'sería el material principal.'], ['La señora Blanca,', 'que vende huevos,', 'pidió ver el dibujo.']],
      va: ['0.1', '1.1', '2.1'], n: 3, mira: { '0.0': 'Sin esto no se sabe quién reunió a los vecinos.', '0.2': 'Aquí está la acción: si la pliegas, la oración no cuenta nada.', '1.0': 'Sin esto no se sabe de qué material se habla.', '1.2': 'Aquí está lo que se afirma de la guadua.', '2.0': 'Sin esto no se sabe quién pidió ver el dibujo.', '2.2': 'Aquí está lo que ella hizo.' }, bien: 'Sin el dato añadido, la oración sigue en pie.' },
      'Se pliegan «un albañil jubilado», «que crece en la finca de los Ríos» y «que vende huevos». Quedan los esqueletos: quién y qué hizo.',
      { hint: 'Quita un trozo y lee lo que queda. Si todavía se sabe quién y qué pasa, ese trozo era un añadido.' }),
    play('dato-a-quien', '¿De quién habla cada dato añadido? Átalo. Una tarjeta se queda sin hilo.', { doc: PUENTE, actores: [{ n: 'don Evelio', pic: 'mayor' }, { n: 'la guadua', pic: 'puente' }, { n: 'las mujeres del comité', pic: 'gente' }, { n: 'la ingeniera', pic: 'persona' }, { n: 'la señora Blanca', pic: 'mayor' }],
      tarjetas: ['un albañil jubilado', 'que crece en abundancia', 'cansadas de cruzar con los zapatos en la mano', 'que llegó para frenar la obra'], va: [0, 1, 2, 3],
      mira: ['El dato va pegado, justo después de un nombre. Búscalo en el párrafo 2.', 'Pregunta qué cosa puede crecer.', '«Cansadas» habla de varias mujeres.', 'Busca en el párrafo 4 quién llegó.'],
      luz: [[2, 'un albañil jubilado'], [3, 'que crece en abundancia'], [3, 'cansadas de cruzar con los zapatos en la mano'], [4, 'que llegó para frenar la obra']], bien: 'El dato se pega al nombre que tiene antes.' },
      'El albañil es don Evelio; lo que crece es la guadua; las cansadas son las mujeres del comité; y quien llegó a frenar la obra es la ingeniera. Cada dato va justo después de su nombre.',
      { hint: 'Busca cada dato en el texto y mira el nombre que aparece inmediatamente antes de su coma.' }),
    play('cuenta-ideas', '¿Cuántas **acciones** cuenta cada oración? No cuentes comas: cuenta verbos.', { doc: PUENTE, rot: ['una acción', 'dos acciones', 'tres acciones'],
      fichas: ['En invierno el agua sube.', 'Don Evelio, un albañil jubilado, reunió a los vecinos.', 'Los jóvenes cargaron piedra y clavaron las cañas.', 'El puente tiembla, cruje y resiste.', 'El señor Ríos, dueño de la finca, puso las cañas.'], va: [0, 0, 1, 2, 0],
      mira: ['Busca cuántas palabras dicen algo que pasa.', 'Tiene comas, pero ¿cuántas cosas hace don Evelio?', 'Hay una «y» que une dos cosas que hacen los jóvenes.', 'Cuenta una por una las cosas que hace el puente.', 'El dato entre comas no trae ninguna acción.'], bien: 'Las comas no cuentan acciones: los verbos sí.' },
      'Sube: una. Reunió: una, aunque haya comas. Cargaron y clavaron: dos. Tiembla, cruje y resiste: tres. Puso: una, porque «dueño de la finca» solo dice quién es.',
      { hint: 'Señala en cada oración las palabras que cambian si dices «ayer» o «mañana» y cuenta cuántas son.' }),
    play('pinta-esqueleto', 'Pinta cada pedazo: ¿es de la **idea principal** o es un **dato añadido**?', { doc: PUENTE, oraciones: ['Aunque nadie tenía planos, el grupo levantó el primer tramo en tres fines de semana.', 'Una ingeniera, que llegó para frenar la obra, terminó midiendo los apoyos.'], plumas: ['idea principal', 'dato añadido'],
      lineas: ['Aunque nadie tenía planos,', 'el grupo levantó el primer tramo', 'en tres fines de semana.', 'Una ingeniera', 'que llegó para frenar la obra,', 'terminó midiendo los apoyos.'], va: [1, 0, 1, 0, 1, 0],
      mira: ['Empieza con «Aunque»: no puede quedarse solo.', 'Léelo solo: dice quién y qué hizo.', 'Dice en cuánto tiempo: si lo quitas, el hecho sigue.', 'Es quien hace la acción final: sin ella no hay oración.', 'Va entre comas y empieza con «que»: aclara quién es.', 'Dice lo que ella terminó haciendo.'], bien: 'El esqueleto: el grupo levantó el tramo; la ingeniera terminó midiendo.' },
      'La idea principal dice quién y qué hizo: «el grupo levantó el primer tramo» y «una ingeniera terminó midiendo los apoyos». Lo demás pone la dificultad, el tiempo o una aclaración.',
      { hint: 'Prueba a decir cada pedazo solo, o a quitarlo. Lo que se puede quitar sin perder el hecho es un añadido.' }),
    play('esqueleto-largo', 'Deja la frase en los huesos: **de quién se habla**, **qué le pasó** y **qué logró**.', { doc: PUENTE, base: 'Cuando llegó la creciente de octubre, el puente, que muchos habían mirado con desconfianza, tembló bajo el golpe del agua, pero resistió.', rot: ['¿de qué se habla?', '¿qué le pasó?', 'pero ¿qué logró?'],
      fichas: ['el puente', 'tembló', 'resistió', 'la creciente', 'muchos', 'habían mirado'], va: [0, 1, 2, null, null, null],
      mira: ['Busca el nombre que está justo antes de la coma y del «que».', 'Mira el verbo que viene después de cerrar el dato añadido.', 'Mira el verbo que va después de «pero».', 'La creciente solo dice cuándo pasó.', '«Muchos» está dentro del dato añadido.', 'Eso lo hicieron otros, dentro del dato añadido.'],
      luz: [[5, 'el puente'], [5, 'tembló bajo el golpe del agua'], [5, 'resistió']], bien: 'El puente tembló, pero resistió.' },
      'El esqueleto es «el puente tembló, pero resistió». La creciente dice cuándo, y «que muchos habían mirado con desconfianza» es un dato sobre el puente.',
      { hint: 'Primero pliega lo que dice cuándo y lo que está entre comas empezando con «que». Mira lo que sobrevive.' }),
    play('arma-vagones', 'Esta frase larga se desarmó. Engancha los vagones en orden.', { tiras: ['Cuando llegó la creciente de octubre,', 'el puente,', 'que muchos habían mirado con desconfianza,', 'tembló bajo el golpe del agua,', 'pero resistió', 'sin perder un solo travesaño.'], fija: 1, ini: [0, 4, 3, 1, 5, 2],
      mira: ['', 'Después de decir cuándo, falta saber de qué se habla.', 'Empieza con «que»: va pegado al nombre que describe.', 'Dice qué le pasó: antes hay que nombrar de quién se habla y su dato.', '«Pero» opone: antes tiene que haber algo a lo que oponerse.', 'Termina en punto: es el último vagón.'], bien: 'Cuándo, quién, su dato, lo que pasó, el giro y el cierre.' },
      'Primero se dice cuándo; luego se nombra el puente y, pegado a él, su dato; después lo que le pasó, el «pero» que lo voltea y, al final, el pedazo con el punto.',
      { hint: 'El punto marca el último vagón, y un vagón que empieza con «que» se engancha justo detrás del nombre que describe.' }),
  ]);

  // ---------------- Lección 3 · Palabras que voltean la frase ----------------
  setLesson('pu-os-3', [
    play('interruptor-no', 'Prende o apaga cada negación hasta que el dibujo cumpla el reglamento.', { doc: CANCHA, filas: [{ antes: 'Con bicicleta', llave: 'no', despues: 'se entra.', pic: 'bici', va: 1 }, { antes: 'Los entrenadores', llave: 'no', despues: 'tienen llave.', pic: 'llave', va: 0 }, { antes: 'Los perros', llave: 'nunca', despues: 'entran.', pic: 'perro', va: 1 }, { antes: 'Dentro de la reja', llave: 'no', despues: 'se vende comida.', pic: 'fruta', va: 1 }],
      mira: ['Busca la regla de la bicicleta: empieza con «Nadie».', 'Busca quiénes tienen llave: ¿el texto se la quita o se la da?', 'Busca la regla de los perros.', 'Busca la comida: la oración empieza con «Tampoco».'], luz: [[2, 'Nadie puede entrar con bicicleta'], [2, 'Solo los entrenadores tienen llave'], [3, 'Los perros nunca entran'], [3, 'Tampoco se permite vender comida']], bien: 'Cada negación prohíbe algo distinto.' },
      'Con bicicleta no se entra («nadie puede»), los entrenadores sí tienen llave, los perros nunca entran y tampoco se vende comida dentro de la reja.',
      { hint: 'Por cada interruptor busca la regla en los párrafos 2 y 3 y compara: ¿el texto lo permite o lo prohíbe?' }),
    play('mueve-solo', 'Pon «solo» **justo delante** de lo que cada letrero dice que es único.', { doc: CANCHA, filas: [
      { pide: 'Lo único son las personas: nadie más abre la reja.', palabras: ['Los entrenadores', 'abren', 'la reja'], va: 0, partes: [['gente', 'entrenadores', 'persona', 'otros'], ['llave', 'abren', 'escoba', 'otra cosa'], ['reja', 'la reja', 'puente', 'otro lugar']] },
      { pide: 'Lo único es la cosa pintada: la reja y ninguna otra.', palabras: ['Los vecinos', 'pintan', 'la reja'], va: 2, partes: [['gente', 'vecinos', 'persona', 'otros'], ['brocha', 'pintan', 'escoba', 'otra cosa'], ['reja', 'la reja', 'puente', 'otro lugar']] },
      { pide: 'Lo único es el momento: de noche y a ninguna otra hora.', propio: true, palabras: ['Los adultos', 'juegan', 'de noche'], va: 2, partes: [['gente', 'adultos', 'persona', 'otros'], ['balon', 'juegan', 'escoba', 'otra cosa'], ['noche', 'de noche', 'puente', 'otra hora']] }],
      mira: ['Lo que no puede cambiar es la persona: «solo» va delante de ella.', 'Lo único es la cosa pintada: «solo» va delante de ella.', 'Lo único es el momento: «solo» va delante de él.'], bien: '«Solo» limita lo que tiene justo después.' },
      '«Solo los entrenadores abren la reja» limita quién; «Los vecinos pintan solo la reja» limita qué cosa; y «Los adultos juegan solo de noche» limita cuándo.',
      { hint: 'Pregunta qué es lo único: ¿la persona, la cosa o el momento? La palabra se pone justo delante de eso.' }),
    play('pinta-gente', 'Según la regla, ¿**quiénes sí pueden** jugar? Tócalos.', { doc: CANCHA, base: 'Los niños menores de diez años no juegan de noche, a menos que los acompañe un adulto.',
      gente: [{ t: 'Niño de 8 años, de noche, sin compañía', pic: 'noche' }, { t: 'Niña de 9 años, de noche, con su tía', pic: 'gente' }, { t: 'Joven de 15 años, de noche, sin compañía', pic: 'persona' }, { t: 'Niño de 7 años, de día, sin compañía', pic: 'nina' }, { t: 'Niña de 6 años, de noche, con un amigo de 9', pic: 'noche' }],
      va: [1, 2, 3], n: 3, mira: { 0: 'Es menor de diez, es de noche y no hay adulto: la excepción no lo salva.', 4: 'Un amigo de nueve años no es un adulto.' }, luz: [[3, 'a menos que los acompañe un adulto']], bien: 'La regla solo frena a menores de diez, de noche y sin adulto.' },
      'Juegan la niña con su tía (hay un adulto), el joven de 15 (no es menor de diez) y el niño de día (la regla habla de la noche). Los otros dos son menores, de noche y sin adulto.',
      { hint: 'A cada persona hazle tres preguntas: ¿tiene menos de diez?, ¿es de noche?, ¿la acompaña un adulto?' }),
    play('caso-regla', 'Aplica las reglas: ata cada caso a lo que le pasa.', { doc: CANCHA, base: 'Abre todos los días, salvo los lunes. Los perros nunca entran. Ningún equipo juega más de dos horas seguidas. Los menores de diez no juegan de noche, a menos que los acompañe un adulto.', destinos: ['sí se permite', 'no se permite'],
      tarjetas: ['Un vecino quiere entrar un lunes.', 'Una familia llega con su perro con correa.', 'Un niño de 8 juega de noche con su papá.', 'Un equipo quiere jugar tres horas seguidas.', 'Un adulto juega un viernes por la tarde.'], va: [1, 1, 0, 1, 0],
      mira: ['El lunes es justo el día que se exceptúa.', '«Nunca» no deja ningún caso por fuera, tampoco con correa.', 'Hay un adulto: se cumple la condición que abre la excepción.', 'Tres es más que dos.', 'Ninguna regla frena ese día a un adulto.'], bien: '«Salvo» saca un caso; «a menos que» abre una puerta.' },
      'No se permite entrar el lunes, ni el perro, ni jugar tres horas. Sí se permite el niño con su papá, porque va con un adulto, y el adulto del viernes.',
      { hint: 'Busca para cada caso la regla que habla de él y mira si cae en la excepción o cumple la condición.' }),
    play('apaga-negaciones', 'Dos negaciones sobre lo mismo se cancelan. **Táchalas** y lee lo que queda.', { doc: CANCHA, cortadas: [['No es cierto que', 'los adultos', 'no', 'puedan jugar', 'los sábados.'], ['No es verdad que', 'la reja', 'no', 'se abra', 'los martes.']], afirma: ['Los adultos pueden jugar los sábados.', 'La reja se abre los martes.'],
      va: ['0.0', '0.2', '1.0', '1.2'], n: 4, mira: { '0.1': 'Dice de quién se habla: no niega nada.', '0.3': 'Es la acción: no niega nada.', '0.4': 'Dice cuándo: no niega nada.', '1.1': 'Dice de qué se habla: no niega nada.', '1.3': 'Es la acción: no niega nada.', '1.4': 'Dice cuándo: no niega nada.' }, bien: 'Negar una negación devuelve la afirmación.' },
      '«No es cierto que… no puedan» tiene dos negaciones sobre la misma idea: se cancelan y queda que sí pueden. Igual con la reja: sí se abre los martes.',
      { hint: 'Busca en cada oración las palabras que dicen «no»: una está al comienzo, sola o dentro de una expresión.' }),
    play('dice-o-contrario', 'Compara cada frase con la regla: ¿**dice lo mismo** o **dice otra cosa**?', { doc: CANCHA, base: 'Ningún equipo puede usar la cancha más de dos horas seguidas.', rot: ['dice lo mismo', 'dice otra cosa'],
      fichas: ['Todo equipo debe salir antes de pasar de dos horas.', 'Algún equipo puede quedarse tres horas.', 'No hay equipo que pueda jugar más de dos horas seguidas.', 'Cada equipo debe jugar dos horas exactas.', 'Ningún equipo puede jugar menos de dos horas.'], va: [0, 1, 0, 1, 1],
      mira: ['«Todo equipo debe salir» y «ningún equipo puede quedarse» apuntan al mismo límite.', 'La regla no deja a ningún equipo pasar de dos.', '«No hay equipo que pueda» es lo mismo que «ningún equipo puede»: compara el tope.', 'La regla pone un tope; no obliga a llegar hasta él.', 'La regla limita lo más, no lo menos.'], bien: 'Un tope dice hasta dónde, no cuánto exactamente.' },
      'Dicen lo mismo «todo equipo debe salir antes de pasar» y «no hay equipo que pueda jugar más de dos horas». Las otras permiten pasarse o cambian el tope por una obligación o un mínimo.',
      { hint: 'La regla pone un límite por arriba. Pregunta por cada frase si respeta ese límite sin inventar otro.' }),
    play('falsa-palabra', 'Cada resumen tiene **un trozo** que lo vuelve falso. Tócalo.', { doc: CANCHA, cortadas: [['Los entrenadores', 'no', 'son los únicos', 'con llave.'], ['La cancha abre', 'todos los días,', 'incluidos', 'los lunes.'], ['Quien repite', 'una falta', 'pierde su turno', 'del mes.'], ['Los sábados por la mañana', 'juegan', 'también', 'los niños del colegio.']],
      va: ['0.1', '1.2', '2.3', '3.2'], n: 4, mira: { '0.0': 'El texto sí habla de los entrenadores.', '0.2': 'El texto dice «solo ellos»: esa parte concuerda.', '0.3': 'Lo de la llave sí está.', '1.0': 'Es cierto que abre.', '1.1': 'El texto dice «todos los días», aunque falta ver la excepción.', '1.3': 'El lunes sí es el día especial: mira qué se dice de él.', '2.0': 'El texto sí habla de repetir.', '2.1': 'La falta repetida sí está.', '2.2': 'Perder el turno sí está.', '3.0': 'Ese horario sí está en el texto.', '3.1': 'Que juegan es cierto.', '3.3': 'Son ellos quienes juegan a esa hora.' }, luz: [[2, 'Solo los entrenadores tienen llave'], [2, 'salvo los lunes'], [5, 'su turno de la semana'], [4, 'juegan únicamente los niños del colegio']], bien: 'Un solo trozo basta para volver falso un resumen.' },
      'Sobra «no»; «incluidos» debe ser «salvo»; el turno es de la semana, no del mes; y «también» debe ser «solo», porque a esa hora juegan únicamente los niños.',
      { hint: 'Compara cada resumen con su regla palabra por palabra, sobre todo las pequeñas: las que niegan, incluyen, excluyen o miden.' }),
    play('ajusta-alcance', 'Mueve cada perilla hasta que la oración diga lo mismo que el texto.', { doc: CANCHA, filas: [{ antes: 'Según las reglas, los perros', topes: ['siempre pueden', 'a veces pueden', 'nunca pueden'], despues: 'entrar.', va: 2 }, { antes: 'Quien rompe una regla por primera vez', topes: ['recibe un aviso', 'pierde su turno', 'sale para siempre'], va: 0 }, { antes: 'Sobre las niñas, la junta cuenta que', topes: ['ninguna está inscrita', 'sí hay algunas inscritas', 'todos los inscritos son niñas'], va: 1 }],
      mira: ['Busca «nunca… ni siquiera con correa».', 'Lee qué pasa primero y qué pasa solo si se repite.', '«Tampoco es verdad que ninguna…» niega que no haya.'], luz: [[3, 'Los perros nunca entran'], [5, 'Primero recibirá un aviso'], [4, 'ya hay dos equipos femeninos']], bien: 'El mismo alcance que el texto.' },
      'Los perros nunca pueden entrar; la primera vez hay un aviso, y el turno se pierde solo al repetir; y como no es verdad que ninguna niña esté inscrita, sí hay algunas.',
      { hint: 'Busca cada tema en el texto y fíjate en las palabras que dicen cuántos, cuándo o con qué condición.' }),
  ]);

  // ---------------- Evaluación: texto nuevo ----------------
  const HUERTA = {
    id: 'lec-os-huerta', title: 'La huerta de Los Cedros',
    paras: [
      'En el conjunto Los Cedros había un lote que nadie quería. Allí crecía pasto alto y se acumulaban escombros. Una vecina, Mercedes Pardo, propuso convertirlo en huerta. Durante años, quienes pasaban por allí apuraban el paso. La administración respondió que aceptaba, a menos que el proyecto les costara dinero a los residentes. Mercedes consiguió las semillas con un vivero del barrio y pidió prestadas dos palas.',
      'Las primeras semanas trabajaron pocos. Sacaron piedras, regaron la tierra y sembraron cilantro. A Mercedes la ayudaban sobre todo los niños. Ella anotaba en una libreta quién venía y qué hacía. Solo cuando brotaron las primeras hojas empezaron a aparecer más manos. Un vecino llegó con una regadera vieja y otro, con tablas para armar los bordes.',
      'La huerta tiene reglas sencillas. Nadie puede cosechar sin haber sembrado, salvo las personas mayores de setenta años, que reciben una bolsa cada viernes. Los químicos están prohibidos. Los riegos se turnan por apartamentos. Nunca se riega al mediodía, porque el agua se pierde antes de llegar a las raíces.',
      'No es cierto que la huerta no tenga problemas. En enero el calor secó media cosecha, y un gato, que nadie ha logrado identificar, escarba entre las lechugas. Algunos propietarios, molestos por el olor del abono, pidieron cerrarla. Mercedes no se desanimó: consiguió una tela de sombra y la tendió sobre las camas de siembra.',
      'La asamblea votó en marzo. Ganó la huerta por pocos votos. Desde entonces, el abono se guarda en canecas tapadas y los vecinos que se quejaban reciben, sin pedirlo, un manojo de cilantro. Uno de ellos, el señor Duarte, ya pregunta cuándo le toca sembrar. Mercedes lo apuntó en la libreta, junto a los niños de la primera semana.',
    ],
  };
  const Q = (q, options, answer, explain, hint) => play('pregunta-examen', 'Pregunta del examen', { doc: HUERTA, q, options, answer }, explain, { hint, kind: 'Comprensión lectora' });
  setExam('pu-oracion', 'Evaluación · La oración y sus signos', [
    ['pu-os-1', 'Quien recibe la acción lleva «a» delante, aunque vaya de primero.',
      Q('En «A Mercedes la ayudaban sobre todo los niños», quienes ayudaban eran:', ['Mercedes y su familia', 'Los niños', 'Los propietarios', 'Los miembros de la administración'], 1,
        '«A Mercedes» recibe la ayuda: lleva «a» y se repite con «la». El verbo «ayudaban» va en plural y concuerda con «los niños».',
        'Pregunta quién ayudaba y fíjate en el nombre que no lleva «a» delante.')],
    ['pu-os-1', 'Cuando no se nombra quién actúa, se busca en las oraciones anteriores.',
      Q('En «Sacaron piedras, regaron la tierra y sembraron cilantro», las acciones las hicieron:', ['Quienes trabajaron las primeras semanas', 'Los propietarios molestos por el abono', 'Las personas mayores de setenta años', 'Los integrantes de la asamblea'], 0,
        'La oración anterior dice que las primeras semanas trabajaron pocos: ellos son el sujeto callado de «sacaron», «regaron» y «sembraron».',
        'Lee la oración que está justo antes: ahí queda nombrado quien actúa.')],
    ['pu-os-1', 'El sujeto se halla preguntando quién hace la acción.',
      Q('Según el texto, quien propuso convertir el lote en huerta fue:', ['La administración del conjunto', 'El señor Duarte', 'Una vecina llamada Mercedes Pardo', 'Un grupo de niños del conjunto'], 2,
        '«Una vecina, Mercedes Pardo, propuso convertirlo en huerta». La administración aceptó con una condición; no lo propuso.',
        'Busca el verbo «propuso» y pregunta quién lo hizo.')],
    ['pu-os-2', 'Un dato entre comas se puede plegar: lo que queda es la idea principal.',
      Q('En «un gato, que nadie ha logrado identificar, escarba entre las lechugas», la idea principal es:', ['Que nadie ha logrado identificar las lechugas', 'Que hay lechugas que nadie ha sembrado todavía', 'Que alguien escarba para identificar a un gato', 'Que un gato escarba entre las lechugas'], 3,
        'Al plegar el dato entre comas queda «un gato escarba entre las lechugas». Que no se haya identificado es una aclaración sobre el gato.',
        'Quita lo que va entre las dos comas y lee lo que queda.')],
    ['pu-os-2', 'Un dato que empieza con «que» describe al nombre que tiene justo antes.',
      Q('La parte «que reciben una bolsa cada viernes» describe a:', ['Quienes siembran todas las semanas', 'Los apartamentos que se turnan el riego', 'Las personas mayores de setenta años', 'Los propietarios que pidieron cerrar la huerta'], 2,
        'Va pegada a «las personas mayores de setenta años»: son ellas quienes reciben la bolsa, y por eso son la excepción a la regla.',
        'Mira el grupo de personas que aparece inmediatamente antes de la coma.')],
    ['pu-os-2', 'Un dato añadido puede dar la razón de lo que hace alguien.',
      Q('En el párrafo 4, la expresión «molestos por el olor del abono» explica:', ['Por qué algunos propietarios pidieron cerrar la huerta', 'Por qué un gato escarba entre las lechugas', 'Por qué el calor secó media cosecha en enero', 'Por qué Mercedes consiguió una tela de sombra'], 0,
        'La expresión va entre comas, pegada a «algunos propietarios», y da la razón de lo que hicieron: pedir que se cerrara.',
        'Pregunta a quiénes describe y qué hicieron en la misma oración.')],
    ['pu-os-3', '«Salvo» saca un caso de la regla.',
      Q('Según las reglas, puede cosechar sin haber sembrado:', ['Ninguna persona, sin excepción alguna', 'Cualquier niño que viva en el conjunto', 'Quien tenga más de setenta años', 'Quien cumpla su turno de riego'], 2,
        '«Nadie puede cosechar sin haber sembrado, salvo las personas mayores de setenta años»: ellas son la única excepción.',
        'Busca la palabra que deja a un grupo por fuera de la prohibición.')],
    ['pu-os-3', 'Negar una negación afirma.',
      Q('«No es cierto que la huerta no tenga problemas» quiere decir que la huerta:', ['No tiene ningún problema por ahora', 'Sí tiene problemas', 'Nunca ha tenido problemas graves', 'Pronto dejará de tener problemas'], 1,
        'Hay dos negaciones sobre la misma idea: se cancelan y queda que la huerta sí tiene problemas. El párrafo los enumera a continuación.',
        'Cuenta las palabras que niegan y piensa qué pasa cuando una niega a la otra.')],
    ['pu-os-3', '«A menos que» dice el único caso en que algo no vale.',
      Q('La administración aceptaba la huerta:', ['Siempre que los residentes pagaran por ella', 'Si no les costaba dinero a los residentes', 'Aunque les costara mucho dinero a todos', 'Solo para los residentes que no pagaban'], 1,
        '«Aceptaba, a menos que el proyecto les costara dinero» significa que aceptaba mientras no costara. Si costaba, no aceptaba.',
        'Di la condición al revés: ¿en qué único caso la administración no aceptaba?')],
  ]);
});
