/* PMAL — painel "Hoje" no estilo dashboard (dez/2026) + tema preto militar.
   Mesma organização do painel do Recenseador: saudação com mascote, progresso, sequência,
   cronograma da semana, acesso rápido, desempenho e matérias. Usa os dados e as ações
   que já existem (data-ui-task / data-ui-route); não mexe no motor de estudo. */
(function () {
  'use strict';
  if (window.__pmalDash) return;
  window.__pmalDash = true;
  const NOME = 'Istanley';
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Mascote original: caveira tática com boina (não é brasão de nenhuma unidade).
  const SKULL_T = '<svg viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="__ID__" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#4a5228"/><stop offset="1" stop-color="#2e3318"/></linearGradient></defs>' +
    '<path d="M22 44c0-22 17-36 38-36s38 14 38 36v14c0 7-3 12-8 15l-2 13c-1 6-6 10-12 10H44c-6 0-11-4-12-10l-2-13c-5-3-8-8-8-15z" fill="#e9e6da" stroke="#0b0b0a" stroke-width="3"/>' +
    '<path d="M16 40c4-20 22-32 46-31 20 1 36 10 42 26-14-6-30-9-48-8-15 1-28 5-40 13z" fill="url(#__ID__)" stroke="#0b0b0a" stroke-width="3"/>' +
    '<circle cx="88" cy="24" r="6" fill="#c2b07a" stroke="#0b0b0a" stroke-width="2"/>' +
    '<path d="M34 56c0-7 5-11 12-11s12 4 12 10c0 7-6 11-12 11s-12-3-12-10zM62 55c0-6 5-10 12-10s12 4 12 11c0 7-6 10-12 10s-12-4-12-11z" fill="#0b0b0a"/>' +
    '<circle cx="47" cy="56" r="3" fill="#c2b07a"/><circle cx="73" cy="56" r="3" fill="#c2b07a"/>' +
    '<path d="M60 68l-5 9h10z" fill="#0b0b0a"/>' +
    '<path d="M42 84h36v10c0 3-2 5-5 5H47c-3 0-5-2-5-5z" fill="#d8d4c4" stroke="#0b0b0a" stroke-width="2.5"/>' +
    '<path d="M51 84v15M60 84v15M69 84v15" stroke="#0b0b0a" stroke-width="2.5"/>' +
    '<path d="M82 64l9 7M85 61l8 5" stroke="#0b0b0a" stroke-width="2" stroke-linecap="round"/></svg>';
  const skull = id => SKULL_T.split('__ID__').join(id);

  const css = `
  :root{--navy:#090909;--smoke:#0b0b0a;--bg:#0b0b0a;--wh:#141412;--card:#141412;--cardb:#1b1b17;--con:#2a2a23;--bd:#2a2a23;
    --ink:#eeede6;--mut:#a7a597;--brand:#c2b07a;--lb:#c2b07a;--blue:#4b5320;--ui-soft:#262719;--ui-onaccent:#14140c;--gold:#c2b07a}
  body.ui-ready{background:#0b0b0a}
  body.ui-ready #v-home > .ui-page-head, body.ui-ready #v-home > .ui-today-grid, body.ui-ready #v-home > .master-banner{display:none!important}
  .dz{display:grid;gap:14px;grid-template-columns:minmax(0,1fr)}.dz>*{min-width:0}
  .dz-hello{display:flex;align-items:center;gap:14px;padding:4px 2px 2px}
  .dz-hello svg{width:74px;height:74px;flex-shrink:0;filter:drop-shadow(0 4px 10px rgba(0,0,0,.6))}
  .dz-hello h1{margin:0;font-size:24px;line-height:1.15}
  .dz-hello p{margin:3px 0 0;color:var(--mut);font-size:13.5px;line-height:1.4}
  .dz-card{background:var(--card);border:1px solid var(--bd);border-radius:16px;padding:16px}
  .dz-h{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:0 0 12px}
  .dz-h h2{margin:0;font-size:16px;display:flex;align-items:center;gap:8px}
  .dz-h a,.dz-h button.dz-link{color:var(--brand);font-weight:700;font-size:13px;background:none;border:0;cursor:pointer;padding:0;text-decoration:none}
  .dz-prog .big{font-size:44px;font-weight:900;line-height:1}.dz-prog .big small{font-size:20px}
  .dz-bar{height:10px;border-radius:99px;background:#24241d;overflow:hidden;margin:12px 0 8px}.dz-bar i{display:block;height:100%;background:linear-gradient(90deg,#4b5320,#c2b07a);border-radius:99px}
  .dz-mut{color:var(--mut);font-size:12.5px}
  .dz-streak{background:linear-gradient(135deg,#3b4219,#6b6a2c 55%,#a08c4a);border:0;color:#f4f1e4;display:flex;gap:14px;align-items:center}
  .dz-streak .fire{font-size:40px}.dz-streak b{display:block;font-size:13px;opacity:.9}.dz-streak strong{display:block;font-size:34px;line-height:1.05}.dz-streak span{font-size:13px;opacity:.9}
  .dz-week{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-bottom:12px}
  .dz-day{background:#1b1b17;border:1px solid var(--bd);border-radius:12px;text-align:center;padding:7px 2px;font-size:11.5px;line-height:1.3}
  .dz-day b{display:block;font-size:12px}.dz-day i{display:block;width:16px;height:16px;margin:5px auto 0;border-radius:50%;border:2px solid #5d5c4e;font-style:normal;font-size:10px;line-height:12px}
  .dz-day.ok i{background:#22c55e;border-color:#22c55e;color:#06210f}
  .dz-day.today{background:#c2b07a;color:#14140c;border-color:#c2b07a}.dz-day.today i{border-color:#14140c}
  .dz-tasks{list-style:none;margin:0;padding:0}
  .dz-task{display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid var(--bd)}.dz-task:first-child{border-top:0}
  .dz-task .st{width:22px;height:22px;border-radius:50%;border:2px solid #c2b07a;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:12px;color:#14140c}
  .dz-task.done .st{background:#22c55e;border-color:#22c55e}.dz-task.done strong{text-decoration:line-through;opacity:.6}
  .dz-task .tx{flex:1;min-width:0}.dz-task strong{display:block;font-size:14px;line-height:1.3}.dz-task small{display:block;color:var(--mut);font-size:12px;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .dz-task .min{font-size:11.5px;color:var(--mut);background:#22221b;border-radius:99px;padding:3px 8px;white-space:nowrap}
  .dz-task .go{width:38px;height:38px;border-radius:10px;border:0;background:#c2b07a;color:#14140c;font-weight:900;cursor:pointer;flex-shrink:0}
  .dz-quick{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .dz-q{border:0;border-radius:14px;padding:16px 10px;min-height:92px;color:#f4f1e4;font-weight:800;font-size:14px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;text-align:center}
  .dz-q .ic{font-size:24px}
  .dz-q.q1{background:#4b5320}.dz-q.q2{background:#7a2e2e}.dz-q.q3{background:#5b4a2a}.dz-q.q4{background:#2f3a3f}
  .dz-rings{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center}
  .dz-ring{width:76px;height:76px;margin:0 auto 6px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:16px}
  .dz-ring span{width:60px;height:60px;border-radius:50%;background:var(--card);display:flex;align-items:center;justify-content:center}
  .dz-rings small{font-size:12px;color:var(--mut);line-height:1.3;display:block}
  .dz-mat{margin:10px 0}.dz-mat div{display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px}.dz-mat .dz-bar{margin:0;height:8px}
  .dz-motto{display:flex;align-items:center;gap:12px;background:#11110f;border:1px dashed #3a3a2f}
  .dz-motto svg{width:54px;height:54px;flex-shrink:0}.dz-motto b{font-size:15px;line-height:1.35}
  @media(min-width:900px){.dz{grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);align-items:start}.dz-hello,.dz-full{grid-column:1/-1}}
  `;
  function style() { if (!document.getElementById('pmal-dash-css')) { const s = document.createElement('style'); s.id = 'pmal-dash-css'; s.textContent = css; document.head.appendChild(s); } }

  const keyOf = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  function daysLeft() {
    const ex = (window.S && S.plan && S.plan.examDate) || '2027-01-17';
    const a = new Date(ex + 'T12:00:00'), b = new Date(); b.setHours(12, 0, 0, 0);
    return Math.round((a - b) / 86400000);
  }
  function lawHistory() { try { return JSON.parse(localStorage.getItem('pmal_lei_seca_historico_v1') || '{}') || {}; } catch (e) { return {}; } }
  function ring(pct, color, label, value) {
    const p = Math.max(0, Math.min(100, pct || 0));
    return '<div><div class="dz-ring" style="background:conic-gradient(' + color + ' ' + p + '%,#24241d 0)"><span>' + esc(value) + '</span></div><small>' + label + '</small></div>';
  }
  function data() {
    let td = { tasks: [] }; try { td = window.PmalInterface.taskData(); } catch (e) {}
    const log = (window.S && Array.isArray(S.log)) ? S.log : [];
    const now = Date.now(), week = log.filter(x => x && x.ts && now - x.ts < 7 * 864e5);
    const ok = log.filter(x => x.res === 'acerto').length;
    const bySub = {}; log.forEach(x => { if (!x || !x.m) return; const r = bySub[x.m] || (bySub[x.m] = { n: 0, ok: 0 }); r.n++; if (x.res === 'acerto') r.ok++; });
    const subs = Object.keys(bySub).map(k => ({ m: k, n: bySub[k].n, p: Math.round(bySub[k].ok / bySub[k].n * 100) })).sort((a, b) => b.n - a.n).slice(0, 5);
    const lh = lawHistory(); let lawDays = 0; for (let i = 0; i < 7; i++) { const d = new Date(); d.setDate(d.getDate() - i); if (lh[keyOf(d)] && lh[keyOf(d)].done) lawDays++; }
    return { tasks: curated(td.tasks || []), log, week, ok, subs, lawDays, streak: (window.S && S.streak) || 0, today: (window.S && S.daily && S.daily.q) || 0 };
  }
  // Mesma ordem do plano da Home: D-1 → caderno de erros → 3 matérias → lei seca (+ extras do dia)
  function curated(all) {
    if (window.PmalCiclo && PmalCiclo.active()) return PmalCiclo.tasks(all);
    const ids = window.__masterMixedTaskIds || new Set(), out = [];
    const rv = all.filter(t => t.item && ['recent', 'combat'].includes(t.item.kind) && !t.item.dsoBlocks);
    const d1 = rv.find(t => t.item.kind === 'recent') || rv[0] || null;
    const er = rv.find(t => t.item.kind === 'combat' && t !== d1) || rv.find(t => t !== d1) || null;
    const extras = all.filter(t => ['weekrev', 'sim', 'essay'].includes(t.type));
    const reading = all.find(t => t.type === 'reading');
    const weekend = [0, 6].includes(new Date().getDay());
    const lab = (t, title, sub) => Object.assign({}, t, { title: title, subtitle: sub != null ? sub : t.subtitle });
    if (d1) out.push(lab(d1, 'Revisão de ontem (D-1)', d1.title + (d1.subtitle ? ' · ' + d1.subtitle.replace(/ · Revisão adaptativa$/, '') : '')));
    if (er) out.push(lab(er, 'Caderno de erros', er.title + (er.subtitle ? ' · ' + er.subtitle.replace(/ · Revisão adaptativa$/, '') : '')));
    const cd = all.find(t => t.type === 'cards');
    if (cd) out.push(cd);
    const rs = all.find(t => t.type === 'resumao');
    if (rs) out.push(rs);
    const an = all.find(t => t.type === 'anti');
    if (an) out.push(an);
    if (weekend) extras.forEach(t => out.push(t));
    all.filter(t => ids.has(t.id)).forEach(t => out.push(lab(t, t.title, 'Mini-simulado de até 12 questões' + (weekend ? ' · opcional' : ''))));
    if (reading && !(reading.done && new Date().getDay() === 0 && window.resumaoActive && window.resumaoActive())) out.push(lab(reading, window.resumaoActive && window.resumaoActive() ? 'Lei seca essencial' : 'Lei seca do dia', window.resumaoActive && window.resumaoActive() ? 'Faixa mais cobrada pelo CEBRASPE · ~10 min' : null));
    if (!weekend) extras.forEach(t => out.push(t));
    return out.length ? out : all;
  }
  function signature(d) { return [keyOf(new Date()), d.log.length, d.streak, d.today, d.lawDays, d.tasks.map(t => t.id + (t.done ? 1 : 0)).join(',')].join('|'); }

  function render(force) {
    const home = document.getElementById('v-home');
    if (!home || !document.body.classList.contains('ui-ready') || !window.PmalInterface) return;
    style();
    const d = data(), sig = signature(d);
    let root = home.querySelector(':scope > .dz');
    if (root && root.dataset.sig === sig && !force) return;
    const dl = daysLeft();
    const req = d.tasks.filter(t => !t.opt), done = req.filter(t => t.done).length, total = req.length, cic = window.PmalCiclo && PmalCiclo.active(), pct = total ? Math.round(done / total * 100) : 0;
    const monday = new Date(); monday.setHours(12, 0, 0, 0); monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
    const hist = (window.S && S.studyHistory) || {}, todayKey = keyOf(new Date());
    const week = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map((lb, i) => {
      const dt = new Date(monday); dt.setDate(monday.getDate() + i); const k = keyOf(dt);
      const studied = !!(hist[k] && Array.isArray(hist[k].subjects) && hist[k].subjects.length) || (k === todayKey && done > 0);
      return '<div class="dz-day' + (k === todayKey ? ' today' : '') + (studied ? ' ok' : '') + '"><b>' + lb + '</b>' + String(dt.getDate()).padStart(2, '0') + '/' + String(dt.getMonth() + 1).padStart(2, '0') + '<i>' + (studied ? '✓' : '') + '</i></div>';
    }).join('');
    const tasks = d.tasks.map((t, i) => (t.opt && !(d.tasks[i - 1] || {}).opt ? '<li class="dz-sep">Se sobrar tempo</li>' : '') + '<li class="dz-task' + (t.done ? ' done' : '') + (t.opt ? ' opt' : '') + '"><span class="st">' + (t.done ? '✓' : '') + '</span><div class="tx"><strong>' + esc(t.title) + '</strong><small>' + esc(t.subtitle || '') + '</small></div>' + (t.minutes ? '<span class="min">' + t.minutes + ' min</span>' : '') + '<button type="button" class="go" data-ui-task="' + esc(t.id) + '" aria-label="Abrir ' + esc(t.title) + '">▶</button></li>').join('') || '<li class="dz-task"><div class="tx"><strong>Plano de hoje concluído.</strong><small>Siga treinando à vontade.</small></div></li>';
    const acc = d.log.length ? Math.round(d.ok / d.log.length * 100) : 0;
    const mats = d.subs.length ? d.subs.map(s => '<div class="dz-mat"><div><span>' + esc(s.m) + '</span><b>' + s.p + '%</b></div><div class="dz-bar"><i style="width:' + s.p + '%;background:' + (s.p >= 80 ? '#22c55e' : s.p >= 60 ? '#c2b07a' : '#b84a4a') + '"></i></div></div>').join('') : '<p class="dz-mut">Responda questões para ver seu desempenho por matéria.</p>';
    const html =
      '<div class="dz-hello">' + skull('dz-beret-a') + '<div><h1>Olá, ' + NOME + '!</h1><p>' + (dl > 1 ? 'Faltam <b>' + dl + ' dias</b> para a prova. Bora continuar a missão rumo à aprovação?' : dl === 1 ? 'A prova é <b>amanhã</b>. Revisão leve e descanso.' : dl === 0 ? 'Hoje é dia de prova. Missão dada é missão cumprida!' : 'Atualize a data da prova no Cronograma.') + '</p></div></div>' +
      '<div class="dz-card dz-prog"><div class="dz-h"><h2>📈 Missão de hoje</h2><span class="dz-mut">' + d.week.length + ' questões em 7 dias</span></div><div class="big">' + pct + '<small>%</small></div><div class="dz-bar"><i style="width:' + pct + '%"></i></div><div class="dz-mut">' + done + ' de ' + total + ' tarefas do dia · ' + d.today + ' questões hoje</div></div>' +
      '<div class="dz-card dz-streak"><div class="fire">🔥</div><div><b>Sequência de estudos</b><strong>' + d.streak + ' ' + (d.streak === 1 ? 'dia' : 'dias') + '</strong><span>' + (d.streak ? 'Não quebre a corrente hoje.' : 'Resolva uma questão hoje para começar.') + '</span></div></div>' +
      '<div class="dz-card dz-full"><div class="dz-h"><h2>🗓️ ' + (cic ? 'Dia ' + PmalCiclo.day() + ' de 7 do ciclo' : 'Meu cronograma') + '</h2>' + (cic ? '<button type="button" class="dz-link" onclick="PmalCiclo.open()">Ver ciclo →</button>' : '<button type="button" class="dz-link" data-ui-route="crono">Ver semana →</button>') + '</div><div class="dz-week">' + week + '</div><ul class="dz-tasks">' + tasks + '</ul></div>' +
      '<div class="dz-card"><div class="dz-h"><h2>⚡ Acesso rápido</h2></div><div class="dz-quick">' +
        '<button type="button" class="dz-q q1" data-ui-route="practice"><span class="ic">🎯</span>Resolver questões</button>' +
        '<button type="button" class="dz-q q2" data-ui-route="reviewhub"><span class="ic">❌</span>Revisar erros</button>' +
        (window.RESUMAO_CHUNKS ? '<button type="button" class="dz-q q3" onclick="openResumao()"><span class="ic">📖</span>Resumão</button>' : '<button type="button" class="dz-q q3" data-ui-task="reading"><span class="ic">⚖️</span>Lei seca</button>') +
        '<button type="button" class="dz-q q4" onclick="openSimuladoSelector()"><span class="ic">📝</span>Simulado</button></div></div>' +
      '<div class="dz-card"><div class="dz-h"><h2>📊 Desempenho</h2><button type="button" class="dz-link" data-ui-route="stats">Detalhes →</button></div><div class="dz-rings">' +
        ring(acc, '#22c55e', 'Acertos gerais', d.log.length ? acc + '%' : '—') +
        ring(Math.round(Math.min(d.today, 80) / 80 * 100), '#c2b07a', 'Meta de hoje (80)', d.today) +
        ring(Math.round(d.lawDays / 7 * 100), '#8a9a5b', 'Lei seca na semana', d.lawDays + '/7') + '</div></div>' +
      '<div class="dz-card"><div class="dz-h"><h2>🎖️ Matérias em destaque</h2></div>' + mats + '</div>' +
      '<div class="dz-card dz-motto">' + skull('dz-beret-b') + '<b>Foco hoje,<br>farda amanhã!</b></div>';
    if (!root) { root = document.createElement('div'); root.className = 'dz'; home.prepend(root); }
    root.dataset.sig = sig; root.innerHTML = html;
  }

  let t = null;
  function schedule() { clearTimeout(t); t = setTimeout(() => { try { render(); } catch (e) {} }, 80); }
  function start() {
    render();
    new MutationObserver(muts => { if (muts.some(m => !(m.target.closest && m.target.closest('.dz')))) schedule(); })
      .observe(document.body, { childList: true, subtree: true });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) render(true); });
  }
  window.PmalDash = { render: render };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
