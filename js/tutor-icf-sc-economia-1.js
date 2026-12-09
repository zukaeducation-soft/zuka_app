// Clase con tutor de icf-sc-economia-1 (oferta y demanda, monopolio y cartel, impuestos progresivos y regresivos).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-economia-1'] = {
    saludo: 'Hoy vas a entender de dónde sale un precio, quién manda en un mercado y a quién le pesa un impuesto. Yo pregunto; tú apuestas antes de ver.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('En una subasta hay un solo cuadro y diez personas lo quieren. ¿Qué crees que pasa con el precio?', [
        no('Baja, porque hay mucha gente', 'Más gente queriendo lo mismo no abarata nada. ¿Qué hace cada uno para quedarse con el cuadro?'),
        si('Sube'),
        no('Queda igual al precio de salida', 'Si nadie ofreciera más, la subasta no tendría gracia. ¿Qué hacen los que lo quieren?'),
      ], 'Un mercado funciona parecido. Mira.'),
      2: q('Se daña la cosecha de tomate en todo el país y la gente quiere el mismo tomate de siempre. ¿Qué pasa con su precio?', [
        no('Baja', 'Hay menos tomate para el mismo número de compradores. ¿Eso abarata o encarece?'),
        si('Sube'),
        no('No cambia: el precio lo fija el gobierno', 'En un mercado libre nadie fija el precio del tomate. Sale del tira y afloje.'),
      ], 'Mira cómo se cruzan oferta y demanda.'),
      4: { antes: [{ solo: 'cero', di: 'Si sobra fresa en los puestos, los vendedores tienen más de lo que la gente compra a ese precio. ¿Para vender todo, lo suben o lo bajan?' }], pistas: ['Fíjate en la cuenta: ¿sobra o falta a este precio?', 'Mueve el precio hasta que lo que se ofrece y lo que se pide den igual.'] },
      6: {
        antes: [{ elige: 'Una helada daña la papa. ¿Cuál cambia primero: las ganas de comprar papa o cuánta papa hay para vender?', opciones: [
          no('Las ganas de comprar', 'Una helada no le quita el antojo a nadie. ¿Qué daña la helada?'),
          si('Cuánta papa hay para vender'),
          no('Las dos al mismo tiempo', 'La helada cae sobre los cultivos, no sobre los compradores. Solo uno de los lados cambió.'),
        ], bien: 'Esa es la pregunta clave: quién cambió. Mira.' }],
        despues: [{ vamos: 6, otra: 'Piensa en una fiesta: si llega menos comida, cambia lo que hay (oferta); si llegan más invitados con hambre, cambia lo que se quiere (demanda). Primero mira qué llegó distinto.' }],
      },
      8: q('En un pueblo hay una sola tienda que vende gas. ¿Qué crees que puede hacer con el precio?', [
        no('Nada: el precio lo pone el mercado', 'Con un solo vendedor, ¿a dónde se va el comprador si no le gusta el precio?'),
        si('Subirlo, porque nadie más le compite'),
        no('Tiene que bajarlo para no perder clientes', 'Bajaría si hubiera otra tienda que le robara clientes. Aquí no la hay.'),
      ], 'Importa cuántos venden y si se ponen de acuerdo.'),
      10: q('Si varias empresas compitieran de verdad, ¿qué haría una para quitarle clientes a las otras?', [
        no('Subir el precio igual que las demás', 'Si todas suben igual, nadie gana clientes. ¿Qué atrae a un comprador?'),
        si('Bajar su precio'),
        no('Dejar de vender un tiempo', 'Sin vender, pierde clientes en vez de ganarlos. Piensa en el precio.'),
      ], 'Por eso un aumento igual y a la vez es una señal. Mira.'),
      11: { pistas: ['Si compitieran, ¿alguna intentaría quedarse con los clientes de las otras?', 'Busca la opción que habla de una señal, no de una prueba segura.'] },
      12: q('Un impuesto cobra el 5 % a quien gana poco y el 20 % a quien gana mucho. ¿Cómo se llama?', [
        no('Regresivo', 'Regresivo le pesa más al que tiene menos. Aquí, ¿a quién se le cobra mayor parte?'),
        si('Progresivo'),
        no('Indirecto', 'Indirecto es el que va en el precio de lo que compras. Este depende de cuánto gana cada uno.'),
      ], 'Pregunta cuándo se paga y a quién le pesa más.'),
      14: {
        antes: [{ elige: 'El IVA es igual para todos en el precio de lo que se compra. ¿A quién crees que se le lleva una parte más grande de lo que gana?', opciones: [
          no('Al que gana más, porque compra más cosas', 'Paga más pesos, sí. Pero ¿qué parte de su ingreso es eso?'),
          si('Al que gana menos'),
          no('A todos igual, porque la tarifa es igual', 'La tarifa es igual por compra, no por ingreso. Quien gasta casi todo lo que gana, ¿qué parte entrega?'),
        ], bien: 'Mira la gráfica y lee primero las unidades.' }],
        despues: [{ vamos: 14, otra: 'Mil pesos de más en el bus le duelen distinto a quien gana poco que a quien gana mucho: el valor es igual, el peso no. Eso mide la gráfica.' }],
      },
      15: { pistas: ['Separa el dato de lo que alguien opina sobre él.', 'La gráfica muestra cuánto se gasta en comida; no dice por qué ni qué se debería hacer.'] },
      16: q('¿Quién crees que decide en Colombia que exista un impuesto nacional nuevo?', [
        no('El presidente, con un decreto', 'El presidente firma al final, pero no puede crear impuestos solo. ¿Quién vota las leyes?'),
        no('El ministro de Hacienda, en televisión', 'El ministro puede proponer, pero anunciar no es aprobar. Falta quien vota.'),
        si('El Congreso, con una ley'),
      ], 'Mira el camino de un impuesto.'),
      18: q('Hay sequía y la cebolla escasea; a la vez llegan muchos turistas que la quieren. ¿Qué pasa con el precio?', [
        no('No se sabe: son dos cambios', 'Mira hacia dónde empuja cada uno. Si los dos empujan al mismo lado, ¿hay duda?'),
        si('Sube con seguridad'),
        no('Baja, porque se compensan', 'Para compensarse tendrían que empujar a lados contrarios. ¿Es así?'),
      ], 'Mira cuándo se sabe y cuándo no.'),
      19: { antes: [{ solo: 'cero', di: 'Más cosecha empuja el precio hacia abajo. Más ganas de comprar lo empujan hacia arriba. Si empujan a lados contrarios, ¿se puede saber sin datos cuál gana?' }] },
      21: q('Sube el precio del arroz y la gente compra menos arroz. ¿Qué crees que cambió?', [
        no('Subió la demanda', 'Si más gente quisiera arroz, se compraría más, no menos. Mira qué pasó con la cantidad.'),
        si('Bajó la oferta'),
        no('Bajó la demanda', 'Si la gente quisiera menos arroz, el precio no tendría por qué subir. Busca el otro lado.'),
      ], 'Ese es uno de los errores que quitan puntos. Mira los demás.'),
      23: q('Un impuesto pone el mismo valor por botella de gaseosa a ricos y pobres. ¿A quién le pesa más?', [
        no('Al rico, porque compra más botellas', 'Puede pagar más pesos, pero piensa qué parte de su ingreso es eso.'),
        no('A la tienda, que lo cobra', 'La tienda lo recoge, pero va en el precio. ¿Quién saca la plata al final?'),
        si('Al que gana menos'),
      ], 'Mira cómo caen las otras opciones.'),
      25: { pistas: ['Si venden por debajo de lo que les cuesta, ¿ganan o pierden en cada libra?', 'Piensa en lo que harán los productores con su queso a ese precio.'] },
    },
    final: { elige: 'Para cerrar: en un pueblo hay dos panaderías que se ponen de acuerdo para subir el pan, y llega una tercera. ¿Qué es lo más probable?', opciones: [
      no('Las tres suben igual para siempre', 'La nueva quiere clientes. Si cobra igual, ¿por qué se iría la gente con ella?'),
      si('La nueva baja el precio y el pacto se debilita'),
      no('Nada cambia: el precio lo fija el alcalde', 'El precio del pan no lo fija el alcalde. Sale de cuántos venden y de la competencia.'),
    ], bien: 'Oferta y demanda, cuántos venden y a quién le pesa cada cobro: ya lees un mercado.' },
    nota: 'Los mercados de la lección son ideales: muchos compradores bien informados. En la vida real hay costos, publicidad y reglas que los cambian.',
  };
})();
