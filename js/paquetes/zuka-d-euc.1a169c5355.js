// Generado por tools/empaquetar.js: no editar a mano.
(function () {
;
//#archivo js/courses/euclidiana-base.js
// Curso de Geometría Euclidiana (spec 2026-11-26-curso-euclidiana): sigue los ocho capítulos de «Geometría Euclidiana» de
// J. R. Londoño (Ude@). Cada mundo vive en js/courses/euclidiana-<mundo>.js y hace EUC_MUNDOS.push(EUC.mundo(…));
// js/courses/euclidiana.js (después de data.js) arma el curso en el orden del temario. Va después de preicfes-base.js: los
// ejercicios se escriben con los mismos ayudantes (x, sol, err, opc, guion, leccion). EUC_HECHOS lista los mundos terminados.
const EUC_MUNDOS = [];
const EUC_HECHOS = [];
// Temario: [mundo, título, [lecciones], capítulo del libro]. Lo que no esté en EUC_MUNDOS sale como «En preparación».
const EUC_TEMARIO = [
  ['euc-demostrar', 'Lógica de la Demostración', ['Hipótesis, tesis y razones', 'Demostración directa e indirecta', 'Condicionales y contraejemplos'], 1],
  ['euc-elementos', 'Puntos, Rectas y Ángulos', ['Puntos, rectas y segmentos', 'Ángulos y su medida', 'Polígonos'], 2],
  ['euc-triangulo', 'Triángulos Congruentes', ['El triángulo y sus elementos', 'Criterios L-A-L, A-L-A y L-L-L', 'Desigualdades en el triángulo', 'L-A-A y triángulos rectángulos'], 3],
  ['euc-cuadrilateros', 'Paralelas y Cuadriláteros', ['Paralelas y perpendiculares', 'Ángulos entre paralelas y en polígonos', 'Paralelogramos y trapecios', 'Rectas y puntos notables'], 4],
  ['euc-circunferencia', 'La Circunferencia', ['Cuerdas, tangentes y posiciones relativas', 'Ángulo central e inscrito', 'Ángulos interiores, exteriores y semiinscritos'], 5],
  ['euc-metricas', 'Semejanza y Métricas', ['Segmentos proporcionales y Tales', 'Semejanza de triángulos', 'Pitágoras y el triángulo rectángulo', 'Potencia de un punto y polígonos regulares'], 6],
  ['euc-areas', 'Áreas de Figuras Planas', ['Áreas básicas', 'Relaciones entre áreas', 'Áreas sombreadas'], 7],
  ['euc-construcciones', 'Regla y Compás', ['Construcciones elementales', 'Lugares geométricos y construcción de triángulos'], 8],
];
const EUC = (() => {
  const KIND = 'Geometría';
  // Mundo con su evaluación: items = [[lección, nota de repaso, ejercicio]]; 1.5 minutos por pregunta.
  const mundo = (world, lessons, items) => {
    const fila = EUC_TEMARIO.find(t => t[0] === world), order = lessons.map(l => l.id);
    const exam = { id: `exam-${world}`, title: `Evaluación · ${fila[1]}`, minutes: 0, items: items.map(([lesson, review, ex]) => ({ lesson, review,
      ex: { ...ex, kind: ex.kind || KIND, canvasGuide: true, exam: true, params: { ...ex.params, autoDemo: false } } })) };
    exam.items.sort((a, b) => order.indexOf(a.lesson) - order.indexOf(b.lesson));
    exam.minutes = Math.max(8, Math.ceil(exam.items.length * 1.5));
    EUC_HECHOS.push(world);
    return { world, title: fila[1], lessons, exam };
  };
  // Los mundos del temario que aún no están escritos.
  const pendientes = hechos => EUC_TEMARIO.filter(([w]) => !hechos.some(u => u.world === w)).map(([world, title, lessons]) => ({ world, title, lessons }));
  return { ...ICF, mundo, pendientes, KIND };
})();
;
//#archivo js/courses/euclidiana-demostrar.js
// Geometría Euclidiana · mundo 1 «euc-demostrar» (spec 2026-11-26-curso-euclidiana). Enunciados, números y contextos propios.
EUC_MUNDOS.push((() => {
  const { leccion, mundo, x, sol, err, opc, guion } = EUC;
  const TESIS = 'Esa es la tesis: no se marca como dato, es lo que hay que demostrar.';

  const l1 = leccion('euc-demostrar-1', 'Hipótesis, tesis y razones', guion(
    ['Medir o demostrar', 'Medir muchos casos solo deja sospechar. La geometría deductiva razona una vez y vale para todos los casos.'],
    ['Los ladrillos', 'Punto, recta y plano no se definen. Con ellos se escriben las definiciones; los postulados se aceptan sin demostrar.'],
    ['Teorema', 'Un teorema se demuestra con definiciones, postulados y teoremas anteriores. Un corolario sale enseguida de un teorema.'],
    ['Hipótesis y tesis', 'En «si…, entonces…», lo que se da es la hipótesis y lo que hay que demostrar es la tesis.'],
    ['Afirmación y razón', 'Cada afirmación de una demostración lleva su razón al lado. «Se ve en el dibujo» no es una razón.']), [
    x('toca-hipotesis', 'Teorema: «Si OB es bisectriz del $\\angle AOC$ y el $\\angle AOC$ es recto, entonces el $\\angle AOB$ mide $45^\\circ$». Toca **todo** lo que es **hipótesis**.',
      { fig: { t: 'rayos', r: [['A', 0], ['B', 45], ['C', 90]], ig: [[0, 1, 'fa'], [1, 2, 'fg']] }, casos: [{ t: 'OB es bisectriz del ∠AOC', si: true }, { t: '∠AOB mide 45°', no: 'Esa es la tesis: lo que hay que demostrar, no lo que se da.' }, { t: '∠AOC es recto', si: true }, { t: 'OA y OC miden lo mismo', no: 'Eso no lo dice el enunciado: el dibujo no es un dato.' }],
        falta: 'Falta otro dato: la hipótesis es todo lo que va entre el «si» y el «entonces».', ok: 'La hipótesis es lo que se da; la tesis, lo que hay que demostrar.' },
      'Lo que va entre «si» y «entonces» es la hipótesis: la bisectriz y el ángulo recto. Los $45^\\circ$ son la tesis.', 'Parte la frase en dos: lo que va después de «si» y lo que va después de «entonces».'),
    x('marca-dato', 'Hipótesis: $AB \\cong CD$. Tesis: $AC \\cong BD$. Toca en la figura **solo** los segmentos que la hipótesis da como congruentes.',
      { t: 'seg', n: 'ABCD', pos: [0, 5, 9, 14], si: [0, 2], no: { 1: 'BC no aparece en la hipótesis: nadie dijo con quién es congruente.', 3: TESIS, 4: TESIS }, falta: 'Falta uno: la hipótesis nombra dos segmentos.', ok: 'En la figura se marca lo que se da, nunca lo que se quiere probar.', texto: 'AB y CD' },
      'La hipótesis solo habla de AB y CD. Que AC y BD sean congruentes es la tesis: todavía no se sabe.', 'Lee la hipótesis letra por letra: ¿cuáles dos segmentos nombra?'),
    x('clasifica-enunciado', 'Cada renglón es un ladrillo de la geometría. Ponle a cada uno su **nombre**.',
      { et: ['«Recta»: todos saben qué es,|nadie la define', 'Bisectriz: rayo que parte un|ángulo en dos congruentes', 'Por dos puntos distintos|pasa una sola recta', 'Los ángulos opuestos por el|vértice son congruentes'], metas: ['primitivo', 'definición', 'postulado', 'teorema'], fichas: ['primitivo', 'definición', 'postulado', 'teorema', 'corolario', 'hipótesis'],
        mira: ['No se define: es un punto de partida que todos entienden.', 'Dice qué significa una palabra nueva usando otras ya conocidas.', 'Se acepta sin demostración: es una regla del juego.', 'Se demuestra a partir de postulados y definiciones.'],
        trampas: { '2:teorema': 'Un teorema se demuestra; esto se acepta sin demostración.', '3:postulado': 'Esto sí se demuestra, con el par lineal: no hace falta aceptarlo sin más.', '1:postulado': 'No afirma un hecho: explica qué quiere decir «bisectriz».' }, ok: 'Primitivos y definiciones dan las palabras; postulados y teoremas, las verdades.' },
      'Recta es término primitivo; la bisectriz se define; que por dos puntos pase una sola recta se acepta; lo de los opuestos por el vértice se demuestra.', 'Pregúntate: ¿explica una palabra, se acepta sin más o hay que demostrarlo?'),
    x('arma-hipotesis', 'Arma la figura de esta hipótesis: «**M** es el punto medio de AB y **N** es el punto medio de AM». El segmento AB mide 12.',
      { L: 12, m: 6, n: 3, mira: ['M debe partir a AB en dos partes iguales: cuenta las rayitas a cada lado.', 'M quedó bien. Ahora N debe partir a AM, no a AB ni a MB, en dos partes iguales.'], ok: 'AM = MB = 6 y AN = NM = 3: la figura dice lo mismo que la hipótesis.' },
      'El punto medio parte en dos congruentes: $AM = 12 \\div 2 = 6$ y $AN = 6 \\div 2 = 3$.', 'Primero ubica M contando rayitas; después mira solo el trozo AM.'),
    x('razon-de-paso', 'Demostración de «si M es el punto medio de AB, entonces $AB = 2 \\cdot AM$». Pon la **razón** de cada afirmación.',
      { fig: { t: 'recta', L: 10, pts: [['A', 0], ['M', 5], ['B', 10]], ig: [[0, 1], [1, 2]] }, et: ['1. M es punto medio de AB', '2. AM = MB', '3. AM + MB = AB', '4. AM + AM = AB'], metas: ['hipótesis', 'def. punto medio', 'suma de segmentos', 'sustitución'], fichas: ['hipótesis', 'def. punto medio', 'suma de segmentos', 'sustitución', 'tesis', 'se ve en la figura'],
        mira: ['Es lo que el enunciado da: se copia tal cual.', 'Sale de lo que significa «punto medio».', 'Los dos trozos juntos arman el segmento entero.', 'En el paso 3 se cambió MB por su igual, AM.'],
        trampas: { '0:tesis': 'La tesis es lo que se quiere probar: va al final, no al comienzo.', '1:se ve en la figura': 'El dibujo no es una razón: di qué definición lo garantiza.', '3:suma de segmentos': 'La suma ya se usó en el paso 3; aquí solo se cambió MB por AM.' }, ok: 'Cada afirmación con su razón: dato, definición, postulado y propiedad.' },
      'Dato, definición de punto medio, suma de segmentos y sustitución: así $AM + AM = AB$, es decir, $AB = 2 \\cdot AM$.', 'Pregúntate de dónde sale cada renglón: ¿me lo dieron, lo dice una definición o cambié algo por su igual?'),
    x('razon-vale', 'Dos rectas se cortan y en una demostración escribes «$\\angle 1 \\cong \\angle 3$». Toca **todas** las razones que **sí** valen para ponerle al lado.',
      { fig: { t: 'cruce', a: 60 }, casos: [{ t: 'Teorema: opuestos por el vértice', si: true }, { t: 'En el dibujo se ven iguales', no: 'Un dibujo puede engañar: lo que «se ve» no es una razón.' }, { t: 'Lo medí con el transportador', no: 'Medir es geometría experimental: sirve para sospechar, no para demostrar.' }, { t: 'La hipótesis lo dice', si: true }, { t: 'Es lo que quiero demostrar', no: 'Usar la tesis como razón es dar vueltas en círculo.' }],
        falta: 'Falta una: lo que se da y lo ya demostrado también son razones.', ok: 'Valen los datos, las definiciones, los postulados y los teoremas ya demostrados.' },
      'Una razón es un dato, una definición, un postulado o un teorema ya demostrado. Ver, medir o repetir la tesis no demuestra nada.', 'Piensa si esa razón convencería a alguien que no puede ver tu dibujo ni tu transportador.'),
    x('cinta-deduce', 'Deduce el largo que falta y lanza la cinta desde el primer punto. Puedes fallar **una** vez.', { tiros: [
      { q: '**M** es el punto medio de AB y $AB = 26$. ¿Cuánto mide **AM**?', pts: [['A', 0], ['M', 13], ['B', 26]], ig: [[0, 1], [1, 2]], da: [[0, 2, '26', 1]], x: [0, 1, 0], r: 13, c: '26 \\div 2', e: { 26: 'Ese es todo AB: el punto medio lo parte en dos.' } },
      { q: 'B está entre A y C, $AC = 27$ y $BC = 12$. ¿Cuánto mide **AB**?', pts: [['A', 0], ['B', 15], ['C', 27]], da: [[1, 2, '12', 0], [0, 2, '27', 1]], x: [0, 1, 0], r: 15, c: '27 - 12', e: { 39: 'Sumaste: AB es una parte de AC, no puede ser más largo.' } },
      { q: '$AB \\cong CD$, $AB = 8$ y $BC = 6$. ¿Cuánto mide **AD**?', pts: [['A', 0], ['B', 8], ['C', 14], ['D', 22]], ig: [[0, 1], [2, 3]], da: [[0, 1, '8', 0], [1, 2, '6', 0]], x: [0, 3, 1], r: 22, c: '8 + 6 + 8', e: { 14: 'Falta CD: es congruente con AB, también mide 8.', 16: 'Dejaste por fuera a BC.' } }] },
      '$26 \\div 2 = 13$ (definición de punto medio); $27 - 12 = 15$ (suma de segmentos); $8 + 6 + 8 = 22$ (segmentos congruentes miden igual).', 'Antes de lanzar, di qué definición o postulado te deja hacer la cuenta.'),
    sol('En la figura, B está entre A y C, $AB = 9$ y $AC = 21$. Completa la demostración de que $BC = 12$, con la razón de cada paso.',
      ['$AB + BC = AC$, por la [[suma de segmentos]]', '$AB = 9$ y $AC = 21$, por [[hipótesis]]', '$9 + BC = 21$, por [[sustitución]]', '$BC = 21 - 9 =$ [[12]]'], ['tesis', '30', 'se ve en la figura'],
      'B entre A y C da $AB + BC = AC$; con los datos, $9 + BC = 21$ y $BC = 12$.', 'Cada renglón necesita su porqué: ¿es un dato, un postulado o un cambio de iguales por iguales?'),
    err('Se quiere demostrar: «si OB es bisectriz del $\\angle AOC$, entonces el $\\angle AOC$ mide el doble del $\\angle AOB$». Una de las razones está mal.',
      ['OB es bisectriz del $\\angle AOC$ (hipótesis)', '$\\angle AOB \\cong \\angle BOC$ (se ve en la figura)', '$\\angle AOB + \\angle BOC = \\angle AOC$ (suma de ángulos)', '$\\angle AOC = 2 \\cdot \\angle AOB$ (sustitución)'], 1,
      ['$\\angle AOB \\cong \\angle BOC$ (definición de bisectriz)', '$\\angle AOB \\cong \\angle BOC$ (es la tesis)', '$\\angle AOB \\cong \\angle BOC$ (lo medí con transportador)'],
      'La bisectriz, por definición, parte el ángulo en dos congruentes. «Se ve en la figura» no es una razón.', 'Busca la razón que no es ni dato, ni definición, ni postulado, ni teorema.'),
    opc('En el teorema «si dos ángulos son opuestos por el vértice, entonces son congruentes», la tesis es:', ['que los ángulos son opuestos por el vértice', 'que las rectas se cortan', 'que los ángulos son congruentes', 'que los ángulos suman $180^\\circ$'], 2,
      'La tesis es lo que va después del «entonces»: lo que hay que demostrar.', 'La hipótesis va después del «si»; la tesis, después del «entonces».'),
  ]);

  const l2 = leccion('euc-demostrar-2', 'Demostración directa e indirecta', guion(
    ['Razones de la igualdad', 'Reflexiva: a = a. Simétrica: se lee al revés. Transitiva: se encadena. Aditiva: se suma lo mismo. Sustitución: se cambia por su igual.'],
    ['Reglas de inferencia', 'Modus ponens: de «si p, entonces q» y p sale q. Modus tollens: si q falla, p también. Silogismo: las flechas se encadenan.'],
    ['Lo que no vale', 'De «si p, entonces q» y q no se saca p: un rectángulo tiene cuatro ángulos rectos y no es cuadrado.'],
    ['Directa', 'Se parte de la hipótesis y, paso a paso, cada uno con su razón, se llega a la tesis.'],
    ['Indirecta', 'Se supone lo contrario de la tesis, se llega a una contradicción y por eso la tesis es cierta: reducción al absurdo.']), [
    x('propiedad-igualdad', 'A, B, C y D están en una recta. ¿Qué **propiedad de la igualdad** justifica cada renglón?',
      { fig: { t: 'recta', L: 13, pts: [['A', 0], ['B', 4], ['C', 9], ['D', 13]] }, et: ['BC = BC', 'Si AB = CD,|entonces CD = AB', 'Si AB = CD y CD = 4,|entonces AB = 4', 'Si AB = CD, entonces|AB + BC = CD + BC'], metas: ['reflexiva', 'simétrica', 'transitiva', 'aditiva'], fichas: ['reflexiva', 'simétrica', 'transitiva', 'aditiva', 'hipótesis', 'definición'],
        mira: ['Una medida comparada consigo misma.', 'La misma igualdad, leída al revés.', 'Dos igualdades con un término en común se encadenan.', 'A los dos lados se les sumó el mismo trozo.'],
        trampas: { '1:reflexiva': 'Reflexiva es una cosa igual a sí misma; aquí la igualdad se volteó.', '2:simétrica': 'No se volteó nada: se encadenaron dos igualdades.', '3:transitiva': 'No se encadenó nada: se sumó BC a los dos lados.' }, ok: 'Reflexiva, simétrica, transitiva y aditiva: las razones de las cuentas.' },
      'Igual a sí mismo: reflexiva. Leída al revés: simétrica. Encadenada con otra: transitiva. Sumando lo mismo a los dos lados: aditiva.', 'Mira qué le pasó a la igualdad: ¿se volteó, se encadenó con otra o se le sumó algo?'),
    x('afirmacion-de-paso', 'Dos rectas se cortan. Demuestra que $\\angle 1 \\cong \\angle 3$: las razones ya están; pon la **afirmación** de cada paso.',
      { fig: { t: 'cruce', a: 55 }, et: ['1. ∠1 y ∠2: par lineal', '2. ∠3 y ∠2: par lineal', '3. transitiva (1 y 2)', '4. se resta ∠2'], metas: ['∠1 + ∠2 = 180°', '∠3 + ∠2 = 180°', '∠1 + ∠2 = ∠3 + ∠2', '∠1 = ∠3'], fichas: ['∠1 + ∠2 = 180°', '∠3 + ∠2 = 180°', '∠1 + ∠2 = ∠3 + ∠2', '∠1 = ∠3', '∠1 + ∠3 = 180°', '∠1 = ∠2'],
        mira: ['Un par lineal suma 180°: escribe la suma de ∠1 y ∠2.', 'El otro par lineal: ∠3 con ∠2.', 'Las dos sumas valen 180°: iguálalas.', 'Al quitar ∠2 de los dos lados queda la tesis.'],
        trampas: { '0:∠1 + ∠3 = 180°': '∠1 y ∠3 no son vecinos: no forman par lineal.', '1:∠1 + ∠3 = 180°': '∠1 y ∠3 no son vecinos: no forman par lineal.', '3:∠1 = ∠2': 'Eso solo pasa si las rectas son perpendiculares. La tesis habla de ∠1 y ∠3.', '2:∠1 = ∠3': 'Esa es la tesis: va al final, después de igualar las dos sumas.' }, ok: 'De la hipótesis a la tesis, cada paso con su razón: demostración directa.' },
      'Los dos pares lineales suman $180^\\circ$; por transitiva las sumas son iguales, y al restar $\\angle 2$ queda $\\angle 1 = \\angle 3$.', 'Lee cada razón y escribe lo que esa razón permite afirmar, ni más ni menos.'),
    x('conclusion-valida', 'Se sabe: «**si un cuadrilátero es un cuadrado, entonces tiene cuatro ángulos rectos**». Toca **todas** las conclusiones que salen **seguras**.',
      { cartas: [{ f: 'cuadrado', t: 'Es cuadrado: luego|tiene 4 ángulos rectos', si: true }, { f: 'rect', t: 'Tiene 4 rectos:|luego es cuadrado', no: 'Que se cumpla la segunda parte no devuelve la primera: este rectángulo tiene 4 rectos y no es cuadrado.' }, { f: 'rombo', t: 'No tiene 4 rectos:|luego no es cuadrado', si: true }, { f: 'rectAlto', t: 'No es cuadrado: luego|no tiene 4 rectos', no: 'Negar la primera parte no niega la segunda: esta figura no es cuadrado y sí tiene 4 rectos.' }],
        falta: 'Falta una: hay dos reglas seguras, el modus ponens y el modus tollens.', ok: 'Modus ponens: se da p y sale q. Modus tollens: falla q y cae p.', texto: 'la del cuadrado (modus ponens) y la del rombo (modus tollens)' },
      'Si se cumple la primera parte, sale la segunda (ponens); si falla la segunda, falla la primera (tollens). Las otras dos son falacias.', 'Para cada tarjeta busca si podría existir una figura que la contradiga.'),
    x('regla-usada', 'Los tres razonamientos son correctos. Ponle a cada uno su regla: modus **ponens**, modus **tollens** o **silogismo**.',
      { et: ['Si es cuadrado, es rombo.|Es cuadrado; luego es rombo.', 'Si es cuadrado, es rombo.|No es rombo; no es cuadrado.', 'Si es cuadrado, es rombo.|Si es rombo, tiene 4 lados iguales.|Luego: cuadrado, 4 lados iguales.'], metas: ['ponens', 'tollens', 'silogismo'], fichas: ['ponens', 'tollens', 'silogismo', 'recíproco', 'simétrica'],
        mira: ['Se afirma la primera parte y sale la segunda.', 'Se niega la segunda parte y cae la primera.', 'Dos condicionales se encadenan en uno solo.'],
        trampas: { '0:tollens': 'Aquí nada se niega: se afirma la primera parte.', '1:ponens': 'Aquí se niega la segunda parte: es la regla que quita.', '2:recíproco': 'No se volteó ninguna frase: se encadenaron dos.' }, ok: 'Ponens afirma, tollens niega y el silogismo encadena.' },
      'Afirmar la primera parte es modus ponens; negar la segunda, modus tollens; encadenar dos condicionales, silogismo.', 'Fíjate en el segundo renglón: ¿afirma algo, niega algo o es otro «si… entonces…»?'),
    x('absurdo-pasos', 'Demuestra por **reducción al absurdo**: «si $\\angle 1$ y $\\angle 2$ forman par lineal y $\\angle 1$ es agudo, entonces $\\angle 2$ es obtuso».',
      { fig: { t: 'par', a: 50 }, et: ['Supongo:', 'Entonces:', 'Pero:', 'Luego:'], metas: ['∠2 no es obtuso', '∠1 + ∠2 es menor que 180°', 'un par lineal suma 180°', '∠2 es obtuso'], fichas: ['∠2 no es obtuso', '∠1 + ∠2 es menor que 180°', 'un par lineal suma 180°', '∠2 es obtuso', '∠1 no es agudo', '∠1 + ∠2 es mayor que 180°'],
        mira: ['Se empieza negando la tesis, no la hipótesis.', 'Un agudo más otro que no pasa de 90° no llegan a 180°.', 'La contradicción choca con algo que ya se sabía: el par lineal.', 'Lo supuesto era imposible: queda la tesis.'],
        trampas: { '0:∠1 no es agudo': 'Eso niega la hipótesis. En el absurdo se niega la tesis.', '0:∠2 es obtuso': 'Esa es la tesis: en el absurdo se supone lo contrario.', '1:∠1 + ∠2 es mayor que 180°': 'Menos de 90° más 90° o menos: la suma queda por debajo de 180°.' }, ok: 'Negar la tesis, llegar a un absurdo y concluir la tesis.' },
      'Si $\\angle 2$ no fuera obtuso, mediría $90^\\circ$ o menos; con $\\angle 1$ agudo no llegarían a $180^\\circ$, y un par lineal suma $180^\\circ$: absurdo.', 'El primer paso de una demostración indirecta siempre es el mismo: suponer que la tesis es falsa.'),
    x('cadena-flechas', 'Demuestra que «si ABCD es un cuadrado, entonces sus ángulos suman $360^\\circ$»: ordena la cadena para que cada afirmación salga de la de arriba.',
      { metas: ['ABCD es un cuadrado', 'ABCD es un rectángulo', 'tiene 4 ángulos rectos', 'sus ángulos suman 360°'], fichas: ['ABCD es un cuadrado', 'ABCD es un rectángulo', 'tiene 4 ángulos rectos', 'sus ángulos suman 360°', 'ABCD es un rombo'],
        mira: ['Arriba va la hipótesis: ser cuadrado.', 'De ser cuadrado sale ser rectángulo, y no al revés.', 'Ser rectángulo es tener los cuatro ángulos rectos.', 'Cuatro rectos suman 360°: esa es la tesis, al final.'],
        trampas: { '1:ABCD es un rombo': 'Un cuadrado sí es rombo, pero de «rombo» no sale «rectángulo»: la cadena se rompe.', '0:sus ángulos suman 360°': 'Eso es lo último que se deduce: la cadena está al revés.' }, ok: 'Cada flecha es un «si… entonces…»: encadenadas llevan de la hipótesis a la tesis.' },
      'Cuadrado, luego rectángulo, luego cuatro rectos, luego $4 \\cdot 90^\\circ = 360^\\circ$: tres condicionales encadenados por silogismo.', 'Empieza por la hipótesis y pregúntate qué se puede afirmar enseguida a partir de ella.'),
    x('vecinos-razon', '$\\angle 1$ y $\\angle 2$ forman par lineal, y la hipótesis dice que el de la derecha mide **5 veces** el dorado. Gira el rayo hasta que la figura cumpla las dos cosas.', { k: 5 },
      'Par lineal: $x + 5x = 180^\\circ$, por sustitución. Entonces $x = 30^\\circ$ y el otro mide $150^\\circ$.', 'Escribe la suma del par lineal y cambia un ángulo por «5 veces el otro».'),
    x('lanza-angulo', 'Deduce cada ángulo por pasos y lánzalo. Puedes fallar **una** vez.', { tiros: [
      { q: '$\\angle 1$ y $\\angle 2$ forman par lineal; $\\angle 2$ y $\\angle 3$ son opuestos por el vértice. Si $\\angle 1 = 125^\\circ$, lanza $\\angle 3$', r: 55, c: '180^\\circ - 125^\\circ', e: { 125: 'El 3 es opuesto al 2, no al 1: primero halla el 2 con el par lineal.' } },
      { q: '$\\angle A$ y $\\angle B$ son complementarios, y $\\angle B \\cong \\angle C$. Si $\\angle C = 25^\\circ$, lanza $\\angle A$', r: 65, c: '90^\\circ - 25^\\circ', e: { 155: 'Complementarios suman 90°, no 180°.', 25: 'Ese es el ángulo B, por sustitución. Falta su complemento.' } },
      { q: 'OB es bisectriz del $\\angle AOC$, y el $\\angle AOC$ forma par lineal con un ángulo de $40^\\circ$. Lanza $\\angle AOB$', r: 70, c: '(180^\\circ - 40^\\circ) \\div 2', e: { 140: 'Ese es todo el ángulo AOC: la bisectriz lo parte en dos.', 20: 'La bisectriz parte al ángulo AOC, no al de 40°.' } }] },
      '$180 - 125 = 55$ y su opuesto mide igual; $90 - 25 = 65$; $(180 - 40) \\div 2 = 70$.', 'Ve de a un paso: nombra la razón (par lineal, opuestos, definición) antes de hacer la cuenta.'),
    sol('Completa la demostración directa: «si $\\angle 1$ y $\\angle 2$ son complementarios, y $\\angle 3$ y $\\angle 2$ también, entonces $\\angle 1 \\cong \\angle 3$».',
      ['$\\angle 1 + \\angle 2 = 90^\\circ$, por definición de [[complementarios]]', '$\\angle 3 + \\angle 2 = 90^\\circ$, por la misma [[definición]]', '$\\angle 1 + \\angle 2 = \\angle 3 + \\angle 2$, por la propiedad [[transitiva]]', 'Se resta $\\angle 2$ a los dos lados y queda $\\angle 1 =$ [[∠3]]'], ['suplementarios', 'reflexiva', '∠2'],
      'Las dos sumas valen $90^\\circ$, así que son iguales entre sí; al quitar $\\angle 2$ queda $\\angle 1 = \\angle 3$.', 'Dos cosas iguales a una tercera son iguales entre sí: ¿cómo se llama esa propiedad?'),
    err('Regla: «si un punto es el punto medio de AB, entonces está entre A y B». Se sabe que P está entre A y B. ¿Dónde falla este razonamiento?',
      ['Regla: si es el punto medio de AB, entonces está entre A y B', 'Dato: P está entre A y B', 'Conclusión: P es el punto medio de AB'], 2,
      ['Conclusión: no se puede asegurar que P sea el punto medio', 'Conclusión: P no es el punto medio de AB', 'Conclusión: P no está entre A y B'],
      'Que se cumpla la segunda parte no devuelve la primera: hay muchos puntos entre A y B que no son el punto medio.', 'El modus ponens necesita que se cumpla la primera parte de la regla, no la segunda.'),
    opc('Para demostrar por reducción al absurdo que «si M es el punto medio de AB, entonces AM es menor que AB», el primer paso es suponer que:', ['AM es mayor o igual que AB', 'M no es el punto medio de AB', 'AM es menor que AB', 'M no está en la recta AB'], 0,
      'En el absurdo se niega la tesis (AM menor que AB) y se conserva la hipótesis.', 'Se supone lo contrario de lo que va después del «entonces».'),
  ]);

  const l3 = leccion('euc-demostrar-3', 'Condicionales y contraejemplos', guion(
    ['Suficiente', 'En «si p, entonces q», p es condición suficiente para q: con p basta.'],
    ['Necesaria', 'Y q es condición necesaria para p: sin q, p no puede darse. Necesaria no quiere decir suficiente.'],
    ['Recíproco y contrario', 'El recíproco voltea la frase; el contrario niega sus dos partes. Ninguno de los dos queda garantizado por la frase original.'],
    ['Contrarrecíproco', 'Voltear y negar a la vez da el contrarrecíproco, que siempre vale lo mismo que la frase original.'],
    ['Contraejemplo', 'Para refutar «si p, entonces q» basta un caso que cumpla p y no cumpla q.']), [
    x('suficiente-necesaria', 'En cada renglón, ¿la primera condición es **suficiente**, **necesaria** o **las dos** cosas para la segunda?',
      { et: ['Ser el punto medio de AB,|para estar entre A y B', 'Tener 4 lados iguales,|para ser un cuadrado', 'Medir 90°,|para ser un ángulo recto', 'Ser opuestos por el vértice,|para ser congruentes'], metas: ['suficiente', 'necesaria', 'las dos', 'suficiente'], fichas: ['suficiente', 'suficiente', 'necesaria', 'las dos', 'necesaria', 'ninguna'],
        mira: ['Todo punto medio está entre A y B, pero hay otros puntos entre A y B.', 'Sin 4 lados iguales no hay cuadrado; con ellos puede ser solo un rombo.', 'Es la definición: vale en los dos sentidos.', 'Ser opuestos por el vértice garantiza ser congruentes; hay congruentes que no son opuestos.'],
        trampas: { '1:suficiente': 'No basta: un rombo tiene 4 lados iguales y no es cuadrado.', '0:necesaria': 'No hace falta ser el punto medio para estar entre A y B.', '3:las dos': 'Dos ángulos de 30° en figuras distintas son congruentes y no son opuestos por el vértice.' }, ok: 'Suficiente: con eso basta. Necesaria: sin eso no se puede.' },
      'Punto medio y opuestos por el vértice bastan (suficientes); los 4 lados iguales hacen falta pero no bastan (necesaria); medir $90^\\circ$ es la definición de recto (las dos).', 'Hazte dos preguntas: ¿con eso basta? ¿Sin eso se puede?'),
    x('voltea-niega', 'Arma el **contrarrecíproco** de «si dos ángulos forman par lineal, entonces son suplementarios».',
      { frase: '«si forman par lineal, son suplementarios»', metas: ['no son suplementarios', 'no forman par lineal'], fichas: ['no son suplementarios', 'no forman par lineal', 'son suplementarios', 'forman par lineal'], mira: ['El contrarrecíproco empieza negando la segunda parte.', 'Y termina negando la primera parte.'],
        trampas: { '0:no forman par lineal': 'Ese es el contrario: negaste, pero falta voltear.', '0:son suplementarios': 'Ese es el recíproco: volteaste, pero falta negar.', '1:forman par lineal': 'Falta negar la primera parte.' }, ok: 'Voltear y negar: dice lo mismo que la frase original.' },
      'Se voltea y se niega: «si no son suplementarios, entonces no forman par lineal». Vale lo mismo que la frase original.', 'Haz dos cosas a la vez: cambia de lugar las dos partes y ponles «no».'),
    x('mismo-condicional', '«**Si dos ángulos son opuestos por el vértice, entonces son congruentes**». Toca **todas** las frases que dicen **lo mismo**.',
      { casos: [{ t: 'si no son congruentes, no son opuestos', si: true }, { t: 'si son congruentes, son opuestos', no: 'Ese es el recíproco, y es falso: hay ángulos congruentes en figuras distintas.' }, { t: 'ser opuestos basta para ser congruentes', si: true }, { t: 'si no son opuestos, no son congruentes', no: 'Ese es el contrario: equivale al recíproco, no a la frase original.' }, { t: 'sin ser congruentes no pueden ser opuestos', si: true }],
        falta: 'Falta otra: el contrarrecíproco y las formas de decir «basta» o «hace falta» dicen lo mismo.', ok: 'El contrarrecíproco equivale; el recíproco y el contrario, no.' },
      'Dicen lo mismo el contrarrecíproco, «basta ser opuestos» (suficiente) y «sin ser congruentes no se puede» (necesaria). El recíproco y el contrario dicen otra cosa.', 'Para cada frase busca un par de ángulos que la cumpla o la rompa sin romper la original.'),
    x('caza-contraejemplo', '«**Si un cuadrilátero tiene cuatro ángulos rectos, entonces es un cuadrado**». Toca **todas** las figuras que son **contraejemplo**.',
      { cartas: [{ f: 'cuadrado', n: 'cuadrado', no: 'El cuadrado cumple la hipótesis y también la conclusión: confirma la frase, no la tumba.' }, { f: 'rect', n: 'rectángulo ancho', si: true }, { f: 'rombo', n: 'rombo', no: 'El rombo no tiene ángulos rectos: no cumple la hipótesis, la frase no habla de él.' }, { f: 'trapRect', n: 'trapecio con dos ángulos rectos', no: 'Solo tiene dos ángulos rectos: no cumple la hipótesis.' }, { f: 'rectAlto', n: 'rectángulo alto', si: true }, { f: 'romboide', n: 'paralelogramo inclinado', no: 'No tiene ángulos rectos: no cumple la hipótesis.' }],
        falta: 'Falta otro: todo rectángulo que no sea cuadrado sirve.', ok: 'Cuatro ángulos rectos y lados distintos: cumplen la hipótesis y fallan la conclusión.', texto: 'los dos rectángulos que no son cuadrados' },
      'Un contraejemplo cumple la hipótesis (cuatro ángulos rectos) y falla la conclusión (no es cuadrado): los dos rectángulos alargados.', 'Descarta primero las figuras que no cumplen lo que va después del «si».'),
    x('rombo-no-cuadrado', 'Refuta: «**si un cuadrilátero tiene sus cuatro lados iguales, entonces es un cuadrado**». El lado AB mide 5. Mueve D hasta fabricar un **contraejemplo**.', { L: 5 },
      'Con $AD = 5$ los cuatro lados son iguales (hipótesis cumplida); con el ángulo distinto de $90^\\circ$ no es cuadrado (conclusión fallida): es un rombo.', 'Un contraejemplo cumple todo lo que va después del «si» y falla lo que va después del «entonces».'),
    x('equidista-fuera', 'Refuta: «**si $AM = MB$, entonces M es el punto medio del segmento AB**». Mueve M hasta fabricar un **contraejemplo**.', { d: 3 },
      'Un punto justo encima del centro de AB está a la misma distancia de A y de B, pero no está en el segmento: no es su punto medio.', 'Busca un punto que quede igual de lejos de A y de B sin estar sobre el segmento.'),
    x('abanico-refuta', 'Lanza el ángulo que sirve de **contraejemplo** de cada frase. Puedes fallar **una** vez.', { tiros: [
      { q: '«Si un ángulo es agudo, entonces **no** es congruente con su complemento»', base: 90, r: 45, c: '45^\\circ = 90^\\circ - 45^\\circ', e: { 30: 'El complemento de 30° mide 60°: son distintos, así que 30° cumple la frase.', 60: 'El complemento de 60° mide 30°: son distintos, así que 60° cumple la frase.' } },
      { q: '«Si un ángulo mide el doble de su complemento, entonces es obtuso»', base: 90, r: 60, c: '60^\\circ = 2 \\cdot 30^\\circ \\text{ y no es obtuso}', e: { 30: 'Al revés: 30° es la mitad de su complemento, no el doble.', 45: 'Uno de 45° es igual a su complemento: no cumple la hipótesis.' } },
      { q: '«Si un ángulo mide el triple de su suplemento, entonces es recto»', base: 180, r: 135, c: '135^\\circ = 3 \\cdot 45^\\circ \\text{ y no es recto}', e: { 45: 'Al revés: 45° es la tercera parte de su suplemento.', 90: 'Un recto es igual a su suplemento, no su triple: no cumple la hipótesis.' } }] },
      '$45^\\circ$ es agudo e igual a su complemento; $60^\\circ = 2 \\cdot 30^\\circ$ y no es obtuso; $135^\\circ = 3 \\cdot 45^\\circ$ y no es recto.', 'Busca primero el ángulo que cumple la hipótesis; después mira si la conclusión le falla.'),
    sol('Frase: «si un triángulo es equilátero, entonces es isósceles». Completa con el nombre de cada pariente y con la figura que refuta al recíproco.',
      ['«Si es isósceles, entonces es equilátero» es el [[recíproco]]', '«Si no es isósceles, entonces no es equilátero» es el [[contrarrecíproco]]', '«Si no es equilátero, entonces no es isósceles» es el [[contrario]]', 'El recíproco se refuta con un triángulo isósceles que no sea [[equilátero]]'], ['negación', 'escaleno', 'corolario'],
      'Voltear da el recíproco; negar, el contrario; voltear y negar, el contrarrecíproco, que es el único equivalente a la frase.', 'Mira qué cambió: ¿el orden de las dos partes, los «no», o las dos cosas?'),
    err('Se quiere refutar: «si un cuadrilátero tiene cuatro lados iguales, entonces tiene cuatro ángulos rectos». Un paso está mal.',
      ['Un contraejemplo debe cumplir la hipótesis: cuatro lados iguales', 'Y debe fallar la conclusión: no tener cuatro ángulos rectos', 'Sirve un rectángulo de 3 por 5', 'Con un solo contraejemplo la frase queda refutada'], 2,
      ['Sirve un rombo con ángulos de $60^\\circ$ y $120^\\circ$', 'Sirve un cuadrado de lado 4', 'Sirve un triángulo equilátero'],
      'El rectángulo de 3 por 5 no cumple la hipótesis. El rombo sí: cuatro lados iguales y ningún ángulo recto.', 'Revisa si la figura propuesta cumple primero lo que va después del «si».'),
    opc('Que un cuadrilátero tenga sus cuatro ángulos rectos es, para que sea un cuadrado, una condición:', ['suficiente pero no necesaria', 'necesaria y suficiente', 'ni necesaria ni suficiente', 'necesaria pero no suficiente'], 3,
      'Sin cuatro ángulos rectos no hay cuadrado (necesaria), pero un rectángulo los tiene y no es cuadrado (no suficiente).', 'Pregunta dos cosas: ¿sin eso se puede? ¿Con eso basta?'),
  ]);

  return mundo('euc-demostrar', [l1, l2, l3], [
    ['euc-demostrar-1', 'En la figura se marca lo que da la hipótesis, nunca la tesis.', x('marca-dato', 'Hipótesis: $\\angle 1 \\cong \\angle 3$. Tesis: $\\angle AOC \\cong \\angle BOD$. Toca **solo** lo que la hipótesis da como congruente.',
      { t: 'ang', n: 'ABCD', g: [0, 40, 100, 140], si: [0, 2], no: { 1: 'El ángulo 2 no aparece en la hipótesis.', 3: TESIS, 4: TESIS }, falta: 'Falta uno: la hipótesis nombra dos ángulos.', ok: 'Se marca lo que se da: los ángulos 1 y 3.', texto: '∠1 y ∠3' },
      'La hipótesis solo nombra a los ángulos 1 y 3; lo de AOC y BOD es la tesis.', 'Lee la hipótesis: ¿cuáles dos ángulos nombra?')],
    ['euc-demostrar-1', 'Cada afirmación lleva su razón: dato, definición, postulado o teorema.', x('razon-de-paso', 'Demostración de «si $\\angle 1$ es complemento de $\\angle 2$ y $\\angle 2 \\cong \\angle 3$, entonces $\\angle 1$ es complemento de $\\angle 3$». Pon la **razón** de cada afirmación.',
      { et: ['1. ∠1 complemento de ∠2', '2. ∠1 + ∠2 = 90°', '3. ∠2 = ∠3', '4. ∠1 + ∠3 = 90°'], metas: ['hipótesis', 'definición', 'hipótesis', 'sustitución'], fichas: ['hipótesis', 'hipótesis', 'definición', 'sustitución', 'tesis', 'postulado'],
        mira: ['Es uno de los datos del enunciado.', 'Es lo que significa «complemento».', 'Es el otro dato del enunciado.', 'En el paso 2 se cambió ∠2 por su igual, ∠3.'], trampas: { '3:tesis': '«Tesis» no es una razón: di qué propiedad permite escribir ese renglón.' }, ok: 'Dos datos, una definición y una sustitución.' },
      'Los pasos 1 y 3 son datos; el 2 es la definición de complemento; en el 4 se sustituye ∠2 por ∠3.', 'Mira si el renglón está en el enunciado o si sale de un renglón anterior.')],
    ['euc-demostrar-1', 'Postulado: se acepta. Teorema: se demuestra. Definición: explica una palabra.', opc('Una afirmación que se acepta sin demostración y sirve de punto de partida para demostrar otras se llama:', ['teorema', 'postulado', 'corolario', 'definición'], 1,
      'El postulado se acepta sin demostrar; el teorema y el corolario se demuestran.', 'Piensa cuál de los cuatro no necesita demostración y afirma un hecho.')],
    ['euc-demostrar-2', 'Reducción al absurdo: negar la tesis y llegar a una contradicción.', x('absurdo-pasos', 'Demuestra por **reducción al absurdo**: «dos rectas distintas se cortan, a lo más, en un punto».',
      { et: ['Supongo:', 'Entonces:', 'Pero:', 'Luego:'], metas: ['se cortan en dos puntos', 'por P y Q pasan dos rectas', 'por dos puntos pasa una sola', 'se cortan a lo más en uno'], fichas: ['se cortan en dos puntos', 'por P y Q pasan dos rectas', 'por dos puntos pasa una sola', 'se cortan a lo más en uno', 'no se cortan', 'son paralelas'],
        mira: ['Se empieza negando la tesis: más de un punto de corte.', 'Con dos puntos de corte, P y Q, las dos rectas pasan por ambos.', 'La contradicción choca con un postulado.', 'Lo supuesto era imposible: queda la tesis.'], trampas: { '0:no se cortan': 'Eso no niega la tesis: «a lo más uno» incluye no cortarse.' }, ok: 'Negar la tesis, chocar con un postulado y concluir.' },
      'Si se cortaran en P y Q, por esos dos puntos pasarían dos rectas distintas: contradice el postulado.', 'Lo contrario de «a lo más un punto» es «dos puntos o más».')],
    ['euc-demostrar-2', 'Directa: de la hipótesis a la tesis, cada paso sale del anterior.', x('cadena-flechas', 'Demuestra que «si M es el punto medio de AB y AB mide 18, entonces AM mide 9»: ordena la cadena para que cada afirmación salga de la de arriba.',
      { fig: { t: 'recta', L: 18, pts: [['A', 0], ['M', 9], ['B', 18]] }, metas: ['M es el punto medio de AB', 'AM = MB', 'AM + AM = 18', 'AM = 9'], fichas: ['M es el punto medio de AB', 'AM = MB', 'AM + AM = 18', 'AM = 9', 'AM = 18'],
        mira: ['Arriba va la hipótesis.', 'De la definición de punto medio salen dos trozos iguales.', 'Los dos trozos arman el segmento de 18.', 'La tesis va al final.'], trampas: { '3:AM = 18': 'Todo AB mide 18; AM es la mitad.' }, ok: 'Hipótesis, definición, suma y tesis.' },
      'Punto medio, luego AM = MB, luego dos veces AM es 18, luego AM = 9.', 'Empieza por lo que el enunciado da y termina en lo que pide.')],
    ['euc-demostrar-2', 'Modus tollens: si falla la segunda parte, falla la primera.', opc('Se sabe que «si un triángulo es equilátero, entonces es isósceles» y que el triángulo T no es isósceles. Se concluye con seguridad que T:', ['es equilátero', 'tiene dos lados iguales', 'puede ser equilátero o no', 'no es equilátero'], 3,
      'Modus tollens: falla la segunda parte, así que falla la primera.', 'Si fuera equilátero, tendría que ser isósceles.')],
    ['euc-demostrar-3', 'Contraejemplo: cumple la hipótesis y falla la conclusión.', x('equidista-fuera', 'Refuta: «**si un punto M está a la misma distancia de A y de B, entonces M está en el segmento AB**». Mueve M hasta fabricar un **contraejemplo**.', { d: 2 },
      'Un punto encima del centro de AB está igual de lejos de A y de B, y no está en el segmento.', 'Busca un punto igual de lejos de los dos extremos, pero fuera del segmento.')],
    ['euc-demostrar-3', 'Un caso que no cumple la hipótesis no refuta nada.', x('caza-contraejemplo', '«**Si un triángulo tiene dos lados iguales, entonces tiene un ángulo recto**». Toca **todas** las figuras que son **contraejemplo**.',
      { cartas: [{ f: 'isoRect', n: 'isósceles con ángulo recto', no: 'Tiene dos lados iguales y un ángulo recto: cumple la frase, no la tumba.' }, { f: 'isosceles', n: 'isósceles alto', si: true }, { f: 'triRect', n: 'rectángulo de lados distintos', no: 'No tiene dos lados iguales: no cumple la hipótesis.' }, { f: 'isoAncho', n: 'isósceles ancho', si: true }, { f: 'escaleno', n: 'escaleno', no: 'No tiene dos lados iguales: la frase no habla de él.' }],
        falta: 'Falta otro triángulo con dos lados iguales y sin ángulo recto.', ok: 'Dos lados iguales y ningún ángulo recto.', texto: 'los dos isósceles sin ángulo recto' },
      'Sirven los que tienen dos lados iguales (hipótesis) y ningún ángulo recto (falla la conclusión).', 'Descarta primero los que no tienen dos lados iguales.')],
    ['euc-demostrar-3', 'El contrarrecíproco voltea y niega, y vale lo mismo que la frase.', opc('El contrarrecíproco de «si un punto es el punto medio de AB, entonces está entre A y B» es:', ['si un punto no está entre A y B, entonces no es el punto medio de AB', 'si un punto está entre A y B, entonces es el punto medio de AB', 'si un punto no es el punto medio de AB, entonces no está entre A y B', 'si un punto no está entre A y B, entonces es el punto medio de AB'], 0,
      'Se voltean las dos partes y se niegan las dos.', 'Cambia de lugar las dos partes y ponles «no» a ambas.')],
  ]);
})());
;
//#archivo js/courses/euclidiana-elementos.js
// Geometría Euclidiana · mundo 2 «Puntos, Rectas y Ángulos» (spec 2026-11-26-curso-euclidiana). Enunciados, números y contextos propios.
EUC_MUNDOS.push((() => {
  const { leccion, mundo, x, sol, err, opc, guion } = EUC;

  const l1 = leccion('euc-elementos-1', 'Puntos, rectas y segmentos', guion(
    ['Dos puntos, una recta', 'Dos puntos diferentes determinan una recta, y tres puntos que no son colineales determinan un plano.'],
    ['Estar entre', 'De tres puntos de una recta, uno y solo uno está entre los otros dos. Con esa idea se definen el segmento, el rayo y la semirrecta.'],
    ['Medir y sumar', 'Si B está entre A y C, entonces AB + BC = AC. Para hallar un pedazo, se resta.'],
    ['Punto medio y congruencia', 'El punto medio parte al segmento en dos segmentos congruentes. Congruentes: de igual medida. Iguales: el mismo segmento.'],
    ['Contar rectas', 'Con n puntos, sin tres colineales, se determinan n(n − 1)/2 rectas.']), [
    x('nombra-figuras', 'Arrastra a cada dibujo su **nombre**. Fíjate en los extremos y en las flechas.', { filas: ['rayo', 'segmento', 'recta', 'semirrecta'], fichas: ['rayo', 'segmento', 'recta', 'semirrecta', 'semiplano', 'rayos opuestos'] },
      'El segmento tiene dos extremos; el rayo, un origen y sigue sin fin; la semirrecta es el rayo sin su origen, y la recta sigue hacia los dos lados.', 'Mira cuántos puntos sirven de extremo y si el punto del borde está relleno o hueco.'),
    x('orden-afirma', 'En una recta están A, B y C, con **B entre A y C**, $AB = 5$ y $BC = 8$. Toca **todas** las afirmaciones verdaderas.', { casos: [
      { t: 'A, B y C son colineales', si: true },
      { t: 'C está entre A y B', no: 'De tres puntos de una recta, solo uno está entre los otros dos, y aquí es B.' },
      { t: 'AC = 13', si: true },
      { t: 'AB ≅ BC', no: 'AB mide 5 y BC mide 8: no tienen la misma medida, así que no son congruentes.' },
      { t: 'El rayo BA y el rayo BC son opuestos', si: true },
      { t: 'B es el punto medio de AC', no: 'Para ser el punto medio, AB y BC tendrían que medir lo mismo.' }],
    falta: 'Falta alguna que también es verdadera.', ok: 'Colineales, AB + BC = AC y, desde B, dos rayos opuestos.' },
      'Estar entre exige estar en la misma recta; por la adición de segmentos, $AC = 5 + 8 = 13$, y desde B salen dos rayos opuestos, uno hacia A y otro hacia C.', 'Dibuja los tres puntos en orden sobre una recta y revisa cada frase contra el dibujo y las medidas.'),
    x('segmento-reparte', 'A, B y C son colineales, con B entre A y C, y $AC = 18$. Ubica B de modo que **BC mida el doble de AB**.', { ac: 18, k: 2 },
      'Como $AB + BC = AC$ y BC es el doble de AB, son tres partes iguales de 6: $AB = 6$ y $BC = 12$.', 'Si BC es el doble de AB, ¿en cuántas partes iguales queda repartido todo AC?'),
    x('tramos-suma', 'Los puntos A, B, C y D están en una recta, en ese orden, y $AD = 20$. Pon las medidas que faltan.', { tr: [7, null, 4], tot: 20, letras: 'ABCD', et: ['BC', 'AC', 'BD'], metas: ['9', '16', '13'], fichas: ['9', '16', '13', '11', '31', '20'],
      mira: ['A todo AD quítale AB y CD.', 'AC es AB más BC.', 'BD es BC más CD.'], trampas: { '0:11': 'Sumaste AB y CD: eso es lo que hay que quitarle a AD.', '0:31': 'BC es un pedazo de AD: no puede medir más que 20.', '1:20': 'Ese es AD: a AC le falta el tramo CD.' }, ok: 'Se resta para hallar un pedazo y se suma para juntar dos.' },
      'Sustracción: $BC = 20 - 7 - 4 = 9$. Adición: $AC = 7 + 9 = 16$ y $BD = 9 + 4 = 13$.', 'Empieza por el tramo desconocido: es lo que le queda a AD al quitar los otros dos.'),
    x('mitad-segmento', 'En la recta numérica, A está en $-5$ y B en $7$. Lleva M al **punto medio** de AB.', { a: -5, b: 7, min: -8, max: 8 },
      'AB mide $7 - (-5) = 12$ y su mitad es 6. A 6 de A está el 1: $AM = MB = 6$.', 'Halla primero cuánto mide AB restando las coordenadas; el punto medio queda a la mitad de esa medida de cada extremo.'),
    x('rectas-por-puntos', 'Entre estos puntos no hay tres colineales. ¿Cuántos puntos hacen falta para que determinen exactamente **28 rectas**?', { total: 28, max: 12 },
      'Con 8 puntos, de cada uno salen 7 rectas; como cada recta se cuenta desde sus dos puntos, son $\\tfrac{8 \\cdot 7}{2} = 28$.', 'Cada par de puntos determina una recta: cuenta las que salen de un punto y cuida de no contar la misma dos veces.'),
    x('sube-distancia', 'Sube el ascensor a la cantidad que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'B está entre A y C, $AB = 14$ y $AC = 41$. ¿Cuánto mide BC?', r: 27, c: '41 - 14', e: { 55: 'B está entre A y C: BC es un pedazo de AC, así que se resta.' } },
      { q: 'M es el punto medio de PQ y $PM = 19$. ¿Cuánto mide PQ?', r: 38, c: '2 \\cdot 19', e: { 19: 'Ese es PM: a PQ lo forman dos pedazos congruentes.' } },
      { q: '¿Cuántas rectas determinan **7** puntos si no hay tres colineales?', r: 21, c: '\\tfrac{7 \\cdot 6}{2}', e: { 42: 'Cada recta quedó contada dos veces.', 7: 'De cada punto salen 6 rectas, no una.' } }] },
      '$41 - 14 = 27$; $2 \\cdot 19 = 38$; $\\tfrac{7 \\cdot 6}{2} = 21$.', 'Un pedazo se halla restando; el punto medio deja dos partes congruentes; las rectas se cuentan por parejas de puntos.'),
    sol('A, B, C y D son colineales, en ese orden. B es el punto medio de AC, $AB = 9$ y $CD = 5$. ¿Cuánto mide AD?', ['B es punto medio de AC: $BC = AB =$ [[9]]', 'Adición de segmentos: $AC = 9 + 9 =$ [[18]]', 'Otra vez la adición: $AD = AC + CD =$ [[23]]'], ['14', '4', '45'],
      'El punto medio deja $BC = 9$; entonces $AC = 18$ y $AD = 18 + 5 = 23$.', 'El punto medio te da un segmento congruente con AB; después solo hay que sumar tramos.'),
    err('M es el punto medio de AB y N es el punto medio de MB. Si $AB = 24$, ¿cuánto mide AN?', ['$AM = MB = 12$, porque M es el punto medio de AB', '$MN = NB = 6$, porque N es el punto medio de MB', '$AN = AM - MN = 6$, porque N está entre A y M'], 2,
      ['$AN = AM + MN = 18$, porque M está entre A y N', '$AN = AB + NB = 30$, porque B está entre A y N', '$AN = AM = 12$, porque N coincide con M'],
      'N está en MB, así que el orden es A, M, N, B: M está entre A y N, y $AN = 12 + 6 = 18$.', 'Ubica los cuatro puntos en orden sobre la recta antes de decidir si se suma o se resta.'),
    opc('Dos segmentos AB y CD, dibujados en lugares distintos del plano, miden ambos 6 cm. Lo correcto es decir que:', ['son iguales, porque miden lo mismo', 'son congruentes, pero no iguales', 'no son congruentes ni iguales', 'son iguales, pero no congruentes'], 1,
      'Congruentes: tienen la misma medida. Iguales: coinciden en todos sus puntos, es decir, son el mismo segmento. Aquí son dos figuras distintas de igual medida.', 'Piensa en dos lápices del mismo largo: ¿son el mismo lápiz?'),
  ]);

  const l2 = leccion('euc-elementos-2', 'Ángulos y su medida', guion(
    ['Ángulo', 'Dos rayos con el mismo origen forman un ángulo: los rayos son sus lados y el origen, su vértice. Su medida va de 0° a 180°.'],
    ['Sumar y partir', 'Si P está en el interior del ángulo AOB, entonces ∠AOP + ∠POB = ∠AOB. La bisectriz lo parte en dos ángulos congruentes.'],
    ['Clases', 'Agudo: menos de 90°. Recto: 90°. Obtuso: entre 90° y 180°. Llano: 180°.'],
    ['Parejas', 'Complementarios suman 90° y suplementarios, 180°. Un par lineal es adyacente y suplementario. Los opuestos por el vértice son congruentes.'],
    ['Perpendiculares', 'Dos rectas perpendiculares forman cuatro ángulos rectos. La mediatriz de un segmento es la perpendicular por su punto medio.']), [
    x('clase-angulo', 'Sin dibujarlos, di de qué **clase** es cada ángulo.', { et: ['el complemento de 25°', 'el suplemento de 25°', 'la mitad de un llano', 'el doble de un recto'], metas: ['agudo', 'obtuso', 'recto', 'llano'], fichas: ['agudo', 'obtuso', 'recto', 'llano', 'agudo', 'obtuso'],
      mira: ['El complemento de 25° mide 65°: menos de 90°.', 'El suplemento de 25° mide 155°: está entre 90° y 180°.', 'La mitad de 180° es 90°.', 'Dos rectos son 180°: los lados quedan en línea.'], trampas: { '1:agudo': 'Ese sería el complemento. El suplemento completa 180°: mide 155°.' }, ok: '65° es agudo, 155° obtuso, 90° recto y 180° llano.' },
      'El complemento de $25^\\circ$ mide $65^\\circ$, agudo; el suplemento, $155^\\circ$, obtuso; la mitad de $180^\\circ$ es un recto y dos rectos hacen un llano.', 'Halla primero la medida de cada uno y compárala con 90° y con 180°.'),
    x('bisectriz-traza', 'El ángulo AOB mide $132^\\circ$. Mueve el rayo OP hasta que sea su **bisectriz**.', { a: 132, rot: 10 },
      'La bisectriz deja dos ángulos congruentes: $132^\\circ \\div 2 = 66^\\circ$ cada uno.', 'La bisectriz no deja un lado más abierto que el otro: las dos partes miden lo mismo.'),
    x('parte-angulo', 'El ángulo AOB mide $110^\\circ$ y P está en su interior. Mueve OP hasta que $\\angle AOP$ mida $30^\\circ$ **más** que $\\angle POB$.', { a: 110, dif: 30 },
      'Por la adición de ángulos las dos partes suman $110^\\circ$: quitando los $30^\\circ$ de ventaja quedan $80^\\circ$, 40 para cada una. Miden $70^\\circ$ y $40^\\circ$.', 'Las dos partes juntas dan el ángulo entero: quítale la ventaja y reparte lo que queda por igual.'),
    x('vecinos-razon', 'Un rayo forma con una recta un **par lineal**. Gíralo hasta que el ángulo de la derecha sea **5 veces** el dorado.', { k: 5 },
      'Un par lineal suma $180^\\circ$: son seis partes iguales de $30^\\circ$, una para el dorado y cinco, $150^\\circ$, para el otro.', 'Los dos ángulos de un par lineal son suplementarios: cuenta en cuántas partes iguales se reparte el llano.'),
    x('tres-parientes', 'Un ángulo mide $37^\\circ$. Pon su complemento, su suplemento y su opuesto por el vértice.', { a: 37, fichas: ['53°', '143°', '37°', '127°', '63°'] },
      'Complemento: $90^\\circ - 37^\\circ = 53^\\circ$. Suplemento: $180^\\circ - 37^\\circ = 143^\\circ$. El opuesto por el vértice es congruente: $37^\\circ$.', 'Uno completa un ángulo recto, otro completa un llano y el tercero no cambia de medida.'),
    x('angulos-toca', 'Cinco rayos salen del mismo punto. Toca **todos** los ángulos que forman un **par lineal** con el dorado.', { rayos: [0, 50, 180, 230, 300], de: 0, pide: 'par', falta: 'Hay uno que sí forma par lineal: comparte un lado y juntos hacen un llano.', ok: 'Lado común y los otros dos lados en rayos opuestos: juntos miden 180°.' },
      'Solo el ángulo 2: comparte un lado con el dorado y sus otros lados son rayos opuestos. El 5 también es adyacente, pero con el dorado no completa $180^\\circ$.', 'Busca un ángulo que comparta un lado con el dorado y cuyo otro lado siga en línea recta al otro lado del dorado.'),
    x('mediatriz-pasa', 'El segmento AB mide 10. Coloca la recta de modo que sea su **mediatriz**.', { a: 2, b: 12, max: 14 },
      'La mediatriz es perpendicular a AB y pasa por su punto medio: queda a 5 de A y a 5 de B, formando $90^\\circ$.', 'La mediatriz cumple dos condiciones a la vez: una sobre el punto por donde pasa y otra sobre el ángulo que forma.'),
    x('lanza-angulo', 'El faro gira desde la derecha. Dale el ángulo que se pide y suéltalo. Puedes fallar **una** vez.', { tiros: [
      { q: 'El suplemento de un ángulo de $65^\\circ$', r: 115, c: '180^\\circ - 65^\\circ', e: { 25: 'Ese es el complemento: lo que le falta para 90°.', 65: 'Ese es el dato: falta lo que completa 180°.' } },
      { q: 'Cada ángulo que deja la bisectriz de uno de $150^\\circ$', r: 75, c: '150^\\circ \\div 2', e: { 150: 'Ese es el ángulo entero: la bisectriz lo parte en dos congruentes.', 30: 'Ese es su suplemento; la bisectriz lo parte por la mitad.' } },
      { q: 'P es interior a $\\angle AOB$, que mide $140^\\circ$, y $\\angle AOP$ mide $85^\\circ$. Lanza $\\angle POB$', r: 55, c: '140^\\circ - 85^\\circ', e: { 95: 'Ese es el suplemento de 85°: aquí se le quita a 140°.' } }] },
      '$180^\\circ - 65^\\circ = 115^\\circ$; $150^\\circ \\div 2 = 75^\\circ$; $140^\\circ - 85^\\circ = 55^\\circ$.', 'Suplemento: lo que falta para un llano. Bisectriz: dos partes congruentes. Ángulo interior: se resta del total.'),
    sol('Dos rectas se cortan y forman, en orden, los ángulos 1, 2, 3 y 4. Completa la demostración de que $\\angle 1 \\cong \\angle 3$.', ['$\\angle 1$ y $\\angle 2$ forman un [[par lineal]]: son suplementarios', '$\\angle 2$ y $\\angle 3$ también: sus medidas suman [[180°]]', 'Así, $\\angle 1$ y $\\angle 3$ son suplementos del mismo ángulo, el [[∠2]]', 'Los suplementos de ángulos congruentes son [[congruentes]]'], ['90°', 'complementarios', 'rectos'],
      'Los dos ángulos son suplementos de $\\angle 2$, y los suplementos de un mismo ángulo son congruentes: por eso los opuestos por el vértice lo son.', 'Cada ángulo forma con su vecino un par lineal: aprovecha que los dos comparten el mismo vecino.'),
    err('Un ángulo mide el doble de su complemento. ¿Cuánto mide?', ['Si el complemento mide $x$, el ángulo mide $2x$', 'Complementarios: suman $180^\\circ$, así que $3x = 180^\\circ$', 'Se despeja $x$ y el ángulo es el doble, $2x$'], 1,
      ['Complementarios: suman $90^\\circ$, así que $3x = 90^\\circ$', 'Complementarios: suman $360^\\circ$, así que $3x = 360^\\circ$', 'Complementarios: se restan, así que $2x - x = 90^\\circ$'],
      'Los complementarios suman $90^\\circ$: $3x = 90^\\circ$, $x = 30^\\circ$ y el ángulo mide $60^\\circ$. Un ángulo que tiene complemento no puede ser obtuso.', '¿Puede tener complemento un ángulo de más de 90°? Revisa cuánto suman dos complementarios.'),
    opc('Dos rectas se cortan. Uno de los cuatro ángulos mide $3x + 10^\\circ$ y su opuesto por el vértice mide $x + 50^\\circ$. Cada uno de los otros dos ángulos mide:', ['$20^\\circ$', '$70^\\circ$', '$90^\\circ$', '$110^\\circ$'], 3,
      'Los opuestos por el vértice son congruentes: $3x + 10 = x + 50$, $x = 20$ y miden $70^\\circ$. Los otros dos forman par lineal con ellos: $110^\\circ$.', 'Iguala los opuestos por el vértice para hallar x, y no olvides qué ángulos pide la pregunta.'),
  ]);

  const l3 = leccion('euc-elementos-3', 'Polígonos', guion(
    ['Línea poligonal', 'Una línea quebrada cerrada y convexa es una línea poligonal; la porción de plano que limita es un polígono.'],
    ['Elementos', 'Lados, vértices, ángulos interiores y diagonales: una diagonal une dos vértices no consecutivos.'],
    ['Nombres y regulares', 'Los polígonos se nombran por su número de lados. Es regular el que es equilátero y equiángulo a la vez.'],
    ['Diagonales', 'De cada vértice salen n − 3 diagonales; en total son n(n − 3)/2.'],
    ['Circunferencia y círculo', 'La circunferencia es la línea de puntos a igual distancia del centro; el círculo la incluye con su interior. Radio, cuerda, diámetro y arco son sus elementos.']), [
    x('poligonos-toca', 'Toca **todas** las figuras que son **polígonos convexos**.', { figs: [
      { p: [[1, 1], [9, 2], [4, 9]], si: true },
      { p: [[1, 2], [4, 8], [6, 3], [9, 8]], ab: true, no: 'La figura 2 es una línea quebrada abierta: no encierra ninguna porción del plano.' },
      { p: [[1, 1], [5, 4], [9, 1], [5, 9]], no: 'La figura 3 tiene una entrada: hay rectas que la cortan en cuatro puntos. No es convexa.' },
      { r: 4.4, no: 'La figura 4 es una línea curva: un polígono está limitado por segmentos.' },
      { p: [[2, 1], [8, 1], [10, 5], [5, 9], [0, 5]], si: true },
      { p: [[1, 2], [9, 2], [7, 8], [3, 8]], si: true }],
    falta: 'Falta alguna: un polígono convexo puede tener cualquier número de lados.', ok: 'Líneas quebradas cerradas que ninguna recta corta en más de dos puntos.' },
      'Las figuras 1, 5 y 6 son líneas quebradas cerradas y convexas. La 2 es abierta, la 3 no es convexa y la 4 es una línea curva.', 'Revisa tres cosas: que esté hecha de segmentos, que cierre y que ninguna recta la corte en más de dos puntos.'),
    x('nombre-poligono', 'Pon a cada descripción el **nombre** del polígono.', { et: ['7 lados', 'no tiene diagonales', '2 diagonales', '12 vértices'], metas: ['heptágono', 'triángulo', 'cuadrilátero', 'dodecágono'], fichas: ['heptágono', 'triángulo', 'cuadrilátero', 'dodecágono', 'hexágono', 'decágono', 'pentágono'],
      mira: ['Hepta quiere decir siete.', 'Si todos los vértices son vecinos entre sí, no hay a quién trazarle una diagonal.', 'De cada vértice sale una sola diagonal, y son dos en total.', 'Tiene tantos lados como vértices: doce.'], trampas: { '3:decágono': 'Deca es diez; doce es dodeca.', '2:pentágono': 'El pentágono tiene 5 diagonales: de cada vértice salen dos.', '0:hexágono': 'Hexa es seis; siete es hepta.' }, ok: 'Hepta, siete; dodeca, doce. Y el triángulo no tiene diagonales.' },
      'Siete lados: heptágono. En el triángulo todos los vértices son consecutivos. El cuadrilátero tiene $\\tfrac{4 \\cdot 1}{2} = 2$ diagonales, y doce vértices son doce lados: dodecágono.', 'Un polígono tiene tantos vértices como lados, y de cada vértice salen tres diagonales menos que el número de lados.'),
    x('poligono-cuenta', 'Este polígono es un **eneágono**. Pon cuántos lados tiene, cuántas diagonales salen de **un** vértice y cuántas tiene en total.', { n: 9, et: ['lados', 'desde un vértice', 'diagonales'], metas: ['9', '6', '27'], fichas: ['9', '6', '27', '54', '7', '18'],
      mira: ['Cuenta los vértices: tiene tantos lados como vértices.', 'Un vértice no se une con él mismo ni con sus dos vecinos.', 'Multiplica los vértices por las que salen de cada uno, y recuerda que cada diagonal tiene dos extremos.'], trampas: { '2:54': 'Contaste cada diagonal desde sus dos extremos: falta partir entre 2.', '1:7': 'Quita también al otro vecino: son 9 − 3.', '1:9': 'A sí mismo y a sus dos vecinos no les traza diagonal.' }, ok: 'De cada vértice salen 6, y 9 · 6 / 2 = 27.' },
      'Nueve lados. De cada vértice salen $9 - 3 = 6$ diagonales, y en total son $\\tfrac{9 \\cdot 6}{2} = 27$, porque cada una se cuenta desde sus dos extremos.', 'Desde un vértice no hay diagonal hacia él mismo ni hacia sus dos vecinos; al juntar las de todos, cada una aparece dos veces.'),
    x('lados-diagonales', '¿Cuántos lados debe tener un polígono para que tenga exactamente **35 diagonales**?', { total: 35, max: 12 },
      'Con 10 lados, de cada vértice salen 7 diagonales: $\\tfrac{10 \\cdot 7}{2} = 35$. Es un decágono.', 'El doble de las diagonales es el número de lados por tres menos que ese número: prueba hasta que coincida.'),
    x('regular-arma', 'Este cuadrilátero tiene dos lados de 5. Arrastra sus vértices hasta que sea un polígono **regular**.', { lado: 5 },
      'Regular quiere decir equilátero y equiángulo a la vez: los cuatro lados de 5 y los cuatro ángulos de $90^\\circ$. Es un cuadrado.', 'No basta con igualar los lados ni con igualar los ángulos: un polígono regular cumple las dos condiciones.'),
    x('circulo-partes', 'Cada número señala un elemento de la circunferencia de centro O. Pon su **nombre**.', { partes: ['radio', 'diámetro', 'arco', 'cuerda'], fichas: ['radio', 'diámetro', 'arco', 'cuerda', 'tangente', 'secante'] },
      'El radio va del centro a la circunferencia; la cuerda une dos de sus puntos; el diámetro es la cuerda que pasa por el centro, y el arco es un pedazo de la circunferencia.', 'Mira por dónde pasa cada trazo: si sale del centro, si lo atraviesa o si es parte de la curva.'),
    x('lanza-diagonales', 'Estira hasta la cantidad que se pide y suelta. Puedes fallar **una** vez.', { tiros: [
      { q: '¿Cuántas diagonales salen de **un** vértice de un dodecágono?', modo: 'vert', n: 12, r: 9, c: '12 - 3', e: { 11: 'A sus dos vecinos lo unen lados, no diagonales.', 12: 'No se une con él mismo ni con sus dos vecinos.' } },
      { q: '¿Cuántas diagonales tiene en total un hexágono?', modo: 'diag', n: 6, r: 9, c: '\\tfrac{6 \\cdot 3}{2}', e: { 18: 'Cada diagonal quedó contada desde sus dos extremos.', 3: 'Esas son las que salen de un solo vértice.' } },
      { q: 'Un polígono tiene **65** diagonales. ¿Cuántos lados tiene?', modo: 'lados', r: 13, c: '\\tfrac{13 \\cdot 10}{2} = 65 \\;\\Rightarrow\\; n', e: { 10: 'Con 10 lados salen 35 diagonales: 10 es lo que sale de cada vértice.' } }] },
      '$12 - 3 = 9$; $\\tfrac{6 \\cdot 3}{2} = 9$; y $\\tfrac{13 \\cdot 10}{2} = 65$, así que tiene 13 lados.', 'De cada vértice salen tres menos que el número de lados, y cada diagonal se comparte entre dos vértices.'),
    sol('Quince personas se sientan alrededor de una mesa redonda. Cada una le da la mano a todas las que NO tiene al lado. ¿Cuántos apretones hay?', ['Cada persona saluda a $15 - 3 =$ [[12]] personas', 'Contando persona por persona salen $15 \\cdot 12 =$ [[180]]', 'Cada apretón se contó dos veces: son [[90]]'], ['14', '210', '105'],
      'Es contar las diagonales de un polígono de 15 lados: $\\tfrac{15 \\cdot 12}{2} = 90$.', 'Pon a las personas en los vértices de un polígono: ¿qué segmento une a dos que no son vecinas?'),
    err('Un rombo tiene sus cuatro lados de 7 cm. ¿Es un polígono regular?', ['Tiene cuatro lados congruentes: es equilátero', 'Un polígono regular es equilátero y equiángulo', 'Como es equilátero, el rombo es regular'], 2,
      ['Sus ángulos pueden no ser congruentes: no siempre es regular', 'Como tiene cuatro lados, el rombo es regular', 'Como tiene dos diagonales, el rombo es regular'],
      'Para ser regular faltaría que fuera equiángulo. Un rombo solo es regular cuando sus cuatro ángulos son rectos, es decir, cuando es un cuadrado.', 'La definición de regular pide dos condiciones: revisa si la conclusión comprobó las dos.'),
    opc('Un polígono tiene 44 diagonales. ¿Cuántos lados tiene?', ['11', '8', '22', '44'], 0,
      'Con 11 lados salen 8 diagonales de cada vértice: $\\tfrac{11 \\cdot 8}{2} = 44$.', 'Prueba cada opción en la cuenta de las diagonales: lados por tres menos que los lados, y la mitad.'),
  ]);

  return mundo('euc-elementos', [l1, l2, l3], [
    ['euc-elementos-1', 'Si B está entre A y C, entonces AB + BC = AC.', x('segmento-reparte', 'A, B y C son colineales, con B entre A y C, y $AC = 20$. Ubica B de modo que BC mida **6 más** que AB.', { ac: 20, dif: 6 },
      'Quitando los 6 de más quedan 14, 7 para cada uno: $AB = 7$ y $BC = 13$.', 'Quítale a AC lo que BC tiene de más y reparte el resto.')],
    ['euc-elementos-1', 'El punto medio deja dos segmentos congruentes.', x('mitad-segmento', 'En la recta numérica, A está en $-7$ y **M, el punto medio de AB**, está en $-1$. Lleva B a su lugar.', { a: -7, b: -1, min: -8, max: 8, modo: 'extremo', ini: 0 },
      '$AM = 6$, así que B queda 6 más allá de M: en el 5.', 'M debe quedar a la misma distancia de A y de B.')],
    ['euc-elementos-1', 'Dos puntos determinan una recta; los colineales comparten una sola.', opc('Cuatro puntos están en un plano y exactamente tres de ellos son colineales. ¿Cuántas rectas distintas determinan?', ['6', '3', '4', '1'], 2,
      'Los tres colineales dan una sola recta, y el cuarto punto determina una con cada uno de ellos: $1 + 3 = 4$.', 'Cuenta aparte la recta de los tres colineales.')],
    ['euc-elementos-2', 'La bisectriz parte al ángulo en dos ángulos congruentes.', x('bisectriz-traza', 'El ángulo AOB mide $76^\\circ$. Mueve el rayo OP hasta que sea su **bisectriz**.', { a: 76, rot: 30 },
      'Dos ángulos congruentes: $76^\\circ \\div 2 = 38^\\circ$ cada uno.', 'Las dos partes deben medir lo mismo.')],
    ['euc-elementos-2', 'Los ángulos de un par lineal son suplementarios.', x('vecinos-razon', 'Un rayo forma con una recta un par lineal. Gíralo hasta que el ángulo de la derecha sea **9 veces** el dorado.', { k: 9 },
      'Diez partes iguales en $180^\\circ$: el dorado mide $18^\\circ$ y el otro, $162^\\circ$.', 'Los dos juntos forman un llano: cuenta las partes.')],
    ['euc-elementos-2', 'Complementarios suman 90° y suplementarios, 180°.', opc('El suplemento de un ángulo mide el triple de su complemento. El ángulo mide:', ['$45^\\circ$', '$30^\\circ$', '$60^\\circ$', '$22.5^\\circ$'], 0,
      '$180 - x = 3(90 - x)$ da $2x = 90$: el ángulo mide $45^\\circ$.', 'Escribe el suplemento y el complemento con la misma letra.')],
    ['euc-elementos-3', 'Un polígono de n lados tiene n(n − 3)/2 diagonales.', x('lados-diagonales', '¿Cuántos lados tiene un polígono con exactamente **54 diagonales**?', { total: 54, max: 14 },
      'Con 12 lados salen 9 de cada vértice: $\\tfrac{12 \\cdot 9}{2} = 54$.', 'El doble de las diagonales es lados por tres menos que los lados.')],
    ['euc-elementos-3', 'De cada vértice salen n − 3 diagonales.', x('poligono-cuenta', 'Este polígono es un **hexágono**. Pon sus lados, las diagonales que salen de **un** vértice y las que tiene en total.', { n: 6, et: ['lados', 'desde un vértice', 'diagonales'], metas: ['6', '3', '9'], fichas: ['6', '3', '9', '18', '4', '12'],
      mira: ['Tiene tantos lados como vértices.', 'Un vértice no se une con él mismo ni con sus dos vecinos.', 'Cada diagonal tiene dos extremos: no la cuentes dos veces.'], trampas: { '2:18': 'Contaste cada diagonal desde sus dos extremos.' }, ok: 'De cada vértice salen 3, y 6 · 3 / 2 = 9.' },
      'Seis lados, $6 - 3 = 3$ por vértice y $\\tfrac{6 \\cdot 3}{2} = 9$ en total.', 'Desde un vértice no hay diagonal a sus vecinos.')],
    ['euc-elementos-3', 'Regular: equilátero y equiángulo a la vez.', opc('Un polígono es equiángulo pero NO es equilátero. Puede ser:', ['un cuadrado', 'un rombo que no es cuadrado', 'un rectángulo que no es cuadrado', 'un triángulo equilátero'], 2,
      'El rectángulo tiene sus cuatro ángulos rectos, pero sus lados no son todos congruentes.', 'Equiángulo habla de los ángulos; equilátero, de los lados.')],
  ]);
})());
;
//#archivo js/courses/euclidiana-triangulo.js
// Geometría Euclidiana · mundo 3 «Triángulos Congruentes» (spec 2026-11-26-curso-euclidiana). Enunciados, números y contextos propios.
// Aquí todavía no se sabe cuánto suman los ángulos de un triángulo ni se han visto paralelas: ningún ejercicio se apoya en eso.
EUC_MUNDOS.push((() => {
  const { leccion, mundo, x, sol, err, opc, guion } = EUC;
  const TIPOS = ['escaleno', 'isósceles', 'equilátero', 'acutángulo', 'rectángulo', 'obtusángulo'];
  const RANGO = ['mayor', 'mediano', 'menor', 'igual'];

  const l1 = leccion('euc-triangulo-1', 'El triángulo y sus elementos', guion(
    ['Tres y tres', 'Un triángulo tiene tres vértices, tres lados y tres ángulos. Se nombra con sus vértices: triángulo ABC.'],
    ['Por sus lados', 'Escaleno: tres lados distintos. Isósceles: dos lados congruentes. Equilátero: los tres congruentes.'],
    ['Por sus ángulos', 'Acutángulo: tres ángulos agudos. Rectángulo: uno recto. Obtusángulo: uno obtuso.'],
    ['Segmentos notables', 'La altura cae a escuadra; la mediana llega al punto medio; la bisectriz parte el ángulo en dos congruentes.'],
    ['Opuesto y comprendido', 'Frente a cada ángulo está su lado opuesto. El ángulo comprendido entre dos lados es el que ellos forman.']), [
    x('clasifica-triangulos', 'Cada triángulo trae las medidas de sus lados. Toca **todos** los que son **isósceles**.', { por: 'lados', pide: 'isósceles', tris: [[5, 5, 8], [4, 6, 7], [6, 9, 6], [3, 7, 8], [8, 5, 8], [9, 6, 5]] },
      'Son isósceles los que repiten una medida: 5, 5, 8; 6, 9, 6 y 8, 5, 8. Los otros tres tienen sus lados distintos: son escalenos.', 'No mires la forma: compara las tres medidas de cada triángulo y busca dónde se repite una.'),
    x('dos-apellidos', 'Las rayitas iguales marcan lados congruentes. Ponle al triángulo su nombre **por los lados** y su nombre **por los ángulos**.', { pts: [[0, 0], [8, 0], [4, 3]], fichas: TIPOS },
      'Dos lados llevan la misma marca: es isósceles. Y el ángulo de arriba abre más que un recto: es obtusángulo.', 'Un nombre sale de contar cuántos lados llevan la misma marca; el otro, de mirar el ángulo más abierto.'),
    x('vertice-tipo', 'Arrastra el vértice C hasta que el triángulo ABC sea **isósceles** y **rectángulo** al mismo tiempo.', { A: 2, B: 10, pide: ['isósceles', 'rectángulo'], sol: [6, 4], ini: [3, 2] },
      'Con C sobre la mitad de AB los lados AC y BC miden lo mismo; a 4 cuadros de altura las dos diagonales de cuadro forman un ángulo recto en C.', 'Para que dos lados midan lo mismo, C debe quedar igual de lejos de A y de B. Luego busca la altura donde la punta hace escuadra.'),
    x('nombra-segmentos', 'Desde cada vértice sale un segmento con sus marcas. Ponle a cada uno su nombre.', { de: ['mediana', 'altura', 'bisectriz'], fichas: ['altura', 'mediana', 'bisectriz', 'mediatriz', 'lado'] },
      'Desde A llega al punto medio (dos trozos con la misma rayita): mediana. Desde B cae a escuadra: altura. Desde C parte el ángulo en dos congruentes: bisectriz.', 'Mira la marca de cada uno: una esquina recta, dos trozos con la misma rayita o dos arcos iguales en el vértice.'),
    x('pie-notable', 'El lado BC mide **28**. Mueve el pie P hasta que el segmento AP sea la **mediana** del triángulo.', { A: [10, 24], c: 28, pide: 'mediana', ini: 3 },
      'La mediana une el vértice con el punto medio del lado opuesto: $28 \\div 2 = 14$, así que $BP = PC = 14$.', 'La escena te da tres medidas: los trozos de BC, el ángulo en P y los dos ángulos en A. ¿Cuál de ellas define a la mediana?'),
    x('opuesto-comprendido', 'En el triángulo PQR toca el **lado opuesto** al ángulo Q y el **ángulo comprendido** entre los lados PQ y PR.', { n: 'PQR', sol: ['PR', 'P'], no: { PQ: 'PQ toca al vértice Q: el lado opuesto es el que no lo toca.', QR: 'QR toca al vértice Q: el lado opuesto es el que no lo toca.', Q: 'PQ y PR se encuentran en P, no en Q.', R: 'PQ no llega a R: el ángulo comprendido está donde se juntan los dos lados.' }, mira: 'Opuesto: el que queda enfrente. Comprendido: el que forman los dos lados.', falta: 'Falta uno: son un lado y un ángulo.', ok: 'Frente a Q está PR, y PQ con PR se juntan en P.' },
      'El lado opuesto a Q es el que no pasa por Q: PR. Los lados PQ y PR comparten el vértice P: allí está el ángulo que comprenden.', 'El lado opuesto a un vértice es el único que no lo toca. Dos lados comprenden el ángulo del vértice que tienen en común.'),
    x('sube-distancia', 'Sube a la cantidad que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'Un triángulo **isósceles** tiene dos lados de 9 y la base de 5. Su perímetro', r: 23, c: '9 + 9 + 5', e: { 19: 'Los lados congruentes son los de 9: se suman dos de 9 y uno de 5.', 14: 'Falta un lado: son tres.' } },
      { q: 'Un triángulo **equilátero** tiene perímetro 42. Cada lado', r: 14, c: '42 \\div 3', e: { 21: 'Son tres lados congruentes, no dos.' } },
      { q: 'La **mediana** desde A llega al lado BC, que mide 26. Cada trozo de BC', r: 13, c: '26 \\div 2', e: { 26: 'La mediana llega al punto medio: parte el lado en dos.' } }] },
      '$9 + 9 + 5 = 23$; $42 \\div 3 = 14$; y la mediana parte el lado de 26 en dos trozos de 13.', 'Isósceles: dos lados congruentes. Equilátero: tres. La mediana llega al punto medio del lado opuesto.'),
    sol('En el triángulo ABC el segmento AD llega al lado BC. Se sabe que $BD = DC$ y que AD forma un ángulo recto con BC. ¿Qué nombres recibe AD?', ['Como D es punto medio de BC, AD es una [[mediana]]', 'Como AD es perpendicular a BC, AD es una [[altura]]', 'La recta AD es perpendicular a BC por su punto medio: es la [[mediatriz]] de BC'], ['bisectriz', 'hipotenusa', 'base'],
      'Punto medio: mediana. Perpendicular al lado opuesto: altura. Perpendicular por el punto medio de un lado: mediatriz.', 'Cada dato del enunciado es la definición de uno de los segmentos notables: léelos uno por uno.'),
    err('Un triángulo tiene lados de 7 cm, 7 cm y 10 cm, y uno de sus ángulos es obtuso. ¿Cómo se clasifica?', ['Tiene dos lados congruentes, los de 7 cm', 'Por sus lados es isósceles', 'Tiene un ángulo obtuso', 'Por sus ángulos es acutángulo'], 3, ['Por sus ángulos es obtusángulo', 'Por sus ángulos es rectángulo', 'Por sus ángulos es equilátero'],
      'Con un ángulo obtuso el triángulo es obtusángulo. Acutángulo es el que tiene sus tres ángulos agudos.', 'Repasa qué pide cada nombre: ¿cuántos ángulos agudos necesita un triángulo acutángulo?'),
    opc('En el triángulo MNP, el segmento que sale de N y divide al ángulo N en dos ángulos congruentes se llama:', ['altura', 'mediana', 'bisectriz', 'mediatriz'], 2, 'Partir el ángulo del vértice en dos ángulos congruentes es lo que define a la bisectriz.', 'Piensa cuál de los segmentos notables se define con ángulos y no con el lado opuesto.'),
  ]);

  const l2 = leccion('euc-triangulo-2', 'Criterios L-A-L, A-L-A y L-L-L', guion(
    ['Congruentes', 'Dos triángulos son congruentes si uno encaja sobre el otro: cada vértice tiene su pareja y las partes correspondientes son congruentes.'],
    ['L-A-L', 'Dos lados y el ángulo comprendido entre ellos respectivamente congruentes: los triángulos son congruentes.'],
    ['A-L-A y L-L-L', 'También basta un lado con los dos ángulos pegados a él, o los tres lados.'],
    ['Isósceles', 'Si dos lados de un triángulo son congruentes, los ángulos opuestos a ellos también; y al revés.'],
    ['L-L-A no', 'Dos lados y un ángulo que no está entre ellos pueden dar dos triángulos distintos.']), [
    x('partes-correspondientes', 'Los dos triángulos son congruentes y llevan las **mismas marcas**. Pon la parte del segundo que corresponde a cada una.', { corr: 'EFD', pide: ['∠A', 'AB', 'BC'], fichas: ['∠D', '∠E', '∠F', 'DE', 'EF', 'DF'] },
      'Las marcas dicen que A va con E, B con F y C con D: $\\triangle ABC \\cong \\triangle EFD$. Entonces ∠A ≅ ∠E, AB ≅ EF y BC ≅ FD.', 'No te guíes por la posición: el segundo triángulo está girado. Sigue el color de cada arco y el número de rayitas.'),
    x('pares-marcados', 'En cada par solo se sabe lo que está **marcado**. Toca los pares en los que eso basta para asegurar que los triángulos son congruentes.', { casos: [{ l: [1, 2], a: [0] }, { l: [0, 2], a: [0] }, { l: [2], a: [0, 1] }, { a: [0, 1, 2] }] },
      'El par 1 tiene dos lados y el ángulo que forman (L-A-L) y el par 3, un lado con sus dos ángulos (A-L-A). En el 2 el ángulo no está entre los lados, y en el 4 solo hay ángulos.', 'En cada par mira si el ángulo marcado queda entre los dos lados marcados, o si el lado marcado une los dos ángulos.'),
    x('arma-lal', 'Arma el triángulo DEF **congruente** con ABC usando L-A-L. El lado DE ya mide lo mismo que AB: abre el ángulo en D y dale su largo a DF.', { c: 8, b: 5, g: 60, a: 7 },
      'L-A-L usa los dos lados que forman el ángulo: AB y AC. Entonces $\\angle D = 60^\\circ$ y $DF = AC = 5$; el tercer lado sale solo y mide 7.', 'El ángulo de 60° está en A. ¿Cuáles dos lados de ABC se juntan en A? Esos son los que debes copiar.'),
    x('abre-ala', 'Arma DEF congruente con ABC usando A-L-A: el lado DE ya mide lo mismo que AB, con D en el lugar de A y E en el de B. Abre los ángulos en D y en E.', { A: 40, B: 65, C: 75 },
      'A-L-A usa el lado AB y los dos ángulos pegados a él: $\\angle D = \\angle A = 40^\\circ$ y $\\angle E = \\angle B = 65^\\circ$. El de 75° no toca a AB.', 'El triángulo ABC está dibujado con B a la izquierda. Fíjate qué ángulos tocan al lado AB y cuál vértice corresponde a D.'),
    x('marca-que-falta', 'Ya se sabe que $AB \\cong DE$ y que $\\angle A \\cong \\angle D$. Toca la congruencia que falta para poder aplicar **L-A-L**.', { l: [2], a: [0], cr: 'L-A-L' },
      'El ángulo A debe quedar entre los dos lados: falta el otro lado que sale de A, es decir $AC \\cong DF$.', 'En L-A-L el ángulo va en medio. ¿Qué otro lado, además de AB, forma el ángulo A?'),
    x('base-iguales', 'Sin medir lados: gira el lado AC hasta que el triángulo quede **isósceles**, con $AB = AC$.', { B: 55 },
      'Si los ángulos de la base son congruentes, los lados opuestos a ellos también: con $\\angle C = \\angle B = 55^\\circ$ queda $AB = AC$.', 'En un triángulo isósceles, ¿qué se sabe de los ángulos que están frente a los lados congruentes?'),
    x('razones-paso', 'Los segmentos AB y CD se cortan en M, punto medio de los dos. Pon la **razón** de cada paso para demostrar que $AC \\cong BD$.', { fig: 'cruce', et: ['AM ≅ MB y CM ≅ MD', '∠AMC ≅ ∠BMD', '△AMC ≅ △BMD', 'AC ≅ BD'], metas: ['dato', 'op. por el vértice', 'L-A-L', 'partes corresp.'], fichas: ['dato', 'op. por el vértice', 'L-A-L', 'partes corresp.', 'L-L-L', 'A-L-A', 'lado común'],
      mira: ['M es punto medio de AB y de CD: eso lo dice el enunciado.', 'Esos dos ángulos se forman al cruzarse dos rectas, uno frente al otro.', 'Hay dos lados y el ángulo que forman.', 'AC y BD ocupan el mismo lugar en dos triángulos congruentes.'], trampas: { '2:L-L-L': 'Solo se conocen dos pares de lados; el tercero es lo que se quiere demostrar.', '2:A-L-A': 'Solo se conoce un par de ángulos, y está entre los dos lados.' }, ok: 'Dato, opuestos por el vértice, L-A-L y partes correspondientes.' },
      'Los medios dan dos pares de lados; los ángulos en M son opuestos por el vértice; con eso hay L-A-L, y AC y BD son partes correspondientes.', 'Pregunta en cada renglón: ¿eso me lo dieron, lo veo en la figura o sale de un paso anterior?'),
    x('lanza-angulo', 'El faro gira desde la derecha. Dale el ángulo que se pide y suéltalo. Puedes fallar **una** vez.', { tiros: [
      { q: '$\\triangle ABC \\cong \\triangle DEF$, con $\\angle A = 35^\\circ$ y $\\angle B = 80^\\circ$. ¿Cuánto mide $\\angle E$?', r: 80, c: '\\angle E = \\angle B', e: { 35: 'Ese es el ángulo D: E es la pareja de B.' } },
      { q: 'En $\\triangle PQR$, $PQ = PR$ y $\\angle Q = 70^\\circ$. ¿Cuánto mide $\\angle R$?', r: 70, c: '\\angle R = \\angle Q', e: { 110: 'No se resta: los ángulos frente a los lados congruentes miden lo mismo.' } },
      { q: 'En un triángulo isósceles, la bisectriz del ángulo del vértice llega a la base. ¿Qué ángulo forma con ella?', r: 90, c: '180^\\circ \\div 2', e: { 45: 'Esa bisectriz también es altura: cae a escuadra.' } }] },
      'Partes correspondientes: $\\angle E = \\angle B = 80^\\circ$. Ángulos de la base: $70^\\circ$. Y la bisectriz del vértice es también altura: $90^\\circ$.', 'El orden de las letras dice quién va con quién; en el isósceles, mira los ángulos frente a los lados congruentes.'),
    sol('En el triángulo isósceles ABC, con $AB \\cong AC$, se traza la bisectriz AD del ángulo A. Demuestra que $\\angle B \\cong \\angle C$.', ['$AB \\cong AC$, porque es un [[dato]]', '$\\angle BAD \\cong \\angle CAD$, porque AD es [[bisectriz]]', '$AD \\cong AD$, porque es un [[lado común]]', '$\\triangle ABD \\cong \\triangle ACD$ por [[L-A-L]]', '$\\angle B \\cong \\angle C$, por ser [[partes correspondientes]]'], ['L-L-L', 'A-L-A', 'mediana'],
      'Dos lados (AB con AC y AD común) y el ángulo que forman, partido por la bisectriz: L-A-L. Los ángulos B y C se corresponden.', 'El ángulo partido por la bisectriz queda entre AB y AD en un triángulo, y entre AC y AD en el otro.'),
    err('De dos triángulos se sabe que $AB \\cong DE$, $BC \\cong EF$ y $\\angle A \\cong \\angle D$. ¿Se puede asegurar que son congruentes?', ['Hay dos pares de lados congruentes: AB con DE y BC con EF', 'Hay un par de ángulos congruentes: A con D', 'El ángulo A está comprendido entre AB y BC', 'Con esos datos se busca el criterio que aplica'], 2, ['El ángulo A no está entre AB y BC: es L-L-A y no se puede asegurar', 'El ángulo A está comprendido entre BC y AC', 'El ángulo A es opuesto al lado AB'],
      'AB y BC se juntan en B, no en A. Con el ángulo fuera de los dos lados queda L-L-A, que no es un criterio.', 'Busca el vértice que comparten los lados AB y BC: ahí está el ángulo comprendido.'),
    opc('Si $\\triangle RST \\cong \\triangle XYZ$, ¿cuál de estas afirmaciones es necesariamente verdadera?', ['$ST \\cong YZ$', '$RS \\cong YZ$', '$\\angle R \\cong \\angle Z$', '$RT \\cong XY$'], 0, 'El orden de las letras da la correspondencia: S con Y y T con Z, así que $ST \\cong YZ$.', 'Escribe una letra debajo de la otra: cada vértice va con el que ocupa su misma posición.'),
  ]);

  const l3 = leccion('euc-triangulo-3', 'Desigualdades en el triángulo', guion(
    ['Ángulo exterior', 'Un ángulo exterior de un triángulo es mayor que cada uno de los dos interiores no adyacentes.'],
    ['Lado y ángulo', 'A mayor lado se opone mayor ángulo, y a mayor ángulo se opone mayor lado.'],
    ['¿Cierra?', 'Cada lado es menor que la suma de los otros dos y mayor que su diferencia.'],
    ['La bisagra', 'Con dos lados fijos, a mayor ángulo entre ellos, mayor el tercer lado.']), [
    x('exterior-cabe', 'El ángulo exterior en C mide **110°**. Toca **todas** las medidas que podría tener el ángulo A.', { ext: 110, ops: [40, 95, 110, 125, 70] },
      'A es un interior no adyacente al exterior: debe medir menos de 110°. Pueden ser 40°, 95° y 70°; ni 110° ni 125°.', 'El ángulo exterior le gana a cada uno de los dos interiores que no lo tocan. ¿Puede haber empate?'),
    x('angulos-por-lados', 'Los lados miden **9**, **6** y **11** (la figura no está a escala). Di cuál ángulo es el mayor, cuál el mediano y cuál el menor.', { l: [9, 6, 11], fichas: RANGO },
      'Frente al lado de 11 (AB) está C: el mayor. Frente al de 9 (BC) está A: el mediano. Frente al de 6 (AC) está B: el menor.', 'Cada ángulo «mira» a un lado: el que no lo toca. Ordena los lados y pasa ese orden a los ángulos de enfrente.'),
    x('lados-por-angulos', 'Los ángulos miden **48°**, **95°** y **37°** (la figura no está a escala). Di cuál lado es el mayor, cuál el mediano y cuál el menor.', { g: [48, 95, 37], fichas: RANGO },
      'Frente al ángulo de 95° (B) está AC: el mayor. Frente al de 48° (A) está BC: el mediano. Frente al de 37° (C) está AB: el menor.', 'El lado más largo queda frente al ángulo más abierto. Busca primero qué lado está enfrente de cada ángulo.'),
    x('tercer-lado', 'Dos varillas miden **9** y **4**. ¿Entre qué números enteros puede medir la tercera para que el triángulo **cierre**?', { a: 9, b: 4, max: 14 },
      'Debe ser mayor que la diferencia, $9 - 4 = 5$, y menor que la suma, $9 + 4 = 13$: de 6 a 12.', 'Si es muy corta no alcanza a unir las puntas; si es muy larga, las otras dos no llegan a tocarse.'),
    x('cierran-o-no', 'Toca **todas** las ternas de medidas con las que se puede formar un triángulo.', { casos: [{ t: '4, 7 y 10', si: true }, { t: '3, 5 y 9', no: 'En 3, 5 y 9 las dos cortas suman 8: no alcanzan a la de 9.' }, { t: '6, 6 y 11', si: true }, { t: '5, 8 y 13', no: 'En 5, 8 y 13 las dos cortas apenas igualan a la larga: queda un segmento.' }, { t: '12, 5 y 9', si: true }], no: 'Alguna de las marcadas no cierra.', falta: 'Falta alguna que sí cierra: compara el lado mayor con la suma de los otros dos.', ok: 'En todas, el lado mayor es menor que la suma de los otros dos.' },
      '$4 + 7 > 10$, $6 + 6 > 11$ y $5 + 9 > 12$ cierran. En 3, 5, 9 la suma no alcanza y en 5, 8, 13 apenas iguala.', 'Basta comparar el lado mayor con la suma de los otros dos: tiene que ser estrictamente menor.'),
    x('compas-bisagra', 'Los dos compases tienen las mismas patas, de 8 y 10. El de la izquierda está abierto 50°. Abre el de la derecha **lo menos posible** para que sus puntas queden **más separadas** que las del otro.', { a: 8, b: 10, g: 50 },
      'Con los mismos dos lados, a mayor ángulo se opone mayor lado: basta pasar de 50° a 60° para que la separación crezca.', 'Con la misma abertura los triángulos serían congruentes. ¿Hacia dónde hay que mover el ángulo para que el lado de enfrente crezca?'),
    x('lanza-escala', 'Manda el dron al número que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'Dos lados miden 8 y 15. El **mayor** entero que puede medir el tercero', r: 22, c: '8 + 15 - 1', e: { 23: 'Con 23 los otros dos apenas lo igualan: queda un segmento.' } },
      { q: 'Dos lados miden 8 y 15. El **menor** entero que puede medir el tercero', r: 8, c: '15 - 8 + 1', e: { 7: 'Con 7, el de 7 y el de 8 apenas igualan al de 15.' } },
      { q: 'Un triángulo isósceles tiene dos lados de 6. La **mayor** base entera', r: 11, c: '6 + 6 - 1', e: { 12: 'Con 12 los dos lados quedan acostados sobre la base.' } }] },
      'El tercero es menor que la suma y mayor que la diferencia: $8 + 15 = 23$ y $15 - 8 = 7$ quedan por fuera; $6 + 6 = 12$ también.', 'Halla la suma y la diferencia de los dos lados: el tercero queda entre ellas, sin tocarlas.'),
    sol('En el triángulo ABC, $AB = 7$, $BC = 10$ y $AC = 12$. Ordena sus ángulos de menor a mayor.', ['El lado menor es AB: su ángulo opuesto es [[C]]', 'El lado mayor es AC: su ángulo opuesto es [[B]]', 'A mayor lado se opone [[mayor]] ángulo', 'De menor a mayor: C, [[A]], B'], ['menor', 'D', 'igual'],
      'Frente a AB = 7 está C (el menor), frente a BC = 10 está A y frente a AC = 12 está B (el mayor).', 'El ángulo opuesto a un lado es el del vértice que no aparece en el nombre del lado.'),
    err('En el triángulo DEF el ángulo exterior en F mide 118°. ¿Qué se puede decir de los ángulos D y E?', ['El exterior en F es adyacente al interior F', 'D y E son los interiores no adyacentes a ese exterior', 'El exterior es menor que cada interior no adyacente', 'Entonces D y E miden menos de 118°'], 2, ['El exterior es mayor que cada interior no adyacente', 'El exterior es congruente con cada interior no adyacente', 'El exterior es mayor que el interior adyacente'],
      'El teorema del ángulo exterior dice que el exterior es mayor que cada interior no adyacente: así sí se concluye que D y E miden menos de 118°.', 'Mira la conclusión del último paso: ¿con cuál relación entre el exterior y los interiores lejanos se llega a ella?'),
    opc('En el triángulo PQR, $\\angle P = 62^\\circ$, $\\angle Q = 75^\\circ$ y $\\angle R = 43^\\circ$. El lado más largo es:', ['PQ', 'QR', 'los tres miden lo mismo', 'PR'], 3, 'El ángulo mayor es Q, de 75°, y su lado opuesto es PR: a mayor ángulo se opone mayor lado.', 'Busca el ángulo mayor y luego el lado que no toca a ese vértice.'),
  ]);

  const l4 = leccion('euc-triangulo-4', 'L-A-A y triángulos rectángulos', guion(
    ['L-A-A', 'Dos ángulos y un lado opuesto a uno de ellos, respectivamente congruentes, también garantizan triángulos congruentes.'],
    ['Con ángulo recto', 'En triángulos rectángulos bastan dos datos más: cateto y cateto, cateto y ángulo agudo, hipotenusa y ángulo agudo, o hipotenusa y cateto.'],
    ['H-C', 'Hipotenusa y cateto parece L-L-A, pero con el ángulo recto sí es un criterio.'],
    ['Mediatriz', 'Todo punto de la mediatriz de un segmento equidista de sus extremos.'],
    ['Bisectriz', 'Todo punto de la bisectriz de un ángulo equidista de sus lados.']), [
    x('pares-rectangulos', 'Todos son triángulos **rectángulos** y solo se sabe lo marcado. Toca los pares que con eso quedan congruentes.', { casos: [{ r: 1, l: [0, 1] }, { r: 1, l: [2], a: [0] }, { r: 1, a: [0, 1] }, { r: 1, l: [2, 0] }] },
      'El par 1 tiene los dos catetos (C-C), el 2 la hipotenusa y un ángulo agudo (H-A) y el 4 la hipotenusa y un cateto (H-C). En el 3 solo hay ángulos.', 'El ángulo recto ya cuenta como un dato. Mira si además hay dos datos más y si alguno de ellos es un lado.'),
    x('marca-que-falta', 'Los dos triángulos son rectángulos en C y en F, y ya se sabe que $BC \\cong EF$. Toca la congruencia que falta para aplicar **H-C**.', { r: 1, l: [0], a: [], cr: 'H-C' },
      'H-C pide la hipotenusa y un cateto. El cateto BC ya está: falta la hipotenusa, $AB \\cong DE$.', 'Ubica el ángulo recto: la hipotenusa es el lado que queda enfrente de él.'),
    x('punto-equidista', 'Arrastra P hasta un punto que esté a **igual distancia** de A y de B y que **no** sea el punto medio de AB.', { A: [2, 1], B: [8, 5], ini: [6, 6], sol: [3, 6] },
      'Los puntos que equidistan de A y B forman la mediatriz: pasa por el punto medio y es perpendicular a AB. Desde el medio, 2 a la izquierda y 3 arriba.', 'Ubica el punto medio de AB. De A a B se avanza 6 y se sube 4: una perpendicular cambia esos pasos de lugar y de sentido.'),
    x('rayo-equidista', 'El ángulo mide **70°**. Gira el rayo hasta que el punto P quede a la **misma distancia** de los dos lados.', { g: 70 },
      'Los puntos que equidistan de los lados de un ángulo están en su bisectriz: el rayo debe dejar $35^\\circ$ a cada lado.', 'Las dos distancias son las perpendiculares punteadas. ¿Sobre qué rayo especial del ángulo quedan iguales?'),
    x('razones-paso', 'P está en la bisectriz del ángulo O, y PM y PN son perpendiculares a los lados. Los dos triángulos comparten OP. Pon la razón de cada paso para demostrar que $PM \\cong PN$.', { fig: 'equidista', et: ['∠MOP ≅ ∠NOP', '∠M ≅ ∠N', '△OMP ≅ △ONP', 'PM ≅ PN'], metas: ['bisectriz', 'ángulos rectos', 'H-A', 'partes corresp.'], fichas: ['bisectriz', 'ángulos rectos', 'H-A', 'partes corresp.', 'C-C', 'mediatriz', 'L-L-L'],
      mira: ['OP parte el ángulo O en dos congruentes: eso hace una bisectriz.', 'PM y PN son perpendiculares a los lados.', 'OP es hipotenusa de los dos triángulos, y hay un ángulo agudo congruente.', 'PM y PN ocupan el mismo lugar en dos triángulos congruentes.'], trampas: { '2:C-C': 'No se conoce ningún par de catetos congruentes: eso es lo que se quiere demostrar.', '0:mediatriz': 'La mediatriz es de un segmento; aquí se parte un ángulo.' }, ok: 'Bisectriz, ángulos rectos, hipotenusa-ángulo y partes correspondientes.' },
      'La bisectriz da un ángulo agudo congruente, las perpendiculares dan los rectos y OP es hipotenusa común: H-A. Luego PM y PN se corresponden.', 'El lado OP queda frente al ángulo recto en los dos triángulos. ¿Qué nombre tiene ese lado?'),
    x('nombra-criterio', 'Los tres pares son de triángulos **rectángulos**. Pon el criterio que asegura la congruencia de cada par, o «ninguno».', { casos: [{ r: 1, l: [2, 1] }, { r: 1, l: [0], a: [1] }, { r: 1, a: [0, 1] }], fichas: ['H-C', 'C-A', 'ninguno', 'H-A', 'C-C', 'L-L-L'] },
      'Par 1: hipotenusa y un cateto, H-C. Par 2: un cateto y un ángulo agudo, C-A. Par 3: solo ángulos, que no fijan el tamaño: ninguno.', 'Nombra lo marcado: H para la hipotenusa (frente al ángulo recto), C para un cateto y A para un ángulo agudo.'),
    x('sube-movimiento', 'Sube a la cantidad que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'P está en la **mediatriz** de AB y $PA = 18$. ¿Cuánto mide PB?', r: 18, c: 'PB = PA', e: { 36: 'No se duplica: P está igual de lejos de A que de B.', 10: 'La mediatriz parte a AB, no a PA.' } },
      { q: 'Q está en la **bisectriz** de un ángulo, a 14 de uno de sus lados. ¿A cuánto está del otro lado?', r: 14, c: 'd_1 = d_2', e: { 28: 'No se suman: está a la misma distancia de los dos lados.' } },
      { q: 'Dos triángulos rectángulos son congruentes por **H-C**: hipotenusas de 26 y un cateto de 10 en cada uno. El otro cateto de uno mide 24. ¿Y el del otro?', r: 24, c: 'DF = AC', e: { 26: 'Esa es la hipotenusa.', 10: 'Ese es el cateto que ya se conocía.' } }] },
      'Un punto de la mediatriz equidista de los extremos (18); uno de la bisectriz, de los lados (14); y en triángulos congruentes las partes correspondientes miden lo mismo (24).', 'Mediatriz: misma distancia a los extremos. Bisectriz: misma distancia a los lados. Congruentes: todo se repite.'),
    sol('P es un punto de la mediatriz del segmento AB, y M es el punto medio de AB. Demuestra que $PA \\cong PB$.', ['$AM \\cong MB$, porque M es [[punto medio]]', '$\\angle PMA \\cong \\angle PMB$, porque son [[ángulos rectos]]', '$PM \\cong PM$, porque es un [[lado común]]', '$\\triangle PMA \\cong \\triangle PMB$ por [[C-C]]', '$PA \\cong PB$, por ser [[partes correspondientes]]'], ['H-A', 'bisectriz', 'L-L-L'],
      'Los dos triángulos son rectángulos en M y tienen sus dos catetos congruentes (AM con MB y PM común): cateto-cateto. PA y PB son sus hipotenusas.', 'La mediatriz es perpendicular a AB en su punto medio: de ahí salen el ángulo recto y los dos trozos congruentes.'),
    err('De los triángulos ABC y DEF se sabe que $\\angle A \\cong \\angle D$, $\\angle B \\cong \\angle E$ y $BC \\cong EF$. ¿Son congruentes?', ['Hay dos pares de ángulos congruentes', 'Hay un par de lados congruentes: BC con EF', 'El lado BC está comprendido entre los ángulos A y B', 'Con esos datos se busca el criterio que aplica'], 2, ['El lado BC es opuesto al ángulo A: se aplica L-A-A', 'El lado BC está comprendido entre los ángulos A y C', 'El lado BC es opuesto al ángulo B: se aplica L-L-A'],
      'BC no toca al vértice A: es su lado opuesto. Dos ángulos y un lado opuesto a uno de ellos es L-A-A, y los triángulos sí son congruentes.', 'El lado comprendido entre A y B es AB. ¿Dónde queda BC respecto al ángulo A?'),
    opc('Dos triángulos rectángulos tienen las hipotenusas congruentes y un cateto del primero congruente con un cateto del segundo. Entonces:', ['no se puede asegurar que sean congruentes, porque es L-L-A', 'son congruentes por H-C', 'son congruentes por C-C', 'son congruentes por A-A-A'], 1, 'Hipotenusa y cateto es un criterio para triángulos rectángulos: el ángulo recto hace que L-L-A sí funcione.', 'Recuerda la lista de criterios propios de los triángulos rectángulos: uno de ellos usa la hipotenusa y un cateto.'),
  ]);

  return mundo('euc-triangulo', [l1, l2, l3, l4], [
    ['euc-triangulo-1', 'La bisectriz parte el ángulo del vértice en dos ángulos congruentes.', x('pie-notable', 'El lado BC mide **28**. Mueve el pie P hasta que AP sea la **bisectriz** del ángulo A.', { A: [18, 24], c: 28, pide: 'bisectriz', ini: 3 },
      'La bisectriz deja dos ángulos congruentes en A: eso pasa con P a 15 de B.', 'De las medidas que ves, usa la que habla de los ángulos en A.')],
    ['euc-triangulo-1', 'Cada triángulo tiene un nombre por sus lados y otro por sus ángulos.', x('dos-apellidos', 'Ponle al triángulo su nombre por los lados y su nombre por los ángulos.', { pts: [[0, 0], [6, 0], [0, 4]], fichas: TIPOS },
      'Tres marcas distintas: escaleno. Una esquina recta: rectángulo.', 'Cuenta las rayitas de cada lado y busca la esquina marcada.')],
    ['euc-triangulo-1', 'La altura es perpendicular al lado opuesto o a su prolongación.', opc('En el triángulo ABC, el segmento AH llega al lado BC formando con él un ángulo recto. AH es:', ['una mediana', 'una bisectriz', 'un lado', 'una altura'], 3, 'Caer a escuadra sobre el lado opuesto es lo que define a la altura.', 'Piensa cuál segmento notable se define con una perpendicular.')],
    ['euc-triangulo-2', 'L-A-L: dos lados y el ángulo comprendido entre ellos.', x('arma-lal', 'Arma DEF congruente con ABC usando L-A-L. El lado DE ya mide lo mismo que AB.', { c: 8, b: 3, g: 60, a: 7 },
      'Se copian el ángulo en A, de 60°, y el lado AC, de 3.', 'Copia los dos lados que forman el ángulo conocido.')],
    ['euc-triangulo-2', 'En triángulos congruentes, las partes correspondientes son congruentes.', x('partes-correspondientes', 'Los triángulos son congruentes y llevan las mismas marcas. Pon la parte que corresponde a cada una.', { corr: 'FDE', pide: ['∠B', 'AC', 'AB'], fichas: ['∠D', '∠E', '∠F', 'DE', 'EF', 'DF'], esp: true, gira: 40 },
      'A va con F, B con D y C con E: ∠B ≅ ∠D, AC ≅ FE y AB ≅ FD.', 'Sigue el color de los arcos y el número de rayitas.')],
    ['euc-triangulo-2', 'A-L-A: un lado y los dos ángulos adyacentes a él.', opc('De dos triángulos se sabe que $\\angle A \\cong \\angle D$, $AB \\cong DE$ y $\\angle B \\cong \\angle E$. Son congruentes por:', ['L-A-L', 'A-L-A', 'L-L-L', 'no se puede asegurar'], 1, 'El lado AB une los vértices A y B: está entre los dos ángulos. Es A-L-A.', 'Mira si el lado conocido une los dos ángulos conocidos.')],
    ['euc-triangulo-3', 'Cada lado es menor que la suma y mayor que la diferencia de los otros dos.', x('tercer-lado', 'Dos varillas miden **10** y **6**. ¿Entre qué enteros puede medir la tercera para que el triángulo cierre?', { a: 10, b: 6, max: 16 },
      'Más que $10 - 6 = 4$ y menos que $10 + 6 = 16$: de 5 a 15.', 'Halla la diferencia y la suma: la tercera queda entre ellas.')],
    ['euc-triangulo-3', 'A mayor lado se opone mayor ángulo, y viceversa.', x('angulos-por-lados', 'Los lados miden 7, 12 y 8 (la figura no está a escala). Ordena los ángulos.', { l: [7, 12, 8], fichas: RANGO },
      'Frente a 12 (AC) está B, el mayor; frente a 8 está C; frente a 7 está A, el menor.', 'Cada ángulo mira al lado que no lo toca.')],
    ['euc-triangulo-3', 'El ángulo exterior es mayor que cada interior no adyacente.', opc('Un ángulo exterior de un triángulo mide 100°. Uno de los ángulos interiores no adyacentes a él podría medir:', ['64°', '100°', '115°', '180°'], 0, 'Tiene que ser menor que 100°: de las opciones, solo 64°.', 'El exterior le gana a cada interior no adyacente.')],
    ['euc-triangulo-4', 'Todo punto de la mediatriz equidista de los extremos del segmento.', x('punto-equidista', 'Arrastra P hasta un punto a igual distancia de A y de B que no sea el punto medio.', { A: [3, 6], B: [9, 2], ini: [2, 2], sol: [4, 1] },
      'La mediatriz pasa por el punto medio y es perpendicular a AB.', 'Desde el punto medio, cambia de lugar los pasos de A a B.')],
    ['euc-triangulo-4', 'L-A-A, C-C, C-A, H-A y H-C; L-L-A y A-A-A no son criterios.', x('nombra-criterio', 'Pon el criterio que asegura la congruencia de cada par, o «ninguno». Solo el par 2 es de triángulos rectángulos.', { casos: [{ l: [0], a: [0, 1] }, { r: 1, l: [0, 1] }, { l: [0, 2], a: [0] }], fichas: ['L-A-A', 'C-C', 'ninguno', 'A-L-A', 'H-C', 'L-A-L'] },
      'Par 1: lado fuera de los dos ángulos, L-A-A. Par 2: dos catetos. Par 3: L-L-A, ninguno.', 'Mira si el lado está entre los ángulos, o el ángulo entre los lados.')],
    ['euc-triangulo-4', 'Todo punto de la bisectriz equidista de los lados del ángulo.', opc('Un punto T está en la bisectriz del ángulo XOY, a 9 cm del lado OX. Su distancia al lado OY es:', ['4.5 cm', '18 cm', '9 cm', 'no se puede saber'], 2, 'Los puntos de la bisectriz equidistan de los dos lados: 9 cm.', 'Recuerda qué propiedad tienen los puntos de la bisectriz.')],
  ]);
})());
;
//#archivo js/courses/euclidiana-cuadrilateros.js
// Geometría Euclidiana · mundo 4 «Paralelas y Cuadriláteros» (spec 2026-11-26-curso-euclidiana). Números y contextos propios.
EUC_MUNDOS.push((() => {
  const { leccion, mundo, x, sol, err, opc, guion } = EUC;

  // ------------------------------------------------------------------------------------------- 1 · paralelas y perpendiculares
  const l1 = leccion('euc-cuadrilateros-1', 'Paralelas y perpendiculares', guion(
    ['Una sola perpendicular', 'Por un punto pasa una y solo una recta perpendicular a una recta dada.'],
    ['La distancia', 'La distancia de un punto a una recta es el segmento perpendicular: es más corto que cualquier oblicua.'],
    ['Paralelas', 'Dos rectas de un plano que no se cortan son paralelas. Por un punto exterior a una recta pasa una sola paralela a ella.'],
    ['Perpendiculares a la misma recta', 'Dos rectas perpendiculares a una misma recta son paralelas entre sí.'],
    ['Paralelas a una tercera', 'Dos rectas paralelas a una tercera son paralelas entre sí; y una perpendicular a una de dos paralelas lo es a la otra.']), [
    x('pie-perpendicular', 'Desde el punto **P** se tiende un cable hasta la recta **r**. Corre el pie **F** hasta que el cable sea el **más corto** posible.', { o: [0, 1], d: [1, 0.5], n: 12, P: [4, 8], t0: 1 },
      'El segmento más corto de un punto a una recta es el de la perpendicular: cae a escuadra sobre r y mide $\\sqrt{20} \\approx 4.5$ cuadros. Cualquier oblicua mide más.', 'Mira los dos ángulos que el cable forma con la recta, a un lado y al otro del pie: ¿en qué posición quedan iguales?'),
    x('traza-paralela', 'La recta **r** pasa por los dos puntos marcados. Arrastra **D** para que la recta que pasa por **P** y por D sea **paralela** a r.', { A: [1, 1], B: [4, 2], P: [3, 5], ini: [8, 4] },
      'La recta r sube 1 cuadro por cada 3 que avanza. La paralela por P repite ese paso: de (3, 5) llega a (6, 6). Por P no pasa ninguna otra paralela a r.', 'Cuenta cuánto avanza y cuánto sube la recta r entre sus dos puntos, y repite ese mismo paso saliendo de P.'),
    x('traza-perpendicular', 'La recta dorada **r** es perpendicular a **t**. Sin copiar a r, arrastra **D** para trazar por **P** otra perpendicular a t.', { A: [1, 2], B: [5, 4], Q: [3, 3], P: [7, 5], ini: [10, 6] },
      'La recta t sube 1 por cada 2; la perpendicular gira ese paso un cuarto de vuelta: avanza 1 y baja 2, de (7, 5) a (8, 3) (o retrocede 1 y sube 2). Como las dos son perpendiculares a t, quedan paralelas.', 'Un cuarto de vuelta intercambia lo que se avanza con lo que se sube. Cuenta el paso de t y gíralo.'),
    x('paralelas-seguro', 'En un plano hay tres rectas distintas: **r**, **s** y **t**. Toca **todas** las condiciones que garantizan que r y s son **paralelas**.', { casos: [
      { t: 'r ⊥ t  y  s ⊥ t', si: true },
      { t: 'r corta a t  y  s corta a t', no: 'Cortar a la misma recta no basta: r y s pueden cortarse entre sí.' },
      { t: 'r ∥ t  y  s ∥ t', si: true },
      { t: 'r ⊥ t  y  s ∥ t', no: 'Si s es paralela a t y r es perpendicular a t, entonces r también es perpendicular a s.' },
      { t: 'r y s no tienen ningún punto común', si: true }],
    falta: 'Falta alguna condición que sí lo garantiza.', ok: 'Perpendiculares a una misma recta, paralelas a una tercera, o sin puntos comunes.' },
      'Dos perpendiculares a una misma recta son paralelas; dos paralelas a una tercera también; y no tener puntos comunes es la definición de paralelas en un plano.', 'Imagina cada caso con tres lápices sobre la mesa y pregúntate si r y s podrían llegar a cortarse.'),
    x('cuantas-rectas', 'En un plano, **r** es una recta y **P** un punto. Pon **cuántas** rectas hay de cada clase.', {
      et: ['Perpendiculares a r por P', 'Paralelas a r por P, exterior a r', 'Rectas por P que cortan a r', 'Perpendiculares a r, en total'],
      metas: ['una', 'una', 'infinitas', 'infinitas'], fichas: ['una', 'una', 'infinitas', 'infinitas', 'ninguna', 'dos'],
      mira: ['Por un punto pasa una sola perpendicular a una recta dada.', 'Postulado de las paralelas: por un punto exterior pasa una sola.', 'Cada punto de r, unido con P, da una recta distinta.', 'Por cada punto de r se levanta una perpendicular distinta.'],
      trampas: { '1:infinitas': 'Si la paralela se gira un poco, termina cortando a r: solo sirve una posición.', '1:ninguna': 'Siempre existe una paralela por un punto exterior, y es única.', '0:dos': 'Si hubiera dos perpendiculares por P, formarían un triángulo con dos ángulos rectos.' },
      ok: 'Una perpendicular y una paralela por cada punto; secantes, las que se quiera.' },
      'Por P pasa una sola perpendicular y, si P es exterior, una sola paralela. En cambio hay infinitas secantes por P, e infinitas perpendiculares a r (una por cada punto).', 'Fíjate en si la pregunta amarra la recta a un punto fijo o la deja libre.'),
    x('relacion-rectas', 'De cinco rectas de un plano solo se sabe lo que dice la tarjeta. Deduce la relación de cada pareja: **∥** o **⊥**.', {
      da: ['a ⊥ t', 'b ⊥ t', 'c ∥ b', 'd ⊥ c'], et: ['a y b', 'a y c', 'c y t', 'd y t'], metas: ['∥', '∥', '⊥', '∥'], fichas: ['∥', '∥', '∥', '⊥', '⊥', '∥'],
      lin: [[14, 104, 314, 104, 't'], [70, 124, 70, 14, 'a', 'la gr'], [150, 124, 150, 14, 'b', 'la gr'], [230, 124, 230, 14, 'c', 'lg gr'], [196, 44, 300, 44, 'd', 'lf gr']], esc: [[70, 104], [150, 104], [230, 104], [230, 44]],
      mira: ['Las dos son perpendiculares a t: dos perpendiculares a una misma recta son paralelas.', 'c es paralela a b, y b es paralela a la recta a: paralelas a una tercera.', 't es perpendicular a b; entonces también lo es a su paralela c.', 'd y t son perpendiculares a la misma recta, c.'],
      trampas: {}, ok: 'Todo sale de dos ideas: perpendiculares a una misma recta y paralelas a una tercera.' },
      'a ∥ b (perpendiculares a t); a ∥ c (paralelas a b); c ⊥ t (t es perpendicular a una de dos paralelas); d ∥ t (las dos perpendiculares a c).', 'Haz un dibujo aparte: empieza por t y ve agregando una recta por cada dato.'),
    x('sube-distancia', 'Sube a la distancia que responde cada pregunta. Puedes fallar **una** vez.', { tiros: [
      { q: 'De **P** salen hacia una recta tres segmentos, de 17, 15 y 19. Solo el de 15 llega a escuadra. ¿Cuál es la distancia de P a la recta?', r: 15, c: 'd(P, r)', e: { 17: 'Ese es una oblicua: mide más que la perpendicular.', 19: 'Ese es una oblicua: mide más que la perpendicular.' } },
      { q: 'Tres rectas paralelas: de **r** a **s** hay 8 y de **s** a **t** hay 13, con s en medio. ¿Qué distancia hay de r a t?', r: 21, c: '8 + 13', e: { 5: 'Con s en medio, las dos distancias se suman.' } },
      { q: 'Dos paralelas están a 34 de distancia. Un punto **entre** ellas queda a 9 de una. ¿A cuánto queda de la otra?', r: 25, c: '34 - 9', e: { 43: 'El punto está entre las dos: se resta.' } }] },
      'La distancia es el segmento perpendicular: 15. Entre paralelas la distancia es la misma en todas partes: $8 + 13 = 21$ y $34 - 9 = 25$.', 'La distancia siempre se mide a escuadra. Dibuja las paralelas y marca cada dato sobre una misma perpendicular.'),
    sol('En un plano, las rectas distintas r y s son perpendiculares a la recta t. Demuestra que r y s son paralelas.', [
      'Supongamos lo contrario, que r y s se cortan en un punto P: es el método [[indirecto]]',
      'Entonces por P pasarían [[dos]] rectas perpendiculares a t',
      'Pero por un punto pasa [[una sola]] perpendicular a una recta dada',
      'La suposición lleva a una contradicción: r y s son [[paralelas]]'], ['directo', 'infinitas', 'perpendiculares'],
      'Si se cortaran en P, por P habría dos perpendiculares a t, lo que contradice la unicidad de la perpendicular. Luego no se cortan.', 'Supón que sí se cortan y busca qué teorema conocido quedaría contradicho.'),
    err('Desde un punto P se mide hasta una pared recta en tres direcciones: 5 m, 4 m y 4.2 m. Solo la medida de 4 m forma ángulo recto con la pared. ¿Cuál es la distancia de P a la pared?', [
      'La distancia de un punto a una recta se mide sobre la perpendicular', 'El segmento perpendicular es el de 4 m', 'Las otras dos medidas son de segmentos oblicuos', 'Como hay tres medidas, la distancia es su promedio: 4.4 m'], 3,
      ['La distancia es 4 m: el segmento perpendicular es el más corto', 'La distancia es 5 m: se toma la medida mayor', 'La distancia es 4.2 m: se toma la medida del medio'],
      'La distancia es la medida del segmento perpendicular, 4 m; las oblicuas siempre miden más y no entran en la cuenta.', '¿Cuál de las tres medidas corresponde a la definición de distancia de un punto a una recta?'),
    opc('En un plano, la recta m es perpendicular a la recta k, y la recta n es paralela a m. Entonces las rectas n y k:', ['son paralelas', 'son perpendiculares', 'forman un ángulo de 45°', 'no se cortan'], 1,
      'Si una recta es perpendicular a una de dos paralelas, también es perpendicular a la otra: k ⊥ m y m ∥ n dan k ⊥ n.', 'Dibuja primero las dos paralelas y luego la recta que cae a escuadra sobre una de ellas.'),
  ]);

  // ------------------------------------------------------------------------------------------- 2 · ángulos entre paralelas y en polígonos
  const l2 = leccion('euc-cuadrilateros-2', 'Ángulos entre paralelas y en polígonos', guion(
    ['Los pares de ángulos', 'Una transversal que corta dos rectas forma ángulos alternos internos, alternos externos, correspondientes y colaterales.'],
    ['Si son paralelas', 'Entre paralelas, los alternos y los correspondientes son congruentes, y los colaterales son suplementarios.'],
    ['Y al revés', 'Si un par de alternos o de correspondientes es congruente, o los colaterales son suplementarios, las rectas son paralelas.'],
    ['El triángulo', 'Los ángulos interiores de un triángulo suman 180°, y un exterior mide la suma de los dos interiores no adyacentes.'],
    ['Polígonos', 'Los ángulos interiores de un polígono de n lados suman (n − 2) · 180°; los exteriores, uno por vértice, suman 360°.']), [
    x('cruce-ocho', 'Las dos rectas horizontales son **paralelas**. Con el ángulo que se da, pon los cuatro que faltan.', { a: 68, fichas: ['68°', '68°', '68°', '112°', '112°', '22°'] },
      'Correspondientes, alternos internos y opuestos por el vértice son congruentes: 68°. El colateral interior es su suplemento: $180^\\circ - 68^\\circ = 112^\\circ$.', 'Nombra cada pareja antes de poner la ficha: ¿es de las que son congruentes o de las que son suplementarias?'),
    x('nombra-pares', 'Una transversal corta dos rectas y forma ocho ángulos. Pon el **nombre** de cada pareja.', { pares: [[3, 6], [1, 5], [4, 6], [2, 7]], fichas: ['alternos internos', 'correspondientes', 'colaterales', 'alternos externos', 'op. por el vértice', 'correspondientes'] },
      '3 y 6 están adentro y a lados distintos: alternos internos. 1 y 5 ocupan la misma esquina: correspondientes. 4 y 6, adentro y del mismo lado: colaterales. 2 y 7, afuera y a lados distintos: alternos externos.', 'Para cada pareja responde dos cosas: ¿están entre las rectas o fuera?, ¿del mismo lado de la transversal o a lados distintos?'),
    x('endereza-paralela', 'El ángulo de arriba mide $100^\\circ$ y el de abajo es su **colateral interior**. Gira la recta ℓ₂ hasta que se pueda asegurar que ℓ₁ y ℓ₂ son **paralelas**.', { t: 80, modo: 'col', b0: 10 },
      'Si los colaterales interiores son suplementarios, las rectas son paralelas: el de abajo debe medir $180^\\circ - 100^\\circ = 80^\\circ$.', 'Los colaterales interiores no se comparan como los alternos. ¿Qué deben cumplir juntos los dos ángulos?'),
    x('tercer-angulo', 'Una cercha tiene forma de triángulo con los dos ángulos de la base **congruentes**, y el de arriba debe medir $96^\\circ$. Ajústala.', { top: 96 },
      'Los tres suman 180°: para los dos de la base quedan $180^\\circ - 96^\\circ = 84^\\circ$, es decir, 42° cada uno.', 'Quita el ángulo de arriba de la suma de los tres y reparte lo que queda.'),
    x('exterior-alcanza', 'Corre el vértice de la derecha hasta que el ángulo **exterior** mida $120^\\circ$.', { a: 65, ext: 120 },
      'El exterior mide la suma de los dos interiores no adyacentes: $65^\\circ + 55^\\circ = 120^\\circ$.', 'El exterior se arma con los dos ángulos interiores que no lo tocan.'),
    x('poligono-regular', 'El marco de un reloj es un polígono **regular** con ángulos interiores de $144^\\circ$. Elige cuántos lados tiene.', { ang: 144 },
      'Cada exterior mide $180^\\circ - 144^\\circ = 36^\\circ$ y todos suman 360°: $360 \\div 36 = 10$ lados. También $(10 - 2) \\cdot 180^\\circ \\div 10 = 144^\\circ$.', 'Piensa en el ángulo exterior de cada vértice: todos juntos completan una vuelta.'),
    x('lanza-angulo', 'El faro gira desde la derecha. Dale el ángulo que se pide y suéltalo. Puedes fallar **una** vez.', { tiros: [
      { q: 'Entre dos paralelas, un ángulo mide $55^\\circ$. Su **colateral interior**', r: 125, c: '180^\\circ - 55^\\circ', e: { 55: 'Los colaterales no son congruentes: son suplementarios.' } },
      { q: 'Cada ángulo **exterior** de un polígono regular de 18 lados', r: 20, c: '360^\\circ \\div 18', e: { 160: 'Ese es el interior: el exterior es lo que le falta para 180°.' } },
      { q: 'Un exterior de un triángulo mide $150^\\circ$ y un interior no adyacente, $85^\\circ$. El **otro** no adyacente', r: 65, c: '150^\\circ - 85^\\circ', e: { 30: 'Ese es el interior adyacente al exterior.' } }] },
      '$180 - 55 = 125$; $360 \\div 12 = 30$; $150 - 85 = 65$.', 'Colaterales: suplementarios. Exteriores de un polígono: suman 360°. Exterior de un triángulo: suma de los dos no adyacentes.'),
    sol('Demuestra que los ángulos interiores del triángulo ABC suman $180^\\circ$. Por C se traza la recta m paralela a AB; sobre m, a los lados del ángulo C, quedan los ángulos 1 y 2.', [
      'Por C pasa una sola paralela a AB: postulado de las [[paralelas]]',
      '$\\angle 1 \\cong \\angle A$ por ser [[alternos internos]] entre paralelas',
      '$\\angle 2 \\cong \\angle B$ por la misma razón',
      '$\\angle 1 + \\angle C + \\angle 2 =$ [[180°]] porque forman un ángulo [[llano]]',
      'Al sustituir: $\\angle A + \\angle C + \\angle B = 180^\\circ$'], ['correspondientes', 'recto', '360°', 'colaterales'],
      'La paralela por C copia los ángulos A y B como alternos internos; los tres juntos llenan un ángulo llano.', 'Los ángulos 1 y A quedan entre las paralelas, a lados distintos de la transversal AC.'),
    err('Se quiere hallar la suma de los ángulos interiores de un octágono partiéndolo en triángulos.', [
      'Desde un vértice se trazan todas las diagonales', 'Se forman tantos triángulos como lados: 8', 'Cada triángulo aporta $180^\\circ$ a la suma'], 1,
      ['Se forman dos triángulos menos que lados: 6', 'Se forman tantos triángulos como diagonales: 5', 'Se forma un triángulo más que lados: 9'],
      'Desde un vértice salen $n - 3$ diagonales y quedan $n - 2$ triángulos: $6 \\cdot 180^\\circ = 1\\,080^\\circ$.', 'Dibuja un cuadrilátero y un pentágono y cuenta los triángulos que salen desde un vértice.'),
    opc('Una transversal corta dos rectas y forma ángulos colaterales interiores de 72° y 108°. De las dos rectas se puede asegurar que:', ['son perpendiculares', 'se cortan del lado de esos ángulos', 'son paralelas', 'coinciden'], 2,
      '$72^\\circ + 108^\\circ = 180^\\circ$: si los colaterales interiores son suplementarios, las rectas son paralelas.', 'Suma los dos ángulos y recuerda el recíproco del teorema de los colaterales.'),
  ]);

  // ------------------------------------------------------------------------------------------- 3 · paralelogramos y trapecios
  const l3 = leccion('euc-cuadrilateros-3', 'Paralelogramos y trapecios', guion(
    ['Paralelogramo', 'Tiene los lados opuestos paralelos. Por eso sus lados y ángulos opuestos son congruentes, los consecutivos son suplementarios y las diagonales se bisecan.'],
    ['Cómo reconocerlo', 'Basta una de estas: lados opuestos congruentes, ángulos opuestos congruentes, diagonales que se bisecan, o un par de lados paralelos y congruentes.'],
    ['Rectángulo y rombo', 'En el rectángulo las diagonales son congruentes; en el rombo son perpendiculares y bisectrices de sus ángulos.'],
    ['Cuadrado', 'Es rectángulo y rombo a la vez: sus diagonales son congruentes, perpendiculares y se bisecan.'],
    ['Trapecio', 'Tiene un solo par de lados paralelos. En el isósceles, los lados no paralelos, los ángulos de cada base y las diagonales son congruentes.']), [
    x('cuarto-vertice', 'A, B y C son tres vértices seguidos de un **paralelogramo**. Arrastra el cuarto vértice, **D**, a su lugar.', { A: [-4, -1], B: [1, -3], C: [3, 2] },
      'Los lados opuestos son paralelos y congruentes: de B a A se retrocede 5 y se sube 2; lo mismo desde C lleva a D = (−2, 4).', 'El lado CD debe ser una copia del lado BA: mismo largo y misma inclinación.'),
    x('paralelogramo-especial', 'ABCD es un paralelogramo con la base AB fija, de 5 cuadros. Arrastra **C** hasta que sea un **rombo** sin ángulos rectos.', { A: [1, 1], B: [6, 1], ini: [8, 3], tipo: 'rombo' },
      'En el rombo los cuatro lados son congruentes: BC debe medir 5. Con 3 cuadros a la derecha y 4 hacia arriba, $\\sqrt{9 + 16} = 5$.', 'El lado BC debe medir lo mismo que AB. ¿Qué triángulo rectángulo de lados enteros tiene hipotenusa 5?'),
    x('diagonales-cruce', 'AC y BD son las diagonales de un cuadrilátero. Mueve el cruce **M** y desliza la diagonal BD hasta que ABCD sea un **paralelogramo**.', { n: 10, m: 8, g: 60, t0: 3, s0: 6 },
      'Si las diagonales se cortan en sus puntos medios, el cuadrilátero es un paralelogramo: $AM = MC = 5$ y $BM = MD = 4$.', 'En un paralelogramo, ¿en qué punto de cada diagonal queda el cruce? Cuenta las marcas a cada lado.'),
    x('angulos-paralelogramo', 'En el paralelogramo ABCD, el ángulo A mide $64^\\circ$. Pon la medida de los otros tres.', { a: 64, fichas: ['64°', '116°', '116°', '26°', '64°', '126°'] },
      'El opuesto es congruente: C = 64°. Los consecutivos son suplementarios: B = D = $180^\\circ - 64^\\circ = 116^\\circ$.', 'Los lados AD y BC son paralelos y AB es una transversal: ¿qué pareja de ángulos forman A y B?'),
    x('trapecio-isosceles', 'AB es la base mayor y D ya está puesto. Arrastra **C** para que ABCD sea un **trapecio isósceles**.', { A: [1, 1], B: [11, 1], D: [3, 6], ini: [7, 4] },
      'DC debe ser paralela a AB (a la misma altura que D) y BC congruente con AD: D está 2 cuadros adentro desde A, así que C queda 2 adentro desde B, en (9, 6).', 'Dos condiciones: una base paralela a la otra y los lados no paralelos congruentes. El trapecio isósceles tiene un eje de simetría.'),
    x('siempre-paralelogramo', 'De un cuadrilátero solo se sabe lo que dice cada tarjeta. Toca **todas** las que garantizan que es un **paralelogramo**.', { casos: [
      { t: 'Los lados opuestos son congruentes', si: true },
      { t: 'Las diagonales son congruentes', no: 'Un trapecio isósceles tiene las diagonales congruentes y no es un paralelogramo.' },
      { t: 'Las diagonales se bisecan', si: true },
      { t: 'Un par de lados paralelos y congruentes', si: true },
      { t: 'Un par paralelo y el otro congruente', no: 'Eso también lo cumple un trapecio isósceles: bases paralelas y lados congruentes.' },
      { t: 'Los ángulos opuestos son congruentes', si: true }],
    falta: 'Falta alguna condición que sí lo garantiza.', ok: 'Son los cuatro recíprocos que caracterizan al paralelogramo.' },
      'Lados opuestos congruentes, ángulos opuestos congruentes, diagonales que se bisecan, o un par de lados paralelos y congruentes: cada una basta. Las otras dos las cumple un trapecio isósceles.', 'Para descartar una tarjeta basta un contraejemplo: prueba con un trapecio isósceles.'),
    x('que-cuadrilatero', 'Cada renglón describe un cuadrilátero por sus lados o sus diagonales. Pon el nombre **más preciso**.', {
      et: ['Paralelogramo, diagonales ≅', 'Paralelogramo, diagonales ⊥', 'Un solo par de lados paralelos', 'Diagonales ≅, ⊥ y se bisecan'],
      metas: ['rectángulo', 'rombo', 'trapecio', 'cuadrado'], fichas: ['rectángulo', 'rombo', 'trapecio', 'cuadrado', 'paralelogramo', 'trapezoide'],
      mira: ['Un paralelogramo con diagonales congruentes es un rectángulo.', 'Un paralelogramo con diagonales perpendiculares es un rombo.', 'Con un solo par de lados paralelos es un trapecio.', 'Si se bisecan es paralelogramo; congruentes y perpendiculares: cuadrado.'],
      trampas: { '0:rombo': 'En el rombo las diagonales son perpendiculares; las congruentes son las del rectángulo.', '1:rectángulo': 'En el rectángulo las diagonales son congruentes; las perpendiculares son las del rombo.', '3:rombo': 'Además de perpendiculares son congruentes: es más que un rombo.', '3:rectángulo': 'Además de congruentes son perpendiculares: es más que un rectángulo.' },
      ok: 'Las diagonales delatan al cuadrilátero.' },
      'Diagonales congruentes en un paralelogramo: rectángulo. Perpendiculares: rombo. Las dos cosas: cuadrado. Un solo par de lados paralelos: trapecio.', 'Piensa en las diagonales de cada figura: ¿cuáles miden lo mismo?, ¿cuáles se cortan a escuadra?'),
    x('abre-marco', 'El marco articulado se abre con el ángulo que le des. Puedes fallar **una** vez.', { tiros: [
      { q: 'Un ángulo de un paralelogramo mide $115^\\circ$. Abre el marco con el ángulo **consecutivo**.', r: 65, c: '180^\\circ - 115^\\circ', e: { 115: 'Ese es el opuesto: el consecutivo es su suplemento.' } },
      { q: 'En un rombo, un ángulo mide $50^\\circ$. Abre el marco con el ángulo que forma la **diagonal** con un lado en ese vértice.', r: 25, c: '50^\\circ \\div 2', e: { 50: 'La diagonal del rombo es bisectriz: parte ese ángulo en dos.' } },
      { q: 'En un trapecio isósceles, un ángulo de la base mayor mide $70^\\circ$. Abre el marco con un ángulo de la **base menor**.', r: 110, c: '180^\\circ - 70^\\circ', e: { 70: 'Ese es el otro ángulo de la misma base: los de bases distintas son suplementarios.' } }] },
      '$180 - 115 = 65$; la diagonal del rombo biseca: $50 \\div 2 = 25$; entre las bases paralelas, colaterales: $180 - 70 = 110$.', 'Busca en cada figura las paralelas y la transversal: los ángulos consecutivos son colaterales interiores.'),
    sol('En el paralelogramo ABCD se traza la diagonal AC. Demuestra que los lados opuestos AB y CD son congruentes.', [
      '$\\angle BAC \\cong \\angle DCA$ por ser [[alternos internos]] entre $AB \\parallel CD$',
      '$\\angle BCA \\cong \\angle DAC$ por la misma razón, entre $BC \\parallel AD$',
      'AC es lado [[común]] de los triángulos ABC y CDA',
      '$\\triangle ABC \\cong \\triangle CDA$ por el criterio [[A-L-A]]',
      '$AB \\cong CD$ por ser lados [[correspondientes]] de triángulos congruentes'], ['L-L-L', 'colaterales', 'opuestos por el vértice'],
      'La diagonal es transversal de los dos pares de paralelas: da dos pares de alternos internos con el lado común entre ellos, que es A-L-A.', 'La diagonal parte al paralelogramo en dos triángulos: busca qué ángulos y qué lado comparten.'),
    err('Las dos diagonales de un cuadrilátero miden 10 cm. ¿Se puede asegurar que el cuadrilátero es un rectángulo?', [
      'En todo rectángulo las diagonales son congruentes', 'Este cuadrilátero tiene las diagonales congruentes', 'Por lo tanto, el cuadrilátero es un rectángulo'], 2,
      ['No se puede asegurar: falta saber que es un paralelogramo', 'Por lo tanto, el cuadrilátero es un rombo', 'Por lo tanto, el cuadrilátero es un cuadrado'],
      'El recíproco pide que sea un paralelogramo: un trapecio isósceles también tiene diagonales congruentes y no es rectángulo.', 'Se está usando un teorema al revés. ¿Con qué hipótesis vale su recíproco?'),
    opc('Las diagonales de un rombo miden 16 cm y 12 cm. Como se cortan perpendicularmente en sus puntos medios, cada lado del rombo mide:', ['14 cm', '20 cm', '28 cm', '10 cm'], 3,
      'Las mitades de las diagonales, 8 y 6, son catetos de un triángulo rectángulo cuya hipotenusa es el lado: $\\sqrt{64 + 36} = 10$.', 'Las diagonales parten al rombo en cuatro triángulos rectángulos congruentes.'),
  ]);

  // ------------------------------------------------------------------------------------------- 4 · rectas y puntos notables
  const l4 = leccion('euc-cuadrilateros-4', 'Rectas y puntos notables', guion(
    ['Paralela media', 'El segmento que une los puntos medios de dos lados de un triángulo es paralelo al tercer lado y mide la mitad.'],
    ['En el triángulo rectángulo', 'La mediana sobre la hipotenusa mide la mitad de ella; y si un ángulo mide 30°, el cateto opuesto es la mitad de la hipotenusa.'],
    ['Mediana del trapecio', 'Une los puntos medios de los lados no paralelos: es paralela a las bases y mide su semisuma.'],
    ['Baricentro', 'Las tres medianas se cortan en un punto situado a dos tercios de cada una, contando desde el vértice.'],
    ['Circuncentro, incentro y ortocentro', 'Las mediatrices se cortan en el punto que equidista de los vértices; las bisectrices, en el que equidista de los lados; las alturas, en el ortocentro.']), [
    x('paralela-media', 'En el triángulo ABC, **M** es el punto medio de AC y el lado AB mide **26**. Desliza **N** por CB hasta que MN sea **paralela** a AB.', { c: 26, n: 12, s0: 3 },
      'La paralela a un lado trazada por el punto medio de otro pasa por el punto medio del tercero: N parte a CB en 6 y 6, y MN mide $26 \\div 2 = 13$.', 'M parte su lado en dos partes iguales. ¿Cómo debe partir N al suyo para que MN no se incline?'),
    x('baricentro-desliza', 'La mediana **AM** mide **12**. Desliza **G** por ella hasta el **baricentro** del triángulo.', { n: 12, s0: 3 },
      'El baricentro está a dos tercios de la mediana desde el vértice: $AG = \\tfrac23 \\cdot 12 = 8$ y $GM = 4$.', 'El baricentro parte cada mediana en dos tramos, uno el doble del otro. ¿Cuál queda junto al vértice?'),
    x('centro-equidista', 'Tres antenas están en los vértices del triángulo. Arrastra la central hasta el punto que queda a **igual distancia de los tres vértices**.', { V: [[2, 2], [10, 2], [4, 8]], tipo: 'vertices', ini: [5, 5] },
      'Es el circuncentro, donde se cortan las mediatrices: la de AB es la vertical por (6, 2), y sobre ella el punto (6, 4) queda a $\\sqrt{20}$ de A, de B y de C.', 'Los puntos que equidistan de A y de B están en la mediatriz de AB. Empieza por ahí y luego compara con C.'),
    x('treinta-sesenta', 'Una rampa de **16** m se apoya en el piso. Sube o baja su punta hasta que forme $30^\\circ$ con el piso.', { c: 16, h0: 12 },
      'En el triángulo 30°-60°-90°, el cateto opuesto a 30° mide la mitad de la hipotenusa: $16 \\div 2 = 8$.', 'Ese triángulo es la mitad de uno equilátero: compara la altura de la punta con el largo de la rampa.'),
    x('medios-miden', 'Tres segmentos dorados: la mediana sobre la hipotenusa, una paralela media y la mediana de un trapecio. Pon cuánto mide cada uno.', {
      h: 34, b: 22, B: 15, b2: 9, et: ['mediana', 'paralela media', 'base media'], metas: ['17', '11', '12'], fichas: ['17', '11', '12', '24', '44', '6', '68'],
      mira: ['La mediana sobre la hipotenusa mide la mitad de la hipotenusa.', 'La paralela media mide la mitad del tercer lado.', 'La mediana del trapecio es la semisuma de las bases.'],
      trampas: { '2:24': 'Esa es la suma de las bases: falta partirla en dos.', '2:6': 'Esa es la diferencia de las bases: la mediana es la semisuma.', '0:68': 'Es la mitad de la hipotenusa, no el doble.', '1:44': 'Es la mitad del tercer lado, no el doble.' },
      ok: 'Dos mitades y un promedio.' },
      '$34 \\div 2 = 17$; $22 \\div 2 = 11$; $(15 + 9) \\div 2 = 12$.', 'En los dos triángulos el segmento dorado es una mitad; en el trapecio, un promedio.'),
    x('punto-de-que', 'Cada renglón describe un punto notable del triángulo. Pon su **nombre**.', {
      et: ['Corte de las medianas', 'Equidista de los vértices', 'Equidista de los lados', 'Corte de las alturas'],
      metas: ['baricentro', 'circuncentro', 'incentro', 'ortocentro'], fichas: ['baricentro', 'circuncentro', 'incentro', 'ortocentro', 'punto medio'],
      mira: ['Las medianas se cortan en el baricentro.', 'Está en las tres mediatrices: es el circuncentro.', 'Está en las tres bisectrices: es el incentro.', 'Las alturas se cortan en el ortocentro.'],
      trampas: { '1:incentro': 'El incentro equidista de los lados; de los vértices equidista el circuncentro.', '2:circuncentro': 'El circuncentro equidista de los vértices; de los lados equidista el incentro.', '0:ortocentro': 'El ortocentro es el corte de las alturas, no de las medianas.' },
      ok: 'Medianas, mediatrices, bisectrices y alturas: cada terna tiene su punto.' },
      'Medianas: baricentro. Mediatrices: circuncentro, que equidista de los vértices. Bisectrices: incentro, que equidista de los lados. Alturas: ortocentro.', 'La mediatriz reúne los puntos que equidistan de dos vértices; la bisectriz, los que equidistan de dos lados.'),
    x('trapecio-base', 'La base menor de un trapecio mide **7** y su mediana debe medir **12**. Estira la base mayor.', { b: 7, m: 12, B0: 9 },
      'La mediana es la semisuma de las bases: $\\tfrac{B + 7}{2} = 12$, así que $B = 24 - 7 = 17$.', 'La mediana es el promedio de las dos bases: si una está 5 por debajo de 12, ¿dónde debe estar la otra?'),
    x('lanza-escala', 'Manda el dron al número que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'La hipotenusa de un triángulo rectángulo mide 26. ¿Cuánto mide la **mediana** que llega a ella?', r: 13, c: '26 \\div 2', e: { 26: 'La mediana sobre la hipotenusa mide la mitad de ella.' } },
      { q: 'Una mediana de un triángulo mide 27. ¿A qué distancia del **vértice** está el baricentro?', r: 18, c: '\\tfrac23 \\cdot 27', e: { 9: 'Ese es el tramo que va del baricentro al lado.' } },
      { q: 'En un triángulo 30°-60°-90°, el cateto opuesto a $30^\\circ$ mide 14. ¿Cuánto mide la **hipotenusa**?', r: 28, c: '2 \\cdot 14', e: { 7: 'Al revés: la hipotenusa es el doble de ese cateto.' } }] },
      '$26 \\div 2 = 13$; $\\tfrac23 \\cdot 27 = 18$; $2 \\cdot 14 = 28$.', 'Mitad de la hipotenusa, dos tercios de la mediana y el doble del cateto opuesto a 30°.'),
    sol('En el triángulo ABC, M y N son los puntos medios de AB y AC, y BC mide 38 cm. La mediana AD mide 24 cm y G es el baricentro. Halla MN, AG y GD.', [
      'MN une dos puntos medios: es la [[paralela media]] y es paralela a BC',
      'Mide la mitad de BC: $38 \\div 2 =$ [[19]] cm',
      'G está a dos tercios desde el vértice: $AG = \\tfrac23 \\cdot 24 =$ [[16]] cm',
      'El resto de la mediana: $GD = 24 - 16 =$ [[8]] cm'], ['mediatriz', '76', '12'],
      'Paralela media: mitad del tercer lado, 19. Baricentro: 16 desde el vértice y 8 hasta el lado.', 'Una medida es una mitad; la otra, dos tercios contados desde el vértice.'),
    err('Las bases de un trapecio miden 10 cm y 18 cm. ¿Cuánto mide su mediana, el segmento que une los puntos medios de los lados no paralelos?', [
      'La mediana del trapecio es paralela a las bases', 'Su medida es la semidiferencia de las bases', 'Se reemplazan las dos bases en esa regla'], 1,
      ['Su medida es la semisuma de las bases: $\\tfrac{10 + 18}{2} = 14$ cm', 'Su medida es la suma de las bases: 28 cm', 'Su medida es la de la base mayor: 18 cm'],
      'La mediana mide la semisuma, 14 cm. La semidiferencia, 4 cm, es el segmento que une los puntos medios de las diagonales.', 'La mediana queda entre las dos bases: ¿puede medir menos que la base menor?'),
    opc('El punto de un triángulo que está a la misma distancia de sus tres lados es el:', ['incentro', 'circuncentro', 'baricentro', 'ortocentro'], 0,
      'Los puntos de una bisectriz equidistan de los lados del ángulo; el corte de las tres bisectrices, el incentro, equidista de los tres lados.', '¿Qué recta reúne a los puntos que equidistan de los dos lados de un ángulo?'),
  ]);

  return mundo('euc-cuadrilateros', [l1, l2, l3, l4], [
    ['euc-cuadrilateros-1', 'La distancia de un punto a una recta se mide sobre la perpendicular.', x('pie-perpendicular', 'Corre el pie **F** hasta que el segmento PF mida la **distancia** de P a la recta r.', { o: [0, 7], d: [1, -0.5], n: 12, P: [3, 3], t0: 10 },
      'La distancia es el segmento perpendicular: cae a escuadra sobre r y mide $\\sqrt5 \\approx 2.2$.', 'El segmento más corto forma ángulos iguales con la recta a ambos lados del pie.')],
    ['euc-cuadrilateros-1', 'Por un punto exterior a una recta pasa una sola paralela.', x('traza-paralela', 'Arrastra **D** para que la recta que pasa por **P** y por D sea **paralela** a r.', { A: [2, 7], B: [6, 5], P: [5, 2], ini: [9, 3] },
      'La recta r baja 1 por cada 2 que avanza; la paralela por P hace lo mismo: de (5, 2) a (7, 1).', 'Copia el paso de r, lo que avanza y lo que baja, saliendo desde P.')],
    ['euc-cuadrilateros-1', 'El segmento perpendicular es más corto que cualquier oblicua.', opc('Desde un punto exterior a una recta se trazan el segmento perpendicular, de 12 cm, y un segmento oblicuo. El oblicuo puede medir:', ['13 cm', '12 cm', '11 cm', '6 cm'], 0,
      'Toda oblicua mide más que la perpendicular: solo 13 cm supera a 12 cm.', 'Compara cada opción con la medida del segmento perpendicular.')],
    ['euc-cuadrilateros-2', 'Entre paralelas, los colaterales interiores son suplementarios.', x('conjugados-justos', 'Las rectas son paralelas. Inclina la transversal hasta que el colateral interior de arriba mida **30° más** que el de abajo.', { dif: 30 },
      '$x + (x + 30^\\circ) = 180^\\circ$: miden 75° y 105°.', 'Los dos colaterales suman 180°: reparte esa suma con 30° de diferencia.')],
    ['euc-cuadrilateros-2', 'Alternos internos congruentes obligan a que las rectas sean paralelas.', x('endereza-paralela', 'Los dos ángulos marcados son **alternos internos**. Gira la recta ℓ₂ hasta que se pueda asegurar que ℓ₁ y ℓ₂ son paralelas.', { t: 65, modo: 'alt', rot: -8, b0: -15 },
      'Si los alternos internos son congruentes, las rectas son paralelas: el de abajo debe medir 65°.', 'Compara las dos medidas: ¿qué deben cumplir los alternos internos?')],
    ['euc-cuadrilateros-2', 'Los ángulos interiores de un polígono suman (n − 2) · 180°.', opc('La suma de los ángulos interiores de un polígono es 1 980°. El polígono tiene:', ['11 lados', '13 lados', '12 lados', '15 lados'], 1,
      '$(n - 2) \\cdot 180^\\circ = 1\\,980^\\circ$ da $n - 2 = 11$: 13 lados.', 'Divide la suma entre 180° para saber cuántos triángulos hay.')],
    ['euc-cuadrilateros-3', 'Un paralelogramo con un ángulo recto es un rectángulo.', x('paralelogramo-especial', 'ABCD es un paralelogramo con el lado AB fijo. Arrastra **C** hasta que sea un **rectángulo**.', { A: [2, 1], B: [6, 3], ini: [7, 6], tipo: 'rectangulo' },
      'AB avanza 2 y sube 1; BC debe caer a escuadra: retrocede 1 y sube 2, hasta (5, 5).', 'Gira un cuarto de vuelta el paso de AB para trazar BC.')],
    ['euc-cuadrilateros-3', 'Si las diagonales se bisecan, el cuadrilátero es un paralelogramo.', x('diagonales-cruce', 'Mueve el cruce **M** y desliza la diagonal BD hasta que ABCD sea un **paralelogramo**.', { n: 12, m: 6, g: 110, t0: 9, s0: 2 },
      'El cruce debe ser punto medio de las dos: $AM = MC = 6$ y $BM = MD = 3$.', 'Cuenta las marcas a cada lado del cruce, en las dos diagonales.')],
    ['euc-cuadrilateros-3', 'El cuadrado reúne las propiedades del rectángulo y del rombo.', opc('Un paralelogramo cuyas diagonales son congruentes y además perpendiculares es un:', ['trapecio isósceles', 'rombo que no es cuadrado', 'cuadrado', 'rectángulo que no es cuadrado'], 2,
      'Diagonales congruentes: rectángulo. Perpendiculares: rombo. Las dos cosas a la vez: cuadrado.', 'Mira qué figura cumple cada propiedad por separado.')],
    ['euc-cuadrilateros-4', 'El incentro equidista de los tres lados del triángulo.', x('centro-equidista', 'Arrastra el punto hasta el lugar que queda a **igual distancia de los tres lados** del triángulo.', { V: [[2, 1], [10, 1], [2, 7]], tipo: 'lados', ini: [6, 2] },
      'Es el incentro: en (4, 3) queda a 2 cuadros de cada cateto y también a 2 de la hipotenusa.', 'Empieza por quedar a la misma distancia de los dos catetos y avanza por esa bisectriz.')],
    ['euc-cuadrilateros-4', 'El baricentro está a dos tercios de la mediana desde el vértice.', x('baricentro-desliza', 'La mediana **AM** mide **15**. Desliza **G** hasta el **baricentro**.', { n: 15, s0: 4 },
      '$AG = \\tfrac23 \\cdot 15 = 10$ y $GM = 5$.', 'El tramo junto al vértice es el doble del otro.')],
    ['euc-cuadrilateros-4', 'La mediana sobre la hipotenusa mide la mitad de la hipotenusa.', opc('Los catetos de un triángulo rectángulo miden 18 y 24. La mediana relativa a la hipotenusa mide:', ['21', '30', '12', '15'], 3,
      'La hipotenusa mide $\\sqrt{324 + 576} = 30$ y su mediana, la mitad: 15.', 'Halla primero la hipotenusa.')],
  ]);
})());
;
//#archivo js/courses/euclidiana-circunferencia.js
// Geometría Euclidiana · mundo 5 «euc-circunferencia» (spec 2026-11-26-curso-euclidiana). Números y contextos propios.
// Juegos en js/games/euc-escena-5.js; explicaciones en js/explora-euc-5.js.
EUC_MUNDOS.push((() => {
  const { leccion, mundo, x, sol, err, opc, guion } = EUC;

  const l1 = leccion('euc-circunferencia-1', 'Cuerdas, tangentes y posiciones relativas', guion(
    ['Radio, cuerda y diámetro', 'La circunferencia reúne los puntos a una misma distancia del centro: el radio. Una cuerda une dos de sus puntos, y la mayor de las cuerdas es el diámetro.'],
    ['Arcos', 'Un arco mide lo mismo que el ángulo central que lo interseca. Dos arcos seguidos se suman, y el arco mayor es lo que falta para 360°.'],
    ['La cuerda y el centro', 'El radio perpendicular a una cuerda la biseca, y biseca su arco. Cuerdas congruentes equidistan del centro.'],
    ['Tangente', 'Una recta es exterior, tangente o secante según su distancia al centro. La tangente es perpendicular al radio en el punto de tangencia, y los dos segmentos tangentes desde un punto exterior son congruentes.'],
    ['Dos circunferencias', 'Se comparan la distancia entre los centros con la suma y la resta de los radios: exteriores, tangentes, secantes, interiores o concéntricas.']), [
    x('nombra-circunferencia', 'En la figura hay cinco trazos numerados. Pon a cada número su **nombre**.', { pide: ['radio', 'diametro', 'cuerda', 'secante', 'tangente'], fichas: ['radio', 'diámetro', 'cuerda', 'secante', 'tangente', 'arco', 'apotema'] },
      'El radio sale del centro; la cuerda une dos puntos de la circunferencia y el diámetro es la que pasa por el centro; la secante corta en dos puntos y la tangente toca en uno solo.', 'Fíjate en cuántos puntos de la circunferencia toca cada trazo y en si pasa por el centro.'),
    x('arcos-suman', 'Los ángulos centrales $\\angle AOB$ y $\\angle BOC$ miden **75°** y **60°**. Pon la medida de cada arco.', { a: 75, b: 60, et: ['arco AB', 'arco BC', 'arco ABC', 'el resto'], ops: ['+', '=', ''], metas: ['75°', '60°', '135°', '225°'], fichas: ['75°', '60°', '135°', '225°', '150°', '285°', '15°'],
      mira: ['Un arco mide lo mismo que su ángulo central.', 'El arco BC mide lo que el ángulo BOC.', 'Dos arcos seguidos se suman.', 'El arco mayor es lo que le falta al menor para 360°.'], trampas: { '2:15°': 'Los arcos seguidos se suman, no se restan.', '3:285°': 'Quita de 360° el arco ABC completo, no solo un trozo.' }, ok: 'Cada arco mide lo que su ángulo central, y los arcos se suman.' },
      'Cada arco mide lo que su ángulo central: 75° y 60°. Juntos, $75^\\circ + 60^\\circ = 135^\\circ$, y el resto de la circunferencia mide $360^\\circ - 135^\\circ = 225^\\circ$.', 'El arco y su ángulo central tienen la misma medida; la circunferencia entera son 360°.'),
    x('cuerda-distancia', 'La circunferencia tiene radio **10**. Baja la cuerda hasta que mida **16**.', { r: 10, cuerda: 16 },
      'El radio perpendicular biseca la cuerda: media cuerda mide 8. Con el radio 10 de hipotenusa, la distancia es $\\sqrt{10^2 - 8^2} = 6$.', 'Traza el radio hasta un extremo de la cuerda: aparece un triángulo rectángulo con media cuerda.'),
    x('acerca-circulo', 'Un aro de radio **5** está fijo. Arrastra el centro de otro aro, de radio **3**, hasta donde los dos quedarían **tangentes interiores**.', { R: 5, r: 3, pos: 'ti' },
      'Tocarse por dentro exige que los centros estén a la resta de los radios: $5 - 3 = 2$. El punto de tangencia queda alineado con los dos centros.', 'El punto donde se tocan está en la misma recta que los dos centros: mide desde ahí cada radio.'),
    x('posicion-centros', 'Dos circunferencias tienen radios **7** y **4**. Según la distancia entre sus centros, pon cómo quedan.', { et: ['centros a 14', 'centros a 11', 'centros a 6', 'centros a 3', 'centros a 1'], metas: ['exteriores', 'tangentes ext.', 'secantes', 'tangentes int.', 'interiores'], fichas: ['exteriores', 'tangentes ext.', 'secantes', 'tangentes int.', 'interiores', 'concéntricas'],
      mira: ['14 es más que la suma de los radios, 11: ni se tocan.', '11 es justo la suma de los radios: se tocan por fuera.', '6 está entre la resta, 3, y la suma, 11: se cortan en dos puntos.', '3 es justo la resta de los radios: se tocan por dentro.', '1 es menos que la resta, 3: una queda dentro de la otra sin tocarla.'],
      trampas: { '4:concéntricas': 'Concéntricas solo si los centros coinciden: distancia 0.', '3:secantes': 'A distancia 3, que es 7 − 4, se tocan en un solo punto.' }, ok: 'Todo se decide comparando con la suma, 11, y la resta, 3.' },
      'La suma de los radios es 11 y la resta 3. Más de 11: exteriores; 11: tangentes exteriores; entre 3 y 11: secantes; 3: tangentes interiores; menos de 3: interiores.', 'Calcula primero la suma y la resta de los radios, y compara cada distancia con esos dos números.'),
    x('tangente-desde', 'El radio mide **5**. Aleja el punto P hasta que el segmento tangente PT mida **12**.', { r: 5, t: 12 },
      'La tangente es perpendicular al radio en T: el triángulo OTP es rectángulo y $OP = \\sqrt{5^2 + 12^2} = 13$.', 'El radio y la tangente forman un ángulo recto en T: OP es el lado que queda enfrente.'),
    x('tangentes-gemelas', 'La circunferencia toca los lados del triángulo en D, E y F. Se sabe que $AD = 4$, $BE = 6$ y $CF = 3$. Pon lo que falta.', { x: 4, y: 6, z: 3, et: ['AF', 'BD', 'CE', 'perímetro'], metas: ['4', '6', '3', '26'], fichas: ['4', '6', '3', '26', '13', '7', '10'],
      mira: ['AF y AD son los dos segmentos tangentes que salen de A: son congruentes.', 'BD y BE salen los dos de B: son congruentes.', 'CE y CF salen los dos de C: son congruentes.', 'Cada medida aparece dos veces en el borde del triángulo.'], trampas: { '3:13': 'Eso es la mitad: cada segmento tangente aparece dos veces.' }, ok: 'De cada vértice salen dos segmentos tangentes congruentes.' },
      'Los segmentos tangentes desde un mismo punto son congruentes: $AF = 4$, $BD = 6$, $CE = 3$. El perímetro es $2 \\cdot (4 + 6 + 3) = 26$.', 'Mira cada vértice como un punto exterior del que salen dos tangentes a la circunferencia.'),
    x('sube-distancia', 'Sube a la medida que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'Radio **25**; una cuerda está a **7** del centro. ¿Cuánto mide la cuerda?', r: 48, c: '2\\sqrt{25^2 - 7^2}', e: { 24: 'Esa es media cuerda: el radio perpendicular la parte en dos mitades.', 18: 'Restaste: radio, media cuerda y distancia forman un triángulo rectángulo.' } },
      { q: 'P está a **17** del centro de una circunferencia de radio **8**. ¿Cuánto mide el segmento tangente desde P?', r: 15, c: '\\sqrt{17^2 - 8^2}', e: { 9: 'Restaste: la tangente y el radio son catetos, va Pitágoras.', 25: 'Sumaste: la distancia al centro es la hipotenusa.' } },
      { q: 'Dos circunferencias de radios **9** y **4** son tangentes interiores. ¿A qué distancia están sus centros?', r: 5, c: '9 - 4', e: { 13: 'Esa distancia es para las tangentes exteriores.' } }] },
      '$625 - 49 = 576 = 24^2$, y la cuerda es el doble: 48. $289 - 64 = 225 = 15^2$. Y por dentro, la resta de los radios: 5.', 'En los dos primeros hay un triángulo rectángulo con el radio; en el tercero, piensa en la recta de los centros.'),
    sol('Desde un punto exterior P se trazan los segmentos tangentes PA y PB a una circunferencia de centro O. Demuestra que $PA \\cong PB$.',
      ['$OA \\cong OB$, porque los dos son [[radios]]', 'Los ángulos $\\angle OAP$ y $\\angle OBP$ son [[rectos]]: la tangente es perpendicular al radio en el punto de tangencia', 'El lado $OP$ es [[común]] a los triángulos $OAP$ y $OBP$', 'Los triángulos rectángulos son congruentes por [[H-C]], y por eso $PA \\cong PB$'],
      ['cuerdas', 'agudos', 'L-L-L'], 'Dos triángulos rectángulos con la hipotenusa OP común y un cateto congruente (el radio) son congruentes por hipotenusa-cateto: los otros catetos, PA y PB, también lo son.', 'Une O con A, con B y con P: salen dos triángulos. Busca qué tienen congruente.'),
    err('Una cuerda de 30 cm está en una circunferencia de 17 cm de radio. ¿A qué distancia del centro queda?',
      ['El radio perpendicular a la cuerda la biseca: cada mitad mide 15 cm', 'Radio, media cuerda y distancia forman un triángulo rectángulo de hipotenusa 17', 'Distancia: $17 - 15 = 2$ cm'], 2,
      ['Distancia: $\\sqrt{17^2 - 15^2} = 8$ cm', 'Distancia: $\\sqrt{17^2 + 15^2} \\approx 22.7$ cm', 'Distancia: $\\sqrt{30^2 - 17^2} \\approx 24.7$ cm'], 'En un triángulo rectángulo los lados no se restan: $289 - 225 = 64$, y la distancia es 8 cm.', 'Si es un triángulo rectángulo, ¿qué relación cumplen sus tres lados?'),
    opc('Una circunferencia tiene 12 cm de diámetro. Una recta pasa a 6 cm de su centro. Respecto a la circunferencia, la recta es:', ['secante', 'exterior', 'tangente', 'un diámetro'], 2,
      'El radio mide 6 cm. Una recta cuya distancia al centro es igual al radio toca la circunferencia en un solo punto: es tangente.', 'Compara la distancia de la recta al centro con el radio, no con el diámetro.'),
  ]);

  const l2 = leccion('euc-circunferencia-2', 'Ángulo central e inscrito', guion(
    ['Ángulo central', 'Tiene el vértice en el centro y mide lo mismo que el arco que interseca.'],
    ['Ángulo inscrito', 'Tiene el vértice sobre la circunferencia y sus lados son cuerdas. Mide la mitad del arco que interseca.'],
    ['El mismo arco', 'Todos los ángulos inscritos que intersecan el mismo arco son congruentes.'],
    ['Semicircunferencia', 'Un ángulo inscrito en una semicircunferencia es recto: interseca un arco de 180°.'],
    ['Cuadrilátero inscrito', 'Sus ángulos opuestos son suplementarios, porque entre los dos abarcan toda la circunferencia.']), [
    x('tres-miradas', 'El arco AB mide **100°**. Pon cuánto mide el ángulo $\\angle AOB$ (O es el centro), el $\\angle APB$ y el $\\angle AQB$.', { arco: 100, et: ['en O', 'en P', 'en Q'], metas: ['100°', '50°', '130°'], fichas: ['100°', '50°', '130°', '200°', '260°', '80°'],
      mira: ['O es el centro: el ángulo central mide lo que su arco.', 'P está en la circunferencia y abarca el arco AB: mide la mitad.', 'Q abarca el otro arco, el de 260°: mide su mitad.'], trampas: { '2:50°': 'Q no abarca el arco de 100°, sino el resto de la circunferencia.', '1:100°': 'Ese es el central. El inscrito mide la mitad.', '2:260°': 'Ese es el arco que abarca Q: falta la mitad.' }, ok: 'Central: el arco. Inscrito: la mitad del arco que abarca.' },
      'El central mide el arco: 100°. El inscrito en P, la mitad: 50°. Y Q abarca el arco restante, $360^\\circ - 100^\\circ = 260^\\circ$: mide 130°.', 'Para cada vértice, pregúntate dónde está y qué arco queda dentro del ángulo.'),
    x('inscrito-mitad', 'Mueve B hasta que el ángulo inscrito $\\angle APB$ mida **70°**.', { ang: 70 },
      'El inscrito mide la mitad del arco que interseca: para 70° hace falta un arco, y un central, de $2 \\cdot 70^\\circ = 140^\\circ$.', 'Lo que ves cambiar es el ángulo central, que mide lo mismo que el arco AB.'),
    x('mismo-arco', 'El ángulo dorado es inscrito y abarca el arco AB. Toca **todos** los vértices desde los que el arco AB se ve con ese mismo ángulo.', { A: 205, B: 335, P: 95, pts: [{ g: 40, si: true }, { c: true, no: 'R es el centro: ahí el ángulo es central y mide el arco entero, el doble.' }, { g: 152, si: true }, { g: 270, no: 'T está sobre el propio arco AB: desde ahí se abarca el otro arco, y el ángulo cambia.' }, { d: [0.32, -0.46], no: 'U no está sobre la circunferencia: ese ángulo no es inscrito, y abre más.' }],
      falta: 'Falta alguno: todo vértice sobre la circunferencia, del mismo lado de la cuerda AB, ve el arco igual.', ok: 'Los inscritos que abarcan el mismo arco son congruentes.' },
      'Los ángulos inscritos que intersecan el mismo arco son congruentes: sirven los vértices sobre la circunferencia, del lado opuesto al arco. El centro ve el doble.', 'Para medir la mitad del arco AB, el vértice debe estar sobre la circunferencia y fuera de ese arco.'),
    x('semicirculo-recto', 'Mueve B por la circunferencia hasta que el ángulo $\\angle APB$ sea **recto**.', { A: 210, P: 75 },
      'Un inscrito es recto cuando interseca un arco de 180°: la cuerda AB tiene que ser un diámetro, así que B queda opuesto a A.', 'Un ángulo de 90° es la mitad de 180°: ¿qué cuerda deja media circunferencia a cada lado?'),
    x('triangulo-arcos', 'Los vértices del triángulo parten la circunferencia en arcos de **100°**, **140°** y **120°**. Pon cada ángulo del triángulo.', { arcos: [100, 140, 120], fichas: ['70°', '60°', '50°', '100°', '140°', '120°'] },
      'Cada ángulo es inscrito y abarca el arco de enfrente: $\\angle A = 140^\\circ \\div 2 = 70^\\circ$, $\\angle B = 60^\\circ$ y $\\angle C = 50^\\circ$. Suman 180°.', 'El arco que abarca un ángulo es el que queda entre sus lados, lejos del vértice.'),
    x('cuadrilatero-inscrito', 'El cuadrilátero ABCD está inscrito en la circunferencia. Pon los dos ángulos que faltan.', { arcos: [90, 70, 80, 120], fichas: ['105°', '80°', '75°', '100°', '95°', '90°'] },
      'Los opuestos son suplementarios: $\\angle C = 180^\\circ - 75^\\circ = 105^\\circ$ y $\\angle D = 180^\\circ - 100^\\circ = 80^\\circ$.', 'Un ángulo y su opuesto abarcan, entre los dos, la circunferencia completa.'),
    x('razones-inscrito', 'PA es un diámetro. Pon la **razón** de cada paso para probar que $\\angle AOB = 2\\,\\angle P$.', { et: ['OP = OB', '∠P = ∠B', '∠AOB = ∠P + ∠B', '∠AOB = 2∠P'], metas: ['radios', 'triáng. isósceles', 'ángulo exterior', 'sustitución'], fichas: ['radios', 'triáng. isósceles', 'ángulo exterior', 'sustitución', 'alternos internos', 'L-A-L'],
      mira: ['OP y OB van del centro a la circunferencia.', 'En el triángulo POB dos lados son congruentes: a ellos se oponen ángulos congruentes.', '∠AOB es exterior al triángulo POB: vale la suma de los dos interiores no adyacentes.', 'Como ∠B mide lo mismo que ∠P, se reemplaza uno por otro.'], trampas: { '1:radios': 'Los radios son los lados; la igualdad de los ángulos sale de que el triángulo es isósceles.' }, ok: 'Radios, triángulo isósceles y ángulo exterior: el central es el doble del inscrito.' },
      'OP y OB son radios, así que el triángulo POB es isósceles y $\\angle P = \\angle B$. El ángulo AOB es exterior a ese triángulo: $\\angle P + \\angle B = 2\\,\\angle P$.', 'Mira el triángulo POB: ¿qué lados tiene congruentes y qué ángulo queda por fuera de él?'),
    x('lanza-angulo', 'Dale al faro el ángulo que se pide y suéltalo. Puedes fallar **una** vez.', { tiros: [
      { q: 'Un ángulo inscrito que interseca un arco de $150^\\circ$', r: 75, c: '150^\\circ \\div 2', e: { 150: 'Ese es el arco: el inscrito mide la mitad.' } },
      { q: 'El arco que interseca un ángulo inscrito de $55^\\circ$', r: 110, c: '2 \\cdot 55^\\circ', e: { 55: 'Ese es el ángulo: el arco es el doble.' } },
      { q: 'En un cuadrilátero inscrito, el ángulo opuesto a uno de $115^\\circ$', r: 65, c: '180^\\circ - 115^\\circ', e: { 115: 'Los opuestos no son iguales: son suplementarios.' } }] },
      '$150^\\circ \\div 2 = 75^\\circ$; $2 \\cdot 55^\\circ = 110^\\circ$; $180^\\circ - 115^\\circ = 65^\\circ$.', 'Inscrito: la mitad del arco. Arco: el doble del inscrito. Opuestos de un cuadrilátero inscrito: suman 180°.'),
    sol('AB es un diámetro de una circunferencia y C es otro de sus puntos. Si $\\angle ABC = 35^\\circ$, ¿cuánto mide el arco BC?',
      ['El ángulo $\\angle ACB$ está inscrito en una semicircunferencia: mide [[90]]°', 'En el triángulo ABC: $\\angle BAC = 180^\\circ - 90^\\circ - 35^\\circ =$ [[55]]°', 'El ángulo $\\angle BAC$ es inscrito e interseca el arco BC, que mide [[110]]°'],
      ['70', '27.5', '145'], 'El triángulo es rectángulo en C, así que $\\angle BAC = 55^\\circ$, y el arco que interseca es el doble: 110°.', 'Empieza por el ángulo en C: sus lados llegan a los extremos de un diámetro.'),
    err('Un ángulo central y un ángulo inscrito intersecan el mismo arco. El central mide 84°. ¿Cuánto mide el inscrito?',
      ['El central mide lo mismo que su arco: el arco es de 84°', 'El inscrito interseca ese mismo arco de 84°', 'Inscrito: $84^\\circ \\cdot 2 = 168^\\circ$'], 2,
      ['Inscrito: $84^\\circ \\div 2 = 42^\\circ$', 'Inscrito: $180^\\circ - 84^\\circ = 96^\\circ$', 'Inscrito: $84^\\circ$, igual que el central'], 'El inscrito mide la mitad del arco: 42°. El que es el doble es el central respecto al inscrito.', 'El vértice del inscrito está más lejos del arco que el centro: ¿abre más o abre menos?'),
    opc('En un cuadrilátero inscrito en una circunferencia, tres ángulos consecutivos miden 70°, 95° y 110°. El cuarto ángulo mide:', ['85°', '95°', '75°', '105°'], 0,
      'El cuarto ángulo es opuesto al de 95°, y los opuestos son suplementarios: $180^\\circ - 95^\\circ = 85^\\circ$.', 'Ubica cuál de los tres ángulos queda enfrente del que falta.'),
  ]);

  const l3 = leccion('euc-circunferencia-3', 'Ángulos interiores, exteriores y semiinscritos', guion(
    ['Semiinscrito', 'Lo forman una tangente y una cuerda que sale del punto de tangencia. Mide la mitad del arco que interseca.'],
    ['Ángulo interior', 'Lo forman dos cuerdas que se cortan dentro del círculo. Mide la semisuma de los arcos que intersecan él y su opuesto por el vértice.'],
    ['Ángulo exterior', 'Tiene el vértice fuera del círculo: dos secantes, una secante y una tangente, o dos tangentes. Mide la semidiferencia de los arcos intersecados.'],
    ['Dónde está el vértice', 'En el centro: el arco. Sobre la circunferencia: la mitad. Adentro: semisuma. Afuera: semidiferencia.']), [
    x('donde-vertice', 'Según dónde esté el vértice, el ángulo se calcula distinto con los arcos que interseca. Pon cada regla.', { et: ['en el centro', 'sobre la circunferencia', 'dentro del círculo', 'fuera del círculo'], metas: ['el arco', 'mitad del arco', 'semisuma', 'semidiferencia'], fichas: ['el arco', 'mitad del arco', 'semisuma', 'semidiferencia', 'doble del arco', 'suma de arcos'],
      mira: ['Con el vértice en el centro, el ángulo es central: mide lo que su arco.', 'Inscritos y semiinscritos tienen el vértice en la circunferencia: miden la mitad del arco.', 'Dos cuerdas que se cortan adentro: se promedian los dos arcos.', 'Con el vértice afuera, al arco lejano se le resta el cercano, y se saca la mitad.'], trampas: { '2:semidiferencia': 'Adentro los arcos se promedian; la resta es para el vértice de afuera.', '3:semisuma': 'Afuera se restan los arcos; la suma es para el vértice de adentro.' }, ok: 'Cuanto más lejos del arco está el vértice, menos abre el ángulo.' },
      'Central: el arco. Inscrito o semiinscrito: la mitad del arco. Interior: la semisuma de los dos arcos. Exterior: la semidiferencia.', 'Imagina que el vértice se aleja del arco: el ángulo se va cerrando.'),
    x('semiinscrito-abre', 'La recta es **tangente** en A. Mueve B hasta que el ángulo semiinscrito, entre la tangente y la cuerda AB, mida **80°**.', { ang: 80 },
      'El semiinscrito mide la mitad del arco que interseca: el arco AB debe medir $2 \\cdot 80^\\circ = 160^\\circ$.', 'El arco que cuenta es el que queda dentro del ángulo, entre la tangente y la cuerda.'),
    x('cuerdas-cruzan', 'Las cuerdas AC y BD se cortan dentro del círculo. El arco AB mide **50°**. Mueve D hasta que el ángulo que mira al arco AB mida **65°**.', { ab: 50, ang: 65 },
      'El ángulo interior es la semisuma: $\\tfrac{50^\\circ + x}{2} = 65^\\circ$, así que el arco CD mide $130^\\circ - 50^\\circ = 80^\\circ$.', 'Los dos arcos juntos deben sumar el doble del ángulo pedido.'),
    x('interior-o-exterior', 'En las dos figuras los arcos miden **100°** y **40°**. Pon el ángulo que forman las cuerdas (vértice adentro) y el que forman las secantes (vértice afuera).', { m: 100, n: 40, et: ['interior', 'exterior'], metas: ['70°', '30°'], fichas: ['70°', '30°', '140°', '60°', '50°'],
      mira: ['Adentro se promedian los arcos: suma y mitad.', 'Afuera se restan los arcos y se saca la mitad.'], trampas: { '0:140°': 'Sumaste los arcos, pero falta sacar la mitad.', '1:60°': 'Restaste los arcos, pero falta sacar la mitad.', '0:30°': 'Con el vértice adentro los arcos se suman: semisuma.', '1:70°': 'Con el vértice afuera los arcos se restan: semidiferencia.', '0:50°': 'Esa es la mitad de un solo arco: adentro cuentan los dos.' }, ok: 'Adentro, semisuma; afuera, semidiferencia.' },
      'Interior: $\\tfrac{100^\\circ + 40^\\circ}{2} = 70^\\circ$. Exterior: $\\tfrac{100^\\circ - 40^\\circ}{2} = 30^\\circ$.', 'Con los mismos arcos, el vértice de afuera está más lejos: su ángulo es el más cerrado.'),
    x('secantes-abren', 'Desde P salen dos secantes. El arco cercano mide **40°**. Ábrelas hasta que el ángulo en P mida **50°**.', { n: 40, ang: 50 },
      'El exterior es la semidiferencia: $\\tfrac{x - 40^\\circ}{2} = 50^\\circ$, así que el arco lejano mide $100^\\circ + 40^\\circ = 140^\\circ$.', 'La resta de los dos arcos debe ser el doble del ángulo pedido.'),
    x('tangentes-abren', 'Desde P salen dos tangentes. Mueve P hasta que el ángulo entre ellas mida **70°**.', { ang: 70 },
      'Los arcos suman 360° y su semidiferencia debe ser 70°: miden 250° y 110°, porque $\\tfrac{250^\\circ - 110^\\circ}{2} = 70^\\circ$.', 'Los dos arcos completan la circunferencia: busca la pareja cuya resta sea el doble del ángulo.'),
    x('gira-arco', 'Haz girar el punto hasta completar el arco que se pide. Puedes fallar **una** vez.', { tiros: [
      { q: 'Un ángulo semiinscrito mide $75^\\circ$. ¿Qué arco interseca?', r: 150, c: '2 \\cdot 75^\\circ', e: { 75: 'Ese es el ángulo: el arco es el doble.' } },
      { q: 'Dos cuerdas se cortan formando $80^\\circ$; uno de los arcos mide $60^\\circ$. ¿Y el otro?', r: 100, c: '2 \\cdot 80^\\circ - 60^\\circ', e: { 20: 'Restaste sin duplicar: el ángulo es la mitad de la suma.', 140: 'Sumaste: los dos arcos juntos hacen el doble del ángulo, 160°.' } },
      { q: 'Dos secantes forman $35^\\circ$ y el arco cercano mide $50^\\circ$. ¿Cuánto mide el lejano?', r: 120, c: '2 \\cdot 35^\\circ + 50^\\circ', e: { 85: 'Sumaste sin duplicar: el ángulo es la mitad de la resta.', 20: 'El arco lejano es el mayor de los dos.' } }] },
      '$2 \\cdot 75^\\circ = 150^\\circ$; $160^\\circ - 60^\\circ = 100^\\circ$; $70^\\circ + 50^\\circ = 120^\\circ$.', 'Duplica primero el ángulo: ese número es el arco, la suma de los arcos o su resta, según dónde esté el vértice.'),
    sol('Desde un punto exterior P se trazan dos tangentes a una circunferencia. El arco menor entre los puntos de tangencia mide 130°. ¿Cuánto mide el ángulo en P?',
      ['El arco mayor mide $360^\\circ - 130^\\circ =$ [[230]]°', 'El vértice está fuera del círculo: el ángulo es la [[semidiferencia]] de los arcos', 'Ángulo en P: $(230^\\circ - 130^\\circ) \\div 2 =$ [[50]]°'],
      ['semisuma', '100', '180'], 'Los arcos miden 230° y 130°; su semidiferencia es 50°. (También: el ángulo y el arco menor son suplementarios.)', 'Halla primero el otro arco: entre los dos completan la circunferencia.'),
    err('Dos cuerdas se cortan dentro de un círculo. El ángulo que forman y su opuesto por el vértice intersecan arcos de 110° y 50°. ¿Cuánto mide ese ángulo?',
      ['El vértice está dentro del círculo: es un ángulo interior', 'Interseca, con su opuesto por el vértice, los arcos de 110° y 50°', 'Ángulo: $(110^\\circ - 50^\\circ) \\div 2 = 30^\\circ$'], 2,
      ['Ángulo: $(110^\\circ + 50^\\circ) \\div 2 = 80^\\circ$', 'Ángulo: $110^\\circ + 50^\\circ = 160^\\circ$', 'Ángulo: $110^\\circ \\div 2 = 55^\\circ$'], 'Con el vértice adentro va la semisuma: 80°. La semidiferencia es para el vértice de afuera.', 'Compara con un ángulo inscrito: el vértice de adentro está más cerca del arco, así que abre más.'),
    opc('Una recta es tangente a una circunferencia en A, y AB es una cuerda. El arco AB que queda dentro del ángulo entre la tangente y la cuerda mide 136°. Ese ángulo mide:', ['136°', '44°', '272°', '68°'], 3,
      'Es un ángulo semiinscrito: mide la mitad del arco que interseca, $136^\\circ \\div 2 = 68^\\circ$.', 'El vértice está sobre la circunferencia, como en un ángulo inscrito.'),
  ]);

  return mundo('euc-circunferencia', [l1, l2, l3], [
    ['euc-circunferencia-1', 'El radio perpendicular a una cuerda la biseca: radio, media cuerda y distancia forman un triángulo rectángulo.',
      x('cuerda-distancia', 'La circunferencia tiene radio **13**. Baja la cuerda hasta que mida **10**.', { r: 13, cuerda: 10 }, 'Media cuerda mide 5: la distancia es $\\sqrt{13^2 - 5^2} = 12$.', 'Media cuerda, distancia y radio forman un triángulo rectángulo.')],
    ['euc-circunferencia-1', 'La tangente es perpendicular al radio en el punto de tangencia: la distancia al centro es una hipotenusa.',
      x('tangente-desde', 'El radio mide **8**. Aleja el punto P hasta que el segmento tangente PT mida **15**.', { r: 8, t: 15 }, 'Radio y tangente son catetos: $OP = \\sqrt{8^2 + 15^2} = 17$.', 'En el punto de tangencia hay un ángulo recto.')],
    ['euc-circunferencia-1', 'Dos circunferencias: compara la distancia entre los centros con la suma y la resta de los radios.',
      opc('Dos circunferencias de radios 8 cm y 3 cm tienen sus centros a 5 cm de distancia. Las circunferencias son:', ['tangentes interiores', 'secantes', 'tangentes exteriores', 'concéntricas'], 0, 'La distancia, 5, es justo la resta de los radios, $8 - 3$: se tocan por dentro.', 'Calcula la suma y la resta de los radios y compara.')],
    ['euc-circunferencia-2', 'El ángulo inscrito mide la mitad del arco que interseca; el central, el arco entero.',
      x('inscrito-mitad', 'Mueve B hasta que el ángulo inscrito $\\angle APB$ mida **50°**.', { ang: 50 }, 'El arco, y el central, deben medir $2 \\cdot 50^\\circ = 100^\\circ$.', 'El central que ves mide lo mismo que el arco AB.')],
    ['euc-circunferencia-2', 'En un cuadrilátero inscrito, los ángulos opuestos son suplementarios.',
      x('cuadrilatero-inscrito', 'El cuadrilátero ABCD está inscrito en la circunferencia. Pon los dos ángulos que faltan.', { arcos: [100, 60, 110, 90], fichas: ['95°', '80°', '85°', '100°', '90°', '105°'] }, '$\\angle C = 180^\\circ - 85^\\circ = 95^\\circ$ y $\\angle D = 180^\\circ - 100^\\circ = 80^\\circ$.', 'Cada ángulo y su opuesto suman 180°.')],
    ['euc-circunferencia-2', 'Un ángulo inscrito en una semicircunferencia es recto.',
      opc('AB es un diámetro de una circunferencia y C es otro de sus puntos, con $\\angle CAB = 28^\\circ$. El ángulo $\\angle CBA$ mide:', ['28°', '56°', '152°', '62°'], 3, 'El ángulo en C es recto, así que los otros dos suman 90°: $90^\\circ - 28^\\circ = 62^\\circ$.', 'Mira primero el ángulo en C: está inscrito en una semicircunferencia.')],
    ['euc-circunferencia-3', 'Ángulo interior (dos cuerdas que se cortan): semisuma de los arcos intersecados.',
      x('cuerdas-cruzan', 'Las cuerdas AC y BD se cortan dentro del círculo. El arco AB mide **70°**. Mueve D hasta que el ángulo que mira al arco AB mida **80°**.', { ab: 70, ang: 80 }, 'Los arcos deben sumar 160°: el arco CD mide $160^\\circ - 70^\\circ = 90^\\circ$.', 'La suma de los dos arcos es el doble del ángulo.')],
    ['euc-circunferencia-3', 'Ángulo exterior (secantes o tangentes): semidiferencia de los arcos intersecados.',
      x('tangentes-abren', 'Desde P salen dos tangentes. Mueve P hasta que el ángulo entre ellas mida **50°**.', { ang: 50 }, 'Los arcos miden 230° y 130°: $\\tfrac{230^\\circ - 130^\\circ}{2} = 50^\\circ$.', 'Los arcos completan 360° y su resta es el doble del ángulo.')],
    ['euc-circunferencia-3', 'Con el vértice afuera, los arcos se restan y se saca la mitad.',
      opc('Dos secantes trazadas desde un punto exterior intersecan en una circunferencia arcos de 124° y 38°. El ángulo que forman mide:', ['81°', '43°', '86°', '162°'], 1, 'Semidiferencia: $(124^\\circ - 38^\\circ) \\div 2 = 43^\\circ$.', 'El vértice está fuera del círculo: los arcos se restan.')],
  ]);
})());
;
//#archivo js/courses/euclidiana-metricas.js
// Geometría Euclidiana · mundo 6 «euc-metricas» Semejanza y Relaciones Métricas (spec 2026-11-26-curso-euclidiana). Números y contextos propios.
EUC_MUNDOS.push((() => {
  const { leccion, mundo, x, sol, err, opc, guion } = EUC;

  const l1 = leccion('euc-metricas-1', 'Segmentos proporcionales y Tales', guion(
    ['Razón y proporción', 'La razón entre dos segmentos es el cociente de sus medidas. Una proporción es la igualdad de dos razones.'],
    ['Extremos y medios', 'En toda proporción el producto de los extremos es igual al de los medios. Si los medios son iguales, ese valor es la media proporcional.'],
    ['Paralela a un lado', 'Una paralela a un lado de un triángulo divide los otros dos en segmentos proporcionales. Y si una recta los divide así, es paralela.'],
    ['Tales', 'Tres o más paralelas determinan segmentos proporcionales en dos transversales.'],
    ['Bisectriz', 'La bisectriz de un ángulo de un triángulo divide el lado opuesto en la razón de los lados adyacentes.']), [
    x('forman-proporcion', 'Cuatro segmentos forman una proporción cuando las dos razones son iguales. Toca **todas** las parejas que la forman.', { casos: [
      { t: '6 y 9 con 10 y 15', si: true },
      { t: '4 y 6 con 6 y 8', no: 'Entre 4 y 6 la razón es dos tercios; entre 6 y 8, tres cuartos. Sumar 2 no conserva la razón.' },
      { t: '8 y 12 con 14 y 21', si: true },
      { t: '5 y 10 con 9 y 20', no: '5 es la mitad de 10, pero 9 no es la mitad de 20.' },
      { t: '12 y 9 con 20 y 15', si: true }], falta: 'Falta alguna: simplifica cada razón y compara.', ok: 'En todas, las dos razones se simplifican a la misma fracción.' },
      '$\\tfrac69 = \\tfrac{10}{15} = \\tfrac23$, $\\tfrac{8}{12} = \\tfrac{14}{21} = \\tfrac23$ y $\\tfrac{12}{9} = \\tfrac{20}{15} = \\tfrac43$. En las otras dos, los productos en cruz no coinciden.',
      'Multiplica en cruz: en una proporción, extremos y medios dan el mismo producto.'),
    x('proporcion-propiedades', 'Se sabe que $\\tfrac{a}{b} = \\tfrac{c}{d}$. Completa cada igualdad que se deduce de ella.', { da: 'a/b = c/d',
      et: ['a·d =', 'a/c =', 'b/a =', '(a+b)/b ='], metas: ['b·c', 'b/d', 'd/c', '(c+d)/d'], fichas: ['b·c', 'b/d', 'd/c', '(c+d)/d', 'a·c', 'd/b', '(c+d)/c', 'c/d'],
      mira: ['El producto de los extremos es igual al de los medios.', 'Se pueden intercambiar los medios: lo de arriba sigue arriba.', 'Se pueden invertir las dos razones a la vez.', 'Si a un antecedente se le suma su consecuente, al otro también.'],
      trampas: { '0:a·c': 'Los extremos son a y d; los medios, b y c.', '1:d/b': 'Al intercambiar los medios queda a sobre c igual a b sobre d: nada se voltea.', '3:(c+d)/c': 'Abajo quedó b, que es un consecuente: en la otra razón va d.' },
      ok: 'De una proporción salen otras: productos en cruz, alternar, invertir y componer.' },
      'Productos en cruz: $a \\cdot d = b \\cdot c$. Alternando los medios, $\\tfrac{a}{c} = \\tfrac{b}{d}$; invirtiendo, $\\tfrac{b}{a} = \\tfrac{d}{c}$; componiendo, $\\tfrac{a+b}{b} = \\tfrac{c+d}{d}$.',
      'Prueba con números: 2/3 = 4/6. Mira cuáles de las igualdades siguen siendo ciertas con ellos.'),
    x('media-segmento', 'Ajusta **x** para que sea **media proporcional** entre los segmentos de 2 y 18: 2 es a x como x es a 18.', { a: 2, b: 18, max: 18 },
      'Los medios son iguales: $x \\cdot x = 2 \\cdot 18 = 36$, así que $x = 6$. Se comprueba: $\\tfrac26 = \\tfrac{6}{18}$.',
      'En una proporción, el producto de los medios es igual al de los extremos. Aquí los dos medios son x.'),
    x('paralela-lado', 'En el triángulo, D parte el lado AB en **6** y **4**, y el lado AC mide **15**. Lleva E hasta que DE quede **paralela** a BC.', { ad: 6, db: 4, ac: 15 },
      'La paralela conserva la razón: $\\tfrac{AD}{DB} = \\tfrac{AE}{EC} = \\tfrac64$. De 10 partes, 6 quedan arriba: $AE = \\tfrac{6}{10} \\cdot 15 = 9$ y $EC = 6$.',
      'Una paralela a un lado parte los otros dos en la misma razón. ¿En cuántas partes iguales queda cada lado?'),
    x('tales-corte', 'Tres paralelas cortan una transversal en trozos de **10** y **15**; en la otra, el primer trozo mide **6**. Pon el punto por donde pasa la **tercera** paralela.', { a: 10, b: 15, c: 6 },
      'Por Tales, $\\tfrac{10}{15} = \\tfrac{6}{x}$: $x = \\tfrac{15 \\cdot 6}{10} = 9$.',
      'La razón entre los dos trozos es la misma en las dos transversales, aunque los trozos no midan igual.'),
    x('bisectriz-corta', 'AB mide **6**, AC mide **9** y BC mide **10**. Lleva D al punto donde la **bisectriz** del ángulo A corta al lado BC.', { ab: 6, ac: 9, bc: 10 },
      '$\\tfrac{BD}{DC} = \\tfrac{AB}{AC} = \\tfrac69 = \\tfrac23$: de 5 partes, 2 son de BD. $BD = \\tfrac25 \\cdot 10 = 4$ y $DC = 6$.',
      'La bisectriz no llega al punto medio: reparte el lado opuesto según los dos lados que forman el ángulo.'),
    x('sube-distancia', 'Sube a la medida que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'Halla la cuarta proporcional: $\\tfrac{4}{10} = \\tfrac{14}{x}$.', r: 35, c: '\\tfrac{10 \\cdot 14}{4}', e: { 20: 'Sumaste 6 a cada término: en una proporción se multiplica.' } },
      { q: 'Una paralela a la base de un triángulo deja en un lado **8** arriba y **12** abajo; en el otro lado quedan **14** arriba. ¿Cuánto queda abajo?', r: 21, c: '\\tfrac{12 \\cdot 14}{8}', e: { 18: 'Sumaste 4: los trozos guardan la razón, no la diferencia.' } },
      { q: 'Dos lados de un triángulo miden **12** y **18**, y el tercero, **25**. La bisectriz del ángulo que forman lo corta. ¿Cuánto mide el trozo junto al lado de 18?', r: 15, c: '\\tfrac{18}{30} \\cdot 25', e: { 10: 'Ese es el trozo junto al lado de 12.' } }] },
      '$140 \\div 4 = 35$; $168 \\div 8 = 21$; el tercer lado queda en 30 partes y 18 son del trozo junto al lado de 18: 15.',
      'En los tres casos hay una proporción: escribe las dos razones y multiplica en cruz.'),
    sol('En el triángulo $ABC$, D está en AB, E está en AC y $DE \\parallel BC$. Si $AD = 9$, $DB = 6$ y $EC = 8$, ¿cuánto mide AC?',
      ['Como $DE \\parallel BC$, vale el teorema [[fundamental]] de la proporcionalidad: $\\tfrac{AD}{DB} = \\tfrac{AE}{EC}$', 'Entonces $\\tfrac{9}{6} = \\tfrac{AE}{8}$, y $AE =$ [[12]]', 'Por tanto $AC = AE + EC =$ [[20]]'], ['de la bisectriz', '11', '17'],
      '$AE = \\tfrac{9 \\cdot 8}{6} = 12$ y $AC = 12 + 8 = 20$.', 'La paralela a un lado divide los otros dos en segmentos proporcionales: arma la proporción con los cuatro trozos.'),
    err('En el triángulo $PQR$, la bisectriz del ángulo P corta a QR en S. Si $PQ = 8$, $PR = 12$ y $QR = 15$, halla QS.',
      ['Por el teorema de la bisectriz, $\\tfrac{QS}{SR} = \\tfrac{PQ}{PR} = \\tfrac{8}{12}$', 'La razón se simplifica: $\\tfrac{QS}{SR} = \\tfrac23$', 'Entonces QS son 2 de las 3 partes de QR: $QS = \\tfrac23 \\cdot 15 = 10$'], 2,
      ['QR queda en $2 + 3 = 5$ partes: $QS = \\tfrac25 \\cdot 15 = 6$', 'Entonces $QS = 15 - 12 = 3$', 'S es el punto medio de QR: $QS = 7.5$'],
      'La razón 2 a 3 compara los dos trozos entre sí, no un trozo con el lado entero: son 5 partes, $QS = 6$ y $SR = 9$.', 'Si dos trozos están en razón 2 a 3, ¿en cuántas partes iguales queda dividido el lado completo?'),
    opc('Tres calles paralelas cortan dos avenidas. En la primera avenida, los tramos entre calles miden 60 m y 90 m. En la segunda, el tramo que corresponde al de 60 m mide 80 m. El otro tramo de la segunda avenida mide:', ['110 m', '120 m', '53.3 m', '135 m'], 1,
      '$\\tfrac{60}{90} = \\tfrac{80}{x}$: $x = \\tfrac{90 \\cdot 80}{60} = 120$ m.', 'Por Tales, la razón entre los dos tramos es la misma en las dos avenidas.'),
  ]);

  const l2 = leccion('euc-metricas-2', 'Semejanza de triángulos', guion(
    ['Misma forma', 'Dos polígonos son semejantes si sus ángulos correspondientes son congruentes y sus lados correspondientes son proporcionales.'],
    ['Razón de semejanza', 'Es el cociente entre dos lados homólogos: el número por el que se multiplica cada lado.'],
    ['Criterio A-A', 'Dos triángulos con dos ángulos respectivamente congruentes son semejantes.'],
    ['L-A-L y L-L-L', 'También lo son si tienen un ángulo congruente comprendido entre lados proporcionales, o los tres lados proporcionales.'],
    ['Lo que hereda la razón', 'Alturas, medianas y perímetros homólogos guardan la misma razón que los lados.']), [
    x('foto-fiel', 'Un rectángulo mide 4 de ancho por 3 de alto. Estira la copia hasta que mida **7.5 de alto** y siga siendo **semejante** al original.', { w0: 4, h0: 3, h: 7.5 },
      'La razón de semejanza es $7.5 \\div 3 = 2.5$: el ancho debe medir $4 \\cdot 2.5 = 10$.',
      'En polígonos semejantes todos los lados se multiplican por el mismo número. Hállalo con los dos altos.'),
    x('criterio-semejanza', 'Con los datos marcados, ¿qué criterio asegura que cada pareja de triángulos es **semejante**? Los dibujos no están a escala.', {
      pares: [{ a: { g: ['50°', '60°'] }, b: { g: ['50°', '', '70°'] } }, { a: { l: ['4', '', '6'], g: ['40°'] }, b: { l: ['6', '', '9'], g: ['40°'] } }, { a: { l: ['4', '5', '6'] }, b: { l: ['10', '12.5', '15'] } }],
      metas: ['A-A', 'L-A-L', 'L-L-L'], fichas: ['A-A', 'L-A-L', 'L-L-L', 'ninguno', 'L-L-A'],
      mira: ['Calcula el tercer ángulo de cada triángulo: resultan los mismos tres.', 'El ángulo de 40° está entre los dos lados dados, y esos lados son proporcionales.', 'No hay ángulos marcados: compara las tres razones entre lados.'],
      trampas: { '0:ninguno': 'Sí lo son: al primero le falta 70° y al segundo, 60°. Tienen los mismos ángulos.', '1:L-L-A': 'Ese no es un criterio. Aquí el ángulo queda entre los dos lados: lado, ángulo, lado.' },
      ok: 'Dos ángulos; un ángulo entre lados proporcionales; o los tres lados proporcionales.' },
      'En la primera los ángulos son 50°, 60° y 70° en ambos (A-A). En la segunda, $\\tfrac46 = \\tfrac69$ con el mismo ángulo comprendido (L-A-L). En la tercera, $\\tfrac{10}{4} = \\tfrac{12.5}{5} = \\tfrac{15}{6}$ (L-L-L).',
      'Mira qué se conoce de cada pareja: solo ángulos, solo lados o dos lados con el ángulo que forman.'),
    x('siempre-semejantes', 'Toca **todas** las parejas de figuras que son semejantes **siempre**, sin necesidad de más datos.', { casos: [
      { t: 'Dos triángulos equiláteros', si: true },
      { t: 'Dos triángulos isósceles', no: 'Un isósceles puede ser puntiagudo y otro achatado: falta un ángulo congruente.' },
      { t: 'Dos triángulos rectángulos con 35°', si: true },
      { t: 'Dos rectángulos', no: 'Tienen los mismos ángulos, pero sus lados pueden no ser proporcionales.' },
      { t: 'Dos cuadrados', si: true },
      { t: 'Dos rombos', no: 'Sus lados son proporcionales, pero sus ángulos pueden ser distintos.' }], falta: 'Falta alguna: busca las que tienen los ángulos fijos y los lados proporcionales.', ok: 'Ángulos congruentes y lados proporcionales: las dos condiciones a la vez.' },
      'Los equiláteros siempre tienen tres ángulos de 60°; los rectángulos con 35° comparten dos ángulos (A-A); los cuadrados tienen ángulos rectos y lados iguales. A las demás parejas les puede fallar una de las dos condiciones.',
      'Semejantes: ángulos correspondientes congruentes y lados correspondientes proporcionales. Busca un contraejemplo para cada pareja.'),
    x('arma-semejante', 'El triángulo pequeño tiene lados **4**, **5** y **6**. La base del grande mide **9** y es homóloga a la de 6. Ajusta los otros dos lados hasta que sea **semejante**.', { t: [4, 5, 6], c1: 9, min: 3, max: 10, v: [5, 5] },
      'La razón de semejanza es $9 \\div 6 = 1.5$: los otros lados miden $4 \\cdot 1.5 = 6$ y $5 \\cdot 1.5 = 7.5$. Con los tres lados proporcionales, los ángulos coinciden (L-L-L).',
      'Compara las dos bases para hallar la razón de semejanza; después aplícala a cada lado.'),
    x('sombra-poste', 'Una vara de **2 m** proyecta una sombra de **3 m**. A la misma hora, la sombra de un poste mide **9 m**. Dale al poste su altura.', { h0: 2, s0: 3, s: 9 },
      'Los rayos del sol son paralelos: los dos triángulos rectángulos tienen los mismos ángulos (A-A). $\\tfrac{h}{9} = \\tfrac{2}{3}$, así que $h = 6$ m.',
      'Vara y poste forman con sus sombras triángulos semejantes: compara lados homólogos.'),
    x('semejantes-partes', 'Los dos triángulos son **semejantes** y sus bases homólogas miden **10** y **15**. Del pequeño se conocen la altura, la mediana y el perímetro. Pon los del grande.', { l0: 10, l1: 15, h0: 4.8, m0: 5, p0: 24, fichas: ['7.2', '7.5', '36', '9.8', '10', '29', '54'] },
      'La razón de semejanza es $\\tfrac{15}{10} = 1.5$: altura $4.8 \\cdot 1.5 = 7.2$, mediana $5 \\cdot 1.5 = 7.5$ y perímetro $24 \\cdot 1.5 = 36$.',
      'En triángulos semejantes, las alturas, las medianas y los perímetros guardan la misma razón que los lados.'),
    x('lanza-escala', 'Manda el dron al número que responde. Puedes fallar **una** vez.', { tiros: [
      { q: 'Dos triángulos semejantes tienen lados homólogos de **6** y **15**. Otro lado del pequeño mide 8: ¿cuánto mide su homólogo?', r: 20, c: '8 \\cdot \\tfrac{15}{6}', e: { 17: 'Sumaste 9: los lados homólogos se multiplican por la razón.' } },
      { q: 'La razón de semejanza es $\\tfrac32$ y el perímetro del triángulo pequeño es **18**. ¿Cuál es el perímetro del grande?', r: 27, c: '18 \\cdot \\tfrac32', e: { 12: 'Ese sería más pequeño: el grande sale de multiplicar por tres medios.' } },
      { q: 'Las alturas homólogas de dos triángulos semejantes miden **4** y **10**. La mediana del pequeño mide 6: ¿y la del grande?', r: 15, c: '6 \\cdot \\tfrac{10}{4}', e: { 12: 'Sumaste 6: la mediana va en la misma razón que las alturas.' } }] },
      '$8 \\cdot 2.5 = 20$; $18 \\cdot 1.5 = 27$; $6 \\cdot 2.5 = 15$.',
      'Halla primero la razón de semejanza con el par de medidas homólogas que conoces.'),
    sol('En el triángulo $ABC$ se traza $DE \\parallel BC$, con D en AB y E en AC. Demuestra que $\\triangle ADE \\sim \\triangle ABC$ y halla DE si $AD = 4$, $AB = 10$ y $BC = 15$.',
      ['El ángulo A es [[común]] a los dos triángulos', '$\\angle ADE \\cong \\angle ABC$ por ser [[correspondientes]] entre paralelas', 'Entonces los triángulos son semejantes por el criterio [[A-A]]', 'Lados homólogos: $\\tfrac{DE}{BC} = \\tfrac{AD}{AB}$, así que $DE = \\tfrac{4}{10} \\cdot 15 =$ [[6]]'], ['alternos internos', 'L-L-L', '9', 'recto'],
      'Con un ángulo común y un par de correspondientes congruentes basta (A-A). La razón es $\\tfrac{4}{10}$, y $DE = 6$.', 'Para la semejanza bastan dos ángulos. Busca uno que compartan y otro que repitan las paralelas.'),
    err('Un triángulo tiene lados 6, 8 y 12; otro, lados 9, 12 y 16. ¿Son semejantes?',
      ['Se comparan los lados homólogos, de menor a mayor', '$\\tfrac{9}{6} = 1.5$ y $\\tfrac{12}{8} = 1.5$', '$\\tfrac{16}{12} = 1.5$, así que son semejantes por L-L-L'], 2,
      ['$\\tfrac{16}{12} \\approx 1.33$: la tercera razón es distinta, así que no son semejantes', '$\\tfrac{16}{12} = 1.5$, así que son semejantes por L-A-L', '$\\tfrac{12}{16} = 0.75$, así que son semejantes por A-A'],
      'Para L-L-L las tres razones deben coincidir, y $16 \\div 12$ no da 1.5: no son semejantes.', 'Dos razones iguales no bastan cuando solo se conocen lados: revisa la tercera división.'),
    opc('Un triángulo tiene lados 5, 7 y 9. Otro triángulo, semejante a él, tiene perímetro 63. El lado mayor del segundo triángulo mide:', ['21', '15', '27', '51'], 2,
      'El primero tiene perímetro 21 y $63 \\div 21 = 3$: el lado mayor mide $9 \\cdot 3 = 27$.', 'Los perímetros guardan la misma razón que los lados homólogos.'),
  ]);

  const l3 = leccion('euc-metricas-3', 'Pitágoras y el triángulo rectángulo', guion(
    ['Proyecciones', 'La altura sobre la hipotenusa la divide en dos segmentos: las proyecciones de los catetos.'],
    ['La altura', 'La altura sobre la hipotenusa es media proporcional entre las dos proyecciones.'],
    ['Cada cateto', 'Cada cateto es media proporcional entre la hipotenusa y su proyección sobre ella.'],
    ['Pitágoras', 'El cuadrado de la hipotenusa es la suma de los cuadrados de los catetos; y si tres lados lo cumplen, el triángulo es rectángulo.'],
    ['Dos triángulos notables', 'En el de 45°-45°-90° la hipotenusa es el cateto por raíz de 2; en el de 30°-60°-90° los lados son x, x por raíz de 3 y 2x.']), [
    x('altura-hipotenusa', 'La hipotenusa mide **13**. Mueve el vértice del ángulo recto hasta que la altura sobre la hipotenusa mida **6**, con la proyección menor a la izquierda.', { c: 13, h: 6 },
      '$h^2 = m \\cdot n$: se buscan dos números que sumen 13 y cuyo producto sea 36. Son 4 y 9.',
      'El cuadrado de la altura es el producto de las dos proyecciones, y las dos juntas completan la hipotenusa.'),
    x('cateto-proyeccion', 'La hipotenusa mide **25**. Mueve el vértice del ángulo recto hasta que el cateto de la izquierda mida **15**.', { c: 25, a: 15 },
      '$a^2 = c \\cdot m$: $225 = 25 \\cdot m$, así que su proyección mide 9. La otra mide 16 y el otro cateto, 20, porque $20^2 = 25 \\cdot 16$.',
      'El cuadrado de un cateto es la hipotenusa por la proyección de ese cateto sobre ella.'),
    x('cuadrado-catetos', 'El cuadrado construido sobre la hipotenusa debe valer **89**, y los dos catetos deben ser mayores que 2. Mueve las puntas de los catetos.', { c2: 89, mas: 2 },
      '$5^2 + 8^2 = 25 + 64 = 89$: los cuadrados de los catetos llenan el de la hipotenusa.',
      'Haz la lista de los cuadrados perfectos y busca dos que sumen lo pedido.'),
    x('cateto-falta', 'Un cable de **29 m** baja tenso desde la punta de un mástil hasta un punto del suelo a **20 m** del pie. Dale al mástil su altura.', { c: 29, b: 20 },
      'El cable es la hipotenusa: $29^2 - 20^2 = 841 - 400 = 441 = 21^2$. El mástil mide 21 m.',
      'El cable es el lado opuesto al ángulo recto: para hallar un cateto se restan los cuadrados.'),
    x('que-triangulo-es', 'Con solo los tres lados se sabe qué clase de triángulo es. Pon a cada terna su nombre.', {
      et: ['lados 9, 12 y 15', 'lados 5, 6 y 7', 'lados 4, 7 y 9', 'lados 8, 15 y 17'], metas: ['rectángulo', 'acutángulo', 'obtusángulo', 'rectángulo'], fichas: ['rectángulo', 'rectángulo', 'acutángulo', 'obtusángulo', 'acutángulo', 'no cierra'],
      mira: ['81 + 144 da justo 225: se cumple Pitágoras.', '25 + 36 es 61, más que 49: el ángulo mayor no alcanza a ser recto.', '16 + 49 es 65, menos que 81: el ángulo mayor se pasa de recto.', '64 + 225 da justo 289: se cumple Pitágoras.'],
      trampas: { '2:no cierra': 'Sí cierra: 4 + 7 es más que 9.', '1:no cierra': 'Sí cierra: 5 + 6 es más que 7.' },
      ok: 'El cuadrado del lado mayor: si iguala la suma, rectángulo; si es menor, acutángulo; si es mayor, obtusángulo.' },
      '$15^2 = 81 + 144$ y $17^2 = 64 + 225$: rectángulos, por el recíproco de Pitágoras. $7^2 = 49 < 61$: acutángulo. $9^2 = 81 > 65$: obtusángulo.',
      'Compara el cuadrado del lado mayor con la suma de los cuadrados de los otros dos.'),
    x('equilatero-partes', 'Un triángulo equilátero de perímetro **48** se parte por una altura: queda un triángulo de 30°, 60° y 90°. Pon el lado, la media base y la altura.', { per: 48, fichas: ['16', '8', '8√3', '16√3', '8√2', '24'] },
      'El lado mide $48 \\div 3 = 16$; la media base, 8; y la altura, $\\sqrt{16^2 - 8^2} = \\sqrt{192} = 8\\sqrt3$.',
      'El cateto menor es la mitad de la hipotenusa; el otro cateto sale de Pitágoras.'),
    x('diagonal-cuadrado', 'Una baldosa cuadrada mide **7** de lado. Corta la cinta que va de una esquina a la **opuesta**, lo más justa que puedas.', { lado: 7 },
      'La diagonal forma dos triángulos de 45°-45°-90°: mide $7\\sqrt2 \\approx 9.9$.',
      'La diagonal es la hipotenusa de un triángulo rectángulo con los dos catetos iguales.'),
    x('lanza-cuerda', 'Lanza la cuerda con el largo justo del lado que falta. Puedes fallar **una** vez.', { tiros: [
      { q: 'Catetos 10 y 24: lanza la hipotenusa', a: 10, b: 24, r: 26 }, { q: 'Hipotenusa 41 y cateto 40: lanza el otro cateto', h: 41, b: 40, r: 9 }, { q: 'Hipotenusa 35 y cateto 28: lanza el otro cateto', h: 35, b: 28, r: 21 }] },
      '$100 + 576 = 26^2$; $1681 - 1600 = 9^2$; $1225 - 784 = 21^2$.',
      'Para la hipotenusa se suman los cuadrados de los catetos; para un cateto, se restan.'),
    sol('En un triángulo rectángulo, la altura sobre la hipotenusa la divide en segmentos de 18 cm y 32 cm. Halla la altura y los dos catetos.',
      ['La hipotenusa mide $18 + 32 =$ [[50]] cm', 'Altura: $h^2 = 18 \\cdot 32 = 576$, así que $h =$ [[24]] cm', 'Cateto menor: $a^2 = 50 \\cdot 18 = 900$, así que $a =$ [[30]] cm', 'Cateto mayor: $b^2 = 50 \\cdot 32 = 1600$, así que $b =$ [[40]] cm'], ['25', '14', '576'],
      'La altura es media proporcional entre las proyecciones; cada cateto, entre la hipotenusa y su proyección. Se comprueba: $30^2 + 40^2 = 50^2$.', 'Hay tres relaciones: una para la altura y una para cada cateto. Todas son productos.'),
    err('Los lados de un triángulo miden 7, 24 y 26 cm. ¿Es rectángulo?',
      ['El lado mayor, 26, tendría que ser la hipotenusa', '$7^2 + 24^2 = 49 + 576 = 625$', 'Como $26^2 = 625$, por el recíproco de Pitágoras es rectángulo'], 2,
      ['Como $26^2 = 676$ es mayor que 625, no es rectángulo: es obtusángulo', 'Como $26^2 = 676$ es mayor que 625, es acutángulo', 'Como $26^2 = 52$, no es rectángulo'],
      '$26^2 = 676$, no 625 (ese es $25^2$). El cuadrado del lado mayor supera la suma de los otros dos: el triángulo es obtusángulo.', 'Vuelve a calcular el cuadrado del lado mayor antes de comparar.'),
    opc('En un triángulo rectángulo con ángulos agudos de 30° y 60°, el cateto opuesto al ángulo de 30° mide 7 cm. La hipotenusa y el otro cateto miden, en ese orden:', ['$7\\sqrt2$ cm y 7 cm', '14 cm y $7\\sqrt2$ cm', '$7\\sqrt3$ cm y 14 cm', '14 cm y $7\\sqrt3$ cm'], 3,
      'Es medio triángulo equilátero: la hipotenusa es el doble del cateto menor, 14, y el otro cateto mide $7\\sqrt3$.', 'El cateto opuesto a 30° es la mitad de la hipotenusa.'),
  ]);

  const l4 = leccion('euc-metricas-4', 'Potencia de un punto y polígonos regulares', guion(
    ['Dos cuerdas', 'Si dos cuerdas se cortan dentro de la circunferencia, el producto de los segmentos de una es igual al producto de los segmentos de la otra.'],
    ['Dos secantes', 'Desde un punto exterior, cada secante multiplicada por su segmento exterior da el mismo producto: la potencia del punto.'],
    ['Tangente y secante', 'El segmento tangente es media proporcional entre la secante y su segmento exterior.'],
    ['Polígonos regulares inscritos', 'Sus vértices reparten la circunferencia en arcos iguales: el ángulo central mide 360° entre el número de lados.'],
    ['Lado y apotema', 'El lado del hexágono es el radio; el del cuadrado, el radio por raíz de 2; el del triángulo equilátero, el radio por raíz de 3. La apotema va del centro al punto medio de un lado.']), [
    x('potencia-cuerdas', 'Dos cuerdas se cortan en P. En una, $PA = 6$ y $PB = 8$; en la otra, $PC = 4$. La circunferencia está oculta: lleva D al punto donde la segunda cuerda termina.', { pa: 6, pb: 8, pc: 4, max: 14 },
      '$PA \\cdot PB = PC \\cdot PD$: $6 \\cdot 8 = 4 \\cdot PD$, así que $PD = 12$.',
      'Los dos trozos de una cuerda, multiplicados, dan lo mismo que los dos trozos de la otra.'),
    x('potencia-secantes', 'Desde P salen dos secantes. En una, $PA = 6$ y $PB = 10$, medidos desde P; en la otra, $PC = 4$. La circunferencia está oculta: lleva D al punto lejano de la segunda secante.', { pa: 6, pb: 10, pc: 4, max: 16 },
      '$PA \\cdot PB = PC \\cdot PD$: $6 \\cdot 10 = 4 \\cdot PD$, así que $PD = 15$.',
      'Cada secante entera por su segmento exterior, los dos medidos desde P, da el mismo producto.'),
    x('tangente-media', 'Desde P, una secante corta a la circunferencia en A y B: $PA = 4$ y $PB = 16$. La circunferencia está oculta: lleva T al punto donde la otra recta es **tangente**.', { pa: 4, pb: 16, max: 14 },
      '$PT^2 = PA \\cdot PB = 4 \\cdot 16 = 64$, así que $PT = 8$.',
      'La tangente es una secante cuyos dos puntos se juntaron: en el producto, PT aparece dos veces.'),
    x('inscribe-regular', 'Inscribe en la circunferencia un polígono regular cuyo **ángulo central** mida $40^\\circ$.', { meta: 9, ver: 'central' },
      'Los ángulos centrales se reparten la vuelta por igual: $360^\\circ \\div 40^\\circ = 9$ lados.',
      'Todos los ángulos centrales de un polígono regular son iguales y juntos completan una vuelta.'),
    x('lados-inscritos', 'Un triángulo equilátero, un cuadrado y un hexágono regular están inscritos en circunferencias de radio **10**. Pon el lado de cada uno.', { r: 10, fichas: ['10√3', '10√2', '10', '20', '5√3', '5√2'] },
      '$l_3 = r\\sqrt3 = 10\\sqrt3$, $l_4 = r\\sqrt2 = 10\\sqrt2$ y $l_6 = r = 10$.',
      'Empieza por el hexágono: dos radios y un lado forman un triángulo con un ángulo de 60° en el centro.'),
    x('apotema-lado', 'Un hexágono regular está inscrito en una circunferencia de radio **8**. Pon su ángulo central, su lado y su apotema.', { n: 6, r: 8, fichas: ['60°', '8', '4√3', '4', '120°', '8√3', '4√2'] },
      '$360^\\circ \\div 6 = 60^\\circ$. Dos radios y un lado forman un triángulo equilátero: el lado mide 8, y la apotema, que es su altura, $4\\sqrt3$.',
      'La apotema parte el triángulo de dos radios y un lado en dos triángulos rectángulos.'),
    x('tiro-al-circulo', 'El punto sale de P por la recta punteada y debe caer justo en la circunferencia. Dale la distancia PD y suéltalo. Puedes fallar **una** vez.', { tiros: [
      { q: 'Dos cuerdas se cortan en P: $PA = 3$, $PB = 12$ y $PC = 4$. Lanza hasta D.', pa: 3, pb: 12, pc: 4, r: 9, c: '\\tfrac{3 \\cdot 12}{4}', e: { 11: 'Sumaste y restaste: los trozos de las cuerdas se multiplican.' } },
      { q: 'P es exterior: $PA = 5$, $PB = 12$ y $PC = 6$, medidos desde P. Lanza hasta el punto lejano D.', ext: true, pa: 5, pb: 12, pc: 6, r: 10, c: '\\tfrac{5 \\cdot 12}{6}', e: { 11: 'Sumaste y restaste: se multiplica cada secante por su parte exterior.', 6: 'Ahí está C: D es el otro punto de la secante.' } },
      { q: 'Dos cuerdas se cortan en P: $PA = 8$, $PB = 9$ y $PC = 6$. Lanza hasta D.', pa: 8, pb: 9, pc: 6, r: 12, c: '\\tfrac{8 \\cdot 9}{6}', e: { 11: 'Sumaste y restaste: aquí se multiplica.' } }] },
      '$36 \\div 4 = 9$; $60 \\div 6 = 10$; $72 \\div 6 = 12$.',
      'En los tres, el producto de las dos distancias desde P por una recta es igual al producto por la otra.'),
    sol('Desde un punto P exterior a una circunferencia se trazan una tangente PT y una secante que la corta en A y B, con $PA = 5$ cm y $AB = 15$ cm. Halla PT.',
      ['La secante entera mide $PB = 5 + 15 =$ [[20]] cm', 'Por la potencia del punto, $PT^2 = PA \\cdot PB =$ [[100]]', 'Entonces $PT =$ [[10]] cm'], ['75', '15', '8.7'],
      'Se multiplica el segmento exterior por la secante entera, no por la cuerda: $5 \\cdot 20 = 100$ y $PT = 10$.', 'Las dos medidas de la secante se toman desde P: hasta el punto cercano y hasta el lejano.'),
    err('Un cuadrado está inscrito en una circunferencia de radio 6 cm. Halla su lado y su apotema.',
      ['El ángulo central mide $360^\\circ \\div 4 = 90^\\circ$', 'Dos radios y un lado forman un triángulo rectángulo: $l^2 = 6^2 + 6^2 = 72$', 'El lado mide $l = 6\\sqrt2$ cm', 'La apotema mide lo mismo que el radio: 6 cm'], 3,
      ['La apotema es la mitad del lado: $3\\sqrt2$ cm', 'La apotema es la mitad del radio: 3 cm', 'La apotema mide $6\\sqrt3$ cm'],
      'La apotema llega al punto medio del lado, no al vértice: en el cuadrado es medio lado, $3\\sqrt2 \\approx 4.2$ cm, menos que el radio.', 'El radio llega a un vértice; la apotema, al punto medio de un lado. ¿Cuál de los dos es más corto?'),
    opc('Dos cuerdas AB y CD de una circunferencia se cortan en el punto P. Si $PA = 4$ cm, $PB = 9$ cm y P es el punto medio de CD, la cuerda CD mide:', ['12 cm', '6 cm', '13 cm', '6.5 cm'], 0,
      '$PC \\cdot PD = 4 \\cdot 9 = 36$ con $PC = PD$: cada mitad mide 6 y la cuerda, 12 cm.', 'Los productos de los segmentos de las dos cuerdas son iguales; en CD los dos segmentos miden lo mismo.'),
  ]);

  return mundo('euc-metricas', [l1, l2, l3, l4], [
    ['euc-metricas-1', 'Tales: varias paralelas determinan segmentos proporcionales en dos transversales.', x('tales-corte', 'Tres paralelas cortan una transversal en trozos de **9** y **12**; en la otra, el primer trozo mide **6**. Pon el punto por donde pasa la **tercera** paralela.', { a: 9, b: 12, c: 6 },
      '$\\tfrac{9}{12} = \\tfrac{6}{x}$: $x = \\tfrac{12 \\cdot 6}{9} = 8$.', 'La razón entre los trozos es igual en las dos transversales.')],
    ['euc-metricas-1', 'La bisectriz divide el lado opuesto en la razón de los lados adyacentes.', x('bisectriz-corta', 'AB mide **12**, AC mide **8** y BC mide **10**. Lleva D al punto donde la **bisectriz** del ángulo A corta al lado BC.', { ab: 12, ac: 8, bc: 10 },
      '$\\tfrac{BD}{DC} = \\tfrac{12}{8} = \\tfrac32$: de 5 partes, 3 son de BD. $BD = 6$ y $DC = 4$.', 'El trozo mayor queda junto al lado mayor.')],
    ['euc-metricas-1', 'Una paralela a un lado divide los otros dos en segmentos proporcionales.', opc('En el triángulo $ABC$, una paralela a BC corta a AB en D y a AC en E. Si $AD = 6$, $DB = 9$ y $AE = 8$, entonces EC mide:', ['11', '5.3', '14', '12'], 3,
      '$\\tfrac{6}{9} = \\tfrac{8}{EC}$: $EC = \\tfrac{9 \\cdot 8}{6} = 12$.', 'Arma la proporción con los cuatro trozos.')],
    ['euc-metricas-2', 'A-A: triángulos con dos ángulos congruentes tienen lados proporcionales.', x('sombra-poste', 'Una vara de **2.5 m** proyecta una sombra de **2 m**. A la misma hora, la sombra de un poste mide **6 m**. Dale al poste su altura.', { h0: 2.5, s0: 2, s: 6 },
      'La sombra del poste es 3 veces la de la vara: $2.5 \\cdot 3 = 7.5$ m.', 'A la misma hora, vara y poste forman triángulos semejantes.')],
    ['euc-metricas-2', 'L-L-L: tres lados proporcionales, y la razón sale de un par de homólogos.', x('arma-semejante', 'El triángulo de la izquierda tiene lados **6**, **8** y **10**. La base del otro mide **5** y es homóloga a la de 10. Ajusta sus otros dos lados hasta que sea **semejante**.', { t: [6, 8, 10], c1: 5, min: 2, max: 9, v: [6, 6] },
      'La razón es $5 \\div 10 = 0.5$: los otros lados miden 3 y 4.', 'Halla la razón con las dos bases y aplícala a cada lado.')],
    ['euc-metricas-2', 'Los perímetros guardan la razón de semejanza.', opc('Los lados de un triángulo miden 4, 6 y 8. En un triángulo semejante, el lado menor mide 10. El perímetro de este último es:', ['45', '36', '30', '112.5'], 0,
      'La razón es $10 \\div 4 = 2.5$ y $18 \\cdot 2.5 = 45$.', 'El perímetro crece por la misma razón que cada lado.')],
    ['euc-metricas-3', 'La altura sobre la hipotenusa es media proporcional entre las proyecciones.', x('altura-hipotenusa', 'La hipotenusa mide **20**. Mueve el vértice del ángulo recto hasta que la altura sobre la hipotenusa mida **8**, con la proyección menor a la izquierda.', { c: 20, h: 8 },
      'Dos números que suman 20 y cuyo producto es 64: 4 y 16.', 'El cuadrado de la altura es el producto de las proyecciones.')],
    ['euc-metricas-3', 'Pitágoras: para un cateto se restan los cuadrados.', x('cateto-falta', 'Un cable de **25 m** baja tenso desde la punta de un mástil hasta un punto del suelo a **7 m** del pie. Dale al mástil su altura.', { c: 25, b: 7 },
      '$25^2 - 7^2 = 625 - 49 = 576 = 24^2$.', 'El cable es la hipotenusa del triángulo.')],
    ['euc-metricas-3', 'Con las proyecciones se hallan la altura y la hipotenusa.', opc('La altura sobre la hipotenusa de un triángulo rectángulo determina en ella segmentos de 4 cm y 9 cm. El área del triángulo es:', ['36 cm²', '39 cm²', '78 cm²', '18 cm²'], 1,
      '$h^2 = 4 \\cdot 9$, así que $h = 6$; la hipotenusa mide 13 y el área, $\\tfrac{13 \\cdot 6}{2} = 39$ cm².', 'Halla primero la altura con las dos proyecciones.')],
    ['euc-metricas-4', 'Cuerdas que se cortan: los productos de sus segmentos son iguales.', x('potencia-cuerdas', 'Dos cuerdas se cortan en P. En una, $PA = 5$ y $PB = 12$; en la otra, $PC = 6$. La circunferencia está oculta: lleva D al punto donde la segunda cuerda termina.', { pa: 5, pb: 12, pc: 6, max: 14 },
      '$5 \\cdot 12 = 6 \\cdot PD$, así que $PD = 10$.', 'Multiplica los dos trozos de la cuerda que conoces completa.')],
    ['euc-metricas-4', 'El lado del hexágono regular inscrito mide lo mismo que el radio.', x('inscribe-regular', 'Inscribe en la circunferencia un polígono regular cuyo **lado** mida lo mismo que el **radio**.', { meta: 6, ver: 'lado' },
      'Con seis lados, dos radios y un lado forman un triángulo equilátero.', 'Si el lado es igual al radio, ¿qué triángulo forman dos radios y un lado?')],
    ['euc-metricas-4', 'Tangente y secante: el cuadrado de la tangente es la secante por su parte exterior.', opc('Desde un punto exterior P se trazan a una circunferencia una tangente PT y una secante que la corta en A y B. Si $PA = 3$ cm y $AB = 9$ cm, PT mide:', ['$3\\sqrt3$ cm', '7.5 cm', '6 cm', '27 cm'], 2,
      '$PB = 12$ y $PT^2 = 3 \\cdot 12 = 36$: $PT = 6$ cm.', 'La secante entera se mide desde P hasta el punto lejano.')],
  ]);
})());
;
//#archivo js/courses/euclidiana-areas.js
// Geometría Euclidiana · mundo 7 «euc-areas» (spec 2026-11-26-curso-euclidiana): áreas básicas, relaciones entre áreas y áreas
// sombreadas. Juegos propios en js/games/euc-escena-7.js; los demás, del catálogo de geometría con datos nuevos.
EUC_MUNDOS.push((() => {
  const { leccion, mundo, x, sol, err, opc, guion } = EUC;

  // ------------------------------------------------------------------------------------------------------- 1 · Áreas básicas
  const l1 = leccion('euc-areas-1', 'Áreas básicas', guion(
    ['Medir un área', 'Medir un área es contar cuántos cuadrados unidad caben en la figura. Dos figuras con la misma área se llaman **equivalentes**, aunque no tengan la misma forma.'],
    ['De base por altura', 'El rectángulo y el paralelogramo valen base por altura; el triángulo, la mitad. Si solo se conocen los tres lados, la fórmula de Herón usa el semiperímetro $p$: $\\sqrt{p(p-a)(p-b)(p-c)}$.'],
    ['Rombo y trapecio', 'El rombo vale el semiproducto de sus diagonales, $\\tfrac{D \\cdot d}{2}$, y el trapecio la semisuma de las bases por la altura, $\\tfrac{(B + b) \\cdot h}{2}$.'],
    ['Polígono regular', 'Un polígono regular se parte en triángulos iguales desde el centro, con la apotema por altura: su área es el semiperímetro por la apotema. El triángulo equilátero de lado $l$ vale $\\tfrac{l^2\\sqrt3}{4}$.'],
    ['Círculo y sus partes', 'El círculo vale $\\pi r^2$. Al sector circular le toca la misma parte del área que su ángulo de la vuelta; el segmento circular es el sector menos el triángulo, y la corona, el círculo grande menos el chico.'],
  ), [
    x('misma-area', 'El rectángulo dorado mide **9 por 4**. Sube el vértice del triángulo de base **12** hasta que las dos figuras sean **equivalentes**.', { w: 9, H: 4, b: 12 },
      'El rectángulo vale $9 \\cdot 4 = 36$. El triángulo vale la mitad de base por altura: $\\tfrac{12 \\cdot h}{2} = 36$ da $h = 6$.', 'Equivalentes quiere decir con la misma área. Recuerda que el triángulo es la mitad de un paralelogramo.'),
    x('inclina-marco', 'Un marco articulado tiene base **11** y lados de **13**. Inclínalo hasta que el paralelogramo tenga área **132**.', { b: 11, l: 13, area: 132 },
      'El área es base por altura: $132 \\div 11 = 12$ de altura. Con el lado de 13, el corrimiento es $\\sqrt{13^2 - 12^2} = 5$.', 'Al inclinarlo los lados no cambian, pero la altura sí. Busca primero qué altura hace falta.'),
    x('trapecio-gemelo', 'El trapecio tiene bases **17** y **9**. Estira el rectángulo, de la misma altura, hasta que sean **equivalentes**.', { B: 17, b: 9 },
      'El trapecio vale la semisuma de las bases por la altura: $\\tfrac{17 + 9}{2} = 13$. Un rectángulo de base 13 y la misma altura tiene su misma área.', 'Lo que al trapecio le sobra abajo puede llenar lo que le falta arriba. ¿Qué base queda en el medio?'),
    x('rombo-diagonales', 'Una diagonal del rombo mide **10**. Estira la otra hasta que el área sea **65**.', { d: 10, area: 65 },
      'El rombo vale el semiproducto de sus diagonales: $\\tfrac{10 \\cdot D}{2} = 65$ da $D = 13$.', 'El rombo ocupa la mitad de la caja que forman sus dos diagonales. Piensa cuánto vale esa caja.'),
    x('heron-raiz', 'De un lote triangular solo se conocen los lados: **21**, **20** y **13**. Completa la fórmula de **Herón**: el semiperímetro $p$, las tres diferencias y el área.', {
      t: [21, 20, 13], et: ['p', 'p − 21', 'p − 20', 'p − 13', 'área'], metas: ['27', '6', '7', '14', '126'], fichas: ['27', '6', '7', '14', '126', '54', '252', '8'],
      mira: ['El semiperímetro es la mitad de la suma de los tres lados.', 'A p quítale el lado de 21.', 'A p quítale el lado de 20.', 'A p quítale el lado de 13.', 'El área es la raíz del producto de las cuatro casillas anteriores.'],
      trampas: { '0:54': 'Ese es el perímetro entero: p es la mitad.', '4:252': 'Eso es base por altura sin partir entre 2: el triángulo vale la mitad.' }, ok: 'La raíz de 27 · 6 · 7 · 14 es 126.' },
      'Semiperímetro: $p = \\tfrac{21 + 20 + 13}{2} = 27$. Área: $\\sqrt{27 \\cdot 6 \\cdot 7 \\cdot 14} = \\sqrt{15\\,876} = 126$.', 'Empieza por el semiperímetro, que es la mitad del perímetro. Las diferencias salen restándole cada lado.'),
    x('regular-apotema', 'Un hexágono regular tiene lado **8**. Pon su **semiperímetro**, su **apotema** y su **área**.', { l: 8, fichas: ['24', '4√3', '96√3', '48', '192√3', '8√3', '96'] },
      'Semiperímetro: $\\tfrac{6 \\cdot 8}{2} = 24$. La apotema es la altura de un equilátero de lado 8: $4\\sqrt3$. Área: $24 \\cdot 4\\sqrt3 = 96\\sqrt3$.', 'El hexágono regular está hecho de seis triángulos equiláteros. La apotema es la altura de uno de ellos.'),
    x('sector-area', 'En un círculo de radio **6**, abre el sector circular hasta que su área sea $8\\pi$.', { r: 6, area: 8 },
      'El círculo entero vale $36\\pi$. El sector es $\\tfrac{8}{36} = \\tfrac{2}{9}$ del círculo, y esa parte de la vuelta es $\\tfrac{2}{9} \\cdot 360^\\circ = 80^\\circ$.', 'Compara el área pedida con la del círculo entero: al sector le toca esa misma parte de los 360°.'),
    x('sube-distancia', 'Sube a la cantidad que responde cada pregunta. Puedes fallar **una** vez.', { tiros: [
      { q: 'Un trapecio tiene bases **9** y **5** y altura **6**. ¿Cuál es su área?', r: 42, c: '\\tfrac{(9 + 5) \\cdot 6}{2}', e: { 54: 'Multiplicaste la base mayor por la altura: va la semisuma de las dos bases.', 28: 'Sumaste las bases y las doblaste, pero falta la altura.' } },
      { q: 'Una corona circular tiene radios **8** y **5**. Su área es $k\\pi$: sube a $k$.', r: 39, c: '8^2 - 5^2', e: { 9: 'Restaste los radios y elevaste: se restan las áreas de los dos círculos.', 3: 'Esa es la diferencia de los radios, el ancho de la corona.' } },
      { q: 'Un sector circular de radio **12** abre $90^\\circ$. Su área es $k\\pi$: sube a $k$.', r: 36, c: '\\tfrac{90}{360} \\cdot 12^2', e: { 6: 'Con 6π mediste el arco. El área usa el radio por el radio.', 24: '24π es toda la circunferencia, 2πr; se pide un cuarto del área.' } },
    ] }, 'Trapecio: $\\tfrac{(9 + 5) \\cdot 6}{2} = 42$. Corona: $64\\pi - 25\\pi = 39\\pi$. Sector: un cuarto de $144\\pi$, es decir, $36\\pi$.', 'En el trapecio usa la semisuma de las bases; en la corona resta áreas; en el sector toma la parte de la vuelta.'),
    sol('Un mosaico tiene forma de hexágono regular de lado 4 cm. ¿Cuál es su área?', [
      'El hexágono regular se parte, desde su centro, en [[6]] triángulos equiláteros de lado 4 cm',
      'Cada equilátero vale $\\tfrac{l^2\\sqrt3}{4} = \\tfrac{16\\sqrt3}{4} =$ [[4√3]] cm²',
      'El hexágono vale $6 \\cdot 4\\sqrt3 =$ [[24√3]] cm²',
    ], ['16√3', '8√3', '4'], 'Seis equiláteros de lado 4: cada uno vale $\\tfrac{16\\sqrt3}{4} = 4\\sqrt3$ y entre todos $24\\sqrt3$ cm². Es lo mismo que semiperímetro por apotema: $12 \\cdot 2\\sqrt3$.', 'El radio de un hexágono regular mide lo mismo que su lado: por eso los seis triángulos son equiláteros.'),
    err('En un círculo de radio 6 cm, una cuerda subtiende un ángulo central de $90^\\circ$. ¿Cuál es el área del segmento circular menor que determina la cuerda?', [
      'El sector de $90^\\circ$ es un cuarto del círculo: $\\tfrac14 \\cdot 36\\pi = 9\\pi$ cm²',
      'Los dos radios y la cuerda forman un triángulo rectángulo: $\\tfrac{6 \\cdot 6}{2} = 18$ cm²',
      'El segmento es el sector más el triángulo: $9\\pi + 18$ cm²',
    ], 2, ['El segmento es el sector menos el triángulo: $9\\pi - 18$ cm²', 'El segmento es el triángulo menos el sector: $18 - 9\\pi$ cm²', 'El segmento es el círculo menos el triángulo: $36\\pi - 18$ cm²'],
    'El segmento circular es lo que queda entre la cuerda y el arco: al sector se le quita el triángulo de los dos radios. $9\\pi - 18$ cm².', 'Dibuja el sector y dentro de él el triángulo: ¿qué parte queda entre la cuerda y el arco?'),
    opc('Las diagonales de un rombo miden 16 cm y 12 cm. Su área y su perímetro son, en ese orden:', ['96 cm² y 40 cm', '192 cm² y 40 cm', '96 cm² y 56 cm', '192 cm² y 28 cm'], 0,
      'Área: $\\tfrac{16 \\cdot 12}{2} = 96$ cm². Las diagonales se cortan perpendicularmente en su punto medio: el lado es $\\sqrt{8^2 + 6^2} = 10$ y el perímetro, 40 cm.', 'El área sale del semiproducto de las diagonales; para el lado, mira el triángulo rectángulo que forman las medias diagonales.'),
  ]);

  // --------------------------------------------------------------------------------------------- 2 · Relaciones entre áreas
  const l2 = leccion('euc-areas-2', 'Relaciones entre áreas', guion(
    ['Misma altura, misma base', 'Dos triángulos con la misma altura tienen áreas proporcionales a sus bases; con la misma base, proporcionales a sus alturas.'],
    ['Entre paralelas', 'Si dos triángulos tienen la misma base y sus vértices opuestos están sobre una paralela a esa base, tienen la misma altura: son equivalentes.'],
    ['Las medianas', 'Una mediana parte el triángulo en dos triángulos equivalentes. Las tres medianas, que se cortan en el baricentro, lo parten en seis triángulos equivalentes.'],
    ['Figuras semejantes', 'Si dos figuras son semejantes con razón $k$, sus áreas están en razón $k^2$: lados al triple, área nueve veces mayor.'],
    ['Un ángulo congruente', 'Si dos triángulos tienen un ángulo congruente, sus áreas son entre sí como los productos de los lados que forman ese ángulo.'],
  ), [
    x('parte-base', 'La base BC mide **10**. Mueve D sobre ella hasta que el área de △ABD sea a la de △ADC como **3 es a 2**.', { L: 10, m: 3, n: 2, ap: 4 },
      'Los dos triángulos tienen la misma altura desde A, así que sus áreas son como sus bases: $BD : DC = 3 : 2$. De 10 unidades, $BD = \\tfrac{3}{5} \\cdot 10 = 6$.', 'Los dos triángulos comparten la altura que baja desde A. Entonces, ¿de qué depende cuál tiene más área?'),
    x('desliza-paralela', 'El triángulo dorado tiene base AB. Arrastra P hasta que △ABP sea **equivalente** al dorado y además **isósceles**, con $PA = PB$.', { a: 2, b: 8, c: [3, 5], tipo: 'iso' },
      'Para conservar el área sobre la misma base, P debe quedar a la misma altura, 5: sobre la paralela a AB por el vértice dorado. Y para que $PA = PB$, encima del punto medio de AB.', 'Si la base no cambia, lo único que decide el área es la altura. ¿Por dónde puede moverse P sin cambiarla?'),
    x('mediana-seis', 'El triángulo ABC tiene área **54**. Se trazan sus tres medianas, que se cortan en G. Pon el área de cada triángulo.', { area: 54, fichas: ['27', '9', '18', '6', '36', '13.5'] },
      'La mediana AM deja dos mitades: $54 \\div 2 = 27$. Las tres medianas forman seis triángulos equivalentes: $54 \\div 6 = 9$. Y △BGC son dos de ellos: 18.', 'Una mediana parte la base en dos trozos congruentes con la misma altura. Las tres juntas dejan seis partes equivalentes.'),
    x('equivalentes-o-no', 'Toca **todas** las afirmaciones que son verdaderas.', { casos: [
      { t: 'Una mediana parte el área en dos mitades', si: true },
      { t: 'Lados al doble: área al doble', no: 'Con los lados al doble el área se multiplica por 4: la razón de las áreas es k².' },
      { t: 'Igual altura: áreas como las bases', si: true },
      { t: 'Igual perímetro: igual área', no: 'Un rectángulo de 1 por 5 y un cuadrado de lado 3 tienen perímetro 12, pero áreas 5 y 9.' },
      { t: 'Misma base entre paralelas: equivalentes', si: true },
    ], falta: 'Falta alguna verdadera: piensa en base y altura.', ok: 'Base y altura deciden; la semejanza eleva al cuadrado.' },
    'Son verdaderas la de la mediana, la de igual altura y la de las paralelas. Con lados al doble el área se cuadruplica, y el perímetro no decide el área.', 'Para cada afirmación piensa en la base y la altura de los triángulos, o busca un ejemplo con números pequeños.'),
    x('papel-factor', 'Un cuadrado se amplía a otro semejante cuya área es **49 veces** mayor. ¿Por cuánto se multiplicó cada lado?', { veces: 49 },
      'En figuras semejantes la razón de las áreas es el cuadrado de la razón de los lados: $k^2 = 49$, así que $k = 7$.', 'Si el lado se multiplica por k, caben k filas de k copias. ¿Qué número por sí mismo da las veces pedidas?'),
    x('semejantes-area', 'Dos triángulos **semejantes** tienen lados correspondientes de **6** y **15**. El chico tiene área **8**. Pon la razón de los lados, la de las áreas y el área del grande.', {
      t: { a: 6, b: 15, s: 8 }, et: ['razón de lados', 'razón de áreas', 'área grande'], metas: ['5/2', '25/4', '50'], fichas: ['5/2', '25/4', '50', '20', '5/4', '25/2'],
      mira: ['Divide el lado grande entre su correspondiente: 15 entre 6, simplificado.', 'La razón de las áreas es el cuadrado de la razón de los lados.', 'Multiplica el área chica por la razón de las áreas.'],
      trampas: { '2:20': 'Multiplicaste por la razón de los lados: las áreas crecen con su cuadrado.', '1:5/2': 'Esa es la razón de los lados: la de las áreas es su cuadrado.', '1:25/2': 'Se eleva al cuadrado arriba y abajo: 5² sobre 2².' }, ok: 'Lados por 5/2, área por 25/4.' },
      'Razón de los lados: $\\tfrac{15}{6} = \\tfrac{5}{2}$. Razón de las áreas: $\\left(\\tfrac{5}{2}\\right)^2 = \\tfrac{25}{4}$. Área del grande: $8 \\cdot \\tfrac{25}{4} = 50$.', 'Primero compara los lados correspondientes. Las áreas no crecen igual que los lados: crecen con el cuadrado.'),
    x('angulo-compartido', 'En △ABC, $AB = 12$ y $AC = 10$; D está en AB con $AD = 6$. Mueve E sobre AC hasta que el área de △ADE sea $\\tfrac{3}{10}$ de la de △ABC.', { c: 12, b: 10, d: 6, m: 3, n: 10 },
      'Los dos triángulos comparten el ángulo A: $\\tfrac{AD \\cdot AE}{AB \\cdot AC} = \\tfrac{6 \\cdot AE}{120} = \\tfrac{3}{10}$ da $AE = 6$.', 'Con un ángulo común, compara el producto de los dos lados que lo forman en cada triángulo.'),
    x('lanza-escala', 'Lanza el número que responde cada pregunta. Puedes fallar **una** vez.', { tiros: [
      { q: 'Dos triángulos tienen la **misma altura**; sus bases miden 6 y 15. El primero tiene área 12: ¿y el segundo?', r: 30, c: '12 \\cdot \\tfrac{15}{6}', e: { 21: 'Sumaste la diferencia de las bases: las áreas son proporcionales a ellas.' } },
      { q: 'Las tres medianas parten un triángulo de área 84 en seis triángulos. ¿Cuánto vale cada uno?', r: 14, c: '84 \\div 6', e: { 28: 'Son seis triángulos equivalentes, no tres.' } },
      { q: 'Dos triángulos **semejantes** tienen lados correspondientes 4 y 6. El chico tiene área 12: ¿y el grande?', r: 27, c: '12 \\cdot \\left(\\tfrac{6}{4}\\right)^2', e: { 18: 'Multiplicaste por la razón de los lados; las áreas van con su cuadrado.' } },
    ] }, 'Misma altura: $12 \\cdot \\tfrac{15}{6} = 30$. Medianas: $84 \\div 6 = 14$. Semejantes: $12 \\cdot \\tfrac{9}{4} = 27$.', 'Misma altura: las áreas van como las bases. Semejantes: van como el cuadrado de la razón de los lados.'),
    sol('En el triángulo ABC, M es el punto medio del lado BC. Demuestra que los triángulos ABM y AMC son equivalentes.', [
      '$BM = MC$, porque M es [[punto medio]] de BC',
      'La altura $h$ trazada desde A a la recta BC es la [[misma]] para los dos triángulos',
      'Área de △ABM $= \\tfrac{BM \\cdot h}{2}$ y área de △AMC $= \\tfrac{MC \\cdot h}{2}$: bases [[congruentes]] y la misma altura',
      'Luego las dos áreas son [[iguales]]: la mediana parte el triángulo en dos equivalentes',
    ], ['bisectriz', 'semejantes', 'distinta'], 'M parte la base en dos segmentos congruentes y la altura desde A es común: las dos áreas, $\\tfrac{BM \\cdot h}{2}$ y $\\tfrac{MC \\cdot h}{2}$, son iguales.', 'Para comparar áreas de triángulos compara sus bases y sus alturas: aquí una de las dos es compartida.'),
    err('Dos terrenos triangulares semejantes tienen lados correspondientes de 20 m y 30 m. El menor tiene 180 m² de área. ¿Cuál es el área del mayor?', [
      'La razón de semejanza es $k = \\tfrac{30}{20} = \\tfrac32$',
      'La razón de las áreas también es $\\tfrac32$',
      'El área del mayor es la del menor por esa razón',
    ], 1, ['La razón de las áreas es $k^2 = \\tfrac94$: el mayor mide $180 \\cdot \\tfrac94 = 405$ m²', 'La razón de las áreas es $2k = 3$: el mayor mide $540$ m²', 'La razón de las áreas es $\\tfrac{1}{k} = \\tfrac23$: el mayor mide $120$ m²'],
    'En figuras semejantes las áreas están en razón $k^2$: $\\left(\\tfrac32\\right)^2 = \\tfrac94$ y $180 \\cdot \\tfrac94 = 405$ m².', 'Si cada lado crece una vez y media, ¿crece igual el área? Piensa en un cuadrado al que se le duplica el lado.'),
    opc('En el triángulo ABC, D está en AB y E en AC, con AD = 4, AB = 10, AE = 5 y AC = 8. La razón entre el área de △ADE y la de △ABC es:', ['1/2', '5/8', '1/4', '2/5'], 2,
      'Comparten el ángulo A: la razón de las áreas es $\\tfrac{AD \\cdot AE}{AB \\cdot AC} = \\tfrac{4 \\cdot 5}{10 \\cdot 8} = \\tfrac{20}{80} = \\tfrac14$.', 'Los dos triángulos tienen el ángulo A en común: compara los productos de los lados que lo forman.'),
  ]);

  // ------------------------------------------------------------------------------------------------- 3 · Áreas sombreadas
  const l3 = leccion('euc-areas-3', 'Áreas sombreadas', guion(
    ['Sumar y restar', 'Una región sombreada casi nunca tiene fórmula propia: se arma sumando y restando áreas conocidas. Lo de afuera menos lo de adentro.'],
    ['Cuadrado y círculo', 'El círculo inscrito en un cuadrado tiene por radio medio lado. Si el cuadrado es el inscrito, su diagonal es el diámetro del círculo.'],
    ['Cuartos de círculo', 'Un cuarto de círculo menos el triángulo de sus dos radios es un segmento circular. Dos segmentos iguales forman un pétalo.'],
    ['Simetría y piezas que se mueven', 'Si una pieza que sobra es congruente con una que falta, se traslada y la figura queda más sencilla. Las figuras simétricas se calculan por mitades.'],
    ['En función de π', 'Las respuestas se dejan exactas: $100 - 25\\pi$, $18\\pi - 36$. No se reemplaza π por 3.14.'],
  ), [
    x('marco-hueco', 'A una lámina de **13 por 9** se le recorta un hueco cuadrado en el centro. Ajusta el hueco para que queden **68** cuadros de lámina.', { w: 13, h: 9, area: 68 },
      'La lámina entera vale $13 \\cdot 9 = 117$. Para que queden 68 hay que quitar $117 - 68 = 49$: un cuadrado de lado 7.', 'Lo sombreado es la lámina entera menos el hueco. ¿Cuánta área hay que quitar?'),
    x('cuadrado-circulo', 'Un cuadrado de lado **10** tiene su círculo **inscrito**. Pon el área del cuadrado, la del círculo y la de la región sombreada.', { modo: 'inscrito', l: 10, fichas: ['100', '25π', '100 − 25π', '100π', '10π', '25π − 100', '100 − 10π'] },
      'Cuadrado: $10^2 = 100$. El radio del círculo inscrito es medio lado: $\\pi \\cdot 5^2 = 25\\pi$. Sombreada: $100 - 25\\pi$.', 'El círculo inscrito toca los cuatro lados del cuadrado. ¿Cuánto mide entonces su diámetro?'),
    x('corona-borde', 'El hueco de una arandela tiene radio **3**. Agranda el borde de afuera, con el mismo centro, hasta que la **corona** mida $16\\pi$.', { r: 3, area: 16 },
      'El hueco vale $9\\pi$. El círculo de afuera debe valer $16\\pi + 9\\pi = 25\\pi$: su radio es 5.', 'La corona es el círculo grande menos el chico. Se restan las áreas, no los radios.'),
    x('esquinas-cuarto', 'A una baldosa cuadrada de lado **10** se le quitan cuatro cuartos de círculo iguales, uno en cada esquina. Ábrelos hasta que lo sombreado mida $100 - 9\\pi$.', { l: 10, k: 9 },
      'Los cuatro cuartos juntos hacen un círculo entero de radio $r$: se quita $\\pi r^2 = 9\\pi$, así que $r = 3$.', 'Junta mentalmente las cuatro esquinas que se quitan. ¿Qué figura completa forman?'),
    x('petalo-cuartos', 'En un cuadrado de lado **6** se trazan dos cuartos de círculo de radio 6, con centros en vértices opuestos. Pon el área de cada parte hasta llegar al **pétalo**.', { l: 6, fichas: ['9π', '18', '9π − 18', '18π − 36', '36π', '36', '18π − 18', '9π − 36'] },
      'Cuarto de círculo: $\\tfrac14 \\cdot 36\\pi = 9\\pi$. Triángulo: medio cuadrado, 18. Segmento: $9\\pi - 18$. El pétalo son dos segmentos: $18\\pi - 36$.', 'La diagonal del cuadrado parte el pétalo en dos segmentos circulares iguales. Empieza por uno solo.'),
    x('bandera-onda', 'A una bandera de **14 por 6** le sobra medio círculo a un lado y le falta uno igual al otro. Estira el rectángulo hasta que tenga su **misma área**.', { w: 14, h: 6 },
      'La pieza que sobra es congruente con la que falta: al trasladarla queda el rectángulo de $14 \\cdot 6 = 84$. No hace falta π.', 'Compara la pieza que sobresale con el hueco del otro lado. ¿Qué pasa si la mueves hasta allá?'),
    x('pi-lanza', 'Lanza las partes de π de cada figura. Puedes fallar **una** vez.', { tiros: [
      { q: 'Un cuadrado de lado **12** con su círculo inscrito: lo sombreado mide $144 - k\\pi$. Lanza $k$.', f: { t: 'cc', l: 12 }, r: 36, c: '144 - \\pi \\cdot 6^2 = 144 - 36\\pi', e: { 12: 'Con 12π mediste el borde del círculo: el área es el radio por el radio, por π.', 6: 'Ese es el radio: falta elevarlo al cuadrado.' } },
      { q: 'Un sector de radio **9** y ángulo $120^\\circ$: su área es $k\\pi$. Lanza $k$.', f: { t: 'sector', r: 9, g: 120 }, r: 27, c: '\\tfrac{120}{360} \\cdot 81\\pi = 27\\pi', e: { 6: 'Con 6π mediste el arco. El área usa el radio por el radio.' } },
      { q: 'A un rectángulo de **12 por 6** se le quita medio círculo de radio 6: queda $72 - k\\pi$. Lanza $k$.', f: { t: 'medio', r: 6 }, r: 18, c: '72 - \\tfrac12 \\cdot 36\\pi = 72 - 18\\pi', e: { 36: 'Quitaste el círculo entero: es solo la mitad.' } },
    ] }, 'Círculo inscrito: radio 6, $36\\pi$. Sector: un tercio de $81\\pi$, $27\\pi$. Medio círculo: la mitad de $36\\pi$, $18\\pi$.', 'En cada figura busca el radio, calcula el círculo entero y toma solo la parte que aparece.'),
    sol('Un hexágono regular está inscrito en un círculo de radio 6 cm. Halla el área de la región del círculo que queda fuera del hexágono.', [
      'Círculo: $\\pi \\cdot 6^2 =$ [[36π]] cm²',
      'El lado del hexágono regular inscrito mide lo mismo que el radio: [[6]] cm',
      'Hexágono: seis triángulos equiláteros de $\\tfrac{36\\sqrt3}{4} = 9\\sqrt3$ cm², en total [[54√3]] cm²',
      'Región sombreada: [[36π − 54√3]] cm²',
    ], ['12π', '9√3', '54√3 − 36π', '12'], 'Círculo menos polígono inscrito: $36\\pi - 6 \\cdot 9\\sqrt3 = 36\\pi - 54\\sqrt3$ cm².', 'Lo de afuera menos lo de adentro. El hexágono regular inscrito se parte en seis equiláteros de lado igual al radio.'),
    err('En un cuadrado de lado 8 cm se dibujan, hacia adentro, dos semicírculos cuyos diámetros son dos lados opuestos. ¿Cuál es el área del cuadrado que queda fuera de los semicírculos?', [
      'Cada semicírculo tiene por diámetro un lado: su radio es 4 cm',
      'Los dos semicírculos juntos valen $2 \\cdot \\pi \\cdot 4^2 = 32\\pi$ cm²',
      'Área pedida: la del cuadrado, 64 cm², menos la de los semicírculos',
    ], 1, ['Los dos semicírculos juntos forman un círculo: $\\pi \\cdot 4^2 = 16\\pi$ cm², y quedan $64 - 16\\pi$ cm²', 'Los dos semicírculos juntos valen $\\pi \\cdot 8^2 = 64\\pi$ cm², y quedan $64 - 64\\pi$ cm²', 'Los dos semicírculos juntos valen $2 \\cdot \\pi \\cdot 4 = 8\\pi$ cm², y quedan $64 - 8\\pi$ cm²'],
    'Dos semicírculos de radio 4 hacen un círculo entero: $16\\pi$. Queda $64 - 16\\pi$ cm². Además, $64 - 32\\pi$ sería negativo: una señal de error.', 'Dos mitades iguales hacen un entero. Revisa también si la respuesta final puede ser un área.'),
    opc('En un cuadrado de lado 4 cm se traza un cuarto de círculo con centro en un vértice y radio 4 cm. El área de la parte del cuadrado que queda fuera del cuarto de círculo, en cm², es:', ['16 − 8π', '16 − 4π', '4π − 16', '16 − 16π'], 1,
      'Cuadrado: 16. Cuarto de círculo: $\\tfrac14 \\cdot \\pi \\cdot 4^2 = 4\\pi$. Queda $16 - 4\\pi$ cm².', 'Calcula el cuadrado y el cuarto de círculo por separado, y resta lo de adentro a lo de afuera.'),
  ]);

  return mundo('euc-areas', [l1, l2, l3], [
    ['euc-areas-1', 'Círculo: del área πr² se despeja el radio.', x('radio-area', 'Una fuente circular ocupa $81\\pi$ m². Arrastra el borde hasta el radio que le corresponde.', { area: 81 },
      'El área del círculo es $\\pi r^2 = 81\\pi$: $r^2 = 81$ y $r = 9$.', 'El área usa el radio por el radio.')],
    ['euc-areas-1', 'Trapecio: semisuma de las bases por la altura.', x('trapecio-gemelo', 'El trapecio tiene bases **15** y **7**. Estira el rectángulo de igual altura hasta que sean **equivalentes**.', { B: 15, b: 7 },
      'La semisuma de las bases es $\\tfrac{15 + 7}{2} = 11$: esa es la base del rectángulo equivalente.', 'Busca la base que queda a medio camino.')],
    ['euc-areas-1', 'Fórmula de Herón: empieza por el semiperímetro.', opc('Los lados de un triángulo miden 13 cm, 14 cm y 15 cm. Su área, en cm², es:', ['42', '168', '91', '84'], 3,
      'Semiperímetro: $p = 21$. Herón: $\\sqrt{21 \\cdot 8 \\cdot 7 \\cdot 6} = \\sqrt{7056} = 84$.', 'Usa el semiperímetro y las tres diferencias.')],
    ['euc-areas-2', 'Con la misma altura, las áreas son como las bases.', x('parte-base', 'La base BC mide **12**. Mueve D hasta que el área de △ABD sea a la de △ADC como **1 es a 2**.', { L: 12, m: 1, n: 2, ap: 7, d0: 6 },
      'Misma altura desde A: $BD : DC = 1 : 2$. De 12 unidades, $BD = \\tfrac13 \\cdot 12 = 4$.', 'Reparte la base como se reparten las áreas.')],
    ['euc-areas-2', 'Figuras semejantes: las áreas están en razón k².', x('achica-area', 'Un cartel de **9 por 6** se copia a escala con la **novena parte** del área. Arrastra la esquina de la copia.', { w: 9, h: 6, div: 9 },
      'Área entre 9 quiere decir lados entre 3: la copia mide 3 por 2.', '¿Qué número al cuadrado da la reducción del área?')],
    ['euc-areas-2', 'Las tres medianas dejan seis triángulos equivalentes.', opc('Las tres medianas de un triángulo de 72 cm² se cortan en G. El área del triángulo que forman G y dos de los vértices es:', ['12 cm²', '24 cm²', '36 cm²', '18 cm²'], 1,
      'Cada uno de los seis triángulos vale 12 cm²; el que forman G y dos vértices tiene dos de ellos: 24 cm².', 'Cuenta cuántos de los seis triangulitos lo forman.')],
    ['euc-areas-3', 'Cuadrado inscrito: su diagonal es el diámetro.', x('cuadrado-circulo', 'Un cuadrado está **inscrito** en un círculo de radio **4**. Pon el área del círculo, la del cuadrado y la de la región sombreada.', { modo: 'circunscrito', r: 4, fichas: ['16π', '32', '16π − 32', '64', '16', '32 − 16π', '16π − 64'] },
      'Círculo: $16\\pi$. El cuadrado es un rombo de diagonales 8 y 8: $\\tfrac{8 \\cdot 8}{2} = 32$. Sombreada: $16\\pi - 32$.', 'Las diagonales del cuadrado son diámetros.')],
    ['euc-areas-3', 'Restar: la figura de afuera menos la de adentro.', x('esquinas-cuarto', 'A un cuadrado de lado **12** se le quitan cuatro cuartos de círculo iguales en las esquinas. Ábrelos hasta que lo sombreado mida $144 - 16\\pi$.', { l: 12, k: 16 },
      'Los cuatro cuartos hacen un círculo de radio $r$: $\\pi r^2 = 16\\pi$ da $r = 4$.', 'Las cuatro esquinas juntas forman un círculo.')],
    ['euc-areas-3', 'Corona circular: se restan las áreas, no los radios.', opc('Dos circunferencias concéntricas tienen radios 9 cm y 6 cm. El área de la corona circular que determinan es:', ['9π cm²', '15π cm²', '45π cm²', '117π cm²'], 2,
      'Se restan las áreas: $81\\pi - 36\\pi = 45\\pi$ cm².', 'Calcula cada círculo y resta el chico al grande.')],
  ]);
})());
;
//#archivo js/courses/euclidiana-construcciones.js
// Geometría Euclidiana · mundo 8 «euc-construcciones» Regla y Compás (spec 2026-11-26-curso-euclidiana). Números y contextos propios.
EUC_MUNDOS.push((() => {
  const { leccion, mundo, x, sol, err, opc, guion } = EUC;

  const l1 = leccion('euc-construcciones-1', 'Construcciones elementales', guion(
    ['Dos instrumentos', 'La regla no tiene marcas: solo une dos puntos. El compás traza arcos y lleva una distancia de un lugar a otro.'],
    ['Mediatriz', 'Dos arcos del mismo radio desde A y desde B, con radio mayor que la mitad de AB, se cortan en dos puntos: la recta que los une es la mediatriz.'],
    ['Bisectriz', 'Un arco desde el vértice marca D y E; dos arcos iguales desde D y E se cortan en F. El rayo que va del vértice a F parte el ángulo en dos congruentes.'],
    ['Por qué funciona', 'Cada construcción arma dos triángulos con tres pares de lados iguales: son congruentes por L-L-L.'],
    ['Copiar y repartir', 'Copiando un ángulo se traza una paralela; con marcas iguales en una auxiliar y paralelas, un segmento queda en partes iguales.']), [
    x('compas-mediatriz', 'El segmento AB mide **6**. Abre el compás para que los dos arcos del mismo radio, uno desde A y otro desde B, se corten en **M** y **N**, a **4** del segmento.', { L: 6, h: 4 },
      'La mitad de AB es 3 y la altura es 4: el radio es la hipotenusa, $\\sqrt{3^2 + 4^2} = 5$. Con el mismo radio, M y N equidistan de A y de B.', 'De A al cruce M hay un triángulo rectángulo: un cateto es la mitad de AB y el otro, la altura que se pide.'),
    x('radios-sin-cruce', 'Para trazar la mediatriz de AB se hacen dos arcos del **mismo radio**, uno desde A y otro desde B. Toca **todos** los radios con los que NO salen dos puntos de cruce.', { L: 10, radios: [3, 5, 6, 8, 4] },
      'La mitad de AB es 5. Con 3 y con 4 los arcos no se alcanzan, y con 5 apenas se tocan en un punto: hace falta un radio mayor que la mitad.', 'Imagina los dos arcos acercándose desde los extremos: ¿hasta dónde tiene que llegar cada uno para pasar por encima del otro?'),
    x('razon-del-paso', 'Con el mismo radio se trazaron arcos desde A y desde B, que se cortan en M y N. Pon la **razón** de cada afirmación.', {
      et: ['AM = BM', 'AN = BN', 'MN = MN', '△AMN ≅ △BMN'], metas: ['mismo radio', 'mismo radio', 'lado común', 'L-L-L'], fichas: ['mismo radio', 'mismo radio', 'lado común', 'L-L-L', 'L-A-L', 'ángulo recto'],
      mira: ['Los dos arcos que se cortan en M se trazaron con la misma abertura.', 'También N salió del cruce de dos arcos de igual radio.', 'Ese segmento es el mismo en los dos triángulos.', 'Ya hay tres pares de lados congruentes y ningún ángulo conocido.'],
      trampas: { '3:L-A-L': 'Todavía no se conoce ningún ángulo: solo hay tres pares de lados.', '2:mismo radio': 'MN no se trazó con el compás: es un lado que comparten los dos triángulos.', '3:ángulo recto': 'El ángulo recto es lo que se quiere probar: no se puede usar como razón.' },
      ok: 'Tres pares de lados: congruentes por L-L-L. Por eso MN parte a AB en dos mitades y en ángulo recto.' },
      'AM = BM y AN = BN porque el radio es el mismo; MN es común. Por L-L-L los triángulos AMN y BMN son congruentes, y de ahí sale que MN es la mediatriz.', 'Mira de dónde salió cada segmento: unos los trazó el compás con la misma abertura y otro está en los dos triángulos.'),
    x('bisectriz-cruce', 'Un arco de centro B y radio **5** marcó D y E en los lados del ángulo. Con ese mismo radio se trazan un arco desde D y otro desde E. Lleva **F** al punto donde se cortan.', { B: [2, 1], d: [3, 4], ini: [9, 3] },
      'F queda a 5 de D y a 5 de E. Como BD = BE, DF = EF y BF es común, los triángulos BDF y BEF son congruentes por L-L-L: el rayo BF parte el ángulo en dos iguales.', 'Busca un punto de la cuadrícula que esté a 5 de D y también a 5 de E: piensa en la familia 3-4-5. El vértice B no cuenta.'),
    x('pasos-construccion', 'Para trazar la **bisectriz** del ángulo B solo hay regla sin marcas y compás. Pon los pasos en orden.', {
      fig: 'bisectriz', metas: ['arco desde B', 'arcos desde D y E', 'marcar el cruce F', 'trazar el rayo BF'], fichas: ['arco desde B', 'arcos desde D y E', 'marcar el cruce F', 'trazar el rayo BF', 'medir el ángulo', 'unir D con E'],
      mira: ['Lo primero es marcar D y E en los lados, a la misma distancia de B.', 'Con D y E ya marcados se trazan dos arcos del mismo radio.', 'Los dos arcos se cortan en un punto: ese es F.', 'Al final la regla une B con F: ese rayo es la bisectriz.'],
      trampas: { '0:medir el ángulo': 'Ni la regla ni el compás miden ángulos: se empieza con un arco desde el vértice.', '1:unir D con E': 'Unir D con E no da ningún punto nuevo: hacen falta dos arcos que se corten.', '1:medir el ángulo': 'Ni la regla ni el compás miden ángulos: aquí van dos arcos iguales.' },
      ok: 'Un arco, dos arcos iguales, su cruce y el rayo.' },
      'El arco desde B deja D y E a igual distancia; los arcos iguales desde D y E se cortan en F, y el rayo BF es la bisectriz.', 'Cada paso usa puntos que ya existen: D y E no aparecen hasta que se traza el arco con centro en el vértice.'),
    x('divide-tales', 'AB mide **10** y se quiere partir en **4** partes iguales. En una semirrecta auxiliar se llevaron 4 marcas iguales con el compás y la última se unió con B. Pon **X** donde cae la paralela que sale de la marca **3**.', { L: 10, n: 4, k: 3 },
      'Las paralelas cortan segmentos proporcionales: como las marcas son iguales, AB queda en 4 partes de 2.5, y la tercera cae a $3 \\cdot 2.5 = 7.5$ de A.', 'Las marcas de la auxiliar son iguales entre sí, así que las partes de AB también lo son: ¿cuánto mide cada una?'),
    x('lanza-compas', 'El compás traza un arco desde A y otro igual desde B. Dale el radio que se pide y suéltalo. Puedes fallar **una** vez.', { tiros: [
      { q: 'AB mide **12**. El **menor** radio entero con el que los arcos se cortan en dos puntos', L: 12, r: 7, c: '\\tfrac{12}{2} + 1', e: { 6: 'Con 6 los arcos apenas se tocan en el punto medio: hay que pasar de la mitad.' } },
      { q: 'AB mide **16**. Los arcos deben cortarse a **6** del segmento', L: 16, h: 6, r: 10, c: '\\sqrt{8^2 + 6^2}', e: { 6: 'Con radio 6 los arcos no llegan a la mitad de AB, que es 8.', 14: 'Sumaste 8 y 6: el radio va en diagonal, es una hipotenusa.' } },
      { q: 'AB mide **10**. Los arcos deben cortarse a **12** del segmento', L: 10, h: 12, r: 13, c: '\\sqrt{5^2 + 12^2}', e: { 12: 'El radio no es la altura: es la hipotenusa de catetos 5 y 12.' } }] },
      'Más que la mitad: $6 + 1 = 7$. Después, hipotenusas: $\\sqrt{64 + 36} = 10$ y $\\sqrt{25 + 144} = 13$.', 'El radio siempre debe pasar de la mitad de AB; si se pide una altura, el radio es la hipotenusa de la mitad y esa altura.'),
    sol('Por un punto P exterior a una recta m se trazó una transversal que corta a m en Q. Con el compás se copió en P el ángulo que la transversal forma con m, en la misma posición. ¿Por qué la recta que resulta es paralela a m?',
      ['El ángulo en P se copió con el compás: es [[congruente]] con el ángulo en Q', 'Los dos quedan del mismo lado de la transversal y en la misma posición: son [[correspondientes]]', 'Dos rectas que forman con una transversal ángulos correspondientes congruentes son [[paralelas]]'], ['suplementario', 'perpendiculares', 'opuestos por el vértice'],
      'Copiar el ángulo deja dos correspondientes congruentes, y eso obliga a que las rectas sean paralelas.', 'Piensa en qué pareja de ángulos forman una transversal y dos rectas cuando los ángulos quedan en la misma esquina.'),
    err('Se quiere levantar la perpendicular a una recta por un punto P que está sobre ella.',
      ['Con centro en P y un mismo radio se marcan R y S sobre la recta, a lado y lado de P', 'Con centro en R y en S se trazan dos arcos de radio igual a PR, que se cortan en M', 'Se traza la recta PM, que es perpendicular a la recta dada'], 1,
      ['Con centro en R y en S se trazan dos arcos de un mismo radio mayor que PR, que se cortan en M', 'Con centro en P se traza otro arco de radio mayor, que corta a la recta en M', 'Con centro en R se traza un solo arco de radio PR y se toma en él un punto M cualquiera'],
      'P es el punto medio de RS: con radio PR los arcos solo se tocan en P. Con un radio mayor se cortan en M, y PM es la mediatriz de RS.', 'PM debe ser la mediatriz de RS: recuerda qué radio hace falta para que los dos arcos se corten fuera del segmento.'),
    opc('En las construcciones, la regla no tiene marcas y el compás traza arcos y conserva su abertura. ¿Cuál de estas tareas NO se puede hacer directamente con esos instrumentos?',
      ['Unir dos puntos con una recta', 'Trazar una circunferencia con centro y radio dados', 'Marcar un segmento de 5 cm leyendo la regla', 'Llevar la longitud de un segmento a otra recta'], 2,
      'La regla solo une puntos: no mide. Las longitudes se llevan con la abertura del compás.', 'Piensa en lo único que hace cada instrumento: uno traza rectas por dos puntos y el otro, arcos con un centro y una abertura.'),
  ]);

  const l2 = leccion('euc-construcciones-2', 'Lugares geométricos y construcción de triángulos', guion(
    ['Lugar geométrico', 'Es el conjunto de todos los puntos que cumplen una condición: a una distancia fija de un punto, una circunferencia; equidistantes de dos puntos, la mediatriz.'],
    ['Más lugares', 'A una distancia fija de una recta: dos paralelas. Equidistantes de dos rectas que se cortan: las bisectrices. Los puntos que ven un segmento bajo el mismo ángulo: el arco capaz.'],
    ['Cruzar lugares', 'Un punto que debe cumplir dos condiciones está donde se cortan los dos lugares.'],
    ['Triángulos', 'Con tres lados se cruzan dos arcos (si cada lado es menor que la suma de los otros); también basta con dos lados y el ángulo comprendido, o un lado y sus dos ángulos.'],
    ['Dos circunferencias', 'Las mediatrices se cortan en el circuncentro, centro de la que pasa por los vértices; las bisectrices, en el incentro, centro de la inscrita.']), [
    x('lugar-distancias', 'Lleva **P** a un punto que esté a **5** de A y a **3** de la recta r.', { pts: { A: [5, 7] }, recta: 1, conds: [['d', 'A', 5], ['r', 3]], ini: [7, 2],
      txt: 'sobre la paralela a 3 de $r$, donde la corta la circunferencia de centro $A$ y radio 5', ok: 'Está en la circunferencia de centro A y radio 5 y en la paralela a 3 de r.' },
      'Los puntos a 3 de r forman una paralela; los que están a 5 de A, una circunferencia. Se cortan donde A queda 3 arriba y 4 a un lado: $\\sqrt{3^2 + 4^2} = 5$.', 'Primero ubica todos los puntos que están a 3 de la recta: forman una línea. Sobre ella busca el que queda a 5 de A.'),
    x('lugar-equidista', 'La circunferencia tiene centro O y radio 5. Lleva **P** a un punto de ella que **equidiste** de A y de B.', { pts: { O: [7, 5], A: [6, 8], B: [9, 5] }, conds: [['d', 'O', 5, true], ['eq', 'A', 'B']], ini: [12, 5],
      txt: 'donde la mediatriz de $AB$ corta a la circunferencia', ok: 'Está sobre la circunferencia y sobre la mediatriz de AB.' },
      'Los puntos que equidistan de A y B forman la mediatriz de AB. Esa recta corta a la circunferencia en dos puntos, y cualquiera de los dos cumple las dos condiciones.', 'Equidistar de A y de B es estar en la mediatriz de AB: pasa por su punto medio y es perpendicular a él. Síguela hasta la circunferencia.'),
    x('tercer-lado', 'Se va a construir un triángulo con dos lados de **9** y **5**. ¿Entre qué enteros puede medir el tercero para que los dos arcos se corten?', { a: 9, b: 5, max: 15 },
      'Más que la resta, 4, y menos que la suma, 14: de 5 a 13. Con 4 o con 14 los arcos apenas se tocan y queda una línea.', 'Traza la base de 9 y piensa en el arco de radio 5 desde un extremo: ¿qué radios del otro arco alcanzan a cortarlo?'),
    x('datos-determinan', 'Toca **todos** los datos con los que se puede construir un triángulo, y solo uno (sin contar su posición).', { casos: [
      { t: 'Lados de 4, 6 y 9', si: true },
      { t: 'Lados de 3, 5 y 9', no: 'Con 3, 5 y 9 los arcos no se cortan: 3 + 5 no alcanza a 9.' },
      { t: 'Lados de 5 y 7 con 40° entre ellos', si: true },
      { t: 'Ángulos de 50°, 60° y 70°', no: 'Con solo los ángulos salen triángulos de muchos tamaños: semejantes, no uno solo.' },
      { t: 'Un lado de 6 con 50° y 60° en sus extremos', si: true },
      { t: 'Un lado de 6 con 100° y 90° en sus extremos', no: 'Dos ángulos que suman 190° no dejan que los otros dos lados se encuentren.' }],
      falta: 'Falta alguno: tres lados que cierran, L-A-L y A-L-A fijan un solo triángulo.', ok: 'L-L-L (si cierra), L-A-L y A-L-A: los mismos criterios de congruencia.' },
      'Tres lados que cumplen la desigualdad triangular, dos lados con el ángulo comprendido, o un lado con sus dos ángulos (que sumen menos de 180°) dan un único triángulo.', 'Para cada dato imagina la construcción: ¿los trazos se encuentran en un punto, y en uno solo a cada lado de la base?'),
    x('triangulo-tres-lados', 'La base AB mide **14**. Lleva **C** al cruce de los dos arcos para que AC mida **13** y BC mida **15**.', { A: 0, ab: 14, ac: 13, bc: 15, ini: [7, 4] },
      'Con altura 12: $5^2 + 12^2 = 13^2$ desde A y $9^2 + 12^2 = 15^2$ desde B, y $5 + 9 = 14$. C queda 5 a la derecha de A y 12 arriba.', 'El arco de centro A y radio 13 pasa por pocos puntos de la cuadrícula (familia 5-12-13). Busca el que además queda a 15 de B.'),
    x('pasos-construccion', 'Se quiere trazar la circunferencia que pasa por los **tres vértices** del triángulo ABC. Pon los pasos en orden.', {
      fig: 'circun', metas: ['dos mediatrices', 'marcar el cruce O', 'abrir de O hasta A', 'girar el compás'], fichas: ['dos mediatrices', 'marcar el cruce O', 'abrir de O hasta A', 'girar el compás', 'dos bisectrices', 'abrir de A hasta B'],
      mira: ['El centro equidista de los vértices: se empieza por las mediatrices de dos lados.', 'Donde se cortan las dos mediatrices está el centro O.', 'El radio va del centro O a un vértice.', 'Con esa abertura y centro en O se traza la circunferencia.'],
      trampas: { '0:dos bisectrices': 'Las bisectrices dan el centro de la inscrita; para pasar por los vértices van las mediatrices.', '2:abrir de A hasta B': 'El radio va del centro a un vértice, no de un vértice a otro.' },
      ok: 'El circuncentro equidista de A, B y C.' },
      'Las mediatrices de dos lados se cortan en O, que equidista de los tres vértices; con radio OA la circunferencia pasa por A, B y C.', 'El centro debe estar a la misma distancia de A, de B y de C: ¿qué lugar geométrico equidista de dos puntos?'),
    x('centro-inscrita', 'El triángulo tiene catetos de 8 y 6. Lleva **I** al centro de la circunferencia **inscrita**: el punto que está a la misma distancia de los **tres lados**.', { Q: [3, 1], a: 8, b: 6, ini: [8, 2] },
      'Equidistar de dos lados es estar en la bisectriz de su ángulo. Sobre la bisectriz del ángulo recto, el punto que está a 2 de los catetos también queda a 2 de la hipotenusa: es el incentro.', 'Empieza por la bisectriz del ángulo recto: ahí cada punto está a lo mismo de los dos catetos. Avanza por ella hasta igualar la distancia a la hipotenusa.'),
    x('cuenta-cruces', 'Se trazan los dos lugares geométricos. ¿Cuántos puntos cumplen las **dos** condiciones a la vez? Puedes fallar **una** vez.', { tiros: [
      { q: 'A está a **2** de la recta r. Puntos a **5** de A y a **3** de r', k: 'cp', a: 2, R: 5, d: 3, r: 3, c: '2 + 1 = 3', e: { 4: 'La paralela de abajo queda justo a 5 de A: la circunferencia solo la toca.', 2: 'Hay dos paralelas a 3 de r, una a cada lado, y la de abajo también cuenta.' } },
      { q: 'A y B están a **10**. Puntos a **6** de A y a **8** de B', k: 'cc', D: 10, r1: 6, r2: 8, r: 2, c: '8 - 6 < 10 < 8 + 6 \\Rightarrow 2', e: { 1: 'Las circunferencias se cortan a los dos lados de AB: uno arriba y otro abajo.' } },
      { q: 'A y B están a **12**. Puntos a **5** de A y a **7** de B', k: 'cc', D: 12, r1: 5, r2: 7, r: 1, c: '5 + 7 = 12 \\Rightarrow 1', e: { 2: 'Como 5 + 7 = 12, las circunferencias apenas se tocan sobre AB: ahí no hay triángulo.' } }] },
      'La paralela de arriba corta dos veces y la de abajo es tangente: 3. Con $2 < 10 < 14$ hay 2 cruces. Con $5 + 7 = 12$ las circunferencias se tocan en 1.', 'Dibuja cada lugar: una circunferencia, dos paralelas o dos circunferencias, y mira si se cortan, se tocan o no se alcanzan.'),
    sol('Tres veredas A, B y C no están en línea recta. ¿Dónde se instala una antena que quede a la misma distancia de las tres?',
      ['Los puntos que equidistan de A y de B forman la [[mediatriz]] de AB', 'Los que equidistan de B y de C forman la mediatriz de [[BC]]', 'La antena va donde se cortan: es el [[circuncentro]] del triángulo ABC'], ['bisectriz', 'incentro', 'AC'],
      'Cada mediatriz reúne los puntos que equidistan de dos veredas; su cruce equidista de las tres: el circuncentro.', 'Cada condición «a la misma distancia de dos puntos» es un lugar geométrico: nombra cuál y cruza dos de ellos.'),
    err('Se pide construir el triángulo ABC con AB = 7, el ángulo A de 50° y AC = 4.',
      ['Se traza el segmento AB de 7', 'En A se copia el ángulo de 50°, con un lado sobre AB', 'Con centro en B y radio 4 se marca C sobre el otro lado del ángulo', 'Se une C con B'], 2,
      ['Con centro en A y radio 4 se marca C sobre el otro lado del ángulo', 'Con centro en B y radio 7 se marca C sobre el otro lado del ángulo', 'Con centro en A y radio 7 se marca C sobre el segmento AB'],
      'AC sale de A: el compás se apoya en A con abertura 4. Así el ángulo de 50° queda comprendido entre los lados de 7 y 4 (L-A-L).', '¿Desde cuál extremo se mide el lado AC? Ahí va la punta fija del compás.'),
    opc('Se quiere construir un triángulo con dos lados de 4 cm y 5 cm. ¿Con cuál de estas medidas del tercer lado NO se puede construir?',
      ['9 cm', '8 cm', '2 cm', '6 cm'], 0,
      'Como $4 + 5 = 9$, con 9 cm los dos arcos apenas se tocan sobre la base: queda una línea, no un triángulo.', 'Cada lado debe ser menor que la suma de los otros dos y mayor que su diferencia.'),
  ]);

  return mundo('euc-construcciones', [l1, l2], [
    ['euc-construcciones-1', 'Mediatriz: dos arcos del mismo radio, mayor que la mitad del segmento.', x('compas-mediatriz', 'AB mide **8**. Abre el compás para que los arcos del mismo radio desde A y desde B se corten a **3** del segmento.', { L: 8, h: 3 },
      'La mitad de AB es 4 y la altura 3: el radio es $\\sqrt{4^2 + 3^2} = 5$.', 'El radio es una hipotenusa: un cateto es la mitad de AB y el otro, la altura.')],
    ['euc-construcciones-1', 'Marcas iguales en una auxiliar y paralelas: partes iguales.', x('divide-tales', 'AB mide **12** y se parte en **8** partes iguales con marcas en una semirrecta auxiliar. Pon **X** donde cae la paralela que sale de la marca **3**.', { L: 12, n: 8, k: 3 },
      'Cada parte mide $12 \\div 8 = 1.5$, y la tercera paralela cae a $3 \\cdot 1.5 = 4.5$ de A.', 'Las partes de AB son iguales entre sí: halla primero cuánto mide una.')],
    ['euc-construcciones-1', 'Perpendicular por un punto: es la mediatriz de un segmento auxiliar.', opc('Para bajar la perpendicular a una recta desde un punto P exterior, un arco de centro P corta a la recta en R y S; luego dos arcos iguales desde R y S se cortan en M. La recta PM es perpendicular porque:',
      ['P y M están a la misma distancia de la recta', 'P y M equidistan de R y de S: PM es la mediatriz de RS', 'El triángulo PRS siempre es equilátero', 'Los arcos desde R y S tienen el mismo radio que el de centro P'], 1,
      'P equidista de R y S (mismo arco) y M también (arcos iguales): los dos están en la mediatriz de RS.', '¿Qué recta reúne a todos los puntos que equidistan de R y de S?')],
    ['euc-construcciones-2', 'Tres lados: el tercer vértice es el cruce de dos arcos.', x('triangulo-tres-lados', 'La base AB mide **4**. Lleva **C** al cruce de los dos arcos para que AC mida **15** y BC mida **13**.', { A: 0, ab: 4, ac: 15, bc: 13, ini: [6, 5] },
      'Con altura 12: $9^2 + 12^2 = 15^2$ y $5^2 + 12^2 = 13^2$, con $9 - 5 = 4$. C queda más allá de B: el triángulo es obtusángulo.', 'Busca una altura común a las familias 9-12-15 y 5-12-13; los pies no tienen que caer entre A y B.')],
    ['euc-construcciones-2', 'Circuncentro: cruce de las mediatrices, equidista de los vértices.', x('centro-tres-puntos', 'Lleva **P** al centro de la circunferencia que pasa por A, B y C: el punto que **equidista** de los tres.', { pts: { A: [3, 2], B: [11, 2], C: [10, 9] }, conds: [['eq', 'A', 'B'], ['eq', 'B', 'C']], circ: 'A', ini: [5, 6],
      txt: 'el circuncentro: donde se cortan las mediatrices de $AB$ y de $BC$', ok: 'Equidista de A, B y C: es el circuncentro.' },
      'La mediatriz de AB es vertical y pasa por su punto medio; sobre ella, el punto que queda a 5 de B y de C es el circuncentro.', 'Empieza por la mediatriz de AB: todos sus puntos equidistan de A y de B. Sobre ella iguala la distancia a C.')],
    ['euc-construcciones-2', 'Incentro: cruce de las bisectrices, centro de la inscrita.', opc('El punto donde se cortan las bisectrices de los tres ángulos de un triángulo es el centro de:',
      ['la circunferencia que pasa por los tres vértices', 'la mediatriz del lado mayor', 'el arco capaz del lado mayor', 'la circunferencia tangente a los tres lados'], 3,
      'Cada bisectriz reúne los puntos que equidistan de dos lados: su cruce equidista de los tres y es el centro de la inscrita.', 'Los puntos de una bisectriz están a la misma distancia de los dos lados del ángulo.')],
  ]);
})());
;
const COURSES = [];
;
//#archivo js/courses/euclidiana.js
// Curso de Geometría Euclidiana (spec 2026-11-26-curso-euclidiana): ocho mundos, uno por capítulo del libro de referencia,
// en el orden del temario (EUC_TEMARIO). Va después de data.js: arma el curso con los mundos de js/courses/euclidiana-*.js y
// lo pone en COURSES después de Geometría Vectorial. Nace en borrador
// (supabase/migrations/20261126000003_curso_euclidiana.sql) hasta la revisión docente.
const COURSE_EUC = {
  id: 'euc', level: 'Semestre 1', name: 'Geometría Euclidiana', icon: '△', color: '#2dd4bf',
  tagline: 'Figuras, medidas y razones: aprende a demostrar lo que ves.',
  units: EUC_TEMARIO.map(([w]) => EUC_MUNDOS.find(u => u.world === w)).filter(Boolean),
  soon: EUC.pendientes(EUC_MUNDOS),
};
COURSES.splice(COURSES.findIndex(c => c.id === 'geo') + 1, 0, COURSE_EUC);
;
//#archivo js/courses/sin-escribir.js
// Sin escribir (spec 2026-11-17-sin-escribir): ningún ejercicio pide teclear un número. Cada ejercicio `num(...)` de los
// cursos se cambia aquí, al cargar, por un juego: «Arma la cuenta» (el estudiante plantea la operación con fichas y el
// juego la calcula) o «Escala la solución» (elige el paso válido en cada nivel del razonamiento). El enunciado, la
// explicación y la pista del ejercicio original se conservan.
// La tabla va por `lección#posición` (las evaluaciones: `exam-<mundo>#posición`). Si alguien mueve un ejercicio y la
// ficha deja de dar su respuesta, el cambio no se aplica (queda el ejercicio de escribir) y `tests/sin-escribir.test.js` avisa.
//   C('7 * 200000 / 100000', ['1000'])  → Arma la cuenta: una cuenta correcta y las fichas que sobran.
//   E([paso válido, falso, falso], …)   → Escala la solución: un nivel por paso; el válido va primero.

const SIN_ESCRIBIR = (() => {
  const C = (sol, traps = []) => ({ game: 'arma-la-cuenta', sol: sol.split(' '), traps });
  const E = (...levels) => ({ game: 'escala-solucion', levels });
  return {
    // ---------- Álgebra ----------
    'alg-0a#4': C('7 - 2', ['3', '1']),
    'alg-0b#3': C('2 ^ 4', ['1', '6', '8']),
    'exam-conjuntos#3': C('2 ^ 5', ['10', '4']),
    'alg-12b#4': E(['Junta 4 · 25 = 100', 'Junta 4 · 19 = 100', 'Junta 4 · 25 = 29'], ['19 · 100 = 1900', '19 · 100 = 190', '19 + 100 = 119']),
    'alg-12c#3': C('5/6 * 9/10', ['6/5']),
    'exam-numeros#6': C('2.25 - -3.5', ['3.5']),
    'alg-12#3': C('7 * 200000 / 100000', ['1000', '100']),
    'alg-12#4': C('13500 / 5', ['5600', '2']),
    'alg-13c#5': C('476000 / 1.19', ['0.19', '0.81']),
    'exam-razones#6': C('7 * 15 / 2', ['100']),
    'alg-22a#3': C('r ( 64 + 36 )', ['8', '6']),
    'alg-22b#2': C('2 + 4', ['20', '80', '5']),
    'exam-potencias#5': C('( r r 16 ) ^ 3', ['4', '12']),
    'alg-14d#3': C('6 + 2 * 6', ['12', '3']),
    'alg-4a#3': C('-5 * 3 ^ 2 + 30 * 3 + 1', ['6']),
    'alg-4a#4': C('15 * 15', ['30', '2']),
    'alg-73#3': C('ln(30) / ln(4)', ['30', '4']),
    'alg-73#4': C('ln(2) / 0.04', ['2', '4']),
    // ---------- Trigonometría ----------
    'trig-41a#2': C('180 / π', ['360', '2']),
    'trig-41b#2': C('50 * 120 * π / 180', ['360']),
    'trig-1#1': C('10 * 3/5', ['5/3', '4/5']),
    'trig-2#1': C('10 * sen(60°)', ['cos(60°)', 'tan(60°)']),
    'trig-42c#2': C('2000 / sen(30°)', ['cos(30°)', 'tan(30°)']),
    'trig-3#1': C('-12 / r ( 5 ^ 2 + 12 ^ 2 )', ['13', '17']),
    'trig-43b#2': C('360 - 315', ['180', '270']),
    'trig-44a#1': E(['La amplitud es |a|', 'La amplitud es a', 'La amplitud es 2π ÷ |a|'], ['4', '−4', 'π/2']),
    'trig-44b#1': C('π / 4', ['2', '8']),
    'trig-45#2': C('360 - 210', ['180', '30']),
    'trig-45#3': E(['sen θ = 5/6', 'cos θ = 5/6', 'tan θ = 5/6'], ['θ = sen⁻¹(5/6)', 'θ = cos⁻¹(5/6)', 'θ = tan⁻¹(5/6)'], ['θ ≈ 56.4°', 'θ ≈ 33.6°', 'θ ≈ 39.8°']),
    'trig-4#1': C('-1 * r ( 1 + 2 ^ 2 )'),
    'trig-47b#2': E(['1 − cos²x = sen²x', '1 − cos²x = −sen²x'], ['1 + cot²x = csc²x', '1 + cot²x = sec²x'], ['sen²x · csc²x = 1', 'sen²x · csc²x = sen⁴x', 'sen²x · csc²x = 0']),
    'trig-48a#1': C('3/5 * -5/13 + 4/5 * 12/13', ['-4/5', '-12/13']),
    'trig-48b#2': C('2 * 5/13 * -12/13', ['12/13']),
    'trig-49#2': E(['3x = π/4 + kπ', '3x = π/4 + kπ/2'], ['x = π/12 + kπ/3', 'x = π/12 + kπ/6'], ['k = 0, 1, 2: tres soluciones', 'k = 0 a 5: seis soluciones', 'k = 0: una solución']),
    'trig-46a#1': C('10 * sen(45°) / sen(30°)', ['cos(30°)']),
    'trig-46b#1': E(['c² = 5² + 8² − 2·5·8·cos 60°', 'c² = 5² + 8² + 2·5·8·cos 60°', 'c² = 5² + 8² − 2·5·8'], ['c² = 89 − 40 = 49', 'c² = 89 + 40 = 129', 'c² = 89 − 80 = 9'], ['c = √49 = 7', 'c = √129 ≈ 11.36', 'c = √9 = 3']),
    'trig-151#2': C('r ( 6 ^ 2 + 8 ^ 2 )', ['14']),
    'trig-151#3': C('180 + 45', ['360', '90']),
    'trig-152#3': E(['z = √2 cis 135°', 'z = √2 cis 45°', 'z = 2 cis 135°'], ['z⁴ = (√2)⁴ cis (4 · 135°)', 'z⁴ = 4 · √2 cis (135° + 4°)'], ['4 cis 540° = 4 cis 180°', '4 cis 540° = 4 cis 0°'], ['−4', '4']),
    'trig-153#3': C('90 / 3', ['8', '360', '2']),
    // ---------- Cálculo ----------
    'alg-32#4': E(['15 > 5x', '15 < 5x', '−1 > 5x'], ['x < 3', 'x > 3', 'x ≤ 3'], ['mayor entero: 2', 'mayor entero: 3', 'mayor entero: 4']),
    'alg-26c#3': C('75 - 0.4', ['2']),
    'alg-26c#4': C('7 * -2', ['2', '-7', '9', '5']),
    'alg-51#3': C('6 + 8 + r ( 6 * 6 + 8 * 8 )', ['0']),
    'alg-51#4': C('2 * -1 - 4', ['3']),
    'calc-recta#3': C('12 / 3', ['2', '-2']),
    'calc-recta#4': C('-1 / -1/4 + 1', ['1/4']),
    'alg-52#3': C('( -2 ) ^ 2 - 3 * -2'),
    'alg-52#4': C('6 / 2', ['-6', '1']),
    'calc-tipos#3': C('5 - 3', ['11', '1']),
    'calc-tipos#4': C('24 / 2 ^ 3', ['6']),
    'alg-53#3': E(['Primero g: g(1) = 1', 'Primero f: f(1) = 2'], ['Luego f(1) = 1² + 1', 'Luego g(2) = 3 · 2 − 2'], ['2', '4']),
    'alg-53#4': E(['Primero f: f(2) = 5', 'Primero g: g(2) = 4'], ['Luego g(5) = 3 · 5 − 2', 'Luego f(4) = 4² + 1'], ['13', '17']),
    'calc-tramos#3': C('6 + 1.5 * ( 6 - 2 )'),
    'calc-tramos#4': C('5 - 3', ['-5', '7']),
    'alg-61#3': C('3 * 5 - 4', ['2']),
    'alg-61#4': C('1 - 3', ['6']),
    'alg-62#3': C('( 13 + 7 ) / 4'),
    'alg-62#4': C('( 29 - 2 ) ^ 1/3'),
    'calc-1#0': C('3 * 2 + 1'),
    'calc-1#1': E(['(x − 1)(x + 1) ÷ (x − 1)', '(x − 1)² ÷ (x − 1)'], ['x + 1, con x → 1', 'x − 1, con x → 1'], ['2', '0']),
    'calc-2#0': E(['Divide todo entre x²', 'Reemplaza x por ∞ y resta'], ['3 + 1/x²', '3x² + 1'], ['3', '∞']),
    'calc-3#1': C('2 * 3', ['9']),
    'calc-4#1': C('6 * 1 + 2', ['3']),
    'calc-5#1': C('6 / 2', ['-6', '1']),
    // ---------- Física, Cálculo integral, Álgebra lineal ----------
    'fis-1#0': C('20 * 5', ['2']),
    'fis-1#1': C('2 * 6', ['0']),
    'fis-1#2': C('2 * 6 ^ 2 / 2'),
    'fis-2#2': C('r ( 2 * 20 / 10 )'),
    'fis-3#0': C('5 * 3', ['2']),
    'fis-3#2': C('10 * 9.8'),
    'fis-4#1': C('10 * sen(30°)', ['cos(30°)']),
    'fis-5#0': C('2 * 3 ^ 2 / 2'),
    'fis-5#1': C('1 * 10 * 5'),
    'fis-5#2': C('r ( 2 * 10 * 5 )'),
    'int-1#0': C('2 * 4 / 2'),
    'int-2#1': C('3 ^ 3 / 3', ['2']),
    'lin-1#1': C('r ( 3 ^ 2 + 4 ^ 2 )', ['7']),
    'lin-1#2': C('1 * 3 + 2 * 4'),
    'lin-2#1': C('2 * 3 - 1 * 1'),
  };
})();

// Cambia en los cursos cada ejercicio de escribir por su juego. Devuelve cuántos cambió y cuáles no pudo.
function sinEscribir(courses, table = SIN_ESCRIBIR) {
  const out = { done: 0, missing: [], mismatch: [], unused: new Set(Object.keys(table)) };
  const swap = (list, id) => (list || []).forEach((ex, i) => {
    if (!ex || ex.type !== 'input') return;
    const key = `${id}#${i}`, t = table[key];
    if (!t) { out.missing.push(key); return; }
    out.unused.delete(key);
    const { type, answer, tol, prefix, suffix, answerText, ...rest } = ex;
    let params;
    if (t.game === 'arma-la-cuenta') {
      const v = GAMES['arma-la-cuenta']?.evaluate(t.sol), lim = tol ?? 1e-6 * Math.max(1, Math.abs(answer));
      if (!(Math.abs(v - answer) <= lim)) { out.mismatch.push(key); return; }   // la ficha ya no es de este ejercicio: se deja como estaba
      // El juego calcula exacto: vale la cuenta de la ficha, no el redondeo que se aceptaba al escribir (con ese margen
      // pasaban cuentas falsas). La tolerancia vieja solo dice cuántos decimales mostrar.
      const round = { sol: t.sol, traps: t.traps, answer: v, tol: 1e-9 * Math.max(1, Math.abs(v)), ...(tol != null ? { digits: tol } : {}), ...(suffix ? { unit: suffix } : {}) };
      params = { rounds: [round] };
    } else params = { rounds: [{ levels: t.levels }] };
    list[i] = { ...rest, type: 'play', game: t.game, params };
    out.done++;
  });
  for (const c of courses) for (const u of c.units || []) {
    for (const l of u.lessons || []) swap(l.ex, l.id);
    if (u.exam) { const exs = u.exam.items.map(it => it.ex); swap(exs, `exam-${u.world}`); exs.forEach((ex, i) => { u.exam.items[i].ex = ex; }); }
    if (u.boss) swap(u.boss.ex, u.boss.id);
  }
  out.unused = [...out.unused];
  return out;
}
if (typeof COURSES !== 'undefined') {
  const r = sinEscribir(COURSES);
  if ((r.missing.length || r.mismatch.length) && typeof console !== 'undefined') console.warn('sin-escribir: quedan ejercicios de escribir', r.missing, r.mismatch);
}
;
ZUKA_DATOS(COURSES);
})();
