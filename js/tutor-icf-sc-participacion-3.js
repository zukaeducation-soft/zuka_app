// Clase con tutor de icf-sc-participacion-3 (la Constitución como regla mayor y sus tres caminos de reforma).
// Antes de cada explicación va una predicción con casos cotidianos (el reglamento de un conjunto, una norma del concejo).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-participacion-3'] = {
    saludo: 'Hoy vas a entender por qué la Constitución manda sobre todas las normas y por qué cambiarla cuesta tanto. Yo pregunto y tú apuestas antes de ver.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('En un conjunto de casas, un vecino quiere cambiar el reglamento a su gusto. ¿Puede hacerlo solo?', [
        no('Sí, si es el dueño más antiguo', 'La antigüedad no le da el poder de cambiar las reglas de todos. ¿Quién debería decidir?'),
        si('No: se necesita una asamblea y más votos'),
        no('Sí, si avisa antes', 'Avisar no es lo mismo que decidir entre todos. ¿Qué piden las reglas importantes?'),
      ], 'Con la Constitución pasa igual, pero más exigente.'),
      2: q('Un concejo aprueba una norma que choca con la Constitución. ¿Qué pasa con esa norma?', [
        no('Vale, porque es más reciente', 'Que sea nueva no la pone más arriba. ¿Quién está en el escalón más alto?'),
        si('No vale'),
        no('Vale solo en ese municipio', 'Ningún territorio está por fuera de la regla mayor. ¿Puede una norma de abajo contradecirla?'),
      ], 'Las normas tienen escalones.'),
      4: {
        antes: [{ elige: 'Los ciudadanos votan directamente un texto que cambia un artículo de la Constitución. ¿Qué camino es?', opciones: [
          no('Acto legislativo', 'Ese camino se recorre en el Congreso. Aquí vota la gente.'),
          si('Referendo'),
          no('Asamblea constituyente', 'En la asamblea deciden miembros elegidos para eso. Aquí la gente vota el texto mismo.'),
        ], bien: 'Tres caminos para reformarla.' }],
        despues: [{ vamos: 4, otra: 'Piensa en cambiar las reglas de un torneo: las puede cambiar el comité tras varias reuniones, todos los equipos votando una propuesta, o un grupo elegido solo para reescribirlas.' }],
      },
      5: { antes: [{ solo: 'cero', di: 'Para cada caso, mira quién discute o quién vota: ¿el Congreso, toda la gente o unos miembros elegidos para eso?' }] },
      6: q('¿Para qué sirve que cambiar la Constitución sea lento y difícil?', [
        no('Para que nunca se pueda cambiar', 'Sí se puede: hay tres caminos. La dificultad tiene otro fin.'),
        si('Para proteger a quien hoy es minoría'),
        no('Para que los congresistas trabajen más', 'El trabajo no es el objetivo. Piensa en una mayoría que cambia de un año a otro.'),
      ], 'La lentitud tiene un para qué.'),
      8: {
        antes: [{ elige: 'Un acto legislativo para reformar la Constitución, ¿cuántos debates necesita en el Congreso?', opciones: [
          no('Uno, si hay muchos votos', 'Muchos votos no reemplazan los pasos. Una reforma pide más que una ley.'),
          no('Cuatro, como una ley', 'Una ley ordinaria pide cuatro. La Constitución exige el doble.'),
          si('Ocho'),
        ], bien: 'Los pasos y el límite.' }],
        despues: [{ vamos: 8, otra: 'Es como cambiar los cimientos de una casa: puedes cambiar ventanas y pisos con permisos, pero no tumbar las columnas que la sostienen. Reformar no es reemplazar los pilares.' }],
      },
      9: { pistas: ['Recuerda cuántos debates pide un acto legislativo.', 'Piensa en quién revisa si el camino de la reforma se respetó.'] },
      10: q('¿Qué argumento apoya mejor que reformar la Constitución sea difícil?', [
        no('Que nunca se puede cambiar', 'Eso es falso: hay tres caminos. Un argumento no puede apoyarse en algo falso.'),
        si('Que protege los derechos de quien hoy es minoría'),
        no('Que todo cambio es malo', 'El «todo» generaliza sin datos. ¿Explica el porqué?'),
      ], 'Así lo pregunta el examen.'),
      11: { antes: [{ solo: 'cero', di: 'En un referendo vota la gente, pero antes alguien debe aprobar que se lleve a las urnas: el Congreso, con una ley.' }] },
    },
    final: { elige: 'Para cerrar: una mayoría en el Congreso quiere, en un solo debate, quitar la división del poder. ¿Qué pasa?', opciones: [
      no('Se puede: tienen la mayoría', 'Los votos no saltan los pasos ni los límites. ¿Cuántos debates y qué se puede tocar?'),
      si('No vale: faltan debates y no se puede sustituir un pilar'),
      no('Vale si después lo firma el presidente', 'La firma no arregla un camino mal hecho. ¿Quién revisa el procedimiento?'),
    ], bien: 'Regla mayor, tres caminos exigentes y un límite: ya lo tienes.' },
    nota: 'Se simplificó: los tres caminos tienen más requisitos (mayorías, firmas, umbrales) y la doctrina de la sustitución tiene matices.',
  };
})();
