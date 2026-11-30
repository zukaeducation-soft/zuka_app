// Preicfes · Inglés · mundo base «Primeros Pasos» (spec 2026-11-30-preicfes-en-base): explicación de cada lección, desde cero,
// en español con ejemplos en inglés. Escenas: la hoja, un reloj, un cuarto con un gato y letreros XLAB. Los «Tu turno» se hacen
// sobre la escena; solo la práctica del examen es A–D. Ejemplos propios, distintos de los de los ejercicios.
{
  const X = XLAB, ABCD = ['A', 'B', 'C', 'D'];
  const n = v => Math.round(v * 10) / 10;
  const T = (x, y, s, c = '#1d2328', tam = 11, a = 'middle', peso = 600) => `<text x="${n(x)}" y="${n(y)}" fill="${c}" font-size="${tam}" font-weight="${peso}" style="text-anchor:${a};font-family:Jost,system-ui,sans-serif">${s}</text>`;

  // El reloj de pared: v { h, m, r }.
  const reloj = v => {
    const cx = 170, cy = 90, at = (g, r) => [cx + r * Math.sin(g * Math.PI / 180), cy - r * Math.cos(g * Math.PI / 180)];
    let s = `<circle cx="${cx}" cy="${cy}" r="74" fill="#fffdf6" stroke="#46545c" stroke-width="5"/>`;
    for (let i = 1; i <= 12; i++) { const [x, y] = at(i * 30, 59); s += T(x, y + 4, i, '#1d2328', 12); }
    const [hx, hy] = at(((v.h % 12) + v.m / 60) * 30, 34), [mx, my] = at(v.m * 6, 50);
    s += `<line x1="${cx}" y1="${cy}" x2="${n(hx)}" y2="${n(hy)}" stroke="#1d2328" stroke-width="5" stroke-linecap="round"/><line x1="${cx}" y1="${cy}" x2="${n(mx)}" y2="${n(my)}" stroke="#a3242a" stroke-width="3" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="4" fill="#1d2328"/>`;
    return X.foto(s + (v.r ? X.rot(170, 182, v.r, 'oscuro') : ''), v.alto || 196, 'mesa');
  };
  // Un cuarto: silla, caja y gato. v { p: 0 encima, 1 debajo, 2 al lado, 3 en la caja, r }.
  const SITIO = [[162, 73], [162, 138], [262, 138], [56, 122]];
  const cuarto = v => {
    let s = '<rect x="132" y="84" width="62" height="10" rx="3" fill="#a0713f"/><rect x="188" y="40" width="8" height="52" rx="3" fill="#8b5f30"/><rect x="136" y="94" width="7" height="62" fill="#7a5229"/><rect x="183" y="94" width="7" height="62" fill="#7a5229"/>';
    const [x, y] = SITIO[Math.max(0, Math.min(3, Math.round(v.p)))];
    const gato = `<path d="M${x - 13} ${y - 12} l3 -13 l8 9z M${x + 13} ${y - 12} l-3 -13 l-8 9z" fill="#d9822b"/><circle cx="${x}" cy="${y - 4}" r="15" fill="#e8963c"/><circle cx="${x - 5}" cy="${y - 7}" r="2" fill="#1d2328"/><circle cx="${x + 5}" cy="${y - 7}" r="2" fill="#1d2328"/><path d="M${x - 4} ${y + 2} q4 3 8 0" stroke="#1d2328" fill="none"/>`;
    s += gato + '<rect x="24" y="122" width="64" height="34" rx="4" fill="#c9a06a" stroke="#7a5229"/>' + T(56, 144, 'box', '#3b2a12', 11) + T(162, 106, 'chair', '#1d2328', 11);
    return X.foto(s + (v.r ? X.rot(170, 24, v.r, 'oscuro') : ''), v.alto || 180, 'lab');
  };
  // Letreros: v.i = índice.
  const LETREROS = [['NO PHOTOS', 'rojo'], ['STAFF ONLY', 'metal'], ['PLEASE QUEUE HERE', 'azul'], ['WET FLOOR', 'peligro']];
  const letrero = v => { const [t, tipo] = LETREROS[Math.round(v.i)]; return X.foto(X.aviso(60, 36, 220, 92, [t], tipo) + (v.r ? X.rot(170, 164, v.r, 'oscuro') : ''), 180, 'ciudad'); };

  const RV = o => ({ h: 12, m: 0, r: '', alto: 196, ...o });
  const CV = o => ({ p: 0, r: '', alto: 180, ...o });

  // ------------------------------------------------------------------------------------------------------ 1 · I am, you are
  xpLec('icf-en-base-1', [
    ['To be: soy y estoy',
      xpMira('hoja', 'El verbo **to be** quiere decir **ser** o **estar**. Cambia según quién sea el sujeto.', { paras: [['I', 'am', 'happy.'], ['He', 'is', 'my brother.'], ['They', 'are', 'at home.']] }, [
        ['Con «I», que es yo, va siempre «am».', { luz: [0, 1], nota: { 0: 'yo estoy' } }],
        ['Con una sola persona, «he» o «she», va «is».', { luz: [3, 4], nota: { 1: 'él es' } }],
        ['Con varias personas, «they», va «are».', { luz: [6, 7], nota: { 2: 'ellos están' } }],
        ['«You» y «we» también usan «are».', {}],
      ], 'La regla: I am · he, she, it is · we, you, they are.'),
      xpHaz('hoja', 'Pon al margen la forma que va con cada sujeto.', { modo: 'margen', rotulos: ['is', 'am', 'are'], meta: [1, 2, 0], paras: [['I ___ from Neiva.'], ['We ___ cousins.'], ['She ___ a doctor.']], pista: 'Mira el sujeto: yo, varios o una sola persona.' }, '«I am», «We are» y «She is».')],
    ['Decir que no',
      xpMira('hoja', 'Para negar, se pone **not** después del verbo.', { paras: [['I am', 'not', 'tired.'], ['He is', 'not', 'at school.'], ['They are', 'not', 'ready.']] }, [
        ['«I am not tired» es: no estoy cansado.', { luz: [0, 1, 2] }],
        ['«He is not at school» es: él no está en el colegio.', { luz: [3, 4, 5] }],
        ['En corto se escribe «He isn\'t» o «They aren\'t».', { luz: [4, 7] }],
        ['«I am not» se acorta como «I\'m not».', { luz: [1] }],
      ], 'Se niega con «not»: isn\'t, aren\'t, I\'m not.'),
      xpHaz('hoja', 'Subraya las oraciones **negativas**.', { modo: 'toca', meta: [1, 3], paras: [['She is my aunt.'], ['I am not hungry.'], ['We are friends.'], ["The dog isn't big."]], pista: 'Busca «not» o la terminación «n\'t».' }, '«I am not hungry» y «The dog isn\'t big» niegan.')],
    ['Preguntar y contestar',
      xpMira('hoja', 'En la pregunta, el verbo **pasa al comienzo**.', { paras: [['You are', 'a student.'], ['Are you', 'a student?'], ['Yes, I am.', "No, I'm not."]] }, [
        ['La afirmación empieza con el sujeto: «You are».', { luz: [0] }],
        ['La pregunta empieza con el verbo: «Are you».', { luz: [2] }],
        ['La respuesta corta afirmativa es «Yes, I am».', { luz: [4] }],
        ['La negativa es «No, I\'m not».', { luz: [5] }],
      ], 'Pregunta: verbo, sujeto y signo de interrogación al final.'),
      xpHaz('hoja', 'Subraya las **preguntas**.', { modo: 'toca', meta: [0, 2], paras: [['Is he your father?'], ['He is a driver.'], ['Are they from Pasto?'], ['They are from Cali.']], pista: 'Mira cuáles empiezan con el verbo.' }, '«Is he…?» y «Are they…?» empiezan con el verbo.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«My friends ___ not at the park.» Toca la palabra que falta.', { modo: 'toca', meta: [2], paras: [['am'], ['is'], ['are'], ['be']], pista: '«My friends» habla de varias personas.' }, 'La frase completa es «My friends are not at the park».')],
  ], 'To be es ser o estar: am, is, are; se niega con not y se pregunta poniendo el verbo primero.');

  xpAmplia('icf-en-base-1', {
    conecta: null,
    desde: [
      ['Desde cero: quién es quién',
        xpMira('hoja', 'Los **pronombres** reemplazan nombres: dicen **quién** hace algo sin repetirlo.', { paras: [['I', 'you'], ['he', 'she', 'it'], ['we', 'they']] }, [
          ['«I» es yo y «you» es tú o ustedes.', { luz: [0, 1] }],
          ['«He» es él y «she» es ella.', { luz: [2, 3] }],
          ['«It» es para una cosa o un animal; a una mascota querida le dicen «he» o «she».', { luz: [4] }],
          ['«We» es nosotros y «they», ellos o ellas; «they» vale también para varias cosas.', { luz: [5, 6] }],
          ['Si hablas de tu mamá sin repetir el nombre, usas «she».', { luz: [3] }],
        ], 'I yo, you tú, he él, she ella, it cosa o animal, we nosotros, they ellos.'),
        xpHaz('hoja', 'Pon al margen qué pronombre usarías.', { modo: 'margen', rotulos: ['he', 'they', 'she'], meta: [2, 0, 1], paras: [['Mi hermana Ana'], ['El señor Ruiz'], ['Pedro y Lucía']], pista: 'Piensa si es un hombre, una mujer o varias personas.' }, 'Ana es «she», el señor Ruiz «he» y Pedro y Lucía «they».'),
        xpHaz('hoja', 'Toca los pronombres que hablan de **una sola persona**.', { modo: 'toca', meta: [0, 2], paras: [['he'], ['they'], ['she'], ['we']], pista: 'Descarta los que hablan de varias personas.' }, '«He» y «she» son una persona; «they» y «we», varias.')],
    ],
    despues: [
      ['Más difícil: las formas cortas',
        xpMira('hoja', 'Al hablar, las palabras se **juntan** con un apóstrofo.', { paras: [['I am', "I'm"], ['He is', "He's"], ['They are', "They're"], ['is not', "isn't"]] }, [
          ['«I am» se dice «I\'m».', { luz: [0, 1] }],
          ['«He is» se vuelve «He\'s».', { luz: [2, 3] }],
          ['«They are» se vuelve «They\'re».', { luz: [4, 5] }],
          ['Y «is not» queda «isn\'t».', { luz: [6, 7] }],
        ], 'El apóstrofo marca las letras que se quitan: I\'m, he\'s, isn\'t.'),
        xpHaz('hoja', 'Pon al margen la forma larga.', { modo: 'margen', rotulos: ['we are', 'I am', 'she is'], meta: [1, 2, 0], paras: [["I'm"], ["She's"], ["We're"]], pista: 'La primera parte dice quién; las letras que faltan son del verbo.' }, "«I'm» es I am, «She's» es she is y «We're» es we are.")],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen hay un **hueco** y eliges la palabra que lo completa.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['My parents ___ at work today.'], ['are'], ['is'], ['am'], ['be']] }, [
        ['Primero busca el sujeto: «My parents», dos personas.', { luz: [0] }],
        ['La B es para una sola persona.', { luz: [2], nota: { 2: 'una persona' } }],
        ['La C solo va con «I» y la D no va sola.', { luz: [3, 4], nota: { 3: 'solo con I', 4: 'sin forma' } }],
        ['Con varias personas va «are»: la A es correcta.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Mira el sujeto: con él decides am, is o are.'),
      xpHaz('hoja', '«___ your teacher from Cali?» ¿Qué palabra falta?', { modo: 'toca', letras: ABCD, meta: [0], paras: [['Is'], ['Are'], ['Am'], ['Be']], pista: '¿«Your teacher» es una persona o varias?' }, '«Is your teacher from Cali?»: es una sola persona.')],
    cierre: 'Los pronombres dicen quién; to be (am, is, are) dice qué es o cómo está.',
  });

  // ------------------------------------------------------------------------------------------------ 2 · números, hora y días
  xpLec('icf-en-base-2', [
    ['La hora',
      xpMira('dibujo', 'La aguja corta dice la **hora** y la larga, los **minutos**.', { dib: reloj, v: RV({ h: 9 }), alto: 196 }, [
        ['«It\'s nine o\'clock»: son las nueve en punto.', { h: 9, m: 0, r: "nine o'clock" }],
        ['«Half past nine»: las nueve y media.', { h: 9, m: 30, r: 'half past nine' }],
        ['«Quarter past nine»: las nueve y cuarto.', { h: 9, m: 15, r: 'quarter past nine' }],
        ['«Quarter to ten»: un cuarto para las diez.', { h: 9, m: 45, r: 'quarter to ten' }],
      ], "O'clock en punto; past, pasadas; to, para la hora siguiente."),
      xpHaz('dibujo', 'Arrastra las agujas hasta **quarter past two**.', { dib: reloj, v: RV({ h: 12, m: 0, alto: 262 }), metas: { h: 2, m: 15 }, alto: 262,
        manijas: [{ k: 'h', min: 1, max: 12, paso: 1, et: 'hora' }, { k: 'm', min: 0, max: 55, paso: 5, et: 'minutos' }], lee: v => `${Math.round(v.h)}:${String(Math.round(v.m)).padStart(2, '0')}` }, '«Quarter past two» son las 2:15.')],
    ['Días y meses',
      xpMira('hoja', 'Los **días** terminan en **-day** y los **meses** se parecen a los nuestros.', { paras: [['Monday', 'Tuesday', 'Wednesday', 'Thursday'], ['Friday', 'Saturday', 'Sunday'], ['January', 'April', 'October', 'December']] }, [
        ['De lunes a jueves: Monday, Tuesday, Wednesday, Thursday.', { luz: [0, 1, 2, 3] }],
        ['Viernes, sábado y domingo: Friday, Saturday, Sunday.', { luz: [4, 5, 6] }],
        ['Algunos meses: enero, abril, octubre y diciembre.', { luz: [7, 8, 9, 10] }],
        ['En inglés, días y meses siempre van con mayúscula.', {}],
      ], 'Monday a Sunday son los días; los meses se escriben con mayúscula.'),
      xpHaz('hoja', 'Pon al margen qué día es.', { modo: 'margen', rotulos: ['viernes', 'martes', 'domingo'], meta: [1, 2, 0], paras: [['Tuesday'], ['Sunday'], ['Friday']], pista: 'Recuerda que la semana empieza con Monday.' }, 'Tuesday es martes, Sunday domingo y Friday viernes.')],
    ['In, on, at',
      xpMira('hoja', '**At** para la hora, **on** para el día, **in** para el mes y la parte del día.', { paras: [['at', 'six o\'clock'], ['on', 'Friday'], ['in', 'May'], ['in', 'the morning'], ['in', 'the afternoon'], ['from … to …', 'Monday, Friday']] }, [
        ['«At six o\'clock»: a las seis.', { luz: [0, 1] }],
        ['«On Friday»: el viernes.', { luz: [2, 3] }],
        ['«In May» es en mayo.', { luz: [4, 5] }],
        ['«In the morning» es por la mañana; «in the evening», al anochecer.', { luz: [6, 7] }],
        ['«In the afternoon» es por la tarde.', { luz: [8, 9] }],
        ['«From Monday to Friday» es desde el lunes hasta el viernes.', { luz: [10, 11] }],
      ], 'At + hora, on + día, in + mes o parte del día.'),
      xpHaz('fichas', 'Completa: ___ Sunday, ___ August y ___ ten o\'clock.', { slots: [{ x: 70, y: 46, w: 90, et: 'Sunday' }, { x: 170, y: 46, w: 90, et: 'August' }, { x: 270, y: 46, w: 90, et: "ten o'clock" }], fichas: ['on', 'in', 'at', 'of'], meta: ['on', 'in', 'at'], alto: 96, pista: 'Mira si es un día, un mes o una hora.' }, '«On Sunday», «in August» y «at ten o\'clock».')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«The shop opens at half past eight.» ¿A qué hora abre? Tócala.', { modo: 'toca', meta: [1], paras: [['a las 8:00'], ['a las 8:30'], ['a las 9:30'], ['a las 8:15']], pista: '«Half past» es y media.' }, '«Half past eight» son las 8:30.')],
  ], 'Los números, la hora con past y to, y los días y meses con on, at e in.');

  xpAmplia('icf-en-base-2', {
    conecta: 'icf-en-base-1',
    desde: [
      ['Desde cero: los números',
        xpMira('hoja', 'Los números del 13 al 19 terminan en **-teen**; las decenas en **-ty**.', { paras: [['one two three four five'], ['six seven eight nine ten'], ['thirteen 13', 'thirty 30'], ['twenty-one 21']] }, [
          ['En la lección anterior viste «to be». Ahora vienen los números.', {}],
          ['Del uno al diez: one, two, three… hasta ten.', { luz: [0, 1] }],
          ['«Thirteen» es trece y «thirty» es treinta.', { luz: [2, 3] }],
          ['Los compuestos llevan guion: «twenty-one» es veintiuno.', { luz: [4] }],
        ], '-teen: del 13 al 19; -ty: 20, 30, 40…; los compuestos, con guion.'),
        xpHaz('hoja', 'Pon al margen cada número en cifras.', { modo: 'margen', rotulos: ['60', '16', '6'], meta: [1, 0, 2], paras: [['sixteen'], ['sixty'], ['six']], pista: 'La terminación cambia el valor: -teen o -ty.' }, 'Sixteen 16, sixty 60 y six 6.'),
        xpHaz('hoja', 'Toca los números **mayores que veinte**.', { modo: 'toca', meta: [1, 3], paras: [['twelve'], ['forty'], ['nineteen'], ['thirty-three']], pista: 'Las terminadas en -teen y «twelve» son menores que veinte.' }, 'Forty es 40 y thirty-three es 33.')],
    ],
    despues: [
      ['Más difícil: -teen o -ty',
        xpMira('hoja', 'Un sonido parecido cambia el precio: **fifteen** no es **fifty**.', { paras: [['fifteen', '15'], ['fifty', '50'], ['The ticket is fifteen thousand.']] }, [
          ['«Fifteen» es quince: termina en -teen.', { luz: [0, 1] }],
          ['«Fifty» es cincuenta: termina en -ty.', { luz: [2, 3] }],
          ['El boleto del ejemplo cuesta quince mil.', { luz: [4] }],
          ['Antes de responder, lee el final de la palabra.', {}],
        ], 'Lee el final: -teen es del 13 al 19 y -ty son las decenas.'),
        xpHaz('hoja', '«The ticket costs eighty thousand pesos.» ¿Qué número es **eighty**?', { modo: 'toca', meta: [1], paras: [['18'], ['80'], ['8']], pista: 'Fíjate en la terminación -ty.' }, '«Eighty» es ochenta.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen te dan un aviso con horario y preguntan **cuándo** puedes ir.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['OPEN Monday to Friday, 8 a.m. to 4 p.m.'], ['Saturday at 10'], ['Wednesday at 9'], ['Friday at 6 p.m.'], ['Sunday at 8']] }, [
        ['Abre de lunes a viernes, de 8 a 4.', { luz: [0] }],
        ['La A y la D caen en fin de semana.', { luz: [1, 4], nota: { 1: 'cerrado', 4: 'cerrado' } }],
        ['La C es viernes, pero a las 6 de la tarde ya cerró.', { luz: [3], nota: { 3: 'tarde' } }],
        ['El miércoles a las 9 está abierto: la B.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Revisa el día y después la hora.'),
      xpHaz('hoja', '«CLASSES: Tuesday and Thursday, in the evening.» ¿Cuándo hay clase?', { modo: 'toca', letras: ABCD, meta: [1], paras: [['Monday evening'], ['Thursday evening'], ['Tuesday morning'], ['Saturday evening']], pista: 'Busca un día que aparezca y la parte del día correcta.' }, 'El jueves al anochecer coincide con el aviso.')],
    cierre: 'Cuenta bien los números, lee la hora con past y to, y usa on, at e in.',
  });

  // ------------------------------------------------------------------------------------------------------------ 3 · my world
  xpLec('icf-en-base-3', [
    ['A, an y el plural',
      xpMira('hoja', '**A** o **an** quieren decir «un» o «una»; el plural suele llevar **-s**.', { paras: [['a', 'chair'], ['an', 'apple'], ['two', 'chairs']] }, [
        ['«A chair» es una silla.', { luz: [0, 1] }],
        ['Antes de un sonido de vocal va «an»: «an apple».', { luz: [2, 3] }],
        ['Si son varias, la palabra lleva -s: «chairs».', { luz: [4, 5] }],
        ['Con el plural no se usa «a» ni «an».', {}],
      ], 'A antes de consonante, an antes de vocal; el plural con -s.'),
      xpHaz('hoja', 'Toca las que llevan **an**.', { modo: 'toca', meta: [1, 2], paras: [['___ table'], ['___ egg'], ['___ umbrella'], ['___ house']], pista: 'Mira con qué letra suena el comienzo.' }, '«An egg» y «an umbrella» empiezan con vocal.')],
    ['There is, there are',
      xpMira('hoja', '**There is** y **there are** quieren decir **hay**.', { paras: [['There is', 'a lamp.'], ['There are', 'three windows.'], ["There isn't", 'a piano.']] }, [
        ['Para una sola cosa: «There is a lamp».', { luz: [0, 1] }],
        ['Para varias: «There are three windows».', { luz: [2, 3] }],
        ['Para decir que no hay: «There isn\'t».', { luz: [4, 5] }],
        ['Y para varias que no hay: «There aren\'t».', {}],
      ], 'There is: una; there are: varias; con n\'t, no hay.'),
      xpHaz('hoja', 'Pon al margen qué va en cada oración.', { modo: 'margen', rotulos: ["There aren't", 'There is', 'There are'], meta: [1, 2, 0], paras: [['___ a clock on the wall.'], ['___ five chairs.'], ['___ any plants.']], pista: 'Cuenta cuántas cosas hay y mira la palabra «any».' }, 'Un reloj: there is; cinco sillas: there are; con «any», there aren\'t.')],
    ['Dónde está',
      xpMira('dibujo', '**On** es encima, **under** debajo, **next to** al lado e **in** dentro.', { dib: cuarto, v: CV({ p: 0 }), alto: 180 }, [
        ['«The cat is on the chair»: encima.', { p: 0, r: 'on' }],
        ['«The cat is under the chair»: debajo.', { p: 1, r: 'under' }],
        ['«The cat is next to the chair»: al lado.', { p: 2, r: 'next to' }],
        ['«The cat is in the box»: dentro de la caja.', { p: 3, r: 'in' }],
      ], 'On encima, under debajo, next to al lado, in dentro.'),
      xpHaz('dibujo', 'Arrastra al gato hasta **next to the chair**.', { dib: cuarto, v: CV({ p: 0, alto: 214 }), metas: { p: 2 }, alto: 214,
        manijas: [{ k: 'p', min: 0, max: 3, paso: 1, et: 'lugar del gato' }], lee: v => `on · under · next to · in`.split(' · ')[Math.round(v.p)] }, '«Next to the chair» es al lado de la silla.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«My keys are in my bag.» ¿Dónde están las llaves?', { modo: 'toca', meta: [2], paras: [['encima del bolso'], ['debajo del bolso'], ['dentro del bolso']], pista: '«In» habla del interior.' }, '«In my bag» es dentro de mi bolso.')],
  ], 'A, an y el plural; there is y there are para decir qué hay; on, under, next to e in para el lugar.');

  xpAmplia('icf-en-base-3', {
    conecta: 'icf-en-base-2',
    desde: [
      ['Desde cero: tu gente y tu casa',
        xpMira('hoja', 'Las palabras de todos los días: **familia**, **casa** y **calle**.', { paras: [['mother', 'father', 'sister', 'brother'], ['kitchen', 'bedroom', 'bathroom'], ['school', 'hospital', 'market']] }, [
          ['En la lección anterior viste números y días. Ahora, tu mundo.', {}],
          ['La familia: mamá, papá, hermana y hermano.', { luz: [0, 1, 2, 3] }],
          ['La casa: cocina, habitación y baño.', { luz: [4, 5, 6] }],
          ['La calle: colegio, hospital y mercado.', { luz: [7, 8, 9] }],
        ], 'Aprende las palabras por grupos: familia, casa y calle.'),
        xpHaz('hoja', 'Pon al margen de qué grupo es cada palabra.', { modo: 'margen', rotulos: ['calle', 'familia', 'casa'], meta: [1, 2, 0], paras: [['uncle (tío)'], ['living room (sala)'], ['bank (banco)']], pista: 'Piensa si es una persona, un cuarto o un lugar de la ciudad.' }, 'Uncle es familia, living room es de la casa y bank, de la calle.'),
        xpHaz('hoja', 'Toca las partes de una **casa**.', { modo: 'toca', meta: [0, 2], paras: [['garden'], ['doctor'], ['bedroom'], ['cinema']], pista: 'Busca los espacios donde se vive.' }, 'Garden y bedroom son partes de la casa.')],
    ],
    despues: [
      ['Más difícil: oficios y lugares',
        xpMira('hoja', 'Muchos textos juntan **quién** trabaja y **dónde**.', { paras: [['A nurse works at a hospital.'], ['A cook works in a restaurant.'], ['A teacher works at a school.']] }, [
          ['La enfermera trabaja en un hospital.', { luz: [0] }],
          ['El cocinero trabaja en un restaurante.', { luz: [1] }],
          ['El profesor trabaja en un colegio.', { luz: [2] }],
          ['Antes de un oficio en singular va «a» o «an».', {}],
        ], 'El oficio lleva «a» o «an»: a nurse, an engineer.'),
        xpHaz('hoja', 'Pon al margen dónde trabaja cada persona.', { modo: 'margen', rotulos: ['farm (finca)', 'bank (banco)', 'library (biblioteca)'], meta: [2, 0, 1], paras: [['a librarian'], ['a farmer'], ['a cashier (cajero)']], pista: 'La palabra del oficio se parece a su lugar o a su trabajo.' }, 'La bibliotecaria en la biblioteca, el agricultor en la finca y el cajero en el banco.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen hay una **definición** y eliges la palabra que describe.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['You cook your food in this room.'], ['bedroom'], ['garden'], ['kitchen'], ['bathroom']] }, [
        ['La pista: «cook», cocinar, y «room», un cuarto.', { luz: [0] }],
        ['En la A se duerme y en la D se baña uno.', { luz: [1, 4], nota: { 1: 'dormir', 4: 'baño' } }],
        ['La B es el jardín: no es un cuarto.', { luz: [2], nota: { 2: 'afuera' } }],
        ['Se cocina en la cocina: la C.', { luz: [3], nota: { 3: 'correcta' } }],
      ], 'Busca en la definición la acción y el tipo de lugar.'),
      xpHaz('hoja', '«You go there when you are ill.» ¿Qué lugar es?', { modo: 'toca', letras: ABCD, meta: [2], paras: [['school'], ['market'], ['hospital'], ['cinema']], pista: 'La palabra «ill» es lo mismo que enfermo.' }, 'Cuando alguien está enfermo va al hospital.')],
    cierre: 'Familia, casa y calle; a, an y plural; there is, there are y las palabras de lugar.',
  });

  // --------------------------------------------------------------------------------------------------- 4 · do it, don't do it
  xpLec('icf-en-base-4', [
    ["Don't: prohibido",
      xpMira('hoja', '**Don\'t** antes del verbo quiere decir **no lo hagas**.', { paras: [['Open', 'your book.'], ["Don't open", 'the door.'], ["Don't talk", 'now.']] }, [
        ['«Open your book» pide abrir el libro.', { luz: [0, 1] }],
        ['«Don\'t open the door»: no abras la puerta.', { luz: [2, 3] }],
        ['«Don\'t talk now»: no hables ahora.', { luz: [4, 5] }],
        ['«Please» al comienzo lo hace más amable.', {}],
      ], 'Verbo solo: hazlo. Don\'t + verbo: no lo hagas.'),
      xpHaz('hoja', 'Toca las **prohibiciones**.', { modo: 'toca', meta: [1, 3], paras: [['Sit down.'], ["Don't touch."], ['Wash your hands.'], ["Don't smoke here."]], pista: 'Busca la palabra que niega.' }, 'Las dos que empiezan con «Don\'t» prohíben.')],
    ["Can y can't",
      xpMira('hoja', '**Can** quiere decir **puedes**; **can\'t**, **no puedes**.', { paras: [['You', 'can', 'park here.'], ['You', "can't", 'swim here.'], ['I', 'can', 'play the guitar.']] }, [
        ['«You can park here»: puedes parquear aquí.', { luz: [0, 1, 2] }],
        ['«You can\'t swim here»: no puedes nadar aquí.', { luz: [3, 4, 5] }],
        ['«Can» también dice lo que alguien sabe hacer.', { luz: [6, 7, 8] }],
        ['Después de «can» el verbo va sin cambios.', {}],
      ], 'Can: permiso o habilidad. Can\'t: no se puede.'),
      xpHaz('hoja', 'Pon al margen qué dice cada oración.', { modo: 'margen', rotulos: ['no está permitido', 'sí se puede', 'sabe hacerlo'], meta: [1, 0, 2], paras: [['You can sit here.'], ["You can't eat here."], ['My sister can dance.']], pista: 'Mira si hay «n\'t» y de quién se habla.' }, 'Permiso, prohibición y habilidad.')],
    ["Must y mustn't",
      xpMira('hoja', '**Must** quiere decir **debes**; **mustn\'t**, **está prohibido**.', { paras: [['Drivers', 'must', 'stop.'], ['Visitors', "mustn't", 'run.'], ['Please', 'wait', 'here.']] }, [
        ['«Drivers must stop»: los conductores deben parar.', { luz: [0, 1, 2] }],
        ['«Visitors mustn\'t run»: los visitantes no deben correr.', { luz: [3, 4, 5] }],
        ['«Please wait here» pide esperar con cortesía.', { luz: [6, 7, 8] }],
        ['Must obliga; can permite.', {}],
      ], 'Must obliga, mustn\'t prohíbe, please pide con cortesía.'),
      xpHaz('hoja', 'Toca las reglas que **obligan** a hacer algo.', { modo: 'toca', meta: [0, 2], paras: [['You must wear a helmet.'], ['You can leave your bag here.'], ['Students must be on time.'], ["You mustn't shout."]], pista: 'Busca «must» sin «n\'t».' }, 'Las dos con «must» obligan.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«You mustn\'t use your phone in class.» ¿Qué significa?', { modo: 'toca', meta: [1], paras: [['Debes usar el celular.'], ['Está prohibido usar el celular.'], ['Puedes usar el celular.']], pista: 'Fíjate en la terminación «n\'t».' }, '«Mustn\'t» es una prohibición.')],
  ], 'El verbo pide, don\'t prohíbe, can permite y must obliga.');

  xpAmplia('icf-en-base-4', {
    conecta: 'icf-en-base-3',
    desde: [
      ['Desde cero: el verbo manda',
        xpMira('hoja', 'Para dar una orden en inglés se empieza **con el verbo**.', { paras: [['Listen', 'to the teacher.'], ['Close', 'the window.'], ['Wash', 'your hands.']] }, [
          ['En la lección anterior viste lugares. En ellos hay reglas.', {}],
          ['«Listen» es escucha: escucha al profesor.', { luz: [0, 1] }],
          ['«Close» es cierra: cierra la ventana.', { luz: [2, 3] }],
          ['«Wash» es lava: lava tus manos.', { luz: [4, 5] }],
        ], 'Una orden empieza con el verbo, sin sujeto.'),
        xpHaz('hoja', 'Pon al margen qué pide cada orden.', { modo: 'margen', rotulos: ['siéntate', 'lee', 'abre'], meta: [2, 0, 1], paras: [['Open the box.'], ['Sit here.'], ['Read the sign.']], pista: 'El verbo es la primera palabra.' }, '«Open» abre, «Sit» siéntate y «Read» lee.')],
      ['Desde cero: poder y deber',
        xpMira('hoja', '**Can** habla de lo que **se puede** y **must** de lo que **se debe**.', { paras: [['You', 'can', 'sit.'], ['You', 'must', 'pay.']] }, [
          ['«You can sit»: puedes sentarte.', { luz: [0, 1, 2] }],
          ['«You must pay»: debes pagar.', { luz: [3, 4, 5] }],
          ['Con «can» tú decides; con «must» no hay opción.', { luz: [1, 4] }],
          ['En los letreros, mira primero estas palabras.', {}],
        ], 'Can: puedes. Must: debes.'),
        xpHaz('hoja', 'Toca la oración donde **tú decides**.', { modo: 'toca', meta: [1], paras: [['You must wear shoes.'], ['You can take a map.']], pista: 'Una de las dos palabras da permiso.' }, '«Can» da permiso: tomar el mapa es opcional.')],
    ],
    despues: [
      ['Más difícil: letreros sin verbo',
        xpMira('dibujo', 'Muchos letreros usan **muy pocas palabras**.', { dib: letrero, v: { i: 0, r: '' }, alto: 180 }, [
          ['«No photos»: no se pueden tomar fotos.', { i: 0, r: 'sin fotos' }],
          ['«Staff only»: solo entra el personal.', { i: 1, r: 'solo empleados' }],
          ['«Please queue here»: por favor, haga fila aquí.', { i: 2, r: 'haga fila' }],
          ['«Wet floor»: piso mojado, camina con cuidado.', { i: 3, r: 'cuidado' }],
        ], 'No + palabra prohíbe; only limita quién puede.'),
        xpHaz('hoja', 'Pon al margen qué quiere decir cada letrero.', { modo: 'margen', rotulos: ['silencio', 'solo niños', 'no parquear'], meta: [1, 2, 0], paras: [['CHILDREN ONLY'], ['NO PARKING'], ['QUIET, PLEASE']], pista: '«Only» limita, «No» prohíbe y «please» pide.' }, 'Solo niños, no parquear y silencio.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen preguntan **dónde** verías un letrero.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Please turn off your phone before the film starts.'], ['in a park'], ['in a cinema'], ['at a bus stop'], ['in a market']] }, [
        ['La pista es «film»: película.', { luz: [0] }],
        ['En un parque o en un mercado no empiezan películas.', { luz: [1, 4], nota: { 1: 'sin película', 4: 'sin película' } }],
        ['En un paradero se espera el bus.', { luz: [3], nota: { 3: 'bus' } }],
        ['La película se ve en un cine: la B.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Busca la palabra que solo tiene sentido en un lugar.'),
      xpHaz('hoja', '«Return your books before Friday.» ¿Dónde se lee?', { modo: 'toca', letras: ABCD, meta: [3], paras: [['in a restaurant'], ['in a hospital'], ['in a stadium'], ['in a library']], pista: '¿Dónde se prestan libros?' }, 'Los libros prestados se devuelven en la biblioteca.')],
    cierre: 'Verbo: hazlo; don\'t: no; can: puedes; must: debes; y en los letreros, busca la palabra clave.',
  });
}
