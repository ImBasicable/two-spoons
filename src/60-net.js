// ---------- online ----------
const PRE='twospoons-diner-';
const ICE={config:{iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun.cloudflare.com:3478'}]}};
const script=src=>new Promise((ok,no)=>document.head.append(dom('script',null,{src,onload:ok,onerror:()=>no(new Error('Could not load the online part. Check your internet, VPN or ad blocker.'))})));
const lib=()=>window.Peer?Promise.resolve():script('https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js');
// Backup route for networks that refuse a direct link: encrypted messages through a public web relay.
let relay=null,roomCode='';
const hello=()=>sfx('join');
async function openRelay(code,isHost,h){
  if(!window.mqtt)await script('https://unpkg.com/mqtt@5.10.1/dist/mqtt.min.js');
  const enc=new TextEncoder(),sha=t=>crypto.subtle.digest('SHA-256',enc.encode(t));
  const top='twospoons/'+[...new Uint8Array(await sha('topic'+code))].slice(0,12).map(v=>v.toString(16).padStart(2,'0')).join('');
  const key=await crypto.subtle.importKey('raw',await sha('key'+code),'AES-GCM',false,['encrypt','decrypt']);
  const my=[...crypto.getRandomValues(new Uint8Array(6))].join('-'),c=mqtt.connect('wss://broker.emqx.io:8084/mqtt',{reconnectPeriod:2000,connectTimeout:8000});
  let link=null,who=isHost?null:my,seen=0,q=Promise.resolve(),inq=Promise.resolve(),dead=false;
  const put=(o,to)=>{q=q.then(async()=>{if(!c.connected)return;const iv=crypto.getRandomValues(new Uint8Array(12)),x=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,enc.encode(JSON.stringify({w:to||who,o}))));
    const m=new Uint8Array(12+x.length);m.set(iv);m.set(x,12);c.publish(top+(isHost?'/g':'/h'),m)}).catch(()=>{})};
  const drop=()=>{if(link&&link.open){link.open=false;const l=link;link=null;if(isHost)who=null;h.close(l)}};
  const up=()=>{seen=Date.now();link={open:true,slow:true,send:o=>put(o),close(){put({bye:1});drop()}};h.open(link)};
  c.on('connect',()=>c.subscribe(top+(isHost?'/h':'/g')));
  c.on('message',(t,m)=>{inq=inq.then(async()=>{
    const d=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:m.slice(0,12)},key,m.slice(12))));
    if(dead||!d||!d.o)return;
    if(isHost&&d.o.hello){if(!who&&!(conn&&conn.open)){who=d.w;up()}if(who===d.w)put({yes:1});return}
    if(d.w!==who)return;seen=Date.now();
    if(d.o.bye){drop();return}
    if(d.o.yes){if(!isHost&&!link)up();return}
    if(!d.o.ping&&link)h.data(link,d.o);
  }).catch(()=>{})});
  const iv=setInterval(()=>{if(link){put({ping:1});if(Date.now()-seen>15000)drop()}else if(!isHost)put({hello:1})},1500);
  return{end(){if(link)link.close();dead=true;clearInterval(iv);setTimeout(()=>c.end(true),400)}};
}
let netTry=0;
function hangUp(){netTry++;if(peer)peer.destroy();peer=null;if(relay)relay.end();relay=null}
const WHY={'peer-unavailable':'No room with that code. Check the code, and that the host still has the game open.',
 'network':'Cannot reach the online service. Check internet, VPN or ad blocker, then try again.',
 'server-error':'The online service is not answering. Wait a minute and try again.',
 'socket-error':'The online service dropped the connection. Try again.','socket-closed':'The online service dropped the connection. Try again.',
 'browser-incompatible':'This browser cannot play online. Open the file in Chrome or Edge.',
 'blocked':'Found the room, but the two networks would not connect. Try a phone hotspot on one side, or turn off any VPN.'};
const why=t=>(WHY[t]||'Something went wrong. Try again.')+' ['+t+']';
// keep the room findable if the host briefly loses the matchmaking server
const stay=p=>p.on('disconnected',()=>setTimeout(()=>{if(p===peer&&!p.destroyed&&p.disconnected)p.reconnect()},1500));
async function host(){
  say('Opening a room...');const my=++netTry;
  try{await lib()}catch(e){say(e.message);return}if(my!==netTry)return;
  hangUp();roomCode='';
  const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',code=[...crypto.getRandomValues(new Uint8Array(5))].map(v=>A[v%32]).join('');
  const ready=()=>{if(!conn)roomReady(code)};
  const open=k=>{if(conn&&conn.open){k.close();return}conn=k;role='host';sent={};if(!S)newState();hello(k)};
  const data=(k,d)=>{if(k!==conn||!d||typeof d!=='object')return;if(Number.isInteger(d.v))partnerView=d.v;if(typeof d.n==='string'&&S){S.names[1]=d.n.slice(0,12);S.gver=Number.isInteger(d.ver)?d.ver:-1}if(d.re)sent={};if(d.a)act('guest',d.a)};
  const close=k=>{if(k!==conn)return;conn=null;partnerView=-1;delete pours.guest};
  const p=peer=new Peer(PRE+code,ICE);stay(p);
  p.on('open',ready);
  p.on('error',e=>{if(!conn&&!relay)say(why(e.type))});
  p.on('connection',k=>{k.on('open',()=>open(k));k.on('data',d=>data(k,d));k.on('close',()=>close(k));k.on('error',()=>{})});
  try{const R=await openRelay(code,true,{open,data,close});if(p!==peer)R.end();else{relay=R;ready()}}catch(e){}
}
async function join(){
  const code=document.getElementById('code').value.trim().toUpperCase();if(code.length!==5){say('Type the 5-character room code.');return}
  say('Connecting...');const my=++netTry;try{await lib()}catch(e){say(e.message);return}if(my!==netTry)return;
  hangUp();let reason='blocked',tried=false;
  const p=peer=new Peer(ICE);
  const open=k=>{if(p!==peer||(conn&&conn.open)){k.close();return}conn=k;role='guest';view=1;have={};k.send({n:cfg.me,v:view,ver:VERSION})};
  const data=(k,d)=>{if(k===conn&&d&&d.s){if(!unpack(d.s))k.send({re:1});S=d.s;partnerView=d.v}};
  const close=k=>{if(k!==conn)return;conn=null;title('The host left the kitchen, or the connection dropped.')};
  const backup=async()=>{if(tried||conn||p!==peer)return;tried=true;say('Direct link did not work. Trying the backup route...');
    try{const R=await openRelay(code,false,{open,data,close});if(p!==peer)R.end();else relay=R}catch(e){}
    setTimeout(()=>{if(p===peer&&!conn&&!S){hangUp();say(why(reason))}},15000)};
  p.on('error',e=>{reason=e.type;backup()});
  p.on('open',()=>{const k=p.connect(PRE+code,{reliable:true});k.on('open',()=>open(k));k.on('data',d=>data(k,d));k.on('close',()=>close(k));k.on('error',backup)});
  setTimeout(backup,7000);
}
