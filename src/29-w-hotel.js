// ---------- room service rules ----------
{const P=PL_hotel,D=P.items,G=P.guests,TM=P.themes,OD=P.odds,w='hotel';
const NF=()=>3+wup(w,'floors'),CAP=()=>3+wup(w,'trol'),gate=()=>Math.min(.42,.26+wup(w,'doors')*.03),SP=()=>.85+wup(w,'speed')*.075;
const nn=(v,m)=>Number.isInteger(v)&&v>=0&&v<m;
Object.assign(P,{NF,CAP,SP,gate,floorOf:g=>1+Math.floor(g.seat/4),
 at:t=>{const f=Math.round(t.lf.y);return!t.lf.d&&Math.abs(t.lf.v)<.06&&Math.abs(t.lf.y-f)<=gate()?f:-1},
 heatF:h=>.5+.5*clamp(h,0,100)/100,
 theme:(x,f)=>TM[x.fl[f]||0],
 stage:n=>n>=6?3:n>=3?2:n>=1?1:0,
 // what the guest is still waiting for: 'cook', 'here' (kitchen counter), 'ride' (on the trolley)
 where:(t,g)=>t.tr.some(q=>q.g===g.id)?'ride':t.ct.some(q=>q.g===g.id)?'here':Object.values(t.mk).some(m=>m.g===g.id&&!m.dl)?'busy':'cook'});
const cool=(l,dt,k)=>{for(const q of l)q.h=Math.max(0,q.h-dt*(q.lid?.42*(1-wup(w,'lids')*.09):1.5)*k)};
addPlace(w,{prod:D,base:12,tune:[.74,80],pay:2,calm:'robe',party:'Pillow fight',book:'Room service dishes',
 clean:(q,n,each)=>{const r={gv:{},th:{0:1},fl:{},od:{},tidy:n(q.tidy,1e7),del:n(q.del,1e7)};each(q.gv,k=>/^\d{1,2}$/.test(k)&&+k<G.length,(k,v)=>{if(n(v,1e6))r.gv[k]=n(v,1e6)});each(q.th,k=>/^\d{1,2}$/.test(k)&&+k<TM.length,k=>r.th[k]=1);each(q.fl,k=>/^[1-6]$/.test(k),(k,v)=>{if(r.th[n(v,TM.length-1)])r.fl[k]=n(v,TM.length-1)});each(q.od,k=>/^\d{1,2}$/.test(k)&&+k<OD.length,(k,v)=>{if(n(v,1e6))r.od[k]=n(v,1e6)});return r},
 ven:{ev:{pipe:['A pipe is singing','Hum along',14],bat:['A bat in the lobby','Open the window',14],bag:['A suitcase walks by itself','Follow it',16],fuse:['The corridor went dark','Flip the switch',13],baby8:['A baby rolls down the corridor','Bring it back',15],duck8:['A duck checks in','Give it a key',22],phone:['A phone rings and rings','Pick up',13],ghost8:['Somebody knocks from inside the wall','Knock back',16]},
  hurry:.0072,pace:{cook:26,porter:30,maid:22,desk:12},seats:()=>4+wup(w,'phone'),gap:()=>6.5+rnd(4),
  open(t){t.lf={y:0,d:0,v:0,by:'',hd:0};t.tr=[];t.ct=[];t.ms={};t.eat=[];t.lp=0;t.st=0;t.ps=0;t.dl=0},
  guest(t){const x=vx(),n=NF()*4,free=[...Array(n).keys()].filter(i=>!t.gs.some(g=>g.seat===i)&&!t.ms[i]&&!t.eat.some(e=>e.s===i));if(!free.length)return null;const r=wRank(w),l=G.map((_,i)=>i).filter(i=>G[i].rank<=r&&!t.gs.some(g=>g.gi===i)&&!t.eat.some(e=>e.gi===i));if(!l.length)return null;
   const nw=l.filter(i=>!x.gv[i]),gi=nw.length&&Math.random()<.35?choose(nw):choose(l),late=t.t>t.len*.45,odd=r>0&&Math.random()<(late?.3:.1);
   const fv=vOpen(w).filter(k=>D[k].f===G[gi].l),id=fv.length&&Math.random()<.4?choose(fv):vPick(w);
   return newGuest({seat:choose(free),gi,k:id,dnd:r>0&&Math.random()<.24?1:0,od:odd?rnd(OD.length)+1:0,look:gi})},
  live(dt,t,x){const l=t.lf,sp=SP();if(l.d&&(l.hd-=dt)<=0)l.d=0;l.v+=(l.d*sp-l.v)*Math.min(1,dt*9);l.y+=l.v*dt;if(l.y<0){l.y=0;l.v=0}if(l.y>NF()){l.y=NF();l.v=0}
   if(l.d)l.mv=1;else if(Math.abs(l.v)<.06){const f=Math.round(l.y),o=Math.abs(l.y-f);if(l.mv){l.mv=0;const go=Math.abs(l.y-(l.from||0))>.5;if(go){t.st++;if(o<.09){t.ps++;tally('hotstops');vJoy(3);vSay('good',-3,f,'Perfect stop!');vMoney((2+wRank(w)*.3)*vParty())}else if(o>gate())vSay('ok',-3,f,'Between two floors')}l.from=l.y}if(o<=gate())l.y+=(f-l.y)*Math.min(1,dt*7)}
   cool(t.ct,dt,1-wup(w,'warm8')*.14);cool(t.tr,dt,1);
   for(const e of t.eat){e.t-=dt;if(e.t<=0&&!e.o){e.o=1;t.ms[e.s]={t:0,tip:e.tip,n:e.n,gi:e.gi}}}t.eat=t.eat.filter(e=>!e.o);
   for(const s in t.ms){const m=t.ms[s];m.t+=dt;if(m.t>55&&!m.b)delete t.ms[s]}
   for(const l2 of['ct','tr'])t[l2]=t[l2].filter(q=>t.gs.some(g=>g.id===q.g))},
  put(m,q,t){const g=t.gs.find(g=>g.id===m.g);if(!g)return;t.ct.push({k:m.id,q,h:100,g:g.id,lid:0,od:g.od,r:g.seat});vSay('make',-2,t.ct.length-1,g.od?'Found it!':'Order up')},
  deliver(g,q,j,t,x){const h=g.od?1:P.heatF(q.h),fx=wup(w,'cook8')*.8,qq=clamp((q.q+fx)*.62+j*.38,5,100)*(.4+.6*h),rg=x.gv[g.gi]||0,gu=G[g.gi],lv=!g.od&&gu.l===D[q.k].f,th=P.theme(x,P.floorOf(g));
   g.q=qq;const pay=vVal(w,g.k)*(.35+qq/110)*(1+wup(w,'price8')*.04)*(1+(rg>=3?.06:0)+wup(w,'story')*.03*(rg?1:0))*(lv?1.2:1)*(g.od?1.35:1)*(1+(th.rank?.04+th.rank*.0016:0))*vParty();const m=vMoney(pay,undefined,0,g);
   if(!g.od)vMade(q.k,qq,1);else{x.od[g.od-1]=(x.od[g.od-1]||0)+1;tally('oddies')}vSay(qq>=84?'good':'ok',-1,g.seat,'+'+m+(h<.75?' Lukewarm':lv?' My favourite!':''));vJoy((qq>=84?8:4)*(1+wup(w,'music')*.07));tally('trays');t.dl++;x.del++;wGain(w,11+qq*.09+(g.od?4:0));
   const b=P.stage(rg);x.gv[g.gi]=rg+1;const a=P.stage(rg+1);if(a>b){news(gu.n+' tells you something new','stick');if(a>1){S.gems+=1;wGain(w,10)}}
   t.eat.push({s:g.seat,t:9+rnd(5),k:g.k,od:g.od,gi:g.gi,n:g.od?1:D[q.k].i,tip:Math.round(vVal(w,g.k)*(.12+qq/700))});vLeave(g)},
  act(a,who,t,x){const l=t.lf,g=t.gs.find(g=>g.id===a.g),f=P.at(t);
   if(a.t==='vs'&&g&&!t.mk[who]&&P.where(t,g)==='cook'){vJob(who,g.k,g.od?['hotel_find']:P.fams[D[g.k].f][2].split(' '),{g:g.id,od:g.od})}
   if(a.t==='hload'&&f===0){const i=t.ct.findIndex(q=>q.g===a.g);if(i>=0&&t.tr.length<CAP())t.tr.push(t.ct.splice(i,1)[0])}
   if(a.t==='hlid'){const q=t.tr.find(q=>q.g===a.g);if(q&&!q.lid&&!q.od)q.lid=1}
   if(a.t==='lift'){const d=a.d>0?1:a.d<0?-1:0;if(d||l.by===who||!l.d){if(d&&!l.d&&!l.mv)l.from=l.y;l.d=d;l.by=who;l.hd=8}}
   if(a.t==='hgo'&&g&&!t.mk[who]&&f>0&&P.floorOf(g)===f&&!g.busy){const q=t.tr.find(q=>q.g===g.id);if(q){g.busy=1;vJob(who,g.k,[g.dnd?'hotel_tiptoe':'hotel_knock'],{g:g.id,dl:1})}}
   if(a.t==='htidy'&&!t.mk[who]&&nn(a.s,28)&&t.ms[a.s]&&!t.ms[a.s].b&&f>0&&1+Math.floor(a.s/4)===f){t.ms[a.s].b=1;vJob(who,vOpen(w)[0],['hotel_tidy'],{td:1,s8:a.s})}},
  drop(m,t){if(m.dl){const g=t.gs.find(g=>g.id===m.g);if(g)g.busy=0}if(m.td&&t.ms[m.s8])t.ms[m.s8].b=0},
  tidy(s,q,t,x,by){const m=t.ms[s];if(!m)return;delete t.ms[s];const c=vMoney(m.tip*(.4+q/90)*(by?.4:1)*(1+wup(w,'tips8')*.08)*vParty());vSay('gold',-1,s,(by?'Tidy +':'Under the pillow: +')+c);if(!by){x.tidy++;tally('tidied');vJoy(4*(1+wup(w,'music')*.07));wGain(w,6);for(const g of t.gs)g.pat=Math.min(1,g.pat+.03)}},
  made(m,q,who,t){const x=vx();if(m.td)return this.tidy(m.s8,q,t,x,0);const g=t.gs.find(g=>g.id===m.g);if(!g)return;if(m.dl){g.busy=0;const i=t.tr.findIndex(q=>q.g===g.id);if(i>=0)this.deliver(g,t.tr.splice(i,1)[0],Math.min(100,q+(g.dnd?wup(w,'slip')*2:0)),t,x);return}this.put(m,q,t)},
  work(job,q,t){const x=vx();if(job==='cook'){const g=t.gs.filter(g=>!g.od&&P.where(t,g)==='cook').sort((a,b)=>a.pat-b.pat)[0];if(!g||g.pat>.8)return false;this.put({id:g.k,g:g.id},q*.75,t);return true}
   if(job==='desk'){const g=t.gs.find(g=>g.od&&P.where(t,g)==='cook'&&g.pat<.85);if(!g)return false;this.put({id:g.k,g:g.id},q,t);return true}
   if(job==='porter'){const c=t.ct.filter(q=>{const g=t.gs.find(g=>g.id===q.g);return g&&g.pat<.5&&!g.busy})[0];if(!c)return false;const g=t.gs.find(g=>g.id===c.g);t.ct.splice(t.ct.indexOf(c),1);this.deliver(g,{...c,h:c.h*.6},q*.5,t,x);return true}
   if(job==='maid'){const s=Object.keys(t.ms).find(s=>!t.ms[s].b&&t.ms[s].t>16);if(!s)return false;this.tidy(s,q,t,x,1);return true}return false},
  shop(a){const x=W(w).x;if(a.t==='hrt'&&nn(a.i,TM.length)&&!x.th[a.i]&&TM[a.i].rank<=wRank(w)&&S.coins>=TM[a.i].p){S.coins-=TM[a.i].p;x.th[a.i]=1}
   if(a.t==='hset'&&nn(a.f,7)&&a.f>0&&a.f<=NF()&&nn(a.i,TM.length)&&x.th[a.i])x.fl[a.f]=a.i},
  onEv(){},sum:t=>t.dl+' trays delivered, '+t.ps+' of '+t.st+' perfect stops'}});
}
