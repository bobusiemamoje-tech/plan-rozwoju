{
const B=window.PlanAndroid,$=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const I=Object.entries({dzis:'<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/>',plan:'<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>',dodaj:'<path d="M12 4v16M4 12h16"/>',wiecej:'<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="4"/>',ok:'<path d="M4 12l6 6L20 6"/>',down:'<path d="M5 9l7 7 7-7"/>',no:'<path d="M6 6l12 12M18 6L6 18"/>',right:'<path d="M9 5l7 7-7 7"/>',left:'<path d="M15 5l-7 7 7 7"/>',link:'<path d="M8 16L18 6M9 6h9v9"/>'}).reduce((o,[k,v])=>(o[k]=`<svg viewBox="0 0 24 24" aria-hidden="true">${v}</svg>`,o),{});
let DATA={},bad=false;try{DATA=JSON.parse(B.load()||'{}')}catch{}
let plan,prog,custom,rev,revDay,ses=null,view='dzis',cur=null,tab='lekcja',open=null,edit=false,timer=0,from='dzis';
// Układ zapisu jak w wersjach 1.1-1.3: state/plan, progress/<temat>, topics/<temat>
function read(){const s=DATA['state/plan']||{};plan={start:s.start||'2027-01-04',order:s.order||[],hidden:s.hidden||[],buf:s.buf||{}};prog={};custom={};rev={};const y=DATA['state/review']||{};revDay={day:y.day||0,n:y.n||0,streak:y.streak||0,last:y.last||0};
for(const k in DATA){const id=k.slice(k.indexOf('/')+1),v=DATA[k];if(k.startsWith('progress/'))prog[id]={id,done:v.done||{},notes:v.notes||{},extra:v.extra||{},fb:v.fb||{}};
if(k.startsWith('review/'))rev[id]={id,q:v.q||{}};
if(k.startsWith('topics/')){try{const weeks=JSON.parse(v.weeksJson);if(Array.isArray(weeks)&&weeks.length)custom[id]={id,name:v.name,weeks,custom:true,created:v.created}}catch{}}}}
const save=(k,v)=>{DATA[k]=v;bad=!B.save(JSON.stringify(DATA));return !bad};
const P=id=>prog[id]||(prog[id]={id,done:{},notes:{},extra:{},fb:{}}),saveP=id=>save('progress/'+id,P(id)),savePlan=()=>save('state/plan',plan);
const own=()=>Object.values(custom).sort((a,b)=>(a.created||0)-(b.created||0));
const color=t=>{const i=BASE.findIndex(b=>b.id===t.id);return 'k'+(i>=0?BASE[i].c:[8,9,4,5,6,7,2,0][own().findIndex(o=>o.id===t.id)%8])};
const all=()=>{const p=t=>{const i=plan.order.indexOf(t.id);return i<0?999:i};return [...BASE,...own()].map((t,i)=>[t,i]).sort((a,b)=>p(a[0])-p(b[0])||a[1]-b[1]).map(x=>x[0])};
const shown=()=>all().filter(t=>!plan.hidden.includes(t.id));
const items=(t,w)=>(t.weeks[w].ex||[]).map((e,i)=>({k:w+'-'+i,q:e[0],a:e[1]})).concat((P(t.id).extra[w]||[]).map(e=>({k:w+'-x'+e.id,q:e.q,x:e.id})));
const cnt=(t,w)=>{const a=items(t,w),d=P(t.id).done;return a.length?[a.filter(e=>d[e.k]).length,a.length]:[d[w+'-w']?1:0,1]};
const sum=t=>t.weeks.reduce((s,_,w)=>{const c=cnt(t,w);return [s[0]+c[0],s[1]+c[1]]},[0,0]);
const full=(t,w)=>{const c=cnt(t,w);return c[0]===c[1]};
const day=n=>{const [y,m,d]=plan.start.split('-').map(Number);return new Date(y,m-1,d+n)},fmt=d=>d.toLocaleDateString('pl-PL',{day:'numeric',month:'short'});
// Tydzień zapasu po temacie: domyślnie po tematach z listy, użytkownik może go włączyć lub wyłączyć. Po ostatnim temacie nie ma sensu.
const ZAPAS=['agenci','sql','automate','py'],hasBuf=t=>plan.buf[t.id]??ZAPAS.includes(t.id);
const buf=(t,ts=shown())=>hasBuf(t)&&t!==ts[ts.length-1];
const weeksAll=()=>{const ts=shown();return ts.reduce((s,t)=>s+t.weeks.length+(buf(t,ts)?1:0),0)};
const flat=()=>{let n=0;const ts=shown();return ts.flatMap(t=>{const a=t.weeks.map((w,i)=>({t,w,i,n:n++}));if(buf(t,ts))n++;return a})};
const next=()=>flat().find(o=>!full(o.t,o.i));
const pct=c=>c[1]?Math.round(c[0]/c[1]*100):0;

function dzis(){const o=next(),ts=shown(),s=ts.reduce((a,t)=>{const c=sum(t);return [a[0]+c[0],a[1]+c[1]]},[0,0]);
let a=0;const g=s[1]?ts.map(t=>{const d=sum(t)[0]/s[1]*100,r=`var(--${color(t)}) ${a}% ${a+d}%`;a+=d;return d?r:''}).filter(Boolean):[];
const now=new Date(),wait=day(0)>now;
$('s-dzis').innerHTML=`<h1>Plan rozwoju</h1>${bad?'<p>Nie udało się zapisać ostatniej zmiany. Sprawdź wolne miejsce w telefonie.</p>':''}${o?`<button class="hero ${color(o.t)}" data-go="${esc(o.t.id)}" data-w="${o.i}"><span>${esc(o.t.name)}, tydzień ${o.n+1}</span><b>${esc(o.w.t)}</b>${o.w.goal?`<p>${esc(o.w.goal)}</p>`:''}<em>${cnt(o.t,o.i)[0]?'Kontynuuj':'Otwórz lekcję'}${I.right}</em></button>`:ts.length?'<div class="box k4"><h2>Wszystko zrobione</h2><p>Plan ukończony. Możesz dodać nowy temat.</p></div>':'<div class="box k0"><h2>Plan jest pusty</h2><p>Dodaj temat albo przywróć usunięty na ekranie Plan.</p></div>'}
<div class="all"><div class="ring" style="background:conic-gradient(${[...g,`var(--line) ${a}% 100%`].join(',')})"><span>${pct(s)}%</span></div><div><b>${s[0]} z ${s[1]} ćwiczeń</b><p class="dim">${wait?'Start '+fmt(day(0))+', koniec ':'Koniec '}${fmt(day(weeksAll()*7-1))}</p></div></div>
${ts.length?revCard():''}
<h2>Twoje tematy</h2><div class="tiles">${ts.map(t=>{const c=sum(t);return `<button class="tile ${color(t)}" data-topic="${esc(t.id)}"><b>${esc(t.name)}</b><small>${c[0]} z ${c[1]}</small><span class="bar"><i style="width:${pct(c)}%"></i></span></button>`}).join('')}</div>`}

// Powtórki: 5 pytań dziennie z tygodni, w których odhaczono choć jedno ćwiczenie.
// Dobra odpowiedź odsuwa pytanie o kolejny odstęp, zła cofa je na początek.
const GAP=[1,3,7,14,30,60],DAILY=5,today=()=>{const d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const bank=()=>shown().flatMap(t=>t.weeks.flatMap((w,i)=>{if(!cnt(t,i)[0])return [];const b=(PYT[t.id]||[])[i]||w.quiz;
return b?.length?b.map((q,j)=>({t,k:i+'-'+j,q:q[0],o:q.slice(1,4),x:q[4]})):(w.ex||[]).map((e,j)=>e[1]&&{t,k:i+'-c'+j,q:e[0],x:e[1],card:1}).filter(Boolean)}));
const mem=o=>rev[o.t.id]?.q[o.k];
function pick(n,extra){const d=today(),mix=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),b=mix(bank());
const due=b.filter(o=>mem(o)&&mem(o).d<=d).sort((a,b)=>mem(a).d-mem(b).d||mem(a).b-mem(b).b),fresh=b.filter(o=>!mem(o));
const later=extra?b.filter(o=>mem(o)&&mem(o).d>d).sort((a,b)=>mem(a).d-mem(b).d):[];return [...due,...fresh,...later].slice(0,n)}
const doneToday=()=>revDay.day===today()?revDay.n:0;
const streak=()=>revDay.last>=today()-1?revDay.streak:0;
const days=n=>n===1?'1 dzień':n+' dni';
function start(extra){const l=pick(extra?DAILY:Math.max(1,DAILY-doneToday()),extra);if(!l.length)return;keep();ses={l,i:0,ok:0,bad:[],pick:null,n:l.length,opt:null};go('powtorka')}
function grade(good){const o=ses.l[ses.i],first=!o.again,m=mem(o)||{b:0,d:0},d=today();
if(first){const r=rev[o.t.id]||(rev[o.t.id]={id:o.t.id,q:{}});if(!good)r.q[o.k]={b:0,d:d+1};else if(m.d<=d)r.q[o.k]={b:Math.min(m.b+1,GAP.length-1),d:d+GAP[m.b]}; // przed terminem dobra odpowiedź nic nie zmienia
save('review/'+o.t.id,r);
if(revDay.day!==d){revDay.day=d;revDay.n=0}revDay.n++;if(good)ses.ok++;else ses.bad.push(o)}
if(!good)ses.l.push({...o,again:1});
if(first&&ses.i===ses.n-1&&revDay.last!==d){revDay.streak=revDay.last===d-1?revDay.streak+1:1;revDay.last=d}
if(first)save('state/review',revDay)}
function revCard(){const n=doneToday(),l=pick(DAILY-n),fin=n>=DAILY||(revDay.last===today()&&!l.length);
return `<div class="box k8 rv"><h2>Powtórka dnia</h2>${fin?`<p>Zrobione na dziś. Seria: ${days(streak())}.</p><button data-rev="more">Jeszcze 5 pytań</button>`:l.length?`<p>${l.length===1?'1 pytanie':l.length<5?l.length+' pytania':l.length+' pytań'} z tego, co już przerobiłeś.${streak()?' Seria: '+days(streak())+'.':''}</p><button class="main" data-rev="go">${n?'Dokończ':'Zacznij'}</button>`:bank().length?'<p>Na dziś nic nie czeka. Nowe pytania pojawią się po kolejnych ćwiczeniach.</p>':'<p>Odhacz pierwsze ćwiczenie, a pojawią się tu krótkie pytania z tej lekcji.</p>'}</div>`}
function powtorka(){const s=ses,el=$('s-powtorka');if(!s){el.innerHTML='';view='dzis';dzis();return}
const top=`<div class="lh"><button class="back" data-nav="dzis">${I.left}Dziś</button><h1>Powtórka</h1><div class="bar"><i style="width:${Math.min(100,s.i/s.l.length*100)}%"></i></div></div>`;
if(s.i>=s.l.length){el.innerHTML=top+`<h2>${s.ok} z ${s.n} za pierwszym razem</h2><p>Seria: ${days(streak())}.</p>${s.bad.length?`<h2>Wrócą jutro</h2>${s.bad.map(o=>`<div class="ex ${color(o.t)}"><b>${esc(o.q)}</b>${o.card?'':`<p>${esc(o.o[0])}. ${esc(o.x)}</p>`}</div>`).join('')}`:'<p>Wszystko dobrze. Te pytania wrócą po coraz dłuższych przerwach.</p>'}<div class="pn"><button data-rev="more">Jeszcze 5</button><button class="main" data-nav="dzis">Gotowe</button></div>`;return}
const o=s.l[s.i];if(!s.opt&&!o.card)s.opt=[0,1,2].map(i=>[Math.random(),i]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);const a=s.pick!==null;
el.innerHTML=top+`<p class="dim" style="margin-top:18px">${esc(o.t.name)}${o.again?', jeszcze raz':''}</p><h2 class="qq">${esc(o.q)}</h2>${o.card?(a?`<div class="sol" style="background:var(--s)">${esc(o.x)}</div><div class="pn"><button data-card="0">Jeszcze nie umiem</button><button class="main" data-card="1">Umiem</button></div>`:'<p>Odpowiedz w myślach, a potem sprawdź.</p><div class="pn"><button class="main" data-card="show">Pokaż odpowiedź</button></div>'):
s.opt.map(i=>`<button class="op ${a?(i===0?'good':i===s.pick?'bad':''):''}" data-ans="${i}" ${a?'disabled':''}>${esc(o.o[i])}${a&&i===0?I.ok:a&&i===s.pick?I.no:''}</button>`).join('')+(a?`<div class="why" role="status"><b>${s.pick===0?'Dobrze.':'Nie tym razem.'}</b> ${esc(o.x)}</div><div class="pn"><button class="main" data-rev="next">Dalej</button></div>`:'')}`}
const step=()=>{ses.i++;ses.pick=null;ses.opt=null;draw();scrollTo(0,0)};

function planV(){const ts=shown();let n=0;const g=all().filter(t=>plan.hidden.includes(t.id));
$('s-plan').innerHTML=`<div class="row" style="justify-content:space-between;margin-bottom:14px"><h1 style="margin:0">Plan</h1><button data-op="edit">${edit?'Gotowe':'Zmień układ'}</button></div>${edit?`<div class="field"><label for="start">Początek nauki</label><input type="date" id="start" value="${esc(plan.start)}"></div>`:''}
${ts.map((t,i)=>{const s=n,op=!edit&&open===t.id;n+=t.weeks.length;const e=n,z=buf(t,ts);if(z)n++;return `<div class="topic ${color(t)}"><button class="th" data-open="${esc(t.id)}" aria-expanded="${op}"><b>${esc(t.name)}</b><small>${fmt(day(s*7))} – ${fmt(day(e*7-1))}, ${pct(sum(t))}%</small>${edit?'':I.down}</button>${edit?`<div class="ops"><button data-op="up" data-id="${esc(t.id)}" ${i?'':'disabled'}>Wyżej</button><button data-op="down" data-id="${esc(t.id)}" ${i<ts.length-1?'':'disabled'}>Niżej</button><button data-op="hide" data-id="${esc(t.id)}">Usuń</button></div>${i<ts.length-1?`<label class="sw zs">Tydzień zapasu po tym temacie<input type="checkbox" data-buf="${esc(t.id)}" ${hasBuf(t)?'checked':''}></label>`:''}`:''}${op?t.weeks.map((w,j)=>{const c=cnt(t,j),f=full(t,j);return `<button class="wk ${f?'full':''}" data-go="${esc(t.id)}" data-w="${j}"><span>${f?I.ok:s+j+1}</span><span><b>${esc(w.t)}</b><small>od ${fmt(day((s+j)*7))}, ${c[0]} z ${c[1]}</small></span>${I.right}</button>`}).join(''):''}</div>${z&&!edit?`<div class="zap"><b>Tydzień zapasu</b> ${fmt(day(e*7))} – ${fmt(day(e*7+6))}. Nadrób zaległości albo odpocznij.</div>`:''}`}).join('')||'<p>Plan jest pusty.</p>'}
${g.length?`<h2>Usunięte</h2><div class="row">${g.map(t=>`<button data-op="back" data-id="${esc(t.id)}">Przywróć: ${esc(t.name)}</button>`).join('')}</div>`:''}`}

function lekcja(){const f=flat(),at=f.findIndex(o=>o.t.id===cur.id&&o.i===cur.w);if(at<0){go('plan');return}const {t,w,i,n}=f[at],p=P(t.id),ex=items(t,i),links=(w.links||[]).filter(l=>/^https:\/\//.test(l[1])),c=cnt(t,i);
let h='';if(tab==='lekcja')h=(w.learn||[]).map((l,j)=>`<div class="pt"><i>${j+1}</i><span>${esc(l)}</span></div>`).join('')+(w.code?`<h2>Przykład</h2><pre tabindex="0">${esc(w.code)}</pre>`:'')+(links.length?`<h2>Materiały</h2>${links.map(l=>`<a class="link" href="${esc(l[1])}">${I.link}<span>${esc(l[0])}</span></a>`).join('')}${t.custom?'<p class="dim">Linki znalazł Claude. Sprawdź, czy są aktualne.</p>':''}`:'')||'<p class="dim">Ten tydzień nie ma lekcji. Dodaj własne ćwiczenia i notatki.</p>';
if(tab==='cwiczenia')h=(ex.length?ex:[{k:i+'-w',q:'Tydzień ukończony'}]).map((e,j)=>`<div class="ex"><label><span class="bx"><input type="checkbox" id="c${j}" data-k="${esc(e.k)}" ${p.done[e.k]?'checked':''}>${I.ok}</span><span class="q">${esc(e.q)}</span></label>${e.a?`<details><summary>Pokaż rozwiązanie</summary><div class="sol">${esc(e.a)}</div></details>`:''}${e.x?`<button data-x="${esc(e.x)}" style="margin:10px 0 0 42px;background:var(--bg)">Usuń</button>`:''}</div>`).join('')+`<form id="exf" class="row"><input id="exq" maxlength="500" aria-label="Własne ćwiczenie lub link" placeholder="Własne ćwiczenie lub link" style="flex:1 1 180px;width:auto"><button>Dodaj</button></form>`;
if(tab==='notatki')h=`<div class="field"><label for="note">Moje rozwiązania i notatki</label><textarea id="note" maxlength="12000" style="min-height:240px">${esc(p.notes[i]||'')}</textarea></div><button id="check">Wyślij do sprawdzenia w Claude</button><p id="cmsg" class="dim" role="status"></p>`;
const T=[['lekcja','Lekcja'],['cwiczenia',`Ćwiczenia ${c[0]}/${c[1]}`],['notatki','Notatki']];
$('s-lekcja').className=color(t);$('s-lekcja').innerHTML=`<div class="lh"><button class="back" data-back="1">${I.left}${esc(t.name)}</button><p>Tydzień ${n+1}, od ${fmt(day(n*7))}</p><h1>${esc(w.t)}</h1>${w.goal?`<p>${esc(w.goal)}</p>`:''}</div><div class="tabs" role="tablist">${T.map(x=>`<button role="tab" data-tab="${x[0]}" aria-selected="${tab===x[0]}">${x[1]}</button>`).join('')}</div><div id="body">${h}</div>
<div class="pn">${tab==='lekcja'?'<button class="main" data-tab="cwiczenia">Przejdź do ćwiczeń</button>':`${at?`<button data-step="-1">Poprzedni</button>`:''}${at<f.length-1?`<button class="main" data-step="1">Następny tydzień</button>`:''}`}</div>`}

const V={dzis,plan:planV,lekcja,powtorka,dodaj(){},wiecej(){}};
function draw(){const y=scrollY;V[view]();for(const k in V)$('s-'+k).hidden=k!==view;const on=view==='lekcja'?from:view==='powtorka'?'dzis':view;$('nav').innerHTML=[['dzis','Dziś'],['plan','Plan'],['dodaj','Dodaj'],['wiecej','Więcej']].map(([k,n])=>`<button data-nav="${k}" ${k===on?'aria-current="page"':''}><span>${I[k]}</span>${n}</button>`).join('');scrollTo(0,y)}
function go(v){keep();view=v;draw();scrollTo(0,0)}
function lesson(id,w,b='lekcja'){keep();if(view!=='lekcja')from=view==='plan'?'plan':'dzis';cur={id,w:+w};tab=b;view='lekcja';open=id;draw();scrollTo(0,0)}
const back=()=>{if(view==='lekcja'){go(from);return true}if(view!=='dzis'){edit=false;go('dzis');return true}return false};
window.planBack=back;
let dirty=null;function keep(){clearTimeout(timer);if(dirty){const d=dirty;dirty=null;saveP(d)}}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.nav){edit=false;go(d.nav)}else if(d.go)lesson(d.go,d.w);else if(d.topic){open=d.topic;go('plan')}else if(d.back)back();else if(d.tab){keep();tab=d.tab;draw();scrollTo(0,0)}
else if(d.step){const f=flat(),o=f[f.findIndex(x=>x.t.id===cur.id&&x.i===cur.w)+ +d.step];if(o)lesson(o.t.id,o.i)}
else if(d.rev){if(d.rev==='next')step();else start(d.rev==='more')}
else if(d.ans){if(ses.pick===null){ses.pick=+d.ans;grade(ses.pick===0);draw();document.querySelector('[data-rev=next]').focus()}}
else if(d.card){if(d.card==='show'){ses.pick=0;draw()}else{grade(d.card==='1');step()}}
else if(d.open){if(!edit){open=open===d.open?null:d.open;draw()}}
else if(d.x){const p=P(cur.id);p.extra[cur.w]=p.extra[cur.w].filter(o=>o.id!==d.x);delete p.done[cur.w+'-x'+d.x];saveP(cur.id);draw()}
else if(d.op){const id=d.id,o=d.op;if(o==='edit')edit=!edit;else{if(o==='hide')plan.hidden.push(id);else if(o==='back')plan.hidden=plan.hidden.filter(x=>x!==id);else{const v=shown().map(t=>t.id),i=v.indexOf(id),j=i+(o==='up'?-1:1);if(j<0||j>=v.length)return;[v[i],v[j]]=[v[j],v[i]];plan.order=[...v,...plan.hidden]}savePlan()}draw()}
else if(b.id==='check'){keep();const t=all().find(o=>o.id===cur.id),w=t.weeks[cur.w],n=(P(t.id).notes[cur.w]||'').trim();if(!n){$('cmsg').textContent='Najpierw wpisz rozwiązanie powyżej.';$('note').focus();return}
B.share('Sprawdź moje rozwiązania',`Jesteś nauczycielem. Oceń po polsku moje rozwiązania, do 180 słów: co jest dobrze, co błędne i dlaczego, jeden następny krok. Nie chwal na wyrost.
Temat: ${t.name}, ${w.t}
Ćwiczenia i wzorcowe odpowiedzi: ${JSON.stringify(items(t,cur.w).map(o=>[o.q,o.a]))}
Moje rozwiązania: ${n}`)}});
document.addEventListener('input',e=>{if(e.target.id==='note'){P(cur.id).notes[cur.w]=e.target.value;dirty=cur.id;clearTimeout(timer);timer=setTimeout(keep,700)}});
document.addEventListener('change',e=>{const k=e.target.dataset.k;if(k){const p=P(cur.id);if(e.target.checked)p.done[k]=true;else delete p.done[k];saveP(cur.id);const c=cnt(all().find(t=>t.id===cur.id),cur.w);document.querySelector('.tabs [data-tab=cwiczenia]').textContent=`Ćwiczenia ${c[0]}/${c[1]}`}
if(e.target.dataset.buf){plan.buf[e.target.dataset.buf]=e.target.checked;savePlan();draw()}
if(e.target.id==='start'&&/^\d{4}-\d\d-\d\d$/.test(e.target.value)){plan.start=e.target.value;savePlan();draw()}});
$('s-lekcja').addEventListener('submit',e=>{e.preventDefault();const q=$('exq').value.trim();if(!q)return;const x=P(cur.id).extra;(x[cur.w]=x[cur.w]||[]).push({id:Date.now().toString(36),q});saveP(cur.id);draw()});

function addTopic(name,weeks){const id='t'+Date.now().toString(36),created=Date.now();custom[id]={id,name,weeks,custom:true,created};save('topics/'+id,{id,name,created,weeksJson:JSON.stringify(weeks)});plan.order=[...all().filter(x=>x.id!==id).map(x=>x.id),id];savePlan();$('form').reset();$('msg').textContent='';open=id;go('plan');document.querySelector(`[data-open="${id}"]`).scrollIntoView({block:'start'})}
$('man').onclick=()=>{const name=$('fname').value.trim();if(!name){$('msg').textContent='Wpisz nazwę tematu.';$('fname').focus();return}const l=$('flines').value.split('\n').map(s=>s.trim()).filter(Boolean).slice(0,20);addTopic(name,l.length?l.map(t=>({t})):Array.from({length:+$('fweeks').value},(_,i)=>({t:'Tydzień '+(i+1)})))};
$('form').onsubmit=e=>{e.preventDefault();const name=$('fname').value.trim(),n=+$('fweeks').value,goal=$('fgoal').value.trim();if(!name)return;
B.share('Plan nauki: '+name,`Przygotuj po polsku plan nauki. Temat, cel i poziom: ${JSON.stringify({temat:name,cel:goal||'od podstaw'})}. Liczba tygodni: dokładnie ${n}, ok. 4 godziny tygodniowo.
Odpowiedz w rozmowie jednym blokiem kodu JSON, bez pliku i bez innego tekstu, w dokładnie takim układzie:
{"name":"nazwa tematu","weeks":[{"t":"krótki tytuł","goal":"jedno zdanie, co będę umieć","learn":["4-5 konkretnych punktów lekcji, które uczą, a nie tylko wymieniają zagadnienia"],"code":"przykład, wzór lub szablon albo pusty tekst","ex":[["treść ćwiczenia","pełne, sprawdzone rozwiązanie"]],"links":[["nazwa i język materiału","https://..."]],"quiz":[["krótkie pytanie","poprawna odpowiedź","błędna","błędna","jedno zdanie wyjaśnienia"]]}]}
Po 4 pytania quiz i 3 ćwiczenia na tydzień, rosnąca trudność, na końcu projekt. Wyszukaj w sieci 1-2 darmowe, istniejące materiały na tydzień, najlepiej po polsku. Jeśli nie możesz wyszukać, zostaw links puste.`);$('msg').textContent='Gdy Claude odpowie, skopiuj cały blok i wybierz „Wklej odpowiedź”.'};
$('paste').onclick=()=>{let r;const s=B.clip();try{r=JSON.parse(s.slice(s.indexOf('{'),s.lastIndexOf('}')+1))}catch{}
const S=(v,m=1500)=>String(v??'').slice(0,m),A=v=>Array.isArray(v)?v:[];
const ws=A(r?.weeks).slice(0,20).filter(w=>w&&w.t).map(w=>({t:S(w.t,120),goal:S(w.goal,400),learn:A(w.learn).slice(0,8).map(v=>S(v)),code:S(w.code,3000),ex:A(w.ex).slice(0,6).filter(Array.isArray).map(v=>[S(v[0]),S(v[1],4000)]),links:A(w.links).slice(0,4).filter(l=>Array.isArray(l)&&/^https:\/\//.test(l[1])).map(l=>[S(l[0],200),S(l[1],600)]),quiz:A(w.quiz).slice(0,8).filter(q=>Array.isArray(q)&&q.length>=4&&q.slice(0,4).every(Boolean)).map(q=>[S(q[0],300),S(q[1],200),S(q[2],200),S(q[3],200),S(q[4],400)])}));
if(!ws.length){$('msg').textContent='W schowku nie ma planu od Claude. Skopiuj całą odpowiedź, od pierwszego do ostatniego nawiasu.';return}
addTopic($('fname').value.trim()||S(r.name,80)||'Nowy temat',ws)};

$('csv').textContent=CSV;$('copy').onclick=()=>B.file('sprzedaz.csv','\ufeff'+CSV.trim()+'\n');
$('backup').onclick=()=>{keep();B.file('plan-rozwoju-kopia.json',JSON.stringify({app:'plan-rozwoju',data:DATA}))};
let old=null;$('restore').onclick=()=>B.open();
const swap=d=>{DATA=d;const ok=B.save(JSON.stringify(d));read();draw();return ok};
window.planRestore=s=>{let r;try{r=JSON.parse(s)}catch{}if(r?.app!=='plan-rozwoju'||!r.data||typeof r.data!=='object'){$('bmsg').textContent='To nie jest kopia z tej aplikacji.';return}keep();old=DATA;$('bmsg').textContent=swap(r.data)?'Kopia przywrócona.':'Nie udało się zapisać.';$('undo').hidden=false};
$('undo').onclick=()=>{swap(old);$('undo').hidden=true;$('bmsg').textContent='Przywrócono poprzedni stan.'};
let rem={};try{rem=JSON.parse(B.reminder())}catch{}
rem={on:!!rem.on,time:rem.time||'18:00',days:rem.days||[1,3,6]};
$('days').innerHTML=['pn','wt','śr','cz','pt','sb','nd'].map((d,i)=>`<label><input type="checkbox" value="${i+1}" ${rem.days.includes(i+1)?'checked':''}>${d}</label>`).join('');$('ron').checked=rem.on;$('rtime').value=rem.time;
function remind(){const o=next();rem.body=o?o.t.name+': '+o.w.t+(pick(1).length?'. Do tego krótka powtórka.':''):'Wszystkie ćwiczenia zrobione. Dodaj nowy temat.';B.remind(JSON.stringify(rem))}
$('rem').onchange=e=>{rem.on=$('ron').checked;rem.time=$('rtime').value||'18:00';rem.days=[...$('days').querySelectorAll('input:checked')].map(x=>+x.value);if(e.target.id==='ron'&&rem.on)B.notifications();remind();$('rmsg').textContent=!rem.on?'Wyłączone.':rem.days.length?'Zapisane.':'Wybierz przynajmniej jeden dzień.'};
$('rtest').onclick=()=>{B.notifications();B.test()};
window.planFlush=()=>{keep();remind()};
read();open=next()?.t.id;draw();
}
