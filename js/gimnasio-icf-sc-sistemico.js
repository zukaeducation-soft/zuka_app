// Gimnasio de Sociales del Preicfes, mundo «Problemas Complejos», con los juegos sc- (spec 2026-12-06-sociales-mapas).
// Cada reto conserva el id, el nivel y las lecciones del viejo (js/gimnasio-icf-5.js) y lo reemplaza.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  reto('sist-1', ['icf-sc-sistemico-1'], 2, 'Menos peces en Puerto Lindo', 'Detonante, fondo y cadena',
    'En un puerto del Pacífico los pescadores traen cada vez menos pescado. Arma la cadena de causas, lee los datos sin confundir juntas con por y encuentra el círculo.', [
      ['La cadena', 'Cada eslabón tiene que provocar el siguiente.', 'sc-causa', 'Arma la cadena: cada eslabón provoca el siguiente. El primero ya está y sobra una ficha.',
        { modo: 'cadena', fija: [0], cadena: ['Llegan barcos con redes de malla muy fina', 'Se pescan peces antes de que se reproduzcan', 'Cada año nacen menos peces', 'Los pescadores traen la mitad de lo de antes'],
          trampas: ['Ese año se pintó el muelle del puerto'] },
        'Las mallas finas atrapan peces jóvenes, que ya no se reproducen; nacen menos y la pesca cae. Pintar el muelle no causa nada.',
        ['Pregúntate qué pasa con un pez que se pesca antes de poner huevos.', 'Lo que solo pasó ese año no es eslabón.'], 'Una cadena une causas que se provocan una a otra.'],
      ['Los datos', 'Que dos cifras se muevan juntas no prueba que una cause la otra.', 'sc-grafica', 'Lee la gráfica y pon cada afirmación en su bandeja.',
        { tipo: 'lineas', titulo: 'Barcos con malla fina y kilos de pescado por faena', etiquetas: ['Año 1', 'Año 2', 'Año 3', 'Año 4'],
          series: [{ nombre: 'Barcos con malla fina', valores: [2, 5, 9, 12] }, { nombre: 'Kilos por faena', valores: [40, 32, 25, 20] }], fuente: 'datos de práctica',
          afirmaciones: [{ t: 'Mientras aumentaron los barcos con malla fina, bajaron los kilos por faena.', v: 'apoya' }, { t: 'Los barcos con malla fina son la única causa de la caída.', v: 'nodice' },
            { t: 'Los kilos por faena subieron con los años.', v: 'contradice' }] },
        'Una línea sube y la otra baja al mismo tiempo. Eso hace sospechar de las mallas, pero no descarta otras causas, como el calentamiento del agua.',
        ['Mira hacia dónde va cada línea.', 'La palabra «única» exige algo que la gráfica no muestra.'], 'Moverse juntas no es lo mismo que causar.'],
      ['El círculo', 'Una consecuencia puede volver a causar el problema.', 'sc-red', 'Pon cada hecho en su dimensión y traza las cuatro flechas. Una de ellas cierra un círculo.',
        { problema: 'Menos peces en Puerto Lindo', dimensiones: ['Económica', 'Social', 'Ambiental'],
          efectos: [{ t: 'Hay menos peces en la bahía', d: 2 }, { t: 'Los pescadores ganan menos', d: 0 }, { t: 'Pescan más horas y con redes más finas para compensar', d: 0 },
            { t: 'Los jóvenes se van del pueblo a buscar trabajo', d: 1 }],
          aristas: [[0, 1], [1, 2], [2, 0], [1, 3]] },
        'Menos peces, menos ingresos; para compensar se pesca más y con mallas finas, y eso deja todavía menos peces: un círculo vicioso. Además, los jóvenes se van.',
        ['Busca el efecto que empeora el primer problema.', 'Ganar menos tiene dos salidas: pescar más o irse.'], 'Romper el círculo exige actuar en más de un punto.'],
    ],
    'Las mallas finas iniciaron la cadena, los datos la apoyan sin probarla sola y la pesca intensiva cierra un círculo vicioso.', 'Cadena, datos y círculo: en ese orden se entiende un problema.');

  reto('sist-2', ['icf-sc-sistemico-2', 'icf-sc-sistemico-3'], 3, 'Motores y manglares', 'Efectos y dimensiones',
    'Puerto Lindo propone una veda de pesca. Evalúa quién la acepta, qué pasa con el precio del pescado y cómo se mide si funciona.', [
      ['Quién la acepta', 'Cada actor mira la medida desde su dimensión.', 'sc-actores', 'Marca si cada actor acepta, acepta con condiciones o rechaza la veda.',
        { modo: 'acepta', lugar: 'rio', propuesta: 'Veda de pesca de dos meses al año en la bahía, con un pago a cada pescador inscrito mientras dura.',
          actores: [{ nombre: 'Pescadores artesanales', rol: 'viven de lo que pescan cada día', persona: { ropa: 't', pelo: 'corto', piel: 2 } },
            { nombre: 'Dueños de barcos con malla fina', rol: 'ganan más pescando todo el año', persona: { ropa: 'p', gafas: true } },
            { nombre: 'Vendedoras de pescado', rol: 'aceptan si ellas también reciben el pago', persona: { ropa: 'l', pelo: 'largo', piel: 2 } },
            { nombre: 'Bióloga marina', rol: 'quiere que los peces alcancen a reproducirse', persona: { ropa: 'c', pelo: 'largo', piel: 1 } }],
          acepta: ['si', 'no', 'condicion', 'si'] },
        'Los pescadores tienen su pago y la bióloga, su tiempo de reproducción; las vendedoras piden algo que la propuesta no dice; los dueños de barcos pierden dos meses de ganancia.',
        ['Compara lo que necesita cada actor con lo que da la veda.', 'La propuesta paga a los pescadores inscritos: ¿y a quien vende?'], 'Una medida justa atiende a quienes más carga.'],
      ['El efecto en el mercado', 'Una intervención también mueve los precios.', 'sc-mercado', 'Durante la veda llega menos pescado al mercado del pueblo. Mueve el punto al nuevo equilibrio.',
        { modo: 'lee', bien: 'pescado en Puerto Lindo', hecho: 'Durante la veda llega mucho menos pescado al mercado del pueblo, aunque la gente quiere el mismo.', curva: 'oferta', dir: -1 },
        'Con menos pescado a cada precio, la oferta se corre a la izquierda: sube el precio y se vende menos. Es un efecto que la veda no buscaba y que pesa sobre las familias que compran.',
        ['La curva que se movió es la de quienes venden pescado.', 'Busca el nuevo cruce de las dos curvas.'], 'Toda medida tiene efectos fuera de lo que busca.'],
      ['Medir y corregir', 'Se decide antes qué se va a medir.', 'sc-camino', 'Ordena los pasos para saber si la veda funciona. Sobra uno.',
        { titulo: 'Cómo saber si la veda funciona', pasos: ['Contar los peces y los ingresos antes de la veda', 'Acordar la veda con los pescadores', 'Aplicarla dos meses en la bahía',
          'Volver a contar los peces y los ingresos', 'Ajustar la duración de la veda'], extra: ['Prohibir la pesca para siempre sin consultar a nadie'] },
        'Sin medir antes no hay con qué comparar; luego se acuerda, se aplica, se vuelve a medir y se ajusta. Prohibir para siempre sin consultar ignora a quienes viven del mar.',
        ['El primer paso es saber cómo estaba todo antes de la medida.', 'Ajustar es lo último: se hace con los datos nuevos.'], 'Medir antes y después permite corregir.'],
    ],
    'La veda la aceptan casi todos si se paga a quienes cargan con ella, sube el precio del pescado y se evalúa midiendo antes y después.', 'Actores, efectos y medición: así se evalúa una intervención.');
}
