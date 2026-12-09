// Clase con tutor de icf-sc-fuentes-3 (caricatura, símbolos, ironía, razones y recursos en un discurso).
// Antes de cada explicación va una predicción con dibujos y frases cotidianas (un puente, una fila, un concejal).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-fuentes-3'] = {
    saludo: 'Hoy vas a leer dibujos que opinan y discursos que quieren convencerte. Aprenderás a ver qué exageran y qué queda cuando quitas los adornos. Yo pregunto y tú decides.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('En un dibujo, un político es enorme y la gente a su lado es diminuta. ¿Qué crees que quiere decir el autor?', [
        no('Que el político es muy alto', 'Una caricatura no mide estaturas. Si el tamaño es un símbolo, ¿de qué podría ser?'),
        si('Que el político tiene mucho poder y está lejos de la gente'),
        no('Nada: es solo un dibujo gracioso', 'La caricatura hace reír, sí, pero siempre toma partido. ¿Qué te quiere hacer pensar?'),
      ], 'Mira cómo se lee.'),
      2: q('Dibujo: un puente gigante cortado por la mitad, un alcalde sonriente corta la cinta y la gente cruza en canoa. ¿Qué opina el autor?', [
        no('Que el puente quedó muy bonito', 'Mira qué hace la gente para cruzar. ¿Les sirve el puente?'),
        no('Que la gente prefiere la canoa', 'La canoa no es gusto: es lo único que tienen. ¿Por qué no usan el puente?'),
        si('Que se inauguran obras sin terminar'),
      ], 'Fíjate en los tres símbolos.'),
      4: {
        antes: [{ elige: 'Dibujo: una fila que da la vuelta a la manzana. El letrero de la oficina dice «Trámite exprés». ¿Qué se entiende?', opciones: [
          no('Que el trámite es rapidísimo', 'Eso dice el letrero. ¿Qué muestra el dibujo de la fila?'),
          si('Que el trámite es lentísimo'),
          no('Que hay mucha gente feliz', 'Nadie celebra una fila de una cuadra. ¿Qué choca con qué?'),
        ], bien: 'Ese choque tiene nombre. Mira.' }],
        despues: [{ vamos: 4, otra: 'Es como cuando llueve a cántaros y tu amigo dice «¡qué día tan lindo para ir a la playa!». Nadie le cree: lo dice para que entiendas lo contrario.' }],
      },
      6: q('Un candidato dice: «Ellos odian esta ciudad». ¿Eso es una razón para votar por él?', [
        no('Sí: si odian la ciudad, hay que sacarlos', 'Pregúntate qué dato trae la frase. ¿Se puede revisar si alguien «odia» una ciudad?'),
        si('No: ataca a personas y no da ningún dato'),
        no('Sí, si lo dice con mucha fuerza', 'La fuerza de la voz no prueba nada. ¿Qué propone él y con qué lo sostiene?'),
      ], 'Mira cómo se separan razones de recursos.'),
      7: { antes: [{ solo: 'cero', di: 'Hazle tres preguntas a cada frase: ¿habla mal de una persona?, ¿deja solo dos salidas?, ¿trae un dato que se pueda revisar?' }] },
      8: {
        antes: [{ elige: 'Un discurso mezcla una cita de un científico famoso, un dato revisable y un ataque a un rival. ¿Qué sostiene la propuesta?', opciones: [
          no('La cita del famoso', 'Un nombre importante adorna, pero no prueba. ¿Qué pasaría si el famoso se equivocó?'),
          si('El dato que se puede revisar'),
          no('El ataque al rival', 'Hablar mal del otro no dice nada de la propuesta. ¿Qué le da apoyo de verdad?'),
        ], bien: 'Mira cómo queda el esqueleto.' }],
        despues: [{ vamos: 8, otra: 'Piensa en un vendedor que te dice «este celular lo usa un futbolista» y «la otra marca es de gente boba». Ninguna de las dos frases te dice cuánto dura la batería.' }],
      },
      9: { pistas: ['Una razón revisable se puede contar o comprobar.', 'Descarta las frases que se apoyan solo en quién lo dijo.'] },
      11: q('Dibujo: un río lleno de basura con un cartel que dice «Río limpio, gracias a nosotros». ¿Qué critica?', [
        no('Que todos los ríos del país están sucios', 'El dibujo muestra un río, no todos. Busca el choque dentro de la escena.'),
        no('Que hay basura en el río', 'Eso es lo literal. ¿Qué dice el cartel y qué se ve debajo?'),
        si('La propaganda que presume de lo que no cumple'),
      ], 'Mira cómo caen las otras opciones.'),
    },
    final: { elige: 'Para cerrar: un cartel muestra a un estudiante dormido sobre un libro y dice: «Jornada única: más energía para aprender». ¿Qué hace el cartel?', opciones: [
      no('Elogia la jornada única', 'Mira la imagen: ¿el estudiante tiene energía?'),
      si('Usa la ironía para criticarla'),
      no('Informa el horario del colegio', 'No da horas ni datos. ¿Qué choca entre la frase y el dibujo?'),
    ], bien: 'Qué exagera, con qué choca la frase y qué queda sin adornos: así se lee una opinión.' },
    nota: 'Las caricaturas y discursos de los ejemplos son inventados. En la vida real, para entender una caricatura también hay que saber de qué noticia habla.',
  };
})();
