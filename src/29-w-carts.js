// ---------- street food rules: run, cook, call, haggle, pull the awnings ----------
{
const D=PL_carts,IT=D.items,T0=D.T,M=D.models;
D.cap=()=>3+wup('carts','carts2');D.un=()=>T0.filter(k=>D.type[k][1]<=wRank('carts'));
D.list=x=>{const u=D.un(),l=x.op.filter(k=>u.includes(k)).slice(0,D.cap());for(const k of u.slice().reverse())if(l.length<D.cap()&&!l.includes(k))l.push(k);return l};
D.model=(x,k)=>M[x.cm[k]||0];D.mul=x=>1+Object.keys(x.md).length*.003;
D.heart=n=>n>=30?3:n>=12?2:n>=4?1:0;
const say=(k,i,t)=>vSay(k,-2,i,t),pk=(c,p)=>{const m=M[c.m];return m.p===p?m.v||1:0},per=(t,c)=>4+vup('batch')+pk(c,'n'),mx0=()=>8+vup('shelf3')*2;
const dish=(x,k,not)=>{if(x.di[k]&&!not)return x.di[k];const l=vOpen('carts').filter(i=>IT[i].f===k&&i!==not),n=l.filter(i=>!x.made[i]);return n.length&&Math.random()<.7?choose(n):choose(l.sort((a,b)=>IT[b].v-IT[a].v).slice(0,4))||x.di[k]||k+0};
addPlace('carts',{prod:IT,base:27,tune:[.55,760],pay:.38,calm:'stools3',party:'Street party',book:'Street foods made',
 clean:(q,n,each)=>{const r={op:[],di:{},md:{},cm:{},rg:{}};if(Array.isArray(q.op))for(const k of q.op.slice(0,10))if(T0.includes(k)&&!r.op.includes(k))r.op.push(k);if(!r.op.length)r.op=T0.slice(0,3);each(q.di,k=>T0.includes(k),(k,v)=>{if(own(IT,v)&&IT[v].f===k)r.di[k]=v});each(q.md,k=>/^\d{1,2}$/.test(k)&&+k>0&&+k<M.length,k=>r.md[k]=1);each(q.cm,k=>T0.includes(k),(k,v)=>{if(r.md[v])r.cm[k]=+v});each(q.rg,k=>/^\d{1,2}$/.test(k)&&+k<D.regs.length,(k,v)=>{if(n(v,9999))r.rg[k]=n(v,9999)});return r},
 shop(a,buy){const x=W('carts').x,r=wRank('carts'),i=a.i,k=a.k;if(a.t==='kopen'&&D.un().includes(k)){const l=D.list(x);if(!l.includes(k))x.op=[...l.slice(l.length<D.cap()?0:1),k]}
  if(a.t==='kdish'&&T0.includes(k)){if(!i)delete x.di[k];else if(own(IT,i)&&IT[i].f===k&&IT[i].rank<=r)x.di[k]=i}
  if(a.t==='kbuy'&&Number.isInteger(i)&&i>0&&i<M.length&&!x.md[i]&&r>=M[i].rank&&buy(M[i].price)){x.md[i]=1;wGain('carts',10);if(T0.includes(k))x.cm[k]=i}
  if(a.t==='kmodel'&&T0.includes(k)&&Number.isInteger(i)){if(i===0)delete x.cm[k];else if(x.md[i])x.cm[k]=i}},
 ven:{ev:{busker:['A fiddler starts to play','Clap along',14],catq:['The street cat is hungry','Feed the cat',12],tour2:['A lost tour group','Show them the way',22],bulb:['A lantern went out','Light it again',10],kidlost:['A child lost a balloon','Catch the string',13],film:['A film crew needs a snack','Send them one',20],coin2:['A coin in the gutter','Pick it up',11],moon2:['A firework show begins','Shout ooh',16]},
  hurry:.0082,pace:{cook:9,sell:7,call:6,awn:4},seats:()=>6+vup('queue2'),
  gap(){const t=S.vn;return Math.max(1.5,(6.6+rnd(3))/(.6+t.ex/80)/(.8+t.ct.length*.08)/(t.rn.on?.8:1)/(1+vup('buzz')*.06))},
  open(t,x){t.ct=D.list(x).map(k=>({k,id:dish(x,k),m:x.cm[k]||0,n:0,q:90,aw:0,au:x.di[k]?0:1}));t.to={host:0,guest:t.ct.length-1};t.ps={host:.4,guest:t.ct.length-1};t.wn={};t.g2=0;t.ex=45;t.cc=0;t.ri=0;t.rn={on:0,w:0,t:0,nx:45+rnd(30)};t.meals=0;t.hag=0;t.sp=0;for(const c of t.ct)c.n=2},
  guest(t,x){const l=t.ct.map((c,i)=>i).filter(i=>t.gs.filter(g=>g.ct===i).length<3);if(!l.length)return null;const w=l.map(i=>1+pk(t.ct[i],'b')/50),r0=wRank('carts');let z=Math.random()*w.reduce((a,b)=>a+b,0),j=0;while(j<l.length-1&&(z-=w[j])>0)j++;let i=l[j],rg=-1;if(Math.random()<.22+vup('regs2')*.02){const q=D.regs.filter(g=>g.rank<=r0&&!t.gs.some(h=>h.rg===g.i)&&l.some(i=>t.ct[i].k===g.l));if(q.length){const c=choose(q);rg=c.i;i=l.find(i=>t.ct[i].k===c.l)}}
   const hg=rg<0&&r0>=1&&Math.random()<.24?1:0;return newGuest({x:-2,y:i,ct:i,id2:t.ct[i].id,rg,hg,hv:'',wk:1.4,...(rg>=0?{ar:'norm'}:{})})},
  live(dt,t,x){const wet=t.rn.on,sp=(1.25+Math.min(.8,wRank('carts')*.012))*(1+vup('shoes')*.07);t.cc=Math.max(0,t.cc-dt);t.ex=clamp(t.ex-dt*1.05,5,100);
   for(const w of['host','guest']){const d=t.to[w]-t.ps[w];if(d)t.ps[w]=Math.abs(d)<sp*dt?t.to[w]:t.ps[w]+Math.sign(d)*sp*dt;const a=t.wn[w];if(a&&t.ps[w]===t.to[w]&&!t.mk[w]){delete t.wn[w];this.arrive(w,a,t,x)}}
   if(t.sp<2&&t.t>t.len*(t.sp+1)/3){t.sp++;for(const c of t.ct)if(c.au){const o=c.id;c.id=dish(x,c.k,o);if(c.id!==o)for(const g of t.gs)if(t.ct[g.ct]===c)g.id2=c.id}news('New hour, new menu! Some carts cook something new','good')}
   if(wRank('carts')>=2&&t.t<t.len){t.ri+=dt*(1.5-t.ex*.013)*(1-vup('smile')*.09);t.ri=Math.max(0,t.ri);if(t.ri>=100){t.ri=45;const g=t.gs.filter(g=>!g.hv).sort((a,b)=>a.pat-b.pat)[0];if(g){vLeave(g,1);news('The rival cart stole a guest. Call louder!','warn')}}}
   const r=t.rn;if(r.w>0){r.w-=dt;if(r.w<=0){r.w=0;r.on=1;r.t=20;const n=t.ct.filter(c=>c.aw>=1).length;if(n===t.ct.length)vJoy(8)}}else if(r.on){r.t-=dt;if(r.t<=0){r.on=0;r.nx=60+rnd(40);for(const c of t.ct)c.aw=0;news('The rain is over. The street smells wonderful','good')}}else{r.nx-=dt;if(r.nx<=0&&t.t<t.len-35){r.w=8;r.nx=99;news('Rain is coming! Pull the awnings out','warn')}}
   for(const c of t.ct)if(pk(c,'r'))c.aw=1;
   for(const g of t.gs.slice()){if(g.wk>0)g.wk-=dt;const c=t.ct[g.ct],h=pk(c,'h');g.busy=!!g.hv||g.wk>0;if(!g.busy){if(h)g.pat=Math.min(1,g.pat+dt*.008*h/100);if(wet&&c.aw<1)g.pat-=dt*.014}}
   if(wet)for(const c of t.ct)if(c.aw<1)c.q=Math.max(35,c.q-dt*1.6)},
  arrive(w,a,t,x){this.reach(w,a,t,x);const m=t.mk[w];if(m&&m.rdy){delete m.rdy;delete t.mk[w];vFinish(m,w,t,1)}},
  reach(w,a,t,x){const c=t.ct[a.i];if(!c)return;if(a.c){if(c.n+1>mx0())return;vJob(w,c.id,['carts_'+c.k],{ct:a.i,lv:wRank('carts')<=1?1:0});return}const g=t.gs.find(g=>g.id===a.g);if(!g||g.hv||g.ct!==a.i)return;if(c.n<1){say('bad',a.i,'Nothing ready yet');return}if(g.hg){g.hv=w;c.n--;vJob(w,c.id,['carts_hag'],{g:g.id,ct:a.i,l:Math.round((1.02+Math.random()*.4+vup('tongue')*.03)*100)/100,cq:c.q})}else{c.n--;this.sell(g,c.q,1,t,x)}},
  sell(g,q,f,t,x){const c=t.ct[g.ct],R=g.rg>=0?D.regs[g.rg]:null;g.q=Math.round(q);let m=(.35+q/130)*(q>=92?1.1+vup('tools')*.02:1)*(1+vup('price7')*.04)*(1+pk(c,'m')/100)*D.mul(x)*f*vParty();if(R){const n=x.rg[g.rg]=(x.rg[g.rg]||0)+1,h=D.heart(n);m*=1.1+vup('regs2')*.03+h*.08;if([4,12,30].includes(n)){S.gems+=h+1;news(R.n+': '+(h<3?R.s[h]:'You are family now')+' +'+(h+1)+' spoons','stick')}say('love',g.ct)}g.paid=vVal('carts',c.id)*m;g.hv='';vMoney(g.paid,-2,g.ct,g);vMade(c.id,g.q);wGain('carts',5);t.meals++;t.ex=Math.min(100,t.ex+2);vJoy(q>=88?7:3);say(q>=88?'good':'ok',g.ct,'');vLeave(g)},
  act(a,who,t,x){const i=Number.isInteger(a.i)&&a.i>=0&&a.i<t.ct.length?a.i:-1;if(who==='guest')t.g2=1;
   if(a.t==='kgo'&&!t.mk[who]){if(a.g!==undefined){const g=t.gs.find(g=>g.id===a.g);if(!g||g.hv)return;t.to[who]=g.ct;t.wn[who]={i:g.ct,g:g.id}}else if(i>=0){t.to[who]=i;if(a.c)t.wn[who]={i,c:1};else delete t.wn[who]}}
   if(a.t==='kcall'&&t.cc<=0){t.cc=.45;const v=clamp(+a.v||0,0,100);if(v>=55){t.ex=Math.min(100,t.ex+(1.4+v*.028)*(1+vup('drum2')*.08));t.ri=Math.max(0,t.ri-2.5);if(v>=85){tally('beats');vJoy(1)}}else t.ex=Math.max(5,t.ex-1.5)}
   if(a.t==='kawn'&&i>=0&&(t.rn.w>0||t.rn.on)){const c=t.ct[i],v=clamp(+a.v||0,0,.5)*(1+vup('awn2')*.09);if(c.aw<1){c.aw=Math.min(1,c.aw+v);if(c.aw>=1){vSay('good',-2,i,'Dry!');if(t.rn.w>0)tally('awnings');vJoy(2)}}}},
  made(m,q,who,t,x){const c=t.ct[m.ct];if(!c)return;if(m.js[0]==='carts_hag'){const g=t.gs.find(g=>g.id===m.g);if(!g)return;const f=q<=10?.6:(m.l||1)*(.55+q*.0045);if(q>=85){tally('haggles');t.hag++}this.sell(g,m.cq,f,t,x||vx());return}const v=clamp(q+pk(c,'q'),5,100),n=Math.max(1,Math.round(per(t,c)*(q<30?.4:q<55?.7:1)));c.q=c.n>0?Math.round((c.q*c.n+v*n)/(c.n+n)):v;c.n=Math.min(mx0(),c.n+n);vSay(v>=90?'good':v>=60?'ok':'bad',-2,m.ct,'+'+n+(n===1?' portion':' portions'))},
  drop(m,t){if(m.js&&m.js[0]==='carts_hag'){const g=t.gs.find(g=>g.id===m.g);if(g)g.hv='';if(t.ct[m.ct])t.ct[m.ct].n++}},
  work(job,q,t){const x=vx();if(job==='cook'){const l=t.ct.filter(c=>c.n<2);if(!l.length)return false;const c=choose(l),n=Math.ceil(per(t,c)/2);c.q=c.n?Math.round((c.q*c.n+q*n)/(c.n+n)):q;c.n+=n;return true}
   if(job==='sell'){const g=t.gs.find(g=>!g.hv&&!(g.wk>0)&&t.ct[g.ct].n>0);if(!g)return false;const c=t.ct[g.ct];c.n--;this.sell(g,c.q-6,1,t,x);return true}
   if(job==='call'){if(t.ex<55){t.ex+=6;return true}return false}if(job==='awn'){const c=(t.rn.w>0||t.rn.on)&&t.ct.find(c=>c.aw<1);if(c){c.aw=1;return true}}return false},
  close(t,x){if(t.sad===0&&t.n>10){S.gems+=1;news('Not one guest lost. The street gives you a spoon','stick')}},
  sum:t=>t.meals+' snacks sold, '+t.hag+(t.hag===1?' good haggle':' good haggles')}});
}
