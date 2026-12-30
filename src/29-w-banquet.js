// ---------- banquet hall rules ----------
{const P=PL_banquet,C=P.con,TI=P.tiers,w='banquet',okD=k=>own(P.items,k),okC=k=>/^\d{1,2}$/.test(k)&&+k<C.length;
const deskN=()=>2+wup(w,'desk'),tabMax=()=>3+vup('tables');
// a sensible menu: first courses, mains, then something sweet
const menuFor=(n,like)=>{const l=vOpen(w),out=[];for(let i=0;i<n;i++){const ct=i===n-1&&n>1?2:i<Math.max(1,Math.floor((n-1)/2))?0:1;let q=l.filter(k=>P.items[k].ct===ct&&!out.includes(k)).sort((a,b)=>P.items[b].v-P.items[a].v);const lk=q.filter(k=>P.items[k].f===like);if(lk.length&&Math.random()<.7)q=lk;if(!q.length)q=l.filter(k=>!out.includes(k));const nw=q.filter(k=>!W(w).x.made[k]);if(nw.length&&Math.random()<.5)q=nw;out.push(q[rnd(Math.max(1,Math.ceil(q.length*.6)))])}return out};
Object.assign(P,{deskN,menuFor,
 cookT:k=>7+(k.length*3+P.items[k].i)%4,ready:p=>p.T,win:()=>3.5*(1+vup('watch')*.08),marks:[.3,.65],
 want:p=>{const i=P.marks.findIndex((m,j)=>!p.s[j]&&p.t/p.T>=m);return i<0||p.t>=p.T?-1:i},
 walk:s=>[2.4,3.1,3.8,4.5,2.9,3.5,4.2,5][s]/(1+vup('shoes')*.08),
 half:i=>Math.max(.42,1-i*.065),topX:ck=>ck.length?ck[ck.length-1].x:0,
 // which tier gives way? The pile above every tier must balance on it
 lean(ck){let worst=0,at0=-1;for(let j=0;j<ck.length-1;j++){let s=0,m=0;for(let i=j+1;i<ck.length;i++){const h=P.half(i);s+=ck[i].x*h;m+=h}const q=Math.abs(s/m-ck[j].x)/(P.half(j)*.62*(1+vup('glue')*.05));if(q>worst){worst=q;at0=j}}return[worst,at0]},
 need:t=>t.f?t.gs.filter(g=>g.sv<=t.f.i&&!t.ru.some(r=>r.g===g.id)).length:0,
 stock:(t,k)=>t.wr[k]?t.wr[k][0]:0,
 batches:(t,k)=>t.po.filter(p=>p&&p.k===k).length+Object.values(t.mk).filter(m=>m.id===k&&!m.x).length});
const per=()=>4+vup('batch');
addPlace(w,{prod:P.items,base:12,tune:[.48,75],pay:.95,calm:'harp',party:'The whole hall dances',book:'Banquet dishes served',
 clean:(q,n,each)=>{const r={bk:[],dn:{},ti:{},best:n(q.best,40)};if(Array.isArray(q.bk))r.bk=q.bk.filter(b=>b&&typeof b==='object'&&Number.isInteger(b.c)&&C[b.c]&&Array.isArray(b.m)).slice(0,6).map(b=>({c:b.c,th:n(b.th,THEMES.length-1),d:n(b.d,1e6),m:b.m.filter(k=>typeof k==='string'&&okD(k)).slice(0,C[b.c].co)}));r.bk=r.bk.filter(b=>b.m.length);each(q.dn,okC,(k,v)=>{if(n(v,1e5))r.dn[k]=n(v,1e5)});each(q.ti,k=>/^\d{1,2}$/.test(k)&&+k<TI.length,(k,v)=>{if(n(v,1e6))r.ti[k]=n(v,1e6)});return r},
 shop(a){const x=W(w).x,b=Number.isInteger(a.i)?x.bk[a.i]:null;
  if(a.t==='bqbook'&&Number.isInteger(a.c)&&C[a.c]&&C[a.c].rank<=wRank(w)&&x.bk.length<deskN()&&!x.bk.some(q=>q.c===a.c))x.bk.push({c:a.c,th:0,m:menuFor(C[a.c].co,C[a.c].f),d:S.day+C[a.c].dy});
  if(a.t==='bqth'&&b&&Number.isInteger(a.v)&&THEMES[a.v]&&(themeRank(a.v)<=wRank(w)||a.v===C[b.c].th))b.th=a.v;
  if(a.t==='bqdish'&&b&&Number.isInteger(a.j)&&b.m[a.j]&&vHas(w,a.k)&&!b.m.includes(a.k))b.m[a.j]=a.k;
  if(a.t==='bqno'&&b)x.bk.splice(a.i,1)},
 ven:{ev:{veil:['The veil is stuck in the door','Pull gently',14],uncle:['An uncle started a second speech','Clap loudly',16],dove:['A dove landed in the soup','Rescue it',15],ring2:['The rings rolled away','Chase them',22],band4:['The band lost a trumpet','Whistle',14],kids2:['Children under table two','Bribe with jelly',13],wax:['A chandelier drips wax','Move the hat',12],photo2:['Group photo!','Say pudding',20]},
  hurry:.0095,pace:{cook:3,wait:1.5,cake:5,host:7},seats:()=>S.vn.f&&S.vn.f.ph==='in'?S.vn.f.tb:0,gap:()=>.35,
  open(t){t.f=null;t.po=Array(6).fill(null);t.wr={};t.ru=[];t.ck=[];t.cn=0;t.cid=0;t.fall=0;t.toast=0;t.dance=0;t.co=0;t.al=0;t.nf=0;t.top=0},
  begin(t,x){let b=x.bk.find(q=>q.d<=S.day),r=wRank(w),q;if(b){x.bk.splice(x.bk.indexOf(b),1);const c=C[b.c];q={c:b.c,n:c.n,h:c.h,th:b.th,m:b.m.filter(k=>vHas(w,k)),tb:Math.min(c.tb,tabMax()),ti:c.ti,mul:c.pm*(b.th===c.th?1.12:1)}}
   if(!q||!q.m.length){const n=r<2?2:3+(r>14&&Math.random()<.5?1:0);q={c:-1,n:choose(['A birthday nobody planned','Neighbours who smelled the soup','A very hungry book club','Lost wedding guests','The Tuesday society','Somebody’s surprise party']),h:choose(['Auntie Bell','Mister Fern','Dot','Old Barley']),th:wEq(w,'table'),m:menuFor(n,choose(Object.keys(P.fams))),tb:Math.min(3+Math.floor(r/9),tabMax()),ti:Math.min(6,2+Math.floor(r/12)),mul:1}}
   t.f={...q,i:0,ph:'in',tm:0,sp:0,at:[],look:rnd(NAMES.length)};t.nf++;t.wr={};t.ck=[];t.toast=t.dance=0;t.ci=0;this.tier(t);news(q.n+(q.c<0?'':': the contract starts now'),q.c<0?'good':'rush')},
  tier(t){const l=TI.map((_,i)=>i).filter(i=>TI[i].rank<=wRank(w));t.cn=choose(l)},
  guest(t){const f=t.f;if(!f||f.ph!=='in'||f.sp>=f.tb)return null;const g=newGuest({seat:f.sp++,sv:0,sum:0,qs:0,sy:0});if(f.sp>=f.tb)f.ph='cook';return g},
  live(dt,t,x){const f=t.f;
   if(!f){if(!t.nf||t.t<t.len-42)this.begin(t,x);else t.len=Math.min(t.len,t.t);return}
   for(const p of t.po)if(p){p.t+=dt*(1+vup('fire')*.06);P.marks.forEach((m,j)=>{if(!p.s[j]&&p.t/p.T>m+.32){p.s[j]=2;vSay('bad',-2,t.po.indexOf(p),'It stuck!')}})}
   for(const k in t.wr)if(t.wr[k][0])t.wr[k][1]=Math.max(35,t.wr[k][1]-dt*.32*(1-vup('lamps2')*.11));
   t.ci+=dt;for(const r of t.ru.slice()){r.t-=dt;if(r.t<=0){t.ru=t.ru.filter(q=>q!==r);this.land(r,t)}}
   if(f.ph!=='in'&&!t.gs.length){this.end(t,x,false);return}
   const rest=P.stock(t,f.m[f.i])>=P.need(t)&&P.need(t)>0;t.rd=rest?(t.rd||0)+dt:0;
   if(f.ph==='cook'&&t.gs.every(g=>g.sv>f.i))this.course(t);
   if(f.ph==='eat'){f.tm-=dt;if(f.tm<=0&&!Object.values(t.mk).some(m=>m.x==='toast'||m.x==='dance')){t.toast=t.dance=0;f.i++;const over=f.i>=f.m.length||t.t>t.len;if(over){f.ph='cake';f.tm=0;f.i=f.m.length}else f.ph='cook'}}
   if(f.ph==='cake'){f.tm+=dt;if(t.ck.length>=f.ti&&f.tm>7||f.tm>32)this.cake(t,x)}
   for(const g of t.gs)g.busy=f.ph==='eat'||f.ph==='in'||t.ru.some(r=>r.g===g.id)||g.sv>f.i},
  send(g,t){const f=t.f;if(!f||f.ph!=='cook'||!g||g.sv>f.i||t.ru.some(r=>r.g===g.id))return false;const k=f.m[f.i],s=t.wr[k];if(!s||s[0]<1)return false;s[0]--;const T1=P.walk(g.seat);t.ru.push({g:g.id,s:g.seat,t:T1,T:T1,k,q:Math.round(s[1])});return true},
  land(r,t){const g=t.gs.find(g=>g.id===r.g),f=t.f;if(!g||!f||g.sv>f.i)return;g.sv=f.i+1;f.at.push(t.t);g.pat=Math.min(1,g.pat+.6);g.qs+=r.q;g.lq=r.q;g.lk=r.k;vMade(r.k,r.q);vSay(r.q>=85?'good':r.q>=55?'ok':'bad',-1,g.seat,'')},
  course(t){const f=t.f,sp=Math.max(...f.at)-Math.min(...f.at),lim=1.2+vup('bell')*.12,k=f.m[f.i],s=t.gs.length<2?0:sp<=lim?1:sp<=lim*2.5?.4:0;t.co++;tally('coursesb');wGain(w,18+s*16);let tot=0;for(const g of t.gs){const like=f.c>=0&&P.items[k].f===C[f.c].f?1.15:1,v=vVal(w,k)*(.3+g.lq/125)*f.mul*like*(1+vup('price6')*.04)*(1+s*(.25+vup('sync2')*.03));g.sum+=v;g.sy+=s;tot+=v}
   const m=vMoney(tot*.7*vParty());vSay('pay',480,240,'+'+m);f.sp0=Math.round(sp*10)/10;f.ls=s;if(s===1){t.al++;tally('allatonce');vJoy(16);vSay('gold',480,205,'All at once!')}else{vJoy(5);vSay('ok',480,205,s?'Nearly together':'One by one')}
   f.at=[];f.ph='eat';f.tm=8;t.toast=1;t.dance=f.i>0||f.m.length<3?1:0},
  cake(t,x){const f=t.f,n=t.ck.length,[l]=P.lean(t.ck),st=n?clamp(1.15-l*.35,.7,1.1):0;let hi=0;for(const c of t.ck){const v=TI[c.k].rank;hi+=8*(1+v*.05)}const all=n>=f.ti;if(n>x.best){x.best=n;if(n>3)news('Your tallest cake so far: '+n+' tiers','stick')}
   vSay('gold',480,190,n?n+' tiers of cake!':'No cake today…');for(const g of t.gs.slice()){g.pat=Math.max(g.pat,.3);const done=Math.max(1,g.sv);g.q=Math.round(g.qs/done*.8+(all?20:n/f.ti*14));g.sync=g.sv>1&&g.sy>=g.sv*.6;g.paid=(g.sum*.45+hi*st*(all?1.25:.7)*f.mul*.5)*vParty();vMoney(g.paid,...P.seatXY(g.seat),g);vLeave(g)}vJoy(all?14:4);this.end(t,x,true)},
  end(t,x,ok){const f=t.f;t.f=null;t.ru=[];t.wr={};t.ck=[];t.po.fill(null);for(const k in t.mk)delete t.mk[k];if(ok&&f.c>=0){const o=x.dn[f.c]||0;x.dn[f.c]=o+1;tally('contracts');wGain(w,30+C[f.c].dy*12);if(!o){S.gems+=2;news('First time for “'+f.n+'”: +2 spoons','stick')}}},
  drop1(v,t){const f=t.f;if(!f||f.ph==='in'&&false||t.ck.length>=Math.max(f.ti,3)+3)return false;const top=P.topX(t.ck),n=t.ck.length,x=vx();if(n&&Math.abs(v-top)>P.half(n-1)*.95){t.fall++;vJoy(-4);vSay('bad',-5,0,'Splat!');this.tier(t);t.ci=0;return true}
   t.ck.push({k:t.cn,x:Math.round(v*100)/100});const d=Math.abs(v-top);const[l,j]=P.lean(t.ck);t.ci=0;if(l>1){const lost=t.ck.length-1-j;t.ck.length=j+1;t.fall+=lost;for(const g of t.gs)g.pat=Math.max(.1,g.pat-.05);vSay('bad',-5,0,'It toppled!')}else{x.ti[t.cn]=(x.ti[t.cn]||0)+1;if(x.ti[t.cn]===1){wGain(w,6);news('New cake tier: '+TI[t.cn].n,'good')}tally('caketiers');vSay(d<.1?'good':'ok',-5,0,d<.1?'Dead centre!':'');vJoy(d<.1?4:1.5);wGain(w,1.5)}this.tier(t);return true},
  take(i,t){const p=t.po[i];if(!p||p.t<p.T*.55)return false;t.po[i]=null;const late=p.t-p.T-P.win(),q=clamp(Math.round(p.q-(p.t<p.T?(p.T-p.t)/p.T*160:0)-Math.max(0,late)*8-p.s.filter(v=>v!==1).length*11),10,100),s=t.wr[p.k]||(t.wr[p.k]=[0,0]);s[1]=(s[0]*s[1]+per()*q)/(s[0]+per());s[0]+=per();vSay(q>=85?'good':q>=55?'ok':'bad',-2,i,p.t<p.T?'Not done yet':late>1?'Burnt edges':per()+' portions');return true},
  stir(i,t){const p=t.po[i];if(!p)return false;const j=P.want(p);if(j<0)return false;p.s[j]=1;vSay('sizz',-2,i,'');vJoy(.6);return true},
  free:t=>{const n=2+vup('pots'),u=t.po.slice(0,n).filter(Boolean).length+Object.values(t.mk).filter(m=>!m.x).length;return n-u},
  act(a,who,t,x){const f=t.f;if(!f)return;if(a.t==='vs'&&f.m.includes(a.id)&&f.m.indexOf(a.id)>=f.i&&!t.mk[who]&&this.free(t)>0)vJob(who,a.id,wRank(w)<1&&!x.made[a.id]?P.fams[P.items[a.id].f][2].split(' ').slice(0,2):P.fams[P.items[a.id].f][2].split(' '));
   if(a.t==='bstir')this.stir(a.i|0,t);if(a.t==='btake')this.take(clamp(a.i|0,0,5),t);if(a.t==='bgo')this.send(t.gs.find(g=>g.id===a.g),t);
   if(a.t==='btoast'&&t.toast&&f.ph==='eat'&&!t.mk[who]){t.toast=0;vJob(who,f.m[Math.max(0,f.i)],['banquet_toast'],{x:'toast'})}
   if(a.t==='bdance'&&t.dance&&f.ph==='eat'&&!t.mk[who]){t.dance=0;vJob(who,f.m[Math.max(0,f.i)],['banquet_dance'],{x:'dance'})}
   if(a.t==='bcake'&&f.ph==='cake'&&t.ck.length)this.cake(t,x);if(a.t==='bdrop'&&Number.isFinite(a.v))this.drop1(clamp(a.v,-3,3),t);
   if(a.t==='bfeast'&&f.ph==='eat')f.tm=Math.min(f.tm,.1)},
  made(m,q,who,t){if(m.x){const v=vMoney((m.x==='toast'?.45:.55)*(6+wRank(w)*.6)*t.gs.length*(q/70)*(1+(m.x==='toast'?vup('toast2')*.1:0)));vSay('pay',480,280,'+'+v);vJoy(q/7);for(const g of t.gs)g.pat=Math.min(1,g.pat+q/500);tally(m.x==='toast'?'toasts':'dances');wGain(w,q/12);return}
   const i=t.po.findIndex((p,i)=>!p&&i<2+vup('pots'));if(i<0)return;const T0=P.cookT(m.id);t.po[i]={k:m.id,q,t:0,T:T0,s:[0,0]};vSay('sizz',-2,i,'')},
  work(job,q,t){const f=t.f;if(!f)return false;
   if(job==='cook'){let i=t.po.findIndex(p=>p&&p.t>=p.T+1.2);if(i>=0){t.po[i].q=Math.min(t.po[i].q,q+8);return this.take(i,t)}i=t.po.findIndex(p=>p&&P.want(p)>=0&&p.t/p.T>P.marks[P.want(p)]+.12);if(i>=0)return this.stir(i,t);if(f.ph==='cook'&&this.free(t)>0&&!P.batches(t,f.m[f.i])&&P.stock(t,f.m[f.i])<P.need(t)&&Math.random()<.12){this.made({id:f.m[f.i]},q*.75,'',t);return true}return false}
   if(job==='wait'){if(t.rd>7||t.ru.length&&t.rs){t.rs=1;const g=t.gs.filter(g=>g.sv<=f.i&&!t.ru.some(r=>r.g===g.id)).sort((a,b)=>P.walk(b.seat)-P.walk(a.seat))[0];if(g&&this.send(g,t))return true;t.rs=0}return false}
   if(job==='cake'){if(t.ci>12&&t.ck.length<f.ti)return this.drop1(P.topX(t.ck)*.6+(Math.random()-.5)*(130-q)/90,t);return false}
   if(job==='host'){if(t.ev[0]){venueEvent(t.ev[0]);return true}if(t.toast&&f.tm<4){t.toast=0;vJoy(4);return true}}return false},
  sum:t=>t.co+' courses served, '+t.al+' all at once',onEv(k,t){vJoy(3)}}});
P.seatXY=s=>[[250,254],[710,254],[250,364],[710,364],[98,254],[862,254],[98,364],[862,364]][s]||[480,300];
}
