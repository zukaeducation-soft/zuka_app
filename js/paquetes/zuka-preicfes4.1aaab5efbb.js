// Generado por tools/empaquetar.js: no editar a mano.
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
      
      'Los deberes de todos': ['genero-o-cita', 'pinta-tipos'],
      'Paso a paso: contar una historia en orden': ['pasos-del-proceso'],
      'Paso a paso: desmentir una obligación': ['comprueba-apuesta'],
      'Paso a paso: razones que sostienen una idea': ['pilares'],
      'Paso a paso: leer sin inventar': ['dice-deduce'],
      'Paso a paso: la intrusa de una lista': ['sella-parrafo'],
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
            ['La multa la puso una autoridad y se demanda: Consejo de Estado.', { luz: [2], nota: { 2: 'Consejo de Estado' } }],
            ['Revisar fallos de tutela también es de la Corte Constitucional.', { luz: [3], nota: { 3: 'Constitucional' } }],
            ['Tres preguntas: ¿toca la Constitución?, ¿es penal, civil o laboral?, ¿va contra una autoridad?', { luz: [] }],
          ], 'Constitución y tutelas: Constitucional. Penal, civil y laboral: Suprema. Contra autoridades: Consejo de Estado.'),
          xpHaz('hoja', 'Pon al margen a qué corte puede llegar cada caso.', { modo: 'margen', rotulos: ['Corte Suprema', 'Consejo de Estado', 'Corte Constitucional'], meta: [0, 2, 1], paras: [['Un condenado por fraude pide revisar su sentencia penal.'], ['Alguien dice que una ley rompe la igualdad que ordena la Constitución.'], ['Una familia demanda al Estado porque un carro oficial le dañó la casa.']], pista: 'Busca el delito, la ley frente a la Constitución y el reclamo contra el Estado.' },
            'El delito va a la Suprema, la ley a la Constitucional y el reclamo contra el Estado al Consejo de Estado.')],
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
      'Paso a paso: ¿de qué nivel es?': ['genero-o-cita'],
      'Paso a paso: qué norma y por cuánto tiempo': ['ajusta-alcance'],
      'Paso a paso: elegir la corte': ['pinta-tipos'],
      'Paso a paso: las dos entidades electorales': ['comprueba-apuesta'],
      'Paso a paso: buscar por los comienzos': ['donde-mirar'],
      'Paso a paso: deducir una consecuencia': ['dice-deduce'],
      'Paso a paso: el que no está en el grupo': ['sella-parrafo'],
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
            'Escuchar antes es consulta; la tierra negra común es título colectivo; la emberá, resguardo.')],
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
      'Paso a paso: partir las palabras grandes': ['ajusta-alcance'],
      'Paso a paso: tres derechos, tres pistas': ['pinta-tipos'],
      'Paso a paso: desmentir sobre la consulta': ['comprueba-apuesta'],
      'Paso a paso: pistas para saber el grupo': ['genero-o-cita'],
      'Paso a paso: razones que sostienen una idea': ['pilares'],
      'Paso a paso: leer sin inventar': ['dice-deduce'],
      'Paso a paso: la intrusa que no está': ['sella-parrafo'],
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
      'Paso a paso: la rama se reconoce por el verbo': ['pinta-tipos'],
      'Paso a paso: ¿hace el trabajo o lo vigila?': ['genero-o-cita'],
      'Paso a paso: buscar por los comienzos': ['donde-mirar'],
      'Paso a paso: el camino de una decisión': ['pasos-del-proceso'],
      'Paso a paso: escrito, deducido o inventado': ['dice-deduce'],
      'Paso a paso: una tesis en la balanza': ['balanza-tesis'],
      'Paso a paso: la opción que cambia de actor': ['sella-parrafo'],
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
      'Paso a paso: ¿de una persona o de todos?': ['genero-o-cita'],
      'Paso a paso: atar cada caso a su herramienta': ['voz-de-la-fuente'],
      'Paso a paso: la tutela de principio a fin': ['ajusta-alcance'],
      'Paso a paso: palabras que ponen límites': ['comprueba-apuesta'],
      'Paso a paso: ordenar un caso hasta el fallo': ['pasos-del-proceso'],
      'Paso a paso: las razones de un fallo': ['pilares'],
      'Paso a paso: a qué apunta cada palabra': ['tira-referente'],
    },
    cierre: 'Mira de quién es el derecho, escoge la herramienta, respeta sus plazos y comprueba cada afirmación en el texto.',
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
      'Paso a paso: leer una lista': ['ew-canasta', 'genero-o-cita'],
      'Paso a paso: elegir a, an o some': ['llena-hueco'],
      'Paso a paso: leer un precio': ['ew-precios'],
      'Paso a paso: pedir en la mesa': ['ew-pedido'],
      'Más difícil: dónde se guarda': ['ew-nevera'],
      'Paso a paso: preguntar al comprar': ['ew-frase'],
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
      'Paso a paso: nombrar cada parte': ['ew-silueta', 'genero-o-cita'],
      'Paso a paso: hurt o hurts': ['ew-duele', 'llena-hueco'],
      'Paso a paso: ¿a quién voy?': ['ew-atiende'],
      'Paso a paso: la receta y la hora': ['ew-pastillas'],
      'Paso a paso: obedecer una orden': ['ew-muneco'],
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
        mira('Estas palabras cuentan un **viaje**.', [['My family', 'has a trip.'], ['On Friday', 'we are in Neiva.'], ['because', 'I need']], [
          ['«My family», mi familia; «has a trip», tiene un viaje.', [0, 1]],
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
      'Paso a paso: color y prenda': ['ew-viste', 'ew-pinta'],
      'Paso a paso: leer el clima': ['genero-o-cita', 'ew-clima'],
      'Paso a paso: empacar la maleta': ['ew-maleta'],
      'Más difícil: vestirse paso a paso': ['pasos-del-proceso'],
      'Paso a paso: las preguntas y órdenes': ['llena-hueco'],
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
      'Paso a paso: quién está al lado': ['ew-letreros'],
      'Paso a paso: seguir un recorrido': ['ew-mapa'],
      'Paso a paso: leer un tiquete': ['ew-tiquete'],
      'Paso a paso: la agenda del fin de semana': ['ew-agenda'],
      'Paso a paso: oficios y herramientas': ['genero-o-cita', 'ew-oficios'],
      'Errores comunes': ['llena-hueco'],
    },
    cierre: 'Ya puedes ubicarte en un pueblo, viajar en bus, contar tu fin de semana y hablar de oficios.',
  });
}
