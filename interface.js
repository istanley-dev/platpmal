/* PMAL — camada de cronograma próprio de masterização.
   O DSO permanece apenas como fonte externa de questões/comentários e como ciclo de lei seca.
   Esta camada não usa o cronograma DSO para decidir as matérias do dia. */
(function () {
  'use strict';

  const PLAN = {
    version: '2026.10.13-mini-simulado-misto',
    maxSubjects: 3,
    portugueseDaily: true,
    targetQuestions: 100,
    minQuestions: 80,
    examDate: '2027-01-17'
  };
  window.PMAL_MAINTENANCE_PLAN = PLAN;

  const norm = v => String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  function style() {
    if (document.getElementById('masterizacao-css')) return;
    const s = document.createElement('style');
    s.id = 'masterizacao-css';
    s.textContent = `
      .master-banner{margin:0 0 18px;padding:18px 20px;border:1px solid var(--border,#dfe3ea);border-radius:16px;background:linear-gradient(135deg,rgba(47,108,229,.10),rgba(47,108,229,.02))}
      .master-banner h2{margin:0 0 6px;font-size:1.08rem}.master-banner p{margin:0;color:var(--muted,#667085);line-height:1.5}
      .master-badges{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.master-badge{padding:6px 9px;border-radius:999px;background:rgba(47,108,229,.10);font-size:.76rem;font-weight:700}
      .master-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:14px}.master-step{padding:11px 12px;border-radius:12px;background:var(--card,#fff);border:1px solid var(--border,#e4e7ec)}
      .master-step b{display:block;font-size:.82rem;margin-bottom:3px}.master-step span{font-size:.75rem;color:var(--muted,#667085);line-height:1.35}
      @media(max-width:720px){.master-grid{grid-template-columns:1fr}}
      details.master-radar>summary{list-style:none;cursor:pointer}details.master-radar>summary::-webkit-details-marker{display:none}.master-law-hist{margin-top:12px}.master-law-hist small{display:block;color:var(--muted,#667085);font-size:.75rem;margin-bottom:2px}.master-badge.ok{background:rgba(95,190,125,.22)}
      .master-radar{margin-top:14px;padding:14px;border:1px solid var(--border,#e4e7ec);border-radius:14px;background:var(--card,#fff)}
      .master-radar-head{display:flex;justify-content:space-between;gap:12px;align-items:flex-start;margin-bottom:10px}
      .master-radar-head h3{margin:0 0 3px;font-size:.9rem}.master-radar-head p{margin:0;color:var(--muted,#667085);font-size:.74rem}
      .master-radar-head>strong{font-size:.78rem;white-space:nowrap}.radar-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 0;border-top:1px solid var(--border,#eef0f3)}
      .radar-row b{display:block;font-size:.78rem}.radar-row small{display:block;color:var(--muted,#667085);font-size:.7rem;margin-top:2px}.radar-row>span{font-weight:800;font-size:.72rem}
      .master-empty{font-size:.75rem;color:var(--muted,#667085);margin:8px 0}
    
    `;
    document.head.appendChild(s);
  }

  function isAdaptive(t){ return t && t.type === 'adaptive' && t.item; }
  function isPortuguese(t){ return isAdaptive(t) && norm(t.title).includes('portugues'); }
  function isDso(t){ return isAdaptive(t) && (t.item.kind === 'dso' || t.item.dsoBlocks); }
  function isReview(t){ return isAdaptive(t) && ['combat','recent'].includes(t.item.kind); }
  function priority(t){
    if (!isAdaptive(t)) return 0;
    const k=t.item.kind;
    if (k==='combat') return 120;      // reincidência/combate
    if (k==='recent') return 108;      // erro/revisão recente
    if (k==='incidence') return 96;    // alta incidência
    if (k==='maintenance') return 68;  // manutenção
    if (k==='math') return 64;
    return 50;
  }
  function rotationBonus(t){
    // Rotação diária: quando várias prioridades são parecidas, evita repetir
    // sempre a mesma ordem de matérias sem sacrificar os assuntos críticos.
    const day=Math.floor(Date.now()/86400000);
    const key=norm(t.title||t.item.subject);
    let hash=0;
    for(let i=0;i<key.length;i++) hash=(hash*31+key.charCodeAt(i))%997;
    return (hash+day)%17;
  }

  /* Evolução 6 — radar real baseado no histórico efetivo de questões. */
  const TOPIC_WEIGHTS={combat:140,recent:118,incidence:104,maintenance:62,math:60};
  const INCIDENCE_HINTS={'lingua portuguesa':['sintaxe','concordancia','regencia','crase','pontuacao','pronomes','interpretacao'],'direito administrativo':['atos administrativos','poderes administrativos','agentes publicos','principios','licitacoes','responsabilidade civil'],'direito constitucional':['direitos fundamentais','organizacao do estado','administracao publica','controle de constitucionalidade','seguranca publica'],'direito penal':['teoria do crime','ilicitude','culpabilidade','concurso de pessoas','penas'],'direito processual penal':['inquerito','acao penal','provas','prisao','competencia'],'direito penal militar':['teoria do crime','estado de necessidade','excesso','concurso de pessoas'],'direito processual penal militar':['inquerito policial militar','acao penal','prisao','competencia','provas'],'direitos humanos':['sistema interamericano','pacto de san jose','tratados'],'legislacao penal especial':['lei de drogas','estatuto do desarmamento','maria da penha','abuso de autoridade'],'nocoes de informatica':['windows','seguranca da informacao','redes','internet','office','arquivos','forense computacional']};
  function topicName(t){const i=t&&t.item?t.item:t;return String((i&&(i.topic||i.subtopic||i.assunto))||(i&&i.study&&i.study.topics&&i.study.topics[0])||(t&&t.title)||'Assunto não identificado').trim();}
  function num(v){const n=Number(v);return Number.isFinite(n)?n:null;}
  function topicMetric(i,name){const v=i&&(i[name]!=null?i[name]:i.study&&i.study[name]);return num(v);}
  function topicKey(subject,topic){return norm(subject)+'▸'+norm(topic);}
  function actualTopicRadar(){const map=new Map(),logs=Array.isArray(window.S&&S.log)?S.log:[],bank=Array.isArray(window.QQ)?window.QQ:[],now=Date.now(),bankCounts=new Map();bank.forEach(q=>{if(q&&q.m){const k=topicKey(q.m,q.a||'Assunto não identificado');bankCounts.set(k,(bankCounts.get(k)||0)+1);}});const maxBank=Math.max(1,...bankCounts.values());logs.forEach(q=>{if(!q||!q.m)return;const topic=String(q.a||'Assunto não identificado').trim(),key=topicKey(q.m,topic);if(!map.has(key))map.set(key,{subject:q.m,name:topic,total:0,errors:0,chutes:0,last:0,incidence:0,bankCount:bankCounts.get(key)||0});const x=map.get(key);x.total++;if(q.res==='erro')x.errors++;if(q.conf==='chute')x.chutes++;x.last=Math.max(x.last,num(q.ts)||0);const hints=INCIDENCE_HINTS[norm(q.m)]||[];if(hints.some(h=>norm(topic).includes(norm(h))))x.incidence=1;});return [...map.values()].map(x=>{const accuracy=x.total?100-(x.errors/x.total*100):100,recurrence=x.errors>=3?2:x.errors>=2?1:0,recent=x.last?Math.max(0,1-Math.min((now-x.last)/86400000,30)/30):0,chute=x.chutes>=2?10:0,bankIncidence=(x.bankCount/maxBank)*35,score=50+(100-accuracy)*.9+recurrence*22+x.incidence*28+bankIncidence+recent*12+chute;return {...x,accuracy:Math.round(accuracy),score,level:score>=145?'🔴 Crítico':score>=110?'🟠 Fraco':score>=80?'🟡 Instável':'🟢 Consolidado'};}).sort((a,b)=>b.score-a.score);}
  function topicScore(t,radar){const i=t.item||{},name=topicName(t),rec=radar.find(x=>norm(x.subject)===norm(i.subject||t.title)&&norm(x.name)===norm(name)),base=TOPIC_WEIGHTS[i.kind]||50,incidence=topicMetric(i,'incidence')??topicMetric(i,'incidencia')??0,recurrence=topicMetric(i,'recurrence')??topicMetric(i,'reincidencia')??0,accuracy=topicMetric(i,'accuracy')??topicMetric(i,'performance')??topicMetric(i,'aproveitamento'),weakness=accuracy==null?0:Math.max(0,100-accuracy),days=topicMetric(i,'daysSinceReview')??topicMetric(i,'diasDesdeRevisao')??0;return base+(rec?rec.score:0)*1.15+incidence*.35+recurrence*8+weakness*.55+Math.min(days,30)*1.2;}
  function buildTopicRadar(data){const actual=actualTopicRadar(),map=new Map(actual.map(x=>[topicKey(x.subject,x.name),x]));(data.tasks||[]).filter(isAdaptive).forEach(t=>{const name=topicName(t),subject=t.item&&t.item.subject||t.title,key=topicKey(subject,name);if(!map.has(key))map.set(key,{subject,name,total:0,errors:0,chutes:0,last:0,incidence:0,accuracy:null,score:topicScore(t,actual),level:'⚪ Sem dados'});});return [...map.values()].map(x=>({...x,items:x.total||0,done:0})).sort((a,b)=>b.score-a.score);}
  function selectMaster(data){
    const all=(data.tasks||[]).filter(t=>isAdaptive(t)&&!isDso(t));
    const pending=all.filter(t=>!t.done);
    const pool=pending.length?pending:all;
    const candidates=pool.filter(t=>!['combat','recent'].includes(t.item&&t.item.kind));
    const chosen=[],usedSubjects=new Set();
    const radar=buildTopicRadar({tasks:all});

    // O radar escolhe matérias prioritárias; o tópico fraco influencia o
    // mini-simulado, sem limitar todo o bloco a um assunto.
    // Segue o cronograma: matérias do dia primeiro, depois revisões espaçadas
    // (D+7/D+14…) e, por fim, o rodízio diário. Assim o plano não repete as
    // mesmas matérias todo dia.
    const order=typeof window.dailySubjectOrder==='function'?window.dailySubjectOrder(data.date):[];
    const daySubs=order.fixed||0;
    const rotScore=t=>{const i=order.findIndex(x=>norm(x)===norm(t.item.subject||t.title));
      if(i<0)return priority(t)+topicScore(t,radar)*.05;
      if(i<daySubs)return 1000-i*10;
      if(t.item.kind==='maintenance')return 600+topicScore(t,radar)*.05;
      return 400-i*10;};
    const rankedAll=candidates.slice().sort((a,b)=>rotScore(b)-rotScore(a));
    const port=all.filter(t=>isPortuguese(t)&&!['combat','recent'].includes(t.item&&t.item.kind)).sort((a,b)=>
      (topicScore(b,radar)+priority(b)+rotationBonus(b))-
      (topicScore(a,radar)+priority(a)+rotationBonus(a))
    )[0]||rankedAll.find(isPortuguese);
    if(port){
      chosen.push(port);
      usedSubjects.add(norm(port.title));
    }

    // Uma sessão por matéria, representada pelo tópico mais prioritário.
    // Dia de Resumão: além de Português, só entra revisão espaçada vencida
    // (a matéria do bloco é treinada nas questões do trecho).
    const rs=!!order.resumao,maxN=rs?2:PLAN.maxSubjects;
    for(const t of rankedAll){
      if(chosen.length>=maxN)break;
      if(rs&&rotScore(t)<600)continue;
      const sk=norm(t.title);
      if(usedSubjects.has(sk))continue;
      chosen.push(t);usedSubjects.add(sk);
    }
    return chosen.slice(0,maxN);
  }

  function mixedSubjectPool(subject,radar){
    const bank=(window.QQ||[]).filter(q=>q&&q.m===subject&&!q.missingContext&&!q.reviewOnly&&q.scope!=='review_only'&&
      (typeof window.questionUsable!=='function'||window.questionUsable(q)));
    if(!bank.length)return [];
    const byTopic=new Map();
    bank.forEach(q=>{
      const name=String(typeof window.topico==='function'?window.topico(q.a):q.a||'Assunto não identificado').trim()||'Assunto não identificado';
      const key=topicKey(subject,name);
      if(!byTopic.has(key)){
        const metric=radar.find(x=>topicKey(x.subject,x.name)===key);
        byTopic.set(key,{score:metric?metric.score:50,questions:[]});
      }
      byTopic.get(key).questions.push(q);
    });
    const topics=[...byTopic.values()].sort((a,b)=>b.score-a.score);
    const limit=Math.min(12,bank.length),pool=[],used=new Set();
    const recent=new Set((window.S&&Array.isArray(S.ha)?S.ha:[]).slice(-50).map(x=>x.id));
    // Reserve places across topics, then distribute the rest by radar weight.
    topics.slice(0,Math.min(topics.length,Math.max(3,Math.ceil(limit/2)))).forEach(t=>{
      const options=(typeof window.getSmartPool==='function'?window.getSmartPool(t.questions):t.questions).filter(q=>!used.has(q.id));
      if(options.length){const q=options[0];pool.push(q);used.add(q.id);}
    });
    while(pool.length<limit){
      const available=topics.filter(t=>t.questions.some(q=>!used.has(q.id)));
      if(!available.length)break;
      const min=Math.min(...available.map(t=>t.score));
      const weights=available.map(t=>Math.max(1,t.score-min+20));
      let pick=Math.random()*weights.reduce((a,b)=>a+b,0),topic=available[0];
      for(let i=0;i<available.length;i++){pick-=weights[i];if(pick<=0){topic=available[i];break;}}
      const options=(typeof window.getSmartPool==='function'?window.getSmartPool(topic.questions):topic.questions).filter(q=>!used.has(q.id));
      const q=options.find(x=>!recent.has(x.id))||options[0];
      if(!q)break;
      pool.push(q);used.add(q.id);
    }
    return pool.sort(()=>Math.random()-.5);
  }

  function dailySupport(data){
    const all=(data.tasks||[]).filter(isAdaptive);
    const pending=all.filter(t=>!t.done);
    const pool=pending.length?pending:all;
    const reviews=pool.filter(t=>['recent','combat'].includes(t.item&&t.item.kind));
    const d1=reviews.find(t=>t.item.kind==='recent')||reviews[0]||null;
    const errors=reviews.find(t=>t.item.kind==='combat'&&t.id!==d1?.id)||reviews.find(t=>t.id!==d1?.id)||null;
    return {d1,errors};
  }

  function taskRowMarkup(t,label,number){
    if(!t)return '';
    const done=t.done;
    const action=done?'Reabrir':(t.item&&t.item.dsoBlocks?'Ver aula':'Abrir');
    const topic=t.item&&topicName(t);
    const display=label||((t.title||'Matéria')+(topic&&topic!==t.title?' — '+topic:''));
    return '<li class="ui-task'+(done?' done':'')+'"><span class="ui-task-state">'+(done?'✓':number)+'</span><div class="ui-task-copy"><strong>'+esc(display)+'</strong><small>'+esc(t.subtitle||'Bloco adaptativo')+'</small></div><button type="button" class="ui-task-action" data-ui-task="'+esc(t.id)+'">'+action+'</button></li>';
  }

  function radarMarkup(data){
    const radar=buildTopicRadar(data);
    const top=radar.slice(0,5);
    const measured=radar.filter(x=>x.items>0), consolidated=measured.filter(x=>x.level==='🟢 Consolidado').length;
    const coverage=measured.length?Math.round(consolidated/measured.length*100)+'% consolidados':'sem histórico ainda';
    return '<details class="master-radar"><summary class="master-radar-head"><div><h3>🎯 Radar de tópicos</h3><p>Tópicos que o plano vai priorizar, pelo seu desempenho e pela incidência Cebraspe. Toque para ver.</p></div><strong>'+coverage+'</strong></summary>'+
      (top.length?top.map(x=>'<div class="radar-row"><div><b>'+esc(x.level)+' · '+esc(x.name)+'</b><small>'+esc(x.subject||'')+' · '+(x.items?x.items+' questão(ões) respondida(s)'+(x.accuracy!=null?' · '+x.accuracy+'% de acerto':''):'ainda sem respostas')+'</small></div><span>'+Math.round(x.score)+'</span></div>').join(''):'<p class="master-empty">O radar será preenchido conforme você responder questões.</p>')+
      '</details>';
  }

  function render(){
    if(!window.PmalInterface || typeof window.PmalInterface.taskData!=='function') return;
    const home=document.getElementById('v-home');
    if(!home || !document.body.classList.contains('ui-ready')) return;
    style();

    let data;
    try { data=window.PmalInterface.taskData(); } catch(e) { return; }
    const selected=selectMaster(data);
    window.__masterMixedTaskIds=new Set(selected.map(t=>t.id));
    const support=dailySupport(data);
    const reading=(data.tasks||[]).find(t=>t.type==='reading');

    let banner=home.querySelector('.master-banner');
    if(!banner){
      banner=document.createElement('section');
      banner.className='master-banner';
      const head=home.querySelector('.ui-page-head');
      if(head) head.after(banner); else home.prepend(banner);
    }

    const names=selected.map(t=>esc(t.title)).join(' · ') || 'Seleção adaptativa';
    banner.innerHTML=
      '<h2>🧠 Matérias de hoje</h2>'+
      '<p><b>'+names+'</b>. Cada uma é um mini-simulado de até 12 questões que mistura assuntos e puxa mais os tópicos em que você erra. A ordem do dia está logo abaixo.</p>'+
      radarMarkup(data)+readingHistoryMarkup();

    const title=home.querySelector('.ui-page-head h1');
    const sub=home.querySelector('.ui-page-head p');
    if(title) title.textContent='Hoje';
    if(sub){const ex=(window.S&&S.plan&&S.plan.examDate)||PLAN.examDate,dl=Math.round((new Date(ex+'T12:00:00')-new Date(new Date().toDateString()+' 12:00'))/86400000);sub.textContent=new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'})+(dl>0?' · faltam '+dl+' dias para a prova':'');}

    const heading=home.querySelector('.ui-section-heading');
    if(heading){
      const h=heading.querySelector('h2'); const sp=heading.querySelector('span');
      if(h) h.textContent='Plano de hoje';
      if(sp) sp.textContent='Na ordem: revisão de ontem → erros → matérias → lei seca';
    }

    const list=home.querySelector('ol.ui-task-list');
    if(list){
      list.innerHTML='';
      let n=1;
      if(support.d1){ list.insertAdjacentHTML('beforeend',taskRowMarkup(support.d1,'🔁 Revisão de ontem (D-1)',n++)); }
      if(support.errors){ list.insertAdjacentHTML('beforeend',taskRowMarkup(support.errors,'🧠 Caderno de erros',n++)); }
      const extras=(data.tasks||[]).filter(t=>['weekrev','sim','essay'].includes(t.type));
      const weekend=[0,6].includes(new Date().getDay());
      const extraLabel=t=>t.type==='essay'?'✍️ Redação':t.type==='weekrev'?'🔁 Revisão dos erros da semana':'📝 Simulado CEBRASPE';
      if(weekend) extras.forEach(t=>{ list.insertAdjacentHTML('beforeend',taskRowMarkup(t,extraLabel(t),n++)); });
      selected.forEach(t=>{ list.insertAdjacentHTML('beforeend',taskRowMarkup(t,'📚 '+t.title+' · mini-simulado (até 12)'+(weekend?' · opcional':''),n++)); });
      if(reading){ list.insertAdjacentHTML('beforeend',taskRowMarkup(reading,'⚖️ Lei seca do dia',n++)); }
      if(!weekend) extras.forEach(t=>{ list.insertAdjacentHTML('beforeend',taskRowMarkup(t,extraLabel(t),n++)); });
      const note=home.querySelector('.ui-note');
      if(note) note.innerHTML=[0,6].includes(new Date().getDay())?'📌 Fim de semana: '+(new Date().getDay()===6?'feche a semana revisando os erros':'faça o simulado e a redação')+'. As matérias do dia ficam opcionais.':'📌 Meta do dia: 80 a 100 questões bem corrigidas. Errou? Leia o comentário antes de passar para a próxima.';
    }
  }

  function enhanceCrono(){
    const crono=document.getElementById('v-crono');
    return; // o cabeçalho do Cronograma (index.html) já explica a rotina
    if(!crono || crono.querySelector('.master-crono')) return;
    style();
    const box=document.createElement('section');
    box.className='master-banner master-crono';
    box.innerHTML='<h2>🧠 Cronograma próprio de masterização</h2><p>O DSO não comanda esta área. A seleção é feita pelo desempenho do aluno, incidência Cebraspe, reincidências, pegadinhas e cobertura do edital. O ciclo de lei seca continua separado.</p><div class="master-badges"><span class="master-badge">Máx. 3 matérias/dia</span><span class="master-badge">Português diário</span><span class="master-badge">Simulado semanal</span><span class="master-badge">Sem dívida</span></div>';
    const anchor=crono.querySelector('.ui-page-head')||crono.firstElementChild;
    if(anchor) anchor.after(box); else crono.prepend(box);
  }

  /* Evolução 5 — persistência independente da Lei Seca.
     O estado original continua sendo a fonte de conclusão; esta camada mantém
     um histórico por data para que a virada do dia não apague o que já foi feito. */
  const READING_KEY='pmal_lei_seca_historico_v1';
  function readingToday(){
    const d=new Date();
    return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  }
  function readHistory(){
    try{const x=JSON.parse(localStorage.getItem(READING_KEY)||'{}');return x&&typeof x==='object'?x:{}}catch(e){return {}}
  }
  function writeHistory(h){try{localStorage.setItem(READING_KEY,JSON.stringify(h));}catch(e){}}
  function markReadingDone(date){
    const h=readHistory();
    if(!h[date]){h[date]={done:true,completedAt:new Date().toISOString()};writeHistory(h);}
  }
  function readingHistoryMarkup(){
    const h=readHistory(), today=readingToday(), rows=[];
    for(let i=6;i>=0;i--){
      const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-i);
      const key=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
      const label=key===today?'hoje':d.toLocaleDateString('pt-BR',{weekday:'short'}).replace('.','');
      rows.push('<span class="master-badge'+(h[key]?.done?' ok':'')+'">'+(h[key]?.done?'✓ ':'')+esc(label)+'</span>');
    }
    return '<div class="master-law-hist"><small>⚖️ Lei seca nos últimos 7 dias</small><div class="master-badges" aria-label="Histórico da lei seca">'+rows.join('')+'</div></div>';
  }
  function installReadingPersistence(){
    if(!window.PmalInterface || window.__readingPersistenceInstalled)return;
    const original=window.PmalInterface.taskData;
    if(typeof original!=='function')return;
    window.__readingPersistenceInstalled=true;
    window.PmalInterface.taskData=function(){
      const data=original.apply(this,arguments);
      const reading=(data.tasks||[]).find(t=>t.type==='reading');
      const today=readingToday();
      if(reading){
        // Captura a conclusão legítima do motor atual antes da virada do dia.
        if(reading.done)markReadingDone(today);
        const h=readHistory();
        if(h[today]?.done)reading.done=true;
      }
      return data;
    };
    // Guarda a posição de leitura e caixas marcadas por dia, sem criar dívida
    // para dias perdidos. Ao retornar no mesmo dia, o usuário continua de onde parou.
    const progressKey=()=>READING_KEY+'_progress_'+readingToday();
    const saveProgress=()=>{
      const card=document.getElementById('leitura-card');if(!card)return;
      const checks=Array.from(card.querySelectorAll('input[type="checkbox"]')).map(x=>!!x.checked);
      const scrolls=Array.from(card.querySelectorAll('*')).filter(x=>x.scrollHeight>x.clientHeight+8).slice(0,8).map(x=>x.scrollTop);
      try{localStorage.setItem(progressKey(),JSON.stringify({checks,scrolls,savedAt:Date.now()}));}catch(e){}
    };
    const restoreProgress=()=>{
      const card=document.getElementById('leitura-card');if(!card)return;
      try{
        const p=JSON.parse(localStorage.getItem(progressKey())||'null');if(!p)return;
        const checks=card.querySelectorAll('input[type="checkbox"]');
        (p.checks||[]).forEach((v,i)=>{if(checks[i])checks[i].checked=!!v;});
        const scrolls=Array.from(card.querySelectorAll('*')).filter(x=>x.scrollHeight>x.clientHeight+8).slice(0,8);
        (p.scrolls||[]).forEach((v,i)=>{if(scrolls[i])scrolls[i].scrollTop=v;});
      }catch(e){}
    };
    setTimeout(restoreProgress,300);
    document.addEventListener('change',e=>{if(e.target.closest('#leitura-card'))saveProgress();},true);
    document.addEventListener('scroll',e=>{if(e.target&&e.target.closest&&e.target.closest('#leitura-card'))saveProgress();},true);
    setInterval(()=>{if(document.getElementById('leitura-card'))saveProgress();},3000);
  }

  /* Persistência do Banco de Leis: a última SS do index.html era redefinida
     por uma camada posterior e descartava lawDso/lawDsoReadingV3. Esta camada
     é carregada depois do motor principal e preserva esses dois campos no estado final. */
  function installLawCyclePersistence(){
    if(window.__lawCyclePersistenceInstalled || typeof window.SS!=='function') return;
    const originalSave=window.SS;
    window.SS=function(){
      const result=originalSave.apply(this,arguments);
      try{
        const raw=localStorage.getItem('pmal26')||'{}';
        const saved=JSON.parse(raw);
        const state=window.S;
        if(state && state.lawDso) saved.lawDso=state.lawDso;
        if(state && state.lawDsoReadingV3) saved.lawDsoReadingV3=state.lawDsoReadingV3;
        localStorage.setItem('pmal26',JSON.stringify(saved));
      }catch(error){
        console.error('[PMAL] Não foi possível preservar o ciclo do Banco de Leis:',error);
      }
      return result;
    };
    window.__lawCyclePersistenceInstalled=true;
  }

  /* Banco de Leis em modo livro: navegação livre por ciclo/dia, com estado
     individual de leitura e conclusão preservado em lawDsoReadingV3. */
  function installLawBookNavigation(){
    if(window.__lawBookNavigationInstalled)return;
    const plan=()=>Array.isArray(window.PMAL_DSO_LAW_PLAN)?window.PMAL_DSO_LAW_PLAN:[];
    const state=()=>{
      if(!window.S)return null;
      if(!S.lawDso||typeof S.lawDso!=='object')S.lawDso={version:1,cycle:1,day:1,round:1,history:{}};
      if(!S.lawDso.history)S.lawDso.history={};
      if(!S.lawDsoReadingV3||typeof S.lawDsoReadingV3!=='object')S.lawDsoReadingV3={};
      return S.lawDso;
    };
    const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const token=(round,cycle,day)=>round+'-'+cycle+'-'+day;
    const status=(round,cycle,day)=>{
      const t=token(round,cycle,day),r=(S.lawDsoReadingV3||{})[t]||{},h=(S.lawDso&&S.lawDso.history||{})[t];
      if(r.done||h)return 'done';
      return r.read&&Object.keys(r.read).length?'started':'todo';
    };
    function render(){
      const box=document.getElementById('pmal-dso-law-mission'),st=state(),cycles=plan();
      if(!box||!st||!cycles.length)return;
      let nav=document.getElementById('pmal-law-book-nav');
      if(!nav){nav=document.createElement('section');nav.id='pmal-law-book-nav';box.appendChild(nav);}
      const round=st.round||1,curCycle=st.cycle||1,curDay=st.day||1;
      let total=0,doneTotal=0;
      cycles.forEach(c=>c.days.forEach(d=>{total++;if(status(round,c.cycle,d.n)==='done')doneTotal++;}));
      const cycleHtml=cycles.map(c=>{
        const done=c.days.filter(d=>status(round,c.cycle,d.n)==='done').length;
        const open=c.cycle===curCycle?' open':'';
        const days=c.days.map(d=>{
          const stt=status(round,c.cycle,d.n),active=c.cycle===curCycle&&d.n===curDay;
          const mark=stt==='done'?'✓':stt==='started'?'◐':'·';
          return '<button type="button" class="law-book-day '+stt+(active?' active':'')+'" onclick="window.pmalDsoOpenBookDay('+c.cycle+','+d.n+')" aria-current="'+(active?'page':'false')+'" title="'+esc(d.label)+'"><b>'+d.n+'</b><small>'+mark+'</small></button>';
        }).join('');
        return '<details class="law-book-cycle"'+open+'><summary><span><b>Ciclo '+c.cycle+'</b> · '+esc(c.title.replace(/^Ciclo \d+ — /,''))+'</span><small>'+done+'/'+c.days.length+' concluídos</small></summary><div class="law-book-grid">'+days+'</div></details>';
      }).join('');
      const idx=cycles.findIndex(c=>c.cycle===curCycle),cycle=cycles[idx],prev=curDay>1?{c:curCycle,d:curDay-1}:idx>0?{c:cycles[idx-1].cycle,d:cycles[idx-1].days.length}:null,next=curDay<cycle.days.length?{c:curCycle,d:curDay+1}:idx<cycles.length-1?{c:cycles[idx+1].cycle,d:1}:null;
      nav.innerHTML='<style>#pmal-law-book-nav{margin-top:14px;padding-top:12px;border-top:1px solid var(--bdr)}#pmal-law-book-nav .law-book-head{display:flex;justify-content:space-between;gap:8px;align-items:center;margin-bottom:8px}#pmal-law-book-nav .law-book-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;padding:10px 0}#pmal-law-book-nav .law-book-day{min-height:42px;border:1px solid var(--bdr);border-radius:9px;background:var(--card);color:var(--txt);display:flex;align-items:center;justify-content:center;gap:3px;font-weight:800}#pmal-law-book-nav .law-book-day small{font-size:10px;color:var(--mut)}#pmal-law-book-nav .law-book-day.done{border-color:#269b67;background:rgba(38,155,103,.12)}#pmal-law-book-nav .law-book-day.started{border-color:#d69b35;background:rgba(214,155,53,.10)}#pmal-law-book-nav .law-book-day.active{outline:2px solid var(--accent,#269b67);outline-offset:1px}#pmal-law-book-nav .law-book-cycle{border-top:1px solid var(--bdr);padding:8px 0}#pmal-law-book-nav .law-book-cycle summary{display:flex;justify-content:space-between;gap:8px;align-items:center;cursor:pointer;font-size:12px}#pmal-law-book-nav .law-book-cycle summary small{color:var(--mut)}#pmal-law-book-nav .law-book-controls{display:flex;justify-content:space-between;gap:8px;margin-top:10px}#pmal-law-book-nav .law-book-controls button{border:1px solid var(--bdr);border-radius:9px;padding:8px 11px;background:var(--card);color:var(--txt);font-weight:700}#pmal-law-book-nav .law-book-controls button:disabled{opacity:.4}@media(max-width:430px){#pmal-law-book-nav .law-book-grid{grid-template-columns:repeat(5,minmax(0,1fr))}}</style>'+
        '<div class="law-book-head"><b>📖 Navegar pelo livro</b><small>'+doneTotal+'/'+total+' dias concluídos · Rodada '+round+'</small></div>'+cycleHtml+
        '<div class="law-book-controls"><button type="button" '+(prev?'':'disabled')+' onclick="window.pmalDsoOpenBookDay('+(prev?prev.c:curCycle)+','+(prev?prev.d:curDay)+')">← Anterior</button><button type="button" '+(next?'':'disabled')+' onclick="window.pmalDsoOpenBookDay('+(next?next.c:curCycle)+','+(next?next.d:curDay)+')">Próximo →</button></div>';
      const complete=box.querySelector('#pmal-dso-complete-v3');
      if(complete&&status(round,curCycle,curDay)==='done'){complete.disabled=true;complete.textContent='✓ Dia já concluído';}
    }
    window.pmalDsoOpenBookDay=function(cycle,day){
      const st=state(),c=plan().find(x=>x.cycle===Number(cycle));
      if(!st||!c||!c.days.some(x=>x.n===Number(day)))return;
      st.cycle=Number(cycle);st.day=Number(day);S.leituraDia=null;
      if(typeof SS==='function')SS();
      if(typeof window.renderLeituraDia==='function')window.renderLeituraDia();
      setTimeout(render,80);
    };
    const attach=()=>{
      const box=document.getElementById('pmal-dso-law-mission');if(!box||box.__lawBookObserver)return;
      const observer=new MutationObserver(()=>{render();});
      observer.observe(box,{childList:true,subtree:false});box.__lawBookObserver=observer;render();
    };
    const base=window.renderLeituraDia;
    if(typeof base==='function'&&!window.__lawBookRenderWrapped){
      window.renderLeituraDia=function(){const result=base.apply(this,arguments);setTimeout(attach,0);return result;};
      window.__lawBookRenderWrapped=true;
    }
    attach();window.__lawBookNavigationInstalled=true;
  }

  function afterCore(){
    style();
    installReadingPersistence();
    installLawCyclePersistence();
    installLawBookNavigation();
    if(!window.__masterMixedLaunchInstalled){
      window.__masterMixedLaunchInstalled=true;
      document.addEventListener('click',function(event){
        const button=event.target.closest('[data-ui-task]');
        if(!button||!window.__masterMixedTaskIds||!window.__masterMixedTaskIds.has(button.dataset.uiTask))return;
        event.preventDefault();event.stopImmediatePropagation();
        const data=window.PmalInterface.taskData();
        if(data.date!==window.localDateKey(new Date())){window.PmalInterface.renderToday();window.toast('O plano foi atualizado para hoje.');return;}
        const task=data.tasks.find(t=>t.id===button.dataset.uiTask);
        if(!task)return;
        window.S._adaptiveDisplay={date:data.date,items:data.ordered};
        window.S._adaptiveContext=null;window.S._theoryContext=null;
        const pool=mixedSubjectPool(task.title,buildTopicRadar(data));
        if(!pool.length){window.toast('Sem questões disponíveis para esta matéria.');return;}
        window.startAdaptiveQuestionPool(task.item,pool);
      },true);
    }
    const oldSv=window.sv;
    if(typeof oldSv==='function' && !window.__masterSvWrapped){
      window.__masterSvWrapped=true;
      window.sv=function(id){
        const r=oldSv.apply(this,arguments);
        setTimeout(()=>{ if(id==='home') render(); if(id==='crono') enhanceCrono(); },60);
        return r;
      };
    }
    setTimeout(render,80);
    document.addEventListener('click',e=>{
      if(e.target.closest('[data-ui-route="crono"]')) setTimeout(enhanceCrono,80);
    });
    window.PMALMasterizacao={version:PLAN.version,render,selectMaster};
  }

  function loadCore(){
    const s=document.createElement('script');
    s.src='interface-core.js?v=20261206d';
    s.onload=afterCore;
    s.onerror=()=>console.error('[PMAL] Falha ao carregar interface-core.js');
    document.head.appendChild(s);
  }
  function loadBank(){
    // Começa a carregar durante a análise do HTML, não só depois do DOMContentLoaded.
    // A interface visual só é inicializada após o banco estar no pool de questões.
    const bank=document.createElement('script');
    bank.src='pmma-adapted-bank.js?v=20261206';
    const continueWhenReady=()=>{
      if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',loadCore,{once:true});
      else loadCore();
    };
    bank.onload=continueWhenReady;
    bank.onerror=()=>{console.error('[PMAL] Falha ao carregar banco complementar PMMA');continueWhenReady();};
    document.head.appendChild(bank);
  }

  loadBank();
})();
