/* Ciclo de 7 dias da reta final: organiza o dia pelo cronograma do aluno
   (Resumão + questões + áudio + bizu), com registro do que já foi feito.
   Dia 01 = segunda ... Dia 07 = domingo, ajustável em "Hoje é o Dia". */
(function(){
  var FIM='2027-01-15',INI='2026-12-23';
  var P='Língua Portuguesa',M='Matemática',I='Noções de Informática',L='Legislação Institucional PMAL',E='Legislação Penal Especial',
      D='Direito Administrativo',C='Direito Constitucional',PP='Direito Processual Penal',DM='Direito Penal Militar',MM='Direito Processual Penal Militar',H='Direitos Humanos',DP='Direito Penal';
  // Tópicos da revisão do Dia 06: [grupo, título, matérias, filtro, buscar também no enunciado]
  var TOP=[
   ['Legislação','Estatuto (Lei 5.346/1992)',[L],'estatuto|movimenta|hierarquia|direitos, dev',0],['Legislação','Regulamento Disciplinar',[L],'regulamento|conselho de disc',0],
   ['Legislação','Código Penal: parte geral',[DP],'',0],['Legislação','Racismo (7.716)',[E],'racismo|racial|7\\.716',1],['Legislação','Hediondos (8.072)',[E],'hediond',0],
   ['Legislação','Organização criminosa (12.850)',[E],'organiza..o criminosa',0],['Legislação','Tortura (9.455)',[E],'tortura',0],['Legislação','Crimes ambientais (9.605)',[E],'ambienta|9\\.605',1],
   ['Legislação','Desarmamento (10.826)',[E],'desarmamento',0],['Legislação','Drogas (11.343)',[E],'drogas',0],['Legislação','Maria da Penha (11.340)',[E],'maria da penha',0],
   ['Legislação','CTB (9.503)',[E],'CTB|tr.nsito',0],['Legislação','ECA (8.069)',[E],'\\bECA\\b|crian.a',0],['Legislação','Abuso de autoridade (13.869)',[E],'abuso',0],
   ['Legislação','Prisão temporária (7.960)',[PP],'temporária',2],['Legislação','Juizados (9.099)',[E,PP],'juizados especiais crim|9\\.099',1],
   ['Legislação','Juizados federais (10.259)',[E],'10\\.259',1],['Legislação','Lei 14.751/2023',[L],'14\\.751',1],
   ['Administrativo','Princípios',[D],'princ.pio',0],['Administrativo','Regime jurídico',[D],'regime jur|supremacia|indisponibilidade',1],['Administrativo','Poderes',[D],'poder',0],
   ['Administrativo','Serviço público',[D],'servi.os? p.blico',0],['Administrativo','Atos administrativos',[D],'atos? admin',0],['Administrativo','Contratos e licitação',[D],'licita|contrat',0],
   ['Administrativo','Bens públicos',[D],'bens',0],['Administrativo','Administração direta e indireta',[D],'organiza|indireta',0],['Administrativo','Controle',[D],'controle',0],['Administrativo','Responsabilidade civil',[D],'responsab',0],
   ['Constitucional','Direitos e garantias fundamentais',[C],'direitos|rem.dio|nacional|art\\. 5',0],['Constitucional','Organização do Estado',[C],'organiza|compet|interven',0],['Constitucional','Defesa do Estado',[C],'defesa|seguran.a p|for.as',0],
   ['Processo Penal','Inquérito policial',[PP],'inqu.rito',0],['Processo Penal','Ação penal',[PP],'a..o penal',0],
   ['Penal Militar','Aplicação da lei penal militar',[DM],'aplica..o da lei|lei penal militar|tempo e lugar|lei tempor',0],['Penal Militar','Crime',[DM],'teoria do crime|excludente|iter|tentativa|nexo|erro de',0],
   ['Penal Militar','Imputabilidade',[DM],'imput',0],['Penal Militar','Concurso de agentes',[DM],'concurso de agentes',0],['Penal Militar','Penas principais',[DM],'penas principais|pena de morte|impedimento',1],
   ['Penal Militar','Penas acessórias',[DM],'acess.ria',1],['Penal Militar','Aplicação da pena',[DM],'aplica..o da pena|agravante|atenuante|concurso de crimes',1],['Penal Militar','Efeitos da condenação',[DM],'efeitos? da conden',1],
   ['Penal Militar','Medidas de segurança',[DM],'medidas? de seguran',1],['Penal Militar','Ação penal',[DM],'a..o penal',1],['Penal Militar','Extinção da punibilidade',[DM],'prescri|extin..o da punib|reabilita|anistia',1],
   ['Penal Militar','Crimes militares em tempo de paz',[DM],'crime militar',0],['Penal Militar','Crimes propriamente militares',[DM],'deser..o|autoridade e disc',0],['Penal Militar','Crimes impropriamente militares',[DM],'impropria|contra a administra|contra a pessoa|patrim.nio',1],
   ['Penal Militar','Crimes militares por extensão',[DM],'extens.o|13\\.491',1],
   ['Processo Penal Militar','Processo militar e aplicação',[MM],'aplica..o do cppm|lei processual',0],['Processo Penal Militar','Polícia judiciária militar',[MM],'judici.ria militar',1],['Processo Penal Militar','IPM',[MM],'ipm',0],
   ['Processo Penal Militar','Ação penal militar',[MM],'a..o penal|den.ncia',0],['Processo Penal Militar','Prisão em flagrante',[MM],'flagrante',1],['Processo Penal Militar','Prisão preventiva',[MM],'preventiva',1],
   ['Processo Penal Militar','Menagem',[MM],'menagem',1],['Processo Penal Militar','Liberdade provisória e medidas de segurança',[MM],'liberdade provis|medidas? de seguran|livra',1],['Processo Penal Militar','Deserção e insubmissão',[MM],'deser..o|insubmiss',1],['Processo Penal Militar','Conselhos de Justiça',[MM],'conselho',0],
   ['Direitos Humanos','Conceito',[H],'conceito|dignidade',0],['Direitos Humanos','Evolução histórica',[H],'gera..es|dimens|evolu',1],['Direitos Humanos','Abrangência',[H],'abrang|horizontal|universal|vulner',1],
   ['Direitos Humanos','Sistema de proteção',[H],'sistema|onu',0],['Direitos Humanos','Convenção Americana',[H],'conven..o americana|san jos|s.o jos|cadh',1]
  ].map(function(x,i){return {id:'t'+(i+1),g:x[0],t:x[1],ms:x[2],re:x[3]?new RegExp(x[3],'i'):null,deep:x[4]};});
  var LEIS=TOP.slice(0,18).filter(function(t){return t.id!=='t3';});
  var MATS=[['Juros simples e compostos','juros'],['Porcentagem','porcent|aumento'],['Taxas de juros','taxa|poder de compra'],['Descontos','descont|valor atual'],['Regra de três','regra de tr'],['Proporção e divisão proporcional','propor'],['Números reais (MMC, MDC, frações)','opera|n.mer|fra..es']];
  var ORDEM_BIZU=['pm','dm','ex','ad','cf','pt','mm','mt','in','pp','dh','al'];
  var LEITURA={r_ad:[D,20,6],r_dm:[DM,60,18],r_cf:[C,30,10],r_dh:[H,35,11],r_mm:[MM,60,18]};

  function esc(x){return String(x==null?'':x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function today(){return localDateKey(new Date());}
  function st(){
    var c=S.ciclo;if(!c||typeof c!=='object')c=S.ciclo={on:true};
    if(c.on===undefined)c.on=true;c.shift=c.shift||0;
    ['done','pg','bz','bq','rv'].forEach(function(k){if(!c[k]||typeof c[k]!=='object')c[k]={};});
    c.mt=c.mt||0;c.lei=c.lei||0;return c;
  }
  function save(){try{SS();}catch(e){}}
  function active(k){k=k||today();return st().on&&k>=INI&&k<DATA_ALVO_PROVA;}
  function dayOf(k){var wd=dateFromKey(k||today()).getDay();return ((wd+6)%7+st().shift+70)%7+1;}
  function mark(id,on){var k=today(),d=st().done;d[k]=d[k]||{};if(on===false)delete d[k][id];else d[k][id]=Date.now();
    Object.keys(d).forEach(function(x){if(x<shiftDateKey(k,-30))delete d[x];});save();}
  function isDone(id){var d=st().done[today()];return !!(d&&d[id]);}
  function vespera(k){return k===shiftDateKey(DATA_ALVO_PROVA,-1);}

  // ---- questões
  function usable(q){return (typeof questionUsable!=='function'||questionUsable(q))&&!q.reviewOnly&&q.scope!=='review_only'&&!q.missingContext;}
  function match(q,ms,re,deep){if(ms.indexOf(q.m)<0)return false;if(!re)return true;return deep===2?re.test(q.a):re.test(q.a)||(!!deep&&re.test(q.e));}
  function pool(ms,re,deep){return QQ.filter(function(q){return match(q,ms,re,deep)&&usable(q);});}
  function pick(ms,re,deep,n,used){return priorityPick(pool(ms,re,deep),n,used||new Set());}
  function quiz(id,qs,after){
    if(!qs.length){if(typeof toast==='function')toast('Sem questões para este tópico.');return;}
    S.reviewActive=null;S._adaptiveContext=null;S._theoryContext=null;S._resumaoCtx=null;S._antiCtx=null;
    S.mode='review';S.sim=false;S.sq=qs;S.ci=0;S.sa=[];S.round=(S.round||0)+1;S._cicloCtx={id:id,sq:qs,after:after};
    sv('quiz');renderQ();
  }

  // ---- leitura do Resumão por página
  function chunksOf(m){return (window.RESUMAO_CHUNKS||[]).filter(function(c){return c.s[0].m===m;}).sort(function(a,b){return a.s[0].a-b.s[0].a;});}
  function nextPage(m){
    var p=st().pg[m];if(p)return p;
    var R=(S.resumao&&S.resumao.read)||{},cs=chunksOf(m);
    for(var i=0;i<cs.length;i++)if(!R[cs[i].id])return cs[i].s[0].a;
    return cs.length?cs[cs.length-1].s[0].b+1:1;
  }
  function lastPage(m){var cs=chunksOf(m);return cs.length?cs[cs.length-1].s[0].b:0;}
  function readTo(m,p){
    var c=st();c.pg[m]=p+1;S.resumao=S.resumao||{on:true,read:{},q:{}};S.resumao.read=S.resumao.read||{};
    chunksOf(m).forEach(function(x){if(x.s[0].b<=p&&!S.resumao.read[x.id])S.resumao.read[x.id]=Date.now();});save();
  }
  function readInfo(id){
    var x=LEITURA[id],m=x[0],a=nextPage(m),z=lastPage(m),fim=a>z,b=Math.min(z,a+x[2]-1);
    return {m:m,min:x[1],a:a,b:b,z:z,fim:fim,txt:fim?'Resumão concluído: releia o que marcou':'Resumão p. '+a+' a '+b+' (vai até '+z+')'};
  }

  // ---- bizus
  function blocks(){var B=window.PMAL_BIZUS||[],out=[];ORDEM_BIZU.forEach(function(id){B.forEach(function(b){if(b.id===id)b.blocks.forEach(function(x){out.push(Object.assign({file:b.file},x));});});});return out;}
  function pgs(x){return x.b-x.a+1;}
  function bizuToday(){
    var c=st(),k=today();if(c.bzDay&&c.bzDay.k===k&&c.bzDay.v===1)return c.bzDay.ids;
    var left=blocks().filter(function(x){return !c.bz[x.id];}),rem=left.reduce(function(n,x){return n+pgs(x);},0),days=1,d=k;
    while(d<FIM){d=shiftDateKey(d,1);days++;}
    var goal=rem/days,ids=[],n=0;for(var i=0;i<left.length&&n<goal*0.85;i++){ids.push(left[i].id);n+=pgs(left[i]);}
    c.bzDay={k:k,v:1,ids:ids};return ids;
  }
  function byId(id){var a=blocks();for(var i=0;i<a.length;i++)if(a[i].id===id)return a[i];return null;}
  function bizuInfo(){
    var ids=bizuToday(),bs=ids.map(byId).filter(Boolean),c=st(),done=bs.length?bs.every(function(x){return c.bz[x.id];}):true;
    var f={};bs.forEach(function(x){if(!f[x.file])f[x.file]=[x.a,x.b];f[x.file][1]=x.b;});
    return {bs:bs,done:done,n:bs.reduce(function(n,x){return n+pgs(x);},0),txt:bs.length?Object.keys(f).map(function(k){return k+' p. '+f[k][0]+'–'+f[k][1];}).join(' · '):'Todos os bizus lidos'};
  }

  // ---- revisão por tópicos (Dia 06)
  function revInfo(){
    var c=st(),k=today(),left=TOP.filter(function(t){return !c.rv[t.id];}),
        hoje=TOP.filter(function(t){return c.rv[t.id]&&localDateKey(new Date(c.rv[t.id]))===k;}).length,sess=0,d=k;
    while(d<=FIM){if(dayOf(d)===6)sess++;d=shiftDateKey(d,1);}
    var alvo=Math.ceil((left.length+hoje)/Math.max(1,sess));
    return {left:left,hoje:hoje,alvo:alvo,done:!left.length||hoje>=alvo,feitos:TOP.length-left.length};
  }

  // ---- montagem do dia
  function T(id,title,subtitle,minutes,extra){return Object.assign({id:'c7-'+id,cid:id,title:title,subtitle:subtitle,minutes:minutes,done:isDone(id),type:'ciclo'},extra||{});}
  function mat(){return MATS[st().mt%MATS.length];}
  function leisHoje(){var c=st(),o=[];for(var i=0;i<7;i++)o.push(LEIS[(c.lei+i)%LEIS.length]);return o;}
  function lei(id){var r=readInfo(id);return T(id,'Leitura: '+r.m,r.txt,r.min);}
  function coreTasks(k){
    k=k||today();var n=dayOf(k),o=[];
    if(vespera(k)){o.push(T('vesp','Véspera da prova','Só releitura leve: caixas de pegadinha dos bizus, documentos e descanso',30));return o;}
    if(n===1){o.push(T('port',P,'25 questões, todos os assuntos misturados',60),T('inf','Informática','25 questões, todos os tópicos juntos',60),lei('r_ad'),T('q_ad',D,'20 questões, todos os tópicos juntos',40),T('a_ad','Áudio da mentoria','Direito Administrativo (pode ser em 2x)',0));}
    else if(n===2){var x=mat();o.push(T('mat',M,'Tópico: '+x[0]+' · 15 questões, refazendo no papel',60),T('a_lg','Áudio da mentoria','Estatuto e Regulamento + Legislação Extravagante',0),T('q_pp',PP,'20 questões de inquérito policial e ação penal',40));}
    else if(n===3){o.push(T('port',P,'25 questões, todos os assuntos misturados',60),T('inf','Informática','25 questões, todos os tópicos juntos',60),T('q_lei','Leis da PM-AL e extravagantes','3 questões de cada: '+leisHoje().map(function(t){return t.t.replace(/ \(.*/,'');}).join(', '),45),T('a_mm','Áudio da mentoria',MM,0));}
    else if(n===4){o.push(lei('r_dm'),T('q_dm',DM,'12 questões',20),lei('r_cf'),T('q_cf',C,'15 questões, todos os tópicos juntos',30),lei('r_dh'),T('a_dm','Áudio da mentoria','Reta final de Direito Penal Militar',0));}
    else if(n===5){var y=mat();o.push(T('port',P,'25 questões, todos os assuntos misturados',60),T('mat',M,'Tópico: '+y[0]+' · 15 questões, refazendo no papel',60),lei('r_mm'),T('a_cf','Áudio da mentoria',C,0));}
    else if(n===6){var r=revInfo();o.push(T('rev','Revisão por tópicos','5 questões por tópico · '+r.hoje+' de '+r.alvo+' tópicos hoje · '+r.feitos+'/'+TOP.length+' no total',120,{done:r.done}));}
    else{o.push(T('sim','Simulado completo','Formato da prova, nota líquida',240,{done:isDone('sim')||!!(S.daily&&S.daily.sim)}),T('red','Redação da semana','1 dissertativa, corrigida pelos critérios da banca',60,{done:isDone('red')||!!(S.daily&&S.daily.red)}),T('cor','Correção do simulado','Entender o motivo de cada erro',45));}
    var b=bizuInfo();if(b.bs.length)o.push(T('bizu','Bizu do dia',b.txt+' · '+b.n+' págs',Math.max(10,Math.round(b.n*2)),{done:b.done}));
    return o;
  }
  function plan(all){
    var o=[],ce=(all||[]).filter(function(t){return t.item&&['recent','combat'].indexOf(t.item.kind)>=0&&!t.item.dsoBlocks;}),
        er=ce.filter(function(t){return t.item.kind==='combat';})[0]||ce[0],cd=(all||[]).filter(function(t){return t.type==='cards';})[0],
        an=(all||[]).filter(function(t){return t.type==='anti';})[0],ls=(all||[]).filter(function(t){return t.type==='reading';})[0];
    if(cd)o.push(cd);
    o=o.concat(coreTasks());
    if(er)o.push(Object.assign({},er,{title:'Caderno de erros',subtitle:er.title+(er.subtitle?' · '+er.subtitle.replace(/ · Revisão adaptativa$/,''):''),opt:true}));
    if(an)o.push(Object.assign({},an,{opt:true}));
    if(ls)o.push(Object.assign({},ls,{title:'Lei seca essencial',opt:true}));
    return o;
  }

  // ---- ações
  function run(id){
    id=String(id).replace(/^c7-/,'');
    var fim=function(){mark(id);};
    if(id==='s03e'||id==='s03b'){var ev=id==='s03e'?1:0;return quiz(id,(window.PMAL_S03||[]).filter(function(q){return q.err===ev;}),function(){mark(id);});}
    if(id==='port')return quiz(id,pick([P],null,0,25),fim);
    if(id==='inf')return quiz(id,pick([I],null,0,25),fim);
    if(id==='q_ad')return quiz(id,pick([D],null,0,20),fim);
    if(id==='q_cf')return quiz(id,pick([C],null,0,15),fim);
    if(id==='q_dm')return quiz(id,pick([DM],null,0,12),fim);
    if(id==='q_pp'){var u=new Set();return quiz(id,pick([PP],/inqu.rito/i,0,10,u).concat(pick([PP],/a..o penal/i,0,10,u)),fim);}
    if(id==='mat'){return quiz(id,pick([M],new RegExp(mat()[1],'i'),0,15),function(){if(!isDone('mat'))st().mt++;mark('mat');});}
    if(id==='q_lei'){var us=new Set(),qs=[];leisHoje().forEach(function(t){qs=qs.concat(pick(t.ms,t.re,t.deep,3,us));});return quiz(id,qs,function(){if(!isDone('q_lei'))st().lei=(st().lei+7)%LEIS.length;mark('q_lei');});}
    if(id==='sim')return openSimuladoSelector();
    if(id==='red')return window.gN('redacao');
    open(id);
  }
  function runTopics(ids){
    var us=new Set(),qs=[];ids.forEach(function(i){var t=TOP.filter(function(x){return x.id===i;})[0];if(t)qs=qs.concat(pick(t.ms,t.re,t.deep,5,us));});
    quiz('rev',qs,function(){ids.forEach(function(i){st().rv[i]=Date.now();});save();});
  }
  function runBlock(id){var b=byId(id);if(b)quiz('bq',pick([b.m],new RegExp(b.re,'i'),0,8),function(){st().bq[id]=Date.now();save();});}

  // ---- tela
  function fmt(k){var d=dateFromKey(k);return ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'][d.getDay()]+' '+String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0');}
  var RES={1:'Português · Informática · Administrativo',2:'Matemática · Legislação (áudio) · Processo Penal',3:'Português · Informática · Leis da PM-AL e extravagantes',4:'Penal Militar · Constitucional · Direitos Humanos',5:'Português · Matemática · Processo Penal Militar',6:'Revisão por tópicos',7:'Simulado · Redação · Correção'};
  function agenda(){var h='',k=today();while(k<DATA_ALVO_PROVA){var n=dayOf(k);h+='<div class="c7-ag'+(k===today()?' now':'')+'"><b>'+fmt(k)+'</b><span>'+(vespera(k)?'Véspera: revisão leve e descanso':'<i>Dia '+n+'</i> '+RES[n]+(k>='2027-01-11'&&k<='2027-01-15'?' · <em>+ Intensivo de reta final da mentoria</em>':''))+'</span></div>';k=shiftDateKey(k,1);}return h+'<div class="c7-ag now"><b>'+fmt(DATA_ALVO_PROVA)+'</b><span>PROVA</span></div>';}
  function blockRow(x){var c=st(),r=!!c.bz[x.id];return '<div class="c7-bl'+(r?' done':'')+'"><label><input type="checkbox" data-c7-bz="'+x.id+'"'+(r?' checked':'')+'><span><b>'+esc(x.t)+'</b><small>'+esc(x.file)+' · p. '+x.a+(x.b>x.a?'–'+x.b:'')+' · '+['','baixa','média','alta'][x.inc]+' incidência'+(c.bq[x.id]?' · questões ✓':'')+'</small></span></label><button type="button" class="c7-b" data-c7-bq="'+x.id+'">Questões</button></div>';}
  function card(t){
    var id=t.cid,h='<div class="c7-t'+(t.done?' done':'')+'" id="c7t-'+id+'"><div class="c7-h"><b>'+(t.done?'✓ ':'')+esc(t.title)+'</b>'+(t.minutes?'<em>'+(t.minutes>=60?Math.floor(t.minutes/60)+'h'+(t.minutes%60?String(t.minutes%60).padStart(2,'0'):''):t.minutes+' min')+'</em>':'')+'</div>';
    if(LEITURA[id]){
      var r=readInfo(id);
      h+='<p>'+(t.done?'Feito hoje. Na próxima vez, comece na p. '+r.a+'.':esc(r.txt)+'.'+(today()>='2027-01-01'?' A partir de janeiro, seu cronograma manda usar o Resumão Especial: siga a mesma matéria nele e marque só o tempo.':''))+'</p>';
      if(!t.done)h+='<div class="c7-r">'+(r.fim?'':'<label>Li até a p. <input type="number" inputmode="numeric" id="c7p-'+id+'" min="'+r.a+'" max="'+r.z+'" value="'+r.b+'"></label><button type="button" class="c7-b on" data-c7-read="'+id+'">Salvar leitura</button>')+'<button type="button" class="c7-b" data-c7-mark="'+id+'">Só marcar feito</button></div>';
      else h+='<button type="button" class="c7-b" data-c7-un="'+id+'">Desfazer</button>';
    } else if(id==='bizu'){
      h+='<p>Leia no seu PDF e marque. Os cartões do bloco entram nos flashcards.</p>'+bizuInfo().bs.map(blockRow).join('');
    } else if(id==='rev'){
      var v=revInfo(),nx=v.left.slice(0,4);
      h+='<p>'+esc(t.subtitle)+'</p>'+(nx.length?'<button type="button" class="c7-b on" data-c7-tops="'+nx.map(function(x){return x.id;}).join(',')+'">Próximos '+nx.length+' tópicos ('+nx.length*5+' questões)</button>':'<button type="button" class="c7-b" data-c7-zero="1">Recomeçar a lista</button>');
      var g='';h+='<details><summary>Escolher tópico</summary>'+TOP.map(function(x){var a=x.g!==g?'<h4>'+esc(x.g)+'</h4>':'';g=x.g;return a+'<button type="button" class="c7-c'+(st().rv[x.id]?' ok':'')+'" data-c7-tops="'+x.id+'">'+(st().rv[x.id]?'✓ ':'')+esc(x.t)+'</button>';}).join('')+'</details>';
    } else if(/^a_|^cor$|^vesp$/.test(id)){
      h+='<p>'+esc(t.subtitle)+'</p>'+(id==='cor'?'<button type="button" class="c7-b" data-ui-route="reviewhub">Abrir correções</button> ':'')+'<button type="button" class="c7-b'+(t.done?'':' on')+'" '+(t.done?'data-c7-un':'data-c7-mark')+'="'+id+'">'+(t.done?'Desfazer':id[0]==='a'?'Já ouvi':'Marcar feito')+'</button>';
    } else {
      h+='<p>'+esc(t.subtitle)+'</p><button type="button" class="c7-b'+(t.done?'':' on')+'" data-c7-run="'+id+'">'+(t.done?'Fazer mais':'Começar')+'</button>';
    }
    return h+'</div>';
  }
  function render(){
    var box=document.getElementById('c7-body');if(!box)return;
    var c=st(),n=dayOf(),all=blocks(),lb=all.filter(function(x){return c.bz[x.id];}),pt=all.reduce(function(a,x){return a+pgs(x);},0),pl=lb.reduce(function(a,x){return a+pgs(x);},0),op=box.querySelector('#c7-allb'),was=op&&op.open;
    if(!c.on){box.innerHTML='<p>Ciclo pausado: a plataforma voltou ao rodízio antigo.</p><button type="button" class="c7-b on" data-c7-onoff="1">Retomar o ciclo de 7 dias</button>';return;}
    var h='<div class="c7-top"><label>Hoje é o <select data-c7-day="1" aria-label="Dia do ciclo">'+[1,2,3,4,5,6,7].map(function(i){return '<option value="'+i+'"'+(i===n?' selected':'')+'>Dia 0'+i+'</option>';}).join('')+'</select></label><span>'+RES[n]+'</span></div>';
    h+='<div class="c7-t"><div class="c7-h"><b>Revisão do Simulado 03</b></div><p>Refaça o que errou e o que deixou em branco, com explicação em cada item.</p><button type="button" class="c7-b on" data-c7-run="s03e">24 erradas</button> <button type="button" class="c7-b" data-c7-run="s03b">11 em branco</button></div>';
    h+=coreTasks().map(card).join('');
    h+='<h3>Seu avanço</h3><div class="c7-av"><div><b>'+pl+'/'+pt+'</b>págs. de bizu</div><div><b>'+revInfo().feitos+'/'+TOP.length+'</b>tópicos revisados</div>'+[['Adm.',D],['DPM',DM],['Const.',C],['DH',H],['DPPM',MM]].map(function(x){var a=nextPage(x[1]),z=lastPage(x[1]);return '<div><b>'+(a>z?'✓':'p. '+a)+'</b>Resumão '+x[0]+(a>z?'':' (até '+z+')')+'</div>';}).join('')+'</div>';
    h+='<details id="c7-allb"'+(was?' open':'')+'><summary>Todos os bizus ('+lb.length+'/'+all.length+' blocos)</summary>'+ORDEM_BIZU.map(function(b){var bs=all.filter(function(x){return x.id.replace(/\d+$/,'')===b;});return bs.length?'<h4>'+esc(bs[0].m)+'</h4>'+bs.map(blockRow).join(''):'';}).join('')+'</details>';
    h+='<details><summary>Agenda até a prova</summary>'+agenda()+'</details><button type="button" class="c7-b c7-off" data-c7-onoff="1">Pausar o ciclo</button>';
    box.innerHTML=h;
  }
  function refresh(){render();try{if(window.PmalInterface&&PmalInterface.renderToday)PmalInterface.renderToday();}catch(e){}try{if(window.PmalDash)PmalDash.render(true);}catch(e){}try{checkDailyDone();}catch(e){}}
  function open(id){sv('ciclo');render();var el=id&&document.getElementById('c7t-'+id);if(el)el.scrollIntoView({block:'start'});else window.scrollTo(0,0);}

  function click(e){
    var b=e.target.closest&&e.target.closest('[data-c7-run],[data-c7-mark],[data-c7-un],[data-c7-read],[data-c7-bq],[data-c7-tops],[data-c7-zero],[data-c7-onoff]');if(!b)return;var d=b.dataset;
    if(d.c7Run)return run(d.c7Run);
    if(d.c7Bq)return runBlock(d.c7Bq);
    if(d.c7Tops)return runTopics(d.c7Tops.split(','));
    if(d.c7Mark)mark(d.c7Mark);
    else if(d.c7Un)mark(d.c7Un,false);
    else if(d.c7Zero){st().rv={};save();}
    else if(d.c7Onoff){st().on=!st().on;save();}
    else if(d.c7Read){var r=readInfo(d.c7Read),v=parseInt(document.getElementById('c7p-'+d.c7Read).value,10);if(!(v>=r.a&&v<=r.z)){toast('Digite uma página entre '+r.a+' e '+r.z+'.');return;}readTo(r.m,v);mark(d.c7Read);toast('Leitura salva até a p. '+v+'.');}
    refresh();
  }
  function change(e){
    var t=e.target;if(!t||!t.dataset)return;
    if(t.dataset.c7Bz){if(t.checked)st().bz[t.dataset.c7Bz]=Date.now();else delete st().bz[t.dataset.c7Bz];save();refresh();}
    if(t.dataset.c7Day){var c=st(),base=(dateFromKey(today()).getDay()+6)%7+1;c.shift=((+t.value-base)%7+7)%7;save();refresh();}
  }

  window.PmalCiclo={active:active,day:dayOf,tasks:plan,core:coreTasks,run:run,open:open,render:render,topics:TOP,pool:pool,
    chunkToday:function(){var n=dayOf(),m={1:D,4:DM,5:MM}[n];if(!m)return null;var p=nextPage(m),cs=chunksOf(m);for(var i=0;i<cs.length;i++)if(cs[i].s[0].b>=p)return cs[i].id;return null;}};

  // ---- integração com o que já existe
  var bs0=scheduleForDate;
  scheduleForDate=window.scheduleForDate=function(k){
    k=k||today();var b=bs0(k);if(!active(k))return b;var n=dayOf(k),s={1:[I,D],2:[M,PP],3:[I,E],4:[DM,C],5:[M,MM],6:[L,D],7:[]}[n];
    return Object.assign({},b,{subs:s.slice(),primary:s.slice(),maintenance:[],note:'Dia '+n+' do ciclo · '+RES[n],resumao:'ciclo',extra:n===7?'sim':null,extra2:n===7?'red':null});
  };
  var ds0=dailyStatus;
  dailyStatus=window.dailyStatus=function(){var r=ds0.apply(this,arguments);if(active()){var t=coreTasks();r.done=t.filter(function(x){return x.done;}).length;r.total=t.length;}return r;};
  var sr0=window.showRes;
  if(typeof sr0==='function')showRes=window.showRes=function(){var x=S._cicloCtx;S._cicloCtx=null;var r=sr0.apply(this,arguments);if(x&&x.sq===S.sq&&(S.sa||[]).length>=Math.min(x.sq.length,5)){x.after();refresh();}return r;};
  var rc0=renderCrono;
  renderCrono=window.renderCrono=function(){
    var r=rc0.apply(this,arguments);try{
      var on=active(),ad=document.getElementById('adaptive-card');if(ad)(ad.closest('details')||ad).style.display=on?'none':'';
      if(on){
        document.getElementById('crono-dayname').textContent='Dia '+dayOf()+' do ciclo';
        document.getElementById('crono-tasks').innerHTML=coreTasks().map(function(t){return taskRow(t.done,esc(t.title),esc(t.subtitle),'Abrir',"PmalCiclo.run('"+t.cid+"')");}).join('');
        document.getElementById('crono-week').innerHTML=agenda();
      }
    }catch(e){console.warn('Ciclo no cronograma:',e);}return r;
  };
  if(typeof document.createElement!=='function'||!document.head)return;
  document.addEventListener('click',click);document.addEventListener('change',change);
  var css=document.createElement('style');css.textContent=
   '.c7-top{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;margin-bottom:12px;font-weight:700}.c7-top span{color:var(--mut);font-weight:400;font-size:14px}.c7-top select{font:inherit;padding:8px 10px;border-radius:10px;background:var(--card,#1b1d18);color:var(--ink);border:1px solid var(--bd)}'+
   '.c7-t{border:1px solid var(--bd);border-radius:14px;padding:13px 14px;margin-bottom:10px;scroll-margin-top:80px}.c7-t.done{opacity:.72}.c7-h{display:flex;justify-content:space-between;gap:10px;font-size:16px}.c7-h em{font-style:normal;color:var(--mut);font-size:13px;white-space:nowrap}.c7-t p{margin:5px 0 10px;color:var(--mut);font-size:14px;line-height:1.45}'+
   '.c7-b{font:inherit;font-size:14px;font-weight:700;padding:10px 14px;min-height:42px;border-radius:11px;border:1px solid var(--bd);background:transparent;color:var(--ink);cursor:pointer}.c7-b.on{background:var(--gold,#c2b07a);border-color:transparent;color:#17180f}'+
   '.c7-r{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.c7-r label{font-size:14px}.c7-r input{width:76px;font:inherit;font-size:16px;padding:9px;border-radius:10px;border:1px solid var(--bd);background:transparent;color:var(--ink)}'+
   '.c7-bl{display:flex;gap:8px;align-items:center;justify-content:space-between;padding:9px 0;border-top:1px solid var(--bd)}.c7-bl label{display:flex;gap:10px;flex:1;min-width:0;cursor:pointer}.c7-bl input{width:20px;height:20px;margin-top:2px;flex:none;accent-color:var(--gold,#c2b07a)}.c7-bl b{display:block;font-size:14px}.c7-bl small{display:block;color:var(--mut);font-size:12px}.c7-bl.done b{color:var(--mut);text-decoration:line-through}.c7-bl .c7-b{font-size:13px;padding:8px 10px}'+
   '#c7-body details{margin-top:12px}#c7-body summary{padding:10px 0;font-weight:700;cursor:pointer}#c7-body h3{font-size:16px;margin:18px 0 8px}#c7-body h4{font-size:13px;color:var(--mut);margin:14px 0 6px}.c7-c{font:inherit;font-size:13px;padding:9px 11px;margin:0 6px 6px 0;border-radius:10px;border:1px solid var(--bd);background:transparent;color:var(--ink);cursor:pointer;text-align:left}.c7-c.ok{color:var(--mut)}'+
   '.c7-av{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px}.c7-av div{border:1px solid var(--bd);border-radius:11px;padding:10px;font-size:12px;color:var(--mut)}.c7-av b{display:block;font-size:17px;color:var(--ink)}'+
   '.c7-ag{display:flex;gap:10px;padding:9px 4px;border-bottom:1px solid var(--bd);font-size:14px;line-height:1.4}.c7-ag b{min-width:74px;white-space:nowrap}.c7-ag i{font-style:normal;font-weight:700}.c7-ag em{font-style:normal;color:var(--gold,#c2b07a)}.c7-ag.now{background:rgba(194,176,122,.1);border-radius:8px}.c7-off{margin-top:16px;width:100%}.dz-task.opt{opacity:.8}.dz-sep{list-style:none;font-size:12px;color:var(--mut);padding:10px 4px 2px}';
  document.head.appendChild(css);
})();
