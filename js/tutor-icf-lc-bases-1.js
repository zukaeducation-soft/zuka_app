// Clase con tutor de icf-lc-bases-1 (texto, oración y párrafo; leer rápido; tema e idea principal; talla justa de un resumen;
// columnas y adornos; lo escrito frente a lo que suena cierto; la idea que hay que armar).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-bases-1'] = {
    saludo: 'Hoy vas a encontrar **de qué habla** un texto y **qué dice** de eso, con la medida justa. Yo te pregunto antes y tú lo compruebas en la hoja.',
    salta: { repaso: [0, 1, 2, 6, 7, 8] },
    pasos: {
      0: q('Ves un bloque de cuatro renglones con dos puntos seguidos adentro. ¿Cuántas oraciones tiene ese bloque?', [
        no('Cuatro: una por renglón', 'Un renglón se acaba porque se llena la hoja, no porque acabe la idea. ¿Qué marca el final de una idea?'),
        si('Dos: una por cada punto'),
        no('Una: todo el bloque', 'El bloque entero tiene su propio nombre. Adentro, ¿cuántas veces se cierra una idea?'),
      ], 'Tres palabras que vamos a usar todo el tiempo. Mira.'),
      3: q('Tienes poco tiempo para leer un texto. ¿Cómo se lee rápido sin perderse?', [
        no('Saltando palabras al azar', 'Si saltas al azar, puedes saltarte justo el dato que importa. ¿Y si en vez de palabras sueltas lees bloques?'),
        si('Por grupos de palabras, y más despacio donde se complica'),
        no('Leyendo todo igual de rápido', 'Una cifra o una palabra nueva no se lee igual que «había una vez». ¿Dónde conviene frenar?'),
      ], 'Mira el orden: título, primera oración y grupos.'),
      5: { antes: [{ solo: 'cero', di: 'Frena cuando veas un número o una palabra que no usas a diario. Lo sencillo se puede leer de corrido.' }] },
      6: q('«Los gatos duermen mucho. Cazan de noche. Buscan lugares tibios.» ¿Cuál es el tema?', [
        no('El sueño', 'Dormir sale en una oración, pero ¿cazar también es dormir? Busca lo que está en las tres.'),
        si('Los gatos'),
        no('La noche', 'La noche aparece en una sola oración. ¿De qué hablan las tres?'),
      ], 'El título lo suele avisar. Mira.'),
      9: {
        antes: [{ elige: 'Tres oraciones cuentan lo que hace la tortuga para poner huevos en la arena. ¿Qué tema tiene la medida justa?', opciones: [
          no('Los animales', 'Ahí caben perros, vacas y mil más. ¿Es un cajón del tamaño de lo que cuenta el texto?'),
          no('La arena', 'La arena es solo una parte del cuento. ¿Las tres oraciones hablan de arena?'),
          si('Los huevos de la tortuga marina'),
        ], bien: 'Ni tan grande ni tan pequeño. Mira cómo se mide.' }],
        despues: [{ vamos: 9, otra: 'Es como escoger una caja para una camisa: la de nevera es enorme, la de anillo no le cabe; buscas la que le queda justa.' }],
      },
      11: q('Ves el título «Del silencio al aplauso: el coro de Mompox». ¿Qué apuestas que cuenta el texto?', [
        no('Que el coro siempre fue famoso', '«Del silencio» dice cómo empezó. ¿Fue siempre aplaudido?'),
        si('Cómo un coro pasó de nadie oírlo a ser aplaudido'),
        no('Que en Mompox no hay ruido', 'Lee el título completo: habla de un coro, no del ruido del pueblo. ¿Qué cambio anuncia?'),
      ], 'Con el título y la ficha se apuesta. Mira.'),
      13: q('«Las abejas llevan polen de flor en flor. Sin él, muchas plantas no darían fruto.» ¿Cuál es la idea principal?', [
        no('Las abejas', 'Eso dice de qué se habla. Pero la idea principal dice algo más: ¿qué afirma el texto de ellas?'),
        si('Las abejas ayudan a que las plantas den fruto'),
        no('El polen es amarillo', 'Busca eso en el texto: ¿dónde dice de qué color es el polen?'),
      ], 'Tema e idea principal no son lo mismo. Mira.'),
      15: q('Quieres un título que diga la idea de un texto sobre una banda de pueblo. ¿Qué preguntas te ayudan a armarlo?', [
        no('¿Cuándo?, ¿a qué hora? y ¿con qué ropa?', 'Esas preguntas dan detalles. Un título con la idea no habla del horario: ¿de qué habla?'),
        si('¿Quién?, ¿qué hace? y ¿con qué efecto?'),
        no('¿Cuántas palabras?, ¿rima?, ¿es corto?', 'Eso es sobre la forma del título, no sobre lo que dice el texto. Piensa en el contenido.'),
      ], 'Mira cómo se arma con tres respuestas.'),
      18: q('¿Dónde crees que suele estar la oración que dice la idea principal?', [
        no('Siempre en el medio', 'En el medio suelen ir los ejemplos y los hechos. ¿Dónde se presenta o se recoge todo?'),
        si('Al comienzo o al final'),
        no('En cualquier lado, al azar', 'Los textos tienen un orden. ¿Dónde pondrías tú una oración que presenta o recoge todo?'),
      ], 'Mira los dos casos.'),
      19: { pistas: ['Pregúntale a cada oración: ¿hablas de un solo hecho o de todos juntos?', 'Basura, limpieza y flores son hechos sueltos. Busca la que dice qué lograron todos.'] },
      20: q('«Le tenía miedo al agua. Tragó mucha. Aprendió a flotar. Hoy nada y ya no siente miedo.» ¿Cuál sirve para todo el texto?', [
        no('«Tragó mucha agua»', 'Es un momento difícil, pero uno solo. ¿Dice algo del final?'),
        no('«Aprendió a flotar»', 'Es un avance, sí. ¿Habla del miedo del comienzo y de cómo terminó?'),
        si('La última, que vuelve al miedo del comienzo'),
      ], 'La que sirve para el comienzo y para el final. Mira.'),
      22: q('Un texto cuenta cómo varias veredas cuidan el agua. Un resumen dice «todo el país cuida el agua». ¿Qué tal?', [
        no('Justo: cubre todo', 'El texto habla de unas veredas. ¿«Todo el país» es lo mismo?'),
        no('Corto: es un detalle', 'Un detalle se queda en una parte. Este, ¿se queda corto o se pasa?'),
        si('Exagera: dice más que el texto'),
      ], 'La talla justa no se queda ni se pasa. Mira.'),
      24: {
        antes: [{ elige: 'Antes de comparar resúmenes de un párrafo, ¿qué conviene hacer primero?', opciones: [
          no('Leer las opciones y elegir la más larga', 'El largo no mide si cubre el párrafo. ¿Con qué vas a comparar cada resumen?'),
          si('Decir tú de qué trata el párrafo entero'),
          no('Buscar la opción que copie más palabras', 'Copiar palabras no garantiza la talla. Un detalle copiado sigue siendo un detalle.'),
        ], bien: 'Con eso en la mano, cada resumen se mide. Mira.' }],
        despues: [{ vamos: 24, otra: 'Piensa en una cobija: si tapa solo los pies es corta, si cubre la cama y medio cuarto es enorme; la justa tapa la cama entera.' }],
      },
      26: q('Idea: «el comedor ayudó a los niños». La oración «las sillas son azules», ¿la sostiene?', [
        no('Sí: está en el texto', 'Estar en el texto no la vuelve prueba. Si las sillas fueran verdes, ¿cambiaría la idea?'),
        si('No: solo adorna'),
        no('Sí: sin sillas no hay comedor', 'Las sillas existen, claro. Pero ¿el color prueba que el comedor ayudó?'),
      ], 'Columnas y adornos. Mira.'),
      28: q('Texto: «Las calles están más limpias y los vecinos aprendieron a separar el vidrio». Frase: «ahora ahorran dinero». ¿Está?', [
        no('Sí: limpiar ahorra', 'Puede pasar en la vida, pero ¿puedes señalar la palabra «dinero» en el texto?'),
        si('No: no se puede señalar'),
        no('Sí: se entiende entre líneas', 'Entre líneas solo cabe lo que sale a la fuerza. ¿Separar vidrio obliga a ahorrar?'),
      ], 'Regla: está solo si lo puedes señalar. Mira.'),
      30: q('Al resumir la historia de un equipo de barrio, ¿qué se puede quitar sin perder nada?', [
        no('El problema que tenían', 'Sin el problema, la solución no tiene sentido. ¿Qué parte puedes quitar y la historia se entiende igual?'),
        si('Un detalle como el color de las camisetas'),
        no('El final: cómo quedó todo', 'Una historia sin final queda en el aire. Busca algo que no cambie nada.'),
      ], 'Mira qué no puede faltar.'),
      31: { antes: [{ solo: 'cero', di: 'Prueba tapar cada oración con el dedo. Si la historia se entiende igual sin ella, esa sobra.' }] },
      32: q('«Ana aprendió a arreglar celulares. Beto aprendió carpintería. Luz aprendió a coser.» ¿Qué tienen en común?', [
        no('Arreglar celulares', 'Eso solo lo hizo Ana. ¿Qué comparten los tres?'),
        si('Los tres aprendieron un oficio'),
        no('Los tres ya ganan dinero', 'Busca el dinero en las tres oraciones. ¿Alguna lo dice?'),
      ], 'Lo común se junta sin agregar nada. Mira.'),
      34: q('«La quebrada se secó. Los peces murieron. Ahora compran agua.» Ninguna oración resume. ¿Qué haces?', [
        no('Elijo la primera: siempre es la principal', 'Aquí la primera cuenta solo el comienzo. ¿Dice algo de los peces o del agua comprada?'),
        no('Digo que no hay idea principal', 'Siempre la hay, aunque no esté escrita. ¿Qué une a las tres?'),
        si('La armo con lo que tienen en común'),
      ], 'Mira cómo se arma.'),
      36: q('Entre cuatro opciones de idea principal, una copia una frase del texto palabra por palabra. ¿Es la correcta?', [
        no('Sí: si está escrita, es la principal', 'Un detalle también está escrito igual. ¿Copiar asegura que cubra todo?'),
        si('No necesariamente: puede ser un detalle'),
        no('Sí, siempre es la que más se parece', 'La correcta puede decir lo mismo con otras palabras. ¿Qué tiene que cubrir?'),
      ], 'Mira las cuatro trampas.'),
      38: q('Pregunta del examen: ¿cuál expresa mejor la idea principal de un texto sobre una radio comunitaria? ¿Cuál descartas primero?', [
        no('La que dice lo mismo con otras palabras', 'Decirlo distinto no es un error. ¿Qué opciones se quedan cortas, se pasan o cambian de tema?'),
        si('La que habla de otro tema'),
        no('La más corta', 'El largo no dice nada. Busca primero la que ni siquiera habla de la radio.'),
      ], 'Descarta y queda la justa. Mira.'),
    },
    final: { elige: 'Para cerrar: un texto cuenta que un grupo de jóvenes pintó murales y que ahora el barrio recibe turistas. ¿Cuál es la idea principal?', opciones: [
      no('Los jóvenes usaron pintura azul', 'Eso, si estuviera, sería un adorno. ¿Cubre lo que pasó con el barrio?'),
      no('El arte salva a todos los barrios del país', 'El texto habla de un barrio. ¿«Todos los del país» es la talla justa?'),
      si('Los murales de unos jóvenes atrajeron visitantes al barrio'),
    ], bien: 'Tema, idea principal con la talla justa y apoyada en lo que se puede señalar: ya tienes la base.' },
    nota: 'Los textos de la lección son cortos para ver la idea. En textos largos la idea puede repartirse en varios párrafos; el método de medir la talla es el mismo.',
  };
})();
