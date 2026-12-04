// Medida por ejercicio (spec 2026-12-04-aprendizaje-activo, fase 0): qué pasa en cada ejercicio de una lección. Solo cuentas
// por lección y juego (a la primera, al segundo intento, fallado, dejado, con pista): nada de quién ni de qué respondió.
// Se junta en el equipo y sube sumado a la tabla `medida_ejercicios` (la lee el administrador en /admin#aprendizaje).
const MEDIDA_LLAVE = 'zuka-medida', MEDIDA_ID = /^[a-z0-9][a-z0-9-]{0,59}$/, MEDIDA_TOPE = 60;

// Pura: la ficha de un ejercicio visto, o null si los nombres no sirven.
function medidaFicha(leccion, juego, { fallos = 0, ok = false, pista = false, dejo = false } = {}) {
  if (!MEDIDA_ID.test(String(leccion || '')) || !MEDIDA_ID.test(String(juego || ''))) return null;
  const r = dejo ? 'dejado' : !ok ? 'fallado' : fallos ? 'segunda' : 'primera';
  return { l: leccion, j: juego, r, pista: pista ? 1 : 0 };
}

// Pura: suma una ficha a la tabla { 'lección|juego': [vistos, primera, segunda, fallados, pistas, dejados] } y devuelve otra tabla.
function medidaSuma(tabla, f) {
  if (!f) return tabla;
  const k = `${f.l}|${f.j}`, v = [...(tabla[k] || [0, 0, 0, 0, 0, 0])];
  v[0]++; v[{ primera: 1, segunda: 2, fallado: 3, dejado: 5 }[f.r]]++; v[4] += f.pista ? 1 : 0;
  return { ...tabla, [k]: v };
}

// Pura: la tabla como filas para la base.
function medidaFilas(tabla) {
  return Object.entries(tabla).map(([k, v]) => {
    const [leccion, juego] = k.split('|');
    return { leccion, juego, vistos: v[0], primera: v[1], segunda: v[2], fallados: v[3], pistas: v[4], dejados: v[5] };
  });
}

const medidaLee = () => { try { return JSON.parse(localStorage.getItem(MEDIDA_LLAVE)) || {}; } catch (e) { return {}; } };
const medidaGuarda = t => { try { Object.keys(t).length ? localStorage.setItem(MEDIDA_LLAVE, JSON.stringify(t)) : localStorage.removeItem(MEDIDA_LLAVE); } catch (e) { /* sin almacenamiento no se mide */ } };

// Anota lo que pasó en un ejercicio. No sube nada: eso lo hace medidaSube al terminar o dejar la lección.
function medidaAnota(leccion, juego, que) { medidaGuarda(medidaSuma(medidaLee(), medidaFicha(leccion, juego, que))); }

// Sube lo juntado y lo borra del equipo solo si la base lo recibió. En el computador de desarrollo no manda nada.
let medidaSubiendo = false;
function medidaSube() {
  if (medidaSubiendo || typeof location === 'undefined' || /^(localhost|127\.0\.0\.1)$|\.localhost$/.test(location.hostname)) return;
  let cuenta = null;
  try { cuenta = Cuenta; } catch (e) { return; }
  if (!cuenta || !cuenta.sb || !cuenta.user || cuenta.user.offline) return;
  const tabla = medidaLee(), filas = medidaFilas(tabla).slice(0, MEDIDA_TOPE);
  if (!filas.length) return;
  medidaSubiendo = true;
  Promise.resolve(cuenta.sb.rpc('medida_guardar', { p: filas })).then(r => {
    if (r && r.error) return;
    const queda = medidaLee();          // lo anotado mientras subía se conserva
    for (const f of filas) {
      const k = `${f.leccion}|${f.juego}`, a = queda[k], b = tabla[k];
      if (!a) continue;
      const resto = a.map((x, i) => x - b[i]);
      if (resto.some(x => x > 0)) queda[k] = resto.map(x => Math.max(0, x)); else delete queda[k];
    }
    medidaGuarda(queda);
  }).catch(() => {}).finally(() => { medidaSubiendo = false; });
}
