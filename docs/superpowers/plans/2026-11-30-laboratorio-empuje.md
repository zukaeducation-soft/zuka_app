# Laboratorio «Empujar y rozar» (cuarto) · plan

**Objetivo:** laboratorio de fuerza neta, roce y aceleración en el mundo «Movimiento y Fuerzas» del Preicfes.

**Spec:** `docs/superpowers/specs/2026-11-30-laboratorios-virtuales-design.md` (tanda 1: «Empujar y rozar»). Sigue a los planes
de los otros tres laboratorios. Se escribe desde la spec, la lección «Fuerzas y equilibrio» y física de manual, sin abrir código
de PhET.

## Decisiones

- Una caja empujada hacia adelante sobre un piso. Roce máximo = μ · masa · 10 (hielo 0.05, madera 0.2, arena 0.4): siempre un
  múltiplo de 10 N. Quieta, el roce iguala al empuje mientras no lo supere (neta cero); en marcha, vale el máximo. Se usa el mismo
  coeficiente quieto y en marcha (a este nivel no se distinguen).
- Empuje de 0 a 300 N de 10 en 10; cajas de 20, 40 y 60 kg; una caja en marcha empieza a 6 m/s. Cada ensayo dura 2 s.
- Se empuja con un toque quieto en «Empujar 2 s» y el ensayo se anota de una vez (como en el pistón); la animación solo muestra.
- La caja se queda en el centro y lo que corre es el piso. El roce y la velocidad final solo se ven al empujar.

## Misiones

1. Concluir: caja en marcha; un empuje menor que el roce, uno igual y uno mayor. Con el empuje igual al roce sigue igual.
2. Concluir: tres empujes que muevan la caja, con una fuerza neta el doble de otra. La aceleración se duplica (con la neta, no
   con el empuje). La caja es siempre la de 20 kg: con la de 60 el redondeo mostraba 0.17 y 0.33 (tras la revisión).
3. Concluir: las tres cajas con un empuje que mueva a las tres. Con más masa, menos aceleración.
4. Armar: 40 kg quieta en hielo; lograr 2 m/s² (100 N).

## Interfaces

- `EMPUJE = { PISOS, MASAS, FUERZAS, roceMax(e), roce(e), seMueve(e), acel(e), vel(e, t), grupo(ensayos, p), justa,
  cumple(e, p), solucion(p), texto(p), fallo(ensayos, p), columnas(p), celdas(ensayos, i, p), grafica(ensayos, p), aparato }`;
  `LAB.juego('lab-empuje', …)`.
- Ensayo `{ F, m, s, v0 }`. `params`: `{ meta: 'v' | 'F' | 'm' | 'acel', usa, ini, frase, ops, va }`; en `'acel'`, `{ a }`.

## Tareas

1. Pruebas. Verlas fallar.
2. Modelo, aparato, datos, estilos, guía, `index.html`, `VERSION`, empaquetar, robot.
3. Navegador a 320–375 px y escritorio, dos temas, `?paquetes`, robot.
4. Revisión independiente, correcciones con prueba, subir a `main`.

## Qué revisar con cuidado

- Que la física del roce no contradiga la lección (neta cero: no cambia el movimiento).
- Que desplazar la página sobre el botón no empuje, y que arrastrar la flecha no mueva la lección.
- Que ninguna conclusión pase con ensayos donde la caja no se movió.
- Que las flechas y rótulos no se salgan a 320 px con la fuerza máxima y el roce máximo.
