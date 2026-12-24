// Devocional Teen 2027 — protótipo
{
const ANO = 2027, DIAS_JAN = 31;
const SEMANA = ['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
const NIVEIS = ['Semente','Broto','Raiz forte','Árvore','Fruto','Farol','Luz do mundo'];
const AVATARES = ['🦁','🦅','🐑','🕊️','🐟','⭐','🌱','🔥','🌈','⚡','🎧','⚽'];
const REACOES = [['🙏','orei por você'],['📖','amém'],['🔥','tô junto'],['💪','força'],['🕊️','paz']];
const CHAVE = 'devocionalTeen2027';
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// ---------- estado salvo no aparelho ----------
let est = { lidos:{}, desafios:{}, respostas:{}, xp:0, nome:'', avatar:'🦁', time:'leao', hora:'19:00', reagi:{}, posts:[], quiz:null,
  conta:null, logado:false, quizzes:{}, tema:'azul', modo:'avatar', foto:null };
const TEMAS = [
  ['azul','Azul elétrico',['#2f45ff','#c8ff3d','#ffb21f']],
  ['sol','Pôr do sol',['#ff5a36','#ffd23f','#ff8fb1']],
  ['mar','Oceano',['#0a9396','#9bf6ff','#ffb703']],
  ['galaxia','Galáxia',['#5b2ee6','#ff7ad9','#ffd166']]
];
try { Object.assign(est, JSON.parse(localStorage.getItem(CHAVE) || '{}')); } catch (e) {}
const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(est)); } catch (e) {} };

// ---------- conteúdo ----------
let dados = [];
const dataDo = i => new Date(ANO, 0, 1 + i);
const hojeIdx = () => { const h = new Date(); return h.getFullYear() === ANO && h.getMonth() === 0 ? h.getDate() - 1 : 0; };
let atual = hojeIdx();

// ---------- exemplos da turma (protótipo) ----------
const TURMA = [
  { av:'🌈', nome:'Bia', txt:'Quero deixar pra trás a preguiça de ler a Bíblia kkk. Esse ano vai!', r:{'🙏':4,'🔥':6} },
  { av:'⚽', nome:'Davi', txt:'Vou entregar pra Deus as brigas com meu irmão. Hoje já pedi desculpa.', r:{'💪':5,'📖':3} },
  { av:'🎧', nome:'Lulu', txt:'O medo da escola nova. Mas Deus vai comigo!', r:{'🙏':7,'🕊️':2} }
];
const BASE_TIMES = { leao: 23, aguia: 26 };
const BASE_META = 41;
const QUIZZES = [
  [ { p:'No dia 1, o devocional diz que a bondade de Deus chega novinha…', o:['Uma vez por ano','Toda manhã','Só quando a gente acerta'], c:1 },
    { p:'Segundo Josué 1:9, por que podemos ter coragem?', o:['Porque somos fortes','Porque nunca vai dar errado','Porque Deus está com a gente por onde formos'], c:2 },
    { p:'Em 1 Timóteo 4:12, Paulo diz que um jovem pode ser…', o:['Exemplo para os outros','Líder só quando crescer','Desprezado pela idade'], c:0 } ],
  [ { p:'Segundo Tiago 1:19, devemos ser rápidos para…', o:['Falar','Ouvir','Ficar com raiva'], c:1 },
    { p:'Em João 15:5, Jesus é a videira. E nós somos…', o:['Os ramos','As raízes','Os frutos'], c:0 },
    { p:'O que Paulo pede em Efésios 4:32?', o:['Que a gente esqueça tudo','Que a gente perdoe como Deus nos perdoou','Que a gente se afaste de quem erra'], c:1 } ],
  [ { p:'Em 1 Samuel 16:7, para onde Deus olha?', o:['Para a aparência','Para a altura','Para o coração'], c:2 },
    { p:'Lucas 2:52 diz que Jesus crescia em sabedoria, estatura e…', o:['Graça diante de Deus e das pessoas','Riqueza','Fama'], c:0 },
    { p:'Segundo Provérbios 4:23, o que devemos guardar acima de tudo?', o:['O celular','O coração','O dinheiro'], c:1 } ],
  [ { p:'Segundo Provérbios 15:1, o que acalma a raiva?', o:['Ficar em silêncio para sempre','Uma resposta calma','Responder mais alto'], c:1 },
    { p:'Qual destes NÃO está no fruto do Espírito (Gálatas 5:22-23)?', o:['Paciência','Domínio próprio','Popularidade'], c:2 },
    { p:'Segundo 1 Coríntios 10:13, junto com a tentação Deus dá…', o:['Uma saída','Um castigo','Um prêmio'], c:0 } ],
  [ { p:'Em Marcos 10, o que Jesus fez com as crianças?', o:['Mandou embora','Abraçou e abençoou','Pediu para esperarem'], c:1 },
    { p:'Segundo Romanos 8:38-39, o que pode nos separar do amor de Deus?', o:['Um erro grande','Um dia ruim','Nada'], c:2 },
    { p:'No Salmo 103, Davi diz para não esquecermos…', o:['As bênçãos de Deus','Os nossos erros','As regras'], c:0 } ]
];
const semanaDe = i => Math.min(4, Math.floor(i / 7));
const CODIGO_TURMA = 'IBMTEEN';

// ---------- utilidades ----------
function toast(msg) { const t = $('toast'); t.textContent = msg; t.hidden = false; clearTimeout(t._t); t._t = setTimeout(() => t.hidden = true, 2200); }
function confete() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const s = ['🔥','⭐','🎉','✨','🙌','💛'];
  for (let i = 0; i < 28; i++) {
    const e = document.createElement('span');
    e.className = 'confete'; e.textContent = s[i % s.length];
    e.style.left = Math.random() * 100 + 'vw';
    e.style.animationDelay = Math.random() * .5 + 's';
    document.body.appendChild(e); setTimeout(() => e.remove(), 2600);
  }
}
const totalLidos = () => Object.keys(est.lidos).length;
function sequencia() {
  let i = Math.max(atual, ...Object.keys(est.lidos).map(Number), 0), s = 0;
  if (!est.lidos[i]) i--;
  while (i >= 0 && est.lidos[i]) { s++; i--; }
  return s;
}
const nivel = () => Math.min(NIVEIS.length, Math.floor(est.xp / 40) + 1);

// ---------- topo ----------
function topo() {
  const n = nivel();
  ['avTopo','avGrande'].forEach(id => {
    const el = $(id);
    if (est.modo === 'foto' && est.foto) { el.innerHTML = ''; const im = new Image(); im.src = est.foto; im.alt = 'Sua foto'; el.appendChild(im); }
    else el.textContent = est.avatar;
  });
  $('contaInfo').textContent = est.conta ? `${est.conta.nomeCompleto} · ${est.conta.email} · Turma ${est.conta.codigo}` : '';
  $('nomeTopo').textContent = est.nome || 'Você';
  $('nomeEu').textContent = est.nome || 'Seu nome aqui';
  $('nivelNum').textContent = $('nivelNum2').textContent = n;
  $('nivelNome').textContent = $('nivelNome2').textContent = NIVEIS[n - 1];
  $('xp').textContent = $('xp2').textContent = est.xp;
  $('seq').textContent = sequencia();
  const resto = est.xp % 40;
  $('nivelBar').style.width = (n === NIVEIS.length ? 100 : resto / 40 * 100) + '%';
  $('faltam').textContent = n === NIVEIS.length ? 'Nível máximo!' : `Faltam ${40 - resto} ⭐ para o próximo nível`;
}

// ---------- HOJE ----------
function hoje() {
  const d = dataDo(atual), dv = dados[atual];
  $('semana').textContent = SEMANA[d.getDay()];
  $('dataTxt').textContent = `${d.getDate()} de janeiro`;
  $('ant').disabled = atual === 0;
  $('prox').disabled = atual === DIAS_JAN - 1;
  $('devo').hidden = !dv; $('vazio').hidden = !!dv;
  if (!dv) return;
  $('ref').textContent = dv.referencia;
  $('titulo').textContent = dv.titulo;
  $('reflexao').textContent = dv.reflexao;
  $('pergunta').textContent = dv.pergunta;
  $('desafio').textContent = dv.desafio;
  $('oracao').textContent = dv.oracao;
  $('resposta').value = est.respostas[atual] || '';
  $('pubMural').checked = false;
  $('chkDesafio').checked = !!est.desafios[atual];
  const f = $('btnFim'), lido = !!est.lidos[atual];
  f.classList.toggle('feito', lido);
  f.textContent = lido ? '✓ Devocional concluído' : 'Terminei! 🔥 +10 ⭐';
  pararVoz();
}
function irPara(i) { atual = Math.max(0, Math.min(DIAS_JAN - 1, i)); hoje(); topo(); trilha(); quiz(); scrollTo({ top: 0 }); }
$('ant').onclick = () => irPara(atual - 1);
$('prox').onclick = () => irPara(atual + 1);

let tResp;
$('resposta').addEventListener('input', e => {
  clearTimeout(tResp);
  tResp = setTimeout(() => { est.respostas[atual] = e.target.value; salvar(); }, 400);
});
$('chkDesafio').onchange = e => {
  if (e.target.checked) { est.desafios[atual] = true; est.xp += 5; toast('Desafio cumprido! +5 ⭐'); }
  else { delete est.desafios[atual]; est.xp = Math.max(0, est.xp - 5); }
  salvar(); topo();
};
$('btnFim').onclick = () => {
  if (est.lidos[atual]) return;
  est.lidos[atual] = true; est.xp += 10;
  const txt = $('resposta').value.trim();
  if (txt) { est.respostas[atual] = txt; }
  if (txt && $('pubMural').checked) {
    est.posts.push({ dia: atual, txt });
    toast('Enviado! Aparece no mural depois que o líder aprovar.');
  } else {
    toast(sequencia() > 1 ? `🔥 ${sequencia()} dias seguidos!` : 'Mandou bem! +10 ⭐');
  }
  salvar(); confete(); hoje(); topo(); trilha(); turma();
};

// ouvir (voz do próprio celular)
let falando = false;
function pararVoz() { try { speechSynthesis.cancel(); } catch (e) {} falando = false; $('btnOuvir').textContent = '🔊 Ouvir o devocional'; }
$('btnOuvir').onclick = () => {
  if (!('speechSynthesis' in window)) { toast('Seu navegador não lê em voz alta'); return; }
  if (falando) { pararVoz(); return; }
  const dv = dados[atual];
  const u = new SpeechSynthesisUtterance(`${dv.titulo}. ${dv.reflexao} Pensa aí: ${dv.pergunta} Desafio do dia: ${dv.desafio} Oração: ${dv.oracao}`);
  u.lang = 'pt-BR'; u.rate = 1; u.onend = pararVoz;
  try { speechSynthesis.speak(u); falando = true; $('btnOuvir').textContent = '⏹️ Parar'; } catch (e) { toast('Não foi possível ler em voz alta'); }
};

// ---------- TRILHA ----------
function trilha() {
  const marcos = [[1,'🌱','1º dia'],[7,'🔥','7 dias'],[15,'🛡️','15 dias'],[31,'👑','Janeiro']];
  const t = totalLidos();
  $('medalhas').innerHTML = marcos.map(([n, e, l]) => `<div class="med ${t >= n ? 'ganhou' : ''}"><div>${e}</div>${l}</div>`).join('');
  let h = '';
  for (let i = 0; i < DIAS_JAN; i++) {
    const cls = est.lidos[i] ? 'ok' : (i === atual ? 'atual' : '');
    const nome = dados[i] ? esc(dados[i].titulo) : 'em breve';
    h += `<div class="passo"><button class="bola ${cls}" data-i="${i}" aria-label="Dia ${i + 1}">${est.lidos[i] ? '✓' : i + 1}</button><span>${nome}</span></div>`;
  }
  $('trilha').innerHTML = h;
}
$('trilha').onclick = e => { const b = e.target.closest('[data-i]'); if (b) { mostrar('vHoje'); irPara(+b.dataset.i); } };

// ---------- TURMA ----------
function turma() {
  const meus = totalLidos();
  const pts = { leao: BASE_TIMES.leao + (est.time === 'leao' ? meus : 0), aguia: BASE_TIMES.aguia + (est.time === 'aguia' ? meus : 0) };
  const max = Math.max(pts.leao, pts.aguia, 1);
  $('times').innerHTML = [['leao','🦁 Leões','var(--sol)'],['aguia','🦅 Águias','var(--az)']].map(([k, n, c]) =>
    `<div class="time"><span>${n}${est.time === k ? ' <small style="color:var(--suave)">(você)</small>' : ''}</span><div class="barra"><i style="width:${pts[k] / max * 100}%;background:${c}"></i></div><span>${pts[k]}</span></div>`).join('');
  const meta = Math.min(100, BASE_META + meus);
  $('metaNum').textContent = meta; $('metaBar').style.width = meta + '%';

  // mural
  const meusPosts = est.posts.map(p => `<div class="post card" style="margin:10px 0;box-shadow:none;background:var(--bg)"><div class="avatar">${est.avatar}</div><div><b>${esc(est.nome || 'Você')}</b><span class="pend">aguardando o líder</span><p>${esc(p.txt)}</p></div></div>`).join('');
  const outros = TURMA.map((p, i) => {
    const r = REACOES.map(([e, l]) => {
      const on = est.reagi[i + e];
      const n = (p.r[e] || 0) + (on ? 1 : 0);
      return `<button class="${on ? 'on' : ''}" data-p="${i}" data-e="${e}" aria-label="${l}">${e} ${n || ''}</button>`;
    }).join('');
    return `<div class="post card" style="margin:10px 0;box-shadow:none;background:var(--bg)"><div class="avatar">${p.av}</div><div><b>${esc(p.nome)}</b><p>${esc(p.txt)}</p><div class="reacoes">${r}</div></div></div>`;
  }).join('');
  $('mural').innerHTML = `<div class="q">${esc(dados[0] ? dados[0].pergunta : '')}</div>` + meusPosts + outros;
  quiz();
}
$('mural').onclick = e => {
  const b = e.target.closest('[data-e]'); if (!b) return;
  const k = b.dataset.p + b.dataset.e;
  if (est.reagi[k]) delete est.reagi[k]; else est.reagi[k] = true;
  salvar(); turma();
};

let qPos = 0, qAcertos = 0;
function quiz() {
  const box = $('quiz'), sem = semanaDe(atual), QUIZ = QUIZZES[sem];
  if (est.quiz !== null && est.quizzes[0] === undefined) { est.quizzes[0] = est.quiz; est.quiz = null; }
  if (box.dataset.sem != sem) { box.dataset.sem = sem; qPos = 0; qAcertos = 0; }
  if (est.quizzes[sem] !== undefined) {
    box.innerHTML = `<div class="rot">🧠 QUIZ DA SEMANA</div><h3 style="font-size:24px">Semana ${sem + 1}: você acertou ${est.quizzes[sem]} de ${QUIZ.length}!</h3>
      <p class="amostra">Pódio do domingo (exemplo)</p>
      <div class="podio">
        <div>🎧 Lulu<div style="height:70px;background:#d9dce8">2º</div></div>
        <div>${esc(est.avatar)} ${esc(est.nome || 'Você')}<div style="height:100px;background:var(--sol)">1º</div></div>
        <div>⚽ Davi<div style="height:50px;background:#e9b98a">3º</div></div>
      </div>
      <button class="btn" id="qDeNovo" style="width:100%;margin-top:12px;background:var(--bg)">Refazer quiz</button>`;
    $('qDeNovo').onclick = () => { delete est.quizzes[sem]; qPos = 0; qAcertos = 0; salvar(); quiz(); };
    return;
  }
  const q = QUIZ[qPos];
  box.innerHTML = `<div class="rot">🧠 QUIZ DA SEMANA ${sem + 1} · ${qPos + 1}/${QUIZ.length}</div><b style="font-size:18px">${esc(q.p)}</b>` +
    q.o.map((o, i) => `<button class="op" data-o="${i}">${esc(o)}</button>`).join('');
  box.onclick = e => {
    const b = e.target.closest('[data-o]'); if (!b || box.dataset.trava) return;
    box.dataset.trava = 1;
    const ok = +b.dataset.o === q.c;
    if (ok) qAcertos++;
    b.classList.add(ok ? 'certa' : 'errada');
    box.querySelector(`[data-o="${q.c}"]`).classList.add('certa');
    setTimeout(() => {
      delete box.dataset.trava;
      qPos++;
      if (qPos >= QUIZ.length) {
        est.quizzes[sem] = qAcertos; est.xp += qAcertos * 5; salvar(); topo();
        if (qAcertos === QUIZ.length) confete();
        box.onclick = null;
      }
      quiz();
    }, 900);
  };
}

// ---------- EU ----------
function aplicarTema() {
  const r = document.documentElement;
  if (est.tema === 'azul') delete r.dataset.tema; else r.dataset.tema = est.tema;
  const t = TEMAS.find(x => x[0] === est.tema) || TEMAS[0];
  document.querySelector('meta[name=theme-color]').content = t[2][0];
}
function eu() {
  $('temas').innerHTML = TEMAS.map(([k, n, c]) => `<button class="${k === est.tema ? 'on' : ''}" data-tema="${k}"><i>${c.map(x => `<b style="background:${x}"></b>`).join('')}</i>${n}</button>`).join('');
  document.querySelectorAll('#segPerfil button').forEach(b => b.classList.toggle('on', b.dataset.m === est.modo));
  $('boxAvatar').hidden = est.modo !== 'avatar';
  $('boxFoto').hidden = est.modo !== 'foto';
  $('avs').innerHTML = AVATARES.map(a => `<button class="${a === est.avatar ? 'on' : ''}" data-a="${a}" aria-label="Avatar ${a}">${a}</button>`).join('');
  $('nome').value = est.nome;
  document.querySelectorAll('#segTime button').forEach(b => b.classList.toggle('on', b.dataset.t === est.time));
  $('hora').value = est.hora;
}
$('temas').onclick = e => { const b = e.target.closest('[data-tema]'); if (b) { est.tema = b.dataset.tema; salvar(); aplicarTema(); eu(); } };
$('segPerfil').onclick = e => {
  const b = e.target.closest('[data-m]'); if (!b) return;
  est.modo = b.dataset.m; salvar(); eu(); topo();
  if (est.modo === 'foto' && !est.foto) $('inFoto').click();
};
$('inFoto').onchange = e => {
  const f = e.target.files && e.target.files[0]; if (!f) return;
  const url = URL.createObjectURL(f), im = new Image();
  im.onload = () => {
    const c = document.createElement('canvas'), L = 256, m = Math.min(im.width, im.height);
    c.width = c.height = L;
    c.getContext('2d').drawImage(im, (im.width - m) / 2, (im.height - m) / 2, m, m, 0, 0, L, L);
    URL.revokeObjectURL(url);
    est.foto = c.toDataURL('image/jpeg', .85); est.modo = 'foto';
    salvar(); eu(); topo(); toast('Foto salva neste celular 📷');
  };
  im.onerror = () => toast('Não consegui abrir essa imagem');
  im.src = url; e.target.value = '';
};
$('avs').onclick = e => { const b = e.target.closest('[data-a]'); if (b) { est.avatar = b.dataset.a; salvar(); eu(); topo(); turma(); } };
$('nome').addEventListener('input', e => { est.nome = e.target.value.trim(); if (est.conta) est.conta.user = est.nome; salvar(); topo(); });
$('segTime').onclick = e => { const b = e.target.closest('[data-t]'); if (b) { est.time = b.dataset.t; salvar(); eu(); turma(); } };
$('btnIcs').onclick = () => {
  const [h, m] = ($('hora').value || '19:00').split(':');
  est.hora = `${h}:${m}`; salvar();
  const ics = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Devocional Teen//PT-BR','BEGIN:VEVENT',
    `UID:teen-${Date.now()}@devocional`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g,'').slice(0,15)}Z`,
    `DTSTART:${ANO}0101T${h}${m}00`,'DURATION:PT10M',`RRULE:FREQ=DAILY;UNTIL=${ANO}1231T235959`,
    'SUMMARY:🔥 Devocional Teen','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Bora manter a sequência!','TRIGGER:PT0M','END:VALARM',
    'END:VEVENT','END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  a.download = 'lembrete-devocional-teen.ics';
  document.body.appendChild(a); a.click(); a.remove();
};

// ---------- navegação ----------
function mostrar(v) {
  ['vHoje','vTrilha','vTurma','vEu'].forEach(id => $(id).hidden = id !== v);
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('on', b.dataset.v === v));
  scrollTo({ top: 0 });
}
document.querySelector('nav').onclick = e => { const b = e.target.closest('[data-v]'); if (b) mostrar(b.dataset.v); };

// deslizar para trocar de dia
let x0 = null, y0 = null;
$('vHoje').addEventListener('touchstart', e => { if (/TEXTAREA|INPUT/.test(e.target.tagName)) return; x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
$('vHoje').addEventListener('touchend', e => {
  if (x0 === null) return;
  const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
  if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) irPara(atual + (dx < 0 ? 1 : -1));
});

// ---------- cadastro / login (protótipo: só neste celular, senha não é guardada) ----------
function abaEntrada(criar) {
  $('abaCriar').classList.toggle('on', criar); $('abaEntrar').classList.toggle('on', !criar);
  $('fCriar').hidden = !criar; $('fEntrar').hidden = criar;
}
$('abaCriar').onclick = () => abaEntrada(true);
$('abaEntrar').onclick = () => abaEntrada(false);
document.querySelectorAll('[data-olho]').forEach(b => b.onclick = () => {
  const i = $(b.dataset.olho); i.type = i.type === 'password' ? 'text' : 'password';
  b.setAttribute('aria-label', i.type === 'password' ? 'Mostrar senha' : 'Esconder senha');
});
const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
function entrou() { est.logado = true; salvar(); $('vEntrar').hidden = true; topo(); eu(); turma(); scrollTo({ top: 0 }); }
$('fCriar').addEventListener('submit', e => {
  e.preventDefault();
  const nome = $('cNome').value.trim().replace(/\s+/g, ' '), email = $('cEmail').value.trim().toLowerCase(),
        user = $('cUser').value.trim(), senha = $('cSenha').value, cod = $('cCodigo').value.trim().toUpperCase();
  let erro = '';
  if (nome.split(' ').length < 2) erro = 'Digite seu nome completo (nome e sobrenome).';
  else if (!emailOk(email)) erro = 'Esse e-mail não parece certo.';
  else if (!/^[\p{L}0-9._]{3,20}$/u.test(user)) erro = 'Nome teen: de 3 a 20 letras, números, ponto ou _.';
  else if (senha.length < 6) erro = 'A senha precisa ter pelo menos 6 caracteres.';
  else if (cod.replace(/[\s-]/g, '') !== CODIGO_TURMA) erro = 'Código da turma inválido. Confira com o líder.';
  else if (!$('cAceite').checked) erro = 'Você precisa aceitar as regras da turma.';
  $('cErro').textContent = erro;
  if (erro) return;
  est.conta = { nomeCompleto: nome, email, user, codigo: CODIGO_TURMA };
  est.nome = user;
  $('cSenha').value = '';
  toast(`Bem-vindo(a), ${user}! 🎉`); confete(); entrou();
});
$('fEntrar').addEventListener('submit', e => {
  e.preventDefault();
  const u = $('eUser').value.trim().toLowerCase(), s = $('eSenha').value;
  let erro = '';
  if (!u || !s) erro = 'Preencha e-mail ou nome teen e a senha.';
  else if (!est.conta || (u !== est.conta.email && u !== est.conta.user.toLowerCase())) erro = 'Não achei essa conta neste celular. Crie uma conta primeiro.';
  $('eErro').textContent = erro;
  if (erro) return;
  $('eSenha').value = '';
  toast(`Que bom te ver, ${est.conta.user}! 🔥`); entrou();
});
$('btnEsqueci').onclick = () => { $('esqueciBox').hidden = !$('esqueciBox').hidden; };
$('btnRecuperar').onclick = () => {
  const v = $('rEmail').value.trim();
  $('rMsg').textContent = emailOk(v) ? 'Pronto! No app final, chegaria um link no seu e-mail para criar uma senha nova.' : 'Digite um e-mail válido.';
};
$('btnSair').onclick = () => { est.logado = false; salvar(); abaEntrada(false); $('vEntrar').hidden = false; };
aplicarTema();
$('vEntrar').hidden = !!(est.conta && est.logado);
if (est.conta && !est.logado) abaEntrada(false);

if ('serviceWorker' in navigator) { try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {} }

fetch('data/01.json').then(r => r.json()).catch(() => []).then(d => {
  dados = d || [];
  hoje(); topo(); trilha(); turma(); eu();
});
}
