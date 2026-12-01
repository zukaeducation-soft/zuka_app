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
