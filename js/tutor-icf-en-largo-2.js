// Clase con tutor de icf-en-largo-2 (quién escribe y para qué, hecho u opinión, «however», el tono y el propósito).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-largo-2'] = {
    saludo: 'Hoy vas a leer detrás de las palabras: quién escribe, para qué y en qué tono, aunque nunca lo diga. Yo pregunto y tú escuchas al autor.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Una carta empieza con «Dear Sir» y la firma una vecina. ¿Qué te dice ese saludo?', [
        no('Que la vecina conoce mucho al lector', 'Entre amigos se escribe «Hi». ¿Le escribirías «Estimado señor» a tu mejor amigo?'),
        si('Que le escribe a alguien con un cargo, con respeto'),
        no('Que la carta es de un hombre', '«Sir» es a quién se le escribe, no quién escribe. ¿Dónde está el nombre de quien escribe?'),
      ], 'Detrás de cada texto hay dos personas. Mira.'),
      2: q('Un texto dice «You should drink more water». ¿Qué quiere quien escribe?', [
        no('Contar una historia', 'Una historia cuenta lo que pasó, como «when I was six». ¿Aquí pasa algo o te dicen qué hacer?'),
        si('Aconsejarte'),
        no('Quejarse', 'Quejarse es decir que algo está mal y no puede seguir. ¿Hay un problema que reclama?'),
      ], 'Cada propósito tiene sus señales.'),
      3: { antes: [{ solo: 'cero', di: 'Fíjate en el verbo de quien escribe: si enseña pasos, **explica**; si dice que algo está mal, **se queja**; si da gracias, **agradece**.' }] },
      4: {
        antes: [{ elige: '«The film lasts two hours. It is too long.» ¿Cuál de las dos es una opinión?', opciones: [
          no('«The film lasts two hours»', 'Esa se puede medir con un reloj. ¿Alguien podría discutirla?'),
          si('«It is too long»'),
          no('Las dos son hechos', 'A unos dos horas les parecen poco y a otros mucho. ¿Eso se mide o se discute?'),
        ], bien: 'Mira cómo separar hechos y opiniones.' }],
        despues: [{ vamos: 4, otra: 'Piensa en un partido: «ganaron 2 a 1» lo dice el marcador; «jugaron horrible» lo dice cada hincha a su modo. El marcador es hecho; el hincha, opinión.' }],
      },
      5: { pistas: ['Busca una frase con la que alguien podría decir «no estoy de acuerdo».', 'Las fechas y los lugares se comprueban; los «should» y los adjetivos fuertes, no.'] },
      6: q('«I understand that phones are useful. However, I am asking for one hour without them.» ¿Qué piensa quien escribe?', [
        no('Que los teléfonos son malos', 'Empieza aceptando algo bueno de ellos. ¿Dice que los quiten del todo?'),
        no('Que los teléfonos son útiles y ya', 'Eso lo reconoce, pero hay un «however» después. ¿Qué viene tras esa palabra?'),
        si('Que son útiles, pero pide una hora sin ellos'),
      ], 'Mira el papel de «however».'),
      7: { pistas: ['«However» es «sin embargo»: lo que viene después pesa más.', 'Le gustan los perros, pero ¿en qué lugar no?'] },
      8: {
        antes: [{ elige: 'Una carta dice «This is the third time I write. I expect an answer this week.» ¿Cómo suena quien escribe?', opciones: [
          no('Emocionado', 'La emoción alegre se nota en cosas como «can\'t wait!». ¿Escribir tres veces da alegría?'),
          si('Molesto y firme'),
          no('Preocupado por alguien', 'La preocupación suena a «I hope… all right». Aquí no teme por nadie: reclama.'),
        ], bien: 'El tono no se dice: se nota.' }],
        despues: [{ vamos: 8, otra: 'Es como un audio de WhatsApp: aunque no diga «estoy bravo», lo notas en cómo habla. En lo escrito, el tono está en las palabras que escoge.' }],
      },
      9: { antes: [{ solo: 'cero', di: '«I\'m afraid I can\'t» no habla de miedo: es una forma suave de decir «lo siento, no puedo».' }] },
      10: q('Un texto habla del calor en un colegio y al final pide a cada estudiante traer una planta. ¿Para qué se escribió?', [
        no('Para describir el edificio del colegio', 'Nombrar el colegio no es describirlo. ¿Habla de salones o de pisos?'),
        no('Para culpar a los estudiantes del calor', 'Menciona un problema, pero ¿acusa a alguien? Mira qué les pide.'),
        si('Para invitar a traer una planta'),
      ], 'Mira cómo el final destapa el propósito.'),
      12: { pistas: ['Las gracias son amables. Pero ¿qué dice de la casa?', '«Still won\'t» es «aún no lo haré».'] },
    },
    final: { elige: 'Para cerrar: «Thank you for the new park. However, it has no lights, and I am worried about the children at night. Please add some.» ¿Qué es?', opciones: [
      no('Una carta enojada contra el parque', 'Empieza dando gracias. ¿Alguien bravo agradece primero?'),
      si('Una carta amable que agradece y pide luces'),
      no('Un texto que explica cómo se hizo el parque', 'No hay pasos ni datos de construcción. Mira qué pide al final.'),
      no('Una opinión de que los parques son peligrosos', 'No habla de todos los parques ni dice que sean peligrosos. Le preocupa algo de este, de noche.'),
    ], bien: 'Quién escribe, con qué tono y para qué: ya escuchas al autor.' },
    nota: 'Las etiquetas de tono (polite, angry, worried) son una ayuda: un mismo texto puede tener más de un tono.',
  };
})();
