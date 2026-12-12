/* Mi cuaderno de la asamblea 2026-2027 — PWA sin dependencias */
(() => {
'use strict';
const KEY = 'cuaderno-asamblea-2026-2027:v1';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------------- estado y guardado ---------------- */
let state = { f: {}, c: {}, e: {}, d: null };
try {
  const raw = localStorage.getItem(KEY);
  if (raw) { const p = JSON.parse(raw); state = { f: p.f || {}, c: p.c || {}, e: p.e || {}, d: p.d || null }; }
} catch (_) {}
let saveTimer = 0;
function save() {
  const s = $('#savedState'); s.classList.add('busy'); s.textContent = 'Guardando…';
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); s.textContent = 'Guardado'; }
    catch (_) { s.textContent = 'Sin espacio'; toast('No hay espacio para guardar. Prueba “Guardar copia” del menú.'); }
    s.classList.remove('busy');
  }, 250);
}
let toastTimer = 0;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => (t.hidden = true), 3200);
}

/* ---------------- piezas de interfaz ---------------- */
const TICK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.8" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ed = (key, def, tag = 'span', cls = '') =>
  `<${tag} data-e="${esc(key)}" data-def="${esc(def)}"${cls ? ` class="${cls}"` : ''}>${esc(state.e[key] ?? def)}</${tag}>`;
const chk = (id, label, big) =>
  `<button type="button" class="chk${big ? ' chk--lg' : ''}" role="checkbox" data-c="${id}" aria-checked="${!!state.c[id]}" aria-label="${esc(label)}">${TICK}</button>`;
const notes = (id, n, labels = 'Puntos que escuché:') =>
  `<p class="lbl">${esc(labels)}</p><ol class="notes" style="list-style:none">` +
  Array.from({ length: n }, (_, i) =>
    `<li><span class="n">${i + 1}</span><textarea class="line" rows="1" data-f="${id}-${i}" aria-label="Punto ${i + 1}" spellcheck="true" autocapitalize="sentences">${esc(state.f[`${id}-${i}`] || '')}</textarea></li>`
  ).join('') + '</ol>';
const line = (id, aria) =>
  `<input class="line line--one" type="text" data-f="${id}" aria-label="${esc(aria)}" value="${esc(state.f[id] || '')}" autocapitalize="sentences">`;

const row = (id, time, title, sub, meal) =>
  `<div class="row${meal ? ' row--meal' : ''}" data-row>${chk(id, title)}<span class="row__time">${ed(id + '-t', time)}</span>` +
  `<span class="row__title">${ed(id + '-n', title)}</span>${sub ? `<span class="row__sub">· ${ed(id + '-s', sub)}</span>` : ''}</div>`;
const refs = (id, arr) => arr.map((r, i) => `<span class="ref">${ed(`${id}-r${i}`, r)}</span>`).join(' ');
const pregunta = (id, q, rf) =>
  `<div class="q"><b>Pregunta:</b> <span class="q__text">${ed(id + '-q', q)}</span> ${refs(id, rf)}</div>`;
const head = (id, time, titleHtml, big) =>
  `<div class="card__head">${chk(id, 'Parte ' + time, true)}<span class="chip-time">${ed(id + '-t', time)}</span><h3 class="card__title">${titleHtml}</h3></div>`;
const talk = (id, time, title, q, rf, n, photo) =>
  `<section class="card" data-card>${head(id, time, ed(id + '-n', title))}` +
  (photo ? `<img class="card__photo" src="img/${photo}" alt="" loading="lazy" decoding="async">` : '') +
  (q ? pregunta(id, q, rf) : '') + notes(id, n) + '</section>';

const sheetWrap = (i, tag, tagCls, inner, extraFoot = '') =>
  `<article class="sheet" id="hoja${i + 1}" aria-label="Hoja ${i + 1} de 8">` +
  (i === 0 ? '' : `<div class="sheet__head"><span>${ed('hdr', 'Mi cuaderno de la asamblea')}</span><span class="tag ${tagCls}">${ed('tag' + i, tag)}</span></div>`) +
  inner + `<div class="sheet__foot"><span>Hoja ${i + 1} de 8</span>${extraFoot}</div></article>`;

/* ---------------- las 8 hojas ---------------- */
function buildSheets() {
  const out = [];
  // 1 · portada
  out.push(sheetWrap(0, '', '', `
    <img class="cover__img" src="img/portada.jpg" alt="Una familia llega sonriendo a la asamblea" decoding="async">
    <div class="cover__titlebox">
      <p class="cover__sub">${ed('cv-sub', 'Asamblea de circuito 2026-2027 · Mi cuaderno de la asamblea')}</p>
      <h1 class="cover__title">${ed('cv-title', 'Haz de Jehová tu mayor alegría')}</h1>
    </div>
    <div class="fieldrow"><label for="f-nombre">${ed('cv-l1', 'Mi nombre:')}</label><input id="f-nombre" type="text" data-f="nombre" value="${esc(state.f.nombre || '')}" autocomplete="name" autocapitalize="words"></div>
    <div class="fieldgrid">
      <div class="fieldrow"><label for="f-fecha">${ed('cv-l2', 'Fecha:')}</label><input id="f-fecha" type="text" data-f="fecha" value="${esc(state.f.fecha || '')}" inputmode="text"></div>
      <div class="fieldrow"><label for="f-lugar">${ed('cv-l3', 'Lugar:')}</label><input id="f-lugar" type="text" data-f="lugar" value="${esc(state.f.lugar || '')}" autocapitalize="words"></div>
    </div>
    <p class="theme"><b>${ed('cv-th1', 'Texto temático:')}</b> ${ed('cv-th2', 'busca en tu Biblia el')} <b>${ed('cv-th3', 'Salmo 37:4')}</b> ${ed('cv-th4', 'y léelo con tu familia antes de la asamblea.')}</p>
    <h2 class="how">${ed('cv-how', '¿Cómo uso mi cuaderno?')}</h2>
    <ol class="steps" style="list-style:none">
      <li><strong>1</strong>${ed('cv-s1', 'Sigue el programa y palomea cada parte')}</li>
      <li><strong>2</strong>${ed('cv-s2', 'Busca los textos en tu Biblia')}</li>
      <li><strong>3</strong>${ed('cv-s3', 'Escribe los puntos que escuches')}</li>
      <li><strong>4</strong>${ed('cv-s4', 'Contesta la pregunta de cada discurso')}</li>
    </ol>`));

  // 2
  out.push(sheetWrap(1, 'Mañana', 'tag--manana',
    row('r1', '9:40', 'Música') +
    row('r2', '9:50', 'Canción 7 y oración', '«Jehová es mi fuerza y mi salvación»') +
    talk('t1', '10:00', '«¿Cómo podemos hacer de Jehová nuestra mayor alegría?»', '¿Cómo podemos hacer de Jehová nuestra mayor alegría?', ['Sal. 37:4'], 4) +
    talk('t2', '10:15', '«Feliz aquel [...] al que se le perdona su pecado»', '¿Cómo podemos ser felices a pesar de nuestros errores?', ['Sal. 32:1, 2'], 4)));

  // 3
  out.push(sheetWrap(2, 'Mañana', 'tag--manana',
    talk('t3', '10:30', '«¡Dichosos los que viven en tu casa!»', '¿Por qué debería ser el servicio a Jehová lo más importante en tu vida?', ['Sal. 84:4, 10'], 4) +
    row('r3', '10:55', 'Canción 37 y anuncios', '«Serviré a Jehová con el corazón»') +
    talk('t4', '11:05', '«Feliz el que se refugia en Jehová»', '¿Cómo podemos ser felices a pesar de los problemas?', ['Sal. 34:8', 'Sal. 18:25'], 4)));

  // 4 · bautismo
  const dots = Array.from({ length: 20 }, (_, i) =>
    `<button type="button" class="dot" role="checkbox" data-d="${i}" aria-checked="${!!state.c['dot' + i]}" aria-label="Bautizado ${i + 1}"></button>`).join('');
  out.push(sheetWrap(3, 'Mañana', 'tag--manana',
    `<section class="card" data-card>${head('t5', '11:35', ed('t5-n', 'Discurso de bautismo: «Tu Padre, que mira en secreto, te lo pagará»'))}` +
    `<img class="card__photo" src="img/bautismo.jpg" alt="Un joven se bautiza" loading="lazy" decoding="async">` +
    `<div class="dots-wrap"><p class="lbl" style="color:var(--ink)">${ed('t5-dq', '¿Cuántos se bautizaron? Colorea uno por cada uno:')} <span class="count" id="dotCount"></span></p><div class="dots">${dots}</div></div>` +
    notes('t5', 4) + '</section>' +
    row('r4', '12:05', 'Canción 38', '«Jehová te cuidará»') +
    row('r5', 'Comida', 'Platiqué con mi familia lo que más me gustó de la mañana', '', true)));

  // 5
  out.push(sheetWrap(4, 'Tarde', 'tag--tarde',
    row('r6', '1:20', 'Música') +
    row('r7', '1:30', 'Canción 111', '«Los motivos de nuestro gozo»') +
    `<section class="card" data-card>${head('t6', '1:35', ed('t6-n', 'Experiencias'))}${notes('t6', 4, '¿Quiénes contaron su experiencia y qué aprendí?')}</section>` +
    `<section class="card" data-card>${head('t7', '1:45', ed('t7-a', 'Resumen de') + ' ' + ed('t7-b', 'La Atalaya', 'em'))}` +
    `<p class="lbl">${ed('t7-l', 'Título del artículo:')}</p>${line('t7-titulo', 'Título del artículo')}<div style="height:12px"></div>` +
    notes('t7', 4) + '</section>'));

  // 6 · serie de discursos
  const col = (cls, img, id, title, alt) =>
    `<div class="col ${cls}"><img src="img/${img}" alt="${alt}" loading="lazy" decoding="async">` +
    `<h4 class="col__title" style="margin-bottom:8px">${chk(id, title)}${ed(id + '-n', title)}</h4>${notes(id, 5)}</div>`;
  out.push(sheetWrap(5, 'Tarde', 'tag--tarde',
    `<section class="card" data-card>${head('t8', '2:15', ed('t8-n', 'Serie de discursos: «Tres claves para ser felices de verdad»'))}` +
    pregunta('t8', '¿Qué podemos hacer para no dejarnos engañar por la felicidad ficticia?', ['1 Tim. 6:7, 8', 'Prov. 18:24', 'Sal. 127:1, 2']) + '</section>' +
    `<div class="trio">` +
    col('col--g', 'vida-sencilla.jpg', 'c1', 'Una vida sencilla', 'Un joven camina por la ciudad') +
    col('col--y', 'buenos-amigos.jpg', 'c2', 'Los buenos amigos', 'Dos amigas caminan juntas') +
    col('col--b', 'familia-unida.jpg', 'c3', 'Una familia unida', 'Una familia lee junta') + '</div>'));

  // 7
  out.push(sheetWrap(6, 'Tarde', 'tag--tarde',
    row('r8', '3:00', 'Canción 88 y anuncios', '«Hazme conocer tus caminos»') +
    `<section class="card" data-card>${head('t9', '3:10', ed('t9-n', '«¡Feliz el pueblo que tiene por Dios a Jehová!»'))}` +
    `<img class="card__photo" src="img/pueblo-feliz.jpg" alt="Una familia atenta en la asamblea" loading="lazy" decoding="async">` +
    pregunta('t9', '¿Cómo les ayuda Jehová a sus siervos a ser felices de verdad?', ['Miq. 2:12', 'Sant. 3:17', '1 Ped. 5:8']) +
    notes('t9', 5) + '</section>' +
    row('r9', '3:55', 'Canción 161 y oración', '«Hacer tu voluntad»')));

  // 8 · dibujo y meta
  const colors = ['#1f3a6e', '#4a86d9', '#23764a', '#f2a900', '#d9534f', '#7a4fb5', '#6b4a2b'];
  out.push(sheetWrap(7, 'Al terminar', 'tag--fin',
    `<h2 class="h3">${ed('dr-t', 'Dibuja lo que más te gustó de la asamblea')}</h2>` +
    `<div class="draw"><div class="tools" role="toolbar" aria-label="Herramientas de dibujo">` +
    colors.map((c, i) => `<button type="button" class="tool swatch" data-color="${c}" style="background:${c}" aria-label="Color ${i + 1}" aria-pressed="${i === 0}"></button>`).join('') +
    `<button type="button" class="tool" data-tool="size" aria-label="Grosor">Grosor: medio</button>` +
    `<button type="button" class="tool" data-tool="eraser" aria-pressed="false">Borrador</button>` +
    `<button type="button" class="tool" data-tool="clear">Limpiar</button></div>` +
    `<canvas id="canvas" width="1200" height="900" aria-label="Espacio para dibujar"></canvas></div>` +
    `<section class="card goal" style="margin-top:16px"><h3 class="h3" style="margin:0">${ed('goal-t', 'Mi meta después de la asamblea')}</h3>` +
    `<p class="lbl">${ed('goal-l', 'Para que Jehová sea mi mayor alegría, voy a…')}</p>` +
    `<textarea class="line" rows="3" data-f="meta" aria-label="Mi meta" style="min-height:5.9em">${esc(state.f.meta || '')}</textarea></section>`,
    `<span>${ed('url', 'recursosteocraticos.com')}</span>`));
  return out.join('');
}

/* ---------------- render ---------------- */
function render() {
  $('#app').innerHTML = buildSheets();
  document.body.classList.contains('editing') && setEditable(true);
  initCanvas();
  updateProgress(); updateDots();
  requestAnimationFrame(fitAll);
}

function fit(t) {
  if (t.tagName !== 'TEXTAREA') return;
  t.style.height = 'auto';
  t.style.height = (t.scrollHeight + t.offsetHeight - t.clientHeight) + 'px';
}
const fitAll = () => $$('textarea.line').forEach(fit);

function updateProgress() {
  const all = $$('.chk'); const done = all.filter(b => b.getAttribute('aria-checked') === 'true').length;
  $('#progressText').textContent = `${done} de ${all.length} partes`;
  $('#progressBar').style.width = (all.length ? Math.round(done / all.length * 100) : 0) + '%';
  $$('[data-row]').forEach(r => r.classList.toggle('done', $('.chk', r).getAttribute('aria-checked') === 'true'));
}
function updateDots() {
  const n = $$('.dot').filter(d => d.getAttribute('aria-checked') === 'true').length;
  const el = $('#dotCount'); if (el) el.textContent = n ? `(${n})` : '';
}

/* ---------------- eventos ---------------- */
const app = $('#app');
app.addEventListener('click', e => {
  const b = e.target.closest('.chk,.dot');
  if (b) {
    const on = b.getAttribute('aria-checked') !== 'true';
    b.setAttribute('aria-checked', on);
    const id = b.dataset.c || 'dot' + b.dataset.d;
    on ? (state.c[id] = true) : delete state.c[id];
    updateProgress(); updateDots(); save();
  }
});
app.addEventListener('keydown', e => {
  if ((e.key === ' ' || e.key === 'Enter') && e.target.matches('.chk,.dot')) { e.preventDefault(); e.target.click(); }
  if (e.key === 'Enter' && e.target.matches('[data-e]')) { e.preventDefault(); e.target.blur(); }
});
app.addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.f) { t.value ? (state.f[t.dataset.f] = t.value) : delete state.f[t.dataset.f]; fit(t); save(); }
  else if (t.dataset.e) {
    const txt = t.textContent.replace(/\s+/g, ' ').trim();
    txt === t.dataset.def ? delete state.e[t.dataset.e] : (state.e[t.dataset.e] = txt); save();
  }
});
app.addEventListener('paste', e => {
  if (e.target.matches('[data-e]')) { e.preventDefault(); document.execCommand('insertText', false, (e.clipboardData.getData('text') || '').replace(/\s+/g, ' ')); }
});
let rz = 0;
addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(fitAll, 120); });
document.fonts && document.fonts.ready.then(fitAll);

/* ---------------- modo edición del programa ---------------- */
function setEditable(on) {
  document.body.classList.toggle('editing', on);
  $$('[data-e]').forEach(el => on ? el.setAttribute('contenteditable', 'plaintext-only') : el.removeAttribute('contenteditable'));
  if (on && $('[data-e]') && !$('[data-e]').isContentEditable) $$('[data-e]').forEach(el => el.setAttribute('contenteditable', 'true'));
  $('#editLabel').textContent = on ? 'Terminar de editar el programa' : 'Editar el programa';
}

/* ---------------- menú ---------------- */
const menu = $('#menu'), menuBtn = $('#menuBtn');
const closeMenu = () => { menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); };
menuBtn.addEventListener('click', e => { e.stopPropagation(); menu.hidden = !menu.hidden; menuBtn.setAttribute('aria-expanded', String(!menu.hidden)); });
document.addEventListener('click', e => { if (!menu.contains(e.target)) closeMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
menu.addEventListener('click', e => {
  const a = e.target.closest('button')?.dataset.act; if (!a) return; closeMenu();
  if (a === 'edit') { const on = !document.body.classList.contains('editing'); setEditable(on); toast(on ? 'Toca un texto con borde punteado para cambiarlo' : 'Cambios del programa guardados'); }
  if (a === 'print') setTimeout(() => print(), 100);
  if (a === 'export') exportData();
  if (a === 'import') $('#importFile').click();
  if (a === 'restoreText' && confirm('¿Restaurar todos los textos originales del programa? Tus notas no se borran.')) { state.e = {}; save(); render(); toast('Textos restaurados'); }
  if (a === 'reset' && confirm('¿Borrar TODAS tus notas, palomitas y el dibujo? Esto no se puede deshacer.')) {
    state.f = {}; state.c = {}; state.d = null; save(); render(); toast('Notas borradas');
  }
});
function exportData() {
  const blob = new Blob([JSON.stringify({ app: 'cuaderno-asamblea-2026-2027', version: 1, ...state })], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
  a.download = 'mi-cuaderno-asamblea.json'; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000); toast('Copia guardada en tus descargas');
}
$('#importFile').addEventListener('change', async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  try {
    const p = JSON.parse(await f.text());
    if (p.app !== 'cuaderno-asamblea-2026-2027') throw 0;
    state = { f: p.f || {}, c: p.c || {}, e: p.e || {}, d: p.d || null };
    save(); render(); toast('Copia cargada');
  } catch (_) { toast('Ese archivo no es una copia válida'); }
});

/* ---------------- dibujo ---------------- */
let color = '#1f3a6e', size = 1, eraser = false;
const SIZES = [['fino', 4], ['medio', 9], ['grueso', 20]];
function initCanvas() {
  const cv = $('#canvas'); if (!cv) return;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.lineCap = ctx.lineJoin = 'round';
  if (state.d) { const im = new Image(); im.onload = () => ctx.drawImage(im, 0, 0, cv.width, cv.height); im.src = state.d; }
  let drawing = false, last = null, st = 0;
  const pos = e => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * cv.width / r.width, y: (e.clientY - r.top) * cv.height / r.height }; };
  const stroke = (a, b, p) => {
    ctx.strokeStyle = eraser ? '#fff' : color; ctx.lineWidth = SIZES[size][1] * (eraser ? 2.2 : 1) * (p || 1);
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
  };
  cv.addEventListener('pointerdown', e => { drawing = true; cv.setPointerCapture(e.pointerId); last = pos(e); stroke(last, { x: last.x + .01, y: last.y + .01 }); e.preventDefault(); });
  cv.addEventListener('pointermove', e => {
    if (!drawing) return;
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    for (const ev of (evs.length ? evs : [e])) { const p = pos(ev); stroke(last, p, ev.pointerType === 'pen' && ev.pressure ? .5 + ev.pressure : 1); last = p; }
  });
  const end = () => { if (!drawing) return; drawing = false; clearTimeout(st); st = setTimeout(() => { state.d = cv.toDataURL('image/jpeg', .8); save(); }, 200); };
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => cv.addEventListener(n, end));
  $('.tools').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.color) { color = b.dataset.color; eraser = false; $$('.swatch').forEach(s => s.setAttribute('aria-pressed', s === b)); $('[data-tool=eraser]').setAttribute('aria-pressed', 'false'); }
    if (b.dataset.tool === 'size') { size = (size + 1) % 3; b.textContent = 'Grosor: ' + SIZES[size][0]; }
    if (b.dataset.tool === 'eraser') { eraser = !eraser; b.setAttribute('aria-pressed', eraser); }
    if (b.dataset.tool === 'clear' && confirm('¿Borrar todo el dibujo?')) { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height); state.d = null; save(); }
  });
}

/* ---------------- arranque ---------------- */
render();
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
})();
