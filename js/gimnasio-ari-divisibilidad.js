// Gimnasio del mundo ari-divisibilidad de Aritmética (spec 2026-12-01-aritmetica-mundos): dos retos de Fuerza y dos de Élite
// que cruzan lecciones, con las escenas del mundo y datos propios.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-a-${id}`, after, level, title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });

  reto('divisibilidad-1', ['ari-divisibilidad-1', 'ari-divisibilidad-2'], 2, 'El candado doble', 'Un criterio a la vez', 'Un candado tiene la clave 4_6, que es divisible entre 9. El segundo candado se abre con el primer número, desde esa clave en adelante, que sea divisible entre 4 y entre 5.', [
    ['La cifra que falta', 'Empieza por el criterio del 9: lo que decide es la suma de las cifras.', 'dv-cifra-hueco',
      'Completa la clave **4_6** para que sea divisible entre **9**.', { a: '4', b: '6', por: 9 }, 'Las cifras visibles suman 10 y faltan 8 para llegar a un múltiplo de 9: la clave es 486.',
      ['Suma las dos cifras que se ven y mira cuánto falta para un múltiplo de 9.', 'El primer múltiplo de 9 que pasa de 10 te dice cuánto debe aportar el hueco.'], '4 + 8 + 6 = 18'],
    ['El segundo candado', 'Ahora dos condiciones a la vez: primero filtra con la más exigente.', 'dv-odometro',
      'Avanza desde **486** hasta el primer número divisible entre **4** y entre **5**.', { n: 486, por: [4, 5], max: 20 }, 'Para cumplir ambas debe ser múltiplo de 20; desde 486 el primero está 14 pasos más adelante.',
      ['Para el 5 debe terminar en 0 o en 5; para el 4 mira las dos últimas cifras.', 'Prueba los finales en 0 que vienen después de la clave y revisa cuál sirve para el 4.'], '486 + 14 = 500']],
    'La primera clave es 486 y la segunda es 500.', 'Cada criterio mira algo distinto: la suma, el final o las dos últimas cifras.');

  reto('divisibilidad-2', ['ari-divisibilidad-3', 'ari-divisibilidad-4'], 2, 'Las cintas de la fiesta', 'Primos y después reparto', 'Dos rollos de cinta miden 110 cm y 154 cm. Se quieren trozos iguales, lo más largos posible, sin que sobre nada. ¿Cuántos trozos salen?', [
    ['Los ladrillos de cada rollo', 'Abre las dos medidas en primos y empareja los que se repiten.', 'dv-venn-primos',
      '$110 = 2 \\cdot 5 \\cdot 11$ y $154 = 2 \\cdot 7 \\cdot 11$. Reparte los primos y escribe el MCD.', { na: 110, nb: 154, izq: ['5'], med: ['2', '11'], der: ['7'], mcd: '22', fichas: ['5', '2', '11', '7', '22', '13', '2'] },
      'Se emparejan el 2 y el 11: su producto es 22, el máximo común divisor.',
      ['En el centro van únicamente los primos que aparecen en las dos multiplicaciones.', 'Cuando tengas el centro, multiplica esos primos entre sí.'], '2 · 11 = 22'],
    ['Cortar', 'Con el largo listo, cuenta cuántas veces cabe en cada rollo.', 'dv-reparte-trozos',
      'Corta los rollos de **110** y **154 cm** en trozos del largo máximo. Completa.', { a: 110, b: 154, s: 22, et: ['cada trozo', 'de 110', 'de 154', 'en total'], ops: ['', '+', '='], metas: ['22', '5', '7', '12'], fichas: ['22', '5', '7', '12', '11', '2', '14'],
        mira: ['El largo es el máximo común divisor que acabas de hallar.', 'Divide 110 entre el largo del trozo.', 'Divide 154 entre el largo del trozo.', 'Junta los trozos de los dos rollos.'], ok: 'Cada rollo queda cortado exacto.' },
      'Del primero salen 5 trozos y del segundo 7: son 12 en total.',
      ['Divide cada medida entre el largo del trozo.', 'Al final reúne lo que salió de los dos rollos.'], '5 + 7 = 12']],
    'Salen 12 trozos de 22 cm.', 'Para repartir al máximo: primos comunes, MCD y luego una división por cada cantidad.');

  reto('divisibilidad-3', ['ari-divisibilidad-4', 'ari-divisibilidad-5'], 3, 'La feria del colegio', 'Partir y luego juntar', 'En la feria se arman bolsas iguales con 48 dulces y 60 galletas, las más posibles. Además, un juego tiene una rueda de 15 dientes que mueve otra de 20, y se gana cuando las dos marcas vuelven a su sitio.', [
    ['Las bolsas', 'Repartir en la mayor cantidad de grupos iguales: busca el divisor común más grande.', 'dv-bolsas',
      'Arma la **mayor** cantidad de bolsas iguales con **48 dulces** y **60 galletas**.', { a: 48, b: 60, max: 15, na: 'dulces', nb: 'galletas' }, 'El máximo común divisor de 48 y 60 es 12: cada bolsa lleva 4 dulces y 5 galletas.',
      ['El número de bolsas debe dividir exacto las dos cantidades.', 'Prueba desde los números grandes hacia abajo hasta que no sobre nada.'], 'MCD(48, 60) = 12'],
    ['La rueda', 'Ahora no se parte nada: se espera un encuentro.', 'dv-engranajes',
      'Rueda pequeña de **15** dientes y grande de **20**. ¿Cuántas vueltas de la pequeña juntan las marcas por primera vez?', { a: 15, b: 20, max: 10 }, 'El primer múltiplo común de 15 y 20 es 60, así que la pequeña da 4 vueltas y la grande, 3.',
      ['Los dientes que pasan deben ser múltiplo de las dos medidas.', 'Recorre los múltiplos de la rueda grande y mira cuál sirve a la pequeña.'], '15 · 4 = 60'],
    ['La comprobación', 'Revisa tu encuentro con la relación entre MCD y MCM.', 'dv-balanza-mcm',
      'El MCD de **15** y **20** es **5**. Equilibra la balanza con su MCM.', { a: 15, b: 20, g: 5, paso: 5, max: 100 }, '$15 \\cdot 20 = 300$ y $300 \\div 5 = 60$: coincide con los dientes que pasaron.',
      ['El producto de los dos números pesa lo mismo que el MCD por el MCM.', 'Calcula el plato izquierdo y divídelo entre el MCD.'], '15 · 20 ÷ 5 = 60']],
    '12 bolsas, y las marcas se juntan tras 4 vueltas de la rueda pequeña.', 'Primero decide si la pregunta parte o junta: de ahí sale si es MCD o MCM.');

  reto('divisibilidad-4', ['ari-divisibilidad-1', 'ari-divisibilidad-3', 'ari-divisibilidad-5'], 3, 'Las filas del coro', 'De las pistas al número', 'Un coro tiene entre 60 y 100 voces. En filas de 6 sobran 5, y en filas de 8 también sobran 5. ¿Cómo se puede formar en filas completas?', [
    ['Los encuentros', 'Quita por un momento las 5 voces que sobran: lo que queda cabe exacto en ambas filas.', 'dv-multiplos-comunes',
      'Toca los **múltiplos comunes** de **6** y **8**.', { a: 6, b: 8, nums: [32, 48, 54, 60, 72, 80, 84, 96], ok: 'Van de 24 en 24.' }, 'Son múltiplos de 24: 48, 72 y 96.',
      ['Cada número debe estar en la tabla del 6 y en la del 8.', 'Halla primero el MCM y avanza desde él.'], '24 · 4 = 96'],
    ['El número del coro', 'Devuelve las voces que sobran y respeta los límites.', 'dv-numero-secreto',
      'Busca el número **entre 60 y 100** que deja **5** al dividir entre 6 y entre 8.', { min: 60, max: 100, conds: [['sobra', 6, 5], ['sobra', 8, 5]] }, 'A un múltiplo común se le suman las 5 que sobran; el único dentro de los límites es 77.',
      ['Toma un múltiplo común de 6 y 8 y agrégale lo que sobra.', 'Revisa que el resultado no se salga de los límites del enunciado.'], '72 + 5 = 77'],
    ['Las filas completas', 'Ahora busca un divisor de ese número.', 'dv-rectangulos',
      'Forma las **77 voces** en filas completas de **entre 8 y 14**.', { n: 77, lo: 8, hi: 14, max: 16 }, 'Los divisores de 77 son 1, 7, 11 y 77: con filas de 11 salen 7 filas.',
      ['Descompón el número en primos para ver qué filas son posibles.', 'Entre los divisores, solo uno queda dentro de los límites de la fila.'], '77 ÷ 11 = 7']],
    'Son 77 voces: 7 filas de 11.', 'Si sobra lo mismo con dos tamaños, quita el sobrante, usa múltiplos comunes y devuélvelo.');
}
