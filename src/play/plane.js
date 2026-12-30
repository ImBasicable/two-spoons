PLAY.plane=(t,x)=>{const D=PL_plane,m=t.mk.host,V=VEN.plane;if(m){A('vj',null,{v:sc()});return 2}
 if(D.shake(t)){if(!t.br){A('pbrake');return .5}const g=t.gs.find(g=>g.st===2&&Math.abs(g.sl)>.4);if(g){A('pstead',null,{g:g.id});return .45}}else if(t.br){A('pbrake');return .3}
 const late=1.05+(1-SKILL)*Math.random(),i=t.ov.findIndex(o=>o&&o.h>=late);if(i>=0){A('pout',null,{i});return .55}
 const c=t.gs.find(g=>g.st===3);if(c){A('pcol',null,{g:c.id});return .5}if(t.ld===1&&t.t>t.len-8){A('pland');return .4}
 if(t.ov.slice(0,D.ovenN()).some(o=>!o)){const g=t.gs.slice().sort((a,b)=>a.pat-b.pat).find(g=>!g.st&&!(g.z>0)&&!g.ck);if(g){A('poven',null,{g:g.id});return .6}}
 const w=t.gs.find(g=>g.c);if(w){A('pcall',null,{g:w.id});return .5}
 if(t.br)return .3;const s=t.gs.filter(g=>!g.st&&!(g.z>0)&&!g.hv&&V.find(g,t,t.tr)>=0).sort((a,b)=>a.pat-b.pat)[0];if(s){if(D.near(t,s)){A('pserve',null,{g:s.id});return .4}A('ppush',null,{x:D.col(s.seat)});return .2}
 if(t.sh.length&&t.tx>.05){A('ppush',null,{x:0});return .2}return .25};
PLAY.plane.shop=(x,w)=>{const D=PL_plane,r=wRank(w),l=D.routes.map((q,i)=>i).filter(i=>D.routes[i].k<=r),n=l.filter(i=>!x.st[i]);A('proute',null,{w,i:n.length?n[n.length-1]:Math.random()<.5?l[l.length-1]:choose(l)});for(const p of D.parts)if(p.p&&!x.pa[p.i]&&p.p<S.coins*.1)A('ppart',null,{w,i:p.i})};
