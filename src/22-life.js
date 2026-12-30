// ---------- the life of the street: calendar, crowd, recipe levels, helpers, story ----------
const MULT=['pat','tip','xp','gap','cook','ref','pour'];
const fx=k=>S&&S.fx&&S.fx[k]!==undefined?S.fx[k]:MULT.includes(k)?1:0;
function mixFx(l){const r={like:[]};for(const f of l)for(const k in f||{}){if(k==='like')r.like.push(f[k]);else if(k==='dark'||k==='hide')r[k]=Math.max(r[k]||0,f[k]);else r[k]=MULT.includes(k)?(r[k]||1)*f[k]:(r[k]||0)+f[k]}return r}
const seedOf=t=>{let h=2166136261;for(const ch of String(t))h=Math.imul(h^ch.charCodeAt(0),16777619);return h>>>0};
const dice=t=>{let a=seedOf(t);return()=>{a=(a+0x6D2B79F5)|0;let x=Math.imul(a^a>>>15,1|a);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}};
const decks=new Map();function deck(t,n){let d=decks.get(t);if(!d){const r=dice(t);d=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){const j=Math.floor(r()*(i+1));[d[i],d[j]]=[d[j],d[i]]}if(decks.size>60)decks.clear();decks.set(t,d)}return d}
// what a day looks like. Every kitchen gets its own two years; both players of a kitchen see the same one.
let dayMemo={};
function dayInfo(day,kid){
  const key=day+kid;if(dayMemo.key===key)return dayMemo;
  const doy=(day-1)%YEAR+1,year=Math.floor((day-1)/YEAR)+1,season=Math.min(3,Math.floor((doy-1)/91.25)),N=EVENTS.length,r=dice(kid+'d'+day);
  const sky=SKY[season],wx=day<3?(day<2?'clear':'breeze'):sky[deck(kid+'w'+Math.floor(day/8),8)[day%8]],ev=[];
  if(day>2)ev.push(deck(kid+'e'+Math.floor(day/N),N)[day%N]);if(day>40&&r()<Math.min(.75,.3+day/900)){const b=deck(kid+'f'+Math.floor(day/N),N)[day%N];if(b!==ev[0])ev.push(b)}
  const f=FESTIVALS[(year-1)%2].find(q=>q[0]===doy);
  return dayMemo={key,day,doy,year,season,week:WEEK[(day-1)%7],weather:wx,events:ev,fest:f||null,critic:day%7===0};
}
const today=()=>dayInfo(S.day,S.kid);
const festId=(y,f)=>(y-1)%2+'-'+f[0];
const cardsOf=()=>{const n=3+lvl('menu'),d=deck(S.kid+'c'+Math.floor(S.day/3),CARDS.length),i=S.day%3;return d.slice(i*8,i*8+n)};
function dayFx(){const d=today(),l=[WEATHER[d.weather][2],...d.events.map(i=>EVENTS[i][2]),STYLES[S.style][2]];if(d.fest)l.push({crowd:3,tip:1.25,like:d.fest[2]});if(S.card>=0&&CARDS[S.card])l.push(CARDS[S.card][2]);return mixFx(l)}
// ---- recipe levels: cooking a dish more adds new sauces and toppings to it ----
const levelFor=n=>{let l=1;while(l<RECIPE_LV.length&&n>=RECIPE_LV[l])l++;return l};
const levelOf=id=>levelFor(cookedOf(id));
const openTops=m=>{const l=levelOf(m.id);return Object.keys(m.tops||{}).filter(k=>(m.tops[k][3]||1)<=l)},openPours=m=>{const l=levelOf(m.id);return Object.keys(m.pours||{}).filter(k=>(m.pours[k][2]||1)<=l)};
const extrasAt=(m,l)=>[...Object.values(m.tops||{}).filter(v=>v[3]===l).map(v=>v[0]),...Object.values(m.pours||{}).filter(v=>v[2]===l).map(v=>v[0])];
const lvName=(m,lv)=>lv===3||lv===4?(m.drink?['Barely at all','Far too long'][lv-3]:lv===3?'Barely cooked':'Burnt black'):(m.lv||LEVEL)[lv];
// ---- things that get counted ----
const storiesOf=n=>STORY_AT.filter(v=>(own(S.fans,n)?S.fans[n]:0)>=v).length;
function count(k){
  if(k==='recipes')return unlocked(S.xp).length;if(k==='fusions')return Object.keys(S.fused).length;
  if(k==='homes')return new Set(MENUS.filter(m=>S.cooked[m.id]&&m.home!=='Fusion').map(m=>m.home)).size;
  if(k==='levels')return Object.keys(S.cooked).reduce((t,id)=>t+levelOf(id)-1,0);
  if(k==='friends')return NAMES.reduce((t,n)=>t+storiesOf(n),0);if(k==='charm')return charm();
  if(k==='gilded')return Object.keys(S.gild).length;if(k==='town')return Object.keys(S.town).length;
  if(k==='upgrades')return Object.values(S.up).reduce((a,b)=>a+b,0);if(k==='coins')return S.n.earned||0;
  if(k==='rank')return rankOf();if(k==='rooms')return Object.keys(S.h.rm).length+1;if(k==='decorated')return Object.keys(S.h.own).length;if(k==='book')return Object.values(S.h.met).filter(Boolean).length;return S.n[k]||0}
const tally=(k,v=1)=>S.n[k]=(S.n[k]||0)+v;
function news(t,k=''){S.news=[...(S.news||[]).slice(-5),{id:S.nid++,t,k}]}
function stickers(){vBook();for(const[k,name,steps]of STICK){const v=count(k);let have=S.stick[k]||0;while(have<steps.length&&v>=steps[have]){have++;S.gems++;news('New sticker: '+name+' '+steps[have-1].toLocaleString('en'),'stick')}if(have)S.stick[k]=have}}
const chapterDay=i=>1+Math.floor(i*STORY_DAYS/CHAPTERS.length);
const chapterHave=()=>{const c=CHAPTERS[S.ch];if(!c)return 0;return TOTALS.includes(c[2][0])?count(c[2][0]):count(c[2][0])-(S.cb||0)};
const markChapter=()=>{const c=CHAPTERS[S.ch];S.cb=c&&!TOTALS.includes(c[2][0])?count(c[2][0]):0};
function turnPage(){ // at the end of a day: is this month's chapter finished?
  const c=CHAPTERS[S.ch];if(!c||S.day<chapterDay(S.ch+1)||chapterHave()<c[2][1])return;
  S.coins+=150*(S.ch+1);S.gems+=5;S.ch++;markChapter();S.pops.push({n:S.nid++,kind:S.ch>=CHAPTERS.length?'end':'chapter',i:S.ch});
}
// ---- the crowd ----
const crowdOn=d=>Math.round(5+(d<2?0:4.4*Math.log(1+d/7)));
const seats=()=>6+lvl('seats');
const gapNow=()=>{const two=role==='host'&&conn;return Math.max(two?7.5:14,(two?17:24)/(1+S.day/(two?170:260)))*(S.day<4&&S.spawned<3?.5:1)*fx('gap')};
const madChance=()=>S.day<4?0:clamp(.05+Math.min(.3,S.day/1100)+fx('mad'),0,.9);
const helpLv=k=>S.helper===k?HELP_LV.filter(v=>(S.hired[k]||0)>=v).length:0;
const zone=()=>1+lvl('steady')*.25+fx('zone');
const zoneOf=d=>zone()+(d.care?.6:0); // a stirred, shaken or turned dish is easier to get right
const refTime=()=>2*.84**lvl('cart')*fx('ref');
function stepFor(m,st,big=0){
  const ks=openTops(m),pick=()=>Math.random()<.22?ks[ks.length-1]:choose(ks);
  if(st==='cook')return{lv:rnd(3)};
  if(st==='pour'){const ps=openPours(m);return{k:Math.random()<.22?ps[ps.length-1]:choose(ps),...(m.liquid?{lv:choose([.5,.6,.7,.8,.9])}:{})}}
  if(st==='cut')return{n:choose([4,6,8])};
  if(st==='ice')return{n:1+rnd(5)+Math.min(2,big)};
  if(st==='stack')return{seq:Array.from({length:Math.min(10,2+rnd(S.day>4?4:3)+big)},pick)};
  const c={},n=Math.min(ks.length,S.day>30&&Math.random()<.3?3:2);for(let i=0;i<n;i++){const k=pick();if(!c[k])c[k]=1+rnd(4)+(i?0:1)+(i?0:Math.min(3,big))}return{c}}
function makeOrder(){
  const all=unlocked(S.xp),bar=all.filter(m=>m.drink),thirsty=bar.length&&((S.fx.like||[]).some(t=>['drink','press','kettle','shaker'].includes(t))?Math.random()<.4:Math.random()<.2),av=thirsty?bar:all.filter(m=>!m.drink),likes=(S.fx&&S.fx.like||[]).map(t=>av.filter(m=>tagged(m,t))).filter(l=>l.length),old=S.recent||[];let m;
  for(let i=0;i<5;i++){const r=Math.random();m=r<(thirsty===!!MENUS[S.special].drink?.16:.08)?MENUS[S.special]:likes.length&&r<.62?choose(choose(likes)):r<.72?av.slice().sort((a,b)=>(b.xp||0)-(a.xp||0))[0]:choose(av);if(!old.includes(m.id))break}
  S.recent=[...old,m.id].slice(-Math.min(4,av.length-1)||99);
  return{menu:MENUS.indexOf(m),sp:m.steps.map(st=>stepFor(m,st,fx('big')))}}
function makeMad(o){ // turns a normal order into an outrageous one
  const m=MENUS[o.menu],at=s=>m.steps.indexOf(s),ks=openTops(m),can=[];
  if(at('stack')>=0)can.push('tower','mono');if(at('scatter')>=0)can.push('pile','mono');if(at('cut')>=0&&S.day>7)can.push('saw','saw');if(m.drink){if(at('ice')>=0)can.push('iceberg','iceberg');can.push('brim','brim')}else can.push('raw','char');if(S.day>14)can.push('rush','rush');if(S.day>19)can.push('secret');if(S.day>24)can.push('fickle','fickle');
  const t=choose(can);let k='';
  if(t==='tower')o.sp[at('stack')]={seq:Array.from({length:7+rnd(4)},()=>choose(ks))};
  if(t==='pile'){const c={};ks.slice().sort(()=>Math.random()-.5).slice(0,4).forEach(q=>c[q]=2+rnd(3));o.sp[at('scatter')]={c}}
  if(t==='mono'){k=choose(ks);o.sp[at('stack')>=0?at('stack'):at('scatter')]=at('stack')>=0?{seq:Array(6+rnd(3)).fill(k)}:{c:{[k]:9+rnd(5)}}}
  if(t==='iceberg')o.sp[at('ice')]={n:9+rnd(4)};if(t==='brim')o.sp[at('pour')]={...o.sp[at('pour')],lv:1};
  if(t==='saw')o.sp[at('cut')]={n:choose([12,16])};
  if(t==='raw')o.sp[at('cook')]={lv:3};if(t==='char')o.sp[at('cook')]={lv:4};
  return{t,say:MADS[t][1].replace(/\{k\}/g,k?m.tops[k][0].toLowerCase():'')}}
function spawn(){
  const special=S.spawned===S.total-1&&cfg.guest,here=S.cs.map(c=>c.name),free=NAMES.filter((n,i)=>!here.includes(n)&&S.day>=faceDay(i)),name=special?cfg.guest:choose(free),i=special?0:NAMES.indexOf(name);
  const o=makeOrder(),d=today(),c={id:S.nid++,name,look:i,sp:!!special,line:special?cfg.line:'',pat:1,order:o,taken:false,dish:null,w:0};
  if(d.critic&&S.spawned===Math.floor(S.total/2)){c.mad='critic';c.say=MADS.critic[1]}
  else if(Math.random()<madChance()){const q=makeMad(o);c.mad=q.t;c.say=q.say;if(q.t==='rush')c.pat=.85;if(q.t==='fickle')c.turn=9+rnd(14)}
  else if(S.day>1&&Math.random()<clamp(.22+fx('skip'),0,.8))leaveOut(o);
  if(!special&&S.day===faceDay(i)&&S.day>1)c.fresh=1;
  S.cs.push(c);S.spawned++}
function liveOn(dt){ // everything that happens by itself while the kitchen is open
  if(S.vn)return venueLive(dt);if(S.fm)return farmLive(dt);if(S.fc)return facLive(dt);if(S.tk){takeLive(dt);if(S.phase!=='play')return}
  if(S.shut>0){S.shut-=dt;if(S.shut<=0){S.shut=0;closeDay()}return}
  if(S.burst>0&&S.spawned>=Math.floor(S.total*.4)&&!S.rushing){S.rushing=S.burst;S.next=Math.min(S.next,.5);news('Rush! A whole group is coming in!','rush')}
  S.next-=dt;
  if(S.hall){hallLive(dt);if(S.phase!=='play')return}
  if(!S.hall&&!S.tk&&S.spawned<S.total&&S.cs.length<seats()&&(S.next<=0||!S.cs.length)){spawn();S.next=S.rushing>0?(S.rushing--,.9):gapNow();if(!S.rushing&&S.burst&&S.spawned>S.total*.4)S.burst=0}
  const tough=1+Math.min(.9,S.day/480)*(role==='host'&&conn?1:.65),calm=.88**lvl('stool')*(1-Math.min(.35,charm()*.012))*fx('pat')*(helpLv('croak')?.92-.04*helpLv('croak'):1)*tough*(S.hall?houseCalm():S.tk?.3:1);
  for(const c of S.cs){
    c.pat=Math.max(0,c.pat-dt/(c.taken?170:110)*calm*(c.mad==='rush'?2:1)*(c.taken?1:.9**lvl('radio'))*(c.plated?1-.12*hlv('warm'):1)*(S.hall?tableCalm(c):1)*(S.hall&&c.w!==undefined&&c.pty&&!c.taken?.8:1));
    if(c.hide>0)c.hide=Math.max(0,c.hide-dt);
    if(!c.taken){c.w=(c.w||0)+dt;const h=S.hall||S.tk?0:helpLv('tilly');if(h&&c.w>9-1.4*h)takeOrder(c)}
    if(c.mad==='fickle'&&c.dish&&c.turn>0){c.turn-=dt;if(c.turn<=0){const m=MENUS[c.order.menu],l=m.steps.map((s,i)=>i).filter(i=>i>c.dish.step);if(l.length){const i=choose(l);c.order.sp[i]=stepFor(m,m.steps[i],1);c.turned=1;news(c.name+' changed their mind! Check the ticket.','warn')}}}
    if(curStep(c)==='cook'){const d=cookData(c),m=MENUS[c.order.menu],lv=c.order.sp[c.dish.step].lv;if(d.on){let v=fx('cook')*(1+.12*lvl('flame'));if(d.t[d.side]>=SECS[lv]){v*=.86**lvl('warmer');if(helpLv('ember'))v*=.62-.09*helpLv('ember')}
      d.t[d.side]=Math.min(20,d.t[d.side]+dt*v);const h=helpLv('bao2');if(h&&needsCare(c,d)&&d.t[0]>SECS[lv]*.5)act('host',{t:'care',c:c.id});if(h>2&&m.flip&&d.side===0&&d.t[0]>=SECS[lv])act('host',{t:'flip',c:c.id})}}
  }
  const p=helpLv('pip');if(p)for(const k in S.stock)if(S.stock[k]<=1+p&&!S.ref[k])S.ref[k]=refTime();
}
function takeOrder(c){if(c.taken)return;c.taken=true;c.pat=Math.min(1,c.pat+.04*lvl('cookies'));const h=fx('hide');if(c.mad==='secret')c.hide=9;else if(h)c.hide=15}
// a guest who liked the food may stay for a drink
function askDrink(c,m,avg){
  if(m.drink||c.second||c.sp||c.mad==='critic'||avg<60||!drinksOpen().length||Math.random()>.12+lvl('thirst')*.03)return false;
  const d=choose(drinksOpen());c.order={menu:MENUS.indexOf(d),sp:d.steps.map(s=>stepFor(d,s,fx('big')))};if(Math.random()<.2)leaveOut(c.order);
  c.second=1;c.taken=false;c.dish=null;c.w=0;c.mad='';c.say='';delete c.hide;delete c.turn;delete c.turned;delete c.fresh;c.pat=Math.max(.75,c.pat);S.last.stay=1;tally('stayed');news(c.name+' stays for a drink: '+d.name,'heart');return true}
// a sauce drawing after the kitchen's bonuses
const judge=s=>{const v=beauty(s);return v<25?v:Math.min(100,Math.round(v+lvl('nozzle')*1.6+(helpLv('lulu')?2+2*helpLv('lulu'):0)))};
const worth=m=>1+(levelOf(m.id)-1)*.06+Math.min(1.2,(m.from?1200000:m.xp||0)/3000000)+(S.gild[m.id]?.25:0)+(m.home!=='USA'?lvl('map')*.05:0);
// after every served dish: levels, friends, counters
function remember(c,m,avg,rows,was){
  tally('served');if(avg>=80)tally('great');if(avg>=95)tally('perfect');if(c.mad==='critic'){if(avg>=85){tally('critic');S.gems+=2;news('The critic smiled. +2 golden spoons','good')}else news('The critic wrote something down. Something short.','warn')}else if(c.mad&&avg>=75){tally('mad');bump('mad',1)}
  if(c.order.sp.some(p=>p.none||p.only)&&avg>=80){tally('plain');bump('plain',1)}if(tagged(m,'weird'))tally('weirdo');if(tagged(m,'hot'))tally('burn');
  m.steps.forEach((st,i)=>{if(st==='pour'&&!m.liquid&&!c.order.sp[i].none&&c.dish.d[i].s.length){const v=judge(c.dish.d[i].s);if(v>=90)tally('art');if(v>=80)bump('sauce',1)}});
  if(isDrink(m)){tally('drinks');bump('drinks',1)}if(m.from)bump('fusion',1);if(m.sweet)bump('sweet',1);if(c.pat>=.5)bump('quick',1);S.kinds=[...new Set([...(S.kinds||[]),m.id])];bump('kinds',S.kinds.length,true);bump('homes',new Set(S.kinds.map(k=>menuById(k).home)).size,true);bump('coins',S.earned,true);
  S.n.bestStreak=Math.max(S.n.bestStreak||0,S.streak);
  const l=levelOf(m.id),b=levelFor(was);if(l>b){const x=extrasAt(m,l);news(m.name+' is now level '+l+(x.length?'! New: '+x.join(' and '):'! Bigger tips'),'good')}
  const f=own(S.fans,c.name)?S.fans[c.name]:0,i=STORY_AT.indexOf(f);if(i>=0&&TALES[c.name]&&avg>=75)news(c.name+' has a new story for you','heart');
}
function endOfDay(){
  const d=today();tally('days');if(d.fest){const id=festId(d.year,d.fest);if(!S.sou[id]){S.sou[id]=1;tally('fests');S.gems+=2;S.pops.push({n:S.nid++,kind:'fest',id})}}
  if(S.helper)S.hired[S.helper]=(S.hired[S.helper]||0)+1;
}
