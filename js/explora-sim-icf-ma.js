// Preicfes · Matemáticas: simulaciones dentro de la explicación (spec 2026-12-01-preicfes-mejoras-aprendizaje, segunda entrega)
// en dos mundos donde la práctica era tocar un enunciado: finanzas y datos. Va después de explora-sim-icf-sc-2.js.

// --------------------------------------------------------------------------------------------- Finanzas: los dos intereses
xpSuma('icf-ma-finanzas-1', {
  'Compuesto: multiplica': [
    simHaz('interes', 'Pones 100 mil al 10 % anual. Avanza los **años** hasta el primero en que el compuesto pasa de 200 mil.',
      { v: { r: 10, t: 0 }, mueve: ['t'], hasta: (c, v) => v.t === 8, sol: { t: 8 },
        predice: { q: 'Al 10 %, el interés simple duplica la plata en 10 años. El compuesto lo hace…', ops: ['antes', 'también en 10 años', 'después'], bien: 0,
          porque: 'Cada año gana interés sobre lo ya ganado: crece cada vez más rápido.' } },
      'El simple suma lo mismo cada año; el compuesto multiplica, y por eso se despega con el tiempo.'),
  ],
  'Más difícil: ¿cuándo se duplica?': [
    simHaz('interes', 'Sube la **tasa** al 20 % y busca el primer **año** en que el compuesto pasa de 200 mil.',
      { v: { r: 10, t: 0 }, hasta: (c, v) => v.r === 20 && v.t === 4, sol: { r: 20, t: 4 } },
      'Con el doble de tasa, el compuesto se duplica en cerca de la mitad del tiempo.'),
  ],
});

// ------------------------------------------------------------------------------------------------ Datos: media y mediana
xpSuma('icf-ma-datos-2', {
  'El dato que jala y el que pesa': [
    simHaz('media', 'Cuatro datos están quietos. Sube el **quinto dato** hasta que la media llegue a **8**.',
      { v: { x: 8 }, hasta: c => simCasi(c.media, 8), sol: { x: 18 },
        predice: { q: 'Si un solo dato se dispara, ¿cuál se mueve más?', ops: ['la mediana', 'la media', 'las dos igual'], bien: 1,
          porque: 'La media reparte el dato lejano entre todos; la mediana solo mira al del centro.' } },
      'Un dato extremo jala la media; por eso, con datos muy desiguales, la mediana describe mejor al grupo.'),
  ],
});
