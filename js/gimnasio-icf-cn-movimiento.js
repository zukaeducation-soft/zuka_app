// Gimnasio de Ciencias del Preicfes, mundo movimiento, con los juegos del mundo (spec 2026-12-04-ciencias-ejercicios).
// Cada reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza. Va después de gimnasio-icf-12.js.
{
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => {
    const r = { id: `gym-i-${id}`, after, level, title, strategy, problem, answer, wrap,
      steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) };
    const i = GYM_RETOS.findIndex(q => q.id === r.id);
    if (i >= 0) GYM_RETOS[i] = r; else GYM_RETOS.push(r);
  };

  reto('mov-1', ['icf-cn-movimiento-2'], 2, 'La caja de la mudanza', 'Neta cero no es quieto', 'Dos hermanos llevan una caja por el pasillo a velocidad constante y después la sueltan.', [
    ['El roce que falta', 'Velocidad constante es fuerza neta cero: la fuerza que falta anula a las demás.', 'movimiento-equilibra-flecha', 'La caja avanza por el pasillo siempre a la misma velocidad. Estira la fuerza del **roce** que falta en cada tramo. Puedes fallar **una** vez.', { tiros: [
      { q: 'Los dos hermanos empujan la caja con **50 N** y **30 N**, los dos hacia la derecha.', fs: [50, 30] },
      { q: 'Uno hala con **110 N** hacia la derecha y el otro se enreda y la frena con **20 N** hacia la izquierda.', fs: [110, -20] },
      { q: 'De regreso, empujan con **40 N** y **35 N**, los dos hacia la izquierda.', fs: [-40, -35] }] },
      'Si el movimiento no cambia, la neta es cero. $50 + 30 = 80$: el roce vale 80 N hacia la izquierda. $110 - 20 = 90$: 90 N hacia la izquierda. $40 + 35 = 75$ hacia la izquierda: el roce vale 75 N hacia la derecha.', ['Junta primero las fuerzas de los hermanos: hacia el mismo lado se suman y en sentidos contrarios se restan.', 'El roce siempre va en contra del sentido en que se desliza la caja.'], '80 N ←, 90 N ←, 75 N →'],
    ['La sueltan', 'La fuerza neta cambia el movimiento; no dice hacia dónde va el objeto.', 'movimiento-contra-neta', 'Los hermanos sueltan la caja, de **20 kg**, que sigue deslizándose hacia la derecha a **4 m/s**. Uno dice: «si se mueve hacia la derecha, la fuerza neta apunta hacia la derecha». Arma una fuerza neta que lo **desmienta**.', { m: 20, v0: 4, max: 40, paso: 10, ini: 20, varias: 5 },
      'Ya sin empuje solo queda el roce, hacia la izquierda: la caja frena pero sigue hacia la derecha. Con neta cero seguiría a 4 m/s. En ninguno de los dos casos la neta apunta hacia donde va.', ['Busca un caso en que la caja siga yendo hacia la derecha sin que la neta apunte hacia allá.', 'Piensa en el roce del paso anterior: cuando ya nadie empuja, ¿hacia dónde queda la neta?'], 'Neta cero o hacia la izquierda: frena o sigue igual, pero hacia la derecha']],
    'Roces de 80, 90 y 75 N; la neta del roce frena la caja sin cambiar su sentido.', 'Velocidad constante es neta cero, y la neta dice cómo cambia el movimiento.');

  reto('mov-2', ['icf-cn-movimiento-1', 'icf-cn-movimiento-3'], 3, 'De la rampa a la torre', 'Ganar lo mismo cada segundo', 'Un club de ciencias repite a Galileo: una rampa, una caída libre y un lanzamiento desde un globo.', [
    ['La rampa', 'Si los saltos crecen siempre lo mismo, la velocidad aumenta parejo: hay aceleración constante.', 'movimiento-estrobo', 'Un carrito baja por una rampa lisa y una cámara lo fotografía cada segundo: está en **0, 3, 12 y 27 cm**. Pon las fotos de los segundos 4 y 5.', { pos: [0, 3, 12, 27], max: 81, paso: 3 },
      'Los saltos son 3, 9 y 15 cm: crecen 6 cada segundo. Siguen 21 y 27: $27 + 21 = 48$ cm y $48 + 27 = 75$ cm.', ['Resta cada posición con la anterior y mira cómo cambian esos saltos.', 'Los saltos no se repiten: cada uno es mayor que el anterior en la misma cantidad.'], 'Saltos 3, 9, 15, 21, 27: 48 y 75 cm'],
    ['La caída libre', 'Sin la rampa, la bola cae libre: gana 10 m/s cada segundo.', 'movimiento-suelta-reloj', 'Desde una torre sueltan una bola, sin aire: gana **10 m/s** cada segundo. Lleva el cronómetro al instante que pide cada reto. Puedes fallar **una** vez.', { tiros: [
      { q: 'Detén el cronómetro cuando la bola vaya a **35 m/s**.', tipo: 'v', val: 35 },
      { q: 'Detén el cronómetro cuando la bola haya bajado **80 m**.', tipo: 'd', val: 80 },
      { q: 'Detén el cronómetro cuando la bola haya bajado **45 m**.', tipo: 'd', val: 45 }] },
      'La velocidad es 10 por el tiempo: $35 \\div 10 = 3.5$ s. Para la distancia se usa la media: a los 4 s va a 40 m/s, la media es 20 y baja $20 \\cdot 4 = 80$ m; a los 3 s va a 30, la media es 15 y baja $15 \\cdot 3 = 45$ m.', ['Para la velocidad, cuenta cuántos segundos de ganancia hacen falta.', 'Para la distancia, prueba un tiempo: halla la velocidad final, su media con cero y multiplícala por el tiempo.'], '3.5 s, 4 s y 3 s'],
    ['Lanzada desde el globo', 'Si ya sale con velocidad, a lo que gana cayendo se le suma la del lanzamiento.', 'movimiento-saco-globo', 'Desde un globo quieto lanzan la misma bola **hacia abajo a 15 m/s**. Sin aire, gana **10 m/s** cada segundo. Pon su velocidad a los **1, 2 y 3 s**.', { v0: 15, ts: [1, 2, 3], xm: 4, ym: 50, paso: 5 },
      'A la velocidad del lanzamiento se le suma lo que gana: $15 + 10 = 25$, $15 + 20 = 35$ y $15 + 30 = 45$ m/s. Soltada desde el reposo iría a 10, 20 y 30.', ['La bola no parte del reposo: arranca con la velocidad del lanzamiento.', 'Lo que gana en la caída es lo mismo que en el paso anterior; solo cambia desde dónde empieza.'], '25, 35 y 45 m/s']],
    'Fotos en 48 y 75 cm; cronómetro en 3.5, 4 y 3 s; la bola lanzada va a 25, 35 y 45 m/s.', 'Con aceleración constante la velocidad gana lo mismo cada segundo; la distancia sale de la velocidad media.');
}
