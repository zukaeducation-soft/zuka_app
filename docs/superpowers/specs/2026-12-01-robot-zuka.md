# El robot de Zuka, personaje de la app (2026-12-01)

Pedido: el usuario pasó 13 imágenes del robot (blanco, azul marino y lima, con el logo en el pecho) en varias emociones y
pidió ponerlo en la app, **quitar el cerebro** y que en el gimnasio esté el robot.

## Qué cambia

- **El personaje es el robot.** `js/mascota.js` ya no dibuja el cerebro con antifaz: `mascotSVG(pose, cls)` (conserva el
  nombre porque la usan muchas pantallas) devuelve una `<img>` de adorno con su tamaño. El logo de Zuka (el cerebro de un
  trazo) no cambia: es la marca, no el personaje.
- **Ocho poses**, una imagen por pose en `brand/robot/<pose>.webp` (560 px de alto, con transparencia, 36 a 64 KB):

| Pose | Qué hace | Dónde sale |
|---|---|---|
| `hola` | saluda con la mano | Inicio (anillo de la meta), recorrido de bienvenida |
| `think` | mano en la barbilla | entrenador del gimnasio, retos «pronto», carné del perfil |
| `cheer` | puños arriba | **bajo la barra del gimnasio**, reto superado, meta cumplida, portada |
| `gana` | con trofeo y libros | final de una lección |
| `sad` | triste | sin vidas |
| `duda` | se rasca la cabeza | listas vacías (Mis cursos, Tutorías) |
| `bien`, `abrazo` | pulgar arriba; brazos abiertos | disponibles, aún sin sitio |

- **Recorte**: `python -X utf8 tools/robot.py <carpeta>` quita el fondo negro de las originales (el negro y el gris sin color
  unidos al borde, más los huecos negros encerrados entre un brazo y el cuerpo; el azul marino del robot tiene color y se
  queda), recorta y exporta. Las originales no van al repositorio.
- **Estilos** (`css/marca-ui.css`): la imagen va en una caja cuadrada del ancho que tenía el dibujo anterior, así cabe en
  todos los sitios; en el anillo del Inicio sobresale un poco, y en el gimnasio y el carné va entera. Se mueve poco (saluda,
  flota, salta al ganar) y nada con «reducir movimiento». Se quitó el tinte por variables del cerebro.

## Pruebas

`tests/personaje.test.js` (reescrita): las ocho poses, que cada archivo existe, pesa poco y lleva transparencia, dónde sale
cada una (incluido el gimnasio) y que ya no queda el dibujo del cerebro.
