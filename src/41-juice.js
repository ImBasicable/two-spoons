// ---------- the juice: any drawing of food gets round, wet, glowing light painted over it ----------
const DRY={cookie:.3,biscuit:.3,wafer:.45,pretzel:.5,nori:.45,umbrella:.3,popcorn:.4,coconut:.45,nuts:.6,peanut:.35,chickpea:.6,cinnamon:.5,sesame:.5,seeds:.8,anise:.5,cbean:1.1,pleaf:.6,pstar:.5,lattice:.55,parmesan:.6,crisp:.8,cricket:.6,walnut:.6,mochi:.55,marshmallow:.45,whip:.6,coco:.4,oreo:.5};
const DEW=['tomato','lettuce','basil','mint','cucumber','strawberry','blueberry','raspberry','cherry','lime','lemon','kiwi','grape','melon','pom','peach','lychee','orange','bellpep','chili','radish','scallion','olive','spinach','shiso','jalapeno','reaper','fig','plum','rosemary','pickle','passion','crab','shrimp','salmon','roe'],OILY=['pepperoni','bacon','sausage','meatball','chicken','octopus','ham','herring','crisp','salsa','kimchi','honey','cheese','queso','egg','tamago','mushroom'];
// how light falls on it: bright bits stand up, edges roll away, and wet things sparkle
function gloss(src,w,h,wet0=1,dome=1){
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(src,0,0,w,h);const D=x.getImageData(0,0,w,h),p=D.data,n=w*h,A=new Float32Array(n),L=new Float32Array(n);
  for(let i=0;i<n;i++){const a=p[i*4+3]/255;A[i]=a;L[i]=a*(p[i*4]*.4+p[i*4+1]*.45+p[i*4+2]*.15)/255}
  const blur=(S,r)=>{const t=new Float32Array(n),o=new Float32Array(n),k=1/(2*r+1);for(let y=0;y<h;y++){let s=0;const b=y*w;for(let q=-r;q<=r;q++)s+=S[b+Math.max(0,Math.min(w-1,q))];for(let q=0;q<w;q++){t[b+q]=s*k;s+=S[b+Math.min(w-1,q+r+1)]-S[b+Math.max(0,q-r)]}}for(let q=0;q<w;q++){let s=0;for(let y=-r;y<=r;y++)s+=t[Math.max(0,Math.min(h-1,y))*w+q];for(let y=0;y<h;y++){o[y*w+q]=s*k;s+=t[Math.min(h-1,y+r+1)*w+q]-t[Math.max(0,y-r)*w+q]}}return o};
  const R=Math.max(2,Math.round(Math.min(w,h)/20)),f=blur(blur(L,1),1),m=blur(L,Math.max(2,R>>1)),d=blur(blur(A,R),R),o=x.createImageData(w,h),z=o.data;
  for(let y=1;y<h-1;y++)for(let q=1;q<w-1;q++){const i=y*w+q,a=A[i];if(a<.08)continue;
    const gx=(f[i+1]-f[i-1])*2.1+(m[i+1]-m[i-1])*4.4+(d[i+1]-d[i-1])*7*dome,gy=(f[i+w]-f[i-w])*2.1+(m[i+w]-m[i-w])*4.4+(d[i+w]-d[i-w])*7*dome,l=1/Math.sqrt(gx*gx+gy*gy+1),t=(gx*.5+gy*.66+.56)*l; // light from the upper left
    const s=t>.8?Math.pow(t,30)*.85*wet0:0,s2=Math.max(0,t-.62)*.34*wet0,dkn=Math.max(0,.5-t)*.62,rim=Math.max(0,-(gx*.5+gy*.66)*l-.42)*.55*wet0,j=i*4;
    if(s+s2>dkn){z[j]=255;z[j+1]=252;z[j+2]=240;z[j+3]=Math.min(235,(s+s2)*255*a)}else if(rim>.1&&dkn<.45){z[j]=255;z[j+1]=190;z[j+2]=130;z[j+3]=Math.min(90,rim*200*a)}else{z[j]=Math.max(0,p[j]*.5-20);z[j+1]=Math.max(0,p[j+1]*.3-14);z[j+2]=Math.max(0,p[j+2]*.34-10);z[j+3]=Math.min(130,dkn*255*a)}}
  x.clearRect(0,0,w,h);x.drawImage(src,0,0,w,h);const g2=document.createElement('canvas');g2.width=w;g2.height=h;g2.getContext('2d').putImageData(o,0,0);const b=document.createElement('canvas');b.width=Math.max(4,w>>3);b.height=Math.max(4,h>>3);const bx=b.getContext('2d');bx.imageSmoothingQuality='high';bx.drawImage(c,0,0,b.width,b.height);return{c,g:g2,b}}
// put it on: richer colour, a warm glow from inside, then the light itself
function glaze(G,x,y,w,h,k=1){const op=g.globalCompositeOperation,a=g.globalAlpha;g.globalCompositeOperation='soft-light';g.globalAlpha=a*.62*k;g.drawImage(G.c,x,y,w,h);g.globalCompositeOperation='source-atop';g.globalAlpha=a*.95*k;g.drawImage(G.g,x,y,w,h);g.globalCompositeOperation='soft-light';g.globalAlpha=a*.3*k;g.drawImage(G.b,x,y,w,h);g.globalCompositeOperation=op;g.globalAlpha=a}
// beads of water, or of melted fat
const bead=(x,y,r,c='#ffffff')=>{el(x+r*.15,y+r*.5,r*1.05,r*.8,'#3a142833');el(x,y,r,r*.94,rad(x+r*.3,y+r*.45,r*1.5,c+'cc',c+'55',c+'22'));el(x,y,r,r*.94,null,'#ffffff66',r*.16);el(x-r*.34,y-r*.4,r*.32,r*.22,'#fff',0,0,-.6);el(x+r*.32,y+r*.42,r*.34,r*.16,'#ffffffaa',0,0,-.6)};
const insideOf=(cv,q,ox,oy)=>{const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data;return(x,y)=>{const X=Math.round((x-ox)*q),Y=Math.round((y-oy)*q);return X>0&&Y>0&&X<cv.width&&Y<cv.height&&d[(Y*cv.width+X)*4+3]>240}};
function juicyIng(k){const c=document.createElement('canvas');c.width=324;c.height=312;const old=g;g=c.getContext('2d',{willReadFrequently:true});g.scale(3,3);g.translate(54,52);g.lineCap=g.lineJoin='round';ING[k][1]();const G=gloss(c,216,208,own(DRY,k)?DRY[k]:1.1);glaze(G,-54,-52,108,104);
  const dew=DEW.includes(k),oil=OILY.includes(k);if(dew||oil){const ok=insideOf(c,3,-54,-52);let n=0,sd=seedOf(k)%997;for(let i=0;i<60&&n<(dew?5:4);i++){const x=(H(sd+i)-.5)*74,y=(H(sd+i*3+7)-.5)*58,r=(dew?2:1.7)+H(sd+i+20)*2.3;if(ok(x-r,y)&&ok(x+r,y)&&ok(x,y+r)&&ok(x,y-r)){bead(x,y,r,dew?'#ffffff':'#ffe9a0');n++}}}
  g=old;return c}
// ---- a whole dish. The light is worked out again shortly after the food changes ----
const lit=new Map();let litN=0;
function dish(c,x,y,r,mode){
  mode=mode||naturalView(c);dishRaw(c,x,y,r,mode);const live=g===screen;
  if(!live){const G=litShot(c,mode,1.5);at(x,y,r/125,0,()=>glaze(G,-140,-150,280,300));return}
  const key=c.id+mode+(BARE?1:0),was=lit.get(key),now0=performance.now()/1000;if(was&&!was.due&&now0-was.ck<.12){at(x,y,r/125,0,()=>glaze(was.G,-140,-150,280,300));return}if(was)was.ck=now0;const sig=JSON.stringify(c.dish&&c.dish.d,(k,v)=>k==='on'||k==='slot'?undefined:typeof v==='number'?Math.round(k==='t'||k==='0'||k==='1'?v*1.4:v):v)+(c.dish?c.dish.step:''),n=performance.now()/1000;let e=lit.get(key);
  if(!e||e.sig!==sig){if(!e||(e.due&&n>e.due&&n-litN>.05)){if(!e&&n-litN<.012)return;litN=n;e={sig,ck:n,G:litShot(c,mode,BARE?.42:1),due:0};lit.set(key,e);if(lit.size>26)lit.delete(lit.keys().next().value)}else if(!e.due)e.due=n+(BARE?1.1:.42)}
  at(x,y,r/125,0,()=>glaze(e.G,-140,-150,280,300))}
function litShot(c,mode,q){const v=document.createElement('canvas');v.width=280*q;v.height=300*q;const old=g;g=v.getContext('2d');g.scale(q,q);g.translate(140,150);g.lineCap=g.lineJoin='round';dishRaw(c,0,0,125,mode);g=old;return gloss(v,Math.round(280*q*.9),Math.round(300*q*.9),1,.55)}
// ---- small tasty details on the food itself. They grow while it cooks, and never look like a topping ----
const dots=(n,R,f,s=0)=>{for(let i=0;i<n;i++){const a=H(i*3+s)*TAU,d=Math.sqrt(H(i*5+s+2))*R;f(cos(a)*d,sin(a)*d,H(i+s+9),i)}};
const oilDrop=(x,y,r,c)=>{el(x,y,r,r*.94,rad(x-r*.2,y-r*.3,r*1.2,lt(c,.6)+'99',c+'55',dk(c,.2)+'88'));el(x,y,r,r*.94,null,lt(c,.7)+'bb',Math.max(.7,r*.13));el(x-r*.35,y-r*.38,r*.3,r*.17,'#ffffffee',0,0,-.6);if(r>5)el(x+r*.3,y+r*.42,r*.38,r*.12,'#ffffff66',0,0,-.5)};
const blister=(x,y,r,k)=>{el(x,y+r*.12,r*1.15,r,'#b8601a'+Math.round(k*90).toString(16).padStart(2,'0'));el(x,y,r,r*.86,rad(x-r*.3,y-r*.4,r*1.5,'#fff2b0','#f8c04a','#c8701c'));el(x+r*.12,y+r*.05,r*.5,r*.36,'#7a3410'+Math.round(k*150).toString(16).padStart(2,'0'));el(x-r*.36,y-r*.42,r*.3,r*.16,'#ffffffdd',0,0,-.5)};
const sheen=(R,a,w,l,o=.5)=>{g.globalAlpha=o;g.strokeStyle='#fff';g.lineCap='round';g.lineWidth=w;g.beginPath();g.ellipse(0,0,R,R,0,a,a+l);g.stroke();g.globalAlpha=1};
// piles sit in their own juices and fill the plate
const PILE={pasta:1.16,friedrice:1.1,fries:1.17,cubes:1.17,balls:1.13,skewer:1.08,samosa:1.12,cutlet:1.08,wings:1.1};
function foodT(m,t0,po,done){
  const pk=PILE[m.like||m.id];if(pk&&!BARE){const hot=clamp(((t0||0)-2)/7,0,1),c=po&&po.k?m.pours[po.k][1]:m.sweet?mix(m.col||'#f0c890','#d08a3a',.5):mix(m.col||'#d8903a','#a8501a',.55),s0=seedOf(m.id)%50,a0=.25+hot*.6;if(hot>0){g.globalAlpha=a0;ruf(88,84,13,.07,s0,2,6);fl(rad(-24,-26,130,lt(c,.18),dk(c,.12),dk(c,.38)));ruf(84,80,13,.07,s0,0,4);fl(null,dk(c,.45)+'66',4);dots(18,82,(x,y,h)=>oilDrop(x,y,2+h*5,mix(lt(c,.3),'#ffb84a',.5)),s0);dots(26,88,(x,y,h,i)=>el(x,y,1+h*1.8,.9+h*1.2,i%3?dk(c,.55)+'aa':'#fff0c0aa'),s0+9);g.globalAlpha=1;sheen(80,3.5,6,.8,.4)}at(0,0,pk,0,()=>foodT0(m,t0,po,done))}
  else foodT0(m,t0,po,done);const id=m.like||m.id,F=FORM[m.id],R=F.r||110,mach=ON[m.id],cold=['freezer','blender','brew'].includes(mach),t=cold?0:t0,k=mach&&!cold?clamp((t-3)/7,0,1):0,pf=po&&po.k?po.f:0,pc=po&&po.k?m.pours[po.k][1]:null,s=seedOf(m.id)%60;
  if(id==='pizza'||id==='wingpizza'){if(k>0){dots(9,R*.66,(x,y,h,i)=>{g.globalAlpha=k*.85;ruf(13+h*11,10+h*7,7,.12,i,x,y);fl(rad(x-5,y-5,26,'#fffce0','#ffe79a','#f4bc4e'));wet(x-5,y-4,4.5,1.8,-.5,.8*k);g.globalAlpha=1},s);dots(13,R*.7,(x,y,h)=>blister(x,y,(2.4+h*4.6)*k,k),s+20);dots(10,R*.72,(x,y,h)=>oilDrop(x,y,2+h*4.5,'#f08a2a'),s+40);for(let i=0;i<11;i++)at(0,0,1,H(i+s)*TAU,()=>{g.globalAlpha=k;el(R*.915,0,5+H(i)*5,7+H(i+3)*6,rad(R*.91-2,-3,14,'#ffdf98','#e29a42','#8a451800'));el(R*.93,1,2+H(i)*2.4,3+H(i+2)*3,'#6a2c1066');g.globalAlpha=1})}sheen(R*.93,3.5,4,.75,.38);return}
  if(id==='ramen'||id==='soup'||id==='stew'||id==='curry'||id==='eggs'){if(pf>.2||id==='eggs'){const c=pc||m.col,l=lt(c,.45);g.globalAlpha=clamp(pf*1.3,.6,1);dots(24,R*.86,(x,y,h,i)=>{if(id!=='curry'||x>12)oilDrop(x,y,1.8+h*h*8,m.sweet?l:i%3?mix(l,'#ffc04a',.55):mix(l,'#ff7a2a',.5))},s);g.globalAlpha=1}sheen(R*.84,3.7,5,.7,.32);sheen(R*.84,4.55,4,.18,.32);return}
  if(id==='wings'){if(k>0||pc){if(pc)dots(9,R*.84,(x,y,h)=>{el(x,y+2,4+h*6,3+h*4,dk(pc,.35)+'99');el(x,y,4+h*6,3+h*4,pc);wet(x-2,y-1.4,2+h*2,1,0,.85)},s);dots(16,R*.76,(x,y,h)=>bead(x,y,1.2+h*1.8,'#ffd890'),s+9)}return}
  if(['pancake','waffle','donut','cheesecake','piecake','cupcake','icecupcake','cookie','pie'].includes(id)){if(k>0){g.globalAlpha=k*.55;el(0,id==='pancake'?-3:0,R*.95,R*.95,null,'#c06a1e',R*.07);g.globalAlpha=k*.6;dots(id==='pie'?6:22,R*.8,(x,y,h)=>{el(x,y,3+h*7,2.5+h*5,'#b8641e33');el(x-.6,y-.8,1+h*2,.8+h*1.3,'#fff0c0bb')},s);g.globalAlpha=1}if(id==='pie'&&pf>.3)dots(12,R*.72,(x,y,h)=>oilDrop(x,y,1.8+h*4,lt(pc,.3)),s);if(cold)dots(18,R*.8,(x,y,h)=>el(x,y,1+h*1.6,1+h*1.6,'#ffffffcc'),s);sheen(R*.8,3.6,6,.85,.34);sheen(R*.8,4.65,5,.16,.34);return}
  if(id==='coffee'||id==='affogato'){dots(26,R*.9,(x,y,h)=>{const d=Math.hypot(x,y);if(d>R*.6)oilDrop(x,y,1.4+h*3.4,'#d8a060')},s);sheen(R*.82,3.6,6,.8,.4);return}
  if(id==='sundae'){if(pf>.2){dots(16,R*.8*pf,(x,y,h)=>el(x,y,1+h*2.2,1+h*1.8,'#ffffffaa'),s);sheen(R*.74,3.5,9,.9,.4);sheen(R*.74,4.6,7,.14,.4);sheen(R*.42,.5,5,.7,.25);if(!BARE)for(let i=0;i<9;i++){const a=i*.7,r=R*(.2+i*.066);g.globalAlpha=.34;g.lineCap='round';g.strokeStyle=dk(m.col||'#f0c8b0',.28);g.lineWidth=9-i*.4;g.beginPath();g.ellipse(0,3,r,r*.96,0,a,a+1.9);g.stroke();g.strokeStyle='#ffffff';g.globalAlpha=.5;g.lineWidth=5;g.beginPath();g.ellipse(0,-1,r,r*.96,0,a+.1,a+1.6);g.stroke();g.globalAlpha=1}}return}
  if(id==='pasta'||id==='friedrice'||id==='fries'){if(k>0){g.globalAlpha=k;dots(20,R*.7,(x,y,h,i)=>id==='fries'?rr(x,y,2.6+h*1.6,2.6+h*1.6,.8,'#fffffff0'):i%2?bead(x,y,1.3+h*2.2,'#ffe08a'):el(x,y,3+h*5,2+h*2.6,'#a8541a44'),s);g.globalAlpha=1}sheen(R*.6,3.6,5,.8,.24);return}
  if(['balls','cubes','cutlet','skewer','samosa','dumpling'].includes(id)&&k>0){g.globalAlpha=k*.9;dots(20,R*.7,(x,y,h,i)=>{if(i%3)bead(x,y,1.1+h*2.1,'#ffe09a');else el(x,y,4+h*7,3+h*4,'#a04c1433')},s);g.globalAlpha=1}
}
// juicy meat in a sandwich, seen from the side
function side(k,t,y,lid){const top=side0(k,t,y,lid);
  if(k==='patty'&&t>3){const q=clamp((t-3)/6,0,1);for(let i=0;i<4;i++)drip(-52+i*34+H(i)*8,y-3,6+q*(5+H(i+3)*9),2.6,'#d87a3a','#a8481e');for(let i=0;i<9;i++)bead(-62+i*15.5,y-17+H(i+4)*13,1.3+H(i)*1.6,'#ffcf8a');g.globalAlpha=q*.6;for(let i=0;i<5;i++)rr(-60+i*27,y-25,15,4,2,'#2a100c');g.globalAlpha=1}
  if((k==='saus'||k==='pork')&&t>2)for(let i=0;i<8;i++)bead(-66+i*18,y-13+H(i)*8,1.3+H(i+2)*1.6,'#ffcf8a');
  if(k==='chicken'&&t>5)for(let i=0;i<7;i++)bead(-64+i*21,y-16+H(i)*12,1.2+H(i+2)*1.4,'#ffe6a0');
  if(k==='bun'&&lid){at(0,0,1,0,()=>{wet(-46,y-24,4,8,.5,.35);g.globalAlpha=.35;st(`M-66 ${y-2}Q0 ${y+10} 66 ${y-2}`,'#a8541a',5);g.globalAlpha=1})}
  if(k==='toast'&&t>5)for(let i=0;i<9;i++)el(-60+i*15,y-21+H(i)*3,3+H(i+1)*3,1.4,'#a8541a66');
  return top}
// hot food breathes
const hotDish=c=>c&&c.dish&&!['freezer','blender','shaker','press','brew'].includes(ON[MENUS[c.order.menu].id])&&ON[MENUS[c.order.menu].id]&&c.dish.d.some(d=>d.t&&(Array.isArray(d.t)?d.t[0]+d.t[1]:d.t)>4);
// ---- any small food drawing, made juicy once and kept: juicyArt('key',x,y,scale,()=>{draw around 0,0 within 110 x 100},wet 0..1.4) ----
const jcy=new Map();let jcyN=0;
function juicyArt(key,x,y,s,fn,wetK=1){let e=jcy.get(key);const live=g===screen,n=performance.now()/1000;
  if(!e){if(live&&n-jcyN<.014){at(x,y,s,0,fn);return}jcyN=n;const c=document.createElement('canvas');c.width=264;c.height=240;const old=g;g=c.getContext('2d',{willReadFrequently:true});g.scale(2.4,2.4);g.translate(55,50);g.lineCap=g.lineJoin='round';fn();
    const G=gloss(c,176,160,wetK,.9);g.globalCompositeOperation='saturation';g.globalAlpha=1;glaze(G,-55,-50,110,100,.8);g=old;e=c;jcy.set(key,e);if(jcy.size>420)jcy.delete(jcy.keys().next().value)}
  at(x,y,s,0,()=>g.drawImage(e,-55,-50,110,100))}
// ---- appetising touches to draw on food. c is a colour ----
// a sauce running down an edge from (x,y), h long
const runny=(x,y,h,w,c)=>{pa(`M${x-w} ${y}Q${x-w*.8} ${y+h*.5} ${x-w*.7} ${y+h-w}A${w*.75} ${w*.8} 0 0 0 ${x+w*.7} ${y+h-w}Q${x+w*.8} ${y+h*.5} ${x+w} ${y}Z`,lin(x-w,0,x+w,0,lt(c,.3),c,dk(c,.18)));el(x-w*.25,y+h-w*1.1,w*.22,w*.45,'#ffffffcc')};
// a glossy sauce blanket over an ellipse, with drips along its lower edge
const napped=(x,y,rx,ry,c,n=4)=>{for(let i=0;i<n;i++){const a=.35+i/(n-1||1)*2.44;runny(x+cos(a)*rx*.86,y+sin(a)*ry*.6,ry*(.7+H(i+rx)*.7),Math.max(2,rx*.11),c)}el(x,y,rx,ry,rad(x-rx*.3,y-ry*.5,rx*1.5,lt(c,.45),c,dk(c,.12)));el(x-rx*.35,y-ry*.42,rx*.34,ry*.15,'#ffffffaa',0,0,-.15)};
// golden crisp freckles, herbs and seeds, melted cheese strings, fat pearls
const crispy=(rx,ry,n=16,c='#a8541a')=>{for(let i=0;i<n;i++){const a=H(i*3)*TAU,d=Math.sqrt(H(i*5+2));el(cos(a)*rx*d,sin(a)*ry*d,1.5+H(i)*2.6,1+H(i+4)*1.6,i%3?c+'66':'#fff0b8bb')}};
const sprinkled=(rx,ry,n=10,cs=['#5fae4a','#3f8a3a','#fff4d0'])=>{for(let i=0;i<n;i++){const a=H(i*7+1)*TAU,d=Math.sqrt(H(i*4+3));at(cos(a)*rx*d,sin(a)*ry*d,1,H(i)*3,()=>rr(-2.2,-.9,4.4,1.8,.9,cs[i%cs.length]))}};
const melty=(x0,x1,y,h,c='#ffc83e')=>{pa(`M${x0} ${y}Q${(x0+x1)/2} ${y-5} ${x1} ${y}L${x1-2} ${y+4}Q${(x0+x1)/2} ${y+2} ${x0+2} ${y+4}Z`,lt(c,.2));for(let i=0;i<4;i++)runny(x0+(i+.5)*(x1-x0)/4,y+1,h*(.5+H(i+x0+50)*.7),2.6+H(i)*1.6,c)};
