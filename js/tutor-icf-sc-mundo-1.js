// Clase con tutor de icf-sc-mundo-1 (revoluciones: trece colonias, Francia, Haití e Industrial).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-mundo-1'] = {
    saludo: 'Hoy vas a entender las revoluciones de hace más de dos siglos: quién mandaba, qué cambió y para quién. Yo pregunto primero; tú piensas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Un rey hace las leyes, gobierna y además juzga, sin rendirle cuentas a nadie. ¿Cómo se llama ese tipo de gobierno?', [
        no('Democracia', 'En una democracia el poder sale de los que votan. Aquí, ¿alguien votó por algo?'),
        si('Monarquía absoluta'),
        no('República', 'En una república nadie hereda el poder ni lo junta todo. Aquí hay un rey que no rinde cuentas.'),
      ], 'Tres palabras te van a acompañar toda la lección.'),
      2: q('La Revolución Industrial se llama «revolución» aunque no derrocó a ningún rey. ¿Qué crees que cambió?', [
        no('Quién gobernaba en Inglaterra', 'En Inglaterra siguió habiendo rey. Busca algo que pasó en los talleres, no en el palacio.'),
        si('Cómo se producían las cosas'),
        no('Las fronteras de Europa', 'Las fronteras no se movieron por ella. Piensa en máquinas, telares y vapor.'),
      ], 'Hay revoluciones de dos clases. Mira.'),
      4: {
        antes: [{ elige: 'Los colonos de las trece colonias protestaban contra unos impuestos. ¿Qué crees que les molestaba más?', opciones: [
          no('Que fueran impuestos muy altos', 'No era solo cuánto pagaban. Su lema hablaba de quién decidía esos impuestos.'),
          si('Que nadie los había elegido para votar esos impuestos'),
          no('Que se pagaran en otra moneda', 'La moneda no era el problema. Piensa en quién se sentaba en el Parlamento a decidir.'),
        ], bien: 'Mira cómo esa queja terminó en un país nuevo.' }],
        despues: [{ vamos: 4, otra: 'Imagina que en tu casa te cobran una cuota cada mes, pero nunca te dejan opinar en la reunión donde se decide. Te molesta pagar sin voz, no solo pagar.' }],
      },
      6: q('Si en Francia se proclamó en 1789 que los hombres nacen libres e iguales, ¿qué crees que preguntaron los esclavizados de su colonia en Haití?', [
        no('Nada: no se enteraron de esas ideas', 'Las noticias viajaban en barco y llegaban a las colonias. Este capítulo trata justo de eso.'),
        no('Si podían volverse franceses ricos', 'No pedían riqueza. Piensa en lo primero que le falta a quien está esclavizado.'),
        si('Si esa libertad también era para ellos'),
      ], 'Sigue el viaje de las ideas en el mapa.'),
      7: { antes: [{ solo: 'cero', di: 'Haití comparte una isla del Caribe con República Dominicana, al oriente de Cuba. Busca la mitad occidental de esa isla.' }] },
      8: q('La Declaración de 1789 hablaba de los derechos de «todos». ¿Crees que en la práctica todos los tenían?', [
        no('Sí: si estaba escrito, se cumplía', 'Escribir algo no lo cumple solo. Piensa en las mujeres de esa época: ¿votaban?'),
        si('No: grupos enteros quedaron por fuera'),
        no('No: solo los tenía el rey', 'Al rey justamente le quitaron poder. El problema era otro: ¿quién no entraba en ese «todos»?'),
      ], 'Pregunta siempre quién entra en «todos».'),
      10: {
        antes: [{ elige: 'El artículo 3 de la Declaración dice de dónde sale el poder. ¿Qué crees que dice?', opciones: [
          no('Que sale de Dios, a través del rey', 'Eso es lo que decía el orden viejo. Una revolución, ¿lo repetiría?'),
          si('Que sale de la nación, del pueblo'),
          no('Que sale de los nobles', 'Los nobles perdían privilegios con esta revolución. ¿A quién se lo dieron?'),
        ], bien: 'Ahora lee frase por frase lo que dice y lo que calla.' }],
        despues: [{ vamos: 10, otra: 'Leer un documento de época es como leer un contrato: cuenta lo que promete, pero también fíjate en quién no aparece firmando.' }],
      },
      11: { pistas: ['Quédate solo con lo que dice el artículo 3, no con todo lo que pasó en Francia.', 'El artículo habla del origen del poder. Busca la frase que diga eso y nada más.'] },
      12: q('Con las fábricas se produjo mucho más. ¿Qué crees que les pasó a quienes trabajaban en ellas?', [
        no('Se volvieron ricos como los dueños', 'Producir más no quiere decir que se reparta igual. ¿Quién se quedaba con la ganancia?'),
        si('Muchos vivían mal y se organizaron para pedir derechos'),
        no('Dejaron de trabajar porque las máquinas lo hacían todo', 'Las máquinas no se movían solas: alguien las atendía catorce horas al día.'),
      ], 'De ese choque salieron ideas nuevas.'),
      14: q('Hacia 1840, en una fábrica inglesa, ¿quiénes crees que trabajaban?', [
        no('Solo hombres adultos', 'Los dueños buscaban mano de obra barata. ¿Quién cobraba menos que un hombre adulto?'),
        si('Adultos y también niños de ocho o nueve años'),
        no('Solo máquinas, casi sin personas', 'Las máquinas necesitaban manos que las alimentaran y vigilaran. Mira quiénes eran.'),
      ], 'Mira un día en esa fábrica.'),
      15: { antes: [{ solo: 'cero', di: 'Una consecuencia social habla de la vida de las personas: dónde viven, cómo trabajan, cómo se organizan. Una máquina nueva es un cambio técnico.' }] },
      16: q('La Revolución Francesa fue en 1789 y la independencia de las trece colonias en 1776. ¿Cuál pudo influir en cuál?', [
        no('La francesa influyó en la de las colonias', 'Mira los años: ¿algo que todavía no ha pasado puede dar ejemplo?'),
        si('La de las colonias pudo influir en la francesa'),
        no('Ninguna influyó en la otra', 'Lafayette peleó en América y volvió a Francia con ideas nuevas. ¿No hubo contacto?'),
      ], 'Ordénalas y verás la cadena.'),
      18: q('¿La Revolución Industrial empezó un día exacto, como la toma de la Bastilla?', [
        no('Sí, el día que inventaron la máquina de vapor', 'Un invento no cambia un país en un día. ¿Cuánto tardaron las fábricas en llenar las ciudades?'),
        si('No, fue un proceso de décadas'),
        no('Sí, el día que abrió la primera fábrica', 'Una fábrica no es toda una revolución. Piensa en cuántos años tardó en cambiar el trabajo de millones.'),
      ], 'Ese y otros errores comunes. Míralos.'),
      20: q('Un informe inglés de 1833 dice que niños de 9 años trabajaban 12 horas. ¿Qué se puede concluir con esa fuente?', [
        no('Que en toda Europa los niños trabajaban así', 'El informe es de Inglaterra. ¿Habla por Francia o por España?'),
        si('Que en esas fábricas había condiciones que pedían leyes'),
        no('Que los niños estaban contentos de trabajar', 'El informe cuenta horas y edades. ¿Dice algo de lo que sentían?'),
      ], 'Mira cómo se descartan las que le hacen decir de más.'),
      22: { pistas: ['Fíjate en por qué el conde no paga: ¿por lo que hace o por cómo nació?', 'La revolución atacó los privilegios que venían con el nacimiento.'] },
    },
    final: { elige: 'Para cerrar: un país nuevo proclama «libertad para todos», pero solo votan los hombres con tierras. ¿Qué pregunta de esta lección le harías?', opciones: [
      no('¿Cuándo inventó máquinas?', 'Las máquinas cambian cómo se produce. Aquí el asunto es otro: quién tiene derechos.'),
      si('¿Quiénes entran de verdad en ese «todos»?'),
      no('¿Por qué no tiene rey?', 'No tener rey no garantiza que todos voten. Mira a quién deja por fuera.'),
    ], bien: 'Qué cambió y para quién, en qué orden pasó: así se leen las revoluciones.' },
    nota: 'Se cuentan pocas revoluciones y con fechas redondas. Cada una tuvo muchos más actores y matices que los de esta lección.',
  };
})();
