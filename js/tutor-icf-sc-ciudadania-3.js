// Clase con tutor de icf-sc-ciudadania-3 (diversidad: grupos étnicos, lenguas oficiales, tierras colectivas, consulta previa e igualdad).
// Antes de cada explicación va una predicción con casos cotidianos (la natilla de diciembre, un lote, una represa).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-ciudadania-3'] = {
    saludo: 'Hoy vas a conocer los pueblos y las lenguas de Colombia y los derechos que protegen esa diversidad. Yo pregunto primero; tú apuestas y luego miramos.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('Hacer natilla y buñuelos en diciembre en tu familia. ¿Qué es eso?', [
        no('Una lengua', 'Una lengua es un idioma. ¿La natilla se habla?'),
        si('Una costumbre'),
        no('Una creencia', 'Una creencia es lo que alguien tiene por cierto. Aquí se trata de algo que se hace.'),
      ], 'Cinco palabras para hablar de lo distinta que es la gente.'),
      2: q('En Colombia viven muchos pueblos distintos dentro de un mismo Estado. ¿Cómo se dice eso?', [
        no('Que es un país dividido', 'Varios pueblos no quiere decir que estén peleados. ¿Qué palabra habla de pueblos?'),
        si('Que es pluriétnico'),
        no('Que es muy poblado', 'La cantidad de gente es otra cosa. Aquí se habla de pueblos distintos.'),
      ], 'Dos palabras grandes.'),
      4: q('Los raizales, ¿de dónde son?', [
        no('De San Basilio de Palenque', 'Allí viven los palenqueros. Los raizales viven rodeados de mar.'),
        si('Del archipiélago de San Andrés'),
        no('De la Sierra Nevada', 'En la Sierra viven pueblos indígenas, como el arhuaco. Piensa en islas.'),
      ], 'Conozcamos los grupos étnicos.'),
      6: {
        antes: [{ elige: '¿Quiénes fundaron pueblos libres como San Basilio de Palenque?', opciones: [
          no('Los españoles', 'Los españoles llegaron a gobernar estas tierras. ¿Necesitaban huir de alguien?'),
          si('Africanos esclavizados que huyeron'),
          no('El pueblo Rrom', 'El pueblo Rrom es el gitano, con su lengua romaní. Aquí se habla de una huida a la libertad.'),
        ], bien: 'Veamos cada grupo con su historia.' }],
        despues: [{ vamos: 6, otra: 'Piensa en una gran casa con muchas familias: cada una tiene su historia, su forma de hablar y su cuarto, pero todas viven bajo el mismo techo con los mismos derechos.' }],
      },
      8: q('«Pluri» y «multi» quieren decir varios o muchos. ¿Qué es **multicolor**?', [
        no('De un solo color muy fuerte', '«Multi» no habla de fuerza. ¿Cuántos colores serían?'),
        si('De muchos colores'),
        no('Que tiene mucha gente', 'Aquí el segundo pedazo es «color». ¿De qué cosa se habla?'),
      ], 'Partamos las palabras grandes.'),
      9: { antes: [{ solo: 'cero', di: 'Separa cada palabra en dos: el comienzo dice cuántos (pluri, multi) y el final dice de qué se habla (lingüe, color, étnico).' }] },
      10: q('¿Dónde es oficial el wayuunaiki, la lengua del pueblo wayuu?', [
        no('En todo el país, como el castellano', 'El castellano sirve en todo el país. Las lenguas étnicas tienen su lugar propio.'),
        si('En el territorio wayuu'),
        no('En ninguna parte: solo el castellano es oficial', 'La Constitución también reconoce otras lenguas. ¿Dónde?'),
      ], 'Muchas lenguas en un mismo país.'),
      12: q('En Providencia hablas con una señora raizal. ¿Qué lengua propia escucharías?', [
        no('Wayuunaiki', 'Esa lengua es del pueblo wayuu, en La Guajira. Providencia es una isla.'),
        si('Creole'),
        no('Lengua palenquera', 'Esa se habla en San Basilio, en Bolívar. Piensa en el archipiélago.'),
      ], 'Cada lengua va con un pueblo y un lugar.'),
      13: { pistas: ['Primero piensa qué pueblo vive en cada lugar.', 'Luego une ese pueblo con su lengua. Sobra una ficha.'] },
      14: q('Un bosque es de todas las familias de una comunidad juntas. ¿Qué clase de propiedad es?', [
        no('Privada', 'Privada es cuando tiene un dueño propio. ¿Cuántos dueños tiene el bosque?'),
        si('Colectiva'),
        no('De nadie', 'Sí tiene dueños: todas las familias a la vez.'),
      ], 'Tierra de uno y de todos.'),
      16: {
        antes: [{ elige: 'Una empresa quiere hacer una mina en un resguardo indígena. ¿Qué tiene que pasar?', opciones: [
          no('Nada: la empresa decide', 'El territorio es de la comunidad. ¿Se puede decidir sin escucharla?'),
          si('Consultar a la comunidad antes'),
          no('Avisarles cuando ya esté abierta', 'Avisar después no es escuchar. ¿Cuándo debe ser la pregunta?'),
        ], bien: 'La diversidad trae derechos concretos.' }],
        despues: [{ vamos: 16, otra: 'Es como cuando alguien quiere hacer una obra en el patio común de un conjunto: antes de empezar, se reúne a los vecinos. Después ya no sirve preguntar.' }],
      },
      18: q('Una comunidad negra tiene un solo documento para las tierras de todas sus familias. ¿Qué es?', [
        no('Un resguardo', 'El resguardo es la tierra común de un pueblo indígena. Aquí se trata de otra comunidad.'),
        si('Un título colectivo'),
        no('Una consulta previa', 'La consulta es preguntar antes de un proyecto. Aquí se habla de un documento de tierra.'),
      ], 'Tres derechos, tres pistas.'),
      20: q('Alguien dice: «a la comunidad se le pregunta cuando la obra ya terminó». ¿Qué oración lo desmiente?', [
        no('«La obra duraría tres años»', 'Habla de cuánto dura, no de cuándo se pregunta.'),
        si('«Se le pregunta antes de decidir»'),
        no('«La comunidad vive junto al río»', 'Dice dónde viven, no el momento de preguntar.'),
      ], 'Desmentir sobre la consulta.'),
      22: q('Un dato menciona el namtrik. ¿De qué grupo habla?', [
        no('De los raizales', 'Los raizales hablan creole en las islas. El namtrik es de una montaña del Cauca.'),
        si('Del pueblo misak, indígena'),
        no('Del pueblo Rrom', 'La lengua del pueblo Rrom es el romaní. Busca otra pista.'),
      ], 'Pistas para saber el grupo.'),
      23: { pistas: ['El creole es lengua del archipiélago.', 'La lengua de un palenque va con su pueblo, y «gitanas» nombra a otro pueblo.'] },
      24: q('Una empresa no contrata a alguien por su acento. ¿Qué está pasando?', [
        no('Nada: la empresa escoge a quien quiera', 'Puede escoger por lo que sabe hacer. ¿El acento dice si trabaja bien?'),
        si('Lo discrimina por su origen'),
        no('Protege el castellano', 'El acento no daña ninguna lengua. ¿Se trata peor a la persona por quién es?'),
      ], 'Igualdad sin discriminación.'),
      26: q('Idea: «nadie vale menos por su religión». ¿Qué razón la sostiene?', [
        no('El templo es de color blanco', 'Si fuera azul, ¿cambiaría la idea? Ese es un adorno.'),
        si('La Constitución prohíbe discriminar por la religión'),
        no('Cantan los domingos', 'El día del canto es parte de la escena. ¿Sostiene la idea?'),
      ], 'Razones que sostienen una idea.'),
      28: {
        antes: [{ elige: 'Texto: «Antes de una mina en territorio étnico se consulta a la comunidad. Habrá una mina en un resguardo». Frase: «hay que consultar». ¿Cómo lo sabemos?', opciones: [
          no('Está escrito tal cual', 'Busca «hay que consultar» en el texto. ¿Lo dice así?'),
          si('Se deduce de unir la regla y el caso'),
          no('No está: hay que inventarlo', 'Sí tiene apoyo: la regla y el caso están ahí.'),
        ], bien: 'Leer sin inventar.' }],
        despues: [{ vamos: 28, otra: 'Es como una receta: si dice «todo pastel lleva huevo» y vas a hacer un pastel, no tiene que decir «este lleva huevo». Lo sacas tú.' }],
      },
      30: q('Pregunta EXCEPTO: tres opciones están nombradas en el texto y una no aparece en ningún renglón. ¿Cuál marcas?', [
        no('La que más te gusta', 'Tu gusto no cuenta aquí. ¿Qué respalda el texto?'),
        si('La que ningún renglón respalda'),
        no('La que está al final del texto', 'Estar al final igual es estar. Busca la que no aparece.'),
      ], 'La intrusa que no está.'),
      32: q('Un comunero quiere vender por su cuenta un pedazo del resguardo. ¿Puede?', [
        no('Sí, si vive allí', 'Vivir allí no lo vuelve dueño único. ¿De quién es esa tierra?'),
        si('No: es tierra de toda la comunidad'),
        no('Sí, si tiene un buen precio', 'El precio no cambia de quién es la tierra.'),
      ], 'Cuatro errores que quitan puntos.'),
      34: q('Un proyecto afecta a un grupo étnico en su territorio. ¿Qué debe hacerse?', [
        no('Hacerlo y avisar después', 'Avisar después llega tarde. ¿Qué quiere decir «previa»?'),
        si('Consultar al grupo antes'),
        no('Comprarle la tierra a una familia', 'Esas tierras son colectivas: una familia no las vende sola.'),
      ], 'Así lo pregunta el examen.'),
      36: { antes: [{ solo: 'cero', di: 'El tucano es la lengua de un pueblo del Vaupés. Recuerda dónde son oficiales las lenguas de los grupos étnicos.' }] },
    },
    final: { elige: 'Para cerrar: quieren construir un hotel en un resguardo wayuu, en La Guajira, y la escuela de allí enseña en wayuunaiki. ¿Qué es cierto?', opciones: [
      no('El wayuunaiki no vale porque solo el castellano es oficial', 'En su territorio, las lenguas étnicas también son oficiales.'),
      no('Basta avisar a la comunidad cuando el hotel abra', 'Avisar al final no es consultar. ¿Cuándo se escucha?'),
      si('Se consulta antes y el wayuunaiki es oficial en su territorio'),
    ], bien: 'Pueblos, lenguas, tierras comunes y consulta: ya ves la diversidad con sus derechos.' },
    nota: 'Se simplificó: la consulta previa tiene reglas propias y no todos los proyectos la exigen; y los derechos de cada grupo étnico tienen detalles distintos.',
  };
})();
