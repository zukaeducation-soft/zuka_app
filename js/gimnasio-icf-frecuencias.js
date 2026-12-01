// Gimnasio del Preicfes · Matemáticas · mundo «Contar y Graficar» (spec 2026-12-01-preicfes-ma-frecuencias): un reto de Fuerza y
// uno de Élite, con escenas. Va después de gimnasio-icf.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });

  reto('fr-1', ['icf-ma-frecuencias-1', 'icf-ma-frecuencias-2'], 2, 'El cine del barrio', 'Contar y después acumular', 'Un cine de barrio quiere saber qué género prefieren y cuántas boletas lleva cada familia.', [
    ['El género', 'Cuenta una categoría a la vez.', 'fr-apila',
      'Apila las respuestas de 14 personas sobre su género favorito.', { datos: ['comedia', 'drama', 'terror', 'comedia', 'drama', 'comedia', 'comedia', 'terror', 'drama', 'comedia', 'drama', 'terror', 'comedia', 'drama'], cats: ['drama', 'comedia', 'terror'], max: 8 },
      'Drama aparece 5 veces, comedia 6 y terror 3: suman 14.', ['Recorre la lista buscando una sola palabra cada vez.', 'Las tres columnas juntas deben dar 14.'], 'drama 5, comedia 6, terror 3'],
    ['Las boletas', 'Cada escalón guarda el anterior.', 'fr-peldanos',
      'La tabla dice cuántas familias compraron 1, 2, 3 o 4 boletas. Sube la escalera de **acumulados**.', { et: 'boletas', val: [1, 2, 3, 4], f: [4, 7, 2, 5], max: 20, cada: 4 },
      'Se acumula 4, $4 + 7 = 11$, $11 + 2 = 13$ y $13 + 5 = 18$ familias.', ['El primer escalón solo tiene su fila.', 'Suma cada fila al escalón que ya tenías.'], '4, 11, 13, 18']],
    'La comedia es la más pedida y, de 18 familias, 13 compraron 3 boletas o menos.', 'Contar por categoría y acumular en orden.');

  reto('fr-2', ['icf-ma-frecuencias-2', 'icf-ma-frecuencias-3'], 3, 'La piscina de las dos sedes', 'Leer la figura y comparar partes', 'Una escuela de natación revisa cuánto entrenó un grupo de 20 estudiantes y compara dos sedes.', [
    ['El entrenamiento', 'Lee cada barra y al final suma.', 'fr-lee-histo',
      'El histograma muestra los minutos que nadó cada estudiante. **Reconstruye** la tabla y el total.', { h: [2, 6, 9, 3], desde: 0, ancho: 15, uni: 'minutos', et: ['[0, 15)', '[15, 30)', '[30, 45)', '[45, 60)', 'total'],
        metas: ['2', '6', '9', '3', '20'], fichas: ['2', '6', '9', '3', '20', '60', '15', '8', '18'],
        mira: ['Altura de la primera barra.', 'Altura de la segunda barra.', 'Altura de la tercera barra.', 'Altura de la cuarta barra.', 'Suma de las cuatro alturas.'], trampas: { '4:60': '60 son los minutos donde termina el eje; se suman las barras.' }, ok: 'Son 20 estudiantes.' },
      'Las alturas son 2, 6, 9 y 3: en total, 20 estudiantes.', ['Sigue la punta de cada barra hasta el eje.', 'El total sale de sumar las cuatro.'], '2, 6, 9, 3 · total 20'],
    ['Las sedes', 'Cada sede se mide contra su propio total.', 'fr-porcientos',
      'Pon qué porcentaje de cada sede ya sabe nadar y cuál tiene la mayor parte.', { grupos: [['sede A', 16, 20], ['sede B', 33, 55]], que: 'saben nadar', et: ['sede A', 'sede B', 'mayor parte'],
        metas: ['80 %', '60 %', 'A'], fichas: ['80 %', '60 %', 'A', 'B', '16 %', '33 %', '40 %'],
        mira: ['Los que nadan en A entre los 20 de A.', 'Los que nadan en B entre los 55 de B.', 'Compara los dos porcentajes.'], ok: 'La sede A tiene la mayor parte.' },
      '$16 \\div 20 = 80\\,\\%$ y $33 \\div 55 = 60\\,\\%$: la parte es mayor en A, aunque en B naden más personas.', ['Divide cada cantidad entre el total de su sede.', 'Decide con los porcentajes, no con las cantidades.'], 'A 80 %, B 60 %']],
    'El grupo revisado tiene 20 estudiantes, y la sede A tiene la mayor proporción de nadadores.', 'Reconstruir una tabla y comparar grupos de distinto tamaño.');
}
