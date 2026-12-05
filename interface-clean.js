/* PMAL — camada "interface limpa" (dez/2026).
   Só organiza a apresentação: recolhe conteúdo secundário, compacta listas e cartões.
   Não altera dados, IDs, rotas nem o motor de estudo. */
(function () {
  'use strict';
  if (window.__pmalCleanUI) return;
  window.__pmalCleanUI = true;

  const css = `
  /* tipografia e respiro */
  .view .card,.view .rh-section,.view .ui-panel{border-radius:16px}
  .view .cb-t{font-size:15px;font-weight:800;margin-bottom:8px}
  .cl-fold{border:1px solid var(--bd,#2b3a2e);border-radius:14px;background:var(--card,#182019);margin-bottom:12px;overflow:hidden}
  .cl-fold>summary{list-style:none;cursor:pointer;padding:14px 16px;font-weight:800;font-size:14.5px;display:flex;justify-content:space-between;align-items:center;gap:10px}
  .cl-fold>summary::-webkit-details-marker{display:none}
  .cl-fold>summary::after{content:'▾';color:var(--mut,#8a968b);font-size:13px;transition:transform .15s}
  .cl-fold[open]>summary::after{transform:rotate(180deg)}
  .cl-fold>summary small{display:block;font-weight:500;color:var(--mut,#8a968b);font-size:12px;margin-top:2px}
  .cl-fold>.cl-body{padding:0 4px 6px}
  .cl-fold>.cl-body>.card{border:0;background:transparent;margin:0}
  .tbtn:disabled{opacity:.45;cursor:not-allowed}
  /* ===== modo enxuto ===== */
  body.ui-ready #v-home .master-banner,
  body.ui-ready #v-home .ui-note,
  body.ui-ready #v-home .ui-review-panel,
  body.ui-ready #v-home .ui-week-panel,
  body.ui-ready #v-reviewhub .rh-kpis,
  body.ui-ready #v-stats .cl-empty-card{display:none!important}
  body.ui-ready #v-home .ui-today-grid{display:block}
  body.ui-ready #v-home .ui-aside{margin-top:14px}
  body.ui-ready #v-home .ui-day-panel{padding:14px 16px}
  body.ui-ready #v-home .ui-eyebrow{opacity:.75}
  body.ui-ready #v-crono .hcard p,body.ui-ready #v-crono .cr-jump{display:none}
  body.ui-ready #v-crono .hcard{padding:16px 18px;margin-bottom:12px}
  body.ui-ready .view .card,body.ui-ready .view .rh-section{border-color:rgba(255,255,255,.06)}
  /* Hoje */
  .master-banner p{font-size:.85rem}
  .master-law-hist .master-badges{gap:5px}
  .master-law-hist .master-badge{padding:4px 8px;font-size:.7rem}
  /* Cronograma */
  #v-crono .hcard{padding:18px 18px 16px}
  #v-crono .hcard h2{font-size:20px}
  #v-crono .cphead{margin-bottom:12px}
  /* Revisões: linhas compactas */
  .rh-list{gap:6px}
  #v-reviewhub .rh-row{display:flex!important;flex-direction:row!important;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px}
  #v-reviewhub .rh-row-main{min-width:0;flex:1}
  #v-reviewhub .rh-row-mat{font-size:12px;color:var(--mut,#8a968b);font-weight:700}
  #v-reviewhub .rh-row-topic{font-size:14px;color:var(--ink,#eef2ed);font-weight:700;line-height:1.3}
  #v-reviewhub .rh-row-right{display:flex!important;flex-direction:row!important;align-items:center;gap:8px;flex-shrink:0;margin:0!important}
  #v-reviewhub .rh-mini{min-height:38px;padding:6px 12px}
  .cl-more-hidden{display:none!important}
  #rh-error-groups:not([data-cl-open="1"]) > .rh-row:nth-child(n+7){display:none!important}
  .cl-more-btn{width:100%;margin-top:8px;padding:11px;border-radius:12px;border:1px dashed var(--bd,#2b3a2e);background:transparent;color:var(--ink,#eef2ed);font-weight:700;font-size:13.5px;cursor:pointer}
  .rh-kpis{gap:8px}
  /* Progresso */
  #v-stats .hero-skull{display:none}
  #v-stats .v4-grid{display:grid!important;grid-template-columns:1fr 1fr;gap:8px}
  #v-stats .v4-card{padding:10px 12px}
  #v-stats .v4-k{font-size:10.5px}
  #v-stats .v4-v{font-size:20px}
  #v-stats .sr.rc{transform:scale(.78);margin:-14px auto 0!important}
  `;
  function style() {
    if (document.getElementById('pmal-clean-css')) return;
    const s = document.createElement('style'); s.id = 'pmal-clean-css'; s.textContent = css; document.head.appendChild(s);
  }

  // Envolve um elemento num <details> recolhido, mantendo o elemento (e seus IDs) intacto.
  function fold(el, title, sub, key) {
    if (!el || el.closest('.cl-fold') || !el.parentNode) return null;
    const d = document.createElement('details');
    d.className = 'cl-fold'; d.dataset.clKey = key || '';
    d.innerHTML = '<summary><span><span class="cl-title"></span><small class="cl-sub"></small></span></summary><div class="cl-body"></div>';
    d.querySelector('.cl-title').textContent = title;
    d.querySelector('.cl-sub').textContent = sub || '';
    el.parentNode.insertBefore(d, el);
    d.querySelector('.cl-body').appendChild(el);
    return d;
  }
  // Quando o app rola até um card recolhido (ex.: "Ver blocos"), abre a dobra antes.
  function openOnScroll(d, el) {
    if (!d || !el || el.__clScroll) return;
    const orig = el.scrollIntoView.bind(el); el.__clScroll = true;
    el.scrollIntoView = function () { d.open = true; return orig.apply(null, arguments); };
  }
  function setSub(d, text) { if (d) { const s = d.querySelector('.cl-sub'); if (s && s.textContent !== text) s.textContent = text; } }
  const fmtDate = k => k && /^\d{4}-\d{2}-\d{2}$/.test(k) ? k.slice(8, 10) + '/' + k.slice(5, 7) + '/' + k.slice(0, 4) : 'não definida';

  function cleanCrono() {
    const v = document.getElementById('v-crono'); if (!v) return;
    const dateInput = document.getElementById('crono-date');
    const dateCard = dateInput && dateInput.closest('.card');
    const exam = window.S && S.plan && S.plan.examDate;
    let d = dateCard && dateCard.closest('.cl-fold');
    if (!d && dateCard) d = fold(dateCard, '📅 Data da prova', '', 'date');
    setSub(d, fmtDate(exam) + ' · toque para alterar');

    const phases = document.getElementById('crono-phases');
    const phCard = phases && phases.closest('.card');
    if (phCard && !phCard.closest('.cl-fold')) {
      const t = phCard.querySelector('.cb-t'); if (t) t.style.display = 'none';
      fold(phCard, '🧭 As 4 fases até a prova', 'Em qual fase você está e o que muda em cada uma', 'phases');
    }
    const ad = document.getElementById('adaptive-card');
    if (ad && !ad.closest('.cl-fold')) { const t = ad.querySelector('.cb-t'); if (t) t.style.display = 'none'; openOnScroll(fold(ad, '🧭 Blocos de hoje (detalhes)', 'Os mini-simulados do dia, grupo por grupo', 'adaptive'), ad); }
    const lc = document.getElementById('leitura-card');
    if (lc && !lc.closest('.cl-fold')) { const t = lc.querySelector('.cb-t'); if (t) t.style.display = 'none'; openOnScroll(fold(lc, '⚖️ Lei seca do dia', 'Leitura, fixação e questões dos artigos', 'law'), lc); }
    const book = document.getElementById('pmal-law-book-nav');
    if (book && !book.closest('.cl-fold')) fold(book, '📖 Navegar pelo livro', 'Todos os dias do ciclo de lei seca', 'book');

    const wr = document.getElementById('week-review-body');
    const wrCard = wr && wr.closest('.card');
    if (wrCard && !wrCard.closest('.cl-fold')) {
      const t = wrCard.querySelector('.cb-t'); if (t) t.style.display = 'none';
      fold(wrCard, '📅 Revisão da semana', 'Questões intercaladas dos últimos 7 dias', 'weekrev');
    }
  }

  function limitRows(container, selector, keep, label) {
    if (!container) return;
    const rows = [...container.querySelectorAll(':scope > ' + selector)];
    let btn = container.parentNode && container.parentNode.querySelector(':scope > .cl-more-btn[data-for="' + container.id + '"]');
    const open = container.dataset.clOpen === '1';
    rows.forEach((r, i) => r.classList.toggle('cl-more-hidden', !open && i >= keep));
    if (rows.length <= keep) { if (btn) btn.remove(); return; }
    if (!btn) {
      btn = document.createElement('button'); btn.type = 'button'; btn.className = 'cl-more-btn'; btn.dataset.for = container.id;
      btn.addEventListener('click', () => { container.dataset.clOpen = container.dataset.clOpen === '1' ? '0' : '1'; limitRows(container, selector, keep, label); });
      container.after(btn);
    }
    const txt = open ? 'Mostrar menos' : 'Ver todos os ' + rows.length + ' ' + label;
    if (btn.textContent !== txt) btn.textContent = txt;
  }

  function cleanReview() {
    const v = document.getElementById('v-reviewhub'); if (!v) return;
    limitRows(document.getElementById('rh-error-groups'), '.rh-row', 6, 'assuntos com erro');
    v.querySelectorAll(':scope > .rh-section').forEach(sec => {
      const h = sec.querySelector('.rh-section-h b'); if (!h) return;
      const t = h.textContent;
      if (/Revisões programadas|Revisões salvas|Caderno de Erros|Matérias e assuntos para priorizar/.test(t) && !sec.closest('.cl-fold')) {
        const sub = (sec.querySelector('.rh-section-h span') || {}).textContent || '';
        const hd = sec.querySelector('.rh-section-h'); if (hd) hd.style.display = 'none';
        fold(sec, t.trim(), sub.trim(), 'rh-' + t.length);
      }
    });
  }

  function cleanStats() {
    const v = document.getElementById('v-stats'); if (!v) return;
    v.querySelectorAll('.card .slbl').forEach(l => {
      if (/relatório semanal/i.test(l.textContent)) { const c = l.closest('.card'); if (c && !c.closest('.cl-fold')) { l.style.display = 'none'; fold(c, '📅 Relatório da semana', 'Questões, líquido, chutes e revisões vencidas', 'weekly'); } }
    });
    const ring = v.querySelector('.sr.rc'); const rc = ring && ring.closest('.card');
    if (rc && !rc.closest('.cl-fold')) fold(rc, '📊 Acertos e erros no total', 'Gráfico geral do seu desempenho', 'ring');
    v.querySelectorAll('#stats-bd > .card').forEach(c => { if (/^Faça um simulado para ver seu progresso/.test(c.textContent.trim())) c.classList.add('cl-empty-card'); });
    v.querySelectorAll('.card .slbl').forEach(l => {
      if (/^opções/i.test(l.textContent.trim())) { const c = l.closest('.card'); if (c && !c.closest('.cl-fold')) { l.style.display = 'none'; fold(c, '⚙️ Opções avançadas', 'Novo ciclo, IA e geração de questões', 'opts'); } }
    });
  }

  function cleanAll() {
    style();
    try { cleanCrono(); } catch (e) {}
    try { cleanReview(); } catch (e) {}
    try { cleanStats(); } catch (e) {}
  }

  let t = null;
  function schedule() { clearTimeout(t); t = setTimeout(cleanAll, 60); }
  function start() {
    cleanAll();
    // atalhos (#âncoras) abrem a seção recolhida antes de rolar até ela
    document.addEventListener('click', e => {
      const a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return;
      const el = document.getElementById(a.getAttribute('href').slice(1)); if (!el) return;
      let p = el.parentElement; while (p) { if (p.tagName === 'DETAILS') p.open = true; p = p.parentElement; }
      e.preventDefault(); el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    new MutationObserver(muts => {
      if (muts.some(m => !(m.target.closest && m.target.closest('.cl-fold > summary')))) schedule();
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
