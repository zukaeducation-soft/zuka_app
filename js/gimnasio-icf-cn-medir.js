// Gimnasio de Ciencias del Preicfes, mundo medir, con los juegos del mundo (spec 2026-12-04-ciencias-ejercicios).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-12.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  reto('medir-1', ['icf-cn-medir-1', 'icf-cn-medir-2'], 2, 'La limonada de la feria', 'Pasar a la misma unidad antes de medir',
    'El grupo de once prepara limonada de panela para la feria de la ciencia: pesa la panela, mide el limón y llena la jarra, cada cosa con un instrumento que marca en otra unidad.', [
      ['La panela', 'La receta habla en kilogramos y las pesas en gramos: primero pasa todo a gramos.', 'medir-balanza-pesas',
        'La receta pide **0.85 kg** de panela rallada. Hay tres pesas de cada clase: de **500 g**, de **200 g** y de **50 g**. Arma el plato que equilibra la bolsa.', { kg: 0.85, pesas: [500, 200, 50], max: 3 },
        '$0.85$ kg $= 850$ g. Una pesa de 500 y una de 200 suman 700 g; faltan 150 g, que son tres pesas de 50. Con la balanza derecha, a cada lado hay la misma masa.',
        ['Un kilogramo son mil gramos: escribe la masa de la bolsa en gramos antes de poner pesas.', 'Empieza por la pesa más grande que no se pase y completa lo que falte con las pequeñas.'], '0.85 kg = 850 g = 500 + 200 + 3 · 50'],
      ['El limón', 'Antes de contar rayas, averigua cuánto vale cada una en cada probeta.', 'medir-dos-probetas',
        'El jugo de limón se midió en la probeta A. Hay que servir **el mismo volumen** en la probeta B, cuyas rayas valen otra cantidad. Sube el nivel de la B.', { a: 36, ma: 60, ra: 4, na: 20, mb: 45, rb: 3, nb: 15 },
        'En la A hay cinco rayas entre 20 y 40: cada una vale $20 \\div 5 = 4$ mL, y el nivel queda cuatro rayas arriba del 20: $20 + 4 \\cdot 4 = 36$ mL. En la B cada raya vale $15 \\div 5 = 3$ mL: los 36 mL quedan dos rayas arriba del 30.',
        ['Reparte lo que hay entre dos números seguidos de la probeta A entre las rayas que los separan.', 'Con el volumen de la A ya leído en mililitros, búscalo en la escala de la B, que va de tres en tres.'], 'A: 20 + 4 · 4 = 36 mL; B: 30 + 2 · 3 = 36 mL'],
      ['La jarra', 'El litro y el centímetro cúbico miden lo mismo: el volumen.', 'medir-cajitas-jarra',
        'Con la panela y el limón dentro, la jarra de **2 L** se completa con cajitas de jugo de mandarina de **250 cm³**. Alista las cajitas que la llenan justo hasta el borde.', { jarra: 2, caja: 250, max: 10 },
        'Un litro son 1 000 cm³: la jarra tiene $2 \\cdot 1\\,000 = 2\\,000$ cm³ y $2\\,000 \\div 250 = 8$ cajitas.',
        ['La jarra está en litros y las cajitas en centímetros cúbicos: pasa la jarra a centímetros cúbicos.', 'Después reparte el volumen de la jarra entre lo que trae una cajita.'], '2 L = 2 000 cm³; 2 000 ÷ 250 = 8']],
    'La bolsa equilibra con 500 g + 200 g + 3 de 50 g, el limón queda en 36 mL en la otra probeta y la jarra se llena con 8 cajitas.',
    'Ningún instrumento se lee bien si las dos medidas están en unidades distintas: primero la misma unidad, después la cuenta.');

  reto('medir-2', ['icf-cn-medir-3', 'icf-cn-medir-4'], 3, 'Aguacero en la vereda', 'Leer el ritmo de un cambio y lo que se conserva',
    'Un día de lluvia, la junta del acueducto de la vereda revisa el tanque de la escuela, la piscina del pueblo y la quebrada que pasa bajo el puente.', [
      ['El tanque', 'Cada tramo cambia el nivel en litros por minuto multiplicados por los minutos que dura.', 'medir-tanque-historia',
        'El tanque de la escuela está vacío. La bocatoma le echa **50 L por minuto** durante **4 minutos**; luego todo queda cerrado **2 minutos**; y después la huerta riega con **40 L por minuto** durante **3 minutos**. Dibuja la gráfica: pon los puntos de los minutos 4, 6 y 9.', { llena: 50, saca: 40, t: [4, 6, 9], xm: 10, ym: 240, paso: 20 },
        'Al llenar sube $50 \\cdot 4 = 200$ L; con todo cerrado sigue en 200 L hasta el minuto 6; y el riego saca $40 \\cdot 3 = 120$ L: en el minuto 9 quedan $200 - 120 = 80$ L.',
        ['Un tramo sube mientras entra agua, queda horizontal si nada entra ni sale y baja mientras se riega.', 'Calcula cuánto cambia el nivel en cada tramo y súmalo o réstalo a lo que había al empezar ese tramo.'], '50 · 4 = 200; 200; 200 − 40 · 3 = 80'],
      ['La piscina', 'El trabajo total, llaves por horas, no cambia: se reparte.', 'medir-llaves-piscina',
        'Con el agua que sobra se llena la piscina del pueblo. Con **4 llaves** iguales se llena en **9 horas**, pero hoy debe quedar lista en **6 horas**. Abre las llaves que hacen falta.', { n1: 4, h1: 9, meta: 6, reloj: 6, max: 12 },
        'El trabajo es $4 \\cdot 9 = 36$ horas de una llave. Para llenarla en 6 horas hacen falta $36 \\div 6 = 6$ llaves: más llaves, menos tiempo, y el producto sigue en 36.',
        ['Menos horas exigen más llaves, pero no se suman ni se restan: hay algo fijo que se reparte.', 'Multiplica las llaves por las horas del dato y reparte ese total entre las horas de hoy.'], '4 · 9 = 36; 36 ÷ 6 = 6 llaves'],
      ['El puente', 'Con dos medidas sale cuánto sube en una hora; después cuenta cuántas de esas subidas faltan.', 'medir-rio-alarma',
        'La lluvia sigue y la quebrada crece pareja: a las **6** horas iba en **0.8 m** y a las **9**, en **1.7 m**. El puente se cierra cuando llegue a **3.5 m**. Lleva el reloj a la hora en que pasará.', { a: [6, 0.8], b: [9, 1.7], tope: 3.5, h0: 6, h1: 18, ym: 5 },
        'Subió $1.7 - 0.8 = 0.9$ m en 3 horas: $0.9 \\div 3 = 0.3$ m por hora. Le faltan $3.5 - 1.7 = 1.8$ m, que son $1.8 \\div 0.3 = 6$ horas más: a las $9 + 6 = 15$ horas.',
        ['Resta los dos niveles y las dos horas: con eso sabes cuánto sube la quebrada en una sola hora.', 'Mira cuánto le falta desde la última medida hasta el tope y cuenta cuántas subidas de una hora caben ahí.'], '0.9 ÷ 3 = 0.3 m/h; 1.8 ÷ 0.3 = 6 h; 9 + 6 = 15 h']],
    'El tanque queda en 80 L, la piscina necesita 6 llaves y el puente se cierra a las 15 horas.',
    'Un ritmo constante deja la gráfica recta y permite predecir; en la relación inversa lo que se conserva es el producto.');
}
