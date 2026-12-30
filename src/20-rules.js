const VERSION=10;
// ---------- state ----------
let S=null, role='solo', view=0, sel=null, held=null, pours={}, conn=null, peer=null, partnerView=-1;
let cfg={me:'Chef',guest:'',line:'',music:.5,sound:.7,quiet:false}, toast=null, toastId=0, mouse={x:-99,y:-99}, lastBell={};
const rnd=n=>Math.floor(Math.random()*n), choose=a=>a[rnd(a.length)], clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const own=(o,k)=>!!o&&Object.prototype.hasOwnProperty.call(o,k);
function cleanSave(o){
  if(!o||typeof o!=='object')return null;
  const n=(v,lo)=>Number.isFinite(v)?clamp(Math.floor(v),lo,2e9):lo,up={},decor={},eq={...FREE},fused={};
  const bag=(o,ok,len)=>{const r={};if(o&&typeof o==='object')for(const k of Object.keys(o).slice(0,400))if(k!=='__proto__'&&(!ok||ok(k)))r[k.slice(0,len||20)]=n(o[k],0);return r};
  for(const k in UPS){const v=o.up&&own(o.up,k)?n(+o.up[k],0):0;if(v)up[k]=Math.min(v,UPS[k].cost.length)}
  for(const k in DECOR){if(o.decor&&own(o.decor,k)&&o.decor[k])decor[k]=1;if(!DECOR[k][2])decor[k]=1}
  for(const k in SPOTS){const v=o.eq&&own(o.eq,k)?o.eq[k]:'';if(own(DECOR,v)&&decor[v]&&DECOR[v][1]===k)eq[k]=v}
  for(const m of MENUS)if(m.from&&o.fused&&own(o.fused,m.id)&&o.fused[m.id])fused[m.id]=1;
  const kid=typeof o.kid==='string'&&/^[a-z0-9]{4,12}$/.test(o.kid)?o.kid:Math.random().toString(36).slice(2,10).padEnd(8,'0');
  return{kid,kname:typeof o.kname==='string'&&o.kname.trim()?o.kname.trim().slice(0,18):'Our kitchen',at:Number.isFinite(o.at)?o.at:0,day:n(o.day,1),coins:n(o.coins,0),xp:n(o.xp,0),gems:n(o.gems,0),up,fans:bag(o.fans,null,12),cooked:bag(o.cooked,k=>MENUS.some(m=>m.id===k)),fused,decor,eq,
    n:o.n?bag(o.n,null,12):{served:Object.values(bag(o.cooked)).reduce((a,b)=>a+b,0),days:n(o.day,1)-1},stick:bag(o.stick,k=>STICK.some(q=>q[0]===k),12),sou:bag(o.sou,k=>/^[01]-\d+$/.test(k)),hired:bag(o.hired,k=>own(HELPERS,k)),
    helper:own(HELPERS,o.helper)&&o.hired&&own(o.hired,o.helper)?o.helper:'',style:own(STYLES,o.style)?o.style:'classic',ch:clamp(n(o.ch,0),0,CHAPTERS.length),cb:n(o.cb,0),gild:bag(o.gild,k=>MENUS.some(m=>m.id===k)),town:bag(o.town,k=>own(TOWN,k)),h:cleanHouse(o.h),hxp:n(o.hxp,0),place:own(MODES,o.place)?o.place:'stall',w:cleanWorld(o.w),shuf:o.shuf===0||o.shuf===false?0:1,bag:Array.isArray(o.bag)?o.bag.filter(k=>own(MODES,k)).slice(0,40):[],seen:bag(o.seen,k=>own(MODES,k))};
}
// three save slots, plus copies of kitchens you cooked in as a guest
let slot=1;const SLOTS=[1,2,3], slotKey=n=>'twospoons-slot'+n, SHARED='twospoons-shared';
const readKey=k=>{try{return cleanSave(JSON.parse(localStorage.getItem(k)))}catch(e){return null}};
const load=(n=slot)=>readKey(slotKey(n));
function writeSlot(n,o){try{localStorage.setItem(slotKey(n),JSON.stringify(o));return true}catch(e){return false}}
function dropSlot(n){try{localStorage.removeItem(slotKey(n))}catch(e){}}
try{if(!localStorage.getItem('twospoons-moved')){const o=readKey('twospoons');if(o&&!load(1))writeSlot(1,o);localStorage.setItem('twospoons-moved','1')}}catch(e){}
function sharedSaves(){let o={};try{o=JSON.parse(localStorage.getItem(SHARED))||{}}catch(e){}return Object.keys(o).map(k=>o[k]&&{host:String(o[k].host||'').slice(0,12),save:cleanSave(o[k].save)}).filter(q=>q&&q.save).sort((a,b)=>b.save.at-a.save.at).slice(0,3)}
function stashShared(s){const c=cleanSave(s);if(!c||!c.kid)return;const o={};for(const q of sharedSaves())if(q.save.kid!==c.kid&&Object.keys(o).length<2)o['k'+q.save.kid]=q;o['k'+c.kid]={host:s.names&&s.names[0],save:c};try{localStorage.setItem(SHARED,JSON.stringify(o))}catch(e){}}
const sumOf=t=>{let h=7;for(const ch of t)h=(h*31+ch.charCodeAt(0))>>>0;return h.toString(36)};
function saveCode(){const o=load();if(!o)return'';const b=btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o))));return'SPOON.'+b+'.'+sumOf(b)}
function readCode(t){
  const m=/^SPOON\.([A-Za-z0-9+\/=]+)\.([a-z0-9]+)$/.exec(t.replace(/\s+/g,''));if(!m||sumOf(m[1])!==m[2])return null;
  try{return cleanSave(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[1]),c=>c.charCodeAt(0)))))}catch(e){return null}
}
async function copyCode(box){
  const c=saveCode();if(!c)return'No save yet. Finish a day first.';
  box.value=c;box.focus();box.select();
  try{await navigator.clipboard.writeText(c);return'Save code copied. Paste it somewhere safe.'}catch(e){return'Press Ctrl+C to copy the selected code.'}
}
let savedAt=0;
function save(){if(role==='guest')return false;const o=cleanSave({...S,at:Date.now()});if(writeSlot(slot,o)){S.at=o.at;savedAt=o.at;return true}return false}
const lvl=k=>(S&&S.up[k])||0;
const unlocked=xp=>MENUS.filter(m=>m.from?!!S.fused[m.id]:m.by?wRank(m.by[0])>=m.by[1]:xp>=m.xp);
const cookedOf=id=>S.cooked[id]||0;
const needOf=m=>m.need||FUSE_NEED;
const canFuse=m=>m.from&&!S.fused[m.id]&&m.from.every(id=>cookedOf(id)>=needOf(m)&&unlocked(S.xp).some(q=>q.id===id));
const charm=()=>Object.keys(S.decor).filter(k=>DECOR[k][2]).length;
const slots=()=>2+lvl('burner'), cap=()=>Math.max(4,10+5*lvl('trays')+fx('stock'));
const gearOf=c=>ON[MENUS[c.order.menu].id], cookData=c=>c.dish.d[c.dish.step];
const stockKey=(m,k)=>m.id+'.'+k, stockOf=(m,k)=>{const v=S.stock[stockKey(m,k)];return v===undefined?cap():v};
const needsCare=(c,d)=>{const m=MENUS[c.order.menu];return d.on&&!m.flip&&!d.care&&d.t[0]>=SECS[c.order.sp[c.dish.step].lv]*.4};
function newState(){
  const s=load()||cleanSave({});
  S={...s,phase:'shop',cs:[],spawned:0,total:0,next:0,nid:1,last:null,log:[],names:[cfg.me,''],fresh:'',ver:VERSION,gver:0,stock:{},ref:{},streak:0,special:0,goals:[],earned:0,pops:[],news:[],fx:{},card:-1,recent:[],intro:!load()};
  if(!S.cb&&S.ch>0)markChapter();if(s.at)stickers();S.news=[];S.special=MENUS.indexOf(choose(unlocked(S.xp)));if(pendName){S.kname=pendName;pendName=''}save();
}
let pendName='';
function startDay(){
  S.fx=dayFx();S.phase='play';S.cs=[];S.spawned=0;S.total=Math.max(3,crowdOn(S.day)+lvl('sign')+fx('crowd'));S.next=0;S.log=[];S.fresh='';S.earned=0;S.shut=0;S.best=null;S.pops=[];S.news=[];pours={};
  S.modeSum=null;S.houseSum=null;S.stock={};S.ref={};S.streak=0;S.saves=lvl('insure');S.kinds=[];S.gp=0;S.burst=fx('burst');S.rushing=0;
  const ok=Object.keys(GOALS).filter(k=>(k!=='fusion'||Object.keys(S.fused).length>1)&&(k!=='mad'||S.day>12)&&(k!=='plain'||S.day>4)&&(k!=='kinds'||S.xp>1800)&&(k!=='homes'||S.xp>8000)&&(k!=='sweet'||S.xp>1200)&&(k!=='drinks'||S.xp>2500)),up=Math.floor(Math.min(S.day,600)/150);S.hall=S.tk=S.fm=S.fc=S.vn=null;S.bag=(S.bag||[]).filter(k=>k!==S.place);S.seen[S.place]=1;if(S.place==='house')openHouse();if(OPEN[S.place])OPEN[S.place]();
  S.goals=S.day<2?[]:ok.sort(()=>Math.random()-.5).slice(0,2).map(k=>({k,n:k==='coins'?Math.round(choose(GOALS[k][2])*(1+Math.min(S.day,500)/25)/10)*10:choose(GOALS[k][2])+(['great','perfect','streak','quick'].includes(k)?up:0),have:0,done:false}));
}
const bump=(k,v,set)=>{for(const o of S.goals)if(o.k===k&&!o.done){o.have=set?Math.max(o.have,v):o.have+v;if(o.have>=o.n){o.done=true;S.gems++;tally('goals');news('Goal done! +1 golden spoon','good')}}};
// any food can come with something left out; dishes that would be empty get a single filling instead
const canSkip=m=>m.steps.map((s,i)=>s==='scatter'||s==='cut'||(s==='pour'&&!m.liquid)||s==='ice'||(s==='stack'&&m.base.mid)?i:-1).filter(i=>i>=0);
function leaveOut(o){const m=MENUS[o.menu],l=canSkip(m),i=m.steps.indexOf('stack');if(i>=0&&!l.includes(i))l.push(i);if(!l.length)return o;const k=choose(l);o.sp[k]=k===i&&!m.base.mid?{seq:[choose(openTops(m))],only:true}:{none:true};return o}
const newData=st=>st==='cook'?{on:false,slot:0,side:0,t:[0,0],care:false}:st==='pour'?{k:null,f:0,s:[]}:st==='cut'?{a:[]}:st==='ice'?{n:0}:{p:[]};
const curStep=c=>c.dish&&MENUS[c.order.menu].steps[c.dish.step];

// ---------- scoring ----------
// The sauce judge: scores how nice any drawing looks. It never compares it with the order.
function spread(s,gap,max){ // evenly spaced points along every stroke
  const L=(s||[]).filter(l=>l.length),len=L.reduce((t,l)=>t+l.reduce((q,p,i)=>i?q+Math.hypot(p[0]-l[i-1][0],p[1]-l[i-1][1]):0,0),0),step=Math.max(gap,len/max);
  return{len,out:L.map(l=>{const o=[l[0]];let need=step;for(let i=1;i<l.length;i++){let[x,y]=l[i-1];const[X,Y]=l[i];let d=Math.hypot(X-x,Y-y);while(d>=need){x+=(X-x)*need/d;y+=(Y-y)*need/d;o.push([x,y]);d-=need;need=step}need-=d}return o})};
}
const nearest=(A,B)=>A.reduce((t,a)=>{let m=1e9;for(const b of B){const d=(a[0]-b[0])**2+(a[1]-b[1])**2;if(d<m)m=d}return t+Math.sqrt(m)},0)/A.length;
const centred=P=>{const x=P.reduce((t,p)=>t+p[0],0)/P.length,y=P.reduce((t,p)=>t+p[1],0)/P.length,r=Math.sqrt(P.reduce((t,p)=>t+(p[0]-x)**2+(p[1]-y)**2,0)/P.length)||1;return{x,y,r,P:P.map(p=>[(p[0]-x)/r,(p[1]-y)/r])}};
let ideals=null;
function beauty(s){
  const{len,out}=spread(s,14,1400);if(len<25)return 0;
  // 1. clean lines: how suddenly the direction changes, forgiving real corners
  const rough=[];let turn=0,abs=0;
  for(const l of out){let last=null,dir=null;for(let i=1;i<l.length;i++){const a=Math.atan2(l[i][1]-l[i-1][1],l[i][0]-l[i-1][0]);if(dir!==null){let t=a-dir;t=Math.atan2(Math.sin(t),Math.cos(t));turn+=t;abs+=Math.abs(t);if(last!==null)rough.push(Math.abs(t-last));last=t}dir=a}}
  rough.sort((x,y)=>x-y);const low=rough.slice(0,Math.ceil(rough.length*.7)),r=low.length?low.reduce((x,y)=>x+y,0)/low.length:0,clean=clamp(1-(r-.2)/.75,0,1);
  // 2. harmony: mirrored, repeating, spiralling, or close to a well-known pretty shape
  const pts=spread(s,6,170).out.flat(),c=centred(pts),fits=Q=>clamp(1-(Math.max(nearest(c.P,Q),nearest(Q,c.P))-.1)/.32,0,1);let art=0;
  for(let i=0;i<12;i++){const a=i*Math.PI/12,C=Math.cos(2*a),N=Math.sin(2*a);art=Math.max(art,fits(c.P.map(([x,y])=>[x*C+y*N,x*N-y*C])))}
  for(let n=2;n<7;n++){const C=Math.cos(Math.PI*2/n),N=Math.sin(Math.PI*2/n);art=Math.max(art,fits(c.P.map(([x,y])=>[x*C-y*N,x*N+y*C])))}
  ideals=ideals||Object.keys(SHAPES).map(k=>centred(spread(shapeLines(k),6,170).out.flat()).P);for(const q of ideals)art=Math.max(art,fits(q));
  if(abs>7&&Math.abs(turn)/abs>.85)art=Math.max(art,clean);
  // 3. placing: big enough to see and sitting in the middle of the food
  const place=clamp(c.r/32,0,1)*(1-clamp((Math.hypot(c.x,c.y)-20)/80,0,1));
  // a lone dash or a tiny mark is neat, but not much of a drawing
  let xx=0,yy=0,xy=0;for(const[x,y]of c.P){xx+=x*x;yy+=y*y;xy+=x*y}const half=(xx+yy)/2,gap=Math.sqrt(((xx-yy)/2)**2+xy*xy),wide=Math.sqrt(Math.max(0,half-gap)/(half+gap||1));
  const effort=Math.min(1,len/90)*(.45+.55*Math.min(1,wide/.18))*(.7+.3*Math.min(1,len/260));
  // 4. mess: a tangle of lines crossing each other
  let cross=0;const seg=[];spread(s,8,260).out.forEach((l,k)=>{for(let i=1;i<l.length;i++)seg.push([l[i-1],l[i],k,i])});
  const o=(p,q,z)=>(q[0]-p[0])*(z[1]-p[1])-(q[1]-p[1])*(z[0]-p[0]);
  for(let i=0;i<seg.length;i++)for(let j=i+1;j<seg.length;j++){const[A,B,k,m]=seg[i],[D,F,k2,m2]=seg[j];if(k===k2&&m2-m<2)continue;if(o(A,B,D)*o(A,B,F)<0&&o(D,F,A)*o(D,F,B)<0)cross++}
  const mess=clamp((cross/(len/100)-1.4)*.16,0,.45);
  return Math.round(clamp((clean*.42+(.4+.6*art)*.36+place*.24-mess)*100*effort,0,100));
}
let strokeOf={};
function scoreStep(m,st,sp,d){
  if(sp.none){const n=st==='pour'?d.s.length*4:st==='cut'?d.a.length*2:st==='ice'?d.n:d.p.length;return clamp(100-n*20,0,100)}
  if(st==='cook'){
    const one=t=>clamp(100-Math.max(0,Math.abs(t-SECS[sp.lv])-zoneOf(d))*17,0,100);
    return m.flip?(one(d.t[0])+one(d.t[1]))/2:Math.max(0,one(d.t[0])-(d.care||sp.lv===3?0:15));
  }
  if(st==='pour')return(m.liquid?clamp(100-Math.max(0,Math.abs(d.f-sp.lv)-.035-lvl('ladle')*.009)*330,0,100):judge(d.s))*(d.k===sp.k?1:.3);
  if(st==='ice')return clamp(100-Math.max(0,Math.abs(d.n-sp.n)*(26-lvl('icebox')*4)-lvl('icebox')*3),0,100);
  if(st==='cut'){
    const need=sp.n/2,a=d.a.slice().sort((x,y)=>x-y);
    if(!a.length)return 0;
    let e=0;const ideal=Math.PI/need;
    a.forEach((v,i)=>{const g=i<a.length-1?a[i+1]-v:a[0]+Math.PI-v;e+=Math.abs(g-ideal)});
    return clamp(100-Math.abs(a.length-need)*30-Math.max(0,e/a.length-.06-lvl('board')*.02)*(need>4?200:130),0,100);
  }
  if(st==='stack'){
    let s=100;const n=Math.max(sp.seq.length,d.p.length);
    for(let i=0;i<n;i++)if(!d.p[i]||d.p[i].k!==sp.seq[i])s-=100/n;
    const off=d.p.reduce((q,p)=>q+Math.max(0,Math.abs(p.x)-8),0)/(d.p.length||1);
    return clamp(s-off*1.1,0,100);
  }
  let s=100;const got={};d.p.forEach(p=>got[p.k]=(got[p.k]||0)+1);
  new Set([...Object.keys(got),...Object.keys(sp.c)]).forEach(k=>s-=20*Math.abs((got[k]||0)-(sp.c[k]||0)));
  d.p.forEach((p,i)=>{for(let j=0;j<i;j++)if(Math.hypot(p.x-d.p[j].x,p.y-d.p[j].y)<24-lvl('tongs')*2.5)s-=7});
  return clamp(s,0,100);
}

// ---------- host rules: every action from either player passes through here ----------
function act(who,a){
  if(!S||!a||typeof a!=='object')return;
  if(a.t==='stop'){delete pours[who];return}
  if(S.phase==='shop'){
    if(a.t==='name'&&typeof a.v==='string'&&a.v.trim()){S.kname=a.v.trim().slice(0,18);save()}
    if(a.t==='day')startDay();
    if(a.t==='buy'&&own(UPS,a.k)){const p=UPS[a.k].cost[lvl(a.k)];if(p&&S.coins>=p){S.coins-=p;S.up[a.k]=lvl(a.k)+1;stickers();save()}}
    houseShop(who,a);worldShop(who,a);if(a.t==='shuf'){S.shuf=S.shuf?0:1;save()}
    if(a.t==='decor'&&own(DECOR,a.k)){const[,spot,price,cur]=DECOR[a.k],purse=cur==='s'?'gems':'coins';
      if(!S.decor[a.k]&&S[purse]>=price){S[purse]-=price;S.decor[a.k]=1}
      if(S.decor[a.k]){S.eq[spot]=a.k;save()}}
    if(a.t==='fuse'){const m=MENUS.find(q=>q.id===a.k);if(m&&canFuse(m)){S.fused[m.id]=1;S.gems+=2;S.special=MENUS.indexOf(m);S.pops.push({kind:'fuse',id:m.id,n:S.nid++});stickers();save()}}
    if(a.t==='gild'&&menuById(a.k)&&levelOf(a.k)>=5&&!S.gild[a.k]&&S.gems>=GILD){S.gems-=GILD;S.gild[a.k]=1;stickers();save()}
    if(a.t==='town'&&own(TOWN,a.k)&&!S.town[a.k]&&S.coins>=TOWN[a.k][2]){S.coins-=TOWN[a.k][2];S.town[a.k]=1;S.gems+=3;stickers();save()}
    if(a.t==='card'&&cardsOf().includes(a.k))S.card=S.card===a.k?-1:a.k;
    if(a.t==='style'&&own(STYLES,a.k)&&S.day>=STYLES[a.k][3]){S.style=a.k;save()}
    if(a.t==='help'&&own(HELPERS,a.k)){if(!own(S.hired,a.k)&&S.gems>=HELPERS[a.k][4]){S.gems-=HELPERS[a.k][4];S.hired[a.k]=0;S.helper=a.k}else if(own(S.hired,a.k))S.helper=S.helper===a.k?'':a.k;save()}
    return;
  }
  if(houseAct(who,a)||modeAct(who,a))return;
  const c=S.cs.find(q=>q.id===a.c);if(!c)return;
  const m=MENUS[c.order.menu];
  if(a.t==='order'){if(!S.hall)takeOrder(c);return}
  if(a.t==='peek'){if(c.hide===0&&c.taken){c.hide=6;c.pat=Math.max(0,c.pat-.08)}return}
  if(a.t==='start'){if(c.taken&&!c.dish&&!c.plated)delete c.chef,c.dish={step:0,d:[newData(m.steps[0])]};return}
  if(!c.dish)return;
  const st=curStep(c),d=c.dish.d[c.dish.step];
  if(a.t==='serve'){if(!st){if(S.tk)cooked(c);else if(S.hall){if(!c.plated){c.plated=1;evRm=0;hSay('ding',PASS[0],PASS[1])}}else serve(c)}return}
  if(!st)return;
  const advance=()=>{for(const w in pours)if(pours[w].c===c.id)delete pours[w];c.dish.step++;const n=curStep(c);if(n)c.dish.d.push(newData(n))};
  if(st==='cook'){
    if(a.t==='on'&&!d.on){
      const used=S.cs.filter(q=>curStep(q)==='cook'&&cookData(q).on&&gearOf(q)===gearOf(c)).map(q=>cookData(q).slot);
      for(let i=0;i<slots();i++)if(!used.includes(i)){d.slot=i;d.on=true;break}
    }
    if(a.t==='care'&&needsCare(c,d)){d.care=true;bump('care',1)}
    if(a.t==='flip'&&d.on&&m.flip&&d.side===0){d.side=1;bump('care',1)}
    if(a.t==='off'&&d.on&&(!m.flip||d.side===1)){d.on=false;advance()}
    return;
  }
  if(a.t==='refill'){const k=m.tops&&own(m.tops,a.k)&&stockKey(m,a.k);if(k&&stockOf(m,a.k)<cap()&&!S.ref[k])S.ref[k]=refTime();return}
  if(a.t==='next'){advance();return}
  if(a.t==='ice'){if(st==='ice'&&d.n<14)d.n++;return}
  if(a.t==='undo'){if(st==='ice')d.n=Math.max(0,d.n-1);else if(st==='cut')d.a.pop();else if(d.p)d.p.pop();else if(d.s&&d.s.length){d.s.pop();strokeOf={};d.r=(d.r||0)+1;if(!d.s.length)d.k=null}else{d.k=null;d.f=0}return}
  if(a.t==='paint'&&st==='pour'&&!m.liquid&&own(m.pours,a.k)&&openPours(m).includes(a.k)&&(!d.k||d.k===a.k)&&Array.isArray(a.p)&&a.p.length<=160&&a.p.every(Number.isFinite)){
    let q=strokeOf[who];if(a.n||!q||q.d!==d||!d.s[q.i]){d.s.push([]);q=strokeOf[who]={d,i:d.s.length-1}}
    d.k=a.k;const l=d.s[q.i];
    for(let i=0;i+1<a.p.length;i+=2){let x=a.p[i],y=a.p[i+1];const r=Math.hypot(x,y);if(r>112){x*=112/r;y*=112/r}x=Math.round(x);y=Math.round(y);
      const e=l[l.length-1],L=e?Math.hypot(x-e[0],y-e[1]):0;if(e&&L<5)continue;l.push([x,y])}
    return;
  }
  if(a.t==='pour'&&m.liquid&&st==='pour'&&own(m.pours,a.k)&&openPours(m).includes(a.k)&&(!d.k||d.k===a.k)){d.k=a.k;pours[who]={c:c.id};return}
  if(a.t==='put'&&Number.isFinite(a.x)&&Number.isFinite(a.y)){
    if(st==='cut'){if(d.a.length<10)d.a.push(((Math.atan2(a.y,a.x)%Math.PI)+Math.PI)%Math.PI)}
    else if(d.p&&own(m.tops,a.k)&&openTops(m).includes(a.k)&&d.p.length<20&&stockOf(m,a.k)>0){S.stock[stockKey(m,a.k)]=stockOf(m,a.k)-1;d.p.push({k:a.k,x:clamp(a.x,-110,110),y:clamp(a.y,-110,110)})}
  }
}
function serve(c){
  const m=MENUS[c.order.menu],rows=[['Waiting',Math.round(clamp(c.pat*125,0,100))]];
  m.steps.forEach((st,i)=>rows.push([stepName(m,st),Math.round(scoreStep(m,st,c.order.sp[i],c.dish.d[i]))]));
  const w=rows.map((r,i)=>i&&S.style==='artist'&&m.steps[i-1]==='pour'&&!m.liquid?2:1),raw=Math.round(rows.reduce((s,r,i)=>s+r[1]*w[i],0)/w.reduce((a,b)=>a+b,0)),avg=c.auto?Math.min(raw,c.auto):raw;if(c.auto)for(const r of rows)if(r!==rows[0])r[1]=Math.min(r[1],c.auto);
  const fan=own(S.fans,c.name)?S.fans[c.name]:0,special=S.special===c.order.menu,was=cookedOf(m.id),xp0=S.xp;
  if(c.auto);else if(avg>=80)S.streak++;else if(S.streak&&S.saves>0){S.saves--;news('Second chance used. Your streak lives on.','good')}else S.streak=0;
  const strange=!c.mad?1:c.mad==='critic'?(avg>=85?2.5+lvl('pen')*.4:.5):MADS[c.mad][2]+lvl('earplugs')*.12;
  let tip=avg/10*(1+Math.min(fan,5)*.1)*(1+clamp(S.streak-1,0,5)*.1)*(special?1.5+lvl('chalk')*.2:1)*(m.from?1.5:1)*(1+lvl('jar')*.1)*fx('tip')*(1+.02*Object.keys(S.town).length)*strange*worth(m)*(helpLv('mr')?1.05+.05*helpLv('mr'):1)*(m.drink?1+lvl('mixer')*.08:1);
  if(S.style==='perfect')tip*=avg<80?0:avg>=95?2:1;const home=avg>=50?farmFresh(c):1;tip=Math.round(tip*home);
  const gem=(avg>=95&&(S.gp=(S.gp||0)+1)<=3?1:0)+(Math.random()<lvl('clover')*.02+fx('spoon')?1:0);
  if(avg>=75)S.fans[c.name]=fan+1+fx('fan');if(fx('fan')&&!STORY_AT.includes(S.fans[c.name])&&STORY_AT.includes(S.fans[c.name]-1)&&avg>=75)S.fans[c.name]--;
  S.coins+=tip;S.earned+=tip;tally('earned',tip);S.xp+=Math.round(avg*(1+lvl('books')*.08)*fx('xp')*(helpLv('sage')?1.08+.05*helpLv('sage'):1));S.gems+=gem;S.log.push(avg);
  if(avg>=50)S.cooked[m.id]=was+1;
  if(avg>=80)bump('great',1);if(avg>=95)bump('perfect',1);if(special)bump('special',1);bump('streak',S.streak,true);
  S.last={id:S.nid+++S.day*10000,cid:c.id,menu:c.order.menu,name:c.name,look:c.look,rows,avg,tip,gem,mad:c.mad,d:{id:-9,order:c.order,dish:c.dish},drink:!!m.drink,streak:S.streak,special,
    line:c.line||choose(m.drink?avg>89?['I heard a small angel. It burped.','One more. Then one more.','Colder than my ex. Perfect.','I would bathe in this.']:avg>74?['Ahhh. Yes.','That hit the spot.','Cheers, chef!','Slurp. That is a compliment.']:avg>49?['It is... wet.','I have had rain with more ideas.','Bold. Very bold.']:['Is this the dishwater?','My straw tried to leave.','I will stay thirsty, thanks.']:avg>89?['I would cross the city for this.','I need a minute. That was art.','Marry me. Or at least make seconds.','My ancestors felt that.']:avg>74?['Lovely! See you tomorrow.','Yes. This. Always this.','I am telling everybody.','Very, very good.']:avg>49?['It has... personality.','I have eaten worse. Today, even.','Brave choices were made.','My cat would like it.']:['Was the chef asleep?','I will tell people about this. Not nicely.','Is it finished? Oh no, it is.','I came hungry. I leave wiser.'])};
  remember(c,m,avg,rows,was);
  const fresh=unlocked(S.xp).filter(q=>!q.from&&!q.by&&q.xp>xp0);if(fresh.length){S.freshIds=[...(S.freshIds||[]),...fresh.map(q=>q.id)];for(const q of fresh)news('New recipe: '+q.name+'!','good')}
  if(S.hall||S.tk||!askDrink(c,m,avg))S.cs=S.cs.filter(q=>q!==c);
  if(!S.hall&&!S.tk&&(!S.best||avg>S.best.avg))S.best={id:m.id,avg,name:c.name,line:S.last.line};
  if(!S.hall&&!S.tk&&S.spawned>=S.total&&!S.cs.length)S.shut=2.8;
}
function closeDay(){
  {
    S.fresh=(S.freshIds||[]).join(' ');S.freshIds=[];endOfDay();
    if(S.best){const f=S.day===1;if(f)S.coins+=40;S.pops.push({n:S.nid++,kind:'day',day:S.day,avg:Math.round(S.log.reduce((a,b)=>a+b,0)/Math.max(1,S.log.length)),got:S.earned,b:S.best,f});S.best=null}
    farmNight();supNight();S.phase='shop';S.hall=S.tk=S.fm=S.fc=S.vn=null;S.day++;shuffleMode();S.card=-1;S.fx={};pours={};turnPage();stickers();S.special=MENUS.indexOf(choose(unlocked(S.xp)));save();
  }
}
let frozen=false,prev=performance.now(),netT=0;
function tick(){
  const now=performance.now(),dt=Math.min(1.5,(now-prev)/1000);prev=now;
  if(!S||role==='guest'||(role==='solo'&&frozen))return;
  if(S.phase==='play'){
    liveOn(dt);
    for(const k in S.ref){S.ref[k]-=dt;if(S.ref[k]<=0){delete S.ref[k];S.stock[k]=cap()}}
    for(const w in pours){const c=S.cs.find(q=>q.id===pours[w].c);if(c&&curStep(c)==='pour'){const d=c.dish.d[c.dish.step];d.f=Math.min(1,d.f+dt*.24*fx('pour'))}}
  }
  if(conn&&conn.open&&now-netT>(conn.slow?250:90)){netT=now;conn.send({s:pack(S),v:view})}
}
setInterval(tick,40);
function send(a){if(role==='guest'){if(conn&&conn.open)conn.send({a,v:view})}else act('host',a)}
// Big lists that rarely change are only sent when they do.
const SLOW=['fans','cooked','fused','up','decor','eq','n','stick','sou','hired','gild','town','h'];
// what you own in the other modes travels in small pieces, because the fields change all the time
function eachW(w,f){for(const k of WKEYS)for(const a in w[k])if(a==='x')for(const b in w[k].x)f(k+'.x.'+b,w[k].x,b);else f(k+'.'+a,w[k],a)}
// Drawings can be any length, so online play sends only the sauce added since the last message.
let sent={},have={};
function pack(s){
  const thin=(key,d)=>{if(!d||!d.s||!d.s.length)return d;const n=d.s.length,m=d.s[n-1].length,p=sent[key],ok=p&&p.d===d&&p.r===d.r&&p.n<=n;sent[key]={d,r:d.r,n,m};const{s:_,...o}=d;
      return{...o,z:ok?{n:p.n,m:p.m,t:[d.s[p.n-1].slice(p.m),...d.s.slice(p.n)]}:{n:0,t:d.s},k0:key}},
    dish=(id,q)=>q&&{...q,d:q.d.map((d,i)=>thin(id+'.'+i,d))};
  const slow={};for(const k of SLOW){const j=JSON.stringify(s[k]);if(sent['$'+k]===j)slow[k]=undefined;else sent['$'+k]=j}
  const wd={};let wf=0;if(s.w)eachW(s.w,(p,o,a)=>{const j=JSON.stringify(o[a]);if(sent['w'+p]!==j){if(!sent['w'+p])wf=1;sent['w'+p]=j;wd[p]=o[a]}});
  return{...s,...slow,w:undefined,wd,wf,cs:s.cs.map(c=>c.dish?{...c,dish:dish(c.id,c.dish)}:c),last:s.last&&{...s.last,d:{...s.last.d,dish:dish('L'+s.last.id,s.last.d.dish)}}};
}
function unpack(s){ // guest side; false means a piece went missing and the host must resend
  let fine=true;for(const k of SLOW)if(!s[k]){if(S&&S[k]&&S.kid===s.kid)s[k]=S[k];else{fine=false;s[k]={}}}if(!own(s.eq,'wall'))s.eq={...FREE};if(!s.h.av)s.h=cleanHouse({});if(s.wf||!(S&&S.w&&S.kid===s.kid)){if(!s.wf)fine=false;s.w=cleanWorld({})}else s.w=S.w;for(const p in s.wd||{}){const q=p.split('.');if(own(s.w,q[0]))q.length>2?s.w[q[0]].x[q[2]]=s.wd[p]:s.w[q[0]][q[1]]=s.wd[p]}delete s.wd;delete s.wf;const fill=q=>q&&q.d.forEach(d=>{const z=d&&d.z;if(!z)return;let l=have[d.k0];
    if(!z.n)l=have[d.k0]=z.t;else if(l&&l.length===z.n&&l[z.n-1].length===z.m){l[z.n-1].push(...z.t[0]);l.push(...z.t.slice(1))}else{fine=false;l=l||[]}
    d.s=l;delete d.z});
  s.cs.forEach(c=>fill(c.dish));if(s.last&&s.last.d)fill(s.last.d.dish);return fine;
}
