PLAY.chili=(t,x)=>{const P=PL_chili,m=t.mk.host;if(m){A('vj',null,{v:sc()});return m.id[0]==='p'&&/\d/.test(m.id[1])?3.2:m.ci!==undefined?8:m.bi!==undefined?3:m.s.length?2.8:2.4}
 const f=t.gs.filter(g=>g.st===2).sort((a,b)=>a.hot-b.hot)[0];if(f&&(SKILL>.8||f.hot<4)){if(!t.mk2.host)A('cmilk');else A('cgive',null,{g:f.id});return .5}
 if(t.ch&&!t.ch.by&&t.gs.filter(g=>!g.st).length<4){A('cduel');return .5}
 const l=t.gs.filter(g=>!g.st).sort((a,b)=>a.pat-b.pat),g=l.find(g=>P.canDo(t,g));if(g){A('cdish',null,{g:g.id});return .6}
 const n=l[0];if(n){if(!t.jr.some(j=>!j.s||j.s===2&&j.n<=1)){A('cdump',null,{i:t.jr.reduce((a,j,i)=>j.n<t.jr[a].n?i:a,0)});return .4}A('cpep',null,{c:P.catFor(x,n.L)});return .6}
 const b=x.br.findIndex((b,i)=>!t.bt[i]);if(b>=0){A('cbarr',null,{i:b});return .5}return .3};
PLAY.chili.shop=(x,w)=>{const P=PL_chili,E=P.peps;for(let i=x.pl.length-1;i>=0;i--)if(S.day-x.pl[i][2]>=P.grow)A('charv',null,{w,i});const k=E.filter(p=>P.know(x,p.i));for(let n=0;n<9&&x.pl.length<P.plotN();n++){const a=choose(k).i,b=choose(k).i;if(P.seed(a,b)>S.coins*.12)break;const c=P.cross(a,b);if(!P.has(x,c)||n>6)A('cplant',null,{w,a,b})}
 for(let i=x.br.length-1;i>=0;i--)if(S.day-x.br[i][1]>=P.sauces[x.br[i][0]].d*1.5)A('cbott',null,{w,i});if(x.br.length<P.barN()){const l=P.sauces.filter(q=>wRank(w)>=q.rank&&q.v*.7<S.coins*.2);if(l.length)A('csauce',null,{w,k:P.sauces.indexOf(choose(l))})}
 for(const p of k)if(p.hy&&(x.sk[p.i]||0)>2&&(!x.ba[p.lv]||E[x.ba[p.lv]].b<p.b))A('cbask',null,{w,k:p.i})};
