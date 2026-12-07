// Simulacros de los parciales y de los quices de un curso que los trae en sí mismo (c.cortes y c.pruebas; hoy Álgebra Lineal,
// spec 2026-12-07-curso-algebra-lineal): una sección en la pantalla del curso, debajo de los mundos. Cada uno se presenta con el
// motor de las evaluaciones (startExam) sobre una unidad hecha a la medida: sus lecciones son las del corte.
function cursoPruebasHTML(c) {
  if (!c.cortes?.length || !c.pruebas?.length) return '';
  const llave = c.units.find(u => u.exam)?.exam.id, cerrado = typeof planMotivo === 'function' && llave && planMotivo(llave);
  const card = ({ n, lecciones }) => {
    const ps = c.pruebas.filter(P => P.n === n).sort((a, b) => (a.tipo === 'quiz' ? -1 : 1) - (b.tipo === 'quiz' ? -1 : 1));
    if (!ps.length) return '';
    return `<article class="simi-card"><header><b>Corte ${n}</b><span>${lecciones} lecciones</span></header>
      <div class="simi-pr">${ps.map(P => { const best = S.exams?.[P.id]?.best;
        return `<button type="button" data-curso-prueba="${P.id}"${cerrado ? ' data-lock="1"' : ''}><span>${esc(P.tipo === 'parcial' ? `Parcial ${n}` : `Quiz ${n}`)}</span><small>${cerrado ? ICON.lock : best != null ? `Mejor: ${best} %` : `${P.items.length} preguntas · ${P.minutes} min`}</small></button>`; }).join('')}</div></article>`;
  };
  return `<section class="simi" aria-label="Simulacros de parciales y quices"><h2 class="comp-title">Parciales y quices</h2><p class="simi-p">Simulacros con reloj de los cortes del semestre: preguntas nuevas, sin avisos hasta el final y un informe con lo que debes repasar.</p>
    ${c.cortes.map(card).join('')}</section>`;
}
function cursoPruebasBind(root, c) {
  root.querySelectorAll('[data-curso-prueba]').forEach(b => { b.onclick = () => {
    if (b.dataset.lock) return openBloqueo(c.units.find(u => u.exam)?.exam.id);
    const P = c.pruebas.find(x => x.id === b.dataset.cursoPrueba);
    if (P) startExam(c, { lessons: c.units.flatMap(u => u.lessons).filter(l => P.lessons.includes(l.id)), exam: P });
  }; });
}
