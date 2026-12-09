// Clase con tutor de icf-cn-movimiento-1 (posición, velocidad, aceleración y gráficas). Las preguntas parten de ideas previas
// reales: «ir rápido es acelerar», «horizontal en la gráfica es quieto siempre», «velocidad negativa es lenta», «el cruce es igual rapidez».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-movimiento-1'] = {
    saludo: 'Hoy vas a leer un viaje como lo leería un físico: dónde va, qué tan rápido y si está ganando o perdiendo rapidez. Yo pregunto primero.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Un bus pasa del metro 7 al metro 19 de la calle. ¿Qué cuenta te dice cuánto avanzó?', [
        no('Sumar: 7 + 19', 'Si estabas en 7 y llegaste a 19, ¿avanzaste 26 metros? Mira cuánto cambió.'),
        si('Restar: 19 − 7'),
        no('Multiplicar: 7 × 19', 'Multiplicar junta partes iguales. Aquí solo quieres saber la diferencia entre dos lugares.'),
      ], 'Mira las tres cuentas que vamos a usar.'),
      1: { antes: [{ solo: 'cero', di: 'Si avanza parejo, cada segundo avanza lo mismo. Primero averigua cuánto avanza en uno.' }] },
      2: { pistas: ['Para cada fila pregúntate: ¿es un cambio, un juntar o un repartir?'] },
      3: q('Llegaste a 20 metros de la esquina en 10 segundos. ¿Cuál crees que es tu velocidad?', [
        no('200 metros por segundo', 'Eso sería correr como un avión. Multiplicar da más metros con más tiempo. ¿Cuadra?'),
        si('2 metros por segundo'),
        no('20 metros', 'Eso dice dónde estás, no qué tan rápido. La velocidad junta metros con segundos.'),
      ]),
      4: { pistas: ['La velocidad junta una distancia con un tiempo. Busca la unidad que tiene las dos.'] },
      5: {
        antes: [{ elige: 'En una gráfica de posición contra tiempo, la línea se queda horizontal un rato. ¿Qué crees que hizo el objeto?', opciones: [
          no('Siguió por un camino plano', 'La gráfica no es un dibujo del camino: dice dónde está en cada instante. ¿Cambió ese dónde?'),
          si('Se quedó quieto'),
          no('Fue muy rápido', 'Si fuera rápido, su posición cambiaría mucho cada segundo. ¿Cambia aquí?'),
        ], bien: 'Míralo en la gráfica.' }],
        despues: [{ vamos: 5, otra: 'Piensa en un diario de viaje que anota la posición cada segundo. Si escribe «40, 40, 40», el carro no se movió, sin importar cómo sea la carretera.' }],
      },
      6: { pistas: ['Mira los últimos tres números: ¿cambian?'] },
      7: q('Un carro avanza 5, luego 15, luego 25 metros en cada segundo. ¿Qué crees que está haciendo?', [
        no('Va a velocidad constante', 'Si fuera constante, avanzaría lo mismo cada segundo. ¿Es lo mismo aquí?'),
        si('Está acelerando'),
        no('Está frenando', 'Cada segundo avanza más que el anterior. ¿Eso es frenar?'),
      ]),
      8: { pistas: ['Resta las velocidades; luego reparte ese cambio en los 4 segundos.'] },
      9: {
        antes: [{ elige: 'Un bus va a 60 km/h en la autopista, parejo, sin subir ni bajar la rapidez. ¿Está acelerando?', opciones: [
          no('Sí, porque va muy rápido', 'Acelerar no es ir rápido: es cambiar la rapidez. ¿Cambió la suya?'),
          si('No: su velocidad no cambia'),
          no('Sí, porque el motor está prendido', 'El motor prendido no dice si gana rapidez. Mira el velocímetro: ¿se mueve la aguja?'),
        ], bien: 'Rápido y acelerado no son lo mismo. Mira.' }],
        despues: [{ vamos: 9, otra: 'La velocidad es tu saldo en el banco; la aceleración, cuánto te consignan o te quitan cada mes. Un saldo alto puede no cambiar nada.' }],
      },
      10: { antes: [{ solo: 'cero', di: 'Empieza en 8. Cada segundo le sumas 3. Cuenta cuántas veces sumas en 4 segundos.' }] },
      11: q('Recorres 100 m en 20 s, parando 5 s en la mitad. ¿Qué crees que pasa con tu velocidad media?', [
        no('No cuenta la parada: solo el tiempo en movimiento', 'La media mira todo el viaje, de principio a fin. ¿El reloj se detuvo en la parada?'),
        si('Es 100 entre 20, con la parada incluida'),
        no('No se puede calcular si hubo parada', 'Sí se puede: solo necesitas la distancia total y el tiempo total.'),
      ]),
      12: { pistas: ['Media: 30 km entre las 2 horas. Rodando: quita la media hora de parada.'] },
      13: q('Pili va en 0, 12, 20 y 24 m en los segundos 0, 1, 2 y 3. ¿Qué crees que hace?', [
        no('Va parejo', 'Resta posiciones seguidas: ¿avanza lo mismo cada segundo?'),
        no('Va cada vez más rápido', 'Los números crecen, pero mira los saltos: 12, luego 8, luego 4. ¿Crecen o se achican?'),
        si('Va frenando'),
      ]),
      14: { pistas: ['Resta posiciones vecinas para los saltos; para la media usa 30 m entre 3 s.'] },
      15: q('Un ciclista va a 4 m/s durante 7 s. ¿Cuánto crees que avanza?', [
        no('11 m', 'Sumar mezcla metros por segundo con segundos. Piensa: 4 metros en cada uno de los 7 segundos.'),
        si('28 m'),
        no('Menos de 1 m', 'Dividir diría que con más tiempo avanza menos. ¿Cuadra eso?'),
      ]),
      16: {
        antes: [{ solo: 'cero', di: 'Mira qué dato falta en cada fila. Si es la distancia, multiplica. Si es el tiempo o la velocidad, reparte la distancia.' }],
        pistas: ['Fila 1: velocidad por tiempo.', 'Fila 2: ¿cuántas veces caben 6 m/s en 54 m?'],
      },
      17: q('Un robot va en 0, 3, 6 y 9 cm en los segundos 0 a 3. ¿Dónde crees que está a los 4 s si sigue igual?', [
        no('En 4 cm', 'Eso confunde el segundo con la posición. Mira cuánto suma cada segundo.'),
        si('En 12 cm'),
        no('No se puede saber nada', 'Si sigue igual, sí: la serie tiene un patrón. Solo es una deducción con esa condición.'),
      ]),
      18: { pistas: ['Suma 4 cm cada segundo. Del segundo 3 al 6, ¿cuántos segundos faltan?'] },
      19: {
        antes: [{ elige: 'Ahora la gráfica es de **velocidad** contra tiempo y la línea es horizontal en 10 m/s. ¿Qué crees que hace el objeto?', opciones: [
          no('Está quieto', 'Esa lectura era para la gráfica de posición. Aquí el eje dice velocidad: ¿cuánto vale?'),
          si('Va siempre a 10 m/s'),
          no('Está acelerando', 'Acelerar es que la velocidad cambie. ¿Cambia en una línea horizontal?'),
        ], bien: 'Por eso hay que leer los ejes.' }],
        despues: [{ vamos: 19, otra: 'Es como dos termómetros: uno marca la temperatura y otro cuánto sube por hora. Si el segundo marca cero, el primero está estable, no frío.' }],
      },
      20: { pistas: ['El eje dice velocidad. ¿La velocidad está cambiando?'] },
      21: q('En una gráfica de posición, las líneas de Lola y Beto se cruzan a los 2 s. ¿Qué crees que significa?', [
        no('Que iban igual de rápido', 'El cruce es un punto: dice dónde estaban. La rapidez la da otra cosa de la línea.'),
        si('Que estaban en el mismo lugar'),
        no('Que chocaron y se detuvieron', 'Las líneas siguen después del cruce. ¿Se quedaron horizontales?'),
      ]),
      22: { pistas: ['Resta 30 − 10 y reparte en 4 s. ¿La línea sube o baja?'] },
      23: q('Una moto pasa de 6 a 30 m/s en 4 s. ¿Cuál crees que es su aceleración?', [
        no('7.5 m/s²', 'Dividiste la velocidad final entre el tiempo. Pero la moto no empezó quieta. ¿Cuánto cambió?'),
        si('6 m/s²'),
        no('24 m/s²', 'Ese es el cambio total. Falta repartirlo en los segundos.'),
      ]),
      24: { pistas: ['Resta 18 − 4 y reparte en los 7 segundos.'] },
      25: q('Un compañero dice: «un carro que va de regreso a −5 m/s va más despacio que uno a 3 m/s». ¿Qué le dirías?', [
        no('Tiene razón: −5 es menor que 3', 'En números sí, pero aquí el signo dice otra cosa. ¿Qué indicaba el menos en la gráfica?'),
        si('No: el menos es el sentido; va más rápido'),
        no('Tiene razón: ir de regreso es más lento', 'Devolverse no obliga a ir lento. Piensa en un bus que se devuelve por la autopista.'),
      ], 'Ese es uno de cuatro errores. Mira los demás.'),
      26: { pistas: ['Separa en cada frase: ¿habla del lugar, de la rapidez o del sentido?'] },
      27: q('Un bus se detiene 2 minutos en un semáforo. ¿Cómo crees que se ve en una tabla de posiciones?', [
        no('La posición vuelve a 0', 'Detenerse no es devolverse al paradero. ¿Dónde está mientras espera?'),
        si('El mismo número se repite'),
        no('Los números siguen subiendo igual', 'Si sigue subiendo, el bus se movió. ¿Se movió en el semáforo?'),
      ]),
      28: { pistas: ['Calcula cuánto avanza en cada segundo. Si va más rápido, cada salto es mayor que el anterior.'] },
      30: { antes: [{ solo: 'cero', di: 'Parte de 0 y súmale 10 por cada segundo que pasa.' }] },
    },
    final: { elige: 'Para cerrar: la aguja del velocímetro de un carro marca 80 km/h y no se mueve en toda la recta. ¿Qué describe mejor su movimiento?', opciones: [
      no('Acelera, porque va rápido', 'Acelerar es que la aguja se mueva. ¿Se mueve?'),
      no('Está quieto, porque la aguja no se mueve', 'La aguja quieta dice que la rapidez no cambia, no que sea cero. ¿Qué número marca?'),
      si('Va rápido y con aceleración cero'),
    ], bien: 'Lugar, rapidez y cambio de rapidez son tres cosas distintas. Lee siempre los ejes.' },
    nota: 'Se usa «velocidad» como rapidez con signo, en línea recta. En el plano la velocidad tiene dirección y girar parejo también es acelerar.',
  };
})();
