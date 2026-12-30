// ---------- omakase: rules ----------
{const L=PL_oma,O=L.items,TA=L.ta,F=L.fam,R=L.reg,X=()=>W('oma').x,K=Object.keys(O);
L.seats=()=>3+vup('seats');L.caseN=()=>6+wup('oma','box');L.lotN=()=>3+wup('oma','hall');L.askT=()=>20-vup('ask')*1.5;
// freshness of a market fish after some days: best on its day, then tired, then gone
L.tired=f=>L.gr[f.g][3]+Math.floor(wup('oma','ice')*.5);L.fresh=(f,d)=>{const b=L.gr[f.g][2],e=L.tired(f);return d<=b?1+(b?.25*d/b:.25):d>=e?0:1.25-.6*(d-b)/(e-b)};
L.fishMul=(f,d)=>(1.12+f.i*.035)*L.fresh(f,d);
L.best=(x,g)=>x.fish.map((q,i)=>({q,i,m:L.fishMul(L.fish[q.k],S.day-q.d)})).filter(q=>L.fish[q.q.k].g===g&&q.q.n>0&&q.m>0).sort((a,b)=>b.m-a.m)[0];
L.lots=()=>Array.from({length:L.lotN()},(_,i)=>{const h=seedOf(S.kid+'om'+S.day+'.'+i),l=L.fish.map((f,k)=>k).filter(k=>L.fish[k].rank<=wRank('oma')),up=l.sort((a,b)=>L.fish[b].v-L.fish[a].v),k=up[h%Math.max(3,Math.ceil(l.length*(i%2?.4:1)))%l.length],f=L.fish[k],n=4+(h>>>5)%5,p=f.v*n*.2*(1-.04*wup('oma','nose'))*(1+wRank('oma')*.012);return{i,k,n,from:Math.max(4,Math.round(p*.55)),step:Math.max(1,Math.round(p*.13)),lim:p*(.72+((h>>>9)%100)/100*1.05),who:h%14}});
L.price=(l,s)=>l.from+l.step*s;L.au=x=>{if(x.au.d!==S.day)x.au={d:S.day,l:[]};while(x.au.l.length<L.lotN())x.au.l.push([0,0]);return x.au};
const fix=x=>{const op=vOpen('oma');x.box=x.box.filter(k=>op.includes(k)).slice(0,L.caseN());const rest=op.filter(k=>!x.box.includes(k)).sort((a,b)=>O[b].v-O[a].v);while(x.box.length<L.caseN()&&rest.length){const have=x.box.map(k=>O[k].f),i=rest.findIndex(k=>!have.includes(O[k].f));x.box.push(rest.splice(Math.max(0,i),1)[0])}};
L.known=g=>{const s=new Set(g.kn);if(g.rg>=0){const b=X().nb[g.rg]||0,r=R[g.rg];r.like.forEach((k,i)=>{if(b>>i&1)s.add(k)});if(b&4)s.add(10+r.hate)}return[...s]};
const learn=(g,k)=>{if(!g.kn.includes(k))g.kn.push(k);if(g.rg>=0){const r=R[g.rg],x=X(),b=k>=10?4:1<<r.like.indexOf(k),o=x.nb[g.rg]||0;if(!(o&b)){x.nb[g.rg]=o|b;tally('omaread');wGain('oma',6);news('Notebook: '+r.n+(k>=10?' does not like ':' loves ')+TA[k%10][0]+' things','good')}}};
const tell=(g,s,y)=>{g.say=s;g.sy=y;g.sa=y?3.6:5.5};
const secret=g=>{const kn=L.known(g),l=[...g.like,10+g.hate].filter(k=>!kn.includes(k));return l.length?l[0]:-1};
const V9={ev:L.ev,hurry:.0092,pace:{prep:9,towel:3.5,ear:9,serve:5},seats:()=>L.seats(),gap:()=>(6+rnd(4))/(1+vup('door')*.08),
 open(t,x){fix(x);x.fish=x.fish.filter(q=>S.day-q.d<L.tired(L.fish[q.k]));t.tray=[];t.ask=4;t.co=0;t.lb=0;t.ok={}},
 guest(t){const s=[...Array(L.seats()).keys()].filter(i=>!t.gs.some(g=>g.seat===i));if(!s.length)return null;const r=wRank('oma'),l=Object.keys(L.ty).filter(k=>!['norm','reg'].includes(k)&&L.ty[k][2]<=r),rl=R.map((q,i)=>i).filter(i=>R[i].rank<=r&&!t.gs.some(g=>g.rg===i)&&!(t.seen||[]).includes(i));let rg=-1,ty=l.length&&Math.random()<.45?choose(l):'norm',like,hate;
  if(rl.length&&Math.random()<.5){rg=choose(rl);ty='reg';like=R[rg].like.slice();hate=R[rg].hate;(t.seen||(t.seen=[])).push(rg);const x=X();x.vs[rg]=Math.min(9999,(x.vs[rg]||0)+1)}else{const p=[...Array(10).keys()].sort(()=>Math.random()-.5);like=p.slice(0,2);hate=p[2]}
  return newGuest({look:rg>=0?R[rg].look:rnd(200),seat:choose(s),rg,ty,like,hate,n:r<2?2:3+rnd(r<12?2:3),i:0,m:45,h:[],st:'towel',et:0,kn:[],v:0,qs:0,arc:0,fin:0,ck:'',say:rg>=0?R[rg].q:'',sy:0,sa:rg>=0?5:0})},
 live(dt,t,x){t.ask=Math.max(0,t.ask-dt);for(const p of t.tray)p.a+=dt;t.tray=t.tray.filter(p=>p.a<60);for(const g of t.gs.slice()){if(g.sa>0)g.sa-=dt;g.busy=g.st==='eat'||g.st==='make';if(g.st==='eat'&&(g.et-=dt)<=0){if(g.i>=g.n)this.pay(g,t);else g.st='wait'}if(g.st==='make'&&!Object.values(t.mk).some(m=>m.g===g.id))g.st='wait'}},
 late(g){const t=S.vn;if(g.i>=2){g.m-=15;this.pay(g,t)}else vLeave(g,1)},
 towel(g,t){if(!g||g.st!=='towel')return false;g.st='wait';g.pat=Math.min(1,g.pat+.15);const k=g.like.find(k=>!L.known(g).includes(k));if(g.ty==='shy'||k===undefined)tell(g,g.ty==='shy'?'...':'The usual surprise, please',0);else tell(g,choose(TA[k][3].split('|')),0);if(g.ty==='bold'){learn(g,10+g.hate);tell(g,'Nothing '+TA[g.hate][0]+', please!',2)}wGain('oma',1);vJoy(1);return true},
 ask(g,t,free){if(!g||g.st==='towel')return false;const k=secret(g);if(k<0)return false;if(!free)t.ask=L.askT();learn(g,k);g.pat=Math.min(1,g.pat+.05);tell(g,k>=10?TA[k-10][5]:'I love '+TA[k][0]+' things',k>=10?2:1);return true},
 val:(k,q)=>vVal('oma',k)*(.62+q/203)*(1+vup('price')*.03),
 give(g,p,t){const c=O[p.k],q=Math.max(10,p.q-Math.max(0,p.a-15)*1.2),hit=g.like.filter(k=>c.ta.includes(k)),bad=c.ta.includes(g.hate),last=g.h.length?g.h[g.h.length-1]:null,again=g.h.some(h=>h[0]===c.f),end=g.i===g.n-1,sweet=['swe','orc','fin'].includes(c.f),mx9=Math.max(0,...g.h.map(h=>h[1]));
  let d=hit.length?(17+(hit.length-1)*8)*(.35+q/150)*(1+vup('eyes')*.05):1+q/25;if(bad)d-=15;if(again)d-=5;if(q<50)d-=4;if(last){if(c.w>=last[1]||end&&sweet){d+=4;g.arc++}else{d-=5;g.arc=0}}if(g.ty==='twin'&&t.ok[p.k])d+=10;if(g.ty==='mood')d*=1.8;
  g.m=clamp(g.m+d,0,100);g.h.push([c.f,c.w,Math.round(d)]);g.ck=p.k;g.i++;g.v+=this.val(p.k,q)*p.m;g.qs+=q;g.et=2.8;g.st='eat';g.pat=Math.min(1,g.pat+.3);t.co++;vMade(p.k,q);if(d>12)t.ok[p.k]=1;
  if(end&&d>0&&(sweet||c.w>=mx9)){g.fin=1;if(hit.length){tally('omafinal');t.lb++;vJoy(8)}}
  if(bad){learn(g,10+g.hate);tell(g,TA[g.hate][6],2)}else if(again)tell(g,'Something like that again?',2);else if(hit.length){const k=hit.find(k=>!L.known(g).includes(k));learn(g,k===undefined?hit[0]:k);tell(g,TA[k===undefined?hit[0]:k][4],1)}else tell(g,q>=85?'Beautifully made. And next?':q>=55?'Nice. Hm.':'Interesting...',3);
  vJoy(d>12?5:d>0?1.5:0);vSay(d>12?'good':d>0?'ok':'bad',-1,g.seat,end&&g.fin?'The last bite!':'')},
 pay(g,t){g.q=clamp(Math.round(g.m*.6+g.qs/g.i*.4),0,100);const f=g.fin?1+(.2+vup('final')*.03)*(g.ty==='party'?2:1):1;g.paid=g.v*(.95+g.m/100*.55)*(1+g.arc*(.04+vup('arc')*.006)*(g.ty==='poet'?2:1))*f*vParty();const pf=g.arc>=g.n-1&&g.n>2;if(pf)tally('omaarc');const v=vMoney(g.paid,undefined,0,g);vSay('pay',-1,g.seat,'+'+v+(pf?', perfect menu!':''));vLeave(g)},
 start(who,g,k,t){if(!g||g.st!=='wait'||t.mk[who]||!X().box.includes(k)||!vHas('oma',k))return false;g.st='make';vJob(who,k,F[O[k].f][2].split(' '),{g:g.id});return true},
 done(k,q,t){const c=O[k],x=X();let m=1;if(c.g>=0){const b=L.best(x,c.g);if(b){m=b.m;if(!--b.q.n)x.fish.splice(b.i,1)}else m=.92}return Array.from({length:2+vup('tray')},()=>({i:S.nid++,k,q,a:0,m}))},
 act(a,who,t){const g=t.gs.find(g=>g.id===a.g);if(a.t==='otow')this.towel(g,t);if(a.t==='oask'&&t.ask<=0)this.ask(g,t);if(a.t==='omake'&&typeof a.k==='string')this.start(who,g,a.k,t);
  if(a.t==='ogive'&&g&&g.st==='wait'){const i=t.tray.findIndex(p=>p.i===a.i);if(i>=0)this.give(g,t.tray.splice(i,1)[0],t)}if(a.t==='obin'){const i=t.tray.findIndex(p=>p.i===a.i);if(i>=0)t.tray.splice(i,1)}},
 made(m,q,who,t){q=Math.min(100,Math.round(q+vup('knife')));const l=this.done(m.id,q,t),g=t.gs.find(g=>g.id===m.g);if(g&&g.st==='make')this.give(g,l.pop(),t);t.tray.push(...l);while(t.tray.length>8)t.tray.shift()},
 drop(m,t){const g=t.gs.find(g=>g.id===m.g);if(g&&g.st==='make')g.st='wait'},
 work(job,q,t){const wait=t.gs.filter(g=>g.st==='wait').sort((a,b)=>a.pat-b.pat);if(job==='towel'){const g=t.gs.find(g=>g.st==='towel');if(g)return this.towel(g,t);if(t.ev[0]){venueEvent(t.ev[0]);return true}return false}
  if(job==='ear')return wait.some(g=>this.ask(g,t,1));if(job==='serve'){const g=wait.find(g=>g.pat<.75);if(!g||!t.tray.length)return false;const kn=L.known(g),i=Math.max(0,t.tray.findIndex(p=>!kn.some(k=>k>=10&&O[p.k].ta.includes(k-10))));this.give(g,t.tray.splice(i,1)[0],t);return true}
  if(job==='prep'){const g=wait.find(g=>g.pat<.6);if(!g)return false;this.give(g,{i:0,k:choose(X().box),q:q-18,a:0,m:.85},t);return true}return false},
 sum:t=>t.co+' courses, '+t.lb+' perfect last bites'};
const nn=(q,m)=>Number.isInteger(q)&&q>=0&&q<m;
addPlace('oma',{prod:O,base:30,tune:[.43,170],pay:.2,calm:'tea2',party:'A silence full of joy',book:'Omakase courses served',
 clean(q,n,each){const r={box:[],nb:{},vs:{},fish:[],sea:{},au:{d:0,l:[]}};if(Array.isArray(q.box))r.box=[...new Set(q.box.filter(k=>typeof k==='string'&&own(O,k)))].slice(0,10);const okR=k=>/^\d{1,2}$/.test(k)&&+k<R.length;each(q.nb,okR,(k,v)=>{if(n(v,7))r.nb[k]=n(v,7)});each(q.vs,okR,(k,v)=>{if(n(v,9999))r.vs[k]=n(v,9999)});each(q.sea,k=>/^\d{1,2}$/.test(k)&&+k<L.fish.length,k=>r.sea[k]=1);
  if(Array.isArray(q.fish))r.fish=q.fish.filter(f=>f&&nn(f.k,L.fish.length)&&n(f.n,20)>0).slice(0,10).map(f=>({k:f.k,n:n(f.n,20),d:n(f.d,1e6)}));if(q.au&&typeof q.au==='object'&&Array.isArray(q.au.l))r.au={d:n(q.au.d,1e6),l:q.au.l.slice(0,8).map(l=>Array.isArray(l)?[n(l[0],99),n(l[1],2)]:[0,0])};return r},
 shop(a,buy){const x=X();if(a.t==='ocase'&&typeof a.k==='string'&&vHas('oma',a.k)){const i=x.box.indexOf(a.k);if(i>=0)x.box.splice(i,1);else{x.box.push(a.k);while(x.box.length>L.caseN())x.box.shift()}}
  if(a.t==='obid'&&nn(a.i,L.lotN())){const l=L.lots()[a.i],s=L.au(x).l[a.i];if(s[1]||x.fish.length>=10)return;const p=L.price(l,s[0]);if(p>=l.lim||s[0]>=30){if(buy(p)){s[1]=1;x.fish.push({k:l.k,n:l.n,d:S.day});if(!x.sea[l.k]){x.sea[l.k]=1;S.gems++;tally('omafish');wGain('oma',12)}}}else if(S.coins>=p)s[0]+=2}
  if(a.t==='opass'&&nn(a.i,L.lotN())){const s=L.au(x).l[a.i];if(!s[1])s[1]=2}},
 ven:V9});
}
