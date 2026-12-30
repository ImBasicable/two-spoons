PLAY.carts=(t,x)=>{const D=PL_carts,m=t.mk.host;if(m){A('vj',null,{v:sc()});return m.js[0]==='carts_hag'?2.4:3.6}
 if(t.rn.w>0||t.rn.on){const i=t.ct.findIndex(c=>c.aw<1);if(i>=0){A('kawn',null,{i,v:.34*SKILL});return .25}}
 if(t.wn.host||t.ps.host!==t.to.host){if(t.cc<=0)A('kcall',null,{v:sc()});return .5}
 const p=t.ps.host,w=t.gs.filter(g=>!g.hv&&!(g.wk>0)),a=w.filter(g=>t.ct[g.ct].n>0).sort((a,b)=>(a.pat+Math.abs(a.ct-p)*.12)-(b.pat+Math.abs(b.ct-p)*.12))[0];if(a){A('kgo',null,{g:a.id});return .35}
 const need=t.ct.map((c,i)=>({i,s:c.n*2-t.gs.filter(g=>g.ct===i).length*3+Math.abs(i-p)*.5})).sort((a,b)=>a.s-b.s)[0];if(t.ct[need.i].n<5){A('kgo',null,{i:need.i,c:1});return .35}
 A('kcall',null,{v:sc()});return .6};
PLAY.carts.shop=(x,w)=>{const D=PL_carts,r=wRank(w),u=D.un();const want=u.slice(-D.cap());for(const k of want)if(!D.list(x).includes(k))A('kopen',null,{w,k});for(const m of D.models)if(m.price&&!x.md[m.i]&&m.price<S.coins*.12)A('kbuy',null,{w,i:m.i,k:choose(u)})};
