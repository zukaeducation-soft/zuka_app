// Clase con tutor de icf-cn-cts-2 (recursos renovables, kWh, CO₂ en toneladas, efecto invernadero, residuos, huella de una casa y
// costo-beneficio). Las predicciones salen del recibo de la luz, el bus y la basura del colegio; los errores son las ideas previas
// típicas: «el efecto invernadero es puro daño», «el hueco de ozono calienta la Tierra», «kW y kWh son lo mismo», «renovable es gratis».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-cts-2'] = {
    saludo: 'Hoy vas a leer el recibo de la luz, contar el CO₂ de una casa y pesar en una balanza lo bueno y lo malo de una tecnología. Yo pregunto, tú pruebas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('En una hidroeléctrica, ¿qué hace que se produzca la electricidad?', [
        no('El agua tiene electricidad guardada', 'El agua del río no te da corriente al tocarla. Algo tiene que moverse para que aparezca.'),
        si('El agua cae y hace girar una turbina'),
        no('Se quema el agua', 'El agua no arde. Piensa en la fuerza con que baja desde la represa.'),
      ]),
      1: { antes: [{ solo: 'cero', di: 'Del aire, el carbono pasa a los seres vivos cuando las plantas hacen fotosíntesis. Ese es el único lugar que lo saca del aire.' }] },
      3: q('¿Por qué el petróleo es un recurso no renovable?', [
        no('Porque contamina', 'Contaminar es otro problema. Lo que decide si es renovable es cuánto tarda en volver a formarse.'),
        si('Porque tardó millones de años en formarse'),
        no('Porque es caro', 'El precio sube y baja. La pregunta es si la naturaleza lo repone a tiempo.'),
      ]),
      4: { pistas: ['Si crecen 40 al año, ¿cuántos puedes talar sin bajar de 500?'] },
      5: q('Los paneles solares no echan humo. ¿Tienen algún costo para el ambiente?', [
        no('Ninguno: son limpios', 'No echan humo al funcionar, pero algo hay que hacer para fabricarlos y guardar la energía de noche.'),
        si('Sí: fabricarlos y sus baterías exigen minerales'),
        no('Sí: sueltan gases al calentarse', 'Un panel no quema nada. Mira más bien de dónde salen sus materiales.'),
      ], 'Toda fuente tiene ventajas y costos.'),
      7: {
        antes: [{ elige: 'Una plancha de 1 000 W funciona 2 horas. ¿Cuánta energía gasta?', opciones: [
          no('1 000 W', 'Eso es qué tan rápido gasta, no cuánto gastó. Falta tener en cuenta las horas.'),
          si('2 kWh'),
          no('0.5 kWh', 'Dividir diría que más tiempo prendida gasta menos. ¿Cuadra eso con el recibo?'),
        ], bien: 'Potencia por tiempo. Mira.' }],
        despues: [{ vamos: 7, otra: 'Los kW son como la velocidad de un carro y los kWh como los kilómetros recorridos: el recibo cobra el recorrido, no la velocidad.' }],
      },
      8: { pistas: ['En 30 días tiene que gastar 12 kWh: ¿cuánto por día?', 'A 0.1 kW, ¿cuántas horas dan esos kWh de cada día?'] },
      9: q('Un bus suelta 4 500 kg de CO₂. ¿Cuántas toneladas son?', [
        no('4 500 toneladas', 'Una tonelada son 1 000 kg. ¿Puede haber más toneladas que kilos?'),
        si('4.5 toneladas'),
        no('45 toneladas', 'Corriste la coma de más. ¿Cuántos grupos de mil caben en 4 500?'),
      ]),
      10: { antes: [{ solo: 'cero', di: 'Cada bloque es una tonelada, 1 000 kg. Mira cuántos miles hay en 7 500 y qué parte de bloque sobra.' }] },
      11: {
        antes: [{ elige: 'Sin gases de efecto invernadero, ¿cómo estaría la Tierra?', opciones: [
          no('Más fresca y mejor', 'Esos gases guardan parte del calor del suelo. Sin ellos, ¿cuánto calor se quedaría?'),
          si('Helada'),
          no('Igual', 'Si no hicieran nada, nadie hablaría de ellos. ¿Qué hacen con el calor que devuelve el suelo?'),
        ], bien: 'El problema no es que exista. Mira.' }],
        despues: [{ vamos: 11, otra: 'Es como una cobija: una te abriga bien en la noche; cinco cobijas encima te hacen sudar. El problema es echarle cobijas de más.' }],
      },
      12: { pistas: ['¿Cuántos tramos de 10 km hay en 150 km?'] },
      13: q('En una gráfica de barras, las líneas van de 40 en 40. Una barra queda justo en la mitad entre 80 y 120. ¿Cuánto vale?', [
        no('90', 'La mitad de un tramo de 40 no es 10. ¿Cuánto es la mitad de 40?'),
        si('100'),
        no('80', 'Eso sería si la barra llegara a la línea de abajo. Está en la mitad.'),
      ]),
      14: { pistas: ['175 queda entre 150 y 200.'] },
      15: q('¿Qué ayuda más al ambiente con las bolsas plásticas?', [
        no('Reciclarlas', 'Reciclar ayuda, pero también gasta energía y agua. ¿Hay algo que evite la bolsa desde antes?'),
        si('No pedirlas: llevar tu propia bolsa'),
        no('Quemarlas', 'Quemarlas suelta humo y gases. Eso empeora las cosas.'),
      ]),
      16: { pistas: ['Reducir es que el residuo ni siquiera aparezca.'] },
      17: q('Una cáscara de plátano, ¿a dónde va?', [
        no('Al reciclaje con el plástico', 'El reciclaje es para materiales que se funden o se rehacen. La cáscara viene de un ser vivo.'),
        si('Al compost'),
        no('Con las pilas', 'Las pilas van aparte por sus sustancias peligrosas. Una cáscara no tiene eso.'),
      ]),
      19: q('Con la tabla de emisiones por kWh, ¿qué fuente sale en cero si se cuenta su fabricación?', [
        no('La solar', 'No echa humo al funcionar, pero fabricar los paneles sí suelta gases. ¿Queda en cero?'),
        no('La represa', 'Suelta poco gas, pero inunda tierra y su construcción gasta cemento.'),
        si('Ninguna'),
      ], 'Por eso «nada» es una trampa.'),
      20: { antes: [{ solo: 'cero', di: 'kWh por gramos de cada kWh da gramos. Para pasar a kilos, divide entre 1 000.' }] },
      21: {
        antes: [{ elige: 'Una casa con bombillos LED, un televisor y una ducha eléctrica de 20 minutos al día. ¿Qué gasta más kWh al mes?', opciones: [
          no('Los bombillos: están prendidos más horas', 'Muchas horas, pero de muy poca potencia. Multiplica potencia por horas antes de decidir.'),
          no('El televisor', 'Gasta más que los bombillos, pero hay un aparato de 3 000 W en la lista.'),
          si('La ducha, aunque se use poco'),
        ], bien: 'Mira la cuenta de cada uno.' }],
        despues: [{ vamos: 21, otra: 'Es como el gasto de un mes: un café diario parece poco, pero un almuerzo caro a la semana puede pesar más. Cuenta precio por veces.' }],
      },
      22: { pistas: ['Busca el aparato que más kWh gasta: ahí un pequeño cambio rinde más.', 'Hay que bajar 30 kWh al mes: prueba primero con el aparato más gastón y mira cuánto baja.'] },
      23: q('Un bus eléctrico no echa humo en la calle. Para decidir si conviene, ¿qué haces?', [
        no('Comprarlo: es eléctrico', 'Mirar solo lo bueno es mirar una columna. ¿Cuánto cuesta y qué pide su batería?'),
        si('Poner beneficios y costos en una balanza'),
        no('Descartarlo: es caro', 'Mirar solo lo malo también es mirar una columna. ¿Qué se gana con él?'),
      ]),
      24: { antes: [{ solo: 'cero', di: 'Beneficio es lo que se gana; costo, lo que se paga en plata o ambiente; corrección, lo que se hace después para bajar un costo.' }] },
      25: q('¿Qué tiene que ver el hueco de la capa de ozono con el calentamiento global?', [
        no('Es su causa principal', 'El ozono filtra los rayos ultravioleta, los que queman la piel. ¿Eso es lo mismo que guardar calor?'),
        si('Muy poco: es otro problema'),
        no('Por el hueco entra el calor', 'El calor lo guardan otros gases. El hueco deja pasar más ultravioleta, no más calor.'),
      ], 'Esa y otras dos confusiones.'),
      27: q('Se construye una represa y se inunda un bosque. ¿Cuál es la consecuencia más directa?', [
        no('El río desaparece', 'El río sigue: solo se represa. Busca lo que pasa de inmediato.'),
        no('Se acaba el oxígeno del planeta', 'Eso es exagerado y lejano. ¿Qué le pasa al bosque mismo?'),
        si('El bosque queda bajo el agua y se pierde'),
      ]),
      28: { pistas: ['Reducir es que la botella ni siquiera llegue al colegio.'] },
    },
    final: { elige: 'Para cerrar: tu familia quiere bajar la huella de carbono de la casa. ¿Qué tiene más efecto?', opciones: [
      no('Desconectar los bombillos LED', 'Gastan muy poquitos kWh. Busca el aparato de mayor potencia por horas.'),
      si('Acortar la ducha eléctrica'),
      no('Apagar el televisor un día al mes', 'Un día al mes es muy poco tiempo. Piensa en lo que gasta más cada día.'),
    ], bien: 'Potencia por horas, la fuente que la produce y la balanza de costos: ya decides con datos.' },
    nota: 'Las emisiones por kWh y por kilómetro van redondeadas. El «18 bajo cero» sin efecto invernadero es un promedio del planeta.',
  };
})();
