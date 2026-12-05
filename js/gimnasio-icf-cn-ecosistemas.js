// Gimnasio de Ciencias del Preicfes, mundo ecosistemas, con los juegos del mundo (spec 2026-12-04-ciencias-ejercicios).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-12.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  reto('eco-1', ['icf-cn-ecosistemas-1', 'icf-cn-ecosistemas-2'], 2, 'La laguna de la vereda', 'Quién come a quién y adónde va la materia',
    'Un grupo de estudiantes cuida la laguna de su vereda: primero ordena quién se come a quién, después explica por qué se puso verde y al final convierte en abono las algas que sacaron.', [
      ['La cadena de la laguna', 'Cada «es comido por» sube un piso.', 'ecosistemas-pisos',
        'En la laguna, el **renacuajo** come algas, la **sardina** come renacuajos y la **culebra de agua** caza sardinas. Las **bacterias** descomponen los restos de todos. Sube cada ser vivo al piso que ocupa en la cadena.',
        { seres: [{ n: 'renacuajo', b: 'anfibio', niv: 2 }, { n: 'bacterias', b: 'bacteria', niv: 0 }, { n: 'culebra', b: 'culebra', niv: 4 }, { n: 'alga', b: 'alga', niv: 1 }, { n: 'sardina', b: 'pez', o: 'dorado', niv: 3 }] },
        'El alga fabrica su comida con luz: es el productor. El renacuajo la come (primario), la sardina come renacuajos (secundario) y la culebra caza sardinas (terciario). Las bacterias reciben restos de todos los pisos: no ocupan uno.',
        ['Busca primero a quien no come a nadie porque fabrica su alimento con la luz; desde ahí, cada flecha sube un piso.', 'Hay un ser vivo que recibe restos de todos los pisos: ese no va en la fila.'],
        'alga → renacuajo → sardina → culebra; las bacterias, abajo'],
      ['La laguna se puso verde', 'El detergente no mata a los peces: los deja sin aire.', 'ecosistemas-laguna-verde',
        'A esa misma laguna empezó a llegar el agua de un lavadero con detergente lleno de **fosfatos**, que son nutrientes para las algas. Semanas después, el agua está verde y amanecen peces muertos. Di qué **aumenta** y qué **disminuye** en la cadena de causas.',
        { pide: [['fosfatos', 1], ['algas', 1], ['bacterias', 1], ['oxígeno', -1], ['peces', -1]] },
        'Los fosfatos alimentan a las algas, que crecen sin control. Al morir tantas, las bacterias que las descomponen se multiplican y, al respirar, gastan el oxígeno del agua: los peces se asfixian.',
        ['Las algas son productores: piensa qué les pasa cuando les llega mucho nutriente de golpe.', 'Pregunta quién se come las algas muertas y qué gasta al respirar.'],
        'fosfatos ↑, algas ↑, bacterias ↑, oxígeno ↓, peces ↓'],
      ['Abono con las algas', 'La masa que falta salió como gas.', 'ecosistemas-pila',
        'Los estudiantes sacaron las algas sobrantes y las pusieron a descomponer en tres pilas. Infla el globo con el gas que salió de cada una.', { tiros: [
          { q: 'La pila de la orilla pesaba **30 kg** de algas y, ya descompuesta, pesa **18 kg**. ¿Cuánto gas salió al aire?', a: 30, b: 18 },
          { q: 'La pila del muelle pesaba **24 kg** y meses después quedan **15 kg** de abono. ¿Cuánta materia se fue al aire?', a: 24, b: 15 },
          { q: 'La pila grande pesaba **45 kg** y ahora pesa **23 kg**. ¿Cuánto salió como dióxido de carbono y vapor?', a: 45, b: 23 }] },
        'Las bacterias y los hongos respiran al descomponer las algas: parte de su carbono y de su agua sale como dióxido de carbono y vapor. Lo que quedó más lo que salió da lo que había: 12, 9 y 22 kg.',
        ['La materia no desaparece: lo de antes tiene que ser igual a lo que quedó más lo que se fue al aire.', 'Resta lo que pesa la pila al final de lo que pesaba al empezar.'],
        '30 − 18 = 12; 24 − 15 = 9; 45 − 23 = 22 kg'],
    ],
    'La laguna tiene su cadena; los fosfatos la llenaron de algas y las bacterias gastaron el oxígeno; las algas volvieron a ser abono.', 'En una cadena la energía sube y se pierde; la materia, en cambio, da la vuelta completa.');

  reto('eco-2', ['icf-cn-ecosistemas-3'], 3, 'La sabana inundable', 'Signos, lazos y capacidad de carga',
    'En un hato de los Llanos conviven chigüiros, vacas, garzas y anacondas. Clasifica cómo se relacionan, predice qué pasa cuando falta una especie y decide cuántos chigüiros sobran cuando la población se recupera.', [
      ['¿Quién gana?', 'Pregúntale a cada especie por separado.', 'ecosistemas-signos',
        'Ponle a cada especie su signo: **+** si la relación le conviene, **−** si la perjudica y **0** si le da igual.',
        { parejas: [
          { a: { n: 'la garcita', b: 'garza' }, b: { n: 'la vaca', b: 'vaca' }, sa: 1, sb: 0, rel: 'comensalismo', nota: 'la garcita come insectos que la vaca espanta', ojo: 'La vaca camina igual con o sin la garcita detrás.' },
          { a: { n: 'la garrapata', b: 'garrapata' }, b: { n: 'el chigüiro', b: 'chiguiro' }, sa: 1, sb: -1, rel: 'parasitismo', nota: 'la garrapata chupa sangre del chigüiro', ojo: 'Uno se alimenta del otro sin matarlo de inmediato.' },
          { a: { n: 'el chigüiro', b: 'chiguiro' }, b: { n: 'la vaca', b: 'vaca' }, sa: -1, sb: -1, rel: 'competencia', nota: 'chigüiro y vaca comen el mismo pasto', ojo: 'El pasto que come uno ya no lo encuentra el otro.' }] },
        'La garcita gana comida y a la vaca no le cambia nada: comensalismo. La garrapata gana sangre y el chigüiro la pierde: parasitismo. Chigüiro y vaca se quitan el pasto: los dos pierden, competencia.',
        ['Pregúntale a cada especie si queda mejor, peor o igual que si la otra no existiera.', 'Que uno aproveche al otro no obliga a que el otro pierda: revisa a la vaca de la primera pareja.'],
        '(+, 0) comensalismo; (+, −) parasitismo; (−, −) competencia'],
      ['Sin sardinas en el caño', 'No todos los que comían sardinas caen igual.', 'ecosistemas-vecinos',
        'En el caño del hato, la **sardina** come algas; la **garza** solo come sardinas; la **anaconda** come sardinas y chigüiros; el **chigüiro** come pasto. La pesca ilegal acabó con **todas las sardinas**. Predice qué le pasa primero a cada especie: sube, sigue igual, baja o cae mucho.',
        { nodos: [{ n: 'algas', b: 'alga', x: 50, y: 196 }, { n: 'sardina', b: 'pez', o: 'plata', x: 130, y: 128 }, { n: 'garza', b: 'garza', x: 60, y: 56 }, { n: 'anaconda', b: 'culebra', x: 200, y: 60 }, { n: 'chigüiro', b: 'chiguiro', x: 250, y: 140 }, { n: 'pasto', b: 'pasto', x: 270, y: 206 }],
          lazos: [[0, 1], [1, 2], [1, 3], [4, 3], [5, 4]], fuera: 1, efecto: [1, 0, -2, -1, 0, 0], pide: [0, 2, 3, 4, 5], rotulo: 'Pesca ilegal: ya no hay sardinas',
          porque: 'La garza pierde su única comida: cae mucho. La anaconda baja menos, porque le quedan los chigüiros. Las algas suben: ya nadie se las come. Chigüiro y pasto no tenían lazo con la sardina: al comienzo no cambian.' },
        'La garza dependía solo de las sardinas y cae mucho; la anaconda tiene otra presa y baja menos. Las algas se libran de quien se las comía y aumentan. Chigüiro y pasto no estaban unidos a la sardina: primero siguen igual.',
        ['Cuenta cuántas comidas le quedan a cada animal que comía sardinas: quien se queda sin ninguna cae más.', 'Sigue los lazos de cada especie: si ninguno llega a la sardina, al principio no cambia.'],
        'algas suben; garza cae mucho; anaconda baja; chigüiro y pasto, igual'],
      ['Los chigüiros que sobran', 'Capacidad de carga: lo que sostiene cada hectárea por las hectáreas.', 'ecosistemas-cupo',
        'Años después, los chigüiros se recuperaron y en tres potreros del hato ya hay más de los que el pasto sostiene. Sube al camión los que sobran, ni uno más.', { tiros: [
          { q: 'Un potrero de **15 ha** sostiene **5** chigüiros por hectárea y hoy tiene **92**. ¿Cuántos hay que trasladar?', ha: 15, por: 5, hay: 92, n: 'chigüiros', b: 'chiguiro' },
          { q: 'Un estero de **11 ha** sostiene **6** chigüiros por hectárea y hoy tiene **90**. ¿Cuántos hay que trasladar?', ha: 11, por: 6, hay: 90, n: 'chigüiros', b: 'chiguiro' },
          { q: 'Un banco de sabana de **18 ha** sostiene **3** chigüiros por hectárea y hoy tiene **61**. ¿Cuántos hay que trasladar?', ha: 18, por: 3, hay: 61, n: 'chigüiros', b: 'chiguiro' }] },
        'La capacidad de carga es lo que sostiene una hectárea por las hectáreas: 75, 66 y 54 chigüiros. Sobran $92 - 75 = 17$, $90 - 66 = 24$ y $61 - 54 = 7$; si no se trasladan, el pasto se agota.',
        ['Halla primero cuántos chigüiros sostiene todo el terreno, multiplicando lo de una hectárea por las hectáreas.', 'Lo que haya por encima de ese número es lo que sobra; si te llevas de más, sobra pasto.'],
        '92 − 75 = 17; 90 − 66 = 24; 61 − 54 = 7'],
    ],
    'Comensalismo, parasitismo y competencia; sin sardinas la garza cae más que la anaconda; sobran 17, 24 y 7 chigüiros.', 'Lee cada relación con sus signos y sigue los lazos uno por uno antes de concluir.');
}
