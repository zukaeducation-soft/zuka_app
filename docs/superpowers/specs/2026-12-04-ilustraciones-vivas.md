# Ilustraciones con volumen y movimiento (2026-12-04)

Pedido del usuario: usar sus «Directivas para crear lecciones interactivas ilustradas» para mejorar las lecciones, con
ilustraciones **dinámicas, interactivas y muy profesionales**; después pidió usar además la skill `anatomy`
(github.com/wheresryan22/anatomy, MIT) para el oficio del dibujo y las de github.com/mattpocock/skills (MIT) para el
flujo de trabajo. Esta spec dice qué quedó hecho (una lección de muestra) y cómo se escribe lo siguiente.

## Estado

Hecho: kit `IL` y paso `vive` (`js/explora-ilustra.js`, estilos al final de `css/explora.css`, pruebas
`tests/ilustra.test.js`), mundo `empuje` y su estreno en los dos «Tu turno» de fuerzas de `icf-cn-movimiento-2`
(antes eran `simula` con el modelo `fuerzas`, que sigue existiendo). **Espera el visto bueno del usuario** antes de
pasar más lecciones.

## Qué se toma de las directivas

| Directiva | En Zuka |
|---|---|
| Predecir antes de ver; el error enseña | `predice` del paso (igual que `simula`) y la fase 1 de `2026-12-04-aprendizaje-activo` |
| Plano con volumen, luz arriba a la izquierda, rampa de tres tonos y tinta | familias `a` azul, `b` cian, `c` turquesa, `d` lima, `n` neutro: variables `--il-X1/2/3/t/x` en `.il` (oscuro y claro), solo de la gama de la marca; el JS no escribe ningún color |
| Sombra de contacto que se encoge al subir, brillos | `IL.sombra(x, y, w, altura)`, clase `il-bri` |
| Texto con halo; flechas con contorno y largo proporcional | `IL.txt` (`paint-order: stroke`), `IL.flecha` (de cero no se dibuja) |
| Suelo con regla en metros, escala fija | `IL.suelo(y, x0, ppm)`; cada mundo fija su `PPM` |
| Biblioteca de componentes | `IL.caja`, `pelota`, `rueda`, `cuerda`, `carro`, `pesa`, `flecha`, `suelo`, `particulas`, `iso` |
| Un solo bucle con dt ≤ 33 ms que se detiene solo | `IL.bucle(tick)` → `kick()`; `tick` devuelve si algo se mueve |
| Física de verdad, datos en vivo | el mundo integra el movimiento (`paso`) y los números de pantalla salen de ese mismo estado |
| Suavizado exponencial y resortes | `IL.suave` (k = 12), `IL.resorte` (k = 70, c = 16) |
| Estroboscopio y trayectoria fantasma | `marcas` cada 0,5 s; la corrida anterior queda punteada para comparar |
| Manipulación directa, zona de 44 px, pista «Arrastra» | asas `.il-asa` (círculo de toque de r = 24) sobre la punta de la flecha; la pista se va al primer uso |
| Accesibilidad y «reducir movimiento» | `role="slider"`, flechas del teclado, `aria-label` de la escena; sin animación se muestra el cuadro final |

No se adopta: entregar un HTML suelto por lección, three.js, respuestas escritas ni opción múltiple fuera de la zona de examen.

## Qué se toma de `anatomy`

Sus reglas de oficio, no su kit (es un generador isométrico para Node o React, con cientos de piezas por figura; la app
dibuja en vivo en el celular):

- **El objeto es la explicación**: un aparato que se reconoce, no cajas con rótulos. El bloque pasó a ser un carrito de
  laboratorio y **la masa se ve**: cada pesa es 1 kg.
- **Piezas pequeñas con oficio que pertenecen al mecanismo**: bisel, ranura, tornillos, ganchos donde nacen las fuerzas,
  ruedas que giran lo que avanza el carrito, regla que cuelga del borde de la pista.
- **Las líneas terminan en algo** (una flecha nace en un gancho). El color solo va donde significa algo (aquí, una
  familia por fuerza: derecha, izquierda y neta); el aparato es neutro. Dentro del dibujo solo van los valores y la
  pista «Arrastra», que se va al primer uso.
- **Movimiento calmado y verdadero**; lo que se lee sale del mismo modelo que mueve las piezas.
- **Revisar como crítico**: capturas a 375 px en claro y oscuro, y mirarlas ampliadas antes de dar por buena una escena.

Para una figura isométrica grande y estática (portada de un mundo, lámina de un libro) sí conviene su kit: se genera
con Node fuera de la app y se guarda el SVG. Pendiente; licencia MIT (conservar el aviso si se copia código).

## Flujo de trabajo (mattpocock/skills)

Se toma lo que no choca con `CLAUDE.md`: pruebas por la interfaz pública y con valores esperados de fuente
independiente (x = 18 m y v = 12 m/s salen de la cinemática, no de repetir el código), tajadas verticales, y revisión
en dos ejes con subagentes separados (**estándares** del repositorio y **spec**). No se toma «confirmar con el usuario
antes de cada prueba»: el usuario pidió no hacer preguntas.

## Escribir un mundo

```js
IL.mundos.nombre = {
  alto, dura,                       // alto del lienzo (ancho 340) y segundos que corre
  v, mandos, calc, lee, dice, voz,  // como un modelo de SIM
  asas: { F1: { en(v, vis) → [x, y], de(x, y, v) → valor } },   // lo que se arrastra sobre el dibujo
  ini(v) → estado, paso(estado, v, dt) → ¿sigue?, dib(estado, v, vis, { fantasma, polvo }) → SVG, humo?(…)
};
ilHaz('nombre', texto, { v, mueve, hasta, sol, predice }, idea)   // mismas opciones que simHaz
```

En `empuje` el carrito se toma sin masa (toda la masa son las pesas), la cámara sigue al carrito (corre la regla) y
las marcas se ponen en la posición exacta de cada medio segundo. Al cambiar un valor, las marcas de la corrida
anterior quedan punteadas. El asa se toma sin saltar al dedo y un asa puede decir su `lado` (−1 si crece hacia la
izquierda) para que las flechas del teclado la muevan hacia donde apuntan.

`vis` son los valores suavizados (lo que se dibuja); `v`, los reales (lo que se calcula y se lee). Un parámetro de
`mueve` sin asa sale como deslizador. Mundo nuevo = sus pruebas de física con valores calculados a mano.

## Lo que sigue (cuando el usuario lo apruebe)

1. Mundos `caida` (pelota con rebote y sombra), `plano` (rampa con roce), `polea` (cuerda y dos masas) y `choque`.
2. Pasar a `vive` los `simula` de Ciencias que hoy son estáticos: `energia`, `flota`, `gas`, `circuito`, `onda`.
3. Matemáticas: pendiente como rampa, proporción como balanza, función como máquina.
4. El robot `tests/robot-simula.js`, los libros dibujados y la voz aún no conocen el paso `vive`.
