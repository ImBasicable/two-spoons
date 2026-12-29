// ---------- motion: every kitchen action moves for real ----------
const NOW=()=>performance.now()/1000,ease=p=>p<.5?4*p*p*p:1-(-2*p+2)**3/2,outBack=p=>1+2.2*(p-1)**3+1.2*(p-1)**2,sq=p=>clamp(p,0,1);
const moves={},DID={Turn:'Turned',Shake:'Shaken',Stir:'Stirred',Pulse:'Blended',Swirl:'Swirled',Squeeze:'Squeezed',Roll:'Rolled',Flip:'Flipped'};
const careOf=m=>ON[m.id]==='grill'?'Roll':GEAR[ON[m.id]][1];
let BARE=0; // 1: food lies straight on the machine, 2: food lies straight in the pan
const bareFor=(m,k)=>{const F=FORM[m.id]||{};return m.drink||F.pop||F.wood||F.liner?0:k==='hob'?2:k==='grill'||k==='fryer'||(k==='oven'&&!F.cup)?1:0};
// ---- little drops, sparks and puffs ----
const bits=[];function burst(x,y,n,c,o={}){if(calm)return;for(let i=0;i<n;i++){const a=o.up?-Math.PI*(.15+Math.random()*.7):Math.random()*TAU,v=(o.v||90)*(.4+Math.random()*.8);bits.push({x:x+(Math.random()-.5)*(o.w||10),y,vx:cos(a)*v,vy:sin(a)*v,t:NOW(),l:(o.l||.6)*(.6+Math.random()*.6),r:(o.r||3)*(.5+Math.random()*.8),c:Array.isArray(c)?choose(c):c,k:o.k||'dot',gr:o.gr===undefined?260:o.gr})}if(bits.length>240)bits.splice(0,bits.length-240)}
function drawBits(){const n=NOW();for(let i=bits.length-1;i>=0;i--){const b=bits[i],t=n-b.t,p=t/b.l;if(p>=1){bits.splice(i,1);continue}const x=b.x+b.vx*t,y=b.y+b.vy*t+b.gr*t*t;g.globalAlpha=1-p*p;if(b.k==='star')starI(x,y,b.r*2);else if(b.k==='heart')heart(x,y,b.r*.12,1);else if(b.k==='puff')el(x,y,b.r*(1+p*2),b.r*(1+p*2),b.c);else el(x,y,b.r,b.r*1.1,b.c)}g.globalAlpha=1}
// ---- what each pan, basket and rack is busy doing ----
function moveOf(c,d,m){const n=NOW(),old=moves[c.id];let w=old;
  if(!w||w.step!==c.dish.step||!w.on){w=moves[c.id]={step:c.dish.step,on:true,k:d.t[0]<.6&&!d.side?'in':'',at:n,side:d.side,care:d.care,seen:n}}
  if(n-w.seen>.5){w.k='';w.side=d.side;w.care=d.care}
  if(d.side!==w.side){w.side=d.side;w.k='flip';w.at=n;w.hit=0;const sp=c.order.sp[c.dish.step];w.n=Math.abs(d.t[0]-SECS[sp.lv])<=zone()?3:1}
  else if(d.care&&!w.care){w.care=true;w.k='care';w.at=n;w.hit=0}
  w.seen=n;return w}
const LEN={in:.5,flip:.85,care:1.5};
const movingNow=w=>w.k&&w.k!=='in'&&NOW()-w.at<.75;
function spoonTool(x,y,s,a){at(x,y,s,a,()=>{rr(-4,-74,8,70,4,lin(-4,0,4,0,'#f0c48a','#b87a40'));el(0,4,11,15,rad(-4,-2,20,'#ffe2b0','#d09a5a','#a86c34'));el(0,3,6,9,'#a8703a55')})}
function spatula(x,y,s,a){at(x,y,s,a,()=>{rr(28,-4,64,9,4.5,'#4a3a4a');rr(-26,-5,58,10,3,lin(0,-5,0,5,'#fff','#a8b2c4'));for(const q of[-16,-4,8])rr(q,-3,6,6,2,'#7a849688')})}
const wallOf=m=>{const F=FORM[m.id]||{};return F.wall||m.raw||'#d9985a'};
// draws the food on its machine, x,y is the middle of its place and r its size
function cooking(c,m,d,k,x,y,r,cup){
  const w=moveOf(c,d,m),n=NOW(),p=calm?1:sq((n-w.at)/(LEN[w.k]||1)),live=p<1,B=bareFor(m,k),R=(cup?r*1.12:r)*(B===2?1.24:1),t=d.t[d.side],puff=k==='oven'?.93+.09*sq(t/12):1;
  const show=face=>{const s=d.side;if(face!==undefined)d.side=face;BARE=B;dish(c,0,0,R*puff,'top');BARE=0;d.side=s};
  const idle=k==='fryer'?[sin(T*20)*.8,cos(T*3+c.id)*1.2]:k==='blender'?[sin(T*46)*1.3,0]:k==='hob'?[0,sin(T*5+c.id)*.6]:[0,0];
  if(B===2){el(x,y,r*1.09,r*1.09,rad(x-r*.3,y-r*.4,r*1.8,'#f8f4e2','#e0d2ae','#b8a27c'))}
  const land=c0=>{if(!w.hit&&live){w.hit=1;poke('cook'+c.id,-7);if(k==='fryer')burst(x,y,16,['#ffe89a','#fff6d2','#ffc84a'],{up:1,v:130,w:r});else if(k==='grill'||k==='hob')burst(x,y,12,['#ffd08a','#fff3c8'],{up:1,v:110,w:r*1.4});else if(k==='oven')burst(x,y+r*.4,7,'#fff0dc99',{v:40,k:'puff',gr:-20});else burst(x,y,8,'#ffffffcc',{v:60})}};
  if(live&&w.k==='in'){const q=ease(p),X=x*1+(w.fx||0)*(1-q),Y=y+(480-y)*(1-q)-sin(p*Math.PI)*60,s=.5+.5*q;shade(x,y+r*.4,r*q,r*.7*q,.3);at(X,Y,[s*(1+.1*sin(p*9)),s*(1-.1*sin(p*9))],sin(p*Math.PI)*.25,()=>show());if(p>.9)land();return w}
  if(live&&w.k==='flip'){const a=ease(p)*Math.PI*w.n,h=sin(p*Math.PI)*r*(w.n>1?2.3:1.6),cs=cos(a),sn=Math.abs(sin(a)),th=r*.2*sn,front=cs>0?0:1;
    shade(x,y+r*.25,r*(1.2-.5*sin(p*Math.PI)),r*(.9-.4*sin(p*Math.PI)),.4);
    if(p<.3)spatula(x+r*.5-p*r,y+r*.5-sin(p*10)*r*.5,r/42,-.35-p*2);
    const face=()=>at(0,0,[1+.06*sn,Math.max(.07,Math.abs(cs))],0,()=>show(front));
    if(sn>.25)for(let i=3;i>0;i--)at(x,y-h+th*i/3,1,0,()=>{g.globalAlpha=1;face()});at(x,y-h,1,0,face);
    if(w.n>1&&Math.random()<.4)burst(x,y-h,1,'#ffe08a',{k:'star',v:50,r:3,l:.5});if(p>.93)land();return w}
  if(live&&w.k==='care'){const q=ease(p),env=sin(p*Math.PI);
    if(k==='hob'){const a=q*TAU*3-1.2;jig(x,y,'cook'+c.id,()=>at(0,0,1,q*TAU,()=>show()));for(let i=0;i<3;i++){g.globalAlpha=env*.6;g.strokeStyle='#ffffff';g.lineWidth=2;g.beginPath();g.arc(x,y,r*(.35+i*.22),a-1.5+i*.2,a-.2+i*.1);g.stroke()}g.globalAlpha=1;spoonTool(x+cos(a)*r*.55,y+sin(a)*r*.42,r/38,.35+cos(a)*.25);if(Math.random()<.25)burst(x+cos(a)*r*.6,y+sin(a)*r*.5,1,'#fff3c8',{up:1,v:60})}
    else if(k==='fryer'){const sx=sin(p*TAU*3)*r*.22*env,hop=Math.abs(sin(p*TAU*1.5))*r*.45*env;el(x+sx,y,r*1.22,r*1.2,null,'#f4f8fb',4);rr(x+sx+r*.9,y-5,r*.8,10,5,'#6a4a5a');at(x+sx*1.5,y-hop,1,sin(p*TAU*3)*.18*env,()=>show());if(Math.random()<.5)burst(x+sx,y+r*.4,2,['#ffe89a','#fff6d2'],{up:1,v:110,w:r*1.6})}
    else if(k==='grill'){const hop=Math.abs(sin(p*Math.PI*3))*r*.4*(1-p);spatula(x-r*.8+q*r*1.6,y+r*.6,r/42,.15);at(x,y-hop,1,q*TAU,()=>show());if(Math.random()<.35)burst(x,y+r*.5,1,'#ffd08a',{up:1,v:90,w:r*1.5})}
    else if(k==='shaker'){const s=sin(p*TAU*5)*env;at(x+s*r*.18,y-Math.abs(s)*r*.55,1,s*.5,()=>show());if(p>.85&&!w.hit){w.hit=1;burst(x,y-r*.6,10,'#ffffffdd',{up:1,v:90})}}
    else if(k==='press'){const s=Math.abs(sin(p*Math.PI*3));at(x,y+R*.9,[1+.12*s,1-.16*s],0,()=>at(0,-R*.9,1,0,()=>show()));if(s>.9&&Math.random()<.6)burst(x,y,2,m.col||'#ffb03a',{up:1,v:100,w:r})}
    else if(k==='blender'){const v=env*r*.12;g.globalAlpha=.3*env;for(let i=0;i<3;i++)el(x,y,r*(1.1+i*.13),r*(1.1+i*.13),null,'#fff',3);g.globalAlpha=1;at(x+sin(n*90)*v,y+cos(n*77)*v,1+.05*sin(p*TAU*4)*env,cup||FORM[m.id].pop?sin(n*60)*.05:q*TAU*3,()=>show());if(Math.random()<.3)burst(x,y,1,'#ffffffcc',{v:100})}
    else if(k==='oven'){at(x,y,1,q*Math.PI,()=>{rr(-r*.95,-r*.95,r*1.9,r*1.9,r*.4,'#e8c08a');rr(-r*.95,-r*.95,r*1.9,r*1.9,r*.4,null,'#b8834a',2);rr(-6,r*.9,12,r*1.1,5,'#a8703a')});at(x,y-env*r*.12,1+.05*env,q*TAU,()=>show())}
    else if(k==='freezer'){cup||FORM[m.id].pop?at(x,y,[Math.max(.06,Math.abs(cos(q*Math.PI*2))),1],0,()=>show()):at(x,y,1,q*TAU,()=>show());if(Math.random()<.4)burst(x,y,1,'#ffffff',{v:60,gr:40,w:r*2})}
    else{const a=p*TAU*3;at(x+cos(a)*r*.17*env,y+sin(a)*r*.1*env,1,sin(a)*.14*env,()=>show());for(let i=0;i<2;i++){g.globalAlpha=env*.55;g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(x,y,r*(1.05+i*.15),a+i*3,a+1.3+i*3);g.stroke()}g.globalAlpha=1}
    return w}
  at(x+idle[0],y+idle[1],1,0,()=>jig(0,0,'cook'+c.id,()=>show()));
  if(k==='hob')for(let i=0;i<5;i++){const q=(T*(.7+H(i)*.5)+H(i+c.id))%1,a=H(i+Math.floor(T*.7+H(i)))*TAU;g.globalAlpha=(1-q)*.7;el(x+cos(a)*r*.85,y+sin(a)*r*.85,2+q*3.5,2+q*3,'#ffffff44','#fff',1.2)}g.globalAlpha=1;
  return w}
// the gauge also shows when the helping hand is due, and which side is cooking
function gaugeMarks(m,d,lv,x,y,w0,w){if(m.flip){for(const i of[0,1])el(x+w0+9,y+1+i*10,3.6,3.6,d.side>=i?'#ffd04e':'#ffffff66')}
  else if(lv!==3){const X=x+w0*SECS[lv]*.4/20;if(d.care){el(X,y+6,6,6,'#5fc487');st(`M${X-3} ${y+6}l2.2 2.6l4 -5`,'#fff',2)}else{rr(X-1.5,y-4,3,20,1.5,'#fff');el(X,y-5,3.6,3.6,'#ffe04a')}}
  const a=NOW()-w.at;if(w.k==='care'&&a<1.7){g.globalAlpha=Math.min(1,(1.7-a)*3);fit(DID[careOf(m)]+'! Easier to get right',x+w0/2,y-12-a*7,10.5,'#fff','center',94);g.globalAlpha=1}}
// ---- food that has just been taken out flies off to the prep table ----
const flying=[];let landed=null;
function takeOut(c,x,y,r){flying.push({c,x,y,r,at:NOW()});landed={id:c.id,at:NOW()+.12}}
function drawFlying(){for(let i=flying.length-1;i>=0;i--){const f=flying[i],p=(NOW()-f.at)/.55;if(p>=1||!f.c.dish||calm){flying.splice(i,1);continue}const q=ease(p),s=1-.55*q;at(f.x+(241-f.x)*q,f.y+(560-f.y)*q-sin(p*Math.PI)*90,s,q*.6,()=>dish(f.c,0,0,f.r,'top'))}}
// ---- prep table: food drops in, slides across, turns over to the other view, and toppings fall ----
const deskAt={key:'',mode:'',at:0,m0:0,step:0,n:0,put:0,from:0};let FALL=null;
function desk(c,mode,draw){const D=deskAt,n=NOW(),d=curStep(c)?cookData(c):null,cnt=d?(d.p?d.p.length:d.a?d.a.length:d.n||0):0,key=c.id+'';
  if(D.key!==key){D.key=key;D.at=n;D.from=landed&&landed.id===c.id&&n-landed.at<.9?2:1;D.mode=mode;D.step=c.dish.step;D.n=cnt}
  if(D.step!==c.dish.step){D.step=c.dish.step;D.n=cnt;D.st=n;if(landed&&landed.id===c.id&&n-landed.at<.9){D.at=n;D.from=2}}
  if(D.mode!==mode){D.mode=mode;D.m0=n}if(cnt>D.n)D.put=n;D.n=cnt;
  const p=calm?1:sq((n-D.at)/(D.from===2?.55:.4)),v=calm?1:sq((n-(D.m0||0))/.32),s=calm?1:sq((n-(D.st||0))/.3),f=calm?1:sq((n-D.put)/.24);FALL=f<1&&d&&!d.a?{i:cnt-1,q:f,d}:null;
  const x=D.from===1?-(1-outBack(p))*170:0,y=D.from===2?-(1-p*p)*230:0,sqz=D.from===2&&p>.8?1-.16*sin((p-.8)/.2*Math.PI):1,sy=v<1?.35+.65*outBack(v):1;if(D.from===2&&p<1&&p>.94)burst(DX,DY+90,2,'#fff3dc99',{k:'puff',v:60,w:160,gr:-20});
  at(x,y,1,D.from===1?(1-p)*-.12:0,()=>at(DX,DY+100,[(2-sqz)*(1+.05*sin(s*Math.PI)),sqz*sy*(1-.05*sin(s*Math.PI))],0,()=>at(-DX,-DY-100,1,0,draw)));FALL=null;
  if(curStep(c)==='cut'&&d.a.length){const a=d.a[d.a.length-1],q=calm?1:sq((n-D.put)/.3);if(q<1){const X=cos(a)*138,Y=sin(a)*138,k=q*2-1;g.globalAlpha=1-q;st(`M${DX-X} ${DY-Y}L${DX+X*k} ${DY+Y*k}`,'#fffbe0',9);g.globalAlpha=1;at(DX+X*k,DY+Y*k-sin(q*Math.PI)*12,1.1,a-.2,()=>{pa('M-46 -3H10V12Q-30 12 -46 -3Z',lin(0,-3,0,12,'#fff','#b8b4c8'));rr(10,-6,40,15,6,'#8a4a3a')});if(Math.random()<.5)burst(DX+X*k,DY+Y*k,2,wallOf(MENUS[c.order.menu]),{up:1,v:70})}}}
// where item i of a list really is right now, while it is still dropping
const falling=(d,i)=>FALL&&FALL.d===d&&FALL.i===i?FALL.q:1;
// ---- a real pour: the bottle tips over, the stream wobbles and splashes ----
const pourAt={a:0,f:0,id:0,on:0};
function pouring(c,m,d,mode){const P=pourAt,n=NOW();if(P.id!==c.id+'.'+c.dish.step){P.id=c.id+'.'+c.dish.step;P.f=d.f;P.a=0}if(d.f>P.f+.0005){P.on=n;P.f=d.f}P.f=d.f;const going=n-P.on<.22;P.a+=((going?1:0)-P.a)*Math.min(1,DT*11);if(P.a<.03||!d.k)return;
  const col=m.pours[d.k][1],e=calm?1:P.a,bx=DX+92,by=DY-150+(1-e)*-30,th=-2.05*e,tx=bx+sin(th)*46*1.15,ty=by-cos(th)*46*1.15;let y=DY+8;if(m.drink&&mode==='side'){const G=glassOf(m),L=drinkState(readDish(c)).L,k=(curStep(c)?122:112)/125;y=DY+(G.y+(G.b-G.y)*(1-L))*k}
  if(going&&e>.6){const w=sin(n*22)*2.4,p=`M${tx} ${ty}Q${tx-16} ${ty+6} ${tx-22+w} ${(ty+y)/2}T${tx-24} ${y}`;st(p,dk(col,.2),12);st(p,col,9);st(p,lt(col,.6),3);for(let i=0;i<2;i++){const q=(n*2.4+i*.5)%1;g.globalAlpha=1-q;el(tx-24,y,8+q*26,(8+q*26)*(mode==='side'?.2:.8),null,lt(col,.6),2.5)}g.globalAlpha=1;if(Math.random()<.4)burst(tx-24,y,1,lt(col,.3),{up:1,v:80})}
  g.globalAlpha=Math.min(1,e*1.4);bottle(bx,by,1.15,col,th);g.globalAlpha=1}
