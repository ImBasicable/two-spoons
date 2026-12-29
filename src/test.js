// headless check of the rules: node src/test.js [days] [quality 0..1]
const fs=require('fs'),vm=require('vm');const store={},DAYS=+(process.argv[2]||760),SKILL=+(process.argv[3]||1);
const ctx={console,Date,DAYS,SKILL,performance:{now:()=>ctx.clock},clock:0,setInterval(){},localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]},btoa,atob,TextEncoder,TextDecoder,navigator:{}};
vm.createContext(ctx);vm.runInContext(['10-data','11-world','12-days','13-drinks','20-rules','22-life'].map(f=>fs.readFileSync('src/'+f+'.js','utf8')).join('\n')+`
;const A=(t,c,o)=>act('host',{t,c:c&&c.id,...o}),out={},mads={},skips={},prob=[];const HEARTS=shapeLines('heart');const seen={};
const slip=()=>Math.random()>SKILL;
function cookOne(c){const m=MENUS[c.order.menu];A('order',c);A('start',c);let g=0;if(c.mad){mads[c.mad]=(mads[c.mad]||0)+1}
 while(curStep(c)&&g++<9){const st=curStep(c),sp=c.order.sp[c.dish.step],d=cookData(c);if(sp.none){skips[st]=(skips[st]||0)+1;A('next',c);continue}
 if(st==='cook'){A('on',c);if(!d.on)throw Error('no space '+m.id);const e=slip()?2.4:0;d.t[0]=SECS[sp.lv]+e;if(m.flip){A('flip',c);d.t[1]=SECS[sp.lv]}else A('care',c);A('off',c);continue}
 if(st==='pour'){const k=sp.k;if(!openPours(m).includes(k))throw Error('locked sauce '+m.id);if(m.liquid){A('pour',c,{k});if(d.k!==k)throw Error('pour '+m.id);d.f=sp.lv+(slip()?.12:0);A('stop')}else{const L=HEARTS[0];for(let i=0;i<L.length;i+=20)A('paint',c,{k,n:i?0:1,p:L.slice(i,i+20).flat()});A('stop');if(d.k!==k)throw Error('paint '+m.id);if(slip())d.s=[d.s[0].slice(0,14)]}}
 if(st==='ice')for(let i=0;i<sp.n;i++)A('ice',c);
 if(st==='cut'){for(let i=0;i<sp.n/2;i++){const a=i*Math.PI/(sp.n/2)+.05;A('put',c,{x:Math.cos(a)*50,y:Math.sin(a)*50})}}
 const put=(k,x,y)=>{if(!openTops(m).includes(k))throw Error('locked topping '+m.id+k);if(stockOf(m,k)<=0)S.stock[stockKey(m,k)]=cap();A('put',c,{k,x,y})};
 if(st==='stack')sp.seq.forEach(k=>put(slip()?Object.keys(m.tops)[0]:k,0,0));
 if(st==='scatter'){let i=0;for(const k in sp.c)for(let j=0;j<sp.c[k];j++){const r=[0,40,80,104][i===0?0:i<7?1:i<19?2:3],n=i<7?6:i<19?12:18;const a=(i<7?i-1:i<19?i-7:i-19)*Math.PI*2/n;put(k,Math.cos(a)*r,Math.sin(a)*r);i++}}
 A('next',c)}
 const before=S.last&&S.last.id;A('serve',c);return S.last.avg}
newState();let low=100,served=0;const pace=[],t0=Date.now(),dates={};let best=0;
for(let q=0;q<DAYS;q++){
 if(S.phase!=='shop')throw Error('stuck');const d=today();seen[d.weather]=1;if(S.day%3===0)A('card',null,{k:cardsOf()[0]});A('day');const day=S.day;let n=0,busy=0;
 while(S.phase==='play'){if(n++>99)throw Error('too long '+S.total);S.next=0;liveOn(.05);const c=S.cs[S.cs.length-1];c.hide=0;for(let z=0;z<30;z++)liveOn(.1);c.pat=Math.max(c.pat,.5+SKILL*.4);const s=cookOne(c);served++;low=Math.min(low,s);if(SKILL===1&&s<93&&prob.length<6)prob.push([day,MENUS[c.order.menu].id,c.mad,s,JSON.stringify(S.last.rows)])}
 for(const m of MENUS)if(canFuse(m))A('fuse',null,{k:m.id});
 let k;do{k=Object.keys(UPS).filter(k=>UPS[k].cost[lvl(k)]<=S.coins*.8).sort((a,b)=>UPS[a].cost[lvl(a)]-UPS[b].cost[lvl(b)])[0];if(k)A('buy',null,{k})}while(k);
 for(const k in TOWN)if(!S.town[k]&&S.coins>TOWN[k][2]*1.3)A('town',null,{k});if(S.gems>40)for(const m of MENUS)if(S.gems>40&&!S.gild[m.id])A('gild',null,{k:m.id});
 for(const k in HELPERS)if(!own(S.hired,k)&&S.gems>=HELPERS[k][4]+5)A('help',null,{k});if(day%5===0)for(const k in DECOR)if(!S.decor[k]&&(DECOR[k][3]==='c'?S.coins>DECOR[k][2]*3:S.gems>DECOR[k][2]*2))A('decor',null,{k});
 if([1,3,7,14,30,60,120,180,270,365,480,600,730].includes(day))pace.push([day,'guests',S.log.length,'coins/day',S.earned,'xp',S.xp,'recipes',count('recipes'),'fus',count('fusions'),'upg',count('upgrades'),'ch',S.ch,'levels',count('levels'),'friends',count('friends'),'gild',count('gilded'),'town',count('town'),'gems',S.gems,'bank',S.coins].join(' '));
 if(S.ch!==best){best=S.ch;dates[best]=S.day}}
out.pace=pace;out.low=low;out.served=served;out.prob=prob;out.mads=mads;out.skips=skips;out.chapters=JSON.stringify(dates);out.weather=Object.keys(seen).length+'/'+Object.keys(WEATHER).length;out.never=MENUS.filter(m=>!cookedOf(m.id)).map(m=>m.id).join(' ');out.stickers=Object.values(S.stick).reduce((a,b)=>a+b,0)+'/'+STICK.reduce((t,s)=>t+s[2].length,0);out.sou=Object.keys(S.sou).length;out.maxed=Object.keys(UPS).filter(k=>!UPS[k].cost[lvl(k)]).length+'/'+Object.keys(UPS).length;out.n=JSON.stringify(S.n);
const code=saveCode(),was=JSON.stringify(load());out.code=JSON.stringify(readCode(code))===was;out.saveKB=Math.round(was.length/102.4)/10;out.decor=Object.keys(S.decor).length+'/'+Object.keys(DECOR).length;
let rep=0,last='';for(let d=1;d<=1460;d++){const i=dayInfo(d,S.kid),k=[i.weather,i.events,i.fest&&i.fest[1]].join();if(k===last)rep++;last=k}const combo=new Set;for(let d=1;d<=730;d++){const i=dayInfo(d,S.kid);combo.add([i.season,i.weather,i.events,i.fest&&i.fest[1]].join())}out.sameTwice=rep;out.differentDays=combo.size;
A('style',null,{k:'__proto__'});act('guest',{t:'help',k:'constructor'});act('guest',{t:'decor',k:'constructor'});act('guest',{t:'card',k:'x'});
out.old=JSON.stringify(cleanSave({day:9,coins:50,xp:3000,cooked:{pizza:12},fans:{Moss:3},up:{burner:1,bell:1}})).length;out.ms=Date.now()-t0;console.log(JSON.stringify(out,null,1));`,ctx);
