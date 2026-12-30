// ---------- airplane rules. t.tx is where the trolley stands, 0 = galley, 1 = the last row ----------
{
const D=PL_plane,IT=D.items,WK=Object.keys(D.wish),N0=D.routes.length;
D.col=s=>.19+(s>>1)*.148;D.ovenN=()=>2+vup('ovens');D.cap=()=>2+vup('rack');D.shake=t=>!!(t.tb&&t.tb.w<=0);D.near=(t,g)=>Math.abs(t.tx-D.col(g.seat))<.075;
D.route=x=>D.routes[x.rt]||D.routes[0];D.partMul=x=>1+Object.keys(x.pa).length*.002;D.heat=h=>Math.round(clamp(h<1?100-(1-h)*190:h<=1.35?100:100-(h-1.35)*110,15,100));
const say=(k,g,t)=>vSay(k,-2,g.seat+1,t),pool=()=>{const r=D.route(vx()).r,l=vOpen('plane'),a=l.filter(k=>IT[k].f===r);return a.length&&Math.random()<.78?a:l.filter(k=>IT[k].f==='classic')},
 pick=()=>{const l=pool().sort((a,b)=>IT[b].v-IT[a].v);return Math.random()<.6?l[rnd(Math.ceil(l.length*.45))]:choose(l)},
 four=(n,v)=>Array.from({length:n},(_,i)=>i).filter(i=>i!==v).sort(()=>Math.random()-.5).slice(0,3).concat(v).sort(()=>Math.random()-.5);
addPlace('plane',{prod:IT,base:30,tune:[.55,600],pay:.55,calm:'towel',party:'Clear skies',book:'Airplane meals made',
 clean:(q,n,each)=>{const r={rt:n(q.rt,N0-1),st:{},pa:{},pt:[0,14,26,42]};each(q.st,k=>/^\d{1,2}$/.test(k)&&+k<N0,(k,v)=>{if(n(v,9999))r.st[k]=n(v,9999)});each(q.pa,k=>/^\d{1,2}$/.test(k)&&own(D.parts,k)&&D.parts[k].p>0,k=>r.pa[k]=1);if(Array.isArray(q.pt))r.pt=r.pt.map((d,i)=>{const v=n(q.pt[i],D.parts.length-1),p=D.parts[v];return p.t==='bstf'[i]&&(!p.p||r.pa[v])?v:d});return r},
 shop(a,buy){const x=W('plane').x,i=a.i;if(!Number.isInteger(i)||i<0)return;if(a.t==='proute'&&i<N0&&wRank('plane')>=D.routes[i].k)x.rt=i;
  if(a.t==='ppart'&&i<D.parts.length){const p=D.parts[i];if(p.p&&!x.pa[i]){if(wRank('plane')<p.rank||!buy(p.p))return;x.pa[i]=1;wGain('plane',8)}x.pt['bstf'.indexOf(p.t)]=i}},
 ven:{ev:{kick:['Somebody kicks the seat','Trade seats',12],teddy:['A teddy fell under row three','Rescue it',14],joke:['The captain tells a joke','Laugh loudly',10],locker2:['A locker popped open','Push it shut',11],baby:['The baby wants a song','Hum softly',13],sock:['Lost: one sock','Check the trolley',9],view:['A whale on the left side!','Lift the blinds',18],bday:['A birthday in row five','Sing over the speaker',22]},
  hurry:.0095,pace:{oven:3.2,carry:9,tidy:4.5,call:4},seats:()=>4+vup('seats4'),gap:()=>(4.6+rnd(4))/(1+vup('wind2')*.06),
  item:id=>typeof id==='string'&&id.startsWith('c:')&&own(D.wish,id.slice(2))?{n:D.wish[id.slice(2)][0],k:'star',c:'#8ac8f8',v:0,rank:0}:id==='land'?{n:'Landing with the captain',k:'star',c:'#8ac8f8',v:0,rank:0}:undefined,
  open(t,x){if(wRank('plane')<D.route(x).k)x.rt=0;t.ov=Array(6).fill(null);t.sh=[];t.tr=[];t.tx=0;t.to=-1;t.tt=0;t.sp=0;t.br=0;t.tb=null;t.nt=38+rnd(14);t.meals=0;t.saved=0;t.ld=0},
  guest(t){const r=wRank('plane'),M=4+vup('seats4'),free=[...Array(M).keys()].filter(i=>!t.gs.some(g=>g.seat===i));if(!free.length)return null;const ks=Object.keys(D.kind).filter(k=>D.kind[k][2]<=r&&k!=='norm'),ty=!ks.length||Math.random()<.55?'norm':choose(ks),seat=choose(free),g=newGuest({seat,x:-2,y:seat+1,ty,id2:pick(),sd:rnd(ty==='kid'?3:Math.min(9,5+(r>>2))),cu:rnd(Math.min(6,3+(r>>1))),st:0,sl:0,sv:0,e:0,c:'',ct:0,z:0,wk:0,n:ty==='twin'?2:1});if(ty==='sleep'){g.z=26+rnd(16);g.busy=1}if(ty==='wing')g.ar='crit';return g},
  live(dt,t,x){const R=D.route(x),r=wRank('plane');t.tt-=dt;const sh=D.shake(t);t.sp=0;
   if(t.tt>0&&!t.br){const d=t.to-t.tx,v=clamp(Math.abs(d)*3.2,.12,1);t.sp=Math.abs(d)<.004?0:v;t.tx=clamp(t.tx+Math.sign(d)*Math.min(Math.abs(d),v*dt*(.42+vup('wheels3')*.034)),0,1)}
   if(t.tx<.07)while(t.sh.length&&t.tr.length<D.cap())t.tr.push(t.sh.shift());
   for(const o of t.ov)if(o)o.h=Math.min(2.6,o.h+dt/(IT[o.id].s==='s'?6.4:5.4));
   if(t.tb){if(t.tb.w>0)t.tb.w-=dt;else{t.tb.t-=dt;if(!t.br&&t.tt<=0){t.tx=clamp(t.tx+Math.sin(t.t*1.9)*dt*.3,0,1);for(const m of t.tr)m.q=Math.max(25,m.q-dt*5)}}if(t.tb.t<=0){t.tb=null;t.br=0;vJoy(6)}}
   else{t.nt-=dt*(1+R.m*.3);if(t.nt<=0&&t.t<t.len-16){t.nt=44+rnd(20);t.tb={w:4,t:(r<2?4.5:6.5+R.m)*(1-vup('pilot')*.07)};news('Seat belts on! Hold the trolley, steady the trays','warn')}}
   for(const g of t.gs){if(g.z>0){g.z-=dt;if(t.sp>.5&&Math.abs(t.tx-D.col(g.seat))<.1)g.wk+=dt*2.1*t.sp*(1-vup('quiet')*.09);if(g.wk>=1){g.z=0;g.pat=.6;say('bad',g,'Who? What?')}else if(g.z<=0){g.nap=1;tally('naps');say('love',g);g.pat=1}}
    if(g.st===2){g.e-=dt;if(sh){if(!g.sv)g.sv=Math.random()<.5?-1:1;if(Math.random()<dt*.35)g.sv=-g.sv;g.sl+=g.sv*dt*(.3+R.m*.05)*(1-vup('grip')*.06);if(Math.abs(g.sl)>=1){g.sl=0;g.e=0;g.q=Math.max(20,g.q-35);g.pat=Math.max(.2,g.pat-.25);t.sk=0;say('bad',g,'Splat!')}}else g.sl*=1-dt;if(g.e<=0){g.st=3;g.wt=0}}
    else if(g.st===3){g.wt+=dt;if(g.wt>13)this.collect(g,t,.85)}
    if(g.ty==='fear'&&sh&&!g.st)g.pat-=dt*.02;
    if(g.c){g.ct-=dt;if(g.ct<=0){g.c='';g.pat=Math.max(.12,g.pat-.18);say('bad',g,'Never mind…')}}else if(r>=1&&!g.z&&g.st<3&&!g.hv&&Math.random()<dt*.011){g.c=choose(WK);g.ct=16}
    g.busy=g.z>0||g.st>0||!!g.hv}
   if(!t.ld&&t.t>t.len-20){t.ld=1;news('Landing soon. Collect trays and help the captain!','rush')}},
  put(g,t){const i=t.ov.findIndex((o,i)=>!o&&i<D.ovenN());if(!g||g.st||g.z>0||g.ck||i<0)return false;g.ck=1;t.ov[i]={i:S.nid++,id:g.id2,g:g.id,h:0};return true},
  take(i,t,q){const o=t.ov[i];if(!o)return false;const h=q||D.heat(o.h);t.ov[i]=null;const g=t.gs.find(g=>g.id===o.g);if(h<45&&g&&!g.st){g.ck=0;vSay('bin',-3,i,o.h<1?'Still frozen!':'Too dry!');return true}t.sh.push({i:o.i,id:o.id,g:o.g,q:h});if(t.sh.length>7){const l=t.sh.shift(),q=t.gs.find(g=>g.id===l.g);if(q&&!q.st)q.ck=0}vSay(h>=95?'good':'ok',-3,i,h>=95?'Just right':'');return true},
  // a meal for this passenger: their own first, else one that nobody owns any more
  find(g,t,l){const i=l.findIndex(m=>m.g===g.id);return i>=0?i:l.findIndex(m=>m.id===g.id2&&!t.gs.some(q=>q.id===m.g&&!q.st))},
  feed(g,q,m,t){g.hv='';g.st=2;g.q=Math.round(q*.6+m.q*.4);g.sum=(g.sum||0)+vVal('plane',g.id2)*(.35+g.q/130)*(q>=95?1.1+vup('sweet')*.02:1);g.e=g.ty==='chat'?12:7;g.sl=0;g.pat=Math.min(1,g.pat+.25);t.meals++;tally('plates');vMade(g.id2,g.q);vJoy(g.q>=88?9:4);say(g.q>=88?'good':'ok',g,g.q>=95?'Lovely tray!':'')},
  collect(g,t,f=1){if(g.st!==3)return false;if(--g.n>0){g.st=0;g.ck=0;g.id2=pick();g.pat=Math.min(1,g.pat+.4);say('ok',g,'Another one!');return true}g.paid=g.sum*f*(1+vup('menu2')*.04)*D.partMul(vx())*(g.nap?1.3:1)*({kid:1.15,fear:1.5,chat:1.35}[g.ty]||1)*vParty();vMoney(g.paid,-2,g.seat+1,g);vLeave(g);wGain('plane',7);return true},
  steady(g,t){if(!g||g.st!==2||!D.shake(t)||Math.abs(g.sl)<.12)return false;if(Math.abs(g.sl)>.35){t.saved++;tally('steady');vJoy(2);say('ok',g,'')}g.sl=0;g.sv=-g.sv;return true},
  act(a,who,t,x){const g=t.gs.find(g=>g.id===a.g),m=t.mk[who];if(a.t==='poven')this.put(g,t);else if(a.t==='pout'&&Number.isInteger(a.i)&&a.i>=0&&a.i<6)this.take(a.i,t);
   else if(a.t==='ppush'){if(Number.isFinite(a.x)){t.to=clamp(a.x,0,1);t.tt=.35}}else if(a.t==='pbrake')t.br=t.br?0:1;else if(a.t==='pstead')this.steady(g,t);else if(a.t==='pcol'&&g)this.collect(g,t);
   else if(m)return;
   else if(a.t==='pcall'&&g&&g.c){const i=WK.indexOf(g.c);g.ct+=20;vJob(who,'c:'+g.c,['plane_call'],{g:g.id,c:g.c,o:four(WK.length,i).map(i=>WK[i])})}
   else if(a.t==='pland'&&t.ld===1){t.ld=2;vJob(who,'land',['plane_land'],{})}
   else if(a.t==='pserve'&&g&&!g.st&&!(g.z>0)&&!g.hv&&D.near(t,g)){const i=this.find(g,t,t.tr);if(i<0)return;const M=t.tr.splice(i,1)[0];g.hv=who;vJob(who,g.id2,['plane_tray','plane_pour'],{g:g.id,m:M,sd:g.sd,cu:g.cu,o:four(9,g.sd),c:four(6,g.cu),hi:wRank('plane')<=2?1:0,ez:Math.max(0,4-wRank('plane'))+vup('jug')*.7})}},
  made(m,q,who,t){if(m.id==='land'){t.ld=3;const v=vMoney(vVal('plane',pick())*(1+q/50)*(1+vup('landing')*.2),480,240);if(q>=75)tally('softland');vSay(q>=75?'gold':'ok',480,280,(q>=75?'Smooth as butter! +':'We are down! +')+v);return}
   const g=t.gs.find(g=>g.id===m.g);if(!g)return;if(m.c&&typeof m.c==='string'){g.c='';if(q>60){g.pat=Math.min(1,g.pat+.3);const v=vMoney(vVal('plane',g.id2)*.14*(1+vup('panel')*.12));tally('calls');vJoy(5);say('love',g);say('pay',g,'+'+v)}else{g.pat=Math.max(.1,g.pat-.1);say('bad',g,'Not that…')}return}this.feed(g,q,m.m,t)},
  drop(m,t){const g=t.gs.find(g=>g.id===m.g);if(m.id==='land'){t.ld=1;return}if(g&&m.m){g.hv='';t.tr.push(m.m)}},
  work(job,q,t){if(job==='oven'){const i=t.ov.findIndex(o=>o&&o.h>=1);if(i>=0)return this.take(i,t,Math.min(94,q));return t.gs.some(g=>this.put(g,t))}
   if(job==='carry'){for(const l of[t.sh,t.tr])for(const g of t.gs)if(!g.st&&!(g.z>0)&&!g.hv){const i=this.find(g,t,l);if(i>=0){this.feed(g,q-8,l.splice(i,1)[0],t);return true}}return false}
   if(job==='tidy')return t.gs.some(g=>g.st===3&&g.wt>2&&this.collect(g,t,.95));
   if(job==='call'){if(D.shake(t)&&t.gs.some(g=>Math.abs(g.sl)>.5&&this.steady(g,t)))return true;const g=t.gs.find(g=>g.c&&g.ct<11);if(g){g.c='';g.pat=Math.min(1,g.pat+.2);say('love',g);return true}}return false},
  close(t,x){const i=x.rt,n=x.st[i]=(x.st[i]||0)+1,R=D.routes[i];if(n===1){S.gems+=2;news('New stamp: '+R.b+'! +2 spoons','stick')}else if(n===5||n===20){S.gems+=n/5+1;news((n===5?'Silver':'Golden')+' stamp: '+R.b,'stick')}},
  sum:t=>t.meals+' trays served, '+t.saved+' saved from sliding'}});
}
