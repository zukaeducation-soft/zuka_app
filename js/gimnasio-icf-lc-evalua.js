// Gimnasio de Lectura Crítica del Preicfes, mundo evalua, con los juegos lc- (spec 2026-12-05-lectura-creativa).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-en-inferencia.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  const CANASTA = { forma: 'discurso', titulo: 'La canasta de los celulares',
    ficha: { orador: 'Marta Lucía Gil, rectora', ocasion: 'Izada de bandera', lugar: 'Patio central' },
    partes: [
      'Buenos días. Desde el lunes, cada curso dejará los celulares en una canasta al entrar al salón y los recogerá al salir.',
      'Lo decidimos porque en el último mes los profesores contaron más de trescientas interrupciones por mensajes y videos.',
      { acot: true, t: '(Murmullos)' },
      'Ya sé que muchos usan el celular para buscar palabras o hacer cuentas. Por eso cada salón tendrá un diccionario y una calculadora.',
      'No sé si esto va a subir las notas; eso lo veremos en el segundo período. Lo que sí espero es que vuelvan a mirarse cuando hablan.',
      'Gracias.',
    ] };

  reto('evalua-1', ['icf-lc-evalua-1'], 2, 'La canasta de los celulares', 'Supuesto, límite e intención',
    'La rectora anunció en la izada de bandera una medida que no gustó a todos. Antes de opinar en el consejo estudiantil, hay que leer qué supone, qué admite y qué busca.', [
      ['Lo que supone', 'Un supuesto no está escrito: es lo que la rectora necesita que sea cierto para que su medida funcione.', 'lc-detective', 'Marca la pista y elige lo que la rectora supone.',
        { doc: CANASTA, pistas: ['más de trescientas interrupciones por mensajes y videos'],
          conclusiones: ['Que sin el celular a la mano habrá menos interrupciones en clase.', 'Que el celular es la causa de las malas notas.', 'Que los estudiantes no deben tener celular en la casa.'], answer: 0,
          porque: { 1: 'Ella misma dice que no sabe si las notas van a subir.', 2: 'La medida es solo para el salón.' } },
        'Si las interrupciones vienen de los mensajes, guardar el celular debería reducirlas: eso da por hecho y no lo dice.',
        ['Busca la razón que da la rectora y pregúntate qué tendría que pasar para que la canasta la resolviera.', 'Descarta lo que ella misma niega o lo que va más allá del salón.'], 'Supone que lejos del celular se interrumpe menos.'],
      ['Lo que admite', 'Un discurso honesto reconoce lo que todavía no sabe.', 'lc-evidencia', 'Toca la frase en que la rectora reconoce lo que no sabe.',
        { doc: CANASTA, afirmacion: 'La rectora no promete más de lo que sabe.', prueban: ['No sé si esto va a subir las notas'] },
        'Dice que no sabe si las notas van a subir y que eso se verá en el segundo período: reconoce el límite de su medida.',
        ['Busca la parte donde habla de las notas.', 'La frase empieza con una negación en primera persona.'], 'No sabe si subirán las notas.'],
      ['Lo que busca', 'La intención se nota en lo que el orador espera lograr, no solo en lo que anuncia.', 'lc-titular', 'Arma con dos fichas lo que anuncia la rectora y lo que espera lograr.',
        { doc: CANASTA, rotulo: 'El anuncio y su intención', casillas: ['Qué anuncia', 'Qué espera lograr'], answer: ['los celulares irán a una canasta', 'que vuelvan a mirarse al hablar'], extra: ['que las notas suban ya', 'que compren diccionarios'] },
        'Anuncia la canasta y, aunque habla de interrupciones, termina diciendo lo que espera: que los estudiantes vuelvan a mirarse cuando hablan.',
        ['Lee la primera y la última parte del discurso.', 'Recuerda que de las notas dijo que no sabía.'], 'Una canasta para volver a mirarse.'],
    ], 'Supone que el celular interrumpe, admite que no sabe si subirán las notas y busca que vuelvan a mirarse.',
    'Evaluar un discurso es leer lo que da por hecho, lo que reconoce que no sabe y lo que de verdad quiere lograr.');

  const CREMA = { forma: 'web', titulo: 'Crema Juventud Total',
    ficha: { url: 'www.pielperfecta.co/crema', sitio: 'Piel Perfecta', nav: ['Inicio', 'Tienda', 'Opiniones'] },
    partes: [
      { tipo: 'destacado', t: 'Adiós al acné en siete días, garantizado por la ciencia.' },
      { tipo: 'texto', t: 'En una prueba con quince voluntarios, ocho dijeron que su piel se veía mejor después de dos semanas. No hubo un grupo que usara otra crema para comparar.' },
      { tipo: 'comentario', t: '«Mi prima la usa y está feliz», escribe Juliana.' },
      { tipo: 'lateral', t: 'Precio especial solo hoy. Opiniones elegidas por Piel Perfecta.' },
    ] };

  reto('evalua-2', ['icf-lc-evalua-2', 'icf-lc-evalua-3'], 3, 'Crema Juventud Total', 'Medir, comparar y mirar quién habla',
    'A tu hermana le apareció en el celular un anuncio de una crema contra el acné y quiere comprarla. Revisa con ella si la página sostiene lo que promete.', [
      ['¿Alcanza la prueba?', 'Compara lo que promete el titular con lo que de verdad se midió.', 'lc-evidencia', 'Toca las frases que muestran que la prueba no respalda el titular.',
        { doc: CREMA, afirmacion: 'La prueba que cita la página no respalda lo que promete el titular.', prueban: ['ocho dijeron que su piel se veía mejor', 'No hubo un grupo'] },
        'Ocho personas que dicen verse mejor en dos semanas, sin nadie con quien comparar, no prueban que el acné desaparezca en siete días.',
        ['Busca el texto que cuenta cómo se hizo la prueba.', 'Son dos frases: una dice qué se encontró y la otra qué faltó para comparar.'], 'Pocos, a las dos semanas y sin comparar.'],
      ['¿Qué la haría creíble?', 'Supón cierto cada dato: ¿creerías más o menos en la crema?', 'lc-balanza', 'Suelta cada dato donde va según lo que le hace a la promesa.',
        { doc: CREMA, tesis: 'La crema quita el acné.',
          datos: [{ t: 'En un ensayo con trescientas personas, quienes usaron la crema tuvieron menos acné que quienes usaron una igual sin el ingrediente activo.', efecto: 'fortalece' }, { t: 'Los voluntarios de la prueba estaban tomando, además, un tratamiento del dermatólogo.', efecto: 'debilita' }, { t: 'El frasco es de vidrio reciclado.', efecto: 'neutro' }] },
        'Un ensayo grande que compara con una crema sin ingrediente la respaldaría; otro tratamiento al mismo tiempo da otra causa; el frasco no pesa.',
        ['Piensa en qué falta para saber si fue la crema y no otra cosa.', 'Un dato que muestra otra causa posible debilita; uno sobre el envase no dice nada del acné.'], 'Comparar fortalece; otra causa debilita.'],
      ['¿Quién habla?', 'Quien vende puede decir cosas ciertas, pero sus datos se revisan con más cuidado.', 'lc-detective', 'Marca las pistas y elige la conclusión justa sobre la página.',
        { doc: CREMA, pistas: ['Opiniones elegidas por Piel Perfecta', 'Precio especial solo hoy'],
          conclusiones: ['Quien escribe vende la crema y te apura a comprar: conviene revisar sus datos con más cuidado.', 'La crema es peligrosa para la piel.', 'Juliana trabaja en Piel Perfecta.'], answer: 0,
          porque: { 1: 'Nada en la página habla de daños.', 2: 'No se sabe quién es Juliana; solo que su opinión fue elegida.' } },
        'Las opiniones las escogió la empresa y el «solo hoy» busca que compres sin pensar: eso no prueba que mienta, pero pide revisar mejor.',
        ['Busca el recuadro lateral de la página.', 'Desconfía de las conclusiones que afirman algo que la página no dice.'], 'Interés y prisa: revisa dos veces.'],
    ], 'La prueba no alcanza, un ensayo con comparación la haría creíble y quien vende escogió las opiniones.',
    'Un enunciado es válido si lo que lo respalda alcanza para decir eso; quien vende tiene un interés que obliga a revisar.');
}
