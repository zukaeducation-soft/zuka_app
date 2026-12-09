// Clase con tutor de icf-sc-ciudadania-2 (niveles del Estado, autoridades y normas de cada nivel, altas cortes y organización electoral).
// Antes de cada explicación va una predicción con casos del barrio, el departamento y el país.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-ciudadania-2'] = {
    saludo: 'Hoy vas a saber a qué puerta tocar: quién gobierna tu municipio, tu departamento y el país, qué corte decide cada caso y quién te da la cédula.',
    salta: { repaso: [0, 1, 2, 3, 4, 5] },
    pasos: {
      0: q('Ipiales, Nariño y Colombia. ¿Cuál está dentro de cuál?', [
        no('Nariño está dentro de Ipiales', 'Piensa en cajas: ¿cuál es más grande, un departamento o un municipio?'),
        si('Ipiales dentro de Nariño, y Nariño dentro de Colombia'),
        no('Los tres son del mismo tamaño', 'Si fueran iguales, no habría que repetir los nombres. Uno es un país entero.'),
      ], 'Como cajas, una dentro de otra.'),
      2: q('El alcalde dura en su cargo cuatro años y luego hay elecciones. ¿Cómo se llama ese tiempo?', [
        no('Corporación', 'Una corporación es un grupo que decide junto. Aquí hablamos de un tiempo.'),
        si('Periodo'),
        no('Voto popular', 'El voto es cómo se escoge. ¿Cómo se llama lo que dura en el cargo?'),
      ], 'Cuatro palabras con ejemplo.'),
      4: q('¿Cuál es el nivel del Estado más cercano a la gente?', [
        no('La Nación', 'La Nación decide para todo el país, lejos de tu calle. ¿Y quién arregla el parque del barrio?'),
        si('El municipio'),
        no('El departamento', 'El departamento agrupa muchos municipios. Hay un nivel más pequeño.'),
      ], 'Tres niveles, cada uno con sus autoridades.'),
      6: {
        antes: [{ elige: 'El concejo de un municipio aprueba una norma. ¿Cómo se llama?', opciones: [
          no('Ley', 'Las leyes las hace el Congreso para todo el país. El concejo es del municipio.'),
          no('Ordenanza', 'Esa norma es de la asamblea del departamento. El concejo tiene la suya.'),
          si('Acuerdo'),
        ], bien: 'Cada nivel tiene quien gobierna y quien hace normas.' }],
        despues: [{ vamos: 6, otra: 'Piensa en una familia, un edificio y un conjunto residencial: cada uno tiene quien manda y su propio reglamento con nombre distinto. Así son Nación, departamento y municipio.' }],
      },
      7: { antes: [{ solo: 'cero', di: 'Tres parejas: Congreso y ley, asamblea y ordenanza, concejo y acuerdo. Repítelas antes de responder.' }] },
      8: q('Una alcaldesa vive y trabaja en Tunja, que es capital de Boyacá. ¿De qué nivel es?', [
        no('Departamental, porque Tunja es capital', 'Ser capital no cambia lo que ella manda. ¿Dirige todo Boyacá o solo Tunja?'),
        si('Municipal'),
        no('Nacional, porque es una autoridad', 'Nacional es para todo el país. ¿Hasta dónde llega lo que decide?'),
      ], 'El truco es el territorio.'),
      10: q('Un juez resuelve un pleito entre dos personas. ¿Qué dicta?', [
        no('Una ley', 'Las leyes son para todos y las hace el Congreso. El juez resuelve un caso.'),
        si('Una sentencia'),
        no('Un acuerdo', 'Los acuerdos los aprueba el concejo para un municipio. El juez no hace normas para todos.'),
      ], 'Cada decisión tiene su nombre.'),
      12: q('Dos vecinos pelean porque uno no le pagó al otro una deuda. ¿Qué clase de asunto es?', [
        no('Penal', 'Penal es cuando hay un delito, como un robo. ¿No pagar una deuda es lo mismo?'),
        si('Civil'),
        no('Laboral', 'Laboral es entre quien trabaja y quien lo contrató. Aquí son dos vecinos.'),
      ], 'Las palabras de la justicia.'),
      14: {
        antes: [{ elige: 'Alguien cree que una ley nueva va contra la Constitución. ¿Qué corte decide eso?', opciones: [
          no('La Corte Suprema', 'Ella es la cabeza en delitos, contratos y trabajo. ¿Cuál corte cuida la Constitución?'),
          si('La Corte Constitucional'),
          no('El Consejo de Estado', 'Allí llegan las demandas contra las autoridades. Aquí se trata de la Constitución.'),
        ], bien: 'Tres altas cortes, tres tipos de caso.' }],
        despues: [{ vamos: 14, otra: 'Piensa en un hospital con tres especialistas: uno ve corazones, otro huesos y otro la piel. Antes de buscar médico, miras qué te duele. Antes de la corte, de qué trata el caso.' }],
      },
      16: q('Una autoridad te pone una multa que crees injusta y la demandas. ¿A qué alta corte puede llegar?', [
        no('A la Corte Constitucional', 'Ella revisa leyes frente a la Constitución y tutelas. Aquí demandas una decisión de una autoridad.'),
        no('A la Corte Suprema', 'Ella ve delitos, contratos y trabajo. ¿Y las demandas contra el Estado?'),
        si('Al Consejo de Estado'),
      ], 'Escojamos la corte en cuatro casos.'),
      17: { pistas: ['Busca primero el caso que habla de un delito.', 'Luego separa la ley que choca con la Constitución del reclamo contra una entidad del Estado.'] },
      18: q('Cumpliste 18 años. ¿Quién te expide la cédula?', [
        no('La alcaldía', 'La alcaldía gobierna el municipio. Los documentos los da una entidad electoral.'),
        si('La Registraduría'),
        no('El Consejo Nacional Electoral', 'Suena parecido, pero él vigila a los partidos y las campañas.'),
      ], 'Dos entidades electorales.'),
      20: q('Alguien dice: «la Registraduría solo trabaja el día de las elecciones». ¿Qué oración lo desmiente?', [
        no('«Se vota en los colegios»', 'Habla de dónde se vota, no de lo que hace la entidad el resto del año.'),
        si('«Expide documentos durante todo el año»'),
        no('«Las campañas gastan mucho»', 'Eso es de las campañas y no toca a la Registraduría.'),
      ], 'Desmentir con la palabra «solo».'),
      22: q('Una carretera une varios municipios de un departamento. ¿A quién le toca?', [
        no('Solo al alcalde de uno de ellos', 'Un alcalde manda en su municipio. ¿La vía es de uno solo?'),
        si('Puede ser del departamento'),
        no('Siempre al Congreso', 'El Congreso hace leyes para todo el país, no arregla vías de una región.'),
      ], 'Cada asunto en su nivel.'),
      23: { antes: [{ solo: 'cero', di: 'Pregúntate siempre: ¿a cuántos municipios afecta? Uno solo, municipio. Varios del mismo departamento, el departamento.' }] },
      24: q('Solo ves los comienzos de los párrafos de un manual del colegio. Quieres saber cómo se vota por personero. ¿Dónde buscas?', [
        no('En el que dice «En cuanto a las clases»', 'Ese anuncia algo de enseñar. ¿Hablará de elecciones?'),
        si('En el que habla de escoger al personero'),
        no('En el primero, siempre', 'El primero suele presentar el tema general. Busca el que anuncia tu tema.'),
      ], 'Los comienzos son letreros.'),
      26: q('Texto: «El Consejo Nacional Electoral vigila las cuentas de las campañas. Ana hizo campaña». ¿Se deduce que pueden revisar sus cuentas?', [
        no('No, el texto no lo dice', 'No con esas palabras. Pero si vigila las cuentas de las campañas, ¿Ana queda por fuera?'),
        si('Sí, se sigue de lo escrito'),
        no('Sí, y además seguro ganó', 'Lo primero sí sale del texto. ¿Lo de ganar aparece en algún lado?'),
      ], 'Deducir no es adivinar.'),
      28: q('Pregunta: «Todos estos aprueban normas, EXCEPTO…». La Registraduría aparece en el texto, pero expidiendo documentos. ¿Es la intrusa?', [
        no('No, porque aparece en el texto', 'Que la nombren no basta. ¿Qué dice el texto que hace?'),
        si('Sí: expedir documentos no es aprobar normas'),
        no('No, porque es una entidad del Estado', 'Ser del Estado no la vuelve parte del grupo. Mira su tarea.'),
      ], 'La que no está en el grupo.'),
      30: q('Alguien escribe «el Consejo del municipio aprobó un acuerdo». ¿Qué error hay?', [
        no('Ninguno', 'Lee bien el nombre de la corporación del municipio. ¿Con qué letra se escribe?'),
        si('Es concejo, con c: el del municipio'),
        no('Que debía ser una ley', 'Las leyes son del Congreso. El acuerdo sí es la norma del municipio.'),
      ], 'Cuatro errores que quitan puntos.'),
      32: q('¿Qué entidad expide la cédula?', [
        no('El Consejo Nacional Electoral', 'Suena electoral, pero vigila partidos. ¿Expide documentos?'),
        si('La Registraduría'),
        no('La asamblea departamental', 'La asamblea aprueba ordenanzas. Los documentos van por otro lado.'),
      ], 'Así lo pregunta el examen.'),
    },
    final: { elige: 'Para cerrar: un municipio del Huila quiere una norma sobre su mercado y alguien demanda una decisión de la gobernación. ¿A quién va cada cosa?', opciones: [
      no('Norma: Congreso. Demanda: Corte Suprema', 'El mercado es de un municipio. ¿Lo decide el Congreso de todo el país?'),
      si('Norma: concejo, con un acuerdo. Demanda: justicia administrativa, hasta el Consejo de Estado'),
      no('Norma: asamblea. Demanda: Corte Constitucional', 'La asamblea es del departamento. Y la demanda es contra una autoridad, no contra una ley.'),
    ], bien: 'Territorio, tema y tarea: ya sabes a qué puerta tocar.' },
    nota: 'Se simplificó: hay más altas cortes y entidades, y las demandas contra el Estado empiezan en juzgados y tribunales antes de llegar al Consejo de Estado.',
  };
})();
