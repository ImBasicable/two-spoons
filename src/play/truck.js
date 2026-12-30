PLAY.truck=(t,x)=>{const D=PL_truck,V=VEN.truck,m=t.mk.host;if(t.dr){const u=1-t.dr.t/t.dr.len,o=t.dr.ob.find(o=>!o.d);if(o&&!slip()){const bad=o.k==='hole'||o.k==='duck',l=bad?(o.l===t.dr.l?(o.l+1)%3:t.dr.l):o.l;if(l!==t.dr.l){A('tlane',null,{l});return .3}}return .4}
 if(m){A('vj',null,{v:sc()});return 2}
 let i=t.sl.findIndex(s=>s.o&&s.o.a>=1.02+(1-SKILL)*Math.random()*.6);if(i>=0){A('tlift',null,{i});return .5}
 i=t.sl.findIndex(s=>s.o&&!s.o.m&&s.o.a>=.45&&s.o.a<.7);if(i>=0&&!slip()){A('tmid',null,{i});return .45}
 const r=t.gs.find(g=>g.rv>0);if(r){A('tsamp',null,{g:r.id});return .5}
 if(t.gas<14&&t.gb>0){A('tgas');return .5}if(t.st<=5&&!t.rs)A('trest');if(t.bat<45){A('tcrank',null,{v:5});return .3}
 const g=t.gs.slice().sort((a,b)=>a.pat-b.pat).find(g=>!g.ck&&!g.hv&&t.st>0&&t.sl.some(s=>!s.o&&s.g===D.items[g.id2].g));if(g){A('tcook',null,{g:g.id});return .55}
 const p=t.pa.map(p=>[p,V.whose(p,t)]).filter(p=>p[1]).sort((a,b)=>a[1].pat-b[1].pat)[0];if(p){A('tserve',null,{p:p[0].i});return .4}
 if(t.np[0]){A('tnap',null,{p:t.np[0].i});return .4}if(!t.mu&&t.bat>60)A('tmusic');if(t.hk<=0&&t.cr<72){A('thonk');return .4}return .25};
PLAY.truck.shop=(x,w)=>{const D=PL_truck,r=wRank(w),l=D.spots.filter(s=>s.k<=r),n=l.filter(s=>!x.sv[s.i]);A('tspot',null,{w,i:n.length?n[n.length-1].i:choose(l.slice(-6)).i});for(const k in D.piece)if(!x.ow[k]&&D.piece[k][3]&&D.piece[k][3]<S.coins*.6)A('tbuy',null,{w,k});A('tauto',null,{w});for(const p of D.paint)if(p.p&&!x.pa[p.i]&&p.p<S.coins*.08)A('tpaint',null,{w,i:p.i});D.stick.forEach((s,i)=>{if(s[2]&&!x.sk[i]&&s[2]<S.coins*.08)A('tstbuy',null,{w,i})})};
