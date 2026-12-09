// Clase con tutor de icf-sc-geografia-1 (regiones de Colombia, clima y altura, escala de mapas y densidad de población).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-geografia-1'] = {
    saludo: 'Hoy recorremos el territorio colombiano: sus regiones, por qué hace frío en la montaña y cómo se lee un mapa. Yo pregunto primero; tú apuestas.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('Colombia está cerca del ecuador. ¿Qué crees que cambia más el clima de un lugar a otro aquí?', [
        no('Las estaciones: invierno y verano', 'Cerca del ecuador no hay estaciones fuertes como en Europa. ¿Qué sí cambia entre Cartagena y Bogotá?'),
        si('La altura'),
        no('La distancia al mar', 'Medellín y Bogotá están lejos del mar y tienen climas distintos. ¿Qué tienen diferente?'),
      ], 'Y una región es una zona con rasgos en común. Mira.'),
      1: q('Colombia tiene seis regiones naturales. ¿Cuál crees que es la más grande, pero con menos gente?', [
        no('La Andina', 'En la Andina vive la mayor parte de la gente del país. Busca una región de selva.'),
        no('La Caribe', 'La Caribe tiene ciudades grandes como Barranquilla y Cartagena. Busca una con muy pocas ciudades.'),
        si('La Amazonía'),
      ], 'Míralas encenderse una por una.'),
      2: { antes: [{ solo: 'cero', di: 'Busca el departamento del occidente que toca el Pacífico y que, por el norte, llega hasta el golfo de Urabá, en el Caribe.' }] },
      4: q('Si subes mil metros por una montaña colombiana, ¿cuánto crees que baja la temperatura?', [
        no('Nada: el clima es igual en todo el país', 'Piensa en Cartagena y Bogotá el mismo día. ¿Sientes lo mismo?'),
        si('Unos seis grados'),
        no('Unos treinta grados', 'Con eso, a 2 000 metros todo estaría congelado. Bogotá está más alto y no lo está.'),
      ], 'Con eso se calcula el clima de cualquier pueblo.'),
      5: { antes: [{ solo: 'cero', di: 'Tres mil metros son tres veces mil. Si cada mil quita unos seis grados, ¿cuántos grados quitan los tres?' }] },
      6: q('Un mapa de lluvias y un mapa de carreteras del mismo país, ¿muestran lo mismo?', [
        no('Sí: todo mapa muestra todo', 'Si un mapa lo mostrara todo, no se podría leer. ¿Qué tiene que hacer quien lo dibuja?'),
        si('No: cada mapa escoge qué mostrar'),
        no('Sí, pero con colores distintos', 'No es solo el color: uno tiene ríos y nubes, el otro vías. Cada uno deja cosas por fuera.'),
      ], 'Y además escoge a qué escala. Mira.'),
      7: { pistas: ['Pasa primero los 50 000 cm de cada centímetro a metros.', 'Si un centímetro son 500 metros, ¿cuántos metros son cuatro?'] },
      8: q('Hoy en Colombia, ¿dónde crees que vive la mayoría de la gente?', [
        no('En el campo, en veredas', 'Eso era así hace mucho. Muchas familias se movieron a las ciudades en el siglo XX.'),
        si('En las ciudades'),
        no('Repartida igual entre campo y ciudad', 'No hay empate: de cada cuatro personas, la mayoría está en un solo lado.'),
      ], 'La población se concentra, se mueve y envejece.'),
      9: {
        antes: [{ elige: 'Un departamento enorme de la Amazonía y uno pequeño del Caribe. ¿Cuál crees que tiene más personas por kilómetro cuadrado?', opciones: [
          no('El enorme, porque cabe más gente', 'Que quepa más no quiere decir que haya más. ¿Qué tan llena está la Amazonía de ciudades?'),
          si('El pequeño del Caribe'),
          no('Los dos igual', 'Densidad es gente entre área. Si el área es muy distinta y la gente también, ¿saldría igual?'),
        ], bien: 'Míralo en el mapa de densidad.' }],
        despues: [{ vamos: 9, otra: 'Densidad es qué tan apretados están: diez personas en un ascensor están más apretadas que cien en un estadio, aunque sean menos.' }],
      },
      10: { pistas: ['Divide la gente de cada lugar entre sus kilómetros cuadrados.', 'Compara los dos resultados: ¿cuál da más personas por km²?'] },
      11: {
        antes: [{ elige: 'En un mapa a escala 1 : 100 000, ¿cuánto vale en la realidad cada centímetro del mapa?', opciones: [
          no('100 metros', 'Son 100 000 centímetros. ¿Cuántos centímetros tiene un metro?'),
          si('Un kilómetro'),
          no('100 kilómetros', 'Te pasaste: 100 000 cm son 1 000 metros. ¿Cuántos kilómetros son mil metros?'),
        ], bien: 'Con eso, mira cómo se saca el área y la densidad.' }],
        despues: [{ vamos: 11, otra: 'Es como una receta en miniatura: primero pasas cada medida a tamaño real, y solo después cocinas. Si cocinas con las medidas del mapa, todo sale mal.' }],
      },
      12: { antes: [{ solo: 'cero', di: 'Ve en orden: convierte cada lado a kilómetros, multiplica para el área y al final divide la gente entre esa área.' }], pistas: ['A escala 1 : 50 000, cada centímetro es medio kilómetro.', 'Con los lados en kilómetros, el área sale pequeña. Divide 900 entre ella.'] },
      13: q('A un municipio llegan muchas familias jóvenes desde el campo. ¿Qué crees que va a necesitar más?', [
        no('Más hogares para ancianos', 'Llegan jóvenes, no viejos. ¿Qué traen las familias jóvenes?'),
        si('Más colegios y vivienda'),
        no('Nada: la población no cambia', 'Llegó más gente al mismo espacio. Algo tiene que cambiar.'),
      ], 'Mira cómo se descartan las otras.'),
      15: { pistas: ['En una pirámide de población, abajo van los más jóvenes.', 'Si la base es ancha, hay muchos de esas edades. ¿Qué necesitan?'] },
    },
    final: { elige: 'Para cerrar: un pueblo andino a 2 000 m crece rápido porque llegan familias del campo. ¿Qué dos datos de esta lección lo describen?', opciones: [
      no('Clima caliente y densidad que baja', 'A 2 000 m hace más fresco que en la costa, y con más gente en el mismo espacio la densidad no baja.'),
      si('Clima más fresco que en la costa y densidad que sube'),
      no('Clima igual al de la costa y densidad igual', 'La altura sí cambia el clima, y llegó gente nueva. Ninguno de los dos queda igual.'),
    ], bien: 'Regiones, altura, escala y población: ya lees el territorio.' },
    nota: 'La regla de unos seis grados por cada mil metros es aproximada. El clima también depende de vientos, lluvias y vegetación.',
  };
})();
