// Gimnasio de Aritmética · mundo ari-decimales (spec 2026-12-28-gimnasio-aritmetica): la encomienda y el jabón líquido
// (Fuerza); el agua para el páramo y la llave que gotea (Élite).
{
  ariReto({ id: 'decimales-1', level: 2, after: ['ari-decimales-1', 'ari-decimales-2'], title: 'La encomienda', strategy: 'Sumar por columnas y completar hasta el tope',
    problem: 'Una familia manda una encomienda a otra ciudad. La tarifa cubre hasta **5.0 kg** justos. Ya empacaron **2.35 kg** de café y **1.8 kg** de panela. Quieren llenar lo que falta con bolsas de achiras de **0.25 kg** y de bocadillo de **0.35 kg**, sin pasarse ni quedarse cortos. ¿Cuántas bolsas de cada una deben meter?',
    steps: [
      { t: 'Lo que ya está empacado', coach: 'Empieza por saber cuánto pesa la caja. Un número tiene centésimas y el otro no: llena ese hueco para que cada cifra quede en su columna.', game: 'de-columnas-cero',
        q: 'Suma el café y la panela: **2.35 + 1.8**. Completa la casilla vacía y el resultado.', p: { a: '2.35', b: '1.8', op: '+', extra: ['3', '2'] },
        explain: '$1.8 = 1.80$. En centésimas queda 5; en décimas, $3 + 8 = 11$: se escribe 1 y se lleva 1. En unidades, $2 + 1 + 1 = 4$. La caja pesa $4.15$ kg.',
        hints: ['Ocho décimas es lo mismo que ochenta centésimas: agregar un cero al final no cambia el número.', 'Suma de derecha a izquierda. En las décimas te pasas de diez, así que una unidad se lleva.'], note: '2.35 + 1.80 = 4.15' },
      { t: 'Lo que falta para el tope', coach: 'Ahora quítale al tope lo que ya pesa la caja. Las décimas deben quedar debajo de las décimas: el que manda es el punto.', game: 'de-alinea-puntos',
        q: 'Para saber cuánto falta hay que restar **5.0 − 4.15**. Corre el número de abajo hasta que la resta quede bien puesta.', p: { a: '5.0', b: '4.15', op: '−' },
        explain: 'Punto debajo de punto y un cero de relleno: $5.00 - 4.15 = 0.85$. Faltan $0.85$ kg.',
        hints: ['No emparejes las últimas cifras: un número llega hasta las décimas y el otro, hasta las centésimas.', 'Pon un punto exactamente debajo del otro. La casilla que queda vacía arriba vale cero.'], note: '5.00 − 4.15 = 0.85' },
      { t: 'Bolsas que completan justo', coach: 'Prueba con orden: pon una bolsa de bocadillo y mira si lo que falta se llena justo con achiras. Si no, cambia el número de bocadillos.', game: 'de-balanza-bolsas',
        q: 'Completa **0.85 kg** justos con bolsas de achiras (**0.25 kg**) y de bocadillo (**0.35 kg**).', p: { pa: 25, pb: 35, meta: 85, max: 6 },
        explain: 'Dos bolsas de achiras pesan $0.5$ kg y una de bocadillo, $0.35$ kg: $0.50 + 0.35 = 0.85$ kg. Con cero o dos bocadillos, lo que falta no se llena justo con achiras.',
        hints: ['Las achiras solas dan 0.25, 0.5, 0.75 o 1 kilo. Ninguna de esas cantidades llega justo a la meta.', 'Quita de la meta el peso de una bolsa de bocadillo y mira cuántas de achiras caben en lo que queda.'], note: '0.50 + 0.35 = 0.85' }],
    answer: 'Deben meter 2 bolsas de achiras y 1 de bocadillo: pesan los 0.85 kg que faltan para los 5 kg.', wrap: 'El punto pone cada cifra en su lugar. Con las columnas en orden, sumar y restar decimales es como con enteros.' });

  ariReto({ id: 'decimales-2', level: 2, after: ['ari-decimales-3', 'ari-decimales-4'], title: 'Jabón hecho en casa', strategy: 'Pasar a decimal, dividir y multiplicar',
    problem: 'En una casa prepararon **4.2 litros** de jabón líquido para vender. En la etiqueta de cada frasco dice que le caben $\\tfrac{7}{20}$ de litro. Cada frasco lleno se adorna con **0.15 m** de cinta. ¿Cuántos frascos se llenan y cuántos metros de cinta hay que comprar?',
    steps: [
      { t: 'La etiqueta en decimal', coach: 'El jabón está en decimales y el frasco en fracción. Primero escribe los dos igual: lleva la fracción a partes de cien.', game: 'de-amplifica-cien',
        q: 'Lleva $\\tfrac{7}{20}$ a una fracción con **100** abajo para leerla como decimal.', p: { n: 7, d: 20, den: 100, max: 25 },
        explain: '$20 \\times 5 = 100$, así que arriba también se multiplica por 5: $\\tfrac{7}{20} = \\tfrac{35}{100} = 0.35$ litros.',
        hints: ['Cada una de las veinte partes se corta otra vez, hasta tener cien partes en total.', 'Averigua cuántas veces cabe 20 en 100 y multiplica arriba y abajo por ese número.'], note: '7/20 = 0.35' },
      { t: 'Los frascos', coach: 'Ahora pregúntate cuántas veces cabe un frasco en todo el jabón. Dividir es más fácil si corres el punto en los dos números hasta que queden enteros.', game: 'de-corre-los-dos',
        q: 'Convierte **4.2 ÷ 0.35** en una división de enteros y resuélvela.', p: { a: '4.2', b: '0.35', extra: ['42', '1.2', '120'] },
        explain: 'Los dos se multiplican por 100: $4.2 \\div 0.35 = 420 \\div 35 = 12$ frascos. El resultado no cambia porque los dos crecieron igual.',
        hints: ['Los dos números se multiplican por lo mismo. Elige el que deja entero al que tiene más decimales.', 'El 0.35 necesita correr el punto dos lugares; a 4.2 le haces lo mismo y agregas un cero.'], note: '420 ÷ 35 = 12' },
      { t: 'La cinta', coach: 'Cada frasco gasta la misma cinta. Parte la cuenta: primero la de diez frascos, luego la de los dos que faltan y al final júntalas.', game: 'de-cohete-cuenta',
        q: 'Son **12** frascos con **0.15 m** de cinta cada uno. Envía el cohete a los **metros** de cinta de cada parte. Puedes fallar **una** vez.', p: { tiros: [{ q: 'Diez frascos: **10 × 0.15**', c: '10 \\times 0.15', r: 15 }, { q: 'Dos frascos: **2 × 0.15**', c: '2 \\times 0.15', r: 3 }, { q: 'Todos: **12 × 0.15**', c: '12 \\times 0.15', r: 18 }] },
        explain: 'Diez frascos gastan $1.5$ m y dos, $0.3$ m: $1.5 + 0.3 = 1.8$ metros. Sale lo mismo con $12 \\times 15 = 180$ y dos cifras decimales: $1.80$.',
        hints: ['Por diez, el punto corre un lugar a la derecha. Eso te da la cinta de casi todos los frascos.', 'Para dos frascos, suma la cinta de uno con la del otro. El total de los doce junta las dos partes.'], note: '12 × 0.15 = 1.8' }],
    answer: 'Se llenan 12 frascos y hay que comprar 1.8 metros de cinta.', wrap: 'Con todo escrito en decimales, dividir dice cuántos frascos salen y multiplicar dice cuánta cinta piden.' });

  ariReto({ id: 'decimales-3', level: 3, after: ['ari-decimales-1', 'ari-decimales-2', 'ari-decimales-4'], usa: ['ari-fracciones-2'], title: 'Agua para el páramo', strategy: 'Apartar la reserva antes de gastar',
    problem: 'Un grupo sube a un páramo en 4.5 horas con **2 L** de agua. En el camino bebe $\\tfrac{4}{5}$ de litro y en la cima, $\\tfrac{11}{20}$ más. Para bajar debe quedar una reserva de $\\tfrac{1}{4}$ de litro. Con el resto quieren preparar **un** plato, y siempre debe sobrar algo para lavar la olla. Los platos piden 0.5, 0.39, 0.405, 0.25, 0.45 y 0.095 L. ¿Cuáles se pueden preparar?',
    steps: [
      { t: 'Todo en decimales', coach: 'Los platos están en decimales y lo demás no. ¿Cómo se compara así? ¿Dónde caería cada fracción en una recta de 0 a 1?', game: 'de-flecha-fraccion',
        q: 'Lanza cada flecha al **decimal** que vale lo mismo que la fracción de litro. Puedes fallar **una** vez.', p: { tiros: [{ q: 'En el camino: $\\tfrac{4}{5}$', f: [4, 5] }, { q: 'En la cima: $\\tfrac{11}{20}$', f: [11, 20] }, { q: 'La reserva: $\\tfrac{1}{4}$', f: [1, 4] }] },
        explain: 'Con 100 abajo se leen directo: $\\tfrac{4}{5} = \\tfrac{80}{100} = 0.8$, $\\tfrac{11}{20} = \\tfrac{55}{100} = 0.55$ y $\\tfrac{1}{4} = \\tfrac{25}{100} = 0.25$.',
        hints: ['Si el litro estuviera cortado en cien partes iguales, ¿cuántas le tocarían a cada fracción?', 'Busca la fracción gemela que tiene 100 abajo: se lee directo como centésimas. Hazlo con cada una.'], note: '4/5 = 0.8; 11/20 = 0.55; 1/4 = 0.25' },
      { t: 'Lo que queda en la cima', coach: '¿Qué salió de la botella hasta ahora? ¿Cuál de los números del problema no habla de agua?', game: 'de-sirve-jarra',
        q: 'Llena la jarra con lo que se pide en cada tiro, hasta saber cuánta agua **queda** en la cima. Puedes fallar **una** vez.', p: { tiros: [{ q: 'Agua que hay **al llegar** a la cima', c: '2 - 0.8', r: 120 }, { q: 'Todo lo que **se ha bebido** hasta la cima, incluida ella', c: '0.8 + 0.55', r: 135 }, { q: 'Agua que **queda** después de beber en la cima', c: '2 - 0.8 - 0.55', r: 65 }] },
        explain: 'A la cima llegan con $1.2$ L. En total beben $0.80 + 0.55 = 1.35$ L, y $2.00 - 1.35 = 0.65$ L. Las 4.5 horas no hacen falta.',
        hints: ['¿Se han tomado más o menos de la mitad del agua? Estima antes de lanzar.', 'Junta las dos cantidades que se bebieron, con el punto en columna, y quítalas de los dos litros.'], note: '2.00 − 1.35 = 0.65' },
      { t: 'Lo que se puede gastar', coach: 'No todo lo que queda es para cocinar. ¿Qué parte no se puede tocar? ¿Cuánta agua hay por encima de ella?', game: 'de-jarra-falta',
        q: 'Imagina una jarra que solo tiene la **reserva**, **0.25 L**. ¿Cuánto habría que echarle para llegar a los **0.65 L** que quedan? Eso es lo que está libre para cocinar.', p: { hay: 25, meta: 65, max: 200, paso: 5 },
        explain: '$0.65 - 0.25 = 0.40$ L. Esa es el agua que está libre para cocinar.',
        hints: ['Imagina la reserva en el fondo de la jarra. ¿Cuánto hay desde ella hasta el nivel del agua?', 'Cuenta en centésimas de litro desde la reserva hasta la raya, de cinco en cinco.'], note: '0.65 − 0.25 = 0.40' },
      { t: 'Los platos posibles', coach: '¿El plato que se escribe con más cifras es el que pide más agua? ¿Y qué pasa con uno que gasta toda el agua libre?', game: 'de-compara-decimales',
        q: 'Hay **0.4 L** libres y debe sobrar algo. Toca **todos** los platos que piden **menos** que eso.', p: { ref: '0.4', op: 'menor', nums: ['0.5', '0.39', '0.405', '0.25', '0.45', '0.095'] },
        explain: 'En milésimas, 0.4 son 400. Piden menos 0.39 (390), 0.25 (250) y 0.095 (95). En cambio, 0.405 (405) se pasa por 5 milésimas.',
        hints: ['Si todos tuvieran la misma cantidad de cifras después del punto, ¿cómo quedarían ordenados?', 'Completa con ceros hasta las milésimas y compara como si fueran enteros.'], note: 'los platos de 0.39, 0.25 y 0.095' }],
    answer: 'Se puede preparar el plato de 0.39 L, el de 0.25 L o el de 0.095 L: hay 0.4 L libres después de apartar la reserva.', wrap: 'La reserva cambia la pregunta: no importa cuánta agua hay, sino cuánta se puede gastar.' });

  ariReto({ id: 'decimales-4', level: 3, after: ['ari-decimales-1', 'ari-decimales-3', 'ari-decimales-4'], usa: ['ari-operar-4'], title: 'La llave que gotea', strategy: 'De una gota diminuta a las horas de espera',
    problem: 'Una llave gotea sobre un recipiente vacío de **0.6 L**. Cada gota tiene $5 \\times 10^{-5}$ litros y caen **1 000 gotas** cada **0.35 horas**. La llave tiene 8 años. Quien vive ahí sale y vuelve **4.15 horas** después; si encuentra trancón, vuelve a las **4.25 horas**. ¿Se riega el agua antes de que vuelva?',
    steps: [
      { t: 'Mil gotas', coach: 'Una gota sola es difícil de imaginar. ¿Por qué hay tantos ceros antes del 5, y qué tiene que ver el exponente? ¿Hacia dónde se va el punto cuando se juntan mil?', game: 'corre-coma',
        q: 'Una gota tiene $5 \\times 10^{-5} = 0.00005$ litros. Corre el punto para hallar los litros de **1 000** gotas.', p: { n: '0.00005', por: 1000 },
        explain: 'Por 1 000, el punto corre 3 lugares a la derecha: $0.00005 \\times 1\\,000 = 0.05$ litros cada 0.35 horas.',
        hints: ['Mil gotas son más agua que una. ¿El número debe crecer o achicarse?', 'Cuenta los ceros de mil: cada uno mueve el punto un lugar.'], note: '0.00005 × 1 000 = 0.05' },
      { t: 'Tandas para llenarlo', coach: 'Llama tanda a cada grupo de mil gotas. ¿Cuántas veces se repite esa cantidad antes de llegar al borde?', game: 'de-cuantas-caben',
        q: 'Al recipiente le caben **0.6 L** y cada tanda trae **0.05 L**. ¿Cuántas tandas lo llenan justo?', p: { total: 60, pieza: 5, u: 'L', que: 'tandas', max: 16 },
        explain: '$0.6 \\div 0.05 = 60 \\div 5 = 12$ tandas de mil gotas.',
        hints: ['¿En un recipiente de 0.1 litros cuántas tandas cabrían? Úsalo como escalón.', 'Mide las dos cantidades en centésimas de litro: así la cuenta queda entre números enteros.'], note: '60 ÷ 5 = 12' },
      { t: 'Horas hasta el borde', coach: 'Todas las tandas tardan lo mismo. ¿Cuánto tarda en llenarse el recipiente: media hora, unas pocas horas o más de un día? Estima antes de mover el punto.', game: 'de-punto-producto',
        q: 'Son **12** tandas de **0.35** horas cada una. Pon el punto del resultado.', p: { a: '12', b: '0.35' },
        explain: '$12 \\times 35 = 420$ y hay dos cifras decimales: $4.20 = 4.2$ horas. Tiene sentido: 12 veces un tercio de hora son cerca de 4 horas.',
        hints: ['0.35 es un poco más que la tercera parte de una hora. ¿Cuántas horas hacen doce de esas partes?', 'Las cifras ya están; falta el punto. Cuenta cuántas cifras decimales hay entre los dos números.'], note: '12 × 0.35 = 4.20' },
      { t: '¿Se riega?', coach: '¿Qué pasa primero: el agua llega al borde o alguien vuelve a casa? ¿Cambia la respuesta si hay trancón?', game: 'op-mismo-valor',
        q: 'El recipiente se llena en **4.2 horas**. Toca **todas** las frases **ciertas**.', p: { da: ['Se llena a las 4.2 horas'], casos: [
          { t: 'Sin trancón vuelve antes de que se riegue', si: true },
          { t: '4.15 horas es más tiempo que 4.2 horas', no: 'Escribe 4.2 con dos cifras decimales y compara otra vez.' },
          { t: 'Con trancón el agua ya se está regando', si: true },
          { t: 'Con trancón vuelve antes de que se riegue', no: 'Compara 4.25 con 4.20: mira cuál pasa primero.' }],
          falta: 'Falta otra frase cierta: revisa los dos casos, con trancón y sin trancón.', ok: 'Media décima de hora cambia el final.' },
        explain: '4.2 es 4.20. Sin trancón vuelve en 4.15: antes de que se llene, y no se riega. Con trancón vuelve en 4.25: ya se está regando.',
        hints: ['¿Es 4.15 mayor que 4.2 porque 15 es mayor que 2? Escríbelos con las mismas cifras.', 'Escribe los tres tiempos con dos cifras decimales y ordénalos de menor a mayor.'], note: 'sin trancón no se riega; con trancón, sí' }],
    answer: 'El recipiente se llena en 4.2 horas. Si vuelve en 4.15 horas, no se riega; con trancón vuelve en 4.25 y ya se está regando.', wrap: 'Una gota casi no se ve, pero repetida miles de veces llena un recipiente. Y media décima de hora puede cambiar el final.' });
}
