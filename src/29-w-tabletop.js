// ---------- tabletop: rules ----------
{const L=PL_tabletop,O=L.items,F=L.fam,TY=L.ty,X=()=>W('tabletop').x,FS=Object.keys(F),TS=Object.keys(TY);
L.tables=()=>3+wup('tabletop','tables');L.hands=()=>2+vup('hands');L.home=[480,506];
L.pos=i=>{const M=L.tables(),a=Math.ceil(M/2),b=M-a,top=i<a,n=top?a:b,j=top?i:i-a;return[480+(j-(n-1)/2)*Math.min(268,936/n),top?250:404]};
L.stand=i=>{const[x,y]=L.pos(i);return[x+46,y+48]};
L.lvl=(v,k)=>L.lv[k].filter(n=>(v||0)>=n).length;L.setBon=(x,f)=>1+L.lvl(x.bs[f],0)*.05;
L.open=()=>{const s=new Set(vOpen('tabletop').map(k=>O[k].f));return FS.filter(f=>s.has(f))};
L.lo=()=>.44-vup('heat')*.004;L.hi=()=>.62+vup('heat')*.008;L.burn=()=>.82+vup('heat')*.012;
const fix=x=>{const o=L.open(),n=3+wup('tabletop','tables');x.tb=x.tb.filter(f=>o.includes(f)).slice(0,n);for(let i=0;x.tb.length<n;i++){const r=o.filter(f=>!x.tb.includes(f));x.tb.push(r.length?r[r.length-1]:o[i%o.length])}};L.fix=fix;
const dish=g=>{const l=vOpen('tabletop').filter(k=>O[k].f===g.f&&!g.had.includes(k));return choose(l.length?l:vOpen('tabletop').filter(k=>O[k].f===g.f))};
L.need=g=>g.st==='cook'?(g.fl===0&&!g.se&&g.c>=.3?'flip':''):['want','demo','fire','help','plate'].includes(g.st)?g.st:'';
const begin=g=>{g.st='cook';g.c=0;g.fl=0;g.dq=88;g.se=Math.random()<g.sk?1:0;g.hp=Math.random()<.17?1:0;g.fr=Math.random()<TY[g.ty][4]*(1-vup('safe')*.09)?1:0};
const flipQ=c=>{const a=L.lo(),b=L.hi();return c>=a&&c<=b?100:clamp(100-(c<a?a-c:c-b)*330,20,96)};
const P=(t,who)=>t.pl[who]||(t.pl[who]={x:L.home[0],y:L.home[1],q:[],h:[],n:0,d:1});L.P=P;
const V9={ev:L.ev,hurry:.0098,pace:{run:6.5,flip:3.4,show:8,plate:4.5},seats:()=>L.tables(),gap:()=>(5+rnd(4))/(1+vup('door')*.08),
 open(t,x){fix(x);t.pl={};t.ds=0;t.pf=0;t.rs=0},
 guest(t){const s=[...Array(L.tables()).keys()].filter(i=>!t.gs.some(g=>g.seat===i));if(!s.length)return null;const x=X(),r=wRank('tabletop'),o=TS.filter(k=>TY[k][6]<=r),ty=t.next===1&&r<2?'first':Math.random()<.32?'norm':choose(o),seat=choose(s);
  const g=newGuest({look:rnd(200),seat,f:x.tb[seat]||x.tb[0],ty,z:2+rnd(2),n:Math.min(3+vup('course'),(r<2?1:2)+rnd(r<8?1:2)+(ty==='hungry'?1:0)),i:0,had:[],st:TY[ty][3]?'demo':'want',sk:Math.min(.95,TY[ty][2]+vup('team')*.03),c:0,fl:0,v:0,qs:0,et:0,dq:88});g.k=dish(g);return g},
 say:(g,s,txt)=>vSay(s,-1,g.seat,txt||''),
 live(dt,t,x){for(const who in t.pl){const p=t.pl[who],sp=(265+Math.min(60,wRank('tabletop')*2))*(1+vup('shoes')*.08);if(t.mk[who]||!p.q.length)continue;const q=p.q[0],to=q[0]==='go'?(()=>{const g=t.gs.find(g=>g.id===q[1]);return g?L.stand(g.seat):null})():L.home;if(!to){p.q.shift();continue}
   const dx=to[0]-p.x,dy=to[1]-p.y,d=Math.hypot(dx,dy),m=sp*dt;if(Math.abs(dx)>4)p.d=dx<0?-1:1;if(d>m){p.x+=dx/d*m;p.y+=dy/d*m;continue}p.x=to[0];p.y=to[1];p.q.shift();this.arrive(q,p,who,t)}
  for(const g of t.gs.slice()){g.busy=g.st==='cook'||g.st==='eat';if(g.st==='fire')g.pat-=dt*.014;if(g.st==='cook'){g.c+=dt/F[g.f][5]*(1+vup('prep')*.04);if(g.se&&!g.fl&&g.c>=.52){g.fl=1;g.dq=72+rnd(24);this.say(g,'ok')}
     if(g.fr&&g.c>.2&&!g.fl){g.fr=0;g.st='fire';news('A small fire! Run!','bad')}else if(!g.fl&&g.c>L.burn()){g.st='plate';g.dq=0;this.say(g,'bad','Burnt!')}else if(g.fl&&g.hp&&g.c>.72){g.hp=0;g.st='help'}else if(g.c>=1)this.ready(g,t)}
   else if(g.st==='eat'&&(g.et-=dt)<=0){if(g.i>=g.n)this.pay(g,t);else{g.st='want';g.k=dish(g)}}}},
 late(g){const t=S.vn;if(g.i>0){g.qs-=20;this.pay(g,t)}else vLeave(g,1)},
 ready(g,t){const x=X(),q=clamp(Math.round(g.dq),10,100);g.v+=vVal('tabletop',g.k)*(.35+q/125)*(1+vup('price')*.04)*L.setBon(x,g.f);g.qs+=q;g.i++;g.had.push(g.k);g.st='eat';g.et=2.8;g.pat=Math.min(1,g.pat+.35);t.ds++;vMade(g.k,q);this.badge(x,'bs',g.f,0);vJoy(q>=88?4:q>=55?2:0);this.say(g,q>=88?'good':q>=55?'ok':'bad')},
 badge(x,w,k,i){const a=L.lvl(x[w][k],i);x[w][k]=Math.min(1e6,(x[w][k]||0)+1);const b=L.lvl(x[w][k],i);if(b>a){S.gems+=b;tally('ttbadge');wGain('tabletop',8*b);news(['Bronze','Silver','Gold'][b-1]+' badge: '+(i?TY[k][0]:F[k][0])+'! +'+b+(b>1?' spoons':' spoon'),'stick')}},
 pay(g,t){g.q=clamp(Math.round(g.qs/g.i*.85+g.pat*15),0,100);const v=vMoney(g.v*(.7+g.q/200)*TY[g.ty][5]*(1+(g.q>=80?vup('tip')*.03:0))*vParty(),undefined,0,g);this.badge(X(),'bt',g.ty,1);this.say(g,'pay','+'+v);vLeave(g)},
 flip(g,q,t){if(L.need(g)!=='flip')return false;const a=flipQ(g.c);g.fl=1;g.dq=clamp(a*q/100,10,100);if(a>=100&&q>=95){t.pf++;tally('ttflip');vJoy(3);this.say(g,'gold','Perfect flip!')}else this.say(g,a>=70?'good':'ok',a>=70?'Nice flip':g.c<L.lo()?'A little early':'A little late');return true},
 bring(g,t){if(!g||g.st!=='want')return false;begin(g);g.pat=Math.min(1,g.pat+.15);wGain('tabletop',1);return true},
 fresh(g){if(!g||g.st!=='plate')return false;g.st='cook';g.c=.12;g.fl=0;g.se=0;g.hp=0;g.dq=80;g.pat=Math.min(1,g.pat+.25);this.say(g,'ok','Fresh start');return true},
 arrive(q,p,who,t){if(q[0]!=='go'){if(p.h.length>=L.hands())p.h.shift();if(q[0]==='pick'){const g=t.gs.find(g=>g.id===q[1]);if(g&&g.st==='want'&&!p.h.some(h=>h[0]===g.id))p.h.push([g.id,g.k])}else p.h.push([0,'plate']);return}
  const g=t.gs.find(g=>g.id===q[1]),n=g&&L.need(g);if(!n)return;if(n==='want'){const i=p.h.findIndex(h=>h[0]===g.id&&h[1]===g.k);if(i>=0){p.h.splice(i,1);this.bring(g,t)}}
  if(n==='plate'){const i=p.h.findIndex(h=>h[1]==='plate');if(i>=0){p.h.splice(i,1);this.fresh(g)}}if(n==='flip')this.flip(g,100,t);if(['demo','fire','help'].includes(n)&&!Object.values(t.mk).some(m=>m.g===g.id))vJob(who,g.k,[n==='demo'?F[g.f][2]:n==='fire'?'tt_lid':F[g.f][6]],{g:g.id,w:n})},
 act(a,who,t){const p=P(t,who),g=t.gs.find(g=>g.id===a.g),far=(k,id)=>p.q.some(q=>q[0]===k&&q[1]===id);p.h=p.h.filter(h=>!h[0]||t.gs.some(g=>g.id===h[0]&&g.st==='want'));if(p.q.length>7)return;
  if(a.t==='tclear'){p.q=[];p.h=[]}if(a.t==='tplate')p.q.push(['plate',0]);if(a.t==='tpick'&&g&&g.st==='want'&&!far('pick',g.id))p.q.push(['pick',g.id]);
  if(a.t==='tgo'&&g){const n=L.need(g);if(n==='flip'){p.q=p.q.filter(q=>q[1]!==g.id);p.q.unshift(['go',g.id])}else if(!far('go',g.id)){if(n==='want'&&!p.h.some(h=>h[0]===g.id)&&!far('pick',g.id))p.q.push(['pick',g.id]);if(n==='plate'&&!p.h.some(h=>h[1]==='plate')&&!far('plate',0))p.q.push(['plate',0]);p.q.push(['go',g.id])}}},
 fixed(g,w,q,t){if(w==='demo'&&g.st==='demo'){g.st='want';g.sk=clamp(g.sk+q/100*(.35+vup('teach')*.06)+(g.ty==='kids'?.2:0),0,.97);g.qs+=0;g.v+=vVal('tabletop',g.k)*.2*q/100;g.pat=Math.min(1,g.pat+.35);tally('ttteach');vJoy(3);this.say(g,q>=70?'good':'ok',q>=70?'Now I get it!':'I think I get it');return true}
  if(w==='fire'&&g.st==='fire'){g.st='cook';g.c=Math.min(g.c,.22);g.dq-=5;g.pat=Math.min(1,g.pat+.25);tally('ttfire');t.rs++;vJoy(4);this.say(g,'good','Fire is out!');return true}
  if(w==='help'&&g.st==='help'){g.st='cook';g.dq=clamp(g.dq*.55+q*.5,10,100);g.v+=vVal('tabletop',g.k)*.12*q/100;t.rs++;vJoy(3);this.say(g,q>=60?'good':'ok',q>=60?'Dinner saved!':'Sort of saved');return true}return false},
 made(m,q,who,t){const g=t.gs.find(g=>g.id===m.g);if(g)this.fixed(g,m.w,Math.min(100,q+vup('spat')),t)},
 work(job,q,t){const l=t.gs.filter(g=>!Object.values(t.pl).some(p=>p.q.some(o=>o[1]===g.id))&&!Object.values(t.mk).some(m=>m.g===g.id)).sort((a,b)=>a.pat-b.pat),f=n=>l.find(g=>L.need(g)===n);
  if(job==='run'){const g=f('want');return!!g&&this.bring(g,t)}if(job==='flip'){const g=l.find(g=>L.need(g)==='flip'&&g.c>L.hi()-.04);return!!g&&this.flip(g,Math.min(94,q),t)}if(job==='show'){const g=f('demo')||f('help');return!!g&&this.fixed(g,g.st,q-10,t)}
  if(job==='plate'){const g=f('fire');if(g)return this.fixed(g,'fire',q,t);if(t.ev[0]){venueEvent(t.ev[0]);return true}return this.fresh(f('plate'))}return false},
 sum:t=>t.ds+' dishes, '+t.pf+' perfect flips, '+t.rs+' dinners saved'};
addPlace('tabletop',{prod:O,base:26,tune:[.42,170],pay:.3,calm:'tea2',party:'Everybody cooks',book:'Table dishes cooked',
 clean(q,n,each){const r={tb:[],bs:{},bt:{}};if(Array.isArray(q.tb))r.tb=q.tb.filter(k=>typeof k==='string'&&own(F,k)).slice(0,8);each(q.bs,k=>own(F,k),(k,v)=>{if(n(v,1e6))r.bs[k]=n(v,1e6)});each(q.bt,k=>own(TY,k),(k,v)=>{if(n(v,1e6))r.bt[k]=n(v,1e6)});return r},
 shop(a){const x=X();if(a.t==='tset'&&Number.isInteger(a.i)&&a.i>=0&&a.i<L.tables()&&typeof a.k==='string'&&L.open().includes(a.k)){fix(x);x.tb[a.i]=a.k}},
 ven:V9});
}
