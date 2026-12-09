// Clase con tutor de icf-ma-lineal-1 (la pendiente). Guion socrático sobre los pasos de la explicación de Explora:
// antes de cada explicación va una predicción; las ayudas `solo: 'cero'` son para quien empieza; quien repasa se salta el plano.
TUTOR['icf-ma-lineal-1'] = {
  saludo: 'Hoy vamos a entender qué dice la **inclinación** de una recta. Yo pregunto, tú pruebas en la figura y al final le ponemos nombre.',
  salta: { repaso: [0, 1, 2] },
  pasos: {
    0: { antes: [
      { solo: 'cero', di: 'Una idea antes de empezar: una gráfica es solo una forma de guardar **parejas de datos**, como «minuto 2, 10 litros».' },
      { elige: 'Un tanque tiene 10 litros a los 2 minutos. Para guardar ese dato en una gráfica, ¿cuántos números necesita el punto?', opciones: [
        { t: 'Uno: los 10 litros', pista: 'Con solo los litros no sabrías en qué momento los había. ¿Qué otro dato trae la frase?' },
        { t: 'Dos: el minuto y los litros', ok: true },
        { t: 'Tres: minuto, litros y tanque', pista: 'El tanque es de qué hablamos, no una medida. Cuenta solo las cantidades que cambian.' },
      ], bien: 'Mira cómo los junta el plano.' },
    ] },
    3: {
      antes: [
        { elige: 'Un tanque pasa de 6 a 10 litros entre el minuto 1 y el 3. Antes de mostrártelo: ¿cuánto crees que sube **por cada minuto**?', opciones: [
          { t: '4 litros', pista: 'Eso es lo que subió en todo el tramo. ¿En cuántos minutos se repartió esa subida?' },
          { t: '10 litros', pista: 'Ese es el nivel al final, no lo que cambió. Fíjate en la diferencia entre el antes y el después.' },
          { t: '2 litros', ok: true },
          { t: '3 litros', pista: 'Ese número viene del reloj, no del agua. Separa lo que avanza el tiempo de lo que sube el nivel.' },
        ], bien: 'Ahora míralo en la gráfica, a ver si coincide.' },
      ],
      despues: [{ vamos: 3, otra: 'Piensa en una escalera: la pendiente es cuánto sube cada escalón. Si todos los escalones son iguales, da lo mismo en cuál la midas.' }],
    },
    4: { pistas: ['Mira cuánto creció la planta entre los dos puntos y cuántas semanas pasaron.', 'Reparte ese crecimiento en partes iguales, una por semana: eso sube cada escalón.'], antes: [{ solo: 'cero', di: 'Una pista para lo que viene: primero mira cuánto creció **en total** y entre cuántas semanas se reparte.' }] },
    5: { antes: [
      { elige: 'La batería de un celular se va gastando. Si dibujas su carga contra las horas, ¿cómo va la recta hacia la derecha?', opciones: [
        { t: 'Sube', pista: 'Subir sería tener más carga cada hora. ¿Eso le pasa a una batería mientras la usas?' },
        { t: 'Baja', ok: true },
        { t: 'Queda horizontal', pista: 'Horizontal quiere decir que nada cambia con las horas. ¿La carga se queda quieta?' },
      ], bien: 'Y eso se nota en el **signo** de la pendiente. Mira.' },
    ] },
    6: { antes: [{ solo: 'cero', di: 'Pista: si pierde 2 en cada paso, en varios pasos pierde varias veces 2. Cuenta los pasos hasta el 8.' }] },
    7: { antes: [
      { elige: 'Un carro recorre 180 kilómetros en 3 horas. Si divides 180 entre 3, ¿qué significa el 60 que sale?', opciones: [
        { t: '60 kilómetros en total', pista: 'El total ya lo tenías: eran 180. Al dividir entre las horas, ¿qué le toca a cada una?' },
        { t: '60 horas de viaje', pista: 'Las horas eran 3 y no cambiaron. Piensa cuál fue la cantidad que repartiste.' },
        { t: '60 kilómetros por cada hora', ok: true },
      ], bien: 'Dos unidades juntas: lo que cambia y por cada cuánto.' },
    ] },
    9: {
      antes: [
        { elige: 'Dos rectas se ven igual de inclinadas y sus ejes horizontales van de 0 a 8. En una, el eje vertical llega a 24; en la otra, a 240. ¿Tienen la misma pendiente?', opciones: [
          { t: 'Sí, porque se ven iguales', pista: 'Verse igual depende de cómo se dibujó el eje. ¿Cuánto sube de verdad cada una según sus números?' },
          { t: 'No: la del eje hasta 240 sube mucho más', ok: true },
          { t: 'No se puede saber', pista: 'Sí se puede: los ejes traen números. Con ellos se mide cuánto sube cada recta.' },
        ], bien: 'Lo empinado engaña. Compruébalo.' },
      ],
      despues: [{ vamos: 9, otra: 'Es como un mapa: dos ciudades pueden verse a un dedo de distancia en dos mapas distintos. Los kilómetros los dice la escala, no el dedo.' }],
    },
    11: { antes: [
      { elige: 'Un tanque tiene 50 litros y pierde 5 por minuto. Antes de ver las tablas: ¿qué debe decir la tabla en el minuto 2?', opciones: [
        { t: '55 litros', pista: 'Eso sería ganar agua. La frase dice que pierde: ¿hacia dónde van los números?' },
        { t: '45 litros', pista: 'Eso es después de un solo minuto. ¿Cuántos minutos han pasado en el minuto 2?' },
        { t: '40 litros', ok: true },
      ], bien: 'Con eso en mente, mira cómo se descartan las tablas una por una.' },
    ] },
    13: { antes: [{ solo: 'cero', di: 'Ve por partes: con los dos datos saca cuánto baja **por hora**. Después úsalo para devolverte y para avanzar.' }] },
  },
  final: { elige: 'Para cerrar, júntalo todo: una recta pasa por (1, 30) y por (3, 20). ¿Qué te dice su pendiente?', opciones: [
    { t: 'Sube 5 por cada 1', pista: 'Mira los valores de izquierda a derecha: pasan de 30 a 20. ¿Eso es crecer?' },
    { t: 'Baja 10 por cada 1', pista: 'Diez es todo lo que cambió. ¿Entre cuántos pasos se reparte ese cambio?' },
    { t: 'Baja 5 por cada 1', ok: true },
    { t: 'Baja 2 por cada 1', pista: 'Dos es lo que avanzó hacia la derecha, no lo que cambió la altura. El cambio de altura va arriba en la división.' },
  ], bien: 'Signo, reparto y unidades: ya lees una pendiente completa.' },
  nota: 'Los datos de esta clase son inventados para practicar. Cada gráfica está a escala con los números de sus ejes.',
};
