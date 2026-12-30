// ================= chili house: rules =================
{
const P=PL_chili,E=P.peps,int=Number.isInteger,num0=k=>/^\d{1,2}$/.test(k);
const seatsN=()=>3+vup('table'),jarN=()=>2+vup('jars'),spoons=()=>4+vup('stone'),plotN=()=>2+wup('chili','plot'),barN=()=>1+wup('chili','barrel'),coolS=()=>7+vup('milkb')*.6,grow=3;
const has=(x,i)=>{const n=parseInt(x.pp[i>>2]||'0',16);return!!(n>>(i%4)&1)},know=(x,i)=>i<P.WN?wRank('chili')>=E[i].rank:has(x,i);
const learn=(x,i)=>{const a=x.pp.padEnd(22,'0').split('');a[i>>2]=(parseInt(a[i>>2],16)|1<<i%4).toString(16);x.pp=a.join('')};
const wildOf=c=>{const l=E.filter(p=>!p.hy&&p.lv===c&&wRank('chili')>=p.rank);return l.length?l.reduce((a,p)=>p.b>a.b?p:a).i:-1};
// the pepper in basket c: the chosen one if there is any left, else a plain one from the market
const basket=(x,c)=>{const i=x.ba[c];return i!==undefined&&E[i]&&know(x,i)&&(!E[i].hy||(x.sk[i]||0)>0)?i:wildOf(c)};
const openC=(x,c)=>wRank('chili')>=P.LR[c]&&basket(x,c)>=0,topC=x=>[4,3,2,1,0].find(c=>openC(x,c))||0;
const fits=(h,L)=>h*.22<=L&&h*2.1>=L-8,canDo=(t,g)=>t.jr.some(j=>j.s===2&&fits(j.h,g.L));
const catFor=(x,L)=>{let b=0;for(let c=0;c<5;c++){const i=openC(x,c)?basket(x,c):-1;if(i>=0&&fits(E[i].h,L)){b=c;if(E[i].h>=L*.6)return c}}return b};
const val=(x,b)=>{const q=P.sauces[b[0]],age=S.day-b[1];return Math.round(q.v*(1+Math.min(age,q.d*2)*.14)*(b[2]/100)*(1+wup('chili','label1')*.08))};
Object.assign(P,{has,know,basket,openC,fits,canDo,catFor,plotN,barN,jarN,val,grow,coolS});
const limit=(ty,x)=>{const m=topC(x)*20+18,l=ty==='kid'?8+rnd(14):ty==='dare'?m*.8+rnd(m*.2):10+Math.random()*(m-10);return clamp(Math.round(l),8,96)};
const jar=(t,x,c,i,q)=>{const p=basket(x,c);t.jr[i]={s:2,p,h:E[p].h,b:E[p].b,q,n:spoons()};if(E[p].hy&&x.sk[p])if(--x.sk[p]<=0)delete x.sk[p];t.done++;tally('chilipaste');wGain('chili',4*q/100)};
const pays=(g,t,k)=>{g.paid=(g.sum||0)*k*vParty();const pay=vMoney(g.paid,undefined,0,g);vSay('pay',-1,g.seat,'+'+pay);vLeave(g)};
addPlace('chili',{prod:P.items,base:14,tune:[.62,200],pay:1.05,calm:'coolw',party:'Fire dance',book:'Fiery dishes made',
 clean:(q,n,each)=>{const r={pp:typeof q.pp==='string'&&/^[0-9a-f]{0,22}$/.test(q.pp)?q.pp:'',ba:{},sk:{},pl:[],br:[],wall:{}};each(q.ba,k=>/^[0-4]$/.test(k),(k,v)=>{const i=n(v,E.length-1);if(E[i].lv===+k)r.ba[k]=i});each(q.sk,k=>num0(k)&&+k<E.length,(k,v)=>{const c=n(v,99);if(c)r.sk[k]=c});each(q.wall,k=>num0(k)&&+k<P.chal.length,(k,v)=>r.wall[k]=n(v,100));
  if(Array.isArray(q.pl))for(const a of q.pl.slice(0,8))if(Array.isArray(a))r.pl.push([n(a[0],E.length-1),n(a[1],E.length-1),n(a[2],99999)]);if(Array.isArray(q.br))for(const a of q.br.slice(0,7))if(Array.isArray(a))r.br.push([n(a[0],P.sauces.length-1),n(a[1],99999),n(a[2],150)]);return r},
 shop(a,buy){const x=W('chili').x,r=wRank('chili');
  if(a.t==='cbask'&&int(a.k)&&E[a.k]&&know(x,a.k))x.ba[E[a.k].lv]=a.k;
  if(a.t==='cplant'&&int(a.a)&&int(a.b)&&E[a.a]&&E[a.b]&&know(x,a.a)&&know(x,a.b)&&x.pl.length<plotN()&&buy(P.seed(a.a,a.b)))x.pl.push([a.a,a.b,S.day]);
  if(a.t==='charv'&&int(a.i)&&x.pl[a.i]&&S.day-x.pl[a.i][2]>=grow){const[p,q]=x.pl.splice(a.i,1)[0],k=P.cross(p,q);learn(x,k);x.sk[k]=Math.min(99,(x.sk[k]||0)+4+wup('chili','compost'));tally('chilibreed');wGain('chili',4)}
  if(a.t==='csauce'&&int(a.k)&&P.sauces[a.k]&&r>=P.sauces[a.k].rank&&x.br.length<barN()&&buy(Math.round(P.sauces[a.k].v*.7)))x.br.push([a.k,S.day,100]);
  if(a.t==='cbott'&&int(a.i)&&x.br[a.i]&&S.day-x.br[a.i][1]>=1){const b=x.br.splice(a.i,1)[0];S.coins+=val(x,b);tally('chilisauce');wGain('chili',6)}},
 ven:{ev:P.ev,hurry:.0082,pace:{grind:11,cook:12,milk:2.5,cellar:20},seats:seatsN,gap:()=>(wRank('chili')<2?9.5:7+rnd(4))/(1+vup('sign')*.08)/(1+Math.min(.5,wRank('chili')*.012)),
  item:id=>/^p\d+$/.test(id)&&E[+id.slice(1)]?{n:E[+id.slice(1)].n+' paste',k:'chili',c:E[+id.slice(1)].c,v:0,rank:0,pi:+id.slice(1)}:/^b\d+$/.test(id)&&P.sauces[+id.slice(1)]?{n:P.sauces[+id.slice(1)].n,k:'chili',c:P.sauces[+id.slice(1)].c,v:0,rank:0}:/^c\d+$/.test(id)&&P.chal[+id.slice(1)]?{n:'Against '+P.chal[+id.slice(1)].n,k:'chili',c:'#e8402a',v:0,rank:0}:undefined,
  open(t,x){t.jr=Array.from({length:jarN()},()=>({s:0}));t.done=t.dn=t.sv=t.bn=0;t.mk2={};t.bt=x.br.map(()=>0);t.ch=null;t.cn=45+rnd(25);t.next=5;const c=0;if(basket(x,c)>=0)t.jr[0]={s:2,p:basket(x,c),h:E[basket(x,c)].h,b:E[basket(x,c)].b,q:75,n:3}},
  guest(t){const x=vx(),n=seatsN(),free=[...Array(n).keys()].filter(i=>!t.gs.some(g=>g.seat===i));if(!free.length)return null;const r=wRank('chili'),ks=Object.keys(P.gt).filter(k=>P.gt[k][2]<=r),ty=Math.random()<.55?'norm':choose(ks),L=limit(ty,x);return newGuest({seat:choose(free),ty,st:0,L,sy:ty==='brag'?Math.min(99,L*2):L,d:vPick('chili',.4)})},
  live(dt,t,x){for(const g of t.gs.slice())if(g.st===2&&(g.hot-=dt)<=0){t.bn++;vJoy(-8);vSay('oops',-1,g.seat,'FIRE BREATH!');for(const o of t.gs)if(o!==g&&!o.st)o.pat=Math.max(.05,o.pat-.08);g.q=40;pays(g,t,.4)}
   if(t.ch){if(!t.ch.by&&(t.ch.a-=dt)<=0)t.ch=null}else if((t.cn-=dt)<=0&&wRank('chili')>0&&t.t<t.len-15){t.cn=70+rnd(40);const l=P.chal.filter(c=>wRank('chili')>=c.rank),f=l.filter(c=>(x.wall[c.i]||0)<60);t.ch={i:choose(f.length?f:l).i,a:24}}},
  act(a,who,t,x){const m=t.mk[who];
   if(a.t==='cmilk'){t.mk2[who]=t.mk2[who]?0:1;return}
   if(a.t==='cgive'){const g=t.gs.find(g=>g.id===a.g);if(g&&g.st===2&&t.mk2[who]){t.mk2[who]=0;t.sv++;tally('chilimilk');vJoy(5);vSay('good',-1,g.seat,'Aaah. Thank you');pays(g,t,1.12)}return}
   if(m)return;
   if(a.t==='cpep'&&int(a.c)&&a.c>=0&&a.c<5&&openC(x,a.c)){let i=t.jr.findIndex(j=>!j.s);if(i<0)i=t.jr.findIndex(j=>j.s===2&&j.n<=1);if(i<0){vSay('ok',-5,a.c,'No empty jar');return}const p=basket(x,a.c);t.jr[i]={s:1,p,h:0,n:0};vJob(who,'p'+p,['chili_toast','chili_pound'],{ji:i,cc:a.c,slow:1-vup('pan')*.04})}
   if(a.t==='cdump'&&int(a.i)&&t.jr[a.i]&&t.jr[a.i].s===2)t.jr[a.i]={s:0};
   if(a.t==='cbarr'&&int(a.i)&&x.br[a.i]&&!t.bt[a.i]){t.bt[a.i]=1;vJob(who,'b'+x.br[a.i][0],['chili_burp'],{bi:a.i})}
   if(a.t==='cduel'&&t.ch&&!t.ch.by){t.ch.by=who;vJob(who,'c'+t.ch.i,['chili_duel'],{ci:t.ch.i,hard:P.chal[t.ch.i].rank})}
   if(a.t==='cdish'){const g=t.gs.find(g=>g.id===a.g);if(!g||g.st)return;if(!canDo(t,g)){vSay('ok',-1,g.seat,'Needs '+P.LV[catFor(x,g.L)].toLowerCase()+' paste');return}g.st=1;vJob(who,g.d,[P.FAM[P.items[g.d].f][2].split(' ')[g.id%2],'chili_heat'],{g:g.id,L:g.L,sy:g.sy,br:g.ty==='brag'?1:0,jl:t.jr.filter(j=>j.s===2).map(j=>[j.p,j.h])})}},
  use(t,L){const l=t.jr.filter(j=>j.s===2&&fits(j.h,L)).sort((a,b)=>Math.abs(a.h-L)-Math.abs(b.h-L)),j=l[0];if(!j)return{q:60,b:0};const o={q:j.q,b:j.b};if(--j.n<=0)t.jr[t.jr.indexOf(j)]={s:0};return o},
  made(m,q,who,t){const x=vx(),I=m.id[0],num=+m.id.slice(1);
   if(m.ji!==undefined){jar(t,x,m.cc,m.ji,q);return}
   if(m.bi!==undefined){const b=x.br[m.bi];if(b){b[2]=Math.min(150,b[2]+Math.round((q-45)/12));wGain('chili',3);vSay(q>70?'good':'ok',-6,m.bi,q>70?'Happier sauce':'')}return}
   if(m.ci!==undefined){const w=q>=60,old=x.wall[m.ci]||0;x.wall[m.ci]=Math.max(old,Math.round(q));t.ch=null;if(w){tally('chiliduel');vJoy(12);vMoney((18+wRank('chili')*3.4)*(q/80)*(1+vup('bravado')*.15)*(old<60?1.5:1),200,300);wGain('chili',12)}else vJoy(-3);vSay(w?'good':'bad',-7,0,w?'You won!':'Water, please');return}
   const g=t.gs.find(g=>g.id===m.g);if(!g)return;const d=P.items[m.id],j=this.use(t,g.L),hs=m.s[m.s.length-1],Q=Math.min(100,Math.round((q+vup('spoon'))*.7+j.q*.3));let v=(.3+Q/125)*(1+vup('recipe')*.04)*(1+j.b*.012)*(1+g.L/170)*P.gt[g.ty][3];if(g.ty==='crit4')v*=hs>=95?1.5:.5;
   vMade(m.id,Q);wGain('chili',10*Q/100);t.dn++;vJoy(Q>=88?6:2);g.sum=vVal('chili',m.id)*v;g.q=Q;vSay(Q>=88?'good':Q>=60?'ok':'bad',-1,g.seat,Q>=88?'Exactly my heat!':hs<50?'Too much!':'');
   if(hs<50||Math.random()<.2+g.L/300){g.st=2;g.hot=g.hm=coolS()*(hs<50?.8:1)}else pays(g,t,1)},
  drop(m,t){if(m.ji!==undefined&&t.jr[m.ji]&&t.jr[m.ji].s===1)t.jr[m.ji]={s:0};if(m.ci!==undefined)t.ch=null;const g=t.gs.find(g=>g.id===m.g);if(g&&g.st===1)g.st=0},
  work(job,q,t){const x=vx();if(job==='milk'){const g=t.gs.filter(g=>g.st===2).sort((a,b)=>a.hot-b.hot)[0];if(!g||g.hot>coolS()*.75)return false;t.sv++;pays(g,t,1);return true}
   if(job==='grind'){const g=t.gs.find(g=>!g.st&&!canDo(t,g)),i=t.jr.findIndex(j=>!j.s||j.s===2&&j.n<=1);if(!g||i<0)return false;const c=catFor(x,g.L);if(t.jr.some(j=>j.s===1))return false;jar(t,x,c,i,q-6);return true}
   if(job==='cellar'){const i=x.br.findIndex((b,i)=>!t.bt[i]);if(i<0){if(t.ev[0]){venueEvent(t.ev[0]);return true}return false}t.bt[i]=1;x.br[i][2]=Math.min(150,x.br[i][2]+2);return true}
   if(job==='cook'){const g=t.gs.find(g=>!g.st&&canDo(t,g));if(!g)return false;this.made({id:g.d,g:g.id,s:[q-8,q-8]},q-8,0,t);return true}return false},
  sum:t=>t.dn+' fiery dishes, '+t.sv+' guests saved with milk'}});
P.seed=(a,b)=>Math.round((60+Math.max(E[a].h,E[b].h)*5)*(1+wRank('chili')*.09)/10)*10;
}
