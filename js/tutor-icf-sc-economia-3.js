// Clase con tutor de icf-sc-economia-3 (comercio internacional, cadenas globales, aranceles y tratados, globalización).
// Antes de cada explicación va una predicción; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-sc-economia-3'] = {
    saludo: 'Hoy vas a ver cómo los países compran y venden entre sí, y por qué un problema lejano puede subir el precio del pan aquí. Yo pregunto; tú apuestas.',
    salta: { repaso: [0, 1] },
    pasos: {
      0: q('Colombia le vende café a Alemania. Para Colombia, ¿eso qué es?', [
        no('Importar', 'Importar es traer algo de afuera. Aquí el café sale de Colombia hacia otro país.'),
        si('Exportar'),
        no('Un arancel', 'Un arancel es un impuesto a lo que entra. Aquí nadie está cobrando: Colombia está vendiendo.'),
      ], 'Unas palabras para empezar.'),
      2: q('Un celular que compras en Nariño, ¿en cuántos países crees que se hizo?', [
        no('En uno solo: el que dice la caja', 'La caja nombra dónde lo armaron. ¿Y los minerales, la pantalla, los programas?'),
        si('En muchos'),
        no('En Colombia, porque aquí lo compraste', 'Comprarlo aquí no quiere decir que se hizo aquí. Piensa de dónde salen sus partes.'),
      ], 'Sigue al celular por el mundo.'),
      4: {
        antes: [{ elige: 'Si el celular se hace en muchos países, ¿qué crees que pasa si una fábrica de chips para tres meses?', opciones: [
          no('Nada: otro país los hace de inmediato', 'Los chips se hacen en pocos lugares, con máquinas carísimas. ¿Se reemplazan de un día para otro?'),
          si('Se retrasan teléfonos en todo el mundo'),
          no('Solo le afecta al país de la fábrica', 'Esa fábrica le vende a muchas marcas de muchos países. ¿A quién le llegan tarde?'),
        ], bien: 'Mira la cadena parada por parada.' }],
        despues: [{ vamos: 4, otra: 'Es como un plato de bandeja paisa hecho por cinco cocineros: si el del chicharrón no llega, el plato no sale aunque los otros cuatro estén listos.' }],
      },
      5: { pistas: ['Recuerda cuántos lugares del mundo fabrican chips.', 'Piensa a cuántas marcas, en cuántos países, les vende esa fábrica.'] },
      6: q('Hace dos mil años, por la Ruta de la Seda, ¿qué crees que viajaba además de mercancías?', [
        no('Nada más: solo se movía seda', 'Por ahí llegaron el papel y la pólvora a Europa. Y también algo que nadie quería.'),
        si('Ideas, inventos y hasta enfermedades'),
        no('Solo soldados que conquistaban', 'Era sobre todo una red de comercio. Piensa qué más lleva un viajero que va de pueblo en pueblo.'),
      ], 'El comercio lejano no es nuevo. Mira.'),
      7: { antes: [{ solo: 'cero', di: 'Una mercancía es algo que se compra y se vende. Busca algo que se lleva de un lugar a otro sin que nadie lo pague.' }] },
      8: q('Colombia quita el arancel a unos zapatos importados. ¿Crees que todos ganan?', [
        no('Sí: todos pagan menos', 'El comprador ahorra, sí. ¿Y el taller colombiano que hace zapatos?'),
        si('No: el comprador ahorra y el taller de aquí arriesga'),
        no('No: todos pierden', 'Alguien sí gana: quien compra zapatos más baratos y quien los importa.'),
      ], 'La puerta se abre en los dos sentidos.'),
      10: {
        antes: [{ elige: 'Colombia firma un tratado de libre comercio con otro país. ¿Quién baja los aranceles?', opciones: [
          no('Solo Colombia', 'Si solo Colombia bajara, no sería un acuerdo entre dos. ¿Qué gana Colombia a cambio?'),
          no('Solo el otro país', 'El otro país no regala su mercado. ¿Qué pide a cambio?'),
          si('Los dos países'),
        ], bien: 'Mira quién gana y quién puede perder.' }],
        despues: [{ vamos: 10, otra: 'Es como dos vecinos que acuerdan quitar la reja entre sus patios: los dos pasan más fácil, pero la mascota del otro también entra a tu jardín.' }],
      },
      11: { pistas: ['Piensa en quién vendía leche en polvo aquí antes del tratado.', 'Si ahora llega una más barata de afuera, ¿a quién le compran menos?'] },
      12: q('Un grupo colombiano canta reguetón con palabras de su región. ¿Qué crees que es eso?', [
        no('Algo cien por ciento extranjero', 'Tiene palabras y sonidos de aquí. No es solo de afuera.'),
        no('Algo cien por ciento local', 'El género viajó por el mundo antes de llegar. No es solo de aquí.'),
        si('Una mezcla de lo mundial con lo local'),
      ], 'También viajan costumbres, reglas y problemas.'),
      14: q('¿Qué crees que le trae más plata de afuera a Colombia?', [
        no('Las flores', 'Colombia vende muchas flores, pero no son lo que más plata trae. Busca algo que se saca de la tierra y se acaba.'),
        si('El petróleo y el carbón'),
        no('El banano', 'El banano es importante en Urabá, pero no es lo primero. Piensa en minas y pozos.'),
      ], 'Mira qué vende cada región.'),
      15: { antes: [{ solo: 'cero', di: 'El petróleo sale sobre todo de los Llanos Orientales. Busca el departamento grande de los Llanos que queda junto a Cundinamarca.' }] },
      16: q('Una sequía en otro continente arruina la cosecha de trigo. ¿Puede subir el pan en Colombia?', [
        no('No: el problema fue lejos', 'Colombia compra casi todo su trigo afuera. Si hay menos trigo en el mundo, ¿a qué precio lo compra?'),
        si('Sí, porque baja la oferta de trigo'),
        no('Sí, pero solo si Colombia también tiene sequía', 'No hace falta sequía aquí. Basta con que el trigo que se importa salga más caro.'),
      ], 'Mira cómo viaja el problema.'),
      18: q('Colombia compra más celulares de afuera que antes. ¿Cómo se llama eso?', [
        no('Exportar', 'Exportar es vender afuera. Aquí los celulares entran al país.'),
        si('Importar'),
        no('Arancel', 'El arancel es el impuesto que se puede cobrar. Lo que pasa aquí es comprar afuera.'),
      ], 'Leer al revés cambia toda la respuesta. Mira otros errores.'),
      20: q('Un tratado quita el arancel al maíz importado, que es más barato. ¿Quién tiene más razones para oponerse?', [
        no('Las familias que compran maíz', 'Las familias pagarían menos. ¿Por qué se opondrían?'),
        no('Las empresas que importan maíz', 'Ellas venden más barato y ganan. Estarían a favor.'),
        si('Los que siembran maíz aquí'),
      ], 'Mira la tabla de quién gana y quién pierde.'),
      22: { pistas: ['Piensa quién respira el aire o toma el agua cerca de esas fábricas.', 'Busca el argumento que dice que otros pagan el daño.'] },
    },
    final: { elige: 'Para cerrar: sube mucho el precio mundial del petróleo. ¿Qué lección de hoy te ayuda a prever el efecto en Colombia?', opciones: [
      no('Que el comercio solo afecta a los países ricos', 'Colombia vende petróleo afuera. ¿No le llega nada de ese cambio?'),
      no('Que un cambio lejano nunca se siente aquí', 'Recuerda el trigo y los chips: en una red, lo lejano llega.'),
      si('Que entra más plata, sobre todo a las regiones petroleras'),
    ], bien: 'Lo que entra y sale, quién gana y quién arriesga, y lo lejano que llega: ya lees el comercio.' },
    nota: 'Las cadenas y tratados se cuentan de forma simple. En la realidad intervienen precios, monedas y reglas que aquí no caben.',
  };
})();
