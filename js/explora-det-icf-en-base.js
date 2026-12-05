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
      'Desde cero: las personas': ['en-parejas'],
      'Paso a paso: de nombre a pronombre': ['en-hueco'],
      'Paso a paso: elegir am, is o are': ['en-hueco', 'en-arma'],
      'Paso a paso: cómo es y cómo está': ['en-imagen', 'en-arma'],
      'Paso a paso: de quién es': ['en-arma'],
      'Decir que no': ['en-arma'],
      'Paso a paso: pregunta y respuesta corta': ['en-dialogo'],
      'Paso a paso: encontrar una oración': ['en-lee'],
      'Paso a paso: leer una presentación': ['en-arma'],
      'Errores que quitan puntos': ['en-habla'],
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
      'Paso a paso: las decenas': ['en-parejas'],
      'Paso a paso: armar un número de dos cifras': ['en-arma'],
      'Desde cero: leer el reloj': ['en-imagen'],
      'Paso a paso: past y to': ['en-hueco', 'en-arma'],
      'Desde cero: la semana': ['en-arma'],
      'Paso a paso: ¿día, mes u hora?': ['en-arma'],
      'Paso a paso: elegir on, at, in y from': ['en-hueco'],
      'Paso a paso: la parte del día': ['en-arma'],
      'Paso a paso: cuánto cuesta': ['en-dialogo'],
      'Paso a paso: ¿dónde está la respuesta?': ['en-lee'],
      'Errores que quitan puntos': ['en-habla'],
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
      'Paso a paso: dentro de la casa': ['en-parejas'],
      'Paso a paso: en la calle': ['en-parejas'],
      'Paso a paso: uno o varios': ['en-arma'],
      'Paso a paso: contar lo que hay': ['en-hueco', 'en-arma'],
      'Paso a paso: dónde queda cada cosa': ['en-hueco', 'en-arma'],
      'Paso a paso: completar oraciones de una casa': ['en-arma'],
      'Paso a paso: comprobar dónde está': ['en-dialogo'],
      'Paso a paso: lo dice, se deduce o no aparece': ['en-lee'],
      'Paso a paso: mirar solo el comienzo': ['en-arma'],
      'Errores que quitan puntos': ['en-habla'],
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
      'Desde cero: traer, usar y dejar': ['en-parejas'],
      'Desde cero: el verbo manda': ['en-arma'],
      "Don't: prohibido": ['en-arma'],
      'Paso a paso: ¿hazlo o no lo hagas?': ['en-arma'],
      "Can y can't": ['en-hueco'],
      "Must y mustn't": ['en-arma'],
      'Paso a paso: cuatro clases de frase': ['en-hueco'],
      'Más difícil: letreros sin verbo': ['en-parejas'],
      'Paso a paso: leer un letrero completo': ['en-lee'],
      'Paso a paso: completar una regla': ['en-arma'],
      'Paso a paso: encontrar el permiso': ['en-dialogo'],
      'Errores que quitan puntos': ['en-habla'],
    },
    cierre: "Verbos, órdenes, don't, can, must, letreros con No y cómo leer las reglas de un lugar.",
  });
}
