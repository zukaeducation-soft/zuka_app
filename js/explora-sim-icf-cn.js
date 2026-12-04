// Preicfes · Ciencias Naturales: simulaciones dentro de la explicación (spec 2026-12-01-preicfes-mejoras-aprendizaje).
// Cada idea que antes solo se leía ahora se prueba: se mueve una variable y se ve el efecto. Va después de las lecciones
// detalladas (explora-det-icf-cn-*.js): xpSuma añade la práctica al final del capítulo que explica esa idea.

// ---------------------------------------------------------------------------------------------- Electricidad: circuitos
xpSuma('icf-cn-electrico-1', {
  Ohm: [
    simHaz('circuito', 'La pila es de 6 V. Mueve la **resistencia** hasta que por el bombillo pasen exactamente **3 A**.',
      { v: { V: 6, R: 6 }, mueve: ['R'], hasta: c => simCasi(c.I, 3), sol: { R: 2 } },
      'Con el mismo voltaje, menos resistencia deja pasar más corriente.'),
    simHaz('circuito', 'La resistencia se queda en 4 Ω. Sube el **voltaje** de 4 V a 12 V y mira la corriente.',
      { v: { V: 4, R: 4 }, mueve: ['V'], hasta: (c, v) => v.V === 12, sol: { V: 12 },
        predice: { q: 'Si el voltaje se triplica, la corriente…', ops: ['se triplica', 'no cambia', 'baja a la tercera parte'], bien: 0,
          porque: 'Con la misma resistencia, la corriente crece en la misma proporción que el voltaje.' } },
      'Con la resistencia fija, corriente y voltaje son directamente proporcionales.'),
  ],
  Potencia: [
    simHaz('circuito', 'La resistencia es de 3 Ω. Busca el **voltaje** con que el bombillo gasta **12 W**.',
      { v: { V: 3, R: 3 }, mueve: ['V'], hasta: c => simCasi(c.P, 12), sol: { V: 6 } },
      'Potencia es voltaje por corriente: al doblar el voltaje, la potencia se multiplica por cuatro.'),
  ],
});

// ------------------------------------------------------------------------------------------------ Ondas: medir una onda
xpSuma('icf-cn-ondas-1', {
  'Medir una onda': [
    simHaz('onda', 'Arma una onda con **4 m** de longitud de onda y **3 cuadros** de amplitud.',
      { v: { f: 1, A: 1 }, hasta: (c, v) => simCasi(c.lam, 4) && v.A === 3, sol: { f: 2, A: 3 } },
      'La longitud de onda va de cresta a cresta; la amplitud, del centro a la cresta.'),
  ],
  'La rapidez': [
    simHaz('onda', 'La cuerda es la misma. Sube la **frecuencia** de 2 a 4 ondas por segundo y mira la longitud de onda.',
      { v: { f: 2, A: 2 }, mueve: ['f'], hasta: (c, v) => v.f === 4, sol: { f: 4 },
        predice: { q: 'En la misma cuerda, si la frecuencia se duplica, la longitud de onda…', ops: ['baja a la mitad', 'se duplica', 'queda igual'], bien: 0,
          porque: 'La rapidez la pone la cuerda: más ondas por segundo tienen que ser más cortas.' } },
      'En un mismo medio la rapidez no cambia: si sube la frecuencia, baja la longitud de onda.'),
  ],
});

// ---------------------------------------------------------------------------------- Materia: el tramo plano y la densidad
xpSuma('icf-cn-materia-1', {
  'El tramo plano': [
    simHaz('calienta', 'Sacas hielo a −40 °C y lo pones en la estufa. Avanza el **tiempo** hasta que todo el hielo se haya derretido.',
      { v: { t: 0 }, hasta: (c, v) => v.t >= 5, sol: { t: 5 },
        predice: { q: 'Mientras el hielo se derrite, la temperatura…', ops: ['se queda en 0 °C', 'sube poco a poco', 'baja'], bien: 0,
          porque: 'El calor que entra se gasta en soltar las partículas, no en subir la temperatura.' } },
      'Durante un cambio de estado la temperatura no cambia: la energía separa las partículas.'),
  ],
  Densidad: [
    simHaz('flota', 'El bloque pesa 100 g. Cambia su **volumen** hasta que flote con justo la **mitad** bajo el agua.',
      { v: { m: 100, vol: 50 }, mueve: ['vol'], hasta: c => simCasi(c.d, 0.5), sol: { vol: 200 } },
      'Lo que se hunde de un cuerpo que flota es su densidad comparada con la del agua.'),
    simHaz('flota', 'El volumen queda en 100 cm³. Sube la **masa** de 80 g a 160 g y mira qué hace el bloque.',
      { v: { m: 80, vol: 100 }, mueve: ['m'], hasta: (c, v) => v.m === 160, sol: { m: 160 },
        predice: { q: 'Mismo tamaño y el doble de masa. El bloque…', ops: ['se hunde', 'flota igual', 'flota más alto'], bien: 0,
          porque: 'El doble de masa en el mismo espacio es el doble de densidad: de 0.8 pasa a 1.6.' } },
      'No se hunde lo pesado sino lo denso: mucha masa en poco espacio.'),
  ],
});

// ------------------------------------------------------------------------------------------- Reacciones: ácidos, bases y pH
xpSuma('icf-cn-reacciones-3', {
  'Por diez': [
    simHaz('ph', 'El agua pura tiene pH 7. Busca el **pH** de una sustancia **1 000 veces más ácida**.',
      { v: { pH: 7 }, hasta: (c, v) => v.pH === 4, sol: { pH: 4 } },
      'Cada unidad de pH es un factor de 10: tres unidades son 10 · 10 · 10 = 1 000.'),
  ],
  'Neutralizar y diluir': [
    simHaz('neutraliza', 'En el vaso hay 6 gotas de ácido. Agrega **base** hasta que la mezcla quede **neutra**.',
      { v: { ac: 6, ba: 0 }, mueve: ['ba'], hasta: c => c.sobra === 0, sol: { ba: 6 } },
      'Neutralizar es emparejar: cada H⁺ con un OH⁻. Si sobra de alguno, ese manda.'),
  ],
});

// ------------------------------------------------------------------------------------------------ Herencia: genes y cruces
xpSuma('icf-cn-herencia-1', {
  'El cuadro': [
    simHaz('punnett', 'Cambia a los **dos progenitores** hasta que 1 de cada 4 hijos muestre el rasgo recesivo.',
      { v: { a: 0, b: 0 }, hasta: c => c.dom === 3, sol: { a: 1, b: 1 } },
      'Tres dominantes por cada recesivo solo sale de dos progenitores Aa.'),
  ],
  'Más difícil: el cruce de prueba': [
    simHaz('punnett', 'El progenitor 2 es **aa**. Mueve el **progenitor 1** hasta que salgan hijos de los dos rasgos.',
      { v: { a: 0, b: 2 }, mueve: ['a'], hasta: c => c.dom === 2, sol: { a: 1 },
        predice: { q: 'Si el progenitor 1 es Aa y el otro aa, los hijos con el rasgo recesivo serán…', ops: ['la mitad', 'ninguno', 'todos'], bien: 0,
          porque: 'El aa siempre da una a; el Aa da una A la mitad de las veces y una a la otra mitad.' } },
      'Cruzar con un aa delata al dominante: si aparece un recesivo, era Aa.'),
  ],
});

// ------------------------------------------------------------------------------------------ Ecosistemas: pirámide de energía
xpSuma('icf-cn-ecosistemas-1', {
  'La décima parte': [
    simHaz('piramide', 'Los productores captan 10 000 kJ. Busca el **nivel** al que solo llegan **10 kJ**.',
      { v: { E: 10000, n: 1 }, mueve: ['n'], hasta: c => simCasi(c.llega, 10), sol: { n: 4 } },
      'Tres pasos de la cadena dividen la energía entre 1 000: por eso hay pocos depredadores.'),
    simHaz('piramide', 'Una sequía deja a los productores con la mitad. Baja su **energía** de 10 000 a 5 000 kJ y mira a los carnívoros.',
      { v: { E: 10000, n: 3 }, mueve: ['E'], hasta: (c, v) => v.E === 5000, sol: { E: 5000 },
        predice: { q: 'Si los productores captan la mitad, a los carnívoros les llega…', ops: ['la mitad', 'lo mismo', 'la décima parte'], bien: 0,
          porque: 'Cada nivel recibe la décima parte del anterior: la mitad abajo es la mitad arriba.' } },
      'Lo que pasa en la base de la pirámide se siente, en la misma proporción, en todos los niveles.'),
  ],
});

// ------------------------------------------------------------------------------------------------------ Gases: las leyes
xpSuma('icf-cn-gases-1', {
  Boyle: [
    simHaz('gas', 'El gas está a 2 atm. Empuja el pistón: cambia el **volumen** hasta que la presión sea de **8 atm**.',
      { v: { V: 4, T: 300 }, mueve: ['V'], hasta: c => simCasi(c.P, 8), sol: { V: 1 },
        predice: { q: 'Si el volumen baja a la mitad (sin calentar), la presión…', ops: ['se duplica', 'baja a la mitad', 'no cambia'], bien: 0,
          porque: 'En la mitad del espacio, las partículas chocan el doble contra las paredes.' } },
      'A temperatura fija, presión por volumen no cambia: si uno se divide, la otra se multiplica.'),
  ],
  'Recipiente rígido': [
    simHaz('gas', 'El recipiente no cambia de tamaño. Sube la **temperatura** hasta que la presión sea el **doble**.',
      { v: { V: 4, T: 300 }, mueve: ['T'], hasta: c => simCasi(c.P, 4), sol: { T: 600 } },
      'A volumen fijo, la presión crece en la misma proporción que la temperatura en kelvin.'),
  ],
});

// ------------------------------------------------------------------------------------------- Movimiento: fuerzas y equilibrio
xpSuma('icf-cn-movimiento-2', {
  'Juntar las fuerzas': [
    ilHaz('empuje', 'Alguien empuja a la derecha con 8 N. Ajusta el **empuje a la izquierda** hasta dejar el carrito en equilibrio.',
      { v: { F1: 8, F2: 2, m: 2 }, mueve: ['F2'], hasta: c => c.neta === 0, sol: { F2: 8 } },
      'Equilibrio no es que no haya fuerzas: es que se anulan y la neta vale cero.'),
  ],
  'Fuerza, masa y aceleración': [
    ilHaz('empuje', 'La fuerza neta es de 8 N. Sube la **masa** de 2 kg a 4 kg con más pesas y mira la aceleración.',
      { v: { F1: 8, F2: 0, m: 2 }, mueve: ['m'], hasta: (c, v) => v.m === 4, sol: { m: 4 },
        predice: { q: 'Con la misma fuerza neta, si la masa se duplica, la aceleración…', ops: ['baja a la mitad', 'se duplica', 'no cambia'], bien: 0,
          porque: 'La misma fuerza repartida en el doble de masa acelera la mitad.' } },
      'La aceleración es la fuerza neta entre la masa: más masa, más cuesta cambiar el movimiento.'),
  ],
});

// ------------------------------------------------------------------------------------------------- Energía mecánica
xpSuma('icf-cn-energia-1', {
  'Dos formas': [
    simHaz('energia', 'El carro está quieto a 10 m. Baja su **altura** hasta que la energía cinética iguale a la potencial.',
      { v: { h: 10 }, hasta: c => simCasi(c.Ep, c.Ec), sol: { h: 5 } },
      'Sin roce, lo que baja la energía potencial es exactamente lo que sube la cinética.'),
  ],
  'El cuadrado': [
    simHaz('energia', 'Abajo el carro va a 14.1 m/s. Súbelo de 0 m hasta la **altura** donde va a la mitad: 7.1 m/s.',
      { v: { h: 0 }, hasta: c => simCasi(c.Ec, 50), sol: { h: 7.5 },
        predice: { q: 'Para ir a la mitad de la rapidez máxima, el carro necesita…', ops: ['un cuarto de la energía cinética', 'la mitad de la energía cinética', 'la misma energía cinética'], bien: 0,
          porque: 'La energía cinética va con el cuadrado de la rapidez: la mitad de rapidez es un cuarto.' } },
      'La energía cinética depende del cuadrado de la rapidez: doble rapidez, cuatro veces la energía.'),
  ],
});
