// Clase con tutor de icf-en-base-4 (verbos, órdenes, don't, can, must, letreros con No + -ing). Errores de hispanohablante:
// poner sujeto o «to» en la orden, confundir «can» con «can't», «mustn't» = no hace falta, y «No smoke».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-base-4'] = {
    saludo: 'Hoy vas a leer letreros y reglas en inglés: qué te mandan, qué te prohíben y qué te dejan hacer. Antes de cada explicación, adivina tú.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
    pasos: {
      0: q('Un letrero dice «STOP». ¿Qué te pide?', [
        no('Que sigas rápido', 'Es al revés. Piensa en la señal roja de tránsito que tiene esa palabra.'),
        si('Que te detengas'),
        no('Que esperes tu turno en fila', 'Esperar en fila es otra palabra. Este pide algo más corto y directo.'),
      ], 'Mira otras acciones.'),
      1: { pistas: ['Dos son contrarios, como lo que haces con una puerta.'] },
      2: q('«Walk slowly» está en el pasillo de un hospital. ¿Qué te pide?', [
        no('Corre', 'Correr es «run». ¿Qué pide el «slowly», que suena a lento?'),
        si('Camina despacio'),
        no('Habla en voz baja', 'Hablar es «talk». Aquí se trata de los pies.'),
      ]),
      3: { pistas: ['Piensa en cuáles te mueven de un lugar a otro.'] },
      4: q('«Wear a uniform.» ¿Qué te piden?', [
        no('Lava el uniforme', 'Lavar es «wash». «Wear» tiene que ver con tu cuerpo.'),
        si('Usa uniforme puesto'),
        no('Trae el uniforme en la maleta', 'Traer es «bring». «Wear» es llevarlo encima.'),
      ]),
      5: q('En la piscina dice «Wear a helmet» en la zona de bicis. ¿Qué es un «helmet»?', [
        no('Un chaleco', 'Se usa para proteger, sí, pero en otra parte del cuerpo. ¿Qué protege una bici en una caída?'),
        si('Un casco'),
        no('Un guante', 'Los guantes son para las manos. Piensa en la cabeza.'),
      ]),
      6: { pistas: ['Uno se hace con la ropa y otro con un aparato.'] },
      7: q('En español decimos «cierra la ventana» sin «tú». ¿Cómo crees que es la orden en inglés?', [
        no('«You close the window»', 'Eso suena a describir lo que haces, no a ordenar. ¿Qué pasa si quitas el «you»?'),
        si('«Close the window»'),
        no('«To close the window»', 'El «to» es para el nombre del verbo, no para mandar.'),
      ]),
      8: { antes: [{ solo: 'cero', di: 'En una orden, la primera palabra es el verbo. Traduce solo esa y ya sabes qué te piden.' }] },
      9: q('«You must pay.» Comparada con «You can pay», ¿qué cambia?', [
        no('Nada: las dos son iguales', 'Una te deja escoger y la otra no. ¿Cuál suena a obligación?'),
        si('Con «must» no tienes opción'),
        no('Con «must» pagas menos', 'No dice nada del precio: habla de si es obligatorio o no.'),
      ]),
      10: { pistas: ['Busca la que te deja escoger.'] },
      11: q('Un letrero de piscina: «Pets are not allowed». ¿Quiénes no pueden entrar?', [
        no('Los niños', 'Los niños son «children». «Pets» son de otra especie.'),
        si('Las mascotas'),
        no('Los objetos de vidrio', 'El vidrio es «glass». «Pets» respiran y ladran.'),
      ]),
      12: { pistas: ['Una es una persona, otra un material, otra animales y otra sirve para secarse.'] },
      13: q('Para decir «no abras la puerta», ¿cuál crees que está bien?', [
        no('«No open the door»', 'Así se dice en español, pero en inglés la orden negativa necesita otra palabrita.'),
        si('«Don\'t open the door»'),
        no('«Open not the door»', 'Ese orden es raro hasta en inglés. La negación va al comienzo.'),
      ]),
      14: { pistas: ['Busca la palabra que niega al comienzo.'] },
      15: q('«Please don\'t sit here.» El «please» lo hace amable. ¿Te piden sentarte?', [
        no('Sí, porque dice «please»', '«Please» solo suaviza. Fíjate en lo que viene justo antes del verbo.'),
        si('No, te piden que no te sientes'),
        no('Solo si hay puesto', 'No pone condiciones. Mira la palabra que niega.'),
      ]),
      16: { pistas: ['Mira la primera palabra de cada aviso.'] },
      17: q('«You can\'t swim here.» ¿Qué dice?', [
        no('Puedes nadar aquí', 'Mira el final de «can»: hay un «n\'t» pegado. ¿Qué hace esa terminación?'),
        si('No puedes nadar aquí'),
        no('No sabes nadar', '«Can» puede hablar de habilidad, pero con «here» habla de un lugar. ¿Es permiso o no?'),
      ]),
      18: { pistas: ['Mira si hay «n\'t» y de quién se habla.'] },
      19: {
        antes: [{ elige: '«Visitors mustn\'t run.» ¿Qué quiere decir?', opciones: [
          no('No hace falta que corran', 'Es la trampa más común. «Mustn\'t» no quita la obligación: la vuelve otra cosa más fuerte.'),
          si('Está prohibido que corran'),
          no('Deben correr', 'Hay un «n\'t» pegado. ¿Qué hace la negación con el deber?'),
        ], bien: 'Mira las tres palabras juntas.' }],
        despues: [{ vamos: 19, otra: 'Piensa en un semáforo: «must» es la flecha verde que te obliga a girar, «mustn\'t» es la luz roja y «can» es el paso libre si quieres.' }],
      },
      20: { pistas: ['Busca «must» sin terminación negativa.'] },
      21: {
        antes: [{ elige: '«The grass is green.» ¿Qué hace esta frase?', opciones: [
          no('Manda pisar el pasto', 'No empieza con un verbo de acción. ¿Te pide algo?'),
          no('Prohíbe pisar el pasto', 'No hay «Don\'t», «can\'t» ni «No». ¿Te frena?'),
          si('Solo informa cómo es el pasto'),
        ], bien: 'Cada frase hace una de cuatro cosas.' }],
        despues: [{ vamos: 21, otra: 'Como un portero: a veces te dice «pasa» (orden), «no pasas» (prohíbe), «puedes pasar si quieres» (permite) o solo «hoy hace frío» (informa).' }],
      },
      22: { antes: [{ solo: 'cero', di: 'Busca la palabra que manda: un verbo al comienzo, «can», «can\'t» o nada de eso.' }] },
      23: q('Un letrero dice solo «Staff only». ¿Qué quiere decir?', [
        no('Solo hay un empleado', '«Only» no cuenta personas: limita quién puede hacer algo.'),
        si('Solo entra el personal'),
        no('El personal no puede entrar', 'No hay negación. «Only» deja entrar a unos y deja fuera a los demás.'),
      ]),
      24: { pistas: ['«Only» limita, «No» prohíbe y «please» pide.'] },
      25: q('¿Cuál crees que es el letrero correcto para prohibir fumar?', [
        no('«No smoke»', 'Casi. Con «No» el verbo cambia su terminación.'),
        si('«No smoking»'),
        no('«Don\'t smoking»', 'Con «Don\'t» el verbo va sin cambios. La terminación «ing» va con otra palabra.'),
      ]),
      26: { pistas: ['Quita «ing» y reconoce el verbo.'] },
      27: q('«Players must arrive early.» ¿Qué palabra manda aquí?', [
        no('«Players»', 'Esa dice a quién va la regla, no qué tipo de regla es.'),
        si('«must»'),
        no('«early»', 'Esa dice cuándo. Busca la palabra que obliga, permite o prohíbe.'),
      ]),
      28: { pistas: ['Empieza por la palabra que manda en cada letrero.'] },
      29: {
        antes: [{ elige: '«The door ___ be closed.» La puerta tiene que estar cerrada. ¿Qué va?', opciones: [
          no('«can»', 'Esa da permiso, como «si quieres». ¿La regla te deja escoger?'),
          si('«must»'),
          no('«don\'t»', 'Esa va al comienzo de una orden. Aquí ya hay sujeto: «The door».'),
        ], bien: 'Primero decide si permite, prohíbe u obliga.' }],
      },
      30: { pistas: ['Lee primero lo que va entre paréntesis: dice si permite, prohíbe u obliga.'] },
      31: q('Buscas lo que SÍ puedes hacer. ¿Cuál frase lo dice?', [
        no('«You can\'t eat here»', 'Mira el final de «can»: lleva algo pegado que la vuelve prohibición.'),
        si('«You can use the computers»'),
        no('«You must speak quietly»', 'Esa no te deja escoger: es obligación.'),
      ]),
      32: { pistas: ['Descarta la que niega y la que obliga.'] },
      33: q('Te preguntan si hay regla sobre los celulares, y ningún párrafo dice «phone». ¿Qué respondes?', [
        no('Que están prohibidos, como en casi todo lugar', 'Eso es lo que pasa en muchos sitios, no lo que dice el texto. ¿Está escrito?'),
        si('Que el texto no tiene esa regla'),
        no('Que están permitidos', 'Si no se habla de ellos, tampoco se permiten por escrito.'),
      ]),
      34: { pistas: ['Busca en cada párrafo una cosa que conozcas.'] },
      35: {
        antes: [{ elige: 'El texto dice: «The bakery is closed on Sunday.» ¿Qué pasa con «You can\'t buy bread there on Sunday»?', opciones: [
          no('Está escrito', 'Busca «buy» o «bread»: ¿aparecen?'),
          si('Se deduce'),
          no('No aparece', 'Piensa: si está cerrada, ¿puedes comprar?'),
        ], bien: 'Mira las tres clases.' }],
      },
      36: { antes: [{ solo: 'cero', di: 'Si el parque está cerrado, ¿se puede jugar en él? Esa es la que sale de pensar.' }] },
      37: q('¿Cuál está bien escrita?', [
        no('«You can to sit here»', 'Después de «can» sobra una palabrita. ¿Cuál?'),
        no('«You must to pay»', 'Igual que con «can»: después de «must» el verbo va solo.'),
        si('«You can sit here»'),
      ]),
      38: { pistas: ['Fíjate si sobra la palabra «to».'] },
      39: q('Un letrero dice «The film starts at 7». ¿Dónde lo verías?', [
        no('En un paradero de bus', 'Allí empiezan rutas, no películas.'),
        si('En un cine'),
        no('En un parque', 'En el parque no hay funciones. ¿Dónde se ve un «film»?'),
      ]),
      40: { pistas: ['¿Dónde te prestan libros?'] },
      41: { pistas: ['Fíjate en «n\'t» después de «must».'] },
    },
    final: { elige: 'Para cerrar: en el gimnasio hay tres letreros: «Wear sports shoes», «No eating» y «You can use the towels». ¿Qué dicen?', opciones: [
      no('Puedes usar tenis, puedes comer y debes usar toalla', 'Revisa cada palabra que manda: un verbo al comienzo no es opcional, y «No» no permite.'),
      si('Debes usar tenis, no se come y puedes usar toallas'),
      no('No uses tenis, come aquí y no toques las toallas', 'Ninguno de los tres lleva «Don\'t». Mira de nuevo cuál prohíbe.'),
    ], bien: 'Orden, prohibición y permiso: ya lees cualquier letrero.' },
    nota: '«Mustn\'t» es más de Inglaterra; en Estados Unidos se oye más «can\'t» o «don\'t» para prohibir.',
  };
})();
