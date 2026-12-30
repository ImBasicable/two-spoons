// ---------- takeaway, farm and factory: ranks, staff, shopping and the daily shuffle ----------
const W=w=>S.w[w],wup=(w,k)=>W(w).up[k]||0,wRank=w=>Math.min(300,Math.floor(Math.sqrt(W(w).xp/90+1e-9))),wRankName=(w,r)=>WD[w].ranks[Math.min(10,Math.floor(r/9.5))];
const wDuty=w=>w==='take'?3+wup('take','bikes'):w==='farm'?2+wup('farm','bunk'):w==='fac'?2+wup('fac','lockers'):2+wup(w,'lock');
const wPrice=(w,s,i)=>{const v=80*1.215**i*WD[w].slots[s][1];return i?Math.round(v/(v<1000?10:v<20000?100:1000))*(v<1000?10:v<20000?100:1000):0},wShine=(w,s,i)=>Math.max(400,wPrice(w,s,i)*3);
const wEq=(w,s)=>W(w).eq[s]||0,wGold=(w,s)=>!!W(w).shine[wEq(w,s)+s];
const wOk=(w,k)=>{const m=/^(\d+)([a-z]+)$/.exec(k);return !!m&&+m[1]>0&&+m[1]<THEMES.length&&own(WD[w].slots,m[2])};
let styleMemo={};
function wStyle(w){const e=W(w).eq,key=JSON.stringify([e,Object.keys(W(w).shine).length]);if(styleMemo[w]&&styleMemo[w].key===key)return styleMemo[w];let v=0,best=0,set=0;const by={},K=Object.keys(WD[w].slots);for(const s of K){const i=e[s]||0;by[i]=(by[i]||0)+1;if(i)v+=1+i*.06;if(W(w).shine[i+s])v+=1}for(const i in by)if(+i&&by[i]>best){best=by[i];set=+i}if(best>=5)v+=best-3;if(best===K.length)v+=8;return styleMemo[w]={key,v:Math.round(v),best,set}}
function wGain(w,v){const a=wRank(w);if(w!=='take')v/=1+a/(w==='farm'?45:own(VTUNE,w)?VTUNE[w][1]:120);W(w).xp+=Math.max(0,Math.round(v));const b=wRank(w);if(b>a){S.gems+=2+(b%5?0:5);news(WD[w].name+' rank '+b+': '+wRankName(w,b)+'! +'+(b%5?2:7)+' spoons','stick');for(const m of MENUS)if(m.by&&m.by[0]===w&&m.by[1]>a&&m.by[1]<=b){S.freshIds=[...(S.freshIds||[]),m.id];news('New recipe: '+m.name,'good')}}}
function wPay(w,v){v=Math.round(v*(1+wStyle(w).v/100)*(1+wRank(w)*.02)*(w==='take'?fx('tip'):1)*linkPay(w));S.coins+=v;S.earned+=v;tally('earned',v);return v}
const wStat=(w,k,v=1)=>W(w).n[k]=(W(w).n[k]||0)+v;
function cleanWorld(o){const r={};for(const w of WKEYS){const q=o&&typeof o==='object'&&own(o,w)&&o[w]&&typeof o[w]==='object'?o[w]:{},D=WD[w],n=(v,hi)=>Number.isFinite(v)?clamp(Math.floor(v),0,hi):0,z=r[w]={xp:n(q.xp,1e9),up:{},own:{},eq:{},shine:{},staff:{},on:[],n:{},x:{}};
  const each=(p,ok,f)=>{if(p&&typeof p==='object'&&!Array.isArray(p))for(const k of Object.keys(p).slice(0,3000))if(k!=='__proto__'&&ok(k))f(k,p[k])};
  each(q.up,k=>own(D.ups,k),(k,v)=>{if(n(v,99))z.up[k]=Math.min(n(v,99),D.ups[k][2].length)});for(const k in D.staff)if(!D.staff[k][5])z.staff[k]=0;each(q.staff,k=>own(D.staff,k),(k,v)=>z.staff[k]=n(v,STAFF_MAX));
  each(q.own,k=>wOk(w,k),k=>z.own[k]=1);each(q.shine,k=>wOk(w,k),k=>z.shine[k]=1);each(q.n,k=>/^[a-zA-Z0-9]{1,14}$/.test(k),(k,v)=>z.n[k]=n(v,1e9));for(const s in D.slots){const v=n(q.eq&&q.eq[s],THEMES.length-1);if(v&&z.own[v+s])z.eq[s]=v}
  const lim=w==='take'?3+(z.up.bikes||0):w==='farm'?2+(z.up.bunk||0):2+(z.up.lockers||z.up.lock||0);z.on=[...new Set(Array.isArray(q.on)?q.on.filter(k=>own(z.staff,k)):Object.keys(z.staff))].slice(0,lim);z.x=CLEANX[w](q.x&&typeof q.x==='object'?q.x:{},n,each)}return r}
const CLEANX={take(q,n,each){const r={hood:{},best:n(q.best,1e6)};each(q.hood,k=>/^\d+$/.test(k)&&+k<HOODS.length,(k,v)=>r.hood[k]=n(v,1e7));return r}};
const wCost=l=>staffCost(l),wLv=(w,k)=>W(w).staff[k]||0,onDuty=(w,job)=>W(w).on.filter(k=>WD[w].staff[k][3]===job||WD[w].staff[k][3]==='all');
// ---- shopping, the same for all three ----
function worldShop(who,a){const w=a.w;if(!WKEYS.includes(w))return;const D=WD[w],z=W(w),buy=(p,cur)=>{const k=cur==='s'?'gems':'coins';if(!(S[k]>=p))return false;S[k]-=p;return true};
  if(a.t==='wup'&&own(D.ups,a.k)){const p=D.ups[a.k][2][wup(w,a.k)];if(p&&buy(p)){z.up[a.k]=wup(w,a.k)+1;for(const k in z.staff)if(z.on.length<wDuty(w)&&!z.on.includes(k))z.on.push(k)}}
  if(a.t==='whire'&&own(D.staff,a.k)){const q=D.staff[a.k];if(!own(z.staff,a.k)){if(buy(q[5],q[6])){z.staff[a.k]=0;if(z.on.length<wDuty(w))z.on.push(a.k)}}else if(z.on.includes(a.k))z.on=z.on.filter(k=>k!==a.k);else{z.on.push(a.k);while(z.on.length>wDuty(w))z.on.shift()}}
  if(a.t==='wtrain'&&own(z.staff,a.k)&&z.staff[a.k]<STAFF_MAX&&buy(wCost(z.staff[a.k])))z.staff[a.k]++;
  if(a.t==='witem'&&typeof a.k==='string'&&wOk(w,a.k)){const[,i,s]=/^(\d+)([a-z]+)$/.exec(a.k);if(!z.own[a.k]){if(wRank(w)<themeRank(+i)||!buy(wPrice(w,s,+i)))return;z.own[a.k]=1;wGain(w,5+Math.sqrt(wPrice(w,s,+i))/8)}z.eq[s]=+i}
  if(a.t==='witem0'&&own(D.slots,a.s))z.eq[a.s]=0;
  if(a.t==='wshine'&&typeof a.k==='string'&&z.own[a.k]&&!z.shine[a.k]){const[,i,s]=/^(\d+)([a-z]+)$/.exec(a.k);if(buy(wShine(w,s,+i))){z.shine[a.k]=1;wGain(w,12)}}
  if(MODESHOP[w])MODESHOP[w](a,buy);stickers();save()}
const MODESHOP={};
// ---- which place opens today: a shuffled bag of every unlocked mode. Whatever you play leaves the bag, also when you picked it yourself; it only fills up again when it is empty ----
const modesOpen=()=>Object.keys(MODES).filter(k=>S.day>=MODES[k][1]);
function shuffleMode(){const open=modesOpen(),was=S.place,fresh=open.find(k=>k!=='stall'&&!S.seen[k]);S.bag=(S.bag||[]).filter(k=>open.includes(k));
  if(fresh){S.place=fresh;S.bag=S.bag.filter(k=>k!==fresh)}else if(S.shuf){if(!S.bag.length){S.bag=open.slice().sort(()=>Math.random()-.5);if(S.bag.length>1&&S.bag[0]===was)S.bag.push(S.bag.shift())}S.place=S.bag[0]}
  if(fresh){S.seen[fresh]=1;S.pops.push({n:S.nid++,kind:'mode',id:fresh})}}
const liveMode=()=>S.vn?S.vn.k:S.tk?'take':S.fm?'farm':S.fc?'fac':S.hall?'house':'stall';
// chefs of the restaurant and of the takeaway kitchen work the same way
const crewOf=id=>STAFF[id]||WD.take.staff[id],crewLv=id=>own(STAFF,id)?S.h.staff[id]||0:wLv('take',id);
