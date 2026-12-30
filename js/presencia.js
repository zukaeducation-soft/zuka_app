// Presencia (spec 2026-12-04-presencia-en-linea): quién está usando la app ahora. Con sesión, la app manda un latido a la
// tabla `presencia` (presencia_marca): «activo» si está a la vista y hay alguien, «pausa» si quedó quieta o en segundo
// plano, «fuera» al cerrar sesión. El administrador lo ve en /admin#enlinea, que también carga este archivo para decidir
// el estado con las mismas reglas. Va después de cuenta.js (usa su reloj de actividad).
const PRES_LATE = 45000, PRES_MIN = 5000;
// Un latido activo vale 100 s (dos latidos y algo de red); después, y con latidos de pausa, es pausa hasta los 3 min.
const PRES_LINEA = 100000, PRES_PAUSA = 180000;
const PRES_DONDE = /^[a-z0-9][a-z0-9:_-]{0,79}$/;
const PRES_LUGAR = { home: 'En el inicio', learn: 'En sus cursos', cursos: 'En sus cursos', practicar: 'Practicando', gym: 'En el gimnasio', clips: 'Viendo clips', profile: 'En su perfil',
  tienda: 'En la tienda', tutorias: 'En tutorías', portal: 'En el portal del colegio', prueba: 'En una evaluación o un reto' };

// Pura: lo que dice el latido.
function presenciaLatido({ visible, presente }) { return visible && presente ? 'activo' : 'pausa'; }

// Pura: 'linea' | 'pausa' | 'fuera' de una fila { estado, visto } vista a la hora `ahora` (ms, la del servidor).
function presenciaEstado(fila, ahora) {
  const t = fila && fila.visto ? Date.parse(fila.visto) : NaN;
  if (!Number.isFinite(t) || fila.estado === 'fuera') return 'fuera';
  const edad = ahora - t;
  if (fila.estado === 'activo' && edad <= PRES_LINEA) return 'linea';
  return edad <= PRES_PAUSA ? 'pausa' : 'fuera';
}

// Pura: cuántos hay en cada estado.
function presenciaCuenta(filas, ahora) {
  const c = { linea: 0, pausa: 0, fuera: 0 };
  for (const f of filas) c[presenciaEstado(f, ahora)]++;
  return c;
}

// Pura: si ya toca mandar otro latido (`ultimo` = { estado, donde, t } del anterior).
function presenciaToca(ultimo, nuevo, ahora) {
  if (!ultimo) return true;
  const dt = ahora - ultimo.t;
  if (nuevo.estado !== ultimo.estado) return true;
  if (nuevo.donde !== ultimo.donde) return dt >= PRES_MIN;
  return dt >= PRES_LATE;
}

// Puras: el lugar que se guarda (o '' si no sirve) y cómo lo lee el panel.
function presenciaDondeLimpia(d) { return PRES_DONDE.test(String(d || '')) ? String(d) : ''; }
function presenciaDondeTexto(d, titulo) {
  d = String(d || '');
  if (d.startsWith('leccion:')) { const t = titulo && titulo(d.slice(8)); return t ? `En la lección «${t}»` : 'En una lección'; }
  return PRES_LUGAR[d] || '';
}

// Dónde está el estudiante: la lección abierta, una evaluación o reto, o la pestaña.
function presenciaDonde() {
  try {
    if (document.body.classList.contains('in-lesson')) {
      const l = document.querySelector('.lesson[data-leccion]');
      return presenciaDondeLimpia(l ? `leccion:${l.dataset.leccion}` : 'prueba');
    }
    return presenciaDondeLimpia(tab);
  } catch (e) { return ''; }
}

let presUltimo = null;
function presenciaManda(estado, donde) {
  let c = null;
  try { c = Cuenta; } catch (e) { return; }
  if (!c || !c.sb || !c.user || c.user.offline) return;
  // En el computador de desarrollo no manda nada («?presencia» lo prueba).
  if (/^(localhost|127\.0\.0\.1)$|\.localhost$/.test(location.hostname) && !/[?&]presencia\b/.test(location.search)) return;
  presUltimo = { estado, donde, t: Date.now(), uid: c.user.id };
  Promise.resolve(c.sb.rpc('presencia_marca', { p_estado: estado, p_donde: donde })).then(() => {}, () => {});
}
function presenciaTick() {
  let uid = null, presente = false;
  try { uid = Cuenta.user && Cuenta.user.id; presente = usoHayAlguien(Date.now()); } catch (e) { return; }
  if (!uid) { presUltimo = null; return; }
  if (presUltimo && presUltimo.uid !== uid) presUltimo = null;   // entró otra cuenta
  const nuevo = { estado: presenciaLatido({ visible: !document.hidden, presente }), donde: presenciaDonde() };
  if (presenciaToca(presUltimo, nuevo, Date.now())) presenciaManda(nuevo.estado, nuevo.donde);
}
// Al cerrar sesión: sale de la lista de una vez, sin esperar a que el latido se enfríe.
function presenciaFuera() { if (presUltimo) presenciaManda('fuera', ''); presUltimo = null; }

if (typeof document !== 'undefined' && typeof Cuenta !== 'undefined') {
  setInterval(presenciaTick, 15000);
  setTimeout(presenciaTick, 4000);   // el primero, cuando la sesión ya cargó
  document.addEventListener('visibilitychange', presenciaTick);
}
