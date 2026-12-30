# La app habla como su portada (2026-12-28)

Pedido: «haz un análisis del diseño de la UI/UX de Zuka y quiero que lo mejores tanto en colores como en el diseño».
Se miraron 15 pantallas en celular y computador, en los dos temas. Pruebas: `tests/diseno-portada.test.js` y
`tests/marca-ui.test.js`.

## Diagnóstico

| # | Qué pasa | Por qué importa |
|---|---|---|
| 1 | La portada es azul profundo plano, azul sólido y lima; adentro la app es casi negra, con halos y botones arcoíris | Al entrar parece otro producto |
| 2 | El degradado está en botones, barras, platillos, pestañas y bordes | Si todo brilla, nada señala el siguiente paso; hecho y actual se ven casi iguales |
| 3 | El título más grande del Inicio es la fecha; «Continúa aprendiendo» queda bajo el pliegue | El estudiante entra a seguir y tiene que buscar dónde |
| 4 | Los días de la semana son manchas grises ovaladas | No se leen como un calendario |
| 5 | En claro, «Entrenar» y «Tu nivel» llevan letra oscura sobre azul; flechas desalineadas en los botones | Errores de contraste y de acabado |
| 6 | El aviso de instalar se encima al título de los mundos y la pesa translúcida tapa textos | Se pierde contenido |
| 7 | En computador la letra de apoyo mide 10 px reales por la escala de 0.8 | No se lee |
| 8 | El menú activo es verde en computador claro y azul en lo demás; el anillo de la meta es dorado en Perfil y cian en Inicio | La misma cosa cambia de color |

## Un color, un significado

| Color | Significa | Ficha |
|---|---|---|
| Azul `#0066ff`, letra blanca | Tocar: botón principal | `--btn`, `--btn-ink` |
| Lima `#78e600`, letra `#082344` | Tu siguiente paso: «Continuar», nivel y mundo actual | `--paso`, `--paso-ink` |
| Turquesa `#00c990` | Lo hecho: barras y niveles terminados | `--hecho` |
| Cian (azul en claro) | Enlaces, foco y lo elegido | `--brand` |
| Ámbar y rojo | Solo estados: racha, error | como antes |
| Degradado de la marca | Solo el logo, el viaje, la entrada y la evaluación | `--grad` |

Tema oscuro sobre azul profundo (`--bg #05162e`), no casi negro. Los juegos y la explicación usan las mismas superficies
(`js/games/kit.js`).

## Pantallas

- **Inicio.** Arriba un campo azul profundo con el saludo, la lección que sigue, su avance, «Continuar» en lima y el robot sobre
  una mancha lima, como la portada. Sin curso empezado, «Elige tu primer curso». Debajo, la franja del día: anillo de la meta, racha y
  la semana en círculos. Luego cursos, rutas y asesoría; instalar va al final.
- **Página del curso.** «Continuar» va antes de los mundos, con el mismo campo azul. El mundo actual lleva borde lima.
- **Niveles.** Hecho turquesa, actual lima, por hacer azul, cerrado gris; la evaluación conserva el degradado.
- **Computador.** Letra de apoyo de 15 px CSS (12 px reales) como mínimo.
