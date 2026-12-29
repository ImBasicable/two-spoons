// ---------- sound: real recordings and real songs, with sounds made in code as a fallback ----------
let AC=null,E=null;
const midi=n=>440*2**((n-69)/12);
function rng(seed){return()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}}
// ctx can be the speakers or an offline renderer, so songs can be measured in tests
function soundDesk(ctx){
  const G=(v,to)=>{const n=ctx.createGain();n.gain.value=v;if(to)n.connect(to);return n},F=(type,f,q,to)=>{const n=ctx.createBiquadFilter();n.type=type;n.frequency.value=f;n.Q.value=q;n.connect(to);return n};
  const lim=ctx.createDynamicsCompressor();lim.threshold.value=-12;lim.ratio.value=5;lim.attack.value=.005;lim.release.value=.2;
  const soft=ctx.createWaveShaper(),pre=G(.3,soft);soft.curve=Float32Array.from({length:2049},(_,i)=>Math.tanh((i/1024-1)/.3)*.97);soft.oversample='2x';soft.connect(ctx.destination);lim.connect(pre); // loud sounds round off instead of crackling
  const e={ctx,music:G(.5,lim),fx:G(.7,lim)};e.mus=F('lowpass',3600,.4,e.music);
  const R=rng(7),rate=ctx.sampleRate,buf=(sec,fill)=>{const b=ctx.createBuffer(1,Math.floor(sec*rate),rate);fill(b.getChannelData(0));return b};
  e.noise=buf(2,d=>{for(let i=0;i<d.length;i++)d[i]=R()*2-1});
  const room=ctx.createConvolver();room.buffer=buf(2.2,d=>{let l=0;for(let i=0;i<d.length;i++){l+=((R()*2-1)-l)*.35;d[i]=l*(1-i/d.length)**3}});room.connect(e.mus);e.wet=G(.2,room);
  // looping kitchen beds, silent until something is cooking or pouring
  const bed=(b,to)=>{const s=ctx.createBufferSource(),v=G(0,e.fx);s.buffer=b;s.loop=true;s.connect(to(v));s.start();return{v,now:0}};
  const pops=buf(3,d=>{for(let i=0;i<d.length;i++)d[i]=(R()*2-1)*.22;for(let k=0;k<130;k++){const at=Math.floor(R()*(d.length-900)),v=.3+R()*.7;for(let i=0;i<500;i++)d[at+i]+=(R()*2-1)*v*(1-i/500)**4}});
  const blub=buf(3,d=>{for(let k=0;k<26;k++){const at=Math.floor(R()*(d.length-rate*.12)),f=170+R()*260,n=Math.floor(rate*.1);let p=0;for(let i=0;i<n;i++){p+=(f*(1+i/n*.9))/rate*6.283;d[at+i]+=Math.sin(p)*.4*Math.sin(Math.PI*i/n)}}});
  const hum=buf(1,d=>{for(let i=0;i<d.length;i++){const t=i/rate;d[i]=(Math.sin(t*6.283*120)+Math.sin(t*6.283*240)*.6+Math.sin(t*6.283*366)*.3)*.3+(R()*2-1)*.1}});
  e.beds={sizzle:bed(pops,v=>F('bandpass',4200,.5,v)),bubble:bed(blub,v=>F('lowpass',1400,.5,v)),blend:bed(hum,v=>F('lowpass',900,.6,v)),pour:bed(e.noise,v=>F('bandpass',620,1.6,v)),squeeze:bed(e.noise,v=>F('bandpass',1500,1.4,v)),rain:bed(e.noise,v=>F('lowpass',2100,.3,v)),wind:bed(e.noise,v=>F('bandpass',330,1.1,v))};
  e.clip={};
  return e;
}
const shape=(p,t,v,a,l)=>{p.setValueAtTime(.0001,t);p.linearRampToValueAtTime(v,t+a);p.exponentialRampToValueAtTime(.0001,t+a+l)};
function note(e,t,f,l,v,o={}){const c=e.ctx,s=c.createOscillator(),a=c.createGain();s.type=o.type||'sine';s.frequency.setValueAtTime(f,t);if(o.to)s.frequency.exponentialRampToValueAtTime(o.to,t+(o.glide||l));shape(a.gain,t,v,o.a||.006,l);s.connect(a);a.connect(o.out||e.fx);if(o.wet&&e.wet)a.connect(e.wet);s.start(t);s.stop(t+l+.1)}
function puff(e,t,l,v,f,o={}){const c=e.ctx,s=c.createBufferSource(),q=c.createBiquadFilter(),a=c.createGain();s.buffer=e.noise;q.type=o.type||'bandpass';q.Q.value=o.q||.8;q.frequency.setValueAtTime(f,t);if(o.to)q.frequency.exponentialRampToValueAtTime(o.to,t+l);shape(a.gain,t,v,o.a||.003,l);s.connect(q);q.connect(a);a.connect(o.out||e.fx);s.start(t,(t*7.3)%1.5);s.stop(t+l+.08)}

// ---- real recordings, unpacked after the first click ----
const CLIPBED={fry:'sizzle',deep:'deep',boil:'bubble',brewing:'brewing',crowd:'crowd'};
async function openClips(e){for(const k in CLIPS)try{const[L,b]=CLIPS[k],buf=await e.ctx.decodeAudioData(Uint8Array.from(atob(b),c=>c.charCodeAt(0)).buffer);
  if(!L){e.clip[k]=buf;continue}const s=e.ctx.createBufferSource(),v=e.ctx.createGain(),n=CLIPBED[k];v.gain.value=0;s.buffer=buf;s.loop=true;s.loopStart=.1;s.loopEnd=Math.min(buf.duration,.1+L);s.connect(v);v.connect(e.fx);s.start(0,.1);if(e.beds[n]){e.beds[n].v.gain.value=0;e.beds[n].v.disconnect()}e.beds[n]={v,now:0,real:1}}catch(err){}}
function clip(e,t,k,v=1,rate=1,len=0){const b=e.clip[k];if(!b)return false;const s=e.ctx.createBufferSource(),a=e.ctx.createGain();s.buffer=b;s.playbackRate.value=rate*(.96+Math.random()*.08);a.gain.setValueAtTime(v,t);if(len)a.gain.exponentialRampToValueAtTime(.001,t+len);s.connect(a);a.connect(e.fx);s.start(t);if(len)s.stop(t+len);return true}

// ---- music ----
// Real songs by HoliznaCC0 (public domain). Looked for next to the game first, then on the game's own page online.
const TRACKS=[['puppy-love','Puppy Love',0],['clouds','Clouds',0],['new-shoes','New Shoes',0],['autumn','Autumn',0],['city-rearview','City in the Rearview',1.4]],NETSONGS='https://raw.githubusercontent.com/ImBasicable/two-spoons/main/music/';
let track=Math.floor(Math.random()*TRACKS.length),radio=null,noSongs=false,misses=0,trackFor=-1;
const songLevel=()=>cfg.quiet?0:Math.min(1,cfg.music**1.5*1.5);
function playTrack(){ // plays the chosen song, or falls back to the ones made in code
  if(noSongs)return;if(!radio){radio=new Audio();radio.preload='auto';radio.onended=()=>nextSong();radio.onplaying=()=>{misses=0}}
  const n=track,[file,,from]=TRACKS[n];trackFor=n;radio.volume=songLevel();
  const go=src=>new Promise((ok,no)=>{radio.onerror=()=>no();radio.src=src;radio.currentTime=from;const p=radio.play();p?p.then(ok,e=>e&&e.name==='NotSupportedError'?no():ok()):ok()});
  go('music/'+file+'.mp3').catch(async()=>{const q=await fetch(NETSONGS+file+'.mp3');if(!q.ok)throw 0;const b=URL.createObjectURL(await q.blob());if(track!==n)return URL.revokeObjectURL(b);await go(b)}).catch(()=>{if(track!==n)return;if(++misses>=2){noSongs=true;radio=null}else nextSong()})}

// warm electric piano: a sine bent by a second sine that fades quickly
function keys(e,t,n,l,v){const c=e.ctx,f=midi(n),s=c.createOscillator(),m=c.createOscillator(),d=c.createGain(),a=c.createGain();s.frequency.value=f;m.frequency.value=f*2;d.gain.setValueAtTime(f*1.1,t);d.gain.exponentialRampToValueAtTime(f*.12,t+.5);m.connect(d);d.connect(s.frequency);shape(a.gain,t,v,.012,l);s.connect(a);a.connect(e.mus);a.connect(e.wet);s.start(t);m.start(t);s.stop(t+l+.1);m.stop(t+l+.1)}
const chime=(e,t,n,v)=>{const f=midi(n),o={out:e.mus,wet:1};note(e,t,f,1.3,v,o);note(e,t,f*3,.35,v*.18,o)};
const bass=(e,t,n,l,v)=>{note(e,t,midi(n),l,v,{out:e.mus,a:.02});note(e,t,midi(n)*2,l*.6,v*.22,{out:e.mus,a:.02})};
const Q={M:[4,7,11,14],m:[3,7,10,14],D:[4,10,14,21],M6:[4,7,9,14]};
// each song: key, speed, and one chord per bar (semitones above the key, chord type)
const SONGS=[
 {name:'Lantern Street',key:0,bpm:74,ch:[[5,'M'],[4,'m'],[2,'m'],[0,'M'],[5,'M'],[4,'m'],[9,'m'],[7,'D']]},
 {name:'Two Bowls, One Moon',key:7,bpm:68,ch:[[0,'M'],[9,'m'],[2,'m'],[7,'D'],[4,'m'],[9,'m'],[5,'M'],[0,'M6']]},
 {name:'Slow Simmer',key:3,bpm:80,ch:[[2,'m'],[7,'D'],[0,'M'],[9,'m'],[5,'M'],[7,'D'],[4,'m'],[9,'m']]}
];
const BARS=40, scale=[0,2,4,7,9];
const put=(n,lo)=>{while(n<lo)n+=12;while(n>=lo+12)n-=12;return n};
// a small tune: one two-bar idea, answered, repeated and resolved
function tuneOf(song,si){if(song.tune)return song.tune;const R=rng(91+si*977),hits=()=>{const o=[];for(let i=0;i<14;i++)if(i===0||R()<(i%4===0?.5:i%2?.24:.42))o.push(i);return o},A=hits(),B=hits(),out=[];let p=5+Math.floor(R()*3);const walkA=A.map(()=>Math.floor(R()*5)-2),walkB=B.map(()=>Math.floor(R()*5)-2);
  [A,B,A,B].forEach((h,k)=>{const w=h===A?walkA:walkB;h.forEach((s,i)=>{p=Math.max(2,Math.min(11,p+w[i]*(k===3?-1:1)));const bar=k*2+(s>>3),beat=s%8,[r,q]=song.ch[bar];let n=scale[p%5]+12*Math.floor(p/5);
    if(beat%4===0){const ok=[0,...Q[q].slice(0,3)].map(x=>(x+r)%12);let best=n,d=99;for(let z=n-3;z<=n+3;z++)if(ok.includes(((z%12)+12)%12)&&Math.abs(z-n)<d){d=Math.abs(z-n);best=z}n=best}
    out.push([bar,beat,n+60+song.key-(song.key>5?12:0)])})});return song.tune=out}
function playBar(e,si,b,t,cooking){
  const s=SONGS[si],beat=60/s.bpm,at=x=>t+(Math.floor(x)+(x%1?.58:0))*beat,R=rng(si*1000+b*37+5),part=Math.floor(b/8),bar=b%8,[r,q]=s.ch[bar],root=put(s.key+r,36),ch=Q[q].map(x=>put(s.key+r+x,56)).sort((x,y)=>x-y),h=()=>.85+R()*.3;
  ch.forEach((n,i)=>keys(e,at(0)+i*.018,n,beat*3.4,.05*h()));
  if(part%2&&cooking)ch.slice(1).forEach(n=>keys(e,at(2.5),n,beat*1.2,.032*h()));else ch.forEach((n,i)=>keys(e,at(1.5+i*.5),n+12,beat*1.6,.018*h()));
  bass(e,at(0),root,beat*1.7,.15);bass(e,at(2.5),bar%2?root+7:root,beat*1.1,.11);
  if(part>0&&part<4)for(const[B,p,n]of tuneOf(s,si))if(B===bar&&(part!==3||R()<.6))chime(e,at(p/2),n+(part===2&&bar<4?0:0),.05*h());
  if(cooking&&b>1){const drum={out:e.mus};for(const x of[0,2.5])note(e,at(x),105,.24,x?.17:.24,{...drum,to:44,glide:.09});
    for(const x of[1,3]){puff(e,at(x),.13,.05*h(),1700,drum);note(e,at(x),190,.07,.05,{...drum,to:150})}
    for(let x=0;x<4;x+=.5)puff(e,at(x),.04,(x%1?.016:.026)*h(),7500,{...drum,type:'highpass'})}
  return t+beat*4;
}
let songAt=0,barAt=0,barT=0;const songName=()=>noSongs?SONGS[songAt].name:TRACKS[track][1]+' by HoliznaCC0';
function nextSong(){if(!noSongs){track=(track+1)%TRACKS.length;trackFor=-1;return pump()}nextMade()}
function nextMade(){songAt=(songAt+1)%SONGS.length;barAt=0;if(E)barT=Math.max(barT,E.ctx.currentTime+.1)}
function pump(){ // writes a couple of seconds of music ahead of time
  if(!E)return;const on=AC.state==='running'&&!document.hidden&&!cfg.quiet&&cfg.music>0;
  if(!noSongs){if(!on){if(radio&&!radio.paused)radio.pause();return}if(trackFor!==track)playTrack();else if(radio&&radio.paused&&radio.readyState>2&&!radio.ended)radio.play().catch(()=>{});return}
  if(!on)return;const now=AC.currentTime;if(barT<now)barT=now+.08;
  while(barT<now+1.4){barT=playBar(E,songAt,barAt,barT,!!S&&S.phase==='play');if(++barAt>=BARS){nextMade();barT+=1.5}}
}
setInterval(pump,200);
function volumes(){if(radio)radio.volume=songLevel();if(!E)return;const t=AC.currentTime,q=cfg.quiet?0:1;E.music.gain.setTargetAtTime(q*cfg.music**1.5*4.4,t,.05);E.fx.gain.setTargetAtTime(q*cfg.sound**1.5*3.6,t,.05)}
// browsers only allow sound after the first click or key
function wake(){try{if(!AC){AC=new (window.AudioContext||window.webkitAudioContext)();E=soundDesk(AC);volumes();openClips(E)}if(AC.state!=='running'&&!document.hidden)AC.resume()}catch(e){}}
for(const ev of['pointerdown','keydown'])window.addEventListener(ev,wake,true);
document.addEventListener('visibilitychange',()=>{if(!AC)return;document.hidden?AC.suspend():AC.resume()});

// ---- one-off sounds ----
const VOICE=[620,760,430,560,690,500];
const SFX={
  tap:(e,t)=>{note(e,t,430,.06,.13,{to:300});puff(e,t,.02,.05,2400)},
  swish:(e,t)=>puff(e,t,.16,.09,700,{to:2600,a:.05}),
  paper:(e,t)=>{puff(e,t,.07,.09,3200);puff(e,t+.07,.09,.07,2500)},
  pick:(e,t)=>note(e,t,360,.08,.15,{to:620}),
  plop:(e,t)=>{note(e,t,330,.11,.2,{to:130});puff(e,t,.05,.07,900)},
  undo:(e,t)=>note(e,t,420,.16,.13,{to:210}),
  step:(e,t)=>{note(e,t,523,.14,.1);note(e,t+.08,784,.2,.1)},
  lift:(e,t)=>{puff(e,t,.14,.08,900,{to:2200,a:.03});note(e,t+.08,659,.18,.08)},
  order:(e,t)=>{for(let i=0;i<4;i++)puff(e,t+i*.075,.05,.07,2600+i%2*900);note(e,t+.32,880,.25,.08)},
  refill:(e,t)=>{for(let i=0;i<9;i++){puff(e,t+i*.05,.045,.07+.01*(i%3),700+(i*379)%900);note(e,t+i*.05,180+(i*53)%90,.05,.06)}},
  full:(e,t)=>note(e,t,392,.12,.12,{to:523}),
  chop:(e,t)=>{puff(e,t,.05,.2,3600);note(e,t+.02,170,.08,.22,{to:90})},
  sear:(e,t)=>puff(e,t,.7,.2,5200,{to:2800,a:.02}),
  splash:(e,t)=>{puff(e,t,.25,.13,900,{to:400});note(e,t+.03,240,.12,.1,{to:420})},
  flip:(e,t)=>{puff(e,t,.18,.13,600,{to:2400,a:.05});puff(e,t+.2,.5,.16,4800,{to:3000})},
  care:(e,t)=>{for(let i=0;i<4;i++)puff(e,t+i*.09,.07,.12,1500+i%2*700)},
  bell:(e,t)=>{for(const[f,v,l]of[[1568,.12,1.1],[3136,.04,.6],[4300,.02,.3]])note(e,t,f,l,v)},
  late:(e,t)=>{note(e,t,311,.18,.1);note(e,t+.2,277,.28,.1)},
  hello:(e,t,k)=>{note(e,t,1047,.7,.07);note(e,t+.13,1319,.8,.07);SFX.voice(e,t+.45,k)},
  voice:(e,t,k=0)=>{const f=VOICE[Math.abs(k|0)%6];note(e,t,f*.85,.13,.11,{to:f*1.15,a:.02});note(e,t+.13,f*1.1,.17,.1,{to:f*.95,a:.02})},
  yum:(e,t,k)=>{[523,659,784,1047].forEach((f,i)=>note(e,t+i*.09,f,.4,.1));SFX.voice(e,t+.45,k)},
  meh:(e,t,k)=>{note(e,t,349,.25,.1,{to:330});note(e,t+.24,294,.4,.1,{to:262});},
  coins:(e,t,n)=>{for(let i=0;i<Math.min(6,2+Math.floor((n||0)/5));i++){const a=t+.5+i*.07;note(e,a,1900+(i%3)*260,.16,.05);note(e,a,2900+(i%2)*300,.1,.025)}},
  buy:(e,t)=>{puff(e,t,.05,.13,2000);note(e,t+.07,1319,.5,.09);note(e,t+.15,1760,.7,.09)},
  open:(e,t)=>{[392,523,659].forEach((f,i)=>note(e,t+i*.13,f,.5,.11))},
  close:(e,t)=>{[784,659,523,659,1047].forEach((f,i)=>note(e,t+i*.15,f,.6,.1))},
  fusion:(e,t)=>{note(e,t,220,.6,.1,{to:880});puff(e,t,.6,.08,800,{to:6000,a:.4});[784,988,1175,1568,1976].forEach((f,i)=>note(e,t+.6+i*.07,f,.7,.08))},
  join:(e,t)=>{note(e,t,659,.3,.11);note(e,t+.15,988,.5,.11)}
};
// the same events with real recordings
const pickOf=(...l)=>l[Math.floor(Math.random()*l.length)];
const REAL={paper:(e,t)=>clip(e,t,pickOf('page','page2'),.9),plop:(e,t)=>{note(e,t,300,.09,.1,{to:140});return clip(e,t,'lay',.55)},order:(e,t)=>{clip(e,t+.22,'till',.13);return clip(e,t,'page',1)},refill:(e,t)=>{clip(e,t+.3,'tub',.7,1.1);return clip(e,t,'tub',.9)},full:(e,t)=>clip(e,t,'lay',.7,.8),chop:(e,t)=>{clip(e,t+.02,'crunch',.4);return clip(e,t,pickOf('chop1','chop2'),1)},
  sear:(e,t)=>clip(e,t,'sear',.7),splash:(e,t)=>{SFX.splash(e,t);return clip(e,t,'pot2',.3)},flip:(e,t)=>{clip(e,t+.18,'sear',.6,1.1);return clip(e,t,'pot3',.3)},care:(e,t)=>{clip(e,t+.16,'pot1',.25,1.2);return clip(e,t,'pot2',.3)},lift:(e,t)=>{note(e,t+.08,659,.18,.05);return clip(e,t,'plate',.8)},chill:(e,t)=>clip(e,t,'freeze',.8),
  coins:(e,t,n)=>{clip(e,t+.5,'coins',.9);if(n>30)clip(e,t+.75,'coins2',.8);return e.clip.coins},buy:(e,t)=>{clip(e,t,'till',.16);SFX.buy(e,t+.1);return clip(e,t+.12,'coins',.7)},open:(e,t)=>{SFX.open(e,t+.35);return clip(e,t,'door',.9)},close:(e,t)=>{SFX.close(e,t+.2);return clip(e,t,'shut',.9)},slice:(e,t)=>clip(e,t,'slice',.6)};
SFX.chill=SFX.full;SFX.slice=SFX.chop;
// the kitchen bell. n strikes, v how hard; the real counter bell with a bright ring on top
SFX.bell=(e,t,l=1)=>{const n=l>1?4:2,v=l>1?1.9:1.25;for(let i=0;i<n;i++){const a=t+i*.17+(l>1&&i>1?.16:0);clip(e,a,i%2?'bell2':'bell1',v,l>1?1.04:1);for(const[f,q,d]of[[2093,.13,.9],[3140,.07,.6],[4186,.05,.4]])note(e,a,f,d,q*v)}};
SFX.alarm=(e,t)=>{for(let i=0;i<7;i++){clip(e,t+i*.085,'bell1',2.6,1.25,.3);note(e,t+i*.085,2637,.09,.55,{type:'triangle'});note(e,t+i*.085,1975,.09,.4,{type:'triangle'})}};
SFX.sticker=(e,t)=>[784,988,1319].forEach((f,i)=>note(e,t+i*.07,f,.35,.07));SFX.rush=(e,t)=>[392,494,587,784].forEach((f,i)=>note(e,t+i*.08,f,.22,.12));
function sfx(name,x){if(E&&AC.state==='running'&&!cfg.quiet&&cfg.sound)try{const t=AC.currentTime+.005;if(!(REAL[name]&&REAL[name](E,t,x)))SFX[name](E,t,x)}catch(e){}}
let bellAt=-9,bellHard=0;const ring=l=>{bellAt=T;bellHard=l;sfx(l===3?'alarm':'bell',l)};
// Listens to the kitchen itself, so you also hear what your partner does.
let ear=null;const bedTo=(k,v)=>{const b=E.beds[k];if(b&&b.now!==v){b.now=v;b.v.gain.setTargetAtTime(v,AC.currentTime,.09)}};
function hear(){
  const vol={sizzle:0,deep:0,bubble:0,brewing:0,blend:0,pour:0,crowd:0,rain:0,wind:0,squeeze:brush?.1:0},R=E&&E.beds.sizzle.real?3:1;
  if(!S){ear=null}else{
    const now={phase:S.phase,day:S.day,own:Object.keys(S.decor).length+Object.values(S.up).reduce((a,b)=>a+b,0),ref:Object.keys(S.ref).length,cs:{}},was=ear&&ear.S0===S.kid?ear:null;now.S0=S.kid;
    for(const c of S.cs){const d=c.dish&&curStep(c)?cookData(c):null,q=now.cs[c.id]={taken:c.taken,step:c.dish?c.dish.step:-1,on:!!(d&&d.on),side:d&&d.side,care:!!(d&&d.care),p:d&&d.p?d.p.length:0,a:d&&d.a?d.a.length:0},o=was&&was.cs[c.id],k=c.dish||c.taken?gearOf(c):'';
      if(d&&d.on){const m=MENUS[c.order.menu],lv=c.order.sp[c.dish.step].lv,late=d.t[d.side]>SECS[lv]+.6+zoneOf(d);q.late=late;const near=view===2?1:.4;if(k==='grill'||(k==='fryer'&&R<2))vol.sizzle+=.11*R*near;if(k==='fryer'&&R>1)vol.deep+=.5*near;if(k==='oven')vol.sizzle+=.025*R*near;if(k==='hob'||k==='kettle'||(k==='brew'&&R<2))vol.bubble+=.12*R*near;if(k==='brew'&&R>1)vol.brewing+=.3*near;if(k==='blender')vol.blend+=.12*near;
        const L=S.up.bell||0,key=c.id+'-'+c.dish.step+'-'+d.side,t=d.t[d.side];if(L&&t>=SECS[lv]-.5&&!lastBell[key]){lastBell[key]=1;ring(Math.min(2,L))}if(L>2&&t>=SECS[lv]+zone()-.35&&lastBell[key]===1){lastBell[key]=2;ring(3)}if(o&&late&&!o.late)sfx('late')}
      if(!was)continue;if(!o){if(S.phase==='play')sfx('hello',c.look);continue}
      if(q.taken&&!o.taken)sfx('order');if(q.on&&!o.on)sfx(k==='hob'||['brew','blender','kettle','press'].includes(k)?'splash':k==='shaker'?'refill':k==='freezer'?'chill':'sear');
      if(q.step===o.step){if(q.side!==o.side)sfx('flip');if(q.care&&!o.care)sfx('care');if(q.p>o.p)sfx('plop');if(q.a>o.a)sfx('chop')}}
    if(was){if(now.ref>was.ref)sfx('refill');if(now.ref<was.ref&&now.phase===was.phase)sfx('full');if(now.own>was.own&&now.phase==='shop')sfx('buy');if(now.phase!==was.phase)sfx(now.phase==='play'?'open':'close')}
    if(Object.keys(pours).length||S.pouring)vol.pour=.16;ear=now;
    if(S.phase==='play'){vol.crowd=Math.min(.5,.07*S.cs.length)*(view?.45:1);const w=today().weather;if(w==='rain'||w==='storm')vol.rain=.07;if(w==='drizzle')vol.rain=.03;if(w==='wind'||w==='blizzard')vol.wind=.16+.07*sin(T*.7)}
    if(S.phase!=='play'||frozen)for(const k in vol)vol[k]=0;
  }
  if(E)for(const k in vol)bedTo(k,Math.min(R>1?.9:.24,Math.round(vol[k]*100)/100));
}
