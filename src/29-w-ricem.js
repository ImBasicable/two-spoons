// ================= rice specialist: rules =================
{
const P=PL_ricem,C=P.CLS,V=P.vars,num0=k=>/^\d{1,2}$/.test(k);
const pt=w=>{const q=P.pots[W('ricem').x.pt];return q.w===w?q.a:0},potN=()=>2+vup('hobs'),bowls=()=>3+vup('big'),restT=()=>3-vup('fan')*.3,oldMax=()=>6+wup('ricem','chest')*3;
const open1=c=>c<8&&C[c]&&wRank('ricem')>=C[c][5],vOf=c=>{const x=W('ricem').x,i=x.v[c]||0;return c*6+i},win=()=>.3*(1+vup('ear2')*.07+pt(1)*.05);
// how far the pot is: 0 boiling hard, 1 bubbling, 2 going quiet, 3 perfect, 4 crackling crust, 5 burning
const phase=p=>{const k=p.a/p.T;return k<.4?0:k<.78?1:k<1?2:k<1+win()?3:k<1.45+win()+pt(4)*.03?4:5};
const crustOf1=p=>clamp((p.a/p.T-1-win()*.75)/.22,0,1),heatQ=p=>{const k=p.a/p.T,e=1.45+win()+pt(4)*.03;return clamp(Math.round(k<1?100-(1-k)*230:k>e?100-(k-e)*260:100),0,100)};
const find=(t,q)=>{const l=t.pots.filter(p=>p.s===4&&p.r<=0&&p.n>0&&p.c===q.g);return q.cr?l.filter(p=>p.cr>=.55).sort((a,b)=>b.cr-a.cr)[0]:l.sort((a,b)=>a.cr-b.cr)[0]};
const canDo=(t,q)=>q.fr&&t.old>0?{old:1,q:92,b:V[vOf(q.g)].b,cr:0}:find(t,q);
Object.assign(P,{phase,find,canDo,potN,bowls,open1,vOf,win,oldMax,crustOf1});
const off=(i,t)=>{const p=t.pots[i],h=heatQ(p);p.cr=crustOf1(p);p.s=4;p.r=restT();p.n=bowls()+(Math.random()<pt(2)*.09?1:0);p.q=clamp(Math.round(p.w1*.27+p.w2*.28+h*.45-p.pk*8+pt(3)*.8),5,100);t.done++;tally('ricempot');wGain('ricem',4*p.q/100);const ph=phase(p);if(h>=96){tally('ricemperf');vJoy(5);if(p.cr>.55)tally('ricemcrust')}vSay(h<70?'bad':h>=96?'good':'ok',-4,i,h<70?(p.a<p.T?'Still hard inside':'Burnt!'):p.cr>.55?'Golden crust!':ph===3?'Perfect!':'Good')};
const pick=(t,ty)=>{const pre=t.pots.filter(p=>p.s).map(p=>p.c);let d=vPick('ricem',.4);for(let i=0;i<4;i++){const q=P.items[d];if(!open1(q.g)){d=vPick('ricem',.6);continue}if(ty==='gran'&&!q.cr&&vOpen('ricem').some(k=>P.items[k].cr)){d=choose(vOpen('ricem').filter(k=>P.items[k].cr));break}if(pre.includes(q.g)||Math.random()<.4)break;d=vPick('ricem',.5)}return open1(P.items[d].g)?d:'bowl0'};
addPlace('ricem',{prod:P.items,base:14,tune:[.62,200],pay:1.2,calm:'barley',party:'Harvest dance',book:'Rice dishes made',
 clean:(q,n,each)=>{const r={v:{},ow:{},pt:0,ps:{0:1},old:n(q.old,60)};each(q.ow,k=>num0(k)&&V[+k]&&V[+k].i>0,k=>r.ow[k]=1);each(q.v,k=>/^[0-7]$/.test(k),(k,v)=>{const i=n(v,5);if(i&&r.ow[+k*6+i])r.v[k]=i});each(q.ps,k=>num0(k)&&+k<P.pots.length,k=>r.ps[k]=1);const p=n(q.pt,P.pots.length-1);if(r.ps[p])r.pt=p;return r},
 shop(a,buy){const x=W('ricem').x,r=wRank('ricem');if(a.t==='rvar'&&Number.isInteger(a.k)&&V[a.k]){const q=V[a.k];if(r>=q.rank&&(!q.i||x.ow[a.k]||buy(q.p))){if(q.i){x.ow[a.k]=1;x.v[q.c]=q.i}else delete x.v[q.c]}}if(a.t==='rbuyp'&&Number.isInteger(a.k)&&P.pots[a.k]&&r>=P.pots[a.k].rank&&(x.ps[a.k]||buy(P.pots[a.k].p))){x.ps[a.k]=1;x.pt=a.k}},
 ven:{ev:P.ev,hurry:.0082,pace:{wash:12,cook:12,ear:1,guard:2.5},seats:()=>3+vup('cush'),gap:()=>(wRank('ricem')<2?9.5:7+rnd(4))/(1+vup('bellr')*.08)/(1+Math.min(.5,wRank('ricem')*.012)),
  item:id=>/^g\d+$/.test(id)&&V[+id.slice(1)]?{n:V[+id.slice(1)].n,k:C[V[+id.slice(1)].c][0]==='Dark'?'brice':'rice',c:V[+id.slice(1)].col,v:0,rank:0,g:V[+id.slice(1)].c}:undefined,
  open(t,x){t.pots=Array.from({length:potN()},()=>({s:0}));t.done=0;t.dn=0;t.pf=0;t.ms=null;t.mn=26;t.old=Math.min(x.old,oldMax());x.old=0;t.next=5},
  guest(t){const n=3+vup('cush'),free=[...Array(n).keys()].filter(i=>!t.gs.some(g=>g.seat===i));if(!free.length)return null;const r=wRank('ricem'),ks=Object.keys(P.gt).filter(k=>P.gt[k][2]<=r),ty=Math.random()<.55?'norm':choose(ks);return newGuest({seat:choose(free),ty,st:0,n:ty==='twin'?2:1,d:pick(t,ty)})},
  live(dt,t,x){for(let i=0;i<t.pots.length;i++){const p=t.pots[i];if(p.s===3){p.a+=dt*(1+pt(0)*.03);if(p.pe>0)p.pe-=dt;if(p.a>p.T*2.3){t.pots[i]={s:0};vSay('bad',-4,i,'All charcoal. Start again')}}if(p.s===4&&p.r>0)p.r-=dt;if(p.s===4&&p.n<=0)t.pots[i]={s:0}}
   if(t.ms){if((t.ms.a-=dt)<=0){const p=t.pots[t.ms.i];if(p&&p.s===3){p.pk++;p.pe=1.2;vSay('oops',-4,t.ms.i,'The mouse peeked!')}t.ms=null}}else if(wRank('ricem')>0&&(t.mn-=dt)<=0){t.mn=20+rnd(20);const l=t.pots.map((p,i)=>i).filter(i=>t.pots[i].s===3);if(l.length)t.ms={i:choose(l),a:5+vup('mousetrap')}}},
  wash1(c,s1,s2,i,t){t.pots[i]={s:3,c,v:vOf(c),w1:s1,w2:s2,a:0,T:C[c][3]*(.88+Math.random()*.24),pk:0,pe:0}},
  act(a,who,t,x){const m=t.mk[who];
   if(a.t==='rjar'&&!m&&Number.isInteger(a.c)&&open1(a.c)){const i=t.pots.findIndex(p=>!p.s);if(i<0){vSay('ok',-5,a.c,'All pots are busy');return}t.pots[i]={s:1,c:a.c};vJob(who,'g'+vOf(a.c),['ricem_wash','ricem_water'],{pi:i,lv:C[a.c][2],sp:1+vup('basin')*.08})}
   if(a.t==='roff'){const p=t.pots[a.i];if(p&&p.s===3&&p.a>1.5)off(a.i,t)}
   if(a.t==='rpeek'){const p=t.pots[a.i];if(p&&p.s===3&&!(p.pe>0)){p.pk++;p.pe=1.6}}
   if(a.t==='rdump'){const p=t.pots[a.i];if(p&&p.s===4){t.old=Math.min(oldMax(),t.old+p.n);t.pots[a.i]={s:0};vSay('go',-4,a.i,'Into the rice chest')}}
   if(a.t==='rmouse'&&t.ms){t.ms=null;tally('ricemmouse');vMoney(3+wRank('ricem')*.3,520,400);wGain('ricem',3);vJoy(5)}
   if(a.t==='rdish'&&!m){const g=t.gs.find(g=>g.id===a.g);if(!g||g.st)return;const c=this.take(g,t);if(!c){vSay('ok',-1,g.seat,P.items[g.d].cr?'Needs a crust':'Needs '+C[P.items[g.d].g][0].toLowerCase());return}g.st=1;vJob(who,g.d,P.FAM[P.items[g.d].f][2].split(' '),{g:g.id,...c})}},
  take(g,t){const q=P.items[g.d],p=canDo(t,q);if(!p)return null;if(p.old){t.old--;return{rq:92,ro:1,cr:0,b:p.b}}p.n--;return{rq:p.q,ro:0,cr:p.cr,b:V[p.v].b,pi2:p.c}},
  made(m,q,who,t){if(m.id[0]==='g'&&num0(m.id.slice(1))){this.wash1(V[+m.id.slice(1)].c,m.s[0],m.s[1],m.pi,t);return}
   const g=t.gs.find(g=>g.id===m.g);if(!g)return;const x=vx(),d=P.items[m.id],Q=Math.min(100,Math.round((q+vup('paddle'))*.5+m.rq*.5));let v=(.3+Q/125)*(1+vup('harvest')*.04)*(1+m.b*.01)*P.gt[g.ty][3];if(m.ro){v*=1.2;tally('ricemold')}if(d.fr)v*=1+vup('twin')*.04;if(d.cr){v*=1.2+vup('crust')*.04;if(g.ty==='gran'&&Q>=88)v*=1.7}if(g.ty==='monk')v*=Q>=90?1.6:.6;if(g.ty==='poet')v*=1+m.b*.02;if(g.ty==='kid'&&['ball','cake'].includes(d.f))v*=1.5;
   vMade(m.id,Q);wGain('ricem',11*Q/100);t.dn++;if(Q>=88){t.pf++;vJoy(6)}else vJoy(2);g.sum=(g.sum||0)+vVal('ricem',m.id)*v;g.n--;g.st=0;g.pat=Math.min(1,g.pat+.35);vSay(Q>=88?'good':Q>=60?'ok':'bad',-1,g.seat,Q>=88?'So fluffy!':Q<60?'Hmm…':'');if(g.n>0){g.d=pick(t,g.ty);return}
   g.paid=g.sum*vParty();g.q=Q;const pay=vMoney(g.paid,undefined,0,g);vSay('pay',-1,g.seat,'+'+pay);vLeave(g)},
  drop(m,t){if(m.pi!==undefined&&t.pots[m.pi]&&t.pots[m.pi].s===1)t.pots[m.pi]={s:0};const g=t.gs.find(g=>g.id===m.g);if(g){g.st=0;t.old=Math.min(oldMax(),t.old+1)}},
  work(job,q,t){if(job==='ear'){const i=t.pots.findIndex(p=>p.s===3&&p.a>=p.T*(t.gs.some(g=>P.items[g.d].cr&&P.items[g.d].g===p.c)?1.36+win()*.7:1.04));if(i<0)return false;off(i,t);return true}
   if(job==='guard'){if(t.ms){t.ms=null;return true}if(t.ev[0]){venueEvent(t.ev[0]);return true}return false}
   if(job==='wash'){const i=t.pots.findIndex(p=>!p.s);if(i<0)return false;const g=t.gs.find(g=>!g.st&&!canDo(t,P.items[g.d])&&!t.pots.some(p=>p.s&&p.c===P.items[g.d].g));if(!g)return false;this.wash1(P.items[g.d].g,q-4,q-8,i,t);return true}
   if(job==='cook'){const g=t.gs.find(g=>!g.st&&canDo(t,P.items[g.d]));if(!g)return false;const c=this.take(g,t);this.made({id:g.d,g:g.id,...c},q-8,0,t);return true}return false},
  close(t,x){x.old=Math.min(oldMax(),t.old+t.pots.reduce((a,p)=>a+(p.s===4?p.n:0),0))},sum:t=>t.done+' pots of rice, '+t.dn+' dishes served'}});
}
