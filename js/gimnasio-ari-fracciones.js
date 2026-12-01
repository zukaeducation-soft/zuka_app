// Gimnasio de Aritmética · mundo «Fracciones» (spec 2026-12-01-aritmetica-mundos): dos retos de Fuerza y dos de Élite que
// cruzan lecciones. Datos propios, distintos de los de las lecciones.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-a-${id}`, after, level, title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });

  reto('fracciones-1', ['ari-fracciones-1', 'ari-fracciones-2'], 2, 'La torta de la panadería', 'Armar enteros y simplificar',
    'Una panadería guarda porciones sueltas de torta y quiere contar cuántas tortas tiene.', [
      ['Enteras y sueltas', 'Forma grupos del tamaño de una torta y mira qué sobra.', 'fr-mixto',
        'Hay $\\tfrac{17}{6}$ de torta: porciones de un sexto. Arma las tortas **completas** y las porciones **sueltas**.', { n: 17, d: 6, maxE: 3 },
        '$17 = 2 \\cdot 6 + 5$: dos tortas completas y cinco sextos sueltos.',
        ['Cada torta completa gasta seis porciones de un sexto.', 'Cuenta de seis en seis hasta pasar lo que hay y quédate con el grupo anterior.'], '17/6 = 2 · 6 + las sueltas = 2 y 5/6'],
      ['La torta empezada', 'Ahora cambia el tamaño del pedazo sin cambiar la cantidad.', 'fr-simplifica',
        'La torta empezada se cortó en 24 trocitos y quedan 20. Agrúpalos en bloques del **mayor tamaño** posible.', { n: 20, d: 24 },
        'Con bloques de 4, $\\tfrac{20}{24} = \\tfrac{5}{6}$: es la misma parte suelta.',
        ['El bloque debe dividir exacto a los trocitos que quedan y a todos los que tiene la torta.', 'Prueba tamaños grandes primero y quédate con el mayor que no deje bloques mezclados.'], '20/24 = 5/6']],
    'Hay dos tortas completas y cinco sextos de otra.', 'Un número mixto se arma agrupando; simplificar muestra la misma parte con pedazos más grandes.');

  reto('fracciones-2', ['ari-fracciones-2', 'ari-fracciones-3'], 2, 'La receta del arequipe', 'Igualar el tamaño y juntar',
    'Para un dulce se mezclan dos tercios de taza de leche y un quinto de taza de crema.', [
      ['El tamaño común', 'Busca el pedazo que sirve para las dos medidas.', 'fr-comun',
        'Busca el número **más pequeño** de pedazos que sirve para $\\tfrac{2}{3}$ y para $\\tfrac{1}{5}$.', { a: [2, 3], b: [1, 5], max: 30 },
        'El primer número que se divide entre 3 y entre 5 es 15.',
        ['Ese número se debe poder dividir exacto entre 3 y entre 5.', 'Escribe los múltiplos de 5 y mira cuál es el primero que también se divide entre 3.'], 'múltiplo común de 3 y 5 = 15'],
      ['Juntar las medidas', 'Cambia las dos fracciones al tamaño común y después suma.', 'fr-suma-arma',
        'Cambia $\\tfrac{2}{3}$ y $\\tfrac{1}{5}$ al tamaño común y escribe cuánto líquido hay.', { a: [2, 3], b: [1, 5], d: 15, metas: ['10/15', '3/15', '13/15'], fichas: ['10/15', '3/15', '13/15', '3/8', '2/15', '12/15'],
          mira: ['Por cuánto se multiplica 3 para llegar a ese tamaño: hazlo arriba también.', 'Por cuánto se multiplica 5 para llegar a ese tamaño: hazlo arriba también.', 'Junta los dos primeros.'], trampas: { '2:3/8': 'Sumaste también los de abajo.' }, ok: 'La receta usa trece quinceavos de taza.' },
        '$\\tfrac{2}{3} = \\tfrac{10}{15}$ y $\\tfrac{1}{5} = \\tfrac{3}{15}$; juntos, $\\tfrac{13}{15}$.',
        ['Cambia primero cada fracción al tamaño común multiplicando arriba y abajo por el mismo número.', 'Cuando los pedazos sean del mismo tamaño, solo se suman los de arriba.'], '10/15 + 3/15 = 13/15']],
    'La receta usa trece quinceavos de taza de líquido.', 'Solo se suman pedazos del mismo tamaño.');

  reto('fracciones-3', ['ari-fracciones-3', 'ari-fracciones-4'], 3, 'El jugo de la fiesta', 'Repetir, quitar y ver cuántas veces cabe',
    'Para una fiesta se preparan tres jarras de jugo y una parte se derrama antes de servir.', [
      ['Todo lo preparado', 'Cada jarra aporta la misma cantidad.', 'fr-veces',
        'Se preparan **3** jarras de $\\tfrac{3}{4}$ de litro. Mueve la perilla hasta tener **todo** el jugo, en cuartos de litro.', { a: [3, 4], m: 3 },
        '$3 \\cdot \\tfrac{3}{4} = \\tfrac{9}{4}$ de litro.',
        ['Repite la cantidad de una jarra tantas veces como jarras haya.', 'Cuenta cuántos cuartos aporta cada jarra y multiplícalos por las jarras.'], '3 · 3/4 = 9/4'],
      ['Servir lo que queda', 'Quita lo derramado antes de contar los vasos.', 'fr-cabe',
        'Se derraman $\\tfrac{3}{4}$ de litro. Con lo que queda, ¿cuántos vasos de $\\tfrac{1}{4}$ de litro se llenan?', { a: [3, 2], b: [1, 4], max: 10, oculta: true },
        'Quedan $\\tfrac{9}{4} - \\tfrac{3}{4} = \\tfrac{3}{2}$ de litro, y en él caben $\\tfrac{3}{2} \\div \\tfrac{1}{4} = 6$ vasos.',
        ['Primero averigua cuántos cuartos de litro quedan.', 'Cada vaso gasta un cuarto de litro: cuenta cuántos cuartos hay.'], '9/4 − 3/4 = 3/2 y 3/2 ÷ 1/4 = 6']],
    'Se sirven seis vasos de jugo.', 'Multiplicar repite, restar quita y dividir cuenta cuántas veces cabe.');

  reto('fracciones-4', ['ari-fracciones-4', 'ari-fracciones-5'], 3, 'El primer sueldo', 'Parte del todo, parte de lo que queda y total',
    'Camila reparte 80 mil pesos entre arriendo y mercado, y con lo que sobra ahorra para una bicicleta.', [
      ['Arriendo y mercado', 'Cada parte sale del total; la segunda cerca va donde terminó la primera.', 'fr-reparto',
        'De **80** mil, $\\tfrac{1}{4}$ es arriendo y $\\tfrac{3}{8}$ es mercado; el resto queda libre. Pon las dos cercas.', { total: 80, f1: [1, 4], f2: [3, 8], paso: 5, na: 'arriendo', nb: 'mercado', nc: 'libre', u: 'mil' },
        'Arriendo 20 y mercado 30: las cercas van en 20 y en 50, y quedan 30 mil libres.',
        ['Las dos fracciones se calculan sobre los 80 mil.', 'La primera cerca es la parte del arriendo; la segunda suma además la del mercado.'], '80 − 20 − 30 = 30'],
      ['Lo que ahorra', 'Ahora el todo es lo que quedó libre.', 'fr-de-cantidad',
        'De la plata libre, que son **30** mil, ahorra $\\tfrac{2}{5}$. Marca cuánto ahorra.', { total: 30, f: [2, 5], paso: 1, u: ' mil' },
        '$30 \\div 5 = 6$ y $2 \\cdot 6 = 12$ mil.',
        ['El nuevo todo es la plata que quedó libre, no el sueldo.', 'Parte esa plata en cinco partes iguales y toma dos.'], '2/5 de 30 = 12'],
      ['El precio de la bicicleta', 'Del pedazo al total: halla un solo pedazo.', 'total-escondido',
        'Esos 12 mil son $\\tfrac{2}{9}$ de la cuota inicial de la bicicleta. Reconstruye la cuota completa (en miles).', { frac: [2, 9], vale: 12 },
        '$12 \\div 2 = 6$ y $9 \\cdot 6 = 54$ mil.',
        ['Primero cuánto vale un solo noveno, repartiendo lo que ahorró.', 'Después cuenta cuántos novenos tiene la cuota completa.'], '9 · 6 = 54']],
    'Ahorra 12 mil, que son dos novenos de una cuota de 54 mil.', 'Cambiar de todo en cada paso es lo que decide la cuenta.');
}
