(() => {
  'use strict';
  const copy = {
    skip:['Skip to workspace','Kalo te hapësira e punës','Премини на работниот простор'],
    portal:['DENTIST PORTAL DEMO','DEMO E PORTALIT DENTAR','ДЕМО НА СТОМАТОЛОШКИОТ ПОРТАЛ'],
    settings:['Display settings','Cilësimet e ekranit','Поставки за приказ'],
    language:['Language','Gjuha','Јазик'],
    theme:['Switch color theme','Ndrysho temën e ngjyrave','Промени ја темата на бои'],
    website:['Nexora website','Faqja e Nexora','Веб-страница на Nexora'],
    demoWorkspace:['DEMONSTRATION WORKSPACE','HAPËSIRË DEMONSTRIMI','ДЕМО РАБОТЕН ПРОСТОР'],
    headline:['A clearer way to manage cases.','Një mënyrë më e qartë për menaxhimin e rasteve.','Појасен начин за управување со случаи.'],
    subtitle:['Explore how a dentist could review a plan, request changes and track production in one place.','Shihni si një dentist mund të shqyrtojë planin, të kërkojë ndryshime dhe të ndjekë prodhimin në një vend.','Истражете како стоматологот може да прегледа план, побара промени и да го следи производството на едно место.'],
    contact:['Contact Nexora','Kontaktoni Nexora','Контактирајте со Nexora'],
    reset:['Reset demo','Rivendos demonstrimin','Ресетирај го демото'],
    demoTitle:['Only fictional sample cases','Vetëm raste fiktive për demonstrim','Само измислени примерни случаи'],
    demoNote:['This preview does not receive or store clinical files, patient records or real approvals. Interactions are saved only in this browser.','Ky demonstrim nuk pranon ose ruan skedarë klinikë, të dhëna pacientësh apo miratime të vërteta. Veprimet ruhen vetëm në këtë shfletues.','Овој преглед не прима и не чува клинички датотеки, податоци за пациенти или вистински одобренија. Активностите се зачувуваат само во овој прелистувач.'],
    counts:['Case counts','Numri i rasteve','Број на случаи'],
    cases:['Case library','Biblioteka e rasteve','Библиотека на случаи'],
    samples:['SAMPLES','SHEMBUJ','ПРИМЕРИ'],
    search:['Search sample cases','Kërko rastet shembull','Пребарај примерни случаи'],
    filter:['Filter by status','Filtro sipas statusit','Филтрирај по статус'],
    status:['Status','Statusi','Статус'],
    all:['All statuses','Të gjitha statuset','Сите статуси'],
    review:['Awaiting review','Në pritje të shqyrtimit','Чека преглед'],
    revision:['Revision requested','Rishikim i kërkuar','Побарана ревизија'],
    approved:['Approved','Miratuar','Одобрено'],
    production:['In production','Në prodhim','Во производство'],
    shipped:['Dispatched','Dërguar','Испратено'],
    countAll:['Total samples','Gjithsej shembuj','Вкупно примери'],
    countReview:['To review','Për shqyrtim','За преглед'],
    countActive:['In progress','Në proces','Во тек'],
    countShipped:['Dispatched','Të dërguara','Испратени'],
    synthetic:['Sample data for demonstration purposes','Të dhëna shembull vetëm për demonstrim','Примерни податоци за демонстрација'],
    footer:['Demonstration · No clinical data processing','Demonstrim · Pa përpunim të të dhënave klinike','Демонстрација · Без обработка на клинички податоци'],
    privacy:['Privacy','Privatësia','Приватност'],
    requestRevision:['Request a revision','Kërko rishikim','Побарај ревизија'],
    revisionNote:['Choose a sample request to experience the handoff. No clinical instruction will be sent.','Zgjidhni një kërkesë shembull për të provuar procesin. Nuk dërgohet asnjë udhëzim klinik.','Изберете пример за барање за да го испробате процесот. Нема да бидат испратени клинички инструкции.'],
    revisionType:['Example feedback','Komente shembull','Пример за повратни информации'],
    attachments:['Review attachment positions','Rishiko pozicionet e atashmenteve','Прегледај ги позициите на атачментите'],
    staging:['Review proposed staging','Rishiko fazat e propozuara','Прегледај ги предложените фази'],
    space:['Discuss available space','Diskuto hapësirën e disponueshme','Разгледајте го достапниот простор'],
    cancel:['Cancel','Anulo','Откажи'],
    confirmRevision:['Apply demo request','Zbato kërkesën demo','Примени демо барање'],
    close:['Close','Mbyll','Затвори'],
    c101:['Example A · Alignment','Shembulli A · Drejtim','Пример А · Порамнување'],
    c102:['Example B · Crowding','Shembulli B · Mbingjeshje','Пример Б · Збиеност'],
    c103:['Example C · Spacing','Shembulli C · Hapësira','Пример В · Растојание'],
    c104:['Example D · Refinement','Shembulli D · Korrigjim','Пример Г · Доработка'],
    full:['Full production','Prodhim i plotë','Целосно производство'],
    planning:['Planning only','Vetëm planifikim','Само планирање'],
    upper:['Upper arch','Harku i sipërm','Горна вилица'],
    both:['Both arches','Të dy harqet','Двете вилици'],
    stage:['Stage','Faza','Фаза'],
    stages:['Stages','Fazat','Фази'],
    planPreview:['Illustrative upper arch','Harku i sipërm ilustrues','Илустративна горна вилица'],
    diagram:['DEMO DIAGRAM','DIAGRAMË DEMO','ДЕМО ДИЈАГРАМ'],
    stageAdjust:['Explore the sample stages','Eksploro fazat shembull','Истражете ги примерните фази'],
    initial:['Initial','Fillestare','Почетна'],
    planned:['Illustrative final','Përfundimtare ilustruese','Илустративна завршна'],
    service:['Service','Shërbimi','Услуга'],
    arch:['Arch','Harku','Вилица'],
    timeline:['Case progress','Ecuria e rastit','Напредок на случајот'],
    intake:['Case registered','Rasti u regjistrua','Случајот е регистриран'],
    intakeDesc:['Sample records prepared','Të dhënat shembull janë përgatitur','Подготвени примерни записи'],
    plannedStep:['Plan prepared','Plani u përgatit','Планот е подготвен'],
    plannedDesc:['Illustrative plan available','Plani ilustrues është gati','Достапен илустративен план'],
    approveStep:['Dentist review','Shqyrtimi nga dentisti','Преглед од стоматолог'],
    approveDesc:['Demo approval or feedback','Miratim ose komente demo','Демо одобрување или повратни информации'],
    makingStep:['Fabrication','Prodhimi','Изработка'],
    makingDesc:['Example lab workflow','Shembull i procesit në laborator','Пример за лабораториски процес'],
    shipStep:['Delivery','Dërgesa','Испорака'],
    shipDesc:['Example handover','Dorëzim shembull','Пример за предавање'],
    digitalStep:['Digital handover','Dorëzim digjital','Дигитално предавање'],
    digitalDesc:['Model file preparation','Përgatitja e skedarëve të modeleve','Подготовка на датотеки со модели'],
    complete:['Completed','Përfunduar','Завршено'],
    next:['Up next','Në vazhdim','Следно'],
    current:['In progress','Në proces','Во тек'],
    reviewPlan:['Review this sample','Shqyrto këtë shembull','Прегледајте го примерот'],
    reviewDescription:['Try approving this fictional plan or selecting a sample revision request.','Provoni të miratoni këtë plan fiktiv ose të zgjidhni një kërkesë shembull për rishikim.','Испробајте одобрување на измислениот план или изберете пример за барање ревизија.'],
    approve:['Approve demo plan','Mirato planin demo','Одобри демо план'],
    reopen:['Reopen demo review','Rihap shqyrtimin demo','Повторно отвори демо преглед'],
    revisionSaved:['Sample revision request','Kërkesë shembull për rishikim','Пример за барање ревизија'],
    approvedNote:['This sample plan has been marked approved in your local demo.','Ky plan shembull është shënuar si i miratuar në demonstrimin tuaj lokal.','Овој примерен план е означен како одобрен во вашето локално демо.'],
    productionNote:['This sample shows how an in-production case could appear.','Ky shembull tregon pamjen e një rasti në prodhim.','Овој пример покажува како може да изгледа случај во производство.'],
    dispatchedNote:['This sample shows how a dispatched case could appear.','Ky shembull tregon pamjen e një rasti të dërguar.','Овој пример покажува како може да изгледа испратен случај.'],
    export:['Download sample brief','Shkarko përmbledhjen shembull','Преземи примерен бриф'],
    noMatch:['No matching sample cases.','Nuk ka raste shembull që përputhen.','Нема соодветни примерни случаи.'],
    noCase:['Select a sample case','Zgjidh një rast shembull','Изберете примерен случај'],
    clear:['Clear filters','Pastro filtrat','Исчисти ги филтрите'],
    toastApprove:['Demo plan approved in this browser.','Plani demo u miratua në këtë shfletues.','Демо планот е одобрен во овој прелистувач.'],
    toastRevision:['Demo revision request saved.','Kërkesa demo për rishikim u ruajt.','Зачувано е демо барањето за ревизија.'],
    toastReview:['Demo review reopened.','Shqyrtimi demo u rihap.','Демо прегледот е повторно отворен.'],
    toastReset:['Demo restored to its original samples.','Demonstrimi u rikthye te shembujt fillestarë.','Демото е вратено на почетните примери.'],
    exportHeading:['NEXORA · FICTIONAL SAMPLE BRIEF','NEXORA · PËRMBLEDHJE SHEMBULL FIKTIVE','NEXORA · ИЗМИСЛЕН ПРИМЕРЕН БРИФ'],
    exportNote:['For demonstration only. This is not a clinical record, treatment plan or approval.','Vetëm për demonstrim. Ky nuk është dokument klinik, plan trajtimi apo miratim.','Само за демонстрација. Ова не е клинички запис, план за лекување или одобрение.'],
    exported:['Sample brief downloaded.','Përmbledhja shembull u shkarkua.','Преземен е примерниот бриф.'],
    demoPage:['Nexora · Dentist portal demo','Nexora · Demo e portalit dentar','Nexora · Демо на стоматолошкиот портал']
  };
  const samples = [
    {id:'NX-DEMO-101',title:'c101',service:'full',arch:'both',stages:14,status:'review',revision:null},
    {id:'NX-DEMO-102',title:'c102',service:'planning',arch:'both',stages:20,status:'review',revision:null},
    {id:'NX-DEMO-103',title:'c103',service:'full',arch:'upper',stages:12,status:'production',revision:null},
    {id:'NX-DEMO-104',title:'c104',service:'full',arch:'both',stages:8,status:'shipped',revision:null}
  ];
  const storeKey = 'nx-portal-demo-v8';
  const allowedStatus = ['review','revision','approved','production','shipped'];
  const allowedRevisions = ['attachments','staging','space'];
  const langCodes = ['en','sq','mk'];
  const getStore = key => { try {return localStorage.getItem(key);} catch {return null;} };
  const setStore = (key,value) => { try {localStorage.setItem(key,value);} catch {} };
  const validLang = value => value !== null && /^[012]$/.test(value);
  const savedLang = getStore('nx-lang');
  const homePaths = ['index.html','sq/index.html','mk/index.html'];
  let incomingLang = -1;
  try {
    const current = new URL(window.location.href);
    incomingLang = langCodes.indexOf(current.searchParams.get('lang'));
    if (incomingLang < 0 && document.referrer) {
      const referrer = new URL(document.referrer);
      if (referrer.origin === current.origin) {
        incomingLang = homePaths.findIndex(path => {
          const homepage = new URL(path, current);
          const directory = new URL('./', homepage);
          return referrer.pathname === homepage.pathname || referrer.pathname === directory.pathname;
        });
      }
    }
  } catch {}
  let lang = incomingLang >= 0 ? incomingLang : validLang(savedLang) ? Number(savedLang) : /^sq/i.test(navigator.language) ? 1 : /^mk/i.test(navigator.language) ? 2 : 0;
  const t = key => copy[key]?.[lang] || copy[key]?.[0] || key;
  const el = id => document.getElementById(id);
  let cases = samples.map(example => ({...example}));
  try {
    const stored = JSON.parse(getStore(storeKey));
    if (stored && typeof stored === 'object') {
      cases.forEach(example => {
        const saved = stored[example.id];
        if (!saved || !['review','revision','approved'].includes(example.status)) return;
        if (allowedStatus.slice(0,3).includes(saved.status)) example.status=saved.status;
        if (example.status==='revision' && allowedRevisions.includes(saved.revision)) example.revision=saved.revision;
      });
    }
  } catch {}
  let selectedId=cases[0].id, stage=0, toastTimer=0, dialogCaseId=null;
  const currentCase = () => cases.find(example => example.id===selectedId);
  const save = () => setStore(storeKey,JSON.stringify(Object.fromEntries(cases.map(example => [example.id,{status:example.status,revision:example.revision}]))));
  const statusHTML = example => `<span class="status" data-status="${example.status}">${t(example.status)}</span>`;
  function applyLanguage() {
    document.documentElement.lang=langCodes[lang];
    document.title=t('demoPage');
    document.querySelectorAll('a[href]').forEach(link=>{
      const home=link.getAttribute('href').match(/^(?:sq\/|mk\/)?index\.html(#[^\s]*)?$/);
      if(home) link.setAttribute('href', homePaths[lang]+(home[1]||''));
    });
    document.querySelectorAll('[data-i]').forEach(node=>node.textContent=t(node.dataset.i));
    document.querySelectorAll('[data-a]').forEach(node=>node.setAttribute('aria-label',t(node.dataset.a)));
    document.querySelectorAll('[data-p]').forEach(node=>node.placeholder=t(node.dataset.p));
    document.querySelectorAll('[data-lang]').forEach(button=>button.setAttribute('aria-pressed',String(+button.dataset.lang===lang)));
    render();
  }
  function applyTheme(theme) {
    document.documentElement.dataset.theme=theme;
    el('theme').setAttribute('aria-pressed',String(theme==='light'));
    document.querySelector('meta[name="theme-color"]').content=theme==='light'?'#f5f4fa':'#0a0b16';
  }
  const icons = [
    '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8m-8 4h8m-8 4h4"/>',
    '<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>',
    '<path d="m4 8 8-4 8 4-8 4-8-4zm0 4 8 4 8-4m-16 4 8 4 8-4"/>',
    '<path d="M3 5h12v12H3V5zm12 5h3l3 3v4h-6m-9 1v1m13-1v1"/>'
  ];
  function stats() {
    const values=[
      ['countAll',cases.length],
      ['countReview',cases.filter(example=>example.status==='review').length],
      ['countActive',cases.filter(example=>['revision','approved','production'].includes(example.status)).length],
      ['countShipped',cases.filter(example=>example.status==='shipped').length]
    ];
    el('overview').innerHTML=values.map(([key,count],index)=>`<div class="metric"><div><span class="metric-count">${count}</span><span class="metric-label">${t(key)}</span></div><span class="metric-mark" aria-hidden="true"><svg viewBox="0 0 24 24">${icons[index]}</svg></span></div>`).join('');
  }
  function visibleCases() {
    const status=el('filter').value;
    const query=el('search').value.trim().toLocaleLowerCase(langCodes[lang]);
    return cases.filter(example=>(status==='all'||example.status===status)&&[example.id,t(example.title),t(example.service),t(example.status)].some(value=>value.toLocaleLowerCase(langCodes[lang]).includes(query)));
  }
  function renderList(list) {
    const container=el('case-list');
    if (!list.length) {
      container.innerHTML=`<div class="empty"><p>${t('noMatch')}</p></div>`;
      return;
    }
    container.innerHTML=list.map(example=>`<button type="button" class="case-row" data-id="${example.id}" aria-pressed="${selectedId===example.id}"><div class="case-row-top"><span>${example.id}</span><span>${example.stages} ${t('stages').toLowerCase()}</span></div><strong>${t(example.title)}</strong><small>${t(example.service)}</small>${statusHTML(example)}</button>`).join('');
  }
  function arch() {
    const teeth=Array.from({length:14},(_,index)=>{
      const molar=index<3||index>10, front=Math.abs(index-6.5)<2.3;
      const w=front?24:molar?32:27, h=molar?31:30;
      const contour=`M${-w/2+5} ${-h/2} Q0 ${-h/2-3} ${w/2-5} ${-h/2} Q${w/2+1} ${-h/2+1} ${w/2} -3 L${w/2-1} ${h/2-5} Q${w/2-1} ${h/2} 0 ${h/2} Q${-w/2+1} ${h/2} ${-w/2+1} ${h/2-6} L${-w/2} -3 Q${-w/2-1} ${-h/2+2} ${-w/2+5} ${-h/2}Z`;
      return `<g class="tooth" data-tooth="${index}"><path d="${contour}"/><path d="M${-w/3} -3 Q0 -9 ${w/3} -3 M0 -8 Q4 0 0 8"/></g>`;
    }).join('');
    return `<svg class="arch-model" viewBox="0 0 400 245" aria-hidden="true"><defs><linearGradient id="tooth-grad" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e0d7f9" stop-opacity=".95"/><stop offset=".45" stop-color="#9a91d0" stop-opacity=".8"/><stop offset="1" stop-color="#525f9b" stop-opacity=".85"/></linearGradient></defs><path class="datum" d="M200 24V225M55 112H345"/><path class="guide" d="M68 45C63 120 91 211 200 222C309 211 337 120 332 45L293 48C296 102 276 169 200 180C124 169 104 102 107 48Z"/>${teeth}</svg>`;
  }
  function showStage() {
    const example=currentCase();
    if(!example||!el('stage')) return;
    const fraction=stage/example.stages;
    const seed=Number(example.id.slice(-1));
    document.querySelectorAll('[data-tooth]').forEach(node=>{
      const index=Number(node.dataset.tooth), angle=(5+index*170/13)*Math.PI/180;
      const x=200+128*Math.cos(angle)+(1-fraction)*Math.sin(index*2.4+seed)*7;
      const y=48+151*Math.sin(angle)+(1-fraction)*Math.cos(index*1.8+seed)*7;
      const rot=90-angle*180/Math.PI+(1-fraction)*Math.sin(index*1.9+seed)*15;
      node.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${rot.toFixed(1)}deg)`;
    });
    el('stage-counter').textContent=String(stage).padStart(2,'0')+' / '+String(example.stages).padStart(2,'0');
    el('stage').setAttribute('aria-valuetext',t('stage')+' '+stage+' / '+example.stages);
  }
  function timeline(example) {
    const position=({review:2,revision:2,approved:3,production:3,shipped:5})[example.status];
    const steps=[['intake','intakeDesc'],['plannedStep','plannedDesc'],['approveStep','approveDesc']];
    if (example.service==='full') steps.push(['makingStep','makingDesc'],['shipStep','shipDesc']);
    else steps.push(['digitalStep','digitalDesc']);
    return `<div class="timeline"><h3>${t('timeline')}</h3><ol>${steps.map(([title,desc],index)=>{
      const state=index<position?'completed':index===position?'active':'pending';
      const description=t(desc)+' · '+t(state==='completed'?'complete':state==='active'?'current':'next');
      return `<li class="${state}"><span class="timeline-dot" aria-hidden="true">${state==='completed'?'✓':index+1}</span><div><strong>${t(title)}</strong><p>${description}</p></div></li>`;
    }).join('')}</ol></div>`;
  }
  function actionCard(example) {
    let intro=t('reviewDescription'), buttons='';
    if(example.status==='review'){
      buttons=`<button type="button" data-action="approve" class="primary-button">${t('approve')}</button><button type="button" data-action="revision" class="secondary-button">${t('requestRevision')}</button>`;
    } else if(example.status==='revision'||example.status==='approved'){
      intro=example.status==='revision'?t('revisionSaved')+' — '+t(example.revision||'staging'):t('approvedNote');
      buttons=`<button type="button" data-action="reopen" class="primary-button">${t('reopen')}</button>`;
    } else {
      intro=t(example.status==='production'?'productionNote':'dispatchedNote');
    }
    return `<div class="action-card"><h3>${t('reviewPlan')}</h3><p>${intro}</p><div class="button-stack">${buttons}<button type="button" data-action="export" class="secondary-button">${t('export')}</button></div></div>`;
  }
  function renderDetail(example) {
    const detail=el('case-detail');
    if(!example){
      detail.innerHTML=`<div class="empty"><h2 id="detail-title">${t('noCase')}</h2><button type="button" data-action="clear" class="ghost-button">${t('clear')}</button></div>`;
      return;
    }
    stage=Math.min(example.stages,stage);
    detail.innerHTML=`<div class="detail-head"><div><div class="detail-code">${example.id}</div><h2 id="detail-title" tabindex="-1">${t(example.title)}</h2><p>${t(example.service)}</p></div>${statusHTML(example)}</div><div class="detail-body"><div class="viewer"><div class="viewer-visual"><div class="viewer-top"><span class="pill">${t('diagram')}</span><span>${t('planPreview')}</span></div>${arch()}</div><div class="viewer-control"><label for="stage"><span>${t('stageAdjust')}</span><span id="stage-counter">${stage} / ${example.stages}</span></label><input id="stage" type="range" min="0" max="${example.stages}" step="1" value="${stage}"><div class="range-labels"><span>${t('initial')}</span><span>${t('planned')}</span></div></div></div><div class="detail-meta"><div><span>${t('service')}</span><strong>${t(example.service)}</strong></div><div><span>${t('arch')}</span><strong>${t(example.arch)}</strong></div><div><span>${t('stages')}</span><strong>${example.stages}</strong></div></div><div class="timeline-actions">${timeline(example)}${actionCard(example)}</div></div>`;
    showStage();
    el('stage').addEventListener('input',event=>{stage=Number(event.target.value);showStage();});
  }
  function render() {
    stats();
    const list=visibleCases();
    if(!list.some(example=>example.id===selectedId)){
      selectedId=list[0]?.id||null;
      stage=0;
    }
    renderList(list);
    renderDetail(currentCase());
  }
  function toast(key) {
    const node=el('toast');
    node.textContent=t(key);
    node.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer=setTimeout(()=>node.classList.remove('visible'),3600);
  }
  function transition(example,status,feedback=null) {
    if (!example || !['review','revision','approved'].includes(example.status)) return;
    example.status=status;
    example.revision=feedback;
    selectedId=example.id;
    if(!visibleCases().some(item=>item.id===selectedId)){
      el('filter').value='all';
      el('search').value='';
    }
    save();
    render();
    el('detail-title')?.focus();
    toast(({review:'toastReview',revision:'toastRevision',approved:'toastApprove'})[status]);
  }
  function exportBrief(example) {
    const lines=[t('exportHeading'),t('exportNote'),'',
      example.id,t(example.title),
      t('service')+' — '+t(example.service),
      t('arch')+' — '+t(example.arch),
      t('stages')+' — '+example.stages,
      t('stage')+' — '+stage+'/'+example.stages,
      t('status')+' — '+t(example.status)];
    if(example.revision) lines.push(t('revisionSaved')+' — '+t(example.revision));
    const url=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'}));
    const link=document.createElement('a');
    link.href=url;
    link.download=example.id+'-fictional-brief.txt';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),500);
    toast('exported');
  }
  const dialog=el('revision-dialog');
  function closeDialog(){
    if(dialog.open){
      if(typeof dialog.close==='function') dialog.close();
      else dialog.removeAttribute('open');
    }
    dialogCaseId=null;
  }
  el('case-list').addEventListener('click',event=>{
    const button=event.target.closest('[data-id]');
    if(!button)return;
    if(selectedId!==button.dataset.id){selectedId=button.dataset.id;stage=0;}
    render();
    el('case-list').querySelector('[data-id="'+selectedId+'"]')?.focus();
  });
  el('case-detail').addEventListener('click',event=>{
    const action=event.target.closest('[data-action]')?.dataset.action;
    const example=currentCase();
    if(action==='clear'){el('filter').value='all';el('search').value='';render();el('search').focus();}
    if(!example)return;
    if(action==='approve')transition(example,'approved');
    if(action==='reopen')transition(example,'review');
    if(action==='revision'&&example.status==='review'){
      dialogCaseId=example.id;el('revision-type').value='attachments';
      if(typeof dialog.showModal==='function') dialog.showModal();
      else dialog.setAttribute('open','');
    }
    if(action==='export')exportBrief(example);
  });
  el('revision-form').addEventListener('submit',event=>{
    event.preventDefault();
    const example=cases.find(item=>item.id===dialogCaseId),feedback=el('revision-type').value;
    closeDialog();
    if(example?.status==='review'&&allowedRevisions.includes(feedback))transition(example,'revision',feedback);
  });
  el('cancel').addEventListener('click',closeDialog);
  el('cancel-icon').addEventListener('click',closeDialog);
  dialog.addEventListener('cancel',()=>{dialogCaseId=null;});
  el('search').addEventListener('input',render);
  el('filter').addEventListener('change',render);
  el('reset').addEventListener('click',()=>{
    cases=samples.map(example=>({...example}));
    selectedId=cases[0].id;
    stage=0;
    el('filter').value='all';
    el('search').value='';
    save();render();toast('toastReset');
  });
  document.querySelectorAll('[data-lang]').forEach(button=>button.addEventListener('click',()=>{
    lang=Number(button.dataset.lang);setStore('nx-lang',String(lang));
    try {
      const url=new URL(window.location.href);
      url.searchParams.set('lang',langCodes[lang]);
      window.history.replaceState(null,'',url);
    } catch {}
    applyLanguage();
  }));
  el('theme').addEventListener('click',()=>{
    const theme=document.documentElement.dataset.theme==='light'?'dark':'light';
    applyTheme(theme);setStore('nx-theme',theme);
  });
  window.addEventListener('storage',event=>{
    if(event.key==='nx-lang'&&validLang(event.newValue)){lang=Number(event.newValue);applyLanguage();}
    if(event.key==='nx-theme')applyTheme(event.newValue==='light'?'light':'dark');
  });
  applyTheme(getStore('nx-theme')==='light'?'light':'dark');
  if(incomingLang>=0)setStore('nx-lang',String(lang));
  applyLanguage();
})();
