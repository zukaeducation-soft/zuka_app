// Clase con tutor de icf-ma-finanzas-2 (precios: porcentajes, contado y crédito, multiplicador, IVA de ida y vuelta,
// descuentos seguidos, cuotas con abono fijo y errores comunes). Las preguntas pasan por la tienda de doña Rosa.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-finanzas-2'] = {
    saludo: 'Hoy vas a leer precios como un experto: descuentos, IVA y cuotas. Ya no te van a engañar con un «60 % de descuento». Yo pregunto y la figura muestra.',
    salta: { repaso: [0, 1, 2, 3, 4, 5, 6] },
    pasos: {
      0: q('Unos audífonos de 64 000 tienen 15 % de descuento. ¿Cómo armas el 15 %?', [
        no('Dividiendo entre 15', 'Dividir entre 15 da una de quince partes, no quince de cien. ¿Qué pedazos fáciles conoces?'),
        si('El 10 % más el 5 %'),
        no('El 10 % más el 1 %', 'Eso da 11 %. ¿Qué pedazo es la mitad del 10 %?'),
      ], 'Mira los pedazos.'),
      2: { antes: [{ solo: 'cero', di: 'Saca el 10 % corriendo el punto y toma la mitad para el 5 %. Lo que se paga es el precio menos esos dos pedazos.' }] },
      3: q('Una nevera de 1 800 000 se paga en 12 cuotas de 175 000. ¿Pagas más, menos o igual que de contado?', [
        no('Igual: es el mismo precio repartido', 'Multiplica 12 por 175 000 y compáralo con 1 800 000. ¿Da lo mismo?'),
        si('Más'),
        no('Menos: cada cuota es pequeña', 'Cada cuota es pequeña, pero son muchas. ¿Cuánto suman todas?'),
      ], 'Ese extra tiene nombre. Mira.'),
      4: { pistas: ['Cuenta 8 cuotas en la barra.', 'Compara ese total con el precio de contado.'] },
      5: q('Un descuento del 30 %: ¿por cuánto multiplicas el precio para saber lo que pagas?', [
        no('Por 0.3', 'Eso te da el pedazo que te quitan, no lo que pagas. ¿Qué parte del precio queda?'),
        si('Por 0.7'),
        no('Por 1.3', 'Multiplicar por más de 1 sube el precio. Un descuento, ¿lo sube o lo baja?'),
      ], 'Eso es el multiplicador. Mira.'),
      6: { pistas: ['Un descuento deja menos del precio: menos de 1.', 'Un aumento deja más del precio: más de 1.'] },
      7: {
        antes: [{ elige: 'Algo cuesta 357 mil con IVA del 19 %. ¿Cómo hallas el precio sin IVA?', opciones: [
          no('Le quito el 19 % a 357', 'El 19 % se sacó de la base, no de 357. Si lo sacas de 357, ¿quitas lo mismo que se sumó?'),
          si('Divido 357 entre 1.19'),
          no('Multiplico 357 por 0.81', 'Eso es quitarle el 19 % a 357, con otra cara. ¿De qué precio salió el IVA?'),
        ], bien: 'Ir es multiplicar; volver es dividir. Mira.' }],
        despues: [{ vamos: 7, otra: 'Si subiste tres pisos en ascensor, para volver bajas tres pisos, no «el 19 % del edificio». Volver es deshacer lo mismo que se hizo.' }],
      },
      8: { pistas: ['El 10 % se saca de la base, no de 550.', '¿Qué base por 1.1 da 550?'] },
      9: q('Un recibo dice 833 000 con IVA del 19 %. ¿Qué parte del precio base es ese total?', [
        no('El 100 %', 'El total ya trae el IVA encima. ¿Es solo el precio base?'),
        si('El 119 %'),
        no('El 81 %', 'Ese sería el precio menos el 19 %. Aquí el IVA se sumó, no se quitó.'),
      ], 'Mira cada cuenta.'),
      10: { antes: [{ solo: 'cero', di: 'El total es el 119 % del precio sin IVA. Para volver se divide entre el multiplicador.' }] },
      11: {
        antes: [{ elige: 'Una prenda tiene 50 % de descuento y encima otro 20 %. ¿Qué descuento total recibes?', opciones: [
          no('70 %', 'El 20 % no se saca del precio completo. ¿De qué precio se saca, después del primer descuento?'),
          si('60 %'),
          no('100 %, casi gratis', 'Ni sumándolos llegarías a 100. Y el segundo se saca de la mitad que quedó.'),
        ], bien: 'Mira por qué no se suman.' }],
        despues: [{ vamos: 11, otra: 'Si te comes la mitad de una pizza y después el 20 % de lo que queda, no te comiste el 70 % de la pizza: el segundo pedazo salió de la mitad.' }],
      },
      12: { pistas: ['Después del primer 10 %, quedan 90 cuadritos.', 'El segundo 10 % es de esos 90.'] },
      13: q('Unos zapatos de 160 000 bajan 25 % y luego 10 %. ¿De qué precio sale el 10 %?', [
        no('De 160 000', 'Eso sería si el primer descuento no hubiera pasado. ¿Cuánto cuestan después del 25 %?'),
        si('Del precio que quedó después del 25 %'),
        no('Del 25 % que se rebajó', 'El descuento se saca del precio, no de lo rebajado. ¿Qué precio tienen ahora?'),
      ], 'Mira cuenta por cuenta.'),
      14: {
        antes: [{ solo: 'cero', di: 'Devuélvete de a un descuento. Bajar 30 % deja el 70 %: para deshacerlo se divide entre 0.7.' }],
        pistas: ['Los 28 000 son el 70 % del precio tras la primera rebaja.', 'Ese precio es el 80 % del original.'],
      },
      15: q('Debes 300 mil al 3 % mensual y pagas una cuota de 59 mil. ¿Cuánto baja la deuda?', [
        no('59 mil, toda la cuota', 'Una parte de la cuota es interés: el precio de usar la plata. ¿Ese pedazo baja la deuda?'),
        si('Solo lo que se abona'),
        no('Nada: la cuota solo paga interés', 'El interés del mes es solo una parte de la cuota. ¿Qué pasa con el resto?'),
      ], 'Mira la cuota por dentro.'),
      16: { pistas: ['De la cuota, separa los 12 de interés.', 'Solo lo que queda baja la deuda.'] },
      17: {
        antes: [{ elige: 'Debes 1 500 000 al 2 % mensual y abonas 500 000 fijo cada mes. ¿Cómo cambia la cuota mes a mes?', opciones: [
          no('Siempre igual', 'El interés se saca de lo que se debe. ¿Lo que se debe se queda igual?'),
          no('Sube cada mes', 'Cada mes debes menos. ¿El interés de una deuda menor es mayor?'),
          si('Baja cada mes'),
        ], bien: 'Mira mes a mes.' }],
        despues: [{ vamos: 17, otra: 'Es como pagar arriendo por una bodega que vas vaciando: cada mes ocupas menos espacio y pagas menos por él.' }],
      },
      18: { pistas: ['Al empezar el mes 2 ya se abonaron 200 000.', 'Saca el 3 % de lo que se debe ahora y súmale el abono.'] },
      19: q('Un televisor tiene 10 % de descuento y paga IVA del 19 %. ¿Importa en qué orden se aplican?', [
        no('Sí: primero el IVA sale más caro', 'Las dos son multiplicaciones. ¿Importa el orden al multiplicar 2 por 3?'),
        si('No: da lo mismo'),
        no('Sí: primero el descuento sale más barato', 'Las dos son multiplicaciones. Prueba 0.9 por 1.19 y 1.19 por 0.9.'),
      ], 'Mira la trampa del 9 %.'),
      20: { pistas: ['El 25 % es la cuarta parte de 200.', 'El IVA se saca del precio ya rebajado.'] },
      21: q('Una camisa de 100 000 tiene 30 % y luego 10 % de descuento. ¿Cuánto pagas?', [
        no('60 000', 'Eso es sumar los descuentos. El 10 % se saca de lo que quedó, no de 100 000.'),
        si('63 000'),
        no('70 000', 'Ese precio solo tiene el primer descuento. ¿Qué pasó con el 10 %?'),
      ], 'Mira los dos errores.'),
      22: { pistas: ['Primero súbelo: por 1.2.', 'Después el 20 % se saca del precio nuevo, más grande.'] },
      23: q('Un celular cuesta 595 mil con IVA. Laura saca el 19 % de 595. ¿Qué falla?', [
        no('Nada: así se quita el IVA', 'El 19 % se sumó sobre el precio sin IVA. ¿Es lo mismo que el 19 % de 595?'),
        si('La base: 595 ya trae IVA'),
        no('Debió usar el 81 %', 'Usar el 81 % es lo mismo que quitar el 19 % de 595: el mismo error con otra cara.'),
      ], 'El error está donde nace. Mira.'),
      24: { pistas: ['Saca primero el interés del mes.', 'Solo el abono baja la deuda.'] },
      25: { pistas: ['Año 1: el carro vale el 80 % de 1 000.', 'Año 2: el 80 % de lo que valía al empezar ese año.'] },
      26: { pistas: ['Saca el total de cada forma de pago.', 'Compara los totales, no las cuotas.'] },
    },
    final: { elige: 'Para cerrar: una tienda sube los precios 25 % y luego anuncia «20 % de descuento». ¿Qué pasa con el precio original?', opciones: [
      no('Baja un 5 %', 'Restar 25 menos 20 trata los porcentajes como si se sumaran. Prueba con un precio de 100.'),
      si('Queda igual'),
      no('Sube un 5 %', 'El 20 % se saca del precio ya subido, que es más grande. Prueba con 100: 125 y luego…'),
    ], bien: 'Cada porcentaje es un multiplicador: ya no te engañan con los precios.' },
    nota: 'Se usa un IVA del 19 % porque es la tarifa general en Colombia; hay productos con otra tarifa o exentos.',
  };
})();
