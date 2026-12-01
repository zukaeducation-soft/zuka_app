// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/explora-det-icf-en-base.js
// Lecciones muy detalladas del mundo «icf-en-base» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para quien
// no sabe nada de inglés: la explicación va en español, cada palabra en inglés se presenta con su significado (y cómo suena),
// los ejercicios van intercalados (`practica`) y los ejemplos son distintos de los de los ejercicios.
{
  // ------------------------------------------------------------------------------------------------ ayudas de la hoja
  const filas = ps => ps.map(p => [].concat(p));
  // momento: [lo que dice, trozos encendidos, notas al margen, trozos tachados]
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: filas(paras) },
    momentos.map(([dice, luz = [], nota, tacha]) => [dice, { luz, ...(nota ? { nota } : {}), ...(tacha ? { tacha } : {}) }]), idea);
  const margen = (texto, rotulos, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras: filas(paras), pista }, idea);
  const toca = (texto, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', meta, paras: filas(paras), pista }, idea);

  // ------------------------------------------------------------------------------------------------ dibujos
  // Bolitas para contar: v.n bolitas y la palabra v.w.
  const bolitas = (v, K) => {
    let h = '';
    for (let i = 0; i < Math.round(v.n); i++) h += K.c(60 + (i % 6) * 44, 34 + Math.floor(i / 6) * 42, 14, 'fa');
    return h + K.t(170, 124, Math.round(v.n), 'b ta') + K.t(170, 150, v.w || '', 'b tg');
  };
  // Un número en barras de diez (v.d) y cuadritos de uno (v.u).
  const bloques = (v, K) => {
    const d = Math.round(v.d), u = Math.round(v.u);
    let h = K.t(86, 18, 'decenas', 's tm') + K.t(214, 18, 'unidades', 's tm');
    for (let i = 0; i < d; i++) {
      const x = 14 + i * 15;
      h += K.r(x, 28, 11, 100, 'fa', 2);
      for (let k = 1; k < 10; k++) h += K.l(x, 28 + k * 10, x + 11, 28 + k * 10, 'lm');
    }
    for (let j = 0; j < u; j++) h += K.r(188 + (j % 3) * 20, 114 - Math.floor(j / 3) * 20, 14, 14, 'fg', 2);
    return h + K.t(298, 86, d * 10 + u, 'b ta') + K.t(170, 154, v.w || '', 'b tg');
  };
  // El reloj: v { h, m, r }.
  const reloj = (v, K) => {
    let h = K.c(170, 80, 68, 'fc');
    for (let i = 1; i <= 12; i++) { const [x, y] = K.at(170, 80, 54, 90 - i * 30); h += K.t(x, y + 4, i, 's tm'); }
    h += K.l(170, 80, ...K.at(170, 80, 32, 90 - ((v.h % 12) + v.m / 60) * 30), 'la gr') + K.l(170, 80, ...K.at(170, 80, 52, 90 - v.m * 6), 'lg gr');
    return h + K.c(170, 80, 4, 'fa') + K.t(170, 170, v.r || '', 'b tg');
  };
  // El sol recorre el día: v.p 0 mañana, 1 tarde, 2 final de la tarde, 3 noche.
  const SOL = [[60, 96], [190, 52], [282, 108], [170, 52]];
  const DIA = ['in the morning', 'in the afternoon', 'in the evening', 'at night'];
  const dia = (v, K) => {
    const p = Math.max(0, Math.min(3, v.p)), a = Math.floor(p), b = Math.ceil(p), f = p - a;
    const x = K.lerp(SOL[a][0], SOL[b][0], f), y = K.lerp(SOL[a][1], SOL[b][1], f), noche = p > 2.5;
    let h = K.l(16, 130, 324, 130, 'lm') + K.c(x, y, 18, noche ? 'fn' : 'fg');
    if (noche) h += K.c(60, 50, 3, 'fa') + K.c(100, 90, 3, 'fa') + K.c(260, 70, 3, 'fa') + K.c(290, 36, 3, 'fa');
    return h + K.t(170, 20, v.r || '', 's ta') + K.t(170, 162, DIA[Math.round(p)], 'b tg');
  };
  // La casa por dentro: v.c es el cuarto encendido.
  const CUARTOS = [['bedroom', 80, 42, 88], ['bathroom', 172, 42, 88], ['living room', 80, 106, 88], ['kitchen', 172, 106, 88], ['garden', 268, 106, 66], ['garage', 6, 106, 68]];
  const casa = (v, K) => {
    const c = Math.round(v.c);
    let h = K.p([[74, 38], [170, 8], [266, 38]], 'fn');
    CUARTOS.forEach(([t, x, y, w], i) => { h += K.r(x, y, w, 58, i === c ? 'fa' : 'fn', 6) + K.t(x + w / 2, y + 34, t, i === c ? 's' : 's tm'); });
    return h + K.t(170, 188, v.r || '', 'b tg');
  };
  // Carro, caja y balón: v.p 0 encima, 1 debajo, 2 al lado, 3 dentro de la caja.
  const SITIO = [[160, 44], [160, 154], [262, 154], [56, 130]];
  const balon = (v, K) => {
    const p = Math.max(0, Math.min(3, v.p)), a = Math.floor(p), b = Math.ceil(p), f = p - a;
    const x = K.lerp(SITIO[a][0], SITIO[b][0], f), y = K.lerp(SITIO[a][1], SITIO[b][1], f);
    let h = K.l(10, 168, 330, 168, 'lm') + K.r(130, 58, 60, 30, 'fa', 8) + K.r(98, 86, 124, 40, 'fa', 10) + K.c(112, 148, 19, 'fn') + K.c(208, 148, 19, 'fn');
    h += K.c(x, y, 13, 'fg') + K.r(24, 134, 64, 34, 'fc', 4) + K.t(56, 186, 'box', 's tm') + K.t(160, 186, 'car', 's tm');
    return h + K.t(170, 18, v.r || '', 'b tg');
  };
  // Letrero en un poste: muestra el texto número v.i de la lista.
  const cartel = lista => (v, K) => K.r(160, 112, 20, 52, 'fn', 2) + K.r(24, 26, 292, 92, 'ff', 12) + K.r(34, 36, 272, 72, 'fc', 8)
    + K.t(170, 78, lista[Math.round(v.i)], 'b') + K.t(170, 188, v.r || '', 'b tg');

  const mDib = (dib, texto, v, momentos, idea, alto = 180) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  const hDib = (dib, texto, v, metas, manijas, alto, pista, idea, lee) => xpHaz('dibujo', texto, { dib, v, metas, manijas, alto, pista, ...(lee ? { lee } : {}) }, idea);
  const hora = v => `${Math.round(v.h)}:${String(Math.round(v.m)).padStart(2, '0')}`;
  const AGUJAS = [{ k: 'h', min: 1, max: 12, paso: 1, et: 'hora (aguja corta)' }, { k: 'm', min: 0, max: 55, paso: 5, et: 'minutos (aguja larga)' }];

  // ====================================================================================================== 1 · I am, you are
  xpDetalla('icf-en-base-1', {
    antes: [
      ['Desde cero: palabras y oraciones',
        mira('Empecemos desde cero. El inglés se escribe con **oraciones**, como el español. Mira un saludo.', ['Hello!', ['I', 'am', 'Diego.']], [
          ['«Hello» quiere decir hola. Suena «jelóu», con una jota muy suave.', [0]],
          ['«I» quiere decir yo y suena «ai». Siempre se escribe con mayúscula.', [1], { 1: 'yo' }],
          ['«Am» es soy. La oración completa dice: yo soy Diego.', [2]],
          ['«Diego» es un nombre propio, y los nombres no se traducen.', [3]],
          ['En español basta decir «soy Diego». En inglés, el «I» no se puede quitar.', [1, 2]],
        ], '«Hello» es hola e «I am» es yo soy. En inglés siempre se dice quién.'),
        mira('Casi toda oración tiene dos piezas: el **sujeto**, de quién se habla, y el **verbo**, que dice qué es o qué pasa.', [['Diego', 'is', 'happy.'], ['Laura', 'is', 'here.']], [
          ['El sujeto dice de quién se habla. En la primera oración es Diego.', [0], { 0: 'sujeto' }],
          ['«Is», que suena «iz», es el verbo: une a Diego con lo que se cuenta.', [1]],
          ['«Happy», que suena «jápi», quiere decir feliz. Diego está feliz.', [2]],
          ['En la segunda, el sujeto es Laura. «Here» quiere decir aquí.', [3, 5], { 1: 'sujeto' }],
          ['Para entender una oración, busca primero el sujeto y después el verbo.', [0, 1, 3, 4]],
        ], 'Sujeto: de quién se habla. Verbo: qué es, cómo está o qué hace. En inglés van en ese orden.'),
        toca('Toca el **sujeto** de cada oración: la palabra que dice de quién se habla.', [0, 3], [['Rosa', 'is', 'here.'], ['Andrés', 'is', 'happy.']],
          'Pregúntate de quién se cuenta algo en cada línea.', 'Rosa y Andrés son los sujetos: de ellos se habla.')],
      ['Desde cero: las personas',
        mira('Para hablar de alguien hace falta su **palabra**. Empecemos por las de la gente.', [['man', 'woman'], ['boy', 'girl'], ['friend', 'teacher', 'student']], [
          ['«Man» es hombre y «woman», mujer. Suenan «man» y «wúman».', [0, 1]],
          ['«Boy» es niño o muchacho y «girl», niña o muchacha: «bói» y «guerl».', [2, 3]],
          ['«Friend», que suena «frend», es amigo o amiga: la palabra no cambia.', [4]],
          ['«Teacher», que suena «tícher», es profesor. «English teacher» es profesor de inglés.', [5]],
          ['«Student» es estudiante. Suena «stiúdent», sin una «e» al comienzo.', [6]],
          ['Para hablar de varios se añade una «s»: «two boys» son dos muchachos.', [2], { 1: '+ s: varios' }],
        ], 'man hombre, woman mujer, boy y girl muchacho y muchacha, friend amigo, teacher profesor.'),
        mira('Ahora la **familia** y algunos oficios. Ojo: «parents» no quiere decir parientes.', [['mother', 'father', 'parents'], ['brother', 'sister', 'cousin', 'aunt'], ['driver', 'doctor', 'nurse', 'baker']], [
          ['«Mother» es mamá y «father», papá. Suenan «máder» y «fáder».', [0, 1]],
          ['«Parents» son los papás, o sea, la mamá y el papá juntos.', [2]],
          ['«Brother» es hermano y «sister», hermana. «Brothers», con «s», son hermanos.', [3, 4]],
          ['«Cousin» es primo o prima, y «aunt», que suena «ant», es tía.', [5, 6]],
          ['«Driver» es conductor y «doctor», médico o médica.', [7, 8]],
          ['«Nurse» es enfermero o enfermera, y «baker», panadero o panadera.', [9, 10]],
        ], 'mother, father, parents (los papás), brother, sister, cousin, aunt; driver, doctor, nurse, baker.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['hermana', 'profesor', 'papás'], [2, 0, 1], ['parents', 'sister', 'teacher'],
          'Una habla de dos personas, otra de la familia y otra del colegio.', '«Parents» son los papás, «sister» la hermana y «teacher» el profesor.'),
        toca('Toca las palabras que hablan de **varias** personas.', [1, 3], ['girl', 'brothers', 'man', 'friends'],
          'Mira cómo termina cada palabra.', 'La «s» del final dice que son varios: brothers y friends.')],
    ],
    luego: {
      'Desde cero: quién es quién': [
        ['Paso a paso: de nombre a pronombre',
          mira('Vamos a cambiar un nombre por su pronombre con **dos preguntas**: ¿cuántos son? y ¿quién es?', ['Diego', 'Mrs. Gómez', 'Laura and Rosa', 'Pablo and I'], [
            ['Primera pregunta: ¿es una persona o varias? Diego es una sola.', [0]],
            ['Segunda pregunta: es un muchacho. Un solo hombre es «he», que suena «ji».', [0], { 0: 'he' }],
            ['«Mrs.» quiere decir señora. Una sola mujer es «she», que suena «shi».', [1], { 1: 'she' }],
            ['«And» quiere decir y. Laura y Rosa son dos: les toca «they».', [2], { 2: 'they' }],
            ['«Pablo and I» es Pablo y yo. Si yo estoy en el grupo, es «we».', [3], { 3: 'we' }],
            ['Si hay varios y yo no estoy, siempre es «they», hombres o mujeres.', [2]],
          ], 'Varios: they (we si estoy yo). Uno solo: he si es hombre y she si es mujer.'),
          mira('¿Y las **cosas** y los animales? Una sola es «it»; varias son «they».', ['the book', 'the books', 'my dog', 'Mr. Rojas'], [
            ['«The book» es el libro. «The» sirve para decir el, la, los y las.', [0]],
            ['Es una sola cosa, así que su pronombre es «it».', [0], { 0: 'it' }],
            ['«The books», con «s», son los libros: varias cosas, «they».', [1], { 1: 'they' }],
            ['«My dog» es mi perro: «my» es mi. Un animal suele ser «it».', [2], { 2: 'it' }],
            ['«Mr.» suena «míster» y quiere decir señor.', [3]],
            ['El señor Rojas es un hombre: su pronombre es «he».', [3], { 3: 'he' }],
          ], 'Una cosa o un animal: it. Varias cosas o personas: they. Mr. es señor y Mrs., señora.'),
          margen('Cambia cada nombre por su pronombre.', ['it', 'she', 'they', 'he'], [3, 0, 1, 2], ['Andrés', 'the pencil (lápiz)', 'Rosa', 'my parents'],
            'Cuenta primero; después mira si es hombre, mujer o cosa.', 'Andrés he, el lápiz it, Rosa she y mis papás they.')],
        ['Desde cero: ser o estar',
          mira('En español hay **ser** y **estar**. El inglés usa **un solo verbo** para los dos: «to be».', [['I am', 'Rosa.'], ['I am', 'at home.'], ['I am', 'from Tunja.'], ['I am', 'eleven years old.']], [
            ['«I am Rosa» es: yo soy Rosa. Aquí «am» quiere decir soy.', [0, 1], { 0: 'soy' }],
            ['«At home» es en casa. Entonces «I am at home» es: estoy en casa.', [2, 3], { 1: 'estoy' }],
            ['«From» es de, para decir el origen: soy de Tunja.', [4, 5], { 2: 'soy de' }],
            ['La edad también usa este verbo. «Years old» son años de edad.', [7]],
            ['«I am eleven years old» es: tengo once años. «Eleven» es once.', [6, 7], { 3: 'mi edad' }],
            ['Para la edad no se usa «have», que quiere decir tener.', [6]],
            ['«Be» es solo el nombre del verbo: en la oración cambia de forma.', [0, 2, 4, 6]],
          ], '«To be» es ser o estar, y en inglés también se usa para decir la edad.'),
          mira('Estas frases de **lugar** y de **tiempo** salen en todas partes.', [['at home', 'at school', 'at work'], ['at the park', 'here'], ['today', 'new']], [
            ['«At home» es en casa y «at school», en el colegio.', [0, 1]],
            ['«At work» es en el trabajo. «Work» suena «uerk».', [2]],
            ['«At the park» es en el parque y «here» es aquí.', [3, 4]],
            ['«Today» quiere decir hoy y suena «tudéi».', [5]],
            ['«New», que suena «niu», es nuevo o nueva.', [6]],
            ['«A new friend» es un amigo nuevo: «a» quiere decir un o una.', [6]],
          ], 'at home en casa, at school en el colegio, at work en el trabajo, today hoy, new nuevo.'),
          margen('Pon al margen qué quiere decir cada oración.', ['soy de aquí', 'estoy en el trabajo', 'tengo nueve años'], [2, 0, 1],
            ['I am nine (9) years old.', 'I am from here.', 'I am at work.'], 'Fíjate en «years old», «from» y «at».', '«Years old» es la edad, «from» el origen y «at work» el lugar.')],
      ],
      'To be: soy y estoy': [
        ['Paso a paso: elegir am, is o are',
          mira('Para llenar un hueco: **primero** busca el sujeto, **después** cuéntalo y **al final** elige la forma.', [['I', '___', 'a student.'], ['My book', '___', 'red.'], ['Andrés and Julia', '___', 'at home.']], [
            ['Primera: el sujeto es «I», yo. Con «I» solo puede ir «am».', [0, 1], { 0: 'am' }],
            ['Queda «I am a student»: soy estudiante. Se pone «a» antes de «student».', [0, 1, 2]],
            ['Segunda: el sujeto es «my book», mi libro. Es una sola cosa.', [3]],
            ['Una sola cosa pide «is»: mi libro es rojo. «Red» es rojo.', [4, 5], { 1: 'is' }],
            ['Tercera: Andrés y Julia son dos personas. Entonces va «are».', [6, 7], { 2: 'are' }],
            ['«Are» también va con «you» y «we», aunque «you» sea una persona.', [7]],
          ], 'Sujeto I: am. Una persona o cosa: is. Varios, you y we: are.'),
          mira('El sujeto puede ser **largo**. Mira si en total es uno o son varios.', [['My new teacher', 'is', 'at school.'], ['The new students', 'are', 'here.'], ['My mother and I', 'are', 'ready.']], [
            ['«My new teacher» son tres palabras, pero una sola persona: «is».', [0, 1]],
            ['«The new students» termina en «s»: varios estudiantes, así que «are».', [3, 4]],
            ['«My mother and I» es mi mamá y yo, o sea nosotros: «are».', [6, 7]],
            ['«Ready», que suena «rédi», quiere decir listo o lista.', [8]],
            ['Truco: cambia el sujeto largo por un pronombre.', [0, 3, 6], { 0: 'he / she', 1: 'they', 2: 'we' }],
            ['Con el pronombre puesto, la forma de «to be» sale sola.', [1, 4, 7]],
          ], 'Cambia el sujeto largo por he, she, it, we o they y elige la forma de to be.'),
          margen('Escoge la forma de «to be» que le falta a cada oración.', ['am', 'are', 'is'], [1, 0, 2],
            ['Pablo and Elena ___ at school.', 'I ___ from Ibagué.', 'The park ___ new.'], 'Cuenta el sujeto de cada línea.', 'Dos personas: are. Yo: am. Un parque: is.')],
        ['Paso a paso: cómo es y cómo está',
          mira('Las palabras que **describen** dicen cómo es o cómo está alguien. Van después de «to be».', [['happy', 'sad', 'tired'], ['hungry', 'ready', 'nervous'], ['tall', 'short', 'big']], [
            ['«Happy» es feliz, «sad» es triste y «tired», que suena «táierd», cansado.', [0, 1, 2]],
            ['«Hungry» es con hambre. «I am hungry» quiere decir tengo hambre.', [3]],
            ['«Ready» es listo y «nervous», nervioso.', [4, 5]],
            ['«Tall» es alto, «short» es bajito y «big», grande.', [6, 7, 8]],
            ['No cambian: la misma palabra sirve para hombre, mujer o varios.', [0], { 0: 'sin «s»' }],
            ['«Very» es muy y «a little» es un poco: «very tall», muy alto.', [6]],
          ], 'happy, sad, tired, hungry, ready, nervous, tall, short, big: no cambian en femenino ni en plural.'),
          mira('Estas dicen cómo es una persona **con los demás**. Salen en muchas presentaciones.', [['friendly', 'quiet', 'talkative'], ['together', 'different'], ['good at', 'great at'], ['and', 'but', 'too']], [
            ['«Friendly» es amable. Viene de «friend», que es amigo.', [0]],
            ['«Quiet», que suena «cuáiet», es callado o tranquilo.', [1]],
            ['«Talkative» es lo contrario: conversador, alguien que habla mucho.', [2]],
            ['«Together» es juntos y «different», diferente.', [3, 4]],
            ['«Good at» es bueno en algo y «great at», muy bueno en algo.', [5, 6]],
            ['«And» es y, «but» es pero, y «too» es también.', [7, 8, 9]],
          ], 'friendly es amable, quiet callado, talkative conversador, together juntos y good at bueno en.'),
          margen('Pon al margen qué quiere decir cada oración.', ['Él es callado.', 'Ella es conversadora.', 'Tengo hambre.', 'Estamos cansados.'], [3, 1, 0, 2],
            ['We are tired.', 'She is talkative.', 'He is quiet.', 'I am hungry.'], 'Mira primero el sujeto y luego la palabra que describe.', 'We es nosotros, she ella, he él e I yo.')],
        ['Paso a paso: a quién señala el pronombre',
          mira('En un texto, el pronombre **señala hacia atrás**: a alguien que ya se nombró.', [['Julia is a nurse.', 'She is at work.'], ['Pablo is my cousin.', 'He is tall.'], ['The books are new.', 'They are here.']], [
            ['La primera oración dice que Julia es enfermera. Hay una mujer nombrada.', [0]],
            ['Después dice «She». ¿Quién es? Julia, la mujer de la que se hablaba.', [1], { 0: 'she: Julia' }],
            ['Pablo es mi primo. Luego dice «He»: ese «he» es Pablo.', [2, 3], { 1: 'he: Pablo' }],
            ['Aquí «they» no son personas: son los libros, que son varios.', [4, 5], { 2: 'they: books' }],
            ['Mira si el pronombre pide un hombre, una mujer, una cosa o varios.', [1, 3, 5]],
          ], 'El pronombre reemplaza a alguien nombrado antes: búscalo por número y por hombre o mujer.'),
          mira('Con **varias personas** en el texto, el pronombre te ayuda a descartar.', ['Mr. Rojas is a driver.', 'Marta and Elena are doctors.', 'My sister is at home.', ['He is tired,', 'they are at work', 'and she is happy.']], [
            ['Hay un hombre, dos mujeres juntas y mi hermana: tres grupos.', [0, 1, 2]],
            ['«He» pide un hombre solo. El único es el señor Rojas.', [3, 0], { 0: 'he' }],
            ['«They» pide varios. Solo Marta y Elena van de a dos.', [4, 1], { 1: 'they' }],
            ['«She» pide una sola mujer: mi hermana.', [5, 2], { 2: 'she' }],
            ['Para comprobar, pon el nombre donde está el pronombre y relee.', [3, 4, 5]],
          ], 'He: un hombre. She: una mujer. They: varios. Comprueba poniendo el nombre en su lugar.'),
          margen('«Rosa and Tomás are cousins. Mrs. Gómez is a teacher. Andrés is sad.» ¿Quién es cada pronombre?', ['Andrés', 'Mrs. Gómez', 'Rosa and Tomás'], [2, 0, 1],
            ['they', 'he', 'she'], 'Uno pide varios, otro un hombre y otro una mujer.', 'They son Rosa y Tomás, he es Andrés y she, la señora Gómez.')],
        ['Paso a paso: de quién es',
          mira('Para decir **de quién** es algo, el inglés pone una palabra antes de la cosa.', [['my book', 'your book'], ['his book', 'her book'], ['our book', 'their book']], [
            ['«My book» es mi libro y «your book», tu libro. «My» suena «mai».', [0, 1]],
            ['«His book» es el libro de él: se usa cuando el dueño es hombre.', [2], { 1: 'él / ella' }],
            ['«Her book» es el libro de ella: el dueño es una mujer.', [3]],
            ['«Our book» es nuestro libro. «Our» suena «áuer».', [4]],
            ['«Their book» es el libro de ellos o de ellas. Suena «der».', [5]],
            ['Para escoger «his» o «her» se mira al dueño, no a la cosa.', [2, 3]],
          ], 'my mi, your tu, his de él, her de ella, our nuestro, their de ellos. Manda el dueño.'),
          mira('Dos formas más: un **nombre** seguido de «\'s» y la frase «His name is».', ["Laura's bag", "the doctor's car", 'His name is Tomás.', 'Their father is a baker.'], [
            ['«Laura\'s bag» es la maleta de Laura. «Bag» es maleta o bolso.', [0]],
            ['El apóstrofo con «s» marca al dueño, que en español va al final.', [0]],
            ['«The doctor\'s car» es el carro del médico. «Car» es carro.', [1]],
            ['«Name» es nombre. La frase dice: el nombre de él es Tomás.', [2]],
            ['«Their father» es el papá de ellos: es panadero.', [3]],
          ], 'El nombre con apóstrofo y s marca al dueño; «His name is…» dice cómo se llama él.'),
          margen('¿De quién es? Pon el sentido de cada grupo.', ['la mamá de ellos', 'la amiga de ella', 'nuestro profesor', 'el colegio de él'], [3, 2, 0, 1],
            ['his school', 'our teacher', 'their mother', 'her friend'], 'La primera palabra dice quién es el dueño.', 'His de él, our nuestro, their de ellos y her de ella.')],
      ],
      'Decir que no': [
        ['Paso a paso: en el salón de clase',
          mira('Un texto sobre un colegio nombra estas **cosas**. Apréndelas antes de leer.', [['room', 'desk', 'table', 'window'], ['bag', 'book', 'dog'], ['maths', 'art', 'football']], [
            ['«Room» es salón o cuarto, «desk» es pupitre y «table», mesa.', [0, 1, 2]],
            ['«Window» es ventana y suena «uíndou».', [3]],
            ['«Bag» es maleta, «book» es libro y «dog», perro.', [4, 5, 6]],
            ['«Maths» son las matemáticas y «art», la materia de arte.', [7, 8]],
            ['«Football» es fútbol: casi igual, pero con dos «o».', [9]],
          ], 'room salón, desk pupitre, table mesa, window ventana, bag maleta, maths matemáticas, art arte.'),
          mira('Estas palabras **presentan** gente y dicen **dónde** está.', [['This is', 'my coach.'], ['The girl', 'next to me'], ['Those two', 'girls'], ['under', 'near', 'every']], [
            ['«This is» quiere decir este es o esta es. «Coach» es entrenador.', [0, 1]],
            ['«Next to me» es al lado mío: la muchacha que está junto a mí.', [2, 3]],
            ['«Those two girls» son esas dos muchachas, que están un poco lejos.', [4, 5]],
            ['«Under» es debajo de y «near» es cerca de.', [6, 7]],
            ['«Every» es cada: «every day» quiere decir todos los días.', [8]],
          ], 'This is presenta a alguien; next to al lado, under debajo, near cerca y every cada.'),
          mira('Unas palabras más de las **presentaciones** de colegio.', [['singer', 'team', 'subject'], ['favourite', 'first day', 'school nurse'], ['also', 'who', 'welcome']], [
            ['«Singer» es cantante, «team» es equipo y «subject», materia.', [0, 1, 2]],
            ['«Favourite» es favorito: «my favourite subject», mi materia favorita.', [3, 2]],
            ['«First day» es el primer día; «day» quiere decir día.', [4]],
            ['«School nurse» es la enfermera o el enfermero del colegio.', [5]],
            ['«Also» es también, «who» es quién y «welcome», bienvenido.', [6, 7, 8]],
          ], 'singer cantante, team equipo, subject materia, favourite favorito, who quién, welcome bienvenido.'),
          mira('Y las palabras **pequeñas** que completan casi todas esas oraciones.', [['in', 'of', 'class'], ['good', 'always'], ['blue', 'full of'], ['yes', 'no']], [
            ['«In» es en y «of» es de.', [0, 1]],
            ['«Class» es clase: «in class» quiere decir en clase.', [2, 0]],
            ['«Good» es bueno y «always», siempre.', [3, 4]],
            ['«Blue» es azul y «full of», lleno de.', [5, 6]],
            ['«Yes» es sí. «No» se escribe igual que en español y suena «nóu».', [7, 8]],
          ], 'in es en, of es de, class clase, good bueno, always siempre, blue azul y yes es sí.'),
          margen('Pon al margen qué quiere decir cada grupo de palabras.', ['cerca de la mesa', 'debajo del pupitre', 'esta es mi materia'], [0, 2, 1],
            ['near the table', 'This is my subject.', 'under the desk'], 'Mira la primera palabra de cada grupo.', '«Near» es cerca, «This is» presenta y «under» es debajo.')],
      ],
      'Preguntar y contestar': [
        ['Paso a paso: pregunta y respuesta corta',
          mira('Vamos a volver **pregunta** una afirmación y a contestarla, una cosa a la vez.', [['Diego', 'is', 'tall.'], ['Is', 'Diego', 'tall?'], 'Yes, he is.', "No, he isn't."], [
            ['Empezamos con la afirmación: Diego es alto.', [0, 1, 2]],
            ['Para preguntar, «is» pasa adelante: «Is Diego tall?», ¿Diego es alto?', [3, 4]],
            ['Lo demás se queda igual. En inglés solo va el signo del final.', [5]],
            ['La respuesta corta cambia el nombre por «he»: «Yes, he is».', [6]],
            ['Si no es verdad: «No, he isn\'t», que es «is not» junto.', [7]],
            ['No repitas «Diego» ni «tall»: bastan el pronombre y el verbo.', [6, 7]],
          ], 'Pregunta: verbo, sujeto y lo demás. Respuesta corta: yes o no, el pronombre y el verbo.'),
          mira('Con **varias** personas la pregunta empieza con «Are», y la respuesta también cambia.', ['Are Rosa and Elena sisters?', "No, they aren't.", 'Is Marta a baker?', "No, she isn't."], [
            ['Rosa y Elena son dos, así que la pregunta empieza con «Are».', [0]],
            ['La respuesta cambia los dos nombres por «they».', [1]],
            ['«Aren\'t» es «are not» pegado y suena «arnt».', [1]],
            ['Para una sola mujer: «Is Marta a baker?», ¿Marta es panadera?', [2]],
            ['Su respuesta usa «she»: no, ella no lo es.', [3]],
            ['Cuenta las personas para escoger «Is» o «Are» y el pronombre.', [0, 2]],
          ], 'Una persona: se pregunta con Is y se niega con isn\'t. Varias: con Are y aren\'t.'),
          margen('Todas las respuestas dicen que no. Pon la que va con cada pregunta.', ["No, they aren't.", "No, I'm not.", "No, he isn't."], [2, 1, 0],
            ['Is Tomás sad?', 'Are you a doctor?', 'Are your friends at home?'], 'Mira de quién se pregunta: un hombre, tú o varios.', 'Tomás es he; si te preguntan a ti, respondes con I; tus amigos son they.'),
          toca('Elena está lista y quieres preguntarlo. Toca la pregunta **bien hecha**.', [1], ['Elena is ready?', 'Is Elena ready?', 'Are Elena ready?'],
            'El verbo va primero y debe servir para una sola persona.', 'Elena es una sola: la pregunta empieza con «Is».')],
      ],
      'Más difícil: las formas cortas': [
        ['Paso a paso: encontrar una oración',
          mira('A veces te piden **hallar** la oración que dice algo. Hagámoslo despacio.', ['Look at the photo.', 'This is Mr. Rojas.', 'Is he a doctor?', "No, he isn't.", 'He is a baker.'], [
            ['«Look at the photo» quiere decir mira la foto.', [0]],
            ['«This is Mr. Rojas»: este es el señor Rojas. Presenta a alguien.', [1]],
            ['«Is he a doctor?» solo pregunta si es médico: todavía no responde.', [2]],
            ['«No, he isn\'t» responde que no: esta dice que no es médico.', [3], { 3: 'dice que no' }],
            ['«He is a baker» cuenta que es panadero. No niega nada.', [4]],
            ['Si te piden el «no», busca la oración que niega, no la que pregunta.', [2, 3]],
          ], 'Una respuesta corta se entiende junto con la pregunta de antes: lee las dos.'),
          toca('Subraya la oración que dice que Julia **no** está en casa.', [2], ['Julia is at the park.', 'Is she at home?', "No, she isn't.", 'Her brother is at home.'],
            'Busca una respuesta y mira qué pregunta tiene justo antes.', '«No, she isn\'t» responde a «Is she at home?».')],
        ['Paso a paso: leer una presentación',
          mira('Una presentación suele hablar de **alguien distinto en cada párrafo**. El comienzo dice de quién.', [['Hi! I am Daniela.', 'I am from Montería.'], ['This is my coach.', 'Her name is Elena.'], ['Pablo is my cousin.', 'He is very friendly.'], ['Those two girls are sisters.', 'They are great at football.']], [
            ['«Hi» es otra forma de decir hola. «I am»: habla quien escribe, Daniela.', [0], { 0: 'Daniela' }],
            ['«This is my coach»: ahora presenta a su entrenadora.', [2], { 1: 'entrenadora' }],
            ['«Pablo is my cousin»: este habla de su primo, que es amable.', [4, 5], { 2: 'primo' }],
            ['«Those two girls are sisters»: este párrafo habla de dos hermanas.', [6], { 3: 'hermanas' }],
            ['No hace falta traducir todo: busca el nombre o la palabra de persona.', [0, 2, 4, 6]],
          ], 'Para saber de quién habla un párrafo, mira su comienzo: ahí suele estar la persona.'),
          margen('Pon de quién habla cada párrafo.', ['la mamá', 'el perro', 'dos primos'], [2, 0, 1],
            ['Pablo and Andrés are cousins. They are quiet.', 'This is my mother. She is a baker.', 'My dog is Max. He is very big.'],
            'En cada párrafo busca la palabra de persona o de animal.', '«Cousins» son primos, «mother» es mamá y «dog», perro.')],
        ['Paso a paso: lo dice, se deduce o no aparece',
          mira('Hay frases que el texto **dice**, otras que **se deducen** y otras que **no aparecen**.', [['Mr. Rojas is a driver.', 'Today he is at home.'], 'He is a driver.', 'He is not at work today.', 'He is tall.'], [
            ['Primero lee el texto: Rojas es conductor y hoy está en casa.', [0, 1], { 0: 'texto' }],
            ['«He is a driver» está escrito casi igual: el texto lo dice.', [2], { 1: 'lo dice' }],
            ['«He is not at work today»: hoy no está trabajando. Eso no está escrito.', [3]],
            ['Pero si hoy está en casa, no está en el trabajo: se deduce.', [1, 3], { 2: 'se deduce' }],
            ['«He is tall», él es alto: nada habla de su estatura. No aparece.', [4], { 3: 'no aparece' }],
            ['Que algo sea posible no basta: tiene que salir del texto.', [4]],
          ], 'Lo dice: está escrito. Se deduce: sale de pensar con las pistas. No aparece: no se habla de eso.'),
          mira('Palabras que sirven para estas frases: **hijos**, **gemelos** y **tiene**.', [['son', 'daughter', 'child'], ['twins', 'married'], ['has', 'not']], [
            ['«Son», que suena «san», es hijo, y «daughter», hija.', [0, 1]],
            ['«Sons» son hijos varones. «Child» es niño o niña.', [0, 2]],
            ['«Twins» son gemelos o mellizos: hermanos que nacen en el mismo parto.', [3]],
            ['«Has» es tiene: «Elena has a dog», Elena tiene un perro.', [5]],
            ['«Not» niega: «not married» quiere decir que no está casado.', [4, 6]],
          ], 'son hijo, daughter hija, child niño, twins gemelos, married casado, has tiene, not niega.'),
          margen('«Julia is my sister. She is five (5) years old.» Pon qué pasa con cada frase.', ['lo dice', 'no aparece', 'se deduce'], [2, 1, 0],
            ['Julia is a child.', 'Julia is quiet.', 'Julia is my sister.'], 'Busca cada idea en el texto; si no está, piensa qué se sabe por la edad.',
            'Con cinco años es una niña; de si es callada no se dice nada; que es mi hermana está escrito.')],
        ['Errores que quitan puntos',
          mira('Antes del examen, mira los **errores** más comunes. Se tacha lo malo y queda lo bueno.', [['I is ready.', 'I am ready.'], ['Is happy.', 'He is happy.'], ['I have nine years.', 'I am nine years old.'], ['They are talls.', 'They are tall.']], [
            ['Con «I» nunca va «is»: se dice «I am ready».', [1], null, [0]],
            ['No quites el sujeto: para decir él es feliz hace falta «He».', [3], null, [2]],
            ['La edad no usa «have», que es tener: usa «to be».', [5], null, [4]],
            ['«Tall» no lleva «s», aunque sean varias personas.', [7], null, [6]],
            ['Revisa siempre tres cosas: sujeto, forma del verbo y palabra que describe.', [1, 3, 5, 7]],
          ], 'I va con am, el sujeto no se quita, la edad va con to be y las descripciones no llevan s.'),
          mira('Tres errores al **negar**, **preguntar** y **contestar**.', [['He not is here.', 'He is not here.'], ['Tomás is sad?', 'Is Tomás sad?'], ["Yes, he's.", 'Yes, he is.']], [
            ['«Not» va después de «is», nunca antes.', [1], null, [0]],
            ['En la pregunta, «Is» va primero: «Is Tomás sad?».', [3], null, [2]],
            ['La respuesta corta con «yes» no se junta: va completa.', [5], null, [4]],
            ['La respuesta con «no» sí se puede juntar: «No, he isn\'t».', [5]],
          ], 'El «not» va después del verbo, la pregunta empieza con él y «Yes, he is» va completo.'),
          toca('Toca las oraciones que están **bien escritas**.', [1, 3], ['We is cousins.', 'She is not ready.', 'I have ten (10) years.', 'Are they at work?'],
            'Revisa el verbo de cada una con su sujeto, y la edad.', 'Con we va are, y la edad se dice con to be, no con have.')],
      ],
    },
    practica: {
      'Paso a paso: de nombre a pronombre': ['genero-o-cita'],
      'Paso a paso: elegir am, is o are': ['llena-hueco'],
      'Paso a paso: a quién señala el pronombre': ['tira-referente'],
      'Paso a paso: pregunta y respuesta corta': ['cambia-tipo'],
      'Paso a paso: encontrar una oración': ['subraya-rasgo'],
      'Paso a paso: leer una presentación': ['mapa-margen'],
      'Paso a paso: lo dice, se deduce o no aparece': ['dice-deduce'],
    },
    cierre: 'Personas y pronombres, am, is y are, descripciones, posesivos, negar, preguntar y leer presentaciones.',
  });

  // ================================================================================================ 2 · Numbers, time and days
  xpDetalla('icf-en-base-2', {
    antes: [
      ['Desde cero: contar del 0 al 12',
        mDib(bolitas, 'Empecemos desde cero: **contar**. Cada número tiene su palabra en inglés.', { n: 0, w: '' }, [
          ['«Zero» quiere decir cero. Suena «zírou», con la «z» zumbada.', { n: 0, w: 'zero' }],
          ['«One, two, three» son uno, dos y tres: «uán», «tu», «zri».', { n: 3, w: 'one, two, three' }],
          ['«Four, five, six» son cuatro, cinco y seis: «for», «fáiv», «siks».', { n: 6, w: 'four, five, six' }],
          ['«Seven, eight, nine» son siete, ocho y nueve: «séven», «éit», «náin».', { n: 9, w: 'seven, eight, nine' }],
          ['«Ten» es diez, «eleven» es once y «twelve», doce.', { n: 12, w: 'ten, eleven, twelve' }],
        ], 'Del 0 al 12 cada número tiene palabra propia: hay que aprenderlas una por una.'),
        hDib(bolitas, 'Mueve el control hasta que haya **eight** bolitas.', { n: 0, w: '' }, { n: 8 },
          [{ k: 'n', min: 0, max: 12, paso: 1, et: 'cantidad' }], 200, 'Cuenta en inglés desde «one» hasta la palabra pedida.', '«Eight» es ocho.'),
        margen('Pon al margen la cifra de cada palabra.', ['4', '11', '2', '9'], [2, 3, 0, 1], ['two', 'nine', 'four', 'eleven'],
          'Recita en orden desde «one» y cuenta con los dedos.', 'Two 2, nine 9, four 4 y eleven 11.')],
    ],
    previo: {
      'Días y meses': [
        ['Desde cero: la semana',
          mira('«Day» es **día** y «week», **semana**. Una semana tiene siete días.', [['Monday', 'Tuesday'], ['Wednesday', 'Thursday', 'Friday'], ['Saturday', 'Sunday'], ['today', 'tomorrow']], [
            ['«Monday» es lunes y suena «mándei». «Tuesday» es martes: «tiúsdei».', [0, 1], { 0: 'inicio' }],
            ['«Wednesday» es miércoles: suena «uénsdei», sin la primera «d».', [2]],
            ['«Thursday» es jueves, «zérsdei», y «Friday» es viernes, «fráidei».', [3, 4]],
            ['«Saturday» es sábado y «Sunday», domingo.', [5, 6], { 2: 'descanso' }],
            ['Sábado y domingo forman el fin de semana.', [5, 6]],
            ['«Today» es hoy y «tomorrow», mañana, o sea el día siguiente.', [7, 8]],
          ], 'La semana va de Monday a Sunday; today es hoy y tomorrow es mañana.'),
          toca('Toca los días del **fin de semana**.', [0, 2], ['Sunday', 'Friday', 'Saturday', 'Monday'],
            'Son los dos días en que casi no hay colegio.', 'Saturday es sábado y Sunday, domingo.')],
      ],
      'Desde cero: los números': [
        ['Paso a paso: del 13 al 19',
          mDib(bloques, 'Una **barra** vale diez y un **cuadrito**, uno. Así se ven los números del 13 al 19.', { d: 1, u: 0, w: 'ten' }, [
            ['Del 13 al 19 las palabras terminan en «teen», que suena «tin» largo.', { u: 3, w: 'thirteen' }],
            ['«Thirteen» es trece: viene de «three», tres, más «teen».', { u: 3, w: 'thirteen' }],
            ['«Fourteen» es catorce y «fifteen», quince: cinco es «five», pero aquí «fif».', { u: 5, w: 'fifteen' }],
            ['«Sixteen» es dieciséis y «seventeen», diecisiete.', { u: 7, w: 'seventeen' }],
            ['«Eighteen» es dieciocho y «nineteen», diecinueve.', { u: 9, w: 'nineteen' }],
            ['Siempre es una barra de diez y algo más: eso dice «teen».', { u: 4, w: 'fourteen' }],
          ], 'Del 13 al 19: thirteen, fourteen, fifteen, sixteen, seventeen, eighteen y nineteen.'),
          margen('Pon al margen la cifra de cada palabra.', ['13', '18', '15', '17'], [1, 2, 3, 0], ['eighteen', 'fifteen', 'seventeen', 'thirteen'],
            'Quita «teen» y reconoce el número que queda.', 'Eighteen 18, fifteen 15, seventeen 17 y thirteen 13.')],
        ['Paso a paso: las decenas',
          mDib(bloques, 'Las **decenas** son grupos de diez: aquí son solo barras.', { d: 1, u: 0, w: 'ten' }, [
            ['Las decenas casi siempre terminan en «ty», que suena «ti» corto.', { d: 2, w: 'twenty' }],
            ['«Twenty» es veinte y «thirty», treinta: «tuénti» y «zérti».', { d: 3, w: 'thirty' }],
            ['«Forty» es cuarenta, sin la «u» de «four». «Fifty» es cincuenta.', { d: 5, w: 'fifty' }],
            ['«Sixty» es sesenta y «seventy», setenta.', { d: 7, w: 'seventy' }],
            ['«Eighty» es ochenta y «ninety», noventa.', { d: 9, w: 'ninety' }],
            ['Diez barras son «one hundred», que quiere decir cien.', { d: 10, w: 'one hundred' }],
          ], 'Las decenas son twenty, thirty, forty, fifty, sixty, seventy, eighty y ninety; cien es one hundred.'),
          hDib(bloques, 'Mueve las barras hasta formar **forty**.', { d: 0, u: 0, w: '' }, { d: 4 },
            [{ k: 'd', min: 0, max: 9, paso: 1, et: 'decenas' }], 210, '«Forty» se parece a «four».', '«Forty» es cuarenta: son cuatro decenas.')],
      ],
      'La hora': [
        ['Desde cero: leer el reloj',
          mDib(reloj, 'Antes de decir la hora en inglés, miremos bien un **reloj**.', { h: 1, m: 0, r: '' }, [
            ['El reloj tiene dos agujas: la corta marca la hora.', { h: 2, r: 'hour = hora' }],
            ['La larga marca los minutos. «It\'s two» quiere decir son las dos.', { h: 2, r: "It's two" }],
            ['«O\'clock» es en punto: la aguja larga está arriba, en el 12.', { h: 5, r: "five o'clock" }],
            ['Una vuelta completa de la aguja larga son sesenta minutos.', { h: 6, r: '60 minutos' }],
            ['«Half» es la mitad: media vuelta, treinta minutos, aguja en el 6.', { m: 30, r: 'half = 30 minutos' }],
            ['«Quarter» es un cuarto: quince minutos, con la aguja en el 3.', { m: 15, r: 'quarter = 15 minutos' }],
          ], "O'clock es en punto, half son 30 minutos y quarter son 15.", 184),
          hDib(reloj, "Marca en el reloj **eleven o'clock**.", { h: 3, m: 30, r: '' }, { h: 11, m: 0 }, AGUJAS, 262,
            "«O'clock» dice dónde va la aguja larga.", "«Eleven o'clock» son las 11 en punto.", hora)],
      ],
      'In, on, at': [
        ['Paso a paso: las palabras de un horario',
          mira('Un **horario** es el aviso que dice cuándo se puede ir. Usa estas palabras.', [['open', 'closed'], ['starts', 'finishes'], ['class', 'office', 'holidays'], ['visit', 'call', 'bring']], [
            ['«Open» es abierto o abrir, y «closed», cerrado.', [0, 1]],
            ['«Starts» quiere decir empieza y «finishes», termina.', [2, 3]],
            ['«Class» es clase, «office» es oficina y «holidays», vacaciones.', [4, 5, 6]],
            ['«Visit» es visitar, «call» es llamar y «bring», traer.', [7, 8, 9]],
            ['«You can» es puedes: «You can visit» quiere decir puedes visitar.', [7]],
          ], 'open es abierto, closed cerrado, starts empieza, finishes termina y holidays son vacaciones.'),
          mira('Un **club** donde se hace deporte usa además estas.', [['door', 'café', 'shop'], ['swimming', 'football', 'dance'], ['coach', 'players', 'members', 'visitors'], ['water', 'towel', 'cap'], ['ticket', 'costs']], [
            ['«Door» es puerta, «café» es cafetería y «shop», tienda.', [0, 1, 2]],
            ['«Swimming» es natación, «football» es fútbol y «dance», baile.', [3, 4, 5]],
            ['«Coach» es entrenador o entrenadora y «players», jugadores.', [6, 7]],
            ['«Members» son los socios y «visitors», los visitantes.', [8, 9]],
            ['«Water» es agua, «towel» es toalla y «cap», gorro o gorra.', [10, 11, 12]],
            ['«Ticket» es boleta y «costs», cuesta: sirven para hablar de precios.', [13, 14]],
          ], 'swimming natación, dance baile, coach entrenador, players jugadores, visitors visitantes.'),
          margen('Pon al margen qué quiere decir cada palabra.', ['cerrado', 'vacaciones', 'empieza', 'toalla'], [2, 3, 0, 1], ['starts', 'towel', 'closed', 'holidays'],
            'Una habla de la hora de inicio, otra de un descanso largo.', 'Starts empieza, towel toalla, closed cerrado y holidays vacaciones.')],
      ],
    },
    luego: {
      'Desde cero: los números': [
        ['Paso a paso: armar un número de dos cifras',
          mDib(bloques, 'Juntemos decenas y unidades para decir **cualquier número** hasta 99.', { d: 2, u: 0, w: 'twenty' }, [
            ['Para el 23 se dice primero la decena, «twenty», y luego «three».', { u: 3, w: 'twenty-three' }],
            ['Entre las dos palabras va un guion, que las une en un solo número.', { u: 4, w: 'twenty-four' }],
            ['En el 58, la decena es «fifty» y la unidad, «eight».', { d: 5, u: 8, w: 'fifty-eight' }],
            ['En el 36, se junta «thirty» con «six».', { d: 3, u: 6, w: 'thirty-six' }],
            ['Al revés: «ninety-four» son nueve barras y cuatro cuadritos, 94.', { d: 9, u: 4, w: 'ninety-four' }],
            ['Del 13 al 19 no hay guion: son una sola palabra.', { d: 1, u: 6, w: 'sixteen' }],
          ], 'Primero la decena terminada en -ty y luego la unidad, unidas con un guion.'),
          hDib(bloques, 'Arma con barras y cuadritos el número **sixty-two**.', { d: 0, u: 0, w: '' }, { d: 6, u: 2 },
            [{ k: 'd', min: 0, max: 9, paso: 1, et: 'decenas' }, { k: 'u', min: 0, max: 9, paso: 1, et: 'unidades' }], 262,
            'La primera palabra manda las barras y la segunda, los cuadritos.', '«Sixty-two» son 6 decenas y 2 unidades: 62.'),
          margen('Pon al margen cada número en cifras.', ['27', '72', '51'], [1, 2, 0], ['seventy-two', 'fifty-one', 'twenty-seven'],
            'La palabra antes del guion son las decenas.', 'Seventy-two 72, fifty-one 51 y twenty-seven 27.')],
      ],
      'La hora': [
        ['Paso a paso: past y to',
          mDib(reloj, 'Cuando no es en punto, se usan **past** (pasadas) y **to** (para).', { h: 6, m: 0, r: "six o'clock" }, [
            ['«Past» es pasadas: «half past six» son las seis y media.', { m: 30, r: 'half past six' }],
            ['El orden es al revés: primero los minutos y después la hora.', { m: 30, r: 'minutos + past + hora' }],
            ['«Quarter past eleven»: pasó un cuarto de hora de las once, 11:15.', { h: 11, m: 15, r: 'quarter past eleven' }],
            ['Con otros minutos igual: «five past two» son las 2:05.', { h: 2, m: 5, r: 'five past two' }],
            ['«To» es para: «quarter to five» es un cuarto para las cinco, 4:45.', { h: 4, m: 45, r: 'quarter to five' }],
            ['Con «to», la aguja corta todavía no llega a la hora nombrada.', { h: 4, m: 45, r: 'aún no son las 5' }],
          ], 'Past cuenta minutos después de la hora nombrada; to, los minutos que faltan para ella.', 184),
          hDib(reloj, 'Marca en el reloj **half past ten**.', { h: 12, m: 0, r: '' }, { h: 10, m: 30 }, AGUJAS, 262,
            'La palabra antes de «past» da los minutos; la de después, la hora.', '«Half past ten» son las 10:30.', hora),
          hDib(reloj, 'Ahora con «to»: marca **quarter to eight**.', { h: 12, m: 0, r: '' }, { h: 7, m: 45 }, AGUJAS, 262,
            'Todavía no son las ocho: faltan quince minutos.', '«Quarter to eight» son las 7:45.', hora)],
      ],
      'Días y meses': [
        ['Paso a paso: los doce meses',
          mira('«Month» es **mes** y «year», **año**. Un año tiene doce meses.', [['January', 'February', 'March'], ['April', 'May', 'June'], ['July', 'August', 'September'], ['October', 'November', 'December']], [
            ['Enero, febrero y marzo: «January», «February» y «March».', [0, 1, 2]],
            ['«January» suena «yánueri» y «February», «fébrueri».', [0, 1]],
            ['Abril, mayo y junio: «April», «May» y «June», que suena «yun».', [3, 4, 5]],
            ['Julio es «July», que suena «yulái», y agosto, «August».', [6, 7]],
            ['Septiembre y octubre son «September» y «October».', [8, 9]],
            ['Noviembre y diciembre son «November» y «December».', [10, 11]],
            ['Todos se escriben con mayúscula, aunque vayan en medio de la oración.', [0, 3, 6, 9]],
          ], 'Los meses se parecen a los nuestros, de January a December, y llevan mayúscula.'),
          margen('Pon al margen qué mes es.', ['junio', 'enero', 'agosto', 'marzo'], [2, 3, 0, 1], ['August', 'March', 'June', 'January'],
            'Compara las primeras letras con el nombre en español.', 'August agosto, March marzo, June junio y January enero.')],
        ['Paso a paso: ¿día, mes u hora?',
          mira('Con una **pista** en la palabra sabes si es un día, un mes o una hora.', ['Thursday', 'April', 'half past nine', "two o'clock", 'June'], [
            ['Primera pista: si termina en «day», es un día de la semana.', [0], { 0: 'día' }],
            ['Segunda: si es uno de los doce nombres, como «April», es un mes.', [1], { 1: 'mes' }],
            ['Tercera: si dice «half» o «past», habla del reloj: es una hora.', [2], { 2: 'hora' }],
            ['Cuarta: «o\'clock» es en punto, así que también es una hora.', [3], { 3: 'hora' }],
            ['Quinta: «June» no termina en «day» ni habla del reloj: es mes.', [4], { 4: 'mes' }],
          ], 'Termina en -day: día. Nombre del calendario: mes. Past, half u o\'clock: hora.'),
          margen('¿Qué es cada una?', ['mes', 'hora', 'día'], [2, 1, 0], ['Saturday', 'quarter past one', 'November'],
            'Busca «day», o las palabras del reloj.', 'Saturday es un día, quarter past one una hora y November un mes.')],
      ],
      'In, on, at': [
        ['Paso a paso: elegir on, at, in y from',
          mira('Para llenar el hueco, mira **lo que viene después**: un día, una hora, un mes o una pareja.', [['The party is', 'on', 'Thursday.'], ['The film starts', 'at', "two o'clock."], ['My birthday is', 'in', 'June.'], ['I study', 'from', 'Monday to Wednesday.']], [
            ['«Party» es fiesta. Después viene un día: va «on».', [1, 2]],
            ['«Film» es película. Después viene una hora: va «at».', [4, 5]],
            ['«Birthday» es cumpleaños. Después viene un mes: va «in».', [7, 8]],
            ['«I study» es yo estudio. Si más adelante hay «to», va «from».', [10, 11]],
            ['«From … to …» quiere decir desde … y hasta.', [10, 11]],
            ['«Of» quiere decir de, y no sirve para decir cuándo.', [2, 5, 8]],
          ], 'Día: on. Hora: at. Mes: in. Desde y hasta: from … to.'),
          xpHaz('fichas', 'Completa: ___ April, ___ half past one y ___ Wednesday to Friday.', { slots: [{ x: 60, y: 46, w: 90, et: 'April' }, { x: 170, y: 46, w: 100, et: 'half past one' }, { x: 280, y: 46, w: 100, et: '… to Friday' }], fichas: ['on', 'at', 'from', 'in'], meta: ['in', 'at', 'from'], alto: 96, pista: 'Mira si es un mes, una hora o una pareja con «to».' },
            'Mes con in, hora con at y la pareja con from … to.')],
        ['Paso a paso: la parte del día',
          mDib(dia, 'El día se parte en **momentos**. Sigue al sol.', { p: 0, r: '' }, [
            ['«Morning» es la mañana, hasta el mediodía: «in the morning».', { p: 0, r: 'la mañana' }],
            ['«Afternoon» es la tarde, después del mediodía.', { p: 1, r: 'la tarde' }],
            ['«Evening» es el final de la tarde y el comienzo de la noche.', { p: 2, r: 'al anochecer' }],
            ['«Night» es la noche. Aquí no se usa «in»: «at night».', { p: 3, r: 'la noche' }],
            ['«A.m.» marca las horas de antes del mediodía.', { p: 0, r: 'a.m.: antes del mediodía' }],
            ['«P.m.» marca las de después: «2 p.m.» son las dos de la tarde.', { p: 1, r: 'p.m.: después del mediodía' }],
          ], 'In the morning, in the afternoon, in the evening y at night.'),
          mira('Para saber **cuándo** pasa algo, halla la actividad y su palabra de tiempo.', ['The shop opens at nine in the morning.', 'The chess class is in the afternoon.', 'On Wednesday evening there is a film.'], [
            ['«The shop opens» es la tienda abre: a las nueve de la mañana.', [0], { 0: 'mañana' }],
            ['«Chess» es ajedrez: la clase de ajedrez es por la tarde.', [1], { 1: 'tarde' }],
            ['«Wednesday evening» es el miércoles al anochecer.', [2], { 2: 'anochecer' }],
            ['«There is» quiere decir hay: ese miércoles hay una película.', [2]],
            ['Primero encuentra la actividad y después «morning», «afternoon» o «evening».', [0, 1, 2]],
          ], 'Busca la actividad y lee la palabra de tiempo que la acompaña.'),
          margen('¿En qué parte del día cae cada hora?', ['in the evening', 'in the morning', 'in the afternoon'], [1, 0, 2], ['8 a.m.', '7 p.m.', '3 p.m.'],
            'Mira primero si es a.m. o p.m. y después el número.', '8 a.m. es de mañana, 7 p.m. al anochecer y 3 p.m. de tarde.')],
      ],
      'Más difícil: -teen o -ty': [
        ['Paso a paso: cuánto cuesta',
          mira('Para leer un **precio** hay que saber quién paga y cuánto.', ['A ticket costs twenty thousand pesos.', 'Children pay twelve thousand.', 'The museum is free on Sunday.', 'Students pay ten thousand a month.', 'The first visit is free.'], [
            ['«Ticket» es boleta y «costs», cuesta: veinte mil pesos.', [0]],
            ['«Pay» es pagar. «Children» son los niños: pagan doce mil.', [1]],
            ['«Free» es gratis: el museo es gratis el domingo.', [2]],
            ['«Students» son estudiantes y «month», mes: pagan diez mil al mes.', [3]],
            ['«First» quiere decir primero o primera: la primera visita es gratis.', [4]],
            ['Para saber cuánto paga un grupo, busca su nombre y el verbo «pay».', [1]],
          ], 'costs cuesta, pay pagar, free gratis, thousand mil. Busca primero quién paga.'),
          toca('Subraya la oración que dice cuánto pagan los **jugadores**.', [2], ['A uniform costs eighteen thousand.', 'Adults pay fifteen thousand.', 'Players pay nine thousand.', 'The water is free.'],
            'Busca la palabra que significa jugadores.', '«Players» son los jugadores: pagan nueve mil.')],
        ['Paso a paso: ¿dónde está la respuesta?',
          mira('Cada pregunta se responde en **un párrafo**, o en ninguno.', ['The library opens on Monday.', 'Readers are between eight and twelve years old.', 'Guests pay five thousand pesos.'], [
            ['«Library» es biblioteca. Si preguntan cuándo abre, mira días y horas.', [0], { 0: 'cuándo' }],
            ['«Readers» son lectores y «between», entre: aquí está la edad.', [1], { 1: 'edad' }],
            ['«Guests» son invitados. Si preguntan cuánto se paga, busca «pay».', [2], { 2: 'cuánto' }],
            ['Si preguntan dónde queda, busca un lugar. Ningún párrafo lo dice.', [0, 1, 2]],
            ['Entonces la respuesta es que no está: no se inventa.', []],
          ], 'Escoge la palabra clave de la pregunta y búscala; si ningún párrafo responde, no está.'),
          margen('Pon qué pregunta responde cada párrafo.', ['¿cuánto vale?', '¿qué edad?', '¿cuándo es?'], [2, 0, 1],
            ['The painting (pintura) class is on Tuesday.', 'It costs ten thousand pesos.', 'It is for (para) children between six and nine.'],
            'Busca un día, un precio o unas edades.', 'El día responde cuándo, los pesos cuánto y «between» la edad.')],
        ['Errores que quitan puntos',
          mira('Estos son los **tropiezos** más comunes con números, horas y fechas.', [['in Friday', 'on Friday'], ['at March', 'in March'], ['half past nine = 8:30', 'half past nine = 9:30'], ['thirteen = 30', 'thirteen = 13'], ['monday', 'Monday']], [
            ['Con un día va «on», no «in»: «on Friday».', [1], null, [0]],
            ['Con un mes va «in», no «at»: «in March».', [3], null, [2]],
            ['«Half past nine» ya pasó las nueve: son las 9:30.', [5], null, [4]],
            ['«Thirteen» es 13; para treinta se dice «thirty».', [7], null, [6]],
            ['Los días van siempre con mayúscula: «Monday».', [9], null, [8]],
          ], 'On con días, in con meses, past es después, -teen no es -ty y los días llevan mayúscula.'),
          toca('Toca lo que está **bien escrito**.', [1, 3], ['on August', "at five o'clock", 'in Saturday', 'in September'],
            'Mira en cada uno si es un mes, una hora o un día.', 'La hora va con at y el mes con in; un día pide on.')],
      ],
    },
    practica: {
      'Paso a paso: armar un número de dos cifras': ['numero-ingles'],
      'Paso a paso: past y to': ['reloj-ingles'],
      'Paso a paso: ¿día, mes u hora?': ['genero-o-cita'],
      'Paso a paso: elegir on, at, in y from': ['llena-hueco'],
      'Paso a paso: la parte del día': ['linea-vida'],
      'Paso a paso: cuánto cuesta': ['subraya-rasgo'],
      'Paso a paso: ¿dónde está la respuesta?': ['sella-parrafo'],
    },
    cierre: 'Números, reloj, días, meses, on, at e in, partes del día, precios y cómo buscar una respuesta.',
  });

  // ============================================================================================================== 3 · My world
  xpDetalla('icf-en-base-3', {
    antes: [
      ['Desde cero: las cosas que te rodean',
        mira('Empecemos desde cero, con los **nombres** de las cosas que ves cada día.', [['table', 'chair', 'bed'], ['door', 'window', 'wall'], ['clock', 'lamp', 'piano'], ['book', 'ball', 'box']], [
          ['«Table» es mesa, «chair» es silla y «bed», cama.', [0, 1, 2]],
          ['«Door» es puerta, «window» es ventana y «wall», pared.', [3, 4, 5]],
          ['«Clock» es reloj de pared, «lamp» es lámpara y «piano», piano.', [6, 7, 8]],
          ['«Book» es libro, «ball» es balón y «box», caja.', [9, 10, 11]],
          ['«This is a chair» quiere decir esto es una silla.', [1]],
          ['«The» es el o la: «the door» es la puerta.', [3]],
        ], 'table es mesa, chair silla, bed cama, door puerta, window ventana, wall pared y box caja.'),
        mira('Ahora cosas que **llevas** o tienes en casa.', [['bag', 'keys', 'shoes'], ['egg', 'apple', 'umbrella'], ['cat', 'plants', 'desk']], [
          ['«Bag» es bolso o maleta, «keys» son llaves y «shoes», zapatos.', [0, 1, 2]],
          ['«Egg» es huevo y «apple», manzana.', [3, 4]],
          ['«Umbrella», que suena «ambréla», es paraguas o sombrilla.', [5]],
          ['«Cat» es gato y «plants» son plantas.', [6, 7]],
          ['«Desk» es escritorio o pupitre: una mesa para estudiar.', [8]],
        ], 'bag es bolso, keys llaves, shoes zapatos, egg huevo, umbrella paraguas y desk escritorio.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['cama', 'pared', 'silla', 'ventana'], [3, 0, 1, 2], ['window', 'bed', 'wall', 'chair'],
          'Dos son para descansar el cuerpo y dos son partes de un cuarto.', 'Window ventana, bed cama, wall pared y chair silla.')],
      ['Desde cero: la familia',
        mira('«Family» es **familia**. Cada persona tiene su palabra.', [['mother', 'father', 'parents'], ['sister', 'brother', 'little'], ['grandmother', 'grandfather', 'uncle'], ['live', 'with', 'people']], [
          ['«Mother» es mamá, «father» es papá y «parents», los dos juntos.', [0, 1, 2]],
          ['«Sister» es hermana y «brother», hermano.', [3, 4]],
          ['«Little» es pequeño: «my little brother», mi hermanito.', [5, 4]],
          ['«Grandmother» es abuela y «grandfather», abuelo.', [6, 7]],
          ['«Uncle», que suena «ánkol», es tío. La tía es «aunt».', [8]],
          ['«I live with my uncle» es: vivo con mi tío.', [9, 10, 8]],
          ['«People» quiere decir personas: en una casa viven varias.', [11]],
        ], 'mother, father, parents, sister, brother, grandmother, grandfather, uncle; live vivir y with con.'),
        toca('Toca las palabras que nombran a una **mujer**.', [1, 3], ['grandfather', 'sister', 'uncle', 'grandmother'],
          'Piensa quién es cada persona en una familia.', 'Sister es hermana y grandmother, abuela.')],
    ],
    luego: {
      'Desde cero: tu gente y tu casa': [
        ['Paso a paso: dentro de la casa',
          mDib(casa, '«House» es **casa**. Cada cuarto, o «room», tiene su nombre.', { c: -1, r: '' }, [
            ['«Bedroom» es la habitación: el cuarto donde está la cama.', { c: 0, r: 'habitación' }],
            ['«Bathroom» es el baño, donde te bañas.', { c: 1, r: 'baño' }],
            ['«Living room» es la sala, donde la familia se sienta a charlar.', { c: 2, r: 'sala' }],
            ['«Kitchen» es la cocina. Ahí se prepara la «food», la comida.', { c: 3, r: 'cocina' }],
            ['«Garden» es el jardín, con «flowers», flores, y un «tree», árbol.', { c: 4, r: 'jardín' }],
            ['«Garage» es el garaje, donde se guarda el carro.', { c: 5, r: 'garaje' }],
          ], 'bedroom habitación, bathroom baño, living room sala, kitchen cocina, garden jardín.', 196),
          hDib(casa, 'Mueve la luz hasta el cuarto donde se **cocina**.', { c: 0, r: '' }, { c: 3 },
            [{ k: 'c', min: 0, max: 5, paso: 1, et: 'cuarto' }], 240, 'Recuerda el nombre del cuarto de la comida.', 'La comida se prepara en la «kitchen».'),
          margen('Pon al margen qué parte de la casa es.', ['sala', 'jardín', 'habitación'], [2, 0, 1], ['bedroom', 'living room', 'garden'],
            'Una tiene cama, otra sillones y otra flores.', 'Bedroom habitación, living room sala y garden jardín.')],
        ['Paso a paso: en la calle',
          mira('Fuera de la casa está la «street», la **calle**, con sus lugares.', [['street', 'near', 'opposite'], ['bakery', 'drugstore'], ['park', 'school', 'hospital'], ['bank', 'market', 'cinema', 'library']], [
            ['«Bakery» es panadería: allí venden «bread», que es pan.', [3]],
            ['«Drugstore» es droguería: allí venden «medicine», o sea remedios.', [4]],
            ['«Park» es parque, «school» es colegio y «hospital», hospital.', [5, 6, 7]],
            ['«Bank» es banco, «market» es mercado y «cinema», cine.', [8, 9, 10]],
            ['«Library» es biblioteca. No es una librería.', [11]],
            ['«Near» es cerca y «opposite», enfrente: «opposite the bank».', [1, 2]],
            ['En una tienda uno compra, que en inglés es «buy»: «buy bread».', [3]],
          ], 'bakery panadería, drugstore droguería, library biblioteca, near cerca y opposite enfrente.'),
          margen('Pon al margen qué quiere decir cada palabra.', ['biblioteca', 'panadería', 'enfrente', 'droguería'], [3, 2, 0, 1], ['drugstore', 'opposite', 'library', 'bakery'],
            'Dos son tiendas, una es un lugar de libros y otra dice dónde.', 'Drugstore droguería, opposite enfrente, library biblioteca y bakery panadería.')],
        ['Paso a paso: ¿familia, casa o calle?',
          mira('Para ordenar una palabra, hazte **tres preguntas** en este orden.', ['grandfather', 'living room', 'bank', 'brother', 'garage', 'cinema'], [
            ['¿Es una persona de tu hogar? Abuelo: va en familia.', [0], { 0: 'familia' }],
            ['¿Es una parte de la casa? La sala: va en casa.', [1], { 1: 'casa' }],
            ['¿Es un lugar de afuera? El banco: va en calle.', [2], { 2: 'calle' }],
            ['«Brother» es hermano: una persona, así que es familia.', [3], { 3: 'familia' }],
            ['«Garage» es el garaje: un espacio de la casa.', [4], { 4: 'casa' }],
            ['«Cinema» es el cine: un lugar de la calle.', [5], { 5: 'calle' }],
          ], 'Persona: familia. Cuarto o espacio del hogar: casa. Tienda o lugar de afuera: calle.'),
          margen('¿A qué grupo va cada palabra?', ['calle', 'casa', 'familia'], [0, 2, 1], ['market', 'uncle', 'garden'],
            'Primero piensa qué quiere decir cada una.', 'Market es de la calle, uncle de la familia y garden de la casa.')],
        ['Paso a paso: él, ella y ellos',
          mira('Un **pronombre** reemplaza a algo ya nombrado: «he» él, «she» ella, «they» ellos.', [['My uncle is a driver.', 'He is in his car.'], ['My aunt is a nurse.', 'She is very happy.'], ['The keys are old.', 'They are in my bag.'], ['cook', 'restaurant', 'ill', 'go', 'when']], [
            ['Mi tío es conductor. «He» es él: señala a mi tío.', [0, 1], { 0: 'he: uncle' }],
            ['«Nurse» es enfermera. «She» señala a mi tía, la única mujer.', [2, 3], { 1: 'she: aunt' }],
            ['«The keys» son las llaves, varias cosas: por eso «they».', [4, 5], { 2: 'they: keys' }],
            ['«Cook» es cocinero. Como verbo, «to cook» es cocinar.', [6]],
            ['«Restaurant» es restaurante y «ill», que suena «il», enfermo.', [7, 8]],
            ['«Go» quiere decir ir y «when», cuando.', [9, 10]],
          ], 'He señala a un hombre, she a una mujer y they a varias personas o cosas.'),
          margen('«My grandfather is at home. The books are new. My sister is little.» ¿A quién señala cada pronombre?', ['sister', 'grandfather', 'books'], [2, 1, 0], ['they', 'he', 'she'],
            'Uno pide varios, otro un hombre y otro una mujer.', 'They son los libros, he es el abuelo y she, la hermana.')],
      ],
      'A, an y el plural': [
        ['Paso a paso: uno o varios',
          mira('«Singular» es **uno** y «plural», **varios**. En inglés se nota en la palabra.', [['a bank', 'an egg'], ['a nurse', 'an engineer'], ['two beds', 'three boxes'], ['one child', 'two children'], ['any']], [
            ['«A» y «an» quieren decir un o una: van solo con uno.', [0, 1]],
            ['Antes de un sonido de vocal va «an»; antes de consonante, «a».', [1, 0]],
            ['Con oficios igual: «a nurse» y «an engineer», un ingeniero.', [2, 3]],
            ['Si son varios se añade «s» y se quita la «a».', [4]],
            ['«Box» termina en «x» y recibe «es»: «three boxes».', [5]],
            ['Unas pocas cambian: «child», niño, en plural es «children».', [6, 7]],
            ['«Any» quiere decir ningún cuando se niega: pronto lo verás.', [8]],
          ], 'A y an solo para uno; an antes de sonido de vocal; plural con -s o -es.'),
          xpHaz('fichas', 'Pon cada palabra en su lugar. «Orange» quiere decir naranja.', { slots: [{ x: 60, y: 46, w: 100, et: 'a …' }, { x: 170, y: 46, w: 100, et: 'an …' }, { x: 280, y: 46, w: 100, et: 'two …' }], fichas: ['shoes', 'cinema', 'orange'], meta: ['cinema', 'orange', 'shoes'], alto: 96, pista: 'Mira cuál está en plural y cuál empieza con vocal.' },
            '«A cinema», «an orange» y «two shoes».')],
      ],
      'There is, there are': [
        ['Paso a paso: contar lo que hay',
          mira('Para decir que **hay** algo, primero cuenta: ¿es uno o son varios?', [['There is', 'a ball.'], ['There are', 'four chairs.'], ['There is', 'an apple.'], ["There aren't", 'any shoes.'], ["There isn't", 'a clock.']], [
            ['Un balón es uno solo: «There is a ball», hay un balón.', [0, 1]],
            ['Cuatro sillas son varias: se dice «There are four chairs».', [2, 3]],
            ['Una manzana es una: «There is», y «an» porque suena a vocal.', [4, 5]],
            ['«There aren\'t any shoes» quiere decir no hay ningún zapato.', [6, 7]],
            ['«Any» acompaña a lo que está en plural cuando se niega.', [7]],
            ['«There isn\'t a clock» es: no hay reloj.', [8, 9]],
          ], 'Uno: there is. Varios: there are. No hay: there isn\'t, o there aren\'t any.'),
          margen('Completa cada oración. La última dice que no hay.', ["There isn't", 'There are', 'There is'], [1, 2, 0],
            ['___ two cats.', '___ a bed.', '___ a television. (no hay televisor)'], 'Cuenta las cosas y mira si se niega.', 'Dos gatos: there are; una cama: there is; sin televisor: there isn\'t.')],
      ],
      'Dónde está': [
        ['Paso a paso: dónde queda cada cosa',
          mDib(balon, '«Where is the ball?» pregunta **dónde está** el balón. Responde una palabra de lugar.', { p: 0, r: '' }, [
            ['«On» es encima y tocando: el balón está sobre el «car», el carro.', { p: 0, r: 'on the car' }],
            ['«Under» es debajo: ahora está bajo el carro.', { p: 1, r: 'under the car' }],
            ['«Next to» son dos palabras y quieren decir al lado de.', { p: 2, r: 'next to the car' }],
            ['«In» es dentro: el balón está en la caja.', { p: 3, r: 'in the box' }],
            ['«Where» es dónde. Mira siempre la palabra que va antes del lugar.', { p: 0, r: 'Where is the ball?' }],
          ], 'On encima, under debajo, next to al lado e in dentro.', 196),
          margen('Pon al margen dónde está cada cosa.', ['debajo de la silla', 'encima de la cama', 'dentro de la maleta', 'al lado de la puerta'], [2, 3, 0, 1],
            ['in the bag', 'next to the door', 'under the chair', 'on the bed'], 'Mira la primera palabra o las dos primeras de cada línea.', 'In dentro, next to al lado, under debajo y on encima.')],
        ['Paso a paso: completar oraciones de una casa',
          mira('Para llenar un hueco, mira **lo que viene** antes y después.', ['___ three beds.', '___ a big window.', 'My aunt is ___ doctor.', 'The keys are ___ the table.', ['small', 'sleeps']], [
            ['Después dice tres camas. Son varias: va «There are».', [0], { 0: 'There are' }],
            ['Aquí hay una sola ventana: va «There is».', [1], { 1: 'There is' }],
            ['«Big» quiere decir grande y «small», pequeño.', [1, 4]],
            ['Antes de un oficio, cuando es una persona, va «a».', [2], { 2: 'a' }],
            ['Las llaves están encima de la mesa: va «on».', [3], { 3: 'on' }],
            ['«Sleeps» es duerme: «The cat sleeps», el gato duerme.', [5]],
          ], 'Varias: there are. Una: there is. Antes del oficio: a. Encima: on.'),
          margen('Escoge lo que le falta a cada oración.', ['under', 'There is', 'There are'], [2, 1, 0],
            ['___ five plants in the garden.', '___ a lamp on my desk.', 'The bag is ___ the desk. (debajo)'],
            'Cuenta las cosas; en la última te dicen el lugar.', 'Cinco plantas: there are; una lámpara: there is; debajo: under.')],
        ['Paso a paso: comprobar dónde está',
          mira('Para saber si una frase es **falsa**, busca el mismo objeto en el texto y compara.', ['In the living room there is a sofa (sofá).', 'The cat is on the sofa.', 'The ball is under the piano.', 'The keys are next to the lamp.'], [
            ['Alguien dice «The ball is on the piano». Busca «ball».', [2]],
            ['El texto dice «under», debajo: la frase es falsa.', [2], { 2: 'no es «on»' }],
            ['Otra frase: «The cat is under the sofa». El texto dice «on».', [1], { 1: 'es «on»' }],
            ['Otra: «The keys are in the lamp». Están al lado, no dentro.', [3], { 3: 'es «next to»' }],
            ['Método: halla el objeto y compara solo la palabra de lugar.', [1, 2, 3]],
          ], 'Busca el mismo objeto y compara la palabra de lugar: si cambia, la frase es falsa.'),
          toca('Es falso que «The book is under the chair». Toca la oración que lo demuestra.', [1], ['The chair is new.', 'The book is on the chair.', 'The bag is under the chair.'],
            'Busca la oración que habla del libro.', 'El libro está encima de la silla, no debajo.')],
      ],
      'Más difícil: oficios y lugares': [
        ['Paso a paso: lo dice, se deduce o no aparece',
          mira('Una idea puede estar **escrita**, salir de **pensar** con las pistas o **no aparecer**.', [['My aunt is a teacher.', 'She works at a school near our house.'], 'The school is near our house.', 'My aunt works with students.', 'The school is big.', ['sell', 'cake']], [
            ['«Works» es trabaja: mi tía es profesora en un colegio cercano.', [0, 1], { 0: 'texto' }],
            ['El colegio está cerca de la casa: está escrito. Lo dice.', [2], { 1: 'lo dice' }],
            ['¿Trabaja con estudiantes? El texto no lo escribe así.', [3]],
            ['Pero es profesora en un colegio: se deduce que trabaja con estudiantes.', [0, 3], { 2: 'se deduce' }],
            ['Del tamaño del colegio nadie habla: no aparece.', [4], { 3: 'no aparece' }],
            ['Dos palabras que sirven aquí: «sell» es vender y «cake», torta.', [5, 6]],
          ], 'Lo dice: está escrito. Se deduce: sale de las pistas. No aparece: no se habla de eso.'),
          margen('«There is a bakery opposite our house.» Pon qué pasa con cada frase.', ['no aparece', 'lo dice', 'se deduce'], [2, 0, 1],
            ['Our house is near a bakery.', 'The bread is cheap. (barato)', 'The bakery is opposite our house.'],
            'Una repite el texto, otra sale de pensarlo y de otra no se habla.', 'Si está enfrente, está cerca; del precio no se dice nada; lo otro está escrito.')],
        ['Paso a paso: mirar solo el comienzo',
          mira('La primera oración de un párrafo suele **anunciar** de qué trata.', ['My name is Rosa.', 'In my house there are two floors.', 'My uncle has a job: he is a driver.', 'Our neighbourhood is quiet.', ['what', 'nice']], [
            ['«Name» es nombre: el primer párrafo presenta a quien escribe.', [0], { 0: 'quién' }],
            ['«Floors» son pisos: el segundo habla de la casa por dentro.', [1], { 1: 'la casa' }],
            ['«Job» es oficio: la pregunta por el trabajo del tío va al tercero.', [2], { 2: 'un oficio' }],
            ['«Neighbourhood» es barrio: allí estarían las tiendas y la calle.', [3], { 3: 'el barrio' }],
            ['«What» es qué o cuál, y «nice», agradable o bonito.', [4, 5]],
            ['«Is there…?» pregunta si hay algo: piensa en qué párrafo cabría.', [1, 3]],
          ], 'Mira la palabra principal de la pregunta y busca el comienzo que promete ese tema.'),
          margen('¿Qué pregunta buscarías en cada comienzo?', ['Is there a market?', 'What is your name?', 'Is there a bathroom?'], [2, 0, 1],
            ['In our house there are four rooms.', 'Near us there are many shops. (cerca hay muchas tiendas)', 'Hi! I am a new student.'],
            'Un comienzo habla de la casa, otro de afuera y otro de quien escribe.', 'El baño es de la casa, el mercado está afuera y el nombre, en la presentación.')],
        ['Errores que quitan puntos',
          mira('Mira los **errores** más comunes: se tacha lo malo y queda lo bueno.', [['a apple', 'an apple'], ['two chair', 'two chairs'], ['There is two beds.', 'There are two beds.'], ['on the box (dentro)', 'in the box'], ['a keys', 'keys']], [
            ['Antes de un sonido de vocal va «an»: «an apple».', [1], null, [0]],
            ['Si son dos, la palabra lleva «s»: «two chairs».', [3], null, [2]],
            ['Con dos camas se usa «There are», no «There is».', [5], null, [4]],
            ['Para decir dentro se usa «in»; «on» sería encima.', [7], null, [6]],
            ['«A» nunca acompaña a un plural: «keys», sin «a».', [9], null, [8]],
          ], 'An antes de vocal, -s en plural, there are para varios, in para dentro y sin a en plural.'),
          toca('Toca las que están **bien escritas**.', [0, 2], ['an umbrella', 'a eggs', 'There are three cats.', 'two table'],
            'Revisa si es uno o son varios, y la primera letra.', '«An umbrella» y «There are three cats» están bien.')],
      ],
    },
    practica: {
      'Paso a paso: ¿familia, casa o calle?': ['genero-o-cita'],
      'Paso a paso: él, ella y ellos': ['tira-referente'],
      'Paso a paso: dónde queda cada cosa': ['pon-gato'],
      'Paso a paso: completar oraciones de una casa': ['llena-hueco'],
      'Paso a paso: comprobar dónde está': ['descarta-prueba'],
      'Paso a paso: lo dice, se deduce o no aparece': ['dice-deduce'],
      'Paso a paso: mirar solo el comienzo': ['donde-mirar'],
    },
    cierre: 'Cosas, familia, casa y calle; a, an y plural; there is y there are; el lugar y cómo leer sobre tu mundo.',
  });

  // ================================================================================================== 4 · Do it, don't do it
  const PROHIBIDOS = cartel(['NO SMOKING', 'NO JUMPING', 'NO SWIMMING', 'NO EATING']);
  const COMPLETOS = cartel(['WASH YOUR HANDS', 'YOU CAN SIT HERE', 'PLAYERS MUST COME EARLY', 'NO EATING']);
  xpDetalla('icf-en-base-4', {
    antes: [
      ['Desde cero: las primeras acciones',
        mira('«Sign» es **letrero** o señal. Casi siempre pide hacer o no hacer una acción.', [['sit', 'stand'], ['open', 'close'], ['read', 'listen'], ['wait', 'stop']], [
          ['Las acciones son verbos. «Sit down» es sentarse y «stand up», pararse.', [0, 1]],
          ['«Open» es abrir y «close», cerrar.', [2, 3]],
          ['«Read», que suena «rid», es leer, y «listen», escuchar.', [4, 5]],
          ['«Wait» es esperar y «stop», detenerse.', [6, 7]],
          ['Se usan con cosas: «door» puerta, «window» ventana y «box» caja.', [2, 3]],
        ], 'sit es sentarse, open abrir, close cerrar, read leer, listen escuchar y wait esperar.'),
        margen('Pon al margen qué quiere decir cada verbo.', ['cerrar', 'esperar', 'leer', 'abrir'], [3, 2, 0, 1], ['open', 'read', 'close', 'wait'],
          'Dos son contrarios entre sí: los de una puerta.', 'Open abrir, read leer, close cerrar y wait esperar.')],
      ['Desde cero: moverse y cuidarse',
        mira('Más **verbos** que aparecen en las reglas de un lugar.', [['run', 'walk', 'jump'], ['push', 'touch', 'shout'], ['wash', 'eat', 'talk'], ['swim', 'pay', 'smoke']], [
          ['«Run» es correr, «walk» es caminar y «jump», saltar.', [0, 1, 2]],
          ['«Push» es empujar, «touch» es tocar y «shout», gritar.', [3, 4, 5]],
          ['«Wash» es lavar, «eat» es comer y «talk», hablar.', [6, 7, 8]],
          ['«Swim» es nadar, «pay» es pagar y «smoke», fumar.', [9, 10, 11]],
          ['«Hands» son las manos: «wash your hands», lava tus manos.', [6]],
          ['«Slowly» es despacio: «walk slowly», camina despacio.', [1]],
        ], 'run es correr, walk caminar, jump saltar, push empujar, shout gritar, swim nadar y smoke fumar.'),
        toca('Toca las acciones que te llevan **de un lado a otro con los pies**.', [0, 2], ['walk', 'talk', 'run', 'wash'],
          'Piensa en cuáles se hacen para desplazarse.', 'Walk es caminar y run, correr.')],
      ['Desde cero: traer, usar y dejar',
        mira('Estos **verbos** hablan de lo que llevas contigo y de cómo comportarte.', [['take', 'bring', 'leave'], ['wear', 'ask', 'come'], ['park', 'turn off', 'return'], ['shoes', 'map', 'phone']], [
          ['«Take» es tomar o llevar, «bring» es traer y «leave», dejar.', [0, 1, 2]],
          ['«Wear» es usar puesto: «wear a uniform», usa uniforme.', [3]],
          ['«Ask» es preguntar o pedir y «come», venir.', [4, 5]],
          ['Como verbo, «park» es parquear, y «turn off», apagar.', [6, 7]],
          ['«Return» es devolver: lo prestado vuelve a su dueño.', [8]],
          ['«Shoes» son zapatos, «map» es mapa y «phone», celular.', [9, 10, 11]],
        ], 'take es llevar, bring traer, leave dejar, wear usar puesto, ask preguntar y turn off apagar.'),
        mira('Unas palabras más que aparecen en **reglas** y letreros.', [['play', 'dance'], ['helmet', 'photo'], ['on time', 'now'], ['bus stop', 'stadium']], [
          ['«Play» es jugar y también tocar un instrumento; «dance», bailar.', [0, 1]],
          ['«Helmet» es casco y «photo», foto.', [2, 3]],
          ['«On time» quiere decir a tiempo y «now», ahora.', [4, 5]],
          ['«Bus stop» es paradero de bus y «stadium», estadio.', [6, 7]],
        ], 'play es jugar o tocar, helmet casco, on time a tiempo y bus stop paradero.'),
        margen('Pon al margen qué quiere decir cada verbo.', ['apagar', 'dejar', 'traer', 'usar puesto'], [2, 3, 0, 1], ['bring', 'wear', 'turn off', 'leave'],
          'Uno se hace con la ropa y otro con un aparato.', 'Bring traer, wear usar puesto, turn off apagar y leave dejar.')],
    ],
    luego: {
      'Desde cero: poder y deber': [
        ['Paso a paso: las cosas de una piscina',
          mira('Una **piscina** tiene sus propias reglas. Primero, sus palabras.', [['pool', 'shower', 'floor'], ['towel', 'cap', 'hair'], ['bottle', 'glass', 'plastic bag'], ['pets', 'food', 'lifeguard'], ['children', 'adult', 'wet']], [
            ['«Swimming pool», o «pool», es piscina; «shower», ducha; «floor», piso.', [0, 1, 2]],
            ['«Towel» es toalla, «cap» es gorro y «hair», cabello.', [3, 4, 5]],
            ['«Bottle» es botella, «glass» es vidrio y «plastic bag», bolsa plástica.', [6, 7, 8]],
            ['«Pets» son mascotas, «food» es comida y «lifeguard», salvavidas.', [9, 10, 11]],
            ['«Children» son niños, «adult» es adulto y «wet», mojado.', [12, 13, 14]],
            ['En inglés la ducha se «toma»: se usa el verbo «take».', [1]],
            ['«Tied back» es recogido: así se dice del cabello amarrado atrás.', [5]],
          ], 'pool es piscina, shower ducha, towel toalla, cap gorro, pets mascotas y lifeguard salvavidas.'),
          margen('Pon al margen qué quiere decir cada palabra.', ['salvavidas', 'mascotas', 'toalla', 'vidrio'], [3, 2, 0, 1], ['glass', 'towel', 'lifeguard', 'pets'],
            'Una es una persona, otra un material, otra animales y otra sirve para secarse.', 'Glass vidrio, towel toalla, lifeguard salvavidas y pets mascotas.')],
      ],
      "Don't: prohibido": [
        ['Paso a paso: ¿hazlo o no lo hagas?',
          mira('Para decidirlo basta mirar **cómo empieza** el aviso.', ['Close your eyes.', "Don't close your eyes.", 'Please sit here.', "Don't sit here.", 'Bring your bag.'], [
            ['«Close your eyes», cierra los ojos: empieza con el verbo, hazlo.', [0], { 0: 'hazlo' }],
            ['Con «Don\'t» delante, la misma frase pide no hacerlo.', [1], { 1: 'no' }],
            ['«Don\'t» es «do not» junto y suena «dóunt».', [1]],
            ['«Please» es por favor: «Please sit here» sigue pidiendo hacerlo.', [2], { 2: 'hazlo' }],
            ['«Don\'t sit here» prohíbe sentarse en ese sitio.', [3], { 3: 'no' }],
            ['«Bring your bag», trae tu maleta: sin «Don\'t», es hazlo.', [4], { 4: 'hazlo' }],
          ], 'Si empieza con el verbo, hazlo. Si empieza con Don\'t, no lo hagas.'),
          toca('Toca los avisos que piden **hacer** algo.', [1, 3], ["Don't eat here.", 'Walk, please.', "Don't touch the box.", 'Read the rules. (reglas)'],
            'Mira la primera palabra de cada aviso.', 'Los que empiezan con el verbo piden hacerlo: walk y read.')],
      ],
      "Must y mustn't": [
        ['Paso a paso: cuatro clases de frase',
          mira('Cada frase hace una cosa: **manda**, **prohíbe**, **permite** o **informa**.', ['Dry your hands.', "You can't eat here.", 'You can sit on the grass.', 'The door is open.'], [
            ['Orden: empieza con el verbo. «Dry your hands», sécate las manos.', [0], { 0: 'orden' }],
            ['Prohibición: dice que no, con «can\'t», «mustn\'t» o «Don\'t».', [1], { 1: 'prohibición' }],
            ['Permiso: lleva «can» sin «not». «Grass» es el pasto.', [2], { 2: 'permiso' }],
            ['Información: cuenta cómo está algo y no pide nada.', [3], { 3: 'información' }],
            ['Pregúntate: ¿me manda, me frena, me deja o solo me cuenta?', [0, 1, 2, 3]],
          ], 'Verbo: orden. Can\'t: prohibición. Can: permiso. Solo describe: información.'),
          margen('¿Qué hace cada frase?', ['permiso', 'información', 'orden', 'prohibición'], [3, 2, 1, 0],
            ["You can't swim today.", 'Pay here.', 'The shop is closed.', 'You can use this chair. (usar)'],
            'Busca «can», «can\'t» o un verbo al comienzo.', 'No poder prohíbe, el verbo manda, describir informa y can permite.')],
      ],
      'Más difícil: letreros sin verbo': [
        ['Paso a paso: No y una acción',
          mDib(PROHIBIDOS, 'Muchos letreros juntan **No** con un verbo que termina en **-ing**.', { i: 0, r: '' }, [
            ['«No smoking» prohíbe fumar. Suena «nóu smóukin».', { i: 0, r: 'no fumar' }],
            ['«Smoke» pierde su «e» final y recibe «ing».', { i: 0, r: 'smoke: smoking' }],
            ['«No jumping» es no saltar: «jump» más «ing».', { i: 1, r: 'no saltar' }],
            ['«No swimming» es no nadar: la «m» se repite antes de «ing».', { i: 2, r: 'no nadar' }],
            ['«No eating» es no comer. La acción es la misma, ahora prohibida.', { i: 3, r: 'no comer' }],
          ], '«No» seguido de un verbo con -ing prohíbe esa acción.', 196),
          margen('Pon al margen qué prohíbe cada letrero.', ['no tocar', 'no hablar', 'no gritar'], [2, 0, 1], ['NO SHOUTING', 'NO TOUCHING', 'NO TALKING'],
            'Quita «ing» y reconoce el verbo.', 'Shouting es gritar, touching tocar y talking hablar.')],
        ['Paso a paso: leer un letrero completo',
          mDib(COMPLETOS, 'En un letrero, busca primero la **palabra que manda** y después el resto.', { i: 0, r: '' }, [
            ['«Wash your hands» empieza con un verbo: lávate las manos.', { i: 0, r: 'una orden' }],
            ['«You can sit here»: «can» permite, puedes sentarte aquí.', { i: 1, r: 'un permiso' }],
            ['«Players» son los jugadores y «early» es temprano.', { i: 2, r: 'quién y cuándo' }],
            ['«Must» obliga: los jugadores deben llegar temprano.', { i: 2, r: 'una obligación' }],
            ['«No eating»: el «No» prohíbe comer.', { i: 3, r: 'una prohibición' }],
            ['Palabras que mandan: un verbo, «can», «must», «No» o «Don\'t».', { i: 3, r: 'mira quién manda' }],
          ], 'Halla la palabra que manda (verbo, can, must, No) y luego traduce quién y qué.', 196),
          margen('Pon en cada letrero lo que quiere decir.', ['Puedes traer comida', 'Los visitantes deben esperar', 'Cierra la puerta', 'No empujes'], [3, 2, 0, 1],
            ['NO PUSHING', 'CLOSE THE DOOR', 'YOU CAN BRING FOOD', 'VISITORS MUST WAIT'], 'Empieza por la palabra que manda en cada uno.',
            'No prohíbe, el verbo ordena, can permite y must obliga.')],
        ['Paso a paso: completar una regla',
          mira('Para llenar el hueco, decide primero si la regla **permite**, **prohíbe** u **obliga**.', ['You ___ use this table. (se permite)', 'You ___ smoke here. (no se permite)', 'The door ___ be closed. (obligatorio)', '___ shout. (se prohíbe)'], [
            ['Si se permite, va «can»: puedes usar esta mesa.', [0], { 0: 'can' }],
            ['Si no se permite, va «can\'t»: aquí no puedes fumar.', [1], { 1: "can't" }],
            ['Si es obligatorio, va «must»: la puerta debe estar cerrada.', [2], { 2: 'must' }],
            ['Después de «must», «be» va así, sin cambiar: significa ser o estar.', [2]],
            ['Si se prohíbe y falta el comienzo, va «Don\'t»: no grites.', [3], { 3: "Don't" }],
          ], 'Permite: can. No permite: can\'t. Obliga: must. Prohibición al comienzo: Don\'t.'),
          margen('Escoge la palabra que le falta a cada regla.', ['can', "Don't", 'must', "can't"], [1, 2, 3, 0],
            ['___ push the chair. (se prohíbe)', 'Players ___ wear a uniform. (obligatorio)', 'You ___ eat in the library. (no se permite)', 'You ___ take this book. (se permite)'],
            'Lee primero lo que va entre paréntesis.', "Prohibir al comienzo: Don't; obligar: must; no poder: can't; permitir: can.")],
        ['Paso a paso: encontrar el permiso',
          mira('Si piden lo que **sí** se puede, busca «can» sin «not» ni «n\'t».', ['There are rules at the library.', "You can't eat at the tables.", 'You can use the computers.', 'Visitors must speak quietly.'], [
            ['«Rules» son reglas: la primera solo anuncia que las hay.', [0]],
            ['«Can\'t eat» es no puedes comer: no es un permiso.', [1], { 1: 'no' }],
            ['«Can use» es puedes usar los «computers», computadores: es un permiso.', [2], { 2: 'sí' }],
            ['«Speak quietly» es hablar en voz baja; con «must», es obligación.', [3], { 3: 'deber' }],
            ['«Can» y «can\'t» se parecen mucho: mira bien el final.', [1, 2]],
          ], 'El permiso lleva can sin n\'t; con n\'t es prohibición y con must, obligación.'),
          toca('Subraya lo que **sí** puedes hacer en este cine.', [2], ["You can't talk now.", 'You must turn off your phone.', 'You can eat popcorn. (crispetas)'],
            'Descarta la que niega y la que obliga.', 'La frase «You can eat popcorn» da permiso.')],
        ['Paso a paso: ¿en qué parte está la regla?',
          mira('En un texto largo, cada regla vive en **un párrafo**. Búscala por su palabra clave.', ['First, wash your hands before you eat.', "Don't touch the animals or other people's food.", "Children under six need an adult: hold hands.", 'The farm closes at five.'], [
            ['«Before» es antes de: lávate las manos antes de comer.', [0]],
            ['También verás «first», que quiere decir primero.', [0]],
            ['No toques los animales. «Other» quiere decir otro: «other people».', [1]],
            ['«Under six» son menores de seis, «need» es necesitar y «hold», tomar.', [2]],
            ['«Farm» es finca y «closes», cierra: cierra a las cinco.', [3]],
            ['Si ninguna oración habla de una regla, esa regla no está en el texto.', [0, 1, 2, 3]],
          ], 'Busca la palabra clave de la regla en cada párrafo; si no aparece, no está en el texto.'),
          margen('¿De qué habla cada párrafo?', ['la comida', 'el mapa', 'los zapatos'], [1, 2, 0],
            ['Read the map before you walk.', 'Leave your shoes at the door.', "Don't give (dar) food to the animals."],
            'Busca en cada oración una cosa que conozcas.', '«Map» es mapa, «shoes» zapatos y «food», comida.')],
        ['Paso a paso: lo dice, se deduce o no aparece',
          mira('Separa lo que está **escrito**, lo que **se deduce** y lo que **no aparece**.', [['The bakery is closed on Sunday.', 'It opens on Monday.'], 'The bakery is closed on Sunday.', "You can't buy bread there on Sunday.", 'The bread is very good.', ['there', 'dangerous', 'cold', 'red']], [
            ['Lee el texto: la panadería cierra el domingo y abre el lunes.', [0, 1], { 0: 'texto' }],
            ['Si la frase repite lo escrito, el texto la dice.', [2], { 1: 'lo dice' }],
            ['«No puedes comprar pan allí el domingo»: eso no está escrito.', [3]],
            ['Pero sale de que está cerrada: entonces se deduce.', [0, 3], { 2: 'se deduce' }],
            ['Nadie habla de si el pan es bueno: no aparece.', [4], { 3: 'no aparece' }],
            ['«There» es allí, «dangerous» peligroso, «cold» frío y «red», rojo.', [5, 6, 7, 8]],
          ], 'Escrito: lo dice. Sale de una pista: se deduce. Nadie habla de eso: no aparece.'),
          margen('«The park is closed today because (porque) there is a storm (tormenta).» Pon qué pasa con cada frase.', ['no aparece', 'lo dice', 'se deduce'], [2, 0, 1],
            ["You can't play there today.", 'The park has a lake. (lago)', 'The park is closed today.'],
            'Una repite el texto y otra sale de pensar qué pasa si está cerrado.', 'Cerrado significa que no se puede jugar; del lago no se habla; lo otro está escrito.')],
        ['Errores que quitan puntos',
          mira('Mira los **errores** más comunes en las reglas.', [["Don't to run.", "Don't run."], ['You can to sit.', 'You can sit.'], ['No smoke.', 'No smoking.'], ['can: no puedes', "can't: no puedes"], ['You must to pay.', 'You must pay.']], [
            ['Después de «Don\'t» el verbo va solo, sin «to».', [1], null, [0]],
            ['Lo mismo después de «can»: «You can sit».', [3], null, [2]],
            ['En un letrero con «No», el verbo lleva «ing».', [5], null, [4]],
            ['«Can» es puedes; para no puedes se dice «can\'t».', [7], null, [6]],
            ['«Must» tampoco lleva «to»: se dice «You must pay».', [9], null, [8]],
          ], "Don't, can y must van con el verbo solo; con No, el verbo lleva -ing."),
          toca('Toca las reglas que están **bien escritas**.', [0, 2], ["You mustn't shout.", "Don't to eat.", 'No parking.', 'You can to wait.'],
            'Fíjate si sobra la palabra «to».', "«You mustn't shout» y «No parking» están bien.")],
      ],
    },
    practica: {
      'Paso a paso: ¿hazlo o no lo hagas?': ['genero-o-cita'],
      'Paso a paso: cuatro clases de frase': ['pinta-tipos'],
      'Paso a paso: leer un letrero completo': ['portadas'],
      'Paso a paso: completar una regla': ['llena-hueco'],
      'Paso a paso: encontrar el permiso': ['subraya-rasgo'],
      'Paso a paso: ¿en qué parte está la regla?': ['sella-parrafo'],
      'Paso a paso: lo dice, se deduce o no aparece': ['dice-deduce'],
    },
    cierre: "Verbos, órdenes, don't, can, must, letreros con No y cómo leer las reglas de un lugar.",
  });
}
;
//#archivo js/explora-det-icf-en-dialogos.js
// Lecciones muy detalladas del mundo «icf-en-dialogos» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien casi no sabe inglés: primero las palabras de cada historia, luego cómo se contesta en cada situación, en español y con
// la frase inglesa a la vista; los ejercicios van intercalados (`practica`) con ejemplos distintos de los suyos.
{
  // ------------------------------------------------------------------------------------------------ ayudas de la hoja
  const filas = ps => ps.map(p => [].concat(p));
  // momento: [lo que dice, trozos encendidos, notas al margen { párrafo: rótulo }, trozos tachados]
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: filas(paras) },
    momentos.map(([dice, luz = [], nota, tacha]) => [dice, { luz, ...(nota ? { nota } : {}), ...(tacha ? { tacha } : {}) }]), idea);
  const margen = (texto, rotulos, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras: filas(paras), pista }, idea);
  const toca = (texto, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', meta, paras: filas(paras), pista }, idea);

  // ============================================================================================================ 1 · Everyday replies
  xpDetalla('icf-en-dialogos-1', {
    antes: [
      ['Desde cero: saludar y pedir paso',
        mira('Empecemos desde cero. Una **conversación** es un ir y venir: alguien dice algo y otro **contesta**.', [['Hello!', 'Good morning!'], ['How are you?'], ['Fine, thanks.', 'Not very well.'], ['Excuse me.', 'Don’t worry.'], ['Of course.', 'Thank you.'], ['Finally,']], [
          ['«Hello» es hola y «good morning», buenos días.', [0, 1]],
          ['«How are you?» quiere decir: ¿cómo estás?', [2]],
          ['«Fine, thanks» es bien, gracias; «not very well», no muy bien.', [3, 4]],
          ['«Excuse me», disculpe, se dice antes de preguntarle algo a alguien.', [5]],
          ['«Don’t worry» es no te preocupes.', [6]],
          ['«Of course» es claro que sí, y «thank you», gracias.', [7, 8]],
          ['«Finally» quiere decir finalmente: el último paso de una historia.', [9]],
        ], 'hello hola, how are you cómo estás, excuse me disculpe, don’t worry no te preocupes.'),
        toca('Un amigo dañó sin querer tu lápiz y te pide perdón. Toca cómo lo **tranquilizas**.', [1], ['Excuse me.', 'Don’t worry.', 'Good morning!', 'How are you?'],
          'Busca la que le quita la preocupación.', 'Con «don’t worry» le dices que no se preocupe.')],
      ['Desde cero: el paradero y el colegio',
        mira('Estas son las **cosas** de la historia de esta lección. Léelas despacio.', [['bus stop', 'umbrella', 'rain'], ['shoes', 'wet', 'dry'], ['test', 'subject', 'teacher'], ['notebook', 'key', 'student'], ['week', 'class', 'room'], ['full', 'late', 'early'], ['new', 'nervous', 'across the street']], [
          ['«Bus stop» es paradero, «umbrella», sombrilla, y «rain», lluvia o llover.', [0, 1, 2]],
          ['«Shoes» son zapatos, «wet», mojado, y «dry», seco.', [3, 4, 5]],
          ['«Test» es una prueba, «subject», la materia, y «teacher», quien enseña.', [6, 7, 8]],
          ['«Notebook» es cuaderno, «key», llave, y «student», estudiante.', [9, 10, 11]],
          ['«Week» es semana, «class», clase, y «room», salón o espacio libre.', [12, 13, 14]],
          ['«Full» es lleno, «late», tarde o retrasado, y «early», temprano.', [15, 16, 17]],
          ['«New» es nuevo, «nervous», nervioso, y «across the street», al otro lado de la calle.', [18, 19, 20]],
        ], 'umbrella sombrilla, wet mojado, subject materia, full lleno, late tarde, early temprano.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['mojado', 'materia', 'llave', 'sombrilla'], [2, 3, 0, 1],
          ['key', 'umbrella', 'wet', 'subject'], 'Piensa cuáles son objetos y cuál dice cómo quedó algo con la lluvia.',
          'key llave, umbrella sombrilla, wet mojado y subject materia.')],
      ['Desde cero: las acciones de la mañana',
        mira('Y estos son los **verbos**, o sea lo que hacen las personas de la historia.', [['forget', 'forgot'], ['remember', 'study', 'start'], ['wait', 'arrive', 'need'], ['run', 'come', 'take'], ['sit', 'stand', 'get off'], ['open', 'laugh', 'stop'], ['help', 'thank', 'leave']], [
          ['«Forget» es olvidar y su pasado es «forgot», olvidó.', [0, 1]],
          ['«Remember» es recordar, «study», estudiar, y «start», empezar.', [2, 3, 4]],
          ['«Wait» es esperar, «arrive», llegar, y «need», necesitar.', [5, 6, 7]],
          ['«Run» es correr, «come», venir, y «take», tomar o demorarse.', [8, 9, 10]],
          ['«Sit» es sentarse, «stand», estar de pie, y «get off», bajarse del bus.', [11, 12, 13]],
          ['«Open» es abrir, «laugh», reírse, y «stop», parar.', [14, 15, 16]],
          ['«Help» es ayudar, «thank», dar las gracias, y «leave», salir de un lugar.', [17, 18, 19]],
        ], 'forget olvidar, wait esperar, stand estar de pie, get off bajarse, take demorarse.'),
        margen('Pon al margen qué quiere decir cada verbo.', ['olvidar', 'estar de pie', 'bajarse', 'empezar'], [2, 0, 3, 1],
          ['get off', 'forget', 'start', 'stand'], 'Imagina cada acción en el bus o antes de la prueba.',
          'get off bajarse, forget olvidar, start empezar y stand estar de pie.')],
      ['Desde cero: decir la hora',
        mira('En los diálogos preguntan mucho por la **hora**. Se dice distinto que en español.', [['five o’clock'], ['half past two'], ['ten to nine'], ['at noon', 'at night'], ['minutes', 'hours', 'about'], ['at last', 'on time'], ['What time is it?']], [
          ['«O’clock» marca la hora en punto: «five o’clock», las cinco.', [0]],
          ['«Half past two» es media hora pasadas las dos: las 2:30.', [1]],
          ['«Ten to nine» es diez para las nueve, o sea las 8:50.', [2]],
          ['«At» es a: «at noon», al mediodía, y «at night», de noche.', [3, 4]],
          ['«Minutes» son minutos, «hours», horas, y «about», más o menos.', [5, 6, 7]],
          ['«At last» es por fin, y «on time», a la hora justa.', [8, 9]],
          ['«What time is it?» pregunta: ¿qué hora es?', [10]],
        ], 'O’clock: en punto. Half past: y media. Ten to: diez para. About: más o menos.'),
        margen('Pon al margen la hora que dice cada frase.', ['3:30', '3:50', '9:00'], [2, 0, 1],
          ['nine o’clock', 'half past three', 'ten to four'], 'Mira si la frase dice en punto, media o minutos que faltan.',
          'Las 9:00, las 3:30 y diez para las cuatro, que son las 3:50.')],
    ],
    luego: {
      'El auxiliar se repite': [
        ['Paso a paso: qué clase de dato piden',
          mira('Las **primeras palabras** de la pregunta dicen qué dato debe traer la respuesta.', [['What time is lunch?', 'At half past twelve.'], ['How long is the trip?', 'Three days.'], ['Which bag is yours?', 'The blue one.'], ['Does the shop sell milk?', 'Yes, it does.']], [
            ['«What time» pide una hora: la respuesta suena a reloj.', [0, 1], { 0: 'hora' }],
            ['«How long» pide duración: cuánto tiempo toma algo.', [2, 3], { 1: 'duración' }],
            ['«Which» es cuál: pide escoger una cosa entre varias.', [4], { 2: 'escoger' }],
            ['«The blue one» es la azul: «one» evita repetir «bag».', [5, 4]],
            ['«Yours» quiere decir la tuya o el tuyo.', [4]],
            ['Si empieza con «Does», se responde sí o no, repitiendo «does».', [6, 7], { 3: 'sí o no' }],
            ['Antes de responder, di en español qué dato te están pidiendo.', [0, 2, 4, 6]],
          ], 'What time: hora. How long: duración. Which: cuál. Does: sí o no, con does.'),
          margen('Pon al margen la respuesta de cada pregunta.', ['At six.', 'Two weeks.', 'The small one.', 'No, he doesn’t.'], [1, 3, 0, 2],
            ['How long is the course?', 'Does Pedro drive?', 'What time is dinner?', 'Which house is yours?'], 'Nombra en cada pregunta el dato: tiempo que dura, sí o no, hora o elección.',
            'La duración son dos semanas, «does» pide sí o no, la hora es a las seis y la casa, la pequeña.')],
        ['Paso a paso: invitar o pedir un favor',
          mira('Algunas preguntas **invitan** a hacer algo; otras **piden ayuda**.', [['Why don’t you stay?'], ['Let’s play cards.'], ['Would you like to dance?'], ['Can you carry this?'], ['Could you speak slowly?']], [
            ['«Why don’t you stay?», ¿por qué no te quedas?, es una invitación.', [0], { 0: 'invitation' }],
            ['«Let’s», que junta «let us», propone: juguemos cartas.', [1], { 1: 'invitation' }],
            ['«Would you like to dance?», ¿te gustaría bailar?, también invita.', [2], { 2: 'invitation' }],
            ['«Can you carry this?», ¿puedes cargar esto?, pide ayuda.', [3], { 3: 'request' }],
            ['«Could you speak slowly?» pide con más suavidad que hables despacio.', [4], { 4: 'request' }],
            ['«Invitation» es invitación y «request for help», pedido de ayuda.', [0, 3]],
            ['Pregunta clave: ¿ofrece un plan o necesita que le hagan algo?', [2, 4]],
          ], 'Why don’t you, let’s y would you like invitan; can you y could you piden un favor.'),
          margen('Pon al margen qué hace cada frase.', ['invitation', 'request for help'], [1, 0],
            ['Could you lend (prestar) me a ruler?', 'Why don’t you join (unirte a) our team?'], 'Mira cómo empieza cada una y quién gana con lo que se pide.',
            'Prestar una regla es un favor; unirse al equipo es una invitación.')],
        ['Paso a paso: quién está hablando',
          mira('En una historia, las **comillas** encierran lo que se dice. Falta saber **quién** lo dice.', [['“I’m hungry,” says Rosa.'], ['“Me too,” answers Juan.'], ['“Do you have bread?” asks Rosa.'], ['Juan smiles. “Here you are.”']], [
            ['Las comillas muestran las palabras exactas que alguien pronuncia.', [0]],
            ['Detrás va el verbo de decir y el nombre: «says Rosa», dice Rosa.', [0], { 0: 'Rosa' }],
            ['«Answers» es contesta: ahora habla Juan.', [1], { 1: 'Juan' }],
            ['«Asks» es pregunta: vuelve a hablar Rosa.', [2], { 2: 'Rosa' }],
            ['Sin verbo de decir, mira quién actúa justo antes de las comillas.', [3], { 3: 'Juan' }],
            ['«Me too» es yo también y «here you are», aquí tienes.', [1, 3]],
          ], 'Busca says, asks o answers junto a las comillas: el nombre de al lado es quien habla.'),
          margen('«“Stop!” says Clara. “Sure,” answers the driver (conductor). Mario waves: “Bye!”» ¿Quién la dice?', ['Mario', 'Clara', 'the driver'], [2, 0, 1],
            ['“Sure.”', '“Bye!”', '“Stop!”'], 'Vuelve al texto y busca el nombre pegado a cada frase.',
            'Clara pide parar, el conductor acepta y Mario se despide.')],
      ],
      'La trampa de la palabra repetida': [
        ['Paso a paso: él, ella y la cosa',
          mira('**He**, **she** e **it** reemplazan nombres. Hay que saber **a quién** o **a qué**.', [['Camilo', 'has', 'a kite.'], ['Rita', 'has', 'a ball.'], ['He', 'flies', 'it.'], ['She', 'kicks', 'it.']], [
            ['«He» es un hombre o un niño: aquí, Camilo.', [6, 0]],
            ['«Flies» es hace volar. ¿Qué vuela? La cometa, «kite».', [7, 2]],
            ['Entonces «it», en esa línea, es la cometa.', [8, 2]],
            ['«She» es Rita, y «kicks» quiere decir patea.', [9, 10, 3]],
            ['Lo que se patea es el balón: ahí «it» es «a ball».', [11, 5]],
            ['La acción te dice cuál de las cosas puede ser «it».', [7, 10]],
          ], 'He y she son personas; it es una cosa: escoge la que encaja con la acción.'),
          toca('«Hugo has a chair and a guitar. He plays it.» Toca lo que es **it**.', [2], ['Hugo', 'a chair', 'a guitar'],
            'Mira con cuál cosa tiene sentido la acción.', 'Lo que se toca como música es la guitarra.')],
        ['Paso a paso: buscar por el comienzo',
          mira('Para saber **en qué párrafo** buscar, lee solo el **comienzo** de cada uno.', [['Marta is at the market.'], ['She talks with a seller about prices.'], ['The street is very noisy.'], ['At noon she goes home.']], [
            ['«Where is Marta?», ¿dónde está?: «at the market», en el mercado.', [0], { 0: 'lugar' }],
            ['«What do they talk about?», ¿de qué hablan?: de «prices», precios.', [1], { 1: 'tema' }],
            ['«Why» es por qué: pide un motivo.', [2]],
            ['«Why can’t she hear?», ¿por qué no oye?: «noisy», ruidoso, en el tercero.', [2], { 2: 'ruido' }],
            ['«When does she leave?», ¿cuándo se va?: el cuarto, que trae la hora.', [3], { 3: 'hora' }],
            ['Si dudas, busca una palabra del mismo tema, aunque no sea la idéntica.', [0, 1, 2, 3]],
          ], 'Entiende qué pide la pregunta y une su tema con el comienzo de un párrafo.'),
          margen('Pon cada pregunta en el párrafo donde buscarías la respuesta.', ['What game do they play?', 'Who arrives late?', 'Where is Julián?'], [2, 0, 1],
            ['Julián is in the park.', 'His friends start a basketball match.', 'His cousin comes after the others.'], 'Piensa qué pide cada pregunta: un juego, una persona o un lugar.',
            'El lugar está en el uno, el juego en el dos y quién llega tarde en el tres.')],
        ['Paso a paso: otra forma de decirlo',
          mira('Para reemplazar una palabra, **prueba cada opción** dentro de la oración.', [['I am', 'glad', 'to see you.'], ['happy', 'angry'], ['Please', 'shut', 'the window.'], ['close', 'paint'], ['huge', '=', 'enormous']], [
            ['La pregunta es: ¿la opción cuenta la misma escena?', [1, 6]],
            ['«Glad» es contento, como «happy»; «huge» y «enormous», enorme.', [1, 3, 10, 12]],
            ['«Angry», bravo, voltea la idea: se tacha.', [], undefined, [4]],
            ['«Shut» es cerrar, y «close», como acción, también.', [6, 8]],
            ['«Paint» es pintar: es otra acción y no sirve.', [], undefined, [9]],
            ['El reemplazo puede tener varias palabras, no solamente una.', [1]],
            ['Y debe contar el mismo tiempo que la palabra que cambia.', [3, 8]],
          ], 'Sirve la opción que deja la oración con la misma idea, aunque use más palabras.'),
          toca('«Marta has a huge bag.» Toca lo que dice **lo mismo** que «huge».', [1], ['very small', 'very big', 'very old'],
            '«Huge» habla del tamaño: decide hacia qué lado.', '«Huge» es enorme, o sea muy grande.')],
        ['Paso a paso: lo contrario',
          mira('Muchas frases **falsas** dicen justo lo **contrario** de lo que cuenta el texto.', [['The café is closed today.'], ['The soup was cold.'], ['“The café is open.”'], ['“The soup was hot.”']], [
            ['Las frases entre comillas son las falsas: busca la prueba.', [2, 3]],
            ['La primera dice que el café está abierto, «open».', [2]],
            ['El texto dice «closed», cerrado: esa es la prueba.', [0], { 0: 'prueba' }, [2]],
            ['La segunda dice que la sopa estaba caliente, «hot».', [3]],
            ['El texto dice «cold», fría: queda desmentida.', [1], { 1: 'prueba' }, [3]],
            ['Parejas contrarias: «open» y «closed», «hot» y «cold», «near» y «far».', [0, 1]],
          ], 'Busca la oración del mismo tema y mira si trae la palabra contraria.'),
          toca('Es falso que «Pablo is sad (triste)». Toca la oración que lo **desmiente**.', [1], ['Pablo has a dog.', 'Pablo is smiling (sonriendo) and happy.', 'Pablo lives near me.'],
            'Busca la que habla de cómo se siente.', 'Si sonríe y está feliz, no está triste.')],
        ['Errores que quitan puntos al contestar',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['How long is it? — At five.', '— About an hour.'], ['Does she cook? — Yes, she is.', '— Yes, she does.'], ['Are you ready? — Yes, I do.', '— Yes, I am.'], ['Where is it? — On Monday.', '— On the table.'], ['What time is it? — It is a clock.', '— It is two o’clock.']], [
            ['«How long» pide duración: una hora de reloj no responde.', [1], undefined, [0]],
            ['La pregunta usa «does»: la respuesta también.', [3], undefined, [2]],
            ['«Are you…?» se contesta con «am», no con «do».', [5], undefined, [4]],
            ['«Where» pide un lugar, no un día.', [7], undefined, [6]],
            ['«What time» pide la hora; «clock», reloj, solo repite la idea.', [9], undefined, [8]],
            ['Mira la primera palabra y el auxiliar antes de escoger.', [1, 3, 5, 7, 9]],
          ], 'Responde el dato que se pide y usa el mismo auxiliar de la pregunta.'),
          toca('Toca los **dos** diálogos bien contestados.', [1, 2], ['Can you swim? — Yes, I do.', 'Can you swim? — Yes, I can.', 'Is he here? — No, he isn’t.', 'Is he here? — No, he doesn’t.'],
            'Compara el primer verbo de la pregunta con el de la respuesta.', '«Can» se contesta con «can» e «is» con «isn’t».')],
      ],
    },
    practica: {
      'Paso a paso: qué clase de dato piden': ['voz-de-la-fuente'],
      'Paso a paso: invitar o pedir un favor': ['genero-o-cita'],
      'Paso a paso: quién está hablando': ['pinta-voces'],
      'Paso a paso: él, ella y la cosa': ['tira-referente'],
      'Paso a paso: buscar por el comienzo': ['donde-mirar'],
      'Paso a paso: otra forma de decirlo': ['cambia-palabra'],
      'Paso a paso: lo contrario': ['descarta-prueba'],
    },
    cierre: 'Mira cómo empieza la pregunta, qué dato pide y qué auxiliar usa; luego contesta como una persona.',
  });

  // ============================================================================================================ 2 · Polite answers
  xpDetalla('icf-en-dialogos-2', {
    antes: [
      ['Desde cero: la tienda de ropa',
        mira('Empecemos desde cero con las **cosas** y la **gente** de una tienda de ropa.', [['shop', 'boss', 'rule'], ['customer', 'tourist', 'boy'], ['shirt', 'boots', 'jacket'], ['hole', 'pair', 'photo'], ['money', 'price', 'dollars'], ['Saturday', 'afternoon', 'exam']], [
          ['«Shop» es tienda, «boss», jefe, y «rule», regla o norma.', [0, 1, 2]],
          ['«Customer» es cliente, «tourist», turista, y «boy», muchacho.', [3, 4, 5]],
          ['«Shirt» es camisa, «boots», botas, y «jacket», chaqueta.', [6, 7, 8]],
          ['«Hole» es hueco o roto, «pair», par, y «photo», foto.', [9, 10, 11]],
          ['«Money» es plata, «price», precio, y «dollars», dólares.', [12, 13, 14]],
          ['«Saturday» es sábado, «afternoon», tarde, y «exam», examen.', [15, 16, 17]],
        ], 'shop tienda, boss jefe, rule regla, customer cliente, hole hueco, price precio.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['jefe', 'cliente', 'regla', 'hueco'], [2, 3, 0, 1],
          ['rule', 'hole', 'boss', 'customer'], 'Separa primero las que son personas.',
          'rule regla, hole hueco, boss jefe y customer cliente.')],
      ['Desde cero: lo que pasa en la tienda',
        mira('Ahora los **verbos**: lo que hacen quien vende y quien compra.', [['work', 'cost', 'forget'], ['remember', 'speak', 'expect'], ['show', 'buy', 'smile'], ['arrive', 'close', 'think'], ['follow', 'take a photo', 'get'], ['go home', 'come in', 'answer']], [
          ['«Work» es trabajar, «cost», costar, y «forget», olvidar.', [0, 1, 2]],
          ['«Remember» es recordar, «speak», hablar, y «expect», contar con que algo pase.', [3, 4, 5]],
          ['«Show» es mostrar, «buy», comprar, y «smile», sonreír.', [6, 7, 8]],
          ['«Arrive» es llegar, «close», cerrar, y «think», pensar.', [9, 10, 11]],
          ['«Follow» es seguir o cumplir, «take a photo», tomar una foto, y «get», conseguir.', [12, 13, 14]],
          ['«Go home» es irse a casa, «come in», entrar, y «answer», contestar.', [15, 16, 17]],
        ], 'expect contar con que pase, show mostrar, follow cumplir, get conseguir.'),
        margen('Pon al margen qué quiere decir cada verbo.', ['mostrar', 'contar con que pase', 'cumplir'], [1, 2, 0],
          ['expect', 'follow', 'show'], 'Piensa en una regla, en una sorpresa y en una vitrina.',
          'expect contar con que pase, follow cumplir y show mostrar.')],
      ['Desde cero: cómo se siente o cómo es',
        mira('Estas palabras dicen **cómo está** alguien o **cómo es** algo.', [['angry', 'soft', 'softer'], ['expensive', 'cheap', 'a bit'], ['tiring', 'nice', 'strange'], ['kind', 'polite', 'broken'], ['foreign', 'robbery', 'hungry'], ['annoyed', 'high', 'exhausting']], [
          ['«Angry» es bravo; «soft», suave, y «softer», más suave.', [0, 1, 2]],
          ['«Expensive» es caro, «cheap», barato, y «a bit», un poco.', [3, 4, 5]],
          ['«Tiring» es cansón, que cansa; «nice», agradable, y «strange», raro.', [6, 7, 8]],
          ['«Kind» es amable, «polite», cortés, y «broken», roto o dañado.', [9, 10, 11]],
          ['«Foreign» es extranjero, «robbery», robo, y «hungry», con hambre.', [12, 13, 14]],
          ['«Annoyed» es molesto, «high», alto, y «exhausting», que deja sin fuerzas.', [15, 16, 17]],
        ], 'angry bravo, hungry con hambre, expensive caro, strange raro, kind amable.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['amable', 'raro', 'suave', 'extranjero'], [1, 2, 3, 0],
          ['strange', 'soft', 'foreign', 'kind'], 'Piensa en cómo trata alguien, en una voz y en un visitante.',
          'strange raro, soft suave, foreign extranjero y kind amable.')],
    ],
    luego: {
      'Do you mind?': [
        ['Paso a paso: ofrecer, pedir permiso o rechazar',
          mira('Pregunta **quién** va a hacer la acción y **qué busca** la frase.', [['Would you like a chair?'], ['Can I get you a taxi?'], ['May I sit down?'], ['Do you mind if I turn on the fan?'], ['I’d love to, but I’m busy.']], [
            ['«Would you like a chair?» ofrece algo: ¿quieres una silla?', [0], { 0: 'offers' }],
            ['«Can I get you…?» también ofrece: ¿te consigo un taxi?', [1], { 1: 'offers' }],
            ['«May I sit down?» pide permiso para algo que voy a hacer yo.', [2], { 2: 'permission' }],
            ['«Do you mind if I…?» pide permiso: ¿te molesta si prendo el ventilador?', [3], { 3: 'permission' }],
            ['«I’d love to, but…» rechaza con cariño: me encantaría, pero estoy ocupado.', [4], { 4: 'refuses' }],
            ['«Offers» es ofrece, «asks permission», pide permiso, y «refuses», rechaza.', [0, 2, 4]],
            ['Ojo: «Can I get you» da algo al otro; «Can I sit» pide para mí.', [1, 2]],
          ], 'Ofrecer es dar algo al otro; pedir permiso es querer hacer algo yo; rechazar es decir que no.'),
          margen('Pon al margen qué hace cada frase.', ['offers', 'asks permission', 'refuses'], [1, 2, 0],
            ['May I try these on (medírmelos)?', 'Sorry, I can’t. I’m working.', 'Would you like some help?'], 'En cada una pregunta quién haría algo y si lo acepta.',
            'Probarse algo pide permiso, «I can’t» rechaza y «would you like» ofrece.')],
        ['Paso a paso: la respuesta dice sí o no',
          mira('Una respuesta cortés rara vez dice solo **sí** o **no**. Hay que leerla completa.', [['May I borrow a chair?', 'Sure.'], ['Do you mind if I sing?', 'No, of course not.'], ['Is there a free table?', 'I’m afraid we’re full.'], ['Can you come?', 'I wish I could, but I’m ill.']], [
            ['«Borrow» es pedir prestado; «Sure» es claro: la respuesta es sí.', [0, 1], { 0: 'sí' }],
            ['Con «Do you mind», decir «no» significa: no me molesta, hazlo.', [2, 3], { 1: 'sí' }],
            ['«I’m afraid» aquí no habla de miedo: suaviza una mala noticia.', [5]],
            ['«We’re full», estamos llenos: no hay mesa, es un no.', [4, 5], { 2: 'no' }],
            ['«I wish I could» es ojalá pudiera, «ill», enfermo; tras «but» va el motivo.', [6, 7], { 3: 'no' }],
            ['«Says yes» es dice que sí; «says no», dice que no.', [1, 5]],
          ], 'Sure y of course not aceptan; I’m afraid y but suelen anunciar un no.'),
          margen('Pon al margen si la respuesta dice sí o no.', ['says yes', 'says no'], [1, 0],
            ['Can I pay later? — I’m sorry, you can’t.', 'May I wait inside? — Please do (adelante).'], 'Lee la respuesta entera y mira si deja o no deja.',
            '«You can’t» niega; «please do» invita a hacerlo.')],
      ],
      'Quejas, gracias y disculpas': [
        ['Paso a paso: la situación y su respuesta',
          mira('Antes de contestar, **nombra la situación**: gracias, un reto, una queja o un permiso.', [['Thanks for the ride!', 'My pleasure.'], ['I’m going to sing on stage tonight.', 'Good luck!'], ['This soup has a fly!', 'I’m very sorry.'], ['May I open the window?', 'Sure.']], [
            ['Agradece que lo llevaron, «ride»: «My pleasure» es con mucho gusto.', [0, 1], { 0: 'gracias' }],
            ['Va a cantar en un escenario, «stage»: «Good luck» es buena suerte.', [2, 3], { 1: 'reto' }],
            ['Una mosca, «fly», en la sopa es una queja: se pide disculpa.', [4, 5], { 2: 'queja' }],
            ['Pide abrir la ventana: «Sure» le da permiso.', [6, 7], { 3: 'permiso' }],
            ['«Thank you for…» agradece; «You’re welcome», de nada, lo responde.', [0]],
            ['«Good luck» se dice antes de algo difícil, no después.', [3]],
          ], 'Gracias: my pleasure. Reto: good luck. Queja: sorry. Permiso: sure.'),
          margen('Pon al margen la respuesta de cada frase.', ['Good luck!', 'I’m sorry about that.', 'My pleasure.'], [2, 0, 1],
            ['Thanks for the cake!', 'Tomorrow I play the final.', 'My food is cold!'], 'Di en español qué hace la persona: agradece, avisa o se queja.',
            'Las gracias, «my pleasure»; la final, «good luck»; la queja, una disculpa.')],
        ['Paso a paso: qué hace cada párrafo',
          mira('Cada párrafo de una historia **hace un trabajo**: presentar, contar un caso o cerrar.', [['Our library asks everyone to speak softly.'], ['A little girl cried because she lost a book.'], ['Then an old man wanted a newspaper.'], ['Mrs. Lara said bye and went home.']], [
            ['El primero presenta cómo portarse en la biblioteca, «library».', [0], { 0: 'presenta' }],
            ['El segundo cuenta un caso: «a sad child», una niña triste.', [1], { 1: 'caso' }],
            ['El tercero trae a otra persona: «an old reader», un lector mayor.', [2], { 2: 'caso' }],
            ['El último es la despedida, «the goodbye»: ahí se cierra.', [3], { 3: 'cierre' }],
            ['«Presents» es presenta, y «a question about…», una pregunta sobre algo.', [0]],
            ['Una etiqueta sobre algo que no pasa en ningún párrafo, sobra.', [0, 1, 2, 3]],
          ], 'Resume cada párrafo con pocas palabras y busca la etiqueta que diga lo mismo.'),
          margen('Pon al margen qué hace cada parte del viaje.', ['the arrival (la llegada)', 'the start (el comienzo)', 'a problem', 'a wedding (boda)'], [1, 2, 0],
            ['We left Cali early.', 'Then the bus broke down (se varó).', 'At night we reached (llegamos a) Pasto.'], 'Pregunta qué momento del viaje cuenta cada línea.',
            'Salir es el comienzo, vararse es un problema y llegar es la llegada.')],
        ['Paso a paso: dicho, deducido o ausente',
          mira('Un dato puede estar **escrito**, **deducirse** de una pista o **no aparecer**.', [['Mr. Gil has a small bakery.'], ['This morning he sang and whistled while he worked.'], ['“He has a bakery.”', '“He is in a good mood.”', '“He is forty years old.”']], [
            ['«Bakery» es panadería. Lee primero lo que está escrito.', [0]],
            ['La primera frase está en el texto: «it says so», así lo dice.', [2, 0], { 0: 'escrito' }],
            ['Cantó y silbó, «whistled», mientras trabajaba.', [1]],
            ['Que está de buen ánimo, «in a good mood», se deduce: «you can deduce it».', [3, 1], { 1: 'pista' }],
            ['Nadie cuenta su edad: «it does not say», no lo dice.', [4]],
            ['Las acciones y el tono de voz son pistas de cómo se siente alguien.', [1]],
          ], 'Escrito: it says so. Sale de una pista: you can deduce it. Sin pistas: it does not say.'),
          margen('«Nina yawns (bosteza) and closes her eyes in class.» Pon qué pasa con cada frase.', ['it says so', 'you can deduce it', 'it does not say'], [1, 2, 0],
            ['Nina is sleepy (tiene sueño).', 'Nina has a brother.', 'Nina closes her eyes.'], 'Compara cada frase con lo escrito y con las pistas.',
            'Cerrar los ojos está escrito; el sueño se deduce; del hermano no se habla.')],
        ['Paso a paso: otra palabra, misma idea',
          mira('Cambiar una palabra está bien si la oración **sigue contando lo mismo**.', [['The puppy is', 'tiny.'], ['very small', 'very strong'], ['The room is', 'quiet.'], ['quite', 'calm']], [
            ['«Tiny» es diminuto: busca una opción que diga lo mismo.', [1]],
            ['«Very small», muy pequeño, cuenta lo mismo.', [2, 1]],
            ['«Very strong» es muy fuerte: es otra idea.', [], undefined, [3]],
            ['«Quiet», tranquilo, se parece en la forma a «quite», bastante.', [5, 6]],
            ['No te guíes por la forma: sirve «calm», tranquilo.', [7, 5], undefined, [6]],
            ['Prueba la opción en la oración completa antes de decidir.', [4, 7]],
          ], 'Escoge por el sentido, no porque las palabras se parezcan.'),
          toca('«The test was easy.» Toca la que dice **lo mismo**.', [0], ['It was not difficult.', 'It was not easy.', 'It was very expensive.'],
            'Piensa en contrarios: qué no fue la prueba.', 'Si fue fácil, no fue difícil.')],
        ['Paso a paso: la prueba que desmiente',
          mira('La frase falsa **cambia un detalle**: la cosa, el lugar, la cantidad o el deseo.', [['Eva wants to visit the museum.'], ['She pays with her card.'], ['“Eva wants to visit the zoo.”'], ['“She pays in cash.”']], [
            ['La primera falsa cambió el lugar: habla del zoológico, «zoo».', [2]],
            ['El texto dice «the museum»: queda desmentida.', [0], { 0: 'prueba' }, [2]],
            ['«Cash» es efectivo: billetes y monedas.', [3]],
            ['Ella paga con tarjeta, «card»: la otra frase también es falsa.', [1], { 1: 'prueba' }, [3]],
            ['La prueba es una sola oración: la que habla del mismo detalle.', [0, 1]],
          ], 'Halla el detalle cambiado y la oración del texto que dice lo correcto.'),
          toca('Es falso que «Tom works in the morning». Toca la oración que lo **desmiente**.', [1], ['Tom works at a bakery.', 'He starts at nine at night.', 'He likes warm bread.'],
            'Busca la que habla de a qué hora trabaja.', 'Si empieza a las nueve de la noche, no trabaja de mañana.')],
        ['Errores que quitan puntos al ser cortés',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['“Do you mind?” — “Yes, go ahead.”', '— “No, go ahead.”'], ['“Some tea?” — “Yes, I like.”', '— “Yes, please.”'], ['“Thank you!” — “Please.”', '— “You’re welcome.”'], ['“I’m so sorry!” — “You’re welcome.”', '— “That’s OK.”'], ['You step on someone’s foot: “Thank you.”', '“Sorry!”']], [
            ['«Yes, go ahead» se contradice: «yes» dice que sí molesta.', [1], undefined, [0]],
            ['A «Some tea?» se contesta «Yes, please», no «Yes, I like».', [3], undefined, [2]],
            ['«Please» sirve para pedir; a las gracias, «You’re welcome».', [5], undefined, [4]],
            ['A una disculpa se tranquiliza: «That’s OK», está bien.', [7], undefined, [6]],
            ['Si pisas a alguien, «step on», lo que va es «Sorry».', [9], undefined, [8]],
            ['«No problem», sin problema, sirve ante unas gracias o una disculpa.', [5, 7]],
          ], 'Cada situación tiene su fórmula: no cruces la de las gracias con la de la disculpa.'),
          toca('Toca los **dos** intercambios bien contestados.', [0, 2], ['“Thanks!” — “My pleasure.”', '“Thanks!” — “Yes, please.”', '“Some bread?” — “No, thanks.”', '“Some bread?” — “You’re welcome.”'],
            'Di qué pasa en cada uno: unas gracias o un ofrecimiento.', 'A las gracias, «my pleasure»; a un ofrecimiento, «no, thanks».')],
      ],
    },
    practica: {
      'Paso a paso: ofrecer, pedir permiso o rechazar': ['pinta-tipos'],
      'Paso a paso: la respuesta dice sí o no': ['genero-o-cita'],
      'Paso a paso: la situación y su respuesta': ['voz-de-la-fuente'],
      'Paso a paso: qué hace cada párrafo': ['mapa-margen'],
      'Paso a paso: dicho, deducido o ausente': ['dice-deduce'],
      'Paso a paso: otra palabra, misma idea': ['cambia-palabra'],
      'Paso a paso: la prueba que desmiente': ['descarta-prueba'],
    },
    cierre: 'Nombra la situación, mira quién hace la acción y escoge la fórmula amable que le toca.',
  });

  // ============================================================================================================ 3 · Feelings and plans
  xpDetalla('icf-en-dialogos-3', {
    antes: [
      ['Desde cero: un viaje del curso',
        mira('Empecemos desde cero con las **cosas** de un paseo que organiza un curso.', [['class', 'trip', 'desert'], ['meeting', 'plane', 'bus'], ['money', 'family', 'fair'], ['food', 'juice', 'ticket'], ['speaker', 'pillow', 'museum'], ['floor', 'silence', 'month']], [
          ['«Class» es el curso o la clase, «trip», viaje, y «desert», desierto.', [0, 1, 2]],
          ['«Meeting» es reunión, «plane», avión, y «bus», bus.', [3, 4, 5]],
          ['«Money» es plata, «family», familia, y «fair», feria.', [6, 7, 8]],
          ['«Food» es comida, «juice», jugo, y «ticket», pasaje o boleta.', [9, 10, 11]],
          ['«Speaker» es parlante, «pillow», almohada, y «museum», museo.', [12, 13, 14]],
          ['«Floor» es piso, «silence», silencio, y «month», mes.', [15, 16, 17]],
        ], 'trip viaje, meeting reunión, plane avión, fair feria, pillow almohada.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['reunión', 'feria', 'almohada', 'avión'], [3, 2, 0, 1],
          ['plane', 'pillow', 'meeting', 'fair'], 'Piensa cuál vuela y cuál se usa para dormir.',
          'plane avión, pillow almohada, meeting reunión y fair feria.')],
      ['Desde cero: las acciones del plan',
        mira('Los **verbos** para hacer planes. Al final, tres pasados que cambian mucho.', [['dream', 'decide', 'listen'], ['agree', 'answer', 'suggest'], ['fly', 'pay', 'sell'], ['count', 'sing', 'laugh'], ['leave', 'bring', 'visit'], ['say → said', 'sell → sold', 'think → thought']], [
          ['«Dream» es soñar, «decide», decidir, y «listen», escuchar.', [0, 1, 2]],
          ['«Agree» es estar de acuerdo, «answer», contestar, y «suggest», proponer.', [3, 4, 5]],
          ['«Fly» es volar o ir en avión, «pay», pagar, y «sell», vender.', [6, 7, 8]],
          ['«Count» es contar números, «sing», cantar, y «laugh», reírse.', [9, 10, 11]],
          ['«Leave» es salir, «bring», llevar o traer, y «visit», visitar.', [12, 13, 14]],
          ['En pasado: «said», dijo; «sold», vendió; «thought», pensó.', [15, 16, 17]],
        ], 'suggest proponer, fly ir en avión, sell vender, leave salir, bring llevar.'),
        margen('Pon al margen qué quiere decir cada verbo.', ['proponer', 'vender', 'salir'], [1, 2, 0],
          ['sell', 'leave', 'suggest'], 'Imagina cada uno en la reunión, en la feria o el día del viaje.',
          'sell vender, leave salir y suggest proponer.')],
      ['Desde cero: más palabras de ánimo',
        mira('Para entender a la gente hacen falta más palabras de **sentimiento**.', [['proud', 'excited', 'disappointed'], ['exhausted', 'worried'], ['calm', 'comfortable', 'ready'], ['brilliant', 'enough', 'almost'], ['quietly', 'at the beginning'], ['for the first time'], ['everybody', 'nobody', 'ill']], [
          ['«Proud» es orgulloso, «excited», emocionado, y «disappointed», decepcionado.', [0, 1, 2]],
          ['«Exhausted» es agotado y «worried», preocupado.', [3, 4]],
          ['«Calm» es tranquilo, «comfortable», cómodo, y «ready», listo.', [5, 6, 7]],
          ['«Brilliant» es brillante, «enough», suficiente, y «almost», casi.', [8, 9, 10]],
          ['«Quietly» es en voz baja, y «at the beginning», al comienzo.', [11, 12]],
          ['«For the first time» quiere decir por primera vez.', [13]],
          ['«Everybody» es todos, «nobody», nadie, e «ill», enfermo.', [14, 15, 16]],
        ], 'proud orgulloso, disappointed decepcionado, worried preocupado, calm tranquilo.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['orgulloso', 'decepcionado', 'cómodo', 'suficiente'], [2, 3, 0, 1],
          ['comfortable', 'enough', 'proud', 'disappointed'], 'Piensa en una silla, en una cuenta de plata y en dos maneras de sentirse.',
          'comfortable cómodo, enough suficiente, proud orgulloso y disappointed decepcionado.')],
    ],
    luego: {
      'Cómo se siente': [
        ['Paso a paso: la noticia y su reacción',
          mira('Primero nombra la noticia: ¿es **triste**, **buena**, un **problema** o una **despedida**?', [['I lost my wallet.', 'What a pity!'], ['I got the job!', 'That’s great news! Congratulations!'], ['My suitcase is too heavy.', 'Let me help you, I’ll do it.'], ['We’re leaving. Bye!', 'Enjoy your day!']], [
            ['Perder la billetera es triste: «What a pity», qué lástima.', [0, 1], { 0: 'triste' }],
            ['«I got the job», conseguí el empleo: «great news», gran noticia.', [2, 3], { 1: 'logro' }],
            ['A un logro también se dice «Congratulations!», felicitaciones.', [3]],
            ['Una maleta muy pesada es un problema: «Let me help you», te ayudo.', [4, 5], { 2: 'problema' }],
            ['Quien se va recibe un buen deseo: «Enjoy your day», disfruta tu día.', [6, 7], { 3: 'despedida' }],
            ['«Have a nice…» desea algo bueno: «Have a nice weekend».', [7]],
            ['«I’ll» junta «I will»: «I’ll call you» es yo te llamo.', [5]],
          ], 'Triste: lamenta. Logro: celebra. Problema: ofrece ayuda. Despedida: desea algo bueno.'),
          margen('Pon al margen la reacción de cada noticia.', ['What a pity!', 'Let me help you.', 'That’s great news!', 'Enjoy the party!'], [2, 3, 1, 0],
            ['I passed the exam!', 'I’m going to a party now.', 'My bike has a flat tyre (pinchada).', 'My team lost again.'], 'Di en cada línea si es logro, salida, problema o mala noticia.',
            'Pasar se celebra, la fiesta se disfruta, la llanta pide ayuda y perder da lástima.')],
        ['Paso a paso: cuando el ánimo cambia',
          mira('Para ver un **cambio** de ánimo, mira cómo estaba alguien **antes** y cómo **después**.', [['Hugo was nervous before the play.'], ['His friends told him a joke.'], ['After that, he felt calm.'], ['The play started at seven.']], [
            ['«Nervous before the play»: antes de la obra estaba nervioso.', [0], { 0: 'antes' }],
            ['Contarle un chiste, «joke», es un hecho: aún no dice cómo se siente.', [1]],
            ['«He felt calm», se sintió tranquilo: ahí aparece el cambio.', [2], { 2: 'cambio' }],
            ['La hora de la obra no dice nada sobre Hugo.', [3]],
            ['«After that», después de eso, y «felt», se sintió, suelen anunciarlo.', [2]],
            ['La apuesta es una idea; la prueba es la oración que la demuestra.', [2]],
          ], 'La prueba de un cambio es la oración con el sentimiento nuevo.'),
          toca('Toca la oración que muestra que Lía **cambió** de ánimo.', [2], ['Lía was bored (aburrida) at home.', 'Her cousin (prima) brought a game.', 'Soon (pronto) she was very excited.', 'The game had dice (dados).'],
            'Primero mira cómo estaba al comienzo y busca un sentimiento distinto.', 'De aburrida pasó a estar muy emocionada.')],
      ],
      'Planes y promesas': [
        ['Paso a paso: ubicar cada hecho',
          mira('Cada hecho tiene su **momento**. Mira el **verbo** y las palabras de tiempo.', [['On Monday we chose a song.'], ['On Wednesday we practised.'], ['On Friday we will sing.']], [
            ['«Chose», escogimos, es pasado: ocurrió el lunes.', [0], { 0: 'primero' }],
            ['«Practised», ensayamos: también es pasado, el miércoles.', [1], { 1: 'después' }],
            ['«Will sing», cantaremos, todavía no pasa.', [2], { 2: 'falta' }],
            ['«On» con un día lo ubica: el viernes es «on Friday».', [2]],
            ['Un texto puede nombrar el momento: una reunión, una feria o un viaje.', [0, 1, 2]],
            ['Lo que lleva «will» va en el momento que aún no llega.', [2]],
          ], 'Los pasados se ordenan con las palabras de tiempo; will queda para lo que viene.'),
          margen('Pon al margen cuándo pasa cada cosa.', ['primero', 'después', 'en el futuro'], [2, 0, 1],
            ['Tomorrow we will paint the wall.', 'Last Sunday we bought the paint.', 'Yesterday we cleaned the wall.'], 'Compara las palabras de tiempo: cuál queda más lejos de hoy.',
            'El domingo pasado fue antes que ayer, y mañana todavía no llega.')],
      ],
      '¿De acuerdo?': [
        ['Paso a paso: de acuerdo o no',
          mira('Alguien **propone** algo. La respuesta lo **apoya** o prefiere **otra cosa**.', [['Let’s eat pizza.'], ['I agree.'], ['That’s true.'], ['I don’t agree.'], ['I’d prefer soup.']], [
            ['La propuesta: comamos pizza. Mira qué contesta cada uno.', [0]],
            ['«I agree» es estoy de acuerdo.', [1], { 1: 'agrees' }],
            ['«That’s true», eso es cierto, también apoya.', [2], { 2: 'agrees' }],
            ['«I don’t agree» es no estoy de acuerdo: el «don’t» lo voltea.', [3], { 3: 'disagrees' }],
            ['«I’d prefer», preferiría, propone otra cosa.', [4], { 4: 'disagrees' }],
            ['«Agrees» es está de acuerdo; «disagrees», no lo está.', [1, 3]],
            ['Pregunta si quien habla seguiría con la misma idea.', [0]],
          ], 'Apoyar es seguir la misma idea; preferir otra o negarla es no estar de acuerdo.'),
          margen('Pon al margen si cada respuesta apoya o no.', ['agrees', 'disagrees'], [1, 0],
            ['I’m not sure that’s a good plan.', 'Yes, I think the same.'], 'Mira si la persona se une a la idea o la pone en duda.',
            'Dudar del plan es no apoyar; pensar igual es estar de acuerdo.')],
        ['Paso a paso: quién dijo qué',
          mira('Cada intervención trae **las palabras**, un **verbo de decir** y un **nombre**.', [['“Let’s paint it yellow,” suggested Iris.'], ['“No way,” replied Beto.'], ['“Why not white?” asked Gina quietly.']], [
            ['«Suggested», propuso: la idea del amarillo es de Iris.', [0], { 0: 'Iris' }],
            ['«Replied» es respondió, y «No way», de ninguna manera: habla Beto.', [1], { 1: 'Beto' }],
            ['«Asked», preguntó: Gina lo dijo en voz baja, «quietly».', [2], { 2: 'Gina' }],
            ['«Why not…?», ¿por qué no…?, propone otra opción.', [2]],
            ['También verás «said», dijo, y «answered», contestó.', [0, 1]],
            ['Una idea contada con otras palabras sigue siendo de quien la dijo.', [0]],
          ], 'Busca el nombre pegado al verbo de decir: said, asked, answered o suggested.'),
          margen('«“I’m cold,” said Sami. “Take my coat,” answered Lola. “Let’s go in,” suggested Ramiro.» ¿Quién?', ['Sami', 'Lola', 'Ramiro'], [1, 2, 0],
            ['offers a coat (abrigo)', 'wants to go inside', 'feels cold'], 'Vuelve al texto: une cada idea con las palabras y su nombre.',
            'Lola ofrece el abrigo, Ramiro propone entrar y Sami siente frío.')],
        ['Paso a paso: el sentimiento con otras palabras',
          mira('Antes de cambiar una palabra de ánimo, piensa **qué pasó** para sentirse así.', [['I am', 'glad', 'today.'], ['happy', 'sad'], ['The child is', 'scared.'], ['afraid', 'proud']], [
            ['«Glad» es contento, y «happy» dice lo mismo.', [1, 3]],
            ['«Sad», triste, es lo contrario: no sirve.', [], undefined, [4]],
            ['«Scared» es asustado; «afraid» cuenta lo mismo.', [6, 7]],
            ['«Proud», orgulloso, es otro sentimiento: se descarta.', [], undefined, [8]],
            ['Una opción puede ser «not» con un adjetivo: dice lo que alguien no está.', [1]],
            ['Prueba la opción en la oración y mira si la historia sigue igual.', [5, 7]],
          ], 'Sirve la opción que cuenta el mismo sentimiento, a veces con dos palabras.'),
          toca('«Leo is not well.» Toca la que dice **lo mismo**.', [0], ['Leo is ill.', 'Leo is proud.', 'Leo is ready.'],
            '«Not well» habla de la salud.', 'No estar bien de salud es estar «ill», enfermo.')],
        ['Paso a paso: la oración que desmiente',
          mira('Cada frase **falsa** cambia un detalle: el día, la hora, el transporte o el plan.', [['The team travels on Sunday.'], ['They will go by train.'], ['“The team travels on Friday.”'], ['“They will go by boat.”']], [
            ['La primera falsa habla del día: ¿viernes o domingo?', [2]],
            ['El texto dice «on Sunday»: esa oración la desmiente.', [0], { 0: 'prueba' }, [2]],
            ['La segunda habla de cómo viajan: en barco, «boat».', [3]],
            ['«By train», en tren: queda desmentida.', [1], { 1: 'prueba' }, [3]],
            ['La prueba habla del mismo tema, aunque use otras palabras.', [0, 1]],
          ], 'Mira qué detalle cambió la frase falsa y busca la oración que lo dice bien.'),
          toca('Es falso que «The concert is free (gratis)». Toca la oración que lo **desmiente**.', [1], ['The concert is in the park.', 'Each ticket costs ten dollars.', 'Many people will go.'],
            'Busca la que habla de pagar.', 'Si la boleta cuesta, el concierto no es gratis.')],
        ['Errores que quitan puntos al reaccionar',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['“I lost my keys.” — “Congratulations!”', '— “Oh, I’m so sorry.”'], ['I am agree.', 'I agree.'], ['The class is long. I’m boring.', 'I’m bored.'], ['I will to help you.', 'I will help you.'], ['I’d rather to walk.', 'I’d rather walk.']], [
            ['A una mala noticia no se felicita: se lamenta.', [1], undefined, [0]],
            ['«Agree» ya es verbo: va sin «am».', [3], undefined, [2]],
            ['«Boring» es que aburre a otros; si tú lo sientes, «bored».', [5], undefined, [4]],
            ['Después de «will» el verbo va solo, sin «to».', [7], undefined, [6]],
            ['Después de «I’d rather» tampoco va «to».', [9], undefined, [8]],
            ['Revisa el sentimiento primero y luego cómo está armada la frase.', [1, 3, 5, 7, 9]],
          ], 'I agree sin am; bored para lo que sientes; will y I’d rather sin to.'),
          toca('Toca las **dos** frases bien escritas.', [1, 2], ['He will to come.', 'He will come.', 'She’d rather stay.', 'She’d rather to stay.'],
            'Fíjate en si sobra una palabra antes del verbo.', '«Will come» y «she’d rather stay» van sin «to».')],
      ],
    },
    practica: {
      'Paso a paso: la noticia y su reacción': ['voz-de-la-fuente'],
      'Paso a paso: cuando el ánimo cambia': ['comprueba-apuesta'],
      'Paso a paso: ubicar cada hecho': ['linea-vida'],
      'Paso a paso: de acuerdo o no': ['genero-o-cita'],
      'Paso a paso: quién dijo qué': ['pinta-voces'],
      'Paso a paso: el sentimiento con otras palabras': ['cambia-palabra'],
      'Paso a paso: la oración que desmiente': ['descarta-prueba'],
    },
    cierre: 'Nombra la emoción, mira el plan y el auxiliar, y contesta como lo haría alguien que escucha.',
  });
}
;
//#archivo js/explora-det-icf-en-gramatica.js
// Lecciones muy detalladas del mundo «icf-en-gramatica» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien casi no sabe inglés: primero las palabras de cada historia, luego cada idea de gramática en español con la palabra
// inglesa a la vista, y los ejercicios intercalados (`practica`) con ejemplos distintos de los suyos.
{
  // ------------------------------------------------------------------------------------------------ ayudas de la hoja
  const filas = ps => ps.map(p => [].concat(p));
  // momento: [lo que dice, trozos encendidos, notas al margen { párrafo: rótulo }, trozos tachados]
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: filas(paras) },
    momentos.map(([dice, luz = [], nota, tacha]) => [dice, { luz, ...(nota ? { nota } : {}), ...(tacha ? { tacha } : {}) }]), idea);
  const margen = (texto, rotulos, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras: filas(paras), pista }, idea);
  const toca = (texto, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', meta, paras: filas(paras), pista }, idea);

  // ============================================================================================================ 1 · Verbs and tenses
  xpDetalla('icf-en-gramatica-1', {
    antes: [
      ['Desde cero: cuándo pasa algo',
        mira('Empecemos desde cero. Un **verbo** dice la acción, y su **forma** cuenta **cuándo** pasa.', [['yesterday', 'now', 'tomorrow'], ['I cooked.', 'I cook.', 'I will cook.'], ['the past', 'the present', 'the future'], ['last', 'ago', 'next', 'tonight', 'this afternoon']], [
          ['«Yesterday» es ayer, «now», ahora, y «tomorrow», mañana.', [0, 1, 2]],
          ['«The past» es el pasado, «the present», el presente, y «the future», lo que viene.', [6, 7, 8]],
          ['«I cooked» es cociné: la terminación «-ed» manda la acción al pasado.', [3, 0]],
          ['«I cook» es yo cocino: el verbo sin nada habla del presente.', [4, 1]],
          ['«I will cook» es cocinaré: la palabra «will» anuncia el futuro.', [5, 2]],
          ['«Last» es pasado o último, como «last year», el año pasado; «ago», hace: «a week ago».', [9, 10]],
          ['«Next» es próximo, «tonight», esta noche, y «this afternoon», esta tarde.', [11, 12, 13]],
        ], 'El verbo cambia de forma según cuándo pasa; las palabras de tiempo ayudan a saberlo.'),
        toca('Toca las frases que hablan de algo que **ya pasó**.', [0, 2], ['last Monday', 'next week', 'two days ago', 'tomorrow night'],
          'Dos miran hacia atrás y dos hacia adelante.', '«Last Monday», el lunes pasado, y «two days ago», hace dos días.')],
      ['Desde cero: la gente y las cosas',
        mira('Las historias de esta lección usan estas **palabras**. Léelas en voz alta, sin afán.', [['grandfather', 'grandmother', 'uncle'], ['factory', 'river', 'garage'], ['blanket', 'box', 'spider'], ['wheel', 'chain', 'brake'], ['pedal', 'spoke', 'bicycle'], ['knee', 'hand', 'stomach']], [
          ['«Grandfather» es abuelo, «grandmother», abuela, y «uncle», tío.', [0, 1, 2]],
          ['«Factory» es fábrica, «river», río, y «garage», el cuarto del carro.', [3, 4, 5]],
          ['«Blanket» es cobija, «box», caja, y «spider», araña.', [6, 7, 8]],
          ['«Wheel» es rueda, «chain», cadena, y «brake», freno.', [9, 10, 11]],
          ['«Pedal» es pedal, «spoke», el radio de una rueda, y «bicycle», bicicleta.', [12, 13, 14]],
          ['«Knee» es rodilla, «hand», mano, y «stomach», estómago.', [15, 16, 17]],
        ], 'grandfather abuelo, factory fábrica, blanket cobija, wheel rueda, knee rodilla.'),
        mira('Y las palabras que dicen **cómo** es algo, o cómo y cuándo pasa.', [['weak', 'difficult', 'empty'], ['old', 'young', 'sad', 'afraid'], ['piece', 'sandwich', 'car'], ['together', 'slowly', 'too'], ['first time', 'one day', 'someone'], ['because of', 'still'], ['stay', 'must', 'how much']], [
          ['«Weak» es débil, «difficult», difícil, y «empty», vacío.', [0, 1, 2]],
          ['«Old» es viejo, «young», joven, «sad», triste, y «afraid», asustado.', [3, 4, 5, 6]],
          ['«Piece» es pieza, «sandwich», sánduche, y «car», carro.', [7, 8, 9]],
          ['«Together» es juntos, «slowly», despacio, y «too», también.', [10, 11, 12]],
          ['«First time» es primera vez, «one day», algún día, y «someone», alguien.', [13, 14, 15]],
          ['«Because of» es por o a causa de una cosa, y «still», todavía.', [16, 17]],
          ['«Stay» es quedarse, «must», tener que, y «how much», cuánto.', [18, 19, 20]],
        ], 'weak débil, together juntos, too también, still todavía, stay quedarse.'),
        margen('Pon al margen qué quiere decir cada grupo de palabras.', ['una caja vacía', 'una cobija vieja', 'manos débiles'], [2, 0, 1],
          ['weak hands', 'an empty box', 'an old blanket'], 'En cada grupo, la última palabra dice de qué cosa se habla.',
          '«Weak hands», manos débiles; «empty box», caja vacía; «old blanket», cobija vieja.')],
      ['Desde cero: las acciones y su pasado',
        mira('Algunos verbos **cambian** en el pasado: son irregulares y se aprenden en parejas.', [['buy', 'bought'], ['take', 'took'], ['ride', 'rode'], ['cost', 'cost'], ['find', 'found'], ['choose', 'chose'], ['tell', 'told']], [
          ['«Buy» es comprar y su pasado es «bought», compró.', [0, 1]],
          ['«Take» es llevar; en pasado es «took», llevó.', [2, 3]],
          ['«Ride» es montar en bicicleta y su pasado es «rode».', [4, 5]],
          ['«Cost», costar, no cambia: el pasado también se escribe «cost».', [6, 7]],
          ['«Find» es encontrar y pasa a «found», encontró.', [8, 9]],
          ['«Choose» es escoger y pasa a «chose», escogió.', [10, 11]],
          ['«Tell» es contar o decirle algo a alguien: en pasado, «told».', [12, 13]],
        ], 'bought, took, rode, cost, found, chose y told son pasados que no siguen la regla de -ed.'),
        mira('Y los demás **verbos** de las historias.', [['repair', 'ask', 'watch'], ['smile', 'stop', 'learn'], ['finish', 'paint', 'look for'], ['turn on', 'turn off', 'hurt'], ['know', 'bring', 'come'], ['give', 'break', 'run away'], 'look sad'], [
          ['«Repair» es arreglar, «ask», preguntar o pedir, y «watch», mirar.', [0, 1, 2]],
          ['«Smile» es sonreír, «stop», parar o dejar de, y «learn», aprender.', [3, 4, 5]],
          ['«Finish» es terminar, «paint», pintar, y «look for», buscar.', [6, 7, 8]],
          ['«Turn on» es prender, «turn off», apagar, y «hurt», doler.', [9, 10, 11]],
          ['«Know» es saber o conocer, «bring», traer, y «come», venir.', [12, 13, 14]],
          ['«Give» es dar, «break», dañarse o romper, y «run away», escaparse.', [15, 16, 17]],
          ['Cuando alguien «looks sad», se ve triste: «look» con un adjetivo es verse.', [18]],
        ], 'repair arreglar, turn off apagar, hurt doler, know saber, bring traer.'),
        margen('Vuelve a los irregulares: pon al margen qué quiere decir cada pasado.', ['compró', 'encontró', 'contó', 'montó'], [3, 2, 1, 0],
          ['rode', 'told', 'found', 'bought'], 'Recuerda primero de qué verbo en presente sale cada forma.',
          'rode montó, told contó, found encontró y bought compró.')],
    ],
    luego: {
      'Desde cero: el verbo cambia con el tiempo': [
        ['Paso a paso: ¿antes, hoy o después?',
          mira('Para saber **cuándo** pasa, mira primero **solo el verbo**.', [['My aunt', 'sold', 'her car.'], ['My aunt', 'sells', 'cars.'], ['My aunt', 'will sell', 'her car.'], ['The ticket', 'cost', 'a lot.'], ['The ticket', 'costs', 'a lot.']], [
            ['«Sold» es el pasado de «sell», vender: eso fue antes, «before».', [1], { 0: 'before' }],
            ['«Sells», con -s, habla de hoy, «now»: ella vende carros.', [4], { 1: 'now' }],
            ['«Will sell» es venderá: todavía no pasa, está en «the future».', [7], { 2: 'the future' }],
            ['Un solo tiquete y «cost» sin -s: es pasado, costó.', [9, 10], { 3: 'before' }],
            ['Para decir cuesta, hoy, haría falta la -s: «costs».', [12, 13], { 4: 'now' }],
            ['Cada frase tiene su pista dentro del verbo, aunque no diga la fecha.', [1, 4, 7, 10, 13]],
          ], 'Antes: -ed o irregular. Hoy: forma normal o con -s. Futuro: will.'),
          margen('Pon al margen el momento de cada oración.', ['before', 'now', 'the future'], [2, 0, 1],
            ['She will call me.', 'He drank (tomó) his juice (jugo).', 'Juan speaks French (francés).'], 'Mira cada verbo: ¿lleva un ayudante, una -s o cambió su forma?',
            '«Will call» es futuro, «drank» ya pasó y «speaks» es de hoy.')],
      ],
      '¿Terminó o llega hasta hoy?': [
        ['Paso a paso: have, has y el participio',
          mira('Para unir el pasado con hoy se usan **have** o **has** y una tercera forma del verbo.', [['I, you, we, they', 'have'], ['he, she, it', 'has'], ['work → worked', 'live → lived'], ['be → been', 'see → seen', 'eat → eaten'], ['Everybody', 'has', 'left.']], [
            ['Con «I», «you», «we» y «they» va «have».', [0, 1]],
            ['Con «he», «she», «it» y una sola persona o cosa va «has».', [2, 3]],
            ['La tercera forma se llama participio: en los regulares termina en -ed.', [4, 5]],
            ['Hay irregulares: «been», estado; «seen», visto; «eaten», comido.', [6, 7, 8]],
            ['Juntos cuentan algo que llega hasta hoy: «I have eaten», he comido.', [1, 8]],
            ['«Everybody», todos, también cuenta como uno: «Everybody has left».', [9, 10, 11]],
          ], 'Have o has + participio. El participio regular lleva -ed; los irregulares se aprenden.'),
          toca('Toca las oraciones **bien armadas**.', [1, 2], ['My cousins has arrived.', 'Marta has danced.', 'We have eaten.', 'The dog have slept.'],
            'En cada una cuenta el sujeto: ¿uno solo o varios?', '«Marta has» porque es una; «we have» porque somos varios.')],
        ['Paso a paso: ¿terminó o sigue?',
          mira('Ahora decide: la acción **terminó** (finished) o **llega hasta hoy** (until now).', [['We', 'moved', 'in 2008.'], ['Last Friday', 'I', 'danced.'], ['They', 'have sold', 'fruit', 'since May.'], ['Rosa', 'has studied', 'English', 'for two months.'], ['since then']], [
            ['«We moved in 2008», nos mudamos en 2008: un año cerrado, terminó.', [1, 2], { 0: 'finished' }],
            ['«Last Friday», el viernes pasado, también cierra el momento.', [3, 5], { 1: 'finished' }],
            ['«Since May», desde mayo: todavía venden fruta, llega hasta hoy.', [7, 9], { 2: 'until now' }],
            ['«For two months», dos meses ya, con «has»: Rosa sigue estudiando.', [11, 13], { 3: 'until now' }],
            ['«Since then» quiere decir desde entonces: también llega hasta ahora.', [14], { 4: 'until now' }],
            ['Cuidado: no mires solo «for»; mira si la oración lleva «have» o «has».', [11, 13]],
          ], 'Año cerrado, yesterday o last: terminó. Have o has con since o for: llega hasta hoy.'),
          margen('Pon al margen si cada oración terminó o llega hasta hoy.', ['finished', 'until now'], [1, 0],
            ['I have worked here since June.', 'My uncle sang at a party last night.'], 'Busca en cada línea las palabras de tiempo y el verbo.',
            '«Have worked… since» sigue hasta hoy; «sang… last night» ya terminó.')],
      ],
      'Mañana': [
        ['Paso a paso: will, won’t y los planes',
          mira('El futuro también se **niega**, y a veces se anuncia con un verbo en **-ing**.', [['will', 'go'], ['will not', '=', 'won’t'], ['I', 'won’t', 'be', 'late.'], ['She', 'is coming', 'today.'], ['He', 'is bringing', 'bread.']], [
            ['«Will» va antes del verbo para hablar de lo que viene: «will go», irá.', [0, 1]],
            ['«Won’t» junta «will not» y suena «uóunt».', [2, 3, 4]],
            ['«I won’t be late» quiere decir: no llegaré tarde.', [5, 6, 7, 8]],
            ['Con «is» y -ing se anuncia un plan cercano: «She is coming today».', [9, 10, 11]],
            ['«He is bringing bread»: él va a traer pan.', [12, 13, 14]],
            ['La palabra de tiempo y el sentido dicen si es ahora o más tarde.', [11]],
          ], 'Will y won’t hablan del futuro; am, is o are con -ing pueden anunciar un plan.'),
          toca('Toca las oraciones que hablan del **futuro**.', [0, 2], ['We won’t leave early.', 'I lost (perdí) my keys (llaves).', 'She will travel (viajar) soon.', 'He cooks every day.'],
            'Busca la palabra que anuncia lo que todavía no pasa.', '«Won’t leave» y «will travel» miran hacia adelante.')],
        ['Paso a paso: reconocer cada tiempo',
          mira('Cuatro formas del mismo verbo. El **ayudante** que va antes te dice cuál es.', [['She', 'sang', 'a song.'], ['She', 'was singing', 'at noon.'], ['She', 'has sung', 'many songs.'], ['She', 'won’t sing', 'tomorrow.']], [
            ['«Sang», cantó, es una acción terminada: en inglés, «a finished action».', [1], { 0: 'terminada' }],
            ['«Was singing», estaba cantando: «an action in progress», en curso.', [4], { 1: 'en curso' }],
            ['La señal de lo que estaba en curso es «was» o «were» con -ing.', [4]],
            ['«Has sung» es «something until now»: algo que llega hasta hoy.', [7], { 2: 'hasta hoy' }],
            ['«Won’t sing», no cantará, es «something about the future».', [10], { 3: 'futuro' }],
            ['«In the past» es en el pasado: así se completan esas etiquetas.', [1, 4]],
          ], 'Pasado simple: terminado. Was -ing: en curso. Has: hasta hoy. Will o won’t: futuro.'),
          margen('Pon al margen qué cuenta cada oración.', ['a finished action', 'in progress in the past', 'something until now', 'about the future'], [1, 3, 0, 2],
            ['We were eating rice.', 'It will be cold.', 'My dad repaired the door.', 'I have found my pen.'], 'En cada línea busca el ayudante; si no hay, mira la forma del verbo.',
            '«Were eating» en curso, «will be» futuro, «repaired» terminado, «have found» hasta hoy.')],
        ['Paso a paso: he, him y it',
          mira('Los **pronombres** son palabras cortas que evitan repetir un nombre.', [['Iván', 'has', 'an apple.'], ['He', 'washes it.'], ['Lucía', 'sees', 'Iván.'], ['She', 'talks to him.']], [
            ['«He» reemplaza a un hombre: en la segunda línea, a Iván.', [3, 0]],
            ['«It» reemplaza a una cosa o a un animal: aquí, a la manzana.', [4, 2]],
            ['«Washes it» es la lava: ¿qué se lava aquí? La manzana.', [4, 2]],
            ['«She» es Lucía, la mujer que habla en la última línea.', [8, 5]],
            ['«Him» también es él, cuando recibe la acción: habla con él.', [9, 7]],
            ['Prueba: pon el nombre en lugar del pronombre y mira si tiene sentido.', [3, 9]],
            ['Entre dos cosas, escoge la que sí puede recibir esa acción.', [4]],
          ], 'He y him: un hombre; she: una mujer; it: una cosa. Prueba cuál encaja con la acción.'),
          toca('«Sofía has a pencil and a book. She reads it.» Toca lo que reemplaza **it**.', [2], ['Sofía', 'a pencil', 'a book'],
            'Mira la acción y pregunta con cuál cosa tiene sentido.', 'Lo que se lee es el libro: ahí «it» es «a book».')],
        ['Paso a paso: decir lo mismo con otras palabras',
          mira('Dos expresiones pueden contar **casi lo mismo**. Primero hay que saber qué dice cada una.', [['big', '=', 'large'], ['begin', '=', 'start'], ['quick', '=', 'fast'], ['I do not live there any more.'], ['He stopped smoking.'], ['discover', 'complete', 'lose'], ['little', '=', 'small'], ['end', '=', 'finish'], ['glad', '=', 'happy']], [
            ['«Big» y «large» quieren decir grande: son sinónimos.', [0, 2]],
            ['«Begin» y «start» son empezar; «quick» y «fast», rápido.', [3, 5, 6, 8]],
            ['«Not any more» es ya no: ya no vivo allá.', [9]],
            ['«Stopped smoking» es dejó de fumar: «stop» con -ing es dejar de.', [10]],
            ['«Discover» es descubrir, «complete», completar, y «lose», perder: «lost».', [11, 12, 13]],
            ['«Little» y «small» son pequeño; «end» y «finish», terminar; «glad» y «happy», contento.', [14, 16, 17, 19, 20, 22]],
            ['El reemplazo va en el mismo tiempo: si una está en pasado, la otra también.', [3, 5]],
          ], 'Sinónimo: otra forma de decir la misma idea, en el mismo tiempo.'),
          margen('Pon al margen la palabra que puede reemplazar a una de cada oración.', ['small', 'finish', 'happy'], [2, 0, 1],
            ['She is glad today.', 'It is a little dog.', 'We end at two.'], 'En cada línea hay una palabra que tiene un sinónimo.',
            '«Glad» equivale a «happy», «little» a «small» y «end» a «finish».')],
        ['Paso a paso: ordenar una historia',
          mira('Para ordenar lo que pasó, busca **edades, años** y palabras de tiempo.', [['As a child,', 'Rosa planted a tree.'], ['Later,', 'her family moved away.'], ['Ten years later,', 'she saw the tree again.'], ['Yesterday,', 'she cleaned the garden.'], ['Tomorrow', 'she will pick the fruit.']], [
            ['«As a child», de niña, es lo más antiguo: sembró un árbol.', [0, 1], { 0: '1' }],
            ['«Later», más tarde, su familia se fue a otro lugar.', [2, 3], { 1: '2' }],
            ['«Ten years later», diez años después, volvió a ver el árbol.', [4, 5], { 2: '3' }],
            ['«Yesterday», ayer, ya está muy cerca de hoy.', [6, 7], { 3: '4' }],
            ['«Tomorrow», con «will», va de último: todavía no pasa.', [8, 9], { 4: '5' }],
            ['Orden: lo antiguo, lo que vino después, lo reciente y al final los planes.', [0, 2, 4, 6, 8]],
          ], 'Las palabras de tiempo ordenan la historia; lo que lleva will queda al final.'),
          margen('Pon el orden en que pasa: 1, 2 o 3.', ['1', '2', '3'], [2, 0, 1],
            ['Tonight Leo will play.', 'As a boy (de niño), he learned the guitar.', 'Last week he practised a lot.'], 'Compara las palabras de tiempo y fíjate cuál lleva «will».',
            'Primero la infancia, luego la semana pasada y al final esta noche.')],
        ['Paso a paso: la oración que desmiente',
          mira('Una frase **falsa** se desmiente con la oración del texto que cuenta **otra cosa**.', [['The shop opens at nine.'], ['Mrs. Díaz sells flowers.'], ['She never works on Mondays.'], ['“The shop opens at seven.”'], ['“She sells bread.”']], [
            ['Las comillas de abajo son frases falsas. Hay que cazar la prueba.', [3, 4]],
            ['La primera falsa habla de una hora: busca la hora en el texto.', [3]],
            ['«At nine», a las nueve: esa oración desmiente lo de las siete.', [0], { 0: 'prueba' }, [3]],
            ['La otra falsa habla de lo que se vende: pan, «bread».', [4]],
            ['«Sells flowers», vende flores: esa es la prueba.', [1], { 1: 'prueba' }, [4]],
            ['Ojo con «not», «never» y los números: pueden voltear la idea.', [2]],
          ], 'Mira de qué habla la frase falsa y busca la oración del texto sobre ese mismo tema.'),
          toca('Es falso que «Lalo walks to school». Toca la oración que lo **desmiente**.', [1], ['Lalo gets up early.', 'He takes the bus to school.', 'His school is big.'],
            'Busca la oración que cuenta cómo llega.', 'Si toma el bus, no va caminando.')],
        ['Errores que quitan puntos con los tiempos',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['I have seen him yesterday.', 'I saw him yesterday.'], ['She has went home.', 'She has gone home.'], ['If it will rain, we stay.', 'If it rains, we will stay.'], ['They was playing.', 'They were playing.'], ['He didn’t came.', 'He didn’t come.']], [
            ['«Yesterday» cierra el momento: va pasado simple, «I saw him».', [1], undefined, [0]],
            ['«Has» pide participio: «gone», ido. «Went» no sirve ahí.', [3], undefined, [2]],
            ['Tras «if» va el presente; «will» pasa a la otra parte.', [5], undefined, [4]],
            ['«They» son varios: van con «were».', [7], undefined, [6]],
            ['Después de «didn’t», el verbo vuelve a su forma normal: «come».', [9], undefined, [8]],
            ['Antes de escoger, mira la palabra de tiempo y el ayudante.', [1, 3, 5, 7, 9]],
          ], 'Yesterday sin have; has + participio; if sin will; they were; didn’t + forma normal.'),
          toca('Toca las **dos** oraciones bien escritas.', [1, 3], ['We have visit the museum.', 'We have visited the museum.', 'Last year we have gone there.', 'Last year we went there.'],
            'Revisa qué va después de «have» y qué pide «last year».', '«Have visited» usa participio y «last year» pide pasado simple.')],
      ],
    },
    practica: {
      'Paso a paso: ¿antes, hoy o después?': ['linea-vida'],
      'Paso a paso: ¿terminó o sigue?': ['genero-o-cita'],
      'Paso a paso: reconocer cada tiempo': ['pista-tipo'],
      'Paso a paso: he, him y it': ['tira-referente'],
      'Paso a paso: decir lo mismo con otras palabras': ['cambia-palabra'],
      'Paso a paso: ordenar una historia': ['pasos-del-proceso'],
      'Paso a paso: la oración que desmiente': ['descarta-prueba'],
    },
    cierre: 'Mira el verbo y la palabra de tiempo: así sabes si terminó, estaba pasando, llega hasta hoy o viene.',
  });

  // ============================================================================================================ 2 · Small words that matter
  xpDetalla('icf-en-gramatica-2', {
    antes: [
      ['Desde cero: la finca de café',
        mira('Empecemos desde cero con las **cosas** de una finca de café.', [['coffee', 'farm', 'farmer'], ['mountain', 'plant', 'tree'], ['banana', 'sun', 'shade'], ['fruit', 'bean', 'harvest'], ['basket', 'bag', 'cup'], ['red', 'green', 'white']], [
          ['«Coffee» es café, «farm», finca, y «farmer», quien la trabaja.', [0, 1, 2]],
          ['«Mountain» es montaña, «plant», mata o planta, y «tree», árbol.', [3, 4, 5]],
          ['«Banana» es banano, «sun», sol, y «shade», sombra.', [6, 7, 8]],
          ['«Fruit» es fruto, «bean», grano, y «harvest», cosecha.', [9, 10, 11]],
          ['«Basket» es canasto, «bag», bolsa o costal, y «cup», taza.', [12, 13, 14]],
          ['«Red» es rojo, «green», verde, y «white», blanco.', [15, 16, 17]],
        ], 'farm finca, shade sombra, bean grano, harvest cosecha, basket canasto.'),
        mira('Y las palabras de las **personas** que visitan la finca.', [['visitor', 'family', 'tour'], ['house', 'space', 'money'], ['shoes', 'hat', 'lunch'], ['photo', 'postcard', 'machine'], ['metre', 'above', 'sea level'], ['region', 'city']], [
          ['«Visitor» es visitante, «family», familia, y «tour», recorrido guiado.', [0, 1, 2]],
          ['«House» es casa, «space», espacio, y «money», plata.', [3, 4, 5]],
          ['«Shoes» son zapatos, «hat», sombrero, y «lunch», almuerzo.', [6, 7, 8]],
          ['«Photo» es foto, «postcard», tarjeta postal, y «machine», máquina.', [9, 10, 11]],
          ['«Above sea level» es sobre el nivel del mar, y se mide en «metres».', [12, 13, 14]],
          ['«Region» es región, la zona de la que se habla, y «city», ciudad.', [15, 16]],
        ], 'visitor visitante, space espacio, money plata, machine máquina, region región.'),
        margen('Vuelve a las cosas de la finca: pon al margen cada significado.', ['sombra', 'cosecha', 'canasto', 'taza'], [3, 0, 1, 2],
          ['cup', 'shade', 'harvest', 'basket'], 'Piensa en el camino del café: la mata, la recogida y la bebida.',
          'cup taza, shade sombra, harvest cosecha y basket canasto.')],
      ['Desde cero: lo que se hace en la finca',
        mira('Ahora los **verbos**: las acciones que verás en el texto del café.', [['grow', 'need', 'pick'], ['fill', 'wash', 'dry'], ['move', 'cover', 'sell'], ['pay', 'get', 'choose'], ['learn', 'walk', 'drink'], ['book', 'bring', 'wear'], ['ask', 'include', 'taste']], [
          ['«Grow» es crecer, «need», necesitar, y «pick», recoger frutos.', [0, 1, 2]],
          ['«Fill» es llenar, «wash», lavar, y «dry», secar.', [3, 4, 5]],
          ['«Move» es mover, «cover», tapar, y «sell», vender; su pasado es «sold».', [6, 7, 8]],
          ['«Pay» es pagar, «get», recibir, y «choose», escoger.', [9, 10, 11]],
          ['«Learn» es aprender, «walk», caminar, y «drink», tomar.', [12, 13, 14]],
          ['«Book» como verbo es reservar; «bring», traer, y «wear», llevar puesto.', [15, 16, 17]],
          ['«Ask» es preguntar o pedir, «include», incluir, y «taste», saber a algo.', [18, 19, 20]],
        ], 'pick recoger, dry secar, cover tapar, book reservar, wear llevar puesto, taste saber a.'),
        margen('Pon al margen qué quiere decir cada grupo.', ['tapar la mesa', 'llenar un costal', 'reservar un cuarto', 'vender el café'], [3, 2, 1, 0],
          ['sell the coffee', 'book a room', 'fill a bag', 'cover the table'], 'Empieza por el primer verbo de cada grupo.',
          'sell vender, book reservar, fill llenar y cover tapar.')],
      ['Desde cero: cómo, cuándo y cuánto',
        mira('Estas palabras pequeñas dicen **cómo** es algo, **cuándo** pasa o **cuánto** hay.', [['ready', 'bitter', 'sweet'], ['easy', 'difficult', 'hard'], ['every few hours', 'finally', 'at once'], ['too much', 'a lot of', 'only'], ['less than', 'even', 'half'], ['should', 'must', 'by hand']], [
          ['«Ready» es listo, «bitter», amargo, y «sweet», dulce.', [0, 1, 2]],
          ['«Easy» es fácil y «difficult», difícil: son contrarios.', [3, 4]],
          ['«Hard» es duro; si hablas de un oficio, es pesado, de mucho esfuerzo.', [5]],
          ['«Every few hours» es cada pocas horas, «finally», por último, y «at once», ya mismo.', [6, 7, 8]],
          ['«Too much» es demasiado, «a lot of», mucho, y «only», solamente.', [9, 10, 11]],
          ['«Less than» es menos de, «half», la mitad, y «even», incluso; con «not», ni siquiera.', [12, 13, 14]],
          ['«Should» es conviene, «must», hay que, y «by hand», a mano.', [15, 16, 17]],
        ], 'ready listo, bitter amargo, at once ya mismo, half la mitad, should conviene.'),
        mira('Unas pocas más y quedas listo para leer.', [['select', 'throw away'], ['immediately'], ['among', 'between'], ['about five', 'most people'], ['before']], [
          ['«Select» es seleccionar y «throw away», botar a la basura.', [0, 1]],
          ['«Immediately» es enseguida, sin esperar nada.', [2]],
          ['«Among» es en medio de muchos; «between», entre dos límites o por en medio de un camino.', [3, 4]],
          ['«About five» es más o menos cinco.', [5]],
          ['«Most people» es la mayoría de la gente.', [6]],
          ['«Before» quiere decir antes de, o antes de que.', [7]],
        ], 'select seleccionar, throw away botar, among entre, most la mayoría.'),
        margen('Vuelve a la primera tanda: pon el significado de cada palabra.', ['solamente', 'la mitad', 'amargo', 'listo'], [2, 3, 0, 1],
          ['bitter', 'ready', 'only', 'half'], 'Piensa en un café sin azúcar y en las cantidades.',
          'bitter amargo, ready listo, only solamente y half la mitad.')],
    ],
    luego: {
      'In, on, at': [
        ['Paso a paso: from, for, during y before',
          mira('Cuatro palabras de **tiempo**. La clave está en lo que viene **después**.', [['from', 'Monday', 'to', 'Friday'], ['for', 'two', 'weeks'], ['during', 'the match'], ['Wash your hands', 'before', 'you eat.']], [
            ['«From… to» marca dónde empieza y dónde acaba: de lunes a viernes.', [0, 1, 2, 3]],
            ['«For» mide cuánto dura algo: por dos semanas.', [4, 5, 6]],
            ['Detrás de «for» suele venir un número con horas, días o semanas.', [5, 6]],
            ['«During» va con algo que ocurre: durante el partido, «the match».', [7, 8]],
            ['«Before» pone una cosa antes de otra: lávate las manos antes de comer.', [9, 10, 11]],
            ['Detrás de «before» puede venir una acción completa: «you eat».', [10, 11]],
          ], 'From… to: de un punto a otro. For: cuánto dura. During: un evento. Before: antes de algo.'),
          toca('«She stayed with us ___ six days.» Toca la palabra que completa.', [2], ['from', 'during', 'for', 'to'],
            'Fíjate en lo que sigue al hueco: hay un número.', 'Con una cantidad de días se usa «for».'),
          margen('Pon al margen la palabra de cada hueco.', ['from… to', 'during', 'before'], [1, 2, 0],
            ['We heard thunder (truenos) ___ the storm.', 'Close the door ___ you leave.', 'We study ___ eight ___ ten.'], 'Mira qué viene después: un evento, una acción o dos horas.',
            '«During the storm», «before you leave» y «from eight to ten».')],
      ],
      '¿Se puede contar?': [
        ['Paso a paso: contar o medir',
          mira('La prueba es sencilla: ¿se puede poner un **número** delante de la palabra?', [['one chair', 'two chairs'], ['rice', 'bread', 'milk'], ['a kilo of rice', 'two glasses of milk'], ['many chairs', 'a few chairs'], ['much rice', 'a little rice']], [
            ['«One chair», «two chairs», una silla, dos sillas: se cuentan.', [0, 1]],
            ['«Rice», «bread» y «milk» son arroz, pan y leche: no se dice «two rices».', [2, 3, 4]],
            ['Se miden con kilos o vasos, pero la palabra sola no se cuenta.', [5, 6]],
            ['Para lo que se cuenta: «many», muchas, o «a few», unas pocas.', [7, 8]],
            ['Para lo que no se cuenta: «much», mucho, o «a little», un poco.', [9, 10]],
            ['Lo que se cuenta tiene plural; lo que se mide, casi nunca.', [1, 2]],
          ], 'Si admite número y plural: many o a few. Si se mide: much o a little.'),
          margen('Pon al margen qué palabras le sirven a cada una.', ['many / a few', 'much / a little'], [1, 0],
            ['sugar (azúcar)', 'pencils (lápices)'], 'Intenta poner «two» delante de cada palabra en inglés.',
            '«Sugar» se mide; «pencils» se cuentan.')],
      ],
      'Unir ideas': [
        ['Paso a paso: resultado, causa o sorpresa',
          mira('Lee **las dos ideas** por separado y pregunta qué hace la segunda con la primera.', [['The road was closed,', 'so', 'we walked.'], ['We stayed inside', 'because', 'it was cold.'], ['She ran fast,', 'although', 'her leg hurt.'], ['Call me', 'before', 'you leave.'], ['Tea', 'or', 'coffee?']], [
            ['El camino estaba cerrado y por eso caminamos: «so» trae el resultado.', [0, 1, 2], { 0: 'resultado' }],
            ['Nos quedamos adentro; el frío lo explica: «because» trae la causa.', [3, 4, 5], { 1: 'causa' }],
            ['Corrió rápido aunque le dolía la pierna: nadie lo esperaba, «although».', [6, 7, 8], { 2: 'sorpresa' }],
            ['«Before» habla de orden en el tiempo: llámame antes de irte.', [9, 10, 11], { 3: 'tiempo' }],
            ['«Or» es o: sirve para escoger entre dos cosas.', [12, 13, 14], { 4: 'escoger' }],
            ['Si cambias una palabra por otra, la oración puede quedar sin sentido.', [1, 4, 7]],
          ], 'So: resultado. Because: causa. Although: lo que no se esperaba. Before: antes. Or: escoger.'),
          margen('Pon la palabra que une cada pareja de ideas.', ['so', 'because', 'although'], [0, 2, 1],
            ['I was thirsty (con sed), ___ I drank water.', 'He passed, ___ he did not study.', 'They are happy ___ they won.'], 'Pregunta si la segunda idea es lo que pasó después, el motivo o algo raro.',
            'Tener sed lleva a tomar agua; pasar sin estudiar sorprende; ganar explica la alegría.')],
        ['Paso a paso: they, them e it',
          mira('Para no repetir, el inglés usa **pronombres**. Primero cuenta: ¿uno o varios?', [['The cats', 'are hungry.'], ['Feed', 'them.'], ['The lamp', 'is new.'], ['Do not break', 'it.']], [
            ['«Them» reemplaza a varios que reciben la acción.', [3]],
            ['«Feed them» es aliméntalos. ¿A quiénes? A los gatos.', [2, 3, 0]],
            ['«It» reemplaza a una sola cosa o a un animal.', [7]],
            ['«Do not break it»: no la rompas. Se habla de la lámpara.', [6, 7, 4]],
            ['«They» también son varios, pero ellos hacen la acción: «They are hungry».', [0, 1]],
            ['Comprueba con el verbo: ¿qué cosa puede recibir esa acción?', [2, 6]],
          ], 'They y them: varios. It: uno. Comprueba que la acción tenga sentido.'),
          toca('«I have a window and two chairs. I carry them.» Toca lo que reemplaza **them**.', [2], ['I', 'a window', 'two chairs'],
            'Esa palabra solo sirve cuando son varios.', '«Them» son las dos sillas.')],
        ['Paso a paso: encontrar el párrafo',
          mira('No hace falta releer todo: el **comienzo** de cada párrafo anuncia su tema.', [['My town is high in the mountains.'], ['Every Sunday there is a market.'], ['In the evening, bands play in the square.'], ['The old church needs new windows.']], [
            ['Pregunta «Where is the town?», ¿dónde queda?: es un lugar, párrafo uno.', [0], { 0: 'lugar' }],
            ['«What can you buy?», ¿qué se puede comprar?: el mercado, párrafo dos.', [1], { 1: 'compras' }],
            ['«Who plays at night?», ¿quién toca de noche?: las bandas, párrafo tres.', [2], { 2: 'música' }],
            ['«What does the church need?», ¿qué necesita la iglesia?: el cuatro.', [3], { 3: 'iglesia' }],
            ['«When» es cuándo: pide un momento o una hora.', [3]],
            ['«What happens?» es ¿qué pasa?: busca el comienzo que cuenta ese hecho.', [0, 1, 2, 3]],
            ['Une una palabra de la pregunta con la misma idea del comienzo.', [0, 1, 2, 3]],
          ], 'Entiende qué pide la pregunta y busca el comienzo que habla de ese tema.'),
          margen('Pon cada pregunta en el párrafo donde buscarías la respuesta.', ['When does it close?', 'Where is the school?', 'What do children learn?'], [1, 2, 0],
            ['Our school is next to the river.', 'There, children learn to swim.', 'The doors close at two.'], 'Fíjate en la palabra con que empieza cada pregunta.',
            'El lugar está en el uno, lo que aprenden en el dos y la hora en el tres.')],
        ['Paso a paso: cambiar sin cambiar la idea',
          mira('Para reemplazar una palabra, **pon cada opción** en el hueco y lee la oración entera.', [['The coffee is', 'bitter.'], ['not sweet', 'sweet'], ['Come', 'at once.'], ['immediately', 'tomorrow']], [
            ['Hay que cambiar «bitter», amargo, sin cambiar lo que se cuenta.', [1]],
            ['«Not sweet», no dulce, deja la idea igual.', [2, 1]],
            ['«Sweet», dulce, es lo contrario: se tacha.', [], undefined, [3]],
            ['«At once» es ya mismo, y «immediately» dice lo mismo.', [5, 6]],
            ['«Tomorrow», mañana, cuenta otra cosa: no sirve.', [], undefined, [7]],
            ['La trampa: el contrario cabe en la gramática, pero cambia la idea.', [1, 2]],
          ], 'Prueba cada opción: debe contar lo mismo, no lo contrario.'),
          toca('«The homework is ready.» Toca lo que dice **lo mismo** que «ready».', [0], ['finished', 'empty (vacía)', 'not ready'],
            'Descarta la contraria y la que habla de otra cosa.', '«Ready», listo, aquí cuenta lo mismo que «finished», terminado.')],
        ['Paso a paso: la prueba que desmiente',
          mira('Ante una frase **falsa**, busca en el texto su **tema** y compara los detalles.', [['The museum opens only on weekends.'], ['Children enter for free.'], ['The guides speak slowly.'], ['“It opens every day.”'], ['“Children buy a ticket.”']], [
            ['La primera frase falsa habla de los días en que abre.', [3]],
            ['El texto dice «only on weekends», solo los fines de semana.', [0], { 0: 'prueba' }],
            ['«Only», solamente, desmiente «every day», todos los días.', [0], undefined, [3]],
            ['La otra habla de niños y de boleta, «ticket»: busca «children».', [4, 1]],
            ['«For free» es gratis: entonces no compran boleta.', [1], { 1: 'prueba' }, [4]],
            ['Mira bien palabras como «only», «not», «never» y «free».', [0, 1]],
          ], 'Busca el mismo tema en el texto y mira la palabra que voltea la idea.'),
          toca('Es falso que «The park is empty at night». Toca la oración que lo **desmiente**.', [1], ['The park is next to the church.', 'Many people walk there at night.', 'It has tall trees.'],
            'Busca la oración que habla de la misma hora del día.', 'Si mucha gente camina allí de noche, no está vacío.')],
        ['Errores que quitan puntos con las palabras cortas',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['in Monday', 'on Monday'], ['many rice', 'a lot of rice'], ['because of it rained', 'because it rained'], ['for Monday to Friday', 'from Monday to Friday'], ['Although it rained, but we went.', 'Although it rained, we went.']], [
            ['Los días van con «on»: «on Monday».', [1], undefined, [0]],
            ['El arroz no se cuenta: nada de «many»; sirve «a lot of».', [3], undefined, [2]],
            ['Antes de una oración con verbo va «because», sin «of».', [5], undefined, [4]],
            ['La pareja es «from… to», no «for… to».', [7], undefined, [6]],
            ['Con «although» no se pone además «but»: sobra uno.', [9], undefined, [8]],
            ['Revisa la palabra corta y lo que viene justo después.', [1, 3, 5, 7, 9]],
          ], 'On con días, much o a lot of con lo que se mide, from… to, y nunca although con but.'),
          toca('Toca las **dos** oraciones bien escritas.', [1, 3], ['I have much books.', 'I have many books.', 'The class is in nine.', 'The class is at nine.'],
            'Revisa si la cosa se cuenta y qué palabra va con una hora.', 'Los libros llevan «many» y las horas llevan «at».')],
      ],
    },
    practica: {
      'Paso a paso: from, for, during y before': ['pista-tipo'],
      'Paso a paso: contar o medir': ['genero-o-cita'],
      'Paso a paso: resultado, causa o sorpresa': ['bisagras'],
      'Paso a paso: they, them e it': ['tira-referente'],
      'Paso a paso: encontrar el párrafo': ['donde-mirar'],
      'Paso a paso: cambiar sin cambiar la idea': ['cambia-palabra'],
      'Paso a paso: la prueba que desmiente': ['descarta-prueba'],
    },
    cierre: 'Cada palabra pequeña tiene un oficio: lugar, tiempo, cantidad o unión. Lee la oración entera.',
  });

  // ============================================================================================================ 3 · Comparing things
  xpDetalla('icf-en-gramatica-3', {
    antes: [
      ['Desde cero: dos hermanas, dos ciudades',
        mira('Empecemos desde cero con las **cosas** que se comparan en esta lección.', [['sister', 'mother', 'father'], ['city', 'town', 'capital'], ['museum', 'concert', 'traffic'], ['sea', 'fish', 'food'], ['trip', 'month', 'weekend'], ['jacket', 'internet', 'service']], [
          ['«Sister» es hermana, «mother», mamá, y «father», papá.', [0, 1, 2]],
          ['«City» es ciudad, «town», pueblo, y «capital», la ciudad principal del país.', [3, 4, 5]],
          ['«Museum» es museo, «concert», concierto, y «traffic», tráfico.', [6, 7, 8]],
          ['«Sea» es mar, «fish», pescado, y «food», comida.', [9, 10, 11]],
          ['«Trip» es viaje o trayecto, «month», mes, y «weekend», fin de semana.', [12, 13, 14]],
          ['«Jacket» es chaqueta, «internet» es internet, y «service», servicio.', [15, 16, 17]],
        ], 'city ciudad, town pueblo, sea mar, trip trayecto, jacket chaqueta.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['pueblo', 'comida', 'trayecto', 'mar'], [2, 0, 3, 1],
          ['trip', 'town', 'sea', 'food'], 'Piensa cuáles son lugares y cuáles no.',
          'trip trayecto, town pueblo, sea mar y food comida.')],
      ['Desde cero: cómo es cada cosa',
        mira('Los **adjetivos** dicen cómo es algo. Estos son los que vas a comparar.', [['big', 'small', 'tiny'], ['hot', 'cold', 'high'], ['cheap', 'expensive'], ['near', 'far'], ['quiet', 'loud', 'relaxed'], ['lazy', 'tired', 'stubborn'], ['bored', 'exciting', 'terrible']], [
          ['«Big» es grande, «small», pequeño, y «tiny», diminuto.', [0, 1, 2]],
          ['«Hot» es caliente o caluroso, «cold», frío, y «high», alto.', [3, 4, 5]],
          ['«Cheap» es barato y «expensive», caro.', [6, 7]],
          ['«Near» es cerca y «far», lejos.', [8, 9]],
          ['«Quiet» es callado o tranquilo, «loud», ruidoso, y «relaxed», relajado.', [10, 11, 12]],
          ['«Lazy» es perezoso, «tired», cansado, y «stubborn», terco.', [13, 14, 15]],
          ['«Bored» es aburrido, así se siente alguien; «exciting», emocionante; «terrible», espantoso.', [16, 17, 18]],
        ], 'tiny diminuto, high alto, quiet tranquilo, loud ruidoso, stubborn terco.'),
        margen('Pon al margen qué quiere decir cada adjetivo.', ['terco', 'diminuto', 'ruidoso', 'perezoso'], [2, 0, 1, 3],
          ['loud', 'stubborn', 'tiny', 'lazy'], 'Piensa primero cuál habla de tamaño y cuál de sonido.',
          'loud ruidoso, stubborn terco, tiny diminuto y lazy perezoso.')],
      ['Desde cero: lo que hacen y dicen',
        mira('Y los **verbos** y expresiones de la historia de las dos hermanas.', [['grow up', 'visit', 'wear'], ['laugh at', 'leave', 'arrive'], ['argue', 'say', 'think'], ['listen', 'wait', 'spend'], ['on foot', 'close', 'everything'], ['never', 'however', 'on the other hand'], ['I can’t wait', 'earn', 'whole']], [
          ['«Grow up» es criarse, «visit», visitar, y «wear», llevar puesto.', [0, 1, 2]],
          ['«Laugh at» es reírse de, «leave», salir, y «arrive», llegar.', [3, 4, 5]],
          ['«Argue» es discutir, «say», decir (pasado «said»), y «think», creer.', [6, 7, 8]],
          ['«Listen» es escuchar, «wait», esperar, y «spend», pasar un tiempo.', [9, 10, 11]],
          ['«On foot» es a pie, «close», cercano, y «everything», todo.', [12, 13, 14]],
          ['«Never» es nunca; «however», sin embargo; «on the other hand», por otro lado.', [15, 16, 17]],
          ['«I can’t wait» es no veo la hora, «earn», ganar plata, y «whole», entero.', [18, 19, 20]],
        ], 'argue discutir, spend pasar tiempo, on foot a pie, never nunca, however sin embargo.'),
        margen('Pon al margen qué quiere decir cada verbo.', ['discutir', 'salir', 'pasar un tiempo'], [2, 0, 1],
          ['spend', 'argue', 'leave'], 'Recuerda en qué grupo salió cada uno: pelear, irse o quedarse un rato.',
          'spend pasar un tiempo, argue discutir y leave salir.')],
    ],
    luego: {
      'Igual o menos': [
        ['Paso a paso: la misma idea con otras palabras',
          mira('Una comparación se puede decir de **otra forma**. Primero mira quién tiene **más**.', [['My bag is not as heavy as yours.'], ['Your bag is heavier.'], ['My bag is heavier.'], ['huge', '=', 'very big'], ['great', '=', 'very good']], [
            ['Mi bolso no es tan pesado, «heavy», como el tuyo.', [0]],
            ['Entonces el tuyo pesa más: «heavier» cuenta lo mismo.', [1], { 1: 'sirve' }],
            ['La que dice que el mío pesa más lo voltea: se tacha.', [], undefined, [2]],
            ['Una palabra puede valer por dos: «huge» es muy grande.', [3, 4, 5]],
            ['Lo mismo pasa con «great», que es muy bueno.', [6, 7, 8]],
            ['Antes de escoger, di en español quién tiene más y quién menos.', [0, 1]],
          ], 'Dos frases dicen lo mismo si dejan arriba y abajo a las mismas cosas.'),
          toca('Toca la que dice **lo mismo** que «Pablo is not as old as Rita».', [1], ['Pablo is older than Rita.', 'Rita is older than Pablo.', 'They are the same age.'],
            'Primero decide quién tiene menos años.', 'Si Pablo no llega a la edad de Rita, ella es mayor.')],
      ],
      'El más de todos': [
        ['Paso a paso: ¿dos o el primero de todos?',
          mira('Hay dos tareas distintas: **comparar dos** o **escoger el primero** de un grupo.', [['Lima is', 'warmer than', 'Tunja.'], ['This is', 'the cheapest', 'shop.'], ['Eva is', 'as clever as', 'her aunt.'], ['It was', 'the most boring', 'day of my life.']], [
            ['«Than», que, avisa que se comparan dos: Lima es más cálida que Tunja.', [1, 0, 2], { 0: 'dos' }],
            ['«The cheapest», la más barata: se escoge una entre todas las tiendas.', [4, 5], { 1: 'el primero' }],
            ['«As… as», tan como, compara dos: Eva es tan lista, «clever», como su tía.', [7, 8], { 2: 'dos' }],
            ['«The most boring», el más aburrido: es el primero de todos los días.', [10], { 3: 'el primero' }],
            ['«Of my life», de mi vida, confirma que se escoge entre muchos.', [11]],
            ['En inglés: «comparing two» es comparar dos y «the top one», el primero.', [1, 4]],
          ], 'Than y as… as comparan dos; the con -est o the most escoge el primero de un grupo.'),
          margen('Pon al margen qué hace cada frase.', ['comparing two', 'the top one'], [1, 0],
            ['the oldest house in town', 'taller than my dad'], 'Mira las palabras que rodean al adjetivo: ¿cuántos entran en juego?',
            'La casa gana entre todas las del pueblo; la estatura se compara solo con papá.')],
        ['Paso a paso: voltear la comparación',
          mira('Si cambias **quién va primero**, la palabra que compara tiene que **voltearse**.', [['The tower is taller than the church.'], ['The church is shorter than the tower.'], ['My town has fewer parks than Cali.'], ['In my town the number of parks is lower.'], ['This road is better.', 'The other road is worse.']], [
            ['La torre es más alta, «taller», que la iglesia.', [0]],
            ['Visto desde la iglesia, ella es más baja, «shorter».', [1], { 1: 'volteada' }],
            ['«Fewer parks» es menos parques: se cuentan cosas.', [2]],
            ['«The number is lower» dice que la cantidad es menor; «higher», que es mayor.', [3]],
            ['«Better», mejor, y «worse», peor, también son una pareja de contrarios.', [4, 5]],
            ['Si ninguno tiene ventaja se dice «the same», lo mismo.', [0, 1]],
          ], 'Al cambiar el sujeto se usa la palabra contraria; con cantidades, higher o lower.'),
          toca('«A plane (avión) is faster than a boat.» Toca cómo es el **barco** frente al avión.', [1], ['faster', 'slower', 'as fast'],
            'Si el avión gana en velocidad, piensa qué le queda al barco.', 'El barco es «slower», más lento.'),
          margen('En la finca A hay diez perros y en la B, dos. En A hay un gato y en B, nueve. Compara la B.', ['higher', 'lower'], [1, 0],
            ['In B, the number of dogs is ___.', 'In B, the number of cats is ___.'], 'Compara en cada línea la cantidad de B con la de A.',
            'En B hay menos perros, «lower», y más gatos, «higher».')],
        ['Paso a paso: ¿de cuál de las dos habla?',
          mira('Cuando un texto habla de **dos lugares**, cada dato es de uno, del otro o de **both**, los dos.', [['My cousin lives in Tunja and I live in Neiva.'], ['Tunja is higher than my city.'], ['In Neiva, people drink more juice.'], ['Each city has a big park.']], [
            ['Primero mira quién vive dónde: yo, «I», en Neiva; mi primo en Tunja.', [0]],
            ['Para saber cuál es más alta, busca «higher»: habla de Tunja.', [1], { 1: 'Tunja' }],
            ['«My city», mi ciudad, es la de quien escribe: Neiva.', [1, 0]],
            ['Lo de tomar más jugo, «juice», está junto a Neiva.', [2], { 2: 'Neiva' }],
            ['«Each city» es cada ciudad: ese dato vale para las dos, «both».', [3], { 3: 'both' }],
          ], 'Busca la oración del dato y mira a qué lugar pertenece; si vale para ambos, es both.'),
          margen('«Cali is warm (cálida). Pasto is cool (fresca). People in both love music.» ¿De cuál habla?', ['Cali', 'Pasto', 'both'], [1, 2, 0],
            ['It is cooler.', 'People love music.', 'It is warmer.'], 'Vuelve a las tres oraciones y busca cada idea.',
            'Pasto es más fresca, Cali más cálida y la música es de las dos.')],
        ['Paso a paso: dicho, deducido o ausente',
          mira('Un dato puede estar **escrito**, **deducirse** de lo escrito o **no aparecer**.', [['Mía never eats meat.'], ['Today her aunt cooked chicken and rice.'], ['Mía had only rice.'], ['“Mía ate rice.”', '“Mía did not eat the chicken.”', '“Mía likes dogs.”']], [
            ['«It says so» es el texto lo dice: que comió arroz está escrito.', [2, 3]],
            ['«You can deduce it» es se deduce: no está igual, pero sale de las pistas.', [4]],
            ['Pistas: nunca come carne, «meat», y el pollo, «chicken», es carne.', [0, 1]],
            ['Además solo comió arroz: entonces no comió pollo.', [2, 4]],
            ['De los perros nadie habla: «it does not say», no lo dice.', [5]],
            ['No inventes: sin una pista en el texto, un dato no vale.', [0, 1, 2]],
          ], 'Escrito: it says so. Sale de pistas: you can deduce it. Sin pistas: it does not say.'),
          margen('«The pool (piscina) opens in June. It is May now.» Pon qué pasa con cada frase.', ['it says so', 'you can deduce it', 'it does not say'], [1, 2, 0],
            ['The pool is closed now.', 'The water is warm.', 'The pool opens in June.'], 'Compara cada frase con las dos oraciones y piensa en los meses.',
            'Abrir en junio está escrito; estar cerrada en mayo se deduce; del agua no se habla.')],
        ['Paso a paso: quién lo dijo',
          mira('Para saber de quién es una idea, busca el **verbo de decir** y su sujeto.', [['My friend Sol says that I talk a lot.'], ['I think that Sol is very funny.'], ['Our teacher said, “Sit down, please.”'], ['“You talk a lot.”']], [
            ['«Sol says», Sol dice: la idea que sigue es de Sol.', [0], { 0: 'Sol' }],
            ['Dice que yo hablo mucho: en el texto, «I» es quien escribe.', [0]],
            ['Dicho por Sol en voz alta sonaría «You talk a lot», tú hablas mucho.', [3, 0]],
            ['«I think», yo creo: esa idea es de quien escribe.', [1], { 1: 'writer' }],
            ['«Said», dijo, y las comillas muestran las palabras de la profesora.', [2], { 2: 'teacher' }],
            ['En «Sol says that I…», el «you» de Sol se vuelve «I» al contarlo.', [0, 3]],
          ], 'El sujeto de say, said o think es el dueño de la idea; fíjate cómo cambian I y you.'),
          margen('«Rafa says I sing badly (mal). I think Rafa dances well. Dad said, “Eat!”» ¿Quién lo diría?', ['Rafa', 'the writer', 'Dad'], [0, 2, 1],
            ['You sing badly.', 'Eat your food!', 'Rafa dances well.'], 'Busca en el texto el verbo de decir que acompaña cada idea.',
            'La crítica al canto es de Rafa, la orden es de papá y el elogio, de quien escribe.')],
        ['Paso a paso: la oración que dice que no',
          mira('Para mostrar que una frase es **falsa**, halla la oración que habla de lo mismo.', [['The library is the quietest place in town.'], ['My brother goes there twice a week.'], ['“The library is very loud.”'], ['“He goes there once a month.”']], [
            ['La primera falsa dice que la biblioteca es muy ruidosa, «loud».', [2]],
            ['El texto dice que es el lugar más tranquilo, «the quietest».', [0], { 0: 'prueba' }, [2]],
            ['La segunda falsa habla de cada cuánto va: «once a month».', [3]],
            ['«Once» es una vez y «twice», dos veces.', [1, 3]],
            ['«Twice a week», dos veces por semana, la desmiente.', [1], { 1: 'prueba' }, [3]],
            ['Compara adjetivos, números y palabras como «never» o «always», siempre.', [0, 1]],
          ], 'La prueba habla del mismo tema y trae un dato que no puede ser cierto a la vez.'),
          toca('Es falso que «Nora is the youngest in her class». Toca lo que lo **desmiente**.', [1], ['Nora likes her class.', 'Many classmates (compañeros) are younger than Nora.', 'Her class has thirty students.'],
            'Busca la oración que habla de edades.', 'Si muchos son menores que ella, no es la más joven.')],
        ['Errores que quitan puntos al comparar',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['more big', 'bigger'], ['the most cheap', 'the cheapest'], ['as taller as', 'as tall as'], ['more good than', 'better than'], ['smaller that mine', 'smaller than mine']], [
            ['«Big» es corta: lleva -er, no «more».', [1], undefined, [0]],
            ['«Cheap» es corta: «the cheapest», sin «most».', [3], undefined, [2]],
            ['Entre «as» y «as» el adjetivo va sin -er.', [5], undefined, [4]],
            ['«Good» cambia entero: «better than».', [7], undefined, [6]],
            ['Después de la comparación va «than», no «that».', [9], undefined, [8]],
            ['Revisa el largo del adjetivo y la palabra que lo acompaña.', [1, 3, 5, 7, 9]],
          ], 'Corta: -er o -est. Nunca dos marcas a la vez. Than, con a: no that.'),
          toca('Toca las **dos** oraciones bien escritas.', [1, 2], ['She is more fast than me.', 'She is faster than me.', 'It is the most expensive car.', 'It is the expensivest car.'],
            'Cuenta si cada adjetivo es corto o largo.', '«Fast» es corto y lleva -er; «expensive» es largo y lleva «most».')],
      ],
    },
    practica: {
      'Paso a paso: la misma idea con otras palabras': ['cambia-palabra'],
      'Paso a paso: ¿dos o el primero de todos?': ['genero-o-cita'],
      'Paso a paso: voltear la comparación': ['ajusta-alcance'],
      'Paso a paso: ¿de cuál de las dos habla?': ['pinta-tipos'],
      'Paso a paso: dicho, deducido o ausente': ['dice-deduce'],
      'Paso a paso: quién lo dijo': ['pinta-voces'],
      'Paso a paso: la oración que dice que no': ['descarta-prueba'],
    },
    cierre: 'Dos se comparan con than o as… as; el primero lleva the. Mira siempre quién tiene más.',
  });
}
;
//#archivo js/explora-det-icf-en-verbos.js
// Lecciones muy detalladas del mundo «icf-en-verbos» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien casi no sabe inglés: cada forma del verbo se construye desde cero, en español, con la palabra inglesa a la vista; los
// ejercicios van intercalados (`practica`) y los ejemplos son distintos de los de los ejercicios, el gimnasio y la evaluación.
{
  // ------------------------------------------------------------------------------------------------ ayudas de la hoja
  const filas = ps => ps.map(p => [].concat(p));
  // momento: [lo que dice, trozos encendidos, notas al margen { párrafo: rótulo }, trozos tachados]
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: filas(paras) },
    momentos.map(([dice, luz = [], nota, tacha]) => [dice, { luz, ...(nota ? { nota } : {}), ...(tacha ? { tacha } : {}) }]), idea);
  const margen = (texto, rotulos, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras: filas(paras), pista }, idea);
  const toca = (texto, meta, paras, pista, idea, quietos) => xpHaz('hoja', texto, { modo: 'toca', meta, paras: filas(paras), pista, ...(quietos ? { quietos } : {}) }, idea);

  // ------------------------------------------------------------------------------------------------ dibujos
  // Una semana con v.n días marcados y la palabra v.w.
  const ORDEN = [0, 3, 5, 1, 4, 2, 6];
  const semana = (v, K) => {
    const n = Math.round(v.n), marcados = ORDEN.slice(0, n);
    let h = K.t(170, 20, 'Lina eats fruit …', 's ta');
    ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].forEach((d, i) => {
      const x = 14 + i * 45, si = marcados.includes(i);
      h += K.r(x, 32, 40, 52, si ? 'fa' : 'fc', 8) + K.t(x + 20, 52, d, 's tm') + (si ? K.t(x + 20, 74, '✓', 'b') : '');
    });
    return h + K.t(170, 112, v.w || '', 'b tg') + K.t(170, 136, `${n} de 7 días`, 's tm');
  };
  // La línea del tiempo: la oración número v.i y la marca en v.p (−1 sin poner, 0 pasado, 1 costumbre, 2 ahora).
  const CUANDO = ['in the past', 'usually', 'right now'], EN = [62, 170, 278];
  const linea = frases => (v, K) => {
    const p = Math.max(-1, Math.min(2, v.p)), a = Math.floor(p), b = Math.ceil(p), f = p - a;
    const donde = i => (i < 0 ? [170, 66] : [EN[i], 100]), x = K.lerp(donde(a)[0], donde(b)[0], f), y = K.lerp(donde(a)[1], donde(b)[1], f);
    let h = K.r(10, 8, 320, 30, 'fc', 8) + K.t(170, 28, frases[Math.round(v.i)], 's ta') + K.l(30, 100, 310, 100, 'lm');
    EN.forEach((q, i) => { h += K.c(q, 100, 7, 'fa') + K.t(q, 134, CUANDO[i], 's'); });
    return h + K.c(x, y, 12, 'fg');
  };
  const mDib = (dib, texto, v, momentos, idea, alto) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  const marca = (dib, texto, v, p, alto, pista, idea) => xpHaz('dibujo', texto,
    { dib, v, metas: { p }, manijas: [{ k: 'p', min: 0, max: 2, paso: 1, et: 'momento' }], alto, pista }, idea);

  // ============================================================================================================ 1 · Every day
  const L2 = linea(['She cooked yesterday.', 'She cooks on Mondays.', 'She is cooking now.', 'He plays every afternoon.', 'They are resting at the moment.', 'Lina washes her bike on Fridays.']);
  const L3 = linea(['We rode horses last Sunday.', 'We ride horses on Sundays.', 'We are riding horses now.', 'He gave me a mango.', 'He often gives me mangoes.', 'The cat drank my milk.']);

  xpDetalla('icf-en-verbos-1', {
    antes: [
      ['Desde cero: qué es un verbo',
        mira('Empecemos desde cero. Un **verbo** es la palabra de la **acción**: lo que alguien hace.', [['wake up', 'eat', 'drink'], ['walk', 'drive', 'work'], ['talk', 'laugh', 'sleep'], ['Samuel', 'swims.']], [
          ['«Wake up», que suena «uéik ap», es despertarse.', [0]],
          ['«Eat» es comer y «drink», beber o tomar.', [1, 2]],
          ['«Walk» es caminar, «drive», manejar, y «work», trabajar.', [3, 4, 5]],
          ['«Talk» es hablar, «laugh», que suena «laf», reírse, y «sleep», dormir.', [6, 7, 8]],
          ['En «Samuel swims», Samuel hace la acción: «swims» es el verbo, nada.', [9, 10]],
        ], 'El verbo dice la acción: wake up despertarse, eat comer, drive manejar, laugh reírse, sleep dormir.'),
        mira('Quien hace la acción es el **sujeto**. En inglés va **antes** del verbo y no se puede quitar.', [['Valentina', 'dances.'], ['My cousins', 'laugh.'], ['It', 'rains.'], 'sleeps.'], [
          ['«Valentina dances»: primero quien baila y después la acción.', [0, 1]],
          ['«My cousins laugh»: mis primos se ríen. El sujeto tiene dos palabras.', [2, 3]],
          ['Hasta la lluvia necesita sujeto: «It rains» quiere decir llueve.', [4, 5]],
          ['Decir solo «sleeps» no sirve: falta saber quién duerme.', [6], undefined, [6]],
          ['Antes de mirar el verbo, pregunta siempre: ¿quién?', [0, 2, 4]],
        ], 'En inglés va primero el sujeto (quién) y luego el verbo (qué hace). El sujeto no se quita.'),
        toca('Toca el **verbo** de cada oración: la palabra de la acción.', [1, 4], [['Iván', 'drinks', 'water.'], ['The babies', 'sleep.']],
          'Busca en cada línea la palabra que dice qué se hace.', '«Drinks» es toma y «sleep», duermen: son las acciones.')],
      ['Desde cero: uno o varios',
        mira('Para el presente importa **quién** hace la acción. Hay dos grupos de sujetos.', [['I', 'you', 'we', 'they'], ['he', 'she', 'it'], ['Mr. Silva', '= he'], ['Mrs. Castro', '= she'], ['the dog', '= it'], ['my parents', '= they']], [
          ['Primer grupo: «I», «you», «we» y «they», o sea yo, tú, nosotros y ellos.', [0, 1, 2, 3]],
          ['Segundo grupo: «he», «she» e «it»: él, ella y una cosa o animal.', [4, 5, 6]],
          ['«Mr. Silva», el señor Silva, es un solo hombre: vale por «he».', [7, 8]],
          ['«Mrs. Castro», la señora Castro, vale por «she», y «the dog», el perro, por «it».', [9, 10, 11, 12]],
          ['«My parents», mis papás, son dos: valen por «they».', [13, 14]],
          ['Cambia el nombre por su pronombre y sabrás de qué grupo es.', [7, 13]],
        ], 'Un grupo: I, you, we y they. El otro: he, she, it y lo que se pueda cambiar por uno de esos tres.'),
        margen('Pon al margen el pronombre que reemplaza a cada sujeto.', ['he', 'she', 'it', 'they'], [1, 3, 2, 0],
          ['My sister Paola', 'The two boys', 'Our bus', 'Mateo'], 'Cuenta primero; después mira si es hombre, mujer o cosa.',
          'Paola es «she», los dos niños «they», el bus «it» y Mateo «he».')],
      ['Desde cero: las acciones de un día',
        mira('Un **día normal** tiene acciones que se repiten. Estas son de las que más salen.', [['get up', 'have breakfast', 'go to work'], ['have lunch', 'visit', 'read'], ['cook', 'watch', 'go to bed'], ['say hello', 'turn off the light', 'stop']], [
          ['«Get up» es levantarse y «have breakfast», desayunar.', [0, 1]],
          ['«Go to work» es ir al trabajo y «have lunch», almorzar.', [2, 3]],
          ['«Visit» es visitar y «read», leer.', [4, 5]],
          ['«Cook» es cocinar, «watch», ver, y «go to bed», acostarse.', [6, 7, 8]],
          ['«Say hello» es saludar y «turn off the light», apagar la luz.', [9, 10]],
          ['«Stop» es parar, como un bus que se detiene un rato.', [11]],
        ], 'get up es levantarse, have lunch almorzar, go to bed acostarse, say hello saludar, stop parar.'),
        mira('Y la **gente y las cosas** de un día de trabajo.', [['wife', 'son', 'neighbour'], ['bus driver', 'job', 'village'], ['a cup of coffee', 'fast food', 'fish soup'], ['the news', 'film', 'phone'], ['first', 'then', 'at noon', 'on the way']], [
          ['«Wife» es esposa, «son», hijo, y «neighbour», vecino.', [0, 1, 2]],
          ['«Bus driver» es conductor de bus, «job», empleo, y «village», pueblito.', [3, 4, 5]],
          ['«A cup of coffee» es un pocillo de café y «fast food», comida rápida.', [6, 7]],
          ['«Fish soup» es sopa de pescado y «the news», las noticias.', [8, 9]],
          ['«Film» es película y «phone», celular.', [10, 11]],
          ['«First» es primero, «then», luego, y «at noon», al mediodía.', [12, 13, 14]],
          ['«On the way» quiere decir por el camino, mientras vas.', [15]],
        ], 'wife esposa, son hijo, neighbour vecino, village pueblito, first primero, then luego.'),
        margen('Pon al margen qué quiere decir cada oración.', ['saluda a un vecino', 'leo las noticias', 'mi hijo almuerza'], [1, 0, 2],
          ['Then I read the news.', 'She says hello to her neighbour.', 'My son has lunch at school.'], 'En cada línea busca la acción y la persona.',
          '«Read the news», «says hello» y «has lunch»: leer, saludar y almorzar.')],
    ],
    luego: {
      'Desde cero: lo que se hace siempre': [
        ['Paso a paso: contar un día en orden',
          mira('Para contar una rutina, pon las acciones **en orden** y di a qué hora pasa cada una.', ['I get up at six.', 'First, I take a shower.', 'Then I have breakfast.', 'I work from eight to four.', 'At night I call my friend.', 'every day'], [
            ['«I get up at six»: me levanto a las seis. «At» marca la hora.', [0]],
            ['«First» ordena: primero me baño. «Take a shower» es ducharse.', [1]],
            ['«Then» sigue la cadena: luego desayuno. «Finally» cerraría: por último.', [2]],
            ['«From eight to four»: trabajo desde las ocho hasta las cuatro.', [3]],
            ['«At night» es por la noche: llamo a mi amigo.', [4]],
            ['«Every day» es todos los días: todo esto es costumbre.', [5]],
          ], 'First y then ordenan; at marca la hora; from… to dice desde y hasta; every day es costumbre.'),
          margen('Pon en orden la mañana de Sara.', ['primero', 'segundo', 'tercero'], [1, 2, 0],
            ['Then she drinks hot chocolate.', 'Finally, she goes to school.', 'First, she gets up.'], 'Busca las palabras que ordenan: una dice primero y otra al final.',
            '«First» abre, «then» sigue y «finally», al final, cierra.')],
      ],
      'La -s de he y she': [
        ['Paso a paso: cómo se escribe la -s',
          mira('La -s del presente se pega al verbo con **pequeñas reglas**, según cómo termine.', [['work', 'works'], ['wash', 'washes'], ['go', 'goes'], ['try', 'tries'], ['play', 'plays'], ['have', 'has']], [
            ['La mayoría solo suma -s: «work» se vuelve «works».', [0, 1]],
            ['Tras «sh», «ch», «s» o «x» se suma «es»: «washes», lava.', [2, 3]],
            ['«Go» también recibe «es»: «goes», que suena «gous».', [4, 5]],
            ['Consonante y «y»: se quita la «y» y va «ies»: «tries», intenta.', [6, 7]],
            ['Pero vocal y «y» solo suma -s: «plays».', [8, 9]],
            ['«Have», tener, es especial: con he o she es «has».', [10, 11]],
          ], 'works, washes, goes, tries, plays y has: la terminación depende de cómo acaba el verbo.'),
          margen('Pon al margen la forma que va con «she».', ['teaches', 'carries', 'buys'], [0, 2, 1],
            ['teach (enseñar)', 'buy (comprar)', 'carry (cargar)'], 'Mira cómo termina cada verbo y aplica su regla.',
            '«Teaches» suma es, «buys» solo s y «carries» cambia la y.')],
        ['Paso a paso: ¿con -s o sin -s?',
          mira('Dos pasos: mira **cómo termina** la forma y escoge el grupo de sujetos que la acompaña.', [['I, you, we, they'], ['he, she, it'], ['clean', 'cleans', 'teach', 'teaches', 'study', 'studies']], [
            ['Hay dos cajas: la de «I, you, we, they» y la de «he, she, it».', [0, 1]],
            ['«Clean», limpiar, sin -s: va en la primera caja.', [2, 0]],
            ['«Cleans», con -s, va con «he», «she» o «it».', [3, 1]],
            ['«Teach» no tiene -s: primera caja. «Teaches» va en la segunda.', [4, 5]],
            ['«Study» va solo y «studies», con «ies», es la forma de él o ella.', [6, 7]],
          ], 'Sin -s: I, you, we, they. Con -s, -es o -ies: he, she, it.'),
          toca('Toca las formas que van con **he** o **she**.', [0, 2], ['sings', 'dance', 'flies', 'write'],
            'Mira solo la terminación de cada forma.', '«Sings» y «flies» llevan la marca de él o ella.')],
        ['Paso a paso: poner el verbo',
          mira('En una oración, primero **cuenta el sujeto** y luego escoge la forma del verbo.', [['Every morning my aunt', '___', 'the bus.'], ['take', 'takes', 'taking'], ['Her students', '___', 'in the yard.'], ['runs', 'running', 'run']], [
            ['«My aunt» es mi tía: una sola mujer, así que es como decir ella.', [0]],
            ['Para el hueco hay tres formas: «take», «takes» y «taking».', [3, 4, 5]],
            ['Con una persona y una costumbre va «takes»: toma el bus.', [4, 1], { 0: 'takes' }],
            ['«Taking», con -ing, no va solo: lo verás en otra lección.', [5], undefined, [5]],
            ['«Her students», sus estudiantes, son varios: va sin -s.', [6]],
            ['Así queda «run»: corren en el «yard», el patio.', [11, 7, 8], { 2: 'run' }],
          ], 'Una persona: verbo con -s; varias: sin -s. La forma en -ing no va sola.'),
          toca('Toca la forma que falta en cada línea.', [2, 5], [['My neighbour', 'grow', 'grows', 'tomatoes.'], ['The girls', 'dance', 'dances', 'well.']],
            'Cuenta quién hace la acción en cada línea.', '«My neighbour grows» y «The girls dance».', [0, 3, 4, 7])],
      ],
      'Do y does': [
        ['Paso a paso: preguntar con do y does',
          mira('Para preguntar, una palabra **de ayuda** va al comienzo: **do** o **does**.', [['Do', 'your friends', 'play', 'chess?'], ['Does', 'Mr. Silva', 'play', 'chess?'], ['When', 'does', 'she', 'study?']], [
            ['«Do» y «does» no se traducen: avisan que viene una pregunta.', [0, 4]],
            ['«Friends» son varios: «Do your friends play chess?», ¿juegan ajedrez?', [0, 1, 2, 3]],
            ['El señor Silva es uno solo: se usa «Does».', [4, 5]],
            ['Con «does», el verbo se queda sin -s: «play».', [6]],
            ['Si hay «when», cuándo, esa palabra va antes de «does».', [8, 9]],
          ], 'Do para I, you y varios; does para uno. El verbo principal queda sin -s.'),
          toca('Toca las preguntas **bien hechas**.', [0, 3], ['Does your cat sleep a lot?', 'Do your father cook?', 'Does you swim?', 'Do they live here?'],
            'Mira el sujeto de cada una y decide cuál palabra le toca.', 'El gato es uno: «Does». «They» son varios: «Do».')],
        ['Paso a paso: negar con don\'t y doesn\'t',
          mira('Para negar se pone **don\'t** o **doesn\'t** antes del verbo, que queda sin cambios.', [['do not', '=', "don't"], ['does not', '=', "doesn't"], ['I', "don't", 'drive.'], ['Lina', "doesn't", 'cook.'], "Lina isn't cook."], [
            ['«Don\'t» es «do not» pegado y suena «dóunt».', [2, 0]],
            ['«Doesn\'t» es «does not» junto y suena «dásent».', [5, 3]],
            ['«I don\'t drive»: yo no manejo. Con «I» va «don\'t».', [6, 7, 8]],
            ['«Lina doesn\'t cook»: Lina no cocina. Es una persona: «doesn\'t».', [9, 10, 11]],
            ["Aquí no sirve «isn't»: «Lina isn't cook» está mal dicho.", [12], undefined, [12]],
            ['Después de «don\'t» y «doesn\'t», el verbo nunca lleva -s.', [8, 11]],
          ], "Don't con I, you, we y they; doesn't con he, she, it; el verbo queda sin -s."),
          margen('Completa cada oración: pon al margen lo que falta.', ['Do', 'Does', "don't", "doesn't"], [1, 2, 0, 3],
            ['___ your teacher walk to school?', 'We ___ like noise (ruido).', '___ the shops open early?', 'The cat ___ eat bread.'],
            'Dos preguntan y dos niegan. En cada una cuenta el sujeto.', "El maestro pide «Does»; «we», «don't»; las tiendas, «Do», y el gato, «doesn't».")],
        ['Paso a paso: pregunta y respuesta corta',
          mira('Convirtamos una **afirmación** en **pregunta** y contestemos en corto.', [['Paola', 'sells', 'cheese.'], ['Does', 'Paola', 'sell', 'cheese?'], ['Yes,', 'she', 'does.'], ['No,', 'she', "doesn't."], ['Yes,', 'they', 'do.']], [
            ['«Paola sells cheese», Paola vende queso, es una afirmación: cuenta algo.', [0, 1, 2]],
            ['Para preguntar, «Does» va adelante y «sells» pierde la -s.', [3, 5]],
            ['«Does Paola sell cheese?» quiere decir: ¿Paola vende queso?', [3, 4, 5, 6]],
            ['Respuesta corta con sí: «Yes, she does», sin repetir «sell».', [7, 8, 9]],
            ['Respuesta corta con no: «No, she doesn\'t».', [10, 11, 12]],
            ['Para varios se usa «do»: «Yes, they do».', [13, 14, 15]],
          ], "Pregunta: Does + sujeto + verbo sin -s. Respuesta: Yes, she does / No, she doesn't."),
          toca('Toca la respuesta corta de «Does your brother cook?», si él **no** cocina.', [2], ["No, he isn't.", "No, he don't.", "No, he doesn't.", 'No, he does.'],
            'La respuesta repite la palabra que ayuda en la pregunta.', "«Does» se contesta con «doesn't» cuando la respuesta es no.")],
      ],
      'Siempre, a veces, nunca': [
        ['Paso a paso: contar los días',
          mDib(semana, 'Para elegir la palabra de **frecuencia**, cuenta cuántos días de la semana pasa algo.', { n: 0, w: '' }, [
            ['Los días van de «Mon», lunes, a «Sun», domingo; Lina come fruta los siete: «always».', { n: 7, w: 'always' }],
            ['Cinco de siete días es casi siempre: «usually».', { n: 5, w: 'usually' }],
            ['Un solo día es a veces: «sometimes».', { n: 1, w: 'sometimes' }],
            ['Ningún día marcado es «never», nunca.', { n: 0, w: 'never' }],
            ['Tres días no es casi siempre: sigue siendo «sometimes».', { n: 3, w: 'sometimes' }],
            ['Seis de siete son casi todos: otra vez «usually».', { n: 6, w: 'usually' }],
          ], 'Todos los días: always; casi todos: usually; unos pocos: sometimes; ninguno: never.', 150),
          xpHaz('dibujo', 'Mueve el control hasta que la semana muestre **sometimes**.', { dib: semana, v: { n: 0, w: '' }, cumple: v => v.n >= 1 && v.n <= 3, sol: { n: 3 },
            manijas: [{ k: 'n', min: 0, max: 7, paso: 1, et: 'días con fruta' }], alto: 206, pista: 'Esa palabra habla de unas pocas veces: ni ninguna ni casi todas.' },
            '«Sometimes» es a veces: unos pocos días de la semana.')],
        ['Paso a paso: never ya niega',
          mira('**Never** ya quiere decir «nunca»: la oración niega sin usar **don\'t** ni **doesn\'t**.', ['Iván lives far from school.', 'He never walks there.', 'He goes by bike.', "He doesn't never walk.", ['by car', 'by bike', 'on foot']], [
            ['«Far from» es lejos de: Iván vive lejos del colegio.', [0]],
            ['«He never walks there»: nunca va caminando. «There» es allá.', [1]],
            ['«By bike» es en bicicleta: así sí va.', [2, 5]],
            ['«By car» es en carro y «on foot», a pie.', [4, 6]],
            ['No juntes dos negaciones: «doesn\'t never» está mal.', [3], undefined, [3]],
            ['Si preguntan cómo no va, busca «never» junto al transporte.', [1]],
          ], 'Never niega por sí solo. By car en carro, by bike en bicicleta, on foot a pie.'),
          toca('Toca la oración que dice que Sara **no** va en bus.', [1], ['Her brother goes by bus.', 'Sara never takes the bus.', 'The bus stop is near.'],
            'Busca la que habla de Sara y niega.', '«Never takes the bus» dice que nunca toma el bus.')],
      ],
      'Más difícil: preguntas con wh': [
        ['Paso a paso: deducir con horarios',
          mira('Juntando **horas** puedes saber cosas que nadie escribió. Eso es deducir.', [['Mrs. Ruiz is a nurse.', 'She works from 10 p.m. to 6 a.m.', 'She sleeps in the morning.'], 'Mrs. Ruiz sleeps in the morning.', 'She is at work at midnight.', 'She loves her job.'], [
            ['El texto: es enfermera, trabaja de 10 de la noche a 6 y duerme de mañana.', [0, 1, 2]],
            ['La primera frase está escrita casi igual: el texto lo dice.', [3, 2], { 1: 'it says so' }],
            ['«At midnight», a medianoche, trabaja: eso no está escrito así.', [4]],
            ['Pero la medianoche cae entre las 10 y las 6: se deduce.', [4, 1], { 2: 'you can deduce it' }],
            ['«She loves her job», le encanta su trabajo: nadie lo cuenta.', [5], { 3: 'it does not say' }],
            ['Ser enfermera no dice si le gusta: no aparece.', [0, 5]],
          ], 'Con las horas se deduce dónde está alguien; de gustos que nadie cuenta no se sabe nada.'),
          margen('«Felipe has classes from 7 to 12. Then he helps in his parents\' shop.» Pon qué pasa con cada frase.', ['it says so', 'you can deduce it', 'it does not say'], [2, 1, 0],
            ['The shop sells shoes.', 'Felipe is in class at nine.', 'He helps in the shop.'], 'Compara cada frase con el texto y con sus horas.',
            'Ayudar en la tienda está escrito; estar en clase a las nueve se deduce; de zapatos no se habla.')],
        ['Errores que quitan puntos',
          mira('Estos son los **tropiezos** más comunes del presente. Se tacha lo malo y queda lo bueno.', [['He walk home.', 'He walks home.'], ['Does she walks?', 'Does she walk?'], ["She don't know.", "She doesn't know."], ['I go never.', 'I never go.'], ['Do he swim?', 'Does he swim?']], [
            ['Con «he» no olvides la -s: «He walks home».', [1], undefined, [0]],
            ['Tras «Does», el verbo va sin -s: «Does she walk?».', [3], undefined, [2]],
            ['Con «she» se niega con «doesn\'t», no con «don\'t».', [5], undefined, [4]],
            ['«Never» va antes del verbo: «I never go».', [7], undefined, [6]],
            ['Un solo hombre pregunta con «Does», no con «Do».', [9], undefined, [8]],
          ], 'He y she piden -s o does; después de does no hay -s; never va antes del verbo.'),
          toca('Toca las oraciones **bien escritas**.', [1, 2], ['My cat sleep all day.', 'My cat sleeps all day.', "They don't smoke.", "He don't smoke."],
            'En cada una mira el sujeto y la forma que lo sigue.', 'Un gato lleva -s y «they» se niega con «don\'t».')],
      ],
    },
    practica: {
      'Paso a paso: ¿con -s o sin -s?': ['genero-o-cita'],
      'Paso a paso: poner el verbo': ['pon-verbo'],
      'Paso a paso: negar con don\'t y doesn\'t': ['llena-hueco'],
      'Paso a paso: pregunta y respuesta corta': ['cambia-tipo'],
      'Paso a paso: contar los días': ['frecuencia'],
      'Paso a paso: never ya niega': ['subraya-rasgo'],
      'Paso a paso: deducir con horarios': ['dice-deduce'],
    },
    cierre: 'Sujeto y verbo, la -s, do y does para preguntar y negar, la frecuencia y cómo deducir con horas.',
  });

  // ============================================================================================================ 2 · Right now
  xpDetalla('icf-en-verbos-2', {
    antes: [
      ['Desde cero: siempre o en este momento',
        mira('Empecemos desde cero. Hay cosas que haces **siempre** y cosas que pasan **en este momento**.', [['every day', 'on Sundays', 'usually'], ['now', 'right now', 'today'], 'I drink coffee every day.', 'I am drinking coffee now.'], [
          ['«Every day» es todos los días y «on Sundays», los domingos.', [0, 1]],
          ['«Usually» es casi siempre: habla de lo que se repite.', [2]],
          ['«Now» es ahora, «right now», ahora mismo, y «today», hoy.', [3, 4, 5]],
          ['«I drink coffee every day»: tomo café todos los días. Es costumbre.', [6]],
          ['«I am drinking coffee now»: estoy tomando café. Pasa ya.', [7]],
          ['En español también cambia: «tomo» no es lo mismo que «estoy tomando».', [6, 7]],
        ], 'Costumbre: I drink. En este momento: I am drinking. Las palabras de tiempo avisan cuál es.'),
        margen('Pon si cada oración habla de **costumbre** o de **ahora**.', ['costumbre', 'ahora'], [1, 0],
          ['I am washing my hands.', 'We play on Fridays.'], 'Busca la forma del verbo y la palabra de tiempo.',
          '«Am washing» pasa ahora; «on Fridays» es costumbre.')],
      ['Desde cero: am, is y are otra vez',
        mira('Para lo de ahora se usa primero el verbo **to be**, que ya conoces: am, is, are.', [['I', 'am'], ['he, she, it', 'is'], ['you, we, they', 'are'], ['My brother and I', '= we', 'are'], ['not', "isn't", "aren't"]], [
          ['«I» solo puede ir con «am».', [0, 1]],
          ['«He», «she» e «it», y cualquier persona sola, van con «is».', [2, 3]],
          ['«You», «we», «they» y todos los plurales van con «are».', [4, 5]],
          ['«My brother and I» es mi hermano y yo, nosotros: lleva «are».', [6, 7, 8]],
          ['Para negar se suma «not»: las formas cortas son «isn\'t» y «aren\'t».', [9, 10, 11]],
        ], "I am; he, she, it is; you, we, they are. Con not: I am not, isn't y aren't."),
        toca('Toca las oraciones con la forma de **to be** bien puesta.', [0, 2], ['The babies are tired.', 'My sister are here.', 'I am in the kitchen.', 'We is late.'],
          'Cuenta el sujeto de cada una antes de decidir.', 'Varios bebés: «are». «I»: «am».')],
      ['Desde cero: las acciones de la casa',
        mira('Estas son **acciones** de un día en casa. Te harán falta para entender los textos.', [['paint', 'wear', 'sing'], ['fix', 'give', 'whistle'], ['cut', 'look for', 'watch'], ['write', 'take care of', 'send'], ['help', 'finish', 'shine']], [
          ['«Paint» es pintar, «wear», llevar puesto, y «sing», cantar.', [0, 1, 2]],
          ['«Fix» es arreglar, «give», dar, y «whistle», silbar.', [3, 4, 5]],
          ['«Cut» es cortar, «look for», buscar, y «watch», mirar.', [6, 7, 8]],
          ['«Write» es escribir y «take care of», cuidar.', [9, 10]],
          ['«Send» es enviar y «help», ayudar.', [11, 12]],
          ['«Finish» es terminar y «shine», brillar, como el sol.', [13, 14]],
        ], 'paint es pintar, fix arreglar, cut cortar, look for buscar, take care of cuidar, send enviar.'),
        mira('Y las **cosas** de un sábado en casa.', [['kitchen', 'bicycle', 'tools'], ['neighbour', 'lemon', 'lemonade'], ['sugar', 'cartoons', 'floor'], ['busy', 'hot', 'sticky'], ['asleep', 'outside', 'before lunch']], [
          ['«Kitchen» es cocina, «bicycle», bicicleta, y «tools», herramientas.', [0, 1, 2]],
          ['«Neighbour» es vecino, «lemon», limón, y «lemonade», limonada.', [3, 4, 5]],
          ['«Sugar» es azúcar, «cartoons», dibujos animados, y «floor», piso.', [6, 7, 8]],
          ['«Busy» es ocupado, «hot», caliente o con calor, y «sticky», pegajoso.', [9, 10, 11]],
          ['«Asleep» es dormido y «outside», afuera.', [12, 13]],
          ['«Before lunch» es antes del almuerzo.', [14]],
        ], 'tools herramientas, sugar azúcar, cartoons dibujos, busy ocupado, asleep dormido, outside afuera.'),
        margen('Pon al margen qué quiere decir cada oración.', ['Busco mis llaves.', 'Cuido a mi gato.', 'Pintan la puerta.'], [0, 2, 1],
          ['I look for my keys.', 'They paint the door.', 'I take care of my cat.'], 'Busca el verbo de cada oración y recuerda su sentido.',
          '«Look for» es buscar, «paint» pintar y «take care of» cuidar.')],
    ],
    luego: {
      'Desde cero: lo que pasa ahora': [
        ['Paso a paso: elegir am, is o are',
          mira('Para llenar el hueco antes de un verbo en **-ing**: halla el sujeto y cuéntalo.', [['I', '___', 'opening the window.'], ['The baby', '___', 'crying.'], ['Felipe and Nico', '___', 'dancing.'], ['do', 'be']], [
            ['«I am opening the window»: estoy abriendo la ventana. Con «I», «am».', [0, 1, 2], { 0: 'am' }],
            ['«The baby», el bebé, es uno: está llorando, «crying», y lleva «is».', [3, 4, 5], { 1: 'is' }],
            ['«Felipe and Nico» son dos y están bailando, «dancing»: va «are».', [6, 7, 8], { 2: 'are' }],
            ['«Do» no sirve aquí: ayuda en las costumbres, no con -ing.', [9], undefined, [9]],
            ['«Be» es solo el nombre del verbo: tampoco va así en la oración.', [10], undefined, [10]],
          ], 'I va con am; una persona o cosa, con is; varias, con are. Después, el verbo con -ing.'),
          margen('Pon la forma que va en cada línea.', ['am', 'is', 'are'], [2, 1, 0],
            ['My grandparents ___ resting.', 'The radio ___ playing.', 'I ___ studying.'], 'Cuenta cuántos son en cada línea.',
            'Los abuelos van con «are», la radio con «is» e «I» con «am».')],
      ],
      'La terminación -ing': [
        ['Paso a paso: armar el verbo con -ing',
          mira('Después de **am**, **is** o **are**, el verbo se pone con **-ing**: ni solo ni con -s.', [['Mónica is', 'read', 'reads', 'reading', 'a letter.'], ['open', 'opening'], ['run', 'running'], ['drive', 'driving']], [
            ['«Mónica is…»: después de «is» hay que escoger entre tres formas.', [0, 1, 2, 3]],
            ['«Read» solo no cabe: «is read» no dice que está leyendo.', [1], undefined, [1]],
            ['«Reads», con -s, es de costumbre: tampoco cabe tras «is».', [2], undefined, [2]],
            ['«Reading» sí: Mónica está leyendo una carta, «a letter».', [3, 4]],
            ['Lo normal es sumar -ing: «opening», abriendo.', [5, 6]],
            ['«Run» dobla la «n»: «running». «Drive» pierde la «e»: «driving».', [7, 8, 9, 10]],
          ], 'Am, is, are + verbo con -ing; a veces se dobla la última letra o se quita la e.'),
          toca('Toca la forma que falta en cada línea.', [2, 5], [['Dad is', 'wash', 'washing', 'the car.'], ['We are', 'swimming', 'swims', 'now.']],
            'Mira lo que está antes del hueco: is o are.', '«Dad is washing» y «We are swimming».', [0, 3, 4, 7])],
      ],
      'Negar y preguntar': [
        ['Paso a paso: negar lo de ahora',
          mira('Para decir que algo **no** está pasando se pone **not** después de am, is o are.', [['She', 'is', 'not', 'studying.'], ['She', "isn't", 'studying.'], ['They', "aren't", 'resting.'], ['I am not', 'joking.']], [
            ['«She is not studying»: ella no está estudiando.', [0, 1, 2, 3]],
            ['La forma corta es «isn\'t», que junta «is not».', [5]],
            ['Para varios es «aren\'t», que suena «arnt»: no están descansando.', [7, 8, 9]],
            ['Con «I» se dice «I am not joking»: no estoy bromeando.', [10, 11]],
            ['El verbo sigue con -ing: el «not» no lo cambia.', [3, 6, 9]],
          ], "Is not o isn't, are not o aren't, y am not; el verbo sigue con -ing."),
          margen('Pon cómo se niega cada una.', ["isn't", "aren't", 'am not'], [1, 2, 0],
            ['The girls ___ shouting.', 'I ___ crying.', 'The phone ___ ringing.'], 'Cuenta el sujeto de cada línea.',
            'Las niñas: «aren\'t». «I»: «am not». El celular: «isn\'t».')],
        ['Paso a paso: preguntar y contestar',
          mira('En la pregunta, **am, is o are** pasa al comienzo. La respuesta corta repite esa palabra.', [['Sara', 'is', 'baking.'], ['Is', 'Sara', 'baking?'], ['Yes,', 'she is.'], ['No,', "she isn't."], ['Are they studying?', "No, they aren't."], ['does', "doesn't"]], [
            ['«Sara is baking» quiere decir: Sara está horneando.', [0, 1, 2]],
            ['«Is» pasa al comienzo: «Is Sara baking?», ¿Sara está horneando?', [3, 4, 5]],
            ['Si es verdad: «Yes, she is», completa, sin juntar.', [6, 7]],
            ['Si no: «No, she isn\'t». Se usa la misma palabra de la pregunta.', [8, 9]],
            ['Con varios: «Are they studying?», «No, they aren\'t».', [10, 11]],
            ['A una pregunta con «is» no se responde con «does» ni «doesn\'t».', [12, 13], undefined, [12, 13]],
          ], "Pregunta: Is o Are + sujeto + verbo en -ing. Respuesta: Yes, she is / No, she isn't."),
          toca('Toca la respuesta correcta a «Are your cousins dancing?», si **sí** están bailando.', [1], ['Yes, they do.', 'Yes, they are.', 'Yes, they is.', "No, they aren't."],
            'Mira con qué palabra empieza la pregunta.', 'Se pregunta con «Are» y se contesta «Yes, they are».')],
      ],
      'Ahora o siempre': [
        ['Paso a paso: la línea del tiempo',
          mDib(L2, 'Toda oración cabe en un punto de esta línea. Mira la **forma del verbo**.', { i: 0, p: -1 }, [
            ['La línea tiene tres puntos: «in the past», «usually» y «right now».', { i: 0, p: -1 }],
            ['«In the past» es en el pasado: «cooked», cocinó, ya pasó.', { i: 0, p: 0 }],
            ['«Usually» es lo de siempre: «cooks on Mondays» es costumbre.', { i: 1, p: 1 }],
            ['«Right now» es ahora mismo: «is cooking» tiene «is» y -ing.', { i: 2, p: 2 }],
            ['«Every afternoon», todas las tardes, se repite: es costumbre.', { i: 3, p: 1 }],
            ['«At the moment» es en este momento: va en «right now».', { i: 4, p: 2 }],
          ], 'Verbo en -ed: pasado. Presente simple: usually. Am, is o are con -ing: right now.', 160),
          marca(L2, 'Lleva la marca al momento de la oración.', { i: 5, p: 2 }, 1, 224, 'Mira si el verbo tiene -ing, -ed o solo una -s, y la palabra de tiempo.',
            '«Washes … on Fridays» es costumbre: va en «usually».')],
        ['Paso a paso: ¿ahora o costumbre?',
          mira('Para separarlas, mira **la forma** del verbo antes que la palabra de tiempo.', [['ahora mismo', 'costumbre'], 'Nico is skating.', 'Nico skates.', 'I am resting.', 'We rest on Sundays.'], [
            ['Hay dos cajas: la de «ahora mismo» y la de la costumbre.', [0, 1]],
            ['«Is skating» tiene «is» y -ing: está patinando ahora.', [2], { 1: 'ahora' }],
            ['«Skates», solo con -s, cuenta lo que hace en general.', [3], { 2: 'costumbre' }],
            ['«I am resting»: estoy descansando. Es de ahora.', [4], { 3: 'ahora' }],
            ['«We rest on Sundays»: descansamos los domingos. Es costumbre.', [5], { 4: 'costumbre' }],
            ['La -s sola no significa ahora: sin «is» delante, es costumbre.', [3]],
          ], 'Am, is o are con -ing: ahora. Verbo solo o con -s: costumbre.'),
          toca('Toca lo que pasa **ahora mismo**.', [0, 2], ['Lina is brushing her hair.', 'Lina brushes her teeth.', 'The dogs are barking.', 'The dogs bark at night.'],
            'Busca la pareja de to be con un verbo terminado en -ing.', '«Is brushing» y «are barking» pasan ahora.')],
        ['Paso a paso: de quién habla cada párrafo',
          mira('En un mensaje, cada párrafo suele hablar de **alguien**. Su comienzo dice de quién.', ['Hello, Nico! Today is our school party.', 'My teacher is hanging balloons.', 'My friend Iván is playing the drums.', 'And me? I am taking photos.', ['greeting', 'plan', 'me']], [
            ['«Hello» es hola: el párrafo trae el saludo, «greeting», y el «plan».', [0, 4, 5], { 0: 'saludo y plan' }],
            ['«My teacher» es mi profesor, que cuelga globos, «balloons».', [1], { 1: 'profesor' }],
            ['Aquí manda «my friend Iván»: toca la batería, «the drums».', [2], { 2: 'Iván' }],
            ['«And me?» es ¿y yo?: el párrafo es de quien escribe.', [3, 6], { 3: 'quien escribe' }],
            ['No inventes: si nadie habla de deportes, ningún párrafo trata de eso.', [0, 1, 2, 3]],
          ], 'Busca en cada párrafo la persona. El primero suele saludar y «And me?» habla de quien escribe.'),
          margen('Pon de qué habla cada párrafo.', ['lo que hace el abuelo', 'el saludo y el plan', 'lo que hace quien escribe'], [2, 0, 1],
            ['And I am cleaning my room.', 'My grandfather is watering the plants.', 'Hi, Sara! We are very busy today.'], 'Mira cómo empieza cada uno: yo, otra persona o un saludo.',
            '«I»: quien escribe. «Grandfather»: el abuelo. «Hi»: saludo y plan.')],
        ['Paso a paso: desmentir una frase',
          mira('Una frase falsa cambia **quién**, **qué** o **cuándo**. Busca la oración que dice la verdad.', [['Valentina is sweeping.', 'Her brother is drying the plates.', 'They usually listen to music.'], 'Her brother is sweeping.', 'They never listen to music.'], [
            ['El texto: Valentina barre, su hermano seca platos y suelen oír música.', [0, 1, 2]],
            ['Primera frase falsa: dice que su hermano barre, «sweeping».', [3]],
            ['Cambió el quién: la que barre es Valentina. Esa oración la desmiente.', [0, 3], undefined, [3]],
            ['«Drying the plates», secar los platos: eso es lo que hace el hermano.', [1]],
            ['Segunda frase falsa: dice que nunca oyen música, «never».', [4]],
            ['«Usually listen» es que casi siempre oyen: lo contrario de «never».', [2, 4], undefined, [4]],
          ], 'Compara quién, qué y cuándo: la oración que dice otra cosa es la que desmiente.'),
          toca('Es falso que «Mateo is making the bed». Toca la oración que lo desmiente.', [0], ['Mateo is washing the windows.', 'His mum is happy.', 'The bed is new.'],
            'Busca la que dice qué está haciendo Mateo.', 'Está lavando ventanas, así que no está tendiendo la cama.')],
      ],
      'Más difícil: verbos que cambian': [
        ['Errores que quitan puntos',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['She singing.', 'She is singing.'], ['I am work.', 'I am working.'], ['They is eating.', 'They are eating.'], ['Do you coming?', 'Are you coming?'], ['I am like it.', 'I like it.']], [
            ['Falta «is»: sin él, «singing» no arma la oración.', [1], undefined, [0]],
            ['Con «am», el verbo lleva -ing: «I am working».', [3], undefined, [2]],
            ['Varios van con «are»: «They are eating».', [5], undefined, [4]],
            ['La pregunta con -ing empieza con «Are», no con «Do».', [7], undefined, [6]],
            ['«Like», gustar, no lleva «am»: se dice «I like it».', [9], undefined, [8]],
          ], 'Lo de ahora lleva am, is o are con -ing; gustar se dice en presente simple.'),
          toca('Toca las oraciones **bien escritas**.', [0, 2], ['He is playing.', 'We are play.', "She isn't sleeping.", 'Is they running?'],
            'Revisa que estén las dos piezas y que to be concuerde.', "«He is playing» y «She isn't sleeping» tienen todo.")],
      ],
    },
    practica: {
      'Paso a paso: elegir am, is o are': ['llena-hueco'],
      'Paso a paso: armar el verbo con -ing': ['pon-verbo'],
      'Paso a paso: preguntar y contestar': ['cambia-tipo'],
      'Paso a paso: la línea del tiempo': ['linea-tiempo'],
      'Paso a paso: ¿ahora o costumbre?': ['genero-o-cita'],
      'Paso a paso: de quién habla cada párrafo': ['mapa-margen'],
      'Paso a paso: desmentir una frase': ['descarta-prueba'],
    },
    cierre: 'Am, is, are con -ing; negar, preguntar, distinguir ahora de costumbre y comprobar en un texto.',
  });

  // ============================================================================================================ 3 · Yesterday
  xpDetalla('icf-en-verbos-3', {
    antes: [
      ['Desde cero: ayer, hoy y mañana',
        mira('Empecemos desde cero: el **pasado** es lo que ya terminó. Hay palabras que lo anuncian.', [['yesterday', 'today', 'tomorrow'], ['last night', 'last week', 'last weekend'], ['two days ago', 'a year ago'], ['on Friday night', 'in the evening']], [
          ['«Yesterday» es ayer, «today», hoy, y «tomorrow», mañana.', [0, 1, 2]],
          ['«Last night» es anoche y «last week», la semana pasada.', [3, 4]],
          ['«Weekend» es fin de semana: «last weekend», el fin de semana pasado.', [5]],
          ['«Ago» quiere decir hace: «two days ago», hace dos días.', [6]],
          ['«A year ago» es hace un año.', [7]],
          ['«On Friday night» es el viernes en la noche; «in the evening», al anochecer.', [8, 9]],
        ], 'yesterday ayer, last pasado, ago hace: con ellas la oración habla de algo que ya terminó.'),
        toca('Toca las frases que hablan del **pasado**.', [1, 3], ['next Monday', 'three weeks ago', 'at this moment', 'last month'],
          'Una apunta a lo que viene y otra a este instante: descártalas.', '«Ago» y «last» miran hacia atrás.')],
      ['Desde cero: un paseo al campo',
        mira('Un viaje al **campo** usa estas palabras. Con ellas entenderás las historias.', [['farm', 'grandparents', 'cousins'], ['cow', 'milk', 'river'], ['tree', 'mango', 'banana', 'cheese'], ['weather', 'sunny', 'fresh'], ['warm', 'cold'], ['story', 'funny', 'scary', 'boring']], [
          ['«Farm» es finca, «grandparents», abuelos, y «cousins», primos.', [0, 1, 2]],
          ['«Cow» es vaca, «milk», leche u ordeñar, y «river», río.', [3, 4, 5]],
          ['«Tree» es árbol; «mango», «banana» y «cheese» son cosas de comer.', [6, 7, 8, 9]],
          ['«Weather» es el clima: «sunny», soleado, y «fresh», fresco.', [10, 11, 12]],
          ['«Warm» es tibio y «cold», frío.', [13, 14]],
          ['«Story» es cuento; «funny», divertido; «scary», que asusta; «boring», aburrido.', [15, 16, 17, 18]],
        ], 'farm finca, cow vaca, river río, weather clima, warm tibio, scary que asusta, boring aburrido.'),
        mira('Y los **verbos** del paseo, primero en su forma normal.', [['arrive', 'show', 'walk'], ['swim', 'drink', 'eat'], ['lose', 'find', 'look for'], ['cook', 'tell', 'give'], ['laugh', 'leave', 'think']], [
          ['«Arrive» es llegar, «show», mostrar, y «walk», caminar.', [0, 1, 2]],
          ['«Swim» es nadar, «drink», beber, y «eat», comer.', [3, 4, 5]],
          ['«Lose» es perder, «find», encontrar, y «look for», buscar.', [6, 7, 8]],
          ['«Cook» es cocinar, «tell», contar, y «give», dar.', [9, 10, 11]],
          ['«Laugh» es reírse, «leave», irse, y «think», pensar.', [12, 13, 14]],
        ], 'Primero los verbos en su forma normal; en el pasado algunos cambiarán.'),
        margen('Pon al margen qué quiere decir cada grupo.', ['contar un cuento', 'perder las llaves', 'mostrar la finca'], [2, 0, 1],
          ['show the farm', 'tell a story', 'lose the keys'], 'Empieza por el verbo de cada grupo.', '«Show» es mostrar, «tell» contar y «lose» perder.')],
    ],
    luego: {
      'Desde cero: ayer': [
        ['Paso a paso: was y were',
          mira('Para decir **cómo estaba** algo en el pasado se usa **was** o **were**. Cuenta el sujeto.', [['I', 'was', 'at the river.'], ['The soup', 'was', 'hot.'], ['The boys', 'were', 'tired.'], ['You', 'were', 'late.'], ['am, is → was', 'are → were']], [
            ['«I was at the river» quiere decir: yo estaba en el río.', [0, 1, 2]],
            ['La sopa es una sola: «The soup was hot», estaba caliente.', [3, 4, 5]],
            ['Los niños son varios: «The boys were tired», estaban cansados.', [6, 7, 8]],
            ['«You» siempre va con «were», aunque sea una sola persona.', [9, 10, 11]],
            ['Truco: si hoy dirías «am» o «is», en el pasado es «was».', [12]],
            ['Y si hoy dirías «are», en el pasado es «were».', [13]],
          ], 'Was con I, he, she, it y una cosa; were con you, we, they y los plurales.'),
          margen('Pon «was» o «were» según va cada oración.', ['was', 'were'], [1, 0],
            ['The streets ___ wet.', 'My grandfather ___ happy.'], 'Cuenta cuántos hay en cada línea.', 'Las calles son varias: «were». El abuelo es uno: «was».')],
        ["Paso a paso: wasn't y weren't",
          mira('Para negar el pasado de **to be** se le pega **not**: wasn\'t y weren\'t.', [['was not', "wasn't"], ['were not', "weren't"], ['The coffee', "wasn't", 'sweet.'], ['The dogs', "weren't", 'inside.'], 'is'], [
            ['«Wasn\'t» junta «was not» y suena «uósent».', [1, 0]],
            ['«Weren\'t» junta «were not» y suena «uernt».', [3, 2]],
            ['«The coffee wasn\'t sweet»: el café no estaba dulce.', [4, 5, 6]],
            ['«The dogs weren\'t inside»: los perros no estaban adentro.', [7, 8, 9]],
            ['«Is» es de hoy: en una historia del pasado no sirve.', [10], undefined, [10]],
            ['Mira primero si la frase dice que sí o que no, y luego cuenta.', [1, 3]],
          ], "Sí y uno: was. Sí y varios: were. No y uno: wasn't. No y varios: weren't."),
          margen('Completa cada oración. Entre paréntesis dice si es sí o no.', ['was', 'were', "wasn't", "weren't"], [2, 1, 3, 0],
            ['The film ___ short. (no)', 'My parents ___ at home. (sí)', 'The cakes ___ cheap. (no)', 'The room ___ clean. (sí)'],
            'Primero mira el sí o el no; después cuenta el sujeto.', "Película: «wasn't». Papás: «were». Tortas: «weren't». Cuarto: «was».")],
      ],
      'El pasado con -ed': [
        ['Paso a paso: escribir y oír -ed',
          mira('La **-ed** sigue pequeñas reglas al escribirse, y casi siempre suena como una «t» o una «d».', [['help', 'helped'], ['live', 'lived'], ['try', 'tried'], ['stop', 'stopped'], ['want', 'wanted']], [
            ['Lo normal: «help» se vuelve «helped», ayudó. Suena «jelpt».', [0, 1]],
            ['Si termina en «e», solo se agrega una «d»: «lived», vivió.', [2, 3]],
            ['Consonante y «y»: queda «ied», como en «tried», intentó.', [4, 5]],
            ['Consonante, vocal y consonante: se dobla: «stopped», paró.', [6, 7]],
            ['Tras «t» o «d» suena una sílaba más: «wanted» es «uónted».', [8, 9]],
          ], 'helped, lived, tried, stopped, wanted: la escritura cambia según el final del verbo.'),
          margen('Pon al margen el pasado de cada verbo.', ['carried', 'smiled', 'planned', 'needed'], [2, 3, 0, 1],
            ['plan (planear)', 'need (necesitar)', 'carry (cargar)', 'smile (sonreír)'], 'Mira cómo termina cada verbo y aplica su regla.',
            '«Planned» dobla, «needed» suma ed, «carried» cambia la y y «smiled» suma d.')],
        ['Paso a paso: poner el pasado',
          mira('Si la frase habla de **ayer**, el verbo va en pasado: ni solo, ni con -s, ni con -ing.', [['Yesterday', 'Mateo', 'play', 'plays', 'played', 'tennis.'], ['Last night', 'we', 'watched', 'a film.']], [
            ['«Yesterday» manda: lo que viene ya pasó.', [0]],
            ['«Play» es la forma normal: no dice que ya pasó. Se descarta.', [2], undefined, [2]],
            ['«Plays», con -s, es de costumbre: tampoco sirve.', [3], undefined, [3]],
            ['«Played», con -ed, es jugó: esa es.', [4, 5]],
            ['«Last night» es anoche: «we watched a film», vimos una película.', [6, 7, 8, 9]],
            ['El pasado no cambia: Mateo, yo o ellos usan la misma forma.', [4, 8]],
          ], 'Con yesterday o last, el verbo va en pasado, igual para todas las personas.'),
          toca('Toca la forma que falta en cada línea.', [2, 6], [['Last Monday I', 'clean', 'cleaned', 'my room.'], ['Two days ago Sara', 'opens', 'opened', 'a shop.']],
            'Las dos frases ya pasaron: mira la terminación.', '«I cleaned» y «Sara opened».', [0, 3, 4, 7])],
      ],
      'Los irregulares': [
        ['Paso a paso: más irregulares',
          mira('Los **irregulares** no suman -ed: cambian. Aprende estas parejas de presente y pasado.', [['get up', 'got up'], ['drink', 'drank'], ['swim', 'swam'], ['lose', 'lost'], ['tell', 'told'], ['give', 'gave'], ['find', 'found']], [
            ['El pasado de «get up», levantarse, es «got up».', [0, 1]],
            ['El pasado de «drink», beber, es «drank», y el de «swim», nadar, «swam».', [2, 3, 4, 5]],
            ['«Lose», perder, pasa a «lost»; «tell», contar, a «told».', [6, 7, 8, 9]],
            ['«Give», dar, pasa a «gave»; «find», encontrar, a «found».', [10, 11, 12, 13]],
            ['Fíjate: ninguno de estos pasados termina en -ed.', [1, 3, 5, 7, 9, 11, 13]],
            ['Se aprenden de memoria, de a pocos y en voz alta.', [0, 1]],
          ], 'got up, drank, swam, lost, told, gave y found: pasados propios, sin -ed.'),
          margen('Cada oración ya pasó. Pon la palabra que la completa.', ['drank', 'told', 'found', 'gave'], [2, 1, 3, 0],
            ['I ___ my keys under the bed.', 'Last night Dad ___ us a story.', 'She ___ me a present (regalo) on Monday.', 'We ___ cold water after the match.'],
            'Piensa qué se hace con las llaves, un cuento, un regalo y el agua.', 'Las llaves piden «found»; el cuento, «told»; el regalo, «gave», y el agua, «drank».')],
        ['Paso a paso: ¿regular o irregular?',
          mira('Para clasificar un pasado, mira **cómo termina** y compáralo con su forma normal.', [['regular', 'irregular'], 'open → opened', 'see → saw', 'jump → jumped', 'buy → bought'], [
            ['«Regular» sigue la regla y suma -ed. «Irregular» cambia a su manera.', [0, 1]],
            ['«Opened» es «open» más -ed: es regular.', [2], { 1: 'regular' }],
            ['«Saw», vio, no suma -ed a «see»: es irregular.', [3], { 2: 'irregular' }],
            ['«Jumped» es saltó: «jump» más -ed, regular.', [4], { 3: 'regular' }],
            ['«Bought», compró, cambia mucho frente a «buy»: es irregular.', [5], { 4: 'irregular' }],
            ['Si termina en -ed, es regular: «lived» y «tried» también lo son.', [2, 4]],
          ], 'Regular: verbo con -ed, -d o -ied. Irregular: cambia de otra forma.'),
          toca('Toca los pasados **irregulares**.', [1, 3], ['called', 'came', 'closed', 'made'],
            'Mira si cada forma termina en -ed: si no, es irregular.', '«Came» (de come) y «made» (de make) no suman -ed.')],
        ['Paso a paso: la línea del tiempo',
          mDib(L3, 'Volvamos a la línea del tiempo, ahora con el **pasado** incluido.', { i: 0, p: -1 }, [
            ['«Rode», montamos, es pasado, y «last Sunday» lo confirma.', { i: 0, p: 0 }],
            ['«We ride horses on Sundays» es lo de cada domingo: «usually».', { i: 1, p: 1 }],
            ['«We are riding» es estamos montando: «right now».', { i: 2, p: 2 }],
            ['Sin palabra de tiempo manda el verbo: «gave», dio, es pasado.', { i: 3, p: 0 }],
            ['«Gives» con «often», a menudo, vuelve a ser costumbre.', { i: 4, p: 1 }],
          ], 'Pasado, con -ed o irregular: in the past. Presente: usually. Am, is o are con -ing: right now.', 160),
          marca(L3, 'Lleva la marca al momento de la oración.', { i: 5, p: 2 }, 0, 224, 'No hay palabra de tiempo: fíjate en la forma del verbo.',
            '«Drank» es el pasado de «drink»: va en «in the past».')],
      ],
      'Did: preguntar y negar': [
        ['Paso a paso: did en una historia',
          mira('En una historia en pasado, **did** pregunta y **didn\'t** niega. El verbo vuelve a su forma normal.', [['Did', 'you', 'swim?'], ['Yes,', 'I did.'], ['No,', "I didn't."], ['We', "didn't", 'find', 'the ball.'], "We didn't found it."], [
            ['«Did you swim?» quiere decir ¿nadaste? «Did» abre la pregunta.', [0, 1, 2]],
            ['La respuesta corta es «Yes, I did» o «No, I didn\'t».', [3, 4, 5, 6]],
            ['«We didn\'t find the ball» es: no encontramos el balón.', [7, 8, 9, 10]],
            ['«Didn\'t» ya marca el pasado: por eso «find» va normal.', [8, 9]],
            ['Poner dos pasados está mal: «didn\'t found» no se dice.', [11], undefined, [11]],
          ], "Did + sujeto + verbo normal para preguntar; didn't + verbo normal para negar."),
          toca('Toca las oraciones **bien escritas**.', [0, 2], ['Did they arrive early?', "I didn't ate the cake.", "She didn't call me.", 'Did you saw it?'],
            'Tras did y tras su negación, mira la forma del verbo.', "«Did they arrive» y «She didn't call» dejan el verbo normal.")],
      ],
      'Más difícil: una historia en pasado': [
        ['Paso a paso: ordenar lo que pasó',
          mira('Para ordenar una historia, busca las **palabras de tiempo**: dicen qué fue antes y qué después.', ['In the morning we packed our bags.', 'After breakfast we took the bus.', 'At noon we arrived at the beach.', 'In the evening we ate fish.', 'The next day we came back.'], [
            ['«In the morning»: por la mañana empacamos, «packed».', [0], { 0: '1' }],
            ['«After breakfast», después del desayuno, tomamos el bus.', [1], { 1: '2' }],
            ['«At noon», al mediodía, llegamos a la playa, «the beach».', [2], { 2: '3' }],
            ['«In the evening», al anochecer, comimos pescado.', [3], { 3: '4' }],
            ['«The next day», al día siguiente, regresamos: «came back».', [4], { 4: '5' }],
          ], 'Morning, after breakfast, noon, evening y the next day ordenan la historia.'),
          margen('Pon el orden en que pasó: 1, 2 o 3.', ['1', '2', '3'], [2, 1, 0],
            ['At night they slept.', 'In the afternoon they played.', 'In the morning they got up.'], '«Afternoon» es la tarde y «slept», durmieron: primero la mañana.',
            'Mañana, tarde y noche: 1, 2 y 3.')],
        ['Paso a paso: lo dice o se deduce',
          mira('En una historia hay cosas **escritas**, cosas que **se deducen** y cosas que **no aparecen**.', [['Mateo forgot his lunch at home.', 'A friend gave him half a sandwich.'], 'Mateo forgot his lunch.', 'His friend was kind to him.', 'The sandwich had cheese.'], [
            ['«Forgot» es olvidó y «half», la mitad: así va la historia.', [0, 1]],
            ['Que olvidó su almuerzo está escrito casi igual: «it says so».', [2, 0], { 1: 'it says so' }],
            ['«Kind» es amable. Esa palabra no está en la historia.', [3]],
            ['Pero compartir su comida muestra que fue amable: se deduce.', [1, 3], { 2: 'you can deduce it' }],
            ['Sobre el queso no hay ni una pista: no aparece.', [4], { 3: 'it does not say' }],
          ], 'Escrito: it says so. Mostrado por los hechos: you can deduce it. Sin pista: it does not say.'),
          margen('«Sara got up at four and took the first bus to Tunja.» Pon qué pasa con cada frase.', ['it says so', 'you can deduce it', 'it does not say'], [1, 2, 0],
            ['Sara got up very early.', 'Sara lives near a bakery.', 'She took a bus.'], 'Una está escrita, otra sale de la hora y de otra no hay pista.',
            'Las cuatro de la mañana es muy temprano; de la panadería no se habla; lo del bus está escrito.')],
        ['Paso a paso: todas menos una',
          mira('Cuando dicen **EXCEPT**, busca cada frase en su párrafo. La que no está en ninguno es la respuesta.', ['In the morning we planted corn.', 'Later, a dog followed us.', 'At night we made a fire.', 'There was a dog.', 'Someone planted something.', 'They flew a kite.'], [
            ['Tres párrafos: sembraron maíz, un perro los siguió y hubo fogata.', [0, 1, 2]],
            ['«There was a dog» quiere decir hubo un perro: está en el segundo.', [3, 1], { 3: 'párrafo 2' }],
            ['«Someone planted something», alguien sembró algo: es el primero.', [4, 0], { 4: 'párrafo 1' }],
            ['«They flew a kite» es elevaron una cometa. ¿Algún párrafo habla de eso?', [5]],
            ['Ninguno: esa es la excepción, la que no está.', [5], { 5: 'no está' }],
          ], 'EXCEPT: ata cada frase a su párrafo; la que no tiene dónde ir es la respuesta.'),
          toca('«I rode a bike. Then I drank juice.» Toca lo que **no** pasó.', [2], ['I had something to drink.', 'I rode a bike.', 'I cooked dinner.'],
            'Busca cada frase en la historia.', 'De cocinar la cena no se cuenta nada.')],
        ['Errores que quitan puntos',
          mira('Estos son los **tropiezos** más comunes del pasado. Se tacha lo malo y queda lo bueno.', [['I goed home.', 'I went home.'], ['They was late.', 'They were late.'], ['Did she came?', 'Did she come?'], ['He no played.', "He didn't play."], ['Yesterday I walk.', 'Yesterday I walked.']], [
            ['«Go» es irregular: su pasado es «went», no «goed».', [1], undefined, [0]],
            ['Los plurales van con «were»: «They were late».', [3], undefined, [2]],
            ['Tras «Did» va el verbo normal: «Did she come?».', [5], undefined, [4]],
            ['Negar pide «didn\'t», no un «no» delante del verbo.', [7], undefined, [6]],
            ['Con «yesterday», el verbo va en pasado: «walked».', [9], undefined, [8]],
          ], "Irregulares sin -ed, were para varios, did con verbo normal y didn't para negar."),
          toca('Toca las oraciones **bien escritas**.', [1, 2], ['She buyed bread.', 'We were hungry.', 'Did you eat?', 'I no saw it.'],
            'Revisa el pasado de cada verbo y cómo se niega.', '«We were hungry» y «Did you eat?» siguen las reglas.')],
      ],
    },
    practica: {
      "Paso a paso: wasn't y weren't": ['llena-hueco'],
      'Paso a paso: poner el pasado': ['pon-verbo'],
      'Paso a paso: ¿regular o irregular?': ['genero-o-cita'],
      'Paso a paso: la línea del tiempo': ['linea-tiempo'],
      'Paso a paso: ordenar lo que pasó': ['pasos-del-proceso'],
      'Paso a paso: lo dice o se deduce': ['dice-deduce'],
      'Paso a paso: todas menos una': ['sella-parrafo'],
    },
    cierre: 'Was y were, -ed e irregulares, did y didn\'t, y cómo ordenar y comprobar una historia.',
  });
}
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
      'Paso a paso: apostar antes de leer': ['antes-de-leer'],
      'Paso a paso: un título que diga la idea': ['arma-titulo'],
      'Paso a paso: la oración que recoge todo': ['subraya-tesis'],
      'Paso a paso: medir la talla de un resumen': ['talla-idea'],
      'Paso a paso: columnas y adornos': ['pilares'],
      'Paso a paso: ¿escrito o solo suena cierto?': ['todo-o-parte'],
      'Paso a paso: un resumen sin sobras': ['tacha-resumen'],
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
      'Paso a paso: la oración que explica': ['subraya-rasgo'],
      'Paso a paso: cuatro pistas, una por una': ['pista-tipo'],
      'Paso a paso: los signos que explican': ['signo-oficio'],
      'Paso a paso: seguir el hilo hacia atrás': ['tira-referente'],
      'Paso a paso: la palabra que encaja': ['cambia-palabra'],
      'Paso a paso: la frase que explica el texto': ['ajusta-alcance'],
      'Paso a paso: comprobar lo que entendiste': ['comprueba-apuesta'],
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
      'Paso a paso: las cuatro familias': ['genero-o-cita'],
      'Paso a paso: llenar el hueco': ['bisagras'],
      'Paso a paso: causa, consecuencia o contraste': ['pinta-tipos'],
      'Paso a paso: la línea del tiempo': ['linea-vida'],
      'Paso a paso: ordenar un texto': ['ordena-texto'],
      'Paso a paso: «aunque» ayuda a descartar': ['descarta-prueba'],
      'Paso a paso: qué hace cada párrafo': ['mapa-margen'],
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
      'Paso a paso: armar el mapa': ['mapa-margen'],
      'Paso a paso: las tres partes de la orden': ['lee-la-orden'],
      'Paso a paso: la talla de un resumen': ['talla-idea'],
      'Paso a paso: resumir el texto entero': ['tacha-resumen'],
      'Paso a paso: la palabra clave': ['donde-mirar'],
      'Paso a paso: ordenar un proceso': ['pasos-del-proceso'],
      'Paso a paso: sellar cada opción': ['sella-parrafo'],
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
      'Paso a paso: un texto, párrafo por párrafo': ['mapa-margen'],
      'Paso a paso: ordenar con las palabras que enlazan': ['ordena-texto'],
      'Paso a paso: evocar, definir, comparar y recomendar': ['pista-tipo'],
      'Paso a paso: pruebas, explicaciones y adornos': ['pilares'],
      'Paso a paso: la idea y su prueba': ['talla-idea'],
      'Paso a paso: la idea de otro y su respuesta': ['comprueba-apuesta'],
      'Paso a paso: escrito, deducido o inventado': ['dice-deduce'],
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
      'Paso a paso: primero la relación, luego la ficha': ['bisagras'],
      'Paso a paso: las familias, con más palabras': ['pinta-tipos'],
      'Paso a paso: la cadena de causas': ['pasos-del-proceso'],
      'Paso a paso: seguir a las palabras cortas': ['tira-referente'],
      'Paso a paso: los signos que ordenan ideas': ['signo-oficio'],
      'Paso a paso: EXCEPTO cuando el texto lo niega': ['sella-parrafo'],
      'Paso a paso: ni más ni menos': ['ajusta-alcance'],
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
      'Paso a paso: pintar cada voz': ['pinta-voces'],
      'Paso a paso: comillas o palabras contadas': ['genero-o-cita'],
      'Paso a paso: traducir una imagen': ['voz-de-la-fuente'],
      'Paso a paso: buscar en una crónica': ['donde-mirar'],
      'Paso a paso: a quién apunta cada palabra': ['tira-referente'],
      'Paso a paso: deducir cómo es alguien': ['dice-deduce'],
      'Paso a paso: la línea del tiempo de una crónica': ['linea-vida'],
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
      'Paso a paso: apostar con el título y la ficha': ['antes-de-leer'],
      'Paso a paso: ponerle verbo al párrafo': ['mapa-margen'],
      'Paso a paso: adivinar dónde está la respuesta': ['donde-mirar'],
      'Paso a paso: los tres escalones': ['dice-deduce'],
      'Paso a paso: la talla sin promesas de más': ['talla-idea'],
      'Paso a paso: EXCEPTO y la palabra trampa': ['sella-parrafo'],
      'Paso a paso: quién sostiene cada frase': ['pinta-voces'],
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
      'Paso a paso: cambiar sin romper': ['cambia-palabra'],
      'Paso a paso: descartar candidatos': ['tira-referente'],
      'Paso a paso: qué hace la segunda idea': ['bisagras'],
      'Paso a paso: signos con oficio': ['signo-oficio'],
      'Paso a paso: para qué está cada oración': ['pista-tipo'],
      'Paso a paso: poner a prueba una apuesta': ['comprueba-apuesta'],
      'Paso a paso: tumbar opciones falsas': ['descarta-prueba'],
    },
    cierre: 'La palabra se prueba en su oración, el referente por género, número y sentido, y toda opción falsa cae con el texto.',
  });
}
;
//#archivo js/explora-det-icf-ma-azar.js
// Lecciones muy detalladas del mundo «icf-ma-azar» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para quien
// casi no sabe nada: cada palabra y cada signo se explican, antes de cada ejercicio hay un «Paso a paso» y los ejercicios van
// intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios, el gimnasio y la explicación original.
{
  const clip = x => Math.max(0, Math.min(1, x));
  const ent = x => Math.round(x) || 0;
  const mez = (a, b, t) => a + (b - a) * clip(t);
  const mira = (texto, dib, v, alto, momentos, idea) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  // El rótulo de una casilla en TeX: el «por», el «entre», el «menos» y el tanto por ciento salen del texto.
  const tx = t => `$\\text{${t.replace(/%/g, '\\%').replace(/·/g, '}\\cdot\\text{').replace(/÷/g, '}\\div\\text{').replace(/−/g, '}-\\text{')}}$`;
  const casillas = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas: filas.map(([t, r]) => ({ tex: tx(t), r })), fichas, pista }, idea);
  const toca = (texto, opciones, bien, pista, idea) =>
    xpHaz('hoja', texto, { modo: 'toca', letras: ['A', 'B', 'C', 'D'].slice(0, opciones.length), meta: bien, paras: opciones.map(o => [o]), pista }, idea);
  // Fichas con los casilleros en una sola fila.
  const enFila = (texto, rotulos, fichas, meta, pista, idea) => {
    const n = rotulos.length, w = Math.min(92, Math.floor(340 / n) - 8);
    return xpHaz('fichas', texto, { slots: rotulos.map((et, i) => ({ x: 340 * (i + 0.5) / n, y: 36, w, et })), fichas, meta, alto: 80, pista }, idea);
  };
  // Un casillero redondeado con su texto en el centro.
  const caja = (K, x, y, w, h, s, tono = 'fc', cls = '') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls);
  // Renglones de una solución: [rótulo, cuenta, color]; aparecen de a uno (f = cuántos se ven).
  const tablero = filas => (v, K) => {
    let h = K.t(170, 20, v.t, 'ta') + K.r(10, 32, 320, filas.length * 40 + 4, 'fn d', 10);
    filas.forEach(([rot, cuenta, tono], i) => {
      const y = 38 + i * 40;
      h += K.f(clip(v.f - i), caja(K, 16, y, 96, 32, rot, 'fc', 's') + caja(K, 118, y, 206, 32, cuenta, tono || 'fa'));
    });
    return h + K.t(170, filas.length * 40 + 60, v.r, 'tg');
  };
  // Cuatro errores comunes: a la izquierda lo que está mal y a la derecha lo correcto; aparecen de a uno (f1…f4).
  const errores = (v, K) => {
    let h = K.t(87, 18, 'así no', 's tf') + K.t(253, 18, 'así sí', 's to');
    for (let i = 1; i <= 4; i++) {
      const y = 28 + (i - 1) * 42;
      h += K.f(v[`f${i}`], caja(K, 6, y, 160, 32, v[`m${i}`], 'ff', 's') + K.l(26, y + 28, 146, y + 28, 'lf') + caja(K, 174, y, 160, 32, v[`b${i}`], 'fo', 's'));
    }
    return h;
  };
  const cuatro = lista => lista.reduce((o, [m, b], i) => ({ ...o, [`m${i + 1}`]: m, [`b${i + 1}`]: b, [`f${i + 1}`]: 0 }), {});
  // Puestos en fila: rótulo arriba y, al llegar su turno (k), cuántas opciones tiene cada uno.
  const puestos = (rotulos, nums) => (v, K) => {
    const n = rotulos.length, w = Math.min(64, (324 - (n - 1) * 5) / n), x0 = 170 - (n * w + (n - 1) * 5) / 2;
    let h = '';
    rotulos.forEach((r, i) => {
      const x = x0 + i * (w + 5);
      h += K.t(x + w / 2, 26, r, 's tm') + K.r(x, 36, w, 48, 'fc', 8) + K.f(clip(v.k - i), K.r(x, 36, w, 48, 'fa', 8) + K.t(x + w / 2, 67, nums[i], 'b'));
      if (i) h += K.f(clip(v.k - i), K.t(x - 2.5, 104, '·', 'b tg'));
    });
    return h + K.t(170, 132, v.r, 'b') + K.t(170, 160, v.s, 's tg');
  };
  // Tres casillas de una clave: rótulo, lo que cabe y cuántas opciones son.
  const clave = (rotulos, dentro, nums, ri = -1) => (v, K) => {
    let h = '';
    [20, 128, 236].forEach((x, i) => {
      const f = [v.a, v.b, v.c][i], n = i === ri && v.rep > 0.5 ? nums[0] : nums[i];
      h += K.t(x + 42, 22, rotulos[i], 's tm') + K.r(x, 32, 84, 40, 'fc', 8) + K.f(v.ej, K.t(x + 42, 57, dentro[i], ''));
      h += K.f(f, K.r(x + 20, 80, 44, 32, i === 2 ? 'fg' : 'fa', 8) + K.t(x + 42, 102, n, 'b'));
    });
    h += K.f(v.b, K.t(116, 102, '·', 'b tg')) + K.f(v.c, K.t(224, 102, '·', 'b tg'));
    let d = '';
    for (let i = 0; i < 10; i++) d += K.r(22 + i * 30, 124, 26, 28, 'fa', 6) + K.t(35 + i * 30, 143, i, 's');
    return h + K.f(v.d, d) + K.t(170, 180, v.r, 'tg') + K.t(170, 206, v.s, 's tm');
  };

  // ============================================================================================ 1 · sumar o multiplicar
  const signos1 = (v, K) => {
    let h = K.t(170, 22, v.t, 'ta');
    ['banano', 'pera', 'uva', 'galleta', 'galleta'].forEach((n, i) => {
      const x = [12, 76, 140, 214, 278][i];
      h += K.f(i < 3 ? v.a : v.b, caja(K, x, 36, 56, 34, n, i < 3 ? 'fa' : 'fg', 's'));
    });
    h += K.f(v.q, K.l(282, 72, 330, 34, 'lf gr'));
    for (let g = 0; g < 3; g++) h += K.f(v.g, K.r(44 + g * 90, 86, 72, 34, 'fc', 12) + K.c(66 + g * 90, 103, 9, 'fA') + K.c(94 + g * 90, 103, 9, 'fA'));
    return h + K.t(170, 154, v.r, 'b') + K.t(170, 182, v.n, 's tg');
  };
  const helado = (v, K) => {
    let h = caja(K, 10, 14, 78, 36, '4 sabores', 'fa', 's') + caja(K, 104, 14, 78, 36, '2 tamaños', 'fa', 's') + caja(K, 198, 14, 78, 36, v.s > 0.5 ? '5 salsas' : '? salsas', 'fg', 's');
    h += K.t(96, 38, '·', 'b') + K.t(190, 38, '·', 'b') + K.f(v.tot, K.t(308, 38, '= 40', 'b'));
    for (let f = 0; f < 5; f++) for (let c = 0; c < 8; c++) {
      h += K.f(f ? clip(v.k - f) : v.a, K.r(66 + c * 26, 64 + f * 24, 22, 18, f ? 'fg' : 'fa', 4));
    }
    return h + K.t(170, 208, v.r, 'tg');
  };
  const cosas = (v, K) => {
    let h = K.t(87, 20, 'las dos cosas: ·', 's to') + K.t(253, 20, 'una sola: +', 's tg');
    h += K.l(170, 30, 170, 156, 'lm d');
    h += K.f(v.a, caja(K, 6, 32, 156, 34, 'buñuelo y café', 'fo', 's'));
    h += K.f(v.b, caja(K, 178, 32, 156, 34, 'buñuelo o café: uno', 'fg', 's'));
    h += K.f(v.c, caja(K, 6, 74, 156, 34, 'cine hoy y río mañana', 'fo', 's'));
    h += K.f(v.d, caja(K, 6, 116, 156, 34, 'libro, lápiz y regla', 'fo', 's'));
    return h + K.t(170, 186, v.r, 'tg');
  };
  const caminos = (v, K) => {
    let h = '';
    [-16, 0, 16].forEach(d => { h += K.f(v.a, K.pl([[40, 108], [105, 82 + d], [170, 62]], 'la')); });
    [-26, -13, 0, 13, 26].forEach(d => { h += K.f(v.b, K.pl([[170, 62], [235, 86 + d], [300, 108]], 'lg')); });
    [150, 170].forEach(y => { h += K.f(v.d, K.pl([[40, 108], [95, y], [245, y], [300, 108]], 'lf')); });
    h += K.c(40, 108, 9, 'fA') + K.c(170, 62, 9, 'fG') + K.c(300, 108, 9, 'fF');
    h += K.t(26, 88, 'casa', 's') + K.t(170, 24, 'parque', 's') + K.t(308, 136, 'estadio', 's');
    h += K.f(v.a, K.t(82, 46, '3 calles', 's ta')) + K.f(v.b, K.t(272, 46, '5 calles', 's tg')) + K.f(v.d, K.t(170, 190, '2 avenidas directas', 's tf'));
    return h + K.t(170, 216, v.r, 'tg');
  };
  const claveRST = clave(['letra', 'otra letra', 'número'], ['R a V', 'R a V', '1 a 3'], ['5', '4', '3'], 1);
  const clavePar = clave(['rueda 1', 'rueda 2', 'rueda 3'], ['1 a 8', '1 a 8', 'solo pares'], ['8', '8', '4']);
  const luces = (v, K) => {
    const n = Math.max(1, ent(v.n)), m = 2 ** n;
    let h = '';
    for (let j = 0; j < n; j++) h += K.c(170 - (n - 1) * 17 + j * 34, 36, 12, 'fG');
    h += K.t(16, 20, `luces: ${n}`, 's tm', 'start');
    for (let i = 0; i < m; i++) {
      const x = 40 + (i % 4) * 68, y = 60 + Math.floor(i / 4) * 24;
      h += K.r(x, y, 58, 20, 'fc', 6);
      for (let j = 0; j < n; j++) h += K.c(x + 9 + j * 13, y + 10, 5, (i >> j) & 1 ? 'fG' : 'fn');
    }
    return h + K.t(170, 180, v.r, 'b') + K.t(170, 210, v.s, 's tg');
  };
  const soloLuces = (v, K) => {
    const n = ent(v.n);
    let h = K.t(170, 24, 'meta: 128 maneras', 'tg');
    for (let j = 0; j < n; j++) h += K.c(170 - (n - 1) * 17 + j * 34, 62, 13, 'fG') + K.r(163 - (n - 1) * 17 + j * 34, 76, 14, 10, 'fc', 2);
    return h;
  };
  const siNo = (v, K) => {
    let h = K.t(170, 22, 'dos preguntas de sí o no', 'ta');
    ['sí, sí', 'sí, no', 'no, sí', 'no, no'].forEach((s, i) => {
      const x = 10 + i * 82;
      h += caja(K, x, 44, 74, 42, s, 'fc') + (i < 3 ? K.f(v.al, caja(K, x, 44, 74, 42, s, 'fo')) : K.f(v.nin, caja(K, x, 44, 74, 42, s, 'ff')));
    });
    h += K.f(v.al, K.t(133, 112, 'al menos un sí: 3', 's to')) + K.f(v.nin, K.t(293, 112, 'ningún sí: 1', 's tf'));
    return h + K.t(170, 146, v.r, 'b') + K.t(170, 176, v.s, 's tg');
  };

  xpDetalla('icf-ma-azar-1', {
    antes: [
      ['Desde cero: casos y signos',
        mira('Empecemos desde cero. **Contar casos** es averiguar de cuántas **maneras distintas** puede pasar algo. Para eso hay unos **signos**.',
          signos1, { a: 0, b: 0, g: 0, q: 0, t: 'cada manera distinta es un caso', r: '', n: '' }, 196, [
            ['Un caso es una de las maneras distintas en que puede pasar algo.', {}],
            ['Con 3 frutas, escoger una puede pasar de 3 maneras: son 3 casos.', { a: 1, t: '3 frutas: 3 casos' }],
            ['El signo + se lee «más» y junta: 3 frutas más 2 galletas son 5 cosas.', { b: 1, t: 'juntar', r: '3 + 2 = 5', n: '+ se lee «más»' }, '$3 + 2 = 5$'],
            ['El punto · se lee «por». Quiere decir grupos iguales: 3 grupos de 2.', { g: 1, t: '3 grupos de 2', r: '3 · 2 = 6', n: '· se lee «por»' }, '$3 \\cdot 2 = 6$'],
            ['El signo − se lee «menos» y quita: de 5 cosas, si quitas 1, quedan 4.', { g: 0, q: 1, t: 'quitar 1', r: '5 − 1 = 4', n: '− se lee «menos»' }, '$5 - 1 = 4$'],
            ['El signo ÷ se lee «entre» y deshace el «por»: 6 entre 3 grupos da 2.', { q: 0, g: 1, t: 'repartir', r: '6 ÷ 3 = 2', n: '÷ se lee «entre»' }, '$6 \\div 3 = 2$'],
            ['El signo = se lee «es igual a»: los dos lados valen lo mismo.', { t: 'los dos lados valen igual', r: '3 · 2 = 6', n: '= se lee «es igual a»' }],
          ], 'Más junta, por repite grupos, menos quita, entre reparte e igual dice que dos cosas valen lo mismo.'),
        casillas('Calcula cada cuenta.', [['5 + 8', '13'], ['5 · 8', '40'], ['40 ÷ 5', '8']], ['40', '3', '13', '45', '8'],
          'Más junta los dos números, por repite grupos y entre reparte en partes iguales.', '5 + 8 = 13, 5 · 8 = 40 y 40 ÷ 5 = 8.')],
    ],
    luego: {
      'Y multiplica': [['Paso a paso: el número que falta',
        mira('Un helado lleva **sabor, tamaño y salsa**. Con 4 sabores y 2 tamaños salen **40** helados. ¿Cuántas **salsas** hay?',
          helado, { a: 0, k: 1, s: 0, tot: 0, r: 'tres decisiones seguidas' }, 224, [
            ['Armar el helado son tres decisiones, y todas se hacen: se multiplica.', {}],
            ['Primero lo que ya se sabe: 4 sabores por 2 tamaños son 8 parejas.', { a: 1, r: '4 · 2 = 8' }, '$4 \\cdot 2 = 8$'],
            ['El problema dice que en total salen 40 helados distintos.', { tot: 1, r: 'en total: 40 helados' }],
            ['Cada salsa repite las 8 parejas una vez más: aquí van dos tandas.', { k: 2, r: 'una tanda de 8 por cada salsa' }],
            ['Falta el número que por 8 da 40. Se halla dividiendo: 40 entre 8.', { r: '8 · ? = 40' }, '$40 \\div 8 = 5$'],
            ['Caben justo 5 tandas: hay 5 salsas.', { k: 5, s: 1, r: '40 ÷ 8 = 5 salsas' }],
            ['Comprueba multiplicando las tres decisiones: 4 por 2 por 5 son 40.', { r: '4 · 2 · 5 = 40' }, '$4 \\cdot 2 \\cdot 5 = 40$'],
          ], 'Multiplica lo que conoces y divide el total entre ese resultado: sale la decisión que falta.'),
        enFila('Una bicicleta lleva **5** colores, **3** sillas y varios tipos de llanta: hay **45** modelos. Pon colores por sillas y las llantas.',
          ['color · silla', 'llantas'], ['8', '3', '40', '15', '5'], ['15', '3'],
          'Primero multiplica lo que conoces. Luego busca el número que por ese resultado da el total.', '$5 \\cdot 3 = 15$ y $45 \\div 15 = 3$.')],
      ],
      'O suma': [
        ['Paso a paso: ¿una cosa o varias?',
          mira('Antes de hacer la cuenta, lee la situación y pregunta: ¿al final hago **las dos cosas** o escojo **una sola**?',
            cosas, { a: 0, b: 0, c: 0, d: 0, r: '¿las dos o una sola?' }, 196, [
              ['La clave no está en los números, sino en lo que se hace con ellos.', {}],
              ['Llevarse un buñuelo y un café son dos elecciones: se multiplica.', { a: 1, r: 'dos elecciones: ·' }],
              ['Pedir un solo producto, buñuelo o café, es una elección: se suma.', { b: 1, r: 'una elección: +' }],
              ['Si pasan en días distintos, igual son dos elecciones: se multiplica.', { c: 1, r: 'dos días, dos elecciones' }],
              ['Tres elecciones seguidas también se multiplican, una tras otra.', { d: 1, r: 'tres elecciones: · y ·' }],
              ['No cuentes cuántas cosas se nombran: cuenta con cuántas te quedas.', { r: '¿con cuántas me quedo?' }],
            ], 'Si se hacen todas las elecciones, se multiplica; si se toma una sola entre varios grupos, se suma.'),
          toca('Toca las **dos** situaciones en que los números se **multiplican**.',
            ['Donar un solo juguete: un balón o un trompo', 'Elegir una camiseta y unos tenis', 'Pedir una sola bebida: un jugo o una gaseosa', 'Ir al museo temprano y al parque en la tarde'],
            [1, 3], 'En dos de ellas al final se tienen dos cosas o se hacen dos planes.', 'Camiseta y tenis, museo y parque: dos elecciones en cada una.')],
        ['Paso a paso: caminos con paradas',
          mira('Un viaje puede tener **tramos**: pedazos de camino que se recorren uno después del otro. ¿Cuántas maneras hay de llegar?',
            caminos, { a: 0, b: 0, d: 0, r: 'de la casa al estadio' }, 224, [
              ['Hay que ir de la casa al estadio. En la mitad queda un parque.', {}],
              ['De la casa al parque hay 3 calles. Del parque al estadio, 5.', { a: 1, b: 1, r: 'dos tramos seguidos' }],
              ['Pasando por el parque se hacen los dos tramos: 3 por 5 son 15.', { r: 'por el parque: 3 · 5 = 15' }, '$3 \\cdot 5 = 15$'],
              ['También hay 2 avenidas que van directo, sin pasar por el parque.', { d: 1, r: 'directo: 2' }],
              ['En un viaje se va por el parque o directo, no por ambos: se suma.', { r: 'uno u otro: se suma' }],
              ['En total hay 15 más 2: 17 maneras de llegar.', { r: '15 + 2 = 17 maneras' }, '$15 + 2 = 17$'],
            ], 'Tramos seguidos se multiplican; caminos entre los que se escoge se suman.'),
          enFila('Del colegio a la biblioteca: pasando por la plaza hay **4** calles y luego **3**; directo hay **6**. Pon cada cantidad y el total.',
            ['por la plaza', 'directo', 'en total'], ['7', '6', '72', '18', '12', '13'], ['12', '6', '18'],
            'Por la plaza se recorren los dos tramos. Al final escoges un lado u otro.', '$4 \\cdot 3 = 12$, directo 6 y $12 + 6 = 18$.')],
        ['Paso a paso: casillas sin repetir',
          mira('Una **clave** se cuenta casilla por casilla: se escribe cuántas opciones caben en cada una y luego se **multiplica**.',
            claveRST, { a: 0, b: 0, c: 0, d: 0, ej: 0, rep: 0, r: 'una casilla por cada decisión', s: '' }, 218, [
              ['Cada casilla de la clave es una decisión, y todas se llenan.', {}],
              ['Dígitos son los signos 0, 1, 2 y así hasta 9. Con el cero son diez.', { d: 1, r: 'del 0 al 9 hay 10 dígitos' }],
              ['Ejemplo: dos letras distintas entre R, S, T, U y V, y un número del 1 al 3.', { d: 0, ej: 1, r: 'qué cabe en cada casilla' }],
              ['En la primera caben 5 letras. «Distintas» prohíbe repetir: en la segunda quedan 4.', { a: 1, b: 1, r: 'primero 5 y después 4' }],
              ['El número no choca con las letras: tiene sus 3 opciones.', { c: 1, r: 'número: 3' }],
              ['Se multiplican las tres casillas: 5 por 4 por 3 son 60 claves.', { r: '5 · 4 · 3 = 60 claves' }, '$5 \\cdot 4 \\cdot 3 = 60$'],
              ['Si dijera «se pueden repetir», la segunda tendría otra vez 5.', { rep: 1, r: 'repitiendo: 5 en la segunda', s: 'lee si deja repetir' }],
            ], 'Una casilla por decisión; sin repetir, la siguiente casilla del mismo tipo tiene una opción menos.'),
          enFila('Un casillero usa dos letras **distintas** entre M, N, P, Q, R, S y T, y un número del 1 al 4. Pon cada casilla y el total.',
            ['letra', 'otra', 'número', 'claves'], ['196', '6', '4', '17', '168', '7', '49'], ['7', '6', '4', '168'],
            'Cuenta las letras de la lista. La segunda no puede copiar a la primera; el número va aparte.', '$7 \\cdot 6 \\cdot 4 = 168$ claves.')],
        ['Paso a paso: duplicar y duplicar',
          mira('Cada **luz** puede estar prendida o apagada. ¿De cuántas maneras puede quedar un grupo de luces?',
            luces, { n: 1, r: '1 luz: 2 maneras', s: 'prendida o apagada' }, 224, [
              ['Con una sola luz hay 2 maneras: apagada o prendida.', {}],
              ['Con dos luces, cada estado de una va con cada estado de la otra.', { n: 2, r: '2 · 2 = 4', s: '4 maneras' }, '$2 \\cdot 2 = 4$'],
              ['Con tres, las 4 de antes salen con la nueva apagada y con ella prendida.', { n: 3, r: '2 · 2 · 2 = 8', s: '8 maneras' }, '$4 \\cdot 2 = 8$'],
              ['Cada luz nueva duplica, o sea multiplica por 2, lo que había.', { s: 'cada luz: el doble' }],
              ['2 · 2 · 2 se escribe corto 2³. El numerito dice cuántos doses se multiplican.', { r: '2³ = 8', s: '2³ es 2 · 2 · 2' }, '$2^3 = 8$'],
              ['Al revés: si hay 16 maneras, se multiplicaron cuatro doses. Son 4 luces.', { n: 4, r: '2⁴ = 16: son 4 luces', s: '2 · 2 · 2 · 2 = 16' }, '$2^4 = 16$'],
            ], 'Para saber cuántas luces hay, multiplica doses hasta llegar al total y cuenta cuántos usaste.'),
          xpHaz('dibujo', 'Un tablero de luces puede quedar de **128** maneras. Mueve el control hasta las **luces** que tiene.',
            { dib: soloLuces, v: { n: 1 }, metas: { n: 7 }, alto: 172, manijas: [{ k: 'n', min: 1, max: 9, paso: 1, et: 'luces' }],
              dice: () => 'Cada luz nueva duplica las maneras.', pista: 'Empieza en 2 con una luz y ve doblando; cuenta las luces que gastas hasta la meta.' },
            'Siete doses multiplicados dan 128: son 7 luces.')],
        ['Paso a paso: una casilla con regla',
          mira('A veces **una casilla** trae su propia regla. Esa casilla pierde opciones y las demás quedan **igual**.',
            clavePar, { a: 0, b: 0, c: 0, d: 0, ej: 0, rep: 0, r: 'tres ruedas con números', s: '' }, 218, [
              ['Un candado tiene tres ruedas con los números del 1 al 8.', { ej: 1 }],
              ['La regla de este candado: la última rueda solo acepta números pares.', { r: 'la regla es de la última', s: 'pares: 2, 4, 6 y 8' }],
              ['La primera y la segunda no tienen regla: cada una tiene 8 opciones.', { a: 1, b: 1, r: 'sin regla: 8 y 8' }],
              ['La última se queda con 2, 4, 6 y 8: son 4 opciones.', { c: 1, r: 'con regla: 4' }],
              ['Se permite repetir, así que usar un número no le quita nada a otra rueda.', { r: 'repetir permitido', s: 'no se resta nada más' }],
              ['Se multiplica rueda por rueda: 8 por 8 por 4 son 256 claves.', { r: '8 · 8 · 4 = 256 claves' }, '$8 \\cdot 8 \\cdot 4 = 256$'],
              ['Otra regla común, «no puede ser 0», quita una sola opción a esa casilla.', { s: '«no puede ser 0»: una menos' }],
            ], 'Primero mira qué casilla tiene regla, cuenta sus opciones y después multiplica todas.'),
          casillas('Dos ruedas del 1 al 7, se puede repetir, y la **segunda** solo acepta **impares**. Completa.',
            [['opciones de la primera', '7'], ['opciones de la segunda', '4'], ['claves en total', '28']], ['4', '49', '28', '3', '7', '11'],
            'Cuenta los impares uno por uno: 1, 3 y los que siguen. La primera rueda no tiene regla.', 'La segunda tiene 1, 3, 5 y 7: $7 \\cdot 4 = 28$.')],
      ],
      'Más difícil: al menos uno': [['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes al contar casos. Míralos despacio.',
          errores, cuatro([['sumar dos elecciones', 'multiplicarlas'], ['repetir si es distinto', 'quitar esa opción'], ['sumar y no restar', 'quitar los de ambos'], ['pasar del total', 'revisar el doble']]), 196, [
            ['Error 1: sumar cuando se hacen dos elecciones. Ahí se multiplica.', { f1: 1 }],
            ['Error 2: contar igual las casillas cuando el enunciado dice «distintos».', { f2: 1 }],
            ['Error 3: sumar dos grupos sin restar a quienes están en los dos.', { f3: 1 }],
            ['Error 4: dar un resultado mayor que todo lo que había. Algo se contó dos veces.', { f4: 1 }],
            ['Con las cifras 1, 2, 3 y 4, dos distintas dan 4 por 3: son 12 y no 16.', {}, '$4 \\cdot 3 = 12$'],
            ['Si dos grupos comparten gente, resta los repetidos una sola vez.', {}],
          ], 'Revisa si son dos elecciones o una, si se puede repetir y si alguien quedó contado dos veces.'),
        casillas('De **45** clientes, **28** compraron pan, **21** leche y **9** las dos cosas. Completa.',
          [['solo pan', '19'], ['solo leche', '12'], ['ninguna de las dos', '5']], ['5', '28', '19', '4', '12'],
          'A cada grupo quítale los que están en ambos. Después mira cuántos clientes faltan por contar.', '$28 - 9 = 19$, $21 - 9 = 12$ y $45 - 19 - 12 - 9 = 5$.')],
      ],
    },
    previo: {
      'Más difícil: al menos uno': [['Antes: alguno y ninguno',
        mira('Pronto saldrá la frase «**al menos uno**». Entendamos qué quiere decir y cuál es su **contrario**.',
          siNo, { al: 0, nin: 0, r: '4 formas de responder', s: '2 · 2 = 4' }, 188, [
            ['Dos preguntas de sí o no se pueden responder de 2 por 2 maneras.', {}, '$2 \\cdot 2 = 4$'],
            ['«Al menos uno» quiere decir uno o más: con uno ya se cumple.', { al: 1, r: 'al menos un sí', s: 'uno, dos o más' }],
            ['Las tres primeras tienen al menos un «sí», aunque una tenga dos.', { r: '3 tienen algún sí' }],
            ['Lo contrario es «ninguno»: ni un solo «sí». Solo la última cumple eso.', { nin: 1, r: 'ningún sí: no, no', s: 'el contrario' }],
            ['Juntas completan todo: las 4 formas menos la de ningún «sí» dejan 3.', { r: '4 − 1 = 3', s: 'todas − ninguno' }, '$4 - 1 = 3$'],
          ], '«Al menos uno» y «ninguno» son contrarios: juntos completan todos los casos.'),
        enFila('Ahora son **tres** preguntas de sí o no. Pon cuántas formas hay, cuántas sin ningún «sí» y cuántas con **al menos uno**.',
          ['formas', 'ningún sí', 'algún sí'], ['6', '1', '7', '9', '8', '3'], ['8', '1', '7'],
          'Cada pregunta nueva duplica las formas. Solo una forma es toda de «no».', '$2 \\cdot 2 \\cdot 2 = 8$, una es toda de «no» y $8 - 1 = 7$.')],
      ],
    },
    practica: {
      'Paso a paso: el número que falta': ['arbol-ramas'],
      'Paso a paso: ¿una cosa o varias?': ['se-multiplica'],
      'Paso a paso: caminos con paradas': ['rutas-tramos'],
      'Paso a paso: casillas sin repetir': ['placa-casillas'],
      'Paso a paso: duplicar y duplicar': ['interruptores'],
      'Paso a paso: una casilla con regla': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Contar casillas, multiplicar elecciones seguidas, sumar caminos aparte y restar lo que se contó dos veces.',
  });

  // ============================================================================================ 2 · permutaciones y combinaciones
  const oficios = (v, K) => {
    let h = '';
    [105, 235].forEach((x, i) => { h += K.r(x - 42, 104, 84, 44, 'fc', 10) + K.t(x, 166, i ? 'trapea' : 'barre', 's tm'); });
    for (let i = 0; i < 5; i++) {
      const t = i === 0 ? clip(v.a) : i === 1 ? clip(v.b) : 0, x = mez(70 + i * 50, i ? 235 : 105, t), y = mez(36, 126, t);
      h += K.c(x, y, 15, i === 0 ? 'fa' : i === 1 ? 'fg' : 'fc') + K.t(x, y + 5, i + 1, '');
    }
    h += K.f(v.a, K.t(105, 92, '5 opciones', 's ta')) + K.f(v.b, K.t(235, 92, '4 opciones', 's tg'));
    return h + K.t(170, 196, v.r, 'tg');
  };
  const siete = puestos(['1.º', '2.º', '3.º', '4.º', '5.º', '6.º', '7.º'], ['7', '6', '5', '4', '3', '2', '1']);
  const cuadros = puestos(['lugar 1', 'lugar 2', 'lugar 3', 'lugar 4'], ['8', '7', '6', '5']);
  const prueba = (v, K) => {
    const ficha = (x, y, s, tono) => caja(K, x - 34, y - 14, 68, 28, s, tono, 's');
    let h = K.t(90, 18, 'presidente', 's tm') + K.t(250, 18, 'vocero', 's tm') + K.r(48, 26, 84, 40, 'fc', 8) + K.r(208, 26, 84, 40, 'fc', 8);
    const a = clip(v.a), b = clip(v.b), salto = Math.sin(Math.PI * a) * 12;
    h += ficha(mez(90, 250, a), 46 - salto, 'Ana', 'fa') + ficha(mez(250, 90, a), 46 + salto, 'Luis', 'fg');
    h += K.f(v.va, K.t(170, 86, 'al cambiar: otro resultado', 's tf'));
    const s2 = Math.sin(Math.PI * b) * 12;
    h += K.r(70, 100, 200, 52, 'fc', 24) + ficha(mez(120, 220, b), 126 - s2, 'atlas', 'fa') + ficha(mez(220, 120, b), 126 + s2, 'novela', 'fg');
    h += K.f(v.vb, K.t(170, 176, 'al cambiar: llevas lo mismo', 's to'));
    return h + K.t(170, 206, v.r, 'tg');
  };
  const premios = (v, K) => {
    let h = '';
    const usados = [v.a, v.b, v.c].filter(x => x > 0.5).length;
    for (let i = 0; i < 9; i++) h += K.c(34 + i * 34, 34, 14, i < usados ? 'fn d' : 'fa') + K.t(34 + i * 34, 39, i + 1, 's');
    [[v.a, 80, '9', '1.º premio', 'fg'], [v.b, 170, '8', '2.º premio', 'fa'], [v.c, 260, '7', '3.º premio', 'ff']].forEach(([f, x, n, rot, tono]) => {
      h += K.r(x - 36, 74, 72, 48, 'fc', 8) + K.f(f, K.r(x - 36, 74, 72, 48, tono, 8) + K.t(x, 105, n, 'b')) + K.t(x, 140, rot, 's tm');
    });
    h += K.f(v.b, K.t(125, 105, '·', 'b')) + K.f(v.c, K.t(215, 105, '·', 'b'));
    return h + K.t(170, 168, v.r, 'b') + K.t(170, 196, v.s, 's tg');
  };
  const buscar = tablero([['la meta', '132 maneras', 'fg'], ['10 personas', '10 · 9 = 90: falta', 'ff'], ['11 personas', '11 · 10 = 110: falta', 'ff'], ['12 personas', '12 · 11 = 132: es', 'fo']]);
  const veces = tablero([['2 personas', '2 · 1 = 2 órdenes'], ['3 personas', '3 · 2 · 1 = 6 órdenes'], ['4 personas', '4 · 3 · 2 · 1 = 24 órdenes'], ['los grupos', 'con orden ÷ veces', 'fo']]);
  const juntar = (v, K) => {
    let h = K.t(170, 20, '9 poemas, se publican 3', 'ta') + K.f(v.a, K.t(170, 48, 'con orden: 9 · 8 · 7 = 504', ''));
    ['PQR', 'PRQ', 'QPR', 'QRP', 'RPQ', 'RQP'].forEach((s, i) => { h += K.f(clip(v.b * 6 - i), caja(K, 13 + i * 53, 62, 49, 28, s, v.c > 0.5 ? 'fa' : 'fc', 's')); });
    h += K.f(v.c, `<rect class="xl lg d gr" x="7" y="56" width="327" height="40" rx="14"/>` + K.t(170, 116, 'los mismos 3 poemas: 6 veces', 's tg'));
    h += K.f(v.d, K.t(170, 150, '504 ÷ 6 = 84', 'b to'));
    return h + K.t(170, 180, v.r, 's tm');
  };

  xpDetalla('icf-ma-azar-2', {
    antes: [
      ['Desde cero: puestos y decisiones',
        mira('Empecemos desde cero. Un **puesto** es un lugar que hay que llenar: una silla, un cargo o una posición en una fila.',
          oficios, { a: 0, b: 0, r: 'dos puestos por llenar' }, 210, [
            ['Aquí hay 5 voluntarios y dos puestos: quien barre y quien trapea.', {}],
            ['Llenar un puesto es tomar una decisión: ¿quién va ahí?', { r: 'un puesto, una decisión' }],
            ['Para barrer sirve cualquiera: hay 5 opciones.', { a: 1, r: 'primero: 5 opciones' }],
            ['Para trapear quedan 4, porque quien barre ya está ocupado.', { b: 1, r: 'después: 4 opciones' }],
            ['Son decisiones seguidas, así que se multiplican con el punto, «por».', { r: '5 · 4' }],
            ['5 por 4 son 20 maneras de repartir los dos oficios.', { r: '5 · 4 = 20 maneras' }, '$5 \\cdot 4 = 20$'],
            ['Como nadie ocupa dos puestos, las opciones bajan de una en una.', { r: 'nadie repite: baja de a 1' }],
          ], 'Cada puesto es una decisión; si nadie repite, el siguiente tiene una opción menos.'),
        casillas('Entre **12** personas se eligen quien cocina y quien lava, y nadie hace las dos cosas. Completa.',
          [['opciones para cocinar', '12'], ['opciones para lavar', '11'], ['maneras en total', '132']], ['144', '11', '132', '23', '12'],
          'Después de elegir a quien cocina, esa persona ya no está disponible.', '$12 \\cdot 11 = 132$ maneras.')],
    ],
    luego: {
      'Desde cero: ordenar en fila': [['Paso a paso: la fila completa',
        mira('Cuando se acomodan **todas** las cosas en fila, hay tantos puestos como cosas. Llenemos **7** puestos despacio.',
          siete, { k: 0, r: '7 cuadernos, 7 puestos', s: '' }, 172, [
            ['Hay 7 cuadernos distintos y un estante con 7 puestos.', {}],
            ['En el primer puesto sirven los 7; en el segundo, los 6 que quedan.', { k: 2, r: '7 y luego 6' }],
            ['Siguen 5, 4, 3 y 2: cada puesto gasta un cuaderno.', { k: 6, r: 'baja de uno en uno' }],
            ['En el último queda 1: solo hay una manera de llenarlo.', { k: 7, r: 'el último: 1' }],
            ['Se multiplica por partes: 42, luego 210, 840 y 2 520.', { r: '7 · 6 = 42, 42 · 5 = 210', s: '210 · 4 = 840, 840 · 3 = 2 520' }],
            ['Por 2 da 5 040, y multiplicar por 1 no cambia nada.', { r: '2 520 · 2 = 5 040', s: 'por 1 queda igual' }, '$2\\,520 \\cdot 2 = 5\\,040$'],
            ['A toda esa cadena se le llama 7 factorial y se escribe 7!.', { r: '7! = 5 040', s: 'se lee «7 factorial»' }, '$7! = 5\\,040$'],
          ], 'En una fila con todas las cosas se multiplica desde la cantidad que hay hasta llegar a 1.'),
        enFila('**Seis** bailarines entran en fila, uno por puesto. ¿Cuántas opciones quedan en el **tercer** puesto y en el **último**?',
          ['tercer puesto', 'último'], ['6', '1', '3', '4', '2'], ['4', '1'],
          'Ve restando: antes del tercero ya pasaron dos bailarines.', 'Para el tercero quedan 4 y para el último, 1.')],
      ],
      '¿Importa el orden?': [['Paso a paso: la prueba del cambio',
        mira('Para saber si **importa el orden** hay una prueba: arma un resultado, **cambia dos de lugar** y compara.',
          prueba, { a: 0, b: 0, va: 0, vb: 0, r: 'cambia dos y compara' }, 220, [
            ['Primer caso: Ana queda de presidenta y Luis de vocero.', {}],
            ['Cambiemos: ahora preside Luis y habla Ana. Es otro resultado.', { a: 1, va: 1, r: 'otro resultado' }],
            ['Entonces el orden importa: hay cargos o puestos distintos.', { r: 'cargos distintos: importa' }],
            ['Segundo caso: sacas de la biblioteca un atlas y una novela. Cambiémoslos.', { r: 'ahora, los libros' }],
            ['Te llevas exactamente los mismos libros: no pasó nada nuevo.', { b: 1, vb: 1, r: 'el mismo resultado' }],
            ['Cuando todos cumplen el mismo papel, el orden no importa.', { r: 'mismo papel: no importa' }],
            ['Palabras como «turno» o «puesto» avisan, pero haz siempre el cambio.', { r: 'ante la duda, cambia' }],
          ], 'Si al cambiar dos de lugar sale algo distinto, importa; si queda igual, no importa.'),
        toca('Toca las **dos** situaciones en que el orden **sí** importa.',
          ['Repartir los turnos del lunes y del martes', 'Dos vecinos que cargan juntos una mesa', 'Fijar a qué pueblo se va primero y a cuál después', 'Tres colores de témpera para llevar a clase'],
          [0, 2], 'Cambia dos de lugar en cada una y mira si alguien nota la diferencia.', 'Cambiar los turnos o el recorrido da otro resultado.')],
      ],
      'Con orden': [
        ['Paso a paso: tres premios distintos',
          mira('**Nueve** poemas compiten por tres premios distintos. Solo hay **3** puestos: no se llenan los demás.',
            premios, { a: 0, b: 0, c: 0, r: '9 poemas, 3 premios', s: '' }, 208, [
              ['Hay primero, segundo y tercer premio. Los otros poemas no reciben nada.', {}],
              ['Para el primer premio sirven los 9 poemas.', { a: 1, r: '9' }],
              ['Para el segundo quedan 8: el que ganó ya no puede repetir.', { b: 1, r: '9 · 8' }],
              ['Para el tercero quedan 7.', { c: 1, r: '9 · 8 · 7' }],
              ['9 por 8 son 72, y 72 por 7 son 504 maneras.', { r: '9 · 8 · 7 = 504', s: '72 · 7 = 504' }, '$9 \\cdot 8 \\cdot 7 = 504$'],
              ['Se para en tres números porque son tres premios: no se baja hasta 1.', { s: 'tres premios, tres números' }],
              ['Y no se divide: si dos poemas cambian de premio, el resultado es otro.', { s: 'con premios no se divide' }],
            ], 'Con orden, multiplica tantos números como puestos haya, bajando de uno en uno.'),
          enFila('**Seis** danzas compiten por **cuatro** premios distintos. Pon las opciones de cada premio y el total.',
            ['1.º', '2.º', '3.º', '4.º', 'total'], ['18', '5', '360', '3', '6', '120', '4'], ['6', '5', '4', '3', '360'],
            'Son tantos números como premios, y cada premio entregado deja una danza menos.', '$6 \\cdot 5 \\cdot 4 \\cdot 3 = 360$ maneras.')],
        ['Paso a paso: hallar cuántos eran',
          mira('Ahora **al revés**: se sabe cuántas maneras hay de elegir **monitor y secretario**, y falta saber cuántas personas son.',
            buscar, { f: 0, t: 'monitor y secretario', r: '' }, 232, [
              ['Son dos cargos distintos, así que no se divide nada.', {}],
              ['Hay 132 maneras. El total es un número por el que le sigue hacia abajo.', { f: 1, r: 'personas · (una menos)' }],
              ['Probemos con 10 personas: 10 por 9 son 90. Se queda corto.', { f: 2, r: 'hay que subir' }, '$10 \\cdot 9 = 90$'],
              ['Con 11 personas: 11 por 10 son 110. Todavía falta.', { f: 3 }, '$11 \\cdot 10 = 110$'],
              ['Con 12 personas: 12 por 11 son 132. Justo la meta.', { f: 4, r: 'son 12 personas' }, '$12 \\cdot 11 = 132$'],
              ['La respuesta es la cantidad de personas, el número mayor de la cuenta.', { r: 'respuesta: 12' }],
            ], 'Busca dos números seguidos que multiplicados den el total; el mayor es la cantidad de personas.'),
          enFila('Hay **182** maneras de elegir capitán y suplente. Pon cuántas **personas** son y cuántas quedan para **suplente**.',
            ['personas', 'para suplente'], ['12', '13', '91', '14', '180'], ['14', '13'],
            'Prueba con números mayores que 12 y multiplica cada uno por el anterior.', '$14 \\cdot 13 = 182$.')],
      ],
      'Sin orden se divide': [
        ['Paso a paso: grupos sin cargos',
          mira('Ahora de **9** poemas se escogen **3** para publicar, **sin premios**. Se hace en tres pasos.',
            juntar, { a: 0, b: 0, c: 0, d: 0, r: 'sin premios: el orden no importa' }, 192, [
              ['Los tres elegidos reciben lo mismo: es un grupo sin orden.', {}],
              ['Paso 1: cuenta como si importara el orden: 9 por 8 por 7, son 504.', { a: 1, r: 'paso 1: con orden' }, '$9 \\cdot 8 \\cdot 7 = 504$'],
              ['Mira los poemas P, Q y R: en esa cuenta salieron en 6 órdenes.', { b: 1, r: 'paso 2: los repetidos' }],
              ['Pero son el mismo grupo. Tres cosas se ordenan de 3 · 2 · 1 maneras.', { c: 1, r: '3 · 2 · 1 = 6' }, '$3 \\cdot 2 \\cdot 1 = 6$'],
              ['Paso 3: como cada grupo se contó 6 veces, divide 504 entre 6.', { d: 1, r: 'paso 3: dividir' }, '$504 \\div 6 = 84$'],
              ['Son 84 grupos. Ojo: se divide entre 6, no entre 3.', { r: 'entre 6, no entre 3' }],
            ], 'Cuenta con orden, halla en cuántos órdenes sale un mismo grupo y divide.'),
          enFila('De **13** láminas se escogen **2** para regalar juntas. Pon las parejas con orden, las veces que se repite cada una y los grupos.',
            ['con orden', 'se repite', 'grupos'], ['26', '2', '312', '78', '156', '13'], ['156', '2', '78'],
            'Dos láminas se pueden nombrar empezando por cualquiera de las dos.', '$13 \\cdot 12 = 156$ y $156 \\div 2 = 78$.')],
        ['Paso a paso: escribir la solución',
          mira('Una solución se escribe por renglones. Primero lee si el enunciado pide **decidir el orden** de lo que se escoge.',
            cuadros, { k: 0, r: 'de 8 cuadros, 4 en fila', s: '' }, 172, [
              ['De 8 cuadros se escogen 4 y se cuelgan en orden en una pared.', {}],
              ['Como se decide qué va en cada lugar, el orden importa.', { s: 'importa: no se divide' }],
              ['Primer renglón: para el primer lugar hay 8 opciones.', { k: 1, r: 'primer lugar: 8' }],
              ['Segundo renglón: para los siguientes quedan 7, luego 6 y luego 5.', { k: 4, r: 'después: 7, 6 y 5' }],
              ['Último renglón: se multiplican los cuatro y salen 1 680.', { r: '8 · 7 · 6 · 5 = 1 680' }, '$8 \\cdot 7 \\cdot 6 \\cdot 5 = 1\\,680$'],
              ['No se divide: los mismos 4 cuadros en otro orden forman otra pared.', { s: 'otro orden, otra pared' }],
            ], 'Si se pide el orden, escribe las opciones de cada lugar, multiplícalas y no dividas.'),
          casillas('De **16** fotos se escogen una para la portada y otra para la contraportada. Completa.',
            [['opciones para la portada', '16'], ['opciones para la otra', '15'], ['maneras en total', '240']], ['120', '15', '240', '16', '31'],
            'Portada y contraportada son lugares distintos. La foto usada ya no se repite.', '$16 \\cdot 15 = 240$, sin dividir.')],
      ],
      'Más difícil: filas con condiciones': [['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes al contar órdenes y grupos.',
          errores, cuatro([['sumar los puestos', 'multiplicarlos'], ['repetir a una persona', 'una opción menos'], ['dividir con cargos', 'solo si no hay orden'], ['no dividir en grupos', 'quitar repetidos']]), 196, [
            ['Error 1: sumar las opciones de los puestos. Se multiplican.', { f1: 1 }],
            ['Error 2: dejar que una misma persona llene dos puestos.', { f2: 1 }],
            ['Error 3: dividir cuando hay cargos o premios distintos.', { f3: 1 }],
            ['Error 4: contar parejas sin cargos como si hubiera orden.', { f4: 1 }],
            ['Con 18 personas, jefe y ayudante no son 18 + 17: son 18 por 17.', {}, '$18 \\cdot 17 = 306$'],
            ['Antes de dividir, cambia dos de lugar: si sale otra cosa, no dividas.', {}],
          ], 'Pregunta siempre si importa el orden: de eso depende que se divida o no.'),
        casillas('Hay **20** personas. Compara: elegir **capitán y suplente**, o elegir **dos que carguen juntos**.',
          [['capitán y suplente', '380'], ['dos que cargan juntos', '190']], ['39', '190', '400', '380', '760'],
          'En un caso cambiar los nombres da otro resultado; en el otro, no.', '$20 \\cdot 19 = 380$ y, sin orden, $380 \\div 2 = 190$.')],
      ],
    },
    previo: {
      'Sin orden se divide': [['Antes: veces repetidas',
        mira('Para contar **grupos** hay que usar **÷**, que se lee «entre», y saber en cuántos órdenes sale un mismo grupo.',
          veces, { f: 0, t: 'un mismo grupo, varios órdenes', r: '' }, 232, [
            ['Dividir es repartir en montones iguales: 12 fichas de a 2 son 6 montones.', {}, '$12 \\div 2 = 6$'],
            ['Una pareja, Sol y Luz, se puede nombrar de 2 maneras.', { f: 1 }, '$2 \\cdot 1 = 2$'],
            ['Tres personas se pueden nombrar de 6 maneras distintas.', { f: 2 }, '$3 \\cdot 2 \\cdot 1 = 6$'],
            ['Con cuatro personas ya son 24 maneras de nombrar el mismo grupo.', { f: 3 }, '$4 \\cdot 3 \\cdot 2 \\cdot 1 = 24$'],
            ['Si cuentas con orden, cada grupo aparece todas esas veces.', { r: 'cada grupo sale repetido' }],
            ['Para contar grupos, divide la cuenta con orden entre las veces repetidas.', { f: 4, r: 'así quedan los grupos' }],
          ], 'Un grupo de 2 se repite 2 veces; de 3, 6 veces; de 4, 24 veces.'),
        casillas('Calcula cada cuenta.', [['5 · 4 · 3 · 2 · 1', '120'], ['60 ÷ 2', '30'], ['72 ÷ 6', '12']], ['30', '15', '120', '12', '66', '20'],
          'La primera es una cadena que baja de uno en uno. Las otras reparten en montones iguales.', '120 órdenes; 60 ÷ 2 = 30 y 72 ÷ 6 = 12.')],
      ],
    },
    practica: {
      'Paso a paso: la fila completa': ['fila-factorial'],
      'Paso a paso: la prueba del cambio': ['orden-no-importa'],
      'Paso a paso: tres premios distintos': ['podio-puestos'],
      'Paso a paso: hallar cuántos eran': ['cuantos-candidatos'],
      'Paso a paso: grupos sin cargos': ['divide-ordenes'],
      'Paso a paso: escribir la solución': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Llenar puestos, probar si el orden importa, multiplicar bajando y dividir los grupos repetidos.',
  });

  // ============================================================================================ 3 · probabilidad simple
  const partes = (v, K) => {
    const n = Math.max(1, ent(v.n)), w = 280 / n;
    let h = K.t(170, 20, 'una barra en partes iguales', 's tm');
    for (let i = 0; i < n; i++) h += K.r(30 + i * w, 32, w - 3, 42, i < ent(v.k) ? 'fA' : 'fc', 6);
    return h + K.t(170, 106, v.a, 'b') + K.t(170, 138, v.b, 'ta') + K.t(170, 166, v.c, 's tg');
  };
  const escala = (v, K) => {
    let h = '';
    for (let i = 0; i < 20; i++) h += K.f(v.d, K.c(44 + (i % 10) * 28, 24 + Math.floor(i / 10) * 26, 10, i < ent(v.k) ? 'fG' : 'fc'));
    h += K.l(30, 112, 310, 112, 'gr');
    for (let i = 0; i <= 10; i++) h += K.l(30 + i * 28, i % 5 ? 107 : 103, 30 + i * 28, i % 5 ? 117 : 121, 'lm');
    h += K.t(30, 138, '0', '') + K.t(170, 138, '0.5', '') + K.t(310, 138, '1', '') + K.f(v.p, K.t(58, 138, '0.1', 's ta') + K.t(114, 138, '0.3', 's ta') + K.t(142, 138, '0.4', 's ta'));
    h += K.f(v.q, K.c(30 + 280 * v.m, 112, 8, 'fF') + K.l(30 + 280 * v.m, 90, 30 + 280 * v.m, 102, 'lf gr') + K.t(30 + 280 * v.m, 84, '0.35', 's tf'));
    return h + K.t(170, 174, v.r, 'tg');
  };
  const tuEscala = (v, K) => {
    let h = K.t(170, 20, '20 canicas: 13 doradas', 'ta');
    for (let i = 0; i < 20; i++) h += K.c(44 + (i % 10) * 28, 40 + Math.floor(i / 10) * 24, 9, i < 13 ? 'fG' : 'fc');
    h += K.l(30, 122, 310, 122, 'gr');
    for (let i = 0; i <= 20; i++) h += K.l(30 + i * 14, i % 2 ? 119 : 115, 30 + i * 14, i % 2 ? 125 : 129, 'lm');
    h += K.t(30, 152, '0', '') + K.t(170, 152, '0.5', '') + K.t(310, 152, '1', '');
    return h + K.t(170, 180, `tu punto: ${Math.round(v.x * 100) / 100}`, 's tg');
  };
  const dosUrnas = (v, K) => {
    const n = ent(v.n);
    let h = K.f(v.a, K.t(170, 18, 'urna A: 4 naranjas de 16', 's'));
    for (let i = 0; i < 16; i++) h += K.f(v.a, K.c(40 + (i % 8) * 37, 36 + Math.floor(i / 8) * 22, 9, i < 4 ? 'ff' : 'fo'));
    h += K.l(20, 76, 320, 76, 'lm d') + K.f(v.b, K.t(170, 94, `urna B: ${n} bolas`, 's'));
    for (let i = 0; i < n; i++) h += K.f(v.b, K.c(40 + (i % 8) * 37, 112 + Math.floor(i / 8) * 22, 9, i < 6 ? 'ff' : 'fo'));
    return h + K.t(170, 196, v.r, 'tg');
  };
  const tuUrnas = (v, K) => {
    let h = K.t(170, 18, 'urna A: 5 naranjas de 8', 's');
    for (let i = 0; i < 8; i++) h += K.c(40 + i * 37, 38, 10, i < 5 ? 'ff' : 'fo');
    h += K.l(20, 58, 320, 58, 'lm d') + K.t(170, 78, 'urna B: 10 naranjas y tus verdes', 's');
    for (let i = 0; i < 10 + ent(v.g); i++) h += K.c(40 + (i % 8) * 37, 98 + Math.floor(i / 8) * 24, 10, i < 10 ? 'ff' : 'fo');
    return h;
  };
  const doce = (v, K) => {
    let h = '';
    for (let i = 0; i < 12; i++) {
      const n = i + 1, x = 22 + (i % 6) * 50, y = 22 + Math.floor(i / 6) * 44;
      const on = Math.max(n % 2 === 0 ? v.p : 0, n % 4 === 0 ? v.m : 0, v.todas, n > 9 ? v.g : 0);
      h += caja(K, x, y, 44, 36, n, 'fc') + K.f(on, caja(K, x, y, 44, 36, n, 'fa'));
    }
    return h + K.t(170, 134, v.r, '') + K.t(170, 162, v.s, 's tg');
  };
  const dados = (v, K) => {
    let h = K.t(152, 16, 'filas: dado 1, columnas: dado 2', 's tm');
    for (let a = 1; a <= 6; a++) {
      h += K.t(92 + (a - 1) * 24, 36, a, 's tg') + K.t(66, 56 + (a - 1) * 24, a, 's ta');
      for (let b = 1; b <= 6; b++) {
        const x = 80 + (b - 1) * 24, y = 41 + (a - 1) * 24, s = a + b;
        const on = Math.max((a === 2 && b === 4) || (a === 4 && b === 2) ? v.par : 0, s === 6 ? v.s6 : 0, s === 11 ? v.s11 : 0, a > 4 && b > 4 ? v.g : 0);
        h += K.r(x, y, 22, 20, 'fc', 4) + K.f(on, K.r(x, y, 22, 20, 'fA', 4)) + (a === 3 && b === 3 ? K.f(v.t3, K.r(x, y, 22, 20, 'fG', 4)) : '');
      }
    }
    h += K.f(v.s6, K.t(282, 74, 'suma 6: 5', 's ta')) + K.f(v.s11, K.t(282, 104, 'suma 11: 2', 's tf')) + K.f(v.g, K.t(282, 134, 'ambos 5 o 6: 4', 's tg'));
    return h + K.t(170, 208, v.r, 'tg');
  };
  const completa = (v, K) => {
    const w = 280 * v.a;
    let h = K.r(30, 40, 280, 48, 'fc', 8);
    for (let i = 1; i < 8; i++) h += K.f(v.u, K.l(30 + i * 35, 40, 30 + i * 35, 88, 'lm'));
    h += K.r(30, 40, w, 48, 'fg', 8) + K.t(30 + w / 2, 112, v.x, 's tg') + K.t(30 + w + (280 - w) / 2, 28, v.y, 's ta');
    return h + K.t(170, 144, v.r, 'b') + K.t(170, 172, v.s, 's tm');
  };
  const quince = (v, K) => {
    let h = '';
    for (let i = 0; i < 15; i++) {
      const x = 82 + (i % 5) * 44, y = 26 + Math.floor(i / 5) * 30;
      h += K.c(x, y, 11, i < 9 ? 'fa' : i < 13 ? 'ff' : 'fG') + (i < 9 ? K.f(v.x, K.l(x - 12, y + 12, x + 12, y - 12, 'lf gr')) : '');
    }
    return h + K.t(170, 132, v.a, '') + K.t(170, 160, v.b, 'ta') + K.t(170, 188, v.c, 'tg');
  };
  const comparar = (v, K) => {
    const n = Math.max(5, ent(v.n)), k = Math.round(n * 0.6);
    let h = K.t(170, 20, `urna A: ${k} doradas de ${n}`, 's');
    for (let i = 0; i < n; i++) h += K.r(30 + i * 280 / n, 30, 280 / n - 2, 30, i < k ? 'fG' : 'fc', 3);
    h += K.f(v.b, K.t(170, 86, 'urna B: 13 doradas de 20', 's'));
    for (let i = 0; i < 20; i++) h += K.f(v.b, K.r(30 + i * 14, 96, 12, 30, i < 13 ? 'fG' : 'fc', 3));
    return h + K.t(170, 154, v.r, 'b') + K.t(170, 182, v.s, 's tg');
  };

  xpDetalla('icf-ma-azar-3', {
    antes: [
      ['Desde cero: partes de un total',
        mira('Empecemos desde cero. Para medir qué tan fácil es algo se usan **partes de un total**: fracciones, decimales y porcentajes.',
          partes, { n: 4, k: 0, a: '4 partes iguales', b: '', c: '' }, 180, [
            ['Una barra se corta en 4 partes del mismo tamaño: ese es el total.', {}],
            ['Si pintas 3 de las 4, tienes la fracción 3/4, «tres de cuatro».', { k: 3, a: '3/4', b: '3 de 4' }, '$\\tfrac34$'],
            ['Arriba van las partes pintadas y abajo todas las partes. La raya es «entre».', { b: 'arriba pintadas, abajo todas', c: '3/4 es 3 ÷ 4' }],
            ['Al dividir 3 entre 4 sale 0.75: es el decimal de la misma parte.', { a: '3 ÷ 4 = 0.75', b: 'decimal', c: 'el punto separa las partes' }, '$3 \\div 4 = 0.75$'],
            ['Multiplicado por 100 es el porcentaje: 75 %, o sea 75 de cada 100.', { a: '75 %', b: '75 de cada 100', c: '0.75 · 100 = 75' }, '$0.75 \\cdot 100 = 75$'],
            ['Si cortas cada parte en dos, ves 6/8: la zona pintada es la misma.', { n: 8, k: 6, a: '6/8 = 3/4', b: 'la misma parte', c: '' }],
            ['Simplificar es dividir arriba y abajo entre el mismo número: aquí, 2.', { c: 'simplificar: ambos ÷ 2' }, '$\\tfrac68 = \\tfrac34$'],
          ], 'Una misma parte se escribe como fracción, como decimal o como porcentaje.'),
        casillas('Escribe la misma parte de otras formas.', [['7 ÷ 10', '0.7'], ['0.7 en porcentaje', '70 %'], ['10/16 simplificada', '5/8']], ['70 %', '7 %', '0.7', '5/8', '1.7', '4/8'],
          'Divide para el decimal, multiplica por 100 para el porcentaje y reparte arriba y abajo para simplificar.', '0.7 es 70 %, y 10/16 entre 2 es 5/8.')],
    ],
    luego: {
      'Favorables entre posibles': [
        ['Paso a paso: la escala de 0 a 1',
          mira('La probabilidad se puede marcar en una **escala**: una recta que va de **0** a **1** partida en pasos iguales.',
            escala, { d: 0, k: 0, p: 0, q: 0, m: 0, r: 'una recta de 0 a 1' }, 190, [
              ['En la punta izquierda está el 0 y en la derecha el 1.', {}],
              ['La recta tiene 10 pasos iguales y cada paso vale 0.1.', { p: 1, r: 'cada paso: 0.1' }],
              ['Una caja tiene 20 fichas y 7 son doradas: 7 favorables de 20.', { d: 1, k: 7, r: '7 de 20' }, '$\\tfrac{7}{20}$'],
              ['Para ponerla en la recta se divide 7 entre 20: sale 0.35.', { r: '7 ÷ 20 = 0.35' }, '$7 \\div 20 = 0.35$'],
              ['0.35 queda justo a la mitad entre 0.3 y 0.4.', { q: 1, m: 0.35, r: 'entre 0.3 y 0.4' }],
              ['Está antes de 0.5: sacar dorada es menos fácil que no sacarla.', { r: 'menos de la mitad' }],
            ], 'Divide favorables entre posibles y busca ese decimal en la recta de 0 a 1.'),
          xpHaz('dibujo', 'En una bolsa hay **20** canicas y **13** son doradas. Arrastra el punto hasta la probabilidad de sacar **dorada**.',
            { dib: tuEscala, v: { x: 0 }, metas: { x: 0.65 }, alto: 196,
              manijas: [{ k: 'x', min: 0, max: 1, paso: 0.05, r: 10, en: v => [30 + 280 * v.x, 122], de: x => (x - 30) / 280 }],
              pista: 'Divide las doradas entre todas las canicas y busca ese decimal en la recta.' },
            '13 ÷ 20 = 0.65, un poco más de la mitad.')],
        ['Paso a paso: dos urnas parejas',
          mira('Una **urna** es una caja de la que se saca una bola sin mirar. Dos son **igual de probables** si la parte naranja es igual.',
            dosUrnas, { a: 0, b: 0, n: 6, r: '«igual de probable»' }, 210, [
              ['«Igual de probable» quiere decir que las dos urnas dan la misma fracción.', {}],
              ['La urna A tiene 4 naranjas entre 16 bolas, y simplificando es 1/4.', { a: 1, r: '4/16 = 1/4' }, '$\\tfrac{4}{16} = \\tfrac14$'],
              ['O sea que, de cada cuatro bolas, una es naranja.', { r: 'una de cada cuatro' }],
              ['La urna B solo tiene sus 6 naranjas. Deben ser la cuarta parte.', { b: 1, r: '6 deben ser 1/4' }],
              ['Si 6 es un cuarto, el total son cuatro veces 6: 24 bolas.', { n: 24, r: '6 · 4 = 24 bolas' }, '$6 \\cdot 4 = 24$'],
              ['Las 24 incluyen las naranjas, así que las verdes son 24 − 6 = 18.', { r: 'verdes: 24 − 6 = 18' }, '$24 - 6 = 18$'],
              ['Comprueba: 6 de 24 también es 1/4. Las dos urnas quedan parejas.', { r: '6/24 = 1/4' }, '$\\tfrac{6}{24} = \\tfrac14$'],
            ], 'Halla la fracción de la primera urna, busca el total de la otra y resta las que ya había.'),
          xpHaz('dibujo', 'La urna A tiene **5** naranjas de **8** bolas. Ponle **verdes** a la B, que tiene **10** naranjas, hasta que queden parejas.',
            { dib: tuUrnas, v: { g: 0 }, metas: { g: 6 }, alto: 204, manijas: [{ k: 'g', min: 0, max: 12, paso: 1, et: 'verdes en B' }],
              pista: 'Las naranjas de B son el doble que las de A. Piensa cuántas bolas debe tener B en total.' },
            '10 de 16 es lo mismo que 5 de 8: van 6 verdes.')],
      ],
      'De 0 a 1': [['Paso a paso: tarjetas numeradas',
        mira('Con tarjetas numeradas hay que saber qué es **par**, **impar**, **múltiplo**, **mayor que** y **menor que**.',
          doce, { p: 0, m: 0, todas: 0, g: 0, r: 'tarjetas del 1 al 12', s: '12 casos posibles' }, 176, [
            ['Se saca una tarjeta entre 12, todas igual de fáciles de salir.', {}],
            ['Par es el que se reparte en dos sin que sobre; impar, el que deja 1.', { p: 1, r: 'pares: 2, 4, 6, 8, 10, 12', s: 'los demás son impares' }],
            ['Múltiplo de 4 es lo que sale al contar de 4 en 4.', { p: 0, m: 1, r: 'múltiplos de 4: 4, 8, 12', s: 'contar de 4 en 4' }],
            ['Sirven 3 de 12: la probabilidad es 3/12, que es 1/4.', { s: '3/12 = 1/4' }, '$\\tfrac{3}{12} = \\tfrac14$'],
            ['Que salga el 15 no lo cumple ninguna: 0 de 12 es 0, algo imposible.', { m: 0, r: 'el 15: ninguna', s: '0/12 = 0' }],
            ['«Menor que 20» lo cumplen todas: 12 de 12 es 1, algo seguro.', { todas: 1, r: 'menor que 20: todas', s: '12/12 = 1' }],
            ['«Mayor que 9» no incluye al 9: sirven solo el 10, el 11 y el 12.', { todas: 0, g: 1, r: 'mayor que 9: 10, 11 y 12', s: '3 de 12' }],
          ], 'Marca las tarjetas que cumplen, cuéntalas y divide entre todas.'),
        enFila('Tarjetas del **1 al 8**. Pon la probabilidad de **múltiplo de 5**, de **menor que 4** y de que sea **del 1 al 8**.',
          ['múltiplo de 5', 'menor que 4', 'del 1 al 8'], ['4/8', '1', '3/8', '0', '1/8', '5'], ['1/8', '3/8', '1'],
          'Escribe los números del 1 al 8 y marca los que cumplen cada condición. El 4 no es menor que 4.', 'Sirve el 5; luego 1, 2 y 3; y al final las ocho.')],
      ],
      'Lo contrario y dos dados': [
        ['Paso a paso: la tabla de dos dados',
          mira('Con **dos dados** conviene una tabla. La pareja **(2, 4)** quiere decir 2 en el primer dado y 4 en el segundo.',
            dados, { par: 0, s6: 0, t3: 0, s11: 0, g: 0, r: 'cada casilla es una pareja' }, 222, [
              ['La tabla tiene 6 filas y 6 columnas: 36 parejas, todas igual de fáciles.', {}, '$6 \\cdot 6 = 36$'],
              ['(2, 4) y (4, 2) caen en casillas distintas: cuentan por separado.', { par: 1, r: '(2, 4) y (4, 2): dos casos' }],
              ['Para que sumen 6: (1, 5), (2, 4), (3, 3), (4, 2) y (5, 1).', { par: 0, s6: 1, r: 'suma 6: 5 parejas' }],
              ['La pareja doble (3, 3) tiene una sola casilla: se cuenta una vez.', { t3: 1, r: '(3, 3) una sola vez' }],
              ['Para que sumen 11 solo sirven (5, 6) y (6, 5): son 2 de 36.', { s6: 0, t3: 0, s11: 1, r: 'suma 11: 2 de 36' }],
              ['Los dos dados con 5 o 6: dos opciones en cada uno, 4 parejas.', { s11: 0, g: 1, r: '2 · 2 = 4 parejas' }, '$2 \\cdot 2 = 4$'],
              ['La probabilidad siempre va sobre las 36 parejas, como 4/36.', { r: 'favorables sobre 36' }, '$\\tfrac{4}{36}$'],
            ], 'Cuenta las casillas que cumplen y escribe ese número sobre 36.'),
          xpHaz('rejilla', 'Toca **todas** las parejas en que los dos dados **suman 8**. Filas: primer dado; columnas: segundo.',
            { f: 6, c: 6, cw: 40, ch: 30, izq: 40, filas: ['1', '2', '3', '4', '5', '6'], cols: ['1', '2', '3', '4', '5', '6'], meta: [11, 16, 21, 26, 31], unoAUno: true,
              pista: 'Recorre el primer dado del 1 al 6 y pregunta qué le falta para 8. La pareja volteada es otra.' },
            'Son (2, 6), (3, 5), (4, 4), (5, 3) y (6, 2): 5 de 36.')],
        ['Paso a paso: lo que falta',
          mira('Algo **pasa** o **no pasa**. Las dos probabilidades juntas son **todo**: 1, o también 100 %.',
            completa, { a: 0, u: 0, x: '', y: '', r: 'todo es 1', s: '' }, 188, [
              ['La barra entera es todo lo que puede ocurrir.', {}],
              ['Ese todo se escribe 1, o 8/8 si hay ocho partes, o 100 %.', { u: 1, r: '1 = 8/8 = 100 %' }],
              ['Si graniza con 3/8, no graniza con lo que falta: 5/8.', { a: 0.375, x: 'sí: 3/8', y: 'no: 5/8', r: '8/8 − 3/8 = 5/8' }, '$1 - \\tfrac38 = \\tfrac58$'],
              ['Si un tiro entra con 70 %, falla con 100 % menos 70 %: 30 %.', { u: 0, a: 0.7, x: 'entra: 70 %', y: 'falla: 30 %', r: '100 % − 70 % = 30 %' }],
              ['Lo contrario de «todos llegan» es «alguno no llega», no «nadie llega».', { r: 'todos / alguno no', s: 'son contrarios' }],
              ['Lo contrario de «ninguno» es «al menos uno». Si ninguno es 4/11, falta 7/11.', { a: 0.36, x: 'ninguno: 4/11', y: 'al menos uno: 7/11', r: '11/11 − 4/11 = 7/11', s: '' }, '$1 - \\tfrac{4}{11} = \\tfrac{7}{11}$'],
            ], 'La probabilidad de lo contrario es 1 menos la que ya conoces, o 100 % menos ella.'),
          casillas('Pon en cada renglón la probabilidad de lo **contrario**.',
            [['si pasa 4/7, no pasa', '3/7'], ['si acierta 65 %, falla', '35 %'], ['ninguno 5/12, alguno', '7/12']], ['35 %', '7/4', '3/7', '5/12', '7/12', '45 %'],
            'Piensa cuánto le falta a cada una para completar el todo.', '$\\tfrac77 - \\tfrac47$, 100 % − 65 % y $\\tfrac{12}{12} - \\tfrac{5}{12}$.')],
        ['Paso a paso: sumar los que sirven',
          mira('Cuando sirven **varias clases** a la vez, se resuelve en tres renglones: el **total**, los que **sirven** y la **fracción**.',
            quince, { x: 0, a: '', b: '', c: '' }, 202, [
              ['Una caja tiene 9 canicas azules, 4 naranjas y 2 doradas.', {}],
              ['Renglón 1, el total: 9 más 4 más 2 son 15 canicas.', { a: '9 + 4 + 2 = 15' }, '$9 + 4 + 2 = 15$'],
              ['Piden naranja o dorada: las azules no sirven.', { x: 1, b: 'sirven naranjas o doradas' }],
              ['Renglón 2: sirven 4 naranjas más 2 doradas, que son 6.', { b: 'sirven: 4 + 2 = 6' }, '$4 + 2 = 6$'],
              ['Renglón 3: la probabilidad es 6 de 15.', { c: '6/15' }, '$\\tfrac{6}{15}$'],
              ['6 y 15 se pueden dividir entre 3: queda 2/5.', { c: '6/15 = 2/5' }, '$\\tfrac{6}{15} = \\tfrac25$'],
              ['«Que no sea azul» pide lo mismo. Revisa: 15/15 menos 9/15 da 6/15.', { b: '15/15 − 9/15 = 6/15' }],
            ], 'Suma el total, suma las clases que sirven, divide y simplifica.'),
          casillas('Hay **7** galletas de avena, **8** de coco y **5** de limón. Se quiere una **de coco o de limón**. Completa.',
            [['total de galletas', '20'], ['las que sirven', '13'], ['probabilidad', '13/20']], ['13', '7/20', '20', '13/20', '8', '15'],
            'Junta las tres clases para el total y solo las dos que se nombran para las que sirven.', '8 + 5 = 13, así que es 13 de 20.')],
      ],
      'Más difícil: casos igual de probables': [
        ['Paso a paso: comparar dos urnas',
          mira('¿En cuál urna es **más fácil** sacar dorada? No se decide contando doradas, sino comparando **qué parte** son.',
            comparar, { n: 5, b: 0, r: '¿cuál conviene?', s: '' }, 196, [
              ['La urna A tiene 3 doradas de 5 bolas.', {}],
              ['La urna B tiene 13 doradas de 20 bolas.', { b: 1, r: 'A: 3/5 y B: 13/20' }],
              ['Contar doradas no basta, porque las urnas tienen distinto tamaño.', { r: 'distinto tamaño' }],
              ['Para compararlas se ponen sobre el mismo total: A pasa a 20 partes.', { n: 20, r: '3/5 = 12/20', s: 'arriba y abajo por 4' }, '$\\tfrac35 = \\tfrac{12}{20}$'],
              ['Ahora es fácil: 13 de 20 es un poco más que 12 de 20.', { r: '13/20 es mayor que 12/20', s: 'conviene B' }],
              ['Con decimales sale igual: A es 0.6 y B es 0.65.', { r: '0.6 contra 0.65', s: 'conviene B' }, '$0.6 \\quad 0.65$'],
            ], 'Compara fracciones con el mismo total, o como decimales: gana la mayor.'),
          toca('Premio en la rifa A: **2** de 5 sobres. En la B: **5** de 10. En la C: **9** de 20. Subraya en cuál conviene sacar.',
            ['En la A', 'En la B', 'En la C', 'Da lo mismo en cualquiera'],
            [1], 'Escribe las tres rifas con el mismo número abajo antes de comparar.', 'Sobre 20 son 8, 10 y 9: gana la B.')],
        ['Errores que quitan puntos',
          mira('Estos son los **cuatro errores** más comunes en probabilidad.',
            errores, cuatro([['contar favorables', 'comparar fracciones'], ['dividir entre las otras', 'dividir entre todas'], ['dar más que 1', 'quedar entre 0 y 1'], ['creer que «ya toca»', 'cada vez empieza igual']]), 196, [
              ['Error 1: escoger la urna con más doradas sin mirar cuántas bolas tiene.', { f1: 1 }],
              ['Error 2: con 3 doradas y 7 azules, dorada es 3/10, no 3/7.', { f2: 1 }, '$\\tfrac{3}{10}$'],
              ['Error 3: responder 10/3. Una probabilidad nunca pasa de 1.', { f3: 1 }],
              ['Error 4: pensar que, tras varios sellos, la cara «ya tiene que salir».', { f4: 1 }],
              ['Antes de marcar, pregunta: ¿cuál es el total?, ¿cuáles sirven?', {}],
              ['Si te dan fracciones, compáralas con el mismo total o como decimales.', {}],
            ], 'Total de casos abajo, resultado entre 0 y 1 y comparación por la parte, no por la cantidad.'),
          casillas('Una bolsa tiene **2** fichas doradas y **6** azules. Completa.',
            [['sacar dorada', '1/4'], ['que no sea dorada', '3/4'], ['¿puede valer 5/4?', 'no']], ['3/4', 'sí', '1/3', '1/4', 'no'],
            'El total incluye los dos colores. Una probabilidad tiene un tope.', '2 de 8 es 1/4; lo contrario, 3/4; y nada pasa de 1.')],
      ],
    },
    practica: {
      'Paso a paso: la escala de 0 a 1': ['punto-escala'],
      'Paso a paso: dos urnas parejas': ['iguala-urnas'],
      'Paso a paso: tarjetas numeradas': ['cero-a-uno'],
      'Paso a paso: la tabla de dos dados': ['cuantas-parejas'],
      'Paso a paso: lo que falta': ['lo-que-falta'],
      'Paso a paso: sumar los que sirven': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Contar favorables y posibles, marcar de 0 a 1, usar la tabla de dados, restar lo contrario y comparar partes.',
  });

  // ============================================================================================ 4 · tablas y eventos dependientes
  const cuadrito = (v, K) => {
    let h = '';
    for (let i = 0; i < 3; i++) h += K.f(v.t, K.r(90 + i * 54, 40, 50, 60, i < 2 ? 'fa' : 'fc', 5));
    for (let f = 0; f < 2; f++) for (let c = 0; c < 4; c++) {
      const x = 90 + c * 40, y = 28 + f * 42;
      h += K.f(v.g, K.r(x, y, 38, 40, 'fc', 5)) + (c < 3 ? K.f(v.a, K.r(x, y, 38, 40, 'fa', 5)) : '');
      h += (c < 3 && !f ? K.f(v.b, K.r(x, y, 38, 40, 'fG', 5)) : '') + (c === 3 || f ? K.f(v.c, K.r(x, y, 38, 40, 'ff', 5)) : '');
    }
    return h + K.t(170, 142, v.r, 'b') + K.t(170, 170, v.s, 's tg');
  };
  const gorras = (v, K) => {
    let h = K.t(20, 20, 'niñas: 28 (con gorra: 12)', 's', 'start') + K.t(20, 82, 'niños: 20 (con gorra: 6)', 's', 'start');
    h += K.r(20, 28, 196, 32, 'fc', 6) + K.r(20, 90, 140, 32, 'fc', 6);
    h += K.f(v.m, K.r(20, 90, 140, 32, 'fa', 6)) + K.f(v.g, K.r(20, 28, 84, 32, 'fG', 6) + K.r(20, 90, 42, 32, 'fG', 6));
    h += K.f(v.s, K.r(104, 28, 112, 32, 'ff', 6) + K.r(62, 90, 98, 32, 'ff', 6)) + K.f(v.h, K.r(104, 28, 112, 32, 'ff', 6));
    h += K.l(104, 28, 104, 60, 'lm') + K.l(62, 90, 62, 122, 'lm');
    return h + K.t(170, 156, v.r, 'b') + K.t(170, 186, v.t, 's tg');
  };
  const arbol = (v, K) => {
    let h = K.f(v.a, K.l(30, 112, 130, 58, 'la gr') + K.l(30, 112, 130, 166, 'lg gr') + K.t(68, 72, '6/9', '') + K.t(68, 162, '3/9', ''));
    h += K.f(v.b, K.l(130, 58, 250, 32, 'la') + K.l(130, 58, 250, 84, 'lg') + K.t(184, 34, '5/8', '') + K.t(184, 90, '3/8', '') + K.c(250, 32, 9, 'fA') + K.c(250, 84, 9, 'fG') + K.t(266, 37, 'azul', 's', 'start') + K.t(266, 89, 'dorada', 's', 'start'));
    h += K.f(v.c, K.l(130, 166, 250, 140, 'la') + K.l(130, 166, 250, 192, 'lg') + K.t(184, 142, '6/8', '') + K.t(184, 198, '2/8', '') + K.c(250, 140, 9, 'fA') + K.c(250, 192, 9, 'fG') + K.t(266, 145, 'azul', 's', 'start') + K.t(266, 197, 'dorada', 's', 'start'));
    h += K.c(30, 112, 8, 'fk') + K.f(v.a, K.c(130, 58, 11, 'fA') + K.c(130, 166, 11, 'fG'));
    return h + K.t(170, 224, v.r, 'tg');
  };
  const sacar = (v, K) => {
    let h = K.t(170, 18, '3 doradas y 5 azules', 's tm');
    for (let i = 0; i < 8; i++) {
      const x = 65 + i * 30, sale = i === 0 ? clip(v.q) : 0;
      h += K.f(sale, K.c(x, 40, 11, 'fn d')) + K.c(x, mez(40, 82, sale), 11, i < 3 ? 'fG' : 'fa');
    }
    h += K.f(v.q, K.t(120, 87, 'se queda afuera', 's tf', 'start')) + K.f(v.d, K.t(170, 87, 'vuelve a la bolsa', 's to'));
    return h + K.t(170, 120, v.a, '') + K.t(170, 150, v.b, 'b') + K.t(170, 180, v.r, 's tg');
  };
  const dosLados = (v, K) => {
    let h = K.t(87, 20, 'no cambia', 's to') + K.t(253, 20, 'sí cambia', 's tf') + K.l(170, 28, 170, 118, 'lm d');
    h += K.f(v.a, caja(K, 6, 32, 156, 36, 'un dado, dos veces', 'fo', 's')) + K.f(v.b, caja(K, 178, 32, 156, 36, 'dos monitores', 'ff', 's'));
    h += K.f(v.c, caja(K, 6, 78, 156, 36, 'papelito que regresa', 'fo', 's')) + K.f(v.d, caja(K, 178, 78, 156, 36, 'dos galletas comidas', 'ff', 's'));
    return h + K.t(170, 148, v.r, '') + K.t(170, 176, v.s, 's tg');
  };
  const aro = (v, K) => {
    let h = K.t(130, 20, 'Ana sí', 's ta') + K.t(210, 20, 'Ana no: 3/4', 's tm') + K.t(100, 63, 'Beto sí', 's tg', 'end') + K.t(100, 135, 'Beto no: 3/5', 's tm', 'end');
    for (let f = 0; f < 5; f++) for (let c = 0; c < 4; c++) {
      const x = 110 + c * 40, y = 30 + f * 28, ninguno = c > 0 && f > 1;
      h += K.r(x, y, 38, 26, 'fc', 4) + (c === 0 ? K.f(v.a, K.r(x, y, 38, 26, 'fa', 4)) : '') + (f < 2 ? K.f(v.b, K.r(x, y, 38, 26, 'fG', 4)) : '');
      h += ninguno ? K.f(v.n, K.r(x, y, 38, 26, 'ff', 4)) : K.f(v.al, K.r(x, y, 38, 26, 'fo', 4));
    }
    return h + K.t(170, 196, v.r, 'b') + K.t(170, 224, v.s, 's tg');
  };
  const club = (v, K) => {
    let h = K.t(20, 20, 'mujeres: 14', 's', 'start') + K.t(20, 76, 'hombres: 16', 's', 'start');
    [[14, 6, 28], [16, 4, 84]].forEach(([n, a, y], f) => {
      for (let i = 0; i < n; i++) {
        const x = 20 + i * 19;
        h += K.r(x, y, 16, 24, 'fc', 4) + (i < a ? K.f(v.a, K.r(x, y, 16, 24, 'fG', 4)) : K.f(f ? v.no : Math.max(v.no, v.m), K.r(x, y, 16, 24, !f && v.m > 0.5 ? 'fo' : 'fa', 4)));
      }
    });
    h += K.f(v.a, K.t(320, 20, 'dorado: juega ajedrez', 's tg', 'end'));
    return h + K.t(170, 144, v.r, 'b') + K.t(170, 174, v.s, 's tg');
  };

  xpDetalla('icf-ma-azar-4', {
    antes: [
      ['Desde cero: partes de partes',
        mira('Empecemos desde cero. En este tema se usan **fracciones**: hay que saber **multiplicarlas**, **simplificarlas** y restarlas de 1.',
          cuadrito, { t: 1, g: 0, a: 0, b: 0, c: 0, r: '2/3', s: 'de 3 partes iguales, 2' }, 180, [
            ['La fracción 2/3 dice: de 3 partes iguales, toma 2.', {}],
            ['Ahora un cuadro de 8 partes con 3 de sus 4 columnas pintadas: es 3/4.', { t: 0, g: 1, a: 1, r: '3/4', s: '3 de 4 columnas' }],
            ['La mitad de esos 3/4 es la fila de arriba de lo pintado.', { b: 1, r: '1/2 de 3/4', s: '«de» se vuelve «por»' }],
            ['Se multiplica arriba con arriba y abajo con abajo: quedan 3 de 8.', { r: '1/2 · 3/4 = 3/8', s: '1 · 3 = 3 y 2 · 4 = 8' }, '$\\tfrac12 \\cdot \\tfrac34 = \\tfrac38$'],
            ['El todo es 1, aquí 8/8. Lo que no es esa parte son 5/8.', { c: 1, r: '1 − 3/8 = 5/8', s: 'lo que falta para el todo' }, '$1 - \\tfrac38 = \\tfrac58$'],
            ['Simplificar es dividir arriba y abajo entre lo mismo: 8/14 es 4/7.', { r: '8/14 = 4/7', s: 'los dos entre 2' }, '$\\tfrac{8}{14} = \\tfrac47$'],
            ['«Entre los de la noche» quiere decir que abajo van solo los de la noche.', { r: 'entre los de noche', s: 'cambia el número de abajo' }],
          ], 'Para multiplicar fracciones, arriba con arriba y abajo con abajo; para lo contrario, resta de 1.'),
        casillas('Calcula cada resultado.', [['2/3 · 4/7', '8/21'], ['6/21 simplificada', '2/7'], ['1 − 4/9', '5/9']], ['5/9', '6/10', '8/21', '2/7', '4/9', '3/7'],
          'Multiplica de frente, divide los dos números entre 3 y piensa el 1 como nueve novenos.', '$\\tfrac{2 \\cdot 4}{3 \\cdot 7} = \\tfrac{8}{21}$, $\\tfrac27$ y $\\tfrac59$.')],
    ],
    luego: {
      '¿Sobre quiénes?': [['Paso a paso: escoger entre todos',
        mira('Si la persona se escoge **entre todas**, abajo de la fracción va **todo el grupo**, aunque preguntes por una parte pequeña.',
          gorras, { m: 0, g: 0, s: 0, h: 0, r: '28 + 20 = 48', t: 'personas en total' }, 198, [
            ['Hay 28 niñas y 20 niños: en total, 48 personas.', {}, '$28 + 20 = 48$'],
            ['Usan gorra 12 niñas y 6 niños. Se escoge una persona entre todas.', { g: 1, r: 'abajo siempre 48' }],
            ['Que sea niño: 20 de 48. Dividiendo los dos entre 4 queda 5/12.', { g: 0, m: 1, r: '20/48 = 5/12', t: 'niño' }, '$\\tfrac{20}{48} = \\tfrac{5}{12}$'],
            ['Que no use gorra: usan 12 más 6, o sea 18; no usan 48 menos 18.', { m: 0, s: 1, r: '48 − 18 = 30', t: 'sin gorra, de los dos grupos' }, '$48 - 18 = 30$'],
            ['Entonces es 30 de 48, que dividiendo entre 6 queda 5/8.', { r: '30/48 = 5/8', t: 'sin gorra' }, '$\\tfrac{30}{48} = \\tfrac58$'],
            ['Niña sin gorra: de las 28 niñas quita las 12 que sí usan. Quedan 16.', { s: 0, h: 1, r: '28 − 12 = 16', t: 'niña sin gorra' }, '$28 - 12 = 16$'],
            ['Es 16 de 48, o sea 1/3: abajo siguen las 48 personas.', { r: '16/48 = 1/3', t: 'niña sin gorra' }, '$\\tfrac{16}{48} = \\tfrac13$'],
          ], 'Cuenta quiénes cumplen, sumando o restando grupos, y divide entre todas las personas.'),
        enFila('Hay **15** mujeres y **25** hombres. Van en bici **5** mujeres y **9** hombres. Escoge **entre todos** y completa.',
          ['mujer', 'sin bici', 'mujer en bici'], ['1/3', '1/8', '3/8', '3/5', '13/20', '7/20'], ['3/8', '13/20', '1/8'],
          'Suma primero a todas las personas. «Sin bici» son todas menos las que sí van en bici.', '15/40, 26/40 y 5/40, simplificadas.')],
      ],
      'Con o sin devolver': [
        ['Paso a paso: el árbol de la bolsa',
          mira('Un **árbol** dibuja dos pasos seguidos: cada **rama** es algo que puede salir y lleva escrita su probabilidad.',
            arbol, { a: 0, b: 0, c: 0, r: '6 azules y 3 doradas' }, 236, [
              ['La bolsa tiene 6 bolas azules y 3 doradas. Se sacan dos sin devolver.', {}],
              ['Primera rama: azul con 6 de 9 y dorada con 3 de 9.', { a: 1, r: 'primera vez: sobre 9' }],
              ['Si salió azul, quedan 5 azules y 3 doradas: 8 bolas.', { r: 'tras azul quedan 8' }],
              ['Desde ahí, azul vale 5/8 y dorada 3/8.', { b: 1, r: 'tras azul: 5/8 y 3/8' }],
              ['Si en cambio salió dorada, quedan 6 azules y 2 doradas: otra vez 8.', { r: 'tras dorada quedan 8' }],
              ['Desde esa rama, azul vale 6/8 y dorada 2/8.', { c: 1, r: 'tras dorada: 6/8 y 2/8' }],
              ['Revisa: las dos ramas que salen de un mismo punto suman 1.', { r: '5/8 + 3/8 = 8/8 = 1' }, '$\\tfrac58 + \\tfrac38 = 1$'],
            ], 'En la segunda rama hay una bola menos en total, y una menos del color que ya salió.'),
          xpHaz('fichas', 'Ahora son **7** azules y **4** doradas, **sin devolver**. Pon la probabilidad de cada segunda rama.',
            { slots: [{ x: 90, y: 24, w: 90, et: 'azul tras azul' }, { x: 250, y: 24, w: 90, et: 'dorada tras azul' }, { x: 90, y: 94, w: 90, et: 'azul tras dorada' }, { x: 250, y: 94, w: 90, et: 'dorada tras dorada' }],
              fichas: ['3/10', '7/11', '4/10', '6/10', '4/11', '7/10'], meta: ['6/10', '4/10', '7/10', '3/10'], alto: 134,
              pista: 'Había 11 bolas y ya salió una. Resta solo del color que salió.' },
            'Quedan 10 bolas: 6 y 4 tras azul; 7 y 3 tras dorada.')],
        ['Paso a paso: dos veces seguidas',
          mira('Para que pasen **dos cosas seguidas** se multiplica la primera probabilidad por la segunda. Ojo a si **se devuelve**.',
            sacar, { q: 0, d: 0, a: 'dos bolas, una tras otra', b: '', r: '' }, 192, [
              ['Queremos dos doradas seguidas, sacando de esta bolsa.', {}],
              ['La primera dorada: 3 de las 8 bolas.', { a: 'primera dorada: 3/8' }, '$\\tfrac38$'],
              ['Si se devuelve, la bolsa queda igual y la segunda vuelve a ser 3/8.', { d: 1, a: 'segunda, devolviendo: 3/8' }],
              ['Entonces las dos son 3/8 por 3/8: arriba 9 y abajo 64.', { b: '3/8 · 3/8 = 9/64', r: 'devolviendo' }, '$\\tfrac38 \\cdot \\tfrac38 = \\tfrac{9}{64}$'],
              ['Sin devolver, la dorada que salió falta: quedan 2 doradas de 7 bolas.', { d: 0, q: 1, a: 'segunda, sin devolver: 2/7', b: '', r: '' }, '$\\tfrac27$'],
              ['Las dos son 3/8 por 2/7: sale 6/56, que dividido entre 2 es 3/28.', { b: '3/8 · 2/7 = 3/28', r: 'sin devolver' }, '$\\tfrac38 \\cdot \\tfrac27 = \\tfrac{3}{28}$'],
              ['Si lo segundo es de otro color, cuenta cuántas de ese color quedan.', { r: 'cuenta el color que se pide' }],
            ], 'Devolviendo, la bolsa no cambia; sin devolver, la segunda fracción se calcula con lo que queda.'),
          casillas('Hay **3** fichas rojas y **4** blancas. Se quiere **roja y después blanca**. Completa.',
            [['blanca, devolviendo', '4/7'], ['blanca, sin devolver', '2/3'], ['las dos, devolviendo', '12/49'], ['las dos, sin devolver', '2/7']], ['2/7', '4/7', '12/49', '7/49', '2/3', '3/7'],
            'Mira qué queda en la caja antes del segundo turno y luego multiplica con la primera.', '3/7 · 4/7 = 12/49, y 3/7 · 4/6 = 2/7.')],
        ['Paso a paso: ¿cambia o no cambia?',
          mira('Dos cosas son **independientes** cuando lo primero que pasa **no cambia** la probabilidad de lo segundo.',
            dosLados, { a: 0, b: 0, c: 0, d: 0, r: '¿lo primero cambia lo segundo?', s: '' }, 188, [
              ['La pregunta es siempre: la segunda vez, ¿hay los mismos casos?', {}],
              ['Tirar un dado dos veces: el segundo tiro tiene las mismas 6 caras.', { a: 1, r: 'mismos casos', s: 'independientes' }],
              ['Dos monitores del curso: para el segundo hay uno menos. Eso es ser dependientes.', { b: 1, r: 'cambian los casos', s: 'dependientes' }],
              ['Sacar un papelito, anotarlo y meterlo otra vez: la bolsa queda igual.', { c: 1, r: 'regresa: todo igual', s: 'independientes' }],
              ['Comerse dos galletas de una caja: la primera ya no puede volver a salir.', { d: 1, r: 'no regresa: cambia', s: 'dependientes' }],
              ['Si dependen, igual se multiplica, pero con la segunda ya cambiada.', { r: 'cambiada: otra fracción', s: 'dependientes' }],
            ], 'Son independientes si la segunda vez hay exactamente los mismos casos que la primera.'),
          toca('Toca las **dos** en que lo primero **no cambia** lo segundo.',
            ['Repartir dos turnos sin repetir persona', 'Lanzar un dado y después una moneda', 'Prestar dos libros de un estante, uno tras otro', 'Sacar una ficha, regresarla, revolver y sacar otra'],
            [1, 3], 'En dos de ellas algo se gasta y no vuelve.', 'El dado no toca la moneda, y la ficha regresa.')],
      ],
      'Al menos uno': [
        ['Paso a paso: que fallen los dos',
          mira('Dos personas lanzan **cada una por su lado**. Para saber si **alguna** acierta, primero se calcula que **fallen las dos**.',
            aro, { a: 0, b: 0, n: 0, al: 0, r: '4 · 5 = 20 casillas', s: '' }, 236, [
              ['Ana encesta con 1/4: una columna de cuatro. Beto con 2/5: dos filas de cinco.', { a: 1, b: 1, r: 'aciertos: 1/4 y 2/5' }],
              ['Fallar es lo contrario: Ana falla con 3/4 y Beto con 3/5.', { r: 'fallos: 3/4 y 3/5' }, '$1 - \\tfrac14 = \\tfrac34$'],
              ['Las casillas donde fallan los dos son 9 de las 20.', { n: 1, r: '3/4 · 3/5 = 9/20', s: 'fallan los dos' }, '$\\tfrac34 \\cdot \\tfrac35 = \\tfrac{9}{20}$'],
              ['«Alguno acierta» son todas las demás casillas.', { a: 0, b: 0, al: 1, r: 'alguno: lo demás', s: 'todo menos «fallan los dos»' }],
              ['Se resta del todo, que es 20/20, y quedan 11/20.', { r: '20/20 − 9/20 = 11/20', s: 'al menos uno acierta' }, '$1 - \\tfrac{9}{20} = \\tfrac{11}{20}$'],
              ['No sumes 1/4 y 2/5: contarías dos veces las casillas donde aciertan ambos.', { al: 0, a: 1, b: 1, r: 'no se suman', s: 'la esquina se repite' }],
            ], 'Alguno acierta = 1 menos (falla el primero por falla el segundo).'),
          enFila('Dos timbres suenan con **1/2** y **2/7**, cada uno por su lado. Pon que **fallen** ambos, que suene **alguno** y que **suenen** ambos.',
            ['fallan ambos', 'alguno', 'suenan ambos'], ['11/14', '1/7', '9/14', '1/2', '5/14', '2/7'], ['5/14', '9/14', '1/7'],
            'Para los fallos usa lo contrario de cada uno. Para que suenen ambos, multiplica los aciertos.', '$\\tfrac12 \\cdot \\tfrac57 = \\tfrac{5}{14}$, alguno $\\tfrac{9}{14}$ y ambos $\\tfrac12 \\cdot \\tfrac27 = \\tfrac17$.')],
        ['Paso a paso: escoger dentro de un grupo',
          mira('En un club hay **14** mujeres y **16** hombres; juegan ajedrez **6** mujeres y **4** hombres. Escojamos entre quienes **no** juegan.',
            club, { a: 0, no: 0, m: 0, r: '14 y 16 personas', s: '' }, 190, [
              ['Pinta primero a quienes juegan ajedrez: 6 mujeres y 4 hombres.', { a: 1, r: 'juegan: 6 y 4' }],
              ['La elección es solo entre quienes no juegan. Ese es el nuevo total.', { no: 1, r: 'entre quienes no juegan' }],
              ['No juegan 14 − 6 = 8 mujeres y 16 − 4 = 12 hombres.', { r: '8 mujeres y 12 hombres' }, '$14 - 6 = 8$'],
              ['Renglón 1: el grupo tiene 8 más 12, o sea 20 personas.', { r: 'total: 8 + 12 = 20' }, '$8 + 12 = 20$'],
              ['Renglón 2: queremos que sea mujer; dentro del grupo hay 8.', { m: 1, r: 'sirven: 8', s: 'mujeres que no juegan' }],
              ['Renglón 3: 8 de 20, que dividiendo entre 4 es 2/5.', { r: '8/20 = 2/5', s: 'los 30 del club no van abajo' }, '$\\tfrac{8}{20} = \\tfrac25$'],
            ], 'La frase «entre quienes…» fija el total; después se cuenta cuántos de ese grupo sirven.'),
          casillas('Hay **20** niñas y **15** niños varones; llevan lonchera **7** niñas y **5** niños. Se escoge **entre los varones**. Probabilidad de **lonchera**.',
            [['total del grupo', '15'], ['llevan lonchera', '5'], ['probabilidad de lonchera', '1/3']], ['5', '35', '1/7', '15', '1/3', '12'],
            'Solo cuenta el grupo que se nombra al escoger; lo demás no entra.', 'Entre los 15 niños, 5: es 1/3.')],
      ],
      'Más difícil: completar la tabla': [['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con tablas y dos cosas seguidas.',
          errores, cuatro([['bajar solo arriba', 'bajar arriba y abajo'], ['dividir entre todos', 'entre el grupo dicho'], ['sumar dos seguidos', 'multiplicarlos'], ['sumar los aciertos', '1 − fallan todos']]), 196, [
            ['Error 1: sin devolver, restar 1 arriba y olvidar restar 1 también abajo.', { f1: 1 }],
            ['Error 2: usar todo el grupo cuando se escoge solo entre algunos.', { f2: 1 }],
            ['Error 3: sumar las probabilidades de dos cosas seguidas.', { f3: 1 }],
            ['Error 4: sumar aciertos para saber si alguno acierta.', { f4: 1 }],
            ['Moneda y dado: cara y un 6 son 1/2 por 1/6, que da 1/12.', {}, '$\\tfrac12 \\cdot \\tfrac16 = \\tfrac{1}{12}$'],
            ['Sumar daría 4/6: lograr las dos no puede ser más fácil que solo la cara.', {}],
          ], 'Revisa el total de cada paso y recuerda que dos cosas seguidas se multiplican.'),
        casillas('Hay **5** doradas y **4** azules. Se sacan dos **sin devolver**: primero **azul** y después **dorada**.',
          [['primera azul', '4/9'], ['segunda dorada', '5/8'], ['en ese orden', '5/18']], ['5/9', '5/8', '5/18', '4/9', '20/81'],
          'Después de la primera hay una bola menos, pero las doradas siguen completas.', '4/9 · 5/8 = 20/72, que es 5/18.')],
      ],
    },
    practica: {
      'Paso a paso: escoger entre todos': ['grupo-gafas'],
      'Paso a paso: el árbol de la bolsa': ['arbol-bolsa'],
      'Paso a paso: dos veces seguidas': ['devuelve-o-no'],
      'Paso a paso: ¿cambia o no cambia?': ['no-se-afectan'],
      'Paso a paso: que fallen los dos': ['fallan-todos'],
      'Paso a paso: escoger dentro de un grupo': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Mirar entre quiénes se escoge, ver qué queda, multiplicar los pasos y usar «todo menos ninguno».',
  });
}
;
//#archivo js/explora-det-icf-ma-medida.js
// Lecciones muy detalladas del mundo «icf-ma-medida» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien casi no sabe nada: cada palabra y cada signo se explican, antes de cada ejercicio hay un «Paso a paso» y los ejercicios
// van intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios, el gimnasio y la explicación original.
{
  const clip = x => Math.max(0, Math.min(1, x));
  const ent = x => Math.round(x) || 0;
  const mira = (texto, dib, v, alto, momentos, idea) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  const T = s => `$\\text{${s}}$`;
  const casillas = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas: filas.map(([tex, r]) => ({ tex, r })), fichas, pista }, idea);
  // Un casillero redondeado con su texto en el centro.
  const caja = (K, x, y, w, h, s, tono = 'fc', cls = '') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls);
  // Cuatro errores comunes: a la izquierda lo que está mal y a la derecha lo correcto; aparecen de a uno (f1…f4).
  const errores = (v, K) => {
    let h = K.t(87, 18, 'así no', 's tf') + K.t(253, 18, 'así sí', 's to');
    for (let i = 1; i <= 4; i++) {
      const y = 28 + (i - 1) * 42;
      h += K.f(v[`f${i}`], caja(K, 6, y, 160, 32, v[`m${i}`], 'ff', 's') + K.l(26, y + 28, 146, y + 28, 'lf') + caja(K, 174, y, 160, 32, v[`b${i}`], 'fo', 's'));
    }
    return h + K.t(170, 214, v.r || '', 'ta');
  };
  const cuatro = lista => lista.reduce((o, [m, b], i) => ({ ...o, [`m${i + 1}`]: m, [`b${i + 1}`]: b, [`f${i + 1}`]: 0 }), { r: '' });
  // Renglones sueltos en una columna, que aparecen de a uno (n = cuántos se ven); el último resalta.
  const columna = (K, x, y, lineas, n, dy = 28) => lineas.map((s, i) => K.f(clip(n - i), K.t(x, y + i * dy, s, i === lineas.length - 1 ? 'ta' : ''))).join('');
  // Rayas de una cuadrícula dentro de un rectángulo.
  const rayas = (K, x, y, a, b, u) => {
    let h = '';
    for (let i = 1; i < a; i++) h += K.l(x + i * u, y, x + i * u, y + b * u, 'ls');
    for (let j = 1; j < b; j++) h += K.l(x, y + j * u, x + a * u, y + j * u, 'ls');
    return h;
  };

  // ================================================================================================== 1 · perímetro y área
  const figuras = (v, K) => {
    let h = K.f(v.r, K.r(14, 56, 100, 64, 'fa', 2) + K.t(64, 146, 'rectángulo', 's tm'));
    h += K.f(v.c, K.r(134, 52, 68, 68, 'fg', 2) + K.t(168, 146, 'cuadrado', 's tm'));
    h += K.f(v.t, K.p([[222, 120], [326, 120], [286, 48]], 'fa') + K.t(274, 146, 'triángulo', 's tm') + K.c(286, 48, 4, 'fk'));
    h += K.f(v.b, K.l(222, 120, 326, 120, 'lg gr') + K.t(274, 166, 'base', 's tg'));
    h += K.f(v.h, K.l(286, 48, 286, 120, 'lf d') + K.pl([[286, 111], [295, 111], [295, 120]], 'lf') + K.t(286, 34, 'altura', 's tf'));
    return h + K.f(v.s, K.pl([[14, 56], [114, 56], [114, 120], [14, 120], [14, 56]], 'lf gr') + K.t(64, 34, 'borde', 's tf') + K.t(64, 93, 'superficie', 's'));
  };
  // Un rectángulo de 7 × 8 y un triángulo de base 16 y altura h, a la misma escala.
  const U1 = 9;
  const gemelas = (v, K) => {
    const y = 130, H = v.h * U1;
    let h = K.r(30, y - 8 * U1, 7 * U1, 8 * U1, 'fg', 2) + K.t(61, y + 18, '7', 's tg') + K.t(22, y - 31, '8', 's tg', 'end') + K.t(61, y - 30, '56', 'b');
    h += K.f(v.c, K.r(160, y - H, 16 * U1, H, 'fn d', 0));
    h += K.p([[160, y], [160 + 16 * U1, y], [232, y - H]], 'fa') + K.t(232, y + 18, '16', 's ta') + K.l(232, y - H, 232, y, 'lf d') + K.t(232, y - H - 7, v.et, 's tf');
    return h + K.t(170, 20, v.t, 'ta') + K.t(170, 178, v.r, 'tg');
  };
  // Un marco de varillas de 10 y 6 que se inclina hasta altura h.
  const marco = (v, K) => {
    const u = 18, b = 10 * u, L = 6 * u, H = v.h * u, s = Math.sqrt(Math.max(0, L * L - H * H)), x = 30, y = 150;
    let g = K.p([[x, y], [x + b, y], [x + b + s, y - H], [x + s, y - H]], 'fa');
    if (s > 1) g += K.f(v.c, K.p([[x, y], [x + s, y], [x + s, y - H]], 'fg') + K.p([[x + b, y], [x + b + s, y], [x + b + s, y - H]], 'fn d') + K.ar(x + s / 2, y + 28, x + b + s / 2, y + 28, 'lg'));
    g += K.l(x + s, y, x + s, y - H, 'lf d') + K.t(x + s + 7, y - H / 2 + 5, v.alt, 's tf', 'start');
    return g + K.t(x + b / 2, y + 18, 'base: 10', 's ta') + K.t(170, 20, v.t, 'ta') + K.t(170, 194, v.r, 'tg');
  };
  const trapecios = (v, K) => {
    let h = K.f(v.p, K.l(10, 60, 180, 60, 'lm d') + K.l(10, 120, 180, 120, 'lm d') + K.t(95, 30, 'paralelas', 's tm'));
    h += K.f(v.t, K.p([[20, 120], [170, 120], [130, 60], [50, 60]], 'fa') + K.t(95, 148, 'trapecio', 's ta'));
    h += K.f(v.b, K.l(20, 120, 170, 120, 'lg gr') + K.l(50, 60, 130, 60, 'lg gr') + K.t(95, 52, 'base', 's tg') + K.t(95, 111, 'base', 's tg'));
    h += K.f(v.m, K.t(95, 176, 'promedio de 8 y 4: 6', ''));
    h += K.f(v.r, K.p([[260, 44], [310, 94], [260, 144], [210, 94]], 'fg') + K.t(260, 166, 'rombo', 's tg'));
    return h + K.f(v.d, K.l(210, 94, 310, 94, 'lf') + K.l(260, 44, 260, 144, 'lf') + K.t(260, 190, 'dos diagonales', 's tf'));
  };
  // Trapecio de bases 15 y 9 y altura 4, con el rectángulo de base 12.
  const jardinera = (v, K) => {
    const u = 14, y = 128, H = 72, B = 15 * u, b = 9 * u, x = 170 - B / 2;
    let h = K.p([[x, y], [x + B, y], [170 + b / 2, y - H], [170 - b / 2, y - H]], 'fa') + K.t(170, y + 18, '15', 's ta') + K.t(170, y - H - 8, '9', 's ta') + K.t(x + B + 8, y - 30, '4', 's tm');
    h += K.f(v.m, K.r(170 - 6 * u, y - H, 12 * u, H, 'fg', 0) + K.t(170, y - H / 2 + 5, 'base 12', 'b'));
    return h + K.t(170, 20, v.t, 'ta') + K.t(170, 178, v.r, 'tg');
  };
  // Rombo de diagonales 10 y d dentro de su caja.
  const cometa = (v, K) => {
    const u = 11, cx = 90, cy = 96, a = 5 * u, b = v.d * u / 2;
    let h = K.f(v.c, K.r(cx - a, cy - b, 2 * a, 2 * b, 'fn d', 0));
    h += K.f(v.q, [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => K.p([[cx + i * a, cy], [cx + i * a, cy + j * b], [cx, cy + j * b]], 'fg')).join(''));
    h += K.p([[cx - a, cy], [cx, cy - b], [cx + a, cy], [cx, cy + b]], 'fa') + K.l(cx - a, cy, cx + a, cy, 'lg') + K.t(cx, cy + 66, 'diagonal: 10', 's tg');
    h += K.f(v.e, K.l(cx, cy - b, cx, cy + b, 'lf') + K.t(cx, 24, v.et, 's tf'));
    return h + columna(K, 256, 54, ['área pedida: 45', 'caja: 2 · 45 = 90', '90 ÷ 10 = 9', 'diagonal: 9'], v.n, 32);
  };
  // Un triángulo con la base parada de 8 y el vértice libre a h de la base, a altura y.
  const parada = (v, K) => {
    const u = 18, x = 50, y0 = 170, vx = x + v.h * u, vy = y0 - v.y * u;
    let g = K.p([[x, y0], [x, y0 - 8 * u], [vx, vy]], 'fa') + K.l(x, y0, x, y0 - 8 * u, 'lg gr') + K.t(x - 8, y0 - 4 * u + 5, '8', 'b tg', 'end');
    g += K.f(v.d, K.l(x, vy, vx, vy, 'lf d') + K.t((x + vx) / 2, vy - 7, ent(v.h), 's tf')) + K.c(vx, vy, 4.5, 'fF');
    return g + columna(K, 260, 54, ['área pedida: 20', '2 · 20 = 40', '40 ÷ 8 = 5', 'altura: 5'], v.n, 32);
  };
  const corral = (v, K) => {
    const u = 13, x = 22, y = 34, w = 12 * u, a = 9 * u;
    let h = K.r(x, y, w, a, 'fa', 2) + K.t(x + w / 2, y - 9, '12 m', 's tm') + K.t(x + w / 2, y + a / 2 + 5, 'corral', '');
    h += K.t(x + w + 8, y + a / 2 + 5, '9 m', 's tm', 'start');
    h += K.f(v.v, K.pl([[x + 5 * u, y + a], [x, y + a], [x, y], [x + w, y], [x + w, y + a], [x + 7 * u, y + a]], 'lg gr'));
    h += K.f(v.p, K.l(x + 5 * u, y + a, x + 7 * u, y + a, 'lf d') + K.t(x + 6 * u, y + a + 19, 'puerta: 2 m', 's tf'));
    return h + columna(K, 274, 50, ['borde: 42', '42 − 2 = 40', '2 · 40 = 80', '80 · 3 = 240'], v.n, 32);
  };

  xpDetalla('icf-ma-medida-1', {
    antes: [
      ['Desde cero: figuras y sus partes',
        mira('Empecemos desde cero. Antes de medir, conozcamos las **figuras** y los **nombres** de sus partes.',
          figuras, { r: 0, c: 0, t: 0, b: 0, h: 0, s: 0 }, 186, [
            ['Un rectángulo tiene cuatro lados y cuatro esquinas rectas, como una hoja.', { r: 1 }],
            ['Un cuadrado es un rectángulo especial: sus cuatro lados miden lo mismo.', { c: 1 }],
            ['Un triángulo tiene tres lados y tres puntas, que se llaman vértices.', { t: 1 }],
            ['La base es el lado sobre el que se apoya la figura.', { b: 1 }],
            ['La altura va de la base a la punta de arriba, derecha, formando esquina recta.', { h: 1 }],
            ['El borde es la orilla; la superficie es todo lo que queda adentro.', { s: 1 }],
          ], 'Base y altura se miden en ángulo recto entre sí; borde es la orilla y superficie, lo de adentro.'),
        xpHaz('hoja', 'Un triángulo de cartón está parado sobre una mesa y piden su **altura**. Toca qué hay que medir.',
          { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El lado inclinado de la izquierda.'], ['Desde la mesa, en línea derecha, hasta la punta de arriba.'], ['Toda la orilla del cartón.']], pista: 'La altura no va torcida: piensa en cómo medirías cuánto sube desde la mesa.' },
          'La altura va derecha desde la base hasta la punta.')],
    ],
    previo: {
      'El promedio de las bases': [['Antes: trapecio y rombo',
        mira('Faltan dos figuras con nombre propio: el **trapecio** y el **rombo**. Y dos palabras: **paralelas** y **diagonal**.',
          trapecios, { p: 0, t: 0, b: 0, m: 0, r: 0, d: 0 }, 200, [
            ['Dos líneas paralelas van siempre a la misma distancia, como los rieles.', { p: 1 }],
            ['Un trapecio tiene cuatro lados, y dos de ellos son paralelos.', { t: 1 }],
            ['Esos dos lados paralelos son sus bases: casi siempre una es más larga.', { b: 1 }],
            ['El promedio de dos números está a mitad de camino: se suman y se parten en 2.', { m: 1 }, '$(8 + 4) \\div 2 = 6$'],
            ['Un rombo tiene los cuatro lados iguales, como una cometa pareja.', { r: 1 }],
            ['Sus diagonales son las dos líneas que van de punta a punta y se cruzan.', { d: 1 }],
          ], 'Trapecio: dos bases paralelas. Rombo: cuatro lados iguales y dos diagonales.'),
        casillas('Halla el **promedio** de cada pareja.',
          [[T('promedio de 18 y 4'), '11'], [T('promedio de 9 y 21'), '15']], ['11', '15', '22', '30', '7', '6'],
          'Suma los dos números y parte el resultado en dos.', '(18 + 4) ÷ 2 = 11 y (9 + 21) ÷ 2 = 15.')],
      ],
    },
    luego: {
      'Medio rectángulo': [['Paso a paso: igualar dos áreas',
        mira('Una ventana de **7 por 8** y un banderín en triángulo de base **16** deben cubrir lo **mismo**. ¿Qué altura lleva?',
          gemelas, { h: 2, c: 0, t: 'ventana y banderín', et: 'h = ?', r: '' }, 188, [
            ['La ventana mide 7 de base y 8 de alto: su área es 56.', {}, '$7 \\cdot 8 = 56$'],
            ['El banderín tiene base 16, y no sabemos su altura. Debe cubrir 56.', { r: 'meta: área 56' }],
            ['El triángulo es la mitad de su caja. La caja debe valer el doble: 112.', { c: 1, r: 'caja: 2 · 56 = 112' }, '$2 \\cdot 56 = 112$'],
            ['La caja mide base por altura: 112 repartido en una base de 16 da 7.', { h: 7, et: 'h = 7', r: '112 ÷ 16 = 7' }, '$112 \\div 16 = 7$'],
            ['Comprueba: 16 por 7 son 112, y la mitad es 56. Cubren lo mismo.', { r: '16 · 7 ÷ 2 = 56' }, '$\\tfrac{16 \\cdot 7}{2} = 56$'],
          ], 'Para igualar áreas: halla la que conoces, duplícala y reparte entre la base del triángulo.'),
        xpHaz('dibujo', 'Un rectángulo mide **6 por 5**. Mueve la altura del triángulo de base **20** hasta que cubra **lo mismo**.',
          { dib: (v, K) => K.r(30, 74, 54, 45, 'fg', 2) + K.t(57, 137, '6', 's tg') + K.t(22, 101, '5', 's tg', 'end') + K.p([[130, 119], [310, 119], [220, 119 - v.h * 9]], 'fa') + K.t(220, 137, '20', 's ta') + K.l(220, 119 - v.h * 9, 220, 119, 'lf d') + K.t(170, 20, `altura: ${ent(v.h)}`, 'ta'),
            v: { h: 1 }, metas: { h: 3 }, alto: 210, manijas: [{ k: 'h', min: 1, max: 8, paso: 1, et: 'altura' }], pista: 'Halla el área del rectángulo; la caja del triángulo debe valer el doble.' },
          '6 · 5 = 30 y 20 · 3 ÷ 2 = 30.')],
      ['Paso a paso: un marco que se acuesta',
        mira('Un marco hecho con dos varillas de **10** y dos de **6** se empuja de lado. ¿Qué pasa con su **área**?',
          marco, { h: 6, c: 0, alt: '6', t: 'marco derecho', r: 'área: 10 · 6 = 60' }, 204, [
            ['Derecho es un rectángulo: 10 de base por 6 de alto, área 60.', {}, '$10 \\cdot 6 = 60$'],
            ['Al empujarlo se aplasta. Las varillas miden igual, pero sube menos.', { h: 5, alt: '5', t: 'inclinado', r: 'las varillas no cambian' }],
            ['Se llama paralelogramo: sus lados de enfrente nunca se cruzan, aunque se alarguen.', { t: 'paralelogramo' }],
            ['Corta el triángulo de un lado y pégalo al otro: sale un rectángulo.', { c: 1, r: 'rectángulo de 10 por 5' }],
            ['Por eso el área es base por altura: 10 por 5 son 50. No uses el 6.', { r: 'área: 10 · 5 = 50' }, '$10 \\cdot 5 = 50$'],
            ['Para un área de 20, la altura debe ser 20 entre 10: apenas 2.', { h: 2, c: 0, alt: '2', r: '20 ÷ 10 = 2 de altura' }, '$20 \\div 10 = 2$'],
          ], 'En un marco inclinado el área es base por altura derecha, no por la varilla torcida.'),
        casillas('Otro marco tiene **base 9**. Completa.',
          [[T('altura para un área de 45'), '5'], [T('área con altura 2'), '18']], ['5', '18', '36', '7', '11'],
          'La base no cambia. Para la altura se divide; para el área se multiplica.', '45 ÷ 9 = 5 y 9 · 2 = 18.')],
      ],
      'El promedio de las bases': [['Paso a paso: del trapecio al rectángulo',
        mira('Una jardinera en trapecio tiene bases **15** y **9** y altura **4**. ¿Qué **rectángulo** de igual altura cubre lo mismo?',
          jardinera, { m: 0, t: 'jardinera', r: '' }, 188, [
            ['Las dos bases son las líneas paralelas: la de abajo 15 y la de arriba 9.', {}],
            ['La base del rectángulo es el promedio: primero se suman, dan 24.', { r: '15 + 9 = 24' }, '$15 + 9 = 24$'],
            ['Y la mitad de 24 es 12. Esa es la base que buscamos.', { m: 1, r: '24 ÷ 2 = 12' }, '$24 \\div 2 = 12$'],
            ['Las puntas que sobran abajo llenan los huecos de arriba.', { r: 'sobra y falta lo mismo' }],
            ['El rectángulo de 12 por 4 tiene área 48, igual que la jardinera.', { r: '12 · 4 = 48' }, '$12 \\cdot 4 = 48$'],
            ['Ojo: 24 no sirve como base. Falta partirlo en dos.', {}],
          ], 'La base del rectángulo gemelo es la suma de las bases del trapecio partida en dos.'),
        xpHaz('dibujo', 'Un trapecio tiene bases **17** y **5**. Estira el rectángulo, de la misma altura, hasta que cubra **lo mismo**.',
          { dib: (v, K) => K.p([[40, 90], [261, 90], [183, 40], [118, 40]], 'fg') + K.t(150, 108, '17', 's tg') + K.t(150, 32, '5', 's tg') + K.r(40, 114, v.w * 13, 50, 'fa', 2) + K.t(40 + v.w * 6.5, 145, ent(v.w), 'b'),
            v: { w: 3 }, metas: { w: 11 }, alto: 230, manijas: [{ k: 'w', min: 2, max: 18, paso: 1, et: 'base del rectángulo' }], pista: 'La base que buscas está a mitad de camino entre las dos bases.' },
          '(17 + 5) ÷ 2 = 11.')],
      ['Paso a paso: la diagonal que falta',
        mira('Una cometa en rombo tiene una diagonal de **10** y debe cubrir **45**. ¿Cuánto mide la **otra**?',
          cometa, { d: 6, c: 0, e: 0, q: 0, et: 'otra: ?', n: 0 }, 180, [
            ['Conocemos una diagonal, la acostada, y el área que se quiere.', { n: 1 }],
            ['El rombo cabe en una caja que mide lo mismo que sus dos diagonales.', { c: 1, e: 1 }],
            ['Ocupa justo la mitad: las cuatro esquinas pintadas suman otro tanto.', { q: 1 }],
            ['Entonces la caja vale el doble del área: 90.', { n: 2 }, '$2 \\cdot 45 = 90$'],
            ['Diez por la otra diagonal debe dar 90: la otra mide 9.', { d: 9, et: 'otra: 9', n: 3 }, '$90 \\div 10 = 9$'],
            ['Comprueba: 10 por 9 son 90 y la mitad es 45.', { n: 4 }, '$\\tfrac{10 \\cdot 9}{2} = 45$'],
          ], 'La diagonal que falta es el doble del área dividido entre la diagonal conocida.'),
        xpHaz('dibujo', 'Un rombo tiene una diagonal de **8**. Estira la otra hasta que el área sea **20**.',
          { dib: (v, K) => K.p([[130, 70], [170, 70 - v.d * 5], [210, 70], [170, 70 + v.d * 5]], 'fa') + K.l(130, 70, 210, 70, 'lg') + K.l(170, 70 - v.d * 5, 170, 70 + v.d * 5, 'lf') + K.t(238, 75, '8', 'tg') + K.t(60, 75, `otra: ${ent(v.d)}`, 'tf'),
            v: { d: 2 }, metas: { d: 5 }, alto: 200, manijas: [{ k: 'd', min: 2, max: 10, paso: 1, et: 'la otra diagonal' }], pista: 'Duplica el área para tener la caja y mira cuántas veces cabe el 8.' },
          '8 · 5 ÷ 2 = 20.')],
      ['Paso a paso: la base parada',
        mira('Un triángulo tiene la base **parada**, de **8**. ¿A cuánto de ella va el vértice para que el área sea **20**?',
          parada, { h: 2, y: 3, d: 0, n: 0 }, 186, [
            ['La base puede estar de pie. Aquí es el lado izquierdo y mide 8.', { n: 1 }],
            ['La altura es la distancia derecha de la base al vértice: ahora va acostada.', { d: 1 }],
            ['Subir o bajar el vértice no cambia esa distancia, ni el área.', { y: 6 }],
            ['Base por altura debe dar el doble del área, o sea 40.', { n: 2 }, '$2 \\cdot 20 = 40$'],
            ['40 entre 8 es 5: el vértice va a 5 cuadros de la base.', { h: 5, n: 3 }, '$40 \\div 8 = 5$'],
            ['La altura se cuenta desde la base, no desde el borde del dibujo.', { n: 4 }],
          ], 'Con la base parada, la altura se mide acostada: desde la base hasta el vértice.'),
        xpHaz('dibujo', 'La base parada mide **4**. Aleja el vértice hasta que el triángulo tenga área **18**.',
          { dib: (v, K) => K.p([[40, 40], [40, 120], [40 + v.h * 20, 80]], 'fa') + K.l(40, 40, 40, 120, 'lg gr') + K.t(30, 85, '4', 'b tg', 'end') + K.l(40, 80, 40 + v.h * 20, 80, 'lf d') + K.t(170, 20, `altura: ${ent(v.h)}`, 'ta'),
            v: { h: 2 }, metas: { h: 9 }, alto: 140, manijas: [{ k: 'h', min: 1, max: 12, paso: 1, en: v => [40 + v.h * 20, 80], de: x => (x - 40) / 20 }], pista: 'Duplica el área y repártela entre la base.' },
          '4 · 9 ÷ 2 = 18.')],
      ],
      'Más difícil: pasar unidades de área': [['Paso a paso: cercar y pagar',
        mira('Un corral de **12 m por 9 m** lleva **2 vueltas** de alambre, sin tapar una puerta de **2 m**. El metro vale **3 mil**.',
          corral, { v: 0, p: 0, n: 0 }, 180, [
            ['El alambre va por el borde, así que se trabaja con el perímetro.', {}],
            ['Los cuatro lados suman 12 + 9 + 12 + 9: son 42 metros.', { v: 1, p: 1, n: 1 }, '$12 + 9 + 12 + 9 = 42$'],
            ['En corto: 2 · (12 + 9). El paréntesis va primero, 21, y luego se duplica.', {}, '$2 \\cdot (12 + 9) = 2 \\cdot 21 = 42$'],
            ['La puerta no lleva alambre: cada vuelta usa 40 metros.', { n: 2 }, '$42 - 2 = 40$'],
            ['Son dos vueltas: 80 metros de alambre.', { n: 3 }, '$2 \\cdot 40 = 80$'],
            ['A 3 mil el metro, cuesta 240 mil pesos.', { n: 4 }, '$80 \\cdot 3 = 240$'],
          ], 'Perímetro, ajustes de la situación, número de vueltas y, de último, el precio.'),
        casillas('Un patio de **7 m por 5 m** se rodea con **4 vueltas** de cinta. Completa.',
          [[T('una vuelta en metros'), '24'], [T('cuatro vueltas'), '96']], ['24', '96', '35', '140', '12', '48'],
          'Rodear es sumar los cuatro lados. Después repite esa vuelta las veces pedidas.', '2 · (7 + 5) = 24 y 4 · 24 = 96 m.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con perímetros y áreas.',
          errores, cuatro([['área = sumar lados', 'área = base · altura'], ['triángulo: b · h', 'triángulo: b · h ÷ 2'], ['usar el lado torcido', 'usar la altura derecha'], ['lado 5 veces: área 5', 'lado 5 veces: área 25']]), 226, [
            ['Error 1: sumar los lados para el área. El área cuenta cuadros.', { f1: 1 }],
            ['Error 2: olvidar que el triángulo es solo la mitad de su caja.', { f2: 1 }],
            ['Error 3: usar un lado inclinado como altura. La altura va derecha.', { f3: 1 }],
            ['Error 4: creer que el área crece igual que los lados.', { f4: 1 }],
            ['Un cuadrado de lado 2 cubre 4; con lado 10 cubre 100: 25 veces más.', { r: '100 ÷ 4 = 25' }, '$100 \\div 4 = 25$'],
            ['Antes de calcular, pregunta: ¿se rodea o se cubre?', { r: '¿rodear o cubrir?' }],
          ], 'Distingue borde de superficie, usa la altura derecha y recuerda que al agrandar lados el área crece al cuadrado.'),
        casillas('Un cuadrado de lado **5** se agranda a lado **20**. Completa.',
          [[T('área de antes'), '25'], [T('área nueva'), '400'], [T('veces que creció'), '16']], ['25', '400', '16', '4', '100', '20'],
          'Halla las dos áreas, cada lado por sí mismo, y divide la nueva entre la de antes.', '25, 400 y 400 ÷ 25 = 16.')],
      ],
    },
    practica: {
      'Paso a paso: igualar dos áreas': ['misma-area'],
      'Paso a paso: un marco que se acuesta': ['inclina-marco'],
      'Paso a paso: del trapecio al rectángulo': ['trapecio-gemelo'],
      'Paso a paso: la diagonal que falta': ['rombo-diagonales'],
      'Paso a paso: la base parada': ['vertice-lejos'],
      'Paso a paso: cercar y pagar': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Rodear suma lados y cubrir cuenta cuadros; triángulo y rombo son medias cajas y el trapecio usa el promedio.',
  });

  // ======================================================================================= 2 · figuras compuestas y círculos
  const letras = (v, K) => {
    let h = K.r(30, 34, 108, 108, 'fa', 2) + K.t(84, 162, 'lado: l', 's ta') + K.f(v.s, K.t(84, 94, 'l = 6', 'B'));
    h += K.f(v.b, K.pl([[30, 34], [138, 34], [138, 142], [30, 142], [30, 34]], 'lg gr'));
    return h + columna(K, 250, 44, ['borde: 4 · l', '4 · 6 = 24', '4l es 4 · l', 'l² = 6 · 6 = 36', '≈ «es casi»'], v.n, 30);
  };
  const enPi = (v, K) => {
    const fila = (y, n, resta, tono) => { let h = ''; for (let i = 0; i < n; i++) h += caja(K, 20 + i * 38, y, 34, 30, 'π', i >= n - resta ? 'fn d' : tono, 'b'); return h; };
    let h = K.t(170, 20, v.t, 'ta') + K.f(v.a, fila(34, 6, 0, 'fa') + K.t(300, 55, '6π', 'b ta'));
    h += K.f(v.s, fila(76, 5, 0, 'fa') + K.t(300, 97, '5π', 'b ta') + fila(112, 2, 0, 'fg') + K.t(300, 133, '+ 2π', 'b tg'));
    return h + K.t(170, 170, v.r, 'b') + K.t(170, 196, v.u, 's tm');
  };
  const partes = (v, K) => {
    const c = [90, 96];
    let h = K.c(c[0], c[1], 66, 'fc') + K.f(v.d, K.c(c[0], c[1], 66, 'fa'));
    h += K.f(v.a, K.arc(c[0], c[1], 66, 0, 90, 'lg gr') + K.t(150, 32, 'arco', 's tg'));
    h += K.f(v.s, K.sec(c[0], c[1], 66, 0, 90, 'fg') + K.t(114, 80, 'sector', 's'));
    h += K.f(v.h, K.c(c[0], c[1], 32, 'fop') + K.c(c[0], c[1], 32, 'fn'));
    return h + K.c(c[0], c[1], 3, 'fk') + columna(K, 256, 50, ['disco: relleno', 'arco: borde', 'sector: tajada', 'vuelta: 360°', 'anillo: argolla'], v.n, 30);
  };
  const plaza = (v, K) => {
    const R = v.r * 7;
    return K.c(96, 100, R, 'fa') + K.l(96, 100, 96 + R, 100, 'lg gr') + K.c(96, 100, 3, 'fk') + K.t(96, 192, v.et, 'tg') +
      columna(K, 258, 52, ['área: 121π', 'r² = 121', '10 · 10 = 100', '11 · 11 = 121'], v.n, 32);
  };
  const arcos = (v, K) => K.c(96, 100, 72, 'fc') + K.sec(96, 100, 72, 0, v.a, 'fa') + K.arc(96, 100, 72, 0, v.a, 'lg gr') + K.l(96, 100, 168, 100, 'lm') + K.t(130, 118, 'r = 9', 's tm') + K.c(96, 100, 3, 'fk') +
    columna(K, 262, 46, ['borde: 18π', 'arco: 3π', '3 ÷ 18: un sexto', '360 ÷ 6 = 60', 'ángulo: 60°'], v.n, 30);
  const argolla = (v, K) => {
    const R = 7 * 11, r = v.r * 11;
    return K.c(96, 100, R, 'fa') + K.c(96, 100, r, 'fop') + K.c(96, 100, r, 'fn') + K.l(96, 100, 96, 100 - R, 'lg') + K.t(101, 36, '7', 's tg', 'start') + K.f(v.r, K.l(96, 100, 96 + r, 100, 'lf') + K.t(96 + r / 2, 116, v.et, 's tf')) +
      columna(K, 262, 46, ['disco: 49π', 'anillo: 24π', 'hueco: 25π', 'r² = 25', 'r = 5'], v.n, 30) + K.f(v.mal, K.t(262, 190, 'restar radios: no', 's tf'));
  };
  // Jardín de 12 × 6 con medio círculo en el extremo derecho.
  const jardin = (v, K) => {
    let h = K.sec(232, 88, 48, -90, 90, 'fg') + K.r(40, 40, 192, 96, 'fa', 0) + K.t(136, 32, '12', 's tm') + K.t(30, 93, '6', 's tm', 'end') + K.t(136, 154, '12', 's tm');
    h += K.f(v.s, K.pl([[232, 40], [40, 40], [40, 136], [232, 136]], 'lg gr'));
    h += K.f(v.n, K.l(232, 40, 232, 136, 'lf d') + K.t(224, 93, 'adentro', 's tf', 'end'));
    h += K.f(v.c, K.arc(232, 88, 48, -90, 90, 'lo gr') + K.t(305, 93, '3π', 'b to'));
    return h + K.t(170, 188, v.t, 'ta');
  };
  const tabla = (v, K) => {
    const u = 15, x = 20, y = 30, L = v.l * u, cx = x + 11 * u / 2, cy = y + 9 * u / 2;
    let h = K.r(x, y, 11 * u, 9 * u, 'fa', 2) + rayas(K, x, y, 11, 9, u) + K.t(cx, y - 8, '11', 's tm') + K.t(x + 11 * u + 8, cy + 5, '9', 's tm', 'start');
    h += K.f(v.q, K.r(cx - L / 2, cy - L / 2, L, L, 'ff', 2) + K.t(cx, cy + 5, v.et, 'b'));
    return h + columna(K, 270, 52, ['11 · 9 = 99', 'quedan 50', '99 − 50 = 49', 'lado: 7'], v.n, 32);
  };
  const patio = (v, K) => {
    let h = K.f(v.b, K.sec(160, 96, 56, -90, 90, 'fg')) + K.r(20, 40, 140, 112, 'fn', 0) + K.f(v.a, K.r(20, 40, 140, 112, 'fa', 0) + K.t(90, 101, '80', 'b'));
    h += K.t(90, 32, '10 m', 's tm') + K.t(90, 172, 'rectángulo', 's tm') + K.l(160, 40, 160, 152, 'lm d') + K.t(150, 76, '8', 's tm', 'end');
    h += K.f(v.c, K.l(160, 96, 216, 96, 'lf') + K.t(180, 89, '4', 's tf') + K.t(180, 124, '8π', 'b'));
    return h + columna(K, 280, 46, ['10 · 8 = 80', 'radio: 4', 'círculo: 16π', 'mitad: 8π', '80 + 8π'], v.n, 30);
  };

  xpDetalla('icf-ma-medida-2', {
    antes: [
      ['Desde cero: letras que guardan números',
        mira('Empecemos desde cero. En una **fórmula**, una **letra** guarda el puesto de un número.',
          letras, { s: 0, b: 0, n: 0 }, 180, [
            ['Llamemos l al lado de un cuadrado. La letra espera un número.', {}],
            ['Si el lado mide 6, escribimos l = 6 y usamos ese 6.', { s: 1 }],
            ['El borde son cuatro lados: 4 · l, que aquí es 24.', { b: 1, n: 2 }, '$4 \\cdot 6 = 24$'],
            ['Sin punto es lo mismo: 4l quiere decir 4 por l.', { n: 3 }],
            ['El 2 pequeño de l² se lee «al cuadrado»: l por l, o sea 36.', { n: 4 }, '$6^2 = 36$'],
            ['El signo ≈ se lee «es casi»: une un número con un valor cercano, como π ≈ 3.14.', { n: 5 }],
          ], 'Una fórmula es una receta: cambia cada letra por su número y haz la cuenta.'),
        casillas('Ahora la letra es **a = 7**. Completa.',
          [['$4a$', '28'], ['$a^2$', '49'], ['$2a$', '14']], ['28', '49', '14', '11', '47', '9'],
          'Cambia la letra por 7. Un número pegado a la letra multiplica; el 2 de arriba repite la letra.', '4 · 7 = 28, 7 · 7 = 49 y 2 · 7 = 14.')],
    ],
    previo: {
      'El círculo': [['Antes: contar en pi',
        mira('El número **π** es casi **3.14**. Muchas respuestas se dejan escritas con él, contando **cuántos π** hay.',
          enPi, { a: 0, s: 0, t: 'π es un número', r: '', u: '' }, 208, [
            ['π se lee «pi». No es una letra cualquiera: siempre vale casi 3.14.', {}],
            ['6π se lee «seis pi» y quiere decir 6 veces π.', { a: 1, r: '6π = 6 · π' }, '$6\\pi = 6 \\cdot \\pi$'],
            ['Para sumar se cuentan las π: cinco más dos son siete.', { s: 1, r: '5π + 2π = 7π' }, '$5\\pi + 2\\pi = 7\\pi$'],
            ['Para restar es igual: 20π menos 8π son 12π.', { r: '20π − 8π = 12π' }, '$20\\pi - 8\\pi = 12\\pi$'],
            ['Si piden un número, se cambia π por 3.14.', { r: '6π ≈ 18.84' }, '$6 \\cdot 3.14 = 18.84$'],
            ['Un número sin π no se junta con uno que tiene π: 10 + 3π se deja así.', { r: '10 + 3π queda así', u: 'son de distinta clase' }],
          ], 'Con π se cuenta como con cualquier objeto: se juntan solo las partes que lo llevan.'),
        casillas('Completa.',
          [['$9\\pi - 4\\pi$', '5π'], ['$3\\pi + 8\\pi$', '11π'], [T('10π, con π ≈ 3.14'), '31.4']], ['5π', '11π', '31.4', '13π', '5', '314'],
          'Suma o resta los números que acompañan a π. En la última, multiplica por 3.14.', '9 − 4 = 5, 3 + 8 = 11 y 10 · 3.14 = 31.4.')],
      ],
      'Partes y anillos': [['Antes: arco, sector y anillo',
        mira('Un círculo se puede partir. Cada parte tiene **nombre**: arco, sector y anillo.',
          partes, { d: 0, a: 0, s: 0, h: 0, n: 0 }, 190, [
            ['El disco es el círculo con todo lo de adentro: su superficie.', { d: 1, n: 1 }],
            ['Un arco es un pedazo del borde, una curva.', { a: 1, n: 2 }],
            ['Un sector es la tajada que va desde el centro hasta ese arco.', { s: 1, n: 3 }],
            ['El ángulo del centro dice cuánto se abre. La vuelta completa mide 360°.', { n: 4 }],
            ['Un anillo es un disco al que le quitaron otro más pequeño, del mismo centro.', { a: 0, s: 0, h: 1, n: 5 }],
          ], 'Arco es borde, sector es tajada y anillo es lo que queda entre dos círculos.'),
        casillas('Pon el nombre de cada cosa.',
          [[T('la corteza curva de una porción de pizza'), 'arco'], [T('la porción completa'), 'sector'], [T('una pista alrededor de un redondel de pasto'), 'anillo']], ['arco', 'sector', 'anillo', 'radio', 'diámetro'],
          'Piensa si es solo borde, una tajada desde el centro o una franja entre dos círculos.', 'La curva es un arco, la porción un sector y la pista un anillo.')],
      ],
    },
    luego: {
      'El círculo': [['Paso a paso: del área al radio',
        mira('Una plaza redonda ocupa **121π m²**. ¿Cuánto mide su **radio**?',
          plaza, { r: 4, n: 0, et: 'radio: ?' }, 204, [
            ['El área del círculo es π por el radio al cuadrado.', {}, '$\\text{área} = \\pi r^2$'],
            ['Aquí vale 121π. Las dos partes tienen π, así que r² debe ser 121.', { n: 2 }, '$r^2 = 121$'],
            ['Buscamos un número que por sí mismo dé 121. Con 10 falta.', { r: 10, n: 3, et: 'radio 10: 100π' }, '$10^2 = 100$'],
            ['Con 11 da justo 121: el radio es de 11 metros.', { r: 11, n: 4, et: 'radio 11: 121π' }, '$11^2 = 121$'],
            ['No partas 121 en dos: se busca la raíz, no la mitad.', {}, '$\\sqrt{121} = 11$'],
          ], 'Del área al radio: quita π y halla la raíz cuadrada de lo que queda.'),
        xpHaz('dibujo', 'Un tapete redondo ocupa **144π**. Mueve el **radio** hasta que sea el suyo.',
          { dib: (v, K) => K.c(170, 82, v.r * 5, 'fa') + K.l(170, 82, 170 + v.r * 5, 82, 'lg gr') + K.c(170, 82, 3, 'fk') + K.t(50, 30, `radio: ${ent(v.r)}`, 'ta'),
            v: { r: 3 }, metas: { r: 12 }, alto: 220, manijas: [{ k: 'r', min: 1, max: 15, paso: 1, et: 'radio' }], pista: 'El radio por sí mismo debe dar el número que acompaña a π.' },
          '12 · 12 = 144: el radio es 12.')],
      ],
      'Partes y anillos': [['Paso a paso: del arco al ángulo',
        mira('En un círculo de **radio 9** se quiere un arco que mida **3π**. ¿Cuántos **grados** hay que abrir?',
          arcos, { a: 0, n: 0 }, 190, [
            ['El borde completo mide 2 por π por el radio: 18π.', { n: 1 }, '$2\\pi \\cdot 9 = 18\\pi$'],
            ['El arco pedido es 3π, un pedazo de ese borde.', { n: 2 }],
            ['3 de 18 partes es lo mismo que 1 de 6: la sexta parte.', { n: 3 }, '$\\tfrac{3}{18} = \\tfrac{1}{6}$'],
            ['El ángulo es esa misma parte de la vuelta, que mide 360°.', {}],
            ['360 entre 6 son 60: se abre 60 grados.', { a: 60, n: 4 }, '$360 \\div 6 = 60$'],
            ['Con ese ángulo, el arco mide justo 3π.', { n: 5 }],
          ], 'Arco entre borde dice qué parte es; esa misma parte de 360° es el ángulo.'),
        xpHaz('dibujo', 'En un círculo de **radio 10**, abre el ángulo hasta que el arco mida **5π**.',
          { dib: (v, K) => K.c(170, 92, 72, 'fc') + K.sec(170, 92, 72, 0, v.a, 'fa') + K.arc(170, 92, 72, 0, v.a, 'lg gr') + K.c(170, 92, 3, 'fk') + K.t(50, 30, `${ent(v.a)}°`, 'B ta') + K.t(208, 110, 'r = 10', 's tm'),
            v: { a: 20 }, metas: { a: 90 }, alto: 230, manijas: [{ k: 'a', min: 10, max: 180, paso: 10, et: 'grados' }], pista: 'Halla el borde completo y mira qué parte de él es el arco.' },
          'El borde es 20π y 5π es la cuarta parte: 360 ÷ 4 = 90°.')],
      ['Paso a paso: el hueco de un anillo',
        mira('Un anillo tiene radio de afuera **7** y debe ocupar **24π**. ¿Qué **radio** tiene el hueco?',
          argolla, { r: 0, n: 0, mal: 0, et: '?' }, 200, [
            ['El disco completo, con radio 7, ocupa π por 7 al cuadrado.', { n: 1 }, '$\\pi \\cdot 7^2 = 49\\pi$'],
            ['De ese disco solo debe quedar un anillo de 24π.', { n: 2, r: 3 }],
            ['El hueco es lo que falta: 49π menos 24π son 25π.', { n: 3, r: 5 }, '$49\\pi - 24\\pi = 25\\pi$'],
            ['El hueco es un círculo: su radio al cuadrado vale 25.', { n: 4 }, '$r^2 = 25$'],
            ['Como 5 por 5 son 25, el radio del hueco es 5.', { n: 5, et: '5' }, '$\\sqrt{25} = 5$'],
            ['No restes radios: π por (7 − 5) al cuadrado da solo 4π, y el anillo mide 24π.', { mal: 1 }, '$49\\pi - 25\\pi = 24\\pi$'],
          ], 'Área del hueco = disco completo menos anillo; después se saca la raíz.'),
        xpHaz('dibujo', 'Un disco de **radio 10** debe quedar como anillo de **64π**. Ajusta el radio del **hueco**.',
          { dib: (v, K) => K.c(170, 82, 75, 'fa') + K.c(170, 82, v.r * 7.5, 'fop') + K.c(170, 82, v.r * 7.5, 'fn') + K.l(170, 82, 170 + v.r * 7.5, 82, 'lf') + K.c(170, 82, 3, 'fk') + K.t(44, 30, `hueco: ${ent(v.r)}`, 'tf'),
            v: { r: 1 }, metas: { r: 6 }, alto: 220, manijas: [{ k: 'r', min: 1, max: 9, paso: 1, et: 'radio del hueco' }], pista: 'Resta el anillo al disco completo: eso ocupa el hueco.' },
          '100π − 64π = 36π: el radio es 6.')],
      ],
      'Sumar piezas o quitar sobras': [['Paso a paso: el borde de una figura mixta',
        mira('Un jardín es un rectángulo de **12 por 6** con **medio círculo** en un extremo. ¿Cuánto mide su **borde**?',
          jardin, { s: 0, n: 0, c: 0, t: 'jardín' }, 200, [
            ['Borde es solo lo que se camina por fuera. Recorrámoslo.', {}],
            ['Dos lados largos y uno corto: 12 + 12 + 6 son 30.', { s: 1, t: 'rectos: 30' }, '$12 + 12 + 6 = 30$'],
            ['El otro lado corto quedó adentro: nadie camina por ahí.', { n: 1 }],
            ['La curva es medio círculo de diámetro 6. El círculo entero mide 6π.', { c: 1, t: 'círculo entero: 6π' }, '$\\pi \\cdot 6 = 6\\pi$'],
            ['La mitad es 3π: ese es el largo de la curva.', { t: 'curva: 3π' }, '$6\\pi \\div 2 = 3\\pi$'],
            ['El borde mide 30 + 3π. Son clases distintas: se deja así.', { t: 'borde: 30 + 3π' }, '$30 + 3\\pi$'],
          ], 'Recorre el borde: suma los lados rectos de afuera y la parte curva, sin la línea interna.'),
        casillas('Un tapete: rectángulo de **8** de largo y **3** de ancho, con medio círculo pegado al lado de **8**. Completa.',
          [[T('lados rectos de afuera'), '14'], [T('la curva'), '4π'], [T('borde'), '14 + 4π']], ['14', '4π', '14 + 4π', '22', '8π', '22 + 8π'],
          'El lado donde se apoya el medio círculo queda adentro. La curva es media vuelta.', '3 + 8 + 3 = 14 y 8π ÷ 2 = 4π.')],
      ['Paso a paso: el hueco cuadrado',
        mira('A una tabla de **11 por 9** se le abre un hueco **cuadrado** y deben quedar **50** cuadritos. ¿Qué **lado** tiene?',
          tabla, { q: 0, l: 3, n: 0, et: '?' }, 192, [
            ['La tabla completa tiene 11 por 9 cuadritos: 99.', { n: 1 }, '$11 \\cdot 9 = 99$'],
            ['Después del corte solo deben quedar 50.', { q: 1, n: 2 }],
            ['Lo que se quita es la diferencia: 99 menos 50, o sea 49.', { l: 5, n: 3 }, '$99 - 50 = 49$'],
            ['El hueco es un cuadrado: su área es lado por lado.', {}],
            ['Siete por siete es 49: el lado del hueco mide 7.', { l: 7, n: 4, et: '49' }, '$7 \\cdot 7 = 49$'],
            ['Comprueba: 99 menos 49 son 50.', {}, '$99 - 49 = 50$'],
          ], 'Hueco = total menos lo que queda; su lado es la raíz de esa área.'),
        xpHaz('dibujo', 'A una lámina de **12 por 10** se le abre un hueco cuadrado. Ajústalo hasta que queden **84** cuadritos.',
          { dib: (v, K) => K.r(98, 16, 144, 120, 'fa', 2) + rayas(K, 98, 16, 12, 10, 12) + K.r(170 - v.s * 6, 76 - v.s * 6, v.s * 12, v.s * 12, 'ff', 2) + K.t(52, 40, `lado: ${ent(v.s)}`, 'tf') + K.t(170, 154, '12', 's tm') + K.t(254, 80, '10', 's tm'),
            v: { s: 2 }, metas: { s: 6 }, alto: 214, manijas: [{ k: 's', min: 1, max: 9, paso: 1, et: 'lado del hueco' }], pista: 'Resta lo que debe quedar del total y busca un número que por sí mismo dé eso.' },
          '120 − 84 = 36: el lado es 6.')],
      ],
      'Más difícil: radio frente a diámetro': [['Paso a paso: rectángulo y medio círculo',
        mira('Un patio es un rectángulo de **10 por 8 m** con **medio círculo** sobre un lado de 8. ¿Cuál es su **área**?',
          patio, { a: 0, b: 0, c: 0, n: 0 }, 190, [
            ['La figura se parte en dos piezas conocidas.', { b: 1 }],
            ['El rectángulo cubre 10 por 8: 80 metros cuadrados.', { a: 1, n: 1 }, '$10 \\cdot 8 = 80$'],
            ['El lado de 8 es el diámetro del medio círculo: su radio es 4.', { c: 1, n: 2 }, '$8 \\div 2 = 4$'],
            ['El círculo entero ocuparía π por 4 al cuadrado: 16π.', { n: 3 }, '$\\pi \\cdot 4^2 = 16\\pi$'],
            ['Como es medio, se parte en dos: 8π.', { n: 4 }, '$16\\pi \\div 2 = 8\\pi$'],
            ['El área total es 80 + 8π metros cuadrados.', { n: 5 }, '$80 + 8\\pi$'],
          ], 'Parte la figura, halla el radio como la mitad del diámetro y suma las dos áreas.'),
        casillas('Un rectángulo de **15 por 12** lleva medio círculo sobre el lado de **12**. Completa.',
          [[T('radio'), '6'], [T('área del medio círculo'), '18π'], [T('área total'), '180 + 18π']], ['6', '18π', '180 + 18π', '12', '36π', '180 + 36π'],
          'El lado que toca la curva es el diámetro. Calcula el círculo entero y toma la mitad.', 'Radio 6, 36π ÷ 2 = 18π y el total 180 + 18π.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con círculos y figuras compuestas.',
          errores, cuatro([['área = 2πr', 'área = πr²'], ['radio = diámetro', 'radio = diámetro ÷ 2'], ['π · (8 − 6)²', '64π − 36π'], ['medio círculo = πr²', 'la mitad de πr²']]), 226, [
            ['Error 1: usar la fórmula del borde para el área.', { f1: 1 }],
            ['Error 2: meter el diámetro donde va el radio.', { f2: 1 }],
            ['Error 3: restar los radios en un anillo. Se restan las áreas.', { f3: 1 }],
            ['Error 4: olvidar que medio círculo es solo la mitad.', { f4: 1 }],
            ['Con radios 8 y 6, restar radios da 4π; restar áreas da 28π.', { r: '64π − 36π = 28π' }, '$64\\pi - 36\\pi = 28\\pi$'],
            ['Antes de calcular, mira si dieron radio o diámetro y si piden borde o área.', { r: '¿radio?, ¿borde o área?' }],
          ], 'Borde y área tienen fórmulas distintas, y ambas usan el radio con cuidado.'),
        casillas('Un disco tiene **diámetro 18**. Completa.',
          [[T('radio'), '9'], [T('área'), '81π'], [T('borde'), '18π']], ['9', '81π', '18π', '324π', '36π', '27'],
          'Parte el diámetro en dos. El área usa el radio al cuadrado; el borde, dos radios por π.', 'Radio 9, área 81π y borde 18π.')],
      ],
    },
    practica: {
      'Paso a paso: del área al radio': ['radio-area'],
      'Paso a paso: del arco al ángulo': ['arco-justo'],
      'Paso a paso: el borde de una figura mixta': ['borde-mixto'],
      'Paso a paso: el hueco cuadrado': ['marco-hueco'],
      'Paso a paso: el hueco de un anillo': ['anillo-justo'],
      'Paso a paso: rectángulo y medio círculo': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Contar en π, usar el radio, restar áreas y recorrer solo el borde de afuera.',
  });

  // ================================================================================================= 3 · volumen y capacidad
  const dimensiones = (v, K) => {
    let h = K.caja([110, 172], 18, 4, 3, v.c, 'fa');
    h += K.f(v.l, K.t(166, 170, 'largo', 's tg', 'start') + K.t(58, 170, 'ancho', 's tg', 'end'));
    h += K.f(clip(v.c - 1), K.t(184, 118, 'alto', 's tg', 'start'));
    h += K.f(v.t, `<ellipse class="xf fg" cx="276" cy="162" rx="30" ry="9"/>` + K.r(246, 112, 60, 50, 'fg', 0) + `<ellipse class="xf fg" cx="276" cy="112" rx="30" ry="9"/>` + K.t(276, 192, 'cilindro', 's tm'));
    return h + K.t(170, 22, v.s, 'ta') + K.t(170, 46, v.r, '');
  };
  const pilas = (v, K) => {
    const c = ent(v.c);
    return K.caja([140, 182], 14, 6, 4, c, 'fa') + K.t(260, 40, `capas: ${c}`, 'ta') + K.f(v.r, K.t(260, 80, '6 · 4 = 24', '')) + K.f(v.d, K.t(260, 120, '168 ÷ 24 = 7', 'tg')) + K.t(260, 160, `cubitos: ${24 * c}`, 'b');
  };
  const cil = (K, x, y, rx, H, tono) => `<ellipse class="xf ${tono}" cx="${x}" cy="${K.n(y)}" rx="${rx}" ry="12"/>` + K.r(x - rx, y - H, 2 * rx, H, tono, 0) + `<ellipse class="xf ${tono}" cx="${x}" cy="${K.n(y - H)}" rx="${rx}" ry="12"/>`;
  const tarro = (v, K) => cil(K, 90, 160, 50, v.h * 17, 'fa') + K.l(90, 160 - v.h * 17, 140, 160 - v.h * 17, 'lf') + K.t(90, 192, 'radio: 5', 's tf') + K.t(28, 165 - v.h * 8.5, v.et, 'b ta', 'end') +
    columna(K, 254, 48, ['volumen: 150π', 'base: 25π', '150 ÷ 25 = 6', 'altura: 6'], v.n, 32);
  const barquillos = (v, K) => {
    let h = K.p([[24, 40], [94, 40], [59, 160]], 'fg') + K.t(59, 184, 'cono', 's tm');
    h += K.r(124, 40, 70, 120, 'fn', 3) + K.r(124, 160 - v.n * 40, 70, v.n * 40, 'fa', 2) + K.t(159, 184, 'cilindro', 's tm') + K.t(159, 28, '15 cm', 's tm');
    for (let i = 1; i < 3; i++) h += K.l(124, 160 - i * 40, 194, 160 - i * 40, 'lm d');
    return h + columna(K, 268, 56, ['15 ÷ 3 = 5', 'un cono: 5 cm', 'dos: 10 cm'], v.k, 34) + K.f(v.m, K.t(268, 172, 'no es la mitad', 's tf'));
  };
  const piramide = (v, K) => {
    const o = [90, 176], u = 20, I = (x, y, z) => K.iso(o, u, x, y, z), alto = v.h * 16;
    const arriba = q => [q[0], q[1] - alto], c = I(2, 2, 0), P = [c[0], c[1] - alto];
    let h = K.p([I(0, 0, 0), I(4, 0, 0), I(4, 4, 0), I(0, 4, 0)], 'fc') + K.p([I(0, 0, 0), I(4, 0, 0), P], 'fa') + K.p([I(0, 0, 0), I(0, 4, 0), P], 'fg');
    h += K.f(v.p, K.p([I(0, 0, 0), I(4, 0, 0), I(4, 4, 0), I(0, 4, 0)].map(arriba), 'fn d') + [I(0, 0, 0), I(4, 0, 0), I(0, 4, 0)].map(q => K.l(q[0], q[1], q[0], q[1] - alto, 'lm d')).join(''));
    h += K.t(142, 184, '4', 's tm', 'start') + K.t(38, 184, '4', 's tm', 'end') + K.t(174, 150 - alto / 2, v.et, 's tf', 'start');
    return h + columna(K, 270, 48, ['volumen: 32', 'caja: 3 · 32 = 96', '96 ÷ 16 = 6', 'altura: 6'], v.n, 32);
  };
  const carton = (v, K) => {
    const I = (x, y, z) => K.iso([72, 150], 15, x, y, z);
    let h = K.p([I(0, 0, 0), I(6, 0, 0), I(6, 0, 4), I(0, 0, 4)], 'fc') + K.p([I(0, 0, 0), I(0, 3, 0), I(0, 3, 4), I(0, 0, 4)], 'fc') + K.p([I(0, 0, 4), I(6, 0, 4), I(6, 3, 4), I(0, 3, 4)], 'fc');
    h += K.f(v.a, K.p([I(0, 0, 4), I(6, 0, 4), I(6, 3, 4), I(0, 3, 4)], 'fa')) + K.f(v.b, K.p([I(0, 0, 0), I(6, 0, 0), I(6, 0, 4), I(0, 0, 4)], 'fg')) + K.f(v.c, K.p([I(0, 0, 0), I(0, 3, 0), I(0, 3, 4), I(0, 0, 4)], 'ff'));
    h += K.t(122, 152, '6', 's tm', 'start') + K.t(42, 164, '3', 's tm', 'end') + K.t(162, 90, '4', 's tm', 'start');
    return h + columna(K, 262, 44, ['tapa: 6 · 3 = 18', 'frente: 6 · 4 = 24', 'costado: 3 · 4 = 12', 'suma: 54', 'piel: 2 · 54 = 108'], v.n, 30);
  };
  const acuario = (v, K) => {
    let h = K.r(20, 40, 130, 120, 'fc', 3) + K.r(20, 160 - v.k * 24, 130, v.k * 24, 'fa', 2);
    for (let i = 1; i < 5; i++) h += K.l(20, 160 - i * 24, 150, 160 - i * 24, 'lm d');
    h += K.t(85, 180, '80 cm', 's tm') + K.t(158, 105, '60 cm', 's tm', 'start') + K.t(85, 26, 'fondo: 50 cm', 's tm');
    return h + columna(K, 270, 48, ['240 000 cm³', '240 000 ÷ 5', 'un quinto: 48 000', 'dos: 96 000', '96 litros'], v.n, 30);
  };

  // Cuatro sólidos con su nombre, que aparecen de a uno; p marca los que terminan en punta.
  const solidos = (v, K) => {
    const el = (x, y, rx, ry, cls) => `<ellipse class="xf ${cls}" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`;
    let h = K.f(v.a, el(46, 120, 30, 9, 'fa') + K.p([[16, 120], [76, 120], [46, 50]], 'fa') + K.t(46, 152, 'cono', 's'));
    h += K.f(v.b, K.p([[96, 118], [140, 132], [128, 46]], 'fg') + K.p([[140, 132], [160, 108], [128, 46]], 'fa') + K.t(128, 152, 'pirámide', 's'));
    h += K.f(v.c, K.r(186, 62, 44, 66, 'fc', 2) + K.p([[186, 62], [204, 46], [248, 46], [230, 62]], 'fa') + K.p([[230, 62], [248, 46], [248, 112], [230, 128]], 'fg') + K.t(216, 152, 'prisma', 's'));
    h += K.f(v.d, K.c(298, 92, 30, 'fa') + el(298, 92, 30, 9, 'fn d') + K.t(298, 152, 'esfera', 's'));
    return h + K.f(v.p, K.c(46, 50, 5, 'fk') + K.c(128, 46, 5, 'fk') + K.t(170, 176, 'con punta: cono y pirámide', 's tf'));
  };

  xpDetalla('icf-ma-medida-3', {
    previo: {
      'La tercera parte': [['Antes: sólidos con punta',
        mira('Antes de llenar sólidos, sus nombres: **cono**, **pirámide**, **prisma** y **esfera**.',
          solidos, { a: 0, b: 0, c: 0, d: 0, p: 0 }, 188, [
            ['Un cono tiene base redonda y termina en punta.', { a: 1 }],
            ['Una pirámide tiene base plana y caras que se juntan arriba en punta.', { b: 1 }],
            ['Un prisma tiene dos bases iguales y paredes derechas, como una columna cuadrada.', { c: 1 }],
            ['Una esfera es redonda por todos lados y no tiene caras planas.', { d: 1 }],
            ['Terminan en punta el cono y la pirámide. El prisma y la esfera no.', { p: 1 }],
          ], 'Con punta: cono, de base redonda, y pirámide. Sin punta: prisma, de paredes derechas, y esfera.'),
        xpHaz('fichas', 'Pon el nombre de la forma de cada objeto.', { slots: [{ x: 60, y: 44, w: 100, et: 'un ladrillo' }, { x: 170, y: 44, w: 100, et: 'un balón' }, { x: 280, y: 44, w: 100, et: 'gorro de fiesta' }],
          fichas: ['cono', 'pirámide', 'esfera', 'prisma'], meta: ['prisma', 'esfera', 'cono'], alto: 96, pista: 'Fíjate en cuál termina en punta y cuál es redondo por todos lados.' },
          'Ladrillo: prisma. Balón: esfera. Gorro de fiesta: cono.')],
      ],
    },
    antes: [
      ['Desde cero: largo, ancho y alto',
        mira('Empecemos desde cero. Una hoja es **plana**, pero una caja ocupa **espacio**: tiene tres medidas.',
          dimensiones, { c: 0, l: 0, t: 0, s: 'una figura plana', r: '' }, 200, [
            ['Una superficie plana tiene dos medidas: largo y ancho. Cada lado plano de una caja se llama cara.', { l: 1 }],
            ['Una caja tiene además alto: son tres medidas en direcciones distintas.', { c: 3, s: 'una caja: tres medidas' }],
            ['Se mide en centímetros, cm, o en metros, m. Un metro son 100 cm.', { r: '1 m = 100 cm' }],
            ['El área cuenta cuadritos, en cm². Un 3 arriba, en cm³, habla de cubitos.', { r: 'cm² cuadritos, cm³ cubitos' }],
            ['El 3 pequeño en 5³ se lee «al cubo»: 5 · 5 · 5, que es 125.', { r: '5³ = 5 · 5 · 5 = 125' }, '$5^3 = 125$'],
            ['Y un tarro de tapas redondas y paredes derechas se llama cilindro.', { t: 1, r: '' }],
          ], 'Largo, ancho y alto dan el espacio; «al cubo» multiplica un número tres veces.'),
        casillas('Calcula cada cubo.',
          [['$2^3$', '8'], ['$10^3$', '1 000'], ['$1^3$', '1']], ['8', '1 000', '1', '6', '30', '3'],
          'Al cubo es multiplicar el número tres veces por sí mismo, no por 3.', '2 · 2 · 2 = 8, 10 · 10 · 10 = 1 000 y 1 · 1 · 1 = 1.')],
    ],
    luego: {
      'Por capas': [['Paso a paso: cuántas capas faltan',
        mira('Una caja tiene un fondo de **6 por 4** cubitos y debe llevar **168**. ¿Cuántas **capas** son?',
          pilas, { c: 1, r: 0, d: 0 }, 210, [
            ['La primera capa cubre el fondo.', {}],
            ['Esa capa tiene 6 por 4, o sea 24 cubitos.', { r: 1 }, '$6 \\cdot 4 = 24$'],
            ['Con dos capas hay 48 y con tres, 72. Cada capa suma 24.', { c: 3 }, '$3 \\cdot 24 = 72$'],
            ['En vez de contar de una en una, se pregunta cuántas veces cabe 24 en 168.', { d: 1 }],
            ['168 entre 24 es 7: la caja lleva siete capas.', { c: 7 }, '$168 \\div 24 = 7$'],
            ['Comprueba: 7 capas de 24 son 168.', {}, '$7 \\cdot 24 = 168$'],
          ], 'Capas = volumen pedido dividido entre los cubitos de una capa.'),
        casillas('Una caja tiene fondo de **5 por 5** cubitos y debe llevar **250**. Completa.',
          [[T('cubitos de una capa'), '25'], [T('capas'), '10']], ['25', '10', '5', '20', '275'],
          'Primero cuenta una capa. Después mira cuántas veces cabe en el total.', '5 · 5 = 25 y 250 ÷ 25 = 10.')],
      ['Paso a paso: la altura de un cilindro',
        mira('Un tarro de **radio 5** debe tener un volumen de **150π**. ¿Qué **altura** necesita?',
          tarro, { h: 2, n: 0, et: '?' }, 204, [
            ['En un cilindro, cada capa es un círculo: la base.', { n: 1 }],
            ['La base ocupa π por el radio al cuadrado: 25π.', { n: 2 }, '$\\pi \\cdot 5^2 = 25\\pi$'],
            ['El volumen es esa base repetida a lo alto: base por altura.', {}, '$\\text{base} \\cdot \\text{altura}$'],
            ['Se busca cuántas veces cabe 25 en 150: seis.', { h: 6, n: 3, et: '6' }, '$150 \\div 25 = 6$'],
            ['El tarro debe medir 6 de alto.', { n: 4 }],
            ['No uses 2π por el radio: eso mide el borde, no el área de la base.', {}],
          ], 'Altura = volumen dividido entre el área de la base redonda.'),
        xpHaz('dibujo', 'Un vaso de **radio 4** debe tener **80π** de volumen. Dale su **altura**.',
          { dib: (v, K) => cil(K, 170, 140, 52, v.h * 13, 'fa') + K.t(236, 145, 'radio 4', 's tf', 'start') + K.t(104, 145 - v.h * 6.5, ent(v.h), 'b ta', 'end'),
            v: { h: 1 }, metas: { h: 5 }, alto: 220, manijas: [{ k: 'h', min: 1, max: 9, paso: 1, et: 'altura' }], pista: 'Halla el área de la base redonda y mira cuántas veces cabe.' },
          'La base es 16π y 80 ÷ 16 = 5.')],
      ],
      'La tercera parte': [['Paso a paso: el agua de dos conos',
        mira('Un **cono** es como un barquillo: base redonda y una punta. Vaciemos **dos** conos en un cilindro de **15 cm** de alto.',
          barquillos, { n: 0, k: 0, m: 0 }, 194, [
            ['El cono y el cilindro tienen la misma base y la misma altura.', {}],
            ['Un cono lleno solo ocupa la tercera parte del cilindro.', { k: 1 }],
            ['Al vaciar uno, el agua sube un tercio de 15: llega a 5 cm.', { n: 1, k: 2 }, '$15 \\div 3 = 5$'],
            ['El segundo cono sube otros 5 cm: ya va en 10 cm.', { n: 2, k: 3 }, '$2 \\cdot 5 = 10$'],
            ['Son dos de las tres partes iguales: dos tercios.', {}, '$\\tfrac{2}{3} \\cdot 15 = 10$'],
            ['Cada cono sube un tercio, no la mitad: en la punta cabe muy poco.', { m: 1 }],
          ], 'Cada cono lleno sube el nivel un tercio de la altura del cilindro de igual base y altura.'),
        xpHaz('dibujo', 'Vacía **un** cono lleno en un cilindro de igual base y altura, **21 cm**. Marca el nivel del agua.',
          { dib: (v, K) => K.p([[70, 20], [140, 20], [105, 125]], 'fg') + K.t(105, 142, 'cono', 's tm') + K.r(200, 20, 70, 105, 'fn', 3) + K.r(200, 125 - v.n * 5, 70, v.n * 5, 'fa', 2) + K.t(235, 142, `${ent(v.n)} cm`, 's ta'),
            v: { n: 0 }, metas: { n: 7 }, alto: 200, manijas: [{ k: 'n', min: 0, max: 21, paso: 1, et: 'nivel del agua' }], pista: 'Piensa qué parte del cilindro llena un solo cono.' },
          '21 ÷ 3 = 7 cm.')],
      ['Paso a paso: la altura de una pirámide',
        mira('Una **pirámide** de base cuadrada de lado **4** debe tener volumen **32**. ¿Qué **altura** necesita?',
          piramide, { h: 3, p: 0, n: 0, et: '?' }, 204, [
            ['Una pirámide tiene una base y caras en triángulo que se juntan arriba.', {}],
            ['Su base es un cuadrado de 4 por 4: área 16. Queremos volumen 32.', { n: 1 }, '$4 \\cdot 4 = 16$'],
            ['La caja de igual base y altura guarda tres pirámides: 96.', { p: 1, n: 2 }, '$3 \\cdot 32 = 96$'],
            ['En la caja, base por altura es 96, y la base es 16.', {}, '$16 \\cdot \\text{alto} = 96$'],
            ['96 entre 16 es 6: ese es el alto.', { h: 6, n: 3, et: '6' }, '$96 \\div 16 = 6$'],
            ['Comprueba: un tercio de 16 por 6 es 32.', { n: 4 }, '$\\tfrac{1}{3} \\cdot 16 \\cdot 6 = 32$'],
          ], 'Triplica el volumen para tener la caja y divide entre el área de la base.'),
        casillas('Una pirámide de base cuadrada de lado **5** tiene volumen **100**. Completa.',
          [[T('área de la base'), '25'], [T('volumen de la caja'), '300'], [T('altura'), '12']], ['25', '300', '12', '4', '20', '100'],
          'La caja guarda tres veces la pirámide. Después reparte entre la base.', '25, 3 · 100 = 300 y 300 ÷ 25 = 12.')],
      ],
      'Piel y litros': [['Paso a paso: las caras de una caja',
        mira('Una caja mide **6** de largo, **3** de fondo y **4** de alto. Hallemos cada **cara** y toda la **piel**.',
          carton, { a: 0, b: 0, c: 0, n: 0 }, 190, [
            ['Una caja tiene seis caras, y cada cara es un rectángulo.', {}],
            ['La tapa usa el largo y el fondo: 6 por 3 son 18.', { a: 1, n: 1 }, '$6 \\cdot 3 = 18$'],
            ['El frente usa el largo y el alto: 6 por 4 son 24.', { b: 1, n: 2 }, '$6 \\cdot 4 = 24$'],
            ['El costado usa el fondo y el alto: 3 por 4 son 12.', { c: 1, n: 3 }, '$3 \\cdot 4 = 12$'],
            ['Las tres caras que se ven suman 54.', { n: 4 }, '$18 + 24 + 12 = 54$'],
            ['Cada una tiene su gemela al otro lado: la piel mide 108.', { n: 5 }, '$2 \\cdot 54 = 108$'],
          ], 'La piel de una caja es dos veces la suma de la tapa, el frente y el costado.'),
        casillas('Una caja mide **7** de largo, **2** de fondo y **3** de alto. Completa.',
          [[T('tapa'), '14'], [T('frente'), '21'], [T('costado'), '6'], [T('toda la piel'), '82']], ['14', '21', '6', '82', '41', '42'],
          'Cada cara usa dos medidas distintas. Al final recuerda que cada cara está dos veces.', '14, 21, 6 y 2 · 41 = 82.')],
      ],
      'Más difícil: pasar unidades de volumen': [['Paso a paso: un acuario a medio llenar',
        mira('Un acuario mide **80 cm** de largo, **50** de fondo y **60** de alto. Tiene agua en **dos quintas partes**.',
          acuario, { k: 0, n: 0 }, 196, [
            ['Primero el volumen total: largo por fondo por alto.', { n: 1 }, '$80 \\cdot 50 \\cdot 60 = 240\\,000$'],
            ['Un quinto es una de 5 partes iguales: se divide entre 5.', { n: 2 }],
            ['240 000 entre 5 da 48 000 centímetros cúbicos.', { k: 1, n: 3 }, '$240\\,000 \\div 5 = 48\\,000$'],
            ['Dos quintos son dos de esas partes: 96 000.', { k: 2, n: 4 }, '$2 \\cdot 48\\,000 = 96\\,000$'],
            ['Cada litro son 1 000 cm³: al dividir se quitan tres ceros.', { n: 5 }, '$96\\,000 \\div 1\\,000 = 96$'],
            ['El acuario tiene 96 litros de agua.', {}],
          ], 'Volumen total, la parte llena y de cm³ a litros dividiendo entre 1 000.'),
        casillas('Un tanque de vidrio de **40 por 20 por 30 cm** está lleno hasta la **mitad**. Completa.',
          [[T('volumen total en cm³'), '24 000'], [T('agua en cm³'), '12 000'], [T('agua en litros'), '12']], ['24 000', '12 000', '12', '120', '2 400', '48 000'],
          'Multiplica las tres medidas, toma la mitad y pasa a litros.', '24 000, la mitad 12 000 y 12 litros.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con volúmenes y capacidades.',
          errores, cuatro([['volumen = una cara', 'tres medidas'], ['cono = cilindro', 'cono = un tercio'], ['1 m³ = 100 litros', '1 m³ = 1 000 litros'], ['triple lado: triple', 'triple lado: 27 veces']]), 226, [
            ['Error 1: multiplicar solo dos medidas. Eso es un área.', { f1: 1 }],
            ['Error 2: olvidar el tercio en el cono y en la pirámide.', { f2: 1 }],
            ['Error 3: creer que un metro cúbico son 100 litros. Son 1 000.', { f3: 1 }],
            ['Error 4: creer que el volumen crece igual que los lados.', { f4: 1 }],
            ['Un cubo de lado 10 guarda 1 000; con lado 30 guarda 27 000.', { r: '27 000 ÷ 1 000 = 27' }, '$30^3 = 27\\,000$'],
            ['Antes de responder, mira la unidad pedida: m², m³ o litros.', { r: '¿m², m³ o litros?' }],
          ], 'Tres medidas, el tercio cuando hay punta y mucho cuidado con las unidades.'),
        casillas('Un cubo de lado **5** se agranda a lado **20**. Completa.',
          [[T('volumen de antes'), '125'], [T('volumen nuevo'), '8 000'], [T('veces que creció'), '64']], ['125', '8 000', '64', '4', '400', '15'],
          'Halla los dos volúmenes con las tres medidas y divide el nuevo entre el de antes.', '125, 8 000 y 8 000 ÷ 125 = 64.')],
      ],
    },
    practica: {
      'Paso a paso: cuántas capas faltan': ['capas-caja'],
      'Paso a paso: la altura de un cilindro': ['cilindro-altura'],
      'Paso a paso: el agua de dos conos': ['cono-agua'],
      'Paso a paso: la altura de una pirámide': ['piramide-altura'],
      'Paso a paso: las caras de una caja': ['caras-caja'],
      'Paso a paso: un acuario a medio llenar': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Base por altura, un tercio si hay punta, la piel cara por cara y las unidades siempre revisadas.',
  });
}
;
//#archivo js/explora-det-icf-ma-potencias.js
// Lecciones muy detalladas del mundo «icf-ma-potencias» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien casi no sabe nada: cada palabra y cada signo se explican, antes de cada ejercicio hay un «Paso a paso» y los ejercicios
// van intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios, el gimnasio y la explicación original.
{
  const clip = x => Math.max(0, Math.min(1, x));
  const ent = x => Math.round(x) || 0;
  const M = n => String(n).replace('-', '−');
  const SUP = n => [...String(n)].map(c => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])).join('');
  const mil = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const mira = (texto, dib, v, alto, momentos, idea) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  const T = s => `$\\text{${s}}$`;
  const casillas = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas: filas.map(([tex, r]) => ({ tex, r })), fichas, pista }, idea);
  // Un casillero redondeado con su texto en el centro.
  const caja = (K, x, y, w, h, s, tono = 'fc', cls = '') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls);
  // Renglones de una solución: [rótulo, cuenta, color]; aparecen de a uno (f = cuántos se ven).
  const tablero = filas => (v, K) => {
    let h = K.t(170, 20, v.t, 'ta') + K.r(10, 32, 320, filas.length * 40 + 4, 'fn d', 10);
    filas.forEach(([rot, cuenta, tono], i) => {
      const y = 38 + i * 40;
      h += K.f(clip(v.f - i), caja(K, 16, y, 96, 32, rot, 'fc', 's') + caja(K, 118, y, 206, 32, cuenta, tono || 'fa'));
    });
    return h + K.t(170, filas.length * 40 + 60, v.r, 'tg');
  };
  // Cuatro errores comunes: a la izquierda lo que está mal y a la derecha lo correcto; aparecen de a uno (f1…f4).
  const errores = (v, K) => {
    let h = K.t(87, 18, 'así no', 's tf') + K.t(253, 18, 'así sí', 's to');
    for (let i = 1; i <= 4; i++) {
      const y = 28 + (i - 1) * 42;
      h += K.f(v[`f${i}`], caja(K, 6, y, 160, 32, v[`m${i}`], 'ff', 's') + K.l(26, y + 28, 146, y + 28, 'lf') + caja(K, 174, y, 160, 32, v[`b${i}`], 'fo', 's'));
    }
    return h + K.t(170, 214, v.r || '', 'ta');
  };
  const cuatro = lista => lista.reduce((o, [m, b], i) => ({ ...o, [`m${i + 1}`]: m, [`b${i + 1}`]: b, [`f${i + 1}`]: 0 }), { r: '' });
  // Renglones sueltos en una columna, que aparecen de a uno (n = cuántos se ven).
  const columna = (K, x, y, lineas, n, dy = 28) => lineas.map((s, i) => K.f(clip(n - i), K.t(x, y + i * dy, s, i === lineas.length - 1 ? 'ta' : ''))).join('');

  // ============================================================================================ 1 · cuadrado y raíz cuadrada
  const patio = (v, K) => {
    let h = K.f(v.q, K.r(30, 22, 140, 140, 'fc', 2));
    for (let i = 0; i < 100; i++) h += K.f(v.g, K.r(31 + (i % 10) * 14, 23 + Math.floor(i / 10) * 14, 12, 12, 'fa', 2));
    h += K.f(v.l, K.cota(30, 172, 170, 172, 'lado: 10', 'tg'));
    h += K.f(v.a, K.t(256, 50, '10 filas de 10', 's tm') + K.t(256, 80, 'área: 100', 'b ta'));
    h += K.f(v.p, K.t(256, 116, '10 · 10 = 100', 'b tg'));
    return h + K.f(v.e, K.t(256, 148, '· se lee «por»', 's tm') + K.t(256, 168, '= se lee «da»', 's tm'));
  };
  // El cuadrado de lado 17 partido en 10 y 7.
  const partido = (v, K) => {
    let h = K.r(30, 24, 153, 153, 'fc', 2);
    h += K.f(v.c, K.l(120, 24, 120, 177, 'lg gr') + K.l(30, 114, 183, 114, 'lg gr') + K.t(75, 17, '10', 's tg') + K.t(151, 17, '7', 's tg') + K.t(17, 73, '10', 's tg') + K.t(17, 150, '7', 's tg'));
    h += K.f(v.a, K.r(32, 26, 86, 86, 'fa', 3) + K.t(75, 75, '100', 'b'));
    h += K.f(v.b, K.r(122, 26, 59, 86, 'fg', 3) + K.t(151, 75, '70', 'b') + K.r(32, 116, 86, 59, 'fg', 3) + K.t(75, 151, '70', 'b'));
    h += K.f(v.d, K.r(122, 116, 59, 59, 'ff', 3) + K.t(151, 151, '49', 'b'));
    return h + K.t(262, 50, '17 · 17', 'b ta') + K.f(v.s, K.t(262, 88, '100 + 70', '') + K.t(262, 112, '+ 70 + 49', '') + K.t(262, 150, '= 289', 'B tg'));
  };
  // Una recta de 0 a 30 donde se cuelgan resultados.
  const X30 = n => 20 + n * 10;
  const recta30 = K => {
    let h = K.l(20, 112, 320, 112, 'lm');
    for (let i = 0; i <= 30; i++) h += K.l(X30(i), i % 5 ? 109 : 105, X30(i), i % 5 ? 115 : 119, 'lm') + (i % 5 ? '' : K.t(X30(i), 136, i, 's tm'));
    return h;
  };
  const colgar = (v, K) => {
    const bandera = (n, y, s, f, linea, letra) => K.f(f, K.l(X30(n), y + 6, X30(n), 112, `${linea} d`) + K.t(X30(n), y, s, `s ${letra}`) + K.c(X30(n), 112, 5, 'fA'));
    return recta30(K) + bandera(25, 38, '5² = 25', v.a, 'la', 'ta') + bandera(2, 78, '√4 = 2', v.b, 'lg', 'tg') +
      bandera(17, 58, '√289 = 17', v.c, 'lf', 'tf') + K.f(v.d, K.t(170, 164, 'de izquierda a derecha: 2, 17, 25', 's tm'));
  };
  const signosPor = tablero([['iguales', '3 · 2 = 6', 'fo'], ['distintos', '3 · (−2) = −6', 'ff'], ['distintos', '(−3) · 2 = −6', 'ff'], ['iguales', '(−3) · (−2) = 6', 'fo']]);
  // (−2) repetido n veces; par = las parejas; out = el menos de afuera.
  const factores = (v, K) => {
    const n = Math.max(1, ent(v.n)), out = v.out > 0.5, x0 = 170 - (n * 70 - 12) / 2, dentro = (-2) ** n;
    let h = K.t(170, 28, `${out ? '−' : ''}(−2)${SUP(n)}`, 'B ta');
    for (let i = 0; i < n; i++) h += K.r(x0 + i * 70, 46, 58, 36, i < 2 * Math.floor(n / 2) && v.par > 0.5 ? 'fo' : 'fa', 8) + K.t(x0 + i * 70 + 29, 70, '−2', 'b');
    h += K.f(v.par * (n >= 2 ? 1 : 0), K.l(x0 + 29, 90, x0 + 99, 90, 'lo gr') + K.t(x0 + 64, 108, 'pareja: da +', 's to'));
    h += K.t(170, 134, `adentro: ${M(dentro)}`, '');
    return h + K.f(v.res, K.t(170, 162, `con el menos de afuera: ${M(-dentro)}`, 'tg'));
  };
  // Una regla entre dos enteros, partida en décimas; x = dónde va la bandera.
  const decimas = lo => (v, K) => {
    const X = t => 30 + (t - lo) * 280;
    let h = K.t(170, 20, v.t, 'ta') + K.l(30, 96, 310, 96, 'lm');
    for (let i = 0; i <= 10; i++) h += K.l(X(lo + i / 10), 90, X(lo + i / 10), 102, 'lm') + K.t(X(lo + i / 10), 120, i && i < 10 ? `${lo}.${i}` : lo + i / 10, 's tm');
    h += K.l(X(v.x), 52, X(v.x), 96, 'la') + K.p([[X(v.x), 52], [X(v.x) + 18, 59], [X(v.x), 66]], 'fA');
    return h + K.t(170, 150, v.r, 'tg') + K.t(170, 174, v.s, 's tm');
  };
  // Copias de la terraza de 4 m: k = cuántas se ven.
  const terraza = (v, K) => {
    let h = '';
    for (let i = 0; i < 25; i++) h += K.f(clip(v.k - i), K.r(24 + (i % 5) * 28, 24 + Math.floor(i / 5) * 28, 26, 26, i ? 'fa' : 'fg', 3));
    h += K.f(v.u, K.cota(24, 172, 50, 172, '', 'tg') + K.t(24, 192, '4 m', 's tg', 'start'));
    return h + K.t(250, 40, v.a, '') + K.t(250, 74, v.b, '') + K.t(250, 112, v.c, 'tg') + K.t(250, 150, v.d, 'b ta');
  };
  const cancha = (v, K) => {
    let h = K.r(30, 30, 126, 126, 'fa', 3) + K.t(93, 98, '576 m²', 'b');
    h += K.f(v.l, K.t(93, 22, '24 m', 's tg') + K.t(93, 174, '24 m', 's tg'));
    h += K.f(v.b, K.pl([[30, 30], [156, 30], [156, 156], [30, 156], [30, 30]], 'lg gr'));
    return h + columna(K, 254, 52, ['√576 = 24', '4 · 24 = 96 m', '96 · 5 = 480', '480 mil pesos'], v.n, 32);
  };

  xpDetalla('icf-ma-potencias-1', {
    antes: [
      ['Desde cero: los signos y el cuadrado',
        mira('Empecemos desde cero. Un **cuadrado** tiene cuatro lados iguales y esquinas rectas. Contemos las **baldosas** que lo llenan.',
          patio, { q: 0, g: 0, l: 0, a: 0, p: 0, e: 0 }, 200, [
            ['Esto es un cuadrado: cuatro lados iguales y las esquinas rectas.', { q: 1 }],
            ['Lo llenamos de baldosas iguales. Hay tantas filas como columnas.', { g: 1 }],
            ['El lado es lo que mide una orilla. Aquí caben 10 baldosas en cada orilla.', { l: 1 }],
            ['El área es cuántas baldosas lo cubren: 10 filas de 10 son 100.', { a: 1 }],
            ['En vez de sumar 10 diez veces, se multiplica: 10 · 10 = 100.', { p: 1 }, '$10 \\cdot 10 = 100$'],
            ['El punto se lee «por» y el signo igual se lee «da»: a los dos lados hay lo mismo.', { e: 1 }],
          ], 'El lado mide una orilla; el área cuenta las baldosas: en un cuadrado es lado · lado.'),
        casillas('Calcula cada cuenta.', [['$7 + 7 + 7$', '21'], ['$4 \\cdot 7$', '28'], [T('baldosas con lado 30'), '900']], ['21', '28', '900', '11', '60', '120'],
          'Repetir una suma es multiplicar. En un cuadrado se multiplica el lado por sí mismo.', '7 + 7 + 7 = 21, 4 · 7 = 28 y 30 · 30 = 900.')],
    ],
    previo: {
      'La raíz es el lado': [['Paso a paso: cuadrados grandes',
        mira('¿Cuánto es **17 · 17**? Se puede calcular partiendo el cuadrado en pedazos fáciles.',
          partido, { c: 0, a: 0, b: 0, d: 0, s: 0 }, 190, [
            ['Es un cuadrado de lado 17. De memoria es difícil, así que lo partimos.', {}],
            ['Cada lado se parte en 10 y 7. El cuadrado queda en cuatro pedazos.', { c: 1 }, '$17 = 10 + 7$'],
            ['El pedazo grande mide 10 por 10: tiene 100 cuadritos.', { a: 1 }, '$10 \\cdot 10 = 100$'],
            ['Los dos pedazos alargados miden 10 por 7: 70 cada uno.', { b: 1 }, '$10 \\cdot 7 = 70$'],
            ['El pedazo pequeño mide 7 por 7: son 49.', { d: 1 }, '$7 \\cdot 7 = 49$'],
            ['Se juntan los cuatro: 100 + 70 + 70 + 49 da 289.', { s: 1 }, '$17^2 = 289$'],
          ], 'Un cuadrado grande se calcula partiendo el lado en decenas y unidades y sumando los cuatro pedazos.'),
        casillas('Parte el lado 21 en **20 y 1**. Completa.',
          [['$20 \\cdot 20$', '400'], [T('los dos alargados juntos'), '40'], ['$21^2$', '441']], ['400', '40', '441', '20', '42', '421'],
          'Cada alargado mide 20 por 1. Al final no olvides el cuadrito de 1 por 1.', '400 + 20 + 20 + 1 = 441.')],
      ],
      'El signo y la potencia': [['Antes: multiplicar con signos',
        mira('Un número **negativo** lleva un signo − delante, como una deuda. Veamos qué signo sale al **multiplicar**.',
          signosPor, { f: 0, t: 'signo de un producto', r: '' }, 232, [
            ['Positivo por positivo da positivo: tres veces 2 son 6.', { f: 1 }, '$3 \\cdot 2 = 6$'],
            ['Tres veces una deuda de 2 es una deuda de 6: sale negativo.', { f: 2 }, '$3 \\cdot (-2) = -6$'],
            ['El orden no cambia nada: menos por más también da menos.', { f: 3 }, '$(-3) \\cdot 2 = -6$'],
            ['Menos por menos da más: es lo contrario de una deuda.', { f: 4 }, '$(-3) \\cdot (-2) = 6$'],
            ['Signos iguales dan positivo; signos distintos dan negativo.', { r: 'iguales +, distintos −' }],
          ], 'Al multiplicar, dos signos iguales dan positivo y dos signos distintos dan negativo.'),
        casillas('Calcula cada producto con su signo.',
          [['$(-5) \\cdot 3$', '−15'], ['$(-5) \\cdot (-4)$', '20'], ['$(-1) \\cdot (-9)$', '9']], ['−15', '20', '9', '15', '−20', '−9'],
          'Primero multiplica sin signos; luego mira si los dos signos son iguales o distintos.', '(−5) · 3 = −15, (−5) · (−4) = 20 y (−1) · (−9) = 9.')],
      ],
      'Raíces que no son exactas': [['Antes: números con punto',
        mira('Entre dos números enteros hay más números. Se escriben con un **punto**, como **1.5**.',
          decimas(1), { x: 1, t: 'entre 1 y 2', r: '', s: '' }, 188, [
            ['El espacio entre 1 y 2 se parte en 10 pedazos iguales: son las décimas.', {}],
            ['1.5 se lee «uno punto cinco»: un entero y cinco décimas.', { x: 1.5, r: '1.5: justo en la mitad' }],
            ['1.9 tiene nueve décimas: está muy cerca del 2.', { x: 1.9, r: '1.9: casi 2' }],
            ['Para multiplicar 1.2 · 1.2, primero olvida el punto: 12 · 12 es 144.', { r: 'sin puntos: 12 · 12 = 144', s: '' }, '$12 \\cdot 12 = 144$'],
            ['Cada factor tiene una cifra tras el punto, así que el resultado lleva dos.', { x: 1.44, r: '1.2 · 1.2 = 1.44', s: 'dos cifras tras el punto' }, '$1.2^2 = 1.44$'],
          ], 'Las décimas parten cada unidad en 10; al multiplicar se cuentan las cifras tras el punto de los dos factores.'),
        casillas('Calcula.',
          [['$1.5 \\cdot 1.5$', '2.25'], ['$0.5 \\cdot 0.5$', '0.25'], [T('la mitad del camino de 2 a 3'), '2.5']], ['2.25', '0.25', '2.5', '1.0', '22.5'],
          'Multiplica como si no hubiera punto y al final deja dos cifras detrás de él.', '1.5 · 1.5 = 2.25, 0.5 · 0.5 = 0.25 y la mitad de 2 a 3 es 2.5.')],
      ],
    },
    luego: {
      'La raíz es el lado': [['Paso a paso: buscar el lado probando',
        mira('Un auditorio **cuadrado** tiene **676** sillas. ¿Cuántas van en cada fila? Se prueba y se **ajusta**.',
          tablero([['lado 20', '20 · 20 = 400: corto', 'ff'], ['lado 30', '30 · 30 = 900: se pasa', 'ff'], ['lado 24', '24 · 24 = 576: corto', 'fg'], ['lado 26', '26 · 26 = 676: justo', 'fo']]),
          { f: 0, t: '676 sillas en cuadrado', r: '' }, 232, [
            ['Cuadrado quiere decir igual número de filas que de sillas por fila.', {}],
            ['Empieza con un número fácil: con 20 salen 400 sillas, faltan.', { f: 1 }, '$20^2 = 400$'],
            ['Con 30 salen 900: sobran. El lado está entre 20 y 30.', { f: 2 }, '$30^2 = 900$'],
            ['676 termina en 6, así que el lado termina en 4 o en 6. Probamos 24.', { f: 3 }, '$24^2 = 576$'],
            ['576 se queda corto. El siguiente candidato, 26, da justo 676.', { f: 4 }, '$26^2 = 676$'],
            ['El lado buscado es la raíz cuadrada: la raíz de 676 es 26.', { r: '√676 = 26' }, '$\\sqrt{676} = 26$'],
          ], 'Para hallar un lado: acorta con decenas, mira la última cifra y comprueba multiplicando.'),
        casillas('Un mosaico **cuadrado** tiene **484** piezas. Completa.',
          [['$20^2$', '400'], [T('piezas por lado'), '22']], ['400', '22', '24', '242', '40'],
          'Parte de 20 y sube. La última cifra del área te ayuda a elegir cómo termina el lado.', '22 · 22 = 484: van 22 piezas por lado.')],
      ['Paso a paso: colgar cuentas en la recta',
        mira('Una **recta numérica** es como una regla: cada marca es un número. Primero se **calcula** y luego se cuelga el resultado.',
          colgar, { a: 0, b: 0, c: 0, d: 0 }, 180, [
            ['Los números van en orden y crecen hacia la derecha.', {}],
            ['5² se lee «cinco al cuadrado»: 5 · 5 = 25. Va en la marca 25.', { a: 1 }, '$5^2 = 25$'],
            ['√4 pregunta qué número por sí mismo da 4. Es 2, y va en el 2.', { b: 1 }, '$\\sqrt{4} = 2$'],
            ['√289 es 17, porque 17 · 17 da 289. Se cuelga en el 17.', { c: 1 }, '$\\sqrt{289} = 17$'],
            ['Quedan en orden de menor a mayor: 2, 17 y 25.', { d: 1 }],
          ], 'Calcula cada potencia o raíz antes de colgarla: el dibujo no muestra el valor, tú lo hallas.'),
        xpHaz('dibujo', 'Lleva la bandera **A** al valor de $6^2 - 8$ y la **B** al de $\\sqrt{100} + 2$.',
          { dib: (v, K) => recta30(K) + K.l(X30(v.a), 62, X30(v.a), 112, 'la d') + K.l(X30(v.b), 90, X30(v.b), 112, 'lg d'),
            v: { a: 0, b: 0 }, metas: { a: 28, b: 12 }, alto: 150,
            manijas: [{ k: 'a', min: 0, max: 30, paso: 1, r: 12, rot: () => 'A', en: v => [X30(v.a), 50], de: x => (x - 20) / 10 },
              { k: 'b', min: 0, max: 30, paso: 1, r: 12, rot: () => 'B', en: v => [X30(v.b), 82], de: x => (x - 20) / 10 }],
            pista: 'Calcula primero la potencia o la raíz y después haz la resta o la suma. No multipliques por 2.' },
          '6² − 8 = 36 − 8 = 28 y √100 + 2 = 10 + 2 = 12.')],
      ],
      'El signo y la potencia': [['Paso a paso: exponente y menos',
        mira('El número pequeño de arriba es el **exponente**: cuántas veces se multiplica la **base**. Probemos con la base −2.',
          factores, { n: 3, par: 0, out: 0, res: 0 }, 180, [
            ['En (−2)³ la base es −2 y el exponente 3: el −2 se escribe tres veces.', { n: 3 }],
            ['Con exponente 1 hay un solo factor: queda −2.', { n: 1 }, '$(-2)^1 = -2$'],
            ['Con exponente 2, los dos menos forman pareja y dan positivo: 4.', { n: 2, par: 1 }, '$(-2)^2 = 4$'],
            ['Con 3, un menos queda sin pareja: 4 por −2 da −8.', { n: 3 }, '$(-2)^3 = -8$'],
            ['Un menos afuera del paréntesis actúa al final: cambia el signo de lo que salió.', { out: 1 }],
            ['Como adentro salió −8, con el menos de afuera queda 8.', { res: 1 }, '$-(-2)^3 = 8$'],
          ], 'Primero se resuelve la potencia del paréntesis; el menos de afuera cambia el signo al final.'),
        casillas('Calcula cada potencia. La base ahora es 5.',
          [['$(-5)^3$', '−125'], ['$-(-5)^3$', '125'], ['$(-5)^4$', '625']], ['−125', '125', '625', '−625', '−15', '−20'],
          'Cuenta los menos que quedan sin pareja adentro; el de afuera se aplica de último.', '(−5)³ = −125, −(−5)³ = 125 y (−5)⁴ = 625.')],
      ],
      'Raíces que no son exactas': [['Paso a paso: afinar con décimas',
        mira('¿Cuánto vale **√70**? Primero se encierra entre dos enteros y después se afina con **décimas**.',
          decimas(8), { x: 8, t: '8 · 8 = 64 y 9 · 9 = 81', r: '', s: '' }, 188, [
            ['64 se queda corto y 81 se pasa: la raíz de 70 está entre 8 y 9.', {}],
            ['El signo < se lee «es menor que»: 8 es menor que √70, y √70 que 9.', { r: '< se lee «menor que»' }, '$8 < \\sqrt{70} < 9$'],
            ['Probamos la mitad: 8.5 · 8.5 es 72.25, que se pasa de 70.', { x: 8.5, r: '8.5 · 8.5 = 72.25', s: 'se pasa' }, '$8.5^2 = 72.25$'],
            ['Bajamos a 8.3: su cuadrado es 68.89, que se queda corto.', { x: 8.3, r: '8.3 · 8.3 = 68.89', s: 'corto' }, '$8.3^2 = 68.89$'],
            ['Con 8.4 sale 70.56. Está a 0.56 de 70; el 68.89 estaba a 1.11.', { x: 8.4, r: '8.4 · 8.4 = 70.56', s: 'el más cercano' }, '$8.4^2 = 70.56$'],
            ['Gana 8.4. Se escribe con ≈, que se lee «es casi».', { r: '√70 ≈ 8.4' }, '$\\sqrt{70} \\approx 8.4$'],
          ], 'La mejor décima es aquella cuyo cuadrado queda más cerca del número, por encima o por debajo.'),
        casillas('Estima $\\sqrt{40}$ paso a paso.',
          [[T('entero de abajo'), '6'], [T('entero de arriba'), '7'], [T('mejor décima'), '6.3']], ['6', '7', '6.3', '6.8', '5', '20'],
          'Busca los dos cuadrados exactos que encierran a 40. Después prueba una décima y mira si falta o sobra.', '36 < 40 < 49, y 6.3 · 6.3 = 39.69 es lo más cerca de 40.')],
      ],
      'Si el lado crece': [['Paso a paso: del área al lado nuevo',
        mira('Una terraza cuadrada de **4 m** de lado se agranda hasta tener **25 veces** su área. ¿Cuánto medirá el lado?',
          terraza, { k: 1, u: 1, a: '', b: '', c: '', d: '' }, 200, [
            ['La terraza mide 4 por 4: son 16 metros cuadrados, que se escriben 16 m².', { a: 'área: 16 m²' }, '$4 \\cdot 4 = 16$'],
            ['25 veces su área son 25 terrazas como esa, puestas en cuadrado.', { k: 25, b: '25 copias' }],
            ['Caben 5 copias en cada orilla, porque 5 · 5 = 25.', { c: '√25 = 5' }, '$\\sqrt{25} = 5$'],
            ['El lado se multiplica por 5, no por 25: queda de 20 m.', { d: 'lado: 20 m' }, '$5 \\cdot 4 = 20$'],
            ['Comprueba: 20 · 20 son 400, igual que 25 veces 16.', { a: '20 · 20 = 400', b: '25 · 16 = 400' }, '$20^2 = 25 \\cdot 16$'],
          ], 'Si el área se multiplica por un número, el lado se multiplica por la raíz de ese número.'),
        casillas('Un cuadrado de **3 m** de lado se agranda a **49 veces** su área. Completa.',
          [[T('el lado se multiplica por'), '7'], [T('lado nuevo en metros'), '21']], ['7', '21', '49', '147', '24'],
          '¿Qué número al cuadrado da las veces que creció el área? Con ese número se multiplica el lado.', '√49 = 7 y 7 · 3 = 21 m.')],
      ],
      'Más difícil: dos números con el mismo cuadrado': [['Paso a paso: del área a la malla',
        mira('Una cancha **cuadrada** de **576 m²** se rodea con una vuelta de malla a **5 mil** pesos el metro. ¿Cuánto cuesta?',
          cancha, { l: 0, b: 0, n: 0 }, 190, [
            ['Nos dan el área, la superficie. La malla va por el borde.', {}],
            ['Primero el lado: la raíz de 576. Como 24 · 24 = 576, mide 24 m.', { l: 1, n: 1 }, '$\\sqrt{576} = 24$'],
            ['El borde completo se llama perímetro: son los cuatro lados.', { b: 1, n: 2 }, '$4 \\cdot 24 = 96$'],
            ['Cada metro cuesta 5 mil: 96 metros por 5 son 480 mil.', { n: 3 }, '$96 \\cdot 5 = 480$'],
            ['La respuesta es 480 mil pesos. Ojo: 576 entre 4 no es el lado.', { n: 4 }],
          ], 'Orden: del área al lado con la raíz, del lado al perímetro por 4 y de ahí a lo que pidan.'),
        casillas('Al revés: un marco **cuadrado** usa **100 cm** de listón en su borde. Completa.',
          [[T('un lado en cm'), '25'], [T('área en cm²'), '625']], ['25', '625', '50', '400', '10 000'],
          'El borde son cuatro lados iguales: reparte el listón. Después multiplica el lado por sí mismo.', '100 ÷ 4 = 25 cm y 25 · 25 = 625 cm².')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con cuadrados y raíces. Míralos despacio.',
          errores, cuatro([['40² = 80', '40² = 1 600'], ['√900 = 450', '√900 = 30'], ['−2² = 4', '−2² = −4'], ['borde = lado · lado', 'borde = 4 · lado']]), 226, [
            ['Error 1: multiplicar por 2. El cuadrado multiplica el número por sí mismo.', { f1: 1 }],
            ['Error 2: creer que la raíz es la mitad. Es el lado: 30 · 30 = 900.', { f2: 1 }],
            ['Error 3: sin paréntesis, el cuadrado no toma el menos.', { f3: 1 }, '$-2^2 = -4$'],
            ['Error 4: lado por lado es el área; el borde son cuatro lados.', { f4: 1 }],
            ['En una cuenta larga van primero potencias y raíces; luego sumas y restas.', { r: 'potencias y raíces primero' }],
            ['Por ejemplo, 2² más √900: primero 4 y 30, y después se suman.', { r: '2² + √900 = 4 + 30 = 34' }, '$2^2 + \\sqrt{900} = 34$'],
          ], 'Potencias y raíces antes que sumas y restas; y mira si el menos está dentro de un paréntesis.'),
        casillas('Calcula en orden.',
          [['$10^2 - \\sqrt{9}$', '97'], ['$\\sqrt{25} - 3^2$', '−4']], ['97', '−4', '14', '1', '17', '−1'],
          'Resuelve cada potencia y cada raíz por separado; al final haz la resta en el orden en que está.', '100 − 3 = 97 y 5 − 9 = −4.')],
      ],
    },
    practica: {
      'Paso a paso: buscar el lado probando': ['patio-cuadrado'],
      'Paso a paso: colgar cuentas en la recta': ['recta-muda'],
      'Paso a paso: exponente y menos': ['potencia-signo'],
      'Paso a paso: afinar con décimas': ['raiz-bandera'],
      'Paso a paso: del área al lado nuevo': ['cuadrado-justo'],
      'Paso a paso: del área a la malla': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Cuadrado y raíz van de ida y vuelta; el paréntesis decide el signo y el lado crece con la raíz de las veces.',
  });

  // ================================================================================================== 2 · potencias de diez
  const arranque = (v, K) => {
    let h = '';
    ['7', '70', '700'].forEach((s, i) => {
      h += K.f(v.k - i, caja(K, 22 + i * 112, 26, 72, 36, s, i ? 'fg' : 'fa', 'b'));
      if (i) h += K.f(v.k - i, K.ar(96 + (i - 1) * 112, 44, 132 + (i - 1) * 112, 44, 'lg') + K.t(114 + (i - 1) * 112, 22, '· 10', 's tg'));
    });
    for (let i = 0; i < 3; i++) h += K.f(v.c, caja(K, 62 + i * 64, 86, 48, 34, '10', 'fa', 'b') + (i ? K.t(54 + i * 64, 108, '·', 'b') : ''));
    h += K.f(v.c, K.t(294, 110, '= 10³', 'b ta'));
    h += K.f(v.e, K.t(170, 144, 'base: 10   exponente: 3', 'tg'));
    return h + K.f(v.d, K.t(170, 174, '0.5 es la mitad de 1', ''));
  };
  // Una lista que sube de a un paso: k = cuántos pasos se ven.
  const cadena = (filas, rot) => (v, K) => {
    let h = K.t(170, 18, v.t, 'ta');
    filas.forEach((s, i) => { h += K.f(clip(v.k - i + 1), K.t(104, 48 + i * 30, `${rot} ${i}`, 's tm', 'end') + caja(K, 118, 30 + i * 30, 104, 26, s, i === ent(v.k) ? 'fg' : 'fa')); });
    return h + K.t(170, 38 + filas.length * 30 + 14, v.r, 'tg');
  };
  const paso = (v, K) => {
    let h = K.t(170, 18, 'repartir entre diez', 'ta');
    ['600', '60', '6', '0.6', '0.06'].forEach((s, i) => { h += K.f(clip(v.k - i + 1), caja(K, 118, 30 + i * 30, 104, 26, s, i === ent(v.k) ? 'fg' : 'fa') + (i ? K.t(232, 33 + i * 30, '÷ 10', 's tm', 'start') : '')); });
    return h + K.t(170, 202, v.r, 'tg');
  };
  const redondeo = (v, K) => {
    let h = K.t(90, 20, 'número', 's tm') + K.t(250, 20, 'a una cifra', 's tm');
    [['3 180', '3 000', 30], ['27', '30', 74]].forEach(([a, b, y], i) => {
      h += caja(K, 40, y, 100, 34, a, 'fc', 'b') + K.f(v[`r${i + 1}`], K.ar(148, y + 17, 192, y + 17, 'la') + caja(K, 200, y, 100, 34, b, 'fa', 'b'));
    });
    return h + K.f(v.m, K.t(170, 136, 'cifras: 3 · 3 = 9', '') + K.t(170, 160, 'ceros: 3 + 1 = 4', 'tg')) + K.f(v.s, K.t(170, 190, '9 y cuatro ceros: 90 000', 'b ta'));
  };
  // Cifras quietas y el punto que se corre k lugares (k < 0 a la izquierda).
  const coma = (v, K) => {
    const [e, d = ''] = String(v.n).split('.'), W = 26, x0 = 170, y = 66, k = ent(v.k);
    let h = K.t(170, 22, v.t || '', 'b ta');
    for (let i = -5; i <= 4; i++) {
      const c = i <= 0 ? e[e.length - 1 + i] : d[i - 1], x = x0 + (i - 0.5) * W;
      const cero = c == null && ((i > d.length && i <= k) || (i <= -e.length && i >= k));
      h += K.r(x - 11, y - 18, 22, 30, c != null ? 'fa' : 'fc d', 5);
      if (c != null) h += K.t(x, y + 4, c, 'b'); else if (cero) h += K.t(x, y + 4, '0', 'b tm');
    }
    return h + K.c(x0 + v.k * W, y + 10, 4.6, 'fA') + K.t(170, 108, v.r || '', 'tg');
  };
  // Las cifras en casillas; el punto salta de la posición `de` a la posición p, contando los lugares.
  const lugares = (v, K) => {
    const d = String(v.d), W = 30, x0 = 170 - d.length * W / 2, p = ent(v.p), de = ent(v.de), n = Math.abs(p - de), s = Math.sign(p - de);
    let h = K.t(170, 22, v.t, 'ta');
    [...d].forEach((c, i) => { h += caja(K, x0 + i * W + 2, 46, W - 4, 34, c, c === '0' ? 'fc' : 'fa', 'b'); });
    for (let j = 0; j < n; j++) { const x = x0 + (de + s * (j + 0.5)) * W; h += K.arc(x, 90, 15, 180, 360, 'lg') + K.t(x, 124, j + 1, 's tg'); }
    return h + K.c(x0 + v.p * W, 90, 5, 'fA') + K.t(170, 152, v.r, 'b') + K.t(170, 176, v.s, 's tm');
  };
  const peldanos = (lo, hi, b, tb) => (v, K) => {
    const X = e => 30 + (e - lo) / (hi - lo) * 280, y = 84, k = ent(v.k);
    let h = K.t(170, 20, v.t, 'ta') + K.l(X(lo), y, X(hi), y, 'lm');
    for (let e = lo; e <= hi; e++) h += K.l(X(e), y - 6, X(e), y + 6, 'lm') + K.t(X(e), y + 24, `10${SUP(e)}`, 's tm');
    for (let i = 0; i < k; i++) { const a = X(b + i), z = X(b + i + 1); h += K.arc((a + z) / 2, y, (z - a) / 2, 0, 180, 'la gr') + K.t((a + z) / 2, y - (z - a) / 2 - 6, '×10', 's ta'); }
    return h + K.f(v.u, K.c(X(b), y, 6, 'fg') + K.t(X(b), y + 44, tb, 's tg')) + K.c(X(b + v.k), y, 6, 'fA');
  };
  const tornillos = tablero([['la cuenta', '(8.4 · 10⁷) ÷ (2 · 10⁴)', 'fc'], ['números', '8.4 ÷ 2 = 4.2'], ['potencias', '10⁷ ÷ 10⁴ = 10³', 'fg'], ['juntos', '4.2 · 10³ = 4 200', 'fo']]);

  xpDetalla('icf-ma-potencias-2', {
    antes: [
      ['Desde cero: factores, ceros y el punto',
        mira('Empecemos desde cero. Los números que se **multiplican** se llaman **factores**. El 10 es un factor muy especial.',
          arranque, { k: 0, c: 0, e: 0, d: 0 }, 188, [
            ['Tenemos 7 monedas en una bolsa. Vamos a multiplicar por 10.', { k: 1 }],
            ['7 · 10 son diez bolsas iguales: 70. Se agrega un cero a la derecha.', { k: 2 }, '$7 \\cdot 10 = 70$'],
            ['Otra vez por 10: 70 pasa a 700, con otro cero más.', { k: 3 }, '$70 \\cdot 10 = 700$'],
            ['Cuando un factor se repite, hay una forma corta: 10 · 10 · 10 es 10³.', { c: 1 }, '$10 \\cdot 10 \\cdot 10 = 10^3$'],
            ['El 10 es la base y el 3 pequeño es el exponente: cuenta los factores.', { e: 1 }],
            ['El punto separa lo entero de las partes: 0.5 es media unidad.', { d: 1 }, '$0.5 + 0.5 = 1$'],
          ], 'En un número entero, cada «· 10» agrega un cero; el exponente cuenta cuántas veces se repite el factor.'),
        casillas('Completa.',
          [['$26 \\cdot 10$', '260'], ['$26 \\cdot 10 \\cdot 10$', '2 600'], [T('exponente de 10 · 10 · 10 · 10'), '4']], ['260', '2 600', '4', '36', '40', '3'],
          'Cada 10 que multiplica agrega un cero. El exponente cuenta cuántos dieces hay.', '26 · 10 = 260, 26 · 100 = 2 600 y hay 4 factores.')],
    ],
    previo: {
      'Hacia lo pequeño': [['Antes: dividir entre diez',
        mira('**Dividir entre 10** es repartir en 10 partes iguales. Hace lo contrario de multiplicar por 10.',
          paso, { k: 0, r: '' }, 214, [
            ['Empezamos con 600 y vamos a repartir entre 10 varias veces.', {}],
            ['600 entre 10 son 60: desaparece un cero.', { k: 1 }, '$600 \\div 10 = 60$'],
            ['60 entre 10 son 6. Ya no quedan ceros que quitar.', { k: 2 }, '$60 \\div 10 = 6$'],
            ['6 entre 10 es 0.6: el punto corre a la izquierda. Son seis décimas.', { k: 3, r: '0.6: seis décimas' }, '$6 \\div 10 = 0.6$'],
            ['Una vez más sale 0.06, que son seis centésimas.', { k: 4, r: '0.06: seis centésimas' }, '$0.6 \\div 10 = 0.06$'],
            ['Un exponente negativo es eso en corto: 10⁻¹ quiere decir 1 entre 10.', { r: '10⁻¹ = 1 ÷ 10' }, '$10^{-1} = 0.1$'],
          ], 'Dividir entre 10 corre el punto un lugar a la izquierda; multiplicar por 10, a la derecha.'),
        casillas('Completa.',
          [['$350 \\div 10$', '35'], ['$35 \\div 10$', '3.5'], ['$0.9 \\cdot 100$', '90']], ['35', '3.5', '90', '9', '0.35'],
          'Entre 10, el punto va un lugar a la izquierda; por 100, dos lugares a la derecha.', '350 ÷ 10 = 35, 35 ÷ 10 = 3.5 y 0.9 · 100 = 90.')],
      ],
    },
    luego: {
      'Desde cero: un uno con ceros': [['Paso a paso: la cadena que crece',
        mira('Un video tiene **3** vistas y cada día se multiplican por **10**. ¿En cuántos días llega a **30 000**?',
          cadena(['3', '30', '300', '3 000', '30 000'], 'día'), { k: 0, t: 'vistas del video', r: '' }, 204, [
            ['El día 0 es el comienzo: todavía hay solo 3 vistas.', {}],
            ['Pasa un día: 3 · 10 son 30 vistas.', { k: 1 }, '$3 \\cdot 10 = 30$'],
            ['El día 2 hay 300. Cada día agrega exactamente un cero.', { k: 2 }, '$30 \\cdot 10 = 300$'],
            ['Día 3: 3 000. Día 4: 30 000, que es la meta.', { k: 4 }, '$3\\,000 \\cdot 10 = 30\\,000$'],
            ['Se cuentan los días que pasaron, no los números de la lista: son 4.', { r: '4 días' }],
            ['En corto: 3 multiplicado cuatro veces por 10.', { r: '3 · 10⁴ = 30 000' }, '$3 \\cdot 10^4 = 30\\,000$'],
          ], 'Cuando algo se multiplica por 10 cada vez, los pasos son los ceros nuevos que aparecen.'),
        xpHaz('dibujo', 'Una página tiene **8** visitas y cada semana se multiplican por **10**. Pon las semanas para llegar a **8 000 000**.',
          { dib: (v, K) => K.t(170, 22, 'meta: 8 000 000', 'b tg') + caja(K, 80, 40, 180, 40, `8 · 10${SUP(ent(v.d))}`, 'fa', 'b') + K.t(170, 100, `semanas: ${ent(v.d)}`, 's tm'),
            v: { d: 0 }, metas: { d: 6 }, alto: 164, manijas: [{ k: 'd', min: 0, max: 8, paso: 1, et: 'semanas' }], pista: 'Compara cuántos ceros tiene la meta: cada semana pone uno.' },
          '8 · 10⁶ = 8 000 000: seis semanas.')],
      ],
      'Multiplicar potencias de diez': [['Paso a paso: estimar redondeando',
        mira('**Estimar** es hallar un valor cercano sin hacer la cuenta exacta. Estimemos **3 180 × 27**.',
          redondeo, { r1: 0, r2: 0, m: 0, s: 0 }, 204, [
            ['El signo × también quiere decir «por». Redondear es cambiar por un número cercano y fácil.', {}],
            ['En 3 180 la segunda cifra es 1, menor que 5: la primera se queda en 3.', { r1: 1 }],
            ['En 27 la segunda cifra es 7, de 5 para arriba: la primera sube a 3.', { r2: 1 }],
            ['Se multiplican las primeras cifras y se juntan todos los ceros.', { m: 1 }, '$3\\,000 \\cdot 30$'],
            ['Un 9 seguido de cuatro ceros: la estimación es 90 000.', { s: 1 }, '$3 \\cdot 3 \\cdot 10^{3+1} = 90\\,000$'],
            ['La cuenta exacta da 85 860. El signo ≈, «es casi», sirve para escribirlo.', {}, '$3\\,180 \\cdot 27 \\approx 90\\,000$'],
          ], 'Redondea cada número a una cifra, multiplica esas cifras y junta los ceros de los dos.'),
        casillas('Estima **6 800 × 11** redondeando cada número a una cifra.',
          [[T('6 800 redondeado'), '7 000'], [T('11 redondeado'), '10'], [T('estimación'), '70 000']], ['7 000', '10', '70 000', '6 000', '20', '7 000 000'],
          'Mira la segunda cifra de cada número para saber si la primera sube. Después junta los ceros.', '7 000 · 10 = 70 000.')],
      ],
      'Hacia lo pequeño': [['Paso a paso: por 0.1 y por 0.01',
        mira('Multiplicar por un número como **0.01** achica: el punto se corre a la **izquierda**.',
          coma, { n: '62.8', k: 0, t: '62.8 cm', r: '' }, 124, [
            ['0.1 es una décima y 0.01 es una centésima: partes de una unidad.', {}],
            ['Por 0.1, el punto corre un lugar a la izquierda: sale 6.28.', { k: -1, t: '62.8 · 0.1' }, '$62.8 \\cdot 0.1 = 6.28$'],
            ['Por 0.01 son dos lugares. Un cero adelante completa el número.', { k: -2, t: '62.8 · 0.01' }, '$62.8 \\cdot 0.01 = 0.628$'],
            ['Truco: corre tantos lugares como cifras hay tras el punto de 0.01.', { r: '0.01 tiene 2: corre 2' }],
            ['Sirve para unidades: un centímetro es 0.01 m, así que quedaron metros.', { r: 'eso mismo, en metros' }],
            ['Si faltan cifras se rellena con ceros: 4 · 0.01 da 0.04.', { n: '4', k: -2, t: '4 · 0.01', r: '0.04' }, '$4 \\cdot 0.01 = 0.04$'],
          ], 'Multiplicar por 0.1, 0.01 o 0.001 corre el punto 1, 2 o 3 lugares a la izquierda.'),
        xpHaz('dibujo', 'Corre el punto para calcular $3.6 \\cdot 0.0001$.',
          { dib: (v, K) => coma({ n: '3.6', k: v.k, t: '3.6 · 0.00<tspan>01</tspan>' }, K), v: { k: 0 }, metas: { k: -4 }, alto: 176,
            manijas: [{ k: 'k', min: -5, max: 3, paso: 1, et: '← corre el punto →' }], pista: 'Cuenta las cifras que hay detrás del punto en el segundo número.' },
          'Cuatro cifras tras el punto: corre cuatro lugares y queda 0.00036.')],
      ],
      'Notación científica': [['Paso a paso: contar los lugares',
        mira('Para el **exponente** se cuentan los lugares que salta el punto hasta quedar tras la **primera cifra** que no es cero.',
          lugares, { d: '7140000', de: 7, p: 7, t: '7 140 000', r: '', s: '' }, 190, [
            ['La notación científica pide un número entre 1 y 10: aquí 7.14.', { s: 'el punto está al final' }],
            ['El punto salta desde el final hasta quedar justo después del 7.', { p: 1, s: '' }],
            ['Son seis saltos, así que 7 140 000 es 7.14 por 10 a la 6.', { r: '7.14 · 10⁶', s: 'grande: exponente positivo' }, '$7\\,140\\,000 = 7.14 \\cdot 10^6$'],
            ['Ahora uno pequeño: cero, punto, cuatro ceros y después 47.', { d: '0000047', de: 1, p: 1, t: '0.0000<tspan>47</tspan>', r: '', s: '' }],
            ['El punto salta a la derecha hasta quedar después del 4: cinco saltos.', { p: 6 }],
            ['Como el número es menor que 1, el exponente va negativo.', { r: '4.7 · 10⁻⁵', s: 'pequeño: exponente negativo' }, '$4.7 \\cdot 10^{-5}$'],
          ], 'Los saltos dan el exponente: positivo si el número es 10 o más, negativo si es menor que 1.'),
        xpHaz('dibujo', 'Escribe **92 000 000** en notación científica: mueve el exponente.',
          { dib: (v, K) => K.t(170, 34, '92 000 000', 'B') + K.t(170, 80, `9.2 · 10${SUP(ent(v.e))}`, 'B ta'),
            v: { e: 0 }, metas: { e: 7 }, alto: 160, manijas: [{ k: 'e', min: -9, max: 9, paso: 1, et: 'exponente' }], pista: 'Cuenta cuántas cifras quedan detrás del 9 cuando se escribe el número completo.' },
          'El punto salta 7 lugares: 9.2 · 10⁷.')],
      ],
      'Cuántas veces más': [['Paso a paso: tamaños muy pequeños',
        mira('Un plato pequeño mide unos **0.1 m** y un virus, unos $10^{-7}$ m. ¿Cuántas **veces** más ancho es el plato?',
          peldanos(-8, 0, -7, 'virus'), { k: 0, u: 0, t: 'cada marca es una potencia' }, 150, [
            ['0.1 es una décima de metro: en potencias se escribe 10 a la −1.', { t: 'plato: 10⁻¹ m' }, '$0.1 = 10^{-1}$'],
            ['El virus está en 10 a la −7, mucho más a la izquierda.', { u: 1, t: 'virus: 10⁻⁷ m' }],
            ['Cada salto de una marca a la siguiente multiplica por 10.', { k: 1, t: 'un salto: diez veces' }],
            ['Desde el −7 hasta el −1 hay que dar 6 saltos.', { k: 6, t: '6 saltos' }, '$-1 - (-7) = 6$'],
            ['Seis saltos son 10 a la 6: el plato es un millón de veces más ancho.', { t: '10⁶: un millón de veces' }, '$10^{-1} \\div 10^{-7} = 10^6$'],
          ], 'Pasa los dos tamaños a potencias de diez y cuenta los saltos desde el menor hasta el mayor.'),
        xpHaz('dibujo', 'Una uña mide **0.01 m** de ancho y un puente, **1 000 m** de largo. Salta desde la uña hasta el puente.',
          { dib: (v, K) => peldanos(-3, 5, -2, 'uña')({ k: v.k, u: 1, t: 'puente: 1 000 m' }, K), v: { k: 0 }, metas: { k: 5 }, alto: 200,
            manijas: [{ k: 'k', min: 0, max: 7, paso: 1, et: 'saltos de × 10' }], pista: 'Escribe 1 000 como potencia de diez y busca esa marca.' },
          '1 000 = 10³; de −2 a 3 hay 5 saltos: 100 000 veces.')],
      ],
      'Más difícil: operar en notación científica': [['Paso a paso: dividir y repartir',
        mira('Una fábrica tiene $8.4 \\cdot 10^7$ tornillos y los empaca en cajas de $2 \\cdot 10^4$. ¿Cuántas **cajas** salen?',
          tornillos, { f: 0, t: 'tornillos entre cajas', r: '' }, 232, [
            ['Repartir es dividir: cuántas veces cabe una caja en el total.', { f: 1 }],
            ['Primero los números solos: 8.4 entre 2 da 4.2.', { f: 2 }, '$8.4 \\div 2 = 4.2$'],
            ['Después las potencias: siete dieces arriba y cuatro abajo.', { r: '7 dieces y 4 dieces' }],
            ['Cuatro se cancelan con cuatro y quedan 3 dieces arriba.', { f: 3, r: '7 − 4 = 3' }, '$10^7 \\div 10^4 = 10^3$'],
            ['Se juntan las dos partes: 4.2 por mil son 4 200 cajas.', { f: 4, r: '' }, '$4.2 \\cdot 10^3 = 4\\,200$'],
          ], 'Al dividir: números entre números y, en las potencias de diez, se restan los exponentes.'),
        casillas('Calcula $(9 \\cdot 10^8) \\div (3 \\cdot 10^2)$ por partes.',
          [[T('los números'), '3'], [T('exponente de 10'), '6'], [T('resultado'), '3 000 000']], ['3', '6', '3 000 000', '10', '4', '30 000'],
          'Divide primero los dos números; luego resta los exponentes.', '9 ÷ 3 = 3 y 8 − 2 = 6: son 3 · 10⁶.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con las potencias de diez.',
          errores, cuatro([['10³ = 30', '10³ = 1 000'], ['10² · 10⁵ = 10¹⁰', '10² · 10⁵ = 10⁷'], ['0.06 = 6 · 10²', '0.06 = 6 · 10⁻²'], ['36 · 10⁴ es científica', '3.6 · 10⁵ sí lo es']]), 226, [
            ['Error 1: multiplicar 10 por el exponente. Se multiplican varios dieces.', { f1: 1 }],
            ['Error 2: multiplicar los exponentes. Al juntar dieces, se suman.', { f2: 1 }],
            ['Error 3: olvidar el menos. Un número menor que 1 lleva exponente negativo.', { f3: 1 }],
            ['Error 4: dejar 36 adelante. Debe ir un número entre 1 y 10.', { f4: 1 }],
            ['Al bajar 36 a 3.6 se divide entre 10, y el exponente sube uno.', { r: 'baja el número, sube el exponente' }, '$36 \\cdot 10^4 = 3.6 \\cdot 10^5$'],
          ], 'Cuenta dieces, revisa el signo del exponente y deja adelante un número entre 1 y 10.'),
        casillas('Escribe cada resultado.',
          [['$10^4 \\cdot 10^5$', '10⁹'], ['$10^9 \\div 10^3$', '10⁶'], ['$52 \\cdot 10^2$', '5.2 · 10³']], ['10⁹', '10⁶', '5.2 · 10³', '10²⁰', '10³', '5.2 · 10¹'],
          'Al multiplicar se suman, al dividir se restan. En la última, achica el número y compensa con el exponente.', '4 + 5 = 9, 9 − 3 = 6 y 52 · 10² = 5.2 · 10³.')],
      ],
    },
    practica: {
      'Paso a paso: la cadena que crece': ['crece-factor'],
      'Paso a paso: estimar redondeando': ['estima-diez'],
      'Paso a paso: por 0.1 y por 0.01': ['corre-coma'],
      'Paso a paso: contar los lugares': ['coma-cientifica'],
      'Paso a paso: tamaños muy pequeños': ['saltos-de-diez'],
      'Paso a paso: dividir y repartir': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Los ceros y los saltos del punto dan el exponente: se suman al multiplicar y se restan al dividir.',
  });

  // En una explicación detallada cada dibujo lleva una figura: a la cuenta de la explicación de siempre se le pone su recuadro.
  {
    const L = EXPLORA['icf-ma-potencias-2'], p = L.pasos.find(q => q.tipo === 'muestra' && L.caps[q.cap] === 'Más difícil: operar en notación científica');
    const cuenta = p.en.dib;
    p.en = { ...p.en, dib: (v, K) => K.r(30, 8, 280, 134, 'fn d', 10) + cuenta(v, K) };
  }

  // ================================================================================================= 3 · el plano cartesiano
  const U = 15, PX = x => 170 + x * U, PY = y => 105 - y * U;
  const red = K => {
    let h = '';
    for (let i = -6; i <= 6; i++) h += K.l(PX(i), PY(-6), PX(i), PY(6), i ? 'lr' : 'lm') + K.l(PX(-6), PY(i), PX(6), PY(i), i ? 'lr' : 'lm');
    for (const i of [-4, -2, 2, 4]) h += K.t(PX(i), PY(0) + 13, M(i), 's tm') + K.t(PX(0) - 5, PY(i) + 4, M(i), 's tm', 'end');
    return h + K.t(PX(6) + 5, PY(0) + 4, 'x', 's tm', 'start') + K.t(PX(0) + 9, PY(6) + 9, 'y', 's tm', 'start');
  };
  // Un punto con su rótulo corrido (dx, dy).
  const punto = (K, x, y, s = '', dx = 8, dy = -7, a = 'start', tono = 'fa') => K.c(PX(x), PY(y), 4.5, tono) + (s ? K.t(PX(x) + dx, PY(y) + dy, s, 's ta', a) : '');
  const poli = (K, ps, tono) => K.p(ps.map(([x, y]) => [PX(x), PY(y)]), tono);
  const mapa = (texto, pinta, metas, pista, idea) => xpHaz('dibujo', texto, { dib: (v, K) => red(K) + pinta(K), v: { x: 0, y: 0 }, metas, alto: 210, pista,
    lee: v => `$(${v.x}, ${v.y})$`,
    manijas: [{ k: ['x', 'y'], min: [-6, -6], max: [6, 6], paso: 1, r: 9, en: v => [PX(v.x), PY(v.y)], de: (a, b) => [(a - 170) / U, (105 - b) / U] }] }, idea);

  const conSigno = (v, K) => {
    const X = t => 142 + t * 20, Y = t => 90 - t * 17;
    let h = K.l(X(-6), 56, X(6), 56, 'lm');
    for (let t = -6; t <= 6; t++) h += K.l(X(t), t ? 52 : 46, X(t), t ? 60 : 66, 'lm') + (!t || (t > 0 ? v.d : v.i) > 0.5 ? K.t(X(t), 82, M(t), t ? 's tm' : 's') : '');
    h += K.f(v.m, K.c(X(-4), 56, 6, 'fA') + K.ar(X(0), 36, X(-4), 36, 'lg') + K.t(X(-2), 24, '4 pasos', 's tg'));
    let w = K.l(308, Y(4), 308, Y(-4), 'lm');
    for (let t = -4; t <= 4; t++) w += K.l(304, Y(t), 312, Y(t), 'lm') + (t % 2 ? '' : K.t(298, Y(t) + 4, M(t), 's tm', 'end'));
    return h + K.f(v.v, w) + K.f(v.p, caja(K, 82, 112, 120, 36, '(5, 1)', 'fa', 'b') + K.t(142, 172, 'un par de números', 's tm'));
  };
  const parque = (v, K) => red(K) + K.l(PX(0), PY(0), PX(v.x), PY(0), 'la gr') + K.l(PX(v.x), PY(0), PX(v.x), PY(v.y), 'la gr') + K.c(PX(0), PY(0), 3.5, 'fF') +
    punto(K, v.x, v.y, ent(v.y) === 4 ? '(−5, 4)' : '', 0, -10, 'middle', 'fA') + K.f(v.o, punto(K, 4, -5, '(4, −5)', 8, 10, 'start', 'fg'));
  const desliza = (v, K) => {
    const base = [[1, 3], [3, 3], [1, 5]], ahora = base.map(([x, y]) => [x + v.dx, y + v.dy]);
    return red(K) + poli(K, base, 'fn d') + poli(K, ahora, 'fa') + punto(K, ahora[0][0], ahora[0][1], 'A', -9, 15, 'middle', 'fA');
  };
  const espejo = (v, K) => red(K) + K.f(v.m, K.l(PX(-6), PY(0), PX(6), PY(0), 'lg gr')) + poli(K, [[5, -3], [2, -3], [5, -1]], 'fa') + punto(K, 5, -3, 'A (5, −3)', 8, 13) +
    K.f(v.d, K.l(PX(5), PY(-3), PX(5), PY(0), 'lf gr') + K.t(PX(5) + 9, PY(-1.5) + 4, '3', 's tf', 'start')) +
    K.f(v.r, poli(K, [[5, 3], [2, 3], [5, 1]], 'fg') + K.l(PX(5), PY(0), PX(5), PY(3), 'lf gr') + K.t(PX(5) + 9, PY(1.5) + 4, '3', 's tf', 'start') + punto(K, 5, 3, '(5, 3)', 8, -5, 'start', 'fg'));
  const esquinas = (v, K) => red(K) + K.pl([[4, -3], [4, 2], [-1, 2]].map(([x, y]) => [PX(x), PY(y)]), 'la gr') + punto(K, 4, -3, 'A', 10, 14) + punto(K, 4, 2, 'B', 10, -7) + punto(K, -1, 2, 'C', -10, -7, 'end') +
    K.f(v.b, K.ar(PX(4) + 7, PY(1.7), PX(4) + 7, PY(-2.7), 'lg') + K.t(PX(4) + 16, PY(-1.6), 'bajan 5', 's tg', 'start')) +
    K.f(v.c, K.ar(PX(-1), PY(2), PX(-1), PY(-3), 'lg gr')) + K.f(v.d, punto(K, -1, -3, 'D', -10, 15, 'end', 'fg')) + K.f(v.e, K.l(PX(4), PY(-3), PX(-1), PY(-3), 'lf gr'));
  const paradas = (v, K) => red(K) + punto(K, -2, -4, '(−2, −4)', -8, 4, 'end') + punto(K, -2, 2, '(−2, 2)', -8, -5, 'end') +
    (v.d > 0.1 ? K.l(PX(-2), PY(-4), PX(-2), PY(-4 + v.d), 'lg gr') + K.t(PX(-2) - 12, PY(-2.4), ent(v.d), 'b tg', 'end') : '');
  const terreno = (v, K) => red(K) + poli(K, [[-4, -1], [2, -1], [2, 4], [-4, 4]], 'fa') +
    K.f(v.l, K.l(PX(-4), PY(4), PX(2), PY(4), 'lg gr') + K.t(PX(-3), PY(4) - 7, 'largo: 6', 's tg')) +
    K.f(v.a, K.l(PX(-4), PY(-1), PX(-4), PY(4), 'lf gr') + K.t(PX(-4) - 7, PY(1.5) - 6, 'ancho: 5', 's tf', 'end')) +
    K.f(v.s, K.t(PX(-2), PY(2) + 5, '30', 'B'));

  xpDetalla('icf-ma-potencias-3', {
    antes: [
      ['Desde cero: la recta con signo',
        mira('Empecemos desde cero. En una **recta** cada número tiene su sitio. El **signo** dice hacia qué lado del cero está.',
          conSigno, { d: 0, i: 0, m: 0, v: 0, p: 0 }, 186, [
            ['El cero es el punto de partida: desde ahí se cuentan los pasos.', {}],
            ['A la derecha van los positivos: 1, 2, 3 y así sucesivamente.', { d: 1 }],
            ['A la izquierda van los negativos: llevan un signo menos delante.', { i: 1 }],
            ['El −4 está a cuatro pasos del cero, hacia la izquierda.', { m: 1 }],
            ['En una recta parada, los positivos suben y los negativos bajan.', { v: 1 }],
            ['Un par son dos números entre paréntesis, separados por una coma.', { p: 1 }],
          ], 'El número dice cuántos pasos y el signo hacia dónde: derecha o arriba si es positivo.'),
        xpHaz('dibujo', 'Un submarino se mueve **5 pasos a la izquierda** del cero. Arrastra el punto a su número.',
          { dib: (v, K) => { const X = t => 170 + t * 24; let h = K.l(X(-6), 56, X(6), 56, 'lm'); for (let t = -6; t <= 6; t++) h += K.l(X(t), t ? 50 : 42, X(t), t ? 62 : 70, 'lm') + K.t(X(t), 90, M(t), t ? 's tm' : 's'); return h; },
            v: { x: 0 }, metas: { x: -5 }, alto: 110, manijas: [{ k: 'x', min: -6, max: 6, paso: 1, r: 9, en: v => [170 + v.x * 24, 56], de: x => (x - 170) / 24 }], pista: 'Sal del cero y cuenta los pasos hacia el lado de los negativos.' },
          'Cinco pasos a la izquierda del cero es −5.')],
    ],
    luego: {
      'Desde cero: dos números para un lugar': [['Paso a paso: ubicar con signos',
        mira('Un parque está en **(−5, 4)** en el mapa de un barrio. Cada cuadro es una cuadra. Lleguemos desde el **origen**.',
          parque, { x: 0, y: 0, o: 0 }, 210, [
            ['El origen es el cruce de los dos ejes: el punto (0, 0).', {}, '$(0, 0)$'],
            ['El primer número es la x, −5: cinco cuadras a la izquierda.', { x: -5 }],
            ['El segundo es la y, 4: cuatro cuadras hacia arriba.', { y: 4 }, '$(-5, 4)$'],
            ['El parque quedó arriba y a la izquierda, porque x es negativa e y positiva.', {}],
            ['Cambiando el orden, (4, −5), se llega a un lugar muy distinto.', { o: 1 }, '$(4, -5) \\neq (-5, 4)$'],
          ], 'Sal del origen: primero de lado según la x y después arriba o abajo según la y.'),
        mapa('La piscina del barrio está en $(2, -5)$. Arrastra el punto hasta ella.', () => '', { x: 2, y: -5 },
          'El primer número se camina de lado; el segundo, de alto. Su signo dice hacia dónde.', '2 a la derecha y 5 hacia abajo.')]],
      'Moverse en el plano': [['Paso a paso: deslizar una figura',
        mira('**Trasladar** es deslizar una figura sin girarla. Este triángulo se mueve **4 a la izquierda** y **5 hacia abajo**.',
          desliza, { dx: 0, dy: 0 }, 210, [
            ['Una de sus puntas se llama A y está en (1, 3).', {}, '$A = (1, 3)$'],
            ['Todas las puntas harán el mismo camino. Seguimos solo la punta A.', {}],
            ['Primero de lado: a la x de A se le restan 4 y queda −3.', { dx: -4 }, '$1 - 4 = -3$'],
            ['Después de alto: a la y se le restan 5 y queda −2.', { dy: -5 }, '$3 - 5 = -2$'],
            ['A quedó en (−3, −2). La figura tiene la misma forma y tamaño.', {}, '$(-3, -2)$'],
            ['Ojo: los pasos se cuentan desde donde estaba A, no desde el origen.', {}],
          ], 'En una traslación los pasos se suman o se restan a la x y a la y del punto de partida.'),
        mapa('El triángulo se mueve **6 a la derecha** y **3 hacia arriba**. Arrastra el punto suelto adonde queda **A**.',
          K => poli(K, [[-4, -1], [-2, -1], [-4, 1]], 'fa') + punto(K, -4, -1, 'A', -9, 15, 'middle', 'fA'), { x: 2, y: 2 },
          'Empieza a contar en A, no en el cruce de los ejes. Primero de lado y luego de alto.', '−4 + 6 = 2 y −1 + 3 = 2.')]],
      'Signos y reflejos': [['Paso a paso: el espejo acostado',
        mira('**Reflejar** es copiar una figura al otro lado de una línea, como en un espejo. Aquí el espejo es el **eje x**.',
          espejo, { m: 0, d: 0, r: 0 }, 210, [
            ['El triángulo está debajo del eje x. Su punta A está en (5, −3).', {}],
            ['El espejo será la línea acostada, que es el eje x.', { m: 1 }],
            ['A está 3 cuadros por debajo del espejo.', { d: 1 }],
            ['Su reflejo queda 3 cuadros por encima, justo al frente: en (5, 3).', { r: 1 }, '$(5, -3) \\to (5, 3)$'],
            ['La x no cambió, sigue en 5. La y pasó de −3 a 3.', {}],
            ['Con el eje y de espejo pasa al revés: cambia la x y se queda la y.', {}],
          ], 'En el eje x se conserva la x y cambia el signo de la y; en el eje y, al contrario.'),
        mapa('Arrastra el punto suelto al **reflejo** de **A** en el **eje x**, la línea resaltada.',
          K => K.l(PX(-6), PY(0), PX(6), PY(0), 'lg gr') + punto(K, -5, -2, 'A', -9, 15, 'middle', 'fA'), { x: -5, y: 2 },
          'El reflejo queda al otro lado de la línea resaltada, a la misma distancia y justo al frente.', 'La x sigue en −5 y la y pasa de −2 a 2.')]],
      'Las esquinas de un rectángulo': [['Paso a paso: la cuarta esquina',
        mira('**A, B y C** son tres esquinas seguidas de un rectángulo. Busquemos la cuarta, **D**, copiando un lado.',
          esquinas, { b: 0, c: 0, d: 0, e: 0 }, 210, [
            ['A está en (4, −3), B en (4, 2) y C en (−1, 2).', {}],
            ['De B hasta A se bajan 5 cuadros, sin moverse de lado.', { b: 1 }, '$2 - 5 = -3$'],
            ['El lado de enfrente es igual: desde C también se bajan 5.', { c: 1 }],
            ['Bajando 5 desde (−1, 2) se llega a D, en (−1, −3).', { d: 1 }, '$D = (-1, -3)$'],
            ['Fíjate: D tiene la x de C y la y de A.', {}],
            ['Comprueba: de A a D se caminan 5 de lado, igual que de B a C.', { e: 1 }],
          ], 'Los lados opuestos de un rectángulo son iguales: repite desde C el camino de B a A.'),
        mapa('A, B y C son tres esquinas seguidas. Arrastra el punto a la **cuarta esquina**.',
          K => K.pl([[5, 4], [-2, 4], [-2, 1]].map(([x, y]) => [PX(x), PY(y)]), 'la gr') + punto(K, 5, 4, 'A', 8, -7) + punto(K, -2, 4, 'B', -9, -7, 'end') + punto(K, -2, 1, 'C', -9, 14, 'end'),
          { x: 5, y: 1 }, 'Mira cuánto se camina de B a A y haz ese mismo camino desde C.', 'De B a A se avanza 7 a la derecha; desde C se llega a (5, 1).')]],
      'Distancia en una misma línea': [['Paso a paso: cruzar el cero',
        mira('Dos paradas están en **(−2, −4)** y **(−2, 2)**. ¿Cuántas cuadras hay de una a otra?',
          paradas, { d: 0 }, 210, [
            ['Las dos tienen la misma x, −2: están en una misma línea parada.', {}],
            ['Solo cambia la y: una en −4, abajo, y la otra en 2, arriba.', {}],
            ['Desde −4 hasta el cero hay 4 cuadras.', { d: 4 }, '$4$'],
            ['Del cero hasta el 2 hay 2 cuadras más: en total son 6.', { d: 6 }, '$4 + 2 = 6$'],
            ['La cuenta corta es el mayor menos el menor: 2 − (−4).', {}, '$2 - (-4) = 6$'],
            ['Restar un negativo es sumar. Y una distancia nunca es negativa.', {}],
          ], 'Resta el número menor al mayor; si uno es negativo y el otro positivo, los dos tramos se suman.'),
        xpHaz('dibujo', 'Mide la distancia de $(-6, -3)$ a $(5, -3)$: alarga la cinta.',
          { dib: (v, K) => red(K) + (v.d > 0.1 ? K.l(PX(-6), PY(-3), PX(-6 + v.d), PY(-3), 'lg gr') : '') + punto(K, -6, -3, '(−6, −3)', 0, 19, 'middle'),
            v: { d: 0 }, metas: { d: 11 }, alto: 250, manijas: [{ k: 'd', min: 0, max: 12, paso: 1, et: 'largo de la cinta' }], pista: 'Cuenta desde un punto hasta el cero y suma lo que falta hasta el otro.' },
          '6 hasta el cero y 5 más: 5 − (−6) = 11.')]],
      'Más difícil: por las calles y a mitad de camino': [['Paso a paso: el área de un terreno',
        mira('Un terreno tiene esquinas en **(−4, −1)**, **(2, −1)**, **(2, 4)** y **(−4, 4)**, en metros. ¿Cuál es su área?',
          terreno, { l: 0, a: 0, s: 0 }, 210, [
            ['El área es cuántos cuadritos cubre: en un rectángulo, largo por ancho.', {}],
            ['El largo va de x = −4 a x = 2: son 4 más 2, o sea 6.', { l: 1 }, '$2 - (-4) = 6$'],
            ['El ancho va de y = −1 a y = 4: son 1 más 4, o sea 5.', { a: 1 }, '$4 - (-1) = 5$'],
            ['Se multiplican las dos medidas: 6 por 5 son 30 cuadritos.', { s: 1 }, '$6 \\cdot 5 = 30$'],
            ['Cada cuadrito mide 1 m de lado, así que son 30 metros cuadrados.', {}, '$30 \\text{ m}^2$'],
            ['Quien resta sin signos, 4 − 2, saca 2 y mide un lado equivocado.', {}],
          ], 'Halla cada lado restando las x o las y con su signo y después multiplica largo por ancho.'),
        casillas('Otro terreno: $(-1, -3)$, $(6, -3)$, $(6, 5)$ y $(-1, 5)$, en metros. Completa.',
          [[T('largo'), '7'], [T('ancho'), '8'], [T('área en m²'), '56']], ['7', '8', '56', '5', '2', '15'],
          'Para el largo mira las x; para el ancho, las y. Si un lado cruza el cero, suma los dos tramos.', '6 − (−1) = 7, 5 − (−3) = 8 y 7 · 8 = 56.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes en el plano.',
          errores, cuatro([['(5, 1): 5 hacia arriba', '(5, 1): 5 de lado'], ['de −3 a 2 hay 1', 'de −3 a 2 hay 5'], ['mover desde (0, 0)', 'mover desde el punto'], ['espejo x: cambia x', 'espejo x: cambia y']]), 226, [
            ['Error 1: leer el primer número como altura. El primero va de lado.', { f1: 1 }],
            ['Error 2: restar sin signos. Entre −3 y 2 se suman los dos tramos.', { f2: 1 }],
            ['Error 3: contar una traslación desde el origen. Se cuenta desde el punto.', { f3: 1 }],
            ['Error 4: en el espejo del eje x, la x se queda y cambia la y.', { f4: 1 }],
            ['Antes de responder, haz la caminata con el dedo: de lado y luego de alto.', { r: 'primero x, después y' }],
          ], 'Primero x y después y; los pasos se cuentan desde el punto y con su signo.'),
        casillas('Completa.',
          [[T('distancia de x = −5 a x = 1'), '6'], [T('reflejo de (6, 1) en el eje x'), '(6, −1)'], [T('(1, 1) sube 3'), '(1, 4)']], ['6', '(6, −1)', '(1, 4)', '4', '(−6, 1)', '(4, 1)'],
          'Suma los dos tramos si cruzas el cero; el eje x cambia la y; subir cambia la y.', '1 − (−5) = 6; el reflejo es (6, −1) y al subir queda (1, 4).')],
      ],
    },
    practica: {
      'Paso a paso: ubicar con signos': ['ubica-punto'],
      'Paso a paso: deslizar una figura': ['traslada-punto'],
      'Paso a paso: el espejo acostado': ['refleja-punto'],
      'Paso a paso: la cuarta esquina': ['cuarto-vertice'],
      'Paso a paso: cruzar el cero': ['mide-tramo'],
      'Paso a paso: el área de un terreno': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Cada punto es un par: x de lado, y de alto. Con eso se mueven, reflejan, miden y encierran figuras.',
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
      'Paso a paso: dónde empieza y dónde termina': ['ajusta-alcance'],
      'Paso a paso: tres años, tres siglos': ['genero-o-cita'],
      'Paso a paso: ordenar años y décadas': ['pasos-del-proceso'],
      'Las épocas de la historia de Colombia': ['linea-vida'],
      'Paso a paso: desmentir una fecha': ['comprueba-apuesta'],
      'Lo dice, se deduce o no está': ['dice-deduce'],
      'La pregunta con EXCEPTO': ['sella-parrafo'],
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
        xpMira('dibujo', 'Un país **limita** con lo que lo toca: con el mar tiene **costa** y con otro país, **frontera**. Veamos uno por uno.', { dib: vecinos, v: { m: 0, k: 0, r: '' }, alto: 222 }, [
          ['Este esquema no tiene escala: solo muestra qué hay a cada lado.', { r: 'esquema sin escala' }],
          ['Al norte está el mar Caribe y al occidente, el océano Pacífico.', { m: 1, r: 'dos mares' }],
          ['Fronteras de tierra: Panamá al noroccidente y Venezuela al oriente.', { k: 2, r: 'dos vecinos' }],
          ['Siguen Brasil al suroriente y Perú al sur.', { k: 4, r: 'cuatro vecinos' }],
          ['Y Ecuador al suroccidente. Por tierra son cinco vecinos en total.', { k: 5, r: 'cinco vecinos por tierra' }],
          ['Los mares no se cuentan como países: allí el país tiene costas.', { r: 'costas y fronteras' }],
          ['Una pregunta con EXCEPTO pide la intrusa: el país que no está en la lista.', { r: 'EXCEPTO: el que no está' }],
        ], 'Dos mares dan las costas; Panamá, Venezuela, Brasil, Perú y Ecuador, las fronteras de tierra.'),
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
      'Paso a paso: medir con la escala': ['ajusta-alcance', 'pinta-tipos'],
      'Cuatro pasos para leer un mapa': ['pasos-del-proceso', 'genero-o-cita'],
      'Paso a paso: costas y fronteras': ['sella-parrafo'],
      'Lo dice, se deduce o no está': ['dice-deduce'],
      'Casi siempre no es siempre': ['todo-o-parte'],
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
      'Paso a paso: del problema al acuerdo': ['pasos-del-proceso'],
      'Paso a paso: quién hace cada norma': ['genero-o-cita'],
      'Paso a paso: desmentir una afirmación': ['comprueba-apuesta'],
      'Paso a paso: razones que sostienen una idea': ['pilares'],
      'Paso a paso: los tres elementos del Estado': ['pinta-tipos'],
      'Lo dice, se deduce o no está': ['dice-deduce'],
      'La pregunta con EXCEPTO': ['sella-parrafo'],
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
      'Paso a paso: ponerle nombre a cada parte': ['og-arma-celula'],
      'Paso a paso: cada tarea con su parte': ['og-quien-hace'],
      'Paso a paso: de animal a vegetal': ['og-convierte'],
      'Paso a paso: qué tan pequeño es': ['og-caben'],
      'Paso a paso: si una parte falla': ['og-apaga'],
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
      'Paso a paso: armar la reacción': ['og-ecuacion'],
      'Paso a paso: el viaje del oxígeno': ['og-camino-o2'],
      'Paso a paso: quién necesita más': ['og-reparte-mito'],
      'Paso a paso: leer el gasto de un corredor': ['og-corredor'],
      'Más difícil: contar moléculas': ['og-mete'],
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
        xpHaz('fichas', 'Si se tapan los estomas de una hoja, pon qué **deja de entrar** y qué **no cambia** por la raíz.', { slots: fila('ya no entra', 'sigue entrando'), fichas: ['CO₂', 'agua', 'glucosa'], meta: ['CO₂', 'agua'], alto: 96, pista: 'Los estomas son poros del aire; la raíz sigue en el suelo.' }, 'Sin estomas abiertos no entra CO₂; el agua sigue por la raíz.')]],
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
        xpHaz('fichas', 'Una zanahoria **guarda** alimento y un tronco **crece** firme. Pon qué molécula forma cada cosa.', { slots: fila('reserva', 'pared'), fichas: ['almidón', 'celulosa', 'oxígeno'], meta: ['almidón', 'celulosa'], alto: 96, pista: 'Una es alimento guardado; la otra, material de construcción.' }, 'La reserva es almidón y las paredes son de celulosa.')],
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
      'Paso a paso: cada entrada por su puerta': ['og-entradas'],
      'Paso a paso: qué células son verdes': ['og-cloroplastos'],
      'Paso a paso: contar burbujas': ['og-lampara'],
      'Paso a paso: las flechas de los gases': ['og-dia-noche'],
      'Más difícil: un ciclo con la respiración': ['og-ciclo'],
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
          ['El fríjol y el pollo, sobre todo proteínas.', { k: 2 }],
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
      'Paso a paso: armar las cadenas': ['og-cadena'],
      'Paso a paso: servir un plato': ['og-plato'],
      'Paso a paso: el viaje de una proteína': ['og-digestion'],
      'Paso a paso: cada enzima, su molécula': ['og-encaja'],
      'Paso a paso: frío, calor y hervor': ['og-temperatura'],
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
      'Paso a paso: medir cuánto obliga': ['md-medidor'],
      'Paso a paso: leer un letrero': ['md-letrero'],
      'Paso a paso: dar el consejo justo': ['md-consejo'],
      'Paso a paso: ¿se puede pasar?': ['md-puertas'],
      'Paso a paso: armar preguntas y negaciones': ['ew-frase'],
      'Paso a paso: escoger la forma': ['llena-hueco'],
      'Paso a paso: lo dice o se deduce': ['dice-deduce'],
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
      'Paso a paso: encender la causa': ['md-interruptor'],
      'Paso a paso: unir las mitades': ['md-mitades'],
      'Paso a paso: escoger el camino': ['md-camino'],
      "Paso a paso: will, might o won't": ['md-seguridad'],
      'Paso a paso: la cadena': ['pasos-del-proceso'],
      'Paso a paso: completar con if': ['llena-hueco'],
      'Paso a paso: lo dice o se deduce': ['dice-deduce'],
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
      'Paso a paso: pasar al frente': ['md-frente'],
      'Paso a paso: tapar a quien actúa': ['md-tapa'],
      'Paso a paso: seguir la fábrica': ['md-fabrica'],
      'Paso a paso: escoger is, was o will be': ['llena-hueco'],
      'Paso a paso: completar un aviso': ['md-aviso'],
      'Paso a paso: activa o pasiva': ['genero-o-cita'],
      'Paso a paso: lo dice o se deduce': ['dice-deduce'],
    },
    cierre: 'Ya pasas oraciones a la pasiva, sigues procesos y sabes quién actúa y cuándo pasa.',
  });
}
