// Clase con tutor de icf-en-avisos-1 (leer avisos y letreros: lugar, regla o dato, sinónimos, EXCEPT y lo que se deduce).
// Errores típicos de un hispanohablante: «exit» por éxito, «push» por halar, «library» por librería, escoger la opción que copia palabras.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-avisos-1'] = {
    saludo: 'Hoy vas a leer **avisos** como los de la calle, el bus o la biblioteca: dónde están, qué te piden y qué dicen con otras palabras. Tú adivinas primero.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8] },
    pasos: {
      0: q('Un letrero dice arriba «CAR PARK» y abajo «Visitors only». ¿Qué parte es el título?', [
        no('«Visitors only»', 'Esa parte dice quién puede. El título dice de qué lugar o asunto se habla.'),
        si('«CAR PARK»'),
        no('Ninguna: los letreros no tienen título', 'Mira cuál va grande y arriba.'),
      ], 'Así se llaman las partes de un aviso.'),
      1: q('En una máquina dice «Out of order». ¿Qué te avisa?', [
        no('Que está desordenada', '«Order» parece «orden», pero junto a «out of» cambia todo. ¿Puedes usar la máquina?'),
        si('Que está dañada'),
        no('Que hay que hacer fila', 'Hacer fila no tiene que ver. Piensa en una máquina que no responde.'),
      ], 'Los avisos se saltan palabras.'),
      3: q('Un estudiante ve «Library» y piensa en comprar cuadernos. ¿Qué es en realidad?', [
        no('Una librería', 'Falso amigo clásico. En ese lugar los libros no se compran: se leen y se prestan.'),
        si('Una biblioteca'),
        no('Una papelería', 'No venden nada. ¿Dónde pides un libro prestado?'),
      ], 'Los lugares que más salen.'),
      5: q('Una señal amarilla dice «Wet paint». ¿Qué crees que te pide?', [
        no('Que pintes la pared', 'Nadie te pide trabajar. El aviso habla de cómo está la pared.'),
        si('Que no la toques: la pintura está fresca'),
        no('Que hay una exposición de cuadros', '«Paint» aquí no son cuadros. «Wet» es mojado: ¿qué pasa si la tocas?'),
      ], 'Qué es un aviso.'),
      7: q('En la puerta de un centro comercial dice «EXIT». ¿Qué es?', [
        no('Éxito', 'Se parecen, pero es un falso amigo. ¿Qué buscas cuando quieres irte del lugar?'),
        si('La salida'),
        no('La entrada', 'La entrada es otra palabra de la lista. Esta es para irte.'),
      ], 'Unas pocas palabras salen en casi todos.'),
      9: q('Un aviso dice «Fasten your seat belt». ¿Dónde lo verías?', [
        no('En un parque', 'En un parque nadie se sienta con cinturón. ¿Qué palabra solo cabe en un sitio?'),
        si('En un carro o un avión'),
        no('En una tienda de ropa', '«Belt» puede ser correa de pantalón, pero «seat belt» va con un asiento que se mueve.'),
      ], 'Una palabra delata el lugar.'),
      12: q('«Do not feed the monkeys.» ¿Qué palabra delata el lugar?', [
        no('«Feed», dar comida', 'Se da comida en muchos sitios: casa, restaurante, granja. ¿Cuál solo cabe en uno?'),
        si('«Monkeys»'),
        no('«Do not»', 'Esa palabra prohíbe, pero sale en avisos de cualquier lugar.'),
      ], 'Busca la palabra delatora.'),
      13: q('Un aviso dice «Please ask the waiter for the menu». ¿Dónde estás?', [
        no('En un hospital', 'En el hospital atienden enfermeras. Aquí piden la carta. ¿Quién la trae?'),
        si('En un restaurante'),
        no('En un salón de clase', 'El profe no trae carta. «Waiter» atiende mesas.'),
      ], 'Personas y cosas que delatan lugares.'),
      15: q('Pregunta: «When does the show start?». ¿Qué te preguntan?', [
        no('Dónde es la función', 'Dónde sería «where». Esta pregunta empieza con otra palabra.'),
        si('A qué hora empieza la función'),
        no('Qué es la función', 'Qué sería «what». Mira la primera palabra.'),
      ], 'Primero entiende la pregunta.'),
      17: q('«No running.» ¿Qué hace este aviso?', [
        no('Informa que no hay carrera hoy', 'Con «no» y un verbo en -ing, el aviso no cuenta una noticia. ¿Qué te pide a ti?'),
        si('Prohíbe correr'),
        no('Pide correr', 'Fíjate en el «no» del comienzo.'),
      ], 'El verbo dice si ordena o informa.'),
      19: {
        antes: [{ elige: '«The office is on the second floor.» ¿Es una regla o un dato?', opciones: [
          no('Una regla', 'Una regla te pide hacer o no hacer algo. ¿Te piden algo aquí?'),
          si('Un dato'),
          no('Una prohibición', 'No hay «no» ni «mustn\'t». Solo te dicen dónde queda algo.'),
        ], bien: 'Míralo con más ejemplos.' }],
        despues: [{ vamos: 19, otra: 'Piensa en el colegio: «Entregar la tarea el lunes» es una orden; «La cafetería abre a las 7» es un dato. Pregúntate si alguien te regañaría.' }],
      },
      20: q('«The match is cancelled.» ¿Qué tipo de aviso es?', [
        no('Regla: te prohíben jugar', 'Nadie te prohíbe nada. Te cuentan qué pasó con el partido.'),
        si('Información: ya no hay partido'),
        no('Regla: tienes que irte', 'No hay verbo que te mande. Solo cuentan una novedad.'),
      ], 'Cada grupo tiene sus señales.'),
      22: q('«Return the books by Monday.» ¿Hasta cuándo puedes devolverlos?', [
        no('Solo el lunes', '«By» aquí no es «el». Piensa en «a más tardar»: ¿sirve el domingo?'),
        si('El lunes o antes'),
        no('Después del lunes', 'Después ya vas tarde. Ese día es el límite.'),
      ], 'Palabras de plazos.'),
      23: q('En un parque: «Dogs must be on a lead». ¿Qué piden?', [
        no('Que los perros vayan adelante', '«Lead» puede ser guiar, pero aquí es una cosa. ¿Qué se le pone a un perro para pasear?'),
        si('Que los perros lleven correa'),
        no('Que los perros no entren', 'Si no pudieran entrar, el aviso lo diría con «no». Aquí entran, pero de cierta forma.'),
      ], 'Palabras del parque.'),
      25: q('«Free entry. Show your card.» ¿Cuánto pagas?', [
        no('Pagas con tarjeta', '«Card» aquí es carné. Y «free» no es libre de hacer lo que quieras...'),
        si('Nada'),
        no('Lo que quieras', '«Free» casi siempre en avisos quiere decir otra cosa. ¿Hay que sacar plata?'),
      ], 'Palabras del museo y del piso mojado.'),
      26: q('«Lost and found.» ¿Qué oficina es?', [
        no('Donde venden cosas usadas', 'No venden. Lo que llega ahí lo perdió alguien.'),
        si('Objetos perdidos'),
        no('Donde reportas un robo', 'No hay ladrones. Alguien perdió algo y otro lo encontró.'),
      ], 'La oficina de objetos perdidos.'),
      28: {
        antes: [{ elige: 'Aviso: «Children under five travel free». Un niño tiene cinco años. ¿Viaja gratis?', opciones: [
          no('Sí, porque dice «five»', 'Que la opción repita el número no basta. Mira qué significa «under» y si un niño de justo cinco años cumple esa condición.'),
          si('No'),
          no('Solo con un adulto', 'El aviso no dice nada de adultos. Concéntrate en «under».'),
        ], bien: 'Mira por qué copiar palabras engaña.' }],
        despues: [{ vamos: 28, otra: 'Es como un amigo que repite tus palabras pero cambia lo que quisiste decir. No importa cuántas palabras coincidan: importa si la idea es la misma.' }],
      },
      29: { antes: [{ solo: 'cero', di: '«Cash» es efectivo: billetes y monedas. Si solo reciben eso, ¿qué no puedes usar?' }] },
      30: q('«The class starts at 8.» ¿Qué palabra puede ir en lugar de «starts»?', [
        no('Stops', 'Esa dice lo contrario. Busca una que diga lo mismo.'),
        si('Begins'),
        no('Ends', 'Esa es el final de la clase, no el comienzo.'),
      ], 'Palabras distintas, misma idea.'),
      31: q('«Please pick up your litter.» ¿Qué te piden?', [
        no('Que escojas tu literatura', '«Litter» no es literatura. Piensa en lo que queda tirado después de un picnic.'),
        si('Que recojas tu basura'),
        no('Que levantes la mano', '«Pick up» sí es levantar, pero ¿qué cosa? Mira la palabra que sigue.'),
      ], 'Verbos de dos palabras.'),
      33: q('Te preguntan qué dicen los avisos EXCEPT. ¿Qué buscas?', [
        no('La frase que más se repite', 'EXCEPT es excepto: busca lo contrario de lo común.'),
        no('La frase más lógica', 'Lo lógico engaña: puede sonar bien y no estar escrito.'),
        si('La frase que ningún aviso dice'),
      ], 'Así se hace, aviso por aviso.'),
      35: q('Aviso: «Bank closed for repairs. Cash machine outside». ¿Qué pasa con «hoy no puedo entrar al banco»?', [
        no('Está escrito', 'Busca «you cannot enter»: no aparece. ¿De dónde sale entonces?'),
        si('Se deduce'),
        no('No aparece', 'Hay una pista fuerte: un banco cerrado. ¿Puedes entrar a algo cerrado?'),
      ], 'Tres casos con avisos.'),
      37: {
        antes: [{ elige: 'Frase falsa: «You can eat in the lab». ¿Qué buscas en los avisos para probarlo?', opciones: [
          no('Cualquier aviso del laboratorio', 'Muchos avisos hablan del laboratorio. Hace falta uno que hable de lo mismo que la frase.'),
          si('Una oración sobre comida que diga lo contrario'),
          no('La misma frase escrita igual', 'Si estuviera escrita igual, sería verdad. Buscas la que la contradice.'),
        ], bien: 'Mira cómo se desmiente.' }],
        despues: [{ vamos: 37, otra: 'Como un árbitro con la repetición: no basta decir «fue falta», hay que mostrar la jugada exacta. Aquí la jugada es la oración que dice lo contrario.' }],
      },
      39: q('«Book your table» en un restaurante. ¿Qué te piden?', [
        no('Que leas un libro en la mesa', '«Book» como cosa es libro, pero aquí va antes de «your table». ¿Qué se hace con una mesa antes de llegar?'),
        si('Que reserves la mesa'),
        no('Que compres la mesa', 'Nadie compra la mesa del restaurante. Piensa en apartarla.'),
      ], 'Los errores más comunes.'),
      41: q('Aviso: «Keep your ticket until the end of your journey». ¿Dónde lo ves?', [
        no('En la taquilla, porque dice «ticket»', 'En la taquilla se compra, no se viaja. La palabra repetida es la trampa.'),
        si('Dentro del tren'),
        no('En un cine, porque hay tiquete', 'Hay tiquete, sí, pero ¿hay «journey» en un cine?'),
      ], 'La palabra repetida puede ser trampa.'),
      43: { pistas: ['Olvídate de «fish»: está en los tres.', 'Mira el verbo: ¿pescar, comprar o comer? Cada uno vive en un lugar.'] },
      44: q('Aviso: «Please turn off your phones during the show». ¿Qué opción dice lo mismo?', [
        no('Phones are sold at the show', 'Repite palabras, pero habla de vender. ¿Es la misma idea?'),
        no('Keep your phone on during the show', '«On» es encendido. ¿El aviso pide eso?'),
        si('Your phone must be off while you watch'),
      ], 'Descarta lo que copia o dice lo contrario.'),
      45: { pistas: ['«Back» es de vuelta.', 'No busques «lunch»: busca la hora.'] },
    },
    final: { elige: 'Para cerrar: «No swimming after 6 p.m. Lifeguard on duty until 6.» ¿Qué frase dice lo mismo?', opciones: [
      no('You can swim all night', 'Mira el «No» y la hora. ¿Se puede nadar de noche?'),
      no('Lifeguards cannot swim after 6', 'Repite palabras, pero cambia de quién habla la regla.'),
      si('You can swim until six, when the lifeguard is there'),
    ], bien: 'Lugar, regla o dato, y la idea antes que las palabras: ya lees cualquier aviso.' },
    nota: 'Las pronunciaciones se escriben como suenan en español («sáin», «miusíam»): son aproximadas.',
  };
})();
