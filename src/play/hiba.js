{const L=PL_hiba;PLAY.hiba=(t,x)=>{const m=t.mk.host;if(m){A('vj',null,{v:sc()});return .6}
for(let i=0;i<L.spots();i++){const s=t.sp[i];if(s&&s.a>=L.items[s.k].T*(1+(1-SKILL)*(Math.random()*1.6-.4))){A('hturn',null,{i});return .5}}
const w=t.gs.slice().sort((a,b)=>a.pat-b.pat).find(g=>g.it.some(o=>!o.st));if(w&&t.sp.some((s,i)=>!s&&i<L.spots())){A('hput',null,{g:w.id});return .6}
if(t.rose[0]){A('hrose',null,{i:t.rose[0].i});return .5}if(t.sm.length){A('hscr',null,{i:t.sm[0].i});return .5}
const soon=t.sp.some(s=>s&&L.items[s.k].T-s.a<1.2&&L.items[s.k].T-s.a>-1);if((!soon||t.t-(t.lt||0)>13)&&t.gs.length){const n=x.rt[t.ri],k=n&&!t.cd[n]?n:x.rt.find(k=>!t.cd[k]);if(k){A('htrick',null,{k});t.lt=t.t;return 3.6}}
if(!soon&&t.sh>1&&t.gs.length){A('htoss',null,{g:choose(t.gs).id,v:sc()});return 1.8}return .3};
PLAY.hiba.shop=(x,w)=>{for(const k in L.tr)if(!L.knows(x,k)&&wRank(w)>=L.tr[k].rank&&x.fl>=L.tr[k].cost){A('hlearn',null,{w,k});if(!x.rt.includes(k)){A('hrout',null,{w,k:x.rt[0]});A('hrout',null,{w,k})}}L.hats.forEach((h,i)=>{if(!x.hats[i]&&wRank(w)>=h.rank&&x.fl>=h.cost+30)A('hhat',null,{w,i})})}}
