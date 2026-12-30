// ================= bakery =================
{const B=PL_bakery,I=B.items,F=B.F,W1=()=>W('bakery').x;
const fam=id=>F[I[id].f],isBread=id=>fam(id)[5]===1&&!['swirl','crois','feast'].includes(I[id].f),isSweet=id=>['cookie','muffin','swirl','tart','choux','slice','syrup','mac','layer','feast'].includes(I[id].f);
const boardN=()=>4+wup('bakery','menu'),cap=()=>16+vup('glass')*5,rzN=()=>3+vup('rise'),ovN=()=>3+vup('shelf'),stock=t=>Object.values(t.wi).reduce((s,p)=>s+p.n,0);
// the starter: how happy it is (0 to 1), its age in fed days, and its title
const age=x=>B.AGE.filter(a=>x.st.a>=a[0]).length-1,happy=x=>Math.min(1,x.st.h/100)*(.5+Math.min(.5,age(x)*.035));
const cleanNm=v=>typeof v!=='string'?'':Array.from(v.normalize('NFC').replace(/[^\p{L}\p{M}\p{N} '’-]/gu,'').replace(/\s+/g,' ').trim()).slice(0,16).join('').trim();
const boardFix=x=>{const op=vOpen('bakery');x.board=x.board.filter(k=>op.includes(k)).slice(0,boardN());const rest=op.filter(k=>!x.board.includes(k)).sort((a,b)=>I[b].v-I[a].v);while(x.board.length<boardN()&&rest.length){const fs=x.board.map(k=>I[k].f),i=rest.findIndex(k=>!fs.includes(I[k].f));x.board.push(rest.splice(i<0?0:i,1)[0])}};
const pats=()=>B.P.map((p,i)=>i).filter(i=>B.P[i].rank<=wRank('bakery'));
const fits=(w,id,p)=>w===id||w==='~warm'&&p.w>0||w==='~sweet'&&isSweet(id)||w==='~bread'&&isBread(id);
const take=(w,t)=>Object.keys(t.wi).filter(id=>t.wi[id].n>0&&fits(w,id,t.wi[id])).sort((a,b)=>vVal('bakery',b)-vVal('bakery',a))[0];
// what a painted cake is worth to somebody who asked for something. 0 to 100
const cakeQ=(c,w)=>{const d=c.d.match(/.{3}/g)||[],k=d.filter(q=>q.charCodeAt(0)-65===w.k).length,xs=d.map(q=>B.un(q[1])),ys=d.map(q=>B.un(q[2])),wide=d.length>2&&Math.max(...xs)-Math.min(...xs)+Math.max(...ys)-Math.min(...ys)>34;return Math.round((c.b===w.b?30:0)+40*Math.min(1,k/w.n)+(c.s?12:0)+(new Set(d.map(q=>q[0])).size>1?9:0)+(wide?9:0))};
const A64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';B.ch=v=>A64[clamp(Math.round(v),0,63)];B.un=c=>A64.indexOf(c);
Object.assign(B,{boardN,cap,rzN,ovN,stock,age,happy,cleanNm,cakeQ,take,isBread,isSweet,fam,ovXY:i=>[757+i%2*122,187+Math.floor(i/2)*84],rzXY:i=>[381+i*55,206],gXY:(i,n)=>[46+i*Math.min(68,640/Math.max(1,n)),532],code:c=>c.b+'|'+c.s+'|'+c.d,
 tol:t=>.13*(1+vup('therm')*.06),tolR:()=>.16*(1+vup('cloth')*.06),best:k=>Math.max(...W1().board.map(q=>vVal('bakery',q)))});
const push=(t,k,n,q)=>{const p=t.wi[k]||(t.wi[k]={n:0,q:0,w:0}),n1=Math.min(n,Math.max(0,cap()-stock(t)));if(n1>0){p.q=Math.round((p.q*p.n+q*n1)/(p.n+n1));p.n+=n1;p.w=45}return n1};
const avg=l=>Math.round(l.reduce((a,b)=>a+b,0)/Math.max(1,l.length));
addPlace('bakery',{prod:I,base:14,tune:[.59,52],pay:.58,calm:'crumbs',party:'Golden hour',book:'Different things baked',
 clean:(q,n,each)=>{const s=q.st&&typeof q.st==='object'?q.st:{},r={board:Array.isArray(q.board)?[...new Set(q.board.filter(k=>typeof k==='string'&&own(I,k)))].slice(0,10):[],st:{n:cleanNm(s.n)||'Bubbles',a:n(s.a,99999),h:Number.isFinite(s.h)?n(s.h,100):60,d:n(s.d,1e6)},sc:{},fp:Number.isInteger(q.fp)&&q.fp>=0&&q.fp<B.P.length?q.fp:-1,des:Array.isArray(q.des)?q.des.filter(B.okD).slice(0,12):[],ck:n(q.ck,1e6)};each(q.sc,k=>/^\d{1,2}$/.test(k)&&+k<B.P.length,(k,v)=>r.sc[+k]=n(v,100));return r},
 shop(a){const x=W1();if(a.t==='kboard'&&vHas('bakery',a.k)&&own(I,a.k)){const i=x.board.indexOf(a.k);if(i>=0){if(x.board.length>1)x.board.splice(i,1)}else{x.board.push(a.k);while(x.board.length>boardN())x.board.shift()}}
  if(a.t==='kname'){const v=cleanNm(a.v);if(v)x.st.n=v}if(a.t==='kpat'&&Number.isInteger(a.k)&&B.P[a.k]&&B.P[a.k].rank<=wRank('bakery'))x.fp=x.fp===a.k?-1:a.k;if(a.t==='kdel'&&Number.isInteger(a.i)&&a.i>=0&&a.i<x.des.length)x.des.splice(a.i,1)},
 ven:{ev:B.E,hurry:.0118,pace:{dough:12,oven:3.4,sell:3.6,deco:15},seats:()=>4+vup('queue'),gap:()=>(wRank('bakery')<2?6.5+rnd(4):4.4+rnd(4))/(1+vup('door')*.08),
  item:id=>id==='~feed'?{id,n:'Feed '+W1().st.n,k:'wheat',c:'#f4dca8',cs:['#fff0cc','#9ad4f4'],v:1,rank:0,f:'loaf'}:undefined,
  open(t,x){boardFix(x);t.wi={};t.rz=Array(6).fill(null);t.ov=Array(6).fill(null);t.wr=[];t.wo=[];t.ck={b:0,s:'',d:'',h:[]};t.bk=0;t.cn=0;t.fed=x.st.d===S.day&&S.day>0?1:0;x.board.slice(0,2).forEach(k=>t.wi[k]={n:3,q:80,w:20})},
  guest(t){const x=W1(),r=wRank('bakery'),ks=Object.keys(B.G).filter(k=>B.G[k][2]<=r&&k!=='norm'&&(k!=='cake'||t.gs.filter(g=>g.ty==='cake').length<2)),ty=t.n+t.sad+t.gs.length<2||Math.random()<.5?'norm':choose(ks),b=()=>choose(x.board),a=b();let l=[a];
   if(ty==='norm'&&r>=1&&Math.random()<.4)l.push(b());if(ty==='gran')l=[a,b(),b()];if(ty==='office')l=[a,a,a];if(ty==='warm')l=['~warm'];if(ty==='kid')l=x.board.some(isSweet)?['~sweet','~sweet'].slice(0,1+rnd(2)):[a];if(ty==='crust')l=x.board.some(isBread)?['~bread','~bread']:[a];
   const g=newGuest({ty,l:l.map(w=>({w,k:0})),sum:0,qs:0});if(ty==='cake'){g.l=[];g.ar='norm';g.ck={b:rnd(Math.min(8,3+r)),k:rnd(Math.min(24,6+r)),n:3+rnd(Math.min(5,1+Math.floor(r/6)))}}return g},
  live(dt,t,x){const lift=1+happy(x)*.25;for(const p of t.rz)if(p)p.v+=dt/14*lift;t.ov.forEach((o,i)=>{if(!o)return;const was=o.b;o.b+=dt/fam(o.k)[7]*[1,1.08,.94][Math.floor(i/2)];if(was<1.75&&o.b>=1.75)vSay('oops',...B.ovXY(i),'Burning!')});
   for(let i=0;i<rzN()&&t.wr.length;i++)if(!t.rz[i])t.rz[i]={...t.wr.shift(),v:0};for(let i=0;i<ovN()&&t.wo.length;i++)if(!t.ov[i]){t.ov[i]={...t.wo.shift(),b:0};vSay('go',...B.ovXY(i))}
   for(const k in t.wi){const p=t.wi[k];p.w=Math.max(0,p.w-dt);if(!p.n&&!x.board.includes(k))delete t.wi[k]}
   t.ev.forEach((e,i)=>{e.x=i?870:700;e.y=440});t.gs.forEach((g,i)=>{[g.x,g.y]=B.gXY(i,t.gs.length);if(g.ck)g.pat=Math.min(1,g.pat+dt*.0045);else if(wRank('bakery')<2)g.pat=Math.min(1,g.pat+dt*.003)})},
  fin(i,who,t,q){const p=t.rz[i];if(!p||p.v<.6)return false;const f=fam(p.k),d=Math.max(0,Math.abs(p.v-1.05)-B.tolR()),rq=Math.round(clamp(104-d*150,12,100)),it={k:p.k,sd:p.sd,s:[...p.s,rq]};t.rz[i]=null;
   if(q!==undefined){it.s.push(q);if(f[6]==='bakery_score')it.pt=choose(pats());t.wo.push(it);return true}
   if(rq<45)vSay('bad',...B.rzXY(i),p.v>1?'It fell flat':'Too early');else vSay('good',...B.rzXY(i),rq>=95?'Perfectly risen':'');const o={it};if(f[6]==='bakery_score'){const x=W1();o.pt=x.fp>=0&&B.P[x.fp].rank<=wRank('bakery')&&Math.random()<.6?x.fp:choose(pats());it.pt=o.pt}vJob(who,p.k,[f[6]],o);return true},
  out(i,t){const o=t.ov[i];if(!o)return false;if(o.b<.55){vSay('bad',...B.ovXY(i),'Still raw');return false}const over=stock(t)+4+vup('batch')-cap();if(over>0){let back=0;for(let j=0;j<over;j++){const k=Object.keys(t.wi).filter(k=>t.wi[k].n>0).sort((a,b)=>t.wi[b].n-t.wi[a].n)[0];if(!k)break;t.wi[k].n--;back+=vVal('bakery',k)*.2}vMoney(back,178,150);vSay('ok',178,130,'Leftovers to the birds')}t.ov[i]=null;const bq=Math.round(clamp(100-Math.max(0,Math.abs(o.b-1.02)-B.tol(t))*170,5,100)),q=avg([...o.s,bq,bq]);if(bq>=97){tally('goldbake');vJoy(5)}
   const n=push(t,o.k,4+vup('batch'),q);if(o.pt!==undefined)t.wi[o.k].pt=o.pt;vMade(o.k,q,Math.max(1,n));tally('loaves',n);t.bk+=n;vSay(bq>=97?'gold':bq>=60?'make':'bad',...B.ovXY(i),bq>=97?'Golden!':o.b>1?'A bit dark':'A bit pale');return true},
  sell(g,t){if(!g||g.ck)return false;let did=0;for(const o of g.l){if(o.k)continue;const id=take(o.w,t);if(!id)continue;const p=t.wi[id];p.n--;o.k=id;did++;let m=(.3+p.q/125)*(1+vup('flour')*.04)*(p.w>0?1.15:1)*(1+happy(W1())*(.1+vup('jar')*.02));if(p.pt!==undefined&&(W1().sc[p.pt]||0)>=88)m*=1.08+vup('blade')*.02;if(g.ty==='gold')m*=p.q>=85?2:.8;if(g.ty==='office')m*=1.12;g.sum+=vVal('bakery',id)*m;g.qs+=p.q}
   if(!did){vSay('ok',g.x,g.y-60,'Not in the window yet');return false}if(g.l.every(o=>o.k)){g.q=g.qs/g.l.length;g.paid=g.sum*vParty();vMoney(g.paid,g.x,g.y-50,g);vJoy(g.q>=85?6:3);vLeave(g)}else{g.pat=Math.min(1,g.pat+.25);vSay('ok',g.x,g.y-60)}return true},
  cake(g,t,q){if(!g||!g.ck)return false;const x=W1();g.q=q;g.paid=B.best()*3.1*(.25+q/110)*(1+vup('cakes')*.08)*vParty();vMoney(g.paid,g.x,g.y-50,g);wGain('bakery',14*q/100);t.cn++;x.ck++;if(q>=70)tally('cakeart');vJoy(q>=88?12:5);vSay(q>=88?'gold':q>=55?'good':'bad',480,200,q>=88?'They want to frame it!':q>=55?'A lovely cake':'Not what they asked for');vLeave(g);return true},
  drop(m,t){if(m.it)t.wo.push(m.it)},
  act(a,who,t,x){const g=t.gs.find(g=>g.id===a.g),i=Number.isInteger(a.i)?a.i:-1,m=t.mk[who],c=t.ck,free=()=>{if(m&&m.it)this.drop(m,t)};
   if(a.t==='kmk'&&x.board.includes(a.id)){if(t.wr.length+t.wo.length>2){news('Wait. Free a basket or the oven first','warn');return}free();vJob(who,a.id,fam(a.id)[2].split(' '))}
   else if(a.t==='kfin'&&t.rz[i]&&t.rz[i].v>=.6){free();this.fin(i,who,t)}else if(a.t==='kout')this.out(i,t);else if(a.t==='ksell')this.sell(g,t);
   else if(a.t==='kfeed'&&!t.fed&&!(m&&m.id==='~feed')){free();vJob(who,'~feed',['layer','stir'])}
   else if(a.t==='kbase'&&i>=0&&i<8)c.b=i;else if(a.t==='kpaint'&&typeof a.p==='string'&&/^[A-L](?:[\w-]{2}){2,30}$/.test(a.p)){if(c.s.length+a.p.length<=130&&c.s.split('.').length<12){c.s+=(c.s?'.':'')+a.p;c.h.push('s')}else vSay('bad',480,190,'No cream left on the brush')}
   else if(a.t==='kput'&&typeof a.p==='string'&&/^[A-X][\w-]{2}$/.test(a.p)){if(c.d.length<90){c.d+=a.p;c.h.push('d')}else vSay('bad',480,190,'The cake is full')}
   else if(a.t==='kundo'){const h=c.h.pop();if(h==='d')c.d=c.d.slice(0,-3);else if(h==='s')c.s=c.s.split('.').slice(0,-1).join('.')}else if(a.t==='kclr')t.ck={b:c.b,s:'',d:'',h:[]};
   else if(a.t==='kdone'&&g&&g.ck){const q=cakeQ(c,g.ck);if(!c.s&&!c.d){vSay('bad',480,190,'Decorate it first');return}this.cake(g,t,q);t.ck={b:0,s:'',d:'',h:[]}}
   else if(a.t==='kuse'&&B.okD(x.des[i])){const[b,s,d]=x.des[i].split('|');t.ck={b:+b,s,d,h:[...(s?s.split('.').map(()=>'s'):[]),...(d.match(/.{3}/g)||[]).map(()=>'d')]}}
   else if(a.t==='ksave'){const v=B.code(c);if(!B.okD(v)||!c.s&&!c.d)return;if(x.des.includes(v))return;if(x.des.length>=12){news('Your cake book is full. Remove a design between days','warn');return}x.des.push(v);news('Saved in your cake book','good')}},
  made(m,q,who,t){const x=W1();if(m.id==='~feed'){if(t.fed)return;t.fed=1;const a0=age(x);x.st.d=S.day;x.st.a++;x.st.h=Math.min(100,x.st.h+12+Math.round(q/6));tally('starterfed');wGain('bakery',10);vJoy(8);vSay('love',400,300);news(x.st.n+(q>=88?' burps happily':' says thank you'),'good');if(age(x)>a0){S.gems+=2;news(x.st.n+' is now called “'+B.AGE[age(x)][1]+'”! +2 spoons','stick')}return}
   if(m.it){m.it.s.push(q);if(m.pt!==undefined){x.sc[m.pt]=Math.max(x.sc[m.pt]||0,q);if(q>=88){tally('scored');m.it.ps=1}}t.wo.push(m.it);return}
   const it={k:m.id,sd:m.sd,s:[q]};if(fam(m.id)[5])t.wr.push(it);else t.wo.push(it);vSay(q>=88?'good':'ok',516,300)},
  work(job,q,t){const x=W1();if(job==='dough'){if(t.wr.length||t.wo.length||stock(t)>cap()*.55)return false;const nd={};for(const g of t.gs)for(const o of g.l)if(!o.k&&own(I,o.w))nd[o.w]=(nd[o.w]||0)+1;const busy=k=>[...t.rz,...t.ov].some(p=>p&&p.k===k),l=x.board.filter(k=>!(t.wi[k]&&t.wi[k].n)&&!busy(k)).sort((a,b)=>(nd[b]||0)-(nd[a]||0)),k=l[0];if(!k)return false;this.made({id:k,sd:rnd(9999)},q,'host',t);return true}
   if(job==='oven'){const i=t.ov.findIndex(o=>o&&o.b>=.98);if(i>=0&&this.out(i,t))return true;const j=t.rz.findIndex(p=>p&&p.v>=1);return j>=0&&t.wo.length<2?this.fin(j,'host',t,q):false}
   if(job==='sell'){const g=t.gs.slice().sort((a,b)=>a.pat-b.pat).find(g=>g.l.some(o=>!o.k&&take(o.w,t)));return g?this.sell(g,t):false}if(job==='deco'){const g=t.gs.find(g=>g.ck&&g.pat<.75);return g?this.cake(g,t,Math.round(q*.8)):false}return false},
  close(t,x){if(!t.fed)x.st.h=Math.max(10,x.st.h-9)},sum:t=>t.bk+' things baked'+(t.cn?', '+t.cn+(t.cn===1?' cake':' cakes')+' painted':'')}});
}
