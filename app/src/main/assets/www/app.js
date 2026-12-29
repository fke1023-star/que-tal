{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const KEY='quetal1',STEPS=['听一听','接上话','连成句','演一演','自由聊'];
const day=(o=0)=>{const d=new Date();d.setDate(d.getDate()+o);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
// ---- account and progress. Without CLOUD there are no accounts and progress stays on this device ----
const cloud=typeof CLOUD!=='undefined'&&!!CLOUD.url,get=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}},put=(k,x)=>{try{x==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(x))}catch{}};
let me=cloud?get('quetalA'):null,S,dirty=0,timer=0,net='';
const box=()=>me?KEY+':'+me.name:KEY,blank=()=>({done:{},srs:{},days:[],read:{}});
const load=()=>{S={...blank(),...get(box())}};load();
const save=()=>{if(cloud&&!me)return;put(box(),S);if(me){dirty=1;clearTimeout(timer);timer=setTimeout(sync,4000)}};
const rpc=async(f,a)=>{const r=await fetch(CLOUD.url.replace(/\/+$/,'')+'/rest/v1/rpc/qt_'+f,{method:'POST',headers:{apikey:CLOUD.key,'Content-Type':'application/json'},body:JSON.stringify(a)});if(!r.ok)throw Error(r.status);return r.status===204?null:r.json()};
// two devices, one account: finished work adds up, the newest review result and plan win
function merge(a,b){const o={...b,...a,done:{...b.done},srs:{...b.srs},read:{...b.read,...a.read},days:[...new Set([...(b.days||[]),...(a.days||[])])].sort().slice(-400)};
  for(const k in a.done)o.done[k]=[0,1,2,3,4].map(i=>a.done[k][i]||b.done?.[k]?.[i]||0);
  for(const k in a.srs)if(!o.srs[k]||(a.srs[k].t||0)>=(o.srs[k].t||0))o.srs[k]=a.srs[k];
  if(b.pl&&(b.pl.t||0)>(a.pl?.t||0))o.pl=b.pl;else if(b.pl&&a.pl&&b.pl.t===a.pl.t)o.pl={...a.pl,tasks:a.pl.tasks.map((x,i)=>b.pl.tasks[i]?.k?{...x,k:1}:x)};
  return o}
let busy=null;
const sync=()=>busy??=(async()=>{const who=me;if(!who)return;clearTimeout(timer);
  try{const r=await rpc('me',{token:who.token});if(me!==who)return;
    if(r.error){leave();return}
    Object.assign(me,{levels:r.levels,admin:r.admin});put('quetalA',me);S={...blank(),...merge(S,r.state||{})};put(box(),S);dirty=0;
    if(JSON.stringify(r.state)!==JSON.stringify(S)){const w=await rpc('save',{token:who.token,state:S});if(w.error)throw 0}
    net='ok'}catch{if(me===who){dirty=1;net='off'}}
  if(!location.hash)home()})().finally(()=>busy=null);
const enter=r=>{me={name:r.name,token:r.token,levels:r.levels,admin:r.admin};put('quetalA',me);load();S={...blank(),...merge(S,r.state||{})};put(box(),S);dirty=1;sync()};
const leave=()=>{me=null;dirty=0;clearTimeout(timer);put('quetalA',null);S=blank();location.hash?location.hash='':route()};
addEventListener('online',()=>{if(dirty)sync()});document.addEventListener('visibilitychange',()=>{if(document.hidden?dirty:me)sync()});
const active=()=>{if(!S.days.includes(day())){S.days.push(day());S.days=S.days.slice(-400)}save()};
const finish=(id,k)=>{(S.done[id]??=[0,0,0,0,0])[k]=1;active()};
const streak=()=>{let n=0,o=S.days.includes(day())?0:-1;while(S.days.includes(day(o-n)))n++;return n};
// spaced review: right answers come back after 1, 3, 7, 14, 30 days
const GAP=[0,1,3,7,14,30];
const rate=(k,ok)=>{const c=S.srs[k]||{b:0};c.b=ok?Math.min(c.b+1,5):0;c.d=day(GAP[c.b]);c.t=Date.now();S.srs[k]=c;active()};
// ---- sound ----
let slow=false,cur=null,tok=0;
const player=new Audio(),clip={},packs={};
// each audio/<scene>.js calls PACK({clipId: base64 mp3}); script tags also work offline and from file://
const pics={},blob=(s,type)=>URL.createObjectURL(new Blob([Uint8Array.from(atob(s),c=>c.charCodeAt(0))],{type}));
window.PACK=(o,im={})=>{for(const k in o)clip[k]=blob(o[k],'audio/mpeg');for(const k in im)pics[k]=blob(im[k],'image/jpeg')};
const pack=p=>(p=GRP[p]||p,packs[p]??=new Promise(res=>{const s=document.createElement('script');s.src='audio/'+p+'.js';s.onload=res;s.onerror=()=>{delete packs[p];res()};document.head.append(s)}));
async function src(id){await pack(id.slice(0,id.lastIndexOf('-')));return clip[id]}
const stop=()=>{tok++;player.pause();if(cur){cur();cur=null}};
function playUrl(u){return new Promise(res=>{cur=()=>res(false);player.onended=()=>{cur=null;res(true)};player.onerror=()=>{cur=null;res(false)};player.src=u;player.preservesPitch=true;player.playbackRate=slow?.78:1;player.play().catch(()=>{cur=null;res(false)})})}
async function say(id){const h=$('[data-hear].live');if(h){Hear.drop();hearIdle(h)}stop();const t=tok,u=await src(id);return t===tok&&u?playUrl(u):false}
const PI='<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" /><path d="M12 9l12 7-12 7z"/></svg>';
const pl=(id,t='播放')=>`<button class="pl" data-say="${id}">${PI}<span>${t}</span></button>`;
// ---- one sentence with its own language buttons: x = [es, zh, en], show = {es,zh,en}, ls = languages offered ----
const LG={es:['ES','es'],zh:['中文','zh-CN'],en:['EN','en']};
const tri=(x,show,ls=['es','zh','en'],k='')=>`<div class="tri" ${k&&`data-keep="${k}"`}>${ls.map(l=>`<p class="x-${l}" lang="${LG[l][1]}" ${show[l]?'':'hidden'}>${l==='es'?words(x[0]):x[['es','zh','en'].indexOf(l)]}</p>`).join('')}<div class="lg">${ls.map(l=>`<button data-lg="${l}" aria-pressed="${!!show[l]}" aria-label="${l==='es'?'西语原文':l==='zh'?'中文翻译':'英文翻译'}">${LG[l][0]}</button>`).join('')}</div></div>`;
// ---- tap a Spanish word: meaning in English and Chinese (dict.js) ----
const WORD=/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g,words=s=>s.replace(WORD,'<span class="wd">$&</span>');
const pop=document.createElement('div');pop.id='pop';pop.hidden=true;pop.setAttribute('role','status');document.body.append(pop);
const voice=()=>{try{const a=speechSynthesis.getVoices();return a.find(v=>/^es[-_]ES/i.test(v.lang))||a.find(v=>/^es/i.test(v.lang))}catch{}};voice();
const shut=()=>{pop.hidden=true;$$('.wd.on,.wd.ph').forEach(e=>e.classList.remove('on','ph'))};
function look(w){const was=w.classList.contains('on');shut();if(was)return;
  const k=w.textContent.toLowerCase(),d=DICT[k];if(!d)return;
  const ws=$$('.wd',w.parentElement),i=ws.indexOf(w),low=ws.map(e=>e.textContent.toLowerCase());let best=null;
  for(const [f,en,zh] of PHR){const q=f.split(' ');if(best&&q.length<=best.n)continue;
    for(let s=Math.max(0,i-q.length+1);s<=i;s++)if(q.every((x,j)=>low[s+j]===x)&&!(f==='a ver'&&low[s-1]==='ir')){best={s,n:q.length,f,en,zh};break}}
  w.classList.add('on');if(best)ws.slice(best.s,best.s+best.n).forEach(e=>e.classList.add('ph'));
  pop.innerHTML=`<div class="ph1"><b lang="es">${k}</b>${d[2]?`<span>原形 <i lang="es">${d[2]}</i></span>`:''}${voice()?'<button id="spk">读一下</button>':''}</div><p lang="en">${d[0]}</p><p lang="zh-CN">${d[1]}</p>${best?`<div class="fx"><span>固定说法</span><b lang="es">${best.f}</b><p lang="en">${best.en}</p><p lang="zh-CN">${best.zh}</p></div>`:''}`;
  pop.hidden=false;const b=w.getBoundingClientRect(),h=pop.offsetHeight,W=document.documentElement.clientWidth,up=b.bottom+h+12>innerHeight&&b.top>h+12;
  pop.style.left=Math.max(10,Math.min(W-pop.offsetWidth-10,b.left+b.width/2-pop.offsetWidth/2))+'px';pop.style.top=(scrollY+(up?b.top-h-8:b.bottom+8))+'px';
  const s=$('#spk');if(s)s.onclick=()=>{stop();const u=new SpeechSynthesisUtterance(k);u.voice=voice();u.lang=u.voice.lang;u.rate=.85;speechSynthesis.cancel();speechSynthesis.speak(u)}}
document.addEventListener('click',e=>{if(e.target.closest('#pop'))return;const w=e.target.closest('.wd');if(w)look(w);else shut()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')shut()});
const setLg=(e,l,on)=>{const p=$('.x-'+l,e),b=$(`[data-lg=${l}]`,e);if(p){p.hidden=!on;b.setAttribute('aria-pressed',on)}};
const L=l=>[l.es,l.zh,l.en],ES={es:1};
// language choice for the prompts (say it in Spanish) and the stories is remembered
const cueShow=()=>S.cue||{zh:true},stShow=()=>S.st||{es:true};
// ---- recorder: record, then compare with the model voice ----
let mr=null,recUrl=null;
const dropRec=()=>{Hear.drop();if(mr){mr.onstop=null;try{mr.stop()}catch{}mr.stream.getTracks().forEach(t=>t.stop());mr=null}if(recUrl){URL.revokeObjectURL(recUrl);recUrl=null}};
const recHtml='<div class="rec"><button class="b go" data-rec>开始录音</button><button class="b" data-mine hidden>听我说的</button></div><p class="recm" role="status" hidden></p>';
async function recTap(b){
  const box=b.closest('.box'),mine=$('[data-mine]',box),msg=$('.recm',box);
  if(mr){mr.stop();return}
  const h=$('[data-hear].live');Hear.drop();if(h)hearIdle(h);
  stop();b.disabled=true;
  try{
    if(!navigator.mediaDevices||!window.MediaRecorder)throw 0;
    const st=await navigator.mediaDevices.getUserMedia({audio:true});
    if(!b.isConnected){st.getTracks().forEach(t=>t.stop());return}
    const ch=[];mr=new MediaRecorder(st);
    mr.ondataavailable=e=>ch.push(e.data);
    mr.onstop=()=>{st.getTracks().forEach(t=>t.stop());const ty=mr.mimeType;mr=null;if(recUrl)URL.revokeObjectURL(recUrl);recUrl=URL.createObjectURL(new Blob(ch,{type:ty}));b.textContent='再录一次';b.classList.remove('live');mine.hidden=false};
    mr.start();b.textContent='说完了，停止';b.classList.add('live');msg.hidden=true;
  }catch{msg.textContent='这里用不了麦克风。没关系，大声说出来，再听示范比一比。';msg.hidden=false;b.hidden=true}
  b.disabled=false}
const voiceNote=()=>'录音不保存。'+(Hear.can()?'点“查对错”时，由手机系统或浏览器自带的语音识别来听，声音可能会发给它们的服务商（例如谷歌、苹果）。':'');
// ---- say it, then compare with the model sentence (hear.js) ----
let aim=null; // {id, es, w: known mistakes [[text, reason]]}
const hearHtml=t=>Hear.can()?`<div class="rec"><button class="b go" data-hear="${t}">${t}</button></div><p class="hl" lang="es" hidden></p><div class="hr" role="status"></div>`:'';
const sayBox=()=>Hear.can()?hearHtml('开始说，查对错')+recHtml.replace('b go','b').replace('开始录音','只录音，自己听'):recHtml;
const hearIdle=b=>{b.classList.remove('live');b.textContent=b.dataset.hear;const l=$('.hl',b.closest('.box'));l.hidden=true;l.textContent=''};
const HERR={'not-allowed':'没有麦克风或语音识别的权限。在手机或浏览器的设置里打开，再试一次。','service-not-allowed':'这个浏览器不让用语音识别。换 Chrome 或 Safari 打开，或者用“只录音”。',network:'语音识别要联网，现在连不上。先用“只录音”，听示范比一比。','language-not-supported':'这台设备的语音识别没有西班牙语。在系统的语音输入设置里加上西班牙语，再试。',silent:'没有听到声音。靠近一点，大声再说一次。'};
function hearTap(b){
  if(b.classList.contains('live')){b.textContent='正在比对…';hearing.end();return}
  const box=b.closest('.box'),line=$('.hl',box),out=$('.hr',box),to=aim;if(mr)mr.stop();stop();out.innerHTML='';
  b.classList.add('live');b.textContent='说完了';line.hidden=false;line.textContent='正在听…';
  hearing=Hear.listen({text:t=>{line.textContent=t||'正在听…'},full:s=>{const m=Hear.best(to.es,s);return m.ok===m.n},
    done:(s,e)=>{if(!b.isConnected)return;hearIdle(b);b.dataset.hear='再说一次';b.textContent='再说一次';
      if(!s.length){out.innerHTML=`<p class="er">${HERR[e]||'这次没识别成功，再试一次。'}</p>`;return}
      out.innerHTML=verdict(Hear.best(to.es,s),to,s);const rv=$('#rev',box);if(rv)rv.hidden=true;out.scrollIntoView({block:'nearest',behavior:'smooth'})}})}
let hearing=null;
const esc2=s=>s.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
function verdict(m,to,segs){
  const slip=(to.w||[]).map(w=>({w,m:Hear.best(w[0],segs)})).filter(x=>x.m.score>m.score&&x.m.ok===x.m.n)[0],p=m.ok/m.n,left=m.n-m.ok;let i=0;
  const model=to.es.replace(/\d+(?:[:.]\d+)*|[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g,w=>{const c=Hear.words(w).length,k=c?Math.min(...m.st.slice(i,i+c)):2,h=m.as[i];i+=c;return`<span class="wd ${['hm','hc','hk'][k]}">${w}</span>`+(k===1&&h?`<small class="hs">你说的像 ${esc2(h)}</small>`:'')});
  const head=left===0?(m.extra.length>1?'范文里的词都说到了，还多说了几个。':'全说对了！'):p>=.8?`很接近，还差 ${left} 个词。`:p>=.4?`说对了 ${m.ok} / ${m.n} 个词。`:'和范文不太一样。如果你换了一种说法，意思对也可以。';
  return`<p class="msg${p<.8?' mid':''}">${head}</p><p class="hh">听到你说</p><p class="ht" lang="es">${esc2(m.heard)}</p><p class="hh">范文</p><p class="ht" lang="es">${model}</p>${slip?`<p class="slip">小心这里：${slip.w[1]}</p>`:''}${left?'<p class="fine">绿色：说对了。虚线：没听到，或者听着像别的词。机器偶尔会听错，拿不准就听示范。</p>':''}${pl(to.id,'听示范')}`}
// ---- views ----
const v=$('#v');let sc,step,on={};
const sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const COL=[['#f2545b','#fff','#1f4fd8'],['#1f4fd8','#fff','#f2545b'],['#fff6e0','#1d1a3a','#12907f'],['#12807a','#fff','#f2545b'],['#ff8a3d','#1d1a3a','#1f4fd8'],['#7b3fc4','#fff','#ff8a3d']];
const BARRIO=[['和朋友聊','llamada consejo partido juego finde enfado planes palabra'],['一起去玩','cine piscina museo atracciones acampada patines escape retiro'],['吃吃喝喝','menu churros restaurante helado pizza fruta tortilla bocadillo'],['在学校','vuelta examen grupo excursion delegado debate revista teatro'],['在家里','cena pantallas habitacion hermano perro enfermo llamar paquete'],['路上','metro tren calle taxi avion hotel autobus fotos'],['办事买东西','perdido devolver medico libros mascota ropa farmacia correos'],['节日和活动','cumple uvas reyes carnaval verbena inocentes torneo peluqueria']];
// ---- levels: every scene and text exists once per finished level ----
const LVS=['A1','A2','B1','B2','C1','C2'],READY=LVS;
// a parent opens levels for each account; without accounts every finished level is open
const allow=()=>me?me.levels:LVS,can=l=>READY.includes(l)&&allow().includes(l),open=()=>LVS.filter(can);
const mayC=s=>s.b?can(s.lv):can('B1')||can(s.lv),mayS=s=>can(s.cl||'B1'),mayD=l=>allow().includes(l);
const near=l=>LVS.slice(0,LVS.indexOf(l)+1).filter(can).pop()||open()[0];
const curLv=()=>can(S.lv)?S.lv:near('B1'),setLv=l=>{S.lv=l;save()};
const atLv=l=>SCENES.filter(s=>l==='B1'?!s.b:s.lv===l),stLv=l=>STORIES.filter(s=>(s.cl||'B1')===l);
function home(){
  const lv=curLv(),pool=atLv(lv),texts=stLv(lv),bar=BAR[lv]||BARRIO;
  $('#levels').innerHTML=LVS.map(l=>`<button class="b" data-lv="${l}" aria-pressed="${l===lv}" ${can(l)?'':'disabled'}>${l}${can(l)?'':`<small>${READY.includes(l)?'未开通':'准备中'}</small>`}</button>`).join('')+(lv?'':'<p style="font-weight:700;margin:0">这个账号还没有能用的级别，请家长开通。</p>');
  $('#goTest').disabled=!lv;const ac=$('#acct');ac.hidden=!me;if(me)ac.textContent=me.name+(net==='off'?'（离线）':'');
  $('#where').textContent=me?'学习记录存在你的账号里，也留一份在这台设备上；'+voiceNote():'学习记录只保存在这台设备上；'+voiceNote();
  $('#street').innerHTML=bar.map(([t,ids],n)=>`<h2 class="ba" id="ba${n}">${t}</h2><div class="street"><div class="g">${ids.split(' ').map(id=>pool.find(s=>(s.b||s.id)===id)).filter(Boolean).map((s,i)=>{const c=COL[(i*5+(i/4|0))%6],d=S.done[s.id]||[],n=d.filter(Boolean).length;
    return `<button class="h ${i%3==1?'f':''}" style="--c:${c[0]};--t:${c[1]};--a:${c[2]}" data-go="${s.id}" aria-label="${s.zh}，已完成 ${n} / 5 步"><span class="roof"></span><span class="wall" style="padding-top:${[14,40,24,52][(i*3+(i/4|0))%4]}px"><span class="win">${STEPS.map((_,k)=>`<i class="${d[k]?'on':''}"></i>`).join('')}</span><b lang="es">${s.es}</b><span class="shop"><span class="aw"></span>${ART[s.ic]}${s.zh}<small>${s.lv}</small></span></span></button>`}).join('')}</div></div>`).join('');
  $('#jump').innerHTML=bar.map(([t],n)=>`<button class="b" data-ba="${n}">${t}</button>`).join('')+`<button class="b go" data-ba="8">读文章（${texts.length} 篇）</button>`;
  const card=s=>`<button data-go="story-${s.id}">${s.ic?`<span class="ico">${ART[s.ic]}</span>`:`<img src="img/${s.b||s.id}-0.jpg" alt="" loading="lazy">`}<span><span class="es-t" lang="es">${s.es}</span>${s.zh}<br><small>${s.lv}${S.read[s.id]?'，读完了':''}</small></span></button>`;
  const got=a=>a.filter(s=>S.read[s.id]).length,A=texts.filter(s=>!s.ic),B=texts.filter(s=>s.ic);
  $('#books').innerHTML=(texts[0]?.g?[...new Set(texts.map(s=>s.g))].map(g=>[g,texts.filter(s=>s.g===g)]):[['图画故事',A],['知识和生活',B]]).map(([h,a])=>`<h3>${h}（读完 ${got(a)} / ${a.length}）</h3><div class="bk">${a.map(card).join('')}</div>`).join('');
  const n=streak();$('#streak').textContent=n?`连续 ${n} 天`:'今天开始第一天';
  const p=S.pl,q=S.tp;$('#goTest').textContent=q?`继续水平测试（第 ${q.length+1} 题）`:p?`我的计划 ${p.lv}（${p.tasks.filter(isDone).length} / ${p.tasks.length}）`:'测测我的水平（20 题）';$('#goTest').dataset.go=q||!p?'test':'plan'}
const bub=(s,i,show=ES)=>`<div class="m ${i%2?'y':''}"><div><small>${i%2?'你':s.who}</small>${pl(s.id+'-'+i,'听这句')}${tri(L(s.t[i]),show)}</div></div>`;
const nextBtn=t=>`<button class="b go" data-next>${t}</button>`;
function scene(){
  const d=S.done[sc.id]||[];
  v.innerHTML=`<div class="hd">${ART[sc.ic]}<div><h1 tabindex="-1" lang="es">${sc.es}</h1><p>${sc.lv} · ${sc.zh}：${sc.goal}</p></div></div><div class="steps">${STEPS.map((t,k)=>`<button data-step="${k}" class="${d[k]?'on':''}" ${k==step?'aria-current="step"':''}>${t}</button>`).join('')}</div><div id="s"></div>`;
  [listen,reply,build,act,talk][step]($('#s'))}
function done(k,extra=''){finish(sc.id,k);$$('.steps button')[k].classList.add('on');const e=document.createElement('div');e.className='box';e.innerHTML=`<p class="msg" role="status">亮了一扇窗！${extra}</p>`+(k<4?`<button class="b go" data-step="${k+1}">下一步：${STEPS[k+1]}</button>`:'<button class="b go" data-home>回到街上</button>');$('#s').append(e);e.scrollIntoView({block:'nearest',behavior:'smooth'})}
function listen(r){
  r.innerHTML=`<p class="tip">先不看字，听一遍整段对话。听完再打开原文检查。上面的按钮管整段，每句下面的按钮只管那一句。原文里不认识的单词，点一下就有英文和中文。</p><div class="row" style="margin-bottom:16px"><button class="b go" id="all">播放整段</button><button class="b" id="tes" aria-pressed="false">西语原文</button><button class="b" id="tzh" aria-pressed="false">中文</button><button class="b" id="ten" aria-pressed="false">English</button></div>${sc.t.map((_,i)=>bub(sc,i,{})).join('')}<div class="box"><h2>小讲解</h2><p style="margin:0">${sc.note}</p></div><button class="b go" id="ok">我听懂了</button>`;
  $('#all').onclick=async()=>{const b=$('#all');if(b.dataset.p){stop();return}b.dataset.p=1;b.textContent='停止';
    for(let i=0;i<8;i++){const m=$$('.m',r)[i];m?.scrollIntoView({block:'center',behavior:'smooth'});if(!await say(sc.id+'-'+i))break;const t=tok;await new Promise(x=>setTimeout(x,350));if(t!==tok)break}
    if(b.isConnected){delete b.dataset.p;b.textContent='再播一遍'}};
  const G={es:'#tes',zh:'#tzh',en:'#ten'},T=()=>$$('.m .tri',r);
  const sync=()=>{for(const l in G)$(G[l]).setAttribute('aria-pressed',T().every(e=>!$('.x-'+l,e).hidden))};
  for(const l in G)$(G[l]).onclick=e=>{const p=e.currentTarget.getAttribute('aria-pressed')!=='true';T().forEach(x=>setLg(x,l,p));sync()};
  r.addEventListener('lg',sync);
  $('#ok').onclick=e=>{e.currentTarget.remove();stop();done(0)}}
function reply(r){let i=1,first=0;
  r.innerHTML='<p class="tip">轮到你了。选最自然、语法也对的回答。</p><div id="log"></div><div id="q"></div>';
  const ask=()=>{$('#log').insertAdjacentHTML('beforeend',bub(sc,i-1));say(sc.id+'-'+(i-1));const l=sc.t[i];let miss=false;
    $('#q').innerHTML=sh([[l.es],...l.w]).map(o=>`<button class="op" lang="es">${o[0]}</button>`).join('');
    $$('.op').forEach(b=>b.onclick=()=>{const w=l.w.find(o=>o[0]===b.textContent);
      if(w){miss=true;b.classList.add('bad');b.disabled=true;b.insertAdjacentHTML('beforeend',`<small lang="zh">${w[1]}</small>`);return}
      if(!miss)first++;rate(sc.id+'-'+i,!miss);$('#q').innerHTML='';$('#log').insertAdjacentHTML('beforeend',bub(sc,i,{es:1,zh:1}));say(sc.id+'-'+i);
      i+=2;$('#q').innerHTML=i<9&&i<sc.t.length+1?nextBtn('继续对话'):'';if(i<sc.t.length+1)$('[data-next]').onclick=ask;else done(1,`一次答对 ${first} / 4 句。`);$('#q').scrollIntoView({block:'nearest',behavior:'smooth'})});
    $('#q').scrollIntoView({block:'nearest',behavior:'smooth'})};ask()}
const NAMES=['Toledo','Alex'];
function toks(s){let w=s.replace(/[¿?¡!.,…]/g,'').split(/\s+/).map(x=>NAMES.includes(x)?x:x.toLowerCase());if(w.length>10){const o=[];for(let i=0;i<w.length;i+=2)o.push(w.slice(i,i+2).join(' '));w=o}return w}
function build(r){let i=1;
  const go=()=>{const l=sc.t[i],good=toks(l.es);let pool=sh(good.map((t,k)=>({t,k}))),a=[];
    r.innerHTML=`<p class="tip">第 ${(i+1)/2} / 4 句。按顺序点词，把这句话说成西语。点错了，再点一下放回去。</p><div class="box"><div class="cue">${tri(L(l),cueShow(),['zh','en'],'cue')}</div></div><div class="tiles" id="ans" aria-label="你的句子"></div><div class="tiles" id="pool"></div><div class="row" style="margin-top:18px"><button class="b go" id="chk">检查</button>${pl(sc.id+'-'+i,'听提示')}</div><div id="bm" role="status" class="tip" style="margin-top:12px"></div>`;
    const draw=(bad=-1)=>{$('#ans').innerHTML=a.map((x,k)=>`<button lang="es" data-k="${x.k}" class="${k===bad?'x':''}">${x.t}</button>`).join('');$('#pool').innerHTML=pool.filter(x=>!a.includes(x)).map(x=>`<button lang="es" data-k="${x.k}">${x.t}</button>`).join('')};
    r.onclick=e=>{const k=e.target.closest?.('.tiles button')?.dataset.k;if(k==null)return;const x=pool.find(p=>p.k==k);a=a.includes(x)?a.filter(y=>y!==x):[...a,x];$('#bm').textContent='';draw()};
    $('#chk').onclick=()=>{const b=good.findIndex((t,k)=>a[k]?.t!==t);
      if(b<0){r.onclick=null;say(sc.id+'-'+i);$('#pool').innerHTML='';$('#bm').innerHTML=`<span class="msg">对了！</span>`+tri(L(l),ES);i+=2;if(i<sc.t.length+1){$('#chk').textContent='下一句';$('#chk').onclick=go}else{$('#chk').remove();done(2)}}
      else if(b>=a.length){$('#bm').textContent=a.length?'到这里都对，还没说完。':'先点一个词开始。'}
      else{draw(b);$('#bm').textContent='红色的这个词，位置不对。'}};
    draw()};go()}
function act(r){let i=1;
  const go=()=>{dropRec();const l=sc.t[i];aim={id:sc.id+'-'+i,es:l.es,w:l.w};
    r.innerHTML=`<p class="tip">第 ${(i+1)/2} / 4 句。${sc.who}说完，你看着提示，用西语说出来。</p>${bub(sc,i-1)}<div class="box"><div class="cue">${tri(L(l),cueShow(),['zh','en'],'cue')}</div>${sayBox()}<div class="rec"><button class="b" id="rev">看示范</button></div><div id="mod" hidden><div class="ansr">${tri(L(l),ES)}</div>${pl(sc.id+'-'+i,'听示范')}<p style="margin:8px 0 0">说法不一样也没关系，意思到了、语法对，就很好。</p></div></div><div class="row"><button class="b go" id="y">说出来了</button><button class="b" id="no">还不熟，过几天再考我</button></div>`;
    say(sc.id+'-'+(i-1));$('#rev').onclick=e=>{$('#mod').hidden=false;e.currentTarget.hidden=true;say(sc.id+'-'+i)};
    const n=ok=>{rate(sc.id+'-'+i,ok);stop();dropRec();i+=2;if(i<sc.t.length+1)go();else{r.innerHTML='';done(3,'整段对话你都演下来了。')}};
    $('#y').onclick=()=>n(true);$('#no').onclick=()=>n(false)};go()}
const qbox=(id,q,ex)=>`<div class="box">${pl(id,'听问题')}<div class="ansr" style="margin:0">${tri(q,ES)}</div>${ex}${recHtml}</div>`;
function talk(r){let i=0;
  const go=()=>{dropRec();r.innerHTML=`<p class="tip">没有标准答案。至少说三句，试着用上两个下面的表达。</p>${qbox(sc.id+'-q'+i,sc.q[i],'')}<div class="box"><h2>可以用的表达</h2><div class="ex">${sc.e.map((e,k)=>`<div class="exr">${pl(sc.id+'-e'+k,'')}${tri(e,{es:1,zh:1})}</div>`).join('')}</div></div><button class="b go" id="nx">${i?'我聊完了':'下一个问题'}</button>`;
    say(sc.id+'-q'+i);$('#nx').onclick=()=>{stop();if(!i){i=1;go();scrollTo(0,0)}else{dropRec();$('#nx').remove();done(4,'把刚才说的再讲给家里人听听吧。')}}};go()}
function daily(){
  const all=SCENES.filter(s=>S.done[s.id]?.[0]||S.done[s.id]?.[1]).flatMap(s=>[1,3,5,7].map(i=>[s,i])),k=c=>c[0].id+'-'+c[1];
  const due=sh(all.filter(c=>!S.srs[k(c)]||S.srs[k(c)].d<=day())).slice(0,6);let n=0,ok=0;
  const hd='<div class="hd"><div><h1 tabindex="-1">今日快问快答</h1><p>听到一句，马上接一句。</p></div></div>';
  const open=(m)=>{dropRec();const p=all.length?all[Math.random()*all.length|0][0]:SCENES.find(s=>s.id==='finde'),i=Math.random()*2|0;v.innerHTML=hd+`<p class="tip">${m}</p>`+qbox(p.id+'-q'+i,p.q[i],'<p style="margin:0">今天的聊天题：想到什么说什么，至少三句。</p>')+'<button class="b go" id="dd">聊完了</button>';$('#dd').onclick=()=>{active();location.hash=''}};
  if(!all.length)return open('先去街上听完一段对话，它的句子就会出现在这里。今天先来聊聊：');
  const go=()=>{if(n>=due.length)return open(due.length?`${due.length} 句练完，${ok} 句脱口而出。最后聊一题：`:'今天要复习的都练完了。聊一题吧：');
    dropRec();const [s,i]=due[n];aim={id:s.id+'-'+i,es:s.t[i].es,w:s.t[i].w};v.innerHTML=hd+`<p class="tip">第 ${n+1} / ${due.length} 句，来自“${s.zh}”</p>${bub(s,i-1,{})}<div class="box"><div class="cue">${tri(L(s.t[i]),cueShow(),['zh','en'],'cue')}</div>${sayBox()}<div class="rec"><button class="b" id="rev">看示范</button></div><div id="mod" hidden><div class="ansr">${tri(L(s.t[i]),ES)}</div>${pl(s.id+'-'+i,'听示范')}</div></div><div class="row"><button class="b go" id="y">脱口而出</button><button class="b" id="no">还不熟</button></div>`;
    say(s.id+'-'+(i-1));$('#rev').onclick=e=>{$('#mod').hidden=false;e.currentTarget.hidden=true;setLg($('.m .tri'),'es',true);say(s.id+'-'+i)};
    const nx=g=>{rate(k(due[n]),g);ok+=g;n++;stop();go()};$('#y').onclick=()=>nx(true);$('#no').onclick=()=>nx(false)};go()}
function story(s){let i=0;
  const go=()=>{dropRec();const p=s.seg[i],last=i==s.seg.length-1;aim={id:s.id+'-'+i,es:p[0]};v.innerHTML=`<div class="hd"><div><h1 tabindex="-1" lang="es" style="font-size:30px">${s.es}</h1><p>${s.cl||'B1'} · 第 ${i+1} / ${s.seg.length} 页</p></div></div><div class="pg">${s.ic?`<div class="ico big">${ART[s.ic]}</div>`:`<img src="${(k=>pics[k]||`img/${k}.jpg`)((s.b||s.id)+'-'+(s.pg?s.pg[i]:i))}" alt="">`}${pl(s.id+'-'+i,'听这一页')}${tri(p,stShow(),['es','zh','en'],'st')}<p class="fine" style="margin:8px 0 0">点一下西语单词，看英文和中文。</p></div>${Hear.can()?`<div class="box" style="margin:14px 0 0"><h2>读一读</h2><p style="margin:0">大声读这一页，看看哪些词读对了。</p>${hearHtml('开始读，查对错')}</div>`:''}<div class="row" style="margin:14px 0 20px"><button class="b" id="pv" ${i?'':'disabled hidden'}>上一页</button>${last?'':'<button class="b go" id="nx">下一页</button>'}</div>${last?`<h2 style="font-size:26px;margin-bottom:12px">说说你的想法</h2>${qbox(s.id+'-q',s.q,'')}<p style="font-size:15px">${s.by}。${s.ic?'':'CC BY，文字有改写。'}</p>`:''}`;
    if(last){S.read[s.id]=1;tick('s',s.id);active()}else $('#nx').onclick=()=>{i++;go();scrollTo(0,0);say(s.id+'-'+i)};
    $('#pv').onclick=()=>{i--;stop();dropRec();go();scrollTo(0,0)};};go();say(s.id+'-0')}
// ---- placement test, personal plan, targeted drills ----
const LEV=['A1','A2','B1','B2'],DLV=[...LEV,'C1','C2'],NEED={A1:3,A2:3,B1:4,B2:4};
const SK={pas:'讲过去的事',subj:'虚拟式',pron:'代词',ser:'ser、estar 和介词',cond:'将来和假设',habla:'对话里怎么说',oido:'听力'};
const TRAIN={cine:'pron',piscina:'pron habla',museo:'habla ser',atracciones:'cond pas',acampada:'cond subj',patines:'subj pas',fotos:'subj',escape:'pas ser',pizza:'subj habla',fruta:'ser subj',tortilla:'ser pron',bocadillo:'pron habla',excursion:'pron subj',delegado:'subj cond',habitacion:'pron',hermano:'pron habla',perro:'cond pron',enfermo:'subj',llamar:'subj cond',paquete:'pron subj',taxi:'cond habla',avion:'pron ser',hotel:'ser habla',autobus:'subj habla',ropa:'subj pron',farmacia:'subj habla',correos:'pron cond',peluqueria:'pron ser',cumple:'subj pas',uvas:'subj cond',reyes:'pas',carnaval:'pron cond',verbena:'habla pron',inocentes:'habla pron',torneo:'cond ser',teatro:'habla pron',menu:'pron habla ser',churros:'cond habla',llamada:'pas subj',retiro:'pas cond',consejo:'subj cond',partido:'pas cond',juego:'pron habla',vuelta:'habla subj',examen:'pron pas',palabra:'ser habla',cena:'habla pron',metro:'ser cond',helado:'pron habla',calle:'ser habla',finde:'pas',pantallas:'cond subj',grupo:'subj habla',enfado:'pas habla',restaurante:'habla subj',devolver:'pron',medico:'pas cond',tren:'cond ser',planes:'habla cond',libros:'subj',perdido:'pas pron',mascota:'subj pron',debate:'subj cond',revista:'cond pas'};
const ABOUT={A1:'刚起步：能打招呼、说自己是谁、点简单的东西。',A2:'能应付熟悉的日常小事，比如买东西、问路、说昨天做了什么。',B1:'能讲经历、说看法、处理日常中的小麻烦。',B2:'能比较自如地讨论、假设和说服别人。'};
const isDone=x=>x.t==='c'?!!S.done[x.id]?.every(Boolean):!!x.k;
const tick=(t,id)=>{const x=S.pl?.tasks.find(x=>x.t===t&&x.id===id);if(x){x.k=1;save()}};
const taskName=x=>x.t==='d'?`专项练习：${SK[x.id.slice(0,-2)]}（${x.id.slice(-2)}）`:x.t==='c'?(s=>`对话：${s.zh}（${s.lv}）`)(SCENES.find(s=>s.id===x.id)):(s=>`阅读：${s.zh}（${s.cl||'B1'}）`)(STORIES.find(s=>s.id===x.id));
const taskHash=x=>(x.t==='d'?'drill-':x.t==='s'?'story-':'')+x.id;
function makePlan(a){
  const by={},sk={};TEST.forEach((q,i)=>{const ok=a[i]===0;by[q.l]=(by[q.l]||0)+ok;const k=sk[q.s]??={r:0,n:0,miss:[]};k.n++;ok?k.r++:k.miss.push(q.l)});
  // level = highest one passed without failing a lower one
  let lv='A1';for(const l of LEV){if(by[l]<NEED[l])break;lv=l}
  const at=LEV.indexOf(lv),up=LEV[Math.min(3,at+1)],cl=l=>LEV[Math.max(0,Math.min(LEV.indexOf(l),LEV.indexOf(up)))];
  const low=k=>k.miss.length?LEV.indexOf(k.miss[0]):9;
  const order=Object.keys(sk).sort((x,y)=>low(sk[x])-low(sk[y])||sk[x].r/sk[x].n-sk[y].r/sk[y].n);
  const weak=order.slice(0,3),want=lv,fresh=s=>S.done[s.id]?.every(Boolean)?1:0;
  const far=s=>Math.abs(LVS.indexOf(s.lv)-LVS.indexOf(want)),fit=s=>{const i=weak.findIndex(w=>TRAIN[s.b||s.id]?.includes(w));return i<0?3:i};
  const sc3=SCENES.filter(mayC).sort((x,y)=>fresh(x)-fresh(y)||far(x)-far(y)||fit(x)-fit(y)).slice(0,3);
  const tasks=[];weak.forEach((w,i)=>{const dl=sk[w].miss.length?cl(sk[w].miss[0]):up,ok=DLV.filter(mayD).sort((x,y)=>Math.abs(LVS.indexOf(x)-LVS.indexOf(dl))-Math.abs(LVS.indexOf(y)-LVS.indexOf(dl)));if(ok.length)tasks.push({t:'d',id:w+ok[0]});if(sc3[i])tasks.push({t:'c',id:sc3[i].id})});
  const ts=stLv(near(lv)),s=ts.find(s=>!S.read[s.id])||ts[0];if(s)tasks.push({t:'s',id:s.id});
  return {lv,t:Date.now(),d:day(),ok:a.filter(x=>x===0).length,by,sk,weak:weak.filter(w=>sk[w].miss.length),tasks,a}}
const gap=q=>q.q.replace('___','<span class="gap">＿＿＿</span>');
function test(){
  const a=S.tp??=[],i=a.length,q=TEST[i];save();
  v.innerHTML=`<div class="hd"><div><h1 tabindex="-1">水平测试</h1><p>第 ${i+1} / 20 题${i?'':'。不计时，不会就点“我不会”，猜对了反而测不准。'}</p></div></div><div class="bar"><i style="width:${i*5}%"></i></div><div class="box">${q.s==='oido'?pl('test-'+i,'再听一遍'):''}<p class="cue" style="margin:0" lang="${q.q.includes('___')?'es':'zh'}">${gap(q)}</p></div>${sh([0,1,2]).map(k=>`<button class="op" data-k="${k}">${q.o[k]}</button>`).join('')}<button class="op idk" data-k="-1">我不会</button>${i?'<button class="b" id="pv">上一题</button>':''}`;
  if(q.s==='oido')say('test-'+i);
  const re=()=>{stop();v.innerHTML='';test();scrollTo(0,0)};
  $$('.op').forEach(b=>b.onclick=()=>{a.push(+b.dataset.k);if(a.length<20)return re();S.pl=makePlan(a);S.tp=null;S.lv=near(S.pl.lv);active();stop();location.hash='plan'});
  if(i)$('#pv').onclick=()=>{a.pop();re()}}
function plan(){const p=S.pl;if(!p){location.hash='test';return}
  const n=p.tasks.findIndex(x=>!isDone(x)),bad=TEST.map((q,i)=>[q,i]).filter(([,i])=>p.a[i]!==0);
  v.innerHTML=`<div class="lvl"><b>${p.lv}</b><div><h1 tabindex="-1">大约是 ${p.lv} 水平</h1><p>20 题答对 ${p.ok} 题。${ABOUT[p.lv]}${me&&!mayD(p.lv)?`这个账号还没开通 ${p.lv}，可以请家长打开。`:''}</p></div></div>
<div class="box"><h2>七项能力</h2>${Object.keys(SK).map(k=>`<div class="sk"><span>${SK[k]}</span><span class="win" role="img" aria-label="答对 ${p.sk[k].r} / ${p.sk[k].n}">${Array.from({length:p.sk[k].n},(_,j)=>`<i class="${j<p.sk[k].r?'on':''}"></i>`).join('')}</span></div>`).join('')}<p class="fine">${p.weak.length?`先练：${p.weak.map(w=>SK[w]).join(' · ')}。`:'全部答对！计划里放的是更难的内容。'}</p></div>
<div class="box"><h2>我的学习计划</h2><p style="margin:0 0 10px">${n<0?'全部完成！隔几个星期再测一次，看看进步。':'按顺序来，一天一两项就够。'}</p>${p.tasks.map((x,i)=>`<button class="task ${isDone(x)?'dn':''} ${i===n?'nx':''}" data-go="${taskHash(x)}"><span>${taskName(x)}</span><em>${isDone(x)?'完成':i===n?'现在做':''}</em></button>`).join('')}</div>
${bad.length?`<details class="box"><summary>看看错题（${bad.length}）</summary>${bad.map(([q,i])=>`<div class="wr">${pl('test-'+i,'听正确的句子')}${tri([q.es,q.zh,q.en],{es:1,zh:1})}<p>${q.y}</p></div>`).join('')}</details>`:''}
<details class="box"><summary>全部专项练习</summary>${Object.keys(SK).map(k=>`<div class="sk"><span>${SK[k]}</span><span class="row">${DLV.filter(mayD).map(l=>`<button class="b" data-go="drill-${k+l}">${l}</button>`).join('')}</span></div>`).join('')}</details>
<p class="fine">这是 20 题的快速估计，只测语法、用法和听力，不测口语和写作，不能代替正式考试。</p><button class="b" id="again">重新测试</button>`;
  $('#again').onclick=()=>{S.tp=[];save();location.hash='test'}}
function drill(id){const k=id.slice(0,-2),l=id.slice(-2),que=DRILLS[k].map((q,i)=>[q,i]).filter(([q])=>q.l===l),tot=que.length;let n=0,first=0,again=false;
  const go=()=>{dropRec();const [q,i,re]=que[n],au=`d${k}-${i}`;let miss=false;
    v.innerHTML=`<div class="hd"><div><h1 tabindex="-1" style="font-size:30px">${SK[k]}</h1><p>${l} 专项练习，${re?'错题再来一次':`第 ${n+1} / ${tot} 题`}</p></div></div><div class="box">${k==='oido'?pl(au,'再听一遍'):''}<p class="cue" style="margin:0" lang="${q.q.includes('___')?'es':'zh'}">${gap(q)}</p></div><div id="q">${sh([0,1,2]).map(j=>`<button class="op" data-k="${j}">${q.o[j]}</button>`).join('')}</div>`;
    if(k==='oido')say(au);
    $$('.op').forEach(b=>b.onclick=()=>{
      if(b.dataset.k!=='0'){if(!miss)que.push([q,i,1]);miss=true;b.classList.add('bad');b.disabled=true;return}
      if(!miss&&!re)first++;
      $('#q').innerHTML=`<div class="box"><p class="msg" style="margin-top:0">${miss?'这个才对。':'对了！'}</p>${pl(au,'听整句')}${tri([q.es,q.zh,q.en],{es:1,zh:1})}<p>${q.y}</p><p style="font-weight:800;margin:12px 0 0">合上眼睛，把整句大声说一遍。</p>${recHtml}</div><button class="b go" id="nx">${n+1<que.length?'下一题':'完成'}</button>`;
      say(au);$('#nx').onclick=()=>{stop();n++;if(n<que.length){go();scrollTo(0,0)}else end()};$('#q').scrollIntoView({block:'nearest',behavior:'smooth'})})};
  const end=()=>{dropRec();tick('d',id);active();v.innerHTML=`<div class="hd"><div><h1 tabindex="-1">练完了</h1><p>${SK[k]}（${l}）：第一次就答对 ${first} / ${tot} 题。</p></div></div><div class="row"><button class="b go" data-go="${S.pl?'plan':'test'}">${S.pl?'回到我的计划':'测测我的水平'}</button><button class="b" id="rd">再练一遍</button></div>`;$('#rd').onclick=route;scrollTo(0,0)};
  go()}
// ---- accounts: sign in, first set-up, own account, parent's page ----
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ERR={login:'名字或密码不对。',locked:'试错太多次了，请过十分钟再试。',code:'设置码不对，再核对一下。',done:'家长账号已经建好了，请直接登录。',short:'密码要 6 到 72 位。',name:'名字要 1 到 20 个字。',old:'现在的密码不对。',levels:'至少选一个级别。',session:'登录过期了，请重新登录。',admin:'只有家长账号能做这件事。',full:'账号太多了。',state:'保存失败。'};
const fld=(id,t,type='text',x='')=>`<label class="fd" for="${id}">${t}<input id="${id}" name="${id}" type="${type}" ${type==='password'?'maxlength="72"':'maxlength="20"'} autocapitalize="none" spellcheck="false" required ${x}></label>`;
const pwNew='autocomplete="new-password" minlength="6"';
// runs one form: sends it, shows the error or calls ok
const form=(f,send,ok)=>f.onsubmit=async e=>{e.preventDefault();const b=$('[type=submit]',f),m=$('.er',f);b.disabled=true;m.textContent='';m.classList.remove('good');let r;
  try{r=await send()}catch{r={net:1}}if(!f.isConnected)return;b.disabled=false;
  if(r?.error==='session'&&me)return leave();
  if(r?.net||r?.error)m.textContent=r.net?'连不上服务器，检查一下网络再试。':ERR[r.error]||'出错了，请再试一次。';else ok(r,m)};
const fin=(t,cls='')=>`<p class="er ${cls}" role="alert"></p><button class="b go" type="submit">${t}</button>`;
function login(first){
  v.innerHTML=`<div class="hd"><div><h1 tabindex="-1">${first?'建家长账号':'登录'}</h1><p>${first?'只需要做一次。以后由这个账号给孩子建账号、开通级别。':'名字和密码由家长设置。'}</p></div></div><form class="box">${first?fld('code','设置码','text','autocomplete="off"'):''}${fld('nm','名字','text','autocomplete="username"')}${fld('pw',first?'密码（至少 6 位）':'密码','password',first?pwNew:'autocomplete="current-password"')}${fin(first?'建好并登录':'登录')}</form><button class="b" id="sw">${first?'已经有账号，去登录':'第一次使用：建家长账号'}</button>`;
  form($('form',v),()=>rpc(first?'setup':'login',{...(first?{code:$('#code').value}:{}),name:$('#nm').value,pw:$('#pw').value}),r=>{enter(r);location.hash=first?'manage':'';if(!first)route()});
  $('#sw').onclick=()=>login(!first)}
function account(){
  const old=get(KEY),mine=old?.days?.length&&!S.days.length;
  v.innerHTML=`<div class="hd"><div><h1 tabindex="-1">${esc(me.name)}</h1><p>${me.admin?'家长账号，全部级别都能看。':`已开通：${me.levels.join('、')}`}</p></div></div>
${me.admin?'<button class="b go" data-go="manage" style="margin-bottom:16px">管理孩子的账号</button>':''}${old?.days?.length?`<div class="box"><h2>以前的进度</h2><p style="margin:0 0 12px">这台设备上有登录功能之前的学习记录（${old.days.length} 天）。${mine?'':'会和这个账号的记录加在一起。'}</p><button class="b" id="mv">放进我的账号</button></div>`:''}
<form class="box"><h2>换密码</h2><input type="text" autocomplete="username" value="${esc(me.name)}" hidden>${fld('po','现在的密码','password','autocomplete="current-password"')}${fld('pn','新密码（至少 6 位）','password',pwNew)}${fin('换密码')}</form>
<div class="row"><button class="b" id="out">退出登录</button><span id="st" style="font-weight:700" role="status">${net==='off'?'现在离线，进度先存在这台设备上，联网后自动同步。':''}</span></div>`;
  form($('form',v),()=>rpc('password',{token:me.token,old:$('#po').value,new:$('#pn').value}),(r,m)=>{$('#po').value=$('#pn').value='';m.classList.add('good');m.textContent='密码换好了，其他设备要重新登录。'});
  if($('#mv'))$('#mv').onclick=()=>{S={...blank(),...merge(S,old)};put(KEY+'-old',old);put(KEY,null);save();account()};
  $('#out').onclick=async()=>{const b=$('#out');b.disabled=true;if(dirty)await sync();if(!me)return;
    if(dirty&&b.dataset.sure==null){b.dataset.sure='';b.disabled=false;b.textContent='仍然退出';$('#st').textContent='还没联网同步。退出后记录留在这台设备上，下次在这里登录会补上。';return}
    rpc('logout',{token:me.token}).catch(()=>{});leave()}}
async function manage(){
  v.innerHTML='<p class="tip">正在打开……</p>';let a;try{a=await rpc('list',{token:me.token})}catch{a=null}
  if(location.hash!=='#manage'||!me)return;if(a?.error==='session')return leave();
  if(!a||a.error){v.innerHTML=`<div class="box"><p class="er">${a?ERR[a.error]:'连不上服务器，检查一下网络再试。'}</p><button class="b go" id="re">再试一次</button></div>`;$('#re').onclick=manage;return}
  const lv=(on,id)=>`<fieldset class="lvs"><legend>能学的级别</legend>${LVS.map(l=>`<label><input type="checkbox" value="${l}" ${on.includes(l)?'checked':''}><span>${l}${READY.includes(l)?'':'<small>准备中</small>'}</span></label>`).join('')}</fieldset>`;
  const kids=a.filter(x=>!x.admin),got=f=>$$('.lvs input:checked',f).map(x=>x.value);
  v.innerHTML=`<div class="hd"><div><h1 tabindex="-1">孩子的账号</h1><p>${kids.length?'改完级别，孩子下次联网打开应用就生效。':'还没有孩子的账号，在下面建第一个。'}</p></div></div>${kids.map((x,i)=>`<form class="box" data-i="${i}"><h2>${esc(x.name)}</h2><p style="margin:0 0 10px">${x.seen?`学过 ${x.days} 天，练过 ${x.done} 段对话`:'还没登录过'}</p>${lv(x.levels)}${fld('k'+i,'新密码（不换就空着）','password','autocomplete="new-password" minlength="6"').replace(' required','')}<div class="row">${fin('保存')}<button class="b" type="button" data-del>删除</button></div></form>`).join('')}
<form class="box" id="add"><h2>新建孩子的账号</h2>${fld('an','名字（用小名就行，不要写全名）','text','autocomplete="off"')}${fld('ap','密码（至少 6 位）','password',pwNew)}${lv(['B1'])}${fin('建账号')}</form>`;
  $$('form[data-i]',v).forEach(f=>{const x=kids[+f.dataset.i];form(f,()=>rpc('put',{token:me.token,name:x.name,pw:$('[type=password]',f).value||null,levels:got(f)}),(r,m)=>{$('[type=password]',f).value='';m.classList.add('good');m.textContent='保存好了。'});
    const d=$('[data-del]',f);d.onclick=async()=>{if(d.dataset.sure==null){d.dataset.sure='';d.textContent='确定删除？学习记录也会删掉';d.style.color='var(--hot)';return}
      try{const r=await rpc('delete',{token:me.token,name:x.name});if(r.error)throw 0;manage()}catch{$('.er',f).textContent='没删成，请再试一次。'}}});
  form($('#add'),()=>kids.concat(a).some(x=>x.name===$('#an').value.trim().toLowerCase())?{error:'dup'}:rpc('put',{token:me.token,name:$('#an').value,pw:$('#ap').value,levels:got($('#add'))}),()=>manage())}
ERR.dup='已经有这个名字了，换一个。';
// ---- routing: #finde-0 … #finde-4, #story-0158, #daily ----
function route(){shut();stop();dropRec();const out=cloud&&!me;$('#back').hidden=$('#slow').hidden=out;if(out){$('#home').hidden=true;$('#app').hidden=false;return login()}const h=location.hash.slice(1),m=h.match(/^([a-z]+)(?:-(\w+))?$/)||[];
  sc=SCENES.find(s=>s.id===m[1]&&mayC(s));const st=m[1]==='story'&&STORIES.find(s=>s.id===m[2]&&mayS(s)),dr=m[1]==='drill'&&DRILLS[m[2]?.slice(0,-2)]&&DLV.includes(m[2].slice(-2))&&mayD(m[2].slice(-2)),ac=me&&(h==='account'||h==='manage'&&me.admin),on=!!(sc||st||dr||ac||['daily','test','plan'].includes(h));
  $('#home').hidden=on;$('#app').hidden=!on;v.innerHTML='';
  if(sc)pack(sc.id);if(sc){const d=S.done[sc.id]||[];step=m[2]!=null?Math.min(4,+m[2]||0):Math.max(0,STEPS.findIndex((_,k)=>!d[k]));scene()}else if(st){const h0=location.hash;v.innerHTML='<p class="tip">正在打开……</p>';Promise.all([pack(st.id),st.pg?pack(st.b):0]).then(()=>{if(location.hash===h0)story(st)})}else if(dr)drill(m[2]);else if(ac)h==='manage'?manage():account();else if(h==='test')test();else if(h==='plan')plan();else if(on)daily();else home();
  scrollTo(0,0);if(on)$('h1',v)?.focus({preventScroll:true})}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.say)say(d.say);
  else if(d.lg){const e=b.closest('.tri'),k=e.dataset.keep,on=b.getAttribute('aria-pressed')!=='true';
    if(!on&&k==='cue'&&$$('[aria-pressed=true]',e).length<2)return; // a prompt always keeps one language
    setLg(e,d.lg,on);if(k){S[k]=Object.fromEntries($$('[data-lg]',e).map(x=>[x.dataset.lg,x.getAttribute('aria-pressed')==='true']));save()}
    e.dispatchEvent(new Event('lg',{bubbles:true}))}
  else if(d.go)location.hash=d.go;
  else if(d.lv){setLv(d.lv);home()}
  else if(d.ba)$('#ba'+d.ba).scrollIntoView({behavior:'smooth'});
  else if(d.step!=null){const h=sc.id+'-'+d.step;if(location.hash.slice(1)===h)route();else location.hash=h}
  else if('home' in d||b.id==='back')location.hash='';
  else if('rec' in d)recTap(b);
  else if('hear' in d)hearTap(b);
  else if('mine' in d){stop();const s=slow;slow=false;playUrl(recUrl);slow=s}
  else if(b.id==='goDaily')location.hash='daily';
  else if(b.id==='slow'){slow=!slow;b.setAttribute('aria-pressed',slow);player.playbackRate=slow?.78:1}});
window.goBack=()=>{if(location.hash.length>1){location.hash='';return true}return false}; // Android back key
addEventListener('hashchange',route);route();if(me)sync();
}
