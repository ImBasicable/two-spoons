// ---------- food truck rules: pack in the lobby, drive there, then cook, call and crank ----------
{
const D=PL_truck,IT=D.items,PC=D.piece,N0=D.spots.length,GK=Object.keys(D.gear);
D.dim=()=>{const l=wup('truck','shelf');return[5+(l+1>>1),4+(l>>1)]};
D.cells=p=>{let c=PC[p.k][1];for(let i=0;i<p.r;i++)c=c.map(([x,y])=>[-y,x]);const a=Math.min(...c.map(q=>q[0])),b=Math.min(...c.map(q=>q[1]));return c.map(([x,y])=>[x-a+p.x,y-b+p.y])};
D.fits=(l,p,W0,H0)=>{const used=new Set(l.flatMap(q=>D.cells(q).map(c=>c.join())));return D.cells(p).every(([x,y])=>x>=0&&y>=0&&x<W0&&y<H0&&!used.has(x+','+y))};
D.have=(x,k)=>!PC[k][3]||x.ow[k]?PC[k][4]:0;D.num=(l,k)=>l.filter(p=>p.k===k).length;
// packs everything useful by itself: one of each cooker first, then gas and food, then the nice things
D.auto=x=>{const[W0,H0]=D.dim(),l=[],put=k=>{if(D.num(l,k)>=D.have(x,k))return;for(let y=0;y<H0;y++)for(let X=0;X<W0;X++)for(let r=0;r<4;r++){const p={k,x:X,y,r};if(D.fits(l,p,W0,H0)){l.push(p);return}}};['g','f','gas','p','o','c','crate','bat','roof','till','fan','sauce','sign','lights','speak','gnome','crate','gas','g','o','f','p','crate','c','bat','crate','gas'].forEach(put);return l};
D.cond=(i,day=S.day)=>{const s=D.spots[i],h=seedOf0('w'+day)%100,h2=seedOf0(i+'f'+day*7),w=!s.sky?'clear':h<46?'clear':h<60?'rain':h<71?'wind':h<82?'heat':h<92?'fog':'snow';return{w,fe:h2%6===0?1:0,rv:s.k<3?0:Math.min(3,(h2>>>3)%(s.cr>3?4:3))}};
D.mul=x=>1+(Object.keys(x.sk).length+Object.keys(x.pa).length)*.001;
D.cookQ=o=>clamp(Math.round((o.a<1?100-(1-o.a)*200:o.a<=1.4?100:100-(o.a-1.4)*120)-(o.m?0:22)),10,100);
const pc=k=>D.num(S.vn.pk,k),say=(k,g,t)=>vSay(k,-2,Math.max(0,S.vn.gs.indexOf(g))+1,t),loves=(t,id)=>IT[id].f===D.spots[t.sp].love||(D.love[t.c.w]||[]).includes(IT[id].f),
 pick=t=>{const l=vOpen('truck').filter(k=>t.sl.some(s=>s.g===IT[k].g)),a=l.filter(k=>loves(t,k)),p=(a.length&&Math.random()<.42?a:l).sort((a,b)=>IT[b].v-IT[a].v);return Math.random()<.6?p[rnd(Math.ceil(p.length*.4))]:choose(p)},
 road=len=>{const ob=[],r=wRank('truck');for(let p=.16;p<.94;p+=len>9?.1:.14){const a=Math.random();ob.push({p:Math.round(p*100)/100,l:rnd(3),k:a<.3?'coin':a<.52?'fan':a<.8?'hole':r>=2?'duck':'coin',d:0})}return{t:len,len,l:1,ob}};
addPlace('truck',{prod:IT,base:26,tune:[.55,600],pay:.5,calm:'stools2',party:'Street party',book:'Truck dishes made',
 clean:(q,n,each)=>{const r={sp:n(q.sp,N0-1),sv:{},ow:{},pk:[],pa:{},pt:[0,24],sk:{},st:[]};each(q.sv,k=>/^\d{1,2}$/.test(k)&&+k<N0,(k,v)=>{if(n(v,9999))r.sv[k]=n(v,9999)});each(q.ow,k=>own(PC,k)&&PC[k][3]>0,k=>r.ow[k]=1);each(q.pa,k=>/^\d{1,2}$/.test(k)&&+k<48&&D.paint[k].p>0,k=>r.pa[k]=1);each(q.sk,k=>/^\d{1,2}$/.test(k)&&+k<D.stick.length,k=>r.sk[k]=1);
  if(Array.isArray(q.pt))r.pt=[0,1].map(i=>{const v=n(q.pt[i],47);return D.paint[v].t==='cp'[i]&&(!D.paint[v].p||r.pa[v])?v:i*24});
  if(Array.isArray(q.pk))for(const p of q.pk.slice(0,30))if(p&&typeof p==='object'&&own(PC,p.k)&&D.num(r.pk,p.k)<D.have(r,p.k)){const z={k:p.k,x:n(p.x,9),y:n(p.y,9),r:n(p.r,3)};if(D.fits(r.pk,z,8,7))r.pk.push(z)}
  if(Array.isArray(q.st))for(const p of q.st.slice(0,16))if(Array.isArray(p)&&r.sk[p[0]]&&Number.isFinite(p[1])&&Number.isFinite(p[2]))r.st.push([n(p[0],99),clamp(Math.round(p[1]),-100,100),clamp(Math.round(p[2]),-92,-6)]);return r},
 shop(a,buy){const x=W('truck').x,i=a.i,ok=Number.isInteger(i)&&i>=0,r=wRank('truck'),[W0,H0]=D.dim();
  if(a.t==='tspot'&&ok&&i<N0&&r>=D.spots[i].k)x.sp=i;if(a.t==='tauto')x.pk=D.auto(x);if(a.t==='tclear')x.pk=[];if(a.t==='ttake'&&ok&&i<x.pk.length)x.pk.splice(i,1);
  if(a.t==='tbuy'&&own(PC,a.k)&&PC[a.k][3]&&!x.ow[a.k]&&r>=PC[a.k][2]&&buy(PC[a.k][3])){x.ow[a.k]=1;wGain('truck',10)}
  if(a.t==='tput'&&own(PC,a.k)&&D.num(x.pk,a.k)<D.have(x,a.k)&&[a.x,a.y,a.r].every(v=>Number.isInteger(v)&&v>=0&&v<10)&&a.r<4){const p={k:a.k,x:a.x,y:a.y,r:a.r};if(D.fits(x.pk,p,W0,H0))x.pk.push(p)}
  if(a.t==='tpaint'&&ok&&i<48){const p=D.paint[i];if(p.p&&!x.pa[i]){if(r<p.rank||!buy(p.p))return;x.pa[i]=1;wGain('truck',8)}x.pt['cp'.indexOf(p.t)]=i}
  if(a.t==='tstbuy'&&ok&&i>=N0&&i<D.stick.length&&!x.sk[i]&&r>=D.stick[i][3]&&buy(D.stick[i][2])){x.sk[i]=1;wGain('truck',6)}
  if(a.t==='tstick'&&ok&&x.sk[i]&&x.st.length<16&&Number.isFinite(a.x)&&Number.isFinite(a.y))x.st.push([i,clamp(Math.round(a.x),-100,100),clamp(Math.round(a.y),-92,-6)]);if(a.t==='tpeel'&&ok&&i<x.st.length)x.st.splice(i,1)},
 ven:{ev:{ticket:['A parking warden!','Offer a snack',14],selfie:['Somebody wants a photo','Say cheese',10],pigeon:['A pigeon on the counter','Shoo, politely',9],drum:['A street drummer joins in','Drum along',16],dogq:['A dog is in the queue','Take his order',13],wallet:['A lost wallet','Give it back',18],mayor2:['The mayor is hungry','Wave the mayor over',24],flat:['A squeaky tyre','Give it a kick',11]},
  hurry:.0088,pace:{cook:2.6,hand:8,crank:3.5,call:6},seats:()=>4+vup('queue'),
  gap(){const t=S.vn,s=D.spots[t.sp];return Math.max(1.6,(7+rnd(3))/(.62+t.cr/85)/(.85+s.cr*.08)/(pc('roof')?1:D.sky[t.c.w][2])/(t.c.fe?1.25:1)/(1+vup('fame')*.06)/(pc('sign')?1.1:1))},
  item:id=>id==='gas'?{n:'A fresh gas bottle',k:'bolt',c:'#5ab4f0',v:0,rank:0}:id==='horn'?{n:'Honk to the beat',k:'star',c:'#ffc83e',v:0,rank:0}:undefined,
  open(t,x){if(wRank('truck')<D.spots[x.sp].k)x.sp=0;const[W0,H0]=D.dim();if(!x.pk.some(p=>GK.includes(p.k)&&p.k!=='c')||x.pk.some(p=>D.cells(p).some(([a,b])=>a>=W0||b>=H0)))x.pk=D.auto(x);t.pk=x.pk.map(p=>({...p}));t.sp=x.sp;t.c=D.cond(x.sp);t.sl=[];for(const k of GK)for(let i=0;i<pc(k)*('go'.includes(k)?2:1)&&t.sl.length<8;i++)t.sl.push({g:k,o:null});if(!t.sl.some(s=>'gf'.includes(s.g)))t.sl.splice(7,1,{g:'g',o:null});t.pa=[];t.st=26+pc('crate')*10;t.gas=100;t.gb=1+pc('gas');t.bat=100;t.cr=45;t.mu=0;t.hk=0;t.rs=0;t.rt=30+rnd(15);t.np=[];t.nt=12;t.meals=0;t.won=0;t.mv=wRank('truck')>=5&&Math.random()<.35?85+rnd(40):0;t.dr=road(11)},
  guest(t){if(t.dr)return null;const g=newGuest({x:-2,y:t.gs.length+1,id2:pick(t),sc:rnd(Math.min(6,3+(wRank('truck')>>2))),ck:0,rv:0,hv:''});return g},
  live(dt,t,x){
   if(t.dr){const d=t.dr;d.t-=dt;const u=1-d.t/d.len;for(const o of d.ob)if(!o.d&&o.p<=u){o.d=1;if(o.l!==d.l){if(o.k==='duck')o.d=2;continue}if(o.k==='coin'){const v=vMoney(4*(1+wRank('truck')*.06)*(1+vup('tyre2')*.25));vSay('pay',-4,o.l,'+'+v)}else if(o.k==='fan'){t.cr=Math.min(100,t.cr+9);vSay('love',-4,o.l)}else if(o.k==='hole'){t.st=Math.max(6,t.st-1);t.cr=Math.max(10,t.cr-5+Math.min(4,vup('tyre2')));vSay('bad',-4,o.l,'Bump!')}else if(o.k==='duck'){t.cr=Math.max(10,t.cr-8);vSay('bad',-4,o.l,'Quack! Sorry!')}}
    t.next=Math.max(t.next,.6);for(const g of t.gs)g.busy=1;if(d.t<=0){t.dr=null;news(t.t<20?'Parked! Welcome to '+D.spots[t.sp].n:'New corner, same queue!','good')}return}
   if(t.mv&&t.t>t.mv&&t.t<t.len-30){t.mv=0;t.dr=road(7);news('Move along, please! A quick trip round the block','warn');return}
   const cold=t.sl.filter(s=>s.o&&s.g==='c').length,fl=t.sl.filter(s=>s.o&&s.g!=='c'&&s.o.a<1.6).length,dead=t.bat<=0;
   t.gas=Math.max(0,t.gas-dt*fl*.62*(1-vup('gas2')*.06));t.bat=Math.max(0,t.bat-dt*(.42+cold*.35+(t.mu?.5:0))*(pc('bat')?1/(1+pc('bat')*.45):1)*(1-vup('bat2')*.06));if(dead&&t.mu)t.mu=0;
   t.cr=clamp(t.cr-dt*(t.c.w==='fog'?1.15:.85)+(t.mu?dt*(pc('speak')?1.9:1):0),5,100);t.hk=Math.max(0,t.hk-dt);if(t.rs>0){t.rs-=dt;if(t.rs<=0){t.st+=15;t.rs=0;vSay('make',480,300,'+15 portions')}}
   for(const s of t.sl)if(s.o){const G=D.gear[s.g];if(s.g==='c'?!dead:t.gas>0||s.o.a>=1)s.o.a=Math.min(3,s.o.a+dt/G[1]*(1+vup('hot2')*.04)*(pc('fan')?1.12:1))}
   if(t.c.rv){t.rt-=dt;if(t.rt<=0){t.rt=(38+rnd(20))/t.c.rv;const l=t.gs.filter(g=>!g.ck&&!g.rv&&!g.hv);if(l.length&&t.t<t.len){const g=l[l.length-1];g.rv=11;vSay('oops',-2,t.gs.indexOf(g)+1,'Ooh, over there…')}}}
   if(t.c.w==='wind'||t.c.fe){t.nt-=dt;if(t.nt<=0&&t.np.length<5){t.nt=t.c.w==='wind'?8:13;for(let i=0;i<3;i++)t.np.push({i:S.nid++,s:rnd(999),t:7+i})}for(const p of t.np)p.t-=dt;t.np=t.np.filter(p=>p.t>0)}
   for(const g of t.gs.slice()){g.busy=!!g.hv;if(g.rv>0){g.rv-=dt;if(g.rv<=0){g.rv=0;g.gone=1;news('A rival truck got one of your guests','warn');vLeave(g,1);t.pa=t.pa.filter(p=>p.g!==g.id)}}if(!g.busy){if(dead)g.pat-=dt*.006;if(!pc('roof')&&(t.c.w==='rain'||t.c.w==='snow'))g.pat-=dt*.0022;if(pc('lights'))g.pat=Math.min(1,g.pat+dt*.0011)}}},
  start(g,t){if(!g||g.ck||g.hv||t.st<=0)return false;const s=t.sl.find(s=>!s.o&&s.g===IT[g.id2].g);if(!s)return false;g.ck=1;g.rv=0;t.st--;s.o={i:S.nid++,id:g.id2,g:g.id,a:0,m:0};return true},
  mid(s){const w=.09+vup('mid2')*.007;if(!s||!s.o||s.o.m||s.o.a<.5-w||s.o.a>.5+w*2.6)return false;s.o.m=1;vSay('sizz',-3,S.vn.sl.indexOf(s),D.gear[s.g][2]+'!');return true},
  lift(s,t,q){if(!s||!s.o)return false;const o=s.o,v=q||D.cookQ(o),i=t.sl.indexOf(s);if(o.a<.75)return false;s.o=null;const g=t.gs.find(g=>g.id===o.g);if(v<35){if(g)g.ck=0;vSay('bin',-3,i,'Burnt!');return true}t.pa.push({i:o.i,id:o.id,g:o.g,q:v});if(t.pa.length>8)t.pa.shift();vSay(v>=95?'good':'ok',-3,i,v>=95?'Perfect!':'');return true},
  whose(p,t){return t.gs.find(g=>g.id===p.g&&!g.hv)||t.gs.find(g=>!g.hv&&!g.ck&&g.id2===p.id)},
  serve(g,q,p,t){const x=vx(),s=D.spots[t.sp],lv=loves(t,p.id);g.q=Math.round(p.q*.5+q*.5);g.hv='';let m=(.35+g.q/130)*(q>=92?1.1+vup('sauce3')*.02:1)*(q>=80&&pc('sauce')?1.08:1)*(lv?1.15+vup('fest2')*.03:1)*(t.c.fe?1.2:1)*(1+vup('price6')*.04)*(1-s.fee*.01)*(pc('till')?1.06:1)*(pc('gnome')?1.05:1)*D.mul(x)*(1+s.cr*.02);g.paid=vVal('truck',p.id)*m*vParty();const i=t.gs.indexOf(g)+1;vMoney(g.paid,-2,i,g);vMade(p.id,g.q);wGain('truck',7);t.meals++;t.cr=Math.min(100,t.cr+3);vJoy(g.q>=88?8:4);vSay(g.q>=88?'good':'ok',-2,i,lv?'My favourite!':'');vLeave(g)},
  act(a,who,t,x){const g=t.gs.find(g=>g.id===a.g),s=Number.isInteger(a.i)&&a.i>=0&&a.i<t.sl.length?t.sl[a.i]:null,m=t.mk[who];
   if(t.dr){if(a.t==='tlane'&&[0,1,2].includes(a.l))t.dr.l=a.l;if(a.t==='tbeep'){const u=1-t.dr.t/t.dr.len;for(const o of t.dr.ob)if(o.k==='duck'&&!o.d&&o.p-u<.34)o.d=2;vSay('ring',-4,t.dr.l)}return}
   if(a.t==='tcook')this.start(g,t);else if(a.t==='tmid')this.mid(s);else if(a.t==='tlift')this.lift(s,t);else if(a.t==='tcrank'){t.bat=Math.min(100,t.bat+clamp(+a.v||0,0,5))}else if(a.t==='tmusic')t.mu=t.mu||t.bat<=0?0:1;
   else if(a.t==='trest'){const c=20+wRank('truck')*7;if(t.st<=10&&!t.rs&&S.coins>=c){S.coins-=c;t.rs=7;news('A scooter is on its way with food','good')}}
   else if(a.t==='tsamp'&&g&&g.rv>0){g.rv=0;g.pat=Math.min(1,g.pat+.2+vup('sample2')*.04);t.won++;tally('samples');vJoy(4);say('love',g)}
   else if(a.t==='tnap'){const p=t.np.find(p=>p.i===a.p);if(p){t.np=t.np.filter(q=>q!==p);tally('napkins');vJoy(2);t.cr=Math.min(100,t.cr+1)}}
   else if(m)return;else if(a.t==='thonk'&&t.hk<=0){t.hk=15;vJob(who,'horn',['truck_honk'],{})}else if(a.t==='tgas'&&t.gb>0&&t.gas<40)vJob(who,'gas',['truck_gas'],{});
   else if(a.t==='tserve'){const p=t.pa.find(p=>p.i===a.p),g=p&&this.whose(p,t);if(!g)return;t.pa=t.pa.filter(q=>q!==p);g.hv=who;g.rv=0;const l=[0,1,2,3,4,5].filter(i=>i!==g.sc).sort(()=>Math.random()-.5).slice(0,2).concat(g.sc).sort(()=>Math.random()-.5);vJob(who,p.id,['truck_sauce','truck_wrap'],{g:g.id,p,sc:g.sc,l,hi:wRank('truck')<=2?1:0})}},
  made(m,q,who,t){if(m.id==='horn'){const v=(10+q*.2)*(1+vup('horn2')*.08)*(t.c.w==='fog'?1.6:1);t.cr=Math.min(100,t.cr+v);t.next=Math.min(t.next,1);if(q>=88)tally('honks');vSay(q>=75?'gold':'ok',480,250,q>=75?'They are coming!':'Honk…');return}
   if(m.id==='gas'){if(t.gb>0){t.gb--;t.gas=60+q*.4;vSay('good',480,250,'Flames are back')}return}const g=t.gs.find(g=>g.id===m.g);if(g)this.serve(g,q,m.p,t)},
  drop(m,t){const g=t.gs.find(g=>g.id===m.g);if(g&&m.p){g.hv='';t.pa.push(m.p)}},
  work(job,q,t){if(t.dr)return false;if(job==='cook'){const s=t.sl.find(s=>s.o&&s.o.a>=1);if(s)return this.lift(s,t,Math.min(93,q));if(t.sl.some(s=>this.mid(s)))return true;return t.gs.some(g=>this.start(g,t))}
   if(job==='hand'){for(const p of t.pa){const g=this.whose(p,t);if(g){t.pa=t.pa.filter(z=>z!==p);this.serve(g,q-8,p,t);return true}}return false}
   if(job==='crank'){if(t.gas<25&&t.gb>0){t.gb--;t.gas=90;return true}if(t.bat<70){t.bat+=7;return true}return false}
   if(job==='call'){const g=t.gs.find(g=>g.rv>0&&g.rv<6);if(g){g.rv=0;g.pat=Math.min(1,g.pat+.15);say('love',g);return true}if(t.cr<50){t.cr+=6;return true}}return false},
  close(t,x){const i=t.sp,s=D.spots[i],n=x.sv[i]=(x.sv[i]||0)+1;if(!x.sk[i]){x.sk[i]=1;S.gems+=2;news('New sticker: '+s.n+'! +2 spoons','stick')}else if(n===10||n===40){S.gems+=n/10+2;news(s.n+' loves your truck!','stick')}},
  sum:t=>t.meals+' dishes through the window, '+t.won+(t.won===1?' guest':' guests')+' won back'}});
}
