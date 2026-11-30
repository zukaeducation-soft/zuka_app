# Laboratorio «Muestras» (noveno) · plan

**Objetivo:** laboratorio de tamaño de muestra y sesgo en el mundo «Datos y Gráficas» del Preicfes. Cierra la tanda 2.

**Spec:** `docs/superpowers/specs/2026-11-30-laboratorios-virtuales-design.md`. Se escribe desde la spec, la lección «Muestras
y conclusiones» y estadística de manual, sin abrir código de PhET.

## Decisiones

- «¿Quiénes quieren un huerto en el colegio?»: 100 estudiantes en cuadrícula; en el colegio dice que sí el 40 %. Arriba, los
  del club de ciencias (36 de 50 dicen sí); abajo, los de las canchas (4 de 50). Se pregunta por sorteo en todo el colegio o
  solo en una zona, a 10, 25 o 50 personas. Contexto distinto de los ejemplos de la lección.
- Los resultados de cada tipo de encuesta salen de una lista fija (no al azar de verdad): así lo calificado no depende de la
  suerte. Toda encuesta del club queda por encima de toda encuesta por sorteo (tras la revisión: con 10 personas podía
  verse lo contrario). Las listas son plausibles y cualesquiera tres seguidas de 10 varían más que las de 50 (lo vigila una prueba). En la
  cuadrícula se encienden personas que suman justo ese resultado.
- La gráfica muestra el porcentaje de cada encuesta según las personas (o según dónde); las sesgadas, con puntos huecos.
- Se abre con el nivel «Muestras y conclusiones».

## Misiones

1. Concluir: 3 sorteos de 10 y 3 de 50. Las de 50 cambian menos entre sí.
2. Concluir: 2 sorteos y 2 en el club con la misma cantidad. El club da mucho más.
3. Concluir: club de 10, club de 50 y sorteo de 50. Con 50 en el club sigue muy por encima.
4. Armar: la encuesta más confiable (sorteo en todo el colegio, 50 personas).

## Interfaces

- `ENCUESTA = { TAMANOS, SITIOS, LISTAS, pct(e), personas(e), gente, grupo(ensayos, p), justa, cumple, solucion, texto,
  fallo, columnas, celdas, grafica, aparato }`; `LAB.juego('lab-muestras', …)`.
- Ensayo `{ m: 'todos' | 'club' | 'canchas', n: 10 | 25 | 50, k }` (`k`: puesto en la lista). `params`: `{ meta: 'tamano' |
  'sesgo' | 'grande' | 'mejor', usa: ['m', 'n'], ini, frase, ops, va }`.

## Tareas

1. Pruebas. Verlas fallar.
2. Modelo, aparato, datos, estilos, guía, `index.html`, `VERSION`, empaquetar, robot.
3. Navegador a 320–375 px y escritorio, dos temas, `?paquetes`, robot.
4. Revisión independiente, correcciones con prueba, subir a `main`.

## Qué revisar con cuidado

- Que los resultados fijos nunca contradigan la conclusión correcta, también si se borra el cuaderno a medias.
- Que las personas encendidas sumen el porcentaje y salgan de la zona preguntada.
- Que quepa a 320 px (cuadrícula, rótulos de zona, fichas y cuaderno).
- Que no se repitan ejemplos de la lección.
