// Clase con tutor de icf-cn-ondas-1 (qué es una onda, sus medidas, v = λ·f, el sonido, tono y volumen, con medio y sin medio).
// Las predicciones salen del estadio, la piscina, el parlante y la tormenta; los errores son las ideas previas típicas: «la ola
// arrastra el agua», «lo agudo viaja más rápido», «en el espacio se oyen las explosiones».
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-ondas-1'] = {
    saludo: 'Hoy vas a entender qué viaja en una ola, por qué el trueno llega tarde y por qué en el espacio nadie te oye gritar. Yo pregunto, tú pruebas.',
    salta: { repaso: [0, 1, 2] },
    pasos: {
      0: q('Sacudes una cuerda atada a un poste y le amarraste una cinta roja en la mitad. ¿Qué hace la cinta?', [
        no('Viaja hasta el poste', 'La cinta está pegada a la cuerda, y la cuerda no se suelta de tu mano. ¿Cómo llegaría al poste?'),
        si('Solo sube y baja en su sitio'),
        no('Se devuelve hacia tu mano', 'Nada la jala hacia ti. Mira cómo se mueve el trozo de cuerda donde está.'),
      ], 'Algo sí avanza. Mira qué.'),
      1: { antes: [{ solo: 'cero', di: 'Rapidez es distancia entre tiempo: piensa cuántos metros recorre en un solo segundo.' }] },
      3: q('Un corcho flota en una piscina y pasa una ola. ¿Qué le pasa al corcho?', [
        no('La ola lo lleva hasta el borde', 'Si las olas arrastraran el agua, el mar se vaciaría hacia la playa. ¿Qué viaja entonces?'),
        si('Sube y baja, y se queda casi en el mismo sitio'),
        no('Se hunde', 'El corcho flota pase lo que pase. Fíjate solo en si cambia de lugar.'),
      ]),
      4: { pistas: ['Las personas se levantan y se sientan; nadie camina.'] },
      5: q('Empujas y jalas la punta de un resorte largo, en la misma línea del resorte. ¿Cómo se mueven sus vueltas?', [
        no('Suben y bajan, como la cuerda', 'Tu mano no sube ni baja: va hacia adelante y hacia atrás. ¿Qué copian las vueltas?'),
        si('Van y vienen en la dirección en que avanza la onda'),
        no('No se mueven: solo avanza la onda', 'Si nada vibrara, no habría onda. Algo del medio tiene que moverse un poco.'),
      ], 'Son dos maneras de vibrar. Compáralas.'),
      7: q('Una ola de mar sube 1 metro sobre el nivel quieto y baja 1 metro por debajo. ¿Cuánto mide su amplitud?', [
        no('2 metros: de valle a cresta', 'La amplitud se cuenta desde la línea del agua quieta, no desde el fondo del valle.'),
        si('1 metro'),
        no('0 metros: sube y baja lo mismo', 'Que se cancelen no quiere decir que no se mueva. ¿Qué tan lejos sube del nivel quieto?'),
      ], 'Mira cómo se nombra cada parte.'),
      9: q('Si en la misma cuerda caben más crestas, ¿qué le pasa a la longitud de onda?', [
        no('Crece', 'Si metes más carros en la misma calle, ¿quedan más separados o más juntos?'),
        si('Se hace más corta'),
        no('No cambia', 'La longitud de onda es la distancia entre crestas. Si están más apretadas, ¿esa distancia es la misma?'),
      ]),
      10: { antes: [{ solo: 'cero', di: 'Frecuencia: vibraciones entre segundos. Periodo: lo que tarda una sola, que es 1 entre la frecuencia.' }] },
      12: {
        antes: [{ elige: 'Un corcho hace 8 vibraciones completas en 2 segundos. ¿Cuál es su frecuencia?', opciones: [
          no('16 Hz', 'Multiplicar daría más vibraciones de las que hizo. ¿Cuántas le tocan a cada segundo?'),
          si('4 Hz'),
          no('0.25 Hz', 'Ese número es lo que tarda una vibración: el periodo. La frecuencia cuenta cuántas caben en un segundo.'),
        ], bien: 'Y el periodo es la otra cara.' }],
        despues: [{ vamos: 12, otra: 'Piensa en un reloj de pared: el segundero da 1 vuelta por minuto. Su frecuencia es 1 por minuto y su periodo, 1 minuto por vuelta.' }],
      },
      13: { pistas: ['Reparte los 200 aleteos en los 4 segundos.', 'El periodo es 1 dividido entre lo que te dio la frecuencia.'] },
      14: {
        antes: [{ elige: 'Tu mano vibra 3 veces por segundo y cada onda mide 4 metros. ¿Qué tan rápido avanza la onda?', opciones: [
          no('7 m/s', 'Sumar mezcla metros con vibraciones. Pon las 3 ondas de un segundo en fila: ¿cuánto miden juntas?'),
          si('12 m/s'),
          no('1.33 m/s', 'Dividir haría que más vibraciones dieran menos rapidez. ¿Tiene sentido eso?'),
        ], bien: 'Ponlas en fila y lo ves.' }],
        despues: [{ vamos: 14, otra: 'Es como una fila de vagones de 4 m: si pasan 3 vagones por segundo frente a ti, el tren va a 12 metros por segundo.' }],
      },
      15: { pistas: ['Rapidez entre frecuencia da la longitud. ¿Qué frecuencia deja 8 entre ella igual a 1?'] },
      16: q('En el mismo aire, duplicas la frecuencia de un parlante. ¿Qué pasa con la rapidez del sonido?', [
        no('Se duplica', 'Si los agudos fueran más rápidos, en un concierto oirías el pito antes que el bajo. ¿Pasa eso?'),
        si('Queda igual'),
        no('Baja a la mitad', 'Lo que baja a la mitad es otra cosa. La rapidez, ¿de quién depende?'),
      ], 'La rapidez la pone el medio. Mira.'),
      18: { pistas: ['La rapidez no cambia: la cuerda es la misma.'] },
      19: q('Un parlante suena y tú lo oyes al otro lado del cuarto. ¿Qué te llegó al oído?', [
        no('El aire que estaba junto al parlante', 'Si el aire viajara, sentirías un viento cada vez que suena. ¿Lo sientes?'),
        si('Apretones que se pasan de aire en aire'),
        no('Una luz que no se ve', 'El sonido no cruza el vacío y la luz sí. Entonces no pueden ser lo mismo.'),
      ]),
      20: { antes: [{ solo: 'cero', di: 'En el aire el sonido va a 340 m/s. La longitud de onda sale de repartir esa rapidez entre la frecuencia.' }] },
      21: q('Tocas la misma nota de guitarra, primero suave y luego fuerte. ¿Qué cambió en la onda?', [
        no('La frecuencia', 'Si cambiara la frecuencia, la nota sonaría distinta. ¿Cambió la nota?'),
        si('La amplitud'),
        no('La rapidez', 'El aire es el mismo. Si el sonido fuerte llegara antes, ¿lo notarías?'),
      ], 'Tono y volumen son medidas distintas.'),
      22: { pistas: ['Grave es pocas vibraciones por segundo.', 'Fuerte es que el aire se apriete mucho.'] },
      23: q('Un timbre suena dentro de un frasco. Le sacas todo el aire. ¿Qué pasa?', [
        no('Se oye más fuerte: nada lo estorba', 'El aire no estorba al sonido: es lo que vibra para llevarlo. Sin él, ¿qué vibra?'),
        si('Deja de oírse, aunque se sigue viendo'),
        no('Se deja de oír y de ver', 'La luz del Sol cruza el espacio vacío y llega. ¿Necesita aire para que veas?'),
      ], 'Hay ondas que necesitan medio y otras que no.'),
      24: { pistas: ['El sonido necesita algo que vibre; la luz no.'] },
      25: q('Un sonido de 500 Hz pasa del aire al agua, donde va más rápido. ¿Qué pasa con su frecuencia?', [
        no('Sube, porque va más rápido', 'La frecuencia la decide lo que vibra, el parlante. ¿El parlante cambió?'),
        si('Sigue en 500 Hz'),
        no('Baja: el agua la frena', 'En el agua va más rápido, no más lento. Y la frecuencia no la pone el medio.'),
      ]),
      26: { antes: [{ solo: 'cero', di: 'Cuando una onda cambia de medio, la frecuencia se queda, porque la pone quien vibra. Lo que cambia es la rapidez y la longitud.' }] },
      27: q('Ves un rayo y cuentas 4 segundos hasta el trueno. El sonido va a 340 m/s. ¿A qué distancia cayó?', [
        no('A 85 metros', 'Dividir haría que más espera diera menos distancia. ¿Un trueno lejano llega antes o después?'),
        no('A 344 metros', 'Sumar mezcla segundos con metros. ¿Cuánto avanza el sonido en cada uno de esos segundos?'),
        si('A 1 360 metros'),
      ], 'Cuenta de tormenta. Mira.'),
      28: { pistas: ['¿Cuántas veces caben 340 en 2 040?'] },
      29: q('En las películas, las naves explotan en el espacio con un gran estruendo. ¿Qué pasaría de verdad?', [
        no('Se oye, pero más bajito', 'No es cuestión de volumen. ¿Hay algo en el vacío que pueda apretarse y soltarse?'),
        si('Se ve la luz, pero no se oye nada'),
        no('No se ve ni se oye', 'La luz de las estrellas cruza el vacío para llegarte. ¿Por qué esta no?'),
      ], 'Esa y otras dos ideas engañan mucho.'),
      31: {
        antes: [{ elige: 'En el mismo aire se duplica la frecuencia de un parlante. ¿Qué pasa con la longitud de onda?', opciones: [
          no('Se duplica', 'La rapidez es la misma y es longitud por frecuencia. Si una se duplica, ¿la otra también puede?'),
          si('Queda a la mitad'),
          no('No cambia', 'Si nada cambiara, longitud por frecuencia daría el doble de rapidez. ¿Cambió el aire?'),
        ], bien: 'Mira por qué cada opción falsa engaña.' }],
        despues: [{ vamos: 31, otra: 'Es como dar pasos para recorrer la misma calle en el mismo tiempo: si das el doble de pasos, cada paso tiene que ser de la mitad.' }],
      },
      32: { pistas: ['Si el tono no cambió, la frecuencia tampoco.'] },
    },
    final: { elige: 'Para cerrar: en un concierto oyes a la vez el bajo y la flauta aunque estés lejos. ¿Qué te dice eso?', opciones: [
      no('Que el bajo va más rápido porque es más fuerte', 'El volumen es amplitud, no rapidez. ¿Llegan en momentos distintos?'),
      si('Que en el mismo aire todos los sonidos van igual de rápido'),
      no('Que la flauta va más rápido porque es aguda', 'Si fuera así, de lejos oirías la flauta antes que el bajo y la canción se desordenaría.'),
    ], bien: 'Viaja la energía, el medio pone la rapidez y la frecuencia la pone quien vibra.' },
    nota: 'La rapidez del sonido en el aire, 340 m/s, cambia un poco con la temperatura. El corcho en realidad describe un pequeño círculo, no solo sube y baja.',
  };
})();
