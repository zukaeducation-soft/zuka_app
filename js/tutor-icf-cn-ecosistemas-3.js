// Clase con tutor de icf-cn-ecosistemas-3 (relaciones entre especies, presa y depredador, capacidad de carga, invasoras).
// Las predicciones salen del parque, la finca y el río; los errores son ideas previas reales («todo el que vive encima es parásito»).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-ecosistemas-3'] = {
    saludo: 'Hoy vas a entender cómo se ayudan, se estorban y se comen las especies, y por qué ninguna población crece para siempre. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Un ave hace su nido en un árbol. Para entender esa relación, ¿qué conviene preguntar?', [
        no('Cuál de los dos es más grande', 'El tamaño no dice si se ayudan o se estorban. ¿Qué le cambia a cada uno vivir así?'),
        si('Qué gana o pierde cada uno'),
        no('Cuál llegó primero al lugar', 'El orden de llegada no cambia la relación. Piensa en lo que le pasa a cada uno.'),
      ], 'Mira cómo se anota.'),
      3: q('Todas las vacas de una finca, juntas, ¿qué forman?', [
        no('Una especie', 'La especie es el tipo de ser, esté donde esté. Aquí hablamos de las vacas de un lugar.'),
        si('Una población'),
        no('Una comunidad', 'La comunidad junta a vacas, pasto, garzas y todo lo vivo. ¿Aquí hay más de una clase?'),
      ], 'Tres palabras que el examen usa sin explicar.'),
      5: q('Las abejas toman néctar de las flores y les llevan el polen. ¿A quién le va mejor?', [
        no('Solo a la abeja: ella se lleva el néctar', 'La flor también necesita algo que ella sola no puede hacer. ¿Quién mueve su polen?'),
        no('Solo a la flor: le regalan el viaje del polen', 'La abeja no trabaja gratis. ¿Qué se lleva a cambio?'),
        si('A las dos'),
      ], 'Hay cinco combinaciones. Mira.'),
      7: {
        antes: [{ elige: 'La garrapata chupa sangre de una res. ¿Por qué casi nunca la mata?', opciones: [
          no('Porque es muy pequeña para hacerle daño', 'Sí le hace daño: le quita sangre. Piensa en qué le pasaría a la garrapata si la res muriera.'),
          si('Porque necesita a la res viva'),
          no('Porque la res se defiende', 'Una res no se quita las garrapatas sola. ¿A quién le conviene que siga viva?'),
        ], bien: 'Mira tres relaciones de cerca.' }],
        despues: [{ vamos: 7, otra: 'Piensa en un inquilino: si te ayuda con la casa, ganan los dos; si no molesta, te da igual; si no paga y se come tu mercado, pierdes tú.' }],
      },
      8: { antes: [{ solo: 'cero', di: 'Pregunta por separado: ¿qué gana la rémora? ¿Y al tiburón le quitan algo o no se entera?' }] },
      10: q('El gavilán caza de día y la lechuza de noche, pero comen los mismos ratones. ¿Les afecta convivir?', [
        no('No: nunca se encuentran', 'No se ven, pero el ratón que atrapa uno ya no lo come el otro. ¿Eso no les afecta?'),
        si('Sí, los dos pierden comida'),
        no('Sí, se ayudan a controlar los ratones', 'Los dos cazan, sí, pero entre más caza uno, menos le queda al otro.'),
      ], 'Competir no es pelear. Mira.'),
      12: q('Un año hay muchísimos conejos. ¿Qué crees que pasa con los zorros después?', [
        no('Bajan, porque los conejos los superan', 'Los conejos no atacan zorros. ¿Qué significan tantos conejos para quien se los come?'),
        si('Suben, un tiempo después'),
        no('No cambian', 'Con tanta comida, ¿crían igual que en un año de escasez?'),
      ], 'Mira el vaivén.'),
      14: {
        antes: [{ elige: 'En la gráfica, los ratones llegan a su punto más alto en el año 3. ¿Cuándo crees que llegan los gavilanes al suyo?', opciones: [
          no('También en el año 3', 'Los gavilanes necesitan tiempo para criar con esa comida. ¿Crecen al mismo tiempo?'),
          no('Antes, en el año 1', 'Sin muchos ratones todavía, ¿con qué comida subirían los gavilanes?'),
          si('Varios años después'),
        ], bien: 'Léela año por año.' }],
        despues: [{ vamos: 14, otra: 'Es como un restaurante nuevo y la clientela: primero hay comida de sobra, después llega la gente, se acaba la comida y la gente se va.' }],
      },
      15: { pistas: ['Mira la curva de los gavilanes, no la de los ratones.', 'Avanza año por año y busca el momento en que deja de subir.'] },
      17: q('Un bosque sostiene 3 monos por hectárea y tiene 20 hectáreas. ¿Cuántos monos puede mantener?', [
        no('23', 'Sumar mezcla monos con hectáreas. Si cada hectárea da para 3, ¿cuántos grupos de 3 hay?'),
        si('60'),
        no('Los que nazcan: no hay límite', 'Cada hectárea tiene comida para unos pocos. Con más monos, ¿alcanza?'),
      ], 'Mira qué pasa si se pasan.'),
      19: q('Sueltas 10 chigüiros en una sabana. ¿Cómo crees que crece la población con los años?', [
        no('Sube sin parar', 'El pasto y el agua del lugar no aumentan. ¿Qué pasa cuando ya no alcanzan para todos?'),
        si('Sube y luego se queda cerca de un tope'),
        no('Se queda siempre en 10', 'Si hay comida de sobra, nacen más de los que mueren. ¿Se quedan quietos?'),
      ], 'Cuéntalos año por año.'),
      20: { pistas: ['Fíjate en la línea punteada: es el tope.'] },
      21: {
        antes: [{ elige: 'Alguien suelta el pez león en el Caribe, donde nadie lo come. ¿Qué pasa con los peces de aquí?', opciones: [
          no('Nada: hay espacio para todos', 'El pez león come peces pequeños sin parar. ¿Los de aquí saben huir de él?'),
          si('Bajan, mientras el pez león se multiplica'),
          no('Aprenden a comérselo pronto', 'Eso tarda muchísimo. Mientras tanto, ¿quién frena al recién llegado?'),
        ], bien: 'Mira qué hace a una especie invasora.' }],
        despues: [{ vamos: 21, otra: 'Es como un jugador que entra a un partido donde nadie lo puede marcar: hace todos los goles y los demás quedan por fuera.' }],
      },
      22: { pistas: ['Compara los dos números de abajo, año por año.'] },
      23: q('Desaparecen las abejas de una región de cultivos de fruta. ¿A quién afecta?', [
        no('Solo a las abejas', 'Las flores necesitaban a alguien que les llevara el polen. Sin él, ¿hay frutos?'),
        no('A nadie más: el viento poliniza', 'Algunas plantas sí usan el viento, pero muchas frutas dependen de animales. ¿Qué les pasa?'),
        si('A las plantas, sus frutos y a quien los cosecha'),
      ], 'Una relación sostiene a otras.'),
      25: q('En una red, desaparece el gavilán, que comía ratones y culebras. ¿Qué pasa primero?', [
        no('Bajan los ratones y las culebras', 'El gavilán los cazaba. Sin cazador, ¿tienen más o menos peligro?'),
        si('Suben los ratones y las culebras'),
        no('Nada cambia: hay otras especies', 'Mira sus vecinos directos: quiénes eran su comida. Algo les cambió.'),
      ], 'Empieza siempre por los vecinos.'),
      27: { antes: [{ solo: 'cero', di: 'Busca qué come la rana. Si tiene una sola comida, quitarla la deja sin nada.' }] },
      28: q('Una sabana de 12 hectáreas tiene pasto para 3 chigüiros por hectárea. Hay 44. ¿Cuántos sobran?', [
        no('Ninguno: cabe uno por hectárea de más', 'Primero calcula cuántos caben en total y compáralos con los 44.'),
        no('32', 'Restaste 12 de 44, pero 12 son hectáreas, no chigüiros. ¿Cuántos caben en todas?'),
        si('8'),
      ], 'Hazlo paso a paso.'),
      29: { pistas: ['Cada hectárea da para un grupo de 3.'] },
      30: q('Las barbas de viejo cuelgan de las ramas de un árbol. ¿Qué relación crees que tienen con él?', [
        no('Parasitismo: le chupan la savia', 'Mira si tienen raíces metidas en el árbol. ¿De dónde toman el agua?'),
        si('Comensalismo: solo lo usan de apoyo'),
        no('Mutualismo: le dan sombra al árbol', 'El árbol no necesita sombra en sus ramas. ¿Qué gana el árbol realmente?'),
      ], 'Antes de decir parásito, pregunta qué pierde el otro.'),
      31: q('Se quitan todos los gavilanes de una reserva. ¿Qué crees que les pasa a los ratones a la larga?', [
        no('Les va bien para siempre', 'Crecen, sí. Pero el pasto del lugar es el mismo. ¿Hasta dónde pueden llegar?'),
        no('Desaparecen', 'Sin cazador, ¿por qué desaparecerían? Piensa en qué los frena ahora.'),
        si('Llegan al tope y los frena el hambre'),
      ], 'El depredador no es el malo. Mira.'),
      33: q('Dos escarabajos comen semillas. Solos, cada uno llega a 300. Juntos, uno llega a 250 y el otro a 40. ¿Qué relación es?', [
        no('Mutualismo: viven juntos', 'Vivir en el mismo lugar no es ayudarse. ¿Les fue mejor o peor que solos?'),
        no('Depredación: uno se come al otro', 'Los dos comen semillas. Nada dice que uno coma escarabajos.'),
        si('Competencia'),
        no('Comensalismo: a uno le da igual', 'Compara a cada uno solo y acompañado: ¿a alguno le dio igual?'),
      ], 'Mira cómo caen las demás.'),
    },
    final: { elige: 'Para cerrar: llegan unos caracoles de otro país a un humedal. Comen las mismas plantas que los locales y nadie se los come. ¿Qué es lo más probable?', opciones: [
      no('Conviven sin problema', 'Comen lo mismo y la comida es limitada. ¿Quién tiene la ventaja si a uno nadie lo frena?'),
      si('Los forasteros crecen y desplazan a los locales'),
      no('Los locales se los comen', 'Los locales comen plantas, no caracoles. ¿Quién frena al recién llegado?'),
    ], bien: 'Quién gana y quién pierde, el tope del lugar y los vecinos en la red: ya lees un ecosistema vivo.' },
    nota: 'Las curvas de presa y depredador son un modelo: en la naturaleza los ciclos son menos regulares. La capacidad de carga también cambia con las lluvias y las estaciones.',
  };
})();
