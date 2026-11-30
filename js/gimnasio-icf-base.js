// Gimnasio del Preicfes · Matemáticas · mundo base «Operar sin Miedo» (spec 2026-11-30-preicfes-ma-base): un reto de Fuerza y uno
// de Élite, con escenas. Va después de gimnasio-icf.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });

  reto('base-1', ['icf-ma-base-1', 'icf-ma-base-2'], 2, 'El paseo al páramo', 'Un cambio a la vez', 'Un grupo sube al páramo con una bandeja de pan para el refrigerio.', [
    ['El frío de la cumbre', 'Haz un cambio a la vez y cuenta pasando por el cero.', 'termometro-cambio',
      'Al salir hace **3 °C**. Subiendo, la temperatura **baja 8 °C** y en la cumbre **baja 2 °C** más. Deja la perilla en la temperatura de la cumbre.',
      { desde: 3, cambios: [-8, -2], min: -10, max: 10 }, '$3 - 8 = -5$ y $-5 - 2 = -7$ °C.',
      ['Del 3 al 0 hay 3 grados; sigue bajando del otro lado del cero.', 'Baja 8 y después 2 más: cuenta cada bajada en el termómetro.'], '3 − 8 − 2 = −7'],
    ['El pan de queso', 'Una parte de una parte: primero una, después la otra.', 'parte-de-parte',
      'Del pan de la bandeja, la **mitad** se comió en la cumbre y **dos tercios de lo comido** eran de queso. Marca el pan de queso.',
      { cols: 4, filas: 6, de: [1, 2], parte: [2, 3] }, 'Dos tercios de la mitad: $\\tfrac23 \\cdot \\tfrac12 = \\tfrac13$, 8 de las 24 casillas.',
      ['Marca primero la mitad de la bandeja.', 'De esa mitad, toma dos tercios.'], '2/3 · 1/2 = 1/3']],
    'En la cumbre hace −7 °C y el pan de queso fue un tercio de la bandeja.', 'Con signo, un cambio a la vez; con fracciones, la parte de una parte se multiplica.');

  reto('base-2', ['icf-ma-base-3', 'icf-ma-base-4'], 3, 'La tienda del barrio', 'Factores y pasos al revés', 'Una tienda cambia sus precios dos veces y arma un combo.', [
    ['Dos cambios seguidos', 'El segundo porcentaje se saca del precio ya cambiado.', 'factor-final',
      'Un producto **baja 20 %** y después **sube 25 %**. De cada 100 pesos, ¿cuántos quedan?',
      { cambios: [-20, 25], min: 90, max: 110, ini: 90 }, '$100 \\cdot 0.8 = 80$ y $80 \\cdot 1.25 = 100$: vuelve a quedar en 100.',
      ['Convierte cada cambio en un factor: 0.8 y 1.25.', 'Multiplica 100 por 0.8 y el resultado por 1.25.'], '100 · 0.8 · 1.25 = 100'],
    ['El combo', 'Deshaz los pasos en orden inverso.', 'maquina-formula',
      'Un combo cobra las empanadas **por 2** (mil) y **suma 3** mil de la gaseosa. Un combo costó **19** mil. ¿Cuántas empanadas trae?',
      { a: 2, b: 3, meta: 19, min: 0, max: 12, et: 'empanadas' }, '$19 - 3 = 16$ y $16 \\div 2 = 8$ empanadas.',
      ['Primero quita lo de la gaseosa.', 'Reparte lo que queda entre 2.'], '(19 − 3) ÷ 2 = 8']],
    'El precio vuelve a 100 y el combo trae 8 empanadas.', 'Los porcentajes seguidos se multiplican; una máquina se deshace al revés.');
}
