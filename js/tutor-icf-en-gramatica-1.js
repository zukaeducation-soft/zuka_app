// Clase con tutor de icf-en-gramatica-1 (los tiempos: pasado, presente perfecto con since y for, was -ing, futuro y if).
// Errores típicos de un hispanohablante: «I have seen him yesterday», «has went», «if it will rain», «since ten years».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-gramatica-1'] = {
    saludo: 'Hoy vas a leer el verbo como un reloj: si ya terminó, si estaba pasando, si llega hasta hoy o si todavía viene. Yo te pregunto primero y tú apuestas.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
    pasos: {
      0: q('«I will cook tonight.» ¿Cuándo cocina?', [
        no('Ayer', 'Para ayer el verbo llevaría -ed. ¿Qué palabra va antes de «cook»?'),
        no('Ahora mismo', 'Para «ahora mismo» haría falta «am» y -ing. Aquí hay otra palabra adelante.'),
        si('Más tarde, en el futuro'),
      ], 'El verbo cuenta cuándo pasa.'),
      2: q('«My grandfather has an old blanket.» ¿Qué tiene el abuelo?', [
        no('Una cobija blanca', '«Blanket» suena a blanco, pero es un falso amigo. ¿Con qué te tapas en la noche?'),
        si('Una cobija vieja'),
        no('Un banco viejo', 'Banco sería «bench» o «bank». «Blanket» es para dormir.'),
      ], 'La gente y las cosas de las historias.'),
      3: q('«We stayed together.» ¿Qué quiere decir «together»?', [
        no('Todo el día', 'No habla de cuánto tiempo. Habla de con quién.'),
        si('Juntos'),
        no('Al otro lado', 'Al otro lado sería separados. «Together» es lo contrario.'),
      ], 'Cómo es algo y cómo pasa.'),
      5: q('«Find» es encontrar. ¿Cómo crees que se dice «encontró»?', [
        no('Finded', 'Este verbo no sigue la regla de -ed. Cambia por dentro.'),
        si('Found'),
        no('Fond', 'Cerca, pero le falta una letra. Piensa en la oficina de objetos perdidos: «lost and…».'),
      ], 'Algunos verbos cambian en el pasado.'),
      6: q('«Please turn off the light.» ¿Qué te piden?', [
        no('Prender la luz', 'Prender es «turn on». «Off» es lo contrario.'),
        si('Apagar la luz'),
        no('Mover la lámpara', '«Turn» sí es girar, pero con «off» cambia el sentido. ¿Qué haces con el interruptor?'),
      ], 'Los demás verbos de las historias.'),
      8: q('«Yesterday I ___ to school.» El verbo es «walk». ¿Qué va?', [
        no('walk', 'Así es de hoy o de siempre. «Yesterday» pide que el verbo cambie.'),
        si('walked'),
        no('will walk', '«Will» mira hacia adelante, pero ayer ya pasó.'),
      ], 'El mismo verbo cambia con el día.'),
      10: q('«The ticket cost ten dollars.» ¿Es de hoy o ya pasó?', [
        no('De hoy, porque no lleva -ed', '«Cost» no cambia en pasado. Para hoy, con «ticket», ¿qué le faltaría al verbo?'),
        si('Ya pasó'),
        no('Es futuro', 'No hay «will». El futuro siempre lo anuncia una palabra.'),
      ], 'Mira solo el verbo.'),
      12: {
        antes: [{ elige: '«I ___ in Medellín since 2015.» Sigues viviendo allá. ¿Qué va?', opciones: [
          no('lived', 'Así la acción terminó. «Since» dice que llega hasta hoy.'),
          si('have lived'),
          no('live', 'En español decimos «vivo aquí desde 2015», pero en inglés «since» pide otra forma.'),
        ], bien: 'Mira cómo la palabra de tiempo escoge el verbo.' }],
        despues: [{ vamos: 12, otra: 'Piensa en un puente: «in 2015» es una isla en el pasado; «since 2015» es un puente que sale de ahí y llega hasta tus pies, hoy.' }],
      },
      14: q('«She ___ eaten.» ¿Qué va?', [
        no('have', 'Con «she», una sola persona, la forma cambia. ¿Qué pasa con «have» y la -s?'),
        si('has'),
        no('is', '«Is» va con -ing o con la pasiva. Con «eaten» va otro ayudante.'),
      ], 'Have, has y el participio.'),
      16: q('«Rosa has studied English for two months.» ¿Sigue estudiando?', [
        no('No, ya terminó', 'Si hubiera terminado, sería «studied» solo. Mira el «has».'),
        si('Sí, llega hasta hoy'),
        no('Todavía no empieza', 'Ya lleva dos meses. Algo ya pasó.'),
      ], '¿Terminó o sigue?'),
      18: {
        antes: [{ elige: '«I ___ dinner when the phone rang.» ¿Qué va?', opciones: [
          no('cooked', 'Así sonaría como si cocinaras después de la llamada. Buscas lo que estaba pasando.'),
          si('was cooking'),
          no('am cooking', 'Es una historia de antes: el teléfono «rang». ¿Va un ayudante de hoy?'),
        ], bien: 'Acción larga y acción corta.' }],
        despues: [{ vamos: 18, otra: 'Piensa en una película: la acción larga es el fondo que corre (alguien cocinando) y la corta es el golpe que la interrumpe (suena el teléfono).' }],
      },
      19: { antes: [{ solo: 'cero', di: 'Dos preguntas: ¿es la acción **larga** o la que interrumpe? ¿El sujeto es **uno** o son **varios**?' }] },
      20: q('Miras el cielo negro y crees que va a llover. ¿Qué dices?', [
        no('It is raining', 'Con -ing sería que ya está lloviendo o es algo fijado. Aquí solo lo crees.'),
        si('It will rain'),
        no('It rains', 'Eso es de siempre, como una costumbre. Tú hablas de lo que viene.'),
      ], 'Varias maneras de hablar del futuro.'),
      21: { pistas: ['Mira en qué mitad está el hueco: la del «if».', 'Esa mitad va en presente, como en español: «si recoges...».'] },
      22: q('«I won\'t be late.» ¿Qué dice?', [
        no('No quiero llegar tarde', '«Won\'t» no es «want». Es la negación del futuro.'),
        si('No llegaré tarde'),
        no('No llegué tarde', 'Para el pasado haría falta «wasn\'t». Esta mira hacia adelante.'),
      ], 'El futuro también se niega.'),
      24: q('«She was singing.» ¿Qué cuenta?', [
        no('Una acción terminada', 'Terminada sería «sang». Aquí hay «was» con -ing.'),
        si('Una acción que estaba en curso'),
        no('Algo que llega hasta hoy', 'Lo que llega hasta hoy lleva «has» o «have».'),
      ], 'El ayudante dice el tiempo.'),
      26: q('«Iván buys an apple. He washes it.» ¿Qué es «it»?', [
        no('Iván', 'Iván es «he», el que lava. «It» es lo lavado.'),
        si('La manzana'),
        no('El agua', 'No se habla de agua. ¿Qué cosa compró Iván?'),
      ], 'Pronombres que evitan repetir.'),
      28: q('«I don\'t live there any more.» ¿Qué dice?', [
        no('Vivo allí más tiempo', '«More» suena a más, pero con «not any» cambia todo. ¿Sigue viviendo allí?'),
        si('Ya no vivo allí'),
        no('Nunca he vivido allí', 'Nunca sería «never». Esta dice que antes sí.'),
      ], 'Decir lo mismo con otras palabras.'),
      30: q('«As a child she planted a tree. Yesterday she saw it again.» ¿Qué pasó primero?', [
        no('Verlo otra vez', '«Yesterday» está cerca de hoy. «As a child» queda mucho más atrás.'),
        si('Sembrarlo'),
        no('No se puede saber', 'Las palabras de tiempo lo dicen. ¿Cuál queda más lejos de hoy?'),
      ], 'Edades, años y palabras de tiempo.'),
      32: q('Frase falsa: «The shop opens at seven». ¿Qué oración del texto buscas?', [
        no('La que dice qué vende la tienda', 'Eso es otro tema. La frase falsa habla de una hora.'),
        si('La que dice a qué hora abre'),
        no('Cualquiera que diga «seven»', 'Si dijera «seven», le daría la razón. Buscas la que cuenta otra cosa.'),
      ], 'La oración que desmiente.'),
      34: {
        antes: [{ elige: '¿Cuál está bien escrita?', opciones: [
          no('I have seen him yesterday', '«Yesterday» cierra el momento. ¿Va con algo que llega hasta hoy?'),
          no('She has went home', 'Después de «has» va la tercera forma. «Went» es la segunda.'),
          si('I saw him yesterday'),
        ], bien: 'Los tropiezos más comunes.' }],
        despues: [{ vamos: 34, otra: 'Piensa en una caja cerrada con fecha: «yesterday», «last year» o «in 2010» la cierran. Si la caja está cerrada, no la puedes conectar con hoy.' }],
      },
      36: q('Son las doce y tu hermano sigue durmiendo. ¿Qué palabra usas?', [
        no('Already', 'Esa dice que algo pasó antes de lo esperado. Él no ha hecho nada todavía.'),
        si('Still'),
        no('Yet', '«Yet» va sobre todo al final de preguntas y negaciones. Aquí la acción sigue.'),
      ], 'Formas casi iguales.'),
      38: q('«When he was twenty, he ___ a doctor.» ¿Qué forma de «become» va?', [
        no('has become', 'Llega hasta hoy, pero «when he was twenty» es un momento cerrado.'),
        si('became'),
        no('becoming', 'Le falta un ayudante y no está en pasado.'),
      ], 'La palabra de tiempo decide.'),
      40: { pistas: ['«For years» une el pasado con hoy.', '«Nobody» cuenta como uno solo, igual que «she».'] },
    },
    final: { elige: 'Para cerrar: «My cousin ___ in Cali for five years, and he still lives there.» ¿Qué va?', opciones: [
      no('lived', 'Así sonaría a que ya se fue. Pero «still lives» dice otra cosa.'),
      no('is living since', 'Copia el español «vive desde», pero en inglés el puente hasta hoy se arma con otro ayudante.'),
      si('has lived'),
    ], bien: 'Terminó, estaba pasando, llega hasta hoy o viene: ya lees el reloj del verbo.' },
    nota: 'Se trabajan los tiempos más comunes. Hay otros, como «had done» o «will have done», que no entran en esta lección.',
  };
})();
