// ================= seafood shack: rules =================
{
const P=PL_shack,K=P.kinds,ix=k=>/^\d{1,3}$/.test(k)&&+k<K.length,N=()=>1+Math.ceil(vup('nets')/2),PO=()=>1+Math.floor(vup('nets')/2);
const boatOf=w=>{const x=W('shack').x,b=P.boats[x.b],a=P.bait[x.a];return b.w===w?b.a:0},burnN=()=>2+vup('burn'),winOf=()=>2.4*(1+vup('therm')*.09);
const tide=t=>.5+.5*Math.cos(6.283*(t.t/64+(S.day%7)*.14)),wx=()=>[0,1,1,2,3,0,4,1,3,2][(S.day*7)%10];
const has=(x,i)=>x.catch[i]||0,sum=x=>Object.keys(x.catch).reduce((a,k)=>a+x.catch[k],0);
const bag=(x,i,n=1)=>x.catch[i]=Math.min(99,has(x,i)+n),use=(x,i)=>{if(--x.catch[i]<1)delete x.catch[i]};
Object.assign(P,{tide,wx,burnN,winOf,netN:N,potN:PO,sum,mor:()=>70+vup('dawn')*4+boatOf(0)*2,score:(b,q)=>{const n=q.s,d=b.a-n;return clamp(Math.round(d<0?100+d/n*170:100-Math.max(0,d-winOf())*24),0,100)},flips:q=>q.ck==='grill'||q.ck==='pan',
 // the creature a dish will use: the best one that fits and is not being saved
 pickOf:(x,q)=>q.f==='sweet'?-2:Object.keys(x.catch).map(Number).filter(i=>K[i].z===q.z&&!x.hold[i]).sort((a,b)=>K[b].v-K[a].v)[0]??-1});
const lure=(tool,z)=>{const x=vx(),r=wRank('shack'),bt=P.bait[x.a],w=wx();let l=K.map((q,i)=>i).filter(i=>K[i].tool===tool&&K[i].rank<=r&&(tool||K[i].d<=z));const near=l.filter(i=>K[i].d===z);if(!tool&&near.length)l=near;
 const W1=l.map(i=>{const q=K[i];let v=1/(1+q.v*.06);if(q.f===bt.z)v*=2+bt.a*.2;if(q.w===w)v*=1.8;if(q.f==='myth')v*=.18+boatOf(3)*.05+(w===2?.15:0);else if(q.v>12)v*=1+boatOf(3)*.08;return v});let s=W1.reduce((a,b)=>a+b,0)*Math.random();for(let j=0;j<l.length;j++)if((s-=W1[j])<=0)return l[j];return l[0]};
const caught=(i,q,x0=480,y0=300)=>{const x=vx(),t=S.vn,k=K[i];bag(x,i);t.ca++;tally('shackfish');const cm=Math.max(1,Math.round((6+k.v*3.2)*(.6+Math.random()*.7)*(.7+q/300)));if(!x.sea[i]){news('New in your sea book: '+k.n+'!','good');S.gems++;wGain('shack',8)}else if(cm>x.sea[i]){tally('shackbig');vSay('gold',x0,y0-26,'New record: '+cm+' cm!')}x.sea[i]=Math.min(9999,Math.max(cm,x.sea[i]||0));S.n.shackkind=Object.keys(x.sea).length;wGain('shack',1.5+k.v*.12);t.show=[...(t.show||[]).slice(-4),{i,cm,id:S.nid++}];vSay('make',x0,y0,k.n+', '+cm+' cm')};
const open=(t)=>{t.ph=1;t.len=t.t+200+wup('shack','late')*15;t.rod={};t.nt.forEach(n=>n.s=0);t.pt.forEach(n=>n.s=0);t.hl=[];t.bo=null;for(const w in t.mk)if(/^(f\d|net|pot|dig)/.test(t.mk[w].id))delete t.mk[w];t.next=.5;news('The pier is open! You caught '+t.ca+' today','rush')};
const serve=(b,t)=>{const g=t.gs.find(g=>g.id===b.g);if(!g)return;const x=vx(),q=P.items[b.id],own1=b.c>=0,kv=own1?K[b.c].v:0,Q=Math.round(b.q*.55+(b.h===undefined?b.q:b.h)*.35+(b.fl===undefined?b.q:b.fl)*.1);
 let m=(.3+Q/125)*(1+vup('fresh')*.04)*(own1?1.12+vup('ice3')*.03+kv*.006:b.c===-2?1:.72)*P.gt[g.ty][3];if(g.ty==='capt'&&own1)m*=1.7;if(g.ty==='judge')m*=b.h>=90?1.7:.75;if(g.ty==='mer'&&Q>=90){S.gems++;vSay('gold',-1,g.seat,'+1 spoon')}
 vMade(b.id,Q);wGain('shack',5*Q/100);t.dn++;if(Q>=88){t.pf++;vJoy(7)}else vJoy(2);g.sum=(g.sum||0)+vVal('shack',b.id)*m;g.n--;g.st=0;g.pat=Math.min(1,g.pat+.3);vSay(Q>=88?'good':Q>=60?'ok':'bad',-1,g.seat,Q>=88?'Delicious!':Q<60?'Hmm…':'');
 if(g.n>0){g.d=pickDish(g,vx());return}g.paid=g.sum*vParty();g.q=Q;const v=vMoney(g.paid,undefined,0,g);vSay('pay',-1,g.seat,'+'+v);vLeave(g)};
const pickDish=(g,x)=>{let d=vPick('shack',.4);for(let i=0;i<7;i++){const q=P.items[d];if(g.ty==='kid'?q.f==='fry'||q.f==='sweet'||wRank('shack')<4:P.pickOf(x,q)>=0)break;d=vPick('shack',.6)}return d};
addPlace('shack',{prod:P.items,base:14,tune:[.62,220],pay:.95,calm:'blanket',party:'Lantern night',book:'Seafood dishes made',
 clean:(q,n,each)=>{const r={catch:{},sea:{},hold:{},bt:{0:1},bs:{0:1},b:0,a:0};each(q.catch,ix,(k,v)=>{if(n(v,99))r.catch[k]=n(v,99)});each(q.sea,ix,(k,v)=>{if(n(v,9999))r.sea[k]=n(v,9999)});each(q.hold,ix,k=>r.hold[k]=1);each(q.bt,k=>/^\d+$/.test(k)&&+k<P.boats.length,k=>r.bt[k]=1);each(q.bs,k=>/^\d+$/.test(k)&&+k<P.bait.length,k=>r.bs[k]=1);const b=n(q.b,P.boats.length-1),a=n(q.a,P.bait.length-1);if(r.bt[b])r.b=b;if(r.bs[a])r.a=a;return r},
 shop(a,buy){const x=W('shack').x,r=wRank('shack');for(const[t,L,o,e]of[['sboat',P.boats,'bt','b'],['sbait',P.bait,'bs','a']])if(a.t===t&&Number.isInteger(a.k)&&L[a.k]&&r>=L[a.k].rank&&(x[o][a.k]||buy(L[a.k].p))){x[o][a.k]=1;x[e]=a.k}
  if(a.t==='shold'&&Number.isInteger(a.k)&&K[a.k]){if(x.hold[a.k])delete x.hold[a.k];else x.hold[a.k]=1}
  if(a.t==='ssell'){for(const k of a.k==='all'?Object.keys(x.catch):[String(a.k)])if(own(x.catch,k)&&!(a.k==='all'&&x.hold[k])){S.coins+=Math.round(K[k].v*1.5*x.catch[k]);delete x.catch[k]}}},
 ven:{ev:P.ev,hurry:.0088,pace:{prep:13,fire:1.6,net:9,tidy:4},seats:()=>S.vn.ph?3+vup('stool'):0,gap:()=>(wRank('shack')<2?9:6.5+rnd(4))/(1+vup('flag')*.08)/(1+Math.min(.5,wRank('shack')*.012)),
  item:id=>id==='net'?{n:'Haul the net',k:'herring',c:'#8ac8e8',v:0,rank:0}:id==='pot'?{n:'Lift the pot',k:'crab',c:'#c88a4a',v:0,rank:0}:id==='dig'?{n:'Dig where it bubbles',k:'clam',c:'#e8cc98',v:0,rank:0}:/^f\d+$/.test(id)&&K[+id.slice(1)]?{n:'Something is pulling!',k:K[+id.slice(1)].k,c:K[+id.slice(1)].c,v:0,rank:0}:undefined,
  open(t){t.ph=0;t.mor=P.mor();t.len+=t.mor;t.ca=0;t.dn=0;t.pf=0;t.rod={};t.nt=Array.from({length:N()},()=>({s:0,a:0}));t.pt=Array.from({length:PO()},()=>({s:0,a:0}));t.hl=[];t.hn=2;t.hot=1;t.hc=12;t.st=Array(burnN()).fill(null);t.wt=[];t.pel=null;t.pn=22;t.bo=null;t.bn=20+rnd(25)},
  guest(t){const n=3+vup('stool'),free=[...Array(n).keys()].filter(i=>!t.gs.some(g=>g.seat===i));if(!free.length)return null;const r=wRank('shack'),ks=Object.keys(P.gt).filter(k=>P.gt[k][2]<=r),ty=Math.random()<.55?'norm':choose(ks),g=newGuest({seat:choose(free),ty,st:0,n:ty==='sail'?2:1});g.d=pickDish(g,vx());return g},
  live(dt,t,x){
   if(!t.ph){for(const w in t.rod){const r=t.rod[w];if(!r.s){r.w-=dt*(1+vup('line')*.07+boatOf(2)*.05)*(wx()===3?1.4:1)*(r.z===t.hot?1.7:1);if(r.w<=0){r.s=1;r.b=wRank('shack')<3?2.6:1.9}}else if((r.b-=dt)<=0){r.s=0;r.w=2+rnd(3);vSay('oops',-2,r.z,'It took a nibble')}}
    for(const n of[...t.nt,...t.pt])if(n.s===1&&(n.a+=dt/(16-boatOf(1)*.4))>=1){n.a=1;n.s=2}
    if((t.hc-=dt)<=0){t.hc=14;t.hot=rnd(4)}t.hl=t.hl.filter(h=>(h.t-=dt)>0);if((t.hn-=dt)<=0){t.hn=(2.2+rnd(2))/(1+vup('flood')*.15);if(tide(t)<.55&&t.hl.length<5)t.hl.push({i:S.nid++,x:rnd(100)/100,y:rnd(100)/100,t:9})}
    if(t.bn>0&&(t.bn-=dt)<=0)t.bo={a:0};if(t.bo&&(t.bo.a+=dt/16)>=1)t.bo=null;if(t.t>=t.mor)open(t);return}
   for(let i=0;i<t.st.length;i++){const b=t.st[i];if(!b){const w=t.wt.shift();if(w)t.st[i]={...w,a:0};continue}b.a+=dt;if(!t.gs.some(g=>g.id===b.g)){t.st[i]=null;continue}if(b.a>P.items[b.id].s+winOf()+6){t.st[i]=null;const g=t.gs.find(g=>g.id===b.g);g.st=0;g.pat=Math.max(.05,g.pat-.12);vSay('bad',150+i*110,400,'Burnt! Start again')}}
   for(const g of t.gs)g.busy=g.st===2;
   if(t.pel){if((t.pel.a-=dt)<=0){t.pel.a=4+vup('gull');const l=Object.keys(x.catch);if(l.length){const k=choose(l);use(x,k);vSay('oops',-3,0,'Gulp! '+K[k].n)}else t.pel=null}}else if(wRank('shack')>0&&(t.pn-=dt)<=0){t.pn=26+rnd(22);if(sum(x))t.pel={a:4+vup('gull'),s:S.nid++}}},
  start(who,g,t,x){const q=P.items[g.d],c=P.pickOf(x,q);if(c>=0)use(x,c);g.st=1;return c},
  act(a,who,t,x){const m=t.mk[who];
   if(a.t==='thold'&&Number.isInteger(a.k)&&K[a.k]){if(x.hold[a.k])delete x.hold[a.k];else x.hold[a.k]=1;return}
   if(a.t==='sopen'&&!t.ph&&t.t>4)open(t);
   if(!t.ph){if(a.t==='scast'&&!t.rod[who]&&!m){const v=clamp(+a.v||0,0,.999);t.rod[who]={z:Math.floor(v*4),v,w:2.5+Math.random()*4.5,s:0,b:0}}
    if(a.t==='shook'&&t.rod[who]&&!m){const r=t.rod[who];delete t.rod[who];if(!r.s){vSay('bad',-2,r.z,'Too early');return}const i=lure(0,r.z);vJob(who,'f'+i,['shack_reel'],{z:r.z,pw:clamp(.5+K[i].v*.022+(wx()===4?.2:0)-vup('rod')*.035-boatOf(4)*.03,.3,1.5)})}
    if(a.t==='sback')delete t.rod[who];
    if((a.t==='snet'||a.t==='spot')&&!m){const L=a.t==='snet'?t.nt:t.pt,n=L[a.i];if(!n)return;if(!n.s){n.s=1;n.a=0;vSay('wet',-4,(a.t==='snet'?0:10)+a.i,'')}else if(n.s===2&&!t.rod[who]){n.s=3;vJob(who,a.t==='snet'?'net':'pot',['shack_haul'],{ni:a.i})}}
    if(a.t==='sdig'&&!m&&!t.rod[who]){const h=t.hl.find(h=>h.i===a.i);if(h){t.hl=t.hl.filter(q=>q!==h);vJob(who,'dig',['shack_dig'])}}
    if(a.t==='sbot'&&t.bo){t.bo=null;if(Math.random()<.35){S.gems+=2;news('A message in a bottle! It says: soup? +2 spoons','stick')}else{const v=vMoney(20+wRank('shack')*3);news('A bottle with '+v+' coins inside!','good')}}return}
   if(a.t==='scook'&&!m){const g=t.gs.find(g=>g.id===a.g);if(!g||g.st)return;const c=this.start(who,g,t,x);vJob(who,g.d,P.FAM[P.items[g.d].f][2].split(' '),{g:g.id,c})}
   if(a.t==='stap'){const b=t.st[a.i];if(!b)return;const q=P.items[b.id];if(P.flips(q)&&b.fl===undefined&&b.a<q.s*.92){if(b.a<q.s*.15)return;b.fl=clamp(Math.round(115-Math.abs(b.a/q.s-.52)*210),20,100);vSay('sizz',150+a.i*110,390,b.fl>84?'Nice flip':'')}else this.lift(a.i,t)}
   if(a.t==='spel'&&t.pel){t.pel=null;tally('shackpeli');vMoney(3+wRank('shack')*.3,850,400);wGain('shack',3);vJoy(5)}},
  lift(i,t){const b=t.st[i],q=P.items[b.id];b.h=P.score(b,q);if(P.flips(q)&&b.fl===undefined)b.fl=30;t.st[i]=null;serve(b,t)},
  made(m,q,who,t){const x=vx();if(m.id==='net'||m.id==='pot'){const net=m.id==='net',n=(net?t.nt:t.pt)[m.ni];if(n){n.s=0;n.a=0}const c=Math.max(1,Math.round((net?2:1)+q/45+boatOf(1)*.25));for(let j=0;j<c;j++)caught(lure(net?1:2),q,420+j*40,330-j*16);return}
   if(m.id==='dig'){for(let j=0;j<1+(q>60)+(q>90&&Math.random()<.5+vup('flood')*.04);j++)caught(lure(3),q,150+j*30,360-j*20);return}
   if(/^f\d/.test(m.id)){if(q<35)vSay('oops',480,300,'It got away!');else caught(+m.id.slice(1),q);return}
   const g=t.gs.find(g=>g.id===m.g);if(!g)return;q=Math.min(100,q+vup('knife3'));const b={g:g.id,id:m.id,q:Math.round(q),c:m.c};if(P.items[m.id].ck==='raw')serve(b,t);else{g.st=2;t.wt.push(b)}},
  drop(m,t){if(m.id==='net'||m.id==='pot'){const n=(m.id==='net'?t.nt:t.pt)[m.ni];if(n&&n.s===3)n.s=2}const g=t.gs.find(g=>g.id===m.g);if(g){g.st=0;if(m.c>=0)bag(vx(),m.c)}},
  work(job,q,t){const x=vx();if(!t.ph){if(job==='net'){caught(lure(choose([1,2,3])),q,300,360);return true}return false}
   if(job==='fire'){const i=t.st.findIndex(b=>b&&(b.a>=P.items[b.id].s+.3||P.flips(P.items[b.id])&&b.fl===undefined&&b.a>P.items[b.id].s*.5&&b.a<P.items[b.id].s*.9));if(i<0)return false;const b=t.st[i];if(b.a<P.items[b.id].s)b.fl=q;else this.lift(i,t);return true}
   if(job==='prep'){const g=t.gs.find(g=>!g.st);if(!g||t.wt.length)return false;const c=this.start(0,g,t,x);this.made({id:g.d,g:g.id,c},q-6,0,t);return true}
   if(job==='tidy'){if(t.pel){t.pel=null;return true}if(t.ev[0]){venueEvent(t.ev[0]);return true}}return false},
  sum:t=>t.ca+' sea creatures caught, '+t.dn+' dishes served'}});
}
