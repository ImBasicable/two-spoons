// headless check of the rules: plays days perfectly, fuses, buys, and reloads old saves
const fs=require('fs'),vm=require('vm');const store=process.argv[2]?{twospoons:process.argv[2]}:{};
const ctx={console,Date,performance:{now:()=>ctx.clock},clock:0,setInterval(){},localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>store[k]=v},btoa,atob,TextEncoder,TextDecoder,navigator:{}};
vm.createContext(ctx);vm.runInContext(['10-data','20-rules'].map(f=>fs.readFileSync('src/'+f+'.js','utf8')).join('\n')+`
;const A=(t,c,o)=>act('host',{t,c:c&&c.id,...o});
function perfect(c){const m=MENUS[c.order.menu];A('order',c);A('start',c);let g=0;while(curStep(c)&&g++<9){const st=curStep(c),sp=c.order.sp[c.dish.step],d=cookData(c);if(sp.none){skips[st]=(skips[st]||0)+1;skipMenus.add(m.id);A('next',c);continue}if(sp.only){skips.only=(skips.only||0)+1;skipMenus.add(m.id)}
 if(st==='cook'){A('on',c);if(!d.on)throw Error('no space');d.t[0]=SECS[sp.lv];if(m.flip){A('flip',c);d.t[1]=SECS[sp.lv]}else A('care',c);A('off',c)}
 else{if(st==='pour'){if(m.liquid){d.k=sp.k;d.f=sp.lv}else shapeLines(choose(Object.keys(SHAPES))).forEach(l=>A('paint',c,{k:sp.k,n:1,p:l.flat()}))}if(st==='cut')for(let i=0;i<sp.n/2;i++)A('put',c,{x:Math.cos(.1+i*Math.PI/(sp.n/2)),y:Math.sin(.1+i*Math.PI/(sp.n/2))});
 const put=(k,x,y)=>{if(stockOf(m,k)<=0){A('refill',c,{k});S.stock[stockKey(m,k)]=cap();delete S.ref[stockKey(m,k)]}A('put',c,{k,x,y})};
 if(st==='stack')sp.seq.forEach(k=>put(k,0,0));if(st==='scatter'){let j=0;const n=Object.values(sp.c).reduce((a,b)=>a+b,0);for(const k in sp.c)for(let q=0;q<sp.c[k];q++,j++)put(k,Math.cos(j/n*6.283)*75,Math.sin(j/n*6.283)*75)}A('next',c)}}
 A('serve',c);return S.last.avg}
const out={},skips={},skipMenus=new Set;
newState();out.old=[S.kname,S.day,S.coins,S.xp,S.up,S.fans.Moss,slots()];dropSlot(1);newState();let low=100,days=0,seen=new Set,fusedAt={};
while(days<60){act('host',{t:'day'});while(S.phase==='play'){spawn();const c=S.cs[0];seen.add(MENUS[c.order.menu].id);low=Math.min(low,perfect(c))}days++;
 for(const m of MENUS)if(canFuse(m)){act('host',{t:'fuse',k:m.id});fusedAt[m.id]=days}
 for(const k in UPS)act('host',{t:'buy',k});for(const k in DECOR)act('host',{t:'decor',k})}
out.run={days,low,menus:seen.size,total:MENUS.length,fusedAt,coins:S.coins,gems:S.gems,up:S.up,decor:Object.keys(S.decor).length+'/'+Object.keys(DECOR).length};
const code=saveCode(),was=JSON.stringify(load());out.code=JSON.stringify(readCode(code))===was;
act('guest',{t:'decor',k:'constructor'});stashShared({...S,names:['Host']});out.shared=sharedSaves().length;{const R=(()=>{let q=5;return()=>(q=(q*16807)%2147483647)/2147483647})(),L=(n,f)=>[Array.from({length:n},(_,i)=>f(i/(n-1)))],wob=(s,a)=>s.map(l=>l.map(([x,y])=>[Math.round(x+(R()-.5)*a),Math.round(y+(R()-.5)*a)])),z={};
 for(const k in SHAPES)z[k]=beauty(shapeLines(k));const H=shapeLines('heart');z.handHeart=beauty(wob(H,4));z.shakyHeart=beauty(wob(H,16));z.cornerHeart=beauty(H.map(l=>l.map(([x,y])=>[x*.4+70,y*.4+60])));z.dot=beauty([[[0,0],[5,2]]]);
 z.circle=beauty(L(60,t=>[Math.cos(t*6.283)*60,Math.sin(t*6.283)*60]));z.flower=beauty(L(200,t=>[Math.cos(t*6.283)*(55+25*Math.cos(t*31.4)),Math.sin(t*6.283)*(55+25*Math.cos(t*31.4))]));z.zigzag=beauty([Array.from({length:17},(_,i)=>[-80+i*10,i%2?26:-26])]);z.wave=beauty(L(60,t=>[-90+180*t,Math.sin(t*18)*22]));z.line=beauty(L(20,t=>[-80+160*t,0]));
 z.hi=beauty([[[-60,-40],[-60,40]],[[-60,0],[-20,0]],[[-20,-40],[-20,40]],[[30,-10],[30,40]],[[30,-35],[31,-30]]].map(l=>{const[a,b]=l;return Array.from({length:9},(_,i)=>[a[0]+(b[0]-a[0])*i/8,a[1]+(b[1]-a[1])*i/8])}));
 let x=0,y=0;const scr=n=>{x=y=0;return[Array.from({length:n},()=>[x=clamp(x+(R()-.5)*60,-90,90),y=clamp(y+(R()-.5)*60,-90,90)])]};z.scribble=[beauty(scr(25)),beauty(scr(60)),beauty(scr(200))];z.sixTurns=beauty(L(700,t=>[Math.cos(t*37.7)*(6+t*84),Math.sin(t*37.7)*(6+t*84)]));z.longSwirl=beauty([Array.from({length:4000},(_,i)=>{const a=i*.06,r=10+i*.02;return[Math.cos(a)*r,Math.sin(a)*r]})]);const t=Date.now();beauty(scr(6000));z.ms=Date.now()-t;out.beauty=z}
act('guest',{t:'fuse',k:'pizza'});out.gear=MENUS.filter(m=>!ON[m.id]).length;out.keys=[...new Set(MENUS.flatMap(m=>Object.values(m.tops||{}).map(t=>t[2])))].sort().join(' ');
out.skips=skips;out.never=MENUS.filter(m=>!skipMenus.has(m.id)).map(m=>m.id);out.wrong=[scoreStep(MENUS[0],'pour',{none:true},{s:[[[0,0]]]}),scoreStep(MENUS[0],'scatter',{none:true},{p:[1,2]}),scoreStep(MENUS[0],'cut',{none:true},{a:[]})];console.log(JSON.stringify(out,null,1));`,ctx);
