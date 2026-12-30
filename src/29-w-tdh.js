// ---------- table d'hôte: the rules ----------
{const P=PL_tdh,I=P.items,CO=['b','s','m','d'],open=c=>vOpen('tdh').filter(k=>I[k].co===c),wv=k=>I[k].v*(1+vEd('tdh',k)*.1)*(I[k].co==='b'?1+wup('tdh','cellar2')*.04:1);
P.open=open;P.cost=k=>Math.max(1,Math.round(I[k].v*I[k].cf*(1-wup('tdh','garden2')*.03)));P.price=i=>Math.round(16*1.12**i);P.maxP=34;
P.menu=x=>{const r={};for(const c of CO){const l=open(c).sort((a,b)=>I[b].v-I[a].v);r[c]=l.includes(x.menu[c])?x.menu[c]:l[Math.min(l.length-1,Math.floor(l.length*.3))]}return r};
P.sum=x=>{const m=P.menu(x),l=CO.map(c=>m[c]),cost=l.reduce((s,k)=>s+P.cost(k),0),price=P.price(x.price),ks=l.map(k=>I[k].k);
 const t=[[I[m.s].wt<=I[m.m].wt,'Starts lighter than it goes on'],[I[m.s].wt+I[m.m].wt+I[m.d].wt<=7,'Nobody has to be rolled home'],[I[m.s].sv!==I[m.m].sv,'Starter and main are served differently'],[new Set(ks).size===4,'No flavour comes twice'],[!l.some(k=>x.last.includes(k)),'Nothing from last time']],flow=t.filter(q=>q[0]).length,worth=l.reduce((s,k)=>s+wv(k),0)*(1+flow*.04)*(1+wup('tdh','name')*.02);
 return{m,l,cost,price,worth,t,flow,ok:cost<price,mood:Math.round(clamp(62+(worth/price-1)*75,25,82))}};
P.best=x=>{const w=P.sum({...x,price:0}).worth;let i=0;while(i<P.maxP&&P.price(i+1)<=w*1.03)i++;return i};
const seatN=()=>5+vup('chairs'),WT=[0,.38,.62,.86],easy=u=>1+vup(u)*.06;
P.WT=WT;P.aq=(v,w,u)=>clamp(Math.round(100-Math.max(0,Math.abs(v-WT[w])-.045*easy(u))*290/easy(u)),0,100);P.zone=()=>{const h=.17*(1+vup('pace2')*.05);return[.62-h,.62+h]};
const at0=(t,s)=>t.gs.find(g=>g.seat===s),nb=(t,g)=>[at0(t,g.seat-1),at0(t,g.seat+1)].filter(Boolean),mood=(g,v)=>{g.m=clamp(g.m+(v>0?v*clamp((104-g.m)/52,.08,1):v),0,100)};
const kinds={l:['tdh_taste','stir'],c:['tdh_carve','glaze'],p:['catch','tdh_taste'],g:['cut','pick'],o:['tdh_cork']};
P.liked=(g,h,k)=>{const a=P.PP[g.pp],b=P.PP[h.pp];return(a.l.includes(k)?1:0)+(b.l.includes(k)?1:0)-(a.h===k?2:0)-(b.h===k?2:0)};
addPlace('tdh',{prod:I,base:12,tune:[.58,45],pay:.84,calm:'water6',party:'The whole table is singing',book:'Course dishes served',
 clean:(q,n,each)=>{const r={menu:{},price:n(q.price,P.maxP),last:[],met:{},got:{},ch:0};for(const c of CO){const k=q.menu&&typeof q.menu==='object'&&own(q.menu,c)?q.menu[c]:'';r.menu[c]=typeof k==='string'&&own(I,k)&&I[k].co===c?k:''}if(!Number.isFinite(q.price))r.price=8;if(Array.isArray(q.last))r.last=q.last.filter(k=>typeof k==='string'&&own(I,k)).slice(0,4);each(q.met,k=>/^\d+$/.test(k)&&+k<P.PP.length,(k,v)=>r.met[k]=n(v,99999));each(q.got,k=>/^\d+$/.test(k)&&+k<P.CH.length,k=>r.got[k]=1);const c=n(q.ch,P.CH.length-1);if(r.got[c])r.ch=c;return r},
 shop(a,buy){const x=W('tdh').x;if(a.t==='dmenu'&&vHas('tdh',a.k)){x.menu={...P.menu(x)};x.menu[I[a.k].co]=a.k}if(a.t==='dprice'&&Number.isInteger(a.i))x.price=clamp(a.i,0,P.maxP);
  if(a.t==='dauto'){let b=null,bs=-1e9;for(let q=0;q<90;q++){const m={};for(const c of CO){const l=open(c).sort((a,b)=>I[b].v-I[a].v);m[c]=l[rnd(Math.max(1,Math.ceil(l.length*.6)))]}const z=P.sum({...x,menu:m}),s=(z.worth-z.cost*.6)*(1+z.l.filter(k=>!x.made[k]).length*.07);if(s>bs){bs=s;b=m}}x.menu=b;x.price=P.best(x)}
  if(a.t==='dchalk'&&Number.isInteger(a.i)&&P.CH[a.i]){const q=P.CH[a.i];if(a.i&&!x.got[a.i]){if(wRank('tdh')<q.r||!buy(q.c))return;x.got[a.i]=1;wGain('tdh',6)}x.ch=a.i}},
 ven:{ev:P.EV,hurry:.0105,pace:{plate:5,sous:8,host:5,gong:3,calm:5},seats:()=>seatN(),gap:()=>1.3,
 open(t,x){let z=P.sum(x);while(!z.ok&&x.price<P.maxP){x.price++;z=P.sum(x)}if(x.price>P.best(x)+4&&!x.made[z.m.m])x.price=P.best(x);z=P.sum(x);t.M=z.m;t.price=z.price;t.cost=z.cost;t.m0=z.mood;t.flow=z.flow;t.ph='come';t.c=0;t.p=.3;t.need=this.size();t.bd=-1;t.cq=0;t.sv=0;t.e=0;t.pl=0;t.tk=[];t.tn=3;t.sit=0;t.fed=0;t.sang=0;t.cm=0},
 size:()=>Math.max(3,seatN()-rnd(wRank('tdh')<2?1:2)),dish:t=>t.M[CO[t.c]],
 guest(t){if(t.ph!=='come'||t.gs.length>=t.need)return null;const r=wRank('tdh'),used=t.gs.map(g=>g.pp),l=P.PP.map((p,i)=>i).filter(i=>P.PP[i].r<=r&&!used.includes(i)),s=[...Array(seatN()).keys()].filter(s=>!t.gs.some(g=>g.seat===s)),x=vx();let pp=choose(l);const nw=l.filter(i=>!x.met[i]);if(nw.length&&Math.random()<.35)pp=choose(nw);
  return newGuest({pp,look:pp,seat:s[0],m:clamp(t.m0+(t.bd>=0?(t.bd-55)/45*(6+vup('chalk2')*2):0)+rnd(9)-4,10,95),coat:1,s:0,w:1+rnd(3),qs:0,qn:0,ar:'norm'})},
 live(dt,t){const g0=t.gs;for(const g of g0){g.x=0;g.busy=!(t.ph==='call'&&t.p>P.zone()[1]||t.ph==='serve'&&!g.s||t.ph==='cook')||t.ph==='come';const N=nb(t,g);if(N.length&&t.ph!=='come'){const a=N.reduce((s,q)=>s+q.m,0)/N.length;g.m+=(a-g.m)*dt*.018}}
  if(t.ph==='come'&&g0.length>=t.need&&!g0.some(g=>g.coat)||t.ph==='come'&&g0.length&&(t.cm+=dt)>t.need*1.3+13){t.ph='call';t.p=.34;for(const g of g0)g.coat=0}
  if(t.ph!=='come'&&!g0.length)this.next(t);
  if(t.ph==='call'){t.p+=dt/11;if(t.p>1.15)for(const g of g0)mood(g,-dt*1.2)}
  if(t.ph==='serve'){t.sv+=dt;if(t.pl){const q=t.pl;if(!q.st){q.t-=dt;if(q.t<=0){const g=g0.slice().sort((a,b)=>a.seat-b.seat).find(g=>!g.s);if(g){this.give(g,clamp(t.cq+6-q.w,30,100),t);q.at=g.seat;q.w=0;q.t=wRank('tdh')<2?1.1:.8;if(g0.some(g=>!g.s)&&Math.random()<.55)q.st=1}}}else q.w=Math.min(50,q.w+dt*5)}
   if(g0.length&&g0.every(g=>g.s)){t.ph='eat';t.e=5.5;t.pl=0;if(t.sv<14+vup('warm3')*2){for(const g of g0)mood(g,4);vSay('good',480,250,'All plates hot!');vJoy(6)}}}
  if(t.ph==='eat'){t.e-=dt;if(t.e<=0){if(t.c>=3)this.bye(t);else{t.c++;t.ph='call';t.p=0;for(const g of g0){g.s=0;g.w=1+rnd(3)}}}}
  if(t.ph!=='come'&&g0.length>1){t.tn-=dt;if(t.tn<=0&&t.tk.length<(wRank('tdh')<2?1:2)){t.tn=5+rnd(5);const a=choose(g0),b=at0(t,a.seat+1);if(b&&!t.tk.some(q=>[q.a,q.b].some(z=>z===a.id||z===b.id))){const A=P.PP[a.pp],B=P.PP[b.pp],both=A.l.filter(k=>B.l.includes(k));if(both.length&&Math.random()<.75)this.talk(t,a,b,both[0]);else{const ok=[...A.l,...B.l].filter(k=>P.liked(a,b,k)>0),bad=Object.keys(P.TP).filter(k=>P.liked(a,b,k)<=0).sort(()=>Math.random()-.5),l=ok.length?[choose(ok),A.h===B.h?bad[1]:choose([A.h,B.h]),bad[0]]:bad.slice(0,3);t.tk.push({id:S.nid++,a:a.id,b:b.id,o:[...new Set(l)].sort(()=>Math.random()-.5),t:14})}}}}
  t.tk=t.tk.filter(q=>{if(!g0.some(g=>g.id===q.a)||!g0.some(g=>g.id===q.b))return false;q.t-=dt;if(q.t>0)return true;for(const g of g0)if(g.id===q.a||g.id===q.b)mood(g,-5);return false})},
 talk(t,a,b,k){const s=P.liked(a,b,k),f=1+vup('talk')*.1,v=s>=2?13:s===1?8:s===0?1:-7;mood(a,v>0?v*f:v);mood(b,v>0?v*f:v);for(const g of[...nb(t,a),...nb(t,b)])if(g!==a&&g!==b)mood(g,v>0?3*f:-2);vSay(v>=8?'love':v>0?'ok':'bad',-1,a.seat+.5,v>0?P.TP[k][0]+'!':'Oh dear.');if(v>=8){vJoy(3*(1+vup('song2')*.08));tally('tdhtalk')}return v},
 ring(t){if(t.ph!=='call')return false;const[a,b]=P.zone(),d=t.p<a?a-t.p:t.p>b?t.p-b:0,q=clamp(Math.round(100-d*210),20,100);t.ph='cook';for(const g of t.gs)mood(g,q>=98?5:(q-80)/5);if(q>=98){tally('tdhpace');vJoy(5)}vSay(q>=98?'good':q>60?'ok':'bad',480,240,q>=98?'Perfect moment!':t.p<a?'They were still chatting':'They were getting hungry');return true},
 serveOn(t,q){t.cq=clamp(Math.round(q),30,100);t.ph='serve';t.sv=0;const k=this.dish(t);if(I[k].sv==='p')t.pl={at:-1,st:0,t:.7,w:0};vSay('make',480,440,I[k].n)},
 give(g,q,t){if(t.ph!=='serve'||g.s)return false;const k=this.dish(t),v=Math.round(q*.6+t.cq*.4);g.s=1;g.qs+=v;g.qn++;mood(g,(v-62)/6);g.pat=Math.min(1,g.pat+.25);vMade(k,v);vSay(v>=86?'good':v>=55?'ok':'bad',-1,g.seat,'');vJoy(v>=86?1.6:.5);return true},
 bye(t){const x=vx(),n=t.gs.length,av=t.gs.reduce((s,g)=>s+g.m,0)/Math.max(1,n),sing=av>=94;for(const g of t.gs.slice()){const q=g.qs/Math.max(1,g.qn);g.q=q;let v=(t.price*(.4+g.m/115)*(.35+q/140)-t.cost*.35)*(1+vup('taste2')*.04)*(1+Object.keys(x.got).length*.004)*(1+t.flow*.02);if(sing)v*=1.15;g.paid=Math.max(4,v)*vParty();vMoney(g.paid,-1,g.seat,g);const m0=x.met[g.pp]||0;x.met[g.pp]=m0+1;if(!m0){S.gems++;news('New friend: '+P.PP[g.pp].n+'! +1 spoon','stick')}else if(m0===9){S.gems+=2;news(P.PP[g.pp].n+' is a regular now! +2 spoons','stick')}t.fed++;wGain('tdh',16+g.m*.14);vLeave(g)}
  if(n){tally('tdhsit');t.sit++;if(sing){t.sang++;tally('tdhjoy');news('The whole table sang on the way out! 15% more','stick');vJoy(14)}}this.next(t)},
 next(t){t.c=0;t.pl=0;t.tk=[];t.cm=0;t.need=this.size();t.mk={};if(t.t<t.len-52){t.ph='come';t.next=1}else{t.ph='bye';t.len=Math.min(t.len,t.t+1)}},
 act(a,who,t){const g=t.gs.find(g=>g.id===a.g),k=this.dish(t);
  if(a.t==='dchalk'&&t.bd<0&&!t.mk[who]&&!Object.values(t.mk).some(m=>m.bd))vJob(who,t.M.m,['tdh_chalk','tdh_chalk'],{bd:1});
  if(a.t==='dcoat'&&g&&g.coat){g.coat=0;mood(g,4+vup('coats'));vSay('pick',-1,g.seat,choose(['Thank you!','What a smell!','Lovely!','So cosy!']))}
  if(a.t==='dswap'&&g&&['come','call'].includes(t.ph)&&t.c===0){const h=t.gs.find(q=>q.id===a.h);if(h&&h!==g){const s=g.seat;g.seat=h.seat;h.seat=s;t.tk=[]}}
  if(a.t==='dring')this.ring(t);
  if(a.t==='dcook'&&t.ph==='cook'&&!t.mk[who]&&!Object.values(t.mk).some(m=>m.co))vJob(who,k,wRank('tdh')<1?kinds[I[k].sv].slice(0,1):kinds[I[k].sv],{co:1});
  if(a.t==='dgive'&&g&&I[k].sv!=='p')this.give(g,clamp(Math.round(+a.q||0),0,100),t);
  if(a.t==='dpush'&&t.pl&&t.pl.st){t.pl.st=0;t.pl.t=.55;vJoy(1);vSay('go',480,300)}
  if(a.t==='dtalk'){const q=t.tk.find(q=>q.id===a.i);if(q&&q.o.includes(a.k)){t.tk=t.tk.filter(z=>z!==q);const A=t.gs.find(g=>g.id===q.a),B=t.gs.find(g=>g.id===q.b);if(A&&B)this.talk(t,A,B,a.k)}}},
 made(m,q,who,t){if(m.bd){t.bd=q;for(const g of t.gs)mood(g,(q-55)/45*(6+vup('chalk2')*2));vSay(q>=86?'good':'ok',480,230,q>=86?'What a beautiful board!':'The board is written');return}if(m.co&&t.ph==='cook')this.serveOn(t,q)},
 work(job,q,t){if(job==='plate'){if(t.ph!=='serve')return false;if(t.pl){if(t.pl.st){t.pl.st=0;t.pl.t=.8;return true}return false}const g=t.gs.filter(g=>!g.s).pop();return g?this.give(g,q-6,t):false}
  if(job==='sous'){if(t.ph==='cook'&&!Object.values(t.mk).some(m=>m.co)){this.serveOn(t,q-6);return true}return false}
  if(job==='gong'){if(t.ph==='call'&&t.p>=P.zone()[1]+.02)return this.ring(t);return false}
  if(job==='host'){const g=t.gs.find(g=>g.coat);if(g){g.coat=0;mood(g,3);return true}const z=t.tk.find(z=>z.t<9);if(z){this.act({t:'dtalk',i:z.id,k:Math.random()*100<q?z.o.slice().sort((a,b)=>{const A=t.gs.find(g=>g.id===z.a),B=t.gs.find(g=>g.id===z.b);return A&&B?P.liked(A,B,b)-P.liked(A,B,a):0})[0]:choose(z.o)},'',t);return true}if(t.bd<0&&t.t>25){t.bd=55;return true}if(t.ev[0]){venueEvent(t.ev[0]);return true}}return false},
 sum:t=>t.fed+' guests at '+t.sit+(t.sit===1?' table':' tables')+(t.sang?', '+t.sang+' sang at the end':''),close(t,x){x.last=CO.map(c=>t.M[c])}}})}
