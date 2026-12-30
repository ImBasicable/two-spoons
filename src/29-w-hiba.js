// ---------- hibachi: rules ----------
{const L=PL_hiba,O=L.items,TR=L.tr,TY=L.ty,X=()=>W('hiba').x;
L.spots=()=>4+vup('plate');L.seats=()=>4+vup('seats');L.slots=()=>3+wup('hiba','stage');L.shrimps=()=>4+vup('bowl');
L.tol=()=>.13*(1+vup('steel')*.07);L.cool=id=>17+TR[id].lv;L.mastery=n=>n>=100?3:n>=40?2:n>=10?1:0;
const free=['volc_0','beat_0'],knows=(x,k)=>free.includes(k)||own(x.tk,k)&&x.tk[k]>0;L.knows=knows;
const fix=x=>{x.rt=x.rt.filter(k=>knows(x,k)).slice(0,L.slots());for(const k of free)if(x.rt.length<2&&!x.rt.includes(k))x.rt.push(k)};
const V9={ev:L.ev,hurry:.0112,pace:{grill:1.9,clean:4,hype:6,rose:2.5},seats:()=>L.seats(),gap:()=>(5+rnd(4))/(1+vup('door')*.08),
 item:id=>typeof id==='string'&&own(TR,id)?TR[id]:undefined,
 open(t,x){fix(x);t.sp=Array(10).fill(null);t.sm=[];t.sh=L.shrimps();t.shT=0;t.ch=null;t.chT=25;t.ri=0;t.cb=0;t.cd={};t.rose=[];t.ps=0;t.tr=0;t.enc=0;t.last=''},
 guest(t){const s=[...Array(L.seats()).keys()].filter(i=>!t.gs.some(g=>g.seat===i));if(!s.length)return null;const r=wRank('hiba'),l=Object.keys(TY).filter(k=>k!=='norm'&&TY[k][2]<=r),ty=l.length&&Math.random()<.5?choose(l):'norm',f=Object.keys(L.tf).filter(k=>L.tf[k][4]<=r),n=(r<2?1:1+rnd(2+vup('course')))+(ty==='hungry'?1:0),it=[];for(let i=0;i<n;i++)it.push({i:S.nid++,k:vPick('hiba',.4),st:0,q:0});return newGuest({seat:choose(s),ty,it,wow:0,fav:TY[ty][3]||choose(f),eat:0})},
 live(dt,t){if(t.sh<L.shrimps()){t.shT+=dt;if(t.shT>5){t.shT=0;t.sh++}}for(const k in t.cd)if((t.cd[k]-=dt)<=0)delete t.cd[k];
  t.sp.forEach((s,i)=>{if(!s)return;s.a+=dt;if(s.a>O[s.k].T*2.1&&!s.sm){s.sm=1;this.smudge(t);vSay('bad',-2,i,'Burning!')}});t.rose=t.rose.filter(r=>(r.t-=dt)>0);
  if(t.ch){t.ch.t-=dt;if(t.ch.t<=0)t.ch=null}else if((t.chT-=dt)<=0&&t.gs.length>1){t.chT=24+rnd(16);t.ch={f:choose([...new Set(X().rt.map(k=>TR[k].f))]),t:14}}
  for(const g of t.gs.slice()){g.wow=Math.max(0,g.wow-dt*.75*(g.ty==='date'?.4:1)*.92**vup('memo'));const done=g.it.every(i=>i.st===2);g.busy=done;if(done&&(g.eat+=dt)>4.5)this.pay(g,t)}},
 smudge(t){if(t.sm.length<8)t.sm.push({i:S.nid++,x:rnd(100)/100,y:rnd(100)/100})},
 price:(k,q)=>vVal('hiba',k)*(.3+q/125)*(1+vup('price')*.04),
 pay(g,t){const q=g.it.reduce((s,i)=>s+i.q,0)/g.it.length,w=g.wow/100;g.q=q;g.paid=g.it.reduce((s,i)=>s+i.v,0)*(1+(g.it.length-1)*.05)*(.6+w*(g.ty==='hungry'?.5:g.ty==='star'?1.6:1))*(g.tip?2:1)*vParty();const v=vMoney(g.paid,undefined,0,g);vSay('pay',-1,g.seat,'+'+v);if(g.wow>=70){vSay('good',-1,g.seat,'Bravo!');vJoy(6)}vLeave(g)},
 put(g,o,t){if(!g||!o||o.st)return false;const i=t.sp.findIndex((s,i)=>!s&&i<L.spots());if(i<0)return false;o.st=1;t.sp[i]={i:S.nid++,k:o.k,g:g.id,o:o.i,s:0,a:0,q:0,sm:0};g.pat=Math.min(1,g.pat+.09);vSay('sizz',-2,i);return true},
 side(s){const T9=O[s.k].T;return clamp(Math.round(100-Math.max(0,Math.abs(s.a-T9)/T9-L.tol())*(s.a<T9?170:110)),0,100)},
 turn(i,t,q){const s=t.sp[i];if(!s||s.a<.8)return false;const v=q||this.side(s);if(!s.s){s.s=1;s.q=v;s.a=0;s.sm=0;vSay(v>=88?'good':v>=55?'ok':'bad',-2,i,v>=88?'Golden!':v>=55?'':'Oops');return true}
  t.sp[i]=null;const g=t.gs.find(g=>g.id===s.g),o=g&&g.it.find(o=>o.i===s.o);if(!o)return true;o.st=2;o.q=clamp(Math.round((s.q+v)/2-t.sm.length*3),5,100);o.v=this.price(s.k,o.q);g.pat=Math.min(1,g.pat+.3);t.ps++;vMade(s.k,o.q);vJoy(o.q>=88?4:1.5);vSay(o.q>=88?'good':o.q>=55?'ok':'bad',-1,g.seat,o.q>=88?'Delicious!':'');if(Math.random()<.4)this.smudge(t);return true},
 trick(k,q,t){const x=X(),p=TR[k],M=L.mastery(x.tk[k]||0),H9=Object.keys(x.hats).length,i=x.rt.indexOf(k),same=t.last===p.f;q=Math.min(100,q+vup('hands'));if(i===t.ri)t.cb++;else t.cb=0;t.ri=i+1;t.last=p.f;
  let m=q/100*(1+vup('mic')*.06)*(1+M*.1)*(1+H9*.01)*(1+Math.min(6,t.cb)*.08)*(same?.7:1);if(t.ch&&t.ch.f===p.f){m*=1.6;t.ch=null;t.chT=20+rnd(12);vSay('gold',480,250,'They asked for it!')}
  for(const g of t.gs){let a=p.pts*m*(g.fav===p.f?1.7:1);if(g.ty==='kid')a*=1.5;if(g.ty==='hungry')a*=.5;if(g.ty==='star')a*=.7;if(g.ty==='shy'&&p.f==='fire'){a=0;g.pat=Math.max(.05,g.pat-.05)}if(g.ty==='film'&&q>=95)g.tip=1;g.wow=Math.min(100,g.wow+a);g.pat=Math.min(1,g.pat+.02+q/1700)}
  x.tk[k]=Math.min(99999,(x.tk[k]||0)+1);t.tr++;tally('hibatricks');wGain('hiba',2+p.pts*.12*q/100);vJoy(q>=88?9:q>=55?4:0);
  if(q>=70){let n=(q>=88?2:1)*(1+vup('rose')*.12)*(t.gs.some(g=>g.ty==='aunt')?2:1);n=Math.floor(n)+(Math.random()<n%1?1:0);for(let j=0;j<n&&t.rose.length<8;j++)t.rose.push({i:S.nid++,x:(rnd(2)?200:640)+rnd(120),y:410+rnd(90),t:7})}
  if(t.ri>=x.rt.length){t.ri=0;if(t.cb>=x.rt.length-1){t.enc++;tally('hibaenc');vJoy(12);const v=vMoney(14*(1+x.rt.length*.5)*(1+wRank('hiba')*.05)*vParty(),480,250);news('The whole routine! The crowd throws in '+v+' coins','rush');for(const g of t.gs)g.wow=Math.min(100,g.wow+10)}t.cb=0}},
 act(a,who,t,x){const g=t.gs.find(g=>g.id===a.g);if(a.t==='hput'&&g)this.put(g,g.it.find(o=>!o.st),t);if(a.t==='hturn'&&Number.isInteger(a.i)&&a.i>=0&&a.i<10)this.turn(a.i,t);
  if(a.t==='htrick'&&typeof a.k==='string'&&x.rt.includes(a.k)&&!t.cd[a.k]&&!t.mk[who]){t.cd[a.k]=L.cool(a.k);vJob(who,a.k,[L.tf[TR[a.k].f][1]])}
  if(a.t==='htoss'&&t.sh>0){t.sh--;const v=clamp(Math.round(+a.v||0),0,100);if(g&&v>=30){g.wow=Math.min(100,g.wow+6+v*.1*(g.fav==='toss'?1.6:1));g.pat=Math.min(1,g.pat+.07);tally('hibatoss');vJoy(2.5);wGain('hiba',1.5);vSay(v>=85?'good':'ok',-1,g.seat,v>=85?'Right in!':'Caught it')}else this.smudge(t)}
  if(a.t==='hscr'){const i=t.sm.findIndex(s=>s.i===a.i);if(i>=0){t.sm.splice(i,1);wGain('hiba',.6);vJoy(.6)}}
  if(a.t==='hrose')this.rose(a.i,t)},
 rose(id,t){const i=t.rose.findIndex(r=>r.i===id);if(i<0)return false;const r=t.rose.splice(i,1)[0],x=X();x.fl=Math.min(99999,x.fl+1);tally('hibarose');vSay('good',r.x,r.y,'+1 rose');return true},
 made(m,q,who,t){this.trick(m.id,q,t)},
 work(job,q,t){if(job==='grill'){for(let i=0;i<L.spots();i++){const s=t.sp[i];if(s&&s.a>=O[s.k].T*1.05)return this.turn(i,t,Math.max(20,q-14-rnd(14)))}for(const g of t.gs)if(g.pat<.75&&this.put(g,g.it.find(o=>!o.st),t))return true;return false}
  if(job==='clean'){if(t.sm.length){t.sm.shift();return true}if(t.ev[0]){venueEvent(t.ev[0]);return true}return false}
  if(job==='hype'){for(const g of t.gs)g.wow=Math.min(100,g.wow+2+q/60);return t.gs.length>0}
  if(job==='rose')return!!t.rose[0]&&t.rose[0].t<5&&this.rose(t.rose[0].i,t);return false},
 sum:t=>t.ps+' dishes served, '+t.tr+' tricks, '+t.enc+' full routines'};
addPlace('hiba',{prod:O,base:14,tune:[.55,170],pay:.5,calm:'fans',party:'Standing ovation',book:'Hibachi dishes served',
 clean(q,n,each){const r={tk:{},rt:[],hats:{0:1},hat:0,fl:n(q.fl,99999)};each(q.tk,k=>own(TR,k),(k,v)=>{if(n(v,99999))r.tk[k]=n(v,99999)});if(Array.isArray(q.rt))r.rt=[...new Set(q.rt.filter(k=>typeof k==='string'&&own(TR,k)&&knows(r,k)))].slice(0,8);for(const k of free)if(r.rt.length<2&&!r.rt.includes(k))r.rt.push(k);each(q.hats,k=>/^\d{1,2}$/.test(k)&&+k<L.hats.length,k=>r.hats[+k]=1);const h=n(q.hat,L.hats.length-1);if(r.hats[h])r.hat=h;return r},
 shop(a){const x=X();if(a.t==='hlearn'&&typeof a.k==='string'&&own(TR,a.k)&&!knows(x,a.k)&&wRank('hiba')>=TR[a.k].rank&&x.fl>=TR[a.k].cost){x.fl-=TR[a.k].cost;x.tk[a.k]=1;if(x.rt.length<L.slots())x.rt.push(a.k)}
  if(a.t==='hrout'&&typeof a.k==='string'&&own(TR,a.k)&&knows(x,a.k)){const i=x.rt.indexOf(a.k);if(i>=0)x.rt.splice(i,1);else if(x.rt.length<L.slots())x.rt.push(a.k)}
  if(a.t==='hhat'&&Number.isInteger(a.i)&&L.hats[a.i]){const h=L.hats[a.i];if(!x.hats[a.i]){if(wRank('hiba')<h.rank||x.fl<h.cost)return;x.fl-=h.cost;x.hats[a.i]=1}x.hat=a.i}},
 ven:V9});
}
