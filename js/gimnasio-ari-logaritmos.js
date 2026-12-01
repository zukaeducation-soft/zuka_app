// Gimnasio del mundo ari-logaritmos de Aritmética (spec 2026-12-01-aritmetica-mundos): dos retos de Fuerza y dos de Élite con
// escenas, y dos retos más para «Exponentes y Radicales». Va después de gimnasio.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-a-${id}`, after, level, title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });

  reto('logaritmos-1', ['ari-logaritmos-1'], 2, 'La colonia del frasco', 'Contar duplicaciones', 'En un laboratorio hay colonias de bacterias que se duplican cada hora.', [
    ['La primera colonia', 'Primero averigua por cuánto se multiplicó; después cuenta duplicaciones.', 'crece-factor',
      'La primera colonia pasó de **5** a **320** bacterias: se multiplicó por **64**. Cada ronda es una hora y duplica. Mueve las rondas.',
      { base: 2, meta: 64, max: 9 }, '$320 \\div 5 = 64$ y $64 = 2^6$: pasaron 6 horas, que es $\\log_2 64$.',
      ['Empieza en 1 y duplica una y otra vez hasta llegar a 64.', 'Escribe la cadena de duplicaciones y cuenta las flechas, no los números.'], '320 ÷ 5 = 64 y log₂ 64 = 6'],
    ['La que no sale exacta', 'Cuando el número no es una potencia, enciérralo entre dos que sí lo sean.', 'lg-entre-dos',
      'Otra colonia empezó con **1** bacteria y ya tiene **90**. Pon la ventana entre las dos horas en las que pasó por ese número.',
      { b: 2, x: 90, max: 9 }, '$2^6 = 64$ todavía no llega a 90 y $2^7 = 128$ ya se pasa: $\\log_2 90$ está entre 6 y 7.',
      ['Duplica hasta que te pases de 90 y mira el paso anterior.', 'Necesitas la última potencia de 2 que se queda corta y la primera que se pasa.'], '64 < 90 < 128 → entre 6 y 7']],
    'La primera tardó 6 horas; la segunda llegó a 90 entre la hora 6 y la 7.', 'Un logaritmo cuenta duplicaciones, aunque la cuenta no salga exacta.');

  reto('logaritmos-2', ['ari-logaritmos-1', 'ari-logaritmos-2'], 2, 'Las vistas del video', 'Potencias de diez', 'Los videos del barrio tienen vistas muy distintas y se comparan con logaritmos.', [
    ['El video del equipo', 'En base diez, busca las dos potencias de diez que rodean la cantidad.', 'lg-entre-dos',
      'El video del equipo tiene **4 000** vistas. Pon la ventana entre los dos enteros donde queda su logaritmo en base 10.',
      { b: 10, x: 4000, max: 5 }, '$10^3 = 1\\,000$ se queda corto y $10^4 = 10\\,000$ se pasa: $\\log 4\\,000$ está entre 3 y 4.',
      ['Multiplica por diez desde uno hasta pasarte de las vistas.', 'Necesitas la última potencia de diez que se queda corta y la primera que se pasa.'], '1 000 < 4 000 < 10 000 → entre 3 y 4'],
    ['Cuántas veces más', 'Dividir las vistas es restar los logaritmos.', 'lg-tacha-factores',
      'Un video tiene **1 000 000** de vistas y otro **100**. Halla $\\log (1\\,000\\,000 \\div 100)$.',
      { b: 10, m: 6, n: 2, max: 10 }, '$\\log 1\\,000\\,000 - \\log 100 = 6 - 2 = 4$: el primero tiene $10^4 = 10\\,000$ veces más vistas.',
      ['Cuenta los dieces de cada número.', 'Cada diez de abajo tacha un diez de arriba.'], '6 − 2 = 4']],
    'El video del equipo tiene logaritmo entre 3 y 4. En la comparación sale 4: un video tiene 10 000 veces las vistas del otro.', 'Con logaritmos, los números enormes se comparan sin escribir tantos ceros.');

  reto('logaritmos-3', ['ari-logaritmos-2'], 3, 'Todo con un solo dato', 'Separar en factores', 'Sin calculadora hay que abrir un logaritmo largo y estimar otro con un solo dato.', [
    ['Abrir el logaritmo', 'Lee las operaciones de izquierda a derecha y aplica una ley a cada una.', 'lg-expande',
      'Separa $\\log (5^3 \\div 2 \\cdot 9)$ con las tres leyes.',
      { ex: 'log (5³ ÷ 2 · 9)', t: ['log 5', 'log 2', 'log 9'], metas: ['3', '−', '+'], fichas: ['3', '−', '+', '×', '5', '÷'],
        mira: ['El exponente del 5 baja a multiplicar.', 'El 2 está dividiendo: su logaritmo se resta.', 'El 9 está multiplicando: su logaritmo se suma.'], ok: 'Una ley por cada operación.' },
      '$\\log(5^3 \\div 2 \\cdot 9) = 3 \\log 5 - \\log 2 + \\log 9$.',
      ['Mira qué número está elevado, cuál divide y cuál multiplica.', 'La potencia baja, la división resta y la multiplicación suma.'], 'la potencia baja, el cociente resta y el producto suma'],
    ['Estimar en la regla', 'Rompe el número en un diez y varios doses.', 'lg-regla-dato',
      'Con $\\log 2 \\approx 0.3$, pon la marca donde queda $\\log 80$.',
      { x: 80, d: 19, saltos: [[10, '×10'], [3, '×2'], [3, '×2'], [3, '×2']], trampas: { 16: 'Ahí cae el 40: en 80 hay un factor 2 más.', 9: 'Ahí cae el 8: falta el factor 10.' } },
      '$80 = 10 \\cdot 2^3$: $\\log 80 \\approx 1 + 3 \\cdot 0.3 = 1.9$.',
      ['Escribe 80 como diez por un número, y ese número como doses.', 'El diez salta una unidad entera y cada dos salta tres décimas.'], '1 + 0.3 + 0.3 + 0.3 = 1.9']],
    'El logaritmo se abre en 3 log 5 − log 2 + log 9, y log 80 vale cerca de 1.9.', 'Las leyes convierten un número difícil en piezas conocidas.');

  reto('logaritmos-4', ['ari-logaritmos-2', 'ari-logaritmos-3'], 3, 'El candado de tres números', 'Una capa a la vez', 'Un candado pide tres números y cada uno está escondido en una cuenta.', [
    ['El primer número', 'Empieza por lo más escondido y avanza hacia afuera.', 'lg-dentro-primero',
      '¿Cuánto vale $\\sqrt{\\log_2 (256 \\cdot 2)}$?',
      { capas: [['√ ( … )', '3'], ['log₂ ( … )', '9'], ['256 · 2', '512']], r: 3, max: 15, trampas: { 9: 'Ese es el logaritmo: todavía falta la raíz.' } },
      '$256 \\cdot 2 = 512$, $\\log_2 512 = 9$ y $\\sqrt9 = 3$.',
      ['Haz primero la multiplicación de adentro.', 'Después del logaritmo todavía queda una raíz.'], '√9 = 3'],
    ['El segundo número', 'Calcula lo conocido y deshaz el logaritmo que falta.', 'lg-hueco-justo',
      'Escoge el número del hueco para que $\\log_2 \\square + \\sqrt[3]{125}$ valga **12**.',
      { f: 'log2', opciones: [4, 8, 16, 32, 64, 128, 256], k: ['∛125', 5], op: '+', T: 12 },
      '$\\sqrt[3]{125} = 5$, así que $\\log_2 \\square = 12 - 5 = 7$ y el número es $2^7 = 128$.',
      ['Halla la raíz cúbica y mira cuánto le falta para la meta.', 'Cuando sepas cuánto vale el logaritmo, duplica desde 1 esa cantidad de veces.'], '2⁷ = 128'],
    ['El tercer número', 'Primero las tres piezas, después el producto y al final la suma.', 'lg-capas',
      'Resuelve $\\sqrt{121} + \\log_3 243 \\cdot 2^3$ por capas.',
      { partes: ['√121', 'log₃ 243', '2³'], metas: ['11', '5', '8', '40', '51'], fichas: ['11', '5', '8', '40', '51', '128', '81'],
        mira: ['La raíz de 121 es el número que por sí mismo da 121.', 'Pregunta a qué exponente va el 3 para dar 243.', '2³ son tres factores de 2.', 'Multiplica el logaritmo por la potencia.', 'Suma la raíz con el producto.'], ok: 'Cada capa en su orden.' },
      '$11 + 5 \\cdot 8 = 11 + 40 = 51$.',
      ['Resuelve la raíz, el logaritmo y la potencia por separado.', 'La suma se hace de última, cuando el producto ya está listo.'], '11 + 40 = 51']],
    'El candado abre con 3, 128 y 51.', 'Una cuenta larga son varias cortas hechas en orden.');

  // ------------------------------------------------------------------------------------------- Exponentes y Radicales
  reto('potencias-3', ['alg-21a', 'alg-21b'], 2, 'La bodega de tornillos', 'Mismas piezas, otro empaque', 'Una ferretería empaca tornillos en cajas dentro de cajas y quiere contarlos con potencias.', [
    ['Dos maneras de empacar', 'El mismo número se puede escribir con factores pequeños o grandes.', 'misma-potencia',
      'En la bodega hay **729** tornillos. Escríbelos como potencia de **3** y como potencia de **9**.',
      { meta: 729, bases: [3, 9], max: 8 }, '$729 = 3^6 = 9^3$: cada factor 9 son dos factores 3.',
      ['Multiplica cada base una y otra vez hasta llegar a la cantidad.', 'Cada caja grande de nueve vale por dos factores pequeños.'], 'cada nueve son dos treses'],
    ['La estantería', 'Un grupo repetido multiplica exponentes; juntar potencias los suma.', 'exponentes-justos',
      'Pon tres tarjetas distintas para que $(3^{\\square})^{\\square} \\cdot 3^{\\square}$ dé $3^{14}$.',
      { base: 3, cartas: [2, 3, 4, 5], meta: 14 }, 'Por ejemplo, $(3^4)^3 \\cdot 3^2 = 3^{12} \\cdot 3^2 = 3^{14}$.',
      ['Los dos primeros huecos se multiplican y el tercero se suma.', 'Prueba un producto cercano a la meta y completa con la tarjeta que sobra.'], 'se multiplican dos tarjetas y se suma la tercera: 4 · 3 + 2 = 14']],
    '729 es 3 a la 6 y 9 a la 3; la estantería se arma, por ejemplo, con 4, 3 y 2.', 'Una potencia cuenta factores: cambiar el empaque cambia el exponente.');

  reto('potencias-4', ['alg-22a', 'alg-22b'], 3, 'La terraza cuadrada', 'Del área al lado', 'Un maestro de obra enchapa una terraza y necesita medir lados a partir de áreas.', [
    ['El enchape', 'El lado es el número que multiplicado por sí mismo da el total.', 'patio-cuadrado',
      'Con **196** baldosas se arma un cuadrado sin que sobre ninguna. ¿Cuántas van por lado?',
      { n: 196, max: 18, et: 'baldosas' }, '$14 \\cdot 14 = 196$, así que $\\sqrt{196} = 14$.',
      ['Prueba con diez por lado y mira cuántas faltan.', 'La última cifra de 196 limita en qué puede terminar el lado.'], '√196 = 14'],
    ['La ampliación', 'Si el área crece unas veces, el lado crece la raíz de esas veces.', 'cuadrado-justo',
      'Un cuadrado mide **7 m** de lado. La ampliación debe tener **9 veces** su área. Mueve el lado nuevo.',
      { veces: 9, max: 8, lado: 7 }, 'El lado se multiplica por $\\sqrt9 = 3$: $7 \\cdot 3 = 21$ m, y $21^2 = 441 = 9 \\cdot 49$.',
      ['No multipliques el lado por las veces del área.', 'Piensa en el número que al cuadrado da nueve y úsalo en el lado.'], '7 · 3 = 21'],
    ['El lado de la jardinera', 'Una raíz que no es exacta se encierra entre dos enteros y se afina.', 'raiz-bandera',
      'Una jardinera cuadrada tiene **70 m²**. Marca en la recta cuánto mide su lado, en décimas.',
      { n: 70, min: 6, max: 10, tol: 0.06 }, '$8^2 = 64$ y $9^2 = 81$; $8.4^2 = 70.56$ es lo más cercano: $\\sqrt{70} \\approx 8.4$.',
      ['Busca entre qué cuadrados exactos queda 70.', 'Está más cerca de uno de esos dos cuadrados: afina hacia ese lado probando décimas.'], '√70 ≈ 8.4']],
    '14 baldosas por lado, 21 m la ampliación y cerca de 8.4 m la jardinera.', 'La raíz convierte un área en un lado.');
}
