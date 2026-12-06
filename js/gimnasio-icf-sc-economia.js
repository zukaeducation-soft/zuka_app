// Gimnasio de Sociales del Preicfes, mundo economia, con los juegos sc- (spec 2026-12-06-sociales-mapas).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-lc-comparar.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  reto('econo-1', ['icf-sc-economia-1'], 2, 'La feria del mango', 'Curvas, poder e impuestos',
    'En un pueblo del Tolima se celebra la feria del mango. En una semana pasan muchas cosas: llegan turistas, llueve, unos venden juntos y el alcalde quiere cobrar. Explícalas una por una.', [
      ['Llegan los turistas', 'Primero decide quién cambió: los que compran o los que venden.', 'sc-mercado', 'Empieza la feria y llegan miles de turistas con ganas de mango biche. Corre la curva que cambió.',
        { modo: 'corre', bien: 'mango en la feria', hecho: 'Llegan miles de turistas que quieren comprar mango; las cosechas son las mismas de siempre.', curva: 'demanda', dir: 1 },
        'Hay más gente queriendo comprar a cada precio: la demanda se corre a la derecha, el precio sube y se vende más.',
        ['Los árboles dan lo mismo que antes: ¿quién cambió entonces?', 'Más compradores a cada precio corren su curva hacia donde la cantidad es mayor.'], 'Más compradores: la demanda a la derecha.'],
      ['La lluvia', 'Cuando cambia una curva, el punto de cruce se mueve: búscalo de nuevo.', 'sc-mercado', 'Pasada la feria, un aguacero tumba la flor de los árboles y la siguiente cosecha es pequeña. Marca el nuevo equilibrio.',
        { modo: 'lee', bien: 'mango en el pueblo', hecho: 'La lluvia tumbó la flor: habrá mucho menos mango para vender.', curva: 'oferta', dir: -1 },
        'Con menos mango a la venta, la oferta se corre a la izquierda: el nuevo cruce queda más arriba (precio más alto) y más a la izquierda (menos cantidad).',
        ['Corre mentalmente la curva de quienes venden y busca dónde se cruza ahora con la otra.', 'El punto nuevo queda sobre las dos curvas: ni más ni menos.'], 'Menos oferta: precio arriba, cantidad abajo.'],
      ['Quién manda en la plaza', 'Cuenta cuántos venden y si compiten o se ponen de acuerdo.', 'sc-puerta', 'Lleva cada situación de la feria a la clase de mercado que muestra.',
        { puertas: [{ t: 'Competencia', sub: 'muchos venden' }, { t: 'Monopolio', sub: 'uno solo vende' }, { t: 'Cartel', sub: 'pocos se ponen de acuerdo' }],
          casos: [
            { nombre: 'La plaza', t: 'Treinta puestos venden mango y cada uno rebaja para atraer gente.', p: 0, persona: { ropa: 't', pelo: 'largo', cara: 'feliz' } },
            { nombre: 'Los mayoristas', t: 'Los tres que compran casi todo el mango pactan pagar poco a los campesinos.', p: 2, persona: { ropa: 'p', pelo: 'canas', gafas: true } },
            { nombre: 'El parqueadero', t: 'Una sola empresa tiene el permiso para cobrar el parqueo de la feria.', p: 1, persona: { ropa: 'a', pelo: 'corto' } }] },
        'Muchos que rebajan compiten; uno solo con permiso exclusivo es un monopolio; pocos que pactan precios forman un cartel, que en Colombia es ilegal.',
        ['Fíjate en cuántos son y si alguno puede fijar el precio a su gusto.', 'Pactar a escondidas no es lo mismo que ser el único.'], 'Competencia, cartel y monopolio.'],
      ['El cobro del alcalde', 'Un cobro igual para todos pesa distinto según cuánto gana cada uno.', 'sc-actores', 'El alcalde propone cobrar 20.000 pesos diarios por puesto para pagar la limpieza de la plaza. ¿Qué haría cada uno?',
        { modo: 'acepta', lugar: 'calle', tres: true, propuesta: 'Cobrar a cada puesto 20.000 pesos por día de feria para pagar la limpieza de la plaza.',
          actores: [{ nombre: 'Vecina de la plaza', rol: 'sufre la basura', persona: { ropa: 'l', pelo: 'largo' } },
            { nombre: 'Vendedora pequeña', rol: 'vende 30 mangos al día', persona: { ropa: 't', pelo: 'canas', piel: 1 } },
            { nombre: 'Comerciante grande', rol: 'tiene tres puestos', persona: { ropa: 'p', pelo: 'corto' } }],
          acepta: ['si', 'condicion', 'si'] },
        'La vecina gana una plaza limpia; para el comerciante grande el cobro es poco frente a sus ventas; la vendedora pequeña aceptaría solo si el cobro fuera según lo que vende.',
        ['Compara cuánto son 20.000 pesos para quien vende poco y para quien vende mucho.', 'Una postura con condición pide cambiar algo de la propuesta.'], 'Un cobro igual es regresivo.'],
    ],
    'Más turistas: demanda a la derecha. Menos cosecha: precio arriba y cantidad abajo. Treinta puestos compiten; tres que pactan forman un cartel. El cobro igual pesa más sobre quien vende poco.', 'Primero quién cambió, después qué curva y hacia dónde, y al final quién paga.');

  reto('econo-2', ['icf-sc-economia-2', 'icf-sc-economia-3'], 3, 'La fábrica que llegó', 'Cadena global, empleo y efectos',
    'Una fábrica de zapatos de una empresa extranjera abre en un municipio de Risaralda. Sigue su historia: de dónde vienen sus partes, a quién emplea, qué pasa con los precios y qué ocurre cuando se va.', [
      ['Un zapato con pasaporte', 'Una cadena global reparte el trabajo entre países.', 'sc-ubica', 'Suelta cada parte de la cadena en su país. Una ficha no es un país.',
        { base: 'mundo', fichas: [{ t: 'Casa matriz de la marca', a: 'KOR' }, { t: 'Cuero curtido', a: 'ARG' }, { t: 'Máquinas de coser', a: 'ITA' }, { t: 'Compradores de los zapatos', a: 'MEX' }],
          extra: [{ t: 'El logo de la marca' }] },
        'La marca está en Corea del Sur, el cuero llega de Argentina, las máquinas de Italia y los zapatos se venden en México: Colombia pone el trabajo de coser.',
        ['Hay un país de Asia, uno de Europa y dos de América.', 'Un logo no está en ningún lugar del mapa.'], 'Cada país pone una parte.'],
      ['Quién trabaja', 'Ocupado es quien trabaja; desocupado, quien busca y no encuentra.', 'sc-puerta', 'La encuesta de empleo pasa por el municipio un año después. ¿Cómo cuenta a cada persona?',
        { puertas: [{ t: 'Ocupada', sub: 'trabaja' }, { t: 'Desocupada', sub: 'busca y no encuentra' }, { t: 'Fuera de la fuerza laboral', sub: 'ni trabaja ni busca' }],
          casos: [
            { nombre: 'Marlon', t: 'Cose suelas en la fábrica con contrato.', p: 0, persona: { ropa: 'a', pelo: 'corto' } },
            { nombre: 'Doña Gloria', t: 'Vende almuerzos a los obreros en la puerta, sin contrato.', p: 0, persona: { ropa: 't', pelo: 'canas' } },
            { nombre: 'Jhon', t: 'Lleva cuatro meses pidiendo puesto en la fábrica y no lo llaman.', p: 1, persona: { ropa: 'l', pelo: 'corto', cara: 'triste', piel: 2 } },
            { nombre: 'Laura', t: 'Está en grado once y no busca empleo.', p: 2, persona: { ropa: 'c', pelo: 'largo', gafas: true } }] },
        'Con o sin contrato, quien trabaja está ocupado; quien busca sin encontrar está desocupado; quien estudia y no busca no entra en la cuenta.',
        ['Pregunta primero si trabaja, aunque no tenga contrato.', 'Si no trabaja, mira si está buscando.'], 'Informal también es ocupado.'],
      ['Precios y desempleo', 'Una gráfica dice cuánto, no por qué.', 'sc-grafica', 'Lo que pasó en el municipio después de la fábrica. Pon cada afirmación en su bandeja.',
        { tipo: 'lineas', titulo: 'Desempleo y alza de arriendos en el municipio (%)', unidad: '%', etiquetas: ['Año 0', 'Año 1', 'Año 2', 'Año 3'],
          series: [{ nombre: 'Desempleo', valores: [15, 11, 9, 9] }, { nombre: 'Alza de arriendos', valores: [4, 9, 12, 7] }], fuente: 'datos de práctica',
          afirmaciones: [{ t: 'El desempleo bajó después de que llegó la fábrica.', v: 'apoya' },
            { t: 'En el año 3 los arriendos bajaron de precio.', v: 'contradice' },
            { t: 'La fábrica fue la única causa de la baja del desempleo.', v: 'nodice' },
            { t: 'En el año 2 los arriendos subieron más que en cualquier otro año.', v: 'apoya' }] },
        'El desempleo bajó de 15 a 9 %. Que el alza de arriendos baje a 7 % no es que los arriendos bajen: siguen subiendo, más despacio. Y la gráfica no prueba causas.',
        ['Una línea de alzas que baja sigue siendo alza: solo sube menos.', 'Busca si la gráfica dice algo sobre causas.'], 'Cuánto, no por qué.'],
      ['Cuando la fábrica se va', 'Une solo lo que provoca lo otro.', 'sc-red', 'Cinco años después, la empresa cierra y se lleva la fábrica a un país con salarios más bajos. Arma la red.',
        { problema: 'La fábrica se va del municipio', dimensiones: ['Económica', 'Social', 'Política', 'Ambiental'],
          efectos: [
            { t: 'Cuatrocientas personas pierden su empleo', d: 0 },
            { t: 'Las familias recortan gastos y cierran tiendas vecinas', d: 0 },
            { t: 'Jóvenes se van a buscar trabajo a otras ciudades', d: 1 },
            { t: 'El concejo discute cómo atraer otra empresa', d: 2 },
            { t: 'Queda un lote con residuos de pegantes por limpiar', d: 3 }],
          aristas: [[0, 1], [0, 2]] },
        'Del cierre sale el desempleo; de él, menos compras en el barrio y jóvenes que migran. El debate del concejo es la respuesta política y los residuos, el rastro ambiental.',
        ['Empieza por el efecto más directo del cierre y mira qué provoca.', 'No todo efecto causa otro: algunos solo ocurren al mismo tiempo.'], 'Un cierre se contagia.'],
    ],
    'La fábrica unía cinco países; dio empleo formal e informal, bajó el desempleo y subió los arriendos; al irse dejó desempleo, migración y un lote por limpiar.', 'Una empresa global trae y se lleva: mira la cadena, el empleo y los efectos.');
}
