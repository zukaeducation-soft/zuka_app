// Gimnasio del Preicfes · Ciencias · mundo base «Medir y Leer Datos» (spec 2026-11-30-preicfes-cn-medir): un reto de Fuerza y uno de
// Élite, con escenas y datos nuevos. Va después de gimnasio-icf.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });

  reto('medir-1', ['icf-cn-medir-1', 'icf-cn-medir-2'], 2, 'El laboratorio del colegio', 'Unidades e instrumentos', 'Un grupo mide un cristal y halla la masa de una muestra antes de anotar los datos.', [
    ['El cristal', 'Resta la marca del comienzo de la del final.', 'regla-mide',
      'El cristal está sobre la regla y empieza en **1.5 cm**. ¿Cuánto mide, en centímetros?', { a: 15, b: 62, max: 80, et: 'cristal' }, '$6.2 - 1.5 = 4.7$ cm.',
      ['Mira en qué marca empieza y en cuál termina.', 'Es la diferencia de las dos marcas.'], '6.2 − 1.5 = 4.7'],
    ['La muestra', 'Los dos lados de la balanza tienen la misma masa.', 'balanza-masa',
      'La muestra equilibra con una pesa de **200 g**, dos de **100 g** y una de **20 g**. Pon su masa.', { pesas: [200, 100, 100, 20], max: 800, paso: 20 }, '$200 + 100 + 100 + 20 = 420$ g.',
      ['Suma todas las pesas.', 'Dos pesas de 100 son 200.'], '420 g']],
    'El cristal mide 4.7 cm y la muestra tiene una masa de 420 g.', 'Primero el instrumento correcto; después, la unidad.');

  reto('medir-2', ['icf-cn-medir-3', 'icf-cn-medir-4'], 3, 'La finca del abuelo', 'Gráficas y relaciones', 'En la finca anotan cómo crecen las plantas y cuántos trabajadores hacen falta.', [
    ['El dato', 'Primero el eje de abajo, después el de la izquierda.', 'pon-dato',
      'En la semana **5** la mata de café medía **30 cm**. Arrastra el punto a ese dato.', { xm: 6, ym: 40, sx: 1, sy: 5, ex: 'semana', ey: 'cm', x: 5, y: 30, otros: [[0, 5], [2, 15]] },
      'La semana va abajo (5) y la altura a la izquierda (30).', ['Busca la semana abajo.', 'Sube hasta 30.'], '(5, 30)'],
    ['La cosecha', 'El trabajo es el producto de personas por días.', 'rectangulo-trabajo',
      '**9** personas recogen el café en **4** días. Con **3** personas iguales, ¿cuántos días tardan?', { a1: 9, b1: 4, a2: 3, ea: 'personas', eb: 'días', max: 18 },
      '$9 \\cdot 4 = 36$ y $36 \\div 3 = 12$ días.', ['El producto no cambia.', 'Divide 36 entre las 3 personas.'], '9 · 4 = 3 · 12']],
    'La mata medía 30 cm en la semana 5 y tres personas tardan 12 días.', 'En una gráfica manda la posición; en una relación inversa, el producto.');
}
