// Gimnasio de Ciencias del Preicfes, mundo gases, con los juegos del mundo (spec 2026-12-04-ciencias-ejercicios).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-12.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  reto('gas-1', ['icf-cn-gases-1'], 2, 'El baño María', 'Qué paredes se mueven', 'En el laboratorio se calientan juntos un frasco metálico cerrado y un globo, y después el globo va al congelador.', [
    ['El baño caliente', 'Lo rígido guarda su volumen; lo flexible, su presión.', 'gases-lata-y-globo', 'Un **frasco metálico** cerrado tiene **2 L** de aire a **2 atm**, y un **globo** tiene **4 L** a **1 atm**, la presión de afuera. Los dos pasan, en un baño María, de **7 °C** a **77 °C**. Deja cada barra donde quedará: el volumen y la presión del frasco, y los del globo.', { T1: 7, T2: 77, lata: { V: 2, P: 2 }, globo: { V: 4, P: 1 }, vmax: 8, pmax: 3 },
      'De 280 K a 350 K los kelvin crecen $350 \\div 280 = 1.25$ veces. El frasco conserva sus 2 L y su presión sube a $2 \\cdot 1.25 = 2.5$ atm; el globo sigue a 1 atm y crece a $4 \\cdot 1.25 = 5$ L.',
      ['Antes de calcular, pregúntate en cada recipiente si sus paredes pueden moverse: eso decide qué medida se queda quieta.', 'Pasa las dos temperaturas a kelvin y divide: lo que cambia se multiplica por ese número.'], 'frasco: 2 L y 2.5 atm; globo: 5 L y 1 atm'],
    ['El congelador', 'Volumen y kelvin van juntos.', 'gases-globo-congelador', 'Ese mismo globo, de **5 L** a **77 °C**, se mete al congelador con la misma presión de afuera. Pon el termostato en la temperatura a la que el globo queda de **3.6 L**, y enfríalo.', { V: 5, T: 77, meta: 3.6, min: -33, max: 77, paso: 2 },
      '77 °C son 350 K. El volumen baja a $\\tfrac{3.6}{5} = 0.72$ de lo que era, y los kelvin igual: $350 \\cdot 0.72 = 252$ K, que son $252 - 273 = -21$ °C.',
      ['Mira en qué fracción queda el volumen: los kelvin quedan en esa misma fracción.', 'Haz la cuenta en kelvin y al final réstale 273 para leer el termostato.'], '350 · 0.72 = 252 K = −21 °C']],
    'El frasco queda a 2.5 atm con sus 2 L, el globo crece a 5 L y vuelve a 3.6 L a −21 °C.', 'Primero mira qué no puede cambiar; lo demás sigue a los kelvin.');

  reto('gas-2', ['icf-cn-gases-2'], 3, 'La soda para el jabón', 'Seguir el soluto', 'En el taller de jabones se prepara soda cáustica, se diluye y se mezcla hasta la concentración de la receta.', [
    ['Pesar la soda', 'Moles por litro, y el matraz no es de un litro.', 'gases-soda-matraz', 'Se prepara un matraz de **0.25 L** de soda cáustica, NaOH (masa molar **40 g/mol**), a **2 mol/L**. Elige cuántos gramos de soda se pesan y disuélvelos.', { M: 40, nombre: 'NaOH', V: 0.25, meta: 2, max: 40, paso: 2 },
      'En 0.25 L a 2 mol/L hay $2 \\cdot 0.25 = 0.5$ mol, y $0.5 \\cdot 40 = 20$ g. Esos 20 g en 0.25 L son $20 \\div 0.25 = 80$ g/L, el dato del paso siguiente.',
      ['Halla primero cuántos moles caben en ese matraz a esa molaridad.', 'Pasa los moles a gramos con la masa molar.'], '2 · 0.25 · 40 = 20 g'],
    ['Diluir', 'El soluto no cambia: se reparte en más volumen.', 'gases-diluye-jarra', 'En cada jarra, sube la marca hasta el **nivel final** que debe tener después de echarle agua, y suéltala. Puedes fallar **una** vez.', { tiros: [
      { q: 'El matraz de **0.25 L** con **80 g/L** de soda se pasa a una jarra. Debe quedar a **16 g/L**.', V: 0.25, C: 80, C2: 16, max: 2, paso: 0.25, otro: { q: 'Los **0.25 L** con **80 g/L** de soda deben quedar a **10 g/L**.', V: 0.25, C: 80, C2: 10, max: 3, paso: 0.25 } },
      { q: 'Para limpiar los moldes hay **1 L** de vinagre con **50 g/L** de ácido. Debe quedar a **20 g/L**.', V: 1, C: 50, C2: 20, max: 4, paso: 0.5, otro: { q: 'Hay **1 L** de vinagre con **60 g/L** de ácido. Debe quedar a **20 g/L**.', V: 1, C: 60, C2: 20, max: 4, paso: 0.5 } },
      { q: 'Para perfumar hay **0.5 L** de esencia con **36 g/L**. Debe quedar a **9 g/L**.', V: 0.5, C: 36, C2: 9, max: 3, paso: 0.25, otro: { q: 'Hay **0.5 L** de esencia con **36 g/L**. Debe quedar a **12 g/L**.', V: 0.5, C: 36, C2: 12, max: 3, paso: 0.25 } }] },
      '$C_1 \\cdot V_1 = C_2 \\cdot V_2$: $80 \\cdot 0.25 \\div 16 = 1.25$ L; $50 \\cdot 1 \\div 20 = 2.5$ L; $36 \\cdot 0.5 \\div 9 = 2$ L de nivel final.',
      ['Halla los gramos de soluto que hay en la jarra: son los mismos al final.', 'Divide esos gramos entre la concentración nueva para tener el volumen final.'], 'soda: 20 g ÷ 16 g/L = 1.25 L'],
    ['La mezcla', 'Se suman gramos y litros, no concentraciones.', 'gases-mezcla-jarras', 'La receta pide más soda: se juntan los **1.25 L** a **16 g/L** con **0.75 L** de otra soda a **40 g/L**. Lleva la marca a la concentración que tendrá la mezcla y viértelas. El medidor solo dice si quedó más o menos concentrada que tu marca.', { a: [1.25, 16], b: [0.75, 40], max: 40 },
      '$1.25 \\cdot 16 + 0.75 \\cdot 40 = 20 + 30 = 50$ g en $1.25 + 0.75 = 2$ L: $50 \\div 2 = 25$ g/L. No es el promedio de 16 y 40 (28): la jarra de 1.25 L pesa más.',
      ['Calcula los gramos de soda de cada jarra y júntalos.', 'Reparte el total de gramos entre el total de litros; queda más cerca de la jarra grande.'], '50 g ÷ 2 L = 25 g/L']],
    'Se pesan 20 g de soda, la jarra se diluye hasta 1.25 L y la mezcla queda a 25 g/L.', 'En cada paso, cuenta los gramos de soluto: ese número es el que viaja.');
}
