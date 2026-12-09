// Clase con tutor de icf-ma-proporcion-3 (valor unitario, proporción directa e inversa, trabajo fijo y regla de tres).
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-proporcion-3'] = {
    saludo: 'Hoy vas a resolver regla de tres sin memorizar fórmulas: preguntando cuánto vale uno y si una cantidad sube o baja cuando la otra crece. Yo pregunto y tú pruebas.',
    salta: { repaso: [0, 1, 2, 3] },
    pasos: {
      0: q('Una empanada cuesta 2 000 pesos. ¿Cuánto pagas por 3?', [
        no('2 003 pesos', 'Sumar 3 no paga tres empanadas. Cada empanada cobra sus propios 2 000.'),
        si('6 000 pesos'),
        no('5 000 pesos', 'Eso es sumar 3 000 al precio de una. Cuenta: una, dos, tres empanadas de 2 000.'),
      ], 'Al cambiar una cantidad, cambia la otra.'),
      2: q('5 panes cuestan 2 000. Para saber cuánto cuestan 8, ¿qué conviene hallar primero?', [
        no('Cuánto valen 3 panes más', 'Puedes, pero ¿cómo sabrías cuánto valen 3 sin saber cuánto vale cada uno?'),
        si('Cuánto vale un solo pan'),
        no('Cuántos panes hay en 8 000', 'Ese es otro problema. Aquí ya sabes los panes que quieres.'),
      ], 'Ese valor tiene nombre.'),
      3: { antes: [{ solo: 'cero', di: 'Divide 21 000 entre los 6 cuadernos para saber lo que vale uno. Después multiplica por los que quieres.' }] },
      4: q('4 kilos de mango cuestan 14 mil. ¿Cuánto vale un kilo?', [
        no('3 mil', '3 kilos por 4 dan 12, no 14. ¿Qué haces con los 2 que sobran?'),
        si('3.5 mil'),
        no('10 mil', 'Restar 4 no reparte el precio. Divide entre los 4 kilos.'),
      ], 'El unitario puede tener punto.'),
      5: { pistas: ['Divide 10 000 entre 4.', 'Multiplica ese valor por 6.'] },
      6: q('2 kilos cuestan 6 mil. Si llevas el doble de kilos, ¿qué pasa con el precio?', [
        no('Sube 2 mil', 'Subir de 2 a 4 kilos no es sumar un kilo: son dos kilos más. ¿Cuánto vale cada kilo?'),
        si('También se duplica'),
        no('Se queda igual', 'Más mango no sale gratis. Cada kilo cuesta lo mismo.'),
      ], 'Eso es una proporción directa.'),
      8: q('¿Cuántas veces cabe 1.5 en 3?', [
        no('1.5', 'Eso es restar. La pregunta es cuántos trozos de 1.5 caben en 3.'),
        si('2'),
        no('4.5', 'Sumar no cuenta cuántas veces cabe. Prueba poniendo 1.5 más 1.5.'),
      ], 'Y hay un truco para quitar el punto.'),
      9: { pistas: ['Multiplica los dos números por 10.', 'Luego divide como siempre.'] },
      10: {
        antes: [{ elige: '4 copias valen 6 mil. ¿Cuántas copias pagas con 18 mil?', opciones: [
          no('16', 'Sumar 12 a las copias no sigue el precio. ¿Cuántas veces cabe 6 en 18?'),
          no('27', 'Multiplicaste por el precio de una: así sale pesos, no copias. Ve al revés.'),
          si('12'),
        ], bien: 'Mira cómo se llena la tabla.' }],
        despues: [{ vamos: 10, otra: 'Piensa en una tienda que cobra igual cada copia: el doble de plata compra el doble de copias, el triple compra el triple. La tabla solo repite eso.' }],
      },
      11: { pistas: ['Halla lo que vale un jugo.', 'Divide 21 mil entre ese valor.'] },
      12: q('4 obreros tardan 6 días. Si son 8 obreros, ¿cuántos días tardan?', [
        no('12 días', 'Más gente para el mismo trabajo, ¿tarda más o menos?'),
        si('3 días'),
        no('10 días', 'Sumar 4 no tiene sentido aquí. El trabajo total se reparte entre más personas.'),
      ], 'Eso es una proporción inversa.'),
      13: { antes: [{ solo: 'cero', di: 'Calcula el trabajo total: obreros por días. Ese número no cambia aunque cambie la gente.' }] },
      14: {
        antes: [{ elige: '9 bombas llenan una piscina en 4 horas. Con 12 bombas, ¿cuántas horas?', opciones: [
          no('Unas 5.3 horas', 'Eso trata la relación como directa. Con más bombas, ¿la piscina se llena antes o después?'),
          si('3 horas'),
          no('1 hora', 'Restar 3 bombas a las horas mezcla cantidades distintas. Busca el trabajo total.'),
        ], bien: 'El trabajo total no cambia. Mira.' }],
        despues: [{ vamos: 14, otra: 'Piensa en una torta de 36 porciones: si la reparten entre 9 personas, cada una come 4; si llegan 12, cada una come menos. La torta es la misma.' }],
      },
      15: { pistas: ['Multiplica 7 por 8: ese es el trabajo del muro.', 'Reparte ese trabajo entre 4 obreros.'] },
      16: q('2 máquinas en 3 horas hacen 60 piezas. ¿Cuántas piezas hace una máquina en una hora?', [
        no('30', 'Dividiste solo entre las máquinas. También trabajaron 3 horas.'),
        no('20', 'Dividiste solo entre las horas. También eran 2 máquinas.'),
        si('10'),
      ], 'Desde ahí se arma cualquier pregunta.'),
      17: { pistas: ['Con 3 máquinas, ¿cuántas piezas salen en una hora?', 'Divide 120 entre esa cantidad.'] },
      18: {
        antes: [{ elige: '3 sastres cosen 36 camisas en 4 horas. ¿Cuántas camisas cose un sastre en una hora?', opciones: [
          no('12', 'Eso es lo que cosen los 3 sastres en una hora. ¿Y uno solo?'),
          si('3'),
          no('9', 'Eso es lo que cose uno en las 4 horas. ¿Y en una sola hora?'),
        ], bien: 'Con eso se calcula el equipo nuevo.' }],
        despues: [{ vamos: 18, otra: 'Es como una tabla de turnos: cada casilla es un sastre en una hora. Cuenta casillas, mira cuánto sale por casilla y luego busca cuántas casillas necesitas.' }],
      },
      19: { antes: [{ solo: 'cero', di: 'Cinco máquinas de 4 piezas por hora: primero mira cuántas piezas salen en una hora entre todas.' }] },
      20: q('Si al doble de velocidad se tarda la mitad del tiempo, ¿qué tipo de proporción es?', [
        no('Directa', 'En la directa, si una se duplica la otra también. ¿El tiempo se duplicó?'),
        si('Inversa'),
        no('No es proporcional', 'Sí lo es: el doble da exactamente la mitad. Eso tiene nombre.'),
      ], 'La prueba del doble decide el tipo.'),
      21: { pistas: ['Duplica la primera cantidad de cada situación.', 'Busca la que, al duplicar, deja la otra en la mitad.'] },
      22: q('A los 10 años alguien mide 1.40 m. ¿Medirá 2.80 m a los 20?', [
        no('Sí: es directa', 'Si fuera así, los adultos medirían cerca de 3 metros. ¿Cuadra con la gente que conoces?'),
        no('No: medirá 0.70 m, es inversa', 'Nadie se encoge al crecer. Inversa tampoco es.'),
        si('No: edad y estatura no son proporcionales'),
      ], 'La prueba del doble sirve para saberlo.'),
      23: { pistas: ['Duplica la primera cantidad de cada pareja.', 'Si la otra queda a la mitad, es inversa.'] },
      24: q('Una impresora de 20 hojas por minuto tarda 15 minutos. ¿Cuánto tarda una de 30 hojas por minuto?', [
        no('22.5 minutos', 'Trataste la relación como directa. Una impresora más rápida, ¿tarda más?'),
        si('10 minutos'),
        no('25 minutos', 'Sumar 10 al tiempo no tiene sentido: imprimir más rápido no alarga el trabajo.'),
      ], 'El producto no cambia.'),
      25: { pistas: ['En 10 minutos deben entrar 180 litros.', '¿Cuántos litros por minuto hacen falta?'] },
      26: q('Un trabajo son 48 días de una persona. Con 6 personas, ¿cuántos días?', [
        no('288 días', 'Multiplicar haría que más gente tardara más. ¿Tiene sentido?'),
        si('8 días'),
        no('42 días', 'Restar no reparte el trabajo. Piensa en repartir 48 entre 6.'),
      ], 'Ese es uno de los cuatro errores.'),
      27: { pistas: ['Pregúntate primero: más litros por minuto, ¿más o menos tiempo?', 'Divide 240 entre los minutos que te piden.'] },
      28: {
        antes: [{ elige: '2 grifos llenan un tanque en 9 horas. ¿Cuántas horas tardan 3 grifos?', opciones: [
          no('13.5 horas', 'Esa es la cuenta de una directa. Con más grifos, ¿el tanque se llena antes?'),
          si('6 horas'),
          no('10 horas', 'Sumar un grifo no suma una hora. El trabajo total se reparte.'),
        ], bien: 'Mira cómo se escribe con x.' }],
        despues: [{ vamos: 28, otra: 'Antes de multiplicar en cruz, pregúntate si la x debe salir mayor o menor. Si tu cuenta da lo contrario, volteaste la fracción equivocada.' }],
      },
      29: { pistas: ['Halla lo que vale un jugo.', 'Multiplica ese valor por 8.'] },
      30: q('4 pintores tardan 6 horas. Sofía dice que 8 pintores tardan 12. ¿Dónde está el error?', [
        no('En la división final', 'De 4x = 48 sí sale 12: la cuenta del final está bien hecha. El problema viene de antes.'),
        si('En decir que es directa'),
        no('En no usar decimales', 'Aquí no hacen falta decimales. Pregúntate si más pintores tardan más.'),
      ], 'Mira cómo se revisa cada paso.'),
      31: { pistas: ['Leo dijo que con más velocidad hay menos tiempo.', 'Mira el paso 3: ¿el tiempo bajó o subió?'] },
    },
    final: { elige: 'Para cerrar: 5 amigos alquilan una finca y cada uno paga 80 mil. Si van 8, ¿cuánto paga cada uno?', opciones: [
      no('128 mil', 'Con más amigos para el mismo alquiler, ¿cada uno paga más o menos?'),
      si('50 mil'),
      no('77 mil', 'Restar 3 mil por cada amigo nuevo no sale del problema. Busca el valor total del alquiler.'),
    ], bien: 'Lo que vale uno, la prueba del doble y el total fijo: ya resuelves cualquier regla de tres.' },
    nota: 'Se supone que todos trabajan al mismo ritmo y que nada se estorba. En la vida real, muchos obreros en un muro pequeño se estorban.',
  };
})();
