// Explora · mundo «pu-oracion», La Oración y sus Signos (specs 2026-12-01-vacios-preuda y 2026-12-01-lecciones-detalladas):
// el primer mundo de Comprensión lectora, para quien casi no sabe nada. Cada palabra se explica antes de usarse, cada capítulo
// termina en «tu turno» y los ejercicios van intercalados (`practica`). Escenas: la hoja (el texto) y dibujos propios.
{
  const frase = (texto, paras, momentos, idea, extra = {}) => xpMira('hoja', texto, { paras, ...extra }, momentos, idea);
  const toca = (texto, paras, meta, pista, idea, modo = 'toca') => xpHaz('hoja', texto, { modo, paras, meta, pista }, idea);
  // Un rótulo distinto al margen de cada renglón.
  const margen = (texto, lineas, rotulos, meta, pista, idea) => xpHaz('hoja', texto,
    { modo: 'margen', letras: ['A', 'B', 'C', 'D'].slice(0, lineas.length), paras: lineas.map(t => [t]), rotulos, meta, pista }, idea);
  // Fichas a tres casilleros en fila.
  const tres = (texto, rotulos, fichas, meta, pista, idea) => xpHaz('fichas', texto,
    { alto: 104, fichas, slots: rotulos.map((et, i) => ({ x: 58 + i * 112, y: 44, w: 108, h: 44, et })), meta, pista }, idea);
  const dibujo = (texto, dib, v, alto, momentos, idea) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);

  // ------------------------------------------------------------------------------------------------------------ dibujos
  // Una escena: quién, la flecha de lo que pasa y a quién le llega (dir = −1 la voltea).
  const accion = (v, K) => {
    const L = 62, R = 278, Y = 92, de = v.dir < 0 ? R : L, a = v.dir < 0 ? L : R, s = v.dir < 0 ? -1 : 1;
    const muneco = (x, cls, lin) => K.c(x, Y - 34, 13, cls) + K.l(x, Y - 21, x, Y + 8, lin) + K.l(x - 14, Y - 6, x + 14, Y - 6, lin) + K.l(x, Y + 8, x - 11, Y + 26, lin) + K.l(x, Y + 8, x + 11, Y + 26, lin);
    return K.t(170, 22, v.s) + muneco(L, v.dir < 0 ? 'fg' : 'fa', v.dir < 0 ? 'lg' : 'la') + muneco(R, v.dir < 0 ? 'fa' : 'fg', v.dir < 0 ? 'la' : 'lg')
      + (v.fl > 0.5 ? K.ar(de + 30 * s, Y - 8, a - 30 * s, Y - 8, 'la') : K.l(94, Y - 8, 246, Y - 8, 'lm'))
      + K.t(170, Y - 20, v.vb, 'ta') + K.t(L, 140, v.a) + K.t(R, 140, v.b)
      + (v.q > 0.5 ? K.t(de, 162, 'quién lo hace', 's ta') : '') + (v.r > 0.5 ? K.t(a, 162, 'a quién le pasa', 's tg') : '');
  };
  const esc0 = { s: '', a: '', b: '', vb: '', fl: 0, q: 0, r: 0, dir: 1 };
  // Una persona ante un letrero: se queda quieta o sigue.
  const letrero = (v, K) => {
    const x = 80 + v.anda * 170;
    return K.t(170, 26, v.s, 'b') + K.l(24, 140, 316, 140, 'lm') + K.c(x, 80, 13, 'fa') + K.l(x, 93, x, 117, 'la') + K.l(x, 117, x - 8 - 6 * v.anda, 140, 'la')
      + K.l(x, 117, x + 8 + 6 * v.anda, 140, 'la') + K.l(x, 100, x + 14, 108, 'la')
      + (v.luz > 1.5 ? K.t(170, 162, 'la orden: correr', 's to') : v.luz > 0.5 ? K.t(170, 162, 'la orden: no correr', 's tf') : K.t(170, 162, 'la pausa agrupa las palabras', 's tm'));
  };
  // La semana: cada casilla encendida es un día en que se puede.
  const semana = (v, K) => K.t(170, 28, v.s) + [...'LMXJVSD'].map((d, i) => {
    const x = 12 + i * 46, on = v.on[i] === '1';
    return K.r(x, 52, 40, 54, on ? 'fo' : 'fc', 8) + K.t(x + 20, 76, d) + K.t(x + 20, 98, on ? 'sí' : 'no', on ? 's to' : 's tf');
  }).join('');
  // Una puerta que se abre o se cierra según la regla.
  const puerta = (v, K) => K.t(170, 24, v.s) + K.r(120, 44, 100, 118, 'fn', 4) + K.r(122, 46, 96 - 70 * v.ab, 114, v.ab > 0.5 ? 'fo' : 'ff', 3)
    + K.c(122 + (96 - 70 * v.ab) - 10, 104, 4, 'fa') + K.t(170, 186, v.q, 's ta') + K.t(274, 108, v.ab > 0.5 ? 'abierta' : 'cerrada', v.ab > 0.5 ? 's to' : 's tf');
  // Cinco personas: las encendidas cumplen.
  const cinco = (v, K) => [0, 1, 2, 3, 4].map(i => {
    const x = 50 + i * 60, on = i < Math.round(v.k);
    return K.c(x, 50, 14, on ? 'fo' : 'fc') + K.r(x - 18, 68, 36, 30, on ? 'fo' : 'fc', 12) + K.t(x, 118, on ? '♪' : '–', on ? 'to' : 'tm');
  }).join('') + K.t(170, 144, v.s, 'ta');
  // «Solo» delante de la persona, de la acción o de la cosa.
  const unico = (v, K) => K.t(170, 26, v.s) + [['q', 'Pablo', 'nadie más'], ['a', 'regala', 'nada más hace'], ['c', 'flores', 'nada distinto']].map(([k, t, otro], i) => {
    const x = 12 + i * 110, on = v.f === k;
    return K.r(x, 50, 96, 40, on ? 'fa' : 'fc', 9) + K.t(x + 48, 75, t) + (on ? K.t(x + 48, 116, otro, 's tf') + K.l(x + 8, 130, x + 88, 130, 'lf') : '');
  }).join('');
  // Dos negaciones: cada interruptor voltea el foco.
  const interruptores = (v, K) => {
    const on = (Math.round(v.a) + Math.round(v.b)) % 2 === 0;
    const sw = (x, p, t) => K.r(x, 66, 64, 30, p > 0.5 ? 'ff' : 'fc', 15) + K.c(x + 16 + 32 * p, 81, 11, 'fa') + K.t(x + 32, 118, t, 's tm');
    return K.t(170, 28, v.s) + sw(30, v.a, '1.ª negación') + sw(138, v.b, '2.ª negación') + K.c(280, 78, 22, on ? 'fg' : 'fc') + K.t(280, 84, on ? 'sí' : 'no', on ? 'tg' : 'tf') + K.t(280, 124, 'queda', 's tm');
  };

  // ----------------------------------------------------------------------------------------------- pu-os-1 Quién hace qué
  xpLec('pu-os-1', [
    ['Desde cero: qué es una oración',
      frase('Empecemos desde cero. Leemos **palabras**, y las palabras se juntan en **oraciones**. Mira estas.', [['El gato duerme.'], ['La lluvia golpea el techo.'], ['Sobre la mesa azul']], [
        ['Cada grupo de letras separado por un espacio es una palabra.'],
        ['Una oración es un grupo de palabras que cuenta algo completo.', { luz: [0] }],
        ['«El gato duerme» dice de quién hablamos y qué pasa con él.', { luz: [0], sello: { 0: 'oración' } }],
        ['«La lluvia golpea el techo» es otra oración, con su propia noticia.', { luz: [1], sello: { 1: 'oración' } }],
        ['En cambio, «Sobre la mesa azul» deja la idea en el aire: falta qué pasa.', { luz: [2], sello: { 2: 'incompleto' } }],
        ['Una oración escrita empieza con mayúscula y suele terminar en punto.', { luz: [0, 1] }],
      ], 'Una oración cuenta algo completo: empieza con mayúscula y suele terminar en punto.'),
      dibujo('Dentro de muchas oraciones hay una **escena**: alguien, algo que pasa y, a veces, a quién le pasa.', accion, esc0, 176, [
        ['Mira esta escena: hay un personaje a cada lado.', { s: 'Nico peina al perro.', a: 'Nico', b: 'el perro' }],
        ['La flecha es lo que pasa entre los dos: peinar.', { vb: 'peina', fl: 1 }],
        ['La flecha sale de quien hace la acción: Nico mueve el peine.', { q: 1 }],
        ['Y llega a quien la recibe: el perro, que queda peinado.', { r: 1 }],
        ['En esta lección vas a encontrar esas tres piezas en cualquier oración.', { s: '¿Quién? ¿Qué hace? ¿A quién?' }],
      ], 'En la oración hay una escena: quién, qué hace y a quién le pasa.'),
      toca('Subraya los **dos** grupos de palabras que sí son oraciones completas.', [['Mi tío cocina arroz.'], ['Detrás de la casa vieja'], ['El niño bosteza.'], ['Un martes por la']], [0, 2],
        'Pregunta en cada uno si cuenta algo que pasa. Si te quedas esperando el resto, todavía no es una oración.', 'Oración es lo que ya cuenta algo completo, sea corto o largo.')],

    ['El verbo: lo que pasa',
      frase('La pieza central es el **verbo**: la palabra que dice **lo que pasa**, lo que alguien hace o cómo está.', [['Rita canta en el patio.'], ['El perro corre.'], ['Mi abuela está cansada.']], [
        ['¿Qué hace Rita? Canta. Esa palabra es el verbo.', { luz: [0], nota: { 0: 'verbo: canta' } }],
        ['El perro corre: aquí el verbo es «corre».', { luz: [1], nota: { 1: 'verbo: corre' } }],
        ['No todo verbo es un movimiento: «está» también es un verbo.', { luz: [2], nota: { 2: 'verbo: está' } }],
        ['«Es», «está», «parece» o «tiene» dicen cómo es o cómo se halla alguien.', { luz: [2] }],
        ['Sin verbo no se sabe qué ocurre: «Rita en el patio» se queda corto.', { luz: [0] }],
      ], 'El verbo dice lo que pasa, lo que alguien hace o cómo está.'),
      frase('¿Y si dudas? Hay un truco: **cambia el tiempo** de la oración con «ayer» y «mañana».', [['Hoy Rita canta.'], ['Ayer Rita cantó.'], ['Mañana Rita cantará.']], [
        ['Vamos a mirar la misma oración en tres momentos distintos.'],
        ['Hoy decimos que Rita canta.', { luz: [0] }],
        ['Ayer, en cambio, Rita cantó: esa palabra tuvo que cambiar.', { luz: [1] }],
        ['Mañana Rita cantará: volvió a cambiar la misma palabra.', { luz: [2] }],
        ['«Rita» no cambió ni una letra. Solo cambió el verbo.', { sello: { 0: 'canta', 1: 'cantó', 2: 'cantará' } }],
      ], 'La palabra que cambia al decir «ayer» o «mañana» es el verbo.'),
      toca('Subraya **el verbo** de cada renglón: la palabra que cambiaría si dijeras «ayer».', [['El panadero', 'amasa', 'la harina.'], ['Los pájaros', 'anidan', 'en el alero.'], ['Mi hermana', 'parece', 'dormida.']], [1, 4, 7],
        'Di cada renglón empezando por «ayer» y fíjate cuál de los pedazos se ve obligado a cambiar.', 'Amasa, anidan y parece cambian con el tiempo: son los verbos.')],

    ['Paso a paso: cazar el verbo',
      frase('Cacemos el verbo **muy despacio** en una oración larga, pedazo por pedazo.', [['En la tarde,', 'el abuelo', 'riega', 'las matas', 'de su balcón.']], [
        ['«En la tarde» dice cuándo. Si digo «ayer», eso no cambia por dentro.', { luz: [0], sello: { 0: 'cuándo' } }],
        ['«El abuelo» nombra a una persona. Tampoco cambia con el tiempo.', { luz: [1], sello: { 1: 'persona' } }],
        ['«Riega» sí cambia: ayer regó, mañana regará. ¡Ese es el verbo!', { luz: [2], sello: { 2: 'verbo' } }],
        ['«Las matas» nombra unas cosas: no es una acción.', { luz: [3] }],
        ['«De su balcón» aclara dónde están las matas.', { luz: [4], sello: { 4: 'dónde' } }],
        ['Ojo: «el riego» nombra una cosa; «riega» cuenta lo que alguien hace.', { luz: [2] }],
      ], 'Prueba cada palabra con «ayer»: la que cambia y cuenta lo que pasa es el verbo.'),
      frase('A veces hay **varios verbos** en una sola oración: cada uno cuenta una cosa que pasa.', [['Julián', 'abre', 'la ventana,', 'mira', 'la calle', 'y', 'saluda.']], [
        ['Esta oración cuenta varias cosas seguidas sobre Julián.'],
        ['Primero, Julián abre la ventana.', { luz: [1], sello: { 1: '1' } }],
        ['Después mira la calle: ahí hay otro verbo.', { luz: [3], sello: { 3: '2' } }],
        ['Al final saluda, y ya van tres verbos.', { luz: [6], sello: { 6: '3' } }],
        ['La «y» no es verbo: solo une lo último con lo anterior.', { luz: [5] }],
      ], 'Una oración puede tener varios verbos: uno por cada cosa que pasa.'),
      toca('Subraya los **dos** verbos de esta oración.', [['La profesora', 'escribe', 'una fecha', 'y', 'borra', 'el tablero.']], [1, 4],
        'Busca las palabras que cuentan algo que la profesora hace. Prueba cada pedazo diciendo «ayer».', 'Escribe y borra son las dos cosas que hace.')],

    ['El sujeto: quién lo hace',
      dibujo('Ya tienes el verbo. Ahora pregunta **¿quién?** junto a él. La respuesta se llama **sujeto**.', accion, esc0, 176, [
        ['Miremos «La vecina barre el andén». El verbo es «barre».', { s: 'La vecina barre el andén.', vb: 'barre' }],
        ['Arma la pregunta con el verbo: ¿quién barre?', { a: '¿quién?', q: 1 }],
        ['La respuesta es la vecina: ella es el sujeto.', { a: 'la vecina' }],
        ['La flecha sale de ella, porque ella hace la acción.', { fl: 1 }],
        ['El andén no barre nada: solo recibe la barrida.', { b: 'el andén', r: 1 }],
      ], 'El sujeto responde «¿quién?» o «¿qué?» hace lo que dice el verbo.'),
      frase('El sujeto puede ser una persona, un animal o una **cosa**. Y puede ocupar varias palabras.', [['El viento de agosto', 'levanta', 'las cometas.'], ['La nieta del carpintero', 'pinta', 'un banco.']], [
        ['Primera oración. Verbo «levanta». Preguntemos qué cosa levanta.', { luz: [1] }],
        ['El viento de agosto levanta: una cosa también puede ser sujeto.', { luz: [0], nota: { 0: 'sujeto: 4 palabras' } }],
        ['En la segunda oración preguntamos quién pinta.', { luz: [4] }],
        ['La nieta del carpintero: el sujeto es todo ese grupo de palabras.', { luz: [3], nota: { 1: 'sujeto: la nieta' } }],
        ['El carpintero no pinta: solo sirve para decir de quién es nieta.', { luz: [3] }],
      ], 'El sujeto puede ser largo, y dentro puede haber nombres que no actúan.'),
      toca('En cada oración, subraya **quién hace** la acción.', [['El perro del portero', 'ladra', 'a la moto.'], ['La lluvia', 'moja', 'las sábanas.'], ['Los primos de Rita', 'arman', 'un rompecabezas.']], [0, 3, 6],
        'Haz la pregunta «¿quién?» o «¿qué?» con cada verbo. La respuesta es el grupo completo de palabras.', 'El sujeto es el grupo entero que responde a la pregunta.')],

    ['A quién le pasa',
      dibujo('La tercera pieza es **a qué o a quién le pasa** la acción. Se pregunta «¿qué?» o «¿a quién?».', accion, esc0, 176, [
        ['Miremos «Un niño lanza la pelota». El verbo es «lanza».', { s: 'Un niño lanza la pelota.', vb: 'lanza' }],
        ['¿Quién lanza? Un niño: ese es el sujeto.', { a: 'un niño', q: 1, fl: 1 }],
        ['¿Qué lanza? La pelota: eso recibe la acción.', { b: 'la pelota', r: 1 }],
        ['La flecha va desde el sujeto hasta lo que recibe.'],
        ['Lo que recibe la acción también se llama objeto.', { s: 'pelota = lo que recibe' }],
      ], 'Quién hace, qué hace y qué lo recibe: tres preguntas, tres piezas.'),
      frase('Cuando quien recibe es una **persona** o un animal querido, el español le pone delante la palabra **a**.', [['La enfermera', 'abraza', 'a su hijo.'], ['El niño', 'come', 'una arepa.'], ['Rita', 'llama', 'al médico.']], [
        ['Mira las tres oraciones: en cada una alguien hace algo.'],
        ['El hijo recibe el abrazo, y por eso lleva la «a» delante.', { luz: [2], sello: { 2: 'lleva a' } }],
        ['La arepa es una cosa: la recibe, pero no necesita «a».', { luz: [5] }],
        ['«Al» es la unión de «a» y «el»: Rita llama al médico.', { luz: [8], sello: { 8: 'a + el' } }],
        ['Esa «a» es una señal: quien la lleva no está haciendo la acción.', { luz: [2, 8] }],
      ], 'La «a» (o «al») marca a la persona o animal que recibe la acción.'),
      tres('Arma las tres piezas de «El gato persigue un ovillo».', ['¿quién?', '¿qué hace?', '¿a qué?'], ['un ovillo', 'El gato', 'persigue'], ['El gato', 'persigue', 'un ovillo'],
        'Pregunta quién lo hace, qué hace y qué cosa recibe esa acción.', 'El gato es el sujeto, persigue el verbo y el ovillo lo que recibe.')],

    ['Cuando el orden se voltea',
      dibujo('El español permite **cambiar el orden**: quien recibe puede ir de primero, y ahí muchos se confunden.', accion, esc0, 176, [
        ['En «Marta saluda a Luis», Marta actúa y Luis recibe.', { s: 'Marta saluda a Luis.', a: 'Marta', b: 'Luis', vb: 'saluda', fl: 1, q: 1, r: 1 }],
        ['Ahora volteemos la frase: «A Luis lo saluda Marta».', { s: 'A Luis lo saluda Marta.' }],
        ['La escena no cambió: Marta sigue saludando y Luis recibiendo.'],
        ['La señal está en la «a»: Luis la lleva, así que recibe.', { q: 0 }],
        ['Además aparece «lo», que repite a Luis: otra pista de quien recibe.', { s: 'A Luis ← lo' }],
        ['Al revés diríamos «A Marta la saluda Luis»: ahora actúa Luis.', { s: 'A Marta la saluda Luis.', a: 'Luis', b: 'Marta', q: 1 }],
      ], 'El primero de la frase no siempre actúa: mira quién lleva la «a».'),
      frase('Las palabritas **lo, la, los, las** y **le, les** repiten a quien recibe. Veámoslas.', [['A mi tía', 'la', 'visitan', 'los sobrinos.'], ['Al cartero', 'le', 'ofrecen', 'agua.']], [
        ['«A mi tía» va de primera, pero lleva «a»: ella recibe la visita.', { luz: [0] }],
        ['Ese «la» está en lugar de la tía y confirma que ella recibe.', { luz: [1], sello: { 1: 'la tía' } }],
        ['¿Quiénes visitan? Los sobrinos: van al final y sin «a».', { luz: [3], nota: { 0: 'actúan: los sobrinos' } }],
        ['En la segunda, «le» repite al cartero: a él le ofrecen agua.', { luz: [4, 5] }],
        ['Quien ofrece no se nombra, pero «ofrecen» dice que son varios.', { luz: [6], nota: { 1: 'actúan: ellos' } }],
      ], '«Lo», «la» y «le» repiten a quien recibe; quien actúa va sin «a».'),
      toca('Subraya en cada oración **quién hace** la acción, aunque vaya al final.', [['A los turistas', 'los guía', 'un pescador.'], ['El arreglo del techo', 'lo paga', 'la dueña.'], ['A la bebé', 'la arrulla', 'su papá.']], [2, 5, 8],
        'Descarta lo que lleva «a» delante o lo que se repite con «lo»: quien actúa es el otro grupo.', 'El pescador guía, la dueña paga y el papá arrulla.')],

    ['Paso a paso: la prueba del plural',
      frase('Una prueba segura: el verbo **concuerda** con el sujeto. Si uno habla de varios, el otro también.', [['El niño salta.'], ['Los niños saltan.'], ['A los niños los asusta el trueno.']], [
        ['Plural quiere decir más de uno; singular, uno solo.'],
        ['Con un niño, el verbo dice «salta».', { luz: [0], sello: { 0: 'uno' } }],
        ['Con varios niños, el verbo cambia a «saltan».', { luz: [1], sello: { 1: 'varios' } }],
        ['En la tercera, «asusta» habla de uno solo, aunque hay varios niños.', { luz: [2] }],
        ['Entonces los niños no son el sujeto: quien asusta es el trueno.', { nota: { 2: 'sujeto: el trueno' } }],
        ['Con varios truenos diríamos «a los niños los asustan los truenos».'],
      ], 'El verbo copia el número del sujeto: úsalo para comprobar quién actúa.'),
      frase('Dos frases pueden **contar lo mismo** en otro orden; otras, muy parecidas, cuentan lo contrario.', [['Lola empuja a Tito.'], ['A Tito lo empuja Lola.'], ['A Lola la empuja Tito.'], ['Tito recibe un empujón de Lola.']], [
        ['Partimos de aquí: Lola empuja y Tito recibe el empujón.', { luz: [0] }],
        ['La segunda voltea el orden, pero Tito conserva la «a»: es igual.', { luz: [1], sello: { 1: 'igual' } }],
        ['La tercera pasó la «a» a Lola: ahora ella recibe. Es lo contrario.', { luz: [2], sello: { 2: 'cambia' } }],
        ['«Tito recibe un empujón de Lola» también cuenta lo del principio.', { luz: [3], sello: { 3: 'igual' } }],
        ['Para comparar, pregunta de quién sale la acción y a quién le llega.'],
      ], 'Dos frases dicen lo mismo si la acción sale del mismo y llega al mismo.'),
      toca('Subraya las **dos** frases que cuentan lo mismo que «El mono moja al elefante».', [['Al elefante lo moja el mono.'], ['Al mono lo moja el elefante.'], ['El elefante recibe agua del mono.'], ['El elefante moja al mono.']], [0, 2],
        'En cada frase pregunta de quién sale el agua y a quién le cae; compara con la frase de arriba.', 'En las dos el agua sale del mono y le cae al elefante.')],

    ['El sujeto callado',
      frase('Muchas veces el sujeto **no se escribe**. Se llama sujeto callado, o **tácito**, y aun así existe.', [['Tomás llegó temprano.', 'Dejó la maleta.', 'Pidió un vaso de agua.']], [
        ['La primera oración nombra a Tomás: él llegó.', { luz: [0], sello: { 0: 'Tomás' } }],
        ['La segunda dice «Dejó la maleta» y no repite quién fue.', { luz: [1] }],
        ['No hace falta: seguimos hablando de Tomás.', { luz: [1], sello: { 1: '(Tomás)' } }],
        ['En la tercera pasa lo mismo: quien pidió agua es Tomás.', { luz: [2], sello: { 2: '(Tomás)' } }],
        ['El texto se ahorra el nombre y tú tienes que guardarlo en la cabeza.'],
      ], 'Si el sujeto no está escrito, suele ser el último que se nombró.'),
      frase('El **final del verbo** también ayuda: dice si actúo yo, actúas tú, actuamos o actúan varios.', [['Canto en la ducha.'], ['Cantas muy bien.'], ['Cantamos juntos.'], ['Cantan temprano.']], [
        ['«Canto» solo lo puedo decir yo: el sujeto callado soy yo.', { luz: [0], sello: { 0: 'yo' } }],
        ['«Cantas» le habla a alguien: el sujeto es tú.', { luz: [1], sello: { 1: 'tú' } }],
        ['«Cantamos» termina en -mos: somos nosotros.', { luz: [2], sello: { 2: 'nosotros' } }],
        ['«Cantan» termina en -n: son varios, como ellos o ustedes.', { luz: [3], sello: { 3: 'ellos' } }],
        ['«Canta» o «cantó», en cambio, hablan de uno: él, ella o usted.'],
      ], 'El final del verbo dice quién actúa: -o yo, -s tú, -mos nosotros, -n varios.'),
      margen('Pon al margen quién hace cada acción, aunque no se escriba.', ['Limpiamos el acuario.', 'Escribes con la zurda.', 'Llegaron empapados.'], ['yo', 'ellos', 'nosotros', 'tú'], [2, 3, 1],
        'Mira la última parte de cada verbo y piensa quién podría decir la frase así.', 'Limpiamos: nosotros. Escribes: tú. Llegaron: ellos.')],

    ['Paso a paso: seguir al sujeto callado',
      frase('Cuando hay **varios personajes**, el sujeto callado puede cambiar. Sigámoslo muy despacio.', [['La profesora entró al salón.', 'Traía una caja.', 'Dos alumnos corrieron a ayudarla.', 'Le quitaron la caja de las manos.', 'Ella sonrió.']], [
        ['Empieza la profesora: ella entró al salón.', { luz: [0] }],
        ['En «Traía una caja» no entró nadie nuevo: la trae la profesora.', { luz: [1], sello: { 1: 'la profesora' } }],
        ['Aparecen dos alumnos: ahora ellos son los que corren.', { luz: [2] }],
        ['«Le quitaron» habla de varios: actúan los alumnos.', { luz: [3], sello: { 3: 'los alumnos' } }],
        ['Ese «le» es la profesora: a ella le quitaron la caja.', { luz: [3] }],
        ['«Ella sonrió» regresa a la profesora y la nombra para no confundir.', { luz: [4] }],
      ], 'Cada vez que entra un personaje, revisa de nuevo quién hace cada verbo.'),
      frase('Otra pista: a veces quien actúa se nombra **después**, en la frase siguiente.', [['Llegó sin avisar.', 'El aguacero tumbó dos ramas.'], ['Se sienta en el primer puesto y saluda.', 'Es Camila.']], [
        ['«Llegó sin avisar»: todavía no sabemos quién o qué llegó.', { luz: [0] }],
        ['La frase que sigue lo aclara: fue el aguacero.', { luz: [1], nota: { 0: 'el aguacero' } }],
        ['En el segundo caso alguien se sienta y saluda, sin nombre todavía.', { luz: [2] }],
        ['Al final se revela quién es: Camila.', { luz: [3], nota: { 1: 'Camila' } }],
        ['Si no lo hallas antes, sigue leyendo: el texto suele decirlo pronto.'],
      ], 'El sujeto callado casi siempre está antes; si no, búscalo justo después.'),
      toca('Subraya la oración cuyo sujeto callado es **el cocinero**.', [['El cocinero encendió el horno.', 'Midió la sal con cuidado.'], ['Los meseros doblaban servilletas.', 'Hablaban en voz baja.']], [1],
        'La que buscas no nombra a nadie: mira de quién se hablaba justo antes y si el verbo habla de uno.', '«Midió» sigue hablando del cocinero; «Hablaban», de los meseros.')],

    ['Errores comunes',
      frase('Primer error de casi todos: creer que **lo primero** que se lee es el sujeto.', [['Mañana llega mi primo.'], ['A Sofía le gustan los mangos.'], ['En el parque juegan los niños.']], [
        ['«Mañana» va de primera, pero dice cuándo: quien llega es mi primo.', { luz: [0], nota: { 0: 'sujeto: mi primo' } }],
        ['«A Sofía» lleva «a»: ella no es el sujeto de «gustan».', { luz: [1] }],
        ['Lo que gusta, y son varios, son los mangos: ellos son el sujeto.', { nota: { 1: 'sujeto: los mangos' } }],
        ['«En el parque» dice dónde. Quienes juegan son los niños.', { luz: [2], nota: { 2: 'sujeto: los niños' } }],
        ['El puesto engaña. La pregunta «¿quién?» junto al verbo no engaña.'],
      ], 'El sujeto no se halla por su puesto, sino preguntando junto al verbo.'),
      frase('Segundo error: creer que el sujeto **siempre actúa**. A veces solo está, o le pasa algo.', [['El vaso se rompió.'], ['La sopa está fría.'], ['Llovió toda la noche.']], [
        ['El vaso no quiso romperse, pero de él se habla: es el sujeto.', { luz: [0] }],
        ['La sopa no hace nada, solo está fría. También es sujeto.', { luz: [1] }],
        ['Con «llover», «nevar» o «amanecer» no hay sujeto: nadie llueve.', { luz: [2] }],
        ['Entonces el sujeto es aquello de lo que habla el verbo.'],
        ['Y algunas oraciones sobre el clima se quedan sin ninguno.', { luz: [2], sello: { 2: 'sin sujeto' } }],
      ], 'El sujeto es aquello de lo que habla el verbo, aunque no haga nada.'),
      margen('Pon al margen el **sujeto** de cada oración. No te fíes del orden.', ['Ayer cantó mi abuela.', 'A Pedro le duelen las muelas.', 'En esa casa vive un loro.'], ['un loro', 'mi abuela', 'las muelas', 'Pedro'], [1, 2, 0],
        'Pregunta «¿quién?» o «¿qué?» con cada verbo y descarta lo que lleve «a» delante.', 'Cantó mi abuela, duelen las muelas y vive un loro.')],

    ['Paso a paso: del dibujo a la frase',
      dibujo('Ahora al revés: **mirar una escena** y contarla con una oración bien armada.', accion, esc0, 176, [
        ['Mira el dibujo: dos personajes y una flecha entre ellos.', { s: '¿Qué pasa aquí?', a: 'el niño', b: 'la abuela', vb: '…', fl: 1 }],
        ['Primero decide quién actúa: de él sale la flecha.', { q: 1 }],
        ['Después di la acción con un verbo: aquí, ayudar.', { vb: 'ayuda' }],
        ['Luego nombra a quien la recibe, con «a» si es una persona.', { r: 1, s: 'El niño ayuda a la abuela.' }],
        ['Si la flecha se voltea, cambia la oración: ahora ayuda la abuela.', { dir: -1, s: 'La abuela ayuda al niño.' }],
        ['Con las mismas personas, la «a» decide toda la historia.'],
      ], 'Sujeto, verbo que concuerde y quién recibe: así se cuenta una escena.'),
      frase('Antes de dar por buena tu oración, revisa que **concuerden** el sujeto y el verbo.', [['Los patos cruza el camino.'], ['Los patos cruzan el camino.'], ['Un pato cruza el camino.']], [
        ['La primera suena rara: son varios patos y «cruza» habla de uno.', { luz: [0], sello: { 0: 'mal' } }],
        ['Con «cruzan», el sujeto y el verbo concuerdan.', { luz: [1], sello: { 1: 'bien' } }],
        ['Si es un solo pato, el verbo vuelve a ser «cruza».', { luz: [2], sello: { 2: 'bien' } }],
        ['Una pieza que no concuerda con el verbo no puede ser su sujeto.'],
      ], 'Sujeto en plural pide verbo en plural; sujeto en singular, verbo en singular.'),
      tres('Escena: varias abejas van cargadas de polen. Arma la oración.', ['¿quiénes?', '¿qué hacen?', '¿qué?'], ['lleva', 'polen', 'Las abejas', 'llevan', 'El polen'], ['Las abejas', 'llevan', 'polen'],
        'Las que actúan son varias: escoge el verbo que concuerde con ellas y deja al final lo que cargan.', 'Las abejas llevan polen: plural con plural.')],

    ['Ahora sí, un problema',
      toca('Don Julio y su nieta arreglan una cometa. Subraya las **dos** oraciones donde quien actúa es la nieta.', [['Don Julio buscó el pegante.', 'A la niña le entregó las varillas.', 'Ella cortó el papel.', 'Luego amarró la cola.']], [2, 3],
        'Sigue quién actúa, una por una: «le entregó» tiene dueño, y la última no presenta a nadie nuevo.', 'Quien actúa se sigue oración por oración, aunque no se nombre.')],
  ], 'Para entender una oración: halla el verbo, pregunta quién y a quién, desconfía del orden y sigue al sujeto callado.');

  // -------------------------------------------------------------------------------------- pu-os-2 Dónde termina una idea
  xpLec('pu-os-2', [
    ['Desde cero: ideas y signos',
      frase('Empecemos desde cero. Los textos traen unos **signos** pequeños que dicen cómo leerlos.', [['Sale el sol', '. ', 'Canta el gallo', '.'], ['Compré pan', ', ', 'queso y café.']], [
        ['Los signos de puntuación no se pronuncian: indican dónde pausar.'],
        ['Este punto cierra una idea: «Sale el sol».', { luz: [0, 1] }],
        ['Empieza otra idea, con mayúscula: «Canta el gallo».', { luz: [2, 3] }],
        ['La coma es una pausa más corta, dentro de la misma idea.', { luz: [5] }],
        ['Aquí separa las cosas de una lista: pan, queso y café.', { luz: [4, 5, 6] }],
        ['Saber dónde termina cada idea es la primera llave de un texto largo.'],
      ], 'El punto cierra una idea; la coma hace una pausa pequeña dentro de ella.', { unidos: true }),
      frase('¿Y qué es una **idea**? Algo que se afirma de alguien o de algo, casi siempre con un verbo.', [['El tren frena.'], ['El tren largo y rojo de la tarde'], ['Mi perro ronca.']], [
        ['«El tren frena» afirma algo completo del tren: es una idea.', { luz: [0], sello: { 0: 'idea' } }],
        ['«El tren largo y rojo de la tarde» solo lo describe: falta qué pasa.', { luz: [1], sello: { 1: 'falta' } }],
        ['Describir mucho no basta: hace falta un verbo que diga qué ocurre.', { luz: [1] }],
        ['«Mi perro ronca» es muy corta, pero está completa.', { luz: [2], sello: { 2: 'idea' } }],
        ['El tamaño no dice nada: lo que cuenta es que haya verbo.'],
      ], 'Una idea completa afirma algo: suele tener un quién y un verbo.'),
      toca('Subraya las **dos** que sí son ideas completas, sin importar su tamaño.', [['Hierve el agua.'], ['La olla grande de aluminio con tapa'], ['El gato de mi vecina maúlla.'], ['Debajo del puesto de flores']], [0, 2],
        'Busca en cada una un verbo que diga qué pasa; lo que solo describe o ubica no alcanza.', 'Hierve y maúlla dicen qué pasa: ahí hay idea.')],

    ['El punto cierra la idea',
      frase('Mira qué pasa si **faltan los puntos**: todo se vuelve un chorro difícil de entender.', [['la profe llegó', 'temprano', 'abrió las ventanas', 'el salón olía a humedad']], [
        ['Aquí no hay puntos ni mayúsculas: cuesta saber dónde parar.'],
        ['La primera idea es que la profe llegó temprano.', { luz: [0, 1], sello: { 1: 'punto' } }],
        ['Después viene otra cosa que hizo: abrió las ventanas.', { luz: [2], sello: { 2: 'punto' } }],
        ['Luego se habla de otro asunto: el salón olía a humedad.', { luz: [3], sello: { 3: 'punto' } }],
        ['Son tres ideas, y cada una tiene su verbo.', { luz: [0, 2, 3] }],
        ['Queda así: La profe llegó temprano. Abrió las ventanas. El salón olía a humedad.'],
      ], 'El punto va donde una idea queda completa y empieza otra.'),
      frase('Para cortar bien, lee hasta que la idea quede **completa** y mira qué viene después.', [['El panadero', 'prendió el horno', 'de leña', 'el humo', 'subió', 'al techo']], [
        ['«El panadero», solo, deja en el aire qué hizo: sigue leyendo.', { luz: [0] }],
        ['«El panadero prendió el horno» ya se entiende, pero mira lo siguiente.', { luz: [0, 1] }],
        ['«De leña» todavía describe el horno: no cortes aún.', { luz: [2], sello: { 2: 'sigue' } }],
        ['«El humo» abre otro asunto con su propio verbo: el punto va antes.', { luz: [3] }],
        ['La segunda idea es que el humo subió al techo.', { luz: [3, 4, 5] }],
      ], 'Antes de cortar, mira si la palabra siguiente todavía completa la idea.'),
      toca('Toca la **última palabra** de la primera idea.', [['la', 'niña', 'pintó', 'un', 'sol', 'amarillo', 'su', 'hermano', 'aplaudió']], [5],
        'Lee palabra por palabra y detente donde empieza a hablarse de otra persona: justo antes va el punto.', 'La primera idea termina en «amarillo»: después habla el hermano.')],

    ['Paso a paso: contar ideas',
      frase('Para saber **cuántas acciones** hay en una frase, cuenta los verbos, no las comas.', [['Ana,', 'la menor de la casa,', 'lava', 'los platos.'], ['Ana', 'lava,', 'seca', 'y', 'guarda.']], [
        ['La primera oración tiene dos comas. ¿Cuántas cosas pasan?', { luz: [0, 1] }],
        ['Solo una: Ana lava. Entre las comas hay un dato sobre ella.', { luz: [2], sello: { 2: '1' } }],
        ['La segunda trae menos adornos, pero más acciones.'],
        ['Lava, seca y guarda: tres verbos, tres acciones.', { luz: [5, 6, 8], sello: { 5: '1', 6: '2', 8: '3' } }],
        ['La coma y la «y» separan o unen: no son acciones.', { luz: [7] }],
      ], 'Cuenta verbos para contar acciones; las comas no cuentan nada.'),
      frase('Cuidado con palabras que **parecen** acciones pero nombran cosas, como «la entrada» o «la cena».', [['La entrada del cine', 'abre', 'a las seis.'], ['La cena', 'huele', 'bien.']], [
        ['«La entrada» no es una acción aquí: es la puerta del cine.', { luz: [0] }],
        ['Prueba con «ayer»: «la entrada» no cambia, pero «abre» sí.', { luz: [1], sello: { 1: 'verbo' } }],
        ['En la segunda, «la cena» nombra la comida.', { luz: [3] }],
        ['El verbo es «huele»: eso es lo que pasa.', { luz: [4], sello: { 4: 'verbo' } }],
        ['Cada una de estas oraciones cuenta una sola acción.'],
      ], 'Si no cambia al decir «ayer», no es verbo, aunque suene a acción.'),
      margen('Pon al margen cuántas **acciones** tiene cada oración.', ['Tito corre y grita.', 'El abuelo de Tito, un hombre calmado, espera.', 'La olla pita, tiembla y se apaga.'], ['una', 'dos', 'tres'], [1, 0, 2],
        'Cuenta las palabras que cambiarían al decir «ayer» en cada oración, sin fijarte en las comas.', 'Corre y grita: dos. Espera: una. Pita, tiembla y se apaga: tres.')],

    ['La coma cambia el sentido',
      dibujo('Una sola **coma** puede voltear lo que se entiende. Mira estas dos órdenes.', letrero, { s: '', anda: 0, luz: 0 }, 176, [
        ['La frase «No corra» le pide a la persona que no corra.', { s: 'No corra.', luz: 1 }],
        ['Ahora escribimos las mismas palabras con una coma: «No, corra».', { s: 'No, corra.', luz: 0 }],
        ['La coma separa el «no», que responde algo, y luego manda correr.', { anda: 1, luz: 2 }],
        ['Las palabras son las mismas, pero la orden es la contraria.', { anda: 1, s: 'No, corra.' }],
        ['La pausa de la coma agrupa lo que va junto: por eso importa.', { luz: 0 }],
      ], 'La coma agrupa las palabras: moverla puede cambiar la orden.'),
      frase('Otro oficio: la coma separa **el nombre de quien escucha** cuando le hablamos.', [['Come, Pedro.'], ['Come Pedro.'], ['Ya llegamos, abuela.']], [
        ['«Come, Pedro»: le hablamos a Pedro para que coma.', { luz: [0], sello: { 0: 'le pide' } }],
        ['Sin coma, «Come Pedro» cuenta que Pedro está comiendo.', { luz: [1], sello: { 1: 'cuenta' } }],
        ['«Ya llegamos, abuela»: le contamos a la abuela que llegamos.', { luz: [2] }],
        ['A ese nombre de quien escucha se le llama vocativo.'],
        ['El vocativo no hace la acción: solo recibe el mensaje.', { luz: [2] }],
      ], 'Un nombre separado por coma puede ser la persona a quien se le habla.'),
      toca('Subraya la frase que **le habla** a Marta para pedirle que escuche.', [['Marta escucha.'], ['Escucha, Marta.'], ['Marta, la que escucha, calla.']], [1],
        'Busca la que le pide algo a Marta y separa su nombre con una coma.', '«Escucha, Marta» le habla a ella; las otras cuentan lo que hace.')],

    ['La coma de las listas',
      frase('La coma también separa las cosas de una **lista**. Antes de la última suele ir «y», sin coma.', [['Empacó', 'medias,', 'un cepillo,', 'dos libros', 'y', 'la linterna.']], [
        ['La lista empieza después de la palabra «empacó».', { luz: [0] }],
        ['Cada coma separa una cosa de la que sigue.', { luz: [1, 2] }],
        ['Antes de la última cosa va «y», sin coma.', { luz: [4, 5] }],
        ['Son cuatro cosas empacadas, pero una sola acción.', { sello: { 1: '1', 2: '2', 3: '3', 5: '4' } }],
        ['Si falta una coma, dos cosas se pegan y parecen una sola.', { luz: [2, 3] }],
      ], 'En una lista, la coma separa cada cosa; la acción sigue siendo una.'),
      frase('Compara dos frases casi iguales: las **comas** dicen cuántas cosas distintas se nombran.', [['Trajo arroz con leche y dulce.'], ['Trajo arroz, leche y dulce.']], [
        ['«Arroz con leche» es un solo plato.', { luz: [0] }],
        ['Con el dulce, la primera frase habla de dos cosas.', { nota: { 0: '2 cosas' } }],
        ['La segunda separa el arroz y la leche con una coma.', { luz: [1] }],
        ['Ahora son tres cosas distintas.', { nota: { 1: '3 cosas' } }],
        ['Una coma puede convertir un plato en dos ingredientes.'],
      ], 'Las comas de una lista dicen cuántas cosas se nombran.'),
      margen('Pon al margen **cuántas cosas** compró cada quien.', ['Lía compró pan, huevos y sal.', 'Beto compró jugo de mora con hielo.', 'Pía compró tiza, cinta, hilo y pegante.'], ['una', 'tres', 'cuatro'], [1, 0, 2],
        'Cuenta lo que queda separado por comas o por «y»; «de» y «con» unen dentro de una misma cosa.', 'Tres, una y cuatro: las comas y la «y» separan cosas.')],

    ['El dato añadido',
      frase('A veces, en medio de una frase aparece un **dato añadido** entre dos comas. Se llama **inciso**.', [['El río,', 'que baja de la montaña,', 'amaneció turbio.']], [
        ['La frase habla del río y cuenta cómo amaneció.'],
        ['Entre las dos comas hay un dato extra sobre el río.', { luz: [1], sello: { 1: 'inciso' } }],
        ['Tapemos el dato: «El río amaneció turbio» sigue completo.', { tacha: [1] }],
        ['Eso prueba que era un añadido y no la noticia principal.', { luz: [0, 2] }],
        ['Las dos comas funcionan como paréntesis: abren y cierran el dato.'],
      ], 'Un inciso va entre dos comas: si lo pliegas, la oración sigue en pie.'),
      frase('El inciso también puede ir entre **rayas** o **paréntesis**. La prueba es la misma: quitarlo.', [['Mi hermano —el que estudia música— llegó tarde.'], ['La plaza (recién pintada) abrió el lunes.']], [
        ['Las rayas largas guardan un dato sobre mi hermano.', { luz: [0] }],
        ['Sin ese dato queda: «Mi hermano llegó tarde».', { nota: { 0: 'llegó tarde' } }],
        ['Los paréntesis hacen lo mismo con la plaza.', { luz: [1] }],
        ['Sin ellos queda: «La plaza abrió el lunes».', { nota: { 1: 'abrió el lunes' } }],
        ['Primero entiende lo que queda y después suma el dato.'],
      ], 'Comas, rayas o paréntesis pueden encerrar datos que se pliegan.'),
      toca('**Tacha** el dato añadido de cada oración.', [['El doctor,', 'un hombre alto,', 'llamó a la paciente.'], ['La bicicleta,', 'que era de mi mamá,', 'perdió una llanta.']], [1, 4],
        'Tacha el pedazo que está entre las dos comas y comprueba que lo que queda cuenta quién y qué pasó.', 'Sin el inciso queda el hecho: quién y qué pasó.', 'tacha')],

    ['¿De quién habla el dato?',
      frase('Un inciso casi siempre describe al **grupo que está justo antes** de la primera coma.', [['Vi a la hija', 'del carnicero,', 'una niña curiosa,', 'mirando hormigas.']], [
        ['En esta frase se habla de una niña curiosa. ¿Quién es?'],
        ['Antes de la coma está el grupo «la hija del carnicero».', { luz: [0, 1] }],
        ['«Una niña» es mujer: habla de la hija, no del carnicero.', { luz: [0, 2] }],
        ['El género, él o ella, y el número ayudan a atar el dato.', { luz: [2] }],
        ['Si dijera «un hombre amable», hablaría del carnicero.', { luz: [1] }],
      ], 'El dato describe al grupo de antes; el género y el número dicen a quién.'),
      frase('Cuando el dato empieza con **que**, esa palabra ocupa el lugar del nombre anterior.', [['El árbol,', 'que perdió las hojas,', 'parece dormido.'], ['Las cartas,', 'que llegaron tarde,', 'siguen cerradas.']], [
        ['En la primera, «que» es el árbol: el árbol perdió las hojas.', { luz: [0, 1] }],
        ['En la segunda, «que» son las cartas: ellas llegaron tarde.', { luz: [3, 4] }],
        ['El verbo ayuda: «perdió» habla de uno y «llegaron», de varias.', { luz: [1, 4] }],
        ['Cambia «que» por el nombre y el dato se entiende solo.'],
        ['Así no le cuelgas el dato a quien no es.'],
      ], '«Que» repite al nombre de antes: cámbialo por el nombre para comprobar.'),
      toca('Subraya **de quién** habla el dato «cansado de tanto remar».', [['Las turistas miraban', 'a un pescador,', 'cansado de tanto remar,', 'desde el muelle.']], [1],
        'El dato habla de uno solo y en masculino: busca quién coincide, justo antes de la coma.', 'Va pegado a «un pescador» y concuerda con él.')],

    ['Idea principal y lo añadido',
      frase('En una frase larga hay una **idea principal** y pedazos que la acompañan: cuándo, cómo o por qué.', [['Cuando suena el timbre,', 'los estudiantes salen', 'corriendo', 'porque tienen hambre.']], [
        ['La idea principal es la que podría quedarse sola.'],
        ['«Los estudiantes salen» se entiende por sí misma.', { luz: [1], sello: { 1: 'principal' } }],
        ['«Cuando suena el timbre» dice cuándo; solo, deja la frase colgando.', { luz: [0], sello: { 0: 'cuándo' } }],
        ['«Porque tienen hambre» da la razón; tampoco va solo.', { luz: [3], sello: { 3: 'por qué' } }],
        ['«Corriendo» cuenta cómo salen.', { luz: [2], sello: { 2: 'cómo' } }],
      ], 'La idea principal se entiende sola; lo demás dice cuándo, cómo o por qué.'),
      frase('Hay palabras que **avisan** que un pedazo depende de otro: cuando, porque, aunque, si, mientras.', [['Aunque hacía frío,', 'salimos a caminar.'], ['Mientras hierve la leche,', 'mi papá lee.'], ['Si llueve,', 'cancelan el paseo.']], [
        ['«Aunque» anuncia una dificultad que no impide lo principal.', { luz: [0] }],
        ['Lo principal ahí es «salimos a caminar».', { luz: [1] }],
        ['«Mientras» dice que pasa a la vez; lo principal: mi papá lee.', { luz: [2, 3] }],
        ['«Si» pone una condición; lo principal: cancelan el paseo.', { luz: [4, 5] }],
        ['Cuando veas esas palabras, busca la otra parte: ahí está el centro.'],
      ], 'Tras «aunque», «cuando», «si» o «porque» hay un pedazo que depende de otro.'),
      toca('Subraya la **idea principal** de cada oración.', [['Porque olvidó la llave,', 'Nora llamó a su vecino.'], ['El mercado cierra temprano', 'cuando hay feria.'], ['Aunque estaba lejos,', 'el faro se veía.']], [1, 2, 5],
        'Busca en cada oración el pedazo que no empieza con «porque», «cuando» ni «aunque» y se entiende solo.', 'Nora llamó, el mercado cierra y el faro se veía.')],

    ['Paso a paso: el esqueleto',
      frase('Hagamos el **esqueleto** de una frase larga: quitar de a uno lo que acompaña hasta ver el hueso.', [['Al amanecer,', 'el viejo pescador,', 'que no había dormido,', 'recogió la red', 'con cuidado.']], [
        ['Primero se ubican los verbos: «había dormido» y «recogió».', { luz: [2, 3] }],
        ['Plegamos «al amanecer», que solo dice cuándo.', { tacha: [0] }],
        ['Plegamos el inciso «que no había dormido», que aclara cómo estaba.', { tacha: [2] }],
        ['Plegamos «con cuidado», que dice de qué manera.', { tacha: [4] }],
        ['Queda el hueso: el viejo pescador recogió la red.', { luz: [1, 3] }],
        ['Entendido el hueso, los detalles vuelven y ya no confunden.', { limpia: true }],
      ], 'Primero el esqueleto (quién y qué hizo); después, los detalles.'),
      frase('Si aparece **pero**, la frase tiene dos huesos: lo que se esperaba y lo que pasó al final.', [['La torre de cartas', 'tembló con el viento,', 'pero', 'no se cayó.']], [
        ['El primer hueso es que la torre tembló.', { luz: [0, 1] }],
        ['«Pero» anuncia un giro: viene algo contrario a lo esperado.', { luz: [2], sello: { 2: 'giro' } }],
        ['El segundo hueso: no se cayó.', { luz: [3] }],
        ['Los dos importan, y lo que sigue al «pero» suele pesar más.'],
        ['El sujeto de «no se cayó» está callado: sigue siendo la torre.', { luz: [0] }],
      ], 'Con «pero» hay dos ideas, y la segunda voltea lo que se esperaba.'),
      toca('**Tacha** todo lo que acompaña y deja el hueso: quién y qué hizo.', [['Esa noche,', 'la enfermera,', 'que hacía turno doble,', 'cerró la puerta', 'sin hacer ruido.']], [0, 2, 4],
        'Quita lo que dice cuándo, de qué manera o aclara con «que»: deben quedar la persona y su acción.', 'El hueso: la enfermera cerró la puerta.', 'tacha')],

    ['Errores comunes',
      frase('Un error muy común: creer que **cada coma** cierra una idea. La coma solo hace una pausa.', [['Rosa,', 'la modista del segundo piso,', 'cose de noche.']], [
        ['Alguien podría ver tres ideas porque ve tres pedazos.'],
        ['Pero hay un solo verbo: «cose».', { luz: [2] }],
        ['«La modista del segundo piso» solo dice quién es Rosa.', { luz: [1] }],
        ['Es una sola idea: Rosa cose de noche.', { luz: [0, 2] }],
        ['Las comas encierran el dato; no parten la frase en dos.'],
      ], 'Una coma no cierra la idea: eso lo hace el punto.'),
      frase('Otro error: tomar **lo primero** que se lee como lo principal. A veces lo principal llega al final.', [['Después de dos horas de fila,', 'con los pies cansados,', 'compramos las boletas.']], [
        ['La frase empieza con un largo rato en la fila.', { luz: [0] }],
        ['Sigue contando cómo estaban los pies.', { luz: [1] }],
        ['Ninguna de esas dos partes dice qué se hizo.', { luz: [0, 1] }],
        ['Lo principal viene al final: compramos las boletas.', { luz: [2], sello: { 2: 'principal' } }],
        ['Lee hasta el punto antes de decidir de qué trata la frase.'],
      ], 'Lo principal puede venir al final: lee hasta el punto.'),
      toca('Subraya **lo principal** de esta frase.', [['Entre risas y empujones,', 'mientras sonaba la campana,', 'los niños formaron la fila.']], [2],
        'Busca el pedazo que se entiende solo y dice quién hizo algo; los otros solo ambientan.', 'Lo principal: los niños formaron la fila.')],

    ['Paso a paso: armar la frase larga',
      frase('Una frase larga es como un **tren**: la primera pieza abre, las comas enganchan y el punto cierra.', [['Cuando bajó la niebla,', 'los excursionistas,', 'que iban sin linterna,', 'se sentaron a esperar.']], [
        ['El vagón con mayúscula va primero: abre diciendo cuándo.', { luz: [0], sello: { 0: 'abre' } }],
        ['Luego se dice quiénes: los excursionistas, seguidos de coma.', { luz: [1] }],
        ['El vagón con «que» se engancha al nombre que describe.', { luz: [2] }],
        ['Después llega lo principal: qué hicieron.', { luz: [3] }],
        ['El punto marca el último vagón: después no cabe nada.', { luz: [3], sello: { 3: 'cierra' } }],
      ], 'La mayúscula abre, «que» se pega a su nombre y el punto cierra.'),
      frase('Si mueves el vagón con **que**, el dato pasa a describir a otro y la historia cambia.', [['El perro,', 'que traía un collar rojo,', 'siguió al ladrón.'], ['El perro siguió al ladrón,', 'que traía un collar rojo.']], [
        ['En la primera, el collar rojo lo lleva el perro.', { luz: [0, 1] }],
        ['En la segunda, el mismo vagón va detrás de «ladrón».', { luz: [3, 4] }],
        ['Ahora el collar rojo lo lleva el ladrón.', { luz: [4], nota: { 1: 'cambió el dueño' } }],
        ['Mismas palabras, otro enganche, otra historia.'],
        ['El puesto del dato importa tanto como sus palabras.'],
      ], 'El dato se pega al nombre de antes: si lo mueves, cambia a quién describe.'),
      margen('Pon al margen **quién** usa gorra en cada oración.', ['El vigilante, que usaba gorra, saludó al cartero.', 'El vigilante saludó al cartero, que usaba gorra.'], ['el cartero', 'el vigilante'], [1, 0],
        'Mira qué nombre está justo antes del dato que empieza con «que» en cada oración.', 'En la primera usa gorra el vigilante; en la segunda, el cartero.')],

    ['Ahora sí, un problema',
      toca('Subraya los **dos** pedazos que forman el hueso de la frase: quiénes y qué lograron.', [['Tras la granizada,', 'las hermanas Ruiz,', 'que apenas dormían,', 'salvaron la cosecha', 'aunque perdieron las flores.']], [1, 3],
        'Pliega lo que dice cuándo, el dato con «que» y lo que empieza con «aunque».', 'Las hermanas Ruiz salvaron la cosecha: ese es el hueso.')],
  ], 'Para no perderte en una frase larga: corta donde termina cada idea, pliega lo añadido y busca quién hace qué.');

  // ------------------------------------------------------------------------------- pu-os-3 Palabras que voltean la frase
  xpLec('pu-os-3', [
    ['Desde cero: afirmar y negar',
      frase('Empecemos desde cero. Una frase puede **afirmar** que algo pasa o **negar** que pase.', [['La carta llegó.'], ['La carta no llegó.'], ['El museo abre.'], ['El museo no abre.']], [
        ['Afirmar es decir que algo sí es o sí pasa.', { luz: [0] }],
        ['Negar es decir que no: basta poner «no» antes del verbo.', { luz: [1], sello: { 1: 'niega' } }],
        ['«El museo abre» afirma: se puede entrar.', { luz: [2] }],
        ['«El museo no abre» niega: no se puede entrar.', { luz: [3], sello: { 3: 'niega' } }],
        ['Una palabra de dos letras cambia por completo lo que se cuenta.'],
      ], 'Afirmar dice que sí; negar dice que no. El «no» suele ir antes del verbo.'),
      dibujo('Mira una **semana**: cada casilla dice si el museo abre ese día.', semana, { on: '1111111', s: '' }, 130, [
        ['Si decimos «el museo abre», quedan encendidos los siete días.', { on: '1111111', s: 'El museo abre.' }],
        ['«No abre los lunes» apaga solamente la casilla del lunes.', { on: '0111111', s: 'No abre los lunes.' }],
        ['«No abre lunes ni martes» apaga dos casillas.', { on: '0011111', s: 'No abre lunes ni martes.' }],
        ['«No abre», sin más palabras, apaga la semana entera.', { on: '0000000', s: 'El museo no abre.' }],
        ['Lee siempre hasta dónde llega el «no»: a todo o a unos días.', { on: '0111111', s: 'No abre los lunes.' }],
      ], 'Un «no» puede apagar todo o solo una parte: mira hasta dónde llega.'),
      toca('Subraya las **dos** frases que niegan algo.', [['Mi hermana vende flores.'], ['El gato no sube al techo.'], ['Hace calor.'], ['No hay clase mañana.']], [1, 3],
        'Busca en cada una la palabra que dice que algo no pasa o no existe.', 'Con «no», la frase dice que algo no ocurre o no existe.')],

    ['El «no» y su alcance',
      frase('El «no» voltea **lo que toca**. Pregunta siempre qué es exactamente lo que no pasó.', [['No llamó Sara.'], ['Sara no llamó.'], ['Sara llamó, pero no a su jefe.']], [
        ['«No llamó Sara» y «Sara no llamó» dicen que ella no llamó.', { luz: [0, 1] }],
        ['En la tercera sí hubo una llamada.', { luz: [2] }],
        ['Lo negado es solo «a su jefe»: llamó a otra persona.', { nota: { 2: 'negado: a su jefe' } }],
        ['Antes de decidir, pregunta qué es exactamente lo que se niega.'],
        ['Cuando el «no» va pegado a una parte, suele negar esa parte.', { luz: [2] }],
      ], 'Pregunta qué es lo negado: toda la acción o solo una parte.'),
      dibujo('Las **prohibiciones** son negaciones que cierran puertas. Mira esta.', puerta, { ab: 0, s: '', q: '' }, 196, [
        ['«Se permite entrar con mochila»: la puerta se abre.', { ab: 1, s: 'Se permite la mochila.', q: 'con mochila' }],
        ['«No se permite entrar con mochila»: la puerta se cierra.', { ab: 0, s: 'No se permite la mochila.' }],
        ['«Se entra sin mochila»: se abre para quien no la trae.', { ab: 1, s: 'Se entra sin mochila.', q: 'sin mochila' }],
        ['«Sin» también niega: quiere decir que algo falta.'],
        ['Parientes del «no»: «sin», «jamás» y «tampoco», que suma otra negación.', { s: 'sin · jamás · tampoco', q: '' }],
      ], '«No», «sin», «jamás» y «tampoco» niegan: cambian lo que se permite.'),
      toca('Subraya las **dos** frases que **prohíben** algo.', [['Se pueden tomar fotos.'], ['No se puede comer en la sala.'], ['Tampoco se puede correr.'], ['Está permitido sentarse.']], [1, 2],
        'Prohibir es decir que no se puede, con «no» o con una palabra que sume otra negación.', '«No se puede» y «tampoco se puede» cierran la puerta.')],

    ['Nunca, nadie, ninguno',
      frase('Algunas palabras niegan solas: **nunca** (ni una vez), **nadie** (ni una persona), **ninguno** (ni uno).', [['Nadie contestó.'], ['Nunca graniza ahí.'], ['Ningún asiento quedó libre.']], [
        ['«Nadie contestó»: de todas las personas, cero contestaron.', { luz: [0], sello: { 0: '0 personas' } }],
        ['«Nunca graniza ahí»: no pasa en ningún momento.', { luz: [1], sello: { 1: '0 veces' } }],
        ['«Ningún asiento quedó libre»: hay cero asientos libres.', { luz: [2], sello: { 2: '0 asientos' } }],
        ['Estas palabras no dejan ninguna excepción por su cuenta.'],
        ['Si la hay, el texto tiene que anunciarla con otra palabra.'],
      ], '«Nunca», «nadie» y «ninguno» significan cero: ni una vez, ni una persona.'),
      frase('Ojo: «**no vino nadie**» es **una sola** negación. En español se juntan para reforzar.', [['No vino nadie.'], ['Nadie vino.'], ['No tengo ninguna duda.'], ['No es nada fácil.']], [
        ['«No vino nadie» y «Nadie vino» dicen exactamente lo mismo.', { luz: [0, 1], sello: { 0: 'igual', 1: 'igual' } }],
        ['El «no» y el «nadie» no se anulan: empujan para el mismo lado.', { luz: [0] }],
        ['«No tengo ninguna duda» significa que tengo cero dudas.', { luz: [2] }],
        ['«No es nada fácil» significa que es difícil.', { luz: [3] }],
        ['«No» antes del verbo y «nadie», «ninguno» o «nada» después: una negación.'],
      ], '«No… nadie», «no… ninguno» o «no… nada» es una sola negación.'),
      toca('Subraya las **dos** frases que significan que **cero** personas llegaron.', [['No llegó nadie.'], ['Llegaron algunos.'], ['Nadie llegó.'], ['No llegaron todos.']], [0, 2],
        'Piensa cuántas personas pudieron llegar según cada frase; mira bien la que dice «todos».', '«No llegó nadie» y «Nadie llegó» son lo mismo.')],

    ['Todos, algunos, ninguno',
      dibujo('Para decir **cuántos** hay escalones: ninguno, algunos, la mayoría, todos.', cinco, { k: 0, s: '' }, 156, [
        ['Hay cinco personas. «Ninguna canta»: cero encendidas.', { k: 0, s: 'ninguna canta' }],
        ['«Algunas cantan»: al menos una, sin decir cuántas.', { k: 2, s: 'algunas cantan' }],
        ['«La mayoría canta»: más de la mitad.', { k: 4, s: 'la mayoría canta' }],
        ['«Todas cantan»: no falta ninguna.', { k: 5, s: 'todas cantan' }],
        ['Ahora negamos «todas»: «No todas cantan». Falta al menos una.', { k: 4, s: 'no todas cantan' }],
        ['También sería verdad si cantaran solo dos: no dice que ninguna.', { k: 2, s: 'no todas cantan' }],
      ], '«No todos» no significa «ninguno»: significa que falta al menos uno.'),
      frase('Un **tope** dice hasta dónde se puede llegar: «máximo», «no más de», «a lo sumo».', [['No más de tres libros.'], ['Máximo tres libros.'], ['Mínimo tres libros.'], ['Exactamente tres libros.']], [
        ['«No más de tres» deja llevar cero, uno, dos o tres.', { luz: [0] }],
        ['«Máximo tres» dice exactamente lo mismo.', { luz: [1], sello: { 0: 'igual', 1: 'igual' } }],
        ['«Mínimo tres» es al revés: tres o más.', { luz: [2], sello: { 2: 'otra cosa' } }],
        ['«Exactamente tres» no deja ni más ni menos.', { luz: [3] }],
        ['Al comparar dos reglas, mira si ponen techo, piso o número fijo.'],
      ], 'Máximo es un techo, mínimo es un piso y «exactamente», un número fijo.'),
      toca('«Máximo dos personas en el ascensor». Subraya las **dos** frases que dicen **lo mismo**.', [['No pueden subir más de dos.'], ['Deben subir dos justas.'], ['A lo sumo suben dos.'], ['Suben dos o más.']], [0, 2],
        'Busca las que ponen un techo en dos sin obligar a llegar hasta él.', 'El máximo es un techo: se puede subir con menos, nunca con más.')],

    ['«Solo»: lo único',
      dibujo('«**Solo**» dice que algo es **lo único**. Cambia según delante de qué lo pongas.', unico, { f: '', s: '' }, 150, [
        ['Partimos de una frase sin límites: «Pablo regala flores».', { f: '', s: 'Pablo regala flores.' }],
        ['«Solo Pablo regala flores»: nadie más lo hace.', { f: 'q', s: 'Solo Pablo regala flores.' }],
        ['«Pablo solo regala flores»: con ellas no hace otra cosa.', { f: 'a', s: 'Pablo solo regala flores.' }],
        ['«Pablo regala solo flores»: no regala nada distinto.', { f: 'c', s: 'Pablo regala solo flores.' }],
        ['La misma palabra cuenta tres historias distintas.', { f: '', s: '¿Delante de qué va «solo»?' }],
      ], '«Solo» limita, por lo general, lo que tiene justo delante.'),
      frase('Delante del verbo, «solo» a veces **se entiende de dos maneras**: el contexto decide.', [['Mi tío solo come arroz.'], ['Mi tío come solo arroz.'], ['Mi tío come solo.']], [
        ['La primera puede querer decir que no come nada distinto del arroz.', { luz: [0] }],
        ['La segunda lo dice sin duda: la palabra va pegada a «arroz».', { luz: [1], sello: { 1: 'clara' } }],
        ['«Come solo», al final, cambia de sentido: come sin compañía.', { luz: [2], sello: { 2: 'sin nadie' } }],
        ['Quien escribe con cuidado pega «solo» a lo que quiere limitar.'],
        ['«Únicamente» y «solamente» significan lo mismo que «solo» limitador.'],
      ], '«Solo» pegado a una palabra la limita; al final puede ser «sin compañía».'),
      toca('Subraya la frase que dice que **ninguna otra persona** tiene la receta.', [['Mi abuela tiene solo la receta.'], ['Solo mi abuela tiene la receta.'], ['Mi abuela solo tiene la receta.']], [1],
        'Lo único debe ser la persona: la palabra tiene que ir pegada delante de ella.', '«Solo mi abuela» limita quién la tiene.')],

    ['«Salvo» y «excepto»',
      dibujo('«**Salvo**» y «**excepto**» sacan un caso de una regla general: todo, menos eso.', semana, { on: '1111111', s: '' }, 130, [
        ['«El museo abre todos los días»: siete casillas encendidas.', { on: '1111111', s: 'Abre todos los días.' }],
        ['Si agregamos «salvo los lunes», se apaga solo el lunes.', { on: '0111111', s: 'Salvo los lunes.' }],
        ['Con «excepto el fin de semana» se apagan sábado y domingo.', { on: '1111100', s: 'Excepto el fin de semana.' }],
        ['«Menos» y «a excepción de» quieren decir lo mismo.', { on: '1111100', s: 'menos · a excepción de' }],
        ['La regla general sigue valiendo para todo lo que no se sacó.', { on: '1101111', s: 'Salvo los miércoles.' }],
      ], '«Salvo» y «excepto» apagan un caso; el resto de la regla sigue igual.'),
      frase('La excepción puede ir **antes** o **después**. Búscala siempre antes de responder.', [['Salvo los jueves,', 'hay ensayo del coro.'], ['Todos entregaron la tarea,', 'menos Iván.']], [
        ['La primera frase empieza por la excepción: los jueves.', { luz: [0] }],
        ['Los demás días sí hay ensayo del coro.', { luz: [1] }],
        ['En la segunda, la excepción llega al final.', { luz: [3] }],
        ['«Todos… menos Iván» significa que Iván no la entregó.', { nota: { 1: 'Iván: no' } }],
        ['Si lees solo el comienzo, creerás que no faltó nadie.', { luz: [2] }],
      ], 'La excepción puede ir al principio o al final: lee la regla completa.'),
      toca('«La piscina abre todo el año, excepto en enero». Subraya los días en que está **abierta**.', [['Un lunes de julio.'], ['Un lunes de enero.'], ['Un sábado de diciembre.']], [0, 2],
        'La regla deja por fuera un solo mes: revisa el mes de cada día, no el día de la semana.', 'Solo enero queda fuera de la regla.')],

    ['«A menos que»: la condición',
      dibujo('«**A menos que**» abre una salida en una prohibición: dice la **condición** que la cambia.', puerta, { ab: 0, s: '', q: '' }, 196, [
        ['«No se entra al laboratorio»: la puerta está cerrada.', { ab: 0, s: 'No se entra.' }],
        ['«…a menos que lleves bata»: existe una forma de abrirla.', { s: 'A menos que lleves bata.', q: '¿tienes bata?' }],
        ['Si llevas bata, la puerta se abre.', { ab: 1, q: 'con bata' }],
        ['Sin bata sigue cerrada, porque la condición no se cumple.', { ab: 0, q: 'sin bata' }],
        ['Es como decir «solo entras si llevas bata».', { ab: 1, s: 'Solo entras con bata.', q: 'con bata' }],
      ], '«A menos que» da la condición con la que la prohibición deja de valer.'),
      frase('Aplica una norma con **tres preguntas**: ¿habla de este caso?, ¿se cumple la condición?, ¿qué pasa?', [['Nadie nada en el lago,', 'a menos que use chaleco.'], ['Leo, con chaleco.', 'Ada, sin chaleco.', 'Un pez.']], [
        ['La regla prohíbe a las personas nadar en el lago.', { luz: [0] }],
        ['La condición que abre la salida es usar chaleco.', { luz: [1] }],
        ['Leo cumple la condición: él sí puede nadar.', { luz: [2], sello: { 2: 'puede' } }],
        ['Ada no la cumple: ella no puede nadar.', { luz: [3], sello: { 3: 'no puede' } }],
        ['El pez no es una persona: la regla ni siquiera habla de él.', { luz: [4], sello: { 4: 'no aplica' } }],
      ], 'Aplica en orden: a quién le habla, qué condición pide y si se cumple.'),
      toca('«No se presta la moto, a menos que tengas licencia». Subraya a quienes **sí** se la pueden prestar.', [['Dora, que tiene licencia.'], ['Raúl, sin licencia.'], ['Inés, que estrena su licencia.']], [0, 2],
        'La única condición que abre la salida es tener la licencia: mira quién la tiene.', 'Quien cumple la condición queda fuera de la prohibición.')],

    ['Paso a paso: leer una norma completa',
      frase('Una norma puede juntar **regla, excepción y condición**. Léela por pedazos y en orden.', [['No se aceptan mascotas,', 'salvo los perros guía,', 'y solo con su arnés puesto.']], [
        ['La regla general es que no se aceptan mascotas.', { luz: [0], sello: { 0: 'regla' } }],
        ['La excepción deja entrar a los perros guía.', { luz: [1], sello: { 1: 'excepción' } }],
        ['La condición: únicamente si llevan puesto su arnés.', { luz: [2], sello: { 2: 'condición' } }],
        ['Un gato no entra, porque no es un perro guía.', { luz: [0, 1] }],
        ['Un perro guía sin arnés tampoco entra: falta la condición.', { luz: [2] }],
      ], 'Regla, excepción y condición: revisa las tres antes de decidir.'),
      frase('Las palabras que marcan **orden** también mandan: primero, después, solo si.', [['Primero se avisa.', 'Solo si vuelve a pasar,', 'se cobra una multa.']], [
        ['«Primero» dice qué ocurre al principio: un aviso.', { luz: [0] }],
        ['«Solo si» pone la condición para lo que viene.', { luz: [1] }],
        ['La multa llega únicamente cuando la falta se repite.', { luz: [2] }],
        ['Sería falso decir que se multa desde la primera vez.'],
        ['Respeta el orden y la condición, y no inventes castigos.'],
      ], '«Primero» y «solo si» marcan orden y condición: no se pueden borrar.'),
      toca('«No se atiende sin cita, salvo las urgencias». Subraya a quienes **sí** atienden.', [['Una persona con cita.'], ['Una urgencia sin cita.'], ['Alguien sin cita y sin urgencia.']], [0, 1],
        'La regla frena solo a quien no tiene cita y además no llega por una urgencia.', 'Con cita se atiende; la urgencia es la excepción.')],

    ['Dos negaciones que se cancelan',
      dibujo('Si una negación **niega otra negación**, se cancelan: como mover dos veces un interruptor.', interruptores, { a: 0, b: 0, s: '' }, 140, [
        ['Partimos de la afirmación «llueve»: queda un sí.', { s: 'Llueve.' }],
        ['Con un «no» decimos «no llueve»: queda un no.', { a: 1, s: 'No llueve.' }],
        ['Ponemos otra negación encima: «no es cierto que no llueva».', { b: 1, s: 'No es cierto que no llueva.' }],
        ['La segunda negación vuelve a voltear: otra vez queda un sí.'],
        ['La frase larga quiere decir lo mismo que «llueve».', { s: '= Llueve.' }],
      ], 'Dos negaciones, una encima de la otra, se cancelan: queda la afirmación.'),
      frase('Hay negaciones escondidas en expresiones: «**es falso que**» o «**no es verdad que**».', [['Es falso que no estudie.'], ['No es verdad que nunca llame.'], ['No vino nadie.']], [
        ['«Es falso que» niega todo lo que viene después.', { luz: [0] }],
        ['Adentro hay un «no»: las dos se cancelan, así que sí estudia.', { nota: { 0: 'sí estudia' } }],
        ['«No es verdad que nunca llame» niega el «nunca»: alguna vez llama.', { luz: [1], nota: { 1: 'sí llama' } }],
        ['La tercera es distinta: «no… nadie» sigue siendo una sola negación.', { luz: [2] }],
        ['La clave es que una expresión niegue una frase que ya venía negada.'],
      ], 'Si «no es verdad que» envuelve una frase negada, el resultado es afirmativo.'),
      toca('Subraya la frase que quiere decir que **sí hay pan**.', [['No hay nada de pan.'], ['No es cierto que no haya pan.'], ['Es falso que haya pan.']], [1],
        'Cuenta las negaciones que se envuelven una a otra: cuando son dos, queda la afirmación.', '«No es cierto que no haya» es lo mismo que «sí hay».')],

    ['Paso a paso: paráfrasis fieles',
      frase('**Parafrasear** es decir lo mismo con otras palabras. Para ser fiel no se cambia cuántos ni cuándo.', [['Casi todos los vecinos votaron.'], ['La gran mayoría de los vecinos votó.'], ['Todos los vecinos votaron.']], [
        ['La frase original dice «casi todos»: faltaron pocos.', { luz: [0] }],
        ['«La gran mayoría» conserva la idea: muchos, pero no todos.', { luz: [1], sello: { 1: 'fiel' } }],
        ['«Todos» cambia la cantidad: ya no dice lo mismo.', { luz: [2], sello: { 2: 'infiel' } }],
        ['Un trozo pequeño basta para volver falso un resumen entero.'],
        ['Revisa las palabras que niegan, miden, excluyen o condicionan.'],
      ], 'Una paráfrasis fiel respeta cantidades, tiempos, negaciones y excepciones.'),
      frase('Para cazar trampas, compara el resumen con el original **trozo por trozo**.', [['El teatro cobra la entrada,', 'salvo a los abuelos.'], ['El teatro cobra la entrada,', 'incluso a los abuelos.']], [
        ['El original dice que cobran, salvo a los abuelos.', { luz: [0, 1] }],
        ['El resumen repite el comienzo: ese trozo es fiel.', { luz: [2] }],
        ['Cambió «salvo» por «incluso» y ahora dice lo contrario.', { luz: [3], sello: { 3: 'trampa' } }],
        ['«Salvo» saca un caso de la regla; «incluso» lo mete.'],
        ['Con una sola de esas palabras, la regla queda al revés.'],
      ], '«Salvo» excluye e «incluso» incluye: confundirlas voltea la frase.'),
      toca('La frase original es «A veces el metro se atrasa». Subraya el **trozo falso** de este resumen.', [['El metro', 'siempre', 'se atrasa.']], [1],
        'Compara cada trozo con la frase original: uno de ellos cambia cada cuánto pasa.', '«A veces» no es «siempre»: la frecuencia se respeta.')],

    ['Errores comunes',
      frase('Antes del problema, **cuatro trampas** típicas. Míralas una por una.', [['«No todos» no es «ninguno».'], ['«No vino nadie» no es «vino alguien».'], ['«Salvo» no es «incluso».'], ['«Máximo» no es «obligatorio».']], [
        ['Primera trampa: «no todos» solo dice que falta alguno.', { luz: [0] }],
        ['Segunda: «no vino nadie» es una sola negación; no llegó ni una persona.', { luz: [1] }],
        ['Tercera: «salvo» saca un caso, mientras que «incluso» lo mete.', { luz: [2] }],
        ['Cuarta: un máximo es un tope, no la obligación de llegar a él.', { luz: [3] }],
        ['Cuando una opción te suene bien, revisa primero estas palabras.'],
      ], 'Las trampas viven en las palabras pequeñas: revísalas siempre.'),
      toca('«No todos aprobaron». Subraya la **única** frase que seguro es verdad.', [['Nadie aprobó.'], ['Al menos uno no aprobó.'], ['La mayoría perdió.']], [1],
        'Quédate con lo mínimo que la frase asegura, sin agregar cuántos fueron.', '«No todos» asegura que al menos uno no aprobó.')],

    ['Ahora sí, un problema',
      toca('«Los sábados nadie usa el horno, salvo la jefa, y solo si ya revisó el gas». Subraya el **único** caso permitido.', [['Un sábado, un aprendiz.'], ['Un sábado, la jefa sin revisar el gas.'], ['Un sábado, la jefa con el gas revisado.']], [2],
        'El caso debe pasar las tres partes: la regla, la excepción y la condición.', 'Solo la jefa, y solo con el gas revisado.')],
  ], 'Las palabras pequeñas mandan: mira qué niega cada «no», qué limita «solo», qué sacan «salvo» y «a menos que».');

  // ---------------------------------------------------------------------------------- los ejercicios, entre los conceptos
  xpDetalla('pu-os-1', {
    practica: {
      'Paso a paso: cazar el verbo': ['lupa-verbo'],
      'El sujeto: quién lo hace': ['quien-lo-hace'],
      'A quién le pasa': ['pinta-oracion'],
      'Cuando el orden se voltea': ['voltea-escena'],
      'Paso a paso: la prueba del plural': ['misma-escena'],
      'El sujeto callado': ['sujeto-margen'],
      'Paso a paso: seguir al sujeto callado': ['perilla-quien'],
      'Paso a paso: del dibujo a la frase': ['arma-dibujo'],
    },
  });
  xpDetalla('pu-os-2', {
    practica: {
      'El punto cierra la idea': ['corta-ideas'],
      'Paso a paso: contar ideas': ['cuenta-ideas'],
      'La coma cambia el sentido': ['mueve-coma'],
      'El dato añadido': ['pliega-incisos'],
      '¿De quién habla el dato?': ['dato-a-quien'],
      'Idea principal y lo añadido': ['pinta-esqueleto'],
      'Paso a paso: el esqueleto': ['esqueleto-largo'],
      'Paso a paso: armar la frase larga': ['arma-vagones'],
    },
  });
  xpDetalla('pu-os-3', {
    practica: {
      'Nunca, nadie, ninguno': ['interruptor-no'],
      'Todos, algunos, ninguno': ['dice-o-contrario'],
      '«Solo»: lo único': ['mueve-solo'],
      '«A menos que»: la condición': ['pinta-gente'],
      'Paso a paso: leer una norma completa': ['caso-regla'],
      'Dos negaciones que se cancelan': ['apaga-negaciones'],
      'Paso a paso: paráfrasis fieles': ['falsa-palabra'],
      'Errores comunes': ['ajusta-alcance'],
    },
  });
}
