// Gimnasio de Lectura Crítica del Preicfes, mundo literario, con los juegos lc- (spec 2026-12-05-lectura-creativa).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-en-inferencia.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  const PARAGUAS = { forma: 'cuento', titulo: 'El paraguas rojo', ficha: { autor: 'Cuento escrito para Zuka', capitulo: 'Cuento breve' },
    partes: [
      'Todas las tardes, a las cinco, don Ernesto salía a caminar con un paraguas rojo, aunque hiciera sol. En la cuadra se reían: «Ahí va el viejo con su sombrilla de payaso».',
      'Yo también me reía, hasta el día en que se me dañó la cicla frente a su casa y él me invitó a esperar en la terraza. El paraguas estaba recostado en la puerta, cerrado, como quien espera a alguien.',
      '«Era de mi esposa», me dijo, sin que yo preguntara. «Ella decía que el rojo se ve desde lejos, para que la gente que uno quiere lo encuentre». Lo abrió despacio, como quien abre una ventana, y miró el cielo limpio.',
      'Esa tarde no me reí. Al otro día, cuando lo vi pasar con su paraguas encendido bajo el sol, crucé la calle y le pregunté si podía acompañarlo. Me prestó su brazo.',
    ] };
  reto('lit-1', ['icf-lc-literario-1'], 2, 'El paraguas rojo', 'Voces, imágenes y lo que no se dice',
    'Un vecino camina bajo el sol con un paraguas rojo y la cuadra se ríe. Un joven cuenta cómo descubrió por qué: lee el cuento como lo haría en el examen.', [
      ['Quién habla', 'En un cuento hablan el narrador, los personajes y, a veces, alguien citado por ellos.', 'lc-voces', 'Arrastra cada frase a quien la dice.',
        { doc: PARAGUAS, voces: [{ nombre: 'El narrador', rol: 'Joven que cuenta' }, { nombre: 'Don Ernesto', rol: 'Vecino' }, { nombre: 'La esposa de Ernesto', rol: 'Citada por él' }],
          citas: [{ t: 'Yo también me reía.', de: 0 }, { t: 'Era de mi esposa.', de: 1 }, { t: 'El rojo se ve desde lejos, para que la gente que uno quiere lo encuentre.', de: 2 }, { t: 'Esa tarde no me reí.', de: 0 }] },
        'El narrador cuenta en primera persona; don Ernesto habla entre comillas y, dentro de lo que dice, cita lo que decía su esposa («Ella decía que…»).',
        ['Busca quién dice «yo» y qué va entre comillas.', 'Dentro de las palabras de don Ernesto hay otra voz: la de alguien que «decía» algo.'], 'Una voz dentro de otra.'],
      ['Una imagen', 'La comparación muestra cómo abre el paraguas, no solo que lo abre.', 'lc-lupa', 'Elige lo que quiere decir la comparación.',
        { doc: PARAGUAS, frase: 'Lo abrió despacio, como quien abre una ventana, y miró el cielo limpio.', palabra: 'como quien abre una ventana',
          opciones: ['con cuidado, como dejando entrar algo querido', 'con fuerza y con rabia', 'sin darse cuenta de lo que hacía'], answer: 0,
          porque: { 1: 'La frase dice que lo abrió despacio: no hay fuerza ni rabia.', 2: 'Don Ernesto sabe muy bien lo que hace: acaba de contar de quién era.' } },
        'Abrir una ventana es dejar entrar luz y aire: la comparación muestra que abre el paraguas con cuidado, como quien deja entrar un recuerdo querido.',
        ['Piensa qué entra por una ventana cuando se abre y cómo se abre la de un lugar querido.', 'Fíjate también en la palabra «despacio», que va antes de la comparación.'], 'La imagen dice cómo.'],
      ['Lo que no se dice', 'El cuento nunca dice «la extraña»: junta las pistas.', 'lc-detective', 'Marca las pistas y elige por qué don Ernesto sale con el paraguas.',
        { doc: PARAGUAS, pistas: ['Era de mi esposa', 'para que la gente que uno quiere lo encuentre'],
          conclusiones: ['Lo lleva para recordar a su esposa y sentirla cerca.', 'Le tiene miedo a la lluvia de la tarde.', 'Quiere que los vecinos se rían de él.'], answer: 0,
          porque: { 1: 'Sale con el paraguas aunque haga sol: no es por la lluvia.', 2: 'Las risas de la cuadra le pasan por el lado; no las busca.' } },
        'El paraguas era de su esposa, y ella decía que el rojo sirve para que la gente querida lo encuentre: él lo lleva para mantenerla cerca.',
        ['Junta de quién era el paraguas con lo que ella decía del color rojo.', 'Aunque haga sol, él lo abre y mira el cielo: ¿a quién busca?'], 'Pistas, no palabras.'],
    ], 'Hablan el narrador, don Ernesto y, citada, su esposa; lo abre con cuidado; lo lleva por ella.',
    'En un cuento, lo más importante casi nunca se dice: se deja ver en las voces, las imágenes y los gestos.');

  const FLOR = { forma: 'poema', titulo: 'Una flor terca', ficha: { autor: 'Poema escrito para Zuka', tipo: 'poema' },
    partes: [
      'Entre dos baldosas rotas\nde la calle del colegio\nsalió una flor amarilla\nque nadie había sembrado.',
      'El cemento le dijo que no,\nel invierno le dijo que no,\nla gente con prisa le dijo que no.',
      'Ella, terca, siguió abriendo\nun sol pequeñito\nen la mitad del gris.',
    ] };
  reto('lit-2', ['icf-lc-literario-2', 'icf-lc-literario-3'], 3, 'Una flor terca', 'Repetición, imagen, tema y tono',
    'En la calle del colegio, una flor sale entre las baldosas. Un poema corto cuenta su historia: descubre cómo lo hace y qué quiere decir.', [
      ['Lo que se repite', 'Una repetición puede amontonar obstáculos para que se sientan.', 'lc-evidencia', 'Toca los versos que prueban esta afirmación.',
        { doc: FLOR, afirmacion: 'El poema repite una misma estructura para mostrar todo lo que se opone a la flor.', prueban: ['El cemento le dijo', 'el invierno le dijo', 'la gente con prisa'] },
        'Tres versos terminan igual, «le dijo que no»: la repetición junta al cemento, al invierno y a la gente como obstáculos.',
        ['Busca los versos que terminan con las mismas palabras.', 'Cada uno de esos versos nombra algo distinto que le dice «no» a la flor.'], 'La repetición pesa.'],
      ['La imagen', 'Un color puede volverse otra cosa en un poema.', 'lc-lupa', 'Elige a qué se refiere la imagen.',
        { doc: FLOR, frase: 'Ella, terca, siguió abriendo un sol pequeñito en la mitad del gris.', palabra: 'un sol pequeñito',
          opciones: ['la flor amarilla que se abre', 'el sol del cielo', 'una lámpara de la calle'], answer: 0,
          porque: { 1: 'El verso dice que «ella», la flor, lo va abriendo: no es el sol del cielo.', 2: 'Ninguna lámpara aparece en el poema.' } },
        'La flor es amarilla y se abre en medio del cemento gris: el poema la llama «un sol pequeñito», una metáfora.',
        ['Recuerda de qué color es la flor y qué está haciendo en la última estrofa.', 'El «gris» es el cemento de la calle: ¿qué cosa amarilla se abre en medio de él?'], 'Metáfora de color.'],
      ['Tema y tono', 'El tema es de qué habla en el fondo; el tono, con qué sentimiento.', 'lc-titular', 'Arma el tema y el tono del poema. Sobran fichas.',
        { doc: FLOR, rotulo: 'Tema y tono', casillas: ['Tema', 'Tono'], answer: ['Una vida que crece contra todo', 'admirado y esperanzado'], extra: ['La basura de las calles', 'burlón y triste'] },
        'Habla de una flor que crece a pesar de todos los «no», y lo dice con admiración: la llama terca y sol.',
        ['Piensa en qué hace la flor a pesar de todo lo que se le opone.', 'Para el tono, fíjate en las palabras con que el poema nombra a la flor: «terca», «sol pequeñito».'], 'De qué y cómo.'],
    ], 'Se repite «le dijo que no»; el sol pequeñito es la flor; el tema es crecer contra todo, con tono admirado.',
    'En un poema, la repetición, la imagen y el tono trabajan juntos para decir más de lo que dicen sus palabras.');
}
