// Clase con tutor de icf-en-palabras-2 (el cuerpo, «me duele», males, quién atiende, recetas y órdenes del cuerpo).
// Errores de hispanohablante: «The head hurts me», «my eyes hurts», «teeths», confundir left y right o hand y head.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-en-palabras-2'] = {
    saludo: 'Hoy vas a hablar del cuerpo en inglés: decir qué te duele, a quién ir y entender una receta. Primero adivinas tú; luego lo vemos.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6, 7] },
    pasos: {
      0: q('«Sick» es enfermo. ¿Cuál crees que es lo contrario?', [
        no('«busy»', '«Busy» es ocupado: tiene mucho que hacer, no habla de salud.'),
        si('«healthy»'),
        no('«nurse»', 'Esa es una persona que te cuida, no cómo estás.'),
      ]),
      1: q('«Many students wait near her door.» ¿Qué hacen los estudiantes?', [
        no('Entran por su puerta', 'Entrar es «come in». «Wait» es otra cosa que haces en una fila.'),
        si('Esperan cerca de su puerta'),
        no('Preguntan por ella', 'Preguntar es «ask». Mira el verbo justo después de «students».'),
      ]),
      2: q('La enfermera pregunta «What is the matter?». ¿Qué quiere saber?', [
        no('De qué está hecho algo', 'Es un falso amigo de «materia». En una enfermería, ¿qué te preguntan primero?'),
        si('Qué te pasa'),
        no('Qué hora es', 'La hora se pregunta con «time». Ella quiere saber de tu malestar.'),
      ]),
      3: { pistas: ['Una es una acción, otra une dos ideas y otra es lo contrario de enfermo.'] },
      4: q('«Tooth» es un diente. ¿Cómo crees que se dice «dientes»?', [
        no('«tooths»', 'Es lo lógico, pero esta palabra es rebelde: no agrega «s», cambia por dentro.'),
        si('«teeth»'),
        no('«toothes»', 'Tampoco agrega «es». Fíjate en las vocales del medio.'),
      ]),
      5: { pistas: ['Una huele, otra ve y otra come.'] },
      6: q('«Foot» es un pie. ¿Y dos pies?', [
        no('«foots»', 'Como «tooth», esta también es rebelde: cambia sus vocales.'),
        si('«feet»'),
        no('«footes»', 'No agrega letras al final. Piensa en lo que pasó con los dientes.'),
      ]),
      7: { pistas: ['Piensa dónde está cada una en el muñeco.'] },
      8: q('«Knee» se escribe con «k». ¿Cómo crees que suena?', [
        no('«kní», con la k', 'En inglés esa «k» antes de «n» está muda, como la «h» del español.'),
        si('«ni», sin la k'),
        no('«kéne»', 'Ni la «k» ni la «e» final suenan. Prueba con un sonido corto.'),
      ]),
      9: q('«I hear with my ___.» ¿Qué parte va?', [
        no('«eyes»', 'Con los ojos ves, «I see». ¿Con qué oyes?'),
        si('«ears»'),
        no('«hands»', 'Con las manos escribes o tocas.'),
      ], 'Une cada parte con lo que hace.'),
      10: { pistas: ['Una dobla la pierna, otra une el brazo y otra está en la mano.'] },
      11: { pistas: ['Dos de ellas quedan arriba de la cintura.'] },
      12: {
        antes: [{ elige: 'Quieres decir «me duele el brazo». ¿Cuál crees que está bien?', opciones: [
          no('«The arm hurts me»', 'Es traducir palabra a palabra desde el español. En inglés el brazo es «tuyo» y él duele solo.'),
          si('«My arm hurts»'),
          no('«I hurt the arm»', 'Eso sería que tú lastimaste el brazo, como un golpe que diste.'),
        ], bien: 'Mira el orden inglés.' }],
        despues: [{ vamos: 12, otra: 'Piénsalo como el carro que «hace ruido»: en inglés la parte es la que se queja. «My arm hurts»: mi brazo se queja.' }],
      },
      13: { pistas: ['Con varias partes, el verbo va sin «s».'] },
      14: { antes: [{ solo: 'cero', di: '«How long» pregunta cuánto tiempo hace. Primero responde qué te duele y luego desde cuándo.' }] },
      15: q('«My teeth ___.» ¿«Hurt» o «hurts»?', [
        no('«hurts», porque «teeth» no lleva «s»', '«Teeth» no tiene «s», pero ya es plural: son varios dientes.'),
        si('«hurt»'),
        no('Las dos sirven', 'El verbo depende de cuántas partes duelen. ¿Uno o varios dientes?'),
      ]),
      16: q('Tu hermano tiene gripa. ¿Cuál está bien?', [
        no('«He have a cold»', 'Con «he» el verbo «have» cambia de forma. ¿Cómo?'),
        si('«He has a cold»'),
        no('«He is a cold»', 'Él no «es» una gripa: la tiene.'),
      ]),
      17: { pistas: ['«Tooth» es muela o diente; «ache» es dolor.'] },
      18: { pistas: ['Son varios dedos.'] },
      19: q('Necesitas comprar un jarabe. ¿A quién le pides?', [
        no('Al «doctor»', 'El médico te revisa y receta, pero no vende.'),
        si('Al «pharmacist»'),
        no('Al «dentist»', 'Ese solo cuida dientes.'),
      ]),
      20: { pistas: ['Cada persona se ocupa de una cosa distinta.'] },
      21: q('Te duele una muela. ¿A quién vas?', [
        no('Al «pharmacist»', 'Puede venderte algo para el dolor, pero no te arregla la muela.'),
        no('Al «doctor»', 'El médico general atiende el cuerpo. Para muelas hay un especialista.'),
        si('Al «dentist»'),
      ]),
      22: q('Te diste un golpe y se hinchó. La enfermera dice «Put some ice on it». ¿Qué te pone?', [
        no('Una pastilla', 'La pastilla es «pill». Esto se pone encima y está frío.'),
        si('Hielo'),
        no('Jarabe', 'El jarabe es «syrup» y se toma con cuchara.'),
      ]),
      23: { pistas: ['Dientes, todo el cuerpo o comprar.'] },
      24: { pistas: ['Es un líquido para la tos.'] },
      25: q('La receta dice «Take it twice a day». ¿Cuántas veces al día?', [
        no('Una vez', 'Una vez es «once». «Twice» suena parecido a «two».'),
        si('Dos veces'),
        no('Cada dos horas', 'Eso sería «every two hours». «Twice a day» cuenta veces en el día.'),
      ]),
      26: {
        antes: [{ elige: '«Every four hours», empezando a las 8:00. ¿Cuándo es la tercera toma?', opciones: [
          no('A las 12:00', 'Esa es la segunda. Cuenta otra vez desde ahí.'),
          si('A las 16:00'),
          no('A las 20:00', 'Esa sería la cuarta. Cuenta: 8:00 es la primera.'),
        ], bien: 'Mira cómo se cuenta.' }],
        despues: [{ vamos: 26, otra: 'Como el bus que pasa cada cuatro horas por el paradero: anotas la primera salida y vas sumando cuatro cada vez.' }],
      },
      27: q('«Drink water and rest in bed.» ¿Qué te piden?', [
        no('Comer y salir a caminar', 'Comer es «eat». «Rest in bed» es lo contrario de salir.'),
        si('Tomar agua y descansar en cama'),
        no('Tomar el remedio en el desayuno', 'Desayuno es «breakfast»; no aparece aquí.'),
      ]),
      28: { pistas: ['Once, twice y three times.'] },
      29: q('El médico dice «Open your mouth». ¿Qué haces?', [
        no('Cierro la boca', 'Cerrar es «close». «Open» es lo contrario.'),
        si('Abro la boca'),
        no('Me toco la boca', 'Tocar es «touch». Mira el verbo del comienzo.'),
      ]),
      30: { pistas: ['Mira el verbo y después la parte del cuerpo.'] },
      31: q('«Raise your left hand.» ¿Qué haces?', [
        no('Levanto la mano derecha', 'Derecha es «right». «Left» es la otra.'),
        si('Levanto la mano izquierda'),
        no('Doblo la mano izquierda', 'Doblar es «bend». «Raise» es subir.'),
      ]),
      32: {
        antes: [{ elige: '«Put your right hand on your stomach.» ¿Dónde pones la mano derecha?', opciones: [
          no('En la cabeza', 'La cabeza es «head». Busca la última parte de la orden.'),
          si('Sobre el estómago'),
          no('En la espalda', 'La espalda es «back». Lee la palabra después de «on your».'),
        ], bien: 'Mira los tres pasos.' }],
        despues: [{ vamos: 32, otra: 'Como una receta de cocina: primero el verbo (qué haces), luego el lado (cuál), luego la parte y al final dónde. Un ingrediente a la vez.' }],
      },
      33: q('«The children wash their hands.» ¿Las manos de quién?', [
        no('Las del profesor', 'Si fueran de él diría «his». «Their» mira a un grupo.'),
        si('Las de los niños'),
        no('Las de ella', 'Las de ella serían «her hands».'),
      ]),
      34: { pistas: ['Mira el verbo y luego el lado.'] },
      35: { antes: [{ solo: 'cero', di: 'Doblar es «bend», derecha es «right» y rodilla es «knee». Busca la orden que tiene las tres.' }] },
      36: q('¿Cuál está bien?', [
        no('«The head hurts me»', 'Es la forma del español. En inglés la parte lleva «my» y duele sola.'),
        si('«My head hurts»'),
        no('«My hand hurts», si te duele la cabeza', 'Ojo, «hand» es mano. Se parecen pero son partes distintas.'),
      ]),
      37: { pistas: ['Dos se parecen: mira las letras del medio.'] },
      38: q('«What\'s the matter?» ¿Cuál es la mejor respuesta?', [
        no('«It\'s ten o\'clock»', 'Eso responde la hora. Te preguntaron otra cosa.'),
        si('«My leg hurts»'),
        no('«Yes, I am»', 'Esa contesta una pregunta de sí o no. Esta pide que cuentes algo.'),
      ]),
      39: { pistas: ['Te preguntan si necesitas ayuda porque te ves enfermo.'] },
      40: { pistas: ['«Tooth» es diente o muela.'] },
    },
    final: { elige: 'Para cerrar: tu prima tiene tos y le duelen los ojos. ¿Qué dices?', opciones: [
      no('«She have a cough and the eyes hurt her»', 'Con «she» va «has», y en inglés la parte lleva «her» delante y duele sola.'),
      no('«She has a cough and her eyes hurts»', 'Casi. Los ojos son dos: ¿el verbo lleva «s»?'),
      si('«She has a cough and her eyes hurt»'),
    ], bien: 'El mal con «has», la parte con su dueño y el verbo según cuántas: ya cuentas qué te pasa.' },
    nota: '«Cold» es resfriado; en Colombia lo llamamos gripa, aunque la gripa fuerte en inglés es «flu».',
  };
})();
