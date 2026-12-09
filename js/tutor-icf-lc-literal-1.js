// Clase con tutor de icf-lc-literal-1 (leer lo que el texto dice: propósito, dato, párrafo, apuesta, volver al texto,
// dice / se deduce / no está, talla de un resumen, EXCEPTO y dueño de cada frase).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-literal-1'] = {
    saludo: 'Hoy vas a aprender a encontrar lo que un texto **sí dice**, sin inventar ni recordar de memoria. Yo pregunto primero y tú compruebas en la hoja.',
    salta: { repaso: [0, 1, 2, 3, 4, 5] },
    pasos: {
      0: q('Lees: «Corte la cebolla en cuadritos y sofríala dos minutos». ¿Para qué crees que se escribió esa frase?', [
        no('Para contar una historia', 'En una historia alguien vive algo. Aquí nadie vive nada: ¿qué te está pidiendo que hagas?'),
        si('Para enseñar a hacer algo'),
        no('Para dar una opinión', 'Una opinión dice lo que alguien piensa. ¿Esta frase dice qué piensa alguien o qué hacer?'),
      ], 'Eso, para qué se escribe algo, tiene nombre. Mira.'),
      2: q('«La tienda vende pan. Abre a las seis. Fía solo a los vecinos.» ¿Cuántos datos hay ahí?', [
        no('Uno solo: la tienda', 'La tienda es de lo que se habla. Pero cada oración dice algo distinto de ella. ¿Cuántas cosas te cuentan?'),
        si('Tres: uno por oración'),
        no('Ninguno: no hay números', 'Un dato no tiene que ser un número. «Vende pan» también te informa algo, ¿verdad?'),
      ], 'Cada cosa que el texto afirma es un dato. Míralo.'),
      4: q('¿Cómo sabes dónde termina una oración y empieza otra?', [
        no('Cuando cambia de renglón', 'Una oración larga puede ocupar dos renglones. ¿Qué marca de puntuación la cierra?'),
        si('Por el punto'),
        no('Cuando aparece una coma', 'La coma es una pausa corta dentro de la misma idea. ¿Qué signo cierra la idea del todo?'),
      ], 'Y varias oraciones juntas forman algo más grande.'),
      6: q('Ves solo el título «Cómo sembrar cilantro en tu balcón» y la fuente: un vivero. ¿Qué clase de texto esperas?', [
        no('Un cuento sobre una planta', 'Un vivero vende y cuida plantas. ¿Para qué escribiría algo con «cómo» en el título?'),
        no('Una noticia de última hora', 'Las noticias cuentan algo que pasó. «Cómo sembrar» no cuenta un hecho: ¿qué promete?'),
        si('Unas instrucciones con pasos'),
      ], 'Bien apostado. Mira de dónde sale cada pista.'),
      8: {
        antes: [{ elige: 'Te preguntan qué días abre la feria. Leíste el texto hace un rato y recuerdas «los jueves». ¿Qué haces?', opciones: [
          no('Respondo «los jueves»: ya lo leí', 'La memoria suelta pedazos. ¿Y si el texto decía algo más justo después?'),
          si('Vuelvo al texto y busco la oración'),
          no('Elijo el día más lógico para una feria', 'Lo lógico para ti no es lo que dice el texto. ¿Dónde está la prueba?'),
        ], bien: 'Mira qué se pierde si respondes de memoria.' }],
        despues: [{ vamos: 8, otra: 'Es como pagar con lo que crees que tienes en el bolsillo: mejor sacar la billetera y contar. En lectura, la billetera es el texto.' }],
      },
      10: q('Un texto tiene cuatro párrafos sobre un problema del barrio. ¿Qué crees que suele hacer el último?', [
        no('Presentar el problema por primera vez', 'Lo primero que se lee suele ser lo que abre el asunto. ¿Qué queda para el final?'),
        si('Recoger todo en una idea'),
        no('Dar un dato suelto que sobra', 'Un buen texto no guarda el final para lo que sobra. ¿Qué haría falta después de contar todo?'),
      ], 'Cada párrafo tiene su oficio. Mira el mapa.'),
      12: q('«Sembraron árboles en la ladera.» Si eso arregla un problema, ¿cómo llamarías a esa acción?', [
        no('Causa', 'La causa explica por qué pasa el problema. Sembrar no explica el derrumbe: ¿qué hace con él?'),
        si('Medida'),
        no('Resultado', 'El resultado es lo que pasó después. Aquí todavía es la acción que alguien hizo.'),
      ], 'Mira las palabras del margen, cada una con su ejemplo.'),
      13: { antes: [{ solo: 'cero', di: 'Un truco para el margen: si alguien **hace** algo, es medida; si algo **explica por qué**, causa; si algo **cambió**, resultado; si **toca a la gente**, lado social.' }] },
      14: q('Un párrafo empieza: «Un trapiche es un molino que exprime la caña». ¿Qué hace ese párrafo?', [
        no('Cuenta un recuerdo', 'Contar es narrar algo que pasó. ¿Aquí pasa algo o te explican qué es una cosa?'),
        no('Compara dos cosas', 'Para comparar hacen falta dos cosas lado a lado. ¿Ves dos aquí?'),
        si('Define qué es algo'),
      ], 'Al margen va un verbo. Mira los seis párrafos.'),
      16: q('Solo ves los comienzos de cada párrafo. Preguntan «¿cuánto vale mantener el banco de semillas?». ¿Cuál comienzo buscas?', [
        no('El que dice «vale», palabra por palabra', 'El texto puede usar otra palabra que dice casi lo mismo. ¿Qué palabra habla de lo que algo vale?'),
        si('El que habla del costo'),
        no('El primero, porque ahí está todo', 'El primero presenta el tema. Cada dato tiene su propio párrafo: ¿cuál promete dinero?'),
      ], 'La pista viene a veces disfrazada. Mira.'),
      18: q('Un bus salió a las ocho y llegó a las once. Alguien dice «el viaje duró tres horas». ¿Eso está escrito?', [
        no('Sí, está escrito', 'Busca «tres horas» en el texto. ¿Aparece así o lo sacaste tú?'),
        si('No, pero sale de juntar las dos horas'),
        no('No, es inventado', 'Inventado es lo que no tiene de dónde salir. ¿De verdad no tienes con qué calcularlo?'),
      ], 'Hay tres casos distintos. Míralos.'),
      20: {
        antes: [{ elige: 'Si algo **podría ser falso** aunque todo lo escrito sea cierto, ¿se deduce del texto?', opciones: [
          no('Sí, si es probable', 'Probable no es obligatorio. ¿Basta que algo sea posible para decir que el texto lo asegura?'),
          si('No: deducir es que salga a la fuerza'),
          no('Sí, si suena lógico', 'Muchas cosas suenan lógicas y son falsas. ¿Qué le pide la deducción a lo escrito?'),
        ], bien: 'Esa es la diferencia entre deducir e inventar. Mira los tres escalones.' }],
        despues: [{ vamos: 20, otra: 'Piensa en un detective: «la puerta estaba cerrada por dentro y no hay otra salida» obliga una conclusión. «El vecino es raro» no obliga nada.' }],
      },
      21: { pistas: ['Para cada frase pregúntate: ¿la puedo señalar tal cual?', 'Si Rita es hermana de Lucho, ¿es parte de su familia? Mira qué dice la otra oración de esa familia.'] },
      22: q('Texto: «Las frutas se conservan mejor en la nevera». Opción: «Las frutas tienen vitaminas». ¿El texto lo dice?', [
        no('Sí, porque es verdad', 'Que sea cierto en el mundo no lo pone en el texto. ¿Puedes señalar la palabra «vitaminas»?'),
        si('No, aunque sea cierto'),
        no('Sí, se deduce de la nevera', 'Guardar algo en frío no obliga a pensar en vitaminas. ¿Sale a la fuerza o lo agregas tú?'),
      ], 'Esa es la trampa más peligrosa. Mira.'),
      24: q('Un párrafo dice que el domingo cierran la vía y familias y niños salen a montar. Un resumen dice «garantiza que nadie se caiga». ¿Qué tal?', [
        no('Bien: resume todo', 'Busca en el párrafo algo sobre caídas. ¿Aparece?'),
        no('Corto: se queda en un detalle', 'Un detalle es una parte cierta del párrafo. ¿Esto es una parte o algo que nadie escribió?'),
        si('Promete de más'),
      ], 'Un resumen se mide por su talla. Mira.'),
      26: {
        antes: [{ elige: 'Preguntan: «La biblioteca hace todo esto, EXCEPTO…». ¿Qué opción buscas?', opciones: [
          no('La que más se repite en el texto', 'Repetirse no dice nada de quién lo hace. ¿Qué pide la palabra «excepto»?'),
          si('La que el texto no prueba'),
          no('La que suena más importante', 'La importancia no cuenta aquí. Excepto significa «menos»: ¿menos cuál?'),
        ], bien: 'Y ojo con la palabra trampa. Mira.' }],
        despues: [{ vamos: 26, otra: 'Es como pasar lista: cada opción levanta la mano y muestra su párrafo. La que no tiene párrafo que la respalde se queda sin puesto.' }],
      },
      28: q('«El agua del pozo está limpia», explica la enfermera. ¿De quién es esa afirmación?', [
        no('Del autor: él la escribió', 'Escribirla no es lo mismo que afirmarla. ¿Qué dicen las comillas y «explica»?'),
        si('De la enfermera'),
        no('De nadie: es un dato', 'Todo dato tiene alguien que lo sostiene. Mira quién «explica».'),
      ], 'Cada frase tiene dueño. Mira cómo se reconoce.'),
      30: q('Texto: «La piscina abre de martes a domingo». Opción: «abre todos los días». ¿Qué trampa es?', [
        no('Ninguna: es lo mismo', 'Cuenta los días de martes a domingo. ¿Cuál falta?'),
        si('Leer rápido y no ver que falta un día'),
        no('Que es cierto en la vida, pero no está', 'Aquí no se trata de algo del mundo: la opción habla del mismo horario. ¿Qué cambió?'),
      ], 'Hay más trampas así. Míralas.'),
      31: { antes: [{ solo: 'cero', di: 'Antes de tachar, toma cada frase y busca con el dedo la oración que la respalda. Si no la encuentras, se tacha.' }] },
      32: q('En el examen, ¿cómo crees que suelen ser las opciones falsas de una pregunta «Según el texto…»?', [
        no('Absurdas, fáciles de ver', 'Si fueran absurdas nadie caería. ¿Qué tienen que tener para engañar?'),
        si('Suenan bien, pero no se pueden señalar'),
        no('Las más largas', 'El largo no dice si algo está escrito. ¿Qué prueba usas tú?'),
      ], 'Mira cómo cae cada una.'),
    },
    final: { elige: 'Para cerrar: «El gimnasio abre a las seis y presta toallas». Opción: «el gimnasio cuida la salud de todos». ¿Qué haces con ella?', opciones: [
      no('La elijo: es verdad', 'Que sea cierto en la vida no lo pone en el texto. ¿Dónde está escrito?'),
      no('La elijo: se deduce de las toallas', 'Prestar toallas no obliga a pensar en la salud de todos. ¿Sale a la fuerza?'),
      si('La descarto: no la puedo señalar ni deducir'),
    ], bien: 'Apostar, hacer el mapa y buscar la prueba: así se lee lo que el texto dice.' },
    nota: 'Los textos de la lección son cortos para ver la idea. En un texto largo el método es el mismo: volver, señalar y no agregar.',
  };
})();
