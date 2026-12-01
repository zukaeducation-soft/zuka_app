// Gimnasio del mundo ari-operar «Operaciones con Naturales» (spec 2026-12-01-aritmetica-mundos): dos retos de Fuerza y dos de
// Élite que cruzan lecciones, con las escenas de los juegos y datos propios.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-a-${id}`, after, level, title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });

  reto('operar-1', ['ari-operar-1', 'ari-operar-2'], 2, 'La salida a la laguna', 'Redondear y contar lo que falta', 'Un grupo calcula cuánto cuesta un paseo y cuánto le falta por reunir.', [
    ['La cuenta rápida', 'Antes de sumar, cambia cada precio por el mil más cercano.', 'op-estima-compra',
      'Redondea cada gasto a los **miles** y calcula cuánto cuesta aproximadamente el paseo.',
      { precios: [['bus', '18 700'], ['almuerzo', '14 200'], ['lancha', '9 850']], et: ['bus', 'almuerzo', 'lancha', 'total'], ops: ['+', '+', '='],
        metas: ['19 000', '14 000', '10 000', '43 000'], fichas: ['19 000', '14 000', '10 000', '43 000', '18 000', '15 000', '9 000', '42 000'],
        mira: ['Mira las centenas del precio del bus.', 'Mira las centenas del almuerzo.', 'Mira las centenas de la lancha.', 'Suma los tres precios ya redondeados.'], ok: 'Con esa cifra ya se sabe cuánto hay que reunir.' },
      '$18\\,700 \\approx 19\\,000$, $14\\,200 \\approx 14\\,000$ y $9\\,850 \\approx 10\\,000$. La suma es $43\\,000$.',
      ['La cifra de las centenas decide si cada precio sube o se queda en su mil.', 'Redondea de a uno y suma solamente al final.'], '19 000 + 14 000 + 10 000 = 43 000'],
    ['Lo que falta', 'Sube desde lo que ya hay hasta la meta, saltando por números redondos.', 'op-saltos-completar',
      'Ya reunieron **28 600** pesos. Pon cada salto y cuánto les **falta** para llegar a **43 000**.',
      { pts: [28600, 29000, 30000, 43000], metas: ['400', '1 000', '13 000', '14 400'], fichas: ['400', '1 000', '13 000', '14 400', '600', '14 000', '15 400'],
        mira: ['De 28 600 al mil siguiente.', 'De 29 000 a 30 000.', 'De 30 000 a la meta.', 'Junta los tres saltos.'], ok: 'Saltar por redondos es restar sin enredos.' },
      '$400 + 1\\,000 + 13\\,000 = 14\\,400$: eso es $43\\,000 - 28\\,600$.',
      ['Cada salto va de un punto al siguiente de la recta.', 'Primero completa el mil, después ve hasta la decena de mil y por último hasta la meta.'], '400 + 1 000 + 13 000 = 14 400']],
    'El paseo cuesta cerca de 43 000 pesos y faltan 14 400.', 'Redondear sirve para planear; restar contando saltos sirve para saber lo que falta.');

  reto('operar-2', ['ari-operar-3', 'ari-operar-4'], 2, 'Las sillas del grado', 'Partir en pedazos', 'En la ceremonia se arman filas de sillas y luego se reparten entre dos salones.', [
    ['Cuántas sillas', 'Parte cada número en decenas y unidades y llena los cuatro pedazos.', 'op-cuadros-cuatro',
      'Hay **24** filas de **14** sillas. Llena los cuatro pedazos del rectángulo y súmalos.', { a: [20, 4], b: [10, 4], metas: ['200', '40', '80', '16', '336'], fichas: ['200', '40', '80', '16', '336', '8', '240', '28'],
        mira: ['Cruce de 20 y 10.', 'Cruce de 4 y 10.', 'Cruce de 20 y 4.', 'Cruce de 4 y 4: se multiplican.', 'Junta los cuatro.'], ok: 'El rectángulo grande es la suma de sus cuatro pedazos.' },
      '$200 + 40 + 80 + 16 = 336$ sillas.',
      ['Cada pedazo es el número de arriba por el de la izquierda.', 'Suma primero los dos pedazos grandes y luego los pequeños.'], '200 + 40 + 80 + 16 = 336'],
    ['Dos salones', 'Reparte primero las centenas y pasa lo que sobre al puesto siguiente.', 'op-division-larga',
      'Las **336** sillas se reparten por igual entre **2** salones. Divide puesto por puesto.', { D: 336, d: 2, metas: ['1', '1', '13', '6', '1', '16', '8', '0'], fichas: ['1', '1', '13', '6', '1', '16', '8', '0', '3', '7', '31'],
        mira: ['De 3 centenas, ¿cuántas le tocan a cada salón?', '¿Cuántas centenas sobran?', 'La centena que sobra son 10 decenas: júntalas con las 3.', '¿Cuántas decenas a cada salón?', '¿Cuántas decenas sobran?', 'La decena que sobra son 10 unidades: júntalas con las 6.', '¿Cuántas unidades a cada salón?', '¿Queda algo?'], ok: 'Cada salón recibe la misma cantidad y no sobra nada.' },
      'Centenas: 1 y sobra 1. Decenas: 13 da 6 y sobra 1. Unidades: 16 da 8. $336 \\div 2 = 168$.',
      ['Lo que sobra en un puesto vale diez en el puesto siguiente.', 'Ve de izquierda a derecha, un puesto a la vez.'], '336 ÷ 2 = 168']],
    'Son 336 sillas y cada salón recibe 168.', 'Multiplicar junta grupos iguales y dividir los vuelve a separar.');

  reto('operar-3', ['ari-operar-2', 'ari-operar-3', 'ari-operar-4'], 3, 'La panadería del barrio', 'Multiplicar, restar y repartir', 'Se hornea pan, se vende una parte y lo que queda se empaca.', [
    ['El horneado', 'Parte el 34 en 4 unidades y 3 decenas y multiplica 27 por cada parte.', 'op-columna-producto',
      'Salen **34** latas con **27** panes cada una. Completa **27 × 34**.', { a: 27, b: 34, metas: ['108', '810', '918'], fichas: ['108', '810', '918', '81', '189', '1 188'],
        mira: ['Multiplica 27 por las 4 unidades.', 'El 3 vale 30: el segundo renglón termina en cero.', 'Suma los dos renglones.'], ok: 'Dos renglones: unidades y decenas.' },
      '$27 \\times 4 = 108$ y $27 \\times 30 = 810$: $108 + 810 = 918$ panes.',
      ['El segundo renglón es de decenas, así que termina en cero.', 'Calcula cada renglón por separado antes de sumar.'], '108 + 810 = 918'],
    ['Las ventas', 'Prepara el número de arriba pidiendo prestado y luego resta puesto por puesto.', 'op-columna-resta',
      'De los **918** panes se vendieron **359**. Completa la resta.', { a: 918, b: 359, metas: ['8', '10', '18', '5', '5', '9'], fichas: ['8', '10', '18', '5', '5', '9', '1', '7'],
        mira: ['Las centenas prestaron una.', 'Las decenas prestaron una y recibieron diez.', 'Las unidades recibieron diez.', 'Resta las centenas.', 'Resta las decenas.', 'Resta las unidades.'], ok: '918 es 8 centenas, 10 decenas y 18 unidades.' },
      '$8 - 3 = 5$, $10 - 5 = 5$ y $18 - 9 = 9$: quedan $559$ panes.',
      ['Las unidades de arriba no alcanzan: pide una decena.', 'Después de prestar, las decenas tampoco alcanzan: pide una centena.'], '918 − 359 = 559'],
    ['Las bolsas', 'Divide una sola vez y lee qué se pregunta en cada renglón.', 'op-que-sobra',
      'Los **559** panes se empacan en bolsas de **6**. Contesta cada pregunta.', { et: ['Bolsas llenas', 'Panes que sobran', 'Bolsas para guardar todo'], metas: ['93', '1', '94'], fichas: ['93', '1', '94', '92', '7', '90'],
        mira: ['Cuenta solo las bolsas completas.', 'Es lo que no completa una bolsa.', 'Lo que sobra también necesita bolsa.'], ok: 'Una misma división, tres respuestas.' },
      '$559 = 6 \\times 93 + 1$: 93 bolsas llenas, sobra 1 pan y con una bolsa más van 94.',
      ['Reparte primero las decenas de 559 entre 6 y sigue con las unidades.', 'La tercera respuesta cuenta también la bolsa a medio llenar.'], '93 llenas y una más = 94']],
    'Salen 918 panes, quedan 559 y se necesitan 94 bolsas.', 'En un problema largo cada resultado alimenta el paso siguiente.');

  reto('operar-4', ['ari-operar-3', 'ari-operar-4', 'ari-operar-5'], 3, 'El torneo del barrio', 'Orden y reparto', 'El equipo hace compras, empaca bebidas y revisa las cuentas de la jornada.', [
    ['La devuelta', 'Primero se junta toda la compra y eso se quita de lo que se pagó.', 'op-signos-recibo',
      'Se compran **6** jugos de **4 000** y un inflador de **7 000**. Se paga con **50 000**. Pon los signos.', { paga: 50000, n: 6, precio: 4000, extra: 7000, metas: ['−', '×', '+'], fichas: ['−', '×', '+', '÷', '×'],
        mira: ['La devuelta quita la compra de lo que se pagó.', 'Los jugos son grupos iguales.', 'El inflador se agrega a la compra.'], ok: '50 000 − (24 000 + 7 000) = 19 000.' },
      '$6 \\times 4\\,000 = 24\\,000$, con el inflador son 31 000 y la devuelta es $19\\,000$.',
      ['Dentro del paréntesis va todo lo que se compró.', 'Piensa qué pasa con la plata que se entrega: se le quita la compra.'], '50 000 − 31 000 = 19 000'],
    ['Las canastas', 'Busca cuántos grupos completos caben sin pasarte.', 'op-llena-cajas',
      'Hay **58** botellas y cada canasta lleva **8**. ¿Cuántas canastas quedan **llenas**?', { total: 58, caja: 8, cosa: 'botellas' },
      '$58 = 8 \\times 7 + 2$: 7 canastas llenas.',
      ['Recorre la tabla del ocho hasta acercarte a la cantidad de botellas.', 'Cuando lo que queda suelto no completa otra canasta, ya terminaste.'], '58 = 8 × 7 + 2, llenas → 7'],
    ['El marcador', 'Respeta el orden: paréntesis, potencias, por y entre, más y menos.', 'op-tiro-orden',
      'Calcula cada cuenta del marcador y lanza la bola a su resultado.', { tiros: [
        { q: 'Primer partido', e: '(9 + 15) ÷ 4', tex: '(9 + 15) \\div 4', r: 6 },
        { q: 'Segundo partido', e: '5 + 4² − 1', tex: '5 + 4^2 - 1', r: 20, err: { 12: 'La potencia no es 4 por 2: son 4 veces 4.' } },
        { q: 'La final', e: '36 ÷ 6 × 3', tex: '36 \\div 6 \\times 3', r: 18, err: { 2: 'Va de izquierda a derecha: primero 36 entre 6.' } }] },
      '$(9 + 15) \\div 4 = 6$, $5 + 16 - 1 = 20$ y $36 \\div 6 \\times 3 = 18$.',
      ['Antes de calcular, nombra cuál operación va primero.', 'En la última, las dos operaciones son del mismo nivel: avanza desde la izquierda.'], '36 ÷ 6 × 3 = 18']],
    'La devuelta es 19 000, se llenan 7 canastas y el marcador cierra en 6, 20 y 18.', 'Las reglas de orden y la división con residuo se usan juntas en un problema real.');
}
