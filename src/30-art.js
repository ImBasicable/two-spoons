const TAU=Math.PI*2,sin=Math.sin,cos=Math.cos;let T=0,mx=480,my=300;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---- paint helpers: no outlines. A filled shape gets a soft inner edge in its own darker shade ----
const P=h=>h.length<6?[1,2,3].map(i=>parseInt(h[i]+h[i],16)):[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const memo=new Map(),mix=(a,b,t)=>{const k=a+b+(t=Math.round(t*40)/40);let v=memo.get(k);if(!v){v='#'+P(a).map((v,i)=>Math.round(v+(P(b)[i]-v)*t).toString(16).padStart(2,'0')).join('');memo.set(k,v)}return v};
const lt=(c,t=.3)=>mix(c,'#fff3dc',t),dk=(c,t=.3)=>mix(c,'#2a1428',t);
const lin=(x0,y0,x1,y1,...s)=>{const q=g.createLinearGradient(x0,y0,x1,y1);s.forEach((c,i)=>q.addColorStop(i/(s.length-1),c));return q};
const rad=(x,y,r,...s)=>{const q=g.createRadialGradient(x,y,0,x,y,r);s.forEach((c,i)=>q.addColorStop(i/(s.length-1),c));return q};
const edge=(s,w,p)=>{if(w<2)return;const A=g.globalAlpha;g.strokeStyle=s;g.globalAlpha=A*.13;g.lineWidth=w*1.5;p?g.stroke(p):g.stroke();g.globalAlpha=A};
const fs=(f,s,w=2.5)=>{if(f){g.fillStyle=f;g.fill();if(s)edge(s,w)}else if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke()}};
const rr=(x,y,w,h,r,f,s,lw)=>{g.beginPath();g.roundRect(x,y,w,h,r);fs(f,s,lw)};
const el=(x,y,a,b,f,s,lw,rot=0)=>{g.beginPath();g.ellipse(x,y,a,b,rot,0,TAU);fs(f,s,lw)};
const pa=(d,f,s,lw)=>{const p=new Path2D(d);if(f){g.fillStyle=f;g.fill(p)}if(s){if(f)edge(s,lw||2.5,p);else{g.strokeStyle=s;g.lineWidth=lw||2.5;g.stroke(p)}}};
const at=(x,y,s,r,fn)=>{g.save();g.translate(x,y);g.rotate(r||0);Array.isArray(s)?g.scale(...s):g.scale(s,s);fn();g.restore()};
const glow=(x,y,r,c,a=.5)=>{g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a;g.fillStyle=rad(x,y,r,c,c.length===7?c+'00':'#00000000');g.fillRect(x-r,y-r,r*2,r*2);g.restore()};
const shade=(x,y,a,b,o=.3)=>{g.save();g.translate(x,y);g.scale(1,b/a);g.fillStyle=rad(0,0,a,`rgba(35,12,30,${o})`,`rgba(35,12,30,${o*.6})`,'rgba(35,12,30,0)');g.beginPath();g.arc(0,0,a,0,TAU);g.fill();g.restore()};
const text=(t,x,y,s,c,al='center')=>raw(tr(t),x,y,s,c,al);
// already translated text
const raw=(t,x,y,s,c,al='center')=>{g.font=`bold ${s}px "Trebuchet MS",Verdana,sans-serif`;g.textAlign=al;g.textBaseline='middle';g.fillStyle=c;g.fillText(t,x,y)};
// paint once into a sprite, then reuse it: x,y,w,h is the area the drawing covers
const sprites=new Map();
function bake(k,x,y,w,h,fn,q=2){let c=sprites.get(k);if(!c){c=document.createElement('canvas');c.width=Math.ceil(w*q);c.height=Math.ceil(h*q);const old=g;g=c.getContext('2d');g.scale(q,q);g.translate(-x,-y);g.lineCap=g.lineJoin='round';fn();g=old;sprites.set(k,c)}g.drawImage(c,x,y,w,h)}
const H=n=>{const v=sin(n*127.1)*43758.5453;return v-Math.floor(v)};
const steam=(x,y,n=3,a=.32)=>{for(let i=0;i<n*3;i++){const p=(T*.28+i/(n*3)+H(i+x)*.1)%1,r=7+p*20;g.globalAlpha=a*sin(p*Math.PI);g.fillStyle=rad(x+(H(i)-.5)*n*16+sin(T*1.4+i)*7*p,y-p*78,r,'#fff','#ffffff00');g.fillRect(x-120,y-140,240,180)}g.globalAlpha=1};

// ---- squish springs: poke something and it wobbles back ----
const springs={};const spring=k=>springs[k]||(springs[k]={x:0,v:0}),poke=(k,v=9)=>{spring(k).v+=v};
const settle=dt=>{for(const k in springs){const q=springs[k];q.v+=(-190*q.x-9*q.v)*dt;q.x+=q.v*dt}};
const jig=(x,y,k,fn,s=1)=>{const q=Math.max(-.3,Math.min(.3,spring(k).x));at(x,y,[s*(1+q),s*(1-q)],0,fn)};

// ---- fluffy customers ----
// a plush ball: a soft body under four layers of short, round-tipped hairs, lit from the upper left
function fur(x,y,a,b,c,o={}){
  const L=(o.len||10)*.85,sd=Math.round(o.seed||0),m=L*2+6;
  at(x,y,1,sin(T*1.7+sd)*.018,()=>bake(['fur',a.toFixed(1),b.toFixed(1),c,L,sd].join(),-a-m,-b-m,(a+m)*2,(b+m)*2,()=>{
    g.save();g.scale(1,b/a);g.fillStyle=rad(-a*.3,-a*.4,a*1.7,lt(c,.4),lt(c,.1),c,dk(c,.2));g.beginPath();g.arc(0,0,a,0,TAU);g.fill();g.restore();
    [[.97,1,1],[.84,.95,.9],[.62,.9,.62],[.34,.85,.5]].forEach(([q,l,al],k)=>{const n=Math.round((a+b)*[1.5,1.3,.85,.45][k]);
      for(let i=0;i<n;i++){const an=(i+H(i+k*31+sd)*.9)/n*TAU,ca=cos(an),sa=sin(an),X=ca*a*q,Y=sa*b*q,len=L*l*(.55+H(i*3+k+sd)*.65),be=(H(i*5+k+sd)-.5)*len*.9;
        const sh=Math.max(0,Math.min(1,(sa*.75+ca*.4)*q*.5+.5+(H(i*9+k)-.5)*.3));g.globalAlpha=al;g.strokeStyle=mix(lt(c,.42),dk(c,.2),sh);g.lineWidth=Math.min(5.5,2.2+a*.05);g.beginPath();g.moveTo(X,Y);g.quadraticCurveTo(X+ca*len*.6,Y+sa*len*.6,X+ca*len-sa*be,Y+sa*len+ca*be+len*.18);g.stroke()}});g.globalAlpha=1;
  },2.4));
}
const jelly=(x,y,a,b,c)=>{el(x,y,a,b,rad(x-a*.3,y-b*.45,a*1.7,lt(c,.45),c,dk(c,.28)));el(x-a*.38,y-b*.55,a*.24,b*.12,'#ffffff77',0,0,-.45);g.save();g.beginPath();g.ellipse(x,y,a,b,0,0,TAU);g.clip();el(x,y+b*.95,a*.8,b*.3,'#ffffff22');g.restore()};
function critter(x,y,s,o){
  const t=T+o.seed*3.1,c=o.col,pale=lt(c,.72),yay=o.mood==='yay',cross=o.mood==='cross',frog=o.kind==='frog',sd=o.seed*40;
  const wk=o.walk?sin(T*13+o.seed):0,hop=yay?Math.abs(sin(t*4.4))*18:o.walk?Math.abs(wk)*13:o.hop||0,sp=Math.max(-.3,Math.min(.3,spring('c'+o.seed).x)),q0=(yay?(1-hop/18)*.09:0)+sin(t*2.2)*.016+sp+(o.chew?sin(t*15)*.022:0);
  const ball=(X,Y,a,b,col,op={})=>frog?jelly(X,Y,a+4,b+4,col):fur(X,Y,a,b,col,{seed:sd+X,...op});
  shade(x,y,72*s,14*s,.35);if(o.walk)for(const q of[-1,1])at(x+q*20*s+(o.vx||0)*wk*q*9*s,y-Math.max(0,wk*q)*17*s,s,0,()=>{el(0,-2,17,10,rad(-4,-6,22,lt(pale,.3),pale,dk(c,.12)))});
  at(x,y-hop*s,[s*(1+q0),s*(1-q0)],wk*.055+(o.vx||0)*.05,()=>{
    if(o.kind==='cat')for(let i=0;i<9;i++){const p=i/8,w=sin(t*(cross?5:1.8)-p*1.6)*13*p;fur(38+sin(p*2.2)*38+w,-14-p*74,13+sin(p*Math.PI)*8,13+sin(p*Math.PI)*8,i>6?pale:c,{len:9,hairs:4,dense:.6,seed:sd+i})}
    if(o.kind==='bunny')fur(48,-20,15,15,pale,{len:9,hairs:5,seed:sd});
    ball(0,-36,46,42,c);ball(0,-26,27,27,pale,{len:7,hairs:8});
    const arm=(q,up,a)=>at(q*40,-52,[q,1],a,()=>up?(ball(9,-20,12,20,c,{len:7,hairs:4}),ball(14,-40,13,12,pale,{len:6,hairs:2})):(ball(4,14,12,18,c,{len:7,hairs:4}),ball(2,30,12,10,pale,{len:5,hairs:2})));
    if(o.carry){arm(1,1,.12+wk*.04);arm(-1,1,.12-wk*.04)}else arm(1,yay,yay?sin(t*9)*.16:cross?0:sin(t*1.7)*.05);if(!o.carry)arm(-1,yay||o.wave,yay?sin(t*9)*.16:o.wave?.1+sin(t*7)*.22:cross?Math.abs(sin(t*8))*.25:0);
    if(o.fit)fitOn(o.fit,t);
    // knitwear
    if(o.wear==='scarf'){at(20,-58,1,sin(t*2)*.09,()=>{rr(-10,-4,21,46,9,lin(0,0,0,44,'#ff8a72','#d9485a'));for(let i=0;i<4;i++)rr(-8+i*4.8,38,3.6,12,2,'#ffd9a8')});for(let i=0;i<9;i++){const k=(i-4)/4;el(k*41,-70+(1-k*k)*13,10,11,rad(k*41-3,-74+(1-k*k)*13,16,'#ffb09a','#ef6059','#c93f55'))}}
    if(o.wear==='bow'){for(const q of[-1,1])jelly(q*15,-60,14,11,'#58c4b8');jelly(0,-60,7,8,'#8be3d4')}
    if(o.wear==='apron'){rr(-30,-60,60,58,18,lin(0,-62,0,0,'#fff8ea','#ffdcb8'));at(0,-28,.8,0,()=>pa('M0 14C-24 -2 -14 -20 0 -8C14 -20 24 -2 0 14Z','#ff8f9e'))}
    const look=Math.max(-1,Math.min(1,(mx-x)/300)),Y=-46;
    at(0,-70,o.chew?[1+.025*sin(t*15),1-.03*sin(t*15)]:1,sin(t*.9)*.05+(yay?sin(t*4.4)*.06:0),()=>{const tw=H(Math.floor(t*1.3))>.75?sin(t*28)*.1:0;
      if(o.kind==='cat')for(const q of[-1,1])at(q*39,Y-39,[q,1],.12+q*tw,()=>{fur(0,-3,19,20,c,{len:9,hairs:6,seed:sd+q});pa('M-15 4Q-8 -36 12 -37Q24 -22 19 9Z',lin(0,-36,0,8,lt(c,.18),c));pa('M-7 3Q-3 -21 9 -23Q15 -12 12 6Z',lin(0,-22,0,6,'#ffc9c4','#ff9ca0'));fur(-2,5,7,5,pale,{len:8,hairs:0,seed:sd})});
      if(o.kind==='mouse')for(const q of[-1,1])at(q*46,Y-40,1,q*tw,()=>{fur(0,0,29,28,c,{len:8,hairs:6,seed:sd+q});el(0,2,18,17,rad(0,0,20,'#ffd3d8','#ff9fb0'))});
      if(o.kind==='bear'||o.kind==='panda')for(const q of[-1,1])at(q*42,Y-39,1,q*tw,()=>{fur(0,0,20,19,o.kind==='panda'?'#4a4050':c,{len:8,hairs:6,seed:sd+q});if(o.kind==='bear')el(0,3,10,9,pale)});
      if(o.kind==='bunny')for(const q of[-1,1])at(q*30,Y-40,[q,1],(q>0?1.0:.12)+sin(t*2+q)*.07+tw,()=>{fur(0,-34,16,38,c,{len:7,hairs:12,seed:sd+q});el(0,-32,8,27,lin(0,-60,0,0,'#ffd3d8','#ffabb8'))});
      ball(0,Y,64,52,c,{len:11,hairs:55});
      if(frog)for(const q of[-1,1])jelly(q*33,Y-44,21,20,c);
      if(o.kind==='cat'){for(const k of[-1,0,1])for(let i=0;i<3;i++)el(k*17,Y-41+Math.abs(k)*4+i*6,5.5-i*1.3,6,dk(c,.3)+'88')}
      if(o.kind==='panda')for(const q of[-1,1])at(q*27,Y,1,q*.4,()=>fur(0,0,18,21,'#4a4050',{len:6,seed:sd+q}));
      if(o.kind==='bear')fur(0,Y+18,24,17,pale,{len:6,hairs:3,seed:sd});else if(!frog){fur(-11,Y+19,15,11,pale,{len:6,hairs:3,seed:sd});fur(11,Y+19,15,11,pale,{len:6,hairs:3,seed:sd+9})}
      if(!frog)fur(3,Y-49,9,7,lt(c,.25),{len:13,hairs:0,seed:sd+3});
      const ex=frog?33:27,ey=frog?Y-45:Y-1,bl=(t%3.7)<.13;
      for(const q of[-1,1]){const X=q*ex;
        if(yay||bl){g.strokeStyle='#4a2540';g.lineWidth=5;g.beginPath();yay?g.arc(X,ey+5,10,Math.PI*1.12,Math.PI*1.88):(g.moveTo(X-8,ey+2),g.quadraticCurveTo(X,ey+6,X+8,ey+2));g.stroke()}
        else{const dx=look*3;el(X+dx,ey,11,cross?11:14,lin(0,ey-13,0,ey+14,'#38182f','#4a2540',o.eye));el(X+dx+3.5,ey-5,4.2,4.8,'#fff');el(X+dx-3.5,ey+5,2.4,2.6,'#ffffffcc');if(cross){g.strokeStyle=frog?dk(c,.45):'#4a2540';g.lineWidth=6;g.beginPath();g.moveTo(X+q*11,ey-19);g.lineTo(X-q*9,ey-11);g.stroke()}}
        el(q*46,Y+18,14,9,rad(q*46,Y+18,14,'#ff7f8ecc','#ff7f8e00'))}
      if(!frog){el(0,Y+12,7,5,rad(-2,Y+10,9,'#ffb0b2','#f0707f'));el(-2,Y+10,2.4,1.4,'#ffffffaa')}
      g.strokeStyle='#5a2a45';g.lineWidth=3.4;
      if(yay){pa(`M-13 ${Y+20}Q0 ${Y+25} 13 ${Y+20}Q13 ${Y+41} 0 ${Y+41}Q-13 ${Y+41} -13 ${Y+20}Z`,'#a8324f');el(0,Y+36,8,5,'#ff9aa5')}
      else{g.beginPath();if(cross)g.arc(0,Y+33,10,Math.PI*1.2,Math.PI*1.8);else{g.moveTo(-11,Y+20);g.quadraticCurveTo(-6,Y+28,0,Y+20);g.quadraticCurveTo(6,Y+28,11,Y+20)}g.stroke()}
      if(frog&&!o.hat){for(let i=0;i<9;i++){const k=(i-4)/4;el(k*50,Y-62-(1-k*k)*7,9,12,rad(k*50-3,Y-68,16,'#ffe0a0','#f6b64f','#d98a3c'))}fur(0,Y-82,17,15,'#fff0d8',{len:9,hairs:14,seed:sd})}
      if(o.wear==='flower'){for(let i=0;i<6;i++)jelly(36+cos(i*1.047)*11,Y-42+sin(i*1.047)*11,9,9,'#fff0f6');jelly(36,Y-42,7,7,'#ffc83e')}
      if(o.wear==='cap'){pa(`M-42 ${Y-36}Q-40 ${Y-76} 4 ${Y-76}Q44 ${Y-74} 44 ${Y-38}Q0 ${Y-52} -42 ${Y-36}Z`,lin(0,Y-76,0,Y-36,'#8ab8f0','#4a7ac0'));pa(`M20 ${Y-46}Q66 ${Y-48} 72 ${Y-32}Q46 ${Y-38} 22 ${Y-34}Z`,'#3f68a8');el(2,Y-76,6,4,'#cfe4ff')}
      if(o.wear==='crown'){pa(`M-28 ${Y-44}L-34 ${Y-82}L-14 ${Y-64}L0 ${Y-90}L14 ${Y-64}L34 ${Y-82}L28 ${Y-44}Q0 ${Y-54} -28 ${Y-44}Z`,lin(0,Y-90,0,Y-44,'#fff0a0','#ffc02e','#e0901c'));for(const[a,b,c1]of[[-18,-56,'#ff5a6a'],[0,-61,'#5ac8e0'],[18,-56,'#6fd08a']])el(a,Y+b,4.5,4.5,c1)}
      if(o.wear==='glasses'){for(const q of[-1,1])el(q*27,Y,19,19,'#ffffff22','#5a3a5a',0),el(q*27,Y,19,19,null,'#5a3a5a',4);st(`M-8 ${Y-2}Q0 ${Y-7} 8 ${Y-2}`,'#5a3a5a',4)}
      if(o.wear==='apron'){for(let i=0;i<5;i++)jelly(-32+cos(i*1.257+.3)*10,Y-42+sin(i*1.257+.3)*10,8,8,'#ffb3c4');jelly(-32,Y-42,6,6,'#ffd66b')}
      if(o.hat&&o.hat!=='none')at(0,Y-(frog?66:38),1,0,()=>hatOn(o.hat,t,frog));
    });
  });
}
const heart=(x,y,s,a)=>{g.globalAlpha=a;at(x,y,s,0,()=>pa('M0 12C-22 -2 -14 -18 0 -7C14 -18 22 -2 0 12Z',lin(0,-14,0,12,'#ff8f9e','#d93a62'),'#8c2348',2));g.globalAlpha=1};
const lantern=(x,y,s,c)=>{glow(x,y,95*s,c,.32+sin(T*2+x)*.05);at(x,y,s,sin(T*.9+x)*.05,()=>{g.strokeStyle='#3b2436';g.lineWidth=2;g.beginPath();g.moveTo(0,-44);g.lineTo(0,-24);g.stroke();el(0,0,23,27,rad(-3,2,30,'#fff0b8',lt(c,.15),dk(c,.16)),dk(c,.5),2);g.strokeStyle=dk(c,.3)+'88';g.lineWidth=1.5;for(const k of[7,16]){g.beginPath();g.ellipse(0,0,k,27,0,0,TAU);g.stroke()}rr(-11,-30,22,7,3,'#5a3340','#331c2c',1.5);rr(-11,23,22,7,3,'#5a3340','#331c2c',1.5);g.strokeStyle='#ffd27a';g.lineWidth=2;for(const k of[-4,0,4]){g.beginPath();g.moveTo(k,30);g.lineTo(k*1.4,42);g.stroke()}})};
function wood(y,h,c){g.fillStyle=lin(0,y,0,y+h,lt(c,.12),c,dk(c,.35));g.fillRect(0,y,960,h);g.strokeStyle=dk(c,.35)+'66';g.lineWidth=1.5;for(let i=0;i<16;i++){const Y=y+H(i*3+y)*h,X=H(i*7)*900;g.beginPath();g.moveTo(X,Y);g.bezierCurveTo(X+60,Y-4,X+120,Y+5,X+130+H(i)*110,Y);g.stroke()}}

const cloud=(x,y,s,c,a)=>{g.globalAlpha=a;for(const[dx,dy,q]of[[-52,8,24],[-26,-8,32],[8,-18,38],[42,-4,30],[66,10,20],[6,10,34]])el(x+dx*s,y+dy*s,q*s,q*s*.82,rad(x+dx*s-6,y+(dy-12)*s,q*s*1.4,lt(c,.6),c));g.globalAlpha=1};
// ---- ingredients: each is drawn about 90 wide around 0,0, then stored as a sprite ----
const ruf=(a,b,n,am,ph=0,x=0,y=0)=>{g.beginPath();for(let i=0;i<=n*10;i++){const t=i/(n*10)*TAU,q=1+am*sin(t*n+ph)+am*.5*sin(t*(n*.5|0)+ph*2);g.lineTo(x+cos(t)*a*q,y+sin(t)*b*q)}g.closePath()};
const fl=f=>{g.fillStyle=f;g.fill()},st=(d,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.stroke(new Path2D(d))};
const wet=(x,y,a,b,rot=-.4,o=.75)=>{g.globalAlpha=o;el(x,y,a,b,'#fff',0,0,rot);g.globalAlpha=1};
const leafy=(c0,c1,c2)=>{pa('M-40 14C-34 -18 -2 -34 42 -26C36 8 6 32 -40 14Z',lin(-20,-26,14,26,c0,c1,c2));st('M-46 18Q-8 4 34 -20',lt(c0,.45),3.4);for(const[a,b,c,d]of[[-22,9,-20,-12],[-6,2,-2,-22],[10,-7,18,-25],[-16,7,-2,19],[2,-1,18,9],[16,-11,30,-6]])st(`M${a} ${b}Q${(a+c)/2+3} ${(b+d)/2} ${c} ${d}`,lt(c0,.3)+'aa',2);wet(-10,-14,11,3.4,-.35,.4)};
const berry=(x,y,q,c)=>{el(x,y,q,q,rad(x-q*.35,y-q*.4,q*1.7,lt(c,.45),c,dk(c,.42)));wet(x-q*.35,y-q*.42,q*.24,q*.15)};
const ING={
 cheese:['Cheese',()=>{pa('M-40 -14Q-38 -20 -30 -20L26 -27Q34 -28 36 -20L43 10Q44 17 36 19Q28 20 24 27Q20 33 12 27Q4 20 -8 25L-26 28Q-34 29 -36 21Z',lin(0,8,0,32,'#f39a24','#e07f1c'));pa('M-40 -18Q-38 -24 -30 -24L26 -31Q34 -32 36 -24L43 6Q44 13 36 15Q28 16 24 22Q20 28 12 22Q4 15 -8 20L-26 23Q-34 24 -36 16Z',lin(-30,-28,26,26,'#fff0a0','#ffd052','#ffb43a'));for(const[x,y,a,b]of[[-16,-6,8,6],[14,-14,6,4.5],[19,6,5,3.8],[-22,10,4,3]]){el(x,y,a,b,lin(0,y-b,0,y+b,'#e08a1e','#ffc04a'));el(x,y+b*.55,a*.7,b*.35,'#fff0a0aa')}wet(-4,-22,20,2.2,-.12,.7)}],
 lettuce:['Lettuce',()=>{ruf(43,33,11,.075);fl(rad(0,4,48,'#8ed25a','#66b84a','#459a44'));ruf(38,28,11,.085,.7,-1,-2);fl(rad(-6,-4,44,'#f3ffc4','#c9f07c','#8fd658'));ruf(20,15,7,.07,.3,-2,2);fl(rad(-2,4,22,'#fdffe6','#e9fbb2'));st('M-4 26Q-2 8 0 -22','#fbffe0',6);for(const q of[-1,1])for(const[y,l]of[[14,24],[4,28],[-7,22]])st(`M-2 ${y}Q${q*l*.5} ${y-2} ${q*l} ${y-13}`,'#f6ffd2cc',2.6);for(const[x,y,q]of[[-22,-12,3.4],[20,8,4],[10,-19,2.6]]){el(x,y+1,q,q,'#5fa64444');wet(x,y,q*.8,q*.8,0,.75)}}],
 tomato:['Tomato',()=>{el(1,5,42,34,lin(0,-20,0,40,'#d8323a','#a81f35'));el(0,0,42,34,rad(-10,-12,64,'#ff7a5c','#ef3f3c','#cf2b3c'));el(0,0,37,29.5,rad(-8,-8,50,'#ffc0a0','#ff8f76','#f9665a'));for(let i=0;i<5;i++){at(0,0,1,i*TAU/5+.3,()=>at(21,0,[1,.86],0,()=>{pa('M-10 0C-10 -11 6 -13 12 -8C16 -3 16 3 12 8C6 13 -10 11 -10 0Z',rad(2,0,17,'#ffb054','#f4582f','#d63a35'));for(const[x,y]of[[-3,-4],[5,-5],[8,2],[0,4]]){el(x,y,3.4,2.2,'#ffe9ae',0,0,x);el(x-.6,y-.5,1.3,.8,'#fff')}}))}el(0,0,7,5.5,'#ffd9bd');wet(-20,-18,11,3.4,-.6,.8);wet(-30,-7,3,2.2,0,.7)}],
 onion:['Onion',()=>{for(const[a,b,w]of[[38,29,9],[25,19,7.5],[13,9.5,6]]){el(0,2.5,a,b,null,'#a65fae66',w+1);el(0,0,a,b,null,'#c98bd6',w);el(0,-.6,a-.8,b-.8,null,'#fbeefd',w*.62);el(0,-.6,a-1.5,b-1.5,null,'#e6c6ee',1.2)}for(const[a,b]of[[38,29],[25,19]]){g.strokeStyle='#fff';g.lineWidth=2.6;g.beginPath();g.ellipse(0,-.5,a,b,0,3.6,4.6);g.stroke()}}],
 pickle:['Pickle',()=>{ruf(40,32,16,.03,0,1,4);fl(lin(0,-10,0,38,'#5f8a2c','#3f6a28'));ruf(40,32,16,.03);fl(rad(-8,-10,58,'#a8c850','#7da63a','#557f2c'));ruf(34,26.5,16,.03);fl(rad(-6,-6,42,'#f4f7b8','#d9e685','#b4cf5e'));for(let i=0;i<3;i++)at(0,0,1,i*TAU/3+.5,()=>{pa('M4 0C6 -10 18 -13 23 -7C26 -2 26 3 22 7C16 12 6 9 4 0Z','#bfd86aaa');for(const[x,y]of[[10,-3],[16,-6],[19,1],[13,4]])el(x,y,3.6,2,'#fffbd8',0,0,.4)});wet(-18,-17,10,3,-.5,.75)}],
 pepperoni:['Pepperoni',()=>{el(0,5,38,32,lin(0,0,0,38,'#8e1f28','#6b1622'));el(0,0,38,32,rad(-6,-10,54,'#e8604a','#c8332f','#9a2029'));el(1,3,30,24,rad(4,10,36,'#f27a4a','#d8432f','#b52a2c'));for(let i=0;i<20;i++){const a=H(i)*TAU,q=Math.sqrt(H(i+30))*29;el(cos(a)*q,sin(a)*q*.82,2.2+H(i+9)*2.4,1.8+H(i+5)*1.6,i%3?'#ffb89a99':'#7f1c26aa')}el(8,11,12,5,'#ff9d4a77');wet(-14,-15,11,3.4,-.5,.7)}],
 mushroom:['Mushroom',()=>{pa('M-10 0C-8 14 -14 24 -9 32Q0 38 10 32C14 24 8 14 10 0Z',lin(-12,0,12,0,'#fffaf0','#f0dcc2','#d4b698'));pa('M-42 4C-44 -20 -22 -34 0 -34C22 -34 44 -20 42 4C40 14 26 14 14 8Q0 2 -14 8C-26 14 -40 14 -42 4Z',lin(0,-34,0,12,'#c99a72','#a8734f'));pa('M-35 2C-35 -15 -18 -27 0 -27C18 -27 35 -15 35 2C31 8 22 8 13 4Q0 -2 -13 4C-22 8 -31 8 -35 2Z',lin(0,-27,0,8,'#fffaf0','#f3dfc6'));for(let i=-4;i<5;i++)st(`M${i*3} -3Q${i*5} -1 ${i*7} ${3-Math.abs(i)*.4}`,'#a8734f99',1.8);wet(-20,-24,9,2.8,-.6,.5)}],
 olive:['Olive',()=>{el(0,4,33,28,'#2c2a3c');el(0,0,33,28,rad(-10,-12,52,'#7f7896','#4d4663','#2f2a42'));el(0,0,17,13.5,rad(0,6,20,'#a78a6a','#5a4148','#2a2032'));el(0,2,14,10,'#e9a873');wet(-17,-15,9,3.4,-.6,.8)}],
 basil:['Basil',()=>{at(-6,8,.72,.7,()=>leafy('#8edb74','#4fae50','#2f8246'));at(2,-4,1,-.1,()=>leafy('#a6e87e','#5bbd55','#358c48'))}],
 mint:['Mint',()=>{for(const[a,q]of[[2.6,.62],[.5,.62],[-1.1,.8]])at(cos(a)*15,sin(a)*12,q,a,()=>{pa('M-36 0C-26 -22 8 -26 38 0C8 26 -26 22 -36 0Z',lin(-30,-18,20,20,'#c6ffe0','#6fd6a4','#3aa680'));st('M-36 0H32','#e6fff2',3);for(const x of[-18,-4,10])for(const k of[-1,1])st(`M${x} 0L${x+11} ${k*12}`,'#e6fff2aa',2)})}],
 egg:['Egg',()=>{pa('M-40 4C-40 -18 -18 -30 4 -28C28 -26 42 -8 40 8C38 26 18 34 -4 32C-26 30 -40 22 -40 4Z',lin(0,-10,0,36,'#ead7cf','#d3b4b4'));pa('M-40 0C-40 -22 -18 -34 4 -32C28 -30 42 -12 40 4C38 22 18 30 -4 28C-26 26 -40 18 -40 0Z',rad(-10,-12,60,'#fff','#fffaf2','#f3e4dc'));el(3,0,20,18,rad(-3,-5,28,'#ffd95e','#ff9f2e','#ee7a22'));el(3,5,14,9,'#ffb84488');wet(-4,-8,7,3.6,-.5,.9);wet(-26,-13,7,2.6,-.7,.9)}],
 corn:['Corn',()=>{for(const[x,y,a]of[[-22,8,-.4],[4,14,.2],[26,6,.5],[-12,-12,.3],[14,-10,-.3],[0,-26,.1]])at(x,y,1,a,()=>{pa('M-11 -7C-8 -14 8 -14 11 -7C14 4 6 13 0 13C-6 13 -14 4 -11 -7Z',rad(-4,-6,25,'#fff6a0','#ffd23c','#f0a020'));el(0,10,4,3,'#fff3c8');wet(-4,-6,3.4,2,-.3,.85)})}],
 scallion:['Scallion',()=>{for(const[x,y,q]of[[-20,10,.9],[17,13,.8],[-3,-13,1]])at(x,y,q,0,()=>{el(0,5,19,15,'#3f9148');el(0,0,19,15,lin(-15,-10,15,12,'#a5e67a','#5dba55'));el(0,0,14,10.5,'#ecffc8');el(0,0,10,7,'#8cd668');el(0,1,6,4,'#4f9f4c');wet(-9,-8,4,1.8,-.6,.8)})}],
 nori:['Nori',()=>{pa('M-30 -28Q-8 -34 12 -29Q28 -27 32 -30Q36 -2 31 28Q8 34 -8 28Q-24 26 -32 30Q-35 0 -30 -28Z',lin(-28,-28,28,28,'#3f7a62','#22513f','#163a30'));for(let i=0;i<34;i++)st(`M${-27+H(i)*48} ${-24+H(i+40)*46}l${4+H(i+7)*9} ${-2+H(i+3)*4}`,i%2?'#6fb08a55':'#0e2a2466',2);st('M-24 -22Q0 -28 24 -23','#a6e0bb88',2.4)}],
 strawberry:['Strawberry',()=>{pa('M0 36C-22 28 -40 0 -32 -16C-24 -28 -10 -24 0 -20C10 -24 24 -28 32 -16C40 0 22 28 0 36Z',rad(-10,-8,56,'#ff8f8a','#f2404f','#c4223f'));for(const[x,y]of[[-20,-6],[-6,-8],[9,-8],[22,-6],[-15,6],[0,5],[15,6],[-8,17],[8,17],[0,27]]){el(x,y+1,2.8,3.6,'#a81c38aa');el(x,y,2,2.8,'#ffe08a')}for(let i=0;i<6;i++)at(0,-21,1,-1.35+i*.54,()=>pa('M-5 2Q-7 -13 0 -19Q7 -13 5 2Z',lin(0,-19,0,2,'#a6e87e','#4aa552')));wet(-19,-14,6,3,-.7,.8)}],
 blueberry:['Blueberry',()=>{for(const[x,y,q]of[[-19,9,18],[18,11,17],[0,-13,20]]){berry(x,y,q,'#5a6cc8');el(x+3,y-3,q*.42,q*.34,'#34428f');for(let i=0;i<5;i++)at(x+3,y-3,1,i*1.257,()=>pa(`M-2.6 ${-q*.2}L0 ${-q*.55}L2.6 ${-q*.2}Z`,'#8d9ce6'))}}],
 raspberry:['Raspberry',()=>{for(const[y,n,w]of[[24,1,0],[15,3,13],[4,4,13],[-8,4,14],[-19,3,14]])for(let i=0;i<n;i++)berry((i-(n-1)/2)*w,y,9.5,'#ee4a78');for(let i=0;i<5;i++)at(0,-24,.8,-1.2+i*.6,()=>pa('M-5 2Q-6 -10 0 -16Q6 -10 5 2Z','#7cc864'))}],
 cherry:['Cherry',()=>{st('M-16 6Q-10 -24 14 -36Q18 -14 18 8','#7fa84a',4);pa('M14 -36Q32 -44 40 -28Q24 -22 14 -36Z',lin(14,-40,38,-24,'#a6e87e','#4aa552'));berry(-17,15,18,'#dc2f4c');berry(18,17,17,'#ee4259')}],
 banana:['Banana',()=>{el(0,5,36,31,'#e0b04a');el(0,0,36,31,rad(-8,-10,54,'#fffbe0','#ffefae','#f8d878'));el(0,0,20,16,'#fff8d6');for(let i=0;i<3;i++)at(0,0,1,i*2.094+.4,()=>{pa('M2 0Q8 -8 17 -5Q20 0 17 5Q8 8 2 0Z','#f2d888');for(const x of[8,13])el(x,0,1.8,1.4,'#8a5a36')});wet(-15,-17,9,3,-.5,.9)}],
 butter:['Butter',()=>{pa('M-32 -4L-14 -22Q-10 -25 -4 -24L30 -18Q36 -16 33 -10L18 9Z',lin(0,-24,0,10,'#fffbd0','#ffeb8c'));pa('M-32 -4L18 9L18 28Q16 32 10 30L-28 20Q-34 18 -34 12Z',lin(0,-4,0,30,'#ffe07a','#ffc94c'));pa('M18 9L33 -10Q36 -12 36 -6L35 8Q34 12 20 28L18 28Z','#f4b53c');pa('M-36 22Q-20 30 10 32Q34 30 40 24Q42 36 8 38Q-34 38 -36 22Z','#ffe58ab0');wet(-3,-16,15,2.6,.14,.8)}],
 avocado:['Avocado',()=>{at(0,2,1,.5,()=>{pa('M0 -40C16 -40 18 -18 26 -4C36 16 22 36 0 36C-22 36 -36 16 -26 -4C-18 -18 -16 -40 0 -40Z','#4a7a38');pa('M0 -36C13 -36 15 -17 22 -4C31 14 19 32 0 32C-19 32 -31 14 -22 -4C-15 -17 -13 -36 0 -36Z',rad(0,8,44,'#fffbc4','#e8f090','#9ccf58'));el(0,11,14,14,rad(-4,6,23,'#d99a62','#9c5f3c','#6e3c2c'))});wet(-9,8,4,2.4,-.5,.8)}],
 salmon:['Salmon',()=>{pa('M-42 8C-36 -18 -6 -30 34 -24Q44 -20 40 -4C32 20 -6 30 -34 24Q-44 20 -42 8Z',lin(0,-10,0,30,'#ee6a48','#d9503f'));pa('M-42 4C-36 -22 -6 -34 34 -28Q44 -24 40 -8C32 16 -6 26 -34 20Q-44 16 -42 4Z',lin(-30,-26,24,24,'#ffc09a','#ff9068','#f8734f'));for(let i=0;i<6;i++)st(`M${-30+i*12} ${16-i*1.4}Q${-20+i*12} ${-4-i} ${-22+i*12.6} ${-18-i*1.7}`,'#ffe6d2',3.4);wet(-4,-24,18,2.4,-.14,.7)}],
 lime:['Lime',()=>{el(0,4,36,31,'#3f8f3c');el(0,0,36,31,'#74c94c');el(0,0,32,27,'#f6ffdc');for(let i=0;i<8;i++)at(0,0,[1,.85],i*TAU/8,()=>{pa('M4 0L25 -8.5Q30 0 25 8.5Z',rad(20,0,20,'#dcf88a','#a8de4e'));wet(19,-3,4,1.3,.2,.7)});wet(-20,-19,7,2.2,-.7,.7)}],
 kiwi:['Kiwi',()=>{el(0,4,37,31,'#7a5636');el(0,0,37,31,'#a5794c');el(0,0,33,27.5,rad(0,0,34,'#f8ffd8','#b9e463','#7fc23f'));for(let i=0;i<16;i++){const a=i/16*TAU;st(`M${cos(a)*11} ${sin(a)*9}L${cos(a)*28} ${sin(a)*23}`,'#e6fba888',2);el(cos(a+.2)*15,sin(a+.2)*12.5,1.8,2.8,'#33291f',0,0,a+1.6)}el(0,0,9,7,'#fffde6');wet(-17,-17,9,2.6,-.5,.7)}],
 meatball:['Meatball',()=>{ruf(34,31,13,.03,.4,0,2);fl(rad(-9,-10,56,'#c98458','#94553a','#5c2f27'));for(let i=0;i<22;i++){const a=H(i)*TAU,q=Math.sqrt(H(i+20))*27;el(cos(a)*q,sin(a)*q,2+H(i+4)*3,1.6+H(i+8)*2,i%2?'#dea07088':'#4a242388')}pa('M-31 -6C-28 -30 -8 -36 8 -32C26 -28 34 -14 31 -2Q26 8 21 -2Q16 -8 11 4Q6 18 0 6Q-6 -6 -12 2Q-18 12 -22 0Q-26 -6 -31 -6Z',lin(0,-34,0,14,'#ff7a52','#d9382f'));wet(-9,-23,10,3.4,-.3,.75)}],
 chili:['Chili',()=>{pa('M-36 -12C-28 -26 -10 -22 2 -10C16 4 28 10 42 8C34 26 6 26 -12 12C-24 4 -38 4 -36 -12Z',lin(-10,-22,8,24,'#ff8066','#e82f36','#b01c34'));pa('M-40 -8Q-42 -24 -28 -24Q-20 -22 -24 -14Q-32 -14 -40 -8Z','#5cb552');st('M-36 -20Q-44 -28 -42 -36','#5cb552',5.5);wet(-10,-10,14,2.6,.6,.8)}],
 star:['Star candy',()=>{const p=(q,y)=>{g.beginPath();for(let i=0;i<=60;i++){const a=i/60*TAU-Math.PI/2,R=q*(1+.24*cos(5*(a+Math.PI/2)));g.lineTo(cos(a)*R,y+sin(a)*R)}g.closePath()};p(30,4);fl('#e08a2a');p(30,0);fl(rad(-8,-10,50,'#fff6ae','#ffd24e','#ffab38'));p(19,0);fl('#fff0a055');wet(-10,-13,7,3.4,-.6,.9);for(let i=0;i<9;i++)el(-18+H(i)*36,-14+H(i+9)*30,1.5,1.5,'#fff')}],
};
const ing=(k,x,y,q=1,rot=0)=>at(x,y,q,rot,()=>{const n='ing-'+k;if(!sprites.has(n))sprites.set(n,juicyIng(k));g.drawImage(sprites.get(n),-54,-52,108,104)});
const seeds=()=>[[-34,-7],[-14,-21],[8,-25],[30,-15],[-2,-8],[20,-4],[42,-3],[-46,1]].forEach(([x,y],i)=>{el(x+.8,y+1.6,4.4,2.8,'#b8672f66',0,0,H(i)*2);el(x,y,4.4,2.8,'#fff6da',0,0,H(i)*2)});
const drip=(x,y,l,w,c0,c1)=>{const k=l+sin(T*1.6+x)*2.5;g.fillStyle=lin(0,y,0,y+k,c0,c1);g.beginPath();g.moveTo(x-w*1.8,y);g.quadraticCurveTo(x-w,y+1,x-w,y+k-w);g.arc(x,y+k-w,w,Math.PI,0,true);g.quadraticCurveTo(x+w,y+1,x+w*1.8,y);g.fill();el(x-w*.35,y+k-w,w*.25,w*.5,'#ffffff99')};
const knob=(x,y,a)=>{shade(x,y+9,13,5,.4);el(x,y,11,11,rad(x-4,y-4,16,'#6a6478','#2b2436'),'#1f1828',2);g.strokeStyle='#ffd27a';g.lineWidth=3;g.beginPath();g.moveTo(x+cos(a)*3,y+sin(a)*3);g.lineTo(x+cos(a)*9,y+sin(a)*9);g.stroke()};
