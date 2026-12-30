// ---------- the restaurant: seating, walking, serving, cleaning ----------
const hlv=k=>S&&S.h&&S.h.up[k]||0;
const rankAt=n=>Math.round(90*n**2),rankOf=()=>{let r=0;while(r<200&&(S.hxp||0)>=rankAt(r+1))r++;return r};
const RANKS=['Folding table','Corner bistro','Family diner','Local favourite','Busy brasserie','Hidden gem','Talk of the town','Star kitchen','Grand dining room','Legendary house','House of two spoons'];
const rankName=r=>RANKS[Math.min(10,Math.floor(r/9.5))];
const FACE=()=>({kind:'cat',col:'#ffab5e',hat:'chef',fit:'apron',trail:'none'});
// ---- rooms: 0 is the dining room, the others keep their own tables, look and comfort ----
const RS=r=>r?S.h.rm[r]:S.h,ownRooms=()=>[0,...Object.keys(S.h.rm).map(Number)],openRooms=()=>ownRooms().filter(r=>!r||!S.h.rm[r].off),duty=h=>1+(h.up.shift||0)+2*Object.keys(h.rm).length;
const roomTables=r=>HSPOT.slice(0,3+(r?RS(r).tb:hlv('tables')));
const likes=(p,r)=>ROOMS[r][6].some(t=>GROUPS[p.k][5].split(' ').includes(t));
const postOf=w=>{const v=S.h.at[w.id];return v===undefined||!S.hall.rooms.includes(v)?-1:v};
let evRm=0;
function cleanHouse(o){o=o&&typeof o==='object'?o:{};const n=(v,hi)=>Number.isFinite(v)?clamp(Math.floor(v),0,hi):0,r={up:{},staff:{momo:0},on:[],own:{},eq:{},shine:{},show:['none','none','none','none'],arts:['','','',''],met:{},av:[],rm:{},at:{}};
  const each=(q,ok,f)=>{if(q&&typeof q==='object'&&!Array.isArray(q))for(const k of Object.keys(q).slice(0,3000))if(k!=='__proto__'&&ok(k))f(k,q[k])};
  each(o.up,k=>own(HUPS,k),(k,v)=>{if(n(v,99))r.up[k]=Math.min(n(v,99),HUPS[k][2].length)});each(o.staff,k=>own(STAFF,k),(k,v)=>r.staff[k]=n(v,STAFF_MAX));
  each(o.own,okItem,k=>r.own[k]=1);each(o.shine,k=>okItem(k)&&k[0]==='t',k=>r.shine[k]=1);each(o.met,k=>/^\d+$/.test(k)&&+k<GROUPS.length,(k,v)=>r.met[k]=n(v,1e6));
  for(const s of HKEYS){const v=n(o.eq&&o.eq[s],THEMES.length-1);r.eq[s]=v&&r.own['t'+v+s]?v:0}
  for(let i=1;i<ROOMS.length;i++){const q=o.rm&&own(o.rm,i)&&o.rm[i];if(!q||typeof q!=='object')continue;const m=r.rm[i]={eq:{},show:['none','none','none','none'],arts:['','','',''],tb:n(q.tb,ROOM_TB),lv:n(q.lv,ROOM_LV),off:q.off?1:0};for(const s of ROOM_SLOTS(i)){const v=n(q.eq&&q.eq[s],THEMES.length-1);if(v&&r.own['t'+v+s])m.eq[s]=v}for(let k=0;k<4;k++){const s=Array.isArray(q.show)&&q.show[k],a=Array.isArray(q.arts)&&q.arts[k];if(own(SHOWS,s)&&r.own['s'+s])m.show[k]=s;if(typeof a==='string'&&r.own['a'+a])m.arts[k]=a}}
  each(o.at,k=>own(r.staff,k),(k,v)=>{if(Number.isInteger(v)&&(!v||own(r.rm,v)))r.at[k]=v});
  r.on=[...new Set(Array.isArray(o.on)?o.on.filter(k=>own(r.staff,k)):['momo'])].slice(0,duty(r));
  for(let i=0;i<4;i++){const s=Array.isArray(o.show)&&o.show[i],a=Array.isArray(o.arts)&&o.arts[i];if(own(SHOWS,s)&&r.own['s'+s])r.show[i]=s;if(typeof a==='string'&&r.own['a'+a])r.arts[i]=a}
  for(let i=0;i<2;i++){const a=Array.isArray(o.av)&&o.av[i]||{},f=FACE();if(i){f.kind='bunny';f.col='#dcb8ec'}if(BODIES.includes(a.kind))f.kind=a.kind;if(FURS.includes(a.col))f.col=a.col;for(const w in WEARS)if(own(WEARS[w],a[w])&&(!WEARS[w][a[w]][1]||r.own[w[0]+'_'+a[w]]))f[w]=a[w];r.av.push(f)}
  return r}
// owned things: t<theme><slot>, s<showpiece>, a<dish painting>, h_/f_/t_<clothes>
function okItem(k){let m=/^t(\d+)([a-z]+)$/.exec(k);if(m)return +m[1]>0&&+m[1]<THEMES.length&&own(HSLOTS,m[2]);if(/^[hft]_/.test(k))return own({h:HATS,f:FITS,t:TRAILS}[k[0]],k.slice(2));if(k[0]==='s')return own(SHOWS,k.slice(1));return k[0]==='a'&&!!menuById(k.slice(1))}
const artPrice=m=>{const v=600+Math.pow(MENUS.indexOf(m)+(m.from?80:0),2)*2.2;return Math.round(v/100)*100};
function priceOf(k){let m=/^t(\d+)([a-z]+)$/.exec(k);if(m)return[hPrice(m[2],+m[1]),'c',themeRank(+m[1])];if(/^[hft]_/.test(k)){const q={h:HATS,f:FITS,t:TRAILS}[k[0]][k.slice(2)];return[q[1],q[2],q[3]]}if(k[0]==='s'){const q=SHOWS[k.slice(1)];return[q[1],q[2],q[3]]}return[artPrice(menuById(k.slice(1))),'c',0]}
const hOwn=k=>!!S.h.own[k]||!priceOf(k)[0];
// how lovely the room is: every placed piece helps, a matching set helps a lot
let cosyMemo={};
function cosy(r=0){const h=RS(r),KS=ROOM_SLOTS(r),gold=S.h.shine,key=JSON.stringify([h.eq,h.show,h.arts,Object.keys(gold).length]);if(cosyMemo[r]&&cosyMemo[r].key===key)return cosyMemo[r];const by={};let v=0;for(const s of KS){const i=h.eq[s]||0;by[i]=(by[i]||0)+1;if(i)v+=1+i*.06;if(gold['t'+i+s])v+=1}for(const s of h.show)if(s!=='none')v+=2;for(const a of h.arts)if(a)v+=1.5;let best=0,set=0;for(const i in by)if(by[i]>best){best=by[i];set=+i}if(best>=6)v+=best-4;if(best===KS.length&&set)v+=8;return cosyMemo[r]={key,v:Math.round(v),best,set}}
const hNight=()=>{const d=deck(S.kid+'h'+Math.floor(S.day/HNIGHTS.length),HNIGHTS.length)[S.day%HNIGHTS.length];return HNIGHTS[S.day<3?0:d]};
const inHouse=()=>!!(S&&S.hall);
const trayCap=w=>w.st?1+Math.floor((S.h.staff[w.id]||0)/6)+(w.id==='pudge'?2:0):2+hlv('tray');
const walkSpeed=w=>w.st?(118+(S.h.staff[w.id]||0)*6)*(w.id==='comet'?1.5:w.id==='fizz'?1.25:w.id==='pudge'?.85:1)*(fx('staff')||1):250*(1+hlv('shoes')*.07);
const eatTime=r=>7*.92**hlv('plates2')*(r===5?.7:1);
const hSay=(k,x,y,t='')=>{const H0=S.hall;H0.ev=[...H0.ev.slice(-9),{id:S.nid++,k,x:Math.round(x),y:Math.round(y),t,rm:evRm}]};
function openHouse(){
  evRm=0;const rooms=openRooms(),tb=rooms.flatMap(r=>roomTables(r).map(s=>[...s,r])).map((s,i)=>({id:i,x:s[0],y:s[1],n:s[2],rm:s[3],p:0,dirty:0,coin:0})),mk=(id,x,st)=>({id,x,y:374,rm:0,job:null,q:[],tray:[],path:[],do:0,last:'',ch:0,...(st?{st:1}:{})});
  S.hall={rooms,tb,pt:[],wk:[mk('host',170),mk('guest',200),...S.h.on.map((k,i)=>mk(k,240+i%9*60,1))],inc:[],ev:[],next:0,mess:20,done:0,money:0};
  S.total=Math.round(S.total*(1.15+.25*(rooms.length-1)))+1;mixIn(hNight()[2])}
function mixIn(f){S.fx=mixFx([S.fx.like?{...S.fx,like:undefined}:S.fx,f]);if(S.fx.like)S.fx.like=S.fx.like.filter(Boolean)}
function dayLikes(){const d=today();return[WEATHER[d.weather][2],...d.events.map(i=>EVENTS[i][2]),d.fest?{like:d.fest[2]}:{},S.card>=0&&CARDS[S.card]?CARDS[S.card][2]:{}].map(q=>q&&q.like).filter(Boolean)}
// one dish from a list, written like any other order
const orderOf=m=>({menu:MENUS.indexOf(m),sp:m.steps.map(s=>stepFor(m,s,fx('big')))});
const cooksOn=()=>S.hall.wk.filter(w=>w.st&&STAFF[w.id][3]==='cook'),orderCap=()=>seats()+cooksOn().length*2+(S.hall.rooms.length-1)*2;
function newParty(){
  const h=S.hall,r=rankOf(),left=S.total-S.spawned,act=S.cs.length+h.pt.filter(p=>p.st==='wait').reduce((a,p)=>a+p.w.length,0),room=Math.min(left,orderCap()-act,Math.max(...h.tb.map(t=>t.n)));if(room<1)return false;
  const fits=GROUPS.map((q,i)=>i).filter(i=>GROUPS[i][4]<=r&&Math.min(...GROUPS[i][1])<=room),mood=hNight()[3],fancy=fits.filter(i=>GROUPS[i][5]),liked=mood?fits.filter(i=>GROUPS[i][5].includes(mood)):[];
  const k=liked.length&&Math.random()<.5?choose(liked):fancy.length&&Math.random()<.4+hlv('luck')*.04?choose(fancy):choose(fits),G0=GROUPS[k],tr=G0[5],n=choose(G0[1].filter(v=>v<=room));
  const w=[],av=unlocked(S.xp),want=tr.includes('sweet')?av.filter(m=>m.sweet):tr.includes('drink')?av.filter(m=>m.drink):tr.includes('hot')?av.filter(m=>tagged(m,'hot')):tr.includes('weird')?av.filter(m=>tagged(m,'weird')):[];
  for(let i=0;i<n;i++){spawn();const c=S.cs.pop();if(want.length&&Math.random()<.6&&!c.mad)c.order=orderOf(choose(want));if(tr.includes('same')&&i){c.order=JSON.parse(JSON.stringify(w[0].order));c.mad=w[0].mad;c.say=w[0].say}if(tr.includes('fast'))c.pat=.85;w.push(c)}
  h.pt.push({id:S.nid++,k,st:'wait',t:0,tb:-1,w,m:w.map(c=>({id:c.id,look:c.look,name:c.name,sp:c.sp?1:0,st:'come',e:0,avg:0,menu:-1})),bonus:0});S.h.met[k]=(S.h.met[k]||0);return true}
const partyOf=t=>S.hall.pt.find(p=>p.id===t.p),freeFor=p=>S.hall.tb.filter(t=>!t.p&&!t.dirty&&t.n>=p.m.length).sort((a,b)=>a.n-b.n||likes(p,b.rm)-likes(p,a.rm)||fullness(a.rm)-fullness(b.rm))[0],fullness=r=>S.hall.tb.filter(t=>t.rm===r&&t.p).length;
function seat(p,t){if(!p||!t||p.st!=='wait'||t.p||t.dirty||t.n<p.m.length)return false;p.st='walk';p.t=0;p.tb=t.id;t.p=p.id;for(const c of p.w){c.tb=t.id;c.pty=p.id;c.w=0;S.cs.push(c)}p.w=[];evRm=0;hSay('seat',DOOR[0],DOOR[1]);return true}
// ---- walking: everybody uses the two aisles and the gaps between the tables ----
const lane=y=>y<430?374:532,GAPS=[160,340,520,700,876];
// between rooms everybody takes the stairs: [x,y,room] on a path means the next room starts here
const STAIR=r=>r?[[104,374],[104,258]]:[[340,374],[340,258],[246,256]],CROSS=2.7;
function route(w,x,y,rm=w.rm){if(rm===w.rm)return walkTo(w,x,y);const A=STAIR(w.rm),B=STAIR(rm).slice().reverse();return[...walkTo(w,...A[0]),...A.slice(1),[...B[0],rm],...B.slice(1),...walkTo({x:B[B.length-1][0],y:374},x,y)]}
function walkTo(w,x,y){const a=lane(w.y),b=lane(y);if(a===b)return[[w.x,a],[x,b]].filter((p,i)=>i||Math.abs(w.y-a)>2);const gx=GAPS.reduce((m,v)=>Math.abs(v-w.x)+Math.abs(v-x)<Math.abs(m-w.x)+Math.abs(m-x)?v:m);return[[gx,a],[gx,b],[x,b]]}
const restAt=w=>{const i=S.hall.wk.indexOf(w)-2;return STAFF[w.id][3]==='run'?[62+(i%3)*24,398+(i%3)*9,0]:[GAPS[1+(i*3)%4]+Math.floor(i/4)*22-22,i%2?532:374,Math.max(0,postOf(w))]};
const jobSpot=j=>j.k==='pick'?[...PASS,0]:j.k==='fix'?(o=>o&&[o.x,lane(o.y),o.rm])(S.hall.inc.find(o=>o.id===j.i)):j.k==='go'?[j.x,j.y,j.rm]:(t=>t&&[t.x+(j.o||0)*90,lane(t.y),t.rm])(S.hall.tb[j.t]);
const onTray=(w,t)=>w.tray.map(id=>S.cs.find(c=>c.id===id)).filter(c=>c&&(t===undefined||c.tb===t));
const waiting=()=>S.cs.filter(c=>c.plated&&!c.by),rmOf=c=>(S.hall.tb[c.tb]||{rm:0}).rm,waitFor=w=>{const r=w.st?postOf(w):-1;return r<0?waiting():waiting().filter(c=>rmOf(c)===r)};
const asks=t=>{const p=t&&partyOf(t);return p&&p.st==='ask'?S.cs.filter(c=>c.pty===p.id&&!c.taken):[]};
const canDo=(w,j)=>j.k==='pick'?w.tray.length<trayCap(w)&&(j.c?waiting().some(c=>c.id===j.c):waitFor(w).length>0):j.k==='drop'?onTray(w,j.t).length>0:j.k==='order'?asks(S.hall.tb[j.t]).length>0:j.k==='clean'?!!(S.hall.tb[j.t]&&S.hall.tb[j.t].dirty):j.k==='fix'?S.hall.inc.some(o=>o.id===j.i):j.k==='go';
const doTime=(w,j)=>{const s=w.st?1.35-.015*(S.h.staff[w.id]||0):1;return s*(j.k==='pick'?.32:j.k==='drop'?.42*onTray(w,j.t).length:j.k==='order'?1*.8**hlv('pad'):j.k==='clean'?1.3*.86**hlv('sponge'):j.k==='fix'?1.1:0)};
function pay(v){S.coins+=v;S.earned+=v;S.hall.money+=v;tally('earned',v)}
function gainRank(v){const a=rankOf();S.hxp=(S.hxp||0)+v;const b=rankOf();if(b>a){S.gems+=2+(b%5===0?5:0);news('Restaurant rank '+b+': '+rankName(b)+'! +'+(b%5?2:7)+' spoons','stick')}}
function finishJob(w,j){
  const h=S.hall,sp=jobSpot(j),me=!w.st;let good=0;evRm=sp[2]||0;
  if(j.k==='pick'){const l=me&&j.c?waiting():waitFor(w),first=l.find(c=>c.id===j.c)||l.slice().sort((a,b)=>a.pat-b.pat)[0];const list=[first,...l.filter(c=>c!==first&&c.tb===first.tb),...l.filter(c=>c!==first&&c.tb!==first.tb).sort((a,b)=>(rmOf(b)===rmOf(first))-(rmOf(a)===rmOf(first)))].slice(0,j.c&&me?1:trayCap(w)-w.tray.length);for(const c of list){c.by=w.id;w.tray.push(c.id)}hSay('pick',PASS[0],PASS[1])}
  if(j.k==='drop'){const l=onTray(w,j.t),t=h.tb[j.t],p=partyOf(t);good=l.length;if(l.length>1){const v=l.length*2;pay(v);hSay('coin',t.x,t.y,'Full tray +'+v)}for(const c of l){w.tray=w.tray.filter(id=>id!==c.id);serveAt(c,p,t)}tally('carried',l.length)}
  if(j.k==='order'){const l=asks(h.tb[j.t]);for(const c of l)takeOrder(c);const p=partyOf(h.tb[j.t]);if(p&&!S.cs.some(c=>c.pty===p.id&&!c.taken)){p.st='dine';p.t=0}good=1;hSay('order',sp[0],sp[1])}
  if(j.k==='clean'){const t=h.tb[j.t];if(t.coin){pay(t.coin);hSay('coin',t.x,t.y,'+'+t.coin)}t.dirty=0;t.coin=0;good=1;gainRank(3);tally('cleaned');hSay('clean',t.x,t.y)}
  if(j.k==='fix'){const o=h.inc.find(q=>q.id===j.i);h.inc=h.inc.filter(q=>q!==o);const v=Math.round(MISHAPS[o.k][1]*(1+rankOf()*.06));pay(v);if(o.k==='kitten'||o.k==='song'||o.k==='flowers')for(const c of S.cs)c.pat=Math.min(1,c.pat+.1);good=1;tally('fixed');hSay('fix',o.x,o.y,'+'+v)}
  if(me&&good){if(w.last===j.k){w.ch++;if(w.ch>1){const v=Math.round((w.ch-1)*2*(1+hlv('chain')*.25));pay(Math.min(v,60));hSay('chain',sp[0],sp[1],'Chain ×'+w.ch+' +'+Math.min(v,60));tally('chains')}}else{w.last=j.k;w.ch=1}}
}
function serveAt(c,p,t){
  delete c.plated;delete c.by;serve(c);const m=p&&p.m.find(q=>q.id===c.id);if(!m)return;m.st='eat';m.e=0;m.avg=S.last.avg;m.menu=S.last.menu;p.t1=p.t1===undefined?S.hall.clock:p.t1;evRm=t.rm;gainRank(Math.round(S.last.avg/8*(t.rm===4?1.5:1)));hSay(S.last.avg>=75?'love':'meh',t.x,t.y);
  if(!S.cs.some(q=>q.pty===p.id)&&GROUPS[p.k][5].includes('together')&&!p.done1){p.done1=1;if(S.hall.clock-p.t1<14){p.tog=1;hSay('party',t.x,t.y,'All together!');tally('together')}}}
// ---- chefs: they cook orders nobody has started, and you can always take one over ----
const cookSpeed=l=>22-.4*l,cookScore=l=>66+l;
function chefDish(c){const m=MENUS[c.order.menu],SH=['heart','star','smile','spiral'],line=()=>{for(const k of SH.sort(()=>Math.random()-.5)){try{const L=shapeLines(k);if(L&&L.length&&L[0].length)return L.map(l=>l.map(p=>[Math.round(p[0]),Math.round(p[1])]))}catch(e){}}return[[[0,0],[40,0]]]};
  const d=m.steps.map((st,i)=>{const sp=c.order.sp[i],e=newData(st);if(sp.none)return e;if(st==='cook')return{...e,t:[SECS[sp.lv],m.flip?SECS[sp.lv]:0],side:m.flip?1:0,care:true};if(st==='pour')return m.liquid?{k:sp.k,f:sp.lv,s:[]}:{k:sp.k,f:0,s:line()};if(st==='ice')return{n:sp.n};if(st==='cut')return{a:Array.from({length:sp.n/2},(_,q)=>q*Math.PI/(sp.n/2)+.05)};
    if(st==='stack')return{p:sp.seq.map(k=>({k,x:rnd(9)-4,y:0}))};let q=0;const p=[];for(const k in sp.c)for(let j=0;j<sp.c[k];j++){const r=[0,40,80,104][q===0?0:q<7?1:q<19?2:3],nn=q<7?6:q<19?12:18,a=(q<7?q-1:q<19?q-7:q-19)*Math.PI*2/nn;p.push({k,x:Math.cos(a)*r,y:Math.sin(a)*r});q++}return{p}});
  c.dish={step:m.steps.length,d}}
function chefLive(w,dt){const l=crewLv(w.id);let c=w.ck&&S.cs.find(c=>c.id===w.ck);if(c&&(c.dish||c.chef!==w.id))c=null;if(!c){w.ck=0;w.do=0;const post=S.hall?postOf(w):-1,free=S.cs.filter(c=>c.taken&&!c.dish&&!c.chef&&c.tk>4&&(post<0||rmOf(c)===post)).sort((a,b)=>a.pat-b.pat);if(!free.length)return;c=free[0];c.chef=w.id;w.ck=c.id}
  w.do+=dt*(fx('staff')||1);if(w.do>=cookSpeed(l)*(MENUS[c.order.menu].drink?.6:1)){chefDish(c);c.auto=Math.min(98,cookScore(l)+Math.round(Math.random()*8-4));delete c.chef;w.ck=0;w.do=0;tally('chefd');if(S.tk){cooked(c);return}c.plated=1;evRm=0;hSay('ding',PASS[0],PASS[1])}}
// what a member of staff would do next
function staffJob(w){
  const h=S.hall,role=STAFF[w.id][3],all=role==='all',pr=postOf(w),mine=l=>(pr<0?l.slice().sort((a,b)=>(b.rm===w.rm)-(a.rm===w.rm)):l.filter(t=>t.rm===pr)),taken=(k,f)=>h.wk.some(q=>q!==w&&[q.job,...q.q].some(j=>j&&j.k===k&&f(j)));
  if(w.tray.length){const l=onTray(w),t=l.find(c=>rmOf(c)===w.rm)||l[0];if(t)return{k:'drop',t:t.tb};w.tray=[]}
  if(role==='run'||all){if(waitFor(w).length&&!taken('pick',j=>h.wk.find(q=>q.job===j&&q.st)&&waitFor(w).length<2))return{k:'pick',o:0}}
  if(role==='note'||all){const t=mine(h.tb).find(t=>asks(t).length&&!taken('order',j=>j.t===t.id));if(t)return{k:'order',t:t.id}}
  if(role==='mop'||all){const t=mine(h.tb).find(t=>t.dirty&&!taken('clean',j=>j.t===t.id));if(t)return{k:'clean',t:t.id};const o=mine(h.inc).find(o=>!taken('fix',j=>j.i===o.id));if(o)return{k:'fix',i:o.id}}
  const home=restAt(w);if((role==='cheer'||role==='host')&&Math.random()<.004)return{k:'go',x:choose(GAPS),y:Math.random()<.5?374:532,rm:pr<0?choose(h.rooms):pr};
  if(!['cheer','host'].includes(role)&&(w.rm!==home[2]||Math.hypot(w.x-home[0],w.y-home[1])>4))return{k:'go',x:home[0],y:home[1],rm:home[2]};
  return null}
function moveWorker(w,dt){
  if(!w.job){w.job=w.q.shift()||(w.st?staffJob(w):null);if(!w.job)return;if(!canDo(w,w.job)){w.job=null;return}if(w.job.t!==undefined&&!w.job.o){const x=S.hall.tb[w.job.t].x;w.job.o=w.x>x?1:-1;if(S.hall.wk.some(q=>q!==w&&q.job&&q.job.t===w.job.t&&q.job.o===w.job.o))w.job.o*=-1}const s=jobSpot(w.job);w.path=route(w,...s);w.do=0}
  let left=walkSpeed(w)*dt;while(left>0&&w.path.length){const[x,y,tp]=w.path[0];if(tp!==undefined){w.rm=tp;w.x=x;w.y=y;w.path.shift();continue}const d=Math.hypot(x-w.x,y-w.y);if(d<=left){w.x=x;w.y=y;left-=d;w.path.shift()}else{w.x+=(x-w.x)/d*left;w.y+=(y-w.y)/d*left;left=0}}
  if(w.path.length)return;if(!canDo(w,w.job)){w.job=null;w.do=0;return}w.do+=dt;if(w.do>=doTime(w,w.job)){const j=w.job;w.job=null;w.do=0;finishJob(w,j)}}
function hallLive(dt){
  const h=S.hall;h.clock=(h.clock||0)+dt;h.next-=dt;const wait=h.pt.filter(p=>p.st==='wait');
  if(S.spawned<S.total&&wait.length<2+hlv('lobby')+(h.rooms.length>3?1:0)&&(h.next<=0||!h.pt.length)){if(newParty())h.next=gapNow()/(1+.3*(h.rooms.length-1))*(1+.55*(h.pt[h.pt.length-1].m.length-1));else h.next=1.5}
  const hosts=h.wk.filter(w=>w.st&&['host','all'].includes(STAFF[w.id][3]));
  for(const p of wait){p.t+=dt;for(const c of p.w)c.pat=Math.max(.45,c.pat-dt/190);if(p.t>(hosts.length?1.6:9)){const t=freeFor(p);if(t)seat(p,t)}}
  for(const p of h.pt.slice()){if(p.st==='wait')continue;p.t+=dt;const T0=h.tb[p.tb],tr=GROUPS[p.k][5],rm=T0.rm,RL=rm?RS(rm).lv:0;evRm=rm;
    if(p.st==='walk'&&p.t>walkIn(p)+1.6){p.st='ask';p.t=0}
    let eating=false;for(const m of p.m)if(m.st==='eat'){eating=true;m.e+=dt/(eatTime(rm)*(tr.includes('slow')?1.5:tr.includes('fast')?.7:1));if(m.e>=1){m.st='full';m.e=1;if(!m.again&&!tr.includes('fast')&&m.avg>=60&&Math.random()<(.1+lvl('thirst')*.02)*(rm===2?2.2:1))moreFor(p,m)}}
    if(p.st==='dine'&&!eating&&p.m.every(m=>m.st==='full')){const avg=p.m.reduce((a,m)=>a+m.avg,0)/p.m.length,v=avg/100*p.m.length*3.2*GROUPS[p.k][3]*(1+hlv('bill')*.1)*(1+cosy(rm).v/100)*(1+RL*.06)*(rm===3?1.2:rm===7?1.4:1)*(likes(p,rm)?1.25:1)*(1+rankOf()*.03)*fx('tip')*(p.tog?1.8:1);T0.coin+=Math.round(v);p.avg=Math.round(avg);p.st='leave';p.t=0;tally('groups');h.done++;S.h.met[p.k]=(S.h.met[p.k]||0)+1;gainRank(p.m.length*(rm===4?6:4));
      if(avg>=80&&Math.random()<.01+hlv('stage')*.01+(tr.includes('vip')?.3:0)+(rm===6?.05:0)){S.gems++;news(GROUPS[p.k][0]+' left a golden spoon!','good')}if(S.h.met[p.k]===1)news('New in the guest book: '+GROUPS[p.k][0],'heart');hSay('bye',T0.x,T0.y)}
    if(p.st==='leave'&&p.t>1&&T0.p===p.id){T0.p=0;T0.dirty=p.m.length}
    if(p.st==='leave'&&p.t>4.6)h.pt=h.pt.filter(q=>q!==p)}
  h.mess-=dt*(1+(fx('mess')||0)*.7);if(h.mess<=0){h.mess=(24+rnd(26))/(1+.2*(h.rooms.length-1));const sp=h.pt.find(p=>p.st==='dine'&&GROUPS[p.k][5].includes('spill'));if(h.inc.length<2+h.rooms.length){const k=sp?'spill':choose(Object.keys(MISHAPS));h.inc.push({id:S.nid++,k,x:choose(GAPS.slice(0,4))+rnd(40)-20,y:choose([392,548]),rm:sp?h.tb[sp.tb].rm:choose(h.rooms)})}}
  for(const c of S.cs)if(c.taken&&!c.dish)c.tk=(c.tk||0)+dt;
  for(const w of h.wk)w.st&&STAFF[w.id][3]==='cook'?chefLive(w,dt):moveWorker(w,dt);evRm=0;
  if(S.spawned>=S.total&&!S.cs.length&&!h.pt.length&&!h.tb.some(t=>t.dirty)){S.houseSum={groups:h.done,money:h.money};S.hall=null;tally('roomdays',h.rooms.length-1);closeDay()}
}
const roomCalm=r=>(1-Math.min(.25,cosy(r).v*.004))*(r?1-.03*RS(r).lv:1)*(r===1?.8:1),tableCalm=c=>roomCalm(rmOf(c));
const houseCalm=()=>.62*.95**hlv('candles')*(1-S.hall.wk.filter(w=>w.st&&STAFF[w.id][3]==='cheer').reduce((a,w)=>a+.05+(S.h.staff[w.id]||0)*.005,0));
const walkIn=p=>.9+(S.hall.tb[p.tb].rm?CROSS+(S.hall.tb[p.tb].x-104)/210:(DOOR[0]-S.hall.tb[p.tb].x)/210)+(S.hall.tb[p.tb].y>430?.8:0)+p.m.length*.18;
function moreFor(p,m){const l=[...drinksOpen(),...unlocked(S.xp).filter(q=>q.sweet)];if(!l.length)return;const o=choose(l),c={id:S.nid++,name:m.name,look:m.look,sp:0,line:'',pat:1,order:orderOf(o),taken:false,dish:null,w:0,second:1,tb:p.tb,pty:p.id};m.again=1;m.id=c.id;m.st='sit';p.st='ask';p.t=0;S.cs.push(c);tally('stayed');news(m.name+' wants one more thing: '+o.name,'heart')}
// everything players can ask for in the restaurant
function houseAct(who,a){
  const h=S.hall;if(!h)return false;const w=h.wk[who==='guest'?1:0];
  if(a.t==='seat'){seat(h.pt.find(p=>p.id===a.p),h.tb[a.tb]);return true}
  if(a.t==='job'&&a.j&&typeof a.j==='object'){const j={k:String(a.j.k)};for(const k of['t','c','i','x','y'])if(Number.isFinite(a.j[k]))j[k]=a.j[k];if(!['pick','drop','order','clean','fix'].includes(j.k)||(j.k!=='pick'&&j.k!=='fix'&&!h.tb[j.t]))return true;if(w.q.length<6&&![w.job,...w.q].some(q=>q&&JSON.stringify(q)===JSON.stringify(j)&&q.k!=='pick'))w.q.push(j);return true}
  if(a.t==='unjob'){w.q=[];return true}
  return false}
function houseShop(who,a){ // between days
  const h=S.h,r=rankOf(),buy=(p,cur)=>{const k=cur==='s'?'gems':'coins';if(S[k]<p)return false;S[k]-=p;return true};
  if(a.t==='place'&&own(MODES,a.k)&&S.day>=MODES[a.k][1]){S.place=a.k;save()}
  if(a.t==='hup'&&own(HUPS,a.k)){const p=HUPS[a.k][2][hlv(a.k)];if(p&&buy(p,'c')){h.up[a.k]=hlv(a.k)+1;if(a.k==='shift')for(const k in h.staff)if(!h.on.includes(k)){h.on.push(k);break}save()}}
  if(a.t==='hire'&&own(STAFF,a.k)){const q=STAFF[a.k];if(!own(h.staff,a.k)){if(buy(q[5],q[6])){h.staff[a.k]=0;if(h.on.length<duty(h))h.on.push(a.k)}}else if(h.on.includes(a.k))h.on=h.on.filter(k=>k!==a.k);else{h.on.push(a.k);while(h.on.length>duty(h))h.on.shift()}save()}
  if(a.t==='room'&&own(ROOMS,a.r)&&+a.r>0&&!h.rm[a.r]&&r>=ROOMS[a.r][3]&&buy(ROOMS[a.r][2],'c')){h.rm[a.r]={eq:{},show:['none','none','none','none'],arts:['','','',''],tb:0,lv:0,off:0};for(const k in h.staff)if(h.on.length<duty(h)&&!h.on.includes(k))h.on.push(k);gainRank(150*a.r);S.pops.push({n:S.nid++,kind:'room',id:+a.r});stickers();save()}
  if(a.t==='ropen'&&own(h.rm,a.r)){h.rm[a.r].off=h.rm[a.r].off?0:1;save()}
  if(a.t==='rup'&&own(h.rm,a.r)&&['tb','lv'].includes(a.k)){const q=h.rm[a.r];if(q[a.k]<(a.k==='tb'?ROOM_TB:ROOM_LV)&&buy(roomUp(a.r,a.k,q[a.k]),'c')){q[a.k]++;save()}}
  if(a.t==='post'&&own(h.staff,a.k)){if(a.r===-1)delete h.at[a.k];else if(a.r===0||own(h.rm,a.r))h.at[a.k]=+a.r;save()}
  if(a.t==='train'&&own(h.staff,a.k)&&h.staff[a.k]<STAFF_MAX&&buy(staffCost(h.staff[a.k]),'c')){h.staff[a.k]++;save()}
  if(a.t==='item'&&typeof a.k==='string'&&okItem(a.k)){const[p,cur,need]=priceOf(a.k);if(!hOwn(a.k)){if(r<need||!buy(p,cur))return;h.own[a.k]=1;gainRank(5+Math.round(Math.sqrt(p)/8))}wearIt(who,a);save()}
  if(a.t==='item0'&&own(HSLOTS,a.s)){RS(roomArg(a)).eq[a.s]=0;save()}
  if(a.t==='shine'&&typeof a.k==='string'&&h.own[a.k]&&a.k[0]==='t'&&!h.shine[a.k]){const m=/^t(\d+)([a-z]+)$/.exec(a.k);if(m&&buy(shinePrice(m[2],+m[1]),'c')){h.shine[a.k]=1;gainRank(12);save()}}
  if(a.t==='body'){const v=h.av[who==='guest'?1:0];if(BODIES.includes(a.kind))v.kind=a.kind;if(FURS.includes(a.col))v.col=a.col;save()}}
const roomArg=a=>own(S.h.rm,a.r)?+a.r:0;
function wearIt(who,a){const h=S.h,k=a.k,R0=roomArg(a),m=/^t(\d+)([a-z]+)$/.exec(k);if(m){if(R0&&!ROOM_SLOTS(R0).includes(m[2]))h.eq[m[2]]=+m[1];else RS(R0).eq[m[2]]=+m[1];return}if(/^[hft]_/.test(k)){h.av[who==='guest'?1:0][{h:'hat',f:'fit',t:'trail'}[k[0]]]=k.slice(2);return}
  const LS=r=>k[0]==='s'?RS(r).show:RS(r).arts,l=LS(R0),v=k.slice(1),i=Number.isInteger(a.i)&&a.i>=0&&a.i<4?a.i:0;if(v!=='none')for(const r of ownRooms())for(let q=0;q<4;q++)if(LS(r)[q]===v)LS(r)[q]=k[0]==='s'?'none':'';l[i]=v}
const allHouseItems=()=>{const l=[];for(let i=1;i<THEMES.length;i++)for(const s of HKEYS)l.push('t'+i+s);for(const k in SHOWS)if(k!=='none')l.push('s'+k);for(const m of MENUS)l.push('a'+m.id);for(const k in HATS)if(HATS[k][1])l.push('h_'+k);for(const k in FITS)if(FITS[k][1])l.push('f_'+k);for(const k in TRAILS)if(TRAILS[k][1])l.push('t_'+k);return l};
STICK.push(['rooms','Restaurant rooms owned',[2,3,4,5,6,7,8]],['chefd','Dishes your chefs cooked',[10,100,500,2000,8000,25000]],['roomdays','Evenings with extra rooms open',[1,20,100,400,1500,4000]],['groups','Groups served in the restaurant',[1,25,100,400,1200,3000,7000,15000]],['cleaned','Tables cleaned',[5,50,250,1000,3000,8000,20000]],['carried','Dishes carried to tables',[10,100,500,2000,7000,20000,50000]],['chains','Chain bonuses',[5,50,250,1000,4000,12000]],['together','Groups served all together',[1,15,60,200,700,2000]],['fixed','Little problems solved',[5,40,200,800,2500,7000]],['rank','Restaurant rank',[2,5,10,20,35,50,75,100,150,200]],['decorated','Restaurant things owned',[5,25,75,150,300,500,700,950]],['book','Kinds of groups met',[5,12,20,30,36]]);
