// ---- more ingredients, about 90 wide around 0,0 ----
const rod=(x,y,l,w,a,c)=>at(x,y,1,a,()=>{rr(-l/2,-w/2+2,l,w,w/2,dk(c,.35));rr(-l/2,-w/2,l,w,w/2,lin(0,-w/2,0,w/2,lt(c,.45),c));rr(-l/2+w*.3,-w*.32,l*.5,w*.2,w*.1,'#ffffff99')});
const lump=(x,y,a,b,c,sd=1,rot=0)=>at(x,y,1,rot,()=>{ruf(a,b,7,.05,sd,1,b*.12);fl(dk(c,.35));ruf(a,b,7,.05,sd);fl(rad(-a*.3,-b*.4,a*1.7,lt(c,.5),c,dk(c,.3)));wet(-a*.35,-b*.45,a*.22,b*.12)});
const pstrip=(x,y,w,h,a,c)=>at(x,y,1,a,()=>{rr(-w/2,-h/2+3,w,h,5,dk(c,.35));rr(-w/2,-h/2,w,h,5,lin(0,-h/2,0,h/2,lt(c,.5),c));for(let i=-w/2+9;i<w/2-4;i+=11)st(`M${i} ${-h/2+3}l4 ${h-6}`,dk(c,.2)+'55',1.6)});
Object.assign(ING,{
 beans:['Beans',()=>{for(const[x,y,r]of[[-18,-12,.3],[16,-14,-.5],[-14,14,-.3],[18,12,.6]])at(x,y,1,r,()=>{pa('M-18 2C-18 -14 -4 -15 0 -9C4 -15 18 -14 18 2C18 14 6 16 0 11C-6 16 -18 14 -18 2Z',rad(-6,-6,28,'#c98468','#8a4a34','#54261c'));wet(-8,-6,5,2.2)})}],
 biscuit:['Biscuit',()=>{at(0,0,1,-.25,()=>{rr(-40,-17,80,40,9,'#a8642e');rr(-40,-22,80,40,9,lin(0,-22,0,18,'#ffe2a0','#eab163','#d08e44'));for(let i=0;i<10;i++)el(-28+(i%5)*14,-11+Math.floor(i/5)*17,2.6,2.2,'#a8642e');wet(-16,-18,18,1.8,0,.6)})}],
 carrot:['Carrot',()=>{ruf(37,31,10,.03,0,1,5);fl('#b8541c');ruf(37,31,10,.03);fl(rad(-8,-8,52,'#ffc07a','#f98f38','#e06a1c'));ruf(17,14,6,.16);fl('#ffcf8a');el(0,0,6,5,'#ffe6b8');for(let i=0;i<9;i++)st(`M${cos(i*.7)*20} ${sin(i*.7)*16}L${cos(i*.7)*31} ${sin(i*.7)*25}`,'#ffd29a99',2);wet(-17,-18,9,2.6)}],
 cbean:['Coffee bean',()=>{for(const[x,y,r]of[[-17,10,.5],[18,13,-.5],[0,-15,.1]])at(x,y,1,r,()=>{el(1,3,17,22,'#24110e');el(0,0,17,22,rad(-5,-8,32,'#a87050','#6b3d2c','#3b1e18'));st('M2 -20Q-7 -7 1 0T-1 20','#2a1410',3.6);wet(-8,-10,3,5,.4,.6)})}],
 celery:['Celery',()=>{for(const[x,y,r]of[[-14,-12,.2],[16,-2,-.3],[-8,18,.1]])at(x,y,1,r,()=>{pa('M-24 8Q0 -28 24 8Q26 15 19 14Q0 -6 -19 14Q-26 15 -24 8Z',lin(0,-14,0,14,'#eaffb8','#a5d86a','#6cae48'));st('M-19 7Q0 -20 19 7','#f8ffd8',2.4)})}],
 chicken:['Crispy chicken',()=>{ruf(38,28,9,.09,.5,1,5);fl('#8f4a20');ruf(38,28,9,.09,.5);fl(rad(-9,-10,56,'#ffd98a','#eb9f45','#b8642a'));for(let i=0;i<20;i++){const a=H(i)*TAU,q=Math.sqrt(H(i+7))*30;lump(cos(a)*q,sin(a)*q*.72,4+H(i+3)*3,3+H(i+5)*2,i%3?'#f3b45c':'#d98a3c',i)}wet(-14,-14,9,3)}],
 cinnamon:['Cinnamon',()=>{for(const[y,r]of[[-9,-.25],[12,-.1]])at(0,y,1,r,()=>{rr(-40,-7,80,20,8,'#6b3219');rr(-40,-10,80,11,6,lin(0,-10,0,1,'#e0a06a','#a8602f'));rr(-40,1,80,10,5,lin(0,1,0,11,'#c98048','#8a4a22'));el(40,-4,4,5,'#5a2a14');el(40,6,4,4.5,'#5a2a14')})}],
 coconut:['Coconut',()=>{for(let i=0;i<9;i++)at(-26+(i%3)*26+H(i)*8,-20+Math.floor(i/3)*20+H(i+4)*6,1,H(i+8)*3,()=>{pa('M-15 5Q0 -13 15 5Q0 -3 -15 5Z','#e3cfc0');pa('M-15 3Q0 -15 15 3Q0 -5 -15 3Z',lin(0,-10,0,4,'#fff','#fff3e4'));st('M-13 2Q0 -7 13 2','#c9a080',1.3)})}],
 crisp:['Crispy onion',()=>{for(let i=0;i<8;i++){const x=-24+(i%3)*24+H(i)*8,y=-18+Math.floor(i/3)*17,a=10+H(i+2)*5;el(x,y+2,a,a*.7,null,'#8f4a1c',7,H(i)*3);el(x,y,a,a*.7,null,i%2?'#eba84c':'#d98a34',5.5,H(i)*3);el(x-1,y-1.5,a,a*.7,null,'#ffdc9088',1.6,H(i)*3)}}],
 cucumber:['Cucumber',()=>{el(0,4,38,31,'#2f6b34');el(0,0,38,31,'#5aa548');el(0,0,34,27.5,rad(-6,-6,40,'#fbffe6','#e0f5b4','#bde28a'));el(0,0,18,14,'#d3ee9c');for(let i=0;i<9;i++)at(0,0,[1,.8],i*.698,()=>el(13,0,4,1.8,'#fffef0'));wet(-17,-17,9,2.6)}],
 ham:['Ham',()=>{for(const[y,c]of[[14,'#e8848e'],[1,'#f3a0a6'],[-12,'#ffb9ba']]){pa(`M-40 ${y}Q-34 ${y-16} -18 ${y-9}T10 ${y-10}T40 ${y-4}Q42 ${y+12} 24 ${y+9}T-10 ${y+12}T-40 ${y}Z`,lin(0,y-14,0,y+12,lt(c,.45),c));st(`M-38 ${y-1}Q-32 ${y-14} -18 ${y-8}T10 ${y-9}T38 ${y-4}`,'#fff0ec',2.4)}}],
 honey:['Hot honey',()=>{pa('M-34 6C-36 -20 -10 -30 6 -26C30 -26 42 -8 36 8C32 26 14 22 6 30C-6 34 -30 26 -34 6Z',rad(-8,-12,56,'#ffe9a0','#ffb52e','#d9761a'));wet(-12,-14,13,4);for(let i=0;i<6;i++)el(-16+H(i)*36,-6+H(i+3)*22,2.6,1.8,'#d8381f')}],
 kraut:['Kraut',()=>{for(let i=0;i<22;i++){const x=(H(i)-.5)*58,y=(H(i+9)-.5)*40,r=H(i+5)*3;at(x,y,1,r,()=>{st('M-17 3Q-4 -10 5 2T18 -2','#bfa860',5);st('M-17 1Q-4 -12 5 0T18 -4',i%3?'#fff6cc':'#f0e4a0',4)})}}],
 lattice:['Lattice',()=>{pstrip(0,-14,82,16,.5,'#e0a04e');pstrip(0,14,82,16,.5,'#e8ac58');pstrip(-4,0,82,16,-.6,'#f0ba68')}],
 marshmallow:['Marshmallow',()=>{for(const[x,y,c]of[[-17,8,'#ffffff'],[19,10,'#ffd3dc'],[2,-15,'#fff6ee']]){rr(x-17,y-11,34,28,11,dk(c,.16));rr(x-17,y-15,34,28,11,lin(0,y-15,0,y+13,'#fff',c));el(x,y-9,14,5,'#ffffff')}}],
 nuts:['Nuts',()=>{for(const[x,y,r]of[[-19,-8,.6],[17,-13,-.4],[-6,16,-.1],[24,14,1]])at(x,y,1,r,()=>{pa('M0 -17C13 -10 14 6 0 17C-14 6 -13 -10 0 -17Z',rad(-4,-5,24,'#f8cf98','#c98a4c','#8a5226'));for(const k of[-5,0,5])st(`M${k*.4} -12Q${k*1.5} 0 ${k*.4} 12`,'#8a522688',1.6);wet(-5,-6,2,5,.3,.6)})}],
 parmesan:['Parmesan',()=>{for(let i=0;i<8;i++)at(-24+(i%3)*24+H(i)*6,-18+Math.floor(i/3)*18,1,H(i+2)*3,()=>{pa('M-16 -4Q0 -12 16 -5Q18 4 13 7Q0 0 -13 8Z',lin(0,-10,0,8,'#fffbe0','#ffe49a'));st('M-14 7Q0 0 13 6','#d9ae58',1.8)})}],
 pearl:['Pearls',()=>{for(const[x,y,c]of[[-17,9,'#ffe6ee'],[18,11,'#e8e6ff'],[1,-14,'#fff8ec']]){el(x,y+2,16,16,dk(c,.25));el(x,y,16,16,rad(x-5,y-6,26,'#fff',c,dk(c,.22)));wet(x-5,y-7,4.5,3,-.5,1)}}],
 petal:['Petals',()=>{for(const[x,y,r,c]of[[-15,-7,-.6,'#ff8fa8'],[17,-9,.7,'#ffadc0'],[2,15,.1,'#f8738f']])at(x,y,1,r,()=>{pa('M0 21C-26 12 -24 -18 -7 -19Q0 -20 0 -14Q0 -20 7 -19C24 -18 26 12 0 21Z',rad(0,14,38,dk(c,.12),c,lt(c,.6)));st('M0 17Q-2 2 -8 -10M0 17Q3 2 9 -10','#ffffff77',1.8)})}],
 pleaf:['Pastry leaf',()=>{leafy('#ffe6a8','#edb45c','#c98238')}],
 potato:['Potato',()=>{lump(-14,7,24,19,'#f0c25e',1,.2);lump(15,-7,24,19,'#f8d47c',4,-.3);for(let i=0;i<5;i++)el(-24+i*12,-6+H(i)*16,2,1.5,'#7cb24c')}],
 pstar:['Pastry star',()=>{const p=(q,y)=>{g.beginPath();for(let i=0;i<=60;i++){const a=i/60*TAU-Math.PI/2,R=q*(1+.26*cos(5*(a+Math.PI/2)));g.lineTo(cos(a)*R,y+sin(a)*R)}g.closePath()};p(30,5);fl('#a8662a');p(30,0);fl(rad(-6,-8,44,'#ffeab0','#f0ba64','#cf8a3c'));p(18,0);g.strokeStyle='#b8743455';g.lineWidth=3;g.stroke();wet(-9,-13,7,3)}],
 queso:['Queso',()=>{pa('M-38 2C-38 -22 -14 -26 0 -21C20 -30 40 -14 36 6C36 24 20 18 12 28C2 34 -4 20 -16 25C-32 26 -38 16 -38 2Z',rad(-8,-12,58,'#fff','#fff3cf','#efcf90'));for(let i=0;i<7;i++)el(-22+H(i)*44,-12+H(i+5)*28,3.2,2.4,i%2?'#e8563a':'#6cae48');wet(-14,-13,11,3.6)}],
 radish:['Radish',()=>{el(0,4,37,31,'#b8285e');el(0,0,37,31,'#f0588c');el(0,0,32,26.5,rad(-6,-6,42,'#fff','#fff4f7','#ffd9e4'));for(let i=0;i<14;i++)st(`M${cos(i*.449)*9} ${sin(i*.449)*7}L${cos(i*.449)*25} ${sin(i*.449)*20}`,'#ffbcd0aa',1.8);wet(-15,-16,9,2.6)}],
 relish:['Relish',()=>{for(let i=0;i<16;i++)at((H(i)-.5)*58,(H(i+6)-.5)*42,1,H(i+3)*3,()=>{const c=['#8fbf3f','#b4d85c','#6c9c34','#e8c84a'][i%4];rr(-9,-5,18,14,4,dk(c,.4));rr(-9,-8,18,14,4,lin(0,-8,0,6,lt(c,.5),c));wet(-3,-5,4,1.4,0,.7)})}],
 salsa:['Salsa',()=>{ruf(38,30,8,.07,1);fl(rad(-6,-8,52,'#ff8a62','#e0402c','#b02420'));for(let i=0;i<11;i++){const a=H(i)*TAU,q=Math.sqrt(H(i+4))*28;lump(cos(a)*q,sin(a)*q*.75,6,5,['#ff5a40','#fff0e4','#6cb84c'][i%3],i)}wet(-15,-15,9,3)}],
 seeds:['Seeds',()=>{for(let i=0;i<9;i++)at(-24+(i%3)*24,-19+Math.floor(i/3)*19,1,H(i)*3,()=>{pa('M0 -10C9 -3 8 9 0 10C-8 9 -9 -3 0 -10Z',rad(-3,-3,14,'#7a6a70','#3a2a30','#1f1418'));wet(-3,-1,1.6,3,.2,.7)})}],
 sesame:['Sesame',()=>{for(let i=0;i<15;i++)at(-30+(i%5)*15,-17+Math.floor(i/5)*17,1,H(i)*3,()=>{const c=i%4?'#ffe9b8':'#4a3a40';pa('M0 -9C7 -3 7 6 0 8C-7 6 -7 -3 0 -9Z',dk(c,.2));pa('M0 -10C7 -4 7 5 0 7C-7 5 -7 -4 0 -10Z',c)})}],
 shiso:['Shiso',()=>{ruf(38,31,14,.09,.4,0,3);fl('#7a4378');ruf(37,29,14,.09,.4);fl(rad(-6,-8,48,'#d8f0a0','#78b86a','#4a7f55'));st('M0 30V-24','#e8ffd0',3);for(const k of[-1,1])for(const y of[16,3,-10])st(`M0 ${y}Q${k*14} ${y-3} ${k*25} ${y-13}`,'#e8ffd0aa',2)}],
 slaw:['Slaw',()=>{for(let i=0;i<22;i++)at((H(i)-.5)*58,(H(i+9)-.5)*40,1,H(i+5)*3,()=>{const c=['#f0f7c0','#b98acb','#b4e07a','#ff9f4e','#fbffe4'][i%5];st('M-16 4Q-2 -9 17 0',dk(c,.3),6);st('M-16 2Q-2 -11 17 -2',c,4.6)})}],
 spinach:['Spinach',()=>{at(-8,9,.7,.8,()=>leafy('#79c060','#3f8f46','#22603a'));at(2,-4,1,-.15,()=>leafy('#8fd06c','#479a4a','#28683c'))}],
 sprinkle:['Sprinkles',()=>{for(let i=0;i<14;i++)rod(-28+(i%4)*19+H(i)*6,-20+Math.floor(i/4)*14,19,8,H(i+3)*3,['#ff7f9e','#5fd0c0','#ffd04e','#a98cf0','#ff9f5a'][i%5])}],
 tamago:['Omelette',()=>{rr(-38,-13,76,40,11,'#d98a24');rr(-38,-23,76,42,11,lin(0,-23,0,19,'#fff0a0','#ffd450','#f3ae38'));for(const q of[25,16,8])el(-6,-2,q,q*.62,null,'#e8982e99',2.6);wet(-12,-18,18,2.4,0,.8)}],
 wafer:['Wafer',()=>{for(const[y,r]of[[-10,-.5],[11,-.3]])at(0,y,1,r,()=>{rr(-41,-6,82,17,7,'#8a4c22');rr(-41,-9,82,17,7,lin(0,-9,0,8,'#ffdca0','#e3a356','#c07a38'));for(let i=0;i<7;i++)st(`M${-36+i*12} -8q8 8 5 15`,'#7a3c1c',3.4);el(40,0,4,8,'#5a2a18')})}]
});
const top0=(k,x,y,q,rot)=>{shade(x+1,y+q*22,q*44,q*20,.3);ing(k,x,y,q,rot)};

// ---- colours of cooking: raw, golden, then burnt ----
const brown=(raw,t)=>t<9?mix(raw,'#f0a03c',t/9*.78):t<15?mix(mix(raw,'#f0a03c',.78),'#a04f1e',(t-9)/6*.85):mix(mix(mix(raw,'#f0a03c',.78),'#a04f1e',.85),'#2a1a18',Math.min(1,(t-15)/4));
const meat=(raw,t)=>t<14?mix(raw,'#7e3d28',t/14*1):mix('#7e3d28','#241516',Math.min(1,(t-14)/5));
// a squeezed line of sauce: dark edge, body, shine
const inked=new WeakMap();
// long drawings are kept as a picture so they never slow the game down
function sauceLine(s,c,w,f,tag='t'){
  let n=0;for(const l of s)n+=l.length;if(n<140)return sauceRaw(s,c,w,f);
  let m=inked.get(s);if(!m)inked.set(s,m={});const sig=n+'/'+s.length+c+w;let e=m[tag];
  if(!e||e.sig!==sig){const v=e?e.v:document.createElement('canvas');v.width=v.height=600;const old=g;g=v.getContext('2d');g.setTransform(2,0,0,2,300,300);sauceRaw(s,c,w,f);g=old;e=m[tag]={sig,v}}
  g.drawImage(e.v,-150,-150,300,300);
}
function sauceRaw(s,c,w,f=p=>p){
  for(const[q,col,dy]of[[w+7,'#3a101828',4],[w+3,dk(c,.42),2.6],[w,mix(c,dk(c,.3),.35),.6],[w*.78,c,-w*.07],[w*.42,lt(c,.4),-w*.17],[w*.15,'#ffffffdd',-w*.25]]){g.lineWidth=q;g.strokeStyle=col;g.lineCap=g.lineJoin='round';
    for(const l of s){if(!l.length)continue;g.beginPath();const P0=l.map(f);g.moveTo(P0[0][0],P0[0][1]+dy);if(l.length===1)g.lineTo(P0[0][0]+.1,P0[0][1]+dy);
      for(let i=1;i<l.length-1;i++)g.quadraticCurveTo(P0[i][0],P0[i][1]+dy,(P0[i][0]+P0[i+1][0])/2,(P0[i][1]+P0[i+1][1])/2+dy);if(l.length>1)g.lineTo(P0[l.length-1][0],P0[l.length-1][1]+dy);g.stroke()}}
}
const plate=(r,c=PLATES[eqOf('plates')]||'#f8f3fb')=>{shade(0,r*.1,r*1.12,r*1.08,.28);el(0,0,r,r,rad(-r*.3,-r*.4,r*1.6,'#fff',c,dk(c,.2)));el(0,0,r*.8,r*.8,rad(r*.1,r*.2,r,dk(c,.03),dk(c,.1)));el(0,0,r*.8,r*.8,null,'#ffffffaa',2)};
const bowlT=(r,c)=>{shade(0,r*.1,r*1.12,r*1.08,.28);el(0,0,r,r,rad(-r*.4,-r*.5,r*1.8,lt(c,.55),c,dk(c,.35)));for(let i=0;i<20;i++)at(0,0,1,i*TAU/20,()=>el(r*.94,0,3.4,3.4,'#ffffff66'));el(0,0,r*.88,r*.88,lin(0,-r,0,r,dk(c,.5),lt(c,.2)))};
const crumbs=(n,r,c,q=3)=>{for(let i=0;i<n;i++){const a=H(i+n)*TAU,d=Math.sqrt(H(i*3+1))*r;el(cos(a)*d,sin(a)*d,q*(.5+H(i+2)),q*(.4+H(i+5)*.7),c)}};
const noodles=(r,c,n=9)=>{for(let k=0;k<n;k++){const a=k*2.4,d=k?r*.5:0,x=cos(a)*d,y=sin(a)*d,q=r*.44;for(let i=0;i<4;i++){const w=q-i*q*.23,ph=k+i*.8;for(const[col,lw,dy]of[[dk(c,.32),5.4,1.8],[c,4.2,0],[lt(c,.7),1.3,-1]]){g.strokeStyle=col;g.lineWidth=lw;g.beginPath();g.ellipse(x,y+dy,w,w*.72,k*.7,ph,ph+4.9);g.stroke()}}}};
// one plump drumstick, crisping as it cooks and shining once sauced
function drum(t,sc,f){const c=sc?mix(brown('#f6cfa0',t),sc,.35+.5*f):brown('#f6cfa0',t);
  for(const q of[-4,5])el(43,q,7,6,rad(41,q-2,10,'#fffef6','#f0dcc4'));rr(16,-5,28,11,5,lin(0,-5,0,6,'#fffaf0','#e0c4a4'));
  pa('M24 0C18 -9 8 -25 -12 -25C-34 -25 -40 -10 -38 3C-36 20 -20 27 -6 22C10 18 18 8 24 0Z',dk(c,.4));pa('M24 -2C18 -11 8 -27 -12 -27C-34 -27 -40 -12 -38 1C-36 17 -20 24 -6 19C10 15 18 6 24 -2Z',rad(-16,-14,50,lt(c,.55),c,dk(c,.32)));
  for(let i=0;i<13;i++)el(-30+H(i)*42,-17+H(i+6)*30,2+H(i+2)*2.6,1.6+H(i)*2,i%2?lt(c,.4)+'bb':dk(c,.3)+'88');
  if(sc){wet(-19,-16,11,4.4,-.35,.85);wet(-29,-3,2.8,5,.3,.7);wet(2,-10,4,2,.5,.7)}else wet(-18,-17,8,2.6,-.35,.4)}
const dumpling=(t,k,c0)=>{const c=mix(c0||'#fff4dc','#f3cf98',Math.min(1,t/22));el(0,4,30,25,dk(c,.35));el(0,0,30,25,rad(-8,-10,42,'#fffdf4',c,dk(c,.22)));for(let i=0;i<9;i++)st(`M0 -3Q${cos(i*.7+k)*12} ${sin(i*.7+k)*9} ${cos(i*.7+k+.3)*24} ${sin(i*.7+k+.3)*19}`,dk(c,.28)+'99',2.2);el(0,-3,5,4,dk(c,.12));wet(-11,-11,6,2.4)};
const scoop=(x,y,r,c)=>{ruf(r*1.08,r*.98,11,.04,x,x,y+r*.12);fl(dk(c,.22));el(x,y,r,r,rad(x-r*.35,y-r*.45,r*1.7,'#fffdf6',c,dk(c,.2)));for(let i=0;i<5;i++)el(x+(H(i+x)-.5)*r,y+(H(i+y)-.3)*r*.8,r*.16,r*.07,lt(c,.6)+'aa',0,0,H(i)*2);wet(x-r*.4,y-r*.5,r*.2,r*.1)};
// ---- round foods from above: plate is what holds the food, h is how tall it stands from the side ----
const FORM={drink:{h:60},
 pizza:{h:12,r:116,wall:'#dc9a50'},wingpizza:{h:12,r:116,wall:'#dc9a50'},sundae:{h:74,cup:'#cfeaf4'},pancake:{h:42,r:98,wall:'#e9bd78',pl:1},ramen:{h:66,cup:'#c8432f'},wings:{h:58,cup:'#3f7f9f'},
 cupcake:{h:66,r:104,liner:'#ee8fae'},pasta:{h:58,cup:'#5a9a72'},donut:{h:38,r:104,wall:'#dc9c50',pl:1},cheesecake:{h:44,r:106,wall:'#fbe6ae',pl:1},coffee:{h:92,cup:'#6f97c4',ear:1},pie:{h:40,cup:'#c4ccd6'},
 icepop:{pop:1},dumpling:{h:46,cup:'#d9a05e',wood:1},curry:{h:52,cup:'#5a90b8'},waffle:{h:24,r:104,wall:'#d99a48',pl:1},affogato:{h:72,cup:'#d8a884'},piecake:{h:52,r:110,wall:'#d99c50',pl:1},icecupcake:{h:66,r:104,liner:'#7fc4dc'}};
function pourPool(m,po,r){if(!po||!po.k)return;const c=m.pours[po.k][1],q=r*Math.sqrt(po.f);ruf(q,q,9,.015,T*.8);fl(rad(-q*.3,-q*.4,q*1.6,lt(c,.4),c,dk(c,.2)));wet(-q*.45,-q*.55,q*.2,q*.07,-.6,.5)}
function foodT0(m,t,po,done){
  const id=m.like||m.id,F=FORM[m.id],R=F.r||110,pc=po&&po.k?m.pours[po.k][1]:null,rw=d=>m.like?m.raw:d;
  if(m.like){const k=ON[m.id];t*=k==='freezer'||k==='blender'||k==='brew'?0:k==='hob'?.35:1;if(BOWLS[id]||id==='cookie'){newFood(m,t,po,R,pc);return}}
  if(id==='pizza'||id==='wingpizza'){const c=brown(rw('#f8e0ae'),t),ch=brown('#ffe98c',t*.45);ruf(R,R,13,.012,.4);fl(rad(-30,-40,190,lt(c,.45),c,dk(c,.3)));for(let i=0;i<16;i++)at(0,0,1,i*TAU/16+H(i),()=>el(R*.91,0,6+H(i)*4,9+H(i+3)*5,i%3?lt(c,.35)+'99':dk(c,.3)+'66'));
    ruf(R*.83,R*.83,15,.02);fl(m.col2||(id==='pizza'?'#d8442c':'#e87038'));ruf(R*.79,R*.79,11,.03,1);fl(rad(-20,-30,150,lt(ch,.4),ch,dk(ch,.14)));crumbs(26,R*.7,dk(ch,.2)+'55',5);if(t>5)crumbs(15,R*.7,'#b8642a77',5);crumbs(18,R*.72,'#fffbe0aa',4);return}
  if(id==='pancake'){for(const[y,q]of[[7,1],[0,.98]]){const c=brown(rw('#fbe6b4'),t);el(0,y,R*q,R*q,dk(c,.25));el(0,y-3,R*q,R*q,rad(-26,-34,150,lt(c,.35),c,dk(c,.12)));el(0,y-3,R*q-4,R*q-4,null,'#ffe9b8aa',5)}crumbs(16,R*.8,'#8a4a2033',7);return}
  if(id==='waffle'){const c=brown(rw('#f9e4a8'),t);ruf(R,R,16,.012);fl(rad(-30,-40,170,lt(c,.4),c,dk(c,.2)));g.save();g.beginPath();g.arc(0,0,R*.9,0,TAU);g.clip();for(let a=-4;a<5;a++)for(let b=-4;b<5;b++){const x=a*25,y=b*25;rr(x-10,y-10,20,20,5,dk(c,.36));rr(x-9,y-6,18,16,4,lin(0,y-6,0,y+10,dk(c,.22),lt(c,.05)))}g.restore();return}
  if(id==='donut'){const c=brown(rw('#fbe6b8'),t);el(0,5,R,R,dk(c,.35));el(0,0,R,R,rad(-30,-40,180,lt(c,.4),c,dk(c,.25)));el(0,0,R-5,R-5,null,'#fff0c4aa',5);return}
  if(id==='cheesecake'||id==='piecake'){const p=id==='piecake',cr=p?brown('#f6dca0',t):m.col2||'#b87a44',c=brown(rw('#fff3c8'),t*.45);if(p){for(let i=0;i<26;i++)at(0,0,1,i*TAU/26,()=>el(R*.97,0,13,15,rad(R*.93,-4,20,lt(cr,.5),cr,dk(cr,.3))))}else{ruf(R,R,24,.01);fl(cr);crumbs(60,R*.98,'#8a5228',4)}el(0,0,R*.86,R*.86,rad(-26,-34,150,'#fffbe8',c,dk(c,.12)));el(0,0,R*.84,R*.84,null,'#ffffff88',3);return}
  if(id==='cupcake'||id==='icecupcake'){const cold=id==='icecupcake',c=brown(rw('#fbe8b8'),cold?5:t);ruf(R*.93,R*.93,14,.02);fl(rad(-26,-34,150,lt(c,.4),c,dk(c,.22)));crumbs(22,R*.8,dk(c,.2)+'55',5);
    if(cold&&pc){pourPool(m,po,R*.96);const q=R*.9*Math.sqrt(po.f);for(let i=0;i<14;i++)at(0,0,1,i*.449,()=>el(q*.72,0,q*.17,4,lt(pc,.6)+'99'));if(t>1)crumbs(Math.round(t*2),q*.9,'#ffffffcc',3.4)}return}
  if(id==='ramen'||id==='pasta'){if(id==='ramen')pourPool(m,po,R*.96);noodles(id==='ramen'?74:88,mix(m.like?m.col:'#fff0b8',m.like?dk(m.col,.12):'#f0cf68',Math.min(1,t/14)));if(t>15)crumbs(16,70,'#8a5a3088',6);return}
  if(id==='wings'){[[0,0,.5],[62,0,0],[31,54,1.05],[-31,54,2.1],[-62,0,3.14],[-31,-54,4.2],[31,-54,5.25]].forEach(([x,y,a])=>{shade(x,y+10,36,24,.35);at(x,y,.98,a+.4,()=>drum(t,pc,po?po.f:0))});return}
  if(id==='sundae'||id==='affogato'){if(id==='affogato'){el(0,0,R*.98,R*.98,'#f4e2cc');pourPool(m,po,R*.96);[[-30,-22],[32,-18],[0,32]].forEach(([x,y],i)=>scoop(x,y,40,i===1?'#ffe8c0':'#fff6e2'));if(pc)for(const[x,y]of[[-30,-22],[32,-18],[0,32]])sauceLine([[[x-18,y-8],[x-2,y-15],[x+16,y-6]]],pc,9);return}
    if(pc){const q=R*.96*Math.sqrt(po.f);pourPool(m,po,R*.96);if(t>0||done){const w=Math.min(1,done?1:t/5),sp=done?0:T*3;for(let k=0;k<5;k++)at(0,0,1,k*TAU/5+sp,()=>{g.globalAlpha=w;pa(`M0 0Q${q*.5} ${-q*.42} ${q*.9} ${q*.05}Q${q*.5} ${-q*.12} 0 0Z`,lin(0,-q*.3,0,q*.1,lt(pc,.75),pc));g.globalAlpha=1});el(0,0,q*.15,q*.15,rad(-4,-5,q*.25,'#fff',lt(pc,.4)))}}return}
  if(id==='coffee'){el(0,0,R*.96,R*.96,m.like?rad(-10,-20,150,lt(m.col,.2),m.col2,dk(m.col2,.3)):rad(-10,-20,150,'#8a5636','#5a3020','#3a1c18'));el(0,0,R*.9,R*.9,null,'#c98a50',7);crumbs(20,R*.85,'#d8a06488',3);return}
  if(id==='pie'){const c=brown(rw('#fae6b4'),t);el(0,0,R*.97,R*.97,dk(c,.12));pourPool(m,po,R*.86);if(pc)for(let i=0;i<Math.round(24*po.f);i++){const a=i*2.4,d=Math.sqrt(i/24)*R*.72;at(cos(a)*d,sin(a)*d,1,a,()=>po.k==='apple'?lump(0,0,15,10,'#f0c068',i):m.like?lump(0,0,12,9,lt(pc,.2),i):berry(0,0,11,pc))}for(let i=0;i<28;i++)at(0,0,1,i*TAU/28,()=>el(R*.96,0,12,14,rad(R*.92,-4,19,lt(c,.5),c,dk(c,.3))));return}
  if(id==='dumpling'){el(0,0,R*.98,R*.98,'#f3dca8');for(let i=-5;i<6;i++)rr(-R*.9*Math.sqrt(1-(i/6)**2),i*18-7,R*1.8*Math.sqrt(1-(i/6)**2),13,5,lin(0,i*18-7,0,i*18+6,'#ffeec4','#dfb878'));[[0,0],[56,-26],[38,48],[-38,48],[-56,-26],[0,-62]].forEach(([x,y],i)=>{shade(x,y+8,33,24,.3);at(x,y,1.02,0,()=>dumpling(t,i,m.like&&m.raw))});return}
  if(id==='curry'){el(0,0,R*.97,R*.97,'#fff6e6');pourPool(m,po,R*.96);const w=mix('#fffaf0','#f8ecd0',Math.min(1,t/16));shade(-34,8,66,74,.3);ruf(58,72,10,.03,0,-38,0);fl(rad(-52,-26,110,'#fff',w,dk(w,.14)));for(let i=0;i<70;i++){const a=H(i)*TAU,d=Math.sqrt(H(i+11))*.92;el(-38+cos(a)*52*d,sin(a)*66*d,5,2.4,i%3?'#ffffff':dk(w,.08),0,0,H(i+3)*3)}return}
}
function popT(m,t,po){const pc=po&&po.k?m.pours[po.k][1]:null;shade(0,112,60,12,.3);rr(-10,58,20,60,9,lin(-10,0,10,0,'#f8dca8','#d9a868'));pa('M-52 -44C-52 -108 52 -108 52 -44V58Q52 70 40 70H-40Q-52 70 -52 58Z','#e8f6fbdd');
  g.save();g.beginPath();g.moveTo(-49,-44);g.bezierCurveTo(-49,-103,49,-103,49,-44);g.lineTo(49,56);g.quadraticCurveTo(49,67,38,67);g.lineTo(-38,67);g.quadraticCurveTo(-49,67,-49,56);g.closePath();g.clip();
  if(pc){const y=68-160*po.f;g.fillStyle=lin(-50,0,50,0,lt(pc,.45),pc,dk(pc,.18));g.fillRect(-52,y,104,170);if(t<1)el(0,y,52,5,lt(pc,.5));for(const x of[-22,8])rr(x,-70,15,122,7.5,dk(pc,.12)+'88');if(t>0){g.globalAlpha=Math.min(.75,t/14);crumbs(46,86,'#ffffff',3.6);g.globalAlpha=1}}g.restore();rr(-38,-68,11,96,5.5,'#ffffff99');rr(-38,36,11,11,5.5,'#ffffff88')}
const holder=m=>{const F=FORM[m.id];if(F.liner){shade(0,12,132,126,.28);ruf(121,121,30,.03);fl(rad(-30,-40,180,lt(F.liner,.6),F.liner,dk(F.liner,.25)));for(let i=0;i<30;i++)at(0,0,1,i*TAU/30,()=>st('M98 0H119',dk(F.liner,.3)+'77',2.4))}else if(F.cup){if(F.ear)at(112,30,1,.3,()=>el(14,0,26,20,null,F.cup,13));bowlT(125,F.cup);if(F.wood)for(let i=0;i<24;i++)at(0,0,1,i*TAU/24,()=>st('M112 0H123','#a86c3488',2))}else if(F.pl)plate(125);else{shade(0,10,132,126,.3);el(0,0,124,124,rad(-30,-40,190,'#f3c890','#d9985a','#b87440'));el(0,0,121,121,null,'#ffe2b455',4)}};
const drizzleW=m=>{const k=m.like||m.id;return k==='cupcake'?25:k==='donut'?22:k==='coffee'?17:12};
// everything on top of the food, in the order the chef added it
function extras(m,D,by,cutR){m.steps.forEach((s,i)=>{const d=D[i];if(!d)return;
  if(s==='pour'&&!m.liquid&&d.k){sauceLine(d.s,m.pours[d.k][1],drizzleW(m));if((m.like||m.id)==='donut'){el(0,0,25,25,rad(4,6,30,'#e0ccd8','#f8f0f8'));el(0,0,25,25,null,'#a8683477',4)}}
  if(s==='scatter')d.p.forEach((p,j)=>{const q=falling(d,j),a=((p.x*7+p.y*3)%60)/45;q<1?(shade(p.x,p.y+6,20*q,14*q,.3),top0(m.tops[p.k][2],p.x,p.y-(1-q*q)*85,.5+(1-q)*.22,a+(1-q)*1.5)):top0(m.tops[p.k][2],p.x,p.y,.5,a)});
  if(s==='cut')d.a.forEach(a=>{const c=cos(a)*cutR,q=sin(a)*cutR;st(`M${-c} ${-q+1.5}L${c} ${q+1.5}`,'#7a3a2a55',6);st(`M${-c} ${-q}L${c} ${q}`,'#fff3dc',3)})})}
const sized=(l,x)=>l.map(p=>p*x);
// ---- stacked foods ----
const KIND={burger:'bun',crispy:'bun',tostada:'shell',sushitostada:'shell',hotdog:'dog',noridog:'dog',sushi:'rice',toastie:'toast',pastatoastie:'toast',bao:'bao',ramenburger:'noodle',chickpan:'cake',donutsand:'donut'};
const MID={burger:'patty',crispy:'chicken',hotdog:'saus',noridog:'saus',bao:'pork',ramenburger:'patty',chickpan:'chicken',donutsand:'ice',pastatoastie:'pasta'};
const COOKS={burger:'patty',crispy:'chicken',chickpan:'chicken',hotdog:'saus',noridog:'saus',tostada:'shell',sushitostada:'shell',sushi:'rice',bao:'bao',ramenburger:'noodle',donutsand:'donut'};
function slabT(k,t,lid){
  if(k==='bun'){const c='#eda650';el(0,5,96,96,dk(c,.35));el(0,0,96,96,lid?rad(-28,-40,170,'#ffeabc','#f6b865','#cf7f3c'):rad(-20,-30,150,'#fff2cc','#ffdc9a','#eab060'));if(lid){at(0,16,1.35,0,seeds);at(6,58,1.35,3.1,seeds);wet(-34,-52,26,8,-.5,.6)}}
  if(k==='shell'){const c=brown('#fbe6ac',t);ruf(98,98,11,.02,0,0,5);fl(dk(c,.3));ruf(98,98,11,.02);fl(rad(-24,-34,170,lt(c,.45),c,dk(c,.2)));for(let i=0;i<14;i++){const a=H(i)*TAU,d=Math.sqrt(H(i+2))*82;el(cos(a)*d,sin(a)*d,7+H(i)*7,6+H(i+1)*5,i%2?lt(c,.4)+'aa':dk(c,.24)+'66')}}
  if(k==='dog'){rr(-122,-52,244,110,52,'#a8602c');rr(-122,-58,244,110,52,lin(0,-58,0,52,'#ffe0a4','#f0b060','#cf8440'));rr(-106,-26,212,52,26,'#fff0cc')}
  if(k==='rice'){rr(-92,-58,184,124,26,'#d8c8b8');rr(-92,-64,184,124,26,lin(0,-64,0,60,'#fff','#fff8ec','#efe0cc'));for(let i=0;i<90;i++)el(-84+H(i)*168,-57+H(i+7)*110,5.6,2.6,i%3?'#ffffff':'#e8d8c4',0,0,H(i+3)*3);if(t>12){g.globalAlpha=Math.min(.5,(t-12)/12);rr(-92,-64,184,124,26,'#c98a4a');g.globalAlpha=1}}
  if(k==='toast'){const c=brown('#fbe6b4',t);rr(-86,-80,172,168,34,dk(c,.45));rr(-86,-86,172,168,34,brown('#d99a50',t*.6));rr(-76,-76,152,148,27,rad(-20,-30,150,lt(c,.3),c,dk(c,.16)));crumbs(26,66,dk(c,.22)+'66',4)}
  if(k==='bao'){el(0,6,94,94,'#d8c4b0');el(0,0,94,94,rad(-26,-38,170,'#fff','#fff8ec','#e8d4bc'));for(let i=0;i<9;i++)st(`M0 -6Q${cos(i*.7)*34} ${sin(i*.7)*34} ${cos(i*.7+.4)*62} ${sin(i*.7+.4)*62}`,'#d8bea488',3.4);el(0,-6,9,8,'#e8d4bc');if(t>14)crumbs(20,80,'#c99a6a66',8);wet(-36,-48,22,7,-.5,.9)}
  if(k==='noodle'){const c=brown('#fff0b0',t*.8);el(0,6,94,94,dk(c,.45));el(0,0,94,94,dk(c,.12));noodles(82,c,10);wet(-36,-50,18,4,-.5,.5)}
  if(k==='cake'){const c='#dc9c50';el(0,6,96,96,'#fbe4b0');el(0,0,96,96,rad(-26,-34,150,'#f6cc88',c,'#b87434'));el(0,0,92,92,null,'#ffe9b8aa',5)}
  if(k==='donut'){const c=brown('#fbe6b8',t);el(0,6,94,94,dk(c,.4));el(0,0,94,94,rad(-28,-38,170,lt(c,.45),c,dk(c,.25)));el(0,0,89,89,null,'#fff0c4aa',5);if(!lid||t)el(0,0,22,22,'#5a304433')}
  if(k==='patty'){const c=meat('#e08a7c',t);ruf(92,92,17,.018,.3,0,7);fl(dk(c,.5));ruf(92,92,17,.018,.3);fl(rad(-26,-34,160,lt(c,.4),c,dk(c,.3)));crumbs(46,82,dk(c,.3)+'77',6);crumbs(30,80,lt(c,.4)+'77',4);if(t>3){g.globalAlpha=Math.min(1,(t-3)/5);for(const x of[-46,-16,14,44])st(`M${x-14} ${-Math.sqrt(6400-x*x)*.86}L${x+14} ${Math.sqrt(6400-x*x)*.86}`,'#3a1a16aa',8);g.globalAlpha=1}wet(-34,-46,17,5,-.5,.6)}
  if(k==='chicken'){const c=brown('#fae4b0',t);ruf(94,78,12,.06,.6,2,8);fl(dk(c,.5));ruf(94,78,12,.06,.6);fl(rad(-26,-32,160,lt(c,.45),c,dk(c,.3)));for(let i=0;i<34;i++){const a=H(i)*TAU,d=Math.sqrt(H(i+9))*.86;lump(cos(a)*88*d,sin(a)*70*d,8+H(i)*6,6+H(i+3)*5,i%3?lt(c,.12):dk(c,.1),i)}}
  if(k==='saus'){const c=meat('#f08f80',t*.75);rr(-112,-15,224,42,20,dk(c,.45));rr(-112,-21,224,42,20,lin(0,-21,0,21,lt(c,.5),c,dk(c,.3)));if(t>2)for(let i=0;i<6;i++)st(`M${-82+i*32} -14l12 27`,dk(c,.55)+'bb',5);rr(-84,-15,110,6,3,'#ffffff77')}
  if(k==='pork'){for(const[x,y]of[[-34,-22],[34,-16],[0,30]])at(x,y,1,H(x)*.6,()=>{rr(-42,-20,84,48,14,'#6a2a1c');rr(-42,-25,84,48,14,lin(0,-25,0,23,'#d98458','#a8502f'));rr(-36,-8,72,8,4,'#ffd9b088');wet(-14,-17,16,3,0,.7)})}
  if(k==='ice'){scoop(-30,-20,48,'#ffe9c4');scoop(34,-14,46,'#ffc9d6');scoop(0,34,46,'#fff4e0')}
  if(k==='pasta')noodles(76,'#ffc060',9);
}
function side0(k,t,y,lid){ // y is where it sits; returns the new top
  if(k==='bun'){if(lid){pa(`M-72 ${y+4}C-78 ${y-44} -42 ${y-56} 0 ${y-56}C42 ${y-56} 78 ${y-44} 72 ${y+4}C68 ${y+12} -68 ${y+12} -72 ${y+4}Z`,rad(-24,y-44,115,'#ffeabc','#f8b765','#d18040'));at(0,y-26,.86,0,seeds);wet(-32,y-40,20,6,-.35,.7);return y-56}rr(-71,y-26,142,28,[9,9,21,21],lin(0,y-26,0,y+2,'#ffe0a4','#f3ad5c','#cf7c42'));el(-20,y-20,36,3,'#fff2cc88');return y-26}
  if(k==='shell'){const c=brown('#fbe6ac',t);pa(`M-88 ${y-13}Q-44 ${y-3} 0 ${y-10}T88 ${y-13}Q90 ${y-5} 80 ${y-3}Q0 ${y+7} -80 ${y-3}Q-90 ${y-5} -88 ${y-13}Z`,lin(0,y-13,0,y+3,lt(c,.4),c,dk(c,.3)));return y-11}
  if(k==='dog'){rr(-104,y-38,208,40,20,lin(0,y-38,0,y,'#fff0c8','#eab068'));return y-24}
  if(k==='rice'){rr(-74,y-34,148,36,12,lin(0,y-34,0,y+2,'#fff','#fff6e8','#e4d2bc'));for(let i=0;i<40;i++)el(-68+H(i)*136,y-29+H(i+7)*26,4.6,2.2,i%3?'#fff':'#e4d2bc',0,0,H(i+3)*3);return y-34}
  if(k==='toast'){const c=brown('#fbe6b4',t);rr(-72,y-24,144,25,8,brown('#d99a50',t*.6));rr(-68,y-24,136,lid?9:7,4,lt(c,.15));rr(-68,y-9,136,8,4,c+'');wet(-24,y-20,30,1.6,0,.5);return y-24}
  if(k==='bao'){if(lid){pa(`M-72 ${y+4}C-80 ${y-40} -42 ${y-54} 0 ${y-54}C42 ${y-54} 80 ${y-40} 72 ${y+4}Q0 ${y+13} -72 ${y+4}Z`,rad(-24,y-42,115,'#fff','#fff6e8','#e2cbb2'));for(const x of[-26,0,26])st(`M${x*.3} ${y-50}Q${x} ${y-40} ${x*1.5} ${y-22}`,'#d8bea499',3);wet(-34,y-38,16,5,-.4,.9);return y-54}rr(-72,y-26,144,28,14,lin(0,y-26,0,y+2,'#fff','#f8ead8','#dcc4aa'));return y-26}
  if(k==='noodle'){const c=brown('#fff0b0',t*.8);rr(-72,y-27,144,29,13,dk(c,.35));for(let i=0;i<4;i++){const Y=y-22+i*6.4,p=`M-66 ${Y}`+Array.from({length:11},(_,q)=>`q6 ${(q+i)%2?-6:6} 12 0`).join('');st(p,dk(c,.35),6);st(p,c,4.6);st(p,lt(c,.6),1.3)}return y-27}
  if(k==='cake'){rr(-76,y-24,152,25,12,'#fbe2ac');rr(-76,y-25,152,10,5,'#cf8c44');rr(-74,y-5,148,7,3.5,'#cf8c44');wet(-26,y-21,30,1.6,0,.5);return y-24}
  if(k==='donut'){const c=brown('#fbe6b8',t);rr(-74,y-34,148,36,18,lin(0,y-34,0,y+2,lt(c,.45),c,dk(c,.3)));rr(-73,y-19,146,6,3,'#fff0c4');if(lid)wet(-34,y-29,20,3,0,.7);return y-34}
  if(k==='patty'){const c=meat('#e08a7c',t);rr(-74,y-26,148,29,14,lin(0,y-26,0,y+3,lt(c,.3),c,dk(c,.4)));for(let i=0;i<16;i++)el(-64+i*8.4,y-17+H(i)*13,4,2.6,i%2?lt(c,.4)+'88':dk(c,.4)+'77');wet(-28,y-21,26,2.4,0,.5);return y-25}
  if(k==='chicken'){const c=brown('#fae4b0',t);rr(-78,y-27,156,31,15,dk(c,.3));for(let i=0;i<26;i++)lump(-72+(i%13)*12,y-20+Math.floor(i/13)*13+H(i)*4,10,8,i%3?c:lt(c,.2),i);return y-27}
  if(k==='saus'){const c=meat('#f08f80',t*.75);rr(-116,y-22,232,36,18,lin(0,y-22,0,y+14,lt(c,.5),c,dk(c,.35)));for(let i=0;i<7;i++)st(`M${-88+i*28} ${y-17}l7 13`,dk(c,.5)+'99',4);wet(-60,y-16,36,2.6,0,.6);return y-20}
  if(k==='pork'){for(let i=0;i<3;i++){rr(-68+i*44,y-24,50,27,10,lin(0,y-24,0,y+3,'#d98458','#a8502f','#7a3220'));rr(-64+i*44,y-14,42,5,2.5,'#ffd9b0aa')}return y-23}
  if(k==='ice'){g.save();g.beginPath();g.rect(-90,y-38,180,44);g.clip();[[-44,'#ffe9c4'],[2,'#ffc9d6'],[46,'#fff4e0']].forEach(([x,c])=>scoop(x,y-6,32,c));g.restore();return y-34}
  if(k==='pasta'){for(let i=0;i<4;i++){const p=`M-64 ${y-20+i*6}`+Array.from({length:10},(_,q)=>`q6.5 ${(q+i)%2?-8:8} 13 0`).join('');st(p,'#a8501f',6);st(p,'#ffbe58',4.4)}for(let i=0;i<4;i++)drip(-50+i*32,y-6,14+H(i)*10,5,'#e8583a','#c8382a');return y-24}
  return y;
}
const LAY={cheese:['sheet','#ffe98a','#ffb02e'],queso:['sheet','#fffef4','#f5dfb0'],lettuce:['frill','#f0ffc0','#8fd658','#459a44'],spinach:['frill','#9ed97a','#4f9f4c','#2c6e3a'],shiso:['frill','#d8f0a0','#78b86a','#8a4f86'],basil:['frill','#a6e87e','#5bbd55','#358c48'],slaw:['shred','#f4f7c8','#c08fd4','#a9d878','#ff9f5a'],kraut:['shred','#fff8cf','#efe2a0','#e0cc80','#fffdf0'],crisp:['shred','#f0b860','#d08a3a','#a8622a','#ffd890'],
 tomato:['disc','#e23a38','#ff9f86','#ffe9ae'],cucumber:['disc','#4f8f3c','#e4f5ba','#fbffe8'],pickle:['disc','#5f8a2c','#cfe07a','#fbf6c8'],radish:['disc','#e8568a','#fff4f6','#ffc6d8'],onion:['disc','#b878c8','#fbeefd','#d8a8e4'],banana:['disc','#e8c860','#fff3bc','#a87a4a'],strawberry:['disc','#e23a4a','#ffb4ac','#ffe08a'],egg:['disc','#f0e0d4','#ffffff','#ffb030'],avocado:['disc','#5f9440','#e4f09a','#c0d868'],meatball:['ball','#94553a'],
 salmon:['plank','#ff9068','#ffe6d2'],tamago:['plank','#ffd450','#f0a030'],ham:['fold','#f3a0a6'],nori:['thin','#24573f'],beans:['goo','#a0583e','#54261c'],salsa:['goo','#f05a3c','#a8281e'],relish:['goo','#b4d85c','#5f8a2c'],honey:['goo','#ffc64a','#d97a18'],butter:['pat'],scallion:['bits','#5dba55','#ecffc8'],nuts:['bits','#c98a4c','#f8cf98'],sprinkle:['bits',''],chili:['bits','#e82f36','#ffb08a']};
function layer(k,x,y){const L=LAY[k]||['plank','#ccc','#fff'],[ty,a,b,c]=L;at(x,y,1,0,()=>{
  if(ty==='sheet'){rr(-70,-8,140,14,7,lin(0,-8,0,7,a,b));[[-56,16,6],[-26,9,5],[4,20,7],[34,11,5.5],[57,15,6]].forEach(q=>drip(q[0],1,q[1],q[2],mix(a,b,.55),b));wet(-22,-4,34,2,0,.8)}
  if(ty==='frill'){const row=(w,yy,n,h,c0,c1,ph)=>{const W=w*2/n;g.beginPath();g.moveTo(-w,yy-7);for(let i=0;i<n;i++){const X=-w+i*W,d=h*(.75+H(i+ph*9)*.5)+sin(T*1.7+i+ph)*1;g.bezierCurveTo(X-W*.25,yy+d,X+W*.95,yy+d*1.25,X+W*.82,yy+1);g.quadraticCurveTo(X+W*.9,yy-3,X+W,yy-1)}g.lineTo(w,yy-7);g.quadraticCurveTo(0,yy-15,-w,yy-7);g.closePath();g.fillStyle=lin(0,yy-12,0,yy+h,c0,c1);g.fill()};row(74,1,8,12,b,c,2);row(72,-1,7,9,mix(a,b,.5),b,1);row(68,-4,6,6,a,mix(a,b,.6),0);for(let i=0;i<4;i++)wet(-44+i*30,-1+H(i)*4,2.2,2.6,0,.85)}
  if(ty==='disc'){for(let i=0;i<4;i++){const X=-46+i*31,r=(i%2?-.05:.05);at(X,i%2?0:-1.5,1,r,()=>{rr(-23,-8,46,15,7.5,lin(0,-8,0,7,lt(a,.25),a,dk(a,.2)));rr(-20,-7,40,8,4,lin(0,-7,0,1,lt(b,.4),b));if(k==='egg')el(0,-4,9,4.5,rad(-2,-6,11,'#ffe07a',c));else for(const q of[-9,0,9])el(q,-3,2.6,1.6,c);wet(-8,-5.5,7,1.1,0,.7)})}}
  if(ty==='shred'){rr(-62,-5,124,10,5,dk(L[2],.25));for(let i=0;i<34;i++){const X=-64+i*3.9,q=L[1+i%4];st(`M${X-8} ${3-H(i)*7}Q${X} ${-12+H(i+2)*13} ${X+9} ${-3+H(i+5)*12}`,dk(q,.25),4.6);st(`M${X-8} ${2-H(i)*7}Q${X} ${-13+H(i+2)*13} ${X+9} ${-4+H(i+5)*12}`,q,3.4)}}
  if(ty==='ball')for(let i=0;i<4;i++)lump(-48+i*32,-3,18,13,a,i);
  if(ty==='plank'){rr(-68,-8,136,16,7,lin(0,-8,0,8,lt(a,.45),a,dk(a,.25)));for(let i=0;i<9;i++)k==='salmon'?st(`M${-58+i*14} 6q3 -7 9 -12`,b,2.6):0;if(k==='tamago')for(const q of[-2,3])st(`M-64 ${q}H64`,b+'aa',2);wet(-24,-5,30,1.8,0,.7)}
  if(ty==='fold')for(let i=0;i<3;i++){const Y=5-i*5.5,p=`M-68 ${Y}`+Array.from({length:8},(_,q)=>`q8.5 ${(q+i)%2?-7:7} 17 0`).join('');st(p,dk(a,.3),7);st(p,i%2?lt(a,.35):a,5.4)}
  if(ty==='thin'){rr(-74,-4,148,9,3,lin(0,-4,0,5,lt(a,.3),a,dk(a,.3)));for(let i=0;i<14;i++)el(-66+i*10,H(i)*4-1,3,1,'#8fc8a4aa')}
  if(ty==='goo'){rr(-64,-8,128,15,7.5,lin(0,-8,0,8,a,b));for(let i=0;i<4;i++)drip(-48+i*32,2,9+H(i+k.length)*9,5,mix(a,b,.4),b);for(let i=0;i<12;i++)lump(-56+i*10,-5+H(i)*7,k==='beans'?8:5,k==='beans'?5:4,k==='honey'?'#ffb52e':k==='salsa'?['#ff6a4a','#fff0e4','#6cb84c'][i%3]:i%2?a:lt(a,.25),i);wet(-26,-6,20,2,0,.7)}
  if(ty==='pat')for(const X of[-26,20]){pa(`M${X-24} -6L${X-14} -14H${X+26}L${X+18} -6Z`,'#fff6b8');rr(X-24,-6,43,12,3,lin(0,-6,0,6,'#ffe07a','#ffc238'));pa(`M${X+18} -6L${X+26} -14V-3L${X+19} 6Z`,'#eeb034')}
  if(ty==='bits')for(let i=0;i<20;i++){const X=-62+i*6.5,Y=-6+H(i)*11;if(k==='sprinkle')rod(X,Y,13,6,H(i+2)*3,['#ff7f9e','#5fd0c0','#ffd04e','#a98cf0'][i%4]);else if(k==='nuts')lump(X,Y,7,5,i%2?a:'#e0a868',i);else{el(X,Y+1.4,8,5,dk(a,.3));el(X,Y,8,5,a);el(X,Y,4.6,2.8,b)}}
 })}
const flatTop=k=>['cheese','queso','lettuce','nori','egg','spinach','shiso','ham','salsa','beans','honey','slaw','kraut','crisp','relish'].includes(k);
function layerT(k,x){if(flatTop(k)){shade(x,8,92,84,.25);ing(k,x,0,[2.05,2.2],k.length*.2)}else[[-36,-30],[34,-34],[-32,34],[36,32]].forEach(([a,b],i)=>top0(k,x+a,b,.92,i*1.3))}
// ---- a whole dish: r is its radius, mode is 'top' or 'side' ----
function readDish(c){const m=MENUS[c.order.menu],D=c.dish.d,by=s=>{const i=m.steps.indexOf(s);return i>=0&&D[i]?D[i]:null},ck=by('cook'),step=c.dish.step;
  return{m,D,by,ck,po:by('pour'),stk:by('stack'),t:ck?(m.flip?Math.max(ck.t[ck.on?1-ck.side:0],ck.on&&ck.side===0?0:ck.t[0]):ck.t[0]):0,done:step>m.steps.indexOf('cook'),closed:step>m.steps.indexOf('stack')}}
const naturalView=c=>{const m=MENUS[c.order.menu],s=curStep(c);return m.drink?(s==='scatter'||opaque(m)&&s?'top':'side'):m.base&&(s==='stack'||!s)?'side':'top'};
function dishRaw(c,x,y,r,mode){const q=readDish(c),k=r/125;mode=mode||naturalView(c);at(x,y,k,0,()=>q.m.drink?drinkDish(c,q,mode):q.stk||q.m.base?stackDish(c,q,mode):flatDish(c,q,mode))}
function flatDish(c,q,mode){const{m,D,by,po,t}=q,F=FORM[m.id];
  if(F.pop){at(0,0,mode==='side'?[.42,1]:1,0,()=>{popT(m,t,po);extras(m,D,by,90)});return}
  if(mode==='top'){if(!BARE)holder(m);foodT(m,t,po,q.done);extras(m,D,by,(F.r||100)+2);return}
  const h=F.h,f=.4,R=F.r||110;
  shade(0,h*.5+34,128,30,.4);
  if(F.cup||F.liner){const c0=F.cup||F.liner,b=F.liner?.78:F.ear?.72:F.wood?1:.55,Y=-h*.35;if(F.ear)el(124,Y+h*.55,26,28,null,dk(c0,.1),13);
    pa(`M-125 ${Y}C-125 ${Y+h*.7} ${-125*b-10} ${Y+h+30} ${-125*b} ${Y+h+34}Q0 ${Y+h+62} ${125*b} ${Y+h+34}C${125*b+10} ${Y+h+30} 125 ${Y+h*.7} 125 ${Y}Z`,lin(-125,0,125,0,dk(c0,.08),lt(c0,.45),c0,dk(c0,.3)));
    if(F.liner)for(let i=-7;i<8;i++)st(`M${i*16.5} ${Y+20}L${i*13} ${Y+h+42}`,dk(c0,.25)+'88',3.4);else if(F.wood)for(let i=0;i<3;i++)st(`M-122 ${Y+22+i*19}Q0 ${Y+72+i*19} 122 ${Y+22+i*19}`,'#8a522888',3);else{st(`M-116 ${Y+34}Q0 ${Y+92} 116 ${Y+34}`,'#ffffff77',6)}
    wet(-88,Y+h*.55,7,h*.22,.25,.5);at(0,Y,[1,f],0,()=>{holder(m);foodT(m,t,po,q.done);extras(m,D,by,100)});return}
  const Y=-h*.3;at(0,Y+h,[1,f],0,()=>holder(m));const mk=m.like||m.id,cool=['freezer','blender','brew'].includes(ON[m.id]),w=cool?F.wall:mk==='cheesecake'?brown(F.wall,t*.45):brown(mix(F.wall,'#fff0c8',.55),t);
  pa(`M${-R} ${Y}V${Y+h}A${R} ${R*f} 0 0 0 ${R} ${Y+h}V${Y}Z`,lin(-R,0,R,0,dk(w,.1),lt(w,.35),w,dk(w,.3)));
  if(mk==='cheesecake')pa(`M${-R} ${Y+h-13}V${Y+h}A${R} ${R*f} 0 0 0 ${R} ${Y+h}V${Y+h-13}A${R} ${R*f} 0 0 1 ${-R} ${Y+h-13}Z`,m.col2||'#a8683a');
  if(mk==='pancake')for(const q of[14,28])st(`M${-R+2} ${Y+q}A${R} ${R*f} 0 0 0 ${R-2} ${Y+q}`,'#a8622a99',4);if(mk==='donut')st(`M${-R+2} ${Y+20}A${R} ${R*f} 0 0 0 ${R-2} ${Y+20}`,'#fff0c4',5);
  at(0,Y,[1,f],0,()=>{foodT(m,t,po,q.done);extras(m,D,by,R)});
  if(po&&po.k&&!m.liquid){const c=m.pours[po.k][1];po.s.flat().filter((p,i)=>i%6===0&&p[1]>R*.62).slice(0,7).forEach(p=>{const X=p[0],e=Math.sqrt(Math.max(0,R*R-X*X))*f;if(Math.abs(X)<R*.95)drip(X,Y+e-3,h*.45+8,4.6,lt(c,.2),c)})}
}
const saucedInside=m=>m.steps.includes('pour')&&['bun','noodle'].includes(KIND[m.id]);
function stackDish(c,q,mode){const{m,stk,po,t}=q,K=KIND[m.id],M=MID[m.id],kt=m.base.brown||m.base.top==='flat'||['noodle','donut'].includes(K)?t:0,st0=curStep(c);
  if(!stk){ // only the piece being cooked exists so far
    const k=COOKS[m.id];mode==='side'?(shade(0,14,96,14,.3),side(k,t,12,k==='bao')):slabT(k,t,k==='bao');return}
  const inside=saucedInside(m),lid=q.closed&&m.base.top&&(!inside||c.dish.step>m.steps.indexOf('pour')),sc=po&&po.k?m.pours[po.k][1]:null;
  if(mode==='top'){plate(125);at(0,0,.98,0,()=>{slabT(K,kt);if(M)at(0,0,K==='dog'?1:.94,0,()=>slabT(M,t));const L=stk.p.slice(-3);L.forEach(p=>at(0,0,K==='dog'?[1,.42]:.86,0,()=>layerT(m.tops[p.k][2],p.x)));if(lid&&!inside)at(0,0,1,0,()=>slabT(K,kt,true))});if(sc)sauceLine(po.s,sc,12);if(lid&&inside)at(84,-72,.62,.25,()=>{shade(6,16,98,94,.35);slabT(K,kt,true)});return}
  shade(0,74,130,18,.35);el(0,66,122,20,'#d5c6dc');el(0,62,122,20,lin(0,42,0,82,'#fff','#e9deee'));el(0,60,92,12,'#ffffffaa');
  const n=stk.p.length,fit=Math.min(K==='dog'?1.34:1.3,150/(60+n*14+(lid?50:0)));
  at(0,62,[clamp(fit,.86,K==='dog'?1.03:1.14),fit],0,()=>{let y=side(K,kt,0);if(M)y=side(M,t,y+3);stk.p.forEach((p,j)=>{const u=falling(stk,j);layer(m.tops[p.k][2],p.x,y-4-(1-u*u)*120);y-=14});
    if(K==='dog')rr(-108,-18,216,24,12,lin(0,-18,0,6,'#ffd890','#e8a452','#c87c3a'));
    if(sc&&inside){sauceLine(po.s,sc,7,([a,b])=>[a*.6,y-1+b*.07],'in'+Math.round(y));po.s.flat().filter((p,i)=>i%9===0&&p[1]>20).slice(0,6).forEach(p=>drip(p[0]*.62,y+3,16,4.4,lt(sc,.2),sc));y-=5}
    let D0=0;if(lid){const y0=y;y=side(K,kt,y+4,true);D0=K==='bun'||K==='bao'?34:0}
    if(sc&&!inside)sauceLine(po.s,sc,7,([a,b])=>[a*(K==='dog'?.92:.6),y+3+D0*Math.min(1,(a*a+b*b)/12500)+b*(D0?.13:.07)],'on'+Math.round(y));if(sc&&!inside&&!D0)po.s.flat().filter((p,i)=>i%9===0&&p[1]>25).slice(0,5).forEach(p=>drip(p[0]*.6,y+4,18,4,lt(sc,.2),sc))});
}
// ---- a perfect example of every dish, used for pictures in the menus ----
const samples={};
function sample(m){if(samples[m.id])return samples[m.id];const mi=MENUS.indexOf(m),d=[],sp=[];m.steps.forEach(s=>{const ks=m.tops?Object.keys(m.tops).filter(k=>!m.tops[k][3]):[],PK=Object.keys(m.pours||{}).filter(k=>!m.pours[k][2]);
  if(s==='cook'){sp.push({lv:1});d.push({on:false,slot:0,side:1,t:[9.5,9.5],care:true})}
  if(s==='pour'){const k=PK[m.id==='wings'?2:m.id==='curry'||m.like?0:mi%PK.length],z=['pizza','burger','pancake','cheesecake','coffee','waffle','wingpizza','piecake'].includes(m.id)?shapeLines(mi%3?'heart':'swirl'):['cupcake','donut'].includes(m.like||m.id)?[Array.from({length:70},(_,i)=>{const r=(m.like||m.id)==='donut'?48+sin(i*.9)*18:78-i*1.05;return[cos(i*.38)*r,sin(i*.38)*r]})]:[Array.from({length:17},(_,i)=>[-80+i*10,i%2?26:-26])];if(m.like&&!['cupcake','donut'].includes(m.like)&&mi%3)z.splice(0,z.length,...shapeLines(mi%3>1?'heart':'swirl'));sp.push({k,lv:.8});d.push({k,f:.8,s:z})}
  if(s==='ice'){sp.push({n:3});d.push({n:3})}
  if(s==='cut'){sp.push({n:6});d.push({a:[.4,1.45,2.5]})}
  if(s==='stack'){sp.push({seq:ks.slice(0,3)});d.push({p:ks.slice(0,3).map(k=>({k,x:0,y:0}))})}
  if(s==='scatter'){const n=m.drink?Math.min(5,ks.length+1):ks.length*2+1;sp.push({c:{}});d.push({p:Array.from({length:n},(_,i)=>{const a=i*2.399+mi,r=i?34+44*Math.sqrt(i/n):0;return{k:ks[i%ks.length],x:cos(a)*r,y:sin(a)*r}})})}});
  return samples[m.id]={id:-1-mi,order:{menu:mi,sp},dish:{step:m.steps.length,d}}}
const picOf=(m,x,y,r,mode)=>at(x,y,r/125,0,()=>{const big=r>42,key='pic'+m.id+(mode||'')+(big?'L':'');if(!sprites.has(key)&&picKeys.push(key)>150)sprites.delete(picKeys.shift());bake(key,-140,-140,280,280,()=>{const t=T;T=1;dish(sample(m),0,0,125,mode||faceOf(m));T=t},big?1.6:.8)});const picKeys=[];
