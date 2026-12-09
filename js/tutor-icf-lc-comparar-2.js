// Clase con tutor de icf-lc-comparar-2 (posturas de dos autores: tesis de cada uno, cómo responde uno al otro, lo que
// nadie contestó y qué le diría uno al otro). Antes de cada explicación, una predicción sobre el debate.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-lc-comparar-2'] = {
    saludo: 'Hoy vas a leer un debate entre dos textos: qué defiende cada uno, cómo se responden y qué quedó sin contestar. Yo pregunto y tú lo encuentras.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Asunto: ¿uniforme obligatorio? Sara dice: «Sí, pero solo para las salidas». ¿Cuál es su postura?', [
        no('A favor, sin más', 'Fíjate en el «pero». ¿Acepta el uniforme en todos los casos?'),
        no('En contra', 'Empieza con «sí». ¿Alguien en contra diría sí?'),
        si('A favor, con una condición'),
      ], 'Hay tres lados posibles. Mira.'),
      2: q('T1: «Cierren la pista: hace ruido». T2: «No la cierren: pónganle horario». ¿Cuál es la mejor comparación?', [
        no('T1 habla de ruido y T2 de horas', 'Eso nombra temas, no lo que propone cada uno. ¿Qué pide hacer cada texto?'),
        si('T1 pide cerrar; T2, regular'),
        no('Los dos quieren cerrar la pista', 'T2 empieza con «no la cierren». Vuelve a leer.'),
      ], 'Tesis contra tesis, no tema contra tema. Mira.'),
      3: { pistas: ['Busca la opción que dice qué pone primero cada uno.', 'Una comparación buena nombra lo que defiende T1 y lo que defiende T2, no solo el tema.'] },
      4: {
        antes: [{ elige: 'Alguien critica unos paneles solares por caros. Le responden: «Su propio dato dice que se pagan en seis años». ¿Qué hace esa respuesta?', opciones: [
          no('Ataca a la persona', 'No dice nada de quién habla. ¿De dónde saca la razón?'),
          si('Usa el dato del otro para responderle'),
          no('Le da toda la razón', 'No acepta que sea mala idea. Le devuelve algo que el otro mismo dijo.'),
        ], bien: 'Hay varias formas de responder. Mira.' }],
        despues: [{ vamos: 4, otra: 'Es como en un partido: conceder es aceptar que el rival hizo un buen pase; refutar, quitarle el balón; atacar, empujar al jugador. Usar su dato es meter gol con su propio pase.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Para cada frase pregúntate: ¿reconoce algo del otro?, ¿le da una razón en contra? o ¿habla de la persona y no de la idea?' }] },
      6: q('A defiende una obra con dos razones: da empleo y acorta el viaje. B solo discute lo del viaje. ¿Qué pasa con la razón del empleo?', [
        no('B la refutó', 'Mira lo que dice B: ¿menciona el empleo?'),
        si('Quedó en pie: nadie la contestó'),
        no('Ya no cuenta, porque B respondió', 'B respondió una sola de las dos. La otra, ¿desapareció?'),
      ], 'Eso no da toda la razón a A, pero dice algo. Mira.'),
      7: { pistas: ['Pon cada razón de A al lado de la respuesta de B.', 'Una alarma cuida, sí. ¿Hace también lo otro que dice A del perro?'] },
      8: {
        antes: [{ elige: 'T1: «Hay que construir más vías para acabar el trancón». T2: «Más vías atraen más carros; el trancón vuelve». ¿Qué le diría T2 a T1?', opciones: [
          no('Hagan vías más anchas', 'Eso le da la razón a T1. ¿T2 cree que más espacio para carros arregla algo?'),
          si('Las vías nuevas se llenarán pronto'),
          no('El trancón no existe', 'T2 habla de que el trancón vuelve: sí cree que existe.'),
        ], bien: 'Usa la idea de uno contra la propuesta del otro. Mira.' }],
        despues: [{ vamos: 8, otra: 'Es como un clóset: si compras uno más grande porque tienes mucha ropa, y sigues comprando ropa, al poco tiempo también se llena.' }],
      },
      9: { pistas: ['Primero di qué causa la basura según T2.', 'Si la causa es otra, ¿multar ataca esa causa?'] },
      10: q('T1: «El festival del río debe cancelarse: deja toneladas de basura». T2: «La basura es un problema, sí; pongamos canecas en vez de cancelarlo». ¿En qué coinciden?', [
        no('Los dos quieren cancelar el festival', 'T2 dice «en vez de cancelarlo». ¿Eso es querer cancelarlo?'),
        si('En que hay un problema de basura, no en la salida'),
        no('En que hay que poner canecas', 'Las canecas son la salida de uno solo. ¿Cuál?'),
      ], 'Mira cómo se descartan las trampas.'),
      11: { pistas: ['Busca el «sí» de T2: ¿qué acepta de T1?', 'Lo que aceptan los dos está antes del «pero».'] },
    },
    final: { elige: 'Para cerrar: T1: «Hay que prohibir el celular en clase: distrae». T2: «Distrae, es cierto; enseñemos a usarlo para aprender». ¿Qué hace T2 con T1?', opciones: [
      no('Le da toda la razón', 'T2 no pide prohibirlo. ¿Qué propone en cambio?'),
      no('Niega que el celular distraiga', 'T2 dice «es cierto». ¿Eso es negar?'),
      si('Concede el problema y propone otra salida'),
    ], bien: 'Tesis de cada uno, cómo se responden y qué quedó sin contestar: ya lees un debate.' },
    nota: 'Los debates de la lección son de una o dos frases; en textos largos la tesis puede estar al final o repartida.',
  };
})();
