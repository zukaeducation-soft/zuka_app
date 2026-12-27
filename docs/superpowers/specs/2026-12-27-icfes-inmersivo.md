# Preicfes inmersivo: laboratorios y escenas en 3D dentro de la explicación

Pedido del 2026-12-27: «quiero que las clases del Icfes sean muy inmersivas e interactivas, con gráficas tanto en 2D como en 3D […]
animaciones y todo lo que consideres necesario para explicar bien un concepto dado y que el estudiante realmente aprenda». Llegó con
dos páginas de referencia (una sobre la parábola y otra sobre los choques entre moléculas). De ellas se toma la forma de enseñar, no
el aspecto, el código ni los textos: una escena grande, un mando que cambia algo real, la gráfica enlazada y una pregunta antes.

## Qué cambia

1. **Laboratorios inmersivos** (paso `inmersa`, `js/explora-inmersa.js`): escena 3D + gráfica 2D + mandos, las tres cosas unidas al
   mismo valor. Se mueve cualquiera y responden las otras. Primero se predice, luego se busca una meta y al final se explica por qué
   la predicción era o no cierta. Una predicción equivocada no impide seguir.
2. **Las 589 maquetas 3D vuelven** (paso `maqueta`, `js/explora-maqueta.js`): estaban hechas para la clase con tutor, que se retiró por
   parecer un chat. Ahora son pasos normales de Explora, sin conversación, justo después de la explicación con la que hacen pareja.
   No se escriben en `EXPLORA`: `xpMaquetas(id)` las mete al abrir la lección, solo si el equipo puede con 3D.
3. **Mejor acabado de TRES** (`js/tres.js`): luz de estudio con reflejos, vidrio, metal pulido.

Sigue la regla: **3D donde el espacio es la idea o donde se ve lo que no se ve a simple vista**; lo que es un dibujo va en plano
(`TRES.vistaDe`), y la relación entre dos cantidades va en la gráfica 2D.

## Los laboratorios (16 pasos, 14 mundos)

| Mundo | Lección | Qué se busca | Idea que se rompe |
|---|---|---|---|
| `gas` (tres modos) | `icf-cn-gases-1` | 3 atm; 18 L; media presión | menos espacio no son «menos choques» |
| `hielo` | `icf-cn-materia-1` | la mitad hecha vapor | hirviendo el termómetro no sube |
| `choque` | `icf-cn-reacciones-1` | que un oxígeno cambie de molécula | no todo choque reacciona |
| `limite` | `icf-cn-reacciones-2` | 8 de agua sin sobras | limita la receta, no el que tiene menos |
| `pista` | `icf-cn-energia-1` | la menor altura que pasa la loma | la bajada no crea energía |
| `ola` | `icf-cn-ondas-1` | λ = 6 m y T = 2 s | la ola no se lleva el corcho |
| `ohm` | `icf-cn-electrico-1` | doble voltaje y doble resistencia | la corriente queda igual |
| `tubo` | `icf-cn-movimiento-3` | que lleguen juntas | no cae primero lo pesado |
| `viaje` | `icf-cn-movimiento-1` | dibujar un viaje | horizontal es quieto; la gráfica no es la carretera |
| `tiro` | `icf-ma-curvas-1` | encestar con el vértice | qué son h y k |
| `arriba` | `icf-ma-curvas-1` | subir 20 m | la gráfica no es el camino |
| `caja` | `icf-ma-medida-3` | la caja que más guarda | ni la más alta ni la más ancha |
| `clavos` | `icf-ma-dispersion-1` | desviación 1 | cuatro veces más varianza es el doble de desviación |
| `relieve` | `icf-sc-geografia-1` | el valle del Magdalena | un valle entre montañas es caliente |

Datos: agua con calores 2.1, 334, 4.18 y 2 260 J/g; g = 10 m/s²; relieve con `brand/mapas/colombia-altura.webp` (alturas reales, alto
exagerado unas 45 veces) y temperatura 28 − 6 °C por km. La barrera de `choque` va de 0 a 10: es un dibujo, no una medida. En `tubo`
el freno del aire es proporcional a la rapidez (modelo sencillo) y se ve a menos de la mitad de la rapidez.

## Cómo se escribe uno

`INM.mundos[n] = { titulo, v, mandos, calc, lee, dice, datos, aspecto, camara, dura?, monta, cambia?, cuadro, grafs }` y
`inmSuma('<lección>', { 'Capítulo': [inmHaz('<mundo>', texto, { v, mueve, predice, hasta, sol }, idea)] })`.
- `calc(v)` es la física, pura. `cuadro` solo dibuja lo que dice `calc`; los adornos nunca cambian el resultado.
- `aspecto` = ancho entre alto de lo que debe verse; la cámara se aleja hasta que quepa.
- Con `dura`, la escena corre una vez al soltar el mando; sin ella, no para.
- Las piezas van con la gama por nombre (`a b c d n gris blanco oro`). El capítulo no puede ser el último de la lección.
- Una lección con maqueta cuenta sus actos sin los laboratorios (`xpMaquetas`).

## Sin 3D

Sin WebGL, con «reducir movimiento» o si three.js no baja en 9 s: el laboratorio queda con su gráfica y sus mandos (`.sin3d`) y se
puede resolver igual; la maqueta se abre con su idea escrita. three.js (773 KB) solo se baja al llegar a una escena y queda guardado.

## Peso

Todo va en los paquetes del Preicfes (unos 2 MB más, 0.6 comprimidos). El arranque no cambia y los demás cursos no los usan (el
service worker sí los guarda al instalar, como todos los paquetes de juegos, para abrir sin conexión): en
`tools/empaquetar.js` se dice a mano de qué dependen estos archivos.

## Pruebas

`tests/inmersa.test.js` (metas alcanzables y no logradas de entrada, gráficas dentro de sus ejes, física, orden de las maquetas) y
`tests/robot-inmersa.js` en la página: `__inm.todos({ ancho: 320 })`, `__inm.maquetas('icf-')`, `__inm.hoja()`.

## Sigue

Laboratorios en los mundos que no tienen (célula, herencia, ecosistemas, átomo, proporciones, probabilidad, sólidos).
