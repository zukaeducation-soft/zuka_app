// Clase con tutor de icf-cn-energia-1 (energía potencial y cinética, conservación, roce y calor, el cuadrado de la rapidez).
// Predicciones con cosas de la casa y de la calle: la matera que cae, el columpio que se frena, el carro que necesita frenar.
(() => {
  const q = (elige, opciones, bien) => ({ antes: [{ elige, opciones, bien }] });
  const no = (t, pista) => ({ t, pista }), si = t => ({ t, ok: true });
  TUTOR['icf-cn-energia-1'] = {
    saludo: 'Hoy vas a entender a dónde va la energía cuando algo cae, rueda o se frena, y por qué ir el doble de rápido es mucho más peligroso. Yo pregunto y tú pruebas en la figura.',
    salta: { repaso: [0, 1, 2, 3, 4] },
    pasos: {
      0: q('Una pila prende un bombillo hasta que se agota. ¿Qué pasó con la energía de la pila?', [
        no('Se acabó: dejó de existir', 'El bombillo alumbró y se calentó. ¿De dónde salieron esa luz y ese calor?'),
        si('Se volvió luz y calor'),
        no('Se quedó guardada en el bombillo', 'Si se quedara ahí, podrías usar el bombillo como pila. ¿Puedes?'),
      ], 'Mira qué hace la energía en la casa.'),
      3: q('Subir una manzana de unos 100 gramos un metro pide 1 julio. ¿Cuántos milijulios son medio julio?', [
        no('5 milijulios', '«Mili» es la milésima parte. ¿Cuántas milésimas caben en un julio entero?'),
        no('50 milijulios', 'Si un julio fueran 100 milijulios, sería «centi». Mili divide entre mil.'),
        si('500 milijulios'),
      ], 'Mira las unidades antes de comparar datos.'),
      5: q('Una bola quieta arriba de una pista sin roce empieza a bajar. ¿Qué pasa con su energía total?', [
        no('Aumenta, porque va cada vez más rápido', 'Gana rapidez, sí, pero también pierde algo. ¿Qué le pasa a su altura?'),
        no('Disminuye, porque baja de altura', 'Pierde altura, sí, pero gana algo a cambio. ¿Qué le pasa a su rapidez?'),
        si('Se queda igual'),
      ], 'Mira cómo se pasa de una forma a otra.'),
      7: { pistas: ['Las dos barras tienen que quedar del mismo tamaño.', 'Si se reparten mitad y mitad, ¿a qué altura le queda la mitad de la potencial?'] },
      8: q('Una caja de 4 kg está a 2 m del piso. ¿Cuánta energía potencial guarda?', [
        no('6 julios', 'Sumaste masa y altura. La energía crece multiplicando: más masa y más altura juntas.'),
        si('80 julios'),
        no('8 julios', 'Te faltó la jalada de la Tierra sobre cada kilo. ¿Cuántos newtons por kilo eran?'),
      ], 'Mira cada letra de la fórmula.'),
      9: { pistas: ['Cada metro de altura le da a la maleta 5 por 10 julios.'] },
      11: {
        antes: [{ elige: 'Un balón de 0.4 kg va a 10 m/s. ¿Cuánta energía cinética lleva?', opciones: [
          no('4 julios', 'Multiplicaste masa por rapidez una sola vez. La rapidez entra dos veces en la cuenta.'),
          no('40 julios', 'Vas bien con la rapidez, pero falta el último paso de la fórmula: ¿qué parte se toma?'),
          si('20 julios'),
        ], bien: 'Hazlo paso a paso.' }],
        despues: [{ vamos: 11, otra: 'Piensa en recibir un balonazo: uno lento casi no duele, pero uno rápido duele muchísimo más que el doble. La rapidez pesa más que la masa.' }],
      },
      12: { antes: [{ solo: 'cero', di: 'Primero la mitad de la masa: la mitad de 4 es 2. Luego busca qué número por sí mismo, multiplicado por 2, da 50.' }] },
      13: q('Un columpio se va frenando solo. ¿A dónde se va su energía?', [
        no('Desaparece poco a poco', 'La energía no desaparece. Toca la cadena del columpio después de un rato: ¿está igual?'),
        si('Pasa a calor por el roce'),
        no('Se queda en el columpio para después', 'Si estuviera guardada, el columpio volvería a moverse solo. ¿Lo hace?'),
      ], 'Mira qué hace el roce.'),
      15: {
        antes: [{ elige: 'Un carro con 200 J baja por una pista áspera. ¿Con cuánta cinética llega abajo?', opciones: [
          no('Con los 200 J completos', 'Eso pasaría sin roce. Aquí la pista y las ruedas se calientan: ¿de dónde sale ese calor?'),
          si('Con menos de 200 J'),
          no('Con más de 200 J, porque bajó rápido', 'Nada le dio energía extra en el camino. ¿De dónde saldría?'),
        ], bien: 'Mira las tres barras.' }],
        despues: [{ vamos: 15, otra: 'Es como pagar con un billete y recibir vueltas: la plata no desaparece, se reparte. Una parte queda en tu bolsillo y otra se fue al calor.' }],
      },
      16: { pistas: ['Lo que no llega como cinética se volvió calor.', 'Calcula cuánto calor hace falta y mira cómo cambia con el roce.'] },
      17: {
        antes: [{ elige: 'Un carro va al doble de velocidad. ¿Cuánta energía cinética lleva comparada con antes?', opciones: [
          no('El doble', 'Así funciona con la masa. Pero la rapidez entra dos veces en la cuenta.'),
          si('Cuatro veces'),
          no('La misma: es el mismo carro', 'Si el carro no cambió, la masa es igual, pero la rapidez sí cambió. ¿Pesa en la energía?'),
        ], bien: 'Mira cómo crece.' }],
        despues: [{ vamos: 17, otra: 'Piensa en un cuadrado de baldosas: si cada lado mide el doble, el piso no tiene el doble de baldosas sino cuatro veces más.' }],
      },
      18: { pistas: ['Primero mira cuántas veces cabe 20 en 80.', 'Ese número, por sí mismo, da cuánto crece la energía.'] },
      20: q('Una matera de 4 kg cae desde 1.8 m y guarda 72 J arriba. Abajo, sin roce, ¿cuánta cinética tiene?', [
        no('Menos, porque perdió altura', 'Perdió altura, sí. Pero sin roce, ¿a dónde se fue esa energía potencial?'),
        si('Los mismos 72 J'),
        no('Nada, porque ya llegó al piso', 'Justo antes de tocar el piso va a toda velocidad. ¿Eso es tener cero?'),
      ], 'Con eso se despeja la rapidez.'),
      21: { pistas: ['Primero calcula la energía arriba.', 'Con la mitad de la masa igual a 1, v por v es igual a esa energía.'] },
      22: q('Una patinadora baja por una rampa en U sin roce. ¿Dónde va más rápido?', [
        no('Arriba, donde empezó', 'Arriba está quieta. Su energía allí, ¿es de movimiento o de altura?'),
        si('Abajo, en el punto más bajo'),
        no('Igual en todas partes', 'Sube y baja, y su altura cambia. Si su potencial cambia, ¿su cinética se queda quieta?'),
      ], 'Mira cómo se reparte.'),
      24: {
        antes: [{ elige: 'Una bola de 1 kg y una de 2 kg se sueltan desde la misma altura, sin roce. ¿Cuál llega más rápido?', opciones: [
          no('La de 2 kg, porque pesa más', 'Guarda el doble de energía, sí, pero también tiene el doble de masa que mover.'),
          no('La de 1 kg, porque es más liviana', 'Lo liviano no la acelera más en el vacío. Piensa en la cuenta de las dos energías.'),
          si('Llegan igual de rápido'),
        ], bien: 'Míralo con tres bolas.' }],
        despues: [{ vamos: 24, otra: 'Dos niños bajan por el mismo rodadero sin roce: uno pesado y uno liviano. El pesado trae más energía, pero también tiene más que mover. Llegan a la par.' }],
      },
      25: { antes: [{ solo: 'cero', di: 'Recuerda las dos primeras bolas: misma altura y distinta masa. ¿Qué pasó con su rapidez al llegar?' }] },
      26: q('Un balón rebota cada vez más bajito. ¿Su energía se gastó?', [
        no('Sí, se gastó y desapareció', 'En cada golpe se oye un ruido y el piso se calienta un poquito. ¿De dónde salió eso?'),
        si('No: se volvió calor y sonido'),
        no('No: sigue toda en el balón', 'Si siguiera toda en el balón, rebotaría igual de alto. ¿Lo hace?'),
      ], 'Hay tres errores muy comunes. Mira.'),
      27: { pistas: ['La rapidez se duplicó. ¿Por cuánto se multiplica la energía?', 'Los frenos tienen que volver calor esa energía: la distancia crece igual.'] },
      28: q('Una pelota se suelta desde 4 m sin roce y arriba tiene 20 J. A la mitad del camino, ¿cuánto suman potencial y cinética?', [
        no('10 J: ya gastó la mitad', 'Perdió la mitad de su altura, sí. Pero sin roce, esa energía no se gastó: ¿en qué se volvió?'),
        si('20 J'),
        no('40 J: se suman las dos de arriba', 'Arriba la cinética era cero. Lo que una gana, la otra lo pierde.'),
      ], 'Mira cómo se descartan las tablas.'),
      30: { antes: [{ solo: 'cero', di: 'Primero la potencial con masa por 10 por altura. Lo que no llegó como cinética se volvió calor.' }] },
    },
    final: { elige: 'Para cerrar: dejas caer un huevo desde un segundo piso y otro desde el doble de altura. ¿Qué pasa con el segundo?', opciones: [
      no('Llega al doble de rapidez', 'Doble altura da doble energía, pero la rapidez entra dos veces. ¿Crece igual?'),
      si('Llega con el doble de energía, y algo más rápido'),
      no('Llega igual, porque es el mismo huevo', 'Mismo huevo, pero distinta altura. ¿Cambia la energía que guarda arriba?'),
    ], bien: 'Potencial, cinética, roce y el cuadrado de la rapidez: ya sigues la energía de punta a punta.' },
    nota: 'Se usa g = 10 en vez de 9.8 para que las cuentas salgan limpias. Las pistas sin roce son un ideal: en la vida real siempre algo pasa a calor.',
  };
})();
