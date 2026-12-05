// Gimnasio de Ciencias del Preicfes, mundo celula, con los juegos del mundo (spec 2026-12-04-ciencias-ejercicios).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-12.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  reto('cel-1', ['icf-cn-celula-1'], 2, 'El suero del laboratorio', 'Primero la concentración, después hacia dónde va el agua',
    'En el laboratorio del colegio preparan suero para observar glóbulos rojos al microscopio. Con ese suero y otros dos vasos ponen a prueba unas tajadas de zanahoria y, al final, revisan qué les pasa a las células cuando alguien se equivoca de líquido.', [
      ['Prepara el suero', 'Lo que tiene que coincidir es la proporción de sal, no los gramos.', 'celula-suero-globulo',
        'Dentro de un glóbulo rojo de sangre de res hay el equivalente a **0.9 g** de sal por cada **100 mL**. Para la práctica preparas suero con **500 mL** de agua destilada. Echa la sal justa para que los glóbulos ni se hinchen ni se arruguen.',
        { dentro: 0.9, vol: 500, max: 6 },
        'El suero debe tener la misma concentración que el interior del glóbulo. En 500 mL caben 5 veces 100 mL: $0.9 \\times 5 = 4.5$ g de sal. Así entra tanta agua como sale.',
        ['Piensa cuántas veces caben 100 mL en el agua del suero y multiplica la sal de esos 100 mL.', 'Con menos sal el glóbulo se hincha; con más, se arruga: busca el punto en que la concentración es igual.'], '0.9 × 5 = 4.5 g'],
      ['Las tajadas de zanahoria', 'Compara la sal de cada vaso con la del interior de la zanahoria.', 'celula-pepino-vasos',
        'El interior de las tajadas de zanahoria equivale a **0.9 %** de sal, igual que el suero que preparaste. Pones una tajada en un vaso con **2.5 %** de sal, otra en agua destilada (**0 %**) y otra en tu suero (**0.9 %**). Marca en cada vaso si el agua entra a la tajada, sale de ella o entra tanta como sale.',
        { dentro: 0.9, vasos: [2.5, 0, 0.9], cambio: [-5, 6, 0] },
        'El agua va hacia donde hay más sal disuelta. Con 2.5 % afuera sale de la tajada y pierde masa; en agua destilada entra y gana masa; en el suero, con la misma concentración que adentro, entra tanta como sale y la masa no cambia.',
        ['Para cada vaso decide dónde hay más sal disuelta, adentro de la tajada o afuera.', 'El vaso con tu suero tiene la misma concentración que la zanahoria: ningún lado gana agua.'], '2.5 %: sale · 0 %: entra · 0.9 %: igual'],
      ['Si alguien se equivoca de líquido', 'Primero hacia dónde va el agua; después, si la célula tiene pared.', 'celula-gota-pared',
        'Un compañero no usó tu suero. Arrastra la ficha hasta lo que le pasa a cada célula y suéltala.',
        { tiros: [
          { q: 'Echó los **glóbulos rojos** (0.9 % de sal adentro, sin pared) en un suero mal preparado con **3 %** de sal. ¿Qué les pasa?', cel: 'globulo', nom: 'Glóbulo rojo en suero de 3 %', medio: 'suero mal preparado: 3 % de sal', dentro: 0.9, fuera: 3 },
          { q: 'Echó una **célula de zanahoria** (con pared rígida) en **agua destilada**. ¿Qué le pasa?', cel: 'vegetal', nom: 'Célula de zanahoria en agua destilada', medio: 'agua destilada: sin sal', dentro: 0.9, fuera: 0 },
          { q: 'Echó los **glóbulos rojos** (0.9 % adentro) en **agua de la llave**, con apenas **0.05 %** de sal. ¿Qué les pasa?', cel: 'globulo', nom: 'Glóbulo rojo en agua de la llave', medio: 'agua de la llave: 0.05 % de sal', dentro: 0.9, fuera: 0.05 },
        ] },
        'Con 3 % afuera el agua sale del glóbulo y se arruga. En agua destilada el agua entra a la célula de zanahoria y su pared aguanta: se pone tiesa. En agua de la llave, casi sin sal, el agua entra al glóbulo, que no tiene pared, hasta que revienta.',
        ['Compara en cada caso la sal de adentro con la de afuera para saber si el agua entra o sale.', 'Si el agua entra, la diferencia entre hincharse y reventar la decide la pared.'], 'se arruga · se hincha · revienta']],
    'El suero lleva 4.5 g de sal en 500 mL; la zanahoria pierde agua en 2.5 %, gana en agua destilada y queda igual en el suero; y un líquido equivocado arruga o revienta los glóbulos.',
    'Una misma regla, el agua va hacia donde hay más sal disuelta, explica el suero, las tajadas y los accidentes; la pared solo decide si la célula aguanta.');

  reto('cel-2', ['icf-cn-celula-2', 'icf-cn-celula-3'], 3, 'Una letra de menos en la insulina', 'Del gen a la proteína y de la proteína al cuerpo',
    'Doña Rosa tiene una forma rara de diabetes: en el gen de la insulina de sus células del páncreas le falta una letra. Sigue la receta desde el ADN hasta el ARN, mira qué le hace a la proteína esa letra perdida y, como su páncreas no fabrica insulina que sirva, calcula la dosis que necesita.', [
      ['Copia el comienzo del gen', 'El ARN usa las parejas del ADN, con U en lugar de T.', 'celula-transcribe-arn',
        'La parte de la insulina que se estudia empieza con fenilalanina y valina. En el ADN, la hebra que se copia dice **AAACAC**. Arma su ARN mensajero letra por letra y mándalo al ribosoma.',
        { adn: 'AAACAC' },
        'A da U, C da G: AAACAC se copia UUUGUG. El ribosoma lo lee de tres en tres: UUU fenilalanina y GUG valina, justo como empieza esa parte de la insulina.',
        ['Copia cada base con su pareja; hay una letra del ADN que en el ARN cambia por otra.', 'Revisa la tabla al final: si el ribosoma no lee fenilalanina y valina, la copia tiene un error.'], 'AAACAC → UUUGUG'],
      ['La letra que falta', 'Lo que el ribosoma lee antes del corte no cambia; desde ahí, todos los tríos se corren.', 'celula-corre-marco',
        'Ese ARN sigue así: **UUUGUGAACCAACACCUG**, seis aminoácidos. En el gen de doña Rosa la mutación borra la primera letra de un codón, y en su proteína solo quedan intactos **exactamente los 2** primeros aminoácidos. Pon el corte donde ocurrió.',
        { arn: 'UUUGUGAACCAACACCUG', meta: 2 },
        'Los codones de antes del corte se leen igual; desde el codón cortado, los tríos se corren una letra y cambian. Para conservar fenilalanina y valina y nada más, el corte cae en el tercer codón, AAC: desde ahí la lectura queda ACC AAC ACC UG y la proteína ya no es la insulina.',
        ['Quitar una letra no daña lo que el ribosoma ya leyó: busca desde qué codón empiezan a quedar distintos los tríos.', 'Si el corte va muy a la derecha se salvan más aminoácidos de los que dice el problema.'], 'corte en el codón 3'],
      ['La dosis', 'Sin insulina propia, la glucosa no entra a las células: hay que ponérsela.', 'celula-insulina-dosis',
        'Como su insulina no sirve, la glucosa de doña Rosa está en **290 mg/dL**. A ella cada unidad de insulina le baja **50 mg/dL**, y su médica le pide quedar entre **80** y **130 mg/dL**. Aplica la dosis.',
        { g0: 290, baja: 50, lo: 80, hi: 130, max: 8 },
        'Tiene que bajar al menos $290 - 130 = 160$ y como mucho $290 - 80 = 210$. Con 4 unidades baja $50 \\times 4 = 200$ y queda en 90 mg/dL. Con 3 se queda en 140, alta; con 5 cae a 40, una hipoglucemia.',
        ['Calcula cuánto tiene que bajar como mínimo y como máximo para caer en la franja.', 'Cada unidad baja lo mismo: prueba cuántas veces cabe esa bajada sin pasarte del límite de abajo.'], '290 − 50 × 4 = 90']],
    'El gen se copia UUUGUG…; la letra perdida en el tercer codón corre la lectura y deja la proteína irreconocible; con 4 unidades de insulina la glucosa queda en 90 mg/dL.',
    'Una letra de menos en el ADN corre todos los tríos que siguen, la proteína deja de funcionar y el cuerpo pierde un sistema de control que hay que reemplazar desde afuera.');
}
