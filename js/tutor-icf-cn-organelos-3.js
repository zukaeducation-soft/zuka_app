// Clase con tutor de icf-cn-organelos-3 (fotosíntesis: de dónde sale la materia de una planta, cloroplastos, luz, día y noche).
// Las preguntas parten de ideas previas reales: «la planta come tierra», «de noche no respira», «la luz pesa».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-organelos-3'] = {
    saludo: 'Hoy vas a descubrir de dónde saca un árbol los kilos que pesa, si nunca come. Yo te pregunto primero y luego lo miramos en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: {
        antes: [{ elige: 'Un arbolito de 2 kilos crece en una matera y años después pesa 70. ¿Qué crees que le pasó a la tierra de la matera?', opciones: [
          no('Perdió unos 68 kilos', 'Si la planta se comiera la tierra, la matera quedaría casi vacía. ¿Has visto materas que se vacíen al crecer la mata?'),
          si('Casi no perdió peso'),
          no('Ganó peso, como la planta', 'Las raíces no le agregan tierra a la matera. ¿De dónde saldría ese peso extra?'),
        ], bien: 'Entonces el peso salió de otro lado. Mira el experimento.' }],
        despues: [{ vamos: 0, otra: 'Piensa en un pastelero: la harina y el agua forman la torta; el horno pone la energía. Para la planta, el agua y un gas del aire son la harina; la luz es el horno.' }],
      },
      1: { antes: [{ solo: 'cero', di: 'Un micrómetro (µm) es una milésima de milímetro. No importa lo pequeño: para saber cuántos caben en fila, divides el largo total entre el largo de uno.' }] },
      2: { pistas: ['La luz se nota, pero ¿una linterna pesa más cuando está encendida?', 'Busca las dos cosas materiales que entran a la planta: una por la raíz y otra por la hoja.'] },
      3: q('Una planta toma cosas del suelo y del aire. ¿Por dónde crees que entra el gas que usa?', [
        no('Por la raíz, junto con el agua', 'La raíz está enterrada, lejos del aire. ¿Qué parte de la planta está bañada en aire todo el día?'),
        si('Por poros diminutos de las hojas'),
        no('Por las flores', 'Muchas plantas pasan meses sin flores y siguen creciendo. ¿Qué parte tienen siempre al aire?'),
      ], 'Cada cosa tiene su puerta. Mira.'),
      5: {
        antes: [{ elige: 'La planta fabrica azúcar con agua y CO₂ usando luz. ¿Qué gas crees que suelta al aire mientras tanto?', opciones: [
          no('Dióxido de carbono', 'Ese gas es justo uno de los ingredientes. ¿Una cocina bota la harina que necesita para la torta?'),
          si('Oxígeno'),
          no('Ningún gas', 'Si no soltara nada, ¿de dónde vendrían las burbujas que salen de una planta de acuario al sol?'),
        ], bien: 'Esa es la receta completa.' }],
        despues: [{ vamos: 5, otra: 'Es como armar fichas de lego: separas las piezas del CO₂ y del agua y las vuelves a unir de otra forma. Lo que sobra sale como oxígeno.' }],
      },
      6: { pistas: ['Tú inhalas oxígeno y exhalas dióxido de carbono. La fotosíntesis va al revés.'] },
      7: q('La luz llega a la hoja. ¿Qué crees que le aporta a la planta?', [
        no('Materia: por eso crece', 'Si la luz trajera materia, un cuarto iluminado se llenaría de algo. ¿Una lámpara encendida pierde peso?'),
        si('Energía para hacer la reacción'),
        no('Agua, porque calienta', 'El calor más bien seca. El agua tiene su propia puerta, abajo en el suelo.'),
      ]),
      8: { antes: [{ solo: 'cero', di: 'Pregúntate de cada cosa: ¿viene del aire o del suelo? Lo del aire usa los estomas; lo del suelo, la raíz.' }] },
      9: q('Las hojas son verdes. ¿Qué crees que pasa con la luz verde que les llega?', [
        no('La absorben toda: por eso son verdes', 'Si se tragaran el verde, no lo veríamos. Vemos el color que llega a nuestros ojos. ¿De dónde viene?'),
        si('La reflejan más que las otras'),
        no('El color no tiene que ver con la luz', 'Un objeto se ve de un color por la luz que devuelve. ¿Qué devuelve una hoja?'),
      ], 'El pigmento verde tiene nombre. Mira dónde está.'),
      11: q('¿Crees que la raíz de una zanahoria, enterrada, hace fotosíntesis?', [
        no('Sí, todas las células de la planta la hacen', 'La receta necesita luz. ¿Cuánta luz llega bajo la tierra?'),
        no('Sí, porque es anaranjada y tiene pigmento', 'No cualquier pigmento sirve: hace falta el verde que capta la luz, y además luz.'),
        si('No, está a oscuras y no tiene cloroplastos'),
      ]),
      12: { pistas: ['El cactus casi no tiene hojas; mira qué parte suya es verde.', 'Del nabo, lo blanco crece bajo tierra. ¿Qué parte queda arriba, al sol?'] },
      13: {
        antes: [{ elige: 'Acercas una lámpara a una planta de acuario cada vez más. ¿Qué crees que pasa con las burbujas?', opciones: [
          no('Suben sin parar mientras más cerca', 'Una fábrica con más energía produce más, pero ¿si se le acaba otro ingrediente?'),
          si('Suben, pero llega un punto en que casi no aumentan'),
          no('No cambian: la luz no influye', 'Sin luz la receta no corre. ¿Puede dar igual tener más o menos?'),
        ], bien: 'Mira el experimento.' }],
        despues: [{ vamos: 13, otra: 'Es como una panadería: con más hornos hace más pan, hasta que se le acaba la harina. Ahí ya no sirve otro horno.' }],
      },
      15: q('Tres vasos iguales con planta dan 22, 11 y 4 burbujas por minuto. Solo cambió la lámpara. ¿Cuál tenía la lámpara más cerca?', [
        no('El de 4: la luz cerca calienta y frena', 'Aquí lo único distinto fue la luz. ¿Más luz hace la receta más lenta o más rápida?'),
        si('El de 22'),
        no('No se puede saber', 'Sí se puede: cambió una sola cosa. Liga cada conteo con cuánta luz recibe.'),
      ]),
      16: { pistas: ['Primero ordena 5, 12 y 19 de mayor a menor.'] },
      17: q('Es de noche y una planta está a oscuras. ¿Qué crees que hace?', [
        no('Nada: duerme sin gastar', 'Sus células siguen vivas. Tú duermes y sigues respirando, ¿no?'),
        no('Fotosíntesis más lenta', 'La fotosíntesis necesita la energía de la luz. ¿Hay algo de luz en la oscuridad total?'),
        si('Sigue respirando'),
      ], 'Y de día pasa algo más. Mira.'),
      19: q('Con mucho sol, la planta respira y hace fotosíntesis a la vez. En total, ¿qué gas sale de la hoja?', [
        no('Dióxido de carbono, porque respira', 'Respira, sí, pero la fotosíntesis gasta ese gas más rápido. ¿Cuál de los dos va más rápido con sol fuerte?'),
        si('Oxígeno'),
        no('Ninguno: se compensan exacto', 'Con mucho sol no van a la par: uno de los procesos corre mucho más. Mira cuál.'),
      ]),
      20: { antes: [{ solo: 'cero', di: 'En el armario no hay luz. Pregúntate: ¿qué proceso sigue y cuál se detiene?' }] },
      21: q('Una planta hace fotosíntesis y luego respira. ¿Qué crees que gasta la respiración?', [
        no('Agua y CO₂', 'Esos son los ingredientes de la fotosíntesis. La respiración gasta lo que la fotosíntesis produce.'),
        si('Glucosa y oxígeno'),
        no('Luz', 'La luz no se guarda en un frasco para usarla luego. La respiración usa algo que se fabricó con ella.'),
      ], 'Lo que sale de un proceso entra en el otro. Mira el ciclo.'),
      23: q('La planta fabrica glucosa. ¿Qué crees que hace con ella?', [
        no('Solo la gasta para tener energía', 'Una papa guarda mucho alimento y la madera es dura. ¿De qué estarían hechas?'),
        si('La gasta, la guarda y construye con ella'),
        no('La bota a la tierra', 'Fabricar azúcar le cuesta energía. ¿Para qué la botaría?'),
      ]),
      24: { pistas: ['La yuca es alimento guardado para después.', 'El tronco necesita algo duro para sus paredes.'] },
      25: q('Una compañera dice: «la planta saca su comida de la tierra». ¿Qué le responderías?', [
        no('Tiene razón: por eso se abona', 'El abono trae sales para hacer proteínas, pero ¿recuerdas cuánto bajó la tierra del sauce?'),
        si('No: fabrica su materia con agua y CO₂'),
        no('Tiene razón: la come por la raíz', 'Si así fuera, la matera se vaciaría. Recuerda el experimento del principio.'),
      ], 'Ese es el primer error de la lista. Mira los demás.'),
      26: { pistas: ['Escribe la receta antes de tocar: qué entra y qué sale.'] },
      27: q('Dos matas iguales, una al sol y otra en la sombra; la de sombra crece menos. ¿Qué miras primero para explicarlo?', [
        no('Cuál se regó más', 'Si el riego fue igual, no puede explicar la diferencia. ¿Qué fue lo distinto?'),
        si('Lo único que cambió entre las dos'),
        no('Cuál es más bonita', 'La forma no explica el crecimiento. Busca la condición del experimento que no fue igual.'),
      ]),
      28: { pistas: ['Revisa la receta: ¿el gas que quitaron es ingrediente o producto?'] },
      30: { antes: [{ solo: 'cero', di: 'Si en cada paso solo pasa el 10 %, cada paso divide entre 10. Piensa hacia atrás desde los 50 kJ.' }] },
    },
    final: { elige: 'Para cerrar: un señor cierra una mata en una caja de vidrio al sol, con agua, y crece. ¿De dónde sale casi toda su materia nueva?', opciones: [
      no('De la tierra de la maceta', 'Recuerda el sauce: la tierra casi no bajó. Piensa en qué entra por la hoja.'),
      no('De la luz del sol', 'La luz pone la energía, no los kilos. Un bombillo encendido no gana peso.'),
      si('Del agua y del CO₂ del aire de la caja'),
    ], bien: 'Agua, CO₂ y luz en el cloroplasto: azúcar y oxígeno. Así se hace casi toda la comida del planeta.' },
    nota: 'La receta resumida oculta muchos pasos químicos. Que casi toda la masa venga del CO₂ y del agua es cierto; las sales del suelo aportan una parte pequeña.',
  };
})();
