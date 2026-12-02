// Preicfes · Lectura Crítica: el mapa de argumento (spec 2026-12-01-preicfes-mejoras-aprendizaje). El texto sigue siendo la
// escena, y ahora se le arma el esqueleto: tesis, razones, contraargumento y respuesta. Las oraciones que no entran (el tema,
// un recuerdo, un adorno) son las trampas de siempre y dicen por qué no sostienen nada.
// Va después de las lecciones detalladas (explora-det-icf-lc-*.js).
xpSuma('icf-lc-argumento-1', {
  'El otro lado': [
    xpHaz('mapa', 'Arma el **mapa** de este texto: qué defiende, con qué razones, qué le objetan y qué responde.', { oraciones: [
      { t: 'Muchos colegios prohíben el celular en clase.', nota: 'Eso dice de qué se habla: es el tema. Todavía no defiende nada.' },
      { t: 'El celular debería poder usarse en algunas clases.', rol: 'tesis' },
      { t: 'Con él se consulta un dato en segundos.', rol: 'razon' },
      { t: 'Además, casi todos los trabajos de hoy lo exigen.', rol: 'razon' },
      { t: 'Es cierto que distrae.', rol: 'objecion' },
      { t: 'Pero el profesor puede fijar los momentos de uso.', rol: 'respuesta' },
    ] }, 'Un argumento completo: tesis, razones que responden «¿por qué?», lo que diría el otro y su respuesta.'),
  ],
  'Más difícil: la tesis que llega al final': [
    xpHaz('mapa', 'Aquí la tesis **no** va de primera. Arma el mapa: busca la oración que todas las demás sostienen.', { oraciones: [
      { t: 'Mi abuela recuerda el barrio lleno de guayabos.', nota: 'Es un recuerdo que ambienta: no responde por qué hace falta la sombra.' },
      { t: 'A mediodía el cemento del parque quema y nadie sale.', rol: 'razon' },
      { t: 'Los niños terminan jugando en la calle, entre los carros.', rol: 'razon' },
      { t: 'Algunos dirán que sembrar árboles cuesta mucho.', rol: 'objecion' },
      { t: 'Pero más cuesta un parque que nadie puede usar.', rol: 'respuesta' },
      { t: 'Por eso el parque nuevo debe tener sombra antes que otra cancha.', rol: 'tesis' },
    ] }, 'La tesis no se reconoce por su lugar sino por su papel: es lo que las demás oraciones sostienen.'),
  ],
});

xpSuma('icf-lc-argumento-2', {
  'Más firme o más débil': [
    xpHaz('mapa', 'Antes de pesar un argumento hay que verlo armado. Pon cada oración en su casilla.', { oraciones: [
      { t: 'La ciclovía de los domingos debería extenderse al sábado.', rol: 'tesis' },
      { t: 'El domingo pasado la usaron doce mil personas.', rol: 'razon' },
      { t: 'A mí me encanta montar en bicicleta.', nota: 'Es un gusto de quien escribe: no le da a nadie más un motivo para aceptar la tesis.' },
      { t: 'Quienes la usan visitan menos al médico, según el hospital.', rol: 'razon' },
      { t: 'Los comerciantes temen perder clientes.', rol: 'objecion' },
    ] }, 'Un gusto personal no es una razón: una razón tiene que servirle también a quien no piensa igual.'),
  ],
});
