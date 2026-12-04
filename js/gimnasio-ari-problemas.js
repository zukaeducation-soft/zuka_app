// Gimnasio de Aritmética · mundo «Problemas del Día a Día» (spec 2026-12-03-aritmetica-revision): dos retos de Fuerza y dos
// de Élite que cruzan lecciones. Datos propios, distintos de los de las lecciones, la evaluación y la explicación.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-a-${id}`, after, level, title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });

  reto('problemas-1', ['ari-problemas-1', 'ari-problemas-2'], 2, 'La cosecha del sábado', 'Nivelar y repartir por horas',
    'En una finca cafetera, cuatro recolectores juntan canastos y después tres de ellos cobran por las horas que trabajaron.', [
      ['El nivel parejo', 'Pasa canastos de las torres altas a las bajas hasta que todas queden iguales.', 'pb-nivela',
        'Los recolectores llenaron **5, 9, 4 y 6** canastos. Sube o baja la línea hasta el nivel en que todas las torres quedan **iguales**.', { h: [5, 9, 4, 6], cosa: 'canastos' },
        '$5 + 9 + 4 + 6 = 24$ y $24 \\div 4 = 6$: ese nivel parejo es el promedio.',
        ['Lo que les sobra a las torres altas debe llenar justo lo que les falta a las bajas.', 'Suma todos los canastos y repártelos en cuatro torres iguales.'], 'promedio = 24 ÷ 4 = 6'],
      ['El pago por horas', 'Cada hora vale lo mismo: primero el valor de una hora.', 'pb-horas-cosecha',
        'Tres de ellos trabajaron **4, 5 y 6** horas y el patrón paga **300 000** según las horas. Arrastra cuánto vale una hora y el pago de cada uno.', {
          horas: [4, 5, 6], nombres: ['Lucía', 'Germán', 'Dora'], total: '300 000', metas: ['20 000', '80 000', '100 000', '120 000'], fichas: ['20 000', '80 000', '100 000', '120 000', '15 000', '60 000', '150 000'],
          mira: ['Reparte el pago entre todas las horas trabajadas: 4 + 5 + 6.', 'Lucía trabajó 4 horas: multiplica por lo que vale una hora.', 'Germán trabajó 5 horas: multiplica por lo que vale una hora.', 'Dora trabajó 6 horas: multiplica por lo que vale una hora.'],
          trampas: { '0:15 000': '15 son las horas, no la plata de una hora.', '1:100 000': 'Ese sería un reparto por igual: Lucía trabajó menos horas.', '3:100 000': 'Ese sería un reparto por igual: Dora trabajó más horas.' }, ok: 'Quien trabajó más horas cobra más: 80 000, 100 000 y 120 000.' },
        'Son $4 + 5 + 6 = 15$ horas: $300\\,000 \\div 15 = 20\\,000$ por hora. Lucía $80\\,000$, Germán $100\\,000$ y Dora $120\\,000$.',
        ['Primero averigua cuánto se paga por una sola hora.', 'Divide el pago entre el total de horas y multiplica por las horas de cada uno.'], '300 000 ÷ 15 = 20 000 por hora']],
    'En promedio, 6 canastos por recolector; los pagos son 80 000, 100 000 y 120 000.', 'El promedio nivela lo que hay; el reparto por horas da más a quien trabajó más.');

  reto('problemas-2', ['ari-problemas-2', 'ari-problemas-3'], 2, 'El negocio de las arepas', 'Del pedazo al total y el préstamo',
    'Dos socias venden arepas, se reparten la ganancia y después piden un préstamo para comprar otra plancha.', [
      ['La ganancia del mes', 'Si sabes cuánto valen las partes de una socia, sabes cuánto vale una parte.', 'pb-total-desde-parte',
        'Rocío y Marta reparten la ganancia en la razón **2 : 3**. A Rocío le tocaron **40 000**. Mueve la perilla hasta el **total** repartido.', { r: [2, 3], quien: 'Rocío', parte: 40, max: 150, paso: 5 },
        'Las 2 partes de Rocío son 40 000: una parte vale $20\\,000$. El total son $5$ partes: $5 \\cdot 20\\,000 = 100\\,000$.',
        ['Las partes de Rocío te dicen cuánto vale una sola parte.', 'Divide 40 000 entre 2 y multiplica por todas las partes, 2 + 3.'], 'una parte = 20 000; total = 5 · 20 000'],
      ['El préstamo de la plancha', 'Con interés simple, todos los meses se paga el mismo escalón.', 'pb-escalera-interes',
        'Para la plancha piden **800 000** al **1 %** mensual de interés simple. Sube el primer escalón hasta el interés de **un mes**.', { C: 800, r: 1, meses: 6 },
        'El 1 % es 1 de cada 100: $800\\,000 \\cdot 0.01 = 8\\,000$ cada mes; en 6 meses, $48\\,000$.',
        ['Saca el 1 % de la deuda: parte 800 000 en 100 partes iguales.', 'Una de esas cien partes es el escalón de cada mes.'], '800 000 · 0.01 = 8 000 por mes']],
    'Se repartieron 100 000, y el préstamo cuesta 8 000 cada mes.', 'Desde una parte se halla el total; el interés simple sube por escalones iguales.');

  reto('problemas-3', ['ari-problemas-1', 'ari-problemas-4'], 3, 'Notas y ahorros', 'Pesar cada nota y dibujar con barras',
    'Celia calcula su nota del período y después cuenta con su hermano cuánto ahorraron para un regalo.', [
      ['La nota que pesa', 'Cada nota se multiplica por su peso en decimal antes de sumar.', 'pb-ponderado',
        'Las tareas valen **20 %**, el quiz **30 %** y el examen final **50 %**. Celia sacó **5.0**, **3.0** y **4.0**. Arrastra lo que aporta cada nota y la nota del período.', {
          items: [['tareas', 20, '5.0'], ['quiz', 30, '3.0'], ['examen final', 50, '4.0']], metas: ['1', '0.9', '2', '3.9'], fichas: ['1', '0.9', '2', '3.9', '4', '9', '0.09'],
          mira: ['Multiplica la nota de las tareas por su peso en decimal: 20 % es 0.20.', 'El quiz pesa 30 %: multiplica su nota por 0.30.', 'El examen final pesa la mitad: multiplica su nota por 0.50.', 'Suma los tres aportes: esa es la nota del período.'],
          trampas: { '3:4': 'Ese es el promedio simple de las tres notas: aquí cada una pesa distinto.', '1:9': 'Multiplicaste por 3 en vez de por 0.30: el porcentaje se pasa a decimal.', '1:0.09': 'Revisa el decimal: 3.0 por 0.30 da 0.9.' }, ok: 'La nota del período es 3.9: el quiz bajo pesa menos que el examen.' },
        '$5.0 \\cdot 0.20 = 1$, $3.0 \\cdot 0.30 = 0.9$ y $4.0 \\cdot 0.50 = 2$. Juntos: $1 + 0.9 + 2 = 3.9$.',
        ['El porcentaje dice cuánto pesa cada nota: pásalo a decimal.', 'Multiplica cada nota por su peso y suma los tres resultados.'], 'nota = 1 + 0.9 + 2 = 3.9'],
      ['Los ahorros del regalo', 'Dibuja dos barras: la de Celia es la de Rubén más un pedazo.', 'pb-barras-mas',
        'Rubén y Celia ahorraron **70 000** entre los dos; Celia tiene **20 000** más. Estira la barra de Rubén hasta lo que tiene, en miles.', { total: 70, mas: 20, a: 'Rubén', b: 'Celia', max: 70, paso: 5 },
        'Sin los 20 000 de más quedan dos barras iguales: $70 - 20 = 50$ y $50 \\div 2 = 25$. Rubén tiene 25 000 y Celia 45 000.',
        ['Quita primero lo que Celia tiene de más.', 'Lo que queda, 70 − 20, se reparte en dos barras iguales.'], '(70 − 20) ÷ 2 = 25']],
    'Celia sacó 3.9 en el período; Rubén tiene 25 000 y Celia 45 000.', 'El ponderado multiplica por los pesos; las barras convierten «tanto más» en partes iguales.');

  reto('problemas-4', ['ari-problemas-3', 'ari-problemas-4'], 3, 'Préstamo para la tienda', 'Tasa en meses y un plan por pasos',
    'Don Álvaro pide un préstamo a nueve meses para surtir la tienda con gaseosas y quiere saber si la venta le deja ganancia.', [
      ['El interés de nueve meses', 'La tasa es de un año: repártela en 12 meses.', 'pb-ano-en-meses',
        'El préstamo es de **600 000** al **12 %** anual de interés simple y se paga en **9 meses**. Mueve la perilla hasta el interés de esos 9 meses.', { C: 600, r: 12, meses: 9, max: 90, paso: 3 },
        'Al mes es $12 \\div 12 = 1\\,\\%$: $600\\,000 \\cdot 0.01 = 6\\,000$. En 9 meses, $9 \\cdot 6\\,000 = 54\\,000$.',
        ['La tasa es de un año entero y el préstamo dura menos.', 'Halla el interés de un mes y multiplícalo por 9.'], '600 000 · 0.01 · 9 = 54 000'],
      ['El plan de la venta', 'Antes de calcular, sigue el plan: cuántas, cuánto entra, cuánto costó y la diferencia.', 'pb-plan-tienda',
        'Compra **5** cajas de **12** gaseosas a **18 000** la caja y vende cada gaseosa a **2 000**. Arrastra el resultado de cada paso.', {
          cajas: 5, por: 12, costo: 18000, precio: 2000, et: ['gaseosas compradas', 'plata de la venta', 'costo de las cajas', 'ganancia'],
          metas: ['60', '120 000', '90 000', '30 000'], fichas: ['60', '120 000', '90 000', '30 000', '17', '24 000', '210 000'],
          mira: ['¿Cuántas gaseosas hay en 5 cajas de 12?', 'Cada gaseosa se vende a 2 000: multiplica por todas.', 'Cada caja costó 18 000: multiplica por las cajas.', 'La ganancia es lo que entra menos lo que costó.'],
          trampas: { '0:17': '5 + 12 junta cajas y gaseosas: son 5 grupos de 12.', '1:24 000': 'Esa es la venta de una sola caja.', '3:210 000': 'Sumaste venta y costo: la ganancia es la diferencia.' }, ok: 'La venta deja 30 000: 120 000 menos 90 000.' },
        'Gaseosas: $5 \\cdot 12 = 60$. Venta: $60 \\cdot 2\\,000 = 120\\,000$. Costo: $5 \\cdot 18\\,000 = 90\\,000$. Ganancia: $120\\,000 - 90\\,000 = 30\\,000$.',
        ['La ganancia es lo que entra menos lo que se pagó.', 'Calcula por separado la venta de las 60 gaseosas y el costo de las 5 cajas.'], 'ganancia = 120 000 − 90 000']],
    'El préstamo cuesta 54 000 en intereses y cada surtido de gaseosas deja 30 000.', 'Tasa y tiempo en la misma unidad; un plan por pasos evita sumar lo que se resta.');
}
