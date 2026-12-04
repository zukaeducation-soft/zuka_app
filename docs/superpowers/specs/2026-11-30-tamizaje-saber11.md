# Tamizaje inicial del Preicfes y resultados en escala Saber 11

Pedido del usuario (2026-11-30): una prueba rápida que diga cómo está cada estudiante y en qué nivel, visible para él, los gestores
y los docentes; al elegir un estudiante en el panel, un radar de competencias frente al colegio y al país; la escala vigente de
Saber 11 en el diagnóstico y los simulacros; y en las vistas de gestor y docente (según su componente) las gráficas de evolución,
niveles, comparativo por curso, horarios de uso, alertas y ranking.

## Escala (verificada el 2026-11-30)

- Cada prueba de **0 a 100**; **global de 0 a 500** = `5 · (3·(LC + MA + SC + CN) + IN) / 13`, redondeado (Acuerdo Icfes 0002 de
  2016; es la cuenta que ya hacía `simGlobal`).
- Niveles de desempeño, de los PDF oficiales del Icfes (2025): Lectura 0–35 / 36–50 / 51–65 / 66–100; Matemáticas 0–35 / 36–50 /
  51–70 / 71–100; Sociales y Ciencias 0–40 / 41–55 / 56–70 / 71–100.
- Inglés: la guía 2026 del Icfes da cuatro niveles **Pre A1, A1, A2, B1**. Los cortes usados (0–47, 48–57, 58–67, 68–100) son de
  fuentes **no oficiales**: no se pudieron leer en un documento del Icfes. Están en `SABER_CORTES`.
- Promedio nacional 2025 (calendario A, cifras Icfes citadas por la Secretaría de Educación de Bucaramanga; el global coincide con
  la nota «Doce años del examen Saber 11» del Icfes): global 261, Lectura 55, Matemáticas 53, Sociales 49, Ciencias 52, Inglés 53.
  Se cambia sin publicar la app: fila `saber11_nacional` en `ajustes` (JSON con las mismas claves).
- El puntaje de Zuka es el **porcentaje de aciertos**; el examen real usa un modelo estadístico. En pantalla se dice «estimado».

## Prueba diagnóstica (`icf-diag`, `js/diagnostico-icf.js`)

> **Reemplazada el 2026-12-03** por el diagnóstico de entrada (spec `2026-12-03-diagnostico-preicfes`): prueba adaptativa de 12
> preguntas por prueba, con ruta y plan. Sus puntajes siguen llegando a `S.simIcf['icf-diag']`, así que el panel no cambia.

- Cinco áreas de **8 preguntas A–D originales**, dos por nivel de dificultad, **12 minutos por área** (una hora; se puede hacer por
  partes). Usa el motor de los simulacros.
- **Un solo intento** por área (es la línea de partida); después solo se revisa.
- Sin candado de plan: es el tamizaje de entrada.
- Tarjeta arriba en el curso Preicfes y, mientras falte, en Inicio. Al completar: global, radar frente al país, nivel por área y por
  dónde empezar.
- «Reiniciar progreso» no borra resultados de diagnóstico ni de simulacros.

## Resultados que llegan al panel

- `S.simIcf` entra en `estado_app` (antes no se subía: el colegio no podía ver los simulacros del estudiante). Por área guarda
  `first` (primer intento), `last` y `best`. **El panel usa el primer intento** (repetir viendo las respuestas infla).
- Simulacros asignados por docentes: cuentan los entregados o vencidos de **10 preguntas o más**.
- Puntaje actual de un estudiante en un área = su resultado más reciente. Global = con las cinco áreas.
- Función `inst_saber` (migración `20261130000003_saber11.sql`): resultados visibles según rol (docente: sus grupos y componentes),
  promedios del colegio, minutos por día y hora (tabla nueva `uso_horas`, que se llena desde que se aplica la migración) y meta de
  puntaje de la institución. Sin la migración el portal sigue como antes.

## Panel (`instituciones/portal/saber.js`)

- Radar al abrir un estudiante: estudiante, colegio y país. El docente ve **solo sus componentes**: con menos de tres, barras.
- Resumen del gestor y vista de componente: evolución en simulacros (con meta y nacional), niveles por área, comparativo por curso,
  horarios de uso (día × hora), alertas tempranas y ranking con buscador (puntaje, horas, avance).
- Alertas: sin entrar o 7 días o más sin estudiar; global bajo 250 (gestor) o por debajo del nivel 3 del área (vista de componente).

## Límites conocidos

- Los puntajes del diagnóstico y de los simulacros del estudiante **los escribe su propio dispositivo** (`estado_app`): alguien con
  conocimientos podría alterarlos. Sirven para orientar, no para calificar. Calificar en el servidor queda pendiente.
- La app del estudiante usa el promedio nacional del código (`SABER_NACIONAL`); la fila de `ajustes` solo cambia el portal.
- El docente con varios componentes ve en el resumen un área a la vez (la del selector de niveles).
- Con otros cursos en el contrato y sin filtrar por curso, el resumen muestra las gráficas del Preicfes y además las generales.

## Fuera de alcance

Puntaje con modelo estadístico (Rasch), percentiles, y detalle por competencia dentro de cada prueba.
