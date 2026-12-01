// Gimnasio del mundo ari-decimales de Aritmética (spec 2026-12-01-aritmetica-mundos): dos retos de Fuerza y dos de Élite
// que cruzan las cuatro lecciones, con escenas. Va después de gimnasio.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-a-${id}`, after, level, title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });

  reto('decimales-1', ['ari-decimales-1', 'ari-decimales-2'], 2, 'La compra en la plaza', 'Primero el peso, después la plata', 'Doña Rosa pesa su compra en la plaza y revisa el tiquete antes de irse.', [
    ['El peso exacto', 'Elige una cantidad de las bolsas grandes y mira si el resto se completa con las pequeñas.', 'de-balanza-bolsas',
      'Hay bolsas de fríjol de **0.45 kg** y de arroz de **0.8 kg**. Pon en la balanza **3.5 kg** justos.', { pa: 45, pb: 80, meta: 350, max: 6 },
      '$6 \\times 0.45 = 2.7$ kg y $1 \\times 0.8 = 0.8$ kg: $2.7 + 0.8 = 3.5$ kg.',
      ['Empieza por las bolsas de 0.8 kg: una, dos o tres, y mira cuánto falta.', 'Lo que falta debe poder repartirse exacto en bolsas de 0.45 kg.'], '6 · 0.45 + 0.8 = 3.5'],
    ['El tiquete', 'Punto bajo punto para el total y luego la resta para la vuelta.', 'de-tiquete-tienda',
      'Completa el tiquete de doña Rosa: **total** y **vuelta** si paga con 20 mil (precios en miles).', { items: [['Queso', '9.8'], ['Bocadillo', '3.45'], ['Arepas', '5.6']], paga: 20, extra: ['1.85', '18.15', '2.15'] },
      '$9.80 + 3.45 + 5.60 = 18.85$ y $20.00 - 18.85 = 1.15$ mil.',
      ['Escribe los tres precios con dos cifras decimales y súmalos.', 'La vuelta es 20.00 menos el total.'], '20 − 18.85 = 1.15']],
    'La balanza marca 3.5 kg con 6 bolsas pequeñas y 1 grande; la compra vale 18.85 mil y la vuelta es 1.15 mil.', 'Con el punto en columna, sumar y restar decimales es tan seguro como con enteros.');

  reto('decimales-2', ['ari-decimales-2', 'ari-decimales-3'], 2, 'El jugo de la fiesta', 'Repartir y después cobrar', 'En una fiesta se sirve jugo en vasos iguales y luego se hacen las cuentas.', [
    ['Cuántos vasos', 'Dividir es preguntar cuántas veces cabe el vaso en la olla.', 'de-cuantas-caben',
      'Una olla tiene **4.5 L** de jugo y cada vaso lleva **0.3 L**. ¿Cuántos vasos salen justos?', { total: 450, pieza: 30, u: 'L', que: 'vasos', max: 20 },
      '$4.5 \\div 0.3 = 45 \\div 3 = 15$ vasos.',
      ['Multiplica los dos números por 10 para que queden enteros.', 'Comprueba multiplicando los vasos por 0.3.'], '4.5 ÷ 0.3 = 15'],
    ['La vuelta', 'Cuenta hacia arriba desde el precio hasta el billete.', 'de-vuelta-saltos',
      'Un invitado lleva dos vasos: paga **2.4 mil** con un billete de **10 mil**. Cuenta la vuelta con dos saltos.', { precio: 24, billete: 10 },
      'De $2.4$ a $3$ hay $0.6$ y de $3$ a $10$ hay $7$: $7.6$ mil.',
      ['El primer salto llega al número entero que sigue a 2.4.', 'El segundo salto cuenta los miles enteros hasta 10.'], '0.6 + 7 = 7.6']],
    'Salen 15 vasos y la vuelta es 7.6 mil.', 'La división dice cuántos salen; la resta, contada hacia arriba, cuánto sobra de la plata.');

  reto('decimales-3', ['ari-decimales-1', 'ari-decimales-3'], 3, 'La huerta del colegio', 'Del área a la cuenta y de la cuenta al redondeo', 'Un curso siembra una huerta y mide, reparte y pesa lo que cosecha.', [
    ['El lote', 'Cada cuadrito vale una centésima del terreno completo.', 'de-area-decimal',
      'El terreno es un cuadrado de **1 por 1**. La huerta tiene **0.8** de ancho y ocupa **0.56** del terreno. ¿Qué alto tiene?', { w: 8, area: 56 },
      '$0.8 \\times 0.7 = 0.56$.', ['Piensa en 56 cuadritos puestos en filas de 8.', 'Busca el número que multiplicado por 8 da 56.'], '0.8 · 0.7 = 0.56'],
    ['Los surcos', 'Convierte la división en una de enteros.', 'de-corre-los-dos',
      'Se riegan **5.6 L** de agua, **0.08 L** en cada planta. ¿Cuántas plantas se riegan? Conviértela en división de enteros.', { a: '5.6', b: '0.08', extra: ['56', '0.8', '7'] },
      '$5.6 \\div 0.08 = 560 \\div 8 = 70$ plantas.', ['El divisor tiene dos cifras decimales: multiplica los dos por 100.', 'Después divide 560 entre 8.'], '560 ÷ 8 = 70'],
    ['La cosecha', 'Redondear es buscar la marca más cercana.', 'de-redondea-marca',
      'La primera cosecha de tomate pesó **2.347 kg**. Redondea ese peso **a las décimas**.', { n: 2347, dec: 3, a: 2000, paso: 100, a2: 'a las décimas' },
      '$2.347$ está entre $2.3$ y $2.4$, más cerca de $2.3$.', ['Mira las centésimas: dicen de qué lado de la mitad cae.', 'Compara las centésimas que sobran con cinco: la mitad del tramo.'], '2.347 ≈ 2.3']],
    'El alto es 0.7, se riegan 70 plantas y el peso redondeado es 2.3 kg.', 'Un problema largo se resuelve con una operación decimal a la vez.');

  reto('decimales-4', ['ari-decimales-3', 'ari-decimales-4'], 3, 'El laboratorio escolar', 'Cambiar de forma sin cambiar de valor', 'En el laboratorio anotan medidas diminutas y las escriben de distintas maneras.', [
    ['La mota de polvo', 'El número es menor que 1: piensa en el signo del exponente.', 'de-exponente-diez',
      'Una mota de polvo mide **0.00042** m. Escríbela como **4.2** por una potencia de 10.', { n: '0.00042', m: '4.2', e: -4, lo: -6, hi: 6 },
      '$0.00042 = 4.2 \\times 10^{-4}$: el punto corre 4 lugares a la izquierda.', ['Cuenta cuántos lugares separan el punto de 4.2 del punto del número.', 'Menor que 1: exponente negativo.'], '4.2 · 10⁻⁴'],
    ['La misma cantidad', 'Cada cuenta corre el punto; mira dónde termina.', 'de-cuentas-iguales',
      'La balanza marcó **0.042** g. Toca todas las cuentas que dan ese valor.', { meta: '0.042', casos: [['4.2', '÷', '100'], ['42', '×', '0.001'], ['0.42', '×', '10'], ['420', '÷', '1000'], ['0.0042', '×', '10'], ['4.2', '×', '0.1']] },
      '$4.2 \\div 100$, $42 \\times 0.001$ y $0.0042 \\times 10$ dan $0.042$.', ['Dividir entre 100 corre el punto dos lugares a la izquierda.', 'Por 0.001 es lo mismo que entre 1000.'], 'El punto corre y las cifras no cambian'],
    ['La mezcla', 'Busca por cuánto multiplicar para llegar a 1000.', 'de-amplifica-cien',
      'Una mezcla tiene $\\tfrac{9}{40}$ de colorante. Llévala a una fracción con **1000** abajo.', { n: 9, d: 40, den: 1000, max: 40 },
      '$40 \\times 25 = 1000$, así que $\\tfrac{9}{40} = \\tfrac{225}{1000} = 0.225$.', ['¿Cuántas veces cabe 40 en 1000?', 'El número de arriba se multiplica por lo mismo.'], '9/40 = 0.225']],
    '0.00042 = 4.2 × 10⁻⁴; tres cuentas dan 0.042; y 9/40 = 0.225.', 'Fracciones, decimales y potencias de 10 son tres maneras de escribir la misma medida.');
}
