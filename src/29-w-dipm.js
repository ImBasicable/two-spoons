// ================= dip bar: rules =================
{
const P=PL_dipm,F=P.foods,I=P.items,int=Number.isInteger;
const seatsN=()=>3+vup('stool'),bowlN=()=>3+vup('bowl2'),shelfN=()=>2+wup('dipm','shelf'),crate=()=>4+wup('dipm','crate')*2,freeT=()=>1+vup('tongue');
const openF=f=>wRank('dipm')>=F[f].rank,openB=b=>P.BASE[b]&&wRank('dipm')>=P.BASE[b][3];
const has=(x,i)=>!!(parseInt(x.fd[i>>2]||'0',16)>>(i%4)&1),learn=(x,i)=>{const a=x.fd.padEnd(60,'0').split('');a[i>>2]=(parseInt(a[i>>2],16)|1<<i%4).toString(16);x.fd=a.join('')};
const want=(f,ty)=>F[f].t.map((v,i)=>ty==='kid'&&i===0?Math.min(10,v+2):v);
// 0..100: how well a taste fits. Every step away from the wish costs points
const fit5=(v,w)=>clamp(Math.round(104-v.reduce((a,q,i)=>a+Math.max(0,Math.abs(q-w[i])-.5)**1.15,0)*6.2),0,100);
const nearest=(v,b,x)=>{const r=wRank('dipm');let best=null,bs=1e9;for(const k in I){const q=I[k];if(q.rank>r||q.bs!==b&&q.f!=='myth')continue;let d=v.reduce((a,c,i)=>a+Math.abs(c-q.t[i]),0)-q.rank*.12-(x.made[k]?0:2.5);if(q.f==='myth')d+=3;if(d<bs){bs=d;best=k}}return best||'salsa0'};
const brand=(q,x)=>{const age=Math.max(0,S.day-q[4]);return Math.max(.35,1-age*.03*(1-wup('dipm','fame')*.08))},price=(q,x)=>vVal('dipm',q[2])*.32*(q[3]/90)*brand(q,x)*(1+P.labels[q[1]].up/100)*(1+wup('dipm','glue')*.08);
const cleanN=v=>typeof v!=='string'?'':Array.from(v.normalize('NFC').replace(/[^\p{L}\p{M}\p{N} '’-]/gu,'').replace(/\s+/g,' ').trim()).slice(0,16).join('').trim();
const spare=(t,g)=>{let b=-1,s=71;t.bw.forEach((q,i)=>{if(q){const k=fit5(q.v,want(g.f,g.ty));if(k>s){s=k;b=i}}});return b};
Object.assign(P,{has,openF,openB,want,fit5,nearest,brand,price,cleanN,spare,bowlN,shelfN,crate,freeT});
const pay1=(g,t,dip,Q,x,k=1)=>{const nw=!x.made[dip];let v=(.3+Q/125)*(1+vup('recipe')*.04)*P.gt[g.ty][3]*k;if(g.ty==='jud')v*=Q>=90?1.5:.5;if(g.ty==='trend'&&nw)v*=1.8;if(Q>=90)v*=1.1+vup('bigtip')*.05;
 vMade(dip,Q);learn(x,g.f);tally('dipmfood');if(Q>=90)tally('dipmperf');wGain('dipm',(k<1?6:12)*Q/100);t.dn++;vJoy(Q>=88?6:2);vSay(Q>=88?'good':Q>=60?'ok':'bad',-1,g.seat,Q>=88?'That is IT!':Q>=60?'':'Hmm. Interesting');g.paid=vVal('dipm',dip)*v*vParty();g.q=Q;const p=vMoney(g.paid,undefined,0,g);vSay('pay',-1,g.seat,'+'+p);vLeave(g)};
const keep=(t,x,dip,v,Q)=>{if(Q<80)return;let i=t.bw.findIndex(b=>!b);if(i<0)i=t.bw.reduce((a,b,j)=>b.n<t.bw[a].n?j:a,0);t.bw[i]={d:dip,v,q:Q,n:2+vup('batch')};if(Q>=85){const o=x.rc.find(r=>r[0]===dip);if(o)o[1]=Math.max(o[1],Q);else{x.rc.unshift([dip,Q]);if(x.rc.length>16)x.rc.pop()}}};
addPlace('dipm',{prod:I,base:14,tune:[.62,200],pay:1.25,calm:'olives',party:'Dip party',book:'Dips discovered',
 clean:(q,n,each)=>{const r={fd:typeof q.fd==='string'&&/^[0-9a-f]{0,60}$/.test(q.fd)?q.fd:'',rc:[],bt:[],lb:{0:1},sold:n(q.sold,1e8)},D=k=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(I,k);if(Array.isArray(q.rc))for(const a of q.rc.slice(0,16))if(Array.isArray(a)&&D(a[0]))r.rc.push([a[0],n(a[1],100)]);each(q.lb,k=>/^\d{1,2}$/.test(k)&&+k<P.labels.length,k=>r.lb[k]=1);
  if(Array.isArray(q.bt))for(const a of q.bt.slice(0,8))if(Array.isArray(a)&&D(a[2]))r.bt.push([cleanN(a[0])||'House dip',n(a[1],P.labels.length-1),a[2],n(a[3],100),n(a[4],99999)]);return r},
 shop(a,buy){const x=W('dipm').x,r=wRank('dipm');
  if(a.t==='dlab'&&int(a.k)&&P.labels[a.k]&&!x.lb[a.k]&&r>=P.labels[a.k].rank&&buy(P.labels[a.k].p2))x.lb[a.k]=1;
  if(a.t==='dbot'&&int(a.l)&&x.lb[a.l]){const c=x.rc.find(q=>q[0]===a.d);if(c&&x.bt.length<shelfN()&&!x.bt.some(b=>b[2]===a.d)&&buy(P.launch(a.d)))x.bt.push([cleanN(a.n)||'House dip',a.l,c[0],c[1],S.day])}
  if(a.t==='dstop'&&int(a.i)&&x.bt[a.i])x.bt.splice(a.i,1)},
 ven:{ev:P.ev,hurry:.0076,pace:{mix:12,dunk:9,shelf:4,catch:2},seats:seatsN,gap:()=>(wRank('dipm')<2?9.5:7+rnd(4))/(1+vup('flag')*.08)/(1+Math.min(.5,wRank('dipm')*.012)),
  item:id=>/^f\d+$/.test(id)&&F[+id.slice(1)]?{n:'For '+F[+id.slice(1)].n,k:'dipbowl',c:'#f0a030',v:0,rank:0,fi:+id.slice(1)}:undefined,
  open(t,x){t.bw=Array.from({length:bowlN()},()=>null);t.dn=t.sv=0;t.bs=x.bt.map(()=>crate());t.sl=8;t.sold=0;t.dd=null;t.dt=30;t.next=5;t.warm={}},
  guest(t){const n=seatsN(),free=[...Array(n).keys()].filter(i=>!t.gs.some(g=>g.seat===i));if(!free.length)return null;const r=wRank('dipm'),x=vx(),ks=Object.keys(P.gt).filter(k=>P.gt[k][2]<=r),ty=Math.random()<.55?'norm':choose(ks),l=F.filter(f=>f.rank<=r),nw=l.filter(f=>!has(x,f.i)),lk=t.bw.filter(b=>b);let f=choose(nw.length&&Math.random()<.5?nw:l).i;if(lk.length&&Math.random()<.4){const s=l.filter(q=>lk.some(b=>fit5(b.v,want(q.i,ty))>74));if(s.length)f=choose(s).i}return newGuest({seat:choose(free),ty,st:0,f,d:'f'+f})},
  live(dt,t,x){while(t.bs.length<x.bt.length)t.bs.push(0);
   if(x.bt.length&&(t.sl-=dt)<=0){t.sl=(7+rnd(5))/(1+x.bt.length*.35);const l=x.bt.map((q,i)=>i).filter(i=>t.bs[i]>0);if(l.length){const i=choose(l);t.bs[i]--;t.sold++;x.sold=(x.sold||0)+1;tally('dipmsold');const p=vMoney(price(x.bt[i],x),300,170);vSay('pay',-6,i,'+'+p)}}
   if(t.dd){if((t.dd.a-=dt)<=0){const b=t.bw[t.dd.i];if(b){t.bw[t.dd.i]=null;vJoy(-6);vSay('oops',-4,t.dd.i,'Double dip! Ruined')}t.dd=null}}else if(wRank('dipm')>0&&(t.dt-=dt)<=0){t.dt=16+rnd(16);const l=t.bw.map((b,i)=>i).filter(i=>t.bw[i]);if(l.length)t.dd={i:choose(l),a:4+vup('sheriff')*.5,k:rnd(6)}}},
  act(a,who,t,x){const m=t.mk[who];
   if(a.t==='dvec'&&m&&m.fi!==undefined&&Array.isArray(a.v)&&a.v.length===5&&a.v.every(v=>typeof v==='number'&&v>=0&&v<=12)&&int(a.b)&&openB(a.b)){m.vec=a.v.map(v=>Math.round(v*10)/10);m.bb=a.b;return}
   if(a.t==='dcatch'&&t.dd){t.sv++;t.dd=null;tally('dipmcatch');vMoney(3+wRank('dipm')*.3,330,430);wGain('dipm',3);vJoy(5);return}
   if(a.t==='dref'&&int(a.i)&&x.bt[a.i]&&t.bs[a.i]<crate()){t.bs[a.i]=crate();vSay('go',-6,a.i,'Full again');return}
   if(a.t==='ddump'&&int(a.i)&&t.bw[a.i]){t.bw[a.i]=null;if(t.dd&&t.dd.i===a.i)t.dd=null;return}
   if(a.t==='dserve'&&!m){const g=t.gs.find(g=>g.id===a.g);if(!g||g.st)return;g.st=1;const s=a.n?-1:spare(t,g);if(s>=0){const b=t.bw[s];const sc1=fit5(b.v,want(g.f,g.ty));if(--b.n<=0){t.bw[s]=null;if(t.dd&&t.dd.i===s)t.dd=null}vJob(who,b.d,['dipm_dunk'],{g:g.id,sp:sc1,fx:g.f});return}
    vJob(who,'f'+g.f,['dipm_mix',['dipm_whisk','dipm_crush','dipm_drizzle','dipm_dunk'][g.id%4]],{g:g.id,fi:g.f,fx:g.f,w:want(g.f,g.ty),hs:g.ty==='hush'?1:0,ft:freeT()})}},
  made(m,q,who,t){const x=vx(),g=t.gs.find(g=>g.id===m.g);if(!g)return;if(m.sp!==undefined){tally('dipmspare');pay1(g,t,m.id,Math.min(100,Math.round(m.sp*.75+q*.25+vup('whisk')*.5)),x,.92);return}
   const w=want(g.f,g.ty),v=m.vec||w.map((c,i)=>clamp(c+((m.sd>>i)%3-1)*(100-m.s[0])*.045,0,10)),b=m.bb!==undefined?m.bb:P.foods[g.f].bs.find(openB)??0,mq=m.vec?Math.min(fit5(v,w),m.s[0]):m.s[0],good=P.foods[g.f].bs.includes(b),Q=clamp(Math.round(mq*.75+m.s[1]*.25+vup('whisk')+(good?0:-8)),0,100),dip=nearest(v,b,x);keep(t,x,dip,v,Q);pay1(g,t,dip,Q,x)},
  drop(m,t){const g=t.gs.find(g=>g.id===m.g);if(g)g.st=0},
  work(job,q,t){const x=vx();if(job==='catch'){if(t.dd&&t.dd.a<3.4){t.dd=null;t.sv++;return true}if(t.ev[0]){venueEvent(t.ev[0]);return true}return false}
   if(job==='shelf'){const i=t.bs.findIndex((n,i)=>x.bt[i]&&n<=1);if(i<0)return false;t.bs[i]=crate();return true}
   if(job==='dunk'){const g=t.gs.find(g=>!g.st&&spare(t,g)>=0);if(!g)return false;const s=spare(t,g),b=t.bw[s];if(--b.n<=0){t.bw[s]=null;if(t.dd&&t.dd.i===s)t.dd=null}pay1(g,t,b.d,Math.round(fit5(b.v,want(g.f,g.ty))*.8+q*.15),x,.92);return true}
   if(job==='mix'){const g=t.gs.find(g=>!g.st);if(!g)return false;this.made({id:'f'+g.f,g:g.id,fi:g.f,s:[q-10,q-8],sd:rnd(999)},q-9,0,t);return true}return false},
  close(t,x){let s=0;x.bt.forEach(q=>s+=Math.round(price(q,x)*6*brand(q,x)));t.day1=Math.round(s);if(s>0)S.coins+=t.day1},sum:t=>t.dn+' foods dipped, '+t.sold+' bottles sold'+(t.day1?', '+num(t.day1)+' coins from shops in town':'')}});
P.launch=d=>Math.round(vVal('dipm',d)*9/10)*10;
}
