// Clase con tutor de icf-ma-potencias-1 (cuadrados y raíces: área y lado, signos, décimas, estimar y escalar).
// Antes de cada explicación va una predicción con tapetes, auditorios y canchas; quien repasa se salta el «desde cero».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-ma-potencias-1'] = {
    saludo: 'Hoy vas a ver el cuadrado y la raíz como lo que son: el área y el lado de un cuadrado. Yo pregunto, tú predices y la figura lo muestra.',
    salta: { repaso: [0, 1, 2, 3, 4, 5] },
    pasos: {
      0: q('Un cuadrado tiene 10 baldosas en cada orilla. ¿Cuántas baldosas lo llenan?', [
        no('40', 'Esas son las baldosas del borde. ¿Y las de adentro?'),
        si('100'),
        no('20', 'Sumar dos orillas no cuenta las filas. ¿Cuántas filas hay y cuántas baldosas tiene cada una?'),
      ], 'Mira cómo se cuenta.'),
      3: q('¿Cuánto es $5^2$?', [
        no('10', 'El 2 de arriba no multiplica al 5: dice cuántas veces aparece el 5. ¿Cuántas filas de cuántos?'),
        si('25'),
        no('7', 'Sumar 5 y 2 no tiene que ver con el cuadrado. Dibuja un cuadrado de lado 5.'),
      ], 'Mira los cuadritos.'),
      6: {
        antes: [{ elige: 'Para calcular $17^2$ partes el lado en 10 y 7. ¿Cuántos pedazos te quedan dentro del cuadrado?', opciones: [
          no('Dos: 10 · 10 y 7 · 7', 'Mira el dibujo de un cuadrado partido así: hay dos rectángulos alargados que también cuentan.'),
          si('Cuatro'),
          no('Uno solo: 17 · 17', 'Ese es el cuadrado entero. Si partes las dos orillas, ¿en cuántas regiones queda dividido?'),
        ], bien: 'Mira los cuatro pedazos.' }],
        despues: [{ vamos: 6, otra: 'Piensa en un tablero de cancha: una parte grande, dos franjas a los lados y una esquina chiquita. Si olvidas las franjas, te falta pasto.' }],
      },
      7: { antes: [{ solo: 'cero', di: 'Dibuja el cuadrado de lado 21 partido en 20 y 1. Saca el área de cada uno de los cuatro pedazos y súmalas.' }] },
      8: q('Un tapete cuadrado tiene 49 cuadritos. ¿Cuánto mide su lado?', [
        no('24.5', 'Partir en dos no da el lado. ¿Un cuadrado de lado 24 tendría solo 49 cuadritos?'),
        si('7'),
        no('12.25', 'Dividir entre 4 da un pedazo del borde, no el lado. ¿Qué número por sí mismo da 49?'),
      ], 'Eso es la raíz.'),
      10: q('Un auditorio cuadrado tiene 676 sillas. Con 20 por fila salen 400 y con 30 salen 900. ¿Cuál es la última cifra del lado?', [
        no('6, igual que la del número', 'Prueba 26 · 26 y 24 · 24: mira con qué cifra termina cada uno. ¿Solo hay una opción?'),
        si('4 o 6'),
        no('Cualquiera: hay que probar todos', 'La última cifra de un cuadrado depende solo de la última cifra del lado. ¿Qué cifras al cuadrado terminan en 6?'),
      ], 'Mira cómo se ajusta.'),
      11: { pistas: ['Parte de 20 · 20 = 400 y sube.', 'Solo los lados que terminan en 2 u 8 dan un cuadrado que termina en 4.'] },
      12: q('Vas a colgar $5^2$, $\\sqrt{4}$ y $\\sqrt{289}$ en la recta. ¿Cuál queda más a la derecha?', [
        no('$\\sqrt{289}$, porque 289 es el más grande', 'El 289 está dentro de una raíz: primero hay que sacarla. ¿Qué número por sí mismo da 289?'),
        si('$5^2$'),
        no('$\\sqrt{4}$', 'La raíz de 4 es un número pequeño. Calcula los tres antes de comparar.'),
      ], 'Primero se calcula.'),
      13: { pistas: ['Resuelve la potencia o la raíz primero y después la resta o la suma.'] },
      14: q('Tres veces una deuda de 2 mil. ¿Qué signo tiene el resultado?', [
        no('Positivo: se está multiplicando', 'Multiplicar una deuda la hace más grande, pero sigue siendo deuda.'),
        si('Negativo'),
        no('Ninguno: se cancelan', 'No hay nada que la cancele. Tres deudas juntas, ¿qué son?'),
      ], 'Mira los cuatro casos.'),
      15: { antes: [{ solo: 'cero', di: 'Multiplica primero los números sin signo. Después mira: signos iguales dan más; distintos dan menos.' }] },
      16: {
        antes: [{ elige: '¿Cuánto es $-4^2$, sin paréntesis?', opciones: [
          no('16', 'Así sería si el menos estuviera dentro de un paréntesis. ¿Qué toma el cuadrado aquí?'),
          si('−16'),
          no('8', 'El cuadrado no multiplica por 2. ¿Cuánto es 4 por 4?'),
        ], bien: 'Mira los dos lados.' }],
        despues: [{ vamos: 16, otra: 'Piensa en un paquete: lo que está dentro del paréntesis se eleva todo junto. Lo que queda afuera espera su turno y se aplica al final.' }],
      },
      18: q('¿Cuánto es $(-2)^3$?', [
        no('8', 'Cuenta los menos: hay tres. ¿Todos forman pareja?'),
        si('−8'),
        no('−6', 'El exponente no multiplica por 3: repite el −2 tres veces.'),
      ], 'Mira cómo cambia con el exponente.'),
      19: { pistas: ['Cuenta los menos de adentro: si quedan sin pareja, el resultado es negativo.'] },
      20: q('¿Cuánto es $1.2 \\cdot 1.2$?', [
        no('14.4', 'Si cada factor tiene una cifra tras el punto, ¿cuántas cifras tiene el producto tras el punto?'),
        si('1.44'),
        no('2.4', 'Eso es 1.2 por 2. Elevar al cuadrado es multiplicar por sí mismo.'),
      ], 'Mira el punto.'),
      21: { antes: [{ solo: 'cero', di: 'Piensa sin punto: ¿qué número por sí mismo da 49? Luego recuerda que el resultado lleva dos cifras tras el punto.' }] },
      22: q('¿Entre qué dos enteros está $\\sqrt{20}$?', [
        no('Entre 10 y 11', 'La raíz no es la mitad. ¿Cuánto es 10 · 10?'),
        si('Entre 4 y 5'),
        no('Entre 19 y 21', 'La raíz es el lado, mucho más pequeño que el área. Busca dos cuadrados que encierren el 20.'),
      ], 'Se encierra.'),
      24: {
        antes: [{ elige: '$\\sqrt{70}$ está entre 8 y 9. Con $8.4^2 = 70.56$ y $8.3^2 = 68.89$, ¿cuál décima es mejor?', opciones: [
          no('8.3, porque no se pasa', 'Aquí se busca la más cercana, por encima o por debajo. ¿Cuál queda a menos distancia de 70?'),
          si('8.4'),
          no('8.5, la mitad', 'La mitad es solo un punto de partida. Calcula 8.5 al cuadrado: ¿se acerca o se aleja?'),
        ], bien: 'Mira cómo se afina.' }],
        despues: [{ vamos: 24, otra: 'Es como sintonizar una emisora: primero buscas la banda y luego mueves la perilla poquito hasta que suena más claro.' }],
      },
      25: { pistas: ['Prueba 6.3 y 6.4 al cuadrado y mira cuál no se pasa de 40.'] },
      26: q('Un cuadrado de lado 3 tiene 9 cuadritos. Si el lado se duplica, ¿cuántos cuadritos tiene?', [
        no('18', 'Duplicar el lado no duplica el área: crece hacia los dos lados. ¿Cuánto es 6 por 6?'),
        si('36'),
        no('12', 'Eso solo suma al borde. Cuenta las filas y las columnas del cuadrado nuevo.'),
      ], 'El área crece mucho más.'),
      27: { antes: [{ solo: 'cero', di: 'Primero calcula cuántos cuadritos son 16 veces 4. Después busca el lado de ese cuadrado.' }] },
      28: q('Una terraza de 4 m de lado se agranda hasta 25 veces su área. ¿Cuánto mide el lado nuevo?', [
        no('100 m', 'Multiplicar el lado por 25 haría el área 625 veces mayor. ¿Por cuánto crece el lado si el área crece 25 veces?'),
        si('20 m'),
        no('29 m', 'Sumar 25 al lado no tiene que ver con el área. ¿Cuántas copias caben en cada orilla?'),
      ], 'Mira las copias.'),
      29: { pistas: ['¿Por qué número se multiplica el lado para que el área crezca 49 veces?'] },
      30: q('¿Qué número multiplicado por sí mismo da 49?', [
        no('Solo el 7', 'Menos por menos da más. ¿Hay otro número que funcione?'),
        si('El 7 y el −7'),
        no('Ninguno negativo, porque el cuadrado es un área', 'El área es una forma de verlo, pero los números negativos también se multiplican. Prueba (−7) · (−7).'),
      ], 'Pero el signo de raíz es más estricto.'),
      32: q('Una cancha cuadrada de 576 m² se rodea con malla. ¿Cuántos metros de malla necesitas?', [
        no('144 m', 'Dividir el área entre 4 no da el lado. ¿Qué número por sí mismo da 576?'),
        si('96 m'),
        no('24 m', 'Ese es un solo lado. La malla rodea toda la cancha.'),
      ], 'Del área al lado y del lado al borde.'),
      33: { antes: [{ solo: 'cero', di: 'Aquí te dan el borde, no el área. Los cuatro lados juntos miden 100 cm.' }] },
      34: q('¿Cuánto es $\\sqrt{900}$?', [
        no('450', 'La raíz no es la mitad. ¿450 por 450 da 900?'),
        si('30'),
        no('300', 'Prueba: 300 por 300 son 90 000. Cuenta los ceros.'),
      ], 'Es uno de los errores. Hay más.'),
      36: q('Un jardín cuadrado tiene 144 m². ¿Cuánta cerca se necesita alrededor?', [
        no('36 m', 'Dividir el área entre 4 no da ningún lado. Saca primero el lado.'),
        no('12 m', 'Ese es un lado. La cerca rodea todo el jardín.'),
        si('48 m'),
      ], 'Así lo pregunta el examen.'),
      37: { pistas: ['Saca el lado con la raíz y luego suma los cuatro lados.'] },
    },
    final: { elige: 'Para cerrar: un mantel cuadrado tiene 2.25 m² de área. ¿Cuántos metros de encaje necesitas para el borde?', opciones: [
      no('9 m', 'Multiplicar el área por 4 no da el borde. Saca primero el lado: ¿qué número por sí mismo da 2.25?'),
      si('6 m'),
      no('1.5 m', 'Ese es el lado. El encaje rodea los cuatro lados.'),
    ], bien: 'Raíz para el lado, por cuatro para el borde: cuadrados y raíces de ida y vuelta.' },
  };
})();
