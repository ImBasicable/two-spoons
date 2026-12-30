// ---------- cooking show rules ----------
{const P=PL_show,D=P.items,J=P.judges,R=P.rivals,TR=P.trophies,w='show',SK=['p','w','sw','c','z','s','h','hg','f','m','o'];
const okI=(n,l)=>k=>/^\d{1,2}$/.test(k)&&+k<l.length;
const lookT=()=>2.6+vup('look')*.25,fanSeats=()=>4+vup('stands');
Object.assign(P,{lookT,bestStreak:0,
 match:(t,id)=>{const r=t.r,p=D[id];return(r.bk.includes(p.k)?1:0)+(r.bk.includes(p.k2)?1:0)},
 liking:(t,id)=>t.r.ju.map(j=>J[j].l===D[id].f?1:J[j].h===D[id].f?-1:0),
 plates:(t,who)=>t.team?[...((t.r.sc.host||{}).pl||[]),...((t.r.sc.guest||{}).pl||[])]:((t.r.sc[who]||{}).pl||[]),
 // what one judge gives for the best four plates
 judge:(t,pl,i,ex=0)=>{const q=pl.slice().sort((a,b)=>b.q-a.q).slice(0,4);if(!q.length)return 1;const j=J[t.r.ju[i]],s=q.reduce((a,c)=>a+c.q/100*(5.3-j.s*.25)+c.m*(.55+vup('basket')*.03)+(j.l===D[c.k].f?1.5:j.h===D[c.k].f?-1.4:0),0)/q.length+q.length*.42+(t.r.md[i]-1)*.55+ex;return Math.round(clamp(s,1,10)*2)/2},
 stat:x=>({...x.st,b:Object.keys(x.riv).length})});
const add=(x,k,v=1)=>{x.st[k]=Math.min(1e7,(x.st[k]||0)+v)};
addPlace(w,{prod:D,base:12,tune:[.54,75],pay:.74,calm:'warm7',party:'Standing ovation',book:'Show dishes plated',
 clean:(q,n,each)=>{const r={st:{},jd:{},riv:{},tr:{},tm:q.tm?1:0,run:n(q.run,9999)};each(q.st,k=>SK.includes(k),(k,v)=>r.st[k]=n(v,1e7));each(q.jd,okI(0,J),(k,v)=>{if(n(v,1e6))r.jd[k]=n(v,1e6)});each(q.riv,okI(0,R),(k,v)=>{if(n(v,1e6))r.riv[k]=n(v,1e6)});each(q.tr,okI(0,TR),k=>r.tr[k]=1);return r},
 ven:{ev:{wig:['A wig fell into the soup','Fish it out',14],mic:['The microphone squeaks','Tap it',12],cable:['Somebody tripped over a cable','Tape it down',14],spons:['The sponsor wants more sparkle','Throw glitter',22],baby:['A baby in row two cries','Pull a face',13],light2:['A spotlight wanders off','Point it back',14],fan9:['A fan climbed on stage','High five',18],owl:['The studio owl is awake','Whisper hoo',16]},
  hurry:.0085,pace:{sous:5,fan:7,cam:.6,prop:5},seats:()=>S.vn.over?0:fanSeats(),gap:()=>4.2+rnd(3),
  open(t,x){t.team=x.tm;t.two=0;t.r=null;t.nr=0;t.cam=null;t.camT=6;t.lk=0;t.spin=0;t.sm=0;t.sb={};t.sbT=20;t.gold={};t.wins=0;t.pc=0;t.lr=0;this.round(t,x)},
  // a new round: basket, judges, rival and dishes that fit the basket
  round(t,x){const op=vOpen(w),r=wRank(w),pickN=(l,n)=>{const q=l.slice(),o=[];while(o.length<n&&q.length)o.push(q.splice(rnd(q.length),1)[0]);return o};
   const a=vPick(w),bk=[...new Set([D[a].k,D[a].k2])];const b=D[choose(op)];for(const k of[b.k,b.k2])if(!bk.includes(k)&&bk.length<4)bk.push(k);let g=0;while(bk.length<4&&g++<40){const k=choose(FLAVS);if(!bk.includes(k))bk.push(k)}
   const ju=pickN(J.map((_,i)=>i).filter(i=>J[i].rank<=r),3),fresh=R.map((_,i)=>i).filter(i=>R[i].rank<=r),nb=fresh.filter(i=>!x.riv[i]);
   t.r={n:++t.nr,ph:'basket',tm:r<2?7:5,bk,ju,md:ju.map(()=>Math.random()<.34+vup('mood')*.05?2:Math.random()<.6?1:0),op:[],rv:nb.length&&Math.random()<.6?choose(nb):choose(fresh),rs:0,rp:0,rt:8,sc:{host:{pl:[],ex:0}},len:42+vup('clock')*2};if(t.two)t.r.sc.guest={pl:[],ex:0};t.sbT=(r<1?999:14+rnd(16));this.fill(t)},
  fill(t){const n=4+vup('pantry'),op=vOpen(w).filter(k=>!t.r.op.includes(k)),nw=k=>vx().made[k]?0:1.6;const good=op.filter(k=>P.match(t,k)).sort((a,b)=>P.match(t,b)+nw(b)-P.match(t,a)-nw(a)||D[b].v-D[a].v);while(t.r.op.length<n&&op.length){const have=t.r.op.filter(k=>P.match(t,k)).length;let k=have<Math.ceil(n/2)&&good.length?good.shift():t.r.op.some(k=>P.liking(t,k).includes(1))?choose(op):op.find(k=>P.liking(t,k).includes(1))||choose(op);const i=op.indexOf(k);if(i<0)continue;op.splice(i,1);t.r.op.push(k)}},
  guest(t){const free=[...Array(fanSeats()).keys()].filter(i=>!t.gs.some(g=>g.seat===i));if(!free.length||t.over)return null;const q=Math.random();return newGuest({seat:choose(free),ty:q<.5?'bite':q<.72?'sign':q<.88?'wave':'snap'})},
  live(dt,t,x){const r=t.r;
   if(!r){if(!t.over){if(t.t<t.len-32)this.round(t,x);else{t.over=1;t.ot=10;t.len=Math.min(t.len,t.t)}}else{t.ot-=dt;if(t.ot<=0)for(const g of t.gs.slice())vLeave(g)}return}
   r.tm-=dt;
   if(t.cam){t.cam.t-=dt;if(t.cam.t<=0){t.cam=null;vJoy(-2);vSay('ok',-3,1,'Missed the camera')}}else if(r.ph==='cook'){t.camT-=dt;if(t.camT<=0){t.camT=6+rnd(6);t.cam={i:rnd(3),t:lookT()}}}
   if(r.ph==='basket'&&r.tm<=0){r.ph='cook';r.tm=r.len;news('Cook! '+r.len+' seconds','rush')}
   else if(r.ph==='cook'){const c=R[r.rv];r.rt-=dt;if(r.rt<=0){r.rt=12-c.sk*3+Math.random()*3;r.rp++}
    t.sbT-=dt;if(t.sbT<=0){t.sbT=18+rnd(16);if(Math.random()>vup('guard')*.09)for(const k of Object.keys(r.sc))if(!t.sb[k]){t.sb[k]={k:Math.random()<.6?c.sb:choose(Object.keys(P.sab)),n:4,s:rnd(999)};vSay('bad',-2,k==='guest'?1:0,'Sabotage!')}}
    if(r.tm<=0){r.ph='taste';r.tm=6;t.cam=null;t.sb={};for(const k in t.mk)if(!t.mk[k].fan)delete t.mk[k];news('Time is up! Hands off!','rush')}}
   else if(r.ph==='taste'&&r.tm<=0&&(!Object.values(t.mk).some(m=>m.carry)||r.tm<-5))this.score(t,x);
   else if(r.ph==='judge'&&r.tm<=0){r.ph='prize';r.tm=3.4;this.prize(t,x)}
   else if(r.ph==='prize'&&r.tm<=0)t.r=null;if(t.full>0&&!t.fo){t.fo=1;add(x,'o')}if(!t.full)t.fo=0},
  score(t,x){const r=t.r,c=R[r.rv],ap=t.joy>60||t.full>0?.4:0;r.res={};const who=t.team||!r.sc.guest?['host']:['host','guest'];for(const k of who){const pl=P.plates(t,k),ex=ap+(r.sc[k].ex||0)+(t.team&&r.sc.guest?r.sc.guest.ex||0:0);r.res[k]=r.ju.map((_,i)=>P.judge(t,pl,i,ex))}
   if(who.length<2)r.res.rival=r.ju.map((j,i)=>Math.round(clamp(5.1+Math.min(wRank(w),50)*.05+c.sk*1.6+Math.random()*1.4+(J[j].l===c.f?.9:J[j].h===c.f?-1:0)+(r.md[i]-1)*.4-(r.tr||0)*1.3,1,9.5)*2)/2);
   for(const k of who)r.res[k].forEach((v,i)=>{if(v>=9)x.jd[r.ju[i]]=(x.jd[r.ju[i]]||0)+1;if(v>=10)add(x,'z')});r.ph='judge';r.tm=5.4},
  prize(t,x){const r=t.r,sum=k=>r.res[k]?r.res[k].reduce((a,b)=>a+b,0):0,H1=sum('host'),G1=sum('guest'),V1=sum('rival'),duo=!!r.res.guest;let pay;const n=P.plates({...t,team:1},'host');const val=n.slice(0,8).reduce((s,q)=>s+vVal(w,q.k)*(.3+q.q/125),0);
   if(duo){r.win=H1===G1?'both':H1>G1?'host':'guest';pay=1.25;add(x,'w');t.wins++;tally('showwins')}else{r.win=H1>=V1?'host':'rival';pay=r.win==='host'?1.5:.7;if(r.win==='host'){add(x,'w');x.run++;add(x,'sw',Math.max(0,x.run-(x.st.sw||0)));t.wins++;tally('showwins');if(!x.riv[r.rv])news('You beat '+R[r.rv].n+' for the first time!','stick');x.riv[r.rv]=(x.riv[r.rv]||0)+1}else x.run=0}
   const m=vMoney(val*pay*(.5+Math.max(H1,G1)/36)*(1+vup('price7')*.04)*vParty());r.pay=m;vSay('gold',480,430,'+'+m);wGain(w,24+Math.max(H1,G1)*1.4+(pay>1?22:0));vJoy(pay>1?22:4);this.trophies(x)},
  trophies(x){const s=P.stat(x);TR.forEach((q,i)=>{if(!x.tr[i]&&(s[q.k]||0)>=q.v){x.tr[i]=1;S.gems+=2;news('Trophy: '+q.n+'! +2 spoons','stick');wGain(w,15)}})},
  fanOk(g,q,t,x){const v={bite:1.15,sign:1,wave:.8,snap:1.1}[g.ty];g.q=q;g.paid=(7+wRank(w)*.9)*v*(.35+q/110)*(1+vup('ticket7')*.04)*(1+vup('price7')*.04)*vParty()*2.6;const m=vMoney(g.paid,undefined,0,g);vSay('pay',-1,g.seat,'+'+m);vJoy((q>=85?6:3)*(1+vup('cheer')*.07));add(x,'f');tally('showfans');wGain(w,3+q*.03);vLeave(g)},
  act(a,who,t,x){const r=t.r;if(who==='guest'&&!t.two){t.two=1;if(r&&['basket','cook'].includes(r.ph))r.sc.guest={pl:[],ex:0};news('A second chef walks on stage!','rush')}
   if(a.t==='steam'&&t.two&&(!r||['basket','cook'].includes(r.ph))){t.team=t.team?0:1;x.tm=t.team}
   if(a.t==='sfan'&&!t.mk[who]){const g=t.gs.find(g=>g.id===a.g);if(!g||g.busy||g.ty==='bite'&&t.sm<1)return;if(g.ty==='bite')t.sm--;g.busy=1;vJob(who,g.ty==='bite'&&t.ls?t.ls:vOpen(w)[0],[{bite:'show_toss',sign:'trace',wave:'show_wave',snap:'show_pose'}[g.ty]],{fan:g.id})}
   if(a.t==='swheel'&&t.spin>0&&!t.mk[who]){t.spin--;vJob(who,vOpen(w)[0],['show_wheel'],{wh:1,wd:vup('wheel2')})}
   if(!r||!r.sc[who])return;
   if(a.t==='vs'&&r.ph==='cook'&&!t.mk[who]&&r.op.includes(a.id)){const js=P.fams[D[a.id].f][2].split(' ');vJob(who,a.id,wRank(w)<1?js.slice(0,2):js,{ma:P.match(t,a.id)});r.op=r.op.filter(k=>k!==a.id);this.fill(t);if(!r.op.length)r.op.push(a.id)}
   if(a.t==='scam'&&t.cam){if(a.i===t.cam.i){t.cam=null;add(x,'c');tally('lookcam');t.lk++;vJoy(7*(1+vup('cheer')*.07));vMoney((3+wRank(w)*.35)*vParty());vSay('good',-3,a.i,'Smile!');for(const g of t.gs)g.pat=Math.min(1,g.pat+.04);if(t.lk%2===0&&t.spin<3){t.spin++;news('The lucky wheel is yours to spin!','good')}}else{vJoy(-2);vSay('bad',-3,a.i|0,'Wrong camera')}}
   if(a.t==='sfix'&&t.sb[who]){const s=t.sb[who];s.n--;if(s.n<=0){delete t.sb[who];add(x,'s');vJoy(4);vSay('good',-2,who==='guest'?1:0,'Saved!');wGain(w,4)}}
   if(a.t==='scarry'&&r.ph==='taste'&&!r.sc[who].ca&&!t.mk[who]&&P.plates(t,who).length){r.sc[who].ca=1;const l=P.plates(t,who);vJob(who,l[l.length-1].k,['balance'],{carry:1})}
   if(a.t==='sgo'&&r.ph==='basket')r.tm=Math.min(r.tm,.05)},
  drop(m,t){if(m.fan){const g=t.gs.find(g=>g.id===m.fan);if(g)g.busy=0}},
  made(m,q,who,t){const x=vx(),r=t.r;
   if(m.fan){const g=t.gs.find(g=>g.id===m.fan);if(g)this.fanOk(g,q,t,x);return}
   if(m.wh){add(x,'h');tally('wheelspin');const i=q>=96?0:clamp(Math.round((100-q)/8),1,5);if(!i)add(x,'hg');const go=[()=>{},()=>{if(r&&r.ph==='cook')r.tm+=10;else t.sm+=3},()=>t.gold[who]=2,()=>{if(r)r.md=r.md.map(()=>2)},()=>{if(r)r.tr=(r.tr||0)+1},()=>vJoy(24)];if(i)go[i]();else go.forEach(f=>f());vSay('gold',480,260,P.wheel[i][0]);wGain(w,4);return}
   if(m.carry){if(r&&r.sc[who])r.sc[who].ex=(q-45)/90;vSay(q>=80?'good':'ok',480,250,q>=80?'What an entrance!':'Mostly on the plate');return}
   if(!r||r.ph!=='cook'||!r.sc[who])return;let v=q+vup('style7')*.8;if(t.sb[who])v-=22;if(t.gold[who]>0){t.gold[who]--;v+=14}v=Math.round(clamp(v,5,100));r.sc[who].pl.push({k:m.id,q:v,m:P.match(t,m.id)});if(r.sc[who].pl.length>9)r.sc[who].pl.shift();t.ls=m.id;t.sm=Math.min(12,t.sm+2+vup('sample'));t.pc++;add(x,'p');if(P.match(t,m.id)>1)add(x,'m');vMade(m.id,v,1);vMoney(vVal(w,m.id)*(.3+v/125)*.55*(1+vup('price7')*.04)*vParty());vJoy((v>=88?7:3)*(1+vup('cheer')*.07));vSay('make',-2,who==='guest'?1:0,D[m.id].n)},
  work(job,q,t){const x=vx(),r=t.r;
   if(job==='sous'){const k=Object.keys(t.sb)[0];if(k&&Math.random()<.3){delete t.sb[k];return true}if(r&&r.ph==='cook'&&r.tm<9&&!r.sc.host.pl.length){this.made({id:r.op[0]},q*.55,'host',t);return true}return false}
   if(job==='fan'){const g=t.gs.find(g=>g.ty==='bite'&&!g.busy&&g.pat<.6);if(g&&t.sm>0){t.sm--;this.fanOk(g,q*.75,t,x);return true}return false}
   if(job==='cam'){if(t.cam&&t.cam.t<.5&&Math.random()<.25){t.cam=null;vJoy(2);return true}return false}
   if(job==='prop'&&t.ev[0]){venueEvent(t.ev[0]);return true}return false},
  onEv(){},sum:t=>t.pc+' dishes plated, '+t.wins+' of '+t.nr+' rounds won',close(t,x){this.trophies(x)}}});
}
