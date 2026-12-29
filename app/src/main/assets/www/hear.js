/* Say it, then compare with the model sentence. Two parts:
   Hear.match(model, heard) compares; Hear.listen(...) turns speech into text with the
   browser's own speech recognition or, in the Android app, the phone's (window.EAR). */
const Hear=(()=>{
const U=['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve','veinte','veintiuno','veintidós','veintitrés','veinticuatro','veinticinco','veintiséis','veintisiete','veintiocho','veintinueve'],
 T=['','','','treinta','cuarenta','cincuenta','sesenta','setenta','ochenta','noventa'],C=['','ciento','doscientos','trescientos','cuatrocientos','quinientos','seiscientos','setecientos','ochocientos','novecientos'];
const num=n=>n<30?U[n]:n<100?T[n/10|0]+(n%10?' y '+U[n%10]:''):n===100?'cien':n<1000?C[n/100|0]+(n%100?' '+num(n%100):''):n<1e6?(n<2000?'mil':num(n/1000|0)+' mil')+(n%1000?' '+num(n%1000):''):String(n);
// recognisers write "8", "9:30", "15 €", "20 %"; people say words
const say=s=>s.replace(/(\d{1,2}):(\d\d)/g,(_,h,m)=>num(+h)+(+m?' y '+({15:'cuarto',30:'media'}[+m]||num(+m)):'')).replace(/(\d)\.(?=\d{3}\b)/g,'$1').replace(/\d+/g,n=>' '+num(+n)+' ').replace(/€/g,' euros ').replace(/%/g,' por ciento ');
const W=/[a-záéíóúüñ]+/gi;
// what sounds the same counts as the same: accents, h, b/v, ll/y, ge/je, un/uno (never un/una)
const key=w=>{w=w.toLowerCase().replace(/ñ/g,'\u0001').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ch/g,'\u0002').replace(/h/g,'').replace(/v/g,'b').replace(/ll/g,'y').replace(/g(?=[ei])/g,'j').replace(/qu(?=[ei])/g,'k').replace(/c(?=[ei])/g,'z').replace(/[cq]/g,'k').replace(/^ps/,'s').replace(/i$/,'y');return w==='uno'?'un':w};
const lev=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=q}return p[b.length]};
const near=(a,b)=>1-lev(a,b)/Math.max(a.length,b.length)>=.6;
const SMALL=/^(uf+|ja|je|eh|ah|oh|uy|bah|hala|zas|mm+)$/i;
const words=s=>(say(s).match(W)||[]);
/* st[i]: 2 right, 1 nearly (another form of the word), 0 not heard; as[i]: what was heard instead */
function match(model,heard){
  const a=words(model),b=words(heard),x=a.map(key),y=b.map(key),n=x.length,m=y.length,D=Array.from({length:n+1},()=>[]),B=Array.from({length:n+1},()=>[]);
  for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){let c=i||j?1e9:0,k='';const t=(d,op)=>{if(d<c){c=d;k=op}};
    if(i&&j&&x[i-1]===y[j-1])t(D[i-1][j-1],'=');
    if(i&&j>1&&x[i-1]===y[j-2]+y[j-1])t(D[i-1][j-2],'2');
    if(i>1&&j&&x[i-2]+x[i-1]===y[j-1])t(D[i-2][j-1],'3');
    if(i&&j&&x[i-1]!==y[j-1]&&near(x[i-1],y[j-1]))t(D[i-1][j-1]+1.1,'~');
    if(i)t(D[i-1][j]+1,'-');if(j)t(D[i][j-1]+1,'+');D[i][j]=c;B[i][j]=k}
  const st=Array(n).fill(0),as=Array(n),extra=[];
  for(let i=n,j=m;i||j;){const k=B[i][j];if(k==='='){st[--i]=2;j--}else if(k==='2'){st[--i]=2;j-=2}else if(k==='3'){st[--i]=2;st[--i]=2;j--}else if(k==='~'){st[--i]=1;as[i]=b[--j]}else if(k==='-')i--;else extra.unshift(b[--j])}
  a.forEach((w,i)=>{if(SMALL.test(w)){st[i]=2;as[i]=undefined}}); // recognisers often drop these
  const ok=st.filter(s=>s===2).length;return{words:a,st,as,extra,ok,n,score:n?ok/(n+extra.length):0,heard}}
// segs: one list of alternatives per stretch of speech; keep the wording closest to the model
function best(model,segs){let pick=segs.map(s=>s[0]);const j=()=>pick.join(' ');let r=match(model,j());
  segs.forEach((s,i)=>s.slice(1).forEach(t=>{const o=pick[i];pick[i]=t;const q=match(model,j());if(q.score>r.score)r=q;else pick[i]=o}));return r}
const SR=window.SpeechRecognition||window.webkitSpeechRecognition,EAR=window.EAR;
const can=()=>{try{return EAR?EAR.ok():!!SR}catch{return false}};
let live=null;
/* Listens until end() is called, the speaker stays silent, or full(segs) says everything was heard.
   on.text(string) while speaking, on.done(segs, error) once. */
function listen(on){
  if(live)live.kill();
  const segs=[];let part='',over=false,ending=false,empty=0,dog=0,r=null,got=[];
  const finish=e=>{if(over)return;over=true;clearTimeout(dog);if(live===me)live=null;if(part)segs.push([part]);on.done(segs,segs.length?'':e||'silent')};
  const text=()=>on.text([...segs.map(s=>s[0]),part].filter(Boolean).join(' '));
  // one session of the recogniser is finished: alts = its result, err = its error
  const ended=(list,err)=>{if(over)return;
    if(!list.length&&part)list=[[part]];part='';segs.push(...list);empty=list.length?0:empty+1;text();
    if(err||ending||(segs.length?empty:empty>1)||on.full(segs))return finish(err);
    setTimeout(()=>{if(!over&&!ending)start();else finish()},150)};
  const start=EAR?()=>EAR.start():()=>{got=[];let bad='';r=new SR();r.lang='es-ES';r.interimResults=true;r.maxAlternatives=3;r.continuous=!/Android/i.test(navigator.userAgent);
    r.onresult=e=>{if(over)return;got=[];part='';for(const x of e.results){const s=[...x].map(a=>a.transcript.trim()).filter(Boolean);if(!s.length)continue;if(x.isFinal)got.push(s);else part+=(part&&' ')+s[0]}
      on.text([...segs,...got].map(s=>s[0]).concat(part||[]).join(' '));if(!part&&on.full([...segs,...got]))me.end()};
    r.onerror=e=>{if(!['no-speech','aborted'].includes(e.error))bad=e.error};
    r.onend=()=>ended(got,bad);
    try{r.start()}catch{finish('audio-capture')}};
  const me={end(){if(over||ending)return;ending=true;try{EAR?EAR.stop():r.stop()}catch{}dog=setTimeout(()=>{if(!EAR){segs.push(...got)}finish()},4000)},
    kill(){if(over)return;over=true;clearTimeout(dog);if(live===me)live=null;try{if(EAR)EAR.cancel();else{r.onend=r.onresult=r.onerror=null;r.abort()}}catch{}}};
  live=me;
  window.EARS=(k,x)=>{if(over||live!==me)return;
    if(k==='part'){if(x[0]){part=x[0];text()}}
    else if(k==='final')ended(x.length?[x]:[],'');
    else ended([],x==='6'||x==='7'?'':({1:'network',2:'network',4:'network',9:'not-allowed',12:'language-not-supported',13:'language-not-supported'}[x]||'failed'))};
  start();return me}
return{match,words,best,listen,can,drop:()=>live&&live.kill(),get on(){return!!live}}})();
