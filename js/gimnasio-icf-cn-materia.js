// Gimnasio de Ciencias del Preicfes, mundo materia, con los juegos del mundo (spec 2026-12-04-ciencias-ejercicios).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-12.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  reto('materia-1', ['icf-cn-materia-1', 'icf-cn-materia-2'], 2, 'La sal que va y vuelve', 'La sal disuelta sigue ahí',
    'En la cocina del colegio se prepara agua salada para hacer flotar alimentos y después se seca al sol para recuperar la sal. Sigue la sal de principio a fin.', [
      ['¿Qué hay en el agua salada?', 'Que se vea pareja no la hace pura.', 'materia-lupa-mezcla',
        'Antes de empezar, la profesora muestra tres frascos: **agua con barro**, **agua destilada** y **agua de mar** filtrada. Pon en cada lupa la vista de partículas que le corresponde.',
        { fr: [['agua con barro', 3], ['agua destilada', 1], ['agua de mar', 2]] },
        'El agua con barro es heterogénea: los granos de barro quedan aparte. El agua destilada es una sola sustancia. El agua de mar filtrada es una mezcla homogénea: las sales se reparten por igual, aunque no se vean.',
        ['Cuenta cuántas sustancias hay en cada frasco y fíjate si alguna queda aparte, en su propia zona.', 'Un frasco parejo puede tener dos sustancias: la sal disuelta sigue ahí, repartida entre el agua.'],
        'Heterogénea, pura y homogénea.'],
      ['La sal justa', 'Media agua = misma densidad.', 'materia-huevo-sal',
        'Ahora cada alimento está en el fondo de un recipiente con agua. Disuelve la sal justa para que quede **a media agua** (supón que la sal no cambia el volumen). Puedes fallar **una** vez.',
        { tiros: [
          { obj: 'huevo', art: 'el', d: 1.08, V: 250, q: 'Un huevo de 1.08 g/cm³ en 250 cm³ de agua.' },
          { obj: 'papa', art: 'la', d: 1.1, V: 500, q: 'Un trozo de papa de 1.1 g/cm³ en 500 cm³ de agua.' },
          { obj: 'yuca', art: 'la', d: 1.04, V: 750, q: 'Un trozo de yuca de 1.04 g/cm³ en 750 cm³ de agua.' },
        ] },
        'El agua salada debe pesar lo mismo por cada cm³ que el alimento. Huevo: 250 × 1.08 = 270 g, faltan 20 g de sal. Papa: 500 × 1.1 − 500 = 50 g. Yuca: 750 × 1.04 − 750 = 30 g.',
        ['Calcula cuánto debe pesar toda el agua del recipiente para que cada cm³ pese lo mismo que el alimento.', 'La sal que falta es lo que debe pesar el agua salada menos lo que ya pesa el agua sola.'],
        '20 g, 50 g y 30 g.'],
      ['De vuelta al plato', 'El sol se lleva solo el agua.', 'materia-salina-sol',
        'Las tres aguas saladas del paso anterior se vacían en bandejas y se dejan al sol hasta secarse. Apuesta cuántos gramos de **sal** quedan en cada una y suelta. Puedes fallar **una** vez.',
        { tiros: [
          { M: 270, agua: 250, q: 'La bandeja del huevo: 270 g de agua salada hecha con 250 g de agua.', otro: { M: 340, agua: 300, q: 'Otra bandeja: 340 g de agua salada hecha con 300 g de agua.' } },
          { M: 550, agua: 500, q: 'La bandeja de la papa: 550 g de agua salada hecha con 500 g de agua.', otro: { M: 435, agua: 400, q: 'Otra bandeja: 435 g de agua salada hecha con 400 g de agua.' } },
          { M: 780, agua: 750, q: 'La bandeja de la yuca: 780 g de agua salada hecha con 750 g de agua.', otro: { M: 625, agua: 600, q: 'Otra bandeja: 625 g de agua salada hecha con 600 g de agua.' } },
        ] },
        'Al evaporarse el agua, la sal queda completa: 270 − 250 = 20 g, 550 − 500 = 50 g y 780 − 750 = 30 g. Es la misma sal que se disolvió en el paso anterior.',
        ['El sol evapora el agua y nada más. La sal que queda es la que había disuelta en la bandeja.', 'Lo que pesa el agua salada de más, frente al agua sola, es justo la sal.'],
        'Vuelven los 20, 50 y 30 g.'],
    ],
    'La sal se reparte (mezcla homogénea), sube la densidad del agua y vuelve entera al evaporar.', 'Disolver y evaporar son cambios físicos: la sal nunca deja de ser sal.');

  reto('materia-2', ['icf-cn-materia-3'], 3, 'Cristales de cloruro de potasio', 'De la curva a los cristales',
    'El club de química quiere sacar cristales de cloruro de potasio. Primero arma su curva de solubilidad con unos ensayos y después la usa para planear la cristalización y unos vasos de muestra.', [
      ['Armar la curva', 'Lo del fondo es lo que no cupo.', 'materia-curva-solub',
        'Cuatro veces se echaron **55 g** de cloruro de potasio en **100 g de agua**, a 20, 40, 60 y 80 °C. Debajo de cada temperatura está lo que quedó **en el fondo**. Sube cada punto hasta los gramos que **sí se disolvieron**.',
        { echa: 55, T: [20, 40, 60, 80], fondo: [20, 15, 10, 5] },
        'Lo disuelto es lo echado menos el fondo: 55 − 20 = 35 g, 55 − 15 = 40 g, 55 − 10 = 45 g y 55 − 5 = 50 g. Esa es la solubilidad en 100 g de agua: sube con la temperatura.',
        ['La curva de solubilidad se arma con lo que quedó disuelto, no con lo que se fue al fondo.', 'En cada temperatura resta lo del fondo a los gramos que se echaron.'],
        '35, 40, 45 y 50 g.'],
      ['Cristalizar', 'Sale lo que deja de caber.', 'materia-enfria-cristal',
        'Con la curva del paso anterior, el club satura cloruro de potasio a **80 °C** y lo deja enfriar. Escoge **cuánta agua** usar y **hasta qué temperatura** enfriar para sacar exactamente **25 g de cristales**. Tienes tres intentos.',
        { S: [[20, 35], [40, 40], [60, 45], [80, 50]], meta: 25 },
        'En 100 g de agua, de 80 a 40 °C dejan de caber 50 − 40 = 10 g. Con 250 g de agua todo va por 2.5: 2.5 × 10 = 25 g de cristales. Enfriar hasta 20 °C daría 15 g por cada 100 g de agua, y 25 no sale con ninguna cantidad de la escala.',
        ['Los cristales son lo que cabía a 80 °C menos lo que cabe a la temperatura final, y la curva habla de 100 g de agua.', 'Prueba cada temperatura final: mira cuántos gramos salen por cada 100 g de agua y qué cantidad de agua da justo lo pedido.'],
        '250 g de agua, enfriada hasta 40 °C.'],
      ['Vasos de muestra', 'Ubica cada vaso en la curva.', 'materia-vaso-saturado',
        'Para la feria, el club prepara tres vasos con **100 g de agua** usando la misma curva. Echa lo justo para que el de 20 °C quede **saturado con 5 g en el fondo**, el de 40 °C tenga **la mitad del máximo** y el de 60 °C quede **saturado justo**.',
        { S: [[20, 35], [40, 40], [60, 45]], pide: ['fondo', 'mitad', 'justa'], fondo: 5 },
        'A 20 °C caben 35 g: con 35 + 5 = 40 g sobran 5 en el fondo. A 40 °C caben 40 g: la mitad son 20 g. A 60 °C caben 45 g: con 45 g queda saturado justo.',
        ['Para cada vaso, busca en la curva cuánto cabe a su temperatura y luego aplica lo que pide el enunciado.', 'Lo que se echa de más que el máximo no se disuelve: se va al fondo. La mitad del máximo deja el vaso insaturado.'],
        '40 g, 20 g y 45 g.'],
    ],
    'La curva dice cuánto cabe; enfriando sale lo que deja de caber, en proporción al agua.', 'Una curva de solubilidad sirve para planear: saturar, cristalizar y preparar disoluciones.');
}
