// Clase con tutor de icf-cn-cts-1 (microbios, vacunas y antibióticos, resistencia, riesgo por cada cien, protección de grupo y
// placebo). Las predicciones salen de la droguería y del barrio; los errores son las ideas previas típicas: «el antibiótico sirve
// para la gripa», «el remedio crea la resistencia», «más enfermos vacunados = la vacuna falla».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-cts-1'] = {
    saludo: 'Hoy vas a saber cuándo sirve un antibiótico, por qué una vacuna te protege aunque no te la pongan a ti y cómo leer un dato de salud sin que te engañen.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Tienes gripa y alguien te ofrece un antibiótico. ¿Te sirve?', [
        no('Sí: el antibiótico cura cualquier infección', 'Los microbios no son todos iguales. ¿Qué causa la gripa: una bacteria o un virus?'),
        si('No: la gripa es de virus'),
        no('Sí, pero solo si es fuerte', 'No es cuestión de dosis. El antibiótico ataca algo que el virus no tiene.'),
      ], 'Conocer al microbio dice qué remedio sirve.'),
      1: { antes: [{ solo: 'cero', di: 'Los pájaros comen al que más se nota. En pasto verde, ¿cuál se nota más: el pardo o el verde?' }] },
      3: q('¿Cuál de estos se puede multiplicar solo, sin meterse en una célula?', [
        no('Un virus', 'Un virus es apenas un paquete de instrucciones: necesita una fábrica ajena para copiarse.'),
        si('Una bacteria'),
        no('Los dos', 'Uno de ellos no es una célula completa. ¿Puede algo así crecer por su cuenta?'),
      ]),
      4: { pistas: ['La tuberculosis y la infección de una herida tienen algo en común.'] },
      5: q('Una vacuna, ¿cuándo te sirve?', [
        no('Cuando ya estás enfermo, para curarte', 'Una vacuna entrena a las defensas. ¿Sirve entrenar cuando el partido ya empezó?'),
        si('Antes de que llegue el microbio'),
        no('Solo contra bacterias', 'Las hay contra virus, como la del sarampión. Lo que solo sirve contra bacterias es otra cosa.'),
      ]),
      6: { pistas: ['La varicela es de virus: ¿qué remedio no le hace nada?'] },
      7: {
        antes: [{ elige: 'Usas un antibiótico muchas veces y deja de servir. ¿Qué pasó?', opciones: [
          no('El antibiótico volvió fuertes a las bacterias', 'El remedio no les enseña nada. Piensa en las pocas que ya aguantaban desde antes.'),
          si('Sobrevivieron las que ya resistían y se multiplicaron'),
          no('El cuerpo se acostumbró al remedio', 'El que cambió no fue tu cuerpo sino la población de bacterias. ¿Cuáles quedaron?'),
        ], bien: 'Mira cómo pasa, uso tras uso.' }],
        despues: [{ vamos: 7, otra: 'Es como fumigar un jardín: las pocas plagas que aguantan el veneno quedan solas y llenan el jardín. El veneno no las creó, las escogió.' }],
      },
      8: { pistas: ['Cada uso deja vivas a las resistentes, que vuelven a crecer.'] },
      9: q('Con cinturón hubo 5 heridos de 500 personas; sin cinturón, 3 de 20. ¿Dónde fue mayor el riesgo?', [
        no('Con cinturón: hubo 5 y no 3', 'Los grupos no son del mismo tamaño. ¿Qué parte de cada grupo se hirió?'),
        si('Sin cinturón'),
        no('Igual: la diferencia es pequeña', 'Divide cada número entre su grupo y compara.'),
      ]),
      10: { antes: [{ solo: 'cero', di: 'Riesgo es casos entre personas del grupo. Haz las dos divisiones antes de comparar.' }] },
      11: {
        antes: [{ elige: 'Con toldillo, 6 de 200 enfermaron de dengue; sin toldillo, 9 de 50. ¿Cuántas veces mayor fue el riesgo sin toldillo?', opciones: [
          no('1.5 veces: 9 contra 6', 'Comparaste los casos sin mirar el tamaño de los grupos. Pasa cada uno a «por cada cien».'),
          si('6 veces'),
          no('4 veces: 200 contra 50', 'Comparaste el tamaño de los grupos, no el riesgo. ¿Cuántos de cada cien se enfermaron?'),
        ], bien: 'Mira la cuenta por cada cien.' }],
        despues: [{ vamos: 11, otra: 'Es como comparar dos equipos por goles por partido: uno metió 30 en 30 partidos y otro 20 en 10. El segundo mete el doble, aunque tenga menos goles.' }],
      },
      12: { pistas: ['Saca el riesgo de A por cada cien.', 'Un cuarto de ese riesgo, en 300 personas, ¿cuántos casos son?'] },
      13: q('Te cae una pelota en la mano y quieren ver si se fracturó un hueso. ¿Qué se usa?', [
        no('Una ecografía', 'La ecografía sirve para tejidos blandos, como ver a un bebé. ¿Qué atraviesa la carne y se frena en el hueso?'),
        si('Rayos X'),
        no('Un termómetro', 'El termómetro mide la temperatura, no muestra por dentro.'),
      ], 'Cada técnica ve algo y tiene su cuidado.'),
      15: q('En un barrio casi todos están vacunados. Llega un enfermo. ¿Qué pasa con los pocos sin vacuna?', [
        no('Se enferman todos', 'Para llegar a ellos, el virus tiene que pasar por otros primero. ¿Por quién pasa?'),
        si('Quedan más protegidos de lo que estarían solos'),
        no('No les pasa nada nunca', 'Protegidos no es lo mismo que invencibles: si el enfermo los toca directo, pueden enfermarse.'),
      ]),
      16: { antes: [{ solo: 'cero', di: 'El enfermo contagia a quien tenga cerca. Si casi todos a su alrededor están vacunados, ¿a quién le pasa el virus?' }] },
      17: q('Un microbio A contagia a 4 por enfermo y el sarampión a unas 15. ¿Cuál necesita más gente vacunada para apagarse?', [
        no('A, porque es más común', 'Lo que cuenta es a cuántos contagia cada enfermo. ¿Cuál pasa a más gente?'),
        si('El sarampión'),
        no('Los dos lo mismo: el 80 %', 'Con 80 % vacunado, uno que contagia a 15 todavía encuentra a 3 sin vacuna. ¿Basta?'),
      ]),
      18: { pistas: ['Para que se apague, cada enfermo debe contagiar a menos de uno.', 'Si contagia a 5, ¿qué parte de esos 5 debe estar vacunada para que quede menos de 1?'] },
      19: {
        antes: [{ elige: 'Con un remedio mejoraron 70 de cada 100. ¿Puedes decir que el remedio sirvió en esos 70?', opciones: [
          no('Sí: todos mejoraron por el remedio', 'Mucha gente mejora sola o por confiar en la pastilla. ¿Cómo lo sabrías sin comparar?'),
          si('No sin un grupo con placebo'),
          no('No: el remedio no sirve', 'Tampoco se puede decir eso sin comparar. Falta un dato.'),
        ], bien: 'Mira cómo se mide con placebo.' }],
        despues: [{ vamos: 19, otra: 'Es como saber si un abono funciona: siembras dos matas iguales, a una le echas abono y a la otra no. La diferencia es el abono.' }],
      },
      20: { pistas: ['300 de 400 y 220 de 400: pásalos a porcentaje.'] },
      21: q('Hubo 12 enfermos entre 600 vacunados y 8 entre 40 sin vacunar. Alguien dice: «la vacuna falla». ¿Qué le respondes?', [
        no('Tiene razón: hubo más enfermos vacunados', 'Eran muchos más vacunados. Mira qué parte de cada grupo se enfermó.'),
        si('El riesgo fue mucho mayor sin vacuna'),
        no('Ninguna vacuna protege', 'Proteger no es garantizar cero casos. Compara por cada cien.'),
      ], 'Esa y otras dos trampas.'),
      23: q('De 200 que se lavaban las manos se enfermaron 6; de 50 que no, 8. ¿Qué concluyes?', [
        no('Lavarse no sirve: hubo enfermos', 'Proteger no es garantizar cero enfermos. Compara la parte de cada grupo.'),
        no('Los que no se lavaban se enfermaron más en total', 'En total fueron 8 contra 6, cierto, pero los grupos son distintos. ¿Y por cada cien?'),
        si('Sin lavarse, el riesgo fue más de cinco veces mayor'),
      ]),
      24: { pistas: ['Si los dos grupos duraron lo mismo, ¿qué aportó el jarabe?'] },
    },
    final: { elige: 'Para cerrar: un anuncio dice «con nuestra pastilla se curó el 80 %». ¿Qué te falta saber para creerle?', opciones: [
      no('Nada: 80 % es mucho', 'Mucha gente mejora sola. ¿Contra qué se comparó?'),
      si('Cuántos mejoraron con un placebo'),
      no('Si la pastilla es cara', 'El precio no dice si funciona. Lo que dice es una comparación.'),
    ], bien: 'Saber quién causa la enfermedad, comparar por cada cien y medir contra un placebo: eso es leer salud con evidencia.' },
    nota: 'Las cifras de contagio (4, 15) y el 95 % del sarampión son aproximados y varían según la población. La protección de grupo baja el riesgo, no lo vuelve cero.',
  };
})();
