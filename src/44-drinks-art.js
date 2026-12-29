// ---------- drawings for the drinks bar ----------
const wheel=(x,y,r,a,rind,flesh,pith='#fffbe0')=>at(x,y,1,a,()=>{el(1,3,r,r,dk(rind,.35));el(0,0,r,r,rad(-r*.3,-r*.4,r*1.7,lt(rind,.35),rind,dk(rind,.15)));el(0,0,r*.86,r*.86,pith);for(let i=0;i<8;i++)at(0,0,1,i*TAU/8,()=>pa(`M${r*.1} 0Q${r*.6} ${-r*.34} ${r*.76} ${-r*.12}Q${r*.8} 0 ${r*.76} ${r*.12}Q${r*.6} ${r*.34} ${r*.1} 0Z`,rad(r*.3,-3,r*.7,lt(flesh,.45),flesh)));wet(-r*.35,-r*.5,r*.26,r*.1)});
Object.assign(ING,{
 tapioca:['Tapioca pearls',()=>{for(const[x,y]of[[-19,-13],[8,-19],[24,2],[-2,6],[-25,13],[12,23]]){el(x+1,y+3,13,12,'#120808');berry(x,y,13,'#4a2a22')}}],
 orange:['Orange slice',()=>wheel(0,0,38,.2,'#ff8a1c','#ffa836')],
 whip:['Whipped cream',()=>{for(const[y,a,b]of[[17,36,17],[4,28,15],[-9,19,12],[-21,9,8]]){ruf(a,b,9,.05,y,0,y+4);fl('#e4d0c4');ruf(a,b,9,.05,y,0,y);fl(rad(-a*.3,y-b*.6,a*1.6,'#fff','#fffaf0','#ecdccc'))}pa('M-7 -22Q2 -46 6 -36Q4 -28 8 -22Z','#fffaf0');wet(-12,-1,7,3)}],
 jelly:['Grass jelly',()=>{for(const[x,y,a]of[[-19,-12,.2],[17,-15,-.3],[-9,17,-.1],[23,14,.5]])at(x,y,1,a,()=>{rr(-14,-11,28,27,6,'#141c18');rr(-14,-14,28,26,6,lin(0,-14,0,12,'#6a7a62','#34443a','#1e2a24'));rr(-9,-10,12,4,2,'#ffffff88')})}],
 ginger:['Ginger',()=>{for(const[x,y,r]of[[-13,-10,.4],[15,2,-.5],[-8,18,1.2]])at(x,y,1,r,()=>{ruf(24,16,5,.1,x,1,4);fl('#a87c3c');ruf(24,16,5,.1,x);fl('#c89a54');ruf(20,12.5,5,.1,x);fl(rad(-6,-6,28,'#fff8d0','#f4dc90'));el(0,0,12,7,null,'#dcb868',1.6);wet(-7,-6,5,2)})}],
 anise:['Star anise',()=>{for(let i=0;i<8;i++)at(0,0,1,i*TAU/8+.2,()=>{pa('M4 -1Q20 -13 38 0Q20 15 4 3Z','#4a2010');pa('M4 -3Q20 -14 38 -1Q20 10 4 1Z',lin(0,-10,0,9,'#d08a50','#8a4a22'));el(22,-1,6,4.4,rad(20,-3,8,'#ffc890','#a85a24'))});el(0,0,7,7,'#6a3418')}],
 umbrella:['Paper umbrella',()=>{at(0,-6,1,-.3,()=>{rr(-2,-6,4,50,2,'#d8a860');for(let i=0;i<8;i++){const X=v=>-cos(v*Math.PI/8)*40,Y=v=>-8+sin(v*Math.PI/8)*9;pa(`M0 -38Q${(X(i)+X(i+1))*.36} -30 ${X(i)} ${Y(i)}Q${(X(i)+X(i+1))/2} ${Y(i+.5)-5} ${X(i+1)} ${Y(i+1)}Q${(X(i)+X(i+1))*.36} -30 0 -38Z`,i%2?'#ffd860':'#ff6f98')}el(0,-39,3.6,3.6,'#fff');wet(-14,-12,9,2.4,-.5)})}],
 cane:['Candy cane',()=>{at(0,0,1,.35,()=>{const p='M-6 40V-12Q-6 -32 10 -32Q25 -32 25 -14';st(p,'#a82034',15);st(p,'#fff',12);g.setLineDash([8,9]);st(p,'#f0384e',12);g.setLineDash([]);st('M-9 38V-12','#ffffff88',2.4)})}],
 rosemary:['Rosemary',()=>{at(0,0,1,.5,()=>{st('M0 40Q4 0 0 -36','#6a5a3a',4);for(let i=0;i<13;i++){const y=30-i*5.2;for(const s of[-1,1])st(`M0 ${y}q${s*12} ${-3} ${s*18} ${-13}`,i%2?'#4f8a58':'#7ab482',4.4)}})}],
 chia:['Chia seeds',()=>{for(let i=0;i<34;i++){const a=i*2.4,d=Math.sqrt(i/34)*36;el(cos(a)*d,sin(a)*d*.85,5.6,5.2,'#d8dce888');el(cos(a)*d,sin(a)*d*.85,2.7,2,i%3?'#33303c':'#77727f')}}],
 passion:['Passion fruit',()=>{el(1,4,37,34,'#4a1838');el(0,0,37,34,rad(-10,-14,50,'#b0588a','#7a2c5a'));el(0,0,30,27,'#fff0d8');el(0,0,26,23,rad(-6,-8,34,'#ffe468','#ffae22'));for(let i=0;i<10;i++){const a=i*2.4,d=5+Math.sqrt(i/10)*16;el(cos(a)*d,sin(a)*d*.9,3.4,4.6,'#2a1820',0,0,a);el(cos(a)*d-1,sin(a)*d*.9-1.6,1,1.2,'#fff')}wet(-12,-14,7,2.6)}],
 melon:['Watermelon',()=>{pa('M-42 -10Q0 58 42 -10Z','#2c8a48');pa('M-37 -10Q0 48 37 -10Z','#e8f8d0');pa('M-33 -12Q0 41 33 -12Z',lin(0,-12,0,30,'#ff7a86','#ee3e58'));for(const[x,y]of[[-15,-3],[2,-4],[17,-2],[-6,8],[9,9]])el(x,y,2.4,3.6,'#3a1a20');wet(-12,-9,12,1.8,0)}],
 pom:['Pomegranate',()=>{for(const[x,y,a]of[[-20,-14,.4],[2,-22,1],[22,-10,-.4],[-26,8,1.4],[-3,2,.2],[20,13,.9],[-9,23,-.5],[8,27,.3]])at(x,y,1,a,()=>{pa('M0 -13Q14 -2 9 9Q0 15 -9 9Q-14 -2 0 -13Z',rad(-3,-3,17,'#ff9aa8','#e0244c','#8a0c2c'));wet(-3,-2,2.4,4,.3)})}],
 peach:['Peach',()=>{for(const[x,y,a]of[[-12,-12,-.3],[10,13,.25]])at(x,y,1,a,()=>{pa('M-30 -4Q0 -30 30 -4Q27 17 0 17Q-27 17 -30 -4Z','#e0683c');pa('M-28 -5Q0 -28 28 -5Q24 12 0 12Q-24 12 -28 -5Z',rad(-8,-10,44,'#ffe8a8','#ffb668','#ff8a5a'));pa('M-10 -2Q0 -10 10 -2Q0 6 -10 -2Z','#e8584a66');wet(-13,-9,8,2.4)})}],
 lychee:['Lychee',()=>{for(const[x,y]of[[-15,-10],[16,-6],[0,17]]){el(x+1,y+4,20,18,'#d8b0b8');el(x,y,20,18,rad(x-7,y-8,30,'#fff','#fff4f4','#ecd0d4'));el(x+3,y+3,6,8,'#b8707a33');wet(x-7,y-8,6,3)}}],
 icecream:['Ice cream scoop',()=>{ruf(37,32,11,.05,1,1,7);fl('#d8b888');ruf(37,33,11,.045,1);fl(rad(-12,-16,58,'#fffef6','#fff0c8','#ecd090'));for(let i=0;i<7;i++)el(-20+H(i)*40,-16+H(i+4)*32,6,2.4,'#ffffffaa',0,0,H(i)*2);wet(-13,-17,8,4)}]
});
Object.assign(LAY,{orange:['disc','#ff8a1c','#ffd890','#ffa836']});
// ---- the glasses: half width from the rim (0) to the bottom (1) ----
const swell=(p,...v)=>{const x=Math.min(.9999,p)*(v.length-1),i=Math.floor(x),f=x-i,e=f*f*(3-2*f);return v[i]+(v[i+1]-v[i])*e};
const GLASS={
 tall:{y:-92,b:112,w:p=>54-8*p,straw:1},rocks:{y:-34,b:108,w:p=>74-9*p},mason:{y:-84,b:112,w:p=>swell(p,48,48,60,62,60,58),ear:1,neck:1,straw:1},milk:{y:-94,b:88,w:p=>swell(p,60,52,45,37,24),foot:1,straw:1},
 goblet:{y:-86,b:44,w:p=>swell(p,62,70,66,48,12),stem:1},hurricane:{y:-98,b:76,w:p=>swell(p,56,46,40,52,50,14),foot:1,straw:1},coupe:{y:-52,b:22,w:p=>swell(p,92,88,66,12),stem:1},boba:{y:-86,b:112,w:p=>58-14*p,straw:2,plastic:1},
 glassmug:{y:-66,b:108,w:p=>62-3*p,ear:1},teaglass:{y:-62,b:96,w:p=>swell(p,50,42,38,48,50,38),saucer:1},jug:{y:-88,b:110,w:p=>swell(p,46,44,54,68,70,58),ear:1},barrel:{y:-70,b:110,w:p=>swell(p,58,66,70,66,58),ribs:1},bag:{y:-70,b:112,w:p=>swell(p,26,56,64,68,62,40),straw:1,bag:1},
 mug:{y:-46,b:106,w:p=>70-5*p,c:1,ear:1},cup:{y:-26,b:76,w:p=>swell(p,88,84,70,44),c:1,ear:1,saucer:1},bowl:{y:-22,b:82,w:p=>swell(p,98,94,78,42),c:1},clay:{y:-52,b:106,w:p=>swell(p,66,58,54,58,46),c:'#c8683c'},tin:{y:-58,b:104,w:p=>swell(p,72,60,56,54),c:'#c8d0dc',metal:1},
 coco:{y:-24,b:96,w:p=>swell(p,80,90,78,34),c:'#8a5a34',shell:1,straw:1},gourd:{y:-44,b:104,w:p=>swell(p,48,52,72,76,46),c:'#a85a2c',straw:3}};
const glassOf=m=>GLASS[m.glass]||GLASS.tall,opaque=m=>!!glassOf(m).c;
const MUGS=['#6fb6d8','#f08a8a','#7fc4a0','#f2b84a','#a58ad8','#f49ac0','#5a9ab0','#e8845a'];
const shellOf=m=>{const c=glassOf(m).c;return c===1?MUGS[seedOf(m.id)%MUGS.length]:c};
const wall=(G,i=0,a=0,b=1)=>{const q=[],n=18,Y=p=>G.y+(G.b-G.y)*p;for(let k=0;k<=n;k++){const p=a+(b-a)*k/n;q.push([G.w(p)-i,Y(p)])}g.beginPath();g.moveTo(-q[0][0],q[0][1]);for(const[x,y]of q)g.lineTo(-x,y);const[x,y]=q[n],r=Math.min(9,x*.5);g.quadraticCurveTo(-x*.9,y+r*.6,-x*.4,y+r*.6);g.lineTo(x*.4,y+r*.6);g.quadraticCurveTo(x*.9,y+r*.6,x,y);for(let k=n;k>=0;k--)g.lineTo(q[k][0],q[k][1]);g.closePath()};
const SINKS=['tapioca','jelly','chia','pearl','mochi','beans','corn','roe','popcorn','peas','sesame','gummy'],RIM=['lemon','lime','orange','pineapple','cucumber','strawberry','melon','kiwi','umbrella','cane','peach'];
const iceCube=(x,y,s,a)=>at(x,y,s,a,()=>{rr(-15,-15,30,30,7,'#ffffff55');rr(-15,-15,30,30,7,lin(-15,-15,15,15,'#ffffffcc','#d4f0ff66','#ffffff88'));rr(-15,-15,30,30,7,null,'#ffffffdd',2);rr(-10,-10,9,5,2.5,'#fff')});
const teaCol=(m,t)=>mix(lt(m.col,.35),dk(m.col,.12),Math.min(1,t/14));
// how full the glass is, and what colour the layers are
function drinkState(q){const{m,by,po,t}=q,early=m.steps.indexOf('cook')>=0&&m.steps.indexOf('cook')<m.steps.indexOf('pour'),base=early&&(q.done||t>0)?.24:0,f=po&&po.k?po.f:0,ice=by('ice'),pc=po&&po.k?m.pours[po.k][1]:null,shaken=!early&&q.done&&m.steps.includes('cook');
  return{L:Math.min(.97,base+f*(.97-base)),base,pc,shaken,bc:teaCol(m,t),n:ice?ice.n:0,tops:by('scatter')?by('scatter').p:[],top:pc&&f>.02?pc:base?teaCol(m,t):null}}
function strawAt(G,k,front){const c=k===2?['#ff7f9e','#d8486e']:k===3?['#e8ecf4','#8a94a8']:['#ffffff','#ff6f88'],w=k===2?15:k===3?7:9;at(G.w(0)*.3,G.y-46,1,.14,()=>{const h=G.b-G.y+34;rr(-w/2,0,w,h,w/2,lin(-w/2,0,w/2,0,lt(c[0],.4),c[0],c[1]));if(k===1)for(let y=6;y<h;y+=18)pa(`M${-w/2} ${y}L${w/2} ${y-6}V${y+2}L${-w/2} ${y+8}Z`,c[1]);el(0,1,w/2,2.6,dk(c[1],.3))})}
function garnish(m,G,s,y,W){const on=s.tops.filter(p=>!SINKS.includes(m.tops[p.k][2])),rim=[];const rest=on.filter(p=>{const k=m.tops[p.k][2];if(rim.length<2&&RIM.includes(k)&&!rim.some(r=>r[0]===k)){rim.push([k]);return false}return true}).sort((a,b)=>a.y-b.y);
  rest.forEach((p,i)=>ing(m.tops[p.k][2],p.x/110*W*.74,y-7+p.y/110*W*.13,Math.min(.52,W/120+.02)*(['whip','icecream'].includes(m.tops[p.k][2])?1.6:1),((p.x*7+p.y*3)%60)/60));
  rim.forEach(([k],i)=>{const sd=i?-1:1;ing(k,sd*(G.w(0)-2),G.y-(k==='umbrella'?16:6),k==='umbrella'||k==='cane'?.74:.56,sd*.35)})}
function glassSide(m,q){const G=glassOf(m),s=drinkState(q),low=G.stem||G.foot?114:G.b+4,c=shellOf(m);shade(0,low+6,Math.max(62,G.w(1)*1.5),13,.38);
  if(G.saucer){el(0,low+7,92,13,'#d8c4d0');el(0,low+3,92,13,lin(0,low-9,0,low+15,'#fff','#efe2ea'));el(0,low+2,60,7,'#e2d2dc')}
  if(G.stem||G.foot){const y=G.b,gl=lin(-20,0,20,0,'#ffffffaa','#dff2fa77','#ffffffcc');el(0,114,G.stem?46:44,9,'#cfe6f2cc');el(0,112,G.stem?46:44,8,'#ffffffbb');pa(`M${G.stem?-6:-13} ${y-2}Q-4 ${(y+112)/2} -14 111H14Q4 ${(y+112)/2} ${G.stem?6:13} ${y-2}Z`,gl)}
  if(G.ear){const x=G.w(.45),y=G.y+(G.b-G.y)*.46;at(x+6,y,1,0,()=>{if(c){el(4,2,25,31,null,dk(c,.35),14);el(4,0,25,31,null,c,12);el(2,-2,25,31,null,lt(c,.5)+'88',3)}else{el(4,0,24,34,null,'#cfe8f4aa',12);el(4,0,24,34,null,'#ffffffcc',3)}})}
  const W0=G.w(0),e=W0*.17;
  if(c){ // cups you cannot see through: the drink only shows at the rim
    wall(G);fl(G.metal?lin(-W0,0,W0,0,'#8a94a4','#f4f8fc','#c0c8d4','#f0f4f8','#808a9a'):lin(-W0,0,W0,0,lt(c,.18),lt(c,.42),c,dk(c,.32)));
    if(G.shell){g.save();wall(G);g.clip();for(let i=0;i<46;i++)st(`M${-92+H(i)*184} ${G.y+H(i+9)*(G.b-G.y)}q8 4 17 1`,i%2?'#5a3418aa':'#c89a6488',2.4);g.restore()}
    else if(m.glass==='clay')for(const p of[.2,.27,.72])st(`M${-G.w(p)+3} ${G.y+(G.b-G.y)*p}Q0 ${G.y+(G.b-G.y)*p+12} ${G.w(p)-3} ${G.y+(G.b-G.y)*p}`,'#8a3c1caa',3);
    else if(m.glass==='gourd'){rr(-W0-3,G.y-4,W0*2+6,17,8,lin(0,G.y,0,G.y+14,'#f4f6fa','#98a2b4'))}
    else if(!G.metal){const n=seedOf(m.id)%3,y=G.y+(G.b-G.y)*.55;if(n===0)heart(0,y+8,1.5,1);else if(n===1)starI(0,y,17);else for(let i=-2;i<3;i++)el(i*22,y+Math.abs(i)*-2,6,6,'#ffffffbb')}
    wet(-W0*.66,G.y+(G.b-G.y)*.42,5,(G.b-G.y)*.2,.08,.5);
    el(0,G.y,W0,e,lin(-W0,0,W0,0,lt(c,.6),lt(c,.2)));el(0,G.y+1,W0*.91,e*.84,dk(c,.45));if(G.straw)strawAt(G,G.straw);
    if(s.top&&s.L>.05){g.save();g.beginPath();g.ellipse(0,G.y+1,W0*.91,e*.84,0,0,TAU);g.clip();const y=G.y+1+(1-s.L)*30;el(0,y,W0*.9,e*.82,rad(-W0*.3,y-e*.4,W0*1.4,lt(s.top,.4),s.top,dk(s.top,.18)));if(m.fizz)crumbs(9,W0*.5,'#ffffffaa',3);g.restore();for(let i=0;i<Math.min(3,s.n);i++)iceCube(-W0*.4+i*W0*.38,y-3,.72,.3+i)}
    garnish(m,G,{...s,tops:s.tops},G.y+2+(1-s.L)*12,W0);return}
  wall(G);fl(lin(-W0,0,W0,0,'#ffffff77','#dff2fa33','#ffffff22','#cfe8f466'));el(0,G.y,W0,e,'#ffffff33');
  const y=G.y+(G.b-G.y)*(1-s.L),pAt=v=>clamp((v-G.y)/(G.b-G.y),0,1),Wy=G.w(pAt(y))-4;
  if(G.straw&&!G.bag)strawAt(G,G.straw);
  g.save();wall(G,4);g.clip();
  if(s.top&&s.L>.01){const a=s.shaken?mix(s.pc,m.col,.25):s.pc||s.bc,H0=G.b-y+8;g.globalAlpha=.93;g.fillStyle=s.shaken||!s.base?lin(0,y,0,G.b+6,lt(a,.28),a,dk(a,.16)):s.pc&&s.L>s.base+.02?(()=>{const L=g.createLinearGradient(0,y,0,G.b+6),k=clamp(1-s.base*(G.b-G.y)/H0,.05,.95);L.addColorStop(0,lt(s.pc,.25));L.addColorStop(Math.max(0,k-.22),s.pc);L.addColorStop(Math.min(1,k+.14),s.bc);L.addColorStop(1,dk(s.bc,.2));return L})():lin(0,y,0,G.b+6,lt(s.bc,.25),s.bc);g.fillRect(-120,y,240,H0+20);g.globalAlpha=1;
    if(s.shaken){for(let i=0;i<26;i++)el(-Wy+H(i)*Wy*2,y+4+H(i+5)*9,3+H(i)*3,3+H(i+2)*2,lt(a,.7)+'cc')}
    const sink=s.tops.filter(p=>SINKS.includes(m.tops[p.k][2]));sink.forEach((p,i)=>{const W=G.w(.93)-14,r=Math.floor(i/4);ing(m.tops[p.k][2],(((i%4)-1.5)/2+(r%2)*.12)*W,G.b-13-r*19,.42,i)});
    for(let i=0;i<s.n;i++){const w=Math.max(16,Wy-15),r=Math.floor(i/3);iceCube(((i%3)-1)*w*.66+(r%2?w*.2:0)*(i%2?1:-1),y+11+r*28+sin(T*1.3+i*2)*1.6-(1-falling(q.by('ice'),i)**2)*110,.86,.35*sin(i*3+1)+sin(T+i)*.05)}
    if(m.fizz)for(let i=0;i<16;i++){const p=(T*(.18+H(i)*.2)+H(i+4))%1;el((H(i*3)-.5)*Wy*1.7,G.b-(G.b-y)*p,1.6+H(i)*2,1.6+H(i)*2,'#ffffff88','#ffffffbb',.8)}}
  else for(let i=0;i<s.n;i++)iceCube(((i%3)-1)*G.w(.9)*.55,G.b-17-Math.floor(i/3)*27-(1-falling(q.by('ice'),i)**2)*150,.86,.35*sin(i*3+1));
  g.restore();
  if(s.top&&s.L>.03){el(0,y,Wy,Wy*.15,rad(-Wy*.3,y-4,Wy*1.5,lt(s.top,.6),lt(s.top,.2)));if(m.fizz)for(let i=0;i<8;i++)el((H(i+3)-.5)*Wy*1.5,y+(H(i)-.5)*Wy*.16,2.6,2,'#ffffffcc')}
  garnish(m,G,s,s.top?y:G.b-10,s.top?Wy:G.w(1));
  wall(G);g.strokeStyle='#ffffffaa';g.lineWidth=3;g.stroke();el(0,G.y,W0,e,null,m.rim||'#ffffffdd',m.rim?7:3);if(m.rim)for(let i=0;i<26;i++)el(cos(i*.2417)*W0,G.y+sin(i*.2417)*e,2.4,2,i%2?'#fff':lt(m.rim,.5));
  rr(-G.w(.4)+9,G.y+(G.b-G.y)*.16,7,(G.b-G.y)*.52,3.5,'#ffffff99');rr(G.w(.5)-13,G.y+(G.b-G.y)*.34,4,(G.b-G.y)*.36,2,'#ffffff66');
  if(G.neck)for(const v of[6,13])st(`M-49 ${G.y+v}Q0 ${G.y+v+9} 49 ${G.y+v}`,'#ffffffbb',2.6);if(G.ribs)for(const x of[-34,-12,12,34])st(`M${x*.86} ${G.y+14}Q${x*1.16} ${(G.y+G.b)/2} ${x*.86} ${G.b}`,'#ffffff66',2.4);
  if(G.bag){strawAt(G,1);rr(-29,G.y-3,58,11,5,'#ff6f88');st(`M-20 ${G.y}Q-46 -128 0 -124Q44 -126 21 ${G.y}`,'#ff6f88',3.4)}
  if(G.plastic){pa(`M-60 ${G.y+3}Q-58 ${G.y-34} 0 ${G.y-36}Q58 ${G.y-34} 60 ${G.y+3}Z`,'#ffffff44','#ffffffcc',2.4);rr(-62,G.y-2,124,8,4,'#ffffffcc')}}
function glassTop(m,q){const G=glassOf(m),s=drinkState(q),c=shellOf(m),R=112;shade(0,12,126,120,.3);if(G.saucer){el(0,3,128,128,'#d8c4d0');el(0,0,128,128,rad(-30,-40,190,'#fff','#efe2ea'))}
  if(G.ear)at(R-2,0,1,0,()=>rr(-6,-13,34,26,12,c?dk(c,.1):'#d8eef8dd'));el(0,0,R,R,c?rad(-30,-40,180,lt(c,.5),c,dk(c,.25)):rad(-30,-40,190,'#fff','#d4ecf6','#a8cfe0'));if(m.rim){el(0,0,R-5,R-5,null,m.rim,9);for(let i=0;i<60;i++)el(cos(i*.105)*(R-5),sin(i*.105)*(R-5),2.6,2.6,i%2?'#fff':lt(m.rim,.4))}
  el(0,0,R-11,R-11,c?dk(c,.45):'#8fb8cc88');if(s.top&&s.L>.01){const r=(R-11)*(.62+.38*s.L);el(0,0,r,r,rad(-r*.3,-r*.4,r*1.6,lt(s.top,.4),s.top,dk(s.top,.2)));if(!m.fizz)st(`M${-r*.5} ${r*.1}A${r*.5} ${r*.5} 0 1 1 ${r*.2} ${r*.45}`,lt(s.top,.5)+'88',7);else for(let i=0;i<24;i++){const a=i*2.4,d=Math.sqrt(i/24)*r*.9;el(cos(a)*d,sin(a)*d,2+H(i)*3,2+H(i)*3,'#ffffff66','#ffffffaa',1)}wet(-r*.45,-r*.6,r*.2,r*.07,-.6,.5)}
  for(let i=0;i<s.n;i++){const a=i*2.4+.5,d=i?Math.sqrt(i/Math.max(6,s.n))*78:0;iceCube(cos(a)*d,sin(a)*d-(1-falling(q.by('ice'),i)**2)*90,1.12,a+sin(T+i)*.05)}
  s.tops.forEach((p,j)=>top0(m.tops[p.k][2],p.x*.86,p.y*.86-(1-falling(q.by('scatter'),j)**2)*85,.5,((p.x*7+p.y*3)%60)/45));if(G.straw)at(58,-52,1,.7,()=>{const w=G.straw===2?24:15;rr(-w/2,-56,w,60,w/2,G.straw===3?'#c0c8d4':'#ff7f98');rr(-w/2+3,-52,4,48,2,'#ffffff88')})}
// what a drink sits in while a machine is working on it
function vesselOf(m,t,q){const k=ON[m.id],s=drinkState(q),c=s.pc||m.col,b=teaCol(m,t);shade(0,96,92,14,.4);
  if(k==='shaker'){pa('M-52 -26L-43 88Q-42 98 -30 98H30Q42 98 43 88L52 -26Z',lin(-52,0,52,0,'#8a94a8','#f8fbff','#b8c2d0','#eef2f8','#78829a'));pa('M-52 -26Q-48 -70 -26 -78H26Q48 -70 52 -26Z',lin(-52,0,52,0,'#98a2b4','#fff','#c4ccd8','#f0f4fa','#8590a6'));rr(-22,-104,44,30,10,lin(-22,0,22,0,'#98a2b4','#fff','#8a94a8'));rr(-55,-30,110,9,4.5,'#7a849a');rr(-36,20,72,30,8,c);wet(-28,-6,5,22,.06,.8)}
  else if(k==='kettle'){const p='#e8685a';el(-66,6,26,34,null,dk(p,.2),12);pa('M58 20Q92 4 92 -36L106 -40Q106 34 62 56Z',lin(58,0,106,0,p,dk(p,.25)));pa('M-66 6C-66 -56 66 -56 66 6C74 56 54 92 0 92C-54 92 -74 56 -66 6Z',rad(-22,-22,130,lt(p,.5),p,dk(p,.35)));el(0,-38,40,12,dk(p,.15));el(0,-42,40,12,lt(p,.25));el(0,-58,10,10,'#ffd86a');rr(-32,16,64,46,14,'#fff6e8');rr(-26,22+34*(1-Math.min(1,t/16)),52,34*Math.min(1,t/16)+.5,7,b);wet(-34,-16,9,20,.5,.6)}
  else if(k==='press'){rr(-62,72,124,26,10,'#7a5a4a');rr(-9,-104,18,60,6,'#a8b2c4');rr(-46,-104,92,16,8,lin(0,-104,0,-88,'#f4f6fa','#a0aabc'));pa('M-44 -50H44L34 -18H-34Z',lin(-44,0,44,0,'#b4bccc','#fff','#98a2b4'));for(const[x,y]of[[-22,-2],[20,-4],[0,-10]])el(x,y,24,17,rad(x-6,y-6,34,lt(m.col,.4),m.col,dk(m.col,.25)));pa('M-52 6H52L30 40H-30Z',lin(-52,0,52,0,'#c0c8d4','#fff','#98a2b4'));if(t>.2)rr(-4,38,8,30,4,m.col);rr(-30,52,60,40,8,'#ffffff88');rr(-26,56+32*(1-Math.min(1,t/14)),52,32*Math.min(1,t/14)+.5,6,m.col)}
  else if(k==='blender'){rr(-46,66,92,34,12,lin(0,66,0,100,'#ff9ab4','#d8587c'));el(0,84,9,9,'#fff3d0');rr(-34,-98,68,14,7,'#7a4a60');pa('M-50 -84L-36 68H36L50 -84Z','#ffffff88');g.save();g.beginPath();g.moveTo(-46,-80);g.lineTo(-33,64);g.lineTo(33,64);g.lineTo(46,-80);g.closePath();g.clip();const y=60-130*s.L;g.fillStyle=lin(0,y,0,64,lt(c,.4),c);g.fillRect(-52,y,104,150);for(let i=0;i<4;i++){const Y=y+16+i*26;st(`M-44 ${Y+sin(T*22+i)*6}Q0 ${Y+18} 44 ${Y-sin(T*22+i)*6}`,lt(c,.6)+'aa',6)}g.restore();rr(-34,-66,8,90,4,'#ffffffaa')}
  else if(k==='brew'){rr(-26,-96,52,20,8,'#e8ecf4');rr(-34,-80,68,16,8,'#98a2b4');rr(24,-78,62,12,6,'#3a2a30');if(t>.1&&t<19)for(const x of[-9,9])rr(x-2.5,-66,5,66,2.5,b);pa('M-46 -6H46Q44 88 22 94H-22Q-44 88 -46 -6Z','#ffffff99');g.save();g.beginPath();g.rect(-42,2+84*(1-Math.min(1,t/15)),84,100);g.clip();pa('M-41 0H41Q39 82 20 89H-20Q-39 82 -41 0Z',lin(0,0,0,90,lt(b,.2),b));g.restore();el(54,34,14,20,null,'#ffffffcc',6);rr(-32,6,6,56,3,'#ffffffaa')}
  else{glassSide(m,q);const w=Math.min(.8,t/14);g.globalAlpha=w;for(let i=0;i<34;i++)el(-60+H(i)*120,-90+H(i+7)*190,3+H(i)*4,3+H(i+1)*4,'#ffffff');g.globalAlpha=1}}
function drinkDish(c,q,mode){const{m,t}=q;if(curStep(c)==='cook')vesselOf(m,t,q);else mode==='side'?glassSide(m,q):glassTop(m,q)}
const faceOf=m=>m.base||m.drink?'side':'top';
