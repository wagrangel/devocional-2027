// Devocional 2027 — app.js
{
const ANO = 2027;
const TOTAL = 365;
const MESES = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const SEMANA = ['Domingo','Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira','Sábado'];
const CHAVE = 'devocional2027';
const $ = id => document.getElementById(id);

// ---------- dados salvos no aparelho ----------
let est = { lidos: {}, notas: {}, hora: '07:00' };
try { Object.assign(est, JSON.parse(localStorage.getItem(CHAVE) || '{}')); } catch (e) {}
const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(est)); } catch (e) {} };

// ---------- datas ----------
const dataDo = i => new Date(ANO, 0, 1 + i);
const chave = i => { const d = dataDo(i); return `${ANO}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };
const idxDe = d => Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(ANO, 0, 1)) / 864e5);
function idxHoje() {
  const h = new Date();
  if (h.getFullYear() < ANO) return 0;
  if (h.getFullYear() > ANO) return TOTAL - 1;
  return idxDe(h);
}
const hojeNoAno = () => new Date().getFullYear() === ANO;

// ---------- conteúdo por mês (data/01.json ... data/12.json) ----------
const meses = {};
async function mes(m) {
  if (!(m in meses)) {
    meses[m] = fetch(`data/${String(m+1).padStart(2,'0')}.json`)
      .then(r => r.ok ? r.json() : null).catch(() => null);
  }
  return meses[m];
}
async function devo(i) {
  const d = dataDo(i);
  const lista = await mes(d.getMonth());
  return lista ? lista[d.getDate() - 1] || null : null;
}

// ---------- tela ----------
let atual = idxHoje();
let atualDevo = null;

function paragrafos(txt) {
  const div = document.createElement('div');
  txt.split(/\n+/).forEach(t => { const p = document.createElement('p'); p.textContent = t; div.appendChild(p); });
  return div.innerHTML;
}

async function mostrar(i) {
  atual = Math.max(0, Math.min(TOTAL - 1, i));
  const d = dataDo(atual);
  $('semana').textContent = SEMANA[d.getDay()];
  $('dataTxt').textContent = `${d.getDate()} de ${MESES[d.getMonth()]}`;
  $('ant').disabled = atual === 0;
  $('prox').disabled = atual === TOTAL - 1;
  $('btnHoje').hidden = atual === idxHoje();

  const pedido = atual;
  const dv = await devo(atual);
  if (pedido !== atual) return;
  atualDevo = dv;
  $('devo').hidden = !dv;
  $('vazio').hidden = !!dv;
  if (dv) {
    $('ref').textContent = dv.referencia;
    $('titulo').textContent = dv.titulo;
    $('reflexao').innerHTML = paragrafos(dv.reflexao);
    $('oracao').textContent = dv.oracao;
  }
  $('nota').value = est.notas[chave(atual)] || '';
  $('salvo').textContent = '';
  atualizarLido();
  window.scrollTo({ top: 0 });
}

function atualizarLido() {
  const lido = !!est.lidos[chave(atual)];
  const b = $('btnLido');
  b.classList.toggle('feito', lido);
  b.textContent = lido ? '✓ Lido' : 'Marcar como lido';
  b.disabled = !atualDevo;
  const z = $('btnZap');
  z.style.visibility = atualDevo ? 'visible' : 'hidden';
  if (atualDevo) {
    const d = dataDo(atual);
    const txt = `*Devocional ${d.getDate()} de ${MESES[d.getMonth()]}*\n*${atualDevo.titulo}* (${atualDevo.referencia}, NVI)\n\n${atualDevo.reflexao}\n\n_Oração:_ ${atualDevo.oracao}`;
    z.href = 'https://wa.me/?text=' + encodeURIComponent(txt);
  }
  // contadores
  const total = Object.keys(est.lidos).filter(k => est.lidos[k]).length;
  $('total').textContent = total;
  $('seq').textContent = sequencia();
  $('barra').style.width = (total / TOTAL * 100).toFixed(1) + '%';
}

function sequencia() {
  if (!hojeNoAno()) {
    // fora de 2027: maior sequência registrada
    let max = 0, s = 0;
    for (let i = 0; i < TOTAL; i++) { s = est.lidos[chave(i)] ? s + 1 : 0; max = Math.max(max, s); }
    return max;
  }
  let i = idxHoje();
  if (!est.lidos[chave(i)]) i--;            // hoje ainda não lido: conta até ontem
  let s = 0;
  while (i >= 0 && est.lidos[chave(i)]) { s++; i--; }
  return s;
}

// ---------- ações ----------
$('ant').onclick = () => mostrar(atual - 1);
$('prox').onclick = () => mostrar(atual + 1);
$('btnHoje').onclick = () => mostrar(idxHoje());
$('btnLido').onclick = () => {
  const k = chave(atual);
  if (est.lidos[k]) delete est.lidos[k]; else est.lidos[k] = true;
  salvar(); atualizarLido();
};

let timer;
$('nota').addEventListener('input', e => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    const k = chave(atual), v = e.target.value;
    if (v.trim()) est.notas[k] = v; else delete est.notas[k];
    salvar();
    $('salvo').textContent = 'Anotação salva neste aparelho';
  }, 500);
});

// deslizar para trocar de dia
let x0 = null, y0 = null;
$('conteudo').addEventListener('touchstart', e => { if (e.target.tagName === 'TEXTAREA') return; x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
$('conteudo').addEventListener('touchend', e => {
  if (x0 === null) return;
  const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
  x0 = null;
  if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) mostrar(atual + (dx < 0 ? 1 : -1));
});
document.addEventListener('keydown', e => {
  if (document.activeElement && /TEXTAREA|INPUT/.test(document.activeElement.tagName)) return;
  if (e.key === 'ArrowLeft') mostrar(atual - 1);
  if (e.key === 'ArrowRight') mostrar(atual + 1);
});

// ---------- calendário ----------
let mesCal = 0;
function desenharCal() {
  $('mesTxt').textContent = MESES[mesCal][0].toUpperCase() + MESES[mesCal].slice(1) + ' ' + ANO;
  $('mAnt').disabled = mesCal === 0;
  $('mProx').disabled = mesCal === 11;
  const primeiro = new Date(ANO, mesCal, 1);
  const dias = new Date(ANO, mesCal + 1, 0).getDate();
  const base = idxDe(primeiro), hj = hojeNoAno() ? idxHoje() : -1;
  let html = '<span></span>'.repeat(primeiro.getDay());
  for (let d = 1; d <= dias; d++) {
    const i = base + d - 1;
    const cls = [est.lidos[chave(i)] ? 'l' : '', i === atual ? 'a' : '', i === hj ? 'h' : ''].join(' ').trim();
    html += `<button data-i="${i}" class="${cls}" aria-label="${d} de ${MESES[mesCal]}">${d}</button>`;
  }
  $('grade').innerHTML = html;
}
$('btnCal').onclick = () => { mesCal = dataDo(atual).getMonth(); desenharCal(); $('dlgCal').showModal(); };
$('mAnt').onclick = () => { mesCal--; desenharCal(); };
$('mProx').onclick = () => { mesCal++; desenharCal(); };
$('grade').onclick = e => {
  const b = e.target.closest('button[data-i]');
  if (!b) return;
  $('dlgCal').close();
  mostrar(+b.dataset.i);
};
document.querySelectorAll('[data-fecha]').forEach(b => b.onclick = () => b.closest('dialog').close());
document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));

// ---------- lembrete (.ics para a agenda) ----------
$('btnCfg').onclick = () => { $('hora').value = est.hora; $('dlgCfg').showModal(); };
$('btnIcs').onclick = () => {
  const [h, m] = ($('hora').value || '07:00').split(':');
  est.hora = `${h}:${m}`; salvar();
  const ini = `${ANO}0101T${h}${m}00`;
  const ics = [
    'BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Devocional 2027//PT-BR','CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:devocional-2027-${Date.now()}@devocional`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g,'').slice(0,15)}Z`,
    `DTSTART:${ini}`, 'DURATION:PT10M',
    `RRULE:FREQ=DAILY;UNTIL=${ANO}1231T235959`,
    'SUMMARY:Devocional do dia',
    `DESCRIPTION:Abra o app Devocional 2027: ${location.href.split('#')[0]}`,
    'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Hora do devocional','TRIGGER:PT0M','END:VALARM',
    'END:VEVENT','END:VCALENDAR'
  ].join('\r\n');
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  const a = document.createElement('a');
  a.href = url; a.download = 'lembrete-devocional-2027.ics';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
};

// ---------- funciona offline (PWA) ----------
if ('serviceWorker' in navigator) {
  try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {}
}

mostrar(atual);
}
