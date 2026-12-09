// Clase con tutor de icf-ma-lineal-2 (cobros lineales: un fijo más algo por cada unidad, su recta y cómo devolverse).
// Antes de cada explicación va una predicción con el taxi, gimnasios y lavanderías; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-lineal-2'] = {
    saludo: 'Hoy vas a leer cobros como el del taxi: algo que se paga una vez y algo que se paga por cada kilómetro. Yo pregunto antes; tú predices y la figura lo comprueba.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('«El triple de un número, menos 1». Si el número es 4, ¿cuánto da?', [
        no('8', 'Primero se hace el triple del número. ¿Cuánto es tres veces 4?'),
        si('11'),
        no('9', 'Ese resultado sale de restar antes de triplicar. El orden de la frase es: triple, y luego menos 1.'),
      ], 'Una letra es una caja para ese número. Mira.'),
      1: { antes: [{ solo: 'cero', di: 'La barra mide el 5 suelto más cuatro cajas iguales. Quita el 5 de los 41 y reparte lo que queda entre las 4 cajas.' }] },
      3: {
        antes: [{ elige: 'El taxímetro de Don Elkin marca 3 600 antes de arrancar y suma 800 por kilómetro. ¿Cuánto marca a los 2 km?', opciones: [
          no('1 600', 'Te faltó lo que ya marcaba antes de arrancar. ¿Ese cobro desaparece al moverse?'),
          no('8 800', 'El banderazo se cobra una sola vez, no por cada kilómetro.'),
          si('5 200'),
        ], bien: 'Mira cómo va subiendo.' }],
        despues: [{ vamos: 3, otra: 'Es como la entrada a un parque de diversiones: pagas la boleta una vez al entrar y luego cada atracción aparte.' }],
      },
      4: { pistas: ['Quita primero el banderazo de los 7 600.', 'Lo que queda son 4 000. ¿Cuántas veces cabe 800?'] },
      5: q('Dos cobros suben igual por cada unidad, pero uno tiene un fijo de 6 y el otro no tiene fijo. ¿En qué se diferencian sus rectas?', [
        no('La del fijo está más inclinada', 'La inclinación la da lo que se suma por cada unidad, y eso es igual en los dos.'),
        si('La del fijo empieza más arriba'),
        no('No se diferencian en nada', 'Con cero unidades, uno ya cobra 6 y el otro cero. ¿Dónde empieza cada recta?'),
      ], 'Mira lo fijo y lo que cambia en el plano.'),
      6: { antes: [{ solo: 'cero', di: 'La recta empieza en el fijo, 8. En cada unidad sube 1.5: en 8 unidades sube 8 veces eso.' }] },
      7: {
        antes: [{ elige: 'Pagaste 50: un fijo de 15 y 7 por hora. ¿Cuántas horas fueron?', opciones: [
          no('Unas 7, de dividir 50 entre 7', 'Repartiste también el fijo, que no es por hora. ¿Qué debes quitar primero?'),
          si('5 horas'),
          no('35 horas', 'Ese 35 es lo que se pagó por las horas, en pesos, no la cantidad de horas.'),
        ], bien: 'Mira cómo se devuelve uno.' }],
        despues: [{ vamos: 7, otra: 'Piensa en una cuenta de restaurante con propina fija: para saber cuántos platos pediste, primero quitas la propina y luego divides por el precio del plato.' }],
      },
      8: { pistas: ['Las 96 fotos ya estaban: no son del ritmo diario.', 'Faltan 84 fotos. ¿Cuántos días de 12 son eso?'] },
      9: q('Un gimnasio cobra $C = 50 + 20m$, en miles, con $m$ los meses. ¿Qué significa el 20?', [
        no('Lo que se paga una sola vez al inscribirse', 'Ese número va pegado a la letra de los meses. Lo que se paga una vez va solo.'),
        si('Lo que se paga por cada mes'),
        no('El total después de un mes', 'Con un mes pagarías 50 más 20. El 20 solo es una parte.'),
      ], 'Mira cómo se lee cada número.'),
      10: { pistas: ['El 2 500 va pegado a la letra de los viajes y tiene un menos adelante.'] },
      11: q('Una lavandería cobra 6 000 por servicio y 2 500 por kilo. ¿Cuánto cobra por 2 kilos?', [
        no('17 000', 'Así cobrarías el servicio dos veces. Se paga una sola vez.'),
        si('11 000'),
        no('5 000', 'Te faltó el servicio, que se cobra aunque lleves poca ropa.'),
      ], 'Ahora mira cómo se descartan las expresiones.'),
      12: { pistas: ['Con cero días el tanque tiene sus 800 litros completos.'] },
      13: { pistas: ['De 3 a 8 km son 5 km más y 3 500 pesos más: ¿cuánto por cada km?', 'Para el banderazo, devuélvete 3 km desde los 5 900.'] },
      14: { pistas: ['Quita los 200 000 iniciales y reparte entre lo que suma cada mes.'] },
    },
    final: { elige: 'Para cerrar: un parqueadero cobra 2 000 al entrar y 1 500 por hora. Pagaste 9 500. ¿Cuántas horas dejaste el carro?', opciones: [
      no('Algo más de 6, de dividir 9 500 entre 1 500', 'El cobro de entrada no es por hora: debe salir antes de repartir.'),
      si('5 horas'),
      no('7 500 horas', 'Ese número son los pesos que se pagaron por las horas. ¿Cuántas horas de 1 500 son?'),
    ], bien: 'Fijo solo, cambio pegado a la letra y devolverse quitando el fijo: ya lees cualquier tarifa.' },
    nota: 'En la vida real los taxímetros suelen cobrar por tramos y no por kilómetro exacto; aquí se toma el cobro como si fuera continuo.',
  };
})();
