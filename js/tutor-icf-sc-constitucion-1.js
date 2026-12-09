// Clase con tutor de icf-sc-constitucion-1 (Estado social de derecho, tres ramas del poder y órganos de control).
// Antes de cada explicación va una predicción con casos de la vida diaria (un torneo, la junta del barrio, la alcaldía).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-constitucion-1'] = {
    saludo: 'Hoy vas a entender cómo se reparte el poder en Colombia y quién vigila a quien manda. Yo pregunto primero y tú decides; luego lo comprobamos juntos.',
    salta: { repaso: [0, 1, 2, 3, 4, 5] },
    pasos: {
      0: q('La alcaldesa decide cerrar una calle y eso cambia la vida de todo el barrio. ¿Qué conviene preguntar siempre ante alguien que decide por muchos?', [
        no('Si es simpática o no', 'El carácter cambia de persona a persona. Piensa en algo que no dependa del gusto: ¿qué pasa si se equivoca?'),
        si('Quién la puede frenar si se pasa'),
        no('Cuánta plata tiene ella', 'La plata que importa aquí no es la suya. Piensa en el poder: ¿hay alguien que mire lo que hace?'),
      ], 'Mira cuatro palabras básicas del poder.'),
      2: q('El concejo tiene sobre la mesa un **proyecto** para construir un parque. ¿Ya se puede empezar la obra?', [
        no('Sí, ya está escrito', 'Escribir una idea no basta. Piensa en una propuesta de paseo: ¿se va si nadie dijo que sí?'),
        si('No, falta que lo aprueben'),
        no('Sí, si la empresa ya quiere', 'Las ganas de la empresa no deciden. ¿Quién tiene que dar el sí oficial antes?'),
      ], 'Vamos por las palabras de la plata pública.'),
      4: q('En un torneo de fútbol hay un reglamento. ¿A quién obliga?', [
        no('Solo a los jugadores', 'Si el árbitro pudiera inventar reglas a su gusto, ¿sería justo el partido?'),
        si('A jugadores y también a árbitros'),
        no('A nadie: es una guía', 'Si fuera solo una guía, cualquiera haría trampa. ¿Para qué se escribiría entonces?'),
      ], 'La Constitución funciona igual para un país.'),
      6: {
        antes: [{ elige: 'Un gobernador quiere hacer una obra aunque un juez le ordenó parar. En un Estado **de derecho**, ¿qué pasa?', opciones: [
          no('Puede seguir: lo eligió el pueblo', 'Ganar las elecciones da un cargo, no un permiso para todo. ¿La ley vale menos que su voto?'),
          si('Debe obedecer: también está bajo la ley'),
          no('Decide el que tenga más apoyo', 'Eso sería la ley del más fuerte. ¿Para qué existirían entonces jueces y reglas?'),
        ], bien: 'Y «social» añade algo más. Mira.' }],
        despues: [{ vamos: 6, otra: 'Piensa en un salvavidas en la piscina: «de derecho» es que él también respeta las reglas; «social» es que, si alguien se ahoga, no puede quedarse mirando.' }],
      },
      8: q('Colombia es una **República**. ¿Qué quiere decir eso?', [
        no('Que manda un rey elegido', 'Un rey suele mandar de por vida y heredar el cargo. ¿Cuánto dura un presidente en su puesto?'),
        si('Que no hay rey y los cargos duran un tiempo'),
        no('Que todo se decide en Bogotá', 'Eso tiene que ver con dónde se decide, otra palabra del artículo. República habla de quién gobierna y por cuánto.'),
      ], 'Hay más palabras en el artículo 1. Vamos una por una.'),
      10: q('Si una sola persona hiciera las leyes, gobernara y además juzgara, ¿qué problema habría?', [
        no('Ninguno: todo sería más rápido', 'Rápido no siempre es justo. Si esa persona se equivoca, ¿a quién le reclamas?'),
        si('Nadie podría frenarla'),
        no('Que tendría mucho trabajo', 'El cansancio no es lo grave. Piensa en un árbitro que también juega en un equipo.'),
      ], 'Por eso el poder se divide en tres.'),
      12: q('El **concejo** de tu municipio aprueba normas. ¿Es lo mismo que el Congreso?', [
        no('Sí, es el Congreso local', 'El Congreso hace leyes para todo el país. ¿El concejo manda en todo Colombia o solo en un municipio?'),
        si('No, es otra corporación, del municipio'),
        no('Sí, porque también lo elige la gente', 'Que los elijan por voto no los vuelve iguales. Mira hasta dónde llega lo que cada uno aprueba.'),
      ], 'Pongamos nombres en cada rama.'),
      14: q('«La alcaldía organiza la recolección de basuras.» ¿Qué rama actúa?', [
        no('Legislativa, porque es una norma', 'No está creando una regla nueva. ¿Está escribiendo algo o poniendo a funcionar un servicio?'),
        si('Ejecutiva'),
        no('Judicial, porque hay un problema', 'No hay dos partes peleando ante un juez. Fíjate en el verbo: organizar.'),
      ], 'El verbo te dice la rama. Practiquemos.'),
      16: {
        antes: [{ elige: 'Alguien quiere saber si la plata de un colegio público se gastó bien. ¿Quién sigue ese rastro?', opciones: [
          no('La Procuraduría', 'Ella mira cómo se portan los funcionarios. Aquí la pregunta es por la plata.'),
          si('La Contraloría'),
          no('La Defensoría del Pueblo', 'Ella acompaña a la gente cuando se tocan sus derechos. Aquí se sigue el dinero.'),
        ], bien: 'Mira a los tres que vigilan.' }],
        despues: [{ vamos: 16, otra: 'Piensa en un partido: el árbitro no mete goles, el revisor de tarjetas mira la conducta y el tesorero de la liga cuenta la plata. Vigilan, pero no juegan.' }],
      },
      18: q('Una **gobernación** dirige un departamento. ¿Es un órgano de control?', [
        no('Sí, porque controla el departamento', 'Dirigir no es vigilar a otro. ¿Hace el trabajo del Estado o revisa a quien lo hace?'),
        si('No: hace el trabajo, es de una rama'),
        no('Sí, porque es una autoridad', 'Ser autoridad no basta. Un alcalde también es autoridad y gobierna, no vigila.'),
      ], 'Una sola pregunta separa a los que hacen de los que vigilan.'),
      20: q('Ves solo el comienzo de cada párrafo de un reglamento de biblioteca. Te preguntan qué pasa si pierdes un libro. ¿Qué haces?', [
        no('Lees todo desde el principio', 'Sirve, pero gasta tiempo. ¿Para qué crees que está el comienzo de cada párrafo?'),
        si('Buscas el comienzo que habla de un libro perdido'),
        no('Buscas la palabra «pasa» en los comienzos', 'Copiar una palabra suelta engaña. Une la pregunta con el tema, no con una palabra.'),
      ]),
      22: q('En un mismo caso, el Congreso aprueba un gasto y luego alguien se roba parte. ¿Quién decide castigar ese delito?', [
        no('La Contraloría', 'Ella revisa si el dinero rindió. ¿Puede mandar a alguien a la cárcel?'),
        si('Un juez'),
        no('El Congreso, porque aprobó el gasto', 'El Congreso hace leyes, no resuelve casos de personas. ¿Qué rama decide según la ley?'),
      ], 'En un caso real, cada actor hace solo su parte.'),
      24: q('Una ley nueva. ¿Qué tiene que pasar primero?', [
        no('Que el presidente la firme', 'Firmar es un paso, pero ¿qué firmaría si nadie la ha discutido y aprobado?'),
        si('Que el Congreso la apruebe'),
        no('Que la Corte la revise', 'La Corte puede estudiarla si alguien la demanda. ¿Se puede demandar una ley que no existe?'),
      ], 'Mira el camino completo.'),
      26: {
        antes: [{ elige: 'Un texto dice: «La oficina atiende solo lunes y martes». ¿Se puede deducir que el jueves está cerrada para atender?', opciones: [
          no('No, porque no lo dice', 'No está escrito con esas palabras, cierto. Pero, ¿qué te cierra la palabra «solo»?'),
          si('Sí, sale de «solo lunes y martes»'),
          no('Depende de quién atienda', 'El texto no habla de personas aquí. Fíjate en la palabra que pone un límite a los días.'),
        ], bien: 'Escrito, deducido o inventado: mira la diferencia.' }],
        despues: [{ vamos: 26, otra: 'Como un detective: lo escrito es lo que dijo el testigo, lo deducido es lo que sale al juntar pistas y lo inventado es una sospecha sin prueba.' }],
      },
      27: {
        antes: [{ solo: 'cero', di: 'Antes de responder, lee la regla y pregúntate de cada frase: ¿la repite, la aplica a un caso o cuenta algo que nadie dijo?' }],
        pistas: ['Busca primero la frase que dice lo mismo que el texto con otras palabras.', 'Si una frase habla de algo que el texto nunca menciona, no puede salir de él.'],
      },
      28: q('Tesis: «el mercado ocupa la plaza y abarata la comida». Dato: «desde que hay mercado, la comida subió». ¿Qué hace el dato?', [
        no('La apoya, porque habla de comida', 'Hablar del mismo tema no es apoyar. Si es cierto, ¿crees más o menos en «abarata»?'),
        si('La debilita'),
        no('No pesa', 'Sí toca una parte de la tesis. ¿Cuadra «subió» con «abarata»?'),
      ], 'Pongamos varios datos en la balanza.'),
      30: q('Texto: «La personería recibió la queja y un juez ordenó entregar agua». Opción: «la personería ordenó entregar agua». ¿Es cierta?', [
        no('Sí, usa palabras del texto', 'Usar las palabras no basta. Revisa quién hizo cada acción.'),
        si('No: cambió quién dio la orden'),
        no('Sí, porque el agua se entregó', 'Que algo pasara no dice quién lo ordenó. ¿Qué actor nombra el texto para la orden?'),
      ], 'Ese truco es típico de las preguntas EXCEPTO.'),
      32: q('«La Contraloría abrió una investigación por un contrato.» ¿Eso quiere decir que el alcalde ya está condenado?', [
        no('Sí, si lo investigan es culpable', 'Investigar es averiguar. Piensa en un profesor que revisa un examen: ¿ya decidió la nota?'),
        si('No: investigar no es condenar'),
        no('Sí, y la Contraloría lo meterá preso', 'Ella cuida la plata pública. ¿Quién decide sobre los delitos?'),
      ], 'Mira cuatro errores que quitan puntos.'),
      34: q('Propuesta: el presidente podrá nombrar y retirar jueces cuando quiera. ¿Qué principio se afecta más?', [
        no('El sueldo de los jueces', 'La propuesta no habla de sueldos. ¿Qué cambia de verdad si el jefe del gobierno manda a los jueces?'),
        si('La separación de poderes'),
        no('Nada, si la mayoría lo aprueba', 'Ni la mayoría está por encima de la Constitución. Piensa en el árbitro que obedece a un solo equipo.'),
      ], 'Así lo pregunta el examen.'),
      35: { pistas: ['Imagina que nadie le pide cuentas al alcalde. ¿Qué deja de mirar alguien?', 'Una opción puede decir algo cierto sin responder qué se debilita. Busca la que habla del dinero de todos.'] },
      36: { antes: [{ solo: 'cero', di: 'Recuerda: el alcalde ejecuta y el concejo aprueba. Pregúntate qué pasa con el reparto del poder si uno se salta al otro.' }] },
    },
    final: { elige: 'Para cerrar: un ministro firma un contrato, se sospecha que la plata se perdió y alguien quiere un castigo. ¿Cómo se reparte el caso?', opciones: [
      no('El ministro mismo revisa y castiga', 'Si quien gasta se revisa solo, nadie lo frena. ¿Para qué existen los órganos de control?'),
      si('Contraloría sigue la plata y un juez decide el castigo'),
      no('El Congreso lo juzga y lo condena', 'El Congreso hace leyes. ¿Qué rama resuelve un caso según la ley?'),
    ], bien: 'Ramas que hacen, órganos que vigilan y jueces que deciden: ya ves el mapa del poder.' },
    nota: 'Se simplificó: los órganos de control tienen más tareas y el camino de una ley tiene más pasos (debates en cada cámara, objeciones). Aquí está lo esencial.',
  };
})();
