// Clase con tutor de icf-lc-estructura-3 (voces en una crónica: quién cuenta, quién habla, citas directas e indirectas,
// para qué se cita, pronombres, tiempo y actitudes). Antes de cada explicación, el estudiante predice de quién es cada idea.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-estructura-3'] = {
    saludo: 'Hoy vas a escuchar un texto como una conversación: quién cuenta, quién habla y de quién es cada idea. Yo pregunto y tú buscas las marcas en la hoja.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('«Llegué al taller temprano. “Este cuero viene de lejos”, me dijo el artesano». ¿Quién cuenta la historia?', [
        no('El artesano', 'El artesano habla, sí, pero solo dentro de las comillas. ¿Quién dice «llegué»?'),
        si('Alguien que estuvo ahí y habla de sí mismo'),
        no('Nadie en especial: es un texto informativo', 'Fíjate en «llegué» y en «me dijo». Esas palabras tienen dueño.'),
      ], 'Ese que cuenta se llama narrador o, en una crónica, cronista.'),
      2: q('«Mi papá dice: “Mañana llueve”». ¿De quién es la idea de que mañana llueve?', [
        no('De quien escribe', 'Quien escribe solo la cuenta. ¿Quién la dijo con sus propias palabras?'),
        si('Del papá'),
        no('De la radio', 'En la oración no aparece ninguna radio. Mira quién va antes de las comillas.'),
      ], 'Quien escribe no siempre es quien dice cada idea.'),
      1: { antes: [{ solo: 'cero', di: 'Busca un verbo hecho por «yo»: caminé, llegué, vi. Esa es la primera persona.' }] },
      4: q('«Según la capitanía, el puerto cierra a las seis». ¿Quién sostiene que cierra a las seis?', [
        no('El narrador', 'El narrador lo trae, pero «según» le pasa la palabra a alguien. ¿A quién?'),
        si('La capitanía'),
        no('Todo el mundo lo sabe', 'Nada en la oración dice que lo sepan todos. Hay una marca que tiene dueño.'),
      ], 'En un texto suenan varias voces. Mira sus marcas.'),
      6: {
        antes: [{ elige: '«Algunos visitantes la llaman la mejor playa del país». ¿Es una opinión del autor?', opciones: [
          no('Sí, porque está en su texto', 'Estar escrito en el texto no lo vuelve suyo. ¿Quiénes la llaman así?'),
          si('No, es de algunos visitantes'),
          no('Sí, porque no lleva comillas', 'No todas las voces van entre comillas. «La llaman» también le da la idea a otros.'),
        ], bien: 'Cada idea tiene una marca que dice de quién es.' }],
        despues: [{ vamos: 6, otra: 'Piensa en un chat de grupo: cada mensaje lleva el nombre de quien lo envió. En un texto, ese nombre lo ponen las comillas, «según» o «creo».' }],
      },
      7: { pistas: ['Mira el verbo de cada idea: «consideran», «dice» o una primera persona.', 'Hay una idea con comillas, otra con «consideran» y otra con «salí».'] },
      8: q('«Juan dijo: “Tengo hambre”» y «Juan dijo que tenía hambre». ¿Qué cambia?', [
        no('El significado: en una tiene hambre y en la otra no', 'Las dos dicen que Juan tiene hambre. Lo que cambia es cómo llegan sus palabras.'),
        si('Una copia sus palabras y la otra las cuenta'),
        no('Nada: son idénticas', 'Mira las comillas y el verbo: «tengo» frente a «tenía». Algo sí cambió.'),
      ], 'Citar tal cual o contar con otras palabras.'),
      10: q('«Según la dueña, cerraban a las nueve». ¿Es cita directa o indirecta?', [
        no('Directa, porque nombra a la dueña', 'Nombrar a alguien no basta. ¿Ves sus palabras exactas entre comillas?'),
        si('Indirecta'),
        no('No es cita: es un dato', 'La idea viene de alguien: «según» lo indica. Sí se está citando.'),
      ], 'Mira cuatro citas y decide.'),
      11: { antes: [{ solo: 'cero', di: 'Para saber si es directa, busca dos cosas a la vez: **comillas** y las palabras **tal cual** las dijo esa persona.' }] },
      12: q('El alcalde dice «reubicación» y los vendedores dicen «desalojo» del mismo hecho. ¿Por qué?', [
        no('Porque no saben lo que pasó', 'Los dos estuvieron ahí. Lo que cambia no es lo que saben, sino lo que quieren mostrar.'),
        si('Cada uno escoge la palabra que le sirve a su interés'),
        no('Porque son palabras sinónimas', 'Compara cómo suena cada una. ¿Te da la misma impresión «reubicar» que «desalojar»?'),
      ], 'La palabra escogida delata a quien habla.'),
      14: {
        antes: [{ elige: 'Un tendero dice: «El parque nuevo será un imán». ¿Qué quiere decir?', opciones: [
          no('Que tiene piezas de metal', 'Es una imagen, no un dato. ¿Qué hace un imán con lo que está cerca?'),
          si('Que va a atraer gente'),
          no('Que es peligroso', 'Un imán no hace daño: atrae. Piensa qué le conviene a un tendero.'),
        ], bien: 'Las imágenes se traducen a una frase sencilla.' }],
        despues: [{ vamos: 14, otra: 'Es como cuando dices «estoy muerto» después del partido: nadie piensa que moriste. Traduces: «estoy muy cansado». Con las imágenes de un texto haces lo mismo.' }],
      },
      15: { pistas: ['Pregúntale a cada imagen qué hace en la vida real: una puerta, el pan, un atajo.', 'Una puerta deja pasar a algo mejor; quedarse sin pan es quedarse sin con qué vivir.'] },
      16: q('Preguntan: «¿Qué piensa el artesano de la competencia?». ¿Qué comienzo de párrafo buscarías?', [
        no('El que usa la palabra «competencia» exacta', 'Puede que el texto diga lo mismo con otras palabras. ¿Quiénes compiten con un artesano?'),
        si('El que habla de quienes venden lo mismo, como las fábricas'),
        no('El primero, porque ahí está todo', 'El primero presenta al personaje. Cada párrafo promete algo distinto.'),
      ], 'Une la palabra clave con un comienzo que signifique lo mismo.'),
      18: q('«El concejal dice que sobran bibliotecas. Pero cada tarde hay fila para entrar». ¿El autor está de acuerdo con el concejal?', [
        no('Sí, porque lo cita', 'Citar no es firmar. ¿Qué hace el «pero» con lo que dijo el concejal?'),
        si('No: lo cita para discutirle'),
        no('No se puede saber', 'Sí hay señal: la palabra que viene después de la cita y el dato que trae.'),
      ], 'Un autor cita para algo. Mira dos casos.'),
      20: {
        antes: [{ elige: '«El periodista miró el fogón de leña. Él lo fotografió». ¿Quién tomó la foto?', opciones: [
          no('El fogón', '«Él» puede apuntar a los dos nombres masculinos. ¿Cuál de ellos puede tomar fotos?'),
          si('El periodista'),
          no('No se puede saber', 'Género y número no deciden aquí, pero el sentido sí. Pregunta quién puede hacer eso.'),
        ], bien: 'Cuando dos nombres coinciden, manda el sentido.' }],
        despues: [{ vamos: 20, otra: 'Como en una foto con dos personas de camiseta roja: si dicen «el que está tocando guitarra», ya no importa el color, importa qué está haciendo.' }],
      },
      22: q('«Don Luis devolvió la billetera que encontró. Nunca cobra de más». ¿Qué puedes decir de él?', [
        no('Que es rico', 'Ninguna acción habla de su dinero. ¿Qué muestran devolver y no cobrar de más?'),
        si('Que es honrado'),
        no('Nada: el texto no lo califica', 'No lo dice con un adjetivo, pero lo muestra con lo que hace. Eso también cuenta.'),
      ], 'Una actitud se deduce de las acciones.'),
      23: { antes: [{ solo: 'cero', di: 'Hay tres escalones: lo que **está escrito**, lo que **muestran** sus gestos y lo que **nada apoya**. Ubica cada frase en uno.' }] },
      24: q('Una crónica dice: «A las diez sonó el timbre del recreo». ¿Esa marca para qué sirve?', [
        no('Para decir quién habla', 'Una hora no tiene dueño de voz. ¿Qué te ubica?'),
        si('Para ubicar cuándo pasó'),
        no('Para dar la opinión del cronista', 'Una hora no opina. Es un dato que pone el hecho en algún lugar.'),
      ], 'Las marcas de tiempo arman la línea de la crónica.'),
      26: q('«Según una encuesta, la mitad del barrio no lee». ¿Eso es una verdad probada?', [
        no('Sí: si hay encuesta, es cierto', 'Una encuesta es una voz más. ¿El autor dice que la revisó o solo la trae?'),
        si('No: es lo que dice esa encuesta'),
        no('Sí, porque el autor lo escribió', 'Escribirlo no es afirmarlo como suyo. Mira la palabra que abre la oración.'),
      ], 'Mira los tres errores más comunes con las voces.'),
      28: {
        antes: [{ elige: '«Algunos padres quieren más tareas. La rectora dice que basta con leer. Yo creo que lo importante es jugar». Según el autor, ¿qué es lo importante?', opciones: [
          no('Más tareas', 'Esa idea tiene dueño: «algunos padres». ¿Es la voz de quien escribe?'),
          no('Leer', '«Dice que» le da esa idea a otra persona. Busca la marca de primera persona.'),
          si('Jugar'),
        ], bien: 'Así se resuelve en el examen.' }],
        despues: [{ vamos: 28, otra: 'Es como un presentador de noticias que pasa el micrófono: primero habla un padre, luego la rectora, y solo al final él dice lo que piensa. «Según el autor» pregunta por ese último turno.' }],
      },
      30: { pistas: ['Mira qué palabra abre la primera oración.', 'La otra persona dice «a mí me sonó igual»: ella no cree que mejoró.'] },
    },
    final: { elige: 'Para cerrar: «El vendedor jura que su mango es el más dulce. Lo probé: estaba ácido». ¿Qué piensa el autor del mango?', opciones: [
      no('Que es el más dulce', 'Esa es la voz del vendedor: «jura que». ¿Qué dice quien lo probó?'),
      no('No da su opinión', 'Sí la da, en primera persona. Busca «probé».'),
      si('Que estaba ácido'),
    ], bien: 'Cada idea tiene dueño: ya sabes buscar sus marcas.' },
    nota: 'Las marcas de voz (comillas, «según», «creo») son las más comunes; un texto también puede dar una idea ajena sin marcarla.',
  };
})();
