// ---------- languages. English is the text in the code; other languages look it up here. Every player picks their own ----------
const LANGS={en:'English',vi:'Tiếng Việt'},DICT={vi:new Map()},TPL={vi:[]};let LANG='en';try{const l=localStorage.getItem('two-spoons-lang');if(l&&Object.prototype.hasOwnProperty.call(LANGS,l))LANG=l}catch(e){}
let MISS=null;const trMemo=new Map();
// '#' stands for a number: '# guests'. In the translation #1 #2 pick them in another order.
// {'English':'Vietnamese'}. {0} {1} stand for anything (numbers, names) and are translated on their own
function addWords(l,o){for(const k in o){if(/\{\d\}/.test(k)){const ids=[];const re=new RegExp('^'+k.replace(/[.*+?^$()|[\]\\]/g,'\\$&').replace(/\{(\d)\}(%?)/g,(_,d,p)=>{ids.push(+d);return p?'([\\d,.]+)%':'([\\s\\S]+?)'})+'$');TPL[l].push([re,ids,o[k],k.replace(/\{\d\}/g,'').length,k])}else DICT[l].set(k,o[k])}TPL[l].sort((a,b)=>b[3]-a[3]);trMemo.clear()}
const looksWord=t=>/[A-Za-z]{2}/.test(t);
function tr0(t,deep){const D=DICT[LANG];let v=D.get(t);if(v!==undefined)return v;if(/\d/.test(t)){const ns=[],k=t.replace(/\d[\d,]*(\.\d+)?/g,x=>{ns.push(x);return'#'});v=D.get(k);if(v!==undefined){let i=0;return v.replace(/#(\d?)/g,(_,n)=>n?ns[n-1]:ns[i++])}}const m=/^([\s“"'(+•‹←\-]*)([\s\S]*?)([\s”"').!?:…,›]*)$/.exec(t);if(m&&m[2]!==t&&(v=D.get(m[2]))!==undefined)return m[1]+v+m[3];
  if(deep<3)for(const[re,ids,out,n]of TPL[LANG]){if(n>t.length)continue;const q=re.exec(t);if(!q)continue;return out.replace(/\{(\d)\}/g,(_,d)=>{const w=q[ids.indexOf(+d)+1];return w===undefined?'':looksWord(w)?tr0(w,deep+1):w})}
  if(deep<2){const low=t[0]&&t[0]!==t[0].toLowerCase()?null:D.get(t[0].toUpperCase()+t.slice(1));if(low)return low[0].toLowerCase()+low.slice(1);// only real lists are translated piece by piece: every piece must be short and known
    for(const sep of[/( {2}→ {2}| → )/,/(, | and | \+ |: | {2,}|\. (?=[A-Z]))/]){const parts=t.split(sep);if(parts.length<3)continue;const ar=sep.source.includes('→');if(!ar&&parts.some((p,i)=>i%2===0&&p.split(' ').length>4))continue;const old=MISS;MISS=new Set();const o=parts.map((p,i)=>i%2?(p===' and '?({vi:' và '}[LANG]||p):p):looksWord(p)?tr0(p,deep+1):p),bad=MISS;MISS=old;if(ar||!bad.size){if(old)bad.forEach(q=>old.add(q));return o.join('')}}}
  if(MISS)MISS.add(t);return t}
function tr(t){if(LANG==='en'&&!MISS||typeof t!=='string'||!looksWord(t))return t;let v=trMemo.get(t);if(v===undefined){v=tr0(t,0);if(trMemo.size>6000)trMemo.clear();trMemo.set(t,v)}return v}
function setLang(l){if(!LANGS[l])return;LANG=l;trMemo.clear();document.documentElement.lang=l;try{localStorage.setItem('two-spoons-lang',l)}catch(e){}}
if(typeof document!=='undefined'&&document.documentElement)document.documentElement.lang=LANG;
