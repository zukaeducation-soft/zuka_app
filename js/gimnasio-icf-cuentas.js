// Gimnasio del Preicfes · Matemáticas · mundo «Cuentas desde Cero» (spec 2026-12-01-preicfes-ma-cuentas): un reto de Fuerza y uno
// de Élite, con escenas. Va después de gimnasio-icf.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });

  reto('mc-1', ['icf-ma-cuentas-1', 'icf-ma-cuentas-2'], 2, 'La rifa del barrio', 'Cada cifra en su lugar', 'En una rifa hay que anotar la boleta ganadora y repartir lo que se recogió.', [
    ['La boleta', 'Parte la frase en miles, cientos, dieces y sueltos.', 'mc-ruedas',
      'Forma el número de la boleta ganadora: **cuatro mil novecientos seis**.', { meta: 4906, frase: 'cuatro mil novecientos seis', n: 4 },
      '4 millares, 9 centenas, ninguna decena y 6 unidades: $4\\,906$.',
      ['Escucha cuántos miles y cuántos cientos dice la frase.', 'Lo que no se nombra lleva un 0.'], '4 906'],
    ['El reparto', 'Primero los billetes grandes; lo que sobre se cambia.', 'mc-billetes',
      'Los 4 organizadores se reparten en partes iguales **68** mil: 6 billetes de 10 mil y 8 de mil.', { total: 68, n: 4 },
      'Un billete de 10 para cada uno y los 2 que sobran se cambian: con 28 de mil tocan 7. $68 \\div 4 = 17$.',
      ['Da un billete de 10 a cada uno y mira cuántos sobran.', 'Cada billete de 10 que sobre son 10 de mil.'], '68 ÷ 4 = 17']],
    'La boleta es la 4 906 y cada organizador recibe 17 mil.', 'Ubicar por lugares y repartir de lo grande a lo pequeño.');

  reto('mc-2', ['icf-ma-cuentas-2', 'icf-ma-cuentas-3'], 3, 'La bodega de la plaza', 'Tablas que ordenan', 'Una bodega empaca fruta y corta cuerdas para amarrar las cajas.', [
    ['Las bolsas', 'Recorre la tabla sin pasarte.', 'mc-empaca',
      'Se empacan **52** guayabas en bolsas de **8**. ¿Cuántas bolsas salen llenas?', { n: 52, k: 8, max: 10, uno: 'guayabas', paq: 'bolsas' },
      '$8 \\cdot 6 = 48$ y sobran 4: salen 6 bolsas.', ['Recorre la tabla del 8 hasta antes de pasar de 52.', 'Lo que sobra debe ser menor que 8.'], '52 = 8 · 6 + 4'],
    ['Las cuerdas', 'Busca el divisor más grande que sirva en las dos.', 'mc-cintas',
      'Hay una cuerda de **32 cm** y otra de **48 cm**. Córtalas en trozos iguales, los más largos posibles.', { a: 32, b: 48, max: 32 },
      'El mayor divisor común de 32 y 48 es 16: salen 2 y 3 trozos.', ['Escribe los divisores de 32.', 'Mira cuáles también parten exacto a 48 y escoge el mayor.'], 'mcd(32, 48) = 16']],
    'Salen 6 bolsas llenas y trozos de 16 cm.', 'Dividir con residuo y buscar el máximo común divisor.');
}
