// ---------- cafeteria: the rules ----------
{const P=PL_cafe,I=P.items,SL=['m','s','v','d','p','m','s','v'],wN=()=>4+wup('cafe','wells'),maxN=()=>12+vup('deep')*2;
const DAYN=()=>S.day%5,open=ty=>vOpen('cafe').filter(k=>I[k].ty===ty);
// the plan of one weekday: your own choices, and sensible ones where nothing is chosen yet
P.plan=(x,d)=>{const N=wN(),r=[];for(let i=0;i<N;i++){const c=x.wk[d]&&x.wk[d][i],l=open(SL[i]).sort((a,b)=>I[b].v-I[a].v);if(c&&l.includes(c)&&!r.includes(c)){r.push(c);continue}const f=l.filter(k=>!r.includes(k)),n=Math.max(1,Math.ceil(f.length*.6));r.push(f.length?f[(d*3+i)%n]:l[0])}return r};
P.slot=i=>SL[i];P.wells=wN;P.open=open;
P.cost=k=>Math.round(I[k].v*2);P.budget=()=>{const r=wRank('cafe'),B=12*((1+r*.075+r*r*.0006))**.62;return Math.round(wN()*B*1.75*(1+wup('cafe','budget')*.04))};
P.groups=d=>{const l=P.G.map((g,i)=>i).filter(i=>P.G[i].r<=wRank('cafe')),h=seedOf(S.kid+'caf'+Math.floor(S.day/5)+'.'+d),r=[];for(let i=0;r.length<Math.min(4,l.length)&&i<60;i++){const k=l[(h+i*7+(h>>>(i%9)))%l.length];if(!r.includes(k))r.push(k)}return r};
P.score=(x,d)=>{const p=P.plan(x,d),y=P.plan(x,(d+4)%5),f=p.map(k=>I[k].f),heavy=f.filter(k=>['cutlet','bake','cake','mash','odd'].includes(k)).length,g=P.groups(d),lk=g.filter(i=>f.includes(P.G[i].f)).length,cost=p.reduce((s,k)=>s+P.cost(k),0),bud=P.budget();
 const t=[[p.some(k=>P.green(k)||['salad','fruit'].includes(I[k].f)),'Something fresh or green'],[heavy<=(p.length>5?2:1),'Not too heavy'],[new Set(f).size===f.length,'Every pan is different'],[!p.some(k=>y.includes(k)),'Nothing from the day before']];return{p,t,bal:t.filter(q=>q[0]).length,lk,g,cost,bud,over:Math.max(0,cost-bud)}};
// may this guest eat it?
P.no=(g,k)=>g.ty==='alg'?I[k].al.includes(g.al):g.ty==='green'?P.green(k):g.ty==='dry'?I[k].to==='l':false;
const tol=()=>1+vup('spoon')*.06;P.want=[0,.36,.62,.88];P.pq=(v,p)=>clamp(Math.round(100-Math.max(0,Math.abs(v-P.want[p])-.045*tol())*300/tol()),0,100);
const fits=(g,o,k)=>o.q<0&&(o.k?o.k===k:I[k].ty===o.ty);
addPlace('cafe',{prod:I,base:12,tune:[.62,55],pay:.36,calm:'water5',party:'Best lunch break ever',book:'Canteen dishes served',
 clean:(q,n,each)=>{const r={wk:[[],[],[],[],[]],grp:{},got:{},tr:0,bl:0};if(Array.isArray(q.wk))for(let d=0;d<5;d++)if(Array.isArray(q.wk[d]))r.wk[d]=Array.from({length:8},(_,i)=>{const k=q.wk[d][i];return typeof k==='string'&&own(I,k)&&I[k].ty===SL[i]?k:''});each(q.grp,k=>/^\d+$/.test(k)&&+k<P.G.length,(k,v)=>r.grp[k]=n(v,9999));each(q.got,k=>/^[tb]\d+$/.test(k)&&+k.slice(1)<(k[0]==='t'?P.TR:P.BE).length,k=>r.got[k]=1);const a=n(q.tr,P.TR.length-1),b=n(q.bl,P.BE.length-1);if(r.got['t'+a])r.tr=a;if(r.got['b'+b])r.bl=b;return r},
 shop(a,buy){const x=W('cafe').x,d=a.d;if(a.t==='cplan'&&[0,1,2,3,4].includes(d)&&Number.isInteger(a.i)&&a.i>=0&&a.i<8&&vHas('cafe',a.k)&&I[a.k].ty===SL[a.i]){const p=P.plan(x,d),j=p.indexOf(a.k);if(j>=0&&j!==a.i&&SL[j]===SL[a.i])p[j]=p[a.i];p[a.i]=a.k;x.wk[d]=Array.from({length:8},(_,i)=>p[i]||x.wk[d][i]||'')}
  if(a.t==='cauto'&&[0,1,2,3,4].includes(d)){let best=null,bs=-1;for(let q=0;q<60;q++){const w=Array.from({length:8},(_,i)=>{const l=open(SL[i]);return l.length?choose(l):''}),z=P.score({wk:x.wk.map((o,i)=>i===d?w:o)},d),s=z.bal*10+z.lk*6-(z.over?18:0)+z.cost/z.bud*6;if(s>bs){bs=s;best=w}}x.wk[d]=best}
  if(a.t==='cdes'&&typeof a.k==='string'&&/^[tb]\d+$/.test(a.k)){const L=a.k[0]==='t'?P.TR:P.BE,i=+a.k.slice(1),q=L[i];if(!q)return;if(i&&!x.got[a.k]){if(wRank('cafe')<q.r||!buy(q.c))return;x.got[a.k]=1;wGain('cafe',6)}x[a.k[0]==='t'?'tr':'bl']=i}},
 ven:{ev:P.EV,hurry:.0088,pace:{serve:3.4,stir:4.5,fill:7,clean:4},seats:()=>4+vup('queue'),gap:()=>S.vn.q>0?(wRank('cafe')<2?4.4:2.4)+Math.random()*1.6:.6,
 open(t,x){const d=DAYN(),z=P.score(x,d);t.d=d;t.w=z.p.map(k=>({k,n:maxN(),q:88,b:Math.random()*.2}));t.bal=z.bal;t.lk=z.g.map(i=>z.p.some(k=>I[k].f===P.G[i].f)?1:0);t.gl=z.g;t.gi=-1;t.q=0;t.bt=5;t.cl=10+vup('trays')*2;t.et=[];t.dt=[];t.sp=[];t.ff=0;t.fy=20;t.tr=0;t.pf=0;t.gs0=0;t.gn=0;if(z.over){const c=Math.min(S.coins,z.over*4);S.coins-=c;news('Over budget: '+c+' coins extra for groceries','warn')}else news('Lunch is within budget. 5% more money today','good');t.sv=z.over?0:1},
 ring(t,early){t.gi=(t.gi+1)%t.gl.length;t.gn=t.q=Math.min(26,(wRank('cafe')<2?5:7)+vup('door')+Math.floor(onAll('cafe').length*.7));t.gs0=t.sad;t.bt=62;t.next=.4;vSay('ring',840,190,early?'Early bell!':'');if(early)vJoy(8);news(P.G[t.gl[t.gi]].n+(t.lk[t.gi]?' came in. Their favourite is on the menu!':' came in'),'rush')},
 guest(t){if(t.q<=0)return null;t.q--;const r=wRank('cafe'),G=P.G[t.gl[t.gi]],l=Object.keys(P.GT).filter(k=>k!=='norm'&&P.GT[k][2]<=r),ty=l.length&&Math.random()<Math.min(.5,.2+r*.012)?choose(l):'norm',by={};t.w.forEach(w=>(by[I[w.k].ty]=by[I[w.k].ty]||[]).push(w.k));
  let n=Math.min(Object.keys(by).length,r<1?2+rnd(2):2+rnd(Math.min(4,2+Math.floor(r/6)))),ks=['m',...['s','v','d','p'].filter(k=>by[k]).sort(()=>Math.random()-.5)].slice(0,n).sort((a,b)=>'msvpd'.indexOf(a)-'msvpd'.indexOf(b));if(ty==='sweet')ks=[...ks.filter(k=>k!=='d').slice(0,2),'d','d'];
  const g=newGuest({ty,gr:t.gi});if(G.s==='big'&&ty==='norm')g.big=1;if(ty==='alg'){const a=[...new Set(t.w.flatMap(w=>I[w.k].al))];if(a.length)g.al=choose(a);else g.ty='norm'}if(ty==='boss')g.ar='norm';
  g.o=ks.map(k=>{let c=choose(by[k]);const f=by[k].find(q=>I[q].f===G.f);if(f&&Math.random()<.5)c=f;const ban=P.no(g,c);return{ty:k,k:ban?'':c,p:ty==='tiny'?1:ty==='hungry'?3:g.big&&Math.random()<.4?3:r<1?2:1+rnd(3),q:-1,g:''}});return g},
 live(dt,t){if(t.t<t.len-18){t.bt-=dt;if(t.bt<=0&&t.q<=0)this.ring(t)}
  for(const w of t.w)if(I[w.k].hot){w.b+=dt*(I[w.k].to==='l'?.017:.0115)/(1+vup('thick')*.09);if(w.b>=1){w.b=1;w.q=Math.max(20,w.q-dt*2.4)}}
  t.et=t.et.filter(e=>{e.t-=dt;if(e.t>0)return true;t.dt.push({i:e.i,s:e.s});if(Math.random()<.13&&t.sp.length<5)this.spill(t);return false});
  t.fy-=dt;if(!t.ff&&t.fy<=0&&t.et.length>=4&&wRank('cafe')>=1){t.fy=45+rnd(40);t.ff={n:8-vup('whistle'),t:15,sd:rnd(999)};news('Food fight in the hall!','warn')}
  if(t.ff){t.ff.t-=dt;for(const g of t.gs)g.pat-=dt*.004;if(t.ff.t<=0){t.ff=0;t.joy=Math.max(0,t.joy-15);for(let i=0;i<3;i++)this.spill(t);news('The food fight ended in a mess','warn')}}
  for(const s of t.sp){s.a+=dt;if(s.a>14){s.a=0;for(const g of t.gs)g.pat-=.05;t.joy=Math.max(0,t.joy-3)}}},
 spill(t){if(t.sp.length<6)t.sp.push({i:S.nid++,x:110+rnd(740),y:334+rnd(2)*168+rnd(16),s:1,a:0,c:choose(t.w).k})},
 put(g,i,w,q,t){const o=g.o[i],k=w.k;if(!o||w.n<=0||!fits(g,o,k))return false;if(P.no(g,k)){g.pat-=.22;vSay('oops',-1,g.id,g.ty==='alg'?'Careful, allergy!':'Not that, please!');return false}w.n--;o.g=k;o.q=Math.round(q*.62+w.q*.38);o.pq=q;g.pat=Math.min(1,g.pat+.07);vMade(k,o.q);vSay(o.q>=86?'good':o.q>=55?'ok':'bad',-1,g.id,'');return true},
 serve(g,t){if(!g||g.o.some(o=>o.q<0))return false;if(t.cl<1){vSay('oops',-1,g.id,'No clean trays!');return false}t.cl--;const x=vx();let v=0,qs=0;for(const o of g.o){let m=o.g?vVal('cafe',o.g):12*(1+wRank('cafe')*.03)*(1+vup('safe')*.06);if(o.g&&I[o.g].ty==='d')m*=1+vup('sweet')*.05;v+=m*(.3+o.q/125)*(.8+o.p*.1);qs+=o.q}const q=qs/g.o.length;
  v*=(1+vup('taste')*.04)*(1+t.bal*.04)*(1+t.sv*.05)*(1+(g.o.length-1)*.06)*(1+Object.keys(x.got).length*.004);if(t.lk[g.gr])v*=1.1;if(g.ty==='hungry')v*=1.25;if(g.ty==='boss')v*=q>=85?2:.8;g.q=q;g.paid=v*vParty();vMoney(g.paid,-1,g.id,g);t.tr++;tally('cafetray');if(q>=88){t.pf++;vJoy(5)}else vJoy(2);
  const used=[...t.et.map(e=>e.s),...t.dt.map(e=>e.s)],fr=[...Array(16).keys()].filter(s=>!used.includes(s));t.et.push({i:S.nid++,look:g.look,s:fr.length?choose(fr):rnd(16),t:12+rnd(9),k:g.o.map(o=>o.g).filter(Boolean)[0]||''});vLeave(g);
  if(t.q<=0&&!t.gs.some(q=>q.gr===g.gr)&&t.sad===t.gs0&&t.gn){t.gn=0;const i=t.gl[t.gi];x.grp[i]=(x.grp[i]||0)+1;tally('cafegroup');if(x.grp[i]===1){S.gems++;news('New friends: '+P.G[i].n+'! +1 spoon','stick')}else news(P.G[i].n+' are all full and happy','good');vJoy(12);vMoney(20*(1+wRank('cafe')*.1),480,200)}return true},
 act(a,who,t,x){const g=t.gs.find(g=>g.id===a.g),w=Number.isInteger(a.w)&&t.w[a.w],q=clamp(Math.round(+a.q||0),0,100);
  if(a.t==='cput'&&g&&w&&Number.isInteger(a.o))this.put(g,a.o,w,q,t);
  if(a.t==='csafe'&&g&&Number.isInteger(a.o)){const o=g.o[a.o];if(o&&o.q<0){if(!o.k){o.q=90;o.g='';g.pat=Math.min(1,g.pat+.07);vSay('good',-1,g.id,'Safe!')}else{g.pat-=.06;vSay('bad',-1,g.id,'I can eat normal food!')}}}
  if(a.t==='csrv')this.serve(g,t);
  if(a.t==='cstir'&&w){if(w.b>.75)vSay('good',-2,a.w,'Saved!');w.b=Math.max(0,w.b-.36)}
  if(a.t==='cfill'&&w&&w.n<maxN()*.6&&!t.mk[who]&&!Object.values(t.mk).some(m=>m.w===a.w)){const l=['cafe_tip'];if(wRank('cafe')>=1)l.unshift(I[w.k].to==='l'?'stir':I[w.k].hot?'cafe_salt':'cut');vJob(who,w.k,l,{w:a.w})}
  if(a.t==='cbell'&&t.q<=0&&t.bt>2&&!t.gs.length&&t.t<t.len-18)this.ring(t,1);
  if(a.t==='cmop'){const s=t.sp.find(s=>s.i===a.i);if(s){s.s-=.2*(1+vup('mop')*.2);if(s.s<=.02){t.sp=t.sp.filter(q=>q!==s);tally('cafemop');vJoy(3);vMoney(2+wRank('cafe')*.3,s.x,s.y);vSay('good',s.x,s.y,'Sparkling')}}}
  if(a.t==='cfood'&&t.ff){if(--t.ff.n<=0)this.calmed(t)}
  if(a.t==='ctray'){const n=t.dt.length;t.dt=t.dt.filter(d=>d.i!==a.i);if(t.dt.length<n){t.cl++;vSay('pick',0,0)}}},
 calmed(t){t.ff=0;tally('cafefight');vJoy(14);news('Peace! Everybody sits down again','good');vMoney(8*(1+wRank('cafe')*.08),480,250)},
 made(m,q,who,t){const w=t.w[m.w];if(!w)return;w.n=maxN();w.q=clamp(Math.round(q),30,100);w.b=0;vSay('make',-2,m.w,q>=88?'Fresh and perfect':'Fresh pan')},
 work(job,q,t){if(job==='serve'){for(const g of t.gs.slice().reverse()){if(g.o.every(o=>o.q>=0)){if(this.serve(g,t))return true;continue}const i=g.o.findIndex(o=>o.q<0),o=g.o[i];for(const w of t.w)if(w.n>0&&fits(g,o,w.k)&&!P.no(g,w.k))return this.put(g,i,w,q,t);if(!o.k){o.q=q;return true}}return false}
  if(job==='stir'){const w=t.w.filter(w=>w.b>.5).sort((a,b)=>b.b-a.b)[0];if(w){w.b=0;return true}return false}
  if(job==='fill'){const i=t.w.findIndex((w,i)=>w.n<=2&&!Object.values(t.mk).some(m=>m.w===i));if(i>=0){this.made({w:i},q,'',t);return true}return false}
  if(job==='clean'){if(t.ff){if(--t.ff.n<=0)this.calmed(t);return true}if(t.cl<5&&t.dt.length||t.dt.length&&!t.sp.length){t.dt.shift();t.cl++;return true}if(t.sp.length){t.sp.shift();return true}if(t.ev[0]){venueEvent(t.ev[0]);return true}}return false},
 sum:t=>t.tr+' trays, '+t.pf+' of them perfect'}})}
