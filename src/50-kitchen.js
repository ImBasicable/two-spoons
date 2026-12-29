// ---------- the playfield ----------
const screen=document.getElementById('cv').getContext('2d');let hits=[];
const PLUM='#4a2a48', WINE='#7a3a55', ROSE='#ff8f7a', PAPER='#fffaf0', LEAF='#5fc487';
const hit=(x,y,w,h,fn,o)=>hits.push({x,y,w,h,fn,...o});
const fit=(t,x,y,s,c,al,max)=>{g.font=`bold ${s}px "Trebuchet MS",Verdana,sans-serif`;const w=g.measureText(t).width;text(t,x,y,w>max?Math.max(8,s*max/w):s,c,al)};
const inside=(x,y,w,h)=>mx>=x&&mx<=x+w&&my>=y&&my<=y+h;
function btn(t,x,y,w,h,fn,hot,off){const ov=!off&&inside(x,y,w,h);shade(x+w/2,y+h,w*.5,7,.3);rr(x,y+3,w,h,h/2,off?'#a898a8':hot?'#c9473f':'#c98a5f');rr(x,y-(ov?1:0),w,h,h/2,off?'#cbbfca':hot?lin(0,y,0,y+h,'#ffa07f','#ec5f55'):lin(0,y,0,y+h,'#fffdf4','#ffe0b8'));fit(t,x+w/2,y+h/2+1,Math.min(17,h*.46),off?'#8a7a8a':hot?'#fff':WINE,'center',w-16);if(!off)hit(x,y,w,h,fn)}
const coin=(x,y,r)=>{el(x,y+r*.12,r,r,'#c9771e');el(x,y,r,r,rad(x-r*.3,y-r*.4,r*1.6,'#fff0a0','#ffc83e','#ee9a26'));el(x,y,r*.68,r*.68,null,'#d98a2499',r*.14);wet(x-r*.35,y-r*.45,r*.22,r*.12)};
const spoon=(x,y,s)=>at(x,y,s,.5,()=>{rr(-2.6,-2,5.2,17,2.6,lin(-3,0,3,0,'#ffe08a','#d98f28'));el(0,-7,7,9,rad(-2,-10,14,'#fffbd0','#ffcf4a','#d98f28'));wet(-2,-10,2,3,.3)});
const starI=(x,y,r,on=1)=>{g.beginPath();for(let i=0;i<=40;i++){const a=i/40*TAU-Math.PI/2,R=r*.8*(1+.26*cos(5*(a+Math.PI/2)));g.lineTo(x+cos(a)*R,y+sin(a)*R)}g.closePath();fl(on?rad(x-r*.3,y-r*.3,r*1.5,'#fff3a0','#ffc83e','#f09a2a'):'#e3cfc4')};
const hand=(x,y,p)=>at(x,y,p?.92:1,-.3,()=>{shade(4,26,16,8,.25);rr(-13,8,30,26,12,'#fff6ea');for(let i=0;i<3;i++)rr(-3+i*7,3,8,18,4,'#fff6ea');rr(-11,-14,9,32,4.5,'#fff6ea');rr(-19,10,12,9,4.5,'#fff6ea');st('M-11 8V-10a4.5 4.5 0 0 1 9 0V6M5 6v7M12 7v7','#d9a48c',1.8);rr(-12,30,28,9,4,'#ff8f7a');if(p)for(let i=0;i<5;i++)st(`M${-7+cos(-2.8+i*.6)*13} ${-13+sin(-2.8+i*.6)*13}l${cos(-2.8+i*.6)*7} ${sin(-2.8+i*.6)*7}`,'#ffb84a',3)});
const heat=(x,y,n,m)=>{for(let i=0;i<3;i++)at(x+i*12,y,.36,0,()=>pa('M0 16C-16 14 -14 -2 -4 -8C-4 -2 2 -4 1 -18C14 -8 17 14 0 16Z',i<=n?lin(0,-18,0,16,'#ffd04e','#f0563c'):'#e3d3c8'))};
const bottle=(x,y,s,c,tilt=0)=>at(x,y,s,tilt,()=>{pa('M-5 -44L5 -44L9 -26H-9Z',lin(-8,0,8,0,'#fff','#e8d3c4'));rr(-15,-28,30,10,5,'#fff6ea');rr(-19,-21,38,62,13,lin(-19,0,19,0,lt(c,.45),c,dk(c,.25)));rr(-15,-2,30,24,7,'#fffaf0dd');el(0,10,7,7,c);rr(-14,-16,5,44,2.5,'#ffffff77')});

// ---- decorations ----
const eqOf=k=>S&&S.eq&&S.eq[k]||FREE[k];
const WALLS={brick:['#f0a894','#ffd9b8','#f7bfa6','#ffdcc2'],sky:['#8fbfe0','#d3ecf5','#a9d2ea','#d8f0f8'],matcha:['#9cc48c','#e6f0c0','#b4d69c','#e0efc0'],night:['#3a2f6a','#7a5a9a','#4a3c7c','#6a529a']};
const TOPS={peach:['#ffc79a','#f09a78','#cf6f6c','#fff0d2','#ffd2a4','#f0a480'],walnut:['#a87058','#7a4a40','#56302f','#e0ab88','#b87c60','#8a5546'],marble:['#f4ecf2','#dccbd8','#b8a0b8','#ffffff','#f6eef4','#ddccda'],rose:['#ffb3c0','#ea8098','#bd5574','#ffe6ea','#ffc2cc','#f08fa4']};
const AWN={coral:['#ff8573','#fff4e2'],mintaw:['#6fcfb4','#fffbe8'],berry:['#b07ae0','#ffeaf6'],goldaw:['#f5b43c','#fff8dc']};
function friendAt(k,x,y,s=1){shade(x,y,30*s,7*s,.35);at(x,y,s,0,()=>{
  if(k==='cactus'){rr(-17,-26,34,28,8,lin(-17,0,17,0,'#ff9f7a','#d9604c'));rr(-20,-32,40,10,5,'#ffb48e');at(0,-30,1,sin(T*1.4)*.03,()=>{rr(-13,-42,26,46,13,lin(-13,0,13,0,'#a5e08a','#4f9f5c'));rr(-26,-32,11,20,5.5,'#7cc470');rr(-24,-20,16,8,4,'#7cc470');rr(15,-38,11,22,5.5,'#6cb468');rr(9,-24,15,8,4,'#6cb468');for(let i=0;i<9;i++)el(-7+(i%3)*7,-34+Math.floor(i/3)*11,1.3,1.8,'#f4ffd8');for(const q of[-1,1])el(q*5,-18,2,2.6,PLUM);st('M-3 -12Q0 -9 3 -12',PLUM,1.8);for(let i=0;i<5;i++)el(cos(i*1.257)*5,-43+sin(i*1.257)*4,4,4,'#ff9db8');el(0,-43,3,3,'#ffd66b')})}
  if(k==='fish'){el(0,-28,34,30,'#d8f2fa88');g.save();g.beginPath();g.ellipse(0,-28,31,27,0,0,TAU);g.clip();g.fillStyle=lin(0,-42,0,2,'#a8e0f4cc','#5aaedc');g.fillRect(-34,-42,68,50);crumbs(1,1,'#fff');for(let i=0;i<9;i++)el(-24+i*6,-3,5,3,['#ff9fb0','#ffd66b','#8fd6c0'][i%3]);const X=sin(T*.8)*15,D=cos(T*.8)>0?1:-1;at(X,-24+sin(T*2)*3,[D,1],0,()=>{pa(`M-8 0L-20 ${-8+sin(T*9)*2}L-17 0L-20 ${8+sin(T*9)*2}Z`,'#ff8a3c');el(0,0,12,8,rad(-3,-3,16,'#ffe08a','#ff9f3c','#e8682c'));el(6,-2,2.4,2.8,PLUM)});g.restore();el(0,-53,20,4.5,null,'#ffffffcc',3);wet(-18,-38,4,9,.4,.8)}
  if(k==='kitten'){const b=sin(T*1.6)*.03;at(0,0,[1+b,1-b],0,()=>{fur(0,-14,30,16,'#f3cf9a',{seed:71,len:6});fur(21,-20,15,13,'#f3cf9a',{seed:72,len:5});for(const q of[-1,1])pa(`M${21+q*10} -27l${q*5} -12l${-q*11} 5Z`,'#e8b878');st('M12 -19q4 4 7 0M23 -19q4 4 7 0',PLUM,2.2);el(21,-14,2.6,1.9,'#f0808f');fur(-24,-6,14,6,'#e8b878',{seed:73,len:5})});const p=(T*.5)%1;g.globalAlpha=1-p;text('z',36+p*14,-38-p*22,10+p*8,PLUM);g.globalAlpha=1}
  })}
function lightsAt(y){const k=eqOf('lights');g.strokeStyle='#8a5578';g.lineWidth=2.5;g.beginPath();g.moveTo(0,y-8);g.quadraticCurveTo(480,y+42,960,y-8);g.stroke();const Y=x=>y-8+25*(1-((x-480)/480)**2);
  if(k==='paper')[[70,'#ff8a6a'],[275,'#ffc65c'],[480,'#ff8a9e'],[685,'#ffc65c'],[890,'#ff8a6a']].forEach(([x,c])=>lantern(x,Y(x)+27,.62,c));
  if(k==='fairy')for(let i=0;i<25;i++){const x=20+i*38,c=['#ffd66b','#ff9fb0','#9fe0d0','#c9a8ff'][i%4],b=.45+.45*sin(T*2.4+i*1.7);glow(x,Y(x)+8,22,c,.3+b*.5);el(x,Y(x)+8,5.5,8,rad(x-1,Y(x)+5,11,'#fff',c))}
  if(k==='stars')for(let i=0;i<11;i++){const x=40+i*88,L=14+H(i)*26;st(`M${x} ${Y(x)}v${L}`,'#8a5578',1.6);glow(x,Y(x)+L+14,40,'#ffe08a',.3);at(x,Y(x)+L+14,1,sin(T+i)*.2,()=>starI(0,0,17))}
  if(k==='hearts')for(let i=0;i<9;i++){const x=48+i*108,b=.5+.5*sin(T*2+i);glow(x,Y(x)+22,48,'#ff7f9e',.3+b*.3);heart(x,Y(x)+22,.95+b*.08,1)}}
function wallTo(h){const k=eqOf('wall'),W=WALLS[k];bake('wall'+k,0,0,960,320,()=>{g.fillStyle=lin(0,0,0,320,W[0],W[1]);g.fillRect(0,0,960,320);for(let r=0;r<9;r++)for(let c=-1;c<13;c++){const x=c*80+(r%2)*40,y=r*36,v=H(r*17+c);rr(x+2,y+2,76,32,13,mix(W[2],W[3],v*.8));rr(x+8,y+5,62,3,1.5,'#ffffff22');if(k==='night'&&v>.72)starI(x+20+v*30,y+18,5+v*4)}g.fillStyle=lin(0,120,0,210,'#5a284044','#5a284000');g.fillRect(0,120,960,100)})}

// ---- customers ----
const EYES=['#5fc48a','#d07ac0','#e2a04a','#ffc65c','#7ac0e0'];const walkers={};let leaving=null;
const looks=(i,o)=>({kind:KINDS[i%KINDS.length],col:COLS[i%COLS.length],eye:EYES[i%5],wear:WEAR[i%WEAR.length],seed:i+1,...o});
function street(){
  g.fillStyle=lin(0,0,0,430,'#6b5bb0','#b97fc4','#ff9fa8','#ffd0a0');g.fillRect(0,0,960,440);
  for(let i=0;i<24;i++){const a=.3+.5*Math.abs(sin(T*1.2+i));g.globalAlpha=a;el(H(i)*960,H(i+50)*280,2,2,'#fffae1');g.globalAlpha=1}
  glow(800,262,150,'#ffe3a8',.5);el(800,262,32,32,rad(788,250,50,'#fffdf0','#ffe2a8'));
  for(let i=0;i<3;i++){const x=((i*360+T*(5+i*2))%1200)-120;at(x,250+H(i)*40,1,0,()=>bake('cloud'+i,-140,-80,300,140,()=>cloud(0,0,1.1,i%2?'#ffc4cc':'#e6b3e0',.75),1.5))}
  bake('city',0,0,960,460,()=>{for(const[L,co,base]of[[0,'#c98bc0',320],[1,'#9b6aa8',368]])for(let i=0;i<10;i++){const w=78+H(i+L*20)*45,x=i*108-40+L*45,y=base-H(i*3+L)*90;rr(x,y,w,470-y,[26,26,0,0],lin(0,y,0,440,co,mix(co,'#ffae9c',.65)));for(let a=0;a<3;a++)for(let b=0;b<6;b++)if(H(i*31+a*7+b*3+L)>.5)rr(x+13+a*(w-20)/3,y+26+b*26,11,14,5.5,'#ffe7a5dd')}cloud(100,420,1.5,'#ffd3c4',.6);cloud(480,424,1.8,'#ffc9c9',.6);cloud(850,420,1.5,'#ffd3c4',.6)});
}
function awningAt(y){const A=AWN[eqOf('awning')];for(let i=0;i<13;i++){const x=i*80-40,c=A[i%2?1:0],w=sin(T*1.3+i*.7)*2.5;g.beginPath();g.moveTo(x-1,y);g.lineTo(x+81,y);g.lineTo(x+81,y+26+w);g.arc(x+40,y+26+w,41,0,Math.PI);g.closePath();g.fillStyle=lin(0,y,0,y+68,dk(c,.12),c,lt(c,.25));g.fill()}}
function counterTop(y,h){const k=eqOf('counter'),C=TOPS[k];bake('top'+k+h,0,0,960,h,()=>{g.fillStyle=lin(0,0,0,h,C[0],C[1],C[2]);g.fillRect(0,8,960,h);if(k==='marble')for(let i=0;i<9;i++)st(`M${H(i)*900} 40q40 ${20+H(i+3)*30} 60 ${50+H(i)*60}t70 60`,'#b39ab4aa',2);if(k==='rose')for(let i=0;i<20;i++)for(let j=0;j<4;j++)rr(i*50+3,46+j*34,44,28,9,j%2^i%2?'#ffffff33':'#a0405f22');if(k==='walnut')for(let i=0;i<12;i++)st(`M${H(i)*800} ${46+H(i+2)*100}q90 -8 180 2`,'#3a1c1c55',2);rr(-20,0,1000,38,19,lin(0,0,0,38,C[3],C[4],C[5]));g.fillStyle=lin(0,38,0,62,'#8a3a4a44','#8a3a4a00');g.fillRect(0,38,960,24)});}
function drawTop(y,h){at(0,y,1,0,()=>counterTop(0,h))}
function customer(c,x){const W=walkers[c.id]||(walkers[c.id]={x:1060,seen:T});W.x+=(x-W.x)*(1-Math.exp(-(T-W.seen)*(calm?99:3)));W.seen=T;const walk=Math.abs(x-W.x)>6;const mood=c.pat<.25?'cross':'';
  const Y=418-(walk?Math.abs(sin(T*9))*10:0);critter(W.x,Y,.74,looks(c.look,{mood,wave:!c.taken&&!walk}));if(c.sp){heart(W.x+46,Y-138+sin(T*3)*4,1,1)}return W.x}
function counterScene(live){
  const y0=live?118:0;street();awningAt(y0);lightsAt(y0+84);
  if(!live){[0,1,3,6].forEach((i,k)=>critter(150+k*220,470,.98,looks(i,{mood:k===2?'yay':'',wave:k===0})));drawTop(440,170);const f=eqOf('friend');if(f!=='none')friendAt(f,905,455,1.05);picOf(MENUS[1],262,440,34,'side');picOf(MENUS[0],480,452,36,'side');picOf(MENUS[2],700,440,32,'side');return}
  if(leaving){const p=(T-leaving.t)/2.6;if(p>1)leaving=null;else{const good=leaving.avg>74,x=leaving.x-Math.max(0,p-.45)*(leaving.x+200)*1.8;critter(x,418,.74,looks(leaving.look,{mood:good?'yay':leaving.avg<50?'cross':''}));if(good)for(let i=0;i<5;i++){const q=(p*2+i/5)%1;heart(x+(H(i)-.5)*110,310-q*70,.5+H(i+3)*.5,sin(q*Math.PI))}leaving.x2=x;leaving.p=p}}
  S.cs.forEach((c,i)=>customer(c,85+i*158));for(const k in walkers)if(walkers[k].seen<T-1)delete walkers[k];
  drawTop(400,146);const f=eqOf('friend');if(leaving&&leaving.x2!==undefined){const L=leaving,y=L.p<.45?392:368;L.d?dish(L.d,L.x2,y,38,L.m.base&&!L.d.dish.d[L.m.steps.indexOf('pour')]?'side':'top'):picOf(L.m,L.x2,y,34)}
  S.cs.forEach((c,i)=>{const x=85+i*158,W=walkers[c.id].x,on=sel===c.id;if(Math.abs(W-x)>60)return;
    shade(x,530,70,9,.25);rr(x-70,448,140,78,24,lin(0,448,0,526,on?'#fff':'#fffaf0',on?'#fff0c8':'#ffe3c4'));if(on)rr(x-70,448,140,78,24,null,ROSE,3.5);
    fit(c.name,x,465,15,WINE,'center',124);rr(x-54,477,108,12,6,'#e9c3b0');rr(x-52,479,Math.max(8,104*c.pat),8,4,c.pat>.5?lin(0,479,0,487,'#b6f09a','#5fbf80'):c.pat>.25?lin(0,479,0,487,'#ffe08a','#f0a030'):lin(0,479,0,487,'#ffab94','#f0606a'));
    const fan=own(S.fans,c.name)?S.fans[c.name]:0;for(let q=0;q<5;q++)heart(x-32+q*16,507,.36,q<fan?1:.22);
    if(!c.taken){const b=sin(T*4)*3;shade(x,268+b,50,10,.2);pa(`M${x-8} ${262+b}L${x} ${276+b}L${x+8} ${262+b}Z`,PAPER);rr(x-52,206+b,104,58,24,PAPER);picOf(MENUS[c.order.menu],x-22,235+b,21);text('Order',x+22,235+b,14,WINE);hit(x-75,200,150,330,()=>{send({t:'order',c:c.id});sel=c.id;poke('c'+(c.look+1),5)})}
    else hit(x-75,240,150,290,()=>{sel=c.id;poke('c'+(c.look+1),6);sfx('voice',c.look)});
  });
  if(f!=='none'&&S.cs.length<6)friendAt(f,905,418,.9);
  if(!S.cs.length&&!leaving){rr(300,300,360,48,24,PAPER);text('The next customer is on the way…',480,325,17,WINE)}
  S.goals.forEach((o,i)=>{const q=GOALS[o.k],x=14+i*250;rr(x,132,240,34,17,o.done?'#e4f8dc':'#fffaf0ee');spoon(x+18,149,.85);fit(q[0]+' '+Math.min(o.have,o.n)+'/'+o.n,x+36,150,13,o.done?'#3f8a58':WINE,'left',194)});
}
// ---- order tickets ----
const crossOut=(x,y,r)=>{el(x,y,r,r,'#fff0ea');el(x,y,r,r,null,'#e0402f',r*.24);st(`M${x-r*.7} ${y+r*.7}L${x+r*.7} ${y-r*.7}`,'#e0402f',r*.24)};
function ticket(c,x,y,w,h){
  const m=MENUS[c.order.menu],on=sel===c.id,gold=S.special===c.order.menu;
  shade(x+w/2,y+h,w*.48,7,.35);rr(x,y,w,h,13,lin(0,y,0,y+h,'#fffdf6',on?'#fff3cf':'#f6e2c4'));g.beginPath();g.roundRect(x,y,w,24,[13,13,0,0]);fl(m.from?lin(x,0,x+w,0,'#b57ae0','#ff8fa8'):gold?'#f0a030':'#e8685a');if(on)rr(x,y,w,h,13,null,'#ffb52e',4);
  fit(m.name,x+9,y+13,13.5,'#fff','left',w-68);fit(c.name,x+w-8,y+13,10.5,'#ffe9dc','right',52);if(gold)starI(x+w-4,y+2,10);
  const n=m.steps.length,step=(h-28)/n;
  m.steps.forEach((s,i)=>{const sp=c.order.sp[i],Y=y+27+step*(i+.5),done=c.dish&&c.dish.step>i,now=c.dish&&c.dish.step===i;
    if(done||now)rr(x+4,Y-step/2+1,w-8,step-2,6,done?'#cdeccb':'#ffe3a8');
    if(sp.none){crossOut(x+17,Y,Math.min(9,step*.36));fit(NONE[s],x+33,Y+1,13,'#c8322a','left',w-40);return}
    if(s==='cook'){heat(x+16,Y,sp.lv);fit((m.lv||LEVEL)[sp.lv],x+54,Y+1,12.5,PLUM,'left',w-62)}
    if(s==='cut'){at(x+18,Y,.13,0,()=>{for(let k=0;k<sp.n/2;k++)st(`M${cos(k*TAU/sp.n)*62} ${sin(k*TAU/sp.n)*62}L${-cos(k*TAU/sp.n)*62} ${-sin(k*TAU/sp.n)*62}`,'#c8653a',11);el(0,0,64,64,null,'#e8a04a',13)});text(sp.n+' slices',x+36,Y+1,12.5,PLUM,'left')}
    if(s==='pour'){const p=m.pours[sp.k];{bottle(x+16,Y+1,Math.min(.22,step/98),p[1]);fit(p[0]+(m.liquid?' '+Math.round(sp.lv*100)+'%':''),x+30,Y+1,12,PLUM,'left',w-36)}}
    if(s==='scatter'){let X=x+20;for(const k in sp.c){ing(m.tops[k][2],X,Y,Math.min(.27,step/82));text('×'+sp.c[k],X+15,Y+1,13,PLUM,'left');X+=58}}
    if(s==='stack'){const l=Math.min(18,(w-32)/sp.seq.length);text('↑',x+12,Y,13,WINE);sp.seq.forEach((k,j)=>ing(m.tops[k][2],x+30+j*l,Y,Math.min(.24,step/84)));if(sp.only)fit(m.tops[sp.seq[0]][0]+' only',x+44,Y+1,12.5,PLUM,'left',w-50)}
  });
  hit(x,y,w,h,()=>{sel=c.id;held=null;brush=null;viewMode=viewPeek=null;sfx('paper');const s=curStep(c);if(view===2&&s!=='cook'&&c.dish)view=1;focusGear(c)});
}
// ---- small moving pictures that show what to do ----
function demo(kind,w,h){const p=(T*.38)%1,e=q=>Math.max(0,Math.min(1,q)),X=w/2,Y=h/2;
  rr(0,0,w,h,16,lin(0,0,0,h,'#ffe9d2','#ffd0b4'));g.save();g.beginPath();g.roundRect(0,0,w,h,16);g.clip();
  const tub=(k,x,y)=>{rr(x-24,y-15,48,32,10,'#fff6f0');rr(x-20,y-12,40,25,8,'#b98098');for(const d of[-9,0,9])ing(k,x+d,y-2,.24,d)};
  if(kind==='order'){critter(X-30,h+14,.5,looks(0,{wave:1}));rr(X+8,12,62,34,15,PAPER);picOf(MENUS[0],X+28,29,13);text('!',X+54,30,18,'#e8685a');hand(X+48,48-(p<.5?0:4),p>.5&&p<.7)}
  if(kind==='scatter'||kind==='stack'){const q=e((p-.15)/.45),k=kind==='stack'?'cheese':'pepperoni';if(kind==='scatter'){at(X+42,Y,.29,0,()=>foodT(MENUS[0],4,null))}else at(X+42,Y+22,.4,0,()=>{side('bun',0,0);side('patty',9,-24);if(p>.66)layer('cheese',0,-52)});tub(k,34,h-22);const x=34+(X+8)*q,y=h-24-(h*.42)*sin(q*Math.PI*.75);if(p<.66){ing(k,x,y,.27);hand(x+4,y+6,true)}else if(kind==='scatter')ing(k,34+X+8,Y+2,.18)}
  if(kind==='draw'){at(X,Y,.42,0,()=>foodT(MENUS[0],9,null));const L=shapeLines('heart')[0].map(([a,b])=>[a*.42+X,b*.42+Y]),n=Math.max(2,Math.floor(e(p*1.25)*L.length));sauceLine([L.slice(0,n)],'#d8301f',6);const q=L[n-1];bottle(q[0]+10,q[1]-22,.52,'#d8301f',Math.PI+.5);hand(q[0]+20,q[1]-26,true)}
  if(kind==='pour'){at(X+20,Y+4,.33,0,()=>{bowlT(125,'#c8432f');foodT(menuById('ramen'),9,{k:'miso',f:e(p*1.3)*.9})});bottle(X-28,Y-6,.62,'#d9a256',2);if(p<.75)st(`M${X-6} ${Y-14}Q${X+8} ${Y-12} ${X+12} ${Y+6}`,'#d9a256',6);hand(X-44,Y+8,p<.75)}
  if(kind==='cook'){const t=p*12;at(X-10,Y+4,.36,0,()=>{shade(0,14,120,100,.4);slabT('patty',t)});meter(X-62,8,124,t/20,8/20,12/20);steam(X-10,Y,1,.3);hand(X+42,h-34-(p>.78?5:0),p>.78)}
  if(kind==='flip'){const q=e((p-.45)/.35),a=sin(q*Math.PI);rr(16,h-26,w-32,12,6,'#5b5f70');shade(X,h-24,34,7,.4);at(X,h-36-a*28,[.32,.32*Math.max(.15,Math.abs(cos(q*Math.PI)))*.5],0,()=>slabT('patty',9));hand(X+44,h-36,p>.4&&p<.55)}
  if(kind==='cut'){at(X,Y,.32,0,()=>{foodT(MENUS[0],9,null)});const q=e(p*1.5);for(const a of[.3,1.35,2.4])if(p>a*.25)st(`M${X-cos(a)*36} ${Y-sin(a)*36}L${X+cos(a)*36} ${Y+sin(a)*36}`,'#fff3dc',3);hand(X-30+q*60,Y-20+q*22,true)}
  if(kind==='refill'){rr(X-52,Y-28,104,56,18,'#fff6f0');rr(X-45,Y-21,90,42,14,'#b98098');const n=p<.4?1:Math.min(6,1+Math.floor((p-.4)*14));for(let i=0;i<n;i++)ing('tomato',X-26+(i%3)*26,Y-8+Math.floor(i/3)*17,.34,i);if(p<.4){rr(X-36,Y+4,72,20,10,'#ec5f55');text('REFILL',X,Y+15,12,'#fff')}hand(X+26,Y+16,p>.28&&p<.4)}
  if(kind==='serve'){critter(X+44,h+14,.5,looks(1,{mood:p>.5?'yay':''}));const q=e(p*2);picOf(MENUS[1],30+q*(X-14),h-30,19,'side');if(p>.5)for(let i=0;i<3;i++){const z=(p*3+i/3)%1;heart(X+30+i*14,34-z*22,.4,1-z)}}
  if(kind==='fuse'){const q=e(p*2);picOf(menuById('ramen'),26+q*(X-44),Y,24);picOf(MENUS[1],w-26-q*(X-44),Y,24,'side');if(p>.5){glow(X,Y,70,'#fff0a0',.7*(1-p));picOf(menuById('ramenburger'),X,Y,30*e((p-.5)*5),'side')}}
  g.restore()}
const HELP={order:'Click a customer to take their order.',scatter:'Drag toppings from the tubs onto the food.',stack:'Drag fillings on top. Match the order from the bottom up.',draw:'Pick the sauce, then draw anything. Prettier drawings score more.',pour:'Hold a bottle to pour. Stop at the red line.',cook:'Take it out when the arrow is in the green zone.',flip:'Halfway through, flip, shake, stir or turn it.',cut:'Click across the middle to slice.',refill:'Tubs run low. Click REFILL before they are empty.',serve:'Serve it fast. Good dishes earn coins and spoons.',fuse:'Cook two dishes 4 times each to combine them.'};

// ---- prep table ----
let viewMode=null,brush=null,drag=false;
const crossOut2=(x,y)=>{el(x,y,33,33,null,'#fff',12);st(`M${x-23} ${y+23}L${x+23} ${y-23}`,'#fff',12);el(x,y,33,33,null,'#e0402f',7);st(`M${x-23} ${y+23}L${x+23} ${y-23}`,'#e0402f',7)};
const recipeCard=(c,m,s)=>{ // what to do now, with a picture
  const sp=c.order.sp[c.dish.step],d=cookData(c),n=c.dish.step+1,kind=s==='pour'?(m.liquid?'pour':'draw'):s;
  shade(112,412,100,12,.3);rr(12,136,206,274,22,lin(0,136,0,410,'#fffdf6','#f8e4c8'));fit('Step '+n+' of '+m.steps.length+': '+stepName(m,s),115,155,15,WINE,'center',190);
  at(20,168,1,0,()=>demo(kind,190,88));if(sp.none)crossOut2(115,212);
  const words=(sp.none?NONE[s]+' for '+c.name+'! Leave it plain and press the red button.':kind==='draw'?'Draw anything you like! Pretty drawings score more.':HELP[kind]).split(' ');let l='',y=270;g.font='bold 12.5px "Trebuchet MS",Verdana,sans-serif';const put=()=>{text(l,115,y,12.5,PLUM);y+=15;l=''};for(const w of words){if(g.measureText(l+' '+w).width>184)put(),g.font='bold 12.5px "Trebuchet MS",Verdana,sans-serif';l+=(l?' ':'')+w}put();
  if(sp.none){const n=s==='pour'?d.s.length:s==='cut'?d.a.length:d.p.length;rr(24,340,182,46,23,n?'#ffd3c8':'#d8f2d2');text(n?'Oops! Use Undo':'Nothing to add',115,364,15.5,n?'#c8322a':'#3f8a58');return}
  y=Math.max(y+10,314);
  if(s==='scatter')Object.keys({...sp.c}).forEach((k,i)=>{const Y=y+12+i*42,got=d.p.filter(p=>p.k===k).length,ok=got===sp.c[k];rr(24,Y-19,182,38,19,ok?'#d8f2d2':'#fff');ing(m.tops[k][2],46,Y,.36);fit(m.tops[k][0],68,Y+1,14,PLUM,'left',84);text(got+'/'+sp.c[k],192,Y+1,16,ok?'#3f8a58':got>sp.c[k]?'#d8402f':WINE,'right')});
  if(s==='stack'){const h=Math.min(17,86/sp.seq.length);sp.seq.forEach((k,i)=>{const Y=398-i*h,ok=d.p[i]&&d.p[i].k===k,bad=d.p[i]&&!ok;rr(24,Y-h/2,182,h-1,h/2,ok?'#d8f2d2':bad?'#ffd3c8':'#fff');ing(m.tops[k][2],42,Y,h/62);fit(m.tops[k][0],58,Y+.5,Math.min(12.5,h-2),PLUM,'left',110);text(i+1,194,Y+.5,Math.min(12,h-2),WINE)})}
  if(s==='pour'){const p=m.pours[sp.k];rr(24,y-2,182,80,20,'#fff');bottle(52,y+42,.72,p[1]);fit(p[0],82,y+22,15,PLUM,'left',116);if(m.liquid)text(Math.round(sp.lv*100)+'%',82,y+50,25,WINE,'left');else text('any design',82,y+48,15,WINE,'left')}
  if(s==='cut'){rr(24,y,182,72,20,'#fff');text(d.a.length*2+' / '+sp.n,115,y+28,27,WINE);text('slices',115,y+54,14,PLUM)}
};
const topCount=(m,k)=>Math.ceil(stockOf(m,k)/cap()*5);
function tray(m,k,i,n,id){const w=Math.min(150,760/n),x=480-w*n/2+i*w+w/2,y=476,key=stockKey(m,k),busy=S.ref[key],lv=topCount(m,k),art=m.tops[k][2],q=Math.max(-.2,Math.min(.2,spring('tray'+k).x)),s=Math.min(1,w/150),on=held===k;
  at(x,y+44,[s*(1+q*.5),s*(1-q)],0,()=>{bake('tub'+(on?1:0),-80,-100,160,112,()=>{rr(-70,-88,140,90,26,lin(0,-88,0,2,on?'#ffcf6a':'#e2b8c4',on?'#fff3b8':'#fff6f0'));rr(-62,-81,124,75,21,lin(0,-81,0,-6,'#a56f86','#d3a0ac'))});
    if(lv)bake('fill'+art+lv,-80,-110,160,120,()=>{const spots=[[-38,-26],[-13,-31],[13,-30],[38,-25],[-26,-12],[0,-16],[26,-11],[-40,1],[-13,3],[14,2],[40,1]],use=lv===1?[4,6]:lv===2?[4,5,6,9]:lv===3?[1,2,4,5,6,8,9]:lv===4?[0,1,2,3,4,5,6,8,9]:spots.map((_,i)=>i);use.forEach(j=>{const[X,Y]=spots[j];shade(X+2,Y-29,23,11,.3);ing(art,X,Y-33,.46,(H(j*7+i*3)-.5)*1.1)})});});
  rr(x-w*.42,y+48,w*.84,21,10.5,on?'#ffcf6a':PAPER);fit(m.tops[k][0],x,y+59,13,WINE,'center',w*.76);
  const refill=()=>{send({t:'refill',c:id,k})};
  hit(x-w*.46,y-46,w*.92,118,()=>{if(busy)return;if(!stockOf(m,k)){refill();return}held=k;drag=true;poke('tray'+k,5);sfx('pick')});
  if(busy){rr(x-w*.38,y-12,w*.76,24,12,'#4a2a48cc');rr(x-w*.38+3,y-9,Math.max(18,(w*.76-6)*(1-busy/2)),18,9,'#8fd98a');text('Filling…',x,y+1,12,'#fff')}
  else if(lv<=2){const b=.7+.3*sin(T*5);g.globalAlpha=b;rr(x-37,y+17,74,24,12,'#ec5f55');text('REFILL',x,y+30,12.5,'#fff');g.globalAlpha=1;hit(x-40,y+13,80,30,refill)}
}
const DX=480,DY=280;
function drawPrep(){
  wallTo();drawTop(248,360);
  g.fillStyle=lin(0,424,0,546,'#fffaf4','#f0d8dc');g.beginPath();g.roundRect(-20,422,1000,140,24);g.fill();
  const c=S.cs.find(q=>q.id===sel&&q.taken);
  if(!c){rr(250,250,460,120,30,PAPER);at(270,266,1,0,()=>demo('order',150,88));text('Take an order first,',565,296,17,WINE);text('then pick its ticket up top.',565,320,15,PLUM);return}
  const m=MENUS[c.order.menu],id=c.id,s=curStep(c);
  const goCook=()=>{view=2;focusGear(c)};
  if(!c.dish){glow(480,240,170,'#fff0c8',.5);picOf(m,480,246,80);fit(m.name+' for '+c.name,480,352,24,WINE,'center',620);btn('Start cooking',370,374,220,46,()=>{const cook=m.steps[0]==='cook';send({t:'start',c:id});if(cook)goCook();viewMode=null;sfx('tap')},true);text(m.steps.map(q=>stepName(m,q)).join('  →  '),480,470,18,WINE);return}
  if(s==='cook'){dish(c,480,262,95);btn('To the '+GEAR[ON[m.id]][0].toLowerCase(),345,374,270,46,goCook,true);return}
  const nat=naturalView(c),mode=s==='pour'||s==='cut'?viewPeek||'top':viewMode||nat;
  const low=mode==='side'&&!m.base&&!FORM[m.id].pop?58:0;if(mode==='top')shade(DX,DY+122,140,20,.3);jig(DX,DY+110,'dish',()=>dish(c,0,low-110,s?122:112,mode));
  const eye=()=>{const x=846,y=142;shade(x,y+62,80,8,.25);rr(x-96,y,192,58,24,PAPER);text('Look from',x,y+13,11.5,WINE);for(const[k,q]of[['top',-1],['side',1]]){const a=mode===k,X=x+q*46;rr(X-42,y+22,84,30,15,a?'#ffcf6a':'#f3e2d4');k==='top'?(el(X-22,y+37,11,11,'#e8a04a'),el(X-22,y+37,7,7,'#fff3c8')):(rr(X-33,y+37,22,6,3,'#c87c3a'),pa(`M${X-33} ${y+36}q11 -16 22 0Z`,'#f0b060'));text(k==='top'?'Top':'Side',X+12,y+38,14,WINE);hit(X-42,y+18,84,38,()=>{if(s==='pour'||s==='cut')viewPeek=k==='side'?'side':null;else viewMode=k;sfx('swish')})}};
  if(!s){eye();rr(12,136,206,274,22,lin(0,136,0,410,'#fffdf6','#f8e4c8'));at(20,150,1,0,()=>demo('serve',190,100));text('Ready to serve!',115,275,19,WINE);fit('for '+c.name,115,300,15,PLUM,'center',180);[1,2,3].forEach(i=>starI(65+i*25,340+sin(T*3+i)*3,14));btn('Serve to '+c.name,340,452,280,58,()=>{send({t:'serve',c:id});view=0;viewMode=null},true);return}
  recipeCard(c,m,s);eye();
  const d=cookData(c),sp=c.order.sp[c.dish.step],last=c.dish.step===m.steps.length-1,cookNext=m.steps[c.dish.step+1]==='cook';
  btn('Undo',780,300,132,40,()=>{send({t:'undo',c:id});brush=null;sfx('undo')});
  btn(last?'Finish':cookNext?'Cook it':'Next step',756,350,180,52,()=>{send({t:'next',c:id});if(cookNext)goCook();held=null;brush=null;viewMode=viewPeek=null;sfx('step')},true);
  if(s==='pour'){
    const ks=Object.keys(m.pours);
    ks.forEach((k,i)=>{const p=m.pours[k],x=480+(i-(ks.length-1)/2)*190,on=held===k||(pours[role]&&d.k===k),dim=d.k&&d.k!==k;g.globalAlpha=dim?.4:1;rr(x-86,440,172,96,28,on?'#ffe08a':PAPER);shade(x-46,524,26,6,.3);bottle(x-46,488,.95,p[1],on?sin(T*10)*.05:0);fit(p[0],x-20,480,16,WINE,'left',96);text(m.liquid?'Hold to pour':'Click to pick up',x-20,500,10.5,PLUM,'left');g.globalAlpha=1;if(!dim)hit(x-86,440,172,96,()=>{if(m.liquid){send({t:'pour',c:id,k});held=null}else held=k;sfx('pick')})});
    const gx=690,gy=170,gh=226;if(m.liquid){rr(gx-17,gy-6,34,gh+12,17,PAPER);rr(gx-11,gy,22,gh,11,'#ecd5c8');if(d.f>0)rr(gx-11,gy+gh*(1-d.f),22,Math.max(4,gh*d.f),8,lin(gx-11,0,gx+11,0,lt(m.pours[d.k][1],.4),m.pours[d.k][1]));const ly=gy+gh*(1-sp.lv);rr(gx-22,ly-2.5,44,5,2.5,'#e0402f');pa(`M${gx+24} ${ly}l11 -7v14Z`,'#e0402f')}
    else if(!sp.none){const v=lookOf(id,d),X=690,gh=210;rr(X-17,gy-6,34,gh+12,17,PAPER);rr(X-11,gy,22,gh,11,'#ecd5c8');if(v>0)rr(X-11,gy+gh*(1-v/100),22,Math.max(12,gh*v/100),10,lin(0,gy+gh,0,gy,'#ff9f7a','#ffcf4a'));starI(X,gy+gh*(1-v/100)+(v>8?0:-8),17);rr(X-40,gy+gh+9,80,22,11,PAPER);text(d.s.length?v+'% pretty':'Beauty',X,gy+gh+21,12.5,WINE)}
    if(!m.liquid&&!viewPeek){if(brush&&brush.c===id){sauceRaw([brush.all.slice(-90)],m.pours[brush.k][1],drizzleW(m)*.976,p=>[DX+p[0]*.976,DY+p[1]*.976])}
      hit(DX-130,DY-130,260,260,()=>{if(!held&&d.k)held=d.k;if(!held||!m.pours[held]||(d.k&&d.k!==held))return;brush={c:id,k:held,all:[],q:[],n:1,at:0};addInk()});
      if(held&&m.pours[held]&&inside(DX-150,DY-150,300,300))bottle(mx+16,my-32,.8,m.pours[held][1],Math.PI+.45)}
  }else if(s==='cut'){
    if(!viewPeek){const a=Math.atan2(my-DY,mx-DX);if(Math.hypot(mx-DX,my-DY)<145){g.setLineDash([9,8]);st(`M${DX-cos(a)*138} ${DY-sin(a)*138}L${DX+cos(a)*138} ${DY+sin(a)*138}`,'#e0402f',3.5);g.setLineDash([]);at(DX+cos(a)*140,DY+sin(a)*140,.8,a,()=>{pa('M-46 -3H10V12Q-30 12 -46 -3Z',lin(0,-3,0,12,'#fff','#b8b4c8'));rr(10,-6,40,15,6,'#8a4a3a')})}
    hit(DX-140,DY-140,280,280,()=>{send({t:'put',c:id,x:mx-DX,y:my-DY});poke('dish',2)})}
    text('Click the food to cut right through the middle',480,486,18,WINE);
  }else{
    const ks=Object.keys(m.tops);ks.forEach((k,i)=>tray(m,k,i,ks.length,id));
    if(s==='stack'){g.setLineDash([4,8]);st(`M${DX} 160V${DY+90}`,'#ffffffbb',3);g.setLineDash([])}
    hit(DX-130,DY-135,260,265,()=>dropHeld(),{drop:1});
  }
}
let viewPeek=null;
// the judge's live opinion, worked out again only when the drawing changes
let looked={};function lookOf(id,d){const n=d.s.length,k=[id,n,n&&d.s[n-1].length,d.r].join();if(looked.k!==k&&(!brush||T-(looked.t||0)>.3||looked.id!==id))looked={k,id,t:T,v:n?beauty(d.s):0};return looked.v}
// put the held topping where the pointer is
function dropHeld(){const c=S&&S.cs.find(q=>q.id===sel),s=c&&curStep(c);if(!held||view!==1||!c||(s!=='scatter'&&s!=='stack'))return false;const m=MENUS[c.order.menu];if(!own(m.tops,held))return false;const k=122/125;
  let x=(mx-DX)/k,y=(my-DY)/k;if(s==='stack'){if(Math.abs(x)>130||Math.abs(y)>135)return false;x=x/1.0;y=0}else{const side=viewMode==='side';if(side&&!FORM[m.id].pop)y=(y-50)/.4;if(Math.hypot(x,y)>118)return false}
  if(stockOf(m,held)<=0){held=null;return false}send({t:'put',c:c.id,k:held,x,y});poke('dish',2.4);return true}
function addInk(){const b=brush;if(!b)return;const x=(mx-DX)/.976,y=(my-DY)/.976,r=Math.hypot(x,y);if(r>126)return;const l=b.all[b.all.length-1];if(l&&Math.hypot(x-l[0],y-l[1])<5)return;const c=S.cs.find(q=>q.id===b.c),d=c&&curStep(c)==='pour'&&cookData(c);if(!d)return;b.all.push([x,y]);b.q.push(Math.round(x),Math.round(y));if(b.q.length>=24)flushInk()}
function flushInk(){const b=brush;if(!b||!b.q.length)return;send({t:'paint',c:b.c,k:b.k,n:b.n,p:b.q});b.q=[];b.n=0}

// ---- cooking line ----
const meter=(x,y,w,p,a,b)=>{rr(x-2,y-2,w+4,16,8,PLUM);rr(x,y,w,12,6,lin(x,0,x+w,0,'#ffe9b0','#ffc05a','#c8683a','#5a2a22'));rr(x+w*a,y-1,w*(b-a),14,5,'#7fe08a');rr(x+w*a,y-1,w*(b-a),14,5,null,'#fff',2);const X=x+w*Math.min(1,p);pa(`M${X} ${y+9}l-8 -15h16Z`,'#ff4f42');pa(`M${X} ${y+5}l-4 -8h8Z`,'#fff')};
let lineX=0,lineT=0;const gears=()=>{const u=new Set(unlocked(S.xp).map(m=>ON[m.id]));S.cs.forEach(c=>u.add(gearOf(c)));return Object.keys(GEAR).filter(k=>u.has(k))},GW=236;
const lineMax=n=>Math.max(0,n*GW-944);
function focusGear(c){if(curStep(c)!=='cook')return;const G=gears();lineT=clamp(G.indexOf(gearOf(c))*GW-354,0,lineMax(G.length))}
const flameRow=(x,y,n,w)=>{for(let i=0;i<n;i++){const X=x-w/2+i*w/(n-1),h=13+sin(T*12+i*2)*4;pa(`M${X-5} ${y}Q${X-6} ${y-6} ${X} ${y-h}Q${X+6} ${y-6} ${X+5} ${y}Z`,lin(0,y-h,0,y,'#bfeaff','#4a9cf0','#3b57c9'))}};
function appliance(k){ // front of the machine, 228 wide, cooking area y 168..424
  bake('app'+k,-8,124,250,424,()=>{shade(114,540,118,10,.5);const skin={oven:['#ffb08a','#e8685a'],grill:['#e8d6e4','#b49cc0'],fryer:['#ffe08a','#eda33c'],hob:['#a8e0d0','#4fae9c'],blender:['#ffc2d2','#ea7f9e'],brew:['#d6a884','#8a553e'],freezer:['#c4e6f8','#6fb0dc']}[k];
    rr(0,132,228,404,26,lin(0,0,228,0,lt(skin[0],.4),skin[0],skin[1]));rr(10,138,208,5,2.5,'#ffffff88');
    if(k==='oven'){rr(12,166,204,262,20,'#4a2f3c');rr(20,174,188,246,14,rad(114,330,190,'#ffc860','#e8602f','#5e1f25'))}
    if(k==='grill'){rr(12,166,204,262,18,'#2f2a3a');rr(19,173,190,248,13,lin(0,173,0,421,'#4a4a5c','#686c80','#3a3848'));for(let i=0;i<8;i++)rr(26,186+i*29,176,3,1.5,'#ffffff14')}
    if(k==='fryer'){rr(12,166,204,262,18,'#5a4a56');rr(19,173,190,248,13,lin(0,173,0,421,'#ffe07a','#f0a52e','#c8701f'))}
    if(k==='hob'){rr(12,166,204,262,18,'#2f3a40');rr(19,173,190,248,13,lin(0,173,0,421,'#46545a','#323c44'))}
    if(k==='blender'){rr(12,166,204,262,18,'#a84a68');rr(19,173,190,248,13,lin(0,173,0,421,'#fff0f4','#ffd0dc'))}
    if(k==='brew'){rr(12,166,204,262,18,'#4a2a24');rr(19,173,190,248,13,lin(0,173,0,421,'#7a4c3c','#4a2c28'));rr(19,404,190,17,5,'#c8bcc4');for(let i=0;i<14;i++)rr(27+i*13,408,7,9,3,'#6a5a64')}
    if(k==='freezer'){rr(12,166,204,262,18,'#5a90b8');rr(19,173,190,248,13,lin(0,173,0,421,'#eefaff','#b4def4'));for(let i=0;i<9;i++)el(24+i*22,176,15,9+H(i)*9,'#ffffff');for(let i=0;i<9;i++)el(24+i*22,420,16,8+H(i+3)*6,'#fff')}
    rr(44,146,140,24,12,PAPER);text(GEAR[k][0],114,158.5,14,WINE);rr(10,434,208,94,18,'#4a2a4833');});
  g.save();g.beginPath();g.roundRect(19,173,190,248,13);g.clip();
  if(k==='oven'){const f=.12+.05*sin(T*7);glow(114,330,150,'#ffb04a',f+.1);for(let i=0;i<4;i++)rr(19,226+i*58,190,3,1.5,'#3b171977')}
  if(k==='fryer')for(let i=0;i<20;i++){const p=(T*(.5+H(i)*.6)+H(i*3))%1;g.globalAlpha=(1-p)*.8;el(24+H(i*7)*180,415-p*230,3+p*5,3+p*4.4,'#fff0b355','#fff6d2',1.4)}
  if(k==='freezer')for(let i=0;i<16;i++){const p=(T*(.08+H(i)*.1)+H(i*3))%1;el(24+H(i*7)*180+sin(T+i)*8,175+p*245,2.4,2.4,'#ffffff')}
  g.globalAlpha=1;g.restore();
}
function under(k,x,y,r,on){ // what sits beneath the food on each machine
  if(k==='hob'){el(x,y+r*.2,r*1.28,r*1.22,'#20272c');if(on)flameRow(x,y+r*1.42,9,r*2.1);el(x,y,r*1.2,r*1.2,rad(x-r*.4,y-r*.5,r*2,'#a6b1bd','#5a6674','#39424e'));rr(x+r*1.05,y-5,r*.55,10,5,'#3a2a34')}
  if(k==='oven'||k==='grill')shade(x,y+r*.25,r*1.25,r*1.1,.45);
  if(k==='fryer'){el(x,y,r*1.22,r*1.2,null,'#e8eef2',4);for(let i=-3;i<4;i++){const q=Math.sqrt(1-(i/4)**2)*r*1.2;st(`M${x-q} ${y+i*r*.3}H${x+q}M${x+i*r*.3} ${y-q}V${y+q}`,'#e8eef288',1.4)}}
  if(k==='blender'){rr(x-r*1.2,y-r*1.2,r*2.4,r*2.4,r*.5,'#ffffff77');rr(x-r*1.2,y-r*1.2,r*2.4,r*2.4,r*.5,null,'#ffffffdd',4)}
  if(k==='brew'){rr(x-r*.6,y-r*1.75,r*1.2,r*.5,r*.2,'#d8ccd4');if(on)for(const q of[-1,1])rr(x+q*r*.22-2.5,y-r*1.3,5,r*1.1,2.5,'#6b3d2c')}
  if(k==='freezer')rr(x-r*1.2,y-r*1.15,r*2.4,r*2.35,r*.3,'#ffffff99')
}
function drawCook(){
  wallTo();g.fillStyle=lin(0,318,0,546,'#e8a890','#c9786f','#a85f6a');g.fillRect(0,318,960,232);for(let i=0;i<13;i++)st(`M${480+(i-6)*95} 318L${480+(i-6)*170} 546`,'#fff0dc33',3);rr(-10,312,980,12,6,'#fff0d2');const G=gears(),n=slots(),max=lineMax(G.length);lineT=clamp(lineT,0,max);lineX+=(lineT-lineX)*Math.min(1,DT*9);const off0=G.length*GW<960?(960-G.length*GW)/2:8;
  const cooks=S.cs.filter(c=>curStep(c)==='cook');
  G.forEach((k,gi)=>{const ox=off0+gi*GW-lineX+4;if(ox<-250||ox>970)return;const mine=cooks.filter(c=>gearOf(c)===k),on=mine.filter(c=>cookData(c).on),off=mine.filter(c=>!cookData(c).on);
    at(ox,0,1,0,()=>appliance(k));
    for(let i=0;i<n;i++){const two=n<=2,cx=ox+(n===3&&i===2?114:66+(i%2)*96),cy=two?300:236+Math.floor(i/2)*124,r=two?40:29,c=on.find(q=>cookData(q).slot===i);
      if(!c){under(k,cx,cy,r,false);g.globalAlpha=.55;text('free',cx,cy,12,k==='blender'||k==='freezer'?WINE:'#fff');g.globalAlpha=1;continue}
      const m=MENUS[c.order.menu],d=cookData(c),t=d.t[d.side],lv=c.order.sp[c.dish.step].lv,W=1+lvl('steady')*.25,care=needsCare(c,d),flip=m.flip&&d.side===0,late=t>SECS[lv]+W;
      const sh=k==='fryer'?sin(T*20)*1:k==='blender'?sin(T*46)*1.6:0;under(k,cx,cy,r,true);jig(cx+sh,cy+r,'cook'+c.id,()=>dish(c,0,-r,r,'top'));
      if(k==='grill'||k==='fryer')for(let j=0;j<7;j++){const p=(T*2.2+j*.37)%1;g.globalAlpha=1-p;el(cx+cos(j*.9)*r*1.1,cy+sin(j*.9)*r-p*8,1+p*3,1+p*3,null,'#fff0b8',1.4)}g.globalAlpha=1;
      if(!['freezer','blender'].includes(k))late?(g.save(),steam(cx,cy-r*.6,1,.2),g.globalAlpha=.3,[0,1,2].forEach(j=>{const p=(T*.5+j/3)%1;g.globalAlpha=.4*(1-p);el(cx+sin(T+j)*8,cy-r-p*40,8+p*12,8+p*12,'#4a3a44')}),g.restore()):steam(cx,cy-r*.5,1,.22);
      const gy=two?204:cy-54;meter(cx-43,gy,86,t/20,(SECS[lv]-W)/20,(SECS[lv]+W)/20);if(two)fit(c.name,cx,gy+26,12,k==='blender'||k==='freezer'?WINE:'#fff','center',88);
      const key=c.id+'-'+c.dish.step+'-'+d.side;if(S.up.bell&&t>=SECS[lv]-.5&&!lastBell[key]){lastBell[key]=1;sfx('bell')}
      const lab=flip?'Flip':care?GEAR[k][1]:'Take out',bh=two?34:25,by=two?368:cy+34;btn(lab,cx-45,by,90,bh,()=>{send({t:flip?'flip':care?'care':'off',c:c.id});poke('cook'+c.id,8);if(!flip&&!care){sel=c.id;viewMode=viewPeek=null;if(!cooks.some(q=>q!==c&&cookData(q).on))view=1}if(!flip&&!care)sfx('lift')},!care&&!flip);
      if((care||(flip&&t>=SECS[lv]-W))&&sin(T*7)>-.3)rr(cx-47,by-2,94,bh+4,bh/2+2,null,'#ffe04a',3.5);
    }
    text(off.length?'Click to start cooking':'Nothing waiting',ox+114,446,11.5,'#fff');const free=on.length<n;
    off.slice(0,3).forEach((c,i)=>{const x=ox+114+(i-(Math.min(3,off.length)-1)/2)*68;const b=free?Math.abs(sin(T*3))*4:0;rr(x-31,456,62,66,16,free?PAPER:'#cbbfca');dish(c,x,480-b,18,'top');fit(c.name,x,512,10.5,WINE,'center',54);if(free)hit(x-31,456,62,66,()=>{send({t:'on',c:c.id});sel=c.id})});
  });
  if(max>0){if(lineX>8)btn('‹',6,464,40,56,()=>{lineT-=GW},true);if(lineX<max-8)btn('›',914,464,40,56,()=>{lineT+=GW},true);
    G.forEach((k,i)=>{const mine=cooks.filter(c=>gearOf(c)===k);if(!mine.length)return;const ox=off0+i*GW-lineX+4;if(ox>-120&&ox<840)return;const rt=ox>400,x=rt?868:12,y=150;rr(x,y,80,30,15,'#ffcf6a');text(rt?mine.length+' more ›':'‹ '+mine.length+' more',x+40,y+16,12.5,WINE);hit(x,y,80,30,()=>{lineT=rt?max:0})})}
}
// ---- frame around every view ----
let DT=0,lastT=0;const TABS=['Counter','Prep table','Cooking'];
function tabIcon(i,x,y){if(i===0)at(x,y+13,.2,0,()=>critter(0,0,1,looks(0,{})));if(i===1){rr(x-15,y-6,30,17,6,'#d9985a');at(x+4,y-3,.6,.7,()=>{pa('M-26 -3H6V9Q-18 9 -26 -3Z','#f4f0f8');rr(6,-5,22,11,5,'#8a4a3a')})}if(i===2){rr(x-14,y-2,28,14,6,'#8f98a8');rr(x+12,y+1,11,5,2.5,'#5a4a56');flameRow(x,y+18,5,22);const p=(T*.7)%1;g.globalAlpha=1-p;el(x,y-6-p*10,4,4,'#fff');g.globalAlpha=1}}
function hud(){
  g.fillStyle=lin(0,0,0,124,'#5a3352','#7a4668');g.fillRect(0,0,960,122);rr(0,118,960,8,4,'#c98a5f');
  const tk=S.cs.filter(c=>c.taken);tk.forEach((c,i)=>ticket(c,5+i*159,5,154,113));
  if(!tk.length){text('Order tickets hang here',480,50,20,'#ffe3cc');text('Click a customer to take the first order.',480,76,15,'#e0b8c8')}
  g.fillStyle=lin(0,546,0,600,'#6a3f62','#4a2a48');g.fillRect(0,546,960,54);
  const badge=[S.cs.filter(c=>!c.taken).length,S.cs.filter(c=>c.dish&&curStep(c)!=='cook').length,S.cs.filter(c=>curStep(c)==='cook').length];
  TABS.forEach((n,i)=>{const x=8+i*158,on=view===i;rr(x,551,150,44,22,on?lin(0,551,0,595,'#ffd08a','#ff9f7a'):'#8a5a80');tabIcon(i,x+28,571);text(n,x+90,574,16,on?PLUM:'#fff1e0');if(badge[i]){el(x+140,556,11,11,'#ec5f55');text(badge[i],x+140,557,13,'#fff')}if(partnerView===i&&conn){const nm=(S.names[role==='guest'?0:1]||'?');rr(x+6,540,Math.min(80,16+nm.length*8),17,8.5,'#5fc487');fit(nm,x+14,549,11,'#fff','left',66)}hit(x,548,150,50,()=>{view=i;held=null;brush=null;if(role==='guest')send({t:'look'});const c=S.cs.find(q=>q.id===sel);if(i===2&&c)focusGear(c);sfx('swish')})});
  text('Day '+S.day,494,564,15,'#ffe3cc','left');const done=S.spawned-S.cs.length;rr(494,576,96,13,6.5,'#3a1f3a');rr(496,578,Math.max(9,92*done/S.total),9,4.5,'#8fe09a');text(done+'/'+S.total,612,583,12,'#ffe3cc');
  coin(655,573,12);text(S.coins,672,574,17,'#ffe08a','left');spoon(748,573,1);text(S.gems,762,574,17,'#ffe08a','left');
  if(S.streak>1){const q=1+.06*sin(T*6);at(832,573,q,0,()=>{rr(-34,-15,68,30,15,lin(0,-15,0,15,'#ffb04a','#ec5f55'));text('×'+S.streak+' good',0,1,12.5,'#fff')})}
  btn('Pause',878,556,74,33,()=>openPause());
}
function drawToast(){const t=toast,x=640,a=Math.min(1,(T-t.at)*5),h=104+t.rows.length*21,y=134-(1-a)*30;g.globalAlpha=a;shade(x+155,y+h,150,12,.35);rr(x,y,310,h,24,lin(0,y,0,y+h,'#fffdf6','#ffe9cc'));fit(t.name+': '+t.avg+'%',x+18,y+24,19,WINE,'left',150);for(let i=0;i<3;i++)starI(x+212+i*32,y+25,16,t.avg>=[50,75,95][i]);fit('“'+t.line+'”',x+18,y+48,13,PLUM,'left',276);
  t.rows.forEach((r,i)=>{const Y=y+70+i*21;fit(r[0],x+18,Y,12.5,PLUM,'left',82);rr(x+106,Y-5,150,11,5.5,'#ecd5c8');rr(x+106,Y-5,Math.max(11,150*r[1]/100),11,5.5,r[1]>74?'#5fc487':r[1]>49?'#f5b43c':'#ec5f55');text(r[1],x+286,Y,12.5,WINE)});
  coin(x+30,y+h-20,10);text('+'+t.tip,x+46,y+h-19,16,'#c8701f','left');if(t.gem){spoon(x+110,y+h-20,.85);text('+1',x+122,y+h-19,16,'#c8701f','left')}if(t.special)fit('Daily special!',x+290,y+h-19,12.5,'#e8685a','right',120);g.globalAlpha=1;hit(x,y,310,h,()=>toast=null)}
function draw(){
  g=screen;g.setTransform(2,0,0,2,0,0);g.globalAlpha=1;g.lineCap=g.lineJoin='round';hits=[];mx=mouse.x;my=mouse.y;
  if(!S||S.phase==='shop'){if(S&&stageLook==='wall'){wallTo();drawTop(300,310);picOf(MENUS[1],260,330,80,'side')}else counterScene(false);return}
  if(sel&&!S.cs.some(c=>c.id===sel)){sel=null;held=null;brush=null}
  if(!sel){const f=S.cs.find(c=>c.taken);if(f)sel=f.id}
  if(S.last&&S.last.id!==toastId){toastId=S.last.id;toast={...S.last,at:T};const W=walkers[S.last.cid];leaving={t:T,x:W?W.x:300,look:S.last.look,avg:S.last.avg,m:MENUS[S.last.menu],d:S.last.d};sfx(S.last.avg>74?'yum':'meh',S.last.look);sfx('coins',S.last.tip)}
  view===0?counterScene(true):view===1?drawPrep():drawCook();hud();
  if(toast&&T-toast.at<5)drawToast();
  if(held&&view===1){const c=S.cs.find(q=>q.id===sel),m=c&&MENUS[c.order.menu],s=c&&curStep(c);if(m&&(s==='scatter'||s==='stack')&&own(m.tops,held)){shade(mx+3,my+16,24,10,.25);ing(m.tops[held][2],mx,my,s==='stack'?.72:.5)}}
}
let ink=0;function frame(n){requestAnimationFrame(frame);const now=n/1000;DT=Math.min(.05,now-lastT);lastT=now;T=calm?Math.floor(now*2)/2:now;settle(DT/2);settle(DT/2);if(brush&&now-ink>.06){ink=now;flushInk()}draw();drawLive();hear()}

// ---------- input ----------
const cvs=document.getElementById('cv');
function pos(e){const r=cvs.getBoundingClientRect();mouse={x:(e.clientX-r.left)*960/r.width,y:(e.clientY-r.top)*600/r.height};mx=mouse.x;my=mouse.y}
window.addEventListener('pointermove',e=>{const L=brush&&e.getCoalescedEvents?e.getCoalescedEvents():[];for(const q of L.length?L:[e]){pos(q);if(brush)addInk()}});
let downAt=null;
cvs.addEventListener('pointerdown',e=>{pos(e);if(!S||S.phase!=='play')return;if(e.button===2){held=null;return}draw();downAt={x:mx,y:my};drag=false;
  for(let i=hits.length-1;i>=0;i--){const h=hits[i];if(inside(h.x,h.y,h.w,h.h)){h.fn();break}}});
for(const ev of['pointerup','pointercancel','blur'])window.addEventListener(ev,e=>{if(!S)return;if(e.clientX!==undefined)pos(e);if(brush){flushInk();brush=null}send({t:'stop'});
  if(drag&&held&&downAt&&Math.hypot(mx-downAt.x,my-downAt.y)>24){if(ev==='pointerup')dropHeld();held=null}drag=false});
window.addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||!S||S.phase!=='play')return;if(e.key&&'123'.includes(e.key)){view=+e.key-1;held=null;brush=null}if(e.key==='Escape')held?held=null:openPause();if(e.key==='v')viewMode=viewMode==='top'?'side':'top';if(e.key==='m'){cfg.quiet=!cfg.quiet;readCfg();volumes()}});
cvs.addEventListener('contextmenu',e=>e.preventDefault());
