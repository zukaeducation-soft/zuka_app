// Clase con tutor de icf-en-base-2 (números, la hora, días, meses, on/at/in, horarios y precios). Los errores son los de un
// hispanohablante: confundir -teen con -ty, leer «half past» al revés, «in Monday» y días sin mayúscula.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-base-2'] = {
    saludo: 'Hoy vas a leer en inglés números, horas, días y precios, como en un aviso de verdad. Antes de cada explicación te pregunto qué crees tú.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 13, 14, 20, 21] },
    pasos: {
      0: q('Del 1 al 12, ¿crees que el inglés arma los números con piezas, como «dieci-séis», o cada uno tiene su palabra?', [
        no('Todos se arman con piezas', 'Incluso en español el once y el doce no se arman: tienen palabra propia. ¿Será distinto en inglés?'),
        si('Cada uno tiene su propia palabra'),
        no('Se dicen igual que en español', 'Algunos se parecen un poco, pero suenan muy distinto. Escucha «uán», «tu», «zri».'),
      ], 'Mira y escucha cada uno.'),
      1: { antes: [{ solo: 'cero', di: 'Recita despacio: one, two, three… y cuenta con los dedos hasta llegar a la palabra pedida.' }] },
      3: q('«Six» es seis. ¿Qué número crees que es «sixteen»?', [
        no('60', 'Las decenas tienen otra terminación. «Teen» suena parecido a «ten», diez: ¿seis más diez?'),
        si('16'),
        no('6', 'Algo se le añadió a «six». ¿Qué significa ese pedazo «teen»?'),
      ], 'El final «teen» es la clave. Mira.'),
      5: {
        antes: [{ elige: '«Four» es cuatro. ¿Cómo crees que se escribe cuarenta?', opciones: [
          no('«fourty», con la «u» de four', 'Es el error más común. Las decenas a veces cambian la palabra base. Mira con cuidado esta.'),
          si('«forty»'),
          no('«fourteen»', 'Esa termina en «teen»: es del 13 al 19. Las decenas tienen otra terminación.'),
        ], bien: 'Mira todas las decenas.' }],
        despues: [{ vamos: 5, otra: 'Piénsalo como apellidos: los «teen» son los hermanos menores, del 13 al 19; los «ty» son los grandes, que van de diez en diez.' }],
      },
      6: { pistas: ['Cuatro barras de diez.'] },
      7: q('«Thirteen» y «thirty» se parecen mucho. ¿Cuál es treinta?', [
        no('«thirteen»', 'Ese termina en «teen», como los del 13 al 19.'),
        si('«thirty»'),
        no('Las dos son treinta', 'Si fueran iguales no tendrían finales distintos. ¿Qué dice cada final?'),
      ]),
      8: { antes: [{ solo: 'cero', di: 'Fíjate solo en el final de cada palabra: «-teen» es del 13 al 19, «-ty» son decenas y sin nada es del 1 al 12.' }] },
      10: q('¿Cómo crees que se dice 23 en inglés?', [
        no('«three-twenty»', 'Esa es la forma del español antiguo o del alemán. En inglés, como en «veintitrés», ¿qué va primero?'),
        si('«twenty-three»'),
        no('«twenty and three»', 'Nada de «and» en medio. Las dos palabras se pegan con otra marca.'),
      ], 'Mira cómo se pegan.'),
      11: { pistas: ['«Sixty» son seis barras.', 'Luego «two»: ¿cuántos cuadritos sueltos?'] },
      13: q('En el reloj, «half» es la mitad. ¿Dónde está la aguja larga a la media hora?', [
        no('En el 12', 'En el 12 la hora está en punto: no ha pasado nada de la vuelta.'),
        no('En el 3', 'En el 3 va un cuarto de vuelta, no la mitad.'),
        si('En el 6'),
      ]),
      14: { pistas: ['«O\'clock» es en punto: la aguja larga arriba.'] },
      15: q('«Quarter past nine.» Si «quarter» es un cuarto y «past» es pasadas, ¿qué hora es?', [
        no('Las 9:45', 'Eso sería un cuarto «para» las diez. «Past» dice que ya pasó la hora: ¿cuánto?'),
        si('Las 9:15'),
        no('Las 9:25', 'Un cuarto de hora no son 25 minutos. ¿Cuánto es la cuarta parte de 60?'),
      ]),
      16: { antes: [{ solo: 'cero', di: 'Pon primero la aguja corta en el 2. Luego la larga: «quarter» es un cuarto de vuelta.' }] },
      17: {
        antes: [{ elige: '«Quarter to five.» ¿Qué hora es?', opciones: [
          no('Las 5:15', 'Esa sería «quarter past five». «To» dice que todavía no llegas a las cinco.'),
          si('Las 4:45'),
          no('Las 5:45', 'Con «to» la hora nombrada aún no llega. ¿Son ya más de las cinco?'),
        ], bien: 'Mira «past» y «to».' }],
        despues: [{ vamos: 17, otra: 'Como un bus que va a la estación «five»: con «past» ya la dejó atrás; con «to» todavía le faltan unos minutos para llegar.' }],
      },
      18: { pistas: ['«Half» son treinta minutos; la hora es la que va después de «past».'] },
      19: { pistas: ['Todavía no son las ocho.', 'Faltan quince minutos: ¿dónde va la aguja larga?'] },
      20: q('«Wednesday» es miércoles. ¿Cómo crees que suena?', [
        no('«uéd-nes-dei», con todas las letras', 'El inglés a veces tiene letras que no se dicen. ¿Cuál podría estar muda?'),
        si('«uénsdei», sin la primera «d»'),
        no('«miércoles», igual que en español', 'Los días tienen nombres propios en inglés. Todos terminan en «day».'),
      ]),
      22: q('En español escribimos «el lunes» con minúscula. ¿Y en inglés «monday»?', [
        no('También con minúscula', 'En inglés días y meses se tratan como nombres propios. ¿Cómo se escriben los nombres?'),
        si('Con mayúscula: Monday'),
        no('Solo al comienzo de la oración', 'No depende del lugar: siempre se escribe igual, como un nombre de persona.'),
      ]),
      23: { pistas: ['Monday es el primero; cuenta hacia adelante.'] },
      24: q('«July» se escribe parecido a julio. ¿Cómo crees que suena?', [
        no('«júli»', 'Así lo leeríamos en español. La «y» final en inglés suena distinto.'),
        si('«yulái»'),
        no('«jóli»', 'Cambiaste la vocal. Mira la «u» y la «y» final.'),
      ]),
      26: q('¿Qué es «half past four»?', [
        no('Un día', 'Los días terminan en «day». ¿Esta palabra termina así?'),
        no('Un mes', 'No es uno de los doce nombres del calendario.'),
        si('Una hora'),
      ]),
      28: q('Un aviso dice «CLOSED». ¿Puedes entrar?', [
        no('Sí: se parece a «closet», un lugar', 'No tiene nada de armario. Piensa en «close the door»: ¿qué haces con la puerta?'),
        si('No: está cerrado'),
        no('Sí, solo los socios', 'No habla de quién: habla del estado del lugar.'),
      ]),
      29: q('En un club, «members» y «visitors». ¿Quiénes son los «visitors»?', [
        no('Los socios', 'Los socios son «members». ¿Quién llega de visita?'),
        si('Los visitantes'),
        no('Los vigilantes', 'Suena parecido, pero mira la raíz «visit»: visitar.'),
      ]),
      30: { pistas: ['Una habla de empezar y otra de un descanso largo del colegio.'] },
      31: {
        antes: [{ elige: '«Te veo ___ Friday.» ¿Qué palabra crees que va con un día?', opciones: [
          no('«in», como «en»', 'Traducir «el viernes» como «en viernes» engaña. El inglés usa una palabra fija para los días.'),
          si('«on»'),
          no('«at»', 'Esa se usa para la hora exacta del reloj. ¿El viernes es una hora?'),
        ], bien: 'Cada una tiene su terreno. Mira.' }],
        despues: [{ vamos: 31, otra: 'Piensa en tamaños: «at» es un punto (una hora), «on» es una hoja del calendario (un día) e «in» es una caja grande (un mes o una parte del día).' }],
      },
      32: { pistas: ['Sunday es día, August es mes y ten o\'clock es hora.'] },
      33: q('«I study ___ Monday to Friday.» ¿Qué va en el hueco?', [
        no('«on», porque viene un día', 'Hay un día, sí, pero mira más adelante: aparece «to». Juntas forman una pareja.'),
        si('«from»'),
        no('«of»', '«Of» es de pero no sirve para tiempos. Aquí es desde… hasta.'),
      ]),
      34: { pistas: ['April es un mes; «half past one» es una hora; y al final hay un «to».'] },
      35: q('Para la noche, ¿crees que se dice «in the night», igual que «in the morning»?', [
        no('Sí, igual que las otras partes', 'Mañana, tarde y anochecer van con «in», pero la noche es la excepción.'),
        si('No: se dice «at night»'),
        no('Se dice «on night»', '«On» es para días del calendario. La noche no es un día.'),
      ]),
      36: q('«Chess class is in the afternoon.» ¿Cuándo es la clase de ajedrez?', [
        no('Por la mañana', '«Morning» es la mañana; aquí dice otra cosa. ¿Qué viene después del mediodía?'),
        si('Por la tarde'),
        no('Por la noche', 'La noche es «night». «After noon» quiere decir después del mediodía.'),
      ]),
      37: { pistas: ['A.m. es antes del mediodía y p.m. después.'] },
      38: q('La boleta cuesta «fifteen thousand». ¿Cuánto es?', [
        no('Cincuenta mil', 'Cincuenta termina en «ty». ¿Cómo termina esta palabra?'),
        si('Quince mil'),
        no('Cinco mil', '«Five» sería cinco. Aquí hay un final extra.'),
      ]),
      39: { pistas: ['Mira el final: ¿-teen o -ty?'] },
      40: q('«The museum is free on Sunday.» ¿Qué crees que quiere decir «free»?', [
        no('Libre de gente, vacío', '«Free» puede ser libre, pero en un aviso de precios dice otra cosa. ¿Cuánto pagas?'),
        si('Gratis'),
        no('Cerrado', 'Cerrado es «closed». «Free» habla de dinero.'),
      ]),
      41: { pistas: ['Busca «players» y el verbo «pay».'] },
      42: q('Preguntan dónde queda la biblioteca y ningún párrafo dice un lugar. ¿Qué haces?', [
        no('Escojo el lugar más lógico', 'Lo lógico no es lo escrito. ¿El texto lo dijo?'),
        si('Digo que el texto no lo dice'),
        no('Tomo el párrafo con más palabras', 'El tamaño no responde. Busca la palabra clave: un lugar.'),
      ]),
      43: { pistas: ['Busca un día, un precio o unas edades.'] },
      44: q('¿Cuál está bien escrito?', [
        no('«in Friday»', 'Con un día va otra palabra. Piensa en la hoja del calendario.'),
        no('«on march»', 'Dos errores: los meses van con «in» y con mayúscula.'),
        si('«in March»'),
      ]),
      45: { pistas: ['Mes con in, hora con at, día con on.'] },
      46: q('Un aviso: «Open Monday to Friday, 8 a.m. to 4 p.m.» ¿Cuándo puedes ir?', [
        no('El sábado a las 10', 'Revisa primero los días: ¿el sábado está entre lunes y viernes?'),
        no('El viernes a las 6 p.m.', 'El día sirve, pero mira la hora: ¿a las seis de la tarde sigue abierto?'),
        si('El miércoles a las 9 a.m.'),
      ]),
      47: { pistas: ['Revisa el día y después «evening».'] },
      48: { pistas: ['«Half past» es y media de la hora que viene después.'] },
    },
    final: { elige: 'Para cerrar: «The pool is open on Saturday from half past seven to ten o\'clock.» ¿Cuándo puedes nadar?', opciones: [
      no('El sábado a las 6:30', 'Mira la hora: «half past seven» es después de las siete. ¿Ya abrió a las 6:30?'),
      no('El domingo a las 8', 'El aviso nombra un solo día con «on». ¿Es el domingo?'),
      si('El sábado a las 8'),
    ], bien: 'Día con «on», hora con «past» y «to», y leer el aviso entero: ya lees horarios.' },
    nota: 'Las pronunciaciones con letras del español son aproximadas. En el inglés de Estados Unidos también se dice la hora con cifras, como «nine fifteen».',
  };
})();
