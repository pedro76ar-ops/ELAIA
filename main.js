/* Elaia · interacción del sitio
   CONFIGURA AQUÍ a dónde se envían los formularios (Formspree, Google Apps Script, HubSpot, etc.).
   Si se deja vacío, los formularios solo muestran el mensaje de éxito (modo demostración). */
const FORM_ENDPOINT = '';

/* Archivo que se descarga para cada plantilla (súbelos a /descargas) */
const DOCS = {
  1: { nombre: 'Contrato individual por tiempo indeterminado', archivo: 'descargas/contrato-tiempo-indeterminado.docx' },
  2: { nombre: 'Contrato por tiempo u obra determinada', archivo: 'descargas/contrato-tiempo-obra-determinada.docx' },
  3: { nombre: 'Reglamento interior de trabajo · guía', archivo: 'descargas/reglamento-interior-guia.docx' },
  4: { nombre: 'Acta administrativa', archivo: 'descargas/acta-administrativa.docx' },
  5: { nombre: 'Política de prevención NOM-035', archivo: 'descargas/politica-nom-035.docx' },
  6: { nombre: 'Checklist para una visita de la STPS', archivo: 'descargas/checklist-visita-stps.pdf' }
};

async function enviar(tipo, form, extra) {
  const datos = Object.fromEntries(new FormData(form).entries());
  Object.assign(datos, { formulario: tipo, pagina: location.href, fecha: new Date().toISOString() }, extra || {});
  if (!FORM_ENDPOINT) { console.info('[Elaia] Modo demostración, datos capturados:', datos); return true; }
  try {
    const r = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(datos) });
    return r.ok;
  } catch (e) { return false; }
}

/* Pestañas de herramientas */
document.querySelectorAll('[data-tab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const t = btn.dataset.tab;
    document.querySelectorAll('[data-tab]').forEach((b) => { const on = b.dataset.tab === t; b.classList.toggle('tab-on', on); b.setAttribute('aria-selected', on); });
    document.querySelectorAll('[data-panel]').forEach((p) => { p.hidden = p.dataset.panel !== t; });
  });
});

/* Preguntas frecuentes */
document.querySelectorAll('[data-faq]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const i = btn.dataset.faq;
    document.querySelectorAll('[data-faq]').forEach((b) => {
      const open = b.dataset.faq === i && b.getAttribute('aria-expanded') !== 'true';
      b.setAttribute('aria-expanded', open);
      b.lastElementChild.textContent = open ? '−' : '+';
      document.getElementById('faq-a' + b.dataset.faq).hidden = !open;
    });
  });
});

/* Descargas con registro */
const modal = document.getElementById('dl-modal');
const dlName = document.getElementById('dl-name');
const dlWrap = document.getElementById('dl-form-wrap');
const dlOk = document.getElementById('dl-ok');
let docActual = null;
function abrirDescarga(i) {
  docActual = DOCS[i];
  dlName.textContent = docActual.nombre;
  dlWrap.hidden = false; dlOk.hidden = true;
  modal.hidden = false; document.body.style.overflow = 'hidden';
  setTimeout(() => document.getElementById('d-nom').focus(), 50);
}
function cerrarDescarga() { modal.hidden = true; document.body.style.overflow = ''; }
document.querySelectorAll('[data-doc]').forEach((b) => b.addEventListener('click', () => abrirDescarga(b.dataset.doc)));
document.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', cerrarDescarga));
modal.querySelector('.modal-bg').addEventListener('click', (e) => { if (e.target === e.currentTarget) cerrarDescarga(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) cerrarDescarga(); });
document.getElementById('form-descarga').addEventListener('submit', async (e) => {
  e.preventDefault();
  await enviar('descarga', e.target, { documento: docActual.nombre });
  dlWrap.hidden = true; dlOk.hidden = false;
  const a = document.createElement('a'); a.href = docActual.archivo; a.download = ''; document.body.appendChild(a); a.click(); a.remove();
  e.target.reset();
});

/* Boletín y contacto */
document.querySelectorAll('form[data-form="boletin"], form[data-form="contacto"]').forEach((f) => {
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const ok = await enviar(f.dataset.form, f);
    let m = f.querySelector('.msg-ok');
    if (!m) { m = document.createElement('p'); m.className = 'msg-ok'; m.setAttribute('role', 'status'); f.appendChild(m); }
    m.textContent = ok ? (f.dataset.form === 'boletin' ? 'Listo, ya estás suscrito a la Carta Elaia.' : 'Gracias. Un socio te escribe en menos de un día hábil.') : 'No pudimos enviar. Escríbenos a hola@elaia.com.mx';
    if (ok) f.reset();
  });
});

/* Calculadora de aguinaldo */
const ag = ['ag-sd', 'ag-dias', 'ag-trab'].map((id) => document.getElementById(id));
function calcular() {
  const [sd, dias, trab] = ag.map((el) => parseFloat(el.value) || 0);
  const total = sd * dias * Math.min(trab, 365) / 365;
  document.getElementById('ag-total').textContent = '$' + total.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
ag.forEach((el) => el.addEventListener('input', calcular));

/* Aparición al hacer scroll (navegadores sin animation-timeline) */
if (!CSS.supports('animation-timeline: view()') && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el) => { el.classList.add('reveal-js'); io.observe(el); });
}
