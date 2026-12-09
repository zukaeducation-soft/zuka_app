// Clase con tutor de icf-sc-fuentes-1 (qué es una fuente, primaria y secundaria, propósito, contexto y silencios).
// Antes de cada explicación va una predicción con huellas cotidianas (la bisabuela, un aviso, un periódico viejo, un afiche).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-fuentes-1'] = {
    saludo: 'Hoy vas a leer el pasado como un detective: cada fuente es un testigo, y a los testigos se les pregunta quién son, cuándo hablaron y para qué. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Quieres saber cómo vivía tu bisabuela cuando era joven. ¿Qué podría servirte?', [
        no('Solo un libro de historia', 'Un libro ayuda, pero no es lo único. ¿Qué dejó ella misma de su tiempo en los cajones de la casa?'),
        si('Cartas, fotos, recibos y objetos de su época'),
        no('Nada: si no está en internet, no existe', 'Mucho del pasado nunca se subió a internet. ¿Qué guarda un baúl viejo?'),
      ], 'Y cada huella tiene un autor. Mira.'),
      2: q('Sobre 1948 tienes un diario escrito ese año y un libro escrito hoy. ¿Cuál es fuente primaria?', [
        no('El libro, porque es más completo', 'Completo no es lo mismo que cercano. ¿Cuál se escribió mientras pasaban las cosas?'),
        si('El diario de 1948'),
        no('Los dos, porque hablan de 1948', 'Hablar de una época no basta. Fíjate en cuándo se hizo cada uno.'),
      ], 'Y ojo: cercana no quiere decir verdadera.'),
      4: {
        antes: [{ elige: 'Un aviso de 1930 dice: «Compre tierra: aquí no llueve de más». ¿Le crees sin más?', opciones: [
          no('Sí: es de la época', 'Ser de la época no le quita el interés. ¿Qué quería lograr quien pagó el aviso?'),
          si('No: quería vender, hay que compararlo con otras fuentes'),
          no('No: todo aviso viejo es mentira', '«Todo» dice de más. ¿Cómo sabrías si este aviso en particular exagera?'),
        ], bien: 'Mira qué dicen otras dos fuentes del mismo año.' }],
        despues: [{ vamos: 4, otra: 'Es como el anuncio de un apartamento «con vista al mar»: lo escribió quien quiere venderlo. Le crees más cuando un vecino, sin nada que ganar, te dice lo mismo.' }],
      },
      6: q('Un periódico de 1954 dice: «La política no es para damas». ¿Qué conviene hacer al leerlo?', [
        no('Botarlo: es machista', 'Botarlo te deja sin saber cómo pensaba esa época. ¿Qué te dice la frase sobre 1954?'),
        no('Creerle: era la verdad de ese tiempo', 'Era lo que decía ese periódico. ¿Hablaban también las mujeres en él?'),
        si('Ubicarlo en su época y buscar la voz de quienes faltan'),
      ], 'Mira el dato que le da contexto.'),
      8: {
        antes: [{ elige: 'Un afiche del gobierno muestra campos felices y graneros llenos. ¿Para qué pregunta sirve mejor?', opciones: [
          no('Para saber si había pobres', 'Un afiche hecho para convencer esconde lo que no le conviene. ¿Para qué otra pregunta sí es una prueba directa?'),
          si('Para saber qué quería mostrar el gobierno'),
          no('Para nada: tiene interés', 'Hasta lo que exagera dice algo. ¿De quién habla mejor ese afiche?'),
        ], bien: 'La utilidad cambia con la pregunta. Mira.' }],
        despues: [{ vamos: 8, otra: 'Piensa en la foto de perfil de alguien: no prueba cómo es su vida, pero sí muestra cómo quiere que lo vean. Lo mismo pasa con un afiche oficial.' }],
      },
      9: { antes: [{ solo: 'cero', di: 'Pregúntate quién escribió el diario y qué le convenía que se creyera. Con eso sabes de quién habla mejor.' }] },
      10: q('Una investigadora quiere saber cómo vivían las mujeres de un pueblo minero hacia 1900, y solo tiene la nómina de la mina. ¿Le sirve?', [
        no('Sí: es de la época', 'Ser de la época no basta. ¿A quiénes les pagaba la mina en ese tiempo?'),
        no('Sí: es un documento oficial', 'Que sea oficial no la vuelve útil para todo. ¿Aparecen ellas en esa lista?'),
        si('Poco: en esa nómina las mujeres no aparecen'),
      ], 'Fíjate en las trampas de las otras opciones.'),
      11: { pistas: ['Necesitas algo de ese tiempo que haya anotado lo que entraba al puerto.', 'Descarta lo que se escribió después o lo que no habla de mercancías.'] },
    },
    final: { elige: 'Para cerrar: encuentras el diario de un hacendado de 1880 que dice que su hacienda era la mejor del valle. ¿Qué haces?', opciones: [
      no('Le crees: es fuente primaria', 'Primaria quiere decir cercana, no verdadera. ¿Qué le convenía decir a él?'),
      si('Miras quién lo escribió y para qué, y lo comparas con otras voces'),
      no('Lo botas: tenía interés', 'Una fuente interesada todavía dice mucho de quien la hizo. ¿Para qué te sirve?'),
    ], bien: 'Cuándo, quién, para qué y de quién calla: así se interroga a un testigo del pasado.' },
    nota: 'Los documentos de los ejemplos son inventados. Las mujeres votaron por primera vez en Colombia en 1957.',
  };
})();
