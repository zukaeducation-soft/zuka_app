// Gimnasio del Preicfes · Lectura Crítica · mundo base «Leer por Partes» (spec 2026-11-30-preicfes-lc-bases): un reto de Fuerza
// y uno de Élite, con textos cortos nuevos. Va después de gimnasio-icf.js.
{
  const { F, T, S } = ICF;
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });
  const D = (id, title, paras) => ({ id: `gym-icf-${id}`, title, paras });

  const TIENDA = D('tienda-fiado', 'El cuaderno del fiado', [
    'En la tienda de don Aurelio hay un cuaderno de tapa azul. Allí anota lo que los vecinos se llevan sin pagar: una libra de arroz, una panela, el pan del desayuno. Le dicen el cuaderno del fiado.',
    'Fiar es vender confiando en que el cliente pagará después. Don Aurelio fía porque conoce a todos: sabe quién cobra el viernes y quién vende frutas los domingos.',
    'Muchos vecinos dicen que el fiado los ha salvado en semanas difíciles. Sin embargo, el tendero también corre un riesgo: si alguien no paga, la pérdida es suya.',
    'Por eso, aunque los supermercados venden más barato, la tienda sigue llena. Allí no solo se compra: también se confía.']);
  reto('leer-1', ['icf-lc-bases-1', 'icf-lc-bases-2'], 2, 'El cuaderno del fiado', 'Tema, idea y palabra', 'Un texto corto sobre una tienda de barrio. Halla su idea y entiende una palabra.', [
    ['La idea justa', 'La idea principal vale para todo el texto, sin quedarse en un detalle ni exagerar.', 'talla-idea', 'Tres resúmenes del párrafo 4: pon cada uno en su talla.',
      { doc: TIENDA, p: 4, rot: ['se queda en un detalle', 'justa', 'dice de más'],
        ...F(['El cuaderno es de tapa azul.', 0, 'Es cierto, pero ¿es lo que dice el texto?'], ['La tienda sigue llena porque allí se confía.', 1, 'Compárala con la última oración.'], ['Los supermercados van a desaparecer.', 2, '¿El texto dice eso?']),
        luz: [[4, 'también se confía']], bien: 'La idea justa cubre todo el texto.' },
      'El párrafo 4 dice que la tienda sigue llena porque allí se confía. El color del cuaderno es un detalle y la desaparición de los supermercados no está.',
      ['La idea justa sirve para el primer párrafo y para el último.', 'Desconfía de lo que el texto no dice.'], 'La tienda vive de la confianza.'],
    ['La palabra fiar', 'La explicación de una palabra suele estar a su lado.', 'subraya-rasgo', 'No sabes qué es **fiar**. Subraya la oración del párrafo 2 que lo explica.',
      { doc: TIENDA, nums: [2], n: 1, va: ['2.0'], mira: { '2.1': 'Dice por qué don Aurelio fía, no qué es fiar.' }, bien: 'Fiar es vender confiando en que pagarán después.', falta: 'Busca la oración donde aparece la palabra.' },
      'La primera oración del párrafo 2 explica: fiar es vender confiando en que el cliente pagará después.',
      ['Busca la oración que dice «Fiar es…».', 'La otra oración da la razón, no el significado.'], 'Fiar = vender ahora y cobrar después.']],
    'La tienda sigue llena porque allí se confía; fiar es vender confiando en que pagarán después.', 'Primero el tema y la idea; después, cada palabra en su oración.');

  const RIO = D('rio-limpio', 'La quebrada que volvió', [
    'Hace diez años, la quebrada del barrio olía mal. Las casas botaban allí la basura y nadie se acercaba.',
    'Primero, un grupo de jóvenes sacó llantas y plásticos los domingos. Luego, la junta consiguió canecas para cada cuadra. Finalmente, la alcaldía construyó un tubo para que las aguas sucias no llegaran a la quebrada.',
    'Aunque todavía hay vecinos que botan bolsas, hoy en la quebrada hay peces pequeños. Además, los niños vuelven a jugar en la orilla.',
    'Por eso, la junta pide que el cuidado no dependa de unos pocos: quiere que cada cuadra tenga un turno de limpieza.']);
  reto('leer-2', ['icf-lc-bases-3', 'icf-lc-bases-4'], 3, 'La quebrada que volvió', 'Conectores y mapa', 'Un texto corto sobre una quebrada. Sigue sus conectores y busca con el mapa.', [
    ['El orden', 'Los conectores de orden dicen qué pasó antes y qué después.', 'pasos-del-proceso', 'Ordena lo que se hizo para limpiar la quebrada. El primer paso está en su puesto.',
      { doc: RIO, que: 'el orden', de: 'Cómo volvió la quebrada', fija: 1, ini: [0, 2, 1], tiras: ['Los jóvenes sacaron llantas y plásticos.', 'La junta consiguió canecas.', 'La alcaldía construyó un tubo.'], mira: ['', 'Va «luego».', 'Va «finalmente».'], bien: 'Primero, luego y finalmente.' },
      'El párrafo 2 lo ordena: primero los jóvenes, luego las canecas y finalmente el tubo.',
      ['Busca «primero», «luego» y «finalmente».', 'El tubo es lo último.'], 'Jóvenes, canecas, tubo.'],
    ['La intrusa', 'En una pregunta EXCEPTO, cada opción busca su párrafo.', 'sella-parrafo', '«Según el texto, hoy la quebrada tiene todo esto, **EXCEPTO**:» Ata cada opción.',
      { doc: RIO, ...T(['Peces pequeños', 2, 'Busca lo que hay hoy.'], ['Niños que juegan en la orilla', 2, 'Busca «Además».'], ['Un puente nuevo para cruzarla', 4, '¿Algún párrafo habla de un puente?']),
        luz: [[3, 'hay peces pequeños'], [3, 'los niños vuelven a jugar']], bien: 'El puente no aparece en ningún párrafo.' },
      'Los peces y los niños están en el párrafo 3. Ningún párrafo habla de un puente: esa es la respuesta.',
      ['Lleva cada opción al párrafo donde debería estar.', 'Busca la palabra «puente» en los cuatro párrafos.'], 'El puente no está en el texto.']],
    'Primero los jóvenes, luego las canecas y finalmente el tubo; el puente no aparece en el texto.', 'Los conectores ordenan y el mapa dice dónde buscar.');
}
