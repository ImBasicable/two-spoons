// ---------- menus: normal page elements with drawn pictures ----------
const ov=document.getElementById('ov');let shopKey='',tab='today',stageLook='street',openRecipe=null,popSeen=0,live=[],sureDrop=0,noteText='';
function dom(tag,txt,props){const n=document.createElement(tag);if(txt!=null)n.textContent=txt;const{aria,...p}=props||{};Object.assign(n,p);if(aria)n.setAttribute('aria-label',aria);return n}
const box=(cls,...kids)=>{const n=dom('div',null,{className:cls});n.append(...kids.filter(k=>k!=null&&k!==false));return n};
const say=t=>{noteText=t;const m=document.getElementById('msg');if(m)m.textContent=t};
const msgLine=t=>{const m=dom('div',t||'',{id:'msg'});m.setAttribute('role','status');return m};
function pic(w,h,fn,anim){const c=dom('canvas',null,{width:w*2,height:h*2,className:'pic'});c.style.width=w/16+'em';c.style.aspectRatio=w+'/'+h;const paint=()=>{const old=g;g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w*2,h*2);g.setTransform(2,0,0,2,0,0);g.lineCap=g.lineJoin='round';fn();g=old};paint();if(anim)live.push({c,paint});return c}
function drawLive(){live=live.filter(q=>q.c.isConnected);live.forEach(q=>q.paint())}
const dishPic=(m,s,mode)=>pic(s,s,()=>picOf(m,s/2,s/2,s*.44,mode));
const ingPic=(k,s)=>pic(s,s,()=>ing(k,s/2,s/2,s/100));
const money=(n,cur,s=20)=>{const b=dom('span',null,{className:'money'});b.append(pic(s,s,()=>cur==='s'?spoon(s/2,s/2,s/24):coin(s/2,s/2,s*.42)),dom('b',String(n)));return b};
const button=(t,fn,cls='',p,off)=>{const b=dom('button',null,{type:'button',className:cls,disabled:!!off,onclick:()=>{sfx('tap');fn()}});if(p)b.append(p);if(t!=null)b.append(typeof t==='string'?dom('span',t):t);return b};
const screenOf=(cls,...kids)=>{ov.hidden=false;ov.className=cls;ov.replaceChildren(...kids.filter(Boolean));ov.scrollTop=0};
const field=(l,id,ph,max,v)=>{const L=dom('label',l),i=dom('input',null,{id,placeholder:ph,maxLength:max,value:v||'',autocomplete:'off'});L.append(i);return L};
function readCfg(){try{localStorage.setItem('twospoons-cfg',JSON.stringify(cfg))}catch(e){}}
try{const o=JSON.parse(localStorage.getItem('twospoons-cfg'))||{};for(const k of['me','guest','line'])if(typeof o[k]==='string')cfg[k]=o[k].slice(0,k==='line'?44:12);for(const k of['music','sound'])if(Number.isFinite(o[k]))cfg[k]=clamp(o[k],0,1);cfg.quiet=!!o.quiet}catch(e){}

function title(note){
  S=null;role='solo';shopKey='';frozen=false;stageLook='street';noteText='';toast=null;
  screenOf('title',box('logo',dom('h1','Two Spoons'),dom('p','One little night-market kitchen. Cook alone, or cook together.')),
    box('bigs',button('Play',slotsScreen,'big hot',pic(110,84,()=>{picOf(MENUS[0],34,46,30);picOf(MENUS[1],74,42,34,'side')})),
      button('Join a kitchen',joinScreen,'big',pic(110,84,()=>{critter(34,82,.44,looks(0,{wave:1}));critter(78,82,.44,looks(1,{}))},true)),
      button('How to play',()=>howTo(title),'big',pic(110,84,()=>demo('draw',110,84),true)),
      button('About you',youScreen,'big',pic(110,84,()=>critter(55,84,.5,looks(3,{mood:'yay'})),true))),
    msgLine(note),box('vrow',button('Music and sound',()=>soundScreen(()=>title())),dom('div','Version '+VERSION,{className:'ver'})));
}
function youScreen(){screenOf('dim',box('card slim',dom('h2','About you'),field('Your name','me','Chef',12,cfg.me==='Chef'?'':cfg.me),
  field('Secret guest: the last customer every day','guest','A pet, a friend, them',12,cfg.guest),field('What the secret guest says','line','Best date night ever',44,cfg.line),
  box('row',button('Save',()=>{const v=id=>document.getElementById(id).value.trim();cfg={...cfg,me:v('me')||'Chef',guest:v('guest'),line:v('line')};readCfg();title('Saved.')},'hot'),button('Back',()=>title()))))}
// two sliders; moving the sound one plays a sample
function soundRows(){const row=(name,k)=>{const L=dom('label',name),i=dom('input',null,{type:'range',min:0,max:100,value:cfg.quiet?0:Math.round(cfg[k]*100)});i.oninput=()=>{cfg[k]=i.value/100;cfg.quiet=false;volumes();readCfg()};if(k==='sound')i.onchange=()=>sfx('bell');L.append(i);return L};return box('snd',row('Music','music'),row('Sounds','sound'))}
function soundScreen(back){const n=dom('p','');const show=()=>{n.textContent='Now playing: '+songName()};show();screenOf('dim',box('card slim center',dom('h2','Music and sound'),soundRows(),n,box('row mid',button('Next song',()=>{nextSong();show()}),button('Done',back,'hot')),dom('p','Press M during a day to mute everything.')))}
function joinScreen(){screenOf('dim',box('card slim',dom('h2','Join a kitchen'),pic(320,90,()=>{critter(110,90,.5,looks(0,{wave:1}));critter(210,90,.5,looks(1,{}));heart(160,30,.8,1)},true),dom('p','Type the code your partner sees on their screen.'),
  field('Room code','code','ABCDE',5),box('row',button('Join',join,'hot'),button('Back',()=>{hangUp();title()})),msgLine('')));document.getElementById('code').focus()}
function howTo(back){screenOf('dim',box('card wide',dom('h2','How to play'),box('how',...['order','scatter','stack','draw','pour','cook','flip','cut','refill','serve','fuse'].map((k,i)=>box('tip',pic(200,96,()=>demo(k,200,96),true),dom('b',['Take orders','Add toppings','Stack fillings','Draw sauces','Pour liquids','Watch the heat','Help it cook','Slice it','Refill tubs','Serve','Fuse recipes'][i]),dom('p',HELP[k])))),
  dom('p','Read the ticket! Some customers leave something out, like “No sauce”. Skip that step to keep your score.'),dom('p','The Top and Side buttons change how you look at the food. Keys: 1, 2 and 3 switch rooms, V changes the view, Esc pauses.'),button('Got it',back,'hot')))}

// ---- save slots ----
const when=t=>{if(!t)return'Not dated';const d=new Date(t),n=new Date(),hm=d.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});return d.toDateString()===n.toDateString()?'Saved today at '+hm:'Saved '+d.toLocaleDateString()+' at '+hm};
const recipesIn=o=>MENUS.filter(m=>m.from?o.fused[m.id]:o.xp>=m.xp);
const savePic=o=>{const r=recipesIn(o);return pic(190,100,()=>{rr(0,0,190,100,18,lin(0,0,0,100,'#b97fc4','#ffb8a0'));g.save();g.beginPath();g.roundRect(0,0,190,100,18);g.clip();critter(58,104,.52,looks(o.day,{}));rr(0,84,190,20,0,TOPS[o.eq.counter][4]);picOf(r[r.length-1],138,52,34);g.restore()})};
const saveFacts=o=>box('facts',dom('div','Day '+o.day),box('row tight',money(o.coins,'c',18),money(o.gems,'s',18)),dom('div',recipesIn(o).length+' of '+MENUS.length+' recipes'),dom('small',when(o.at)));
function play(n){slot=n;role='solo';view=0;newState()}
function together(n){slot=n;view=0;screenOf('dim',box('card slim center',dom('h2','Cook together'),pic(320,96,()=>{critter(110,96,.52,looks(0,{wave:1}));critter(210,96,.52,looks(2,{mood:'yay'}))},true),dom('p','Your partner clicks “Join a kitchen” and types this code:'),dom('div','·····',{id:'bigcode'}),msgLine('Opening a room...'),
  box('row mid',button('Copy code',async()=>{try{await navigator.clipboard.writeText(roomCode);say('Copied. Send it to your partner.')}catch(e){say('Copy did not work. Read the code out instead.')}}),button('Start while you wait',()=>{if(!S){role='host';newState()}},'hot'),button('Back',()=>{hangUp();slotsScreen()}))));host()}
function roomReady(code){roomCode=code;const b=document.getElementById('bigcode');if(b)b.textContent=code;if(!S)say('Waiting for your partner...')}
function slotsScreen(note){
  sureDrop=0;const cards=SLOTS.map(n=>{const o=load(n);
    if(!o){const nm=field('Name your kitchen','new'+n,'Our kitchen',18),take=f=>()=>{pendName=nm.querySelector('input').value.trim();f(n)};return box('slot empty',pic(190,100,()=>{rr(2,2,186,96,18,'#fff6ea88');g.setLineDash([7,8]);rr(3,3,184,94,18,null,'#d9a58c',3);g.setLineDash([]);text('+',95,51,46,'#d9a58c')}),dom('h3','Slot '+n+': empty'),nm,button('New kitchen',take(play),'hot'),button('New, together',take(together)))}
    const del=button('Delete',()=>{if(sureDrop===n){dropSlot(n);slotsScreen('Slot '+n+' deleted.')}else{sureDrop=n;del.firstChild.textContent='Really delete?';say('This permanently deletes “'+o.kname+'”, day '+o.day+'. Click again to confirm.')}},'link');
    return box('slot',savePic(o),dom('h3',o.kname),saveFacts(o),button('Play',()=>play(n),'hot'),button('Cook together',()=>together(n)),del)});
  const sh=sharedSaves(),keep=o=>{const n=SLOTS.find(k=>!load(k));if(!n){say('All three slots are full. Delete one first.');return}writeSlot(n,o)?slotsScreen('Copied into slot '+n+'.'):say('This browser would not store the save.')};
  const more=dom('details'),c2=field('Backup code','savecode','Paste a code here',9000),bx=c2.querySelector('input');
  const pickSlot=dom('select',null,{aria:'Slot to copy'});SLOTS.filter(k=>load(k)).forEach(k=>pickSlot.append(dom('option','Slot '+k,{value:k})));
  more.append(dom('summary','Move a kitchen to another device'),c2,box('row',button('Load code',()=>{const o=readCode(bx.value);o?keep(o):say('That code is incomplete or wrong. Nothing was changed.')}),pickSlot.options.length?pickSlot:null,pickSlot.options.length?button('Copy its code',async()=>{slot=+pickSlot.value;say(await copyCode(bx))}):null));
  screenOf('dim',box('card wide',dom('h2','Choose a kitchen'),box('slots',...cards),sh.length?box('shared',dom('h3','Kitchens you cooked in with a partner'),...sh.map(q=>box('srow',dom('span',(q.host?q.host+'’s ':'')+'“'+q.save.kname+'”, day '+q.save.day+'. '+when(q.save.at)),button('Copy to an empty slot',()=>keep(q.save))))):null,msgLine(typeof note==='string'?note:''),more,button('Back',()=>title())));
}

// ---- pause ----
function openPause(){if(!S)return;frozen=role==='solo';const resume=()=>{frozen=false;ov.hidden=true};
  screenOf('dim',box('card slim center',dom('h2',frozen?'Paused':'Menu'),frozen?null:dom('p','The kitchen keeps running while you cook together.'),roomCode&&role==='host'?dom('p','Room code: '+roomCode):null,
    button('Back to cooking',resume,'hot'),soundRows(),button('How to play',()=>howTo(openPause)),
    button('Leave the kitchen',()=>{if(noteText!=='leave'){say('Today’s cooking is lost if you leave now. Click again to leave.');noteText='leave'}else leave()}),msgLine('')))}
function leave(){const k=conn;conn=null;if(k)try{k.close()}catch(e){}hangUp();partnerView=-1;title()}

// ---- the lobby between days ----
const UPIC={burner:()=>{under('hob',30,28,17,true);at(30,28,.17,0,()=>slabT('patty',9))},trays:()=>{rr(6,14,48,38,11,'#fff6f0');rr(11,18,38,27,8,'#b98098');[[20,26],[32,24],[42,28],[26,34],[37,35]].forEach(([x,y],i)=>ing('tomato',x,y,.2,i))},stool:()=>{for(const q of[-1,1])st(`M${30+q*9} 26L${30+q*15} 54`,'#a8623a',5);st('M19 43H41','#a8623a',4);el(30,25,21,9,'#c9473f');el(30,20,21,9,rad(24,15,28,'#ffc0a8','#ff7f6a','#e0544a'))},bell:()=>{shade(30,50,22,5,.3);rr(9,44,42,7,3.5,'#8a4a5a');pa('M12 43C12 18 48 18 48 43Z',rad(23,27,32,'#fff3b0','#ffc83e','#e08f24'));el(30,19,4,4,'#e08f24');wet(22,29,3,7,.5)},steady:()=>{meter(6,26,48,.5,.34,.68);heat(18,46,2)},jar:()=>{shade(30,53,20,5,.3);rr(13,14,34,40,9,'#cfeaf4cc');coin(24,46,7);coin(36,46,7);coin(30,37,7);rr(16,17,5,32,2.5,'#ffffffbb');rr(11,9,38,8,4,'#d98a5a')},sign:()=>{rr(27,30,6,26,3,'#a8623a');glow(30,22,34,'#ffd66b',.6);rr(6,8,48,28,10,lin(0,8,0,36,'#ff9f8a','#e8685a'));starI(30,22,13)}};
const UFX={burner:l=>2+l+' spaces per appliance',trays:l=>10+5*l+' portions per tub',stool:l=>l?l*13+'% slower impatience':'Normal patience',bell:l=>l?'Rings on time':'No bell',steady:l=>l?'Zone '+25*l+'% wider':'Normal zone',jar:l=>'+'+l*10+'% tips',sign:l=>'+'+l+(l===1?' customer':' customers')};
const decorPic=k=>pic(116,72,()=>{const s=DECOR[k][1];rr(0,0,116,72,14,s==='lights'?lin(0,0,0,72,'#7a5fb0','#e89ab0'):lin(0,0,0,72,'#ffe9d2','#ffd0b4'));g.save();g.beginPath();g.roundRect(0,0,116,72,14);g.clip();
  if(s==='lights'){st('M0 8Q58 26 116 8','#4a2a48',2);if(k==='paper'){lantern(34,38,.6,'#ff8a6a');lantern(82,38,.6,'#ffc65c')}for(let i=0;i<(k==='fairy'?7:3);i++){if(k==='fairy'){const x=10+i*16;glow(x,26,18,['#ffd66b','#ff9fb0','#9fe0d0'][i%3],.8);el(x,26,5,7,['#ffd66b','#ff9fb0','#9fe0d0'][i%3])}if(k==='stars')starI(26+i*32,36+(i%2)*10,16);if(k==='hearts')heart(26+i*32,36+(i%2)*8,1,1)}}
  if(s==='awning')for(let i=0;i<4;i++){const c=AWN[k][i%2];g.beginPath();g.moveTo(i*29,0);g.lineTo(i*29+29.5,0);g.lineTo(i*29+29.5,42);g.arc(i*29+14.5,42,15,0,Math.PI);g.closePath();fl(lin(0,0,0,58,dk(c,.12),c,lt(c,.2)))}
  if(s==='counter'){const C=TOPS[k];g.fillStyle=lin(0,30,0,72,C[0],C[1],C[2]);g.fillRect(0,34,116,40);rr(-6,18,128,20,10,lin(0,18,0,38,C[3],C[4],C[5]))}
  if(s==='friend')k==='none'?text('Empty',58,37,14,'#c98a78'):friendAt(k,58,64,.95);
  if(s==='wall'){const W=WALLS[k];g.fillStyle=lin(0,0,0,72,W[0],W[1]);g.fillRect(0,0,116,72);for(let r=0;r<4;r++)for(let c=-1;c<4;c++){rr(c*38+(r%2)*19+1,r*19+1,36,17,7,mix(W[2],W[3],H(r*7+c)*.8))}if(k==='night'){starI(34,22,8);starI(84,46,10)}}
  g.restore()});
const priceTag=(p,cur)=>money(p,cur,18);
const bar=(v,max)=>{const b=box('bar'),i=dom('i');i.style.width=Math.min(100,100*v/max)+'%';b.append(i);return b};
const chainOf=m=>box('chain',...m.steps.map(s=>{const k=s==='pour'?(m.liquid?'pour':'draw'):s;return box('step',pic(58,44,()=>{if(s==='cook'){rr(8,18,42,18,8,'#8f98a8');flameRow(29,42,5,30);heat(17,14,1)}else if(s==='cut'){at(27,20,.8,.6,()=>{pa('M-26 -3H6V9Q-18 9 -26 -3Z','#fff');rr(6,-5,22,11,5,'#8a4a3a')})}else if(s==='pour')bottle(29,24,.42,Object.values(m.pours)[0][1],s==='pour'&&!m.liquid?.5:0);else{const v=Object.values(m.tops);ing(v[0][2],20,25,.36);ing(v[1][2],38,22,.36)}}),dom('small',stepName(m,s)))}));
const TABLIST=[['today','Today',()=>{critter(24,46,.27,looks(0,{}))}],['recipes','Recipes',()=>picOf(MENUS[0],24,24,20)],['fusion','Fusion',()=>picOf(menuById('ramenburger'),24,24,24,'side')],['upgrades','Upgrades',()=>at(3,3,.7,0,UPIC.jar)],['decor','Decorate',()=>{for(let i=0;i<4;i++){g.beginPath();g.moveTo(4+i*10,8);g.lineTo(14.4+i*10,8);g.lineTo(14.4+i*10,26);g.arc(9+i*10,26,5.2,0,Math.PI);g.closePath();fl(i%2?'#fff4e2':'#ff8573')}rr(2,5,44,6,3,'#c8655a');heart(24,39,.42,1)}],['saves','Saves',()=>{rr(8,8,32,32,7,lin(0,8,0,40,'#9fd8f0','#5a9fcf'));rr(15,8,18,12,3,'#fff');rr(13,25,22,15,3,'#fff6ea')}]];
const PAGES={
 today(){const first=S.day===1&&!S.log.length,avg=S.log.length?Math.round(S.log.reduce((a,b)=>a+b,0)/S.log.length):0,nx=MENUS.filter(m=>!m.from&&S.xp<m.xp)[0],sp=MENUS[S.special],pr=nx?MENUS[MENUS.indexOf(nx)-1]:null,ready=MENUS.find(canFuse);
  const out=[];
  if(S.log.length)out.push(box('panel sum',pic(120,60,()=>{for(let i=0;i<3;i++)starI(26+i*34,32-(i===1?6:0),20,avg>=[50,75,90][i])}),box('',dom('h3','Day '+(S.day-1)+' is done'),dom('p','Kitchen score '+avg+'%, '+S.earned+' coins earned.'),...S.goals.map(o=>dom('p',(o.done?'✓ ':'✗ ')+GOALS[o.k][0]+': '+GOALS[o.k][1](o.n)+(o.done?' (+1 spoon)':''),{className:o.done?'good':'dimmed'})))));
  if(first)out.push(box('panel sum',pic(110,80,()=>critter(55,80,.46,looks(0,{wave:1})),true),box('',dom('h3','Welcome to your kitchen!'),dom('p','You start with pizza. Serve good dishes to earn XP and unlock more food.'))));
  if(S.fresh)out.push(box('panel fresh',...S.fresh.split(' and ').map(n=>MENUS.find(m=>m.name===n)).filter(Boolean).map(m=>dishPic(m,72)),dom('h3','New on the menu: '+S.fresh+'!')));
  if(ready)out.push(box('panel fresh',dishPic(ready,64),dom('h3','Two recipes are ready to fuse!'),button('Open fusion',()=>{tab='fusion';shopKey=''},'hot')));
  out.push(box('two',box('panel center',dom('h3','Today’s special'),dishPic(sp,104),dom('b',sp.name),dom('small','Pays 50% more tips')),
   box('panel center',dom('h3','Next recipe'),nx?box('dark',dishPic(nx,104)):dishPic(MENUS[17],104),dom('b',nx?nx.name:'All unlocked'),nx?bar(S.xp-pr.xp,nx.xp-pr.xp):null,dom('small',nx?S.xp+' of '+nx.xp+' XP':'Try the fusions'))));
  if(S.ver!==VERSION||(role==='host'&&S.gver&&S.gver!==VERSION))out.push(dom('p','You two have different versions of the game. Both reopen the newest one.',{className:'warn'}));
  return out},
 recipes(){if(openRecipe){const m=menuById(openRecipe),mates=MENUS.filter(q=>q.from&&q.from.includes(m.id));
   return[button('← All recipes',()=>{openRecipe=null;shopKey=''}),box('panel recipe',box('center',dishPic(m,150,m.base?'side':'top'),box('row mid tight',dishPic(m,58,'top'),dishPic(m,58,'side')),dom('small','Top view and side view')),box('',dom('h3',m.name),m.about?dom('p',m.about):null,dom('p','Cooked '+cookedOf(m.id)+' times on the '+GEAR[ON[m.id]][0].toLowerCase()+'.'),chainOf(m),
     m.tops?box('chips',...Object.values(m.tops).map(t=>box('chip',ingPic(t[2],40),dom('small',t[0])))):null,m.pours?box('chips',...Object.values(m.pours).map(p=>box('chip',pic(34,40,()=>bottle(17,21,.42,p[1])),dom('small',p[0])))):null,
     mates.length?dom('p','Fuses with '+mates.map(q=>menuById(q.from.find(k=>k!==m.id)).name).join(' and ')+'.',{className:'good'}):null))]}
  const have=new Set(unlocked(S.xp).map(m=>m.id)),card=m=>{const ok=have.has(m.id),b=button(null,()=>{openRecipe=m.id;shopKey=''},'rcard'+(ok?'':' dark'),dishPic(m,84),!ok);b.append(dom('b',ok?m.name:m.from?'Fusion':'Locked'),dom('small',ok?'Cooked '+cookedOf(m.id):m.from?'See Fusion':m.xp+' XP'));return b};
  return[dom('p',have.size+' of '+MENUS.length+' recipes unlocked. Click one to see how it is made.'),box('grid',...MENUS.map(card))]},
 fusion(){return[dom('p','Cook two recipes '+FUSE_NEED+' times each (50% or better), then combine them. Fusion food pays 50% more, and each new fusion gives 2 golden spoons.'),box('fuses',...MENUS.filter(m=>m.from).map(m=>{const done=S.fused[m.id],ok=canFuse(m),have=unlocked(S.xp).map(q=>q.id),par=id=>{const p=menuById(id),un=have.includes(id);return box('par'+(un?'':' dark'),dishPic(p,62),dom('small',un?p.name:p.xp+' XP'),done?null:bar(cookedOf(id),FUSE_NEED),done?null:dom('small',Math.min(FUSE_NEED,cookedOf(id))+' of '+FUSE_NEED))};
   return box('panel fuse'+(ok?' ready':''),par(m.from[0]),dom('span','+',{className:'plus'}),par(m.from[1]),dom('span','=',{className:'plus'}),box('res'+(done||ok?'':' dark'),dishPic(m,92),dom('b',done?m.name:'?')),done?dom('small','On your menu',{className:'good'}):button('Combine',()=>send({t:'fuse',k:m.id}),'hot',null,!ok))}))]},
 upgrades(){return[box('ups',...Object.keys(UPS).map(k=>{const u=UPS[k],l=lvl(k),p=u.cost[l],pips=box('pips');u.cost.forEach((_,i)=>pips.append(dom('i',null,{className:i<l?'on':''})));return box('panel up',pic(76,76,()=>{rr(0,0,76,76,18,'#ffe3c8');at(8,8,1,0,UPIC[k])}),box('',dom('b',u.name),pips,dom('p',u.about),dom('small',UFX[k](l)+(p?'  →  '+UFX[k](l+1):''),{className:'good'})),p?button(priceTag(p,'c'),()=>send({t:'buy',k}),'hot buy',null,S.coins<p):dom('b','Max',{className:'max'}))}))]},
 decor(){return[dom('p','Every decoration you buy adds charm, and charm keeps customers patient. Charm: '+charm()),...Object.keys(SPOTS).map(s=>box('dgroup',dom('h3',SPOTS[s]),box('grid small',...Object.keys(DECOR).filter(k=>DECOR[k][1]===s).map(k=>{const[n,,p,cur]=DECOR[k],own1=S.decor[k],on=S.eq[s]===k,b=button(null,()=>{stageLook=s==='wall'?'wall':'street';send({t:'decor',k})},'rcard'+(on?' on':''),decorPic(k),!own1&&S[cur==='s'?'gems':'coins']<p);b.append(dom('b',n),on?dom('small','In use'):own1?dom('small','Use this'):priceTag(p,cur));return b}))))]},
 saves(){if(role==='guest')return[dom('p','This kitchen is saved on your partner’s computer. A copy is also kept on yours after every day, under “Choose a kitchen”.')];
  const nm=field('Kitchen name','kname','Our kitchen',18,S.kname);return[box('panel saveNow',savePic(cleanSave({...S,at:savedAt||S.at||Date.now()})),box('',nm,box('row',button('Rename',()=>send({t:'name',v:document.getElementById('kname').value})),button('Save now',()=>say(save()?'Saved in slot '+slot+'.':'This browser would not store the save.'),'hot')),msgLine(''),dom('p','Slot '+slot+'. The game also saves by itself after every day and every purchase.'))),
   dom('p','Saves stay in this browser on this computer. If you cook together, your partner’s computer keeps a copy too.'),button('Change kitchen',()=>{save();leave();slotsScreen()})]}
};
function shop(){
  if(S.phase!=='shop'){if(shopKey!=='play'){shopKey='play';ov.hidden=true;frozen=false;openRecipe=null}return}
  frozen=false;
  const key=JSON.stringify([S.day,S.coins,S.gems,S.up,S.decor,S.eq,S.fused,S.cooked,S.kname,S.names,S.gver,tab,openRecipe,S.pop&&S.pop.n,!!conn,roomCode,popSeen,S.kid]);if(key===shopKey)return;
  const body0=ov.querySelector('.page'),keep=body0&&shopKey!=='play'&&body0.dataset.tab===tab+(openRecipe||'')?body0.scrollTop:0;const fresh=shopKey===''||shopKey==='play';shopKey=key;
  if(role==='guest')stashShared(S);
  if(fresh&&S.intro&&!shop.told){shop.told=1;howTo(()=>{shopKey=''});return}
  if(S.pop&&S.pop.n!==popSeen){const n=S.pop.n,m=menuById(S.pop.id);if(m){screenOf('dim',box('card slim center reveal',dom('p','You invented a fusion!'),pic(300,220,()=>{for(let i=0;i<12;i++)at(150,110,1,T*.3+i*TAU/12,()=>pa('M0 0L-16 -170H16Z','#ffe08a77'));picOf(m,150,112,90)},true),dom('h2',m.name),dom('p',m.about),box('row mid',money('+2','s')),button('Add it to the menu',()=>{popSeen=n;shopKey=''},'hot')));sfx('fusion');return}}
  const nav=box('nav',...TABLIST.map(([k,n,f])=>{const ready=k==='fusion'&&MENUS.some(canFuse),b=button(n,()=>{tab=k;openRecipe=null;shopKey='';stageLook='street'},'tab'+(tab===k?' on':''),pic(48,48,f));b.setAttribute('aria-pressed',tab===k);if(ready)b.append(dom('em','!'));return b}));
  const page=box('page',...PAGES[tab]());page.dataset.tab=tab+(openRecipe||'');
  const who=conn?box('who',dom('span','Cooking with '+(S.names[role==='guest'?0:1]||'your partner'))):roomCode&&role==='host'?box('who',dom('span','Room code: '+roomCode)):null;
  screenOf('lobby'+(tab==='decor'?' side':''),box('bar0',box('',dom('h2',S.kname),dom('small','Day '+S.day)),who,box('purse',money(S.coins,'c',26),money(S.gems,'s',26))),box('main',nav,page),
    box('foot',button('Leave',()=>{save();leave()}),button('Sound',()=>soundScreen(()=>{shopKey='';ov.className='';shop()})),button('How to play',()=>howTo(()=>{shopKey=''})),button('Open for day '+S.day,()=>{view=0;sel=null;send({t:'day'})},'hot open')));
  const pg=ov.querySelector('.page');pg.scrollTop=keep;
}
setInterval(()=>{if(S)shop()},120);
