// Personaje de Zuka: el robot (pedido del 2026-12-01, spec 2026-12-01-robot-zuka; reemplaza al cerebro con antifaz del
// 2026-11-20). Sale donde la app le habla al estudiante (saludo del inicio, entrenador y barra del gimnasio, final de una
// lección o de un reto, sin vidas, recorrido, listas vacías, portada), nunca encima de un ejercicio.
// Una imagen por pose en brand/robot/<pose>.webp, con transparencia; las saca `python tools/robot.py <carpeta>` de las imágenes
// que entregó el usuario. Poses: 'think' (mano en la barbilla), 'cheer' (puños arriba), 'sad' (triste), 'hola' (saluda),
// 'gana' (con trofeo y libros), 'bien' (pulgar arriba), 'duda' (se rasca la cabeza) y 'abrazo' (brazos abiertos).
// La función conserva su nombre (mascotSVG) porque la usan muchas pantallas; ahora devuelve una <img> de adorno.
const MASCOT_POSES = ['think', 'cheer', 'sad', 'hola', 'gana', 'bien', 'duda', 'abrazo'];
// Ancho y alto de cada imagen: se escriben en la etiqueta para que el navegador reserve su sitio y nada salte al cargar.
const MASCOT_MEDIDAS = { think: [346, 560], cheer: [405, 560], sad: [309, 560], hola: [384, 560], gana: [483, 560], bien: [374, 560], duda: [370, 560], abrazo: [519, 560] };
function mascotSVG(pose = 'think', cls = '') {
  if (!MASCOT_POSES.includes(pose)) pose = 'think';
  const [w, h] = MASCOT_MEDIDAS[pose];
  return `<img class="mascot ${pose}${cls ? ` ${cls}` : ''}" src="brand/robot/${pose}.webp" alt="" width="${w}" height="${h}" decoding="async" draggable="false">`;
}
