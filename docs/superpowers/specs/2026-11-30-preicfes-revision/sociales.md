# Revisión pedagógica · Preicfes · Sociales y Ciudadanas

Leído: `sociales.json`, los diez `js/courses/preicfes-sc-*.js` (los textos completos de historia, mundo, geografía, economía y modelos;
constitución por muestras), `js/explora-icf-sc.js`, `-6.js`, `-8-pasos.js`, `js/explora-icf-sc-pasos.js` enteros, y las líneas «conecta» de
todos los `-pasos`. Supuesto: estudiantes de nivel muy bajo.

**Veredicto corto.** Los textos están bien escritos, son originales y casi siempre exactos (petición 15 días hábiles, tutela 10 días,
revocatoria después de un año, ocho debates en dos períodos, Ministerio Público, Rionegro 1863, bananeras 1928, voto femenino 1957, etc.).
El problema es de diseño: **el componente es Lectura Crítica con temas de sociales**. Todo se resuelve buscando en el texto, así que un
estudiante que no sabe qué es el Estado puede acertar sin aprenderlo, y el saber no queda.

## 1. Diagnóstico por mundo (orden actual)

- **icf-sc-constitucion.** Supone que el estudiante ya distingue norma, autoridad y Estado: el «Desde cero» lo despacha en una frase
  (territorio, gente y autoridades). Es bueno en lo que cubre: Estado social y de derecho, tres ramas, control y la escena «cada actor hace solo su parte».
  Le faltan la **organización electoral** (Registraduría y CNE: 0 menciones), las **altas cortes** por su nombre (Corte Suprema y Consejo de Estado: 0),
  los niveles nacional, departamental y municipal, y los **deberes** (art. 95: 0). En los «Tu turno» casi todo es tocar una opción entre A, B y C.
- **icf-sc-participacion.** Es el mundo mejor hecho: los mecanismos del art. 103, sus condiciones y las trampas «quién convoca» y «en el cabildo
  no se vota». El salto: participacion-2 vuelve a la lección del Estado sin conectarla con la 1. Reformar la Constitución (participacion-3) es exigente
  para un nivel bajo, pero está bien explicada.
- **icf-sc-perspectivas.** La idea de posición frente a interés es central en el examen y está bien llevada. Supone que el estudiante lee un texto
  de 6 párrafos con fluidez. Los casos son municipios inventados (San Pedro, El Cedro) y nunca conflictos nacionales reales, que es como suele
  preguntar el examen.
- **icf-sc-fuentes.** Fuente primaria y secundaria, propósito, ironía de una caricatura: sólido. Pero la caricatura se **describe con palabras**
  en una hoja, cuando la escena `dibujo` podría mostrarla. El tren de 1926 da por sabido el contexto de esa época, que se ve después
  (historia-3).
- **icf-sc-sistemico.** Detonante frente a causa de fondo, causa circular, «juntas no es por» y efectos no buscados: muy pertinente. Llega en
  el puesto 5, aunque historia y mundo usan ese mismo vocabulario.
- **icf-sc-historia.** Los textos son buenos y matizados (cambios y permanencias). El estudiante no sabe ubicar siglos: `linea-vida` solo tiene
  3 cajas gruesas («antes de 1800…») y nada enseña a pasar de un año a su siglo. Hay imprecisiones:
  - El plebiscito de 1957 no aprobó que los partidos «se turnarían» el poder: aprobó la paridad. La alternancia llegó con el Acto Legislativo 1 de 1959.
  - La esclavitud se abolió por la ley de 1851, pero la libertad corrió desde el 1 de enero de 1852.
  - El acuerdo con la Iglesia es el Concordato de 1887, no de 1886.
- **icf-sc-mundo.** Exacto (1776, 1789, Haití 1804, Sarajevo, Versalles, 1929, el muro 1961–1989, India 1947, Mandela 1994, Parks 1955).
  Está detrás de historia, aunque la Ilustración y las revoluciones son causa de la independencia, y la Guerra Fría y Cuba explican las
  guerrillas de los sesenta. Usa «liberalismo» y «socialismo» antes de que modelos-2 los defina.
- **icf-sc-geografia.** **No hay un solo mapa.** Las «seis regiones» son una frase, y los departamentos, los puntos cardinales y las coordenadas no
  aparecen. La consulta previa y el consejo comunitario se usan sin explicarlos: no hay nada sobre la diversidad étnica (art. 7, Ley 70). Lo mejor:
  la montaña con termómetros (6 °C por cada 1000 m) y el caso de Bahía Mangle.
- **icf-sc-economia.** Los textos son muy buenos (salario nominal y real, la tasa de desempleo que baja por dos razones, Gini, Alto Brisas). Pero
  la oferta y la demanda **no se grafican nunca**: todo es una hoja de texto. La inflación de Rosa pide a gritos una barra de canasta.
- **icf-sc-modelos.** modelos-1 (Estado, nación, gobierno, soberanía, poder, legitimidad, clase, etnia, cultura) es **el cimiento de todo el
  componente** y está de último. modelos-2 (liberal, bienestar, socialista, comunitario) es buen preámbulo para historia y mundo, no un cierre.

## 2. Problemas transversales

1. **Sociales convertido en lectura.** De los 216 ejercicios, todos son juegos de texto sobre un documento: `tacha-resumen` sale en 26 de las 27
   lecciones, `genero-o-cita` en 25, `balanza-tesis` en 20 y `dice-deduce` en 19. Ejemplo: «Pinta cada acción con la rama» se resuelve con el
   texto del puente a la vista. Nada pide recordar ni aplicar sin el texto.
2. **Una sola escena.** De 351 usos de escena, 323 son `hoja`. Solo hay 28 dibujos XLAB, todos en «Desde cero». Geografía va sin mapa, historia
   sin línea de tiempo real, economía sin gráfica y el Estado sin organigrama.
3. **Opción múltiple disfrazada en Explora.** Los `xpHaz('hoja', {modo:'toca', letras:['A','B','C']})` dominan los «Tu turno»: unos 150, frente
   a unos 20 `margen`. Eso es una pregunta A–D fuera de la zona de examen.
4. **Faltan las bases que el usuario nombró.**
   - Ninguna lección separa derecho, deber y favor; el art. 95 no aparece.
   - Ninguna enseña a leer siglos y décadas.
   - Ningún mapa de las regiones.
   - Falta la organización del Estado completa: Registraduría, CNE, Banco de la República como órgano autónomo, altas cortes, niveles territoriales.
   - Falta la diversidad étnica y cultural: Colombia pluriétnica, resguardos, comunidades negras, consulta previa.
5. **Orden que no prepara.**
   - Los conceptos básicos (modelos-1) están al final.
   - historia y mundo usan detonante y causa de fondo antes de, o lejos de, sistemico.
   - La geografía (mundo 8) conecta con fuentes-1 por un «mapa viejo», no por un saber.
6. **Textos largos para el nivel supuesto.** Cada lección carga un documento de 6 párrafos, de 450 a 650 palabras, y ocho juegos sobre él. Antes
   del texto no hay vocabulario: metrópoli, monopolio, estamento, soberanía y externalidad salen de golpe.
7. **Casos solo inventados.** Municipios de ficción en perspectivas, sistemico y modelos. El examen usa también hechos nacionales reales:
   paros, la consulta anticorrupción de 2018, la JEP, el acuerdo de 2016. Faltan anclas reales en los casos.
8. **Imprecisiones menores** que conviene corregir:
   - Plebiscito de 1957: «turnarían» debe decir «se repartirían por partes iguales».
   - «La esclavitud duró hasta 1851» debe decir «se abolió en 1851 (libertad desde 1852)».
   - El Concordato es de 1887.
   - La región Andina ocupa cerca del 30 % del territorio según varias fuentes, no «cerca de la cuarta parte»; mejor «cerca de un tercio».

## 3. Ruta de prerrequisitos propuesta

**Orden de mundos (ids):**

1. **icf-sc-bases** (nuevo)
2. **icf-sc-modelos**: conceptos y lógicas; define Estado, gobierno, legitimidad, liberalismo y socialismo antes de usarlos.
3. **icf-sc-constitucion**
4. **icf-sc-ciudadania** (nuevo)
5. **icf-sc-participacion**
6. **icf-sc-geografia**
7. **icf-sc-economia**
8. **icf-sc-mundo**: las revoluciones e ideas van antes de la independencia, y la Guerra Fría antes de las guerrillas.
9. **icf-sc-historia**
10. **icf-sc-perspectivas**
11. **icf-sc-fuentes**
12. **icf-sc-sistemico**

Por qué: primero el saber (pensamiento social) y luego las competencias de análisis, que trabajan sobre ese saber. Perspectivas, fuentes y
sistemico ya tienen cadenas internas bien hechas y no dependen del orden de los demás.

**Mundos nuevos de base**

- **icf-sc-bases · «Tiempo, mapa y Estado»**, para quien no ubica siglos ni regiones:
  1. *Leer el tiempo*: año, década y siglo (1810 → siglo XIX), a. C. y d. C., antes y después, y detonante frente a fondo en una línea.
  2. *Leer el mapa de Colombia*: puntos cardinales, las seis regiones, departamentos y capitales clave, altura y clima, y una escala sencilla.
  3. *Norma, autoridad y Estado*: qué es una norma, quién manda y por qué, y Estado ≠ gobierno ≠ país, con ejemplos del colegio
     (manual de convivencia → Constitución).
- **icf-sc-ciudadania · «Derechos, deberes y diversidad»**, para quien confunde derecho con deber:
  1. *Derecho, deber o favor*: art. 95, y quién tiene el deber frente a cada derecho (el Estado, el particular o yo).
  2. *El Estado completo*: ramas, órganos de control, organización electoral, autónomos (Banco de la República) y niveles nacional,
     departamental y municipal.
  3. *Un país diverso*: art. 7, pueblos indígenas, comunidades negras (Ley 70), resguardos, consejos comunitarios y consulta previa.

**Textos «conecta» que se romperían al reordenar**

| Lección | Texto que se rompe | Cambio sugerido |
|---|---|---|
| `icf-sc-modelos-1` (explora-icf-sc-10-pasos.js:21) | conecta `icf-sc-constitucion-1`, «En la primera lección viste que un Estado tiene autoridades…» | conectar con bases-3 |
| `icf-sc-constitucion-1` (explora-icf-sc-pasos.js:17) | conecta `null`; su «Desde cero» vuelve a definir el Estado | conectar con `icf-sc-modelos-1` y recortar ese «Desde cero» |
| `icf-sc-geografia-1` (explora-icf-sc-8-pasos.js:23) | conecta `icf-sc-fuentes-1`, «En la lección de fuentes viste un mapa viejo que dejaba una selva en blanco» | conectar con bases-2 |
| `icf-sc-mundo-1` (explora-icf-sc-7-pasos.js:35) | conecta `icf-sc-historia-1`, «En la lección de la independencia viste que llegaban ideas de libertad desde Europa» | conectar con `icf-sc-modelos-2` (liberalismo) o con bases-1 |
| `icf-sc-historia-1` (explora-icf-sc-6-pasos.js:28) | conecta `icf-sc-sistemico-1`, «En la lección de causas viste la diferencia entre detonante y causa de fondo» | conectar con `icf-sc-mundo-1` (Napoleón y las ideas) |
| `icf-sc-participacion-1` (explora-icf-sc-2-pasos.js:25) | conecta `icf-sc-constitucion-2`; se mantiene | conviene apuntar a ciudadania-1 (participar es derecho y deber) |

Los demás siguen valiendo: constitucion-2, participacion-2 y -3, perspectivas, fuentes, sistemico-2 y -3, historia-2 y -3, mundo-2 y -3,
geografia-2, economia y modelos-2.

## 4. Mejoras de diseño, color e interactividad (con el motor actual)

1. **Organigrama del Estado arrastrable**, con `XG.arrastra` o `XG.rotula` y escena `fichas`. Columnas fijas: legislativa, ejecutiva,
   judicial, control y electoral; filas: nación, departamento, municipio. Se reutiliza en constitucion, ciudadania y participacion: cada
   lección añade fichas (Concejo, Personería, Registraduría…) y el estudiante lo arma sin texto.
2. **Mapa de Colombia SVG** con las seis regiones en una escena propia (`js/explora-mapa.js`, como `explora-angulo.js`). Se pintan regiones
   (estilo `HOJA.pinta`) y se arrastra un punto de altura con `XG.perilla` mientras el termómetro baja en vivo. Sirve también para
   densidad (puntos por km²) y migración (flechas campo–ciudad).
3. **Línea del tiempo real y acumulativa** sobre `XG.recta`: eje de años con siglos sombreados y fichas que se arrastran a su año, no a 3 cajas.
   Que la misma línea crezca de mundo a historia, para ver juntas 1789 y 1810, o 1959 (Cuba) y los sesenta.
4. **Gráfica de oferta y demanda con perillas**, sobre la base de `XG.conPerillas` del mundo 1: la helada corre la oferta y el precio de
   equilibrio se mueve solo. Para la inflación, una canasta en barras: el salario nominal se queda quieto y el real se encoge.
5. **Colores semánticos fijos en todo el componente**, como tokens del tema (claro y oscuro):
   - un tono por cada rama y otro para control (los mismos en `pinta-tipos`, el organigrama y Explora);
   - las tres patas del desarrollo (económica, social, ambiental) siempre con los mismos tres tonos.
   Así el color mismo enseña la categoría.
6. **Cambiar los «Tu turno» de tocar A/B/C por construir.** Ordenar con `HOJA.ordena` la ruta petición → tutela, rotular al margen o arrastrar
   una ficha al organigrama. Las opciones A–D quedan solo en «Así lo pregunta el examen».
7. **Menos texto por ejercicio en los mundos de saber.** En constitucion, ciudadania, geografía, economía e historia, la mitad de los juegos
   deben ser de escena, sin documento: organigrama, mapa, línea, gráfica. `tacha-resumen` y `dice-deduce` quedan para perspectivas y fuentes.
   Ninguna lección debería repetir la misma pareja de juegos de las demás.
8. **Vocabulario antes del texto.** Un primer ejercicio `cambia-palabra` con 4 o 5 palabras clave (metrópoli, monopolio, soberanía,
   externalidad) y la caricatura de fuentes-3 dibujada con XLAB en vez de descrita. La voz de Explora puede leer el texto largo.
